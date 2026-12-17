(()=>{var hm=0,ad=1,dm=2;var Za=1,fm=2,Ro=3,qi=0,pn=1,Kt=2,Ar=0,Co=1,Ii=2,cd=3,ld=4,pm=5;var Rr=100,mm=101,gm=102,xm=103,_m=104,ym=200,vm=201,Mm=202,Sm=203,ud=204,hd=205,Em=206,bm=207,wm=208,Tm=209,Am=210,Rm=211,Cm=212,Im=213,Pm=214,fl=0,pl=1,ml=2,uo=3,gl=4,xl=5,_l=6,yl=7,Wl=0,Lm=1,Dm=2,Yi=0,dd=1,fd=2,pd=3,Ka=4,md=5,gd=6,xd=7,Yh="attached",Nm="detached",_d=300,Cr=301,Io=302,Xl=303,ql=304,Vi=1e3,li=1001,ho=1002,on=1003,Yl=1004;var Ir=1005;var hn=1006,Po=1007;var di=1008;var Xn=1009,yd=1010,vd=1011,Lo=1012,Zl=1013,Pi=1014,ti=1015,Li=1016,Kl=1017,jl=1018,Pr=1020,Md=35902,Sd=35899,Ed=1021,bd=1022,fi=1023,gs=1026,Ts=1027,Jl=1028,$l=1029,Zs=1030,Ql=1031;var eu=1033,ja=33776,Ja=33777,$a=33778,Qa=33779,tu=35840,nu=35841,iu=35842,su=35843,ru=36196,ou=37492,au=37496,cu=37488,lu=37489,ec=37490,uu=37491,hu=37808,du=37809,fu=37810,pu=37811,mu=37812,gu=37813,xu=37814,_u=37815,yu=37816,vu=37817,Mu=37818,Su=37819,Eu=37820,bu=37821,wu=36492,Tu=36494,Au=36495,Ru=36283,Cu=36284,tc=36285,Iu=36286,Ks=2200,Um=2201,Fm=2202,pr=2300,mr=2301,hl=2302,Zh=2303,ur=2400,hr=2401,_a=2402,Pu=2500,Om=2501,wd=0,nc=1,Do=2,Bm=3200;var ic=0,Hm=1,As="",Pt="srgb",Bn="srgb-linear",ya="linear",Nt="srgb";var dl=7680;var zm=519,Vm=512,km=513,Gm=514,Td=515,Wm=516,Xm=517,Ad=518,Rd=519,Cd=35044,sc=35048;var Id="300 es",ui=2e3,fo=2001;function nx(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ix(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function po(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function qm(){let i=po("canvas");return i.style.display="block",i}var mp={},mo=null;function va(...i){let e="THREE."+i.shift();mo?mo("log",e,...i):console.log(e,...i)}function Ym(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function $e(...i){i=Ym(i);let e="THREE."+i.shift();if(mo)mo("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ht(...i){i=Ym(i);let e="THREE."+i.shift();if(mo)mo("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function fr(...i){let e=i.join(" ");e in mp||(mp[e]=!0,$e(...i))}function Zm(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Km={[fl]:fl,[ml]:_l,[gl]:gl,[uo]:xl,[pl]:pl,[_l]:ml,[yl]:yl,[xl]:uo},Ti=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],gp=1234567,pa=Math.PI/180,gr=180/Math.PI;function Di(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(An[i&255]+An[i>>8&255]+An[i>>16&255]+An[i>>24&255]+"-"+An[e&255]+An[e>>8&255]+"-"+An[e>>16&15|64]+An[e>>24&255]+"-"+An[t&63|128]+An[t>>8&255]+"-"+An[t>>16&255]+An[t>>24&255]+An[n&255]+An[n>>8&255]+An[n>>16&255]+An[n>>24&255]).toLowerCase()}function Et(i,e,t){return Math.max(e,Math.min(t,i))}function Pd(i,e){return(i%e+e)%e}function sx(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function rx(i,e,t){return i!==e?(t-i)/(e-i):0}function ma(i,e,t){return(1-t)*i+t*e}function ox(i,e,t,n){return ma(i,e,1-Math.exp(-t*n))}function ax(i,e=1){return e-Math.abs(Pd(i,e*2)-e)}function cx(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function lx(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function ux(i,e){return i+Math.floor(Math.random()*(e-i+1))}function hx(i,e){return i+Math.random()*(e-i)}function dx(i){return i*(.5-Math.random())}function fx(i){i!==void 0&&(gp=i);let e=gp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function px(i){return i*pa}function mx(i){return i*gr}function gx(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function xx(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ld(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function _x(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*u,c*h,c*d,a*l);break;case"YZY":i.set(c*d,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*d,a*u,a*l);break;case"XZX":i.set(a*u,c*p,c*f,a*l);break;case"YXY":i.set(c*f,a*u,c*p,a*l);break;case"ZYZ":i.set(c*p,c*f,a*u,a*l);break;default:$e("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Lu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Dd(i,e){if(e.constructor===Float32Array)return i;let t=Lu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Nd(i,e){if(e.constructor===Float32Array)return i;let t=Lu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Du={DEG2RAD:pa,RAD2DEG:gr,generateUUID:Di,clamp:Et,euclideanModulo:Pd,mapLinear:sx,inverseLerp:rx,lerp:ma,damp:ox,pingpong:ax,smoothstep:cx,smootherstep:lx,randInt:ux,randFloat:hx,randFloatSpread:dx,seededRandom:fx,degToRad:px,radToDeg:mx,isPowerOfTwo:gx,ceilPowerOfTwo:xx,floorPowerOfTwo:Ld,setQuaternionFromProperEuler:_x,normalize:Nd,denormalize:Dd},Ce=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},dt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],d=r[o+0],f=r[o+1],p=r[o+2],x=r[o+3];if(h!==x||c!==d||l!==f||u!==p){let m=c*d+l*f+u*p+h*x;m<0&&(d=-d,f=-f,p=-p,x=-x,m=-m);let g=1-a;if(m<.9995){let E=Math.acos(m),T=Math.sin(E);g=Math.sin(g*E)/T,a=Math.sin(a*E)/T,c=c*g+d*a,l=l*g+f*a,u=u*g+p*a,h=h*g+x*a}else{c=c*g+d*a,l=l*g+f*a,u=u*g+p*a,h=h*g+x*a;let E=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=E,l*=E,u*=E,h*=E}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return e[t]=a*p+u*h+c*f-l*d,e[t+1]=c*p+u*d+l*h-a*f,e[t+2]=l*p+u*f+a*d-c*h,e[t+3]=u*p-a*h-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(r/2),d=c(n/2),f=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=d*u*h+l*f*p,this._y=l*f*h-d*u*p,this._z=l*u*p+d*f*h,this._w=l*u*h-d*f*p;break;case"YXZ":this._x=d*u*h+l*f*p,this._y=l*f*h-d*u*p,this._z=l*u*p-d*f*h,this._w=l*u*h+d*f*p;break;case"ZXY":this._x=d*u*h-l*f*p,this._y=l*f*h+d*u*p,this._z=l*u*p+d*f*h,this._w=l*u*h-d*f*p;break;case"ZYX":this._x=d*u*h-l*f*p,this._y=l*f*h+d*u*p,this._z=l*u*p-d*f*h,this._w=l*u*h+d*f*p;break;case"YZX":this._x=d*u*h+l*f*p,this._y=l*f*h+d*u*p,this._z=l*u*p-d*f*h,this._w=l*u*h-d*f*p;break;case"XZY":this._x=d*u*h-l*f*p,this._y=l*f*h-d*u*p,this._z=l*u*p+d*f*h,this._w=l*u*h+d*f*p;break;default:$e("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(u-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Et(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},w=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this.z=Et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this.z=Et(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return yh.copy(this).projectOnVector(e),this.sub(yh)}reflect(e){return this.sub(yh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yh=new w,xp=new dt,mt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],d=n[2],f=n[5],p=n[8],x=s[0],m=s[3],g=s[6],E=s[1],T=s[4],b=s[7],L=s[2],I=s[5],_=s[8];return r[0]=o*x+a*E+c*L,r[3]=o*m+a*T+c*I,r[6]=o*g+a*b+c*_,r[1]=l*x+u*E+h*L,r[4]=l*m+u*T+h*I,r[7]=l*g+u*b+h*_,r[2]=d*x+f*E+p*L,r[5]=d*m+f*T+p*I,r[8]=d*g+f*b+p*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,d=a*c-u*r,f=l*r-o*c,p=t*h+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=h*x,e[1]=(s*l-u*n)*x,e[2]=(a*n-s*o)*x,e[3]=d*x,e[4]=(u*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=f*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return fr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(vh.makeScale(e,t)),this}rotate(e){return fr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(vh.makeRotation(-e)),this}translate(e,t){return fr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(vh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},vh=new mt,_p=new mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yp=new mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function yx(){let i={enabled:!0,workingColorSpace:Bn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Nt&&(s.r=ms(s.r),s.g=ms(s.g),s.b=ms(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Nt&&(s.r=lo(s.r),s.g=lo(s.g),s.b=lo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===As?ya:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Bn]:{primaries:e,whitePoint:n,transfer:ya,toXYZ:_p,fromXYZ:yp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Pt},outputColorSpaceConfig:{drawingBufferColorSpace:Pt}},[Pt]:{primaries:e,whitePoint:n,transfer:Nt,toXYZ:_p,fromXYZ:yp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Pt}}}),i}var St=yx();function ms(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function lo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Wr,vl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Wr===void 0&&(Wr=po("canvas")),Wr.width=e.width,Wr.height=e.height;let s=Wr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Wr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=po("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ms(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ms(t[n]/255)*255):t[n]=ms(t[n]);return{data:t,width:e.width,height:e.height}}else return $e("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},vx=0,go=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:vx++}),this.uuid=Di(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Mh(s[o].image)):r.push(Mh(s[o]))}else r=Mh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Mh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?vl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:($e("Texture: Unable to serialize Texture."),{})}var Mx=0,Sh=new w,dn=class i extends Ti{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=li,s=li,r=hn,o=di,a=fi,c=Xn,l=i.DEFAULT_ANISOTROPY,u=As){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mx++}),this.uuid=Di(),this.name="",this.source=new go(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ce(0,0),this.repeat=new Ce(1,1),this.center=new Ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new mt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Sh).x}get height(){return this.source.getSize(Sh).y}get depth(){return this.source.getSize(Sh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){$e(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){$e(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==_d)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Vi:e.x=e.x-Math.floor(e.x);break;case li:e.x=e.x<0?0:1;break;case ho:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Vi:e.y=e.y-Math.floor(e.y);break;case li:e.y=e.y<0?0:1;break;case ho:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=_d;dn.DEFAULT_ANISOTROPY=1;var Ut=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],f=c[5],p=c[9],x=c[2],m=c[6],g=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(p+m)<.1&&Math.abs(l+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(l+1)/2,b=(f+1)/2,L=(g+1)/2,I=(u+d)/4,_=(h+x)/4,R=(p+m)/4;return T>b&&T>L?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=I/n,r=_/n):b>L?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=I/s,r=R/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=_/r,s=R/r),this.set(n,s,r,t),this}let E=Math.sqrt((m-p)*(m-p)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(E)<.001&&(E=1),this.x=(m-p)/E,this.y=(h-x)/E,this.z=(d-u)/E,this.w=Math.acos((l+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this.z=Et(this.z,e.z,t.z),this.w=Et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this.z=Et(this.z,e,t),this.w=Et(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ml=class extends Ti{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ut(0,0,e,t),this.scissorTest=!1,this.viewport=new Ut(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new dn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:hn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new go(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qn=class extends Ml{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ma=class extends dn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Sl=class extends dn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var rt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,c,l,u,h,d,f,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,u,h,d,f,p,x,m)}set(e,t,n,s,r,o,a,c,l,u,h,d,f,p,x,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=u,g[10]=h,g[14]=d,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Xr.setFromMatrixColumn(e,0).length(),r=1/Xr.setFromMatrixColumn(e,1).length(),o=1/Xr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*u,f=o*h,p=a*u,x=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=f+p*l,t[5]=d-x*l,t[9]=-a*c,t[2]=x-d*l,t[6]=p+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*u,f=c*h,p=l*u,x=l*h;t[0]=d+x*a,t[4]=p*a-f,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-p,t[6]=x+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*u,f=c*h,p=l*u,x=l*h;t[0]=d-x*a,t[4]=-o*h,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*u,t[9]=x-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*u,f=o*h,p=a*u,x=a*h;t[0]=c*u,t[4]=p*l-f,t[8]=d*l+x,t[1]=c*h,t[5]=x*l+d,t[9]=f*l-p,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,p=a*c,x=a*l;t[0]=c*u,t[4]=x-d*h,t[8]=p*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=f*h+p,t[10]=d-x*h}else if(e.order==="XZY"){let d=o*c,f=o*l,p=a*c,x=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+x,t[5]=o*u,t[9]=f*h-p,t[2]=p*h-f,t[6]=a*u,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Sx,e,Ex)}lookAt(e,t,n){let s=this.elements;return Jn.subVectors(e,t),Jn.lengthSq()===0&&(Jn.z=1),Jn.normalize(),Fs.crossVectors(n,Jn),Fs.lengthSq()===0&&(Math.abs(n.z)===1?Jn.x+=1e-4:Jn.z+=1e-4,Jn.normalize(),Fs.crossVectors(n,Jn)),Fs.normalize(),Uc.crossVectors(Jn,Fs),s[0]=Fs.x,s[4]=Uc.x,s[8]=Jn.x,s[1]=Fs.y,s[5]=Uc.y,s[9]=Jn.y,s[2]=Fs.z,s[6]=Uc.z,s[10]=Jn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],d=n[9],f=n[13],p=n[2],x=n[6],m=n[10],g=n[14],E=n[3],T=n[7],b=n[11],L=n[15],I=s[0],_=s[4],R=s[8],X=s[12],B=s[1],V=s[5],k=s[9],y=s[13],M=s[2],Y=s[6],W=s[10],H=s[14],oe=s[3],K=s[7],se=s[11],ae=s[15];return r[0]=o*I+a*B+c*M+l*oe,r[4]=o*_+a*V+c*Y+l*K,r[8]=o*R+a*k+c*W+l*se,r[12]=o*X+a*y+c*H+l*ae,r[1]=u*I+h*B+d*M+f*oe,r[5]=u*_+h*V+d*Y+f*K,r[9]=u*R+h*k+d*W+f*se,r[13]=u*X+h*y+d*H+f*ae,r[2]=p*I+x*B+m*M+g*oe,r[6]=p*_+x*V+m*Y+g*K,r[10]=p*R+x*k+m*W+g*se,r[14]=p*X+x*y+m*H+g*ae,r[3]=E*I+T*B+b*M+L*oe,r[7]=E*_+T*V+b*Y+L*K,r[11]=E*R+T*k+b*W+L*se,r[15]=E*X+T*y+b*H+L*ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],f=e[14],p=e[3],x=e[7],m=e[11],g=e[15],E=c*f-l*d,T=a*f-l*h,b=a*d-c*h,L=o*f-l*u,I=o*d-c*u,_=o*h-a*u;return t*(x*E-m*T+g*b)-n*(p*E-m*L+g*I)+s*(p*T-x*L+g*_)-r*(p*b-x*I+m*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],l=e[6],u=e[10];return t*(o*u-a*l)-n*(r*u-a*c)+s*(r*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],f=e[11],p=e[12],x=e[13],m=e[14],g=e[15],E=t*a-n*o,T=t*c-s*o,b=t*l-r*o,L=n*c-s*a,I=n*l-r*a,_=s*l-r*c,R=u*x-h*p,X=u*m-d*p,B=u*g-f*p,V=h*m-d*x,k=h*g-f*x,y=d*g-f*m,M=E*y-T*k+b*V+L*B-I*X+_*R;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Y=1/M;return e[0]=(a*y-c*k+l*V)*Y,e[1]=(s*k-n*y-r*V)*Y,e[2]=(x*_-m*I+g*L)*Y,e[3]=(d*I-h*_-f*L)*Y,e[4]=(c*B-o*y-l*X)*Y,e[5]=(t*y-s*B+r*X)*Y,e[6]=(m*b-p*_-g*T)*Y,e[7]=(u*_-d*b+f*T)*Y,e[8]=(o*k-a*B+l*R)*Y,e[9]=(n*B-t*k-r*R)*Y,e[10]=(p*I-x*b+g*E)*Y,e[11]=(h*b-u*I-f*E)*Y,e[12]=(a*X-o*V-c*R)*Y,e[13]=(t*V-n*X+s*R)*Y,e[14]=(x*T-p*L-m*E)*Y,e[15]=(u*L-h*T+d*E)*Y,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,d=r*l,f=r*u,p=r*h,x=o*u,m=o*h,g=a*h,E=c*l,T=c*u,b=c*h,L=n.x,I=n.y,_=n.z;return s[0]=(1-(x+g))*L,s[1]=(f+b)*L,s[2]=(p-T)*L,s[3]=0,s[4]=(f-b)*I,s[5]=(1-(d+g))*I,s[6]=(m+E)*I,s[7]=0,s[8]=(p+T)*_,s[9]=(m-E)*_,s[10]=(1-(d+x))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Xr.set(s[0],s[1],s[2]).length(),a=Xr.set(s[4],s[5],s[6]).length(),c=Xr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Si.copy(this);let l=1/o,u=1/a,h=1/c;return Si.elements[0]*=l,Si.elements[1]*=l,Si.elements[2]*=l,Si.elements[4]*=u,Si.elements[5]*=u,Si.elements[6]*=u,Si.elements[8]*=h,Si.elements[9]*=h,Si.elements[10]*=h,t.setFromRotationMatrix(Si),n.x=o,n.y=a,n.z=c,this}makePerspective(e,t,n,s,r,o,a=ui,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),p,x;if(c)p=r/(o-r),x=o*r/(o-r);else if(a===ui)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===fo)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ui,c=!1){let l=this.elements,u=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),p,x;if(c)p=1/(o-r),x=o/(o-r);else if(a===ui)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===fo)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Xr=new w,Si=new rt,Sx=new w(0,0,0),Ex=new w(1,1,1),Fs=new w,Uc=new w,Jn=new w,vp=new rt,Mp=new dt,Hn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Et(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Et(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Et(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:$e("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return vp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(vp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Mp.setFromEuler(this),this.setFromQuaternion(Mp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Hn.DEFAULT_ORDER="XYZ";var xo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},bx=0,Sp=new w,qr=new dt,cs=new rt,Fc=new w,ta=new w,wx=new w,Tx=new dt,Ep=new w(1,0,0),bp=new w(0,1,0),wp=new w(0,0,1),Tp={type:"added"},Ax={type:"removed"},Yr={type:"childadded",child:null},Eh={type:"childremoved",child:null},Ft=class i extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bx++}),this.uuid=Di(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new w,t=new Hn,n=new dt,s=new w(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new rt},normalMatrix:{value:new mt}}),this.matrix=new rt,this.matrixWorld=new rt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return qr.setFromAxisAngle(e,t),this.quaternion.multiply(qr),this}rotateOnWorldAxis(e,t){return qr.setFromAxisAngle(e,t),this.quaternion.premultiply(qr),this}rotateX(e){return this.rotateOnAxis(Ep,e)}rotateY(e){return this.rotateOnAxis(bp,e)}rotateZ(e){return this.rotateOnAxis(wp,e)}translateOnAxis(e,t){return Sp.copy(e).applyQuaternion(this.quaternion),this.position.add(Sp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ep,e)}translateY(e){return this.translateOnAxis(bp,e)}translateZ(e){return this.translateOnAxis(wp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(cs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Fc.copy(e):Fc.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ta.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?cs.lookAt(ta,Fc,this.up):cs.lookAt(Fc,ta,this.up),this.quaternion.setFromRotationMatrix(cs),s&&(cs.extractRotation(s.matrixWorld),qr.setFromRotationMatrix(cs),this.quaternion.premultiply(qr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ht("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Tp),Yr.child=e,this.dispatchEvent(Yr),Yr.child=null):ht("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ax),Eh.child=e,this.dispatchEvent(Eh),Eh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),cs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),cs.multiply(e.parent.matrixWorld)),e.applyMatrix4(cs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Tp),Yr.child=e,this.dispatchEvent(Yr),Yr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ta,e,wx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ta,Tx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ft.DEFAULT_UP=new w(0,1,0);Ft.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var yt=class extends Ft{constructor(){super(),this.isGroup=!0,this.type="Group"}},Rx={type:"move"},_o=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new w,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new w),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new w,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new w,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),g=this._getHandJoint(l,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,p=.005;l.inputState.pinching&&d>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Rx)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new yt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},jm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Os={h:0,s:0,l:0},Oc={h:0,s:0,l:0};function bh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Xe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,St.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=St.workingColorSpace){return this.r=e,this.g=t,this.b=n,St.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=St.workingColorSpace){if(e=Pd(e,1),t=Et(t,0,1),n=Et(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=bh(o,r,e+1/3),this.g=bh(o,r,e),this.b=bh(o,r,e-1/3)}return St.colorSpaceToWorking(this,s),this}setStyle(e,t=Pt){function n(r){r!==void 0&&parseFloat(r)<1&&$e("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:$e("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);$e("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pt){let n=jm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):$e("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ms(e.r),this.g=ms(e.g),this.b=ms(e.b),this}copyLinearToSRGB(e){return this.r=lo(e.r),this.g=lo(e.g),this.b=lo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pt){return St.workingToColorSpace(Rn.copy(this),e),Math.round(Et(Rn.r*255,0,255))*65536+Math.round(Et(Rn.g*255,0,255))*256+Math.round(Et(Rn.b*255,0,255))}getHexString(e=Pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=St.workingColorSpace){St.workingToColorSpace(Rn.copy(this),t);let n=Rn.r,s=Rn.g,r=Rn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=St.workingColorSpace){return St.workingToColorSpace(Rn.copy(this),t),e.r=Rn.r,e.g=Rn.g,e.b=Rn.b,e}getStyle(e=Pt){St.workingToColorSpace(Rn.copy(this),e);let t=Rn.r,n=Rn.g,s=Rn.b;return e!==Pt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Os),this.setHSL(Os.h+e,Os.s+t,Os.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Os),e.getHSL(Oc);let n=ma(Os.h,Oc.h,t),s=ma(Os.s,Oc.s,t),r=ma(Os.l,Oc.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Rn=new Xe;Xe.NAMES=jm;var Sa=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Xe(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},xr=class extends Ft{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hn,this.environmentIntensity=1,this.environmentRotation=new Hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ei=new w,ls=new w,wh=new w,us=new w,Zr=new w,Kr=new w,Ap=new w,Th=new w,Ah=new w,Rh=new w,Ch=new Ut,Ih=new Ut,Ph=new Ut,ps=class i{constructor(e=new w,t=new w,n=new w){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ei.subVectors(e,t),s.cross(Ei);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ei.subVectors(s,t),ls.subVectors(n,t),wh.subVectors(e,t);let o=Ei.dot(Ei),a=Ei.dot(ls),c=Ei.dot(wh),l=ls.dot(ls),u=ls.dot(wh),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(l*c-a*u)*d,p=(o*u-a*c)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,us)===null?!1:us.x>=0&&us.y>=0&&us.x+us.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,us)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,us.x),c.addScaledVector(o,us.y),c.addScaledVector(a,us.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Ch.setScalar(0),Ih.setScalar(0),Ph.setScalar(0),Ch.fromBufferAttribute(e,t),Ih.fromBufferAttribute(e,n),Ph.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Ch,r.x),o.addScaledVector(Ih,r.y),o.addScaledVector(Ph,r.z),o}static isFrontFacing(e,t,n,s){return Ei.subVectors(n,t),ls.subVectors(e,t),Ei.cross(ls).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ei.subVectors(this.c,this.b),ls.subVectors(this.a,this.b),Ei.cross(ls).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Zr.subVectors(s,n),Kr.subVectors(r,n),Th.subVectors(e,n);let c=Zr.dot(Th),l=Kr.dot(Th);if(c<=0&&l<=0)return t.copy(n);Ah.subVectors(e,s);let u=Zr.dot(Ah),h=Kr.dot(Ah);if(u>=0&&h<=u)return t.copy(s);let d=c*h-u*l;if(d<=0&&c>=0&&u<=0&&c-u>0)return o=c/(c-u),t.copy(n).addScaledVector(Zr,o);Rh.subVectors(e,r);let f=Zr.dot(Rh),p=Kr.dot(Rh);if(p>=0&&f<=p)return t.copy(r);let x=f*l-c*p;if(x<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(n).addScaledVector(Kr,a);let m=u*p-f*h;if(m<=0&&h-u>=0&&f-p>=0)return Ap.subVectors(r,s),a=(h-u)/(h-u+(f-p)),t.copy(s).addScaledVector(Ap,a);let g=1/(m+x+d);return o=x*g,a=d*g,t.copy(n).addScaledVector(Zr,o).addScaledVector(Kr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Jt=class{constructor(e=new w(1/0,1/0,1/0),t=new w(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(bi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(bi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=bi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,bi):bi.fromBufferAttribute(r,o),bi.applyMatrix4(e.matrixWorld),this.expandByPoint(bi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Bc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Bc.copy(n.boundingBox)),Bc.applyMatrix4(e.matrixWorld),this.union(Bc)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,bi),bi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(na),Hc.subVectors(this.max,na),jr.subVectors(e.a,na),Jr.subVectors(e.b,na),$r.subVectors(e.c,na),Bs.subVectors(Jr,jr),Hs.subVectors($r,Jr),or.subVectors(jr,$r);let t=[0,-Bs.z,Bs.y,0,-Hs.z,Hs.y,0,-or.z,or.y,Bs.z,0,-Bs.x,Hs.z,0,-Hs.x,or.z,0,-or.x,-Bs.y,Bs.x,0,-Hs.y,Hs.x,0,-or.y,or.x,0];return!Lh(t,jr,Jr,$r,Hc)||(t=[1,0,0,0,1,0,0,0,1],!Lh(t,jr,Jr,$r,Hc))?!1:(zc.crossVectors(Bs,Hs),t=[zc.x,zc.y,zc.z],Lh(t,jr,Jr,$r,Hc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,bi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(bi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(hs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},hs=[new w,new w,new w,new w,new w,new w,new w,new w],bi=new w,Bc=new Jt,jr=new w,Jr=new w,$r=new w,Bs=new w,Hs=new w,or=new w,na=new w,Hc=new w,zc=new w,ar=new w;function Lh(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ar.fromArray(i,r);let a=s.x*Math.abs(ar.x)+s.y*Math.abs(ar.y)+s.z*Math.abs(ar.z),c=e.dot(ar),l=t.dot(ar),u=n.dot(ar);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var ln=new w,Vc=new Ce,Cx=0,Zt=class extends Ti{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Cd,this.updateRanges=[],this.gpuType=ti,this.version=0,this._normalizationScale=e!==void 0?Lu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Vc.fromBufferAttribute(this,t),Vc.applyMatrix3(e),this.setXY(t,Vc.x,Vc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix3(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix4(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyNormalMatrix(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.transformDirection(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Dd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Nd(e,this.array)}};var Ea=class extends Zt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ba=class extends Zt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Rt=class extends Zt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ix=new Jt,ia=new w,Dh=new w,kn=class{constructor(e=new w,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Ix.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ia.subVectors(e,this.center);let t=ia.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ia,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Dh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ia.copy(e.center).add(Dh)),this.expandByPoint(ia.copy(e.center).sub(Dh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Px=0,ci=new rt,Nh=new Ft,Qr=new w,$n=new Jt,sa=new Jt,vn=new w,Ot=class i extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Px++}),this.uuid=Di(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(nx(e)?ba:Ea)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new mt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ci.makeRotationFromQuaternion(e),this.applyMatrix4(ci),this}rotateX(e){return ci.makeRotationX(e),this.applyMatrix4(ci),this}rotateY(e){return ci.makeRotationY(e),this.applyMatrix4(ci),this}rotateZ(e){return ci.makeRotationZ(e),this.applyMatrix4(ci),this}translate(e,t,n){return ci.makeTranslation(e,t,n),this.applyMatrix4(ci),this}scale(e,t,n){return ci.makeScale(e,t,n),this.applyMatrix4(ci),this}lookAt(e){return Nh.lookAt(e),Nh.updateMatrix(),this.applyMatrix4(Nh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qr).negate(),this.translate(Qr.x,Qr.y,Qr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Rt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&$e("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new w(-1/0,-1/0,-1/0),new w(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];$n.setFromBufferAttribute(r),this.morphTargetsRelative?(vn.addVectors(this.boundingBox.min,$n.min),this.boundingBox.expandByPoint(vn),vn.addVectors(this.boundingBox.max,$n.max),this.boundingBox.expandByPoint(vn)):(this.boundingBox.expandByPoint($n.min),this.boundingBox.expandByPoint($n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new kn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new w,1/0);return}if(e){let n=this.boundingSphere.center;if($n.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];sa.setFromBufferAttribute(a),this.morphTargetsRelative?(vn.addVectors($n.min,sa.min),$n.expandByPoint(vn),vn.addVectors($n.max,sa.max),$n.expandByPoint(vn)):($n.expandByPoint(sa.min),$n.expandByPoint(sa.max))}$n.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)vn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(vn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)vn.fromBufferAttribute(a,l),c&&(Qr.fromBufferAttribute(e,l),vn.add(Qr)),s=Math.max(s,n.distanceToSquared(vn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Zt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let X=0;X<n.count;X++)a[X]=new w,c[X]=new w;let u=new w,h=new w,d=new w,f=new Ce,p=new Ce,x=new Ce,m=new w,g=new w;function E(X,B,V){l[X]=l[B]=l[V]=1,u.fromBufferAttribute(n,X),h.fromBufferAttribute(n,B),d.fromBufferAttribute(n,V),f.fromBufferAttribute(r,X),p.fromBufferAttribute(r,B),x.fromBufferAttribute(r,V),h.sub(u),d.sub(u),p.sub(f),x.sub(f);let k=1/(p.x*x.y-x.x*p.y);isFinite(k)&&(m.copy(h).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(k),g.copy(d).multiplyScalar(p.x).addScaledVector(h,-x.x).multiplyScalar(k),a[X].add(m),a[B].add(m),a[V].add(m),c[X].add(g),c[B].add(g),c[V].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let X=0,B=T.length;X<B;++X){let V=T[X],k=V.start,y=V.count;for(let M=k,Y=k+y;M<Y;M+=3)E(e.getX(M+0),e.getX(M+1),e.getX(M+2))}let b=new w,L=new w,I=new w,_=new w;function R(X){I.fromBufferAttribute(s,X),_.copy(I);let B=a[X];b.copy(B),b.sub(I.multiplyScalar(I.dot(B))).normalize(),L.crossVectors(_,B);let k=L.dot(c[X])<0?-1:1;o.setXYZW(X,b.x,b.y,b.z,k)}for(let X=0,B=n.count;X<B;++X)l[X]&&R(X);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Zt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new w,r=new w,o=new w,a=new w,c=new w,l=new w,u=new w,h=new w;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)vn.fromBufferAttribute(e,t),vn.normalize(),e.setXYZ(t,vn.x,vn.y,vn.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,d=new l.constructor(c.length*u),f=0,p=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*u;for(let g=0;g<u;g++)d[p++]=l[f++]}return new Zt(d,u,h)}if(this.index===null)return $e("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let d=l[u],f=e(d,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){let f=l[h];u.push(f.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},_r=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Cd,this.updateRanges=[],this.version=0,this.uuid=Di()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Rp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Rp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Rp(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Di()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var On=new w,ks=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Lu(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)On.fromBufferAttribute(this,t),On.applyMatrix4(e),this.setXYZ(t,On.x,On.y,On.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)On.fromBufferAttribute(this,t),On.applyNormalMatrix(e),this.setXYZ(t,On.x,On.y,On.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)On.fromBufferAttribute(this,t),On.transformDirection(e),this.setXYZ(t,On.x,On.y,On.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){va("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Zt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){va("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Dd(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Nd(e,this.data.array)}},Uh=new w,Lx=new w,Dx=new mt,wi=class{constructor(e=new w(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Uh.subVectors(n,t).cross(Lx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Uh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Dx.getNormalMatrix(e),s=this.coplanarPoint(Uh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Nx=0,Cn=class extends Ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nx++}),this.uuid=Di(),this.name="",this.type="Material",this.blending=Co,this.side=qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ud,this.blendDst=hd,this.blendEquation=Rr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=uo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=dl,this.stencilZFail=dl,this.stencilZPass=dl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){$e(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){$e(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Xe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new wi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ce().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ce().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},hi=class extends Cn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},eo,ra=new w,to=new w,no=new w,so=new Ce,oa=new Ce,Jm=new rt,kc=new w,aa=new w,Gc=new w,Cp=new Ce,Fh=new Ce,Ip=new Ce,Ai=class extends Ft{constructor(e=new hi){if(super(),this.isSprite=!0,this.type="Sprite",eo===void 0){eo=new Ot;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new _r(t,5);eo.setIndex([0,1,2,0,2,3]),eo.setAttribute("position",new ks(n,3,0,!1)),eo.setAttribute("uv",new ks(n,2,3,!1))}this.geometry=eo,this.material=e,this.center=new Ce(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ht('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),to.setFromMatrixScale(this.matrixWorld),Jm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),no.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&to.multiplyScalar(-no.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Wc(kc.set(-.5,-.5,0),no,o,to,s,r),Wc(aa.set(.5,-.5,0),no,o,to,s,r),Wc(Gc.set(.5,.5,0),no,o,to,s,r),Cp.set(0,0),Fh.set(1,0),Ip.set(1,1);let a=e.ray.intersectTriangle(kc,aa,Gc,!1,ra);if(a===null&&(Wc(aa.set(-.5,.5,0),no,o,to,s,r),Fh.set(0,1),a=e.ray.intersectTriangle(kc,Gc,aa,!1,ra),a===null))return;let c=e.ray.origin.distanceTo(ra);c<e.near||c>e.far||t.push({distance:c,point:ra.clone(),uv:ps.getInterpolation(ra,kc,aa,Gc,Cp,Fh,Ip,new Ce),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Wc(i,e,t,n,s,r){so.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(oa.x=r*so.x-s*so.y,oa.y=s*so.x+r*so.y):oa.copy(so),i.copy(e),i.x+=oa.x,i.y+=oa.y,i.applyMatrix4(Jm)}var ds=new w,Oh=new w,Xc=new w,qc=new w,Gs=class{constructor(e=new w,t=new w(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ds)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ds.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ds.copy(this.origin).addScaledVector(this.direction,t),ds.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Oh.copy(e).add(t).multiplyScalar(.5),Xc.copy(t).sub(e).normalize(),qc.copy(this.origin).sub(Oh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Xc),a=qc.dot(this.direction),c=-qc.dot(Xc),l=qc.lengthSq(),u=Math.abs(1-o*o),h,d,f,p;if(u>0)if(h=o*c-a,d=o*a-c,p=r*u,h>=0)if(d>=-p)if(d<=p){let x=1/u;h*=x,d*=x,f=h*(h+o*d+2*a)+d*(o*h+d+2*c)+l}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d<=-p?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l):d<=p?(h=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Oh).addScaledVector(Xc,d),f}intersectSphere(e,t){if(e.radius<0)return null;ds.subVectors(e.center,this.origin);let n=ds.dot(this.direction),s=ds.dot(ds)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ds)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,u=a.z,h=e.x-o.x,d=e.y-o.y,f=e.z-o.z,p=t.x-o.x,x=t.y-o.y,m=t.z-o.z,g=n.x-o.x,E=n.y-o.y,T=n.z-o.z,b=Math.abs(c),L=Math.abs(l),I=Math.abs(u),_,R,X,B,V,k,y,M,Y,W,H,oe;if(b>=L&&b>=I?(X=c,k=h,Y=p,oe=g,c>=0?(_=l,R=u,B=d,V=f,y=x,M=m,W=E,H=T):(_=u,R=l,B=f,V=d,y=m,M=x,W=T,H=E)):L>=I?(X=l,k=d,Y=x,oe=E,l>=0?(_=u,R=c,B=f,V=h,y=m,M=p,W=T,H=g):(_=c,R=u,B=h,V=f,y=p,M=m,W=g,H=T)):(X=u,k=f,Y=m,oe=T,u>=0?(_=c,R=l,B=h,V=d,y=p,M=x,W=g,H=E):(_=l,R=c,B=d,V=h,y=x,M=p,W=E,H=g)),X===0)return null;let K=_/X,se=R/X,ae=1/X,Ne=B-K*k,_e=V-se*k,J=y-K*Y,xe=M-se*Y,ve=W-K*oe,ue=H-se*oe,de=ve*xe-ue*J,fe=Ne*ue-_e*ve,Ee=J*_e-xe*Ne;if(s){if(de<0||fe<0||Ee<0)return null}else if((de<0||fe<0||Ee<0)&&(de>0||fe>0||Ee>0))return null;let Fe=de+fe+Ee;if(Fe===0)return null;let We=ae*(de*k+fe*Y+Ee*oe);return(Fe>0?We<0:We>0)?null:this.at(We/Fe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xt=class extends Cn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=Wl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Pp=new rt,cr=new Gs,Yc=new kn,Lp=new w,Zc=new w,Kc=new w,jc=new w,Bh=new w,Jc=new w,Dp=new w,$c=new w,Se=class extends Ft{constructor(e=new Ot,t=new xt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Jc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(Bh.fromBufferAttribute(h,e),o?Jc.addScaledVector(Bh,u):Jc.addScaledVector(Bh.sub(t),u))}t.add(Jc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Yc.copy(n.boundingSphere),Yc.applyMatrix4(r),cr.copy(e.ray).recast(e.near),!(Yc.containsPoint(cr.origin)===!1&&(cr.intersectSphere(Yc,Lp)===null||cr.origin.distanceToSquared(Lp)>(e.far-e.near)**2))&&(Pp.copy(r).invert(),cr.copy(e.ray).applyMatrix4(Pp),!(n.boundingBox!==null&&cr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,cr)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=o[m.materialIndex],E=Math.max(m.start,f.start),T=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let b=E,L=T;b<L;b+=3){let I=a.getX(b),_=a.getX(b+1),R=a.getX(b+2);s=Qc(this,g,e,n,l,u,h,I,_,R),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let E=a.getX(m),T=a.getX(m+1),b=a.getX(m+2);s=Qc(this,o,e,n,l,u,h,E,T,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=o[m.materialIndex],E=Math.max(m.start,f.start),T=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let b=E,L=T;b<L;b+=3){let I=b,_=b+1,R=b+2;s=Qc(this,g,e,n,l,u,h,I,_,R),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let E=m,T=m+1,b=m+2;s=Qc(this,o,e,n,l,u,h,E,T,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Ux(i,e,t,n,s,r,o,a){let c;if(e.side===pn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===qi,a),c===null)return null;$c.copy(a),$c.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo($c);return l<t.near||l>t.far?null:{distance:l,point:$c.clone(),object:i}}function Qc(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Zc),i.getVertexPosition(c,Kc),i.getVertexPosition(l,jc);let u=Ux(i,e,t,n,Zc,Kc,jc,Dp);if(u){let h=new w;ps.getBarycoord(Dp,Zc,Kc,jc,h),s&&(u.uv=ps.getInterpolatedAttribute(s,a,c,l,h,new Ce)),r&&(u.uv1=ps.getInterpolatedAttribute(r,a,c,l,h,new Ce)),o&&(u.normal=ps.getInterpolatedAttribute(o,a,c,l,h,new w),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new w,materialIndex:0};ps.getNormal(Zc,Kc,jc,d.normal),u.face=d,u.barycoord=h}return u}var ca=new Ut,Np=new Ut,Up=new Ut,Fx=new Ut,Fp=new rt,el=new w,Hh=new kn,Op=new rt,zh=new Gs,wa=class extends Se{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Yh,this.bindMatrix=new rt,this.bindMatrixInverse=new rt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Jt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,el),this.boundingBox.expandByPoint(el)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new kn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,el),this.boundingSphere.expandByPoint(el)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hh.copy(this.boundingSphere),Hh.applyMatrix4(s),e.ray.intersectsSphere(Hh)!==!1&&(Op.copy(s).invert(),zh.copy(e.ray).applyMatrix4(Op),!(this.boundingBox!==null&&zh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,zh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ut,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Yh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Nm?this.bindMatrixInverse.copy(this.bindMatrix).invert():$e("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Np.fromBufferAttribute(s.attributes.skinIndex,e),Up.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(ca.copy(t),t.set(0,0,0,0)):(ca.set(t.x,t.y,t.z,1),t.set(0,0,0)),ca.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Up.getComponent(r);if(o!==0){let a=Np.getComponent(r);Fp.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Fx.copy(ca).applyMatrix4(Fp),o)}}return t.isVector4&&(t.w=ca.w),t.applyMatrix4(this.bindMatrixInverse)}},yo=class extends Ft{constructor(){super(),this.isBone=!0,this.type="Bone"}},vo=class extends dn{constructor(e=null,t=1,n=1,s,r,o,a,c,l=on,u=on,h,d){super(null,o,a,c,l,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Bp=new rt,Ox=new rt,Ta=class i{constructor(e=[],t=[]){this.uuid=Di(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){$e("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new rt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new rt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Ox;Bp.multiplyMatrices(a,t[r]),Bp.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new vo(t,e,e,fi,ti);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&($e("Skeleton: No bone found with UUID:",r),o=new yo),this.bones.push(o),this.boneInverses.push(new rt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},xs=class extends Zt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ro=new rt,Hp=new rt,tl=[],zp=new Jt,Bx=new rt,la=new Se,ua=new kn,In=class extends Se{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new xs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Bx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Jt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ro),zp.copy(e.boundingBox).applyMatrix4(ro),this.boundingBox.union(zp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new kn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ro),ua.copy(e.boundingSphere).applyMatrix4(ro),this.boundingSphere.union(ua)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(la.geometry=this.geometry,la.material=this.material,la.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ua.copy(this.boundingSphere),ua.applyMatrix4(n),e.ray.intersectsSphere(ua)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ro),Hp.multiplyMatrices(n,ro),la.matrixWorld=Hp,la.raycast(e,tl);for(let o=0,a=tl.length;o<a;o++){let c=tl[o];c.instanceId=r,c.object=this,t.push(c)}tl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new xs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new vo(new Float32Array(s*this.count),s,this.count,Jl,ti));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},lr=new kn,Hx=new Ce(.5,.5),nl=new w,Ws=class{constructor(e=new wi,t=new wi,n=new wi,s=new wi,r=new wi,o=new wi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ui,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],d=r[6],f=r[7],p=r[8],x=r[9],m=r[10],g=r[11],E=r[12],T=r[13],b=r[14],L=r[15];if(s[0].setComponents(l-o,f-u,g-p,L-E).normalize(),s[1].setComponents(l+o,f+u,g+p,L+E).normalize(),s[2].setComponents(l+a,f+h,g+x,L+T).normalize(),s[3].setComponents(l-a,f-h,g-x,L-T).normalize(),n)s[4].setComponents(c,d,m,b).normalize(),s[5].setComponents(l-c,f-d,g-m,L-b).normalize();else if(s[4].setComponents(l-c,f-d,g-m,L-b).normalize(),t===ui)s[5].setComponents(l+c,f+d,g+m,L+b).normalize();else if(t===fo)s[5].setComponents(c,d,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),lr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),lr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(lr)}intersectsSprite(e){lr.center.set(0,0,0);let t=Hx.distanceTo(e.center);return lr.radius=.7071067811865476+t,lr.applyMatrix4(e.matrixWorld),this.intersectsSphere(lr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(nl.x=s.normal.x>0?e.max.x:e.min.x,nl.y=s.normal.y>0?e.max.y:e.min.y,nl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(nl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Vp=new rt,El=class i{constructor(){this.coordinateSystem=ui,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Vp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ws),n[s].setFromProjectionMatrix(Vp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ws),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Xs=class extends Cn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},bl=new w,wl=new w,kp=new rt,ha=new Gs,il=new kn,Vh=new w,Gp=new w,yr=class extends Ft{constructor(e=new Ot,t=new Xs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)bl.fromBufferAttribute(t,s-1),wl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=bl.distanceTo(wl);e.setAttribute("lineDistance",new Rt(n,1))}else $e("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),il.copy(n.boundingSphere),il.applyMatrix4(s),il.radius+=r,e.ray.intersectsSphere(il)===!1)return;kp.copy(s).invert(),ha.copy(e.ray).applyMatrix4(kp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let x=f,m=p-1;x<m;x+=l){let g=u.getX(x),E=u.getX(x+1),T=sl(this,e,ha,c,g,E,x);T&&t.push(T)}if(this.isLineLoop){let x=u.getX(p-1),m=u.getX(f),g=sl(this,e,ha,c,x,m,p-1);g&&t.push(g)}}else{let f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let x=f,m=p-1;x<m;x+=l){let g=sl(this,e,ha,c,x,x+1,x);g&&t.push(g)}if(this.isLineLoop){let x=sl(this,e,ha,c,p-1,f,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function sl(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(bl.fromBufferAttribute(a,s),wl.fromBufferAttribute(a,r),t.distanceSqToSegment(bl,wl,Vh,Gp)>n)return;Vh.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Vh);if(!(l<e.near||l>e.far))return{distance:l,point:Gp.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Wp=new w,Xp=new w,vr=class extends yr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Wp.fromBufferAttribute(t,s),Xp.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Wp.distanceTo(Xp);e.setAttribute("lineDistance",new Rt(n,1))}else $e("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Aa=class extends yr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ki=class extends Cn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},qp=new rt,Kh=new Gs,rl=new kn,ol=new w,_s=class extends Ft{constructor(e=new Ot,t=new ki){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),rl.copy(n.boundingSphere),rl.applyMatrix4(s),rl.radius+=r,e.ray.intersectsSphere(rl)===!1)return;qp.copy(s).invert(),Kh.copy(e.ray).applyMatrix4(qp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let p=d,x=f;p<x;p++){let m=l.getX(p);ol.fromBufferAttribute(h,m),Yp(ol,m,c,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let p=d,x=f;p<x;p++)ol.fromBufferAttribute(h,p),Yp(ol,p,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Yp(i,e,t,n,s,r,o){let a=Kh.distanceSqToPoint(i);if(a<t){let c=new w;Kh.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Ra=class extends dn{constructor(e=[],t=Cr,n,s,r,o,a,c,l,u){super(e,t,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},bn=class extends dn{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ys=class extends dn{constructor(e,t,n=Pi,s,r,o,a=on,c=on,l,u=gs,h=1){if(u!==gs&&u!==Ts)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new go(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ca=class extends ys{constructor(e,t=Pi,n=Cr,s,r,o=on,a=on,c,l=gs){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ia=class extends dn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ft=class i extends Ot{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Rt(l,3)),this.setAttribute("normal",new Rt(u,3)),this.setAttribute("uv",new Rt(h,2));function p(x,m,g,E,T,b,L,I,_,R,X){let B=b/_,V=L/R,k=b/2,y=L/2,M=I/2,Y=_+1,W=R+1,H=0,oe=0,K=new w;for(let se=0;se<W;se++){let ae=se*V-y;for(let Ne=0;Ne<Y;Ne++){let _e=Ne*B-k;K[x]=_e*E,K[m]=ae*T,K[g]=M,l.push(K.x,K.y,K.z),K[x]=0,K[m]=0,K[g]=I>0?1:-1,u.push(K.x,K.y,K.z),h.push(Ne/_),h.push(1-se/R),H+=1}}for(let se=0;se<R;se++)for(let ae=0;ae<_;ae++){let Ne=d+ae+Y*se,_e=d+ae+Y*(se+1),J=d+(ae+1)+Y*(se+1),xe=d+(ae+1)+Y*se;c.push(Ne,_e,xe),c.push(_e,J,xe),oe+=6}a.addGroup(f,oe,X),f+=oe,d+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Gn=class i extends Ot{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new w,u=new Ce;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let f=n+h/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Rt(o,3)),this.setAttribute("normal",new Rt(a,3)),this.setAttribute("uv",new Rt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},$t=class i extends Ot{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],p=0,x=[],m=n/2,g=0;E(),o===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new Rt(h,3)),this.setAttribute("normal",new Rt(d,3)),this.setAttribute("uv",new Rt(f,2));function E(){let b=new w,L=new w,I=0,_=(t-e)/n;for(let R=0;R<=r;R++){let X=[],B=R/r,V=B*(t-e)+e;for(let k=0;k<=s;k++){let y=k/s,M=y*c+a,Y=Math.sin(M),W=Math.cos(M);L.x=V*Y,L.y=-B*n+m,L.z=V*W,h.push(L.x,L.y,L.z),b.set(Y,_,W).normalize(),d.push(b.x,b.y,b.z),f.push(y,1-B),X.push(p++)}x.push(X)}for(let R=0;R<s;R++)for(let X=0;X<r;X++){let B=x[X][R],V=x[X+1][R],k=x[X+1][R+1],y=x[X][R+1];(e>0||X!==0)&&(u.push(B,V,y),I+=3),(t>0||X!==r-1)&&(u.push(V,k,y),I+=3)}l.addGroup(g,I,0),g+=I}function T(b){let L=p,I=new Ce,_=new w,R=0,X=b===!0?e:t,B=b===!0?1:-1;for(let k=1;k<=s;k++)h.push(0,m*B,0),d.push(0,B,0),f.push(.5,.5),p++;let V=p;for(let k=0;k<=s;k++){let M=k/s*c+a,Y=Math.cos(M),W=Math.sin(M);_.x=X*W,_.y=m*B,_.z=X*Y,h.push(_.x,_.y,_.z),d.push(0,B,0),I.x=Y*.5+.5,I.y=W*.5*B+.5,f.push(I.x,I.y),p++}for(let k=0;k<s;k++){let y=L+k,M=V+k;b===!0?u.push(M,M+1,y):u.push(M+1,M,y),R+=3}l.addGroup(g,R,b===!0?1:2),g+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ri=class i extends $t{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ei=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){$e("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],d=n[s+1]-u,f=(o-u)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new Ce:new w);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new w,s=[],r=[],o=[],a=new w,c=new rt;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new w)}r[0]=new w,o[0]=new w;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Et(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Et(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Mo=class extends ei{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Ce){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*u-f*h+this.aX,l=d*h+f*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Tl=class extends Mo{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ud(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let d=(o-r)/l-(a-r)/(l+u)+(a-o)/u,f=(a-o)/u-(c-o)/(u+h)+(c-a)/h;d*=u,f*=u,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Zp=new w,Kp=new w,kh=new Ud,Gh=new Ud,Wh=new Ud,Al=class extends ei{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new w){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(Kp.subVectors(s[0],s[1]).add(s[0]),l=Kp);let h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Zp.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Zp),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(h),f),x=Math.pow(h.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(u),f);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),kh.initNonuniformCatmullRom(l.x,h.x,d.x,u.x,p,x,m),Gh.initNonuniformCatmullRom(l.y,h.y,d.y,u.y,p,x,m),Wh.initNonuniformCatmullRom(l.z,h.z,d.z,u.z,p,x,m)}else this.curveType==="catmullrom"&&(kh.initCatmullRom(l.x,h.x,d.x,u.x,this.tension),Gh.initCatmullRom(l.y,h.y,d.y,u.y,this.tension),Wh.initCatmullRom(l.z,h.z,d.z,u.z,this.tension));return n.set(kh.calc(c),Gh.calc(c),Wh.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new w().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function jp(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function zx(i,e){let t=1-i;return t*t*e}function Vx(i,e){return 2*(1-i)*i*e}function kx(i,e){return i*i*e}function ga(i,e,t,n){return zx(i,e)+Vx(i,t)+kx(i,n)}function Gx(i,e){let t=1-i;return t*t*t*e}function Wx(i,e){let t=1-i;return 3*t*t*i*e}function Xx(i,e){return 3*(1-i)*i*i*e}function qx(i,e){return i*i*i*e}function xa(i,e,t,n,s){return Gx(i,e)+Wx(i,t)+Xx(i,n)+qx(i,s)}var Pa=class extends ei{constructor(e=new Ce,t=new Ce,n=new Ce,s=new Ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ce){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(xa(e,s.x,r.x,o.x,a.x),xa(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Rl=class extends ei{constructor(e=new w,t=new w,n=new w,s=new w){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new w){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(xa(e,s.x,r.x,o.x,a.x),xa(e,s.y,r.y,o.y,a.y),xa(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},La=class extends ei{constructor(e=new Ce,t=new Ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ce){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cl=class extends ei{constructor(e=new w,t=new w){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new w){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new w){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Da=class extends ei{constructor(e=new Ce,t=new Ce,n=new Ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ce){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ga(e,s.x,r.x,o.x),ga(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Il=class extends ei{constructor(e=new w,t=new w,n=new w){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new w){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ga(e,s.x,r.x,o.x),ga(e,s.y,r.y,o.y),ga(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Na=class extends ei{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ce){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(jp(a,c.x,l.x,u.x,h.x),jp(a,c.y,l.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ce().fromArray(s))}return this}},jh=Object.freeze({__proto__:null,ArcCurve:Tl,CatmullRomCurve3:Al,CubicBezierCurve:Pa,CubicBezierCurve3:Rl,EllipseCurve:Mo,LineCurve:La,LineCurve3:Cl,QuadraticBezierCurve:Da,QuadraticBezierCurve3:Il,SplineCurve:Na}),Pl=class extends ei{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new jh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new jh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ua=class extends Pl{constructor(e){super(),this.type="Path",this.currentPoint=new Ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new La(this.currentPoint.clone(),new Ce(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Da(this.currentPoint.clone(),new Ce(e,t),new Ce(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Pa(this.currentPoint.clone(),new Ce(e,t),new Ce(n,s),new Ce(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Na(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new Mo(e,t,n,s,r,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},So=class extends Ua{constructor(e){super(e),this.uuid=Di(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ua().fromJSON(s))}return this}};function Yx(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=$m(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=$x(i,e,r,t)),i.length>80*t){a=i[0],c=i[1];let u=a,h=c;for(let d=t;d<s;d+=t){let f=i[d],p=i[d+1];f<a&&(a=f),p<c&&(c=p),f>u&&(u=f),p>h&&(h=p)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return Fa(r,o,t,a,c,l,0),o}function $m(i,e,t,n,s){let r;if(s===l_(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Jp(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Jp(o/n|0,i[o],i[o+1],r);return r&&Eo(r,r.next)&&(Ba(r),r=r.next),r}function Mr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Eo(t,t.next)||en(t.prev,t,t.next)===0)){if(Ba(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Fa(i,e,t,n,s,r,o){if(!i)return;!o&&r&&i_(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Kx(i,n,s,r):Zx(i)){e.push(c.i,i.i,l.i),Ba(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=jx(Mr(i),e),Fa(i,e,t,n,s,r,2)):o===2&&Jx(i,e,t,n,s,r):Fa(Mr(i),e,t,n,s,r,1);break}}}function Zx(i){let e=i.prev,t=i,n=i.next;if(en(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=Math.min(s,r,o),h=Math.min(a,c,l),d=Math.max(s,r,o),f=Math.max(a,c,l),p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=d&&p.y>=h&&p.y<=f&&da(s,a,r,c,o,l,p.x,p.y)&&en(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Kx(i,e,t,n){let s=i.prev,r=i,o=i.next;if(en(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,h=r.y,d=o.y,f=Math.min(a,c,l),p=Math.min(u,h,d),x=Math.max(a,c,l),m=Math.max(u,h,d),g=Jh(f,p,e,t,n),E=Jh(x,m,e,t,n),T=i.prevZ,b=i.nextZ;for(;T&&T.z>=g&&b&&b.z<=E;){if(T.x>=f&&T.x<=x&&T.y>=p&&T.y<=m&&T!==s&&T!==o&&da(a,u,c,h,l,d,T.x,T.y)&&en(T.prev,T,T.next)>=0||(T=T.prevZ,b.x>=f&&b.x<=x&&b.y>=p&&b.y<=m&&b!==s&&b!==o&&da(a,u,c,h,l,d,b.x,b.y)&&en(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;T&&T.z>=g;){if(T.x>=f&&T.x<=x&&T.y>=p&&T.y<=m&&T!==s&&T!==o&&da(a,u,c,h,l,d,T.x,T.y)&&en(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;b&&b.z<=E;){if(b.x>=f&&b.x<=x&&b.y>=p&&b.y<=m&&b!==s&&b!==o&&da(a,u,c,h,l,d,b.x,b.y)&&en(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function jx(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Eo(n,s)&&eg(n,t,t.next,s)&&Oa(n,s)&&Oa(s,n)&&(e.push(n.i,t.i,s.i),Ba(t),Ba(t.next),t=i=s),t=t.next}while(t!==i);return Mr(t)}function Jx(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&o_(o,a)){let c=tg(o,a);o=Mr(o,o.next),c=Mr(c,c.next),Fa(o,e,t,n,s,r,0),Fa(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function $x(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=$m(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(r_(l))}s.sort(Qx);for(let r=0;r<s.length;r++)t=e_(s[r],t);return t}function Qx(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function e_(i,e){let t=t_(i,e);if(!t)return e;let n=tg(t,i);return Mr(n,n.next),Mr(t,t.next)}function t_(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Eo(i,t))return t;do{if(Eo(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Qm(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let h=Math.abs(s-t.y)/(n-t.x);Oa(t,i)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&n_(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function n_(i,e){return en(i.prev,i,e.prev)<0&&en(e.next,i,i.next)<0}function i_(i,e,t,n){let s=i;do s.z===0&&(s.z=Jh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,s_(s)}function s_(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Jh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function r_(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Qm(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function da(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Qm(i,e,t,n,s,r,o,a)}function o_(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!a_(i,e)&&(Oa(i,e)&&Oa(e,i)&&c_(i,e)&&(en(i.prev,i,e.prev)||en(i,e.prev,e))||Eo(i,e)&&en(i.prev,i,i.next)>0&&en(e.prev,e,e.next)>0)}function en(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Eo(i,e){return i.x===e.x&&i.y===e.y}function eg(i,e,t,n){let s=cl(en(i,e,t)),r=cl(en(i,e,n)),o=cl(en(t,n,i)),a=cl(en(t,n,e));return!!(s!==r&&o!==a||s===0&&al(i,t,e)||r===0&&al(i,n,e)||o===0&&al(t,i,n)||a===0&&al(t,e,n))}function al(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function cl(i){return i>0?1:i<0?-1:0}function a_(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&eg(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Oa(i,e){return en(i.prev,i,i.next)<0?en(i,e,i.next)>=0&&en(i,i.prev,e)>=0:en(i,e,i.prev)<0||en(i,i.next,e)<0}function c_(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function tg(i,e){let t=$h(i.i,i.x,i.y),n=$h(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Jp(i,e,t,n){let s=$h(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ba(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function $h(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function l_(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Qh=class{static triangulate(e,t,n=2){return Yx(e,t,n)}},dr=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];$p(e),Qp(n,e);let o=e.length;t.forEach($p);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,Qp(n,t[c]);let a=Qh.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function $p(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Qp(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var bo=class i extends Ot{constructor(e=new So([new Ce(.5,.5),new Ce(-.5,.5),new Ce(-.5,-.5),new Ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new Rt(s,3)),this.setAttribute("uv",new Rt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,E=t.UVGenerator!==void 0?t.UVGenerator:u_,T,b=!1,L,I,_,R;if(g){T=g.getSpacedPoints(u),b=!0,d=!1;let Q=g.isCatmullRomCurve3?g.closed:!1;L=g.computeFrenetFrames(u,Q),I=new w,_=new w,R=new w}d||(m=0,f=0,p=0,x=0);let X=a.extractPoints(l),B=X.shape,V=X.holes;if(!dr.isClockWise(B)){B=B.reverse();for(let Q=0,le=V.length;Q<le;Q++){let me=V[Q];dr.isClockWise(me)&&(V[Q]=me.reverse())}}function y(Q){let me=10000000000000001e-36,Te=Q[0];for(let j=1;j<=Q.length;j++){let Ge=j%Q.length,Oe=Q[Ge],et=Oe.x-Te.x,it=Oe.y-Te.y,ut=et*et+it*it,G=Math.max(Math.abs(Oe.x),Math.abs(Oe.y),Math.abs(Te.x),Math.abs(Te.y)),ot=me*G*G;if(ut<=ot){Q.splice(Ge,1),j--;continue}Te=Oe}}y(B),V.forEach(y);let M=V.length,Y=B;for(let Q=0;Q<M;Q++){let le=V[Q];B=B.concat(le)}function W(Q,le,me){return le||ht("ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(le,me)}let H=B.length;function oe(Q,le,me){let Te,j,Ge,Oe=Q.x-le.x,et=Q.y-le.y,it=me.x-Q.x,ut=me.y-Q.y,G=Oe*Oe+et*et,ot=Oe*ut-et*it;if(Math.abs(ot)>Number.EPSILON){let je=Math.sqrt(G),pt=Math.sqrt(it*it+ut*ut),Pe=le.x-et/je,Ht=le.y+Oe/je,Ye=me.x-ut/pt,st=me.y+it/pt,U=((Ye-Pe)*ut-(st-Ht)*it)/(Oe*ut-et*it);Te=Pe+Oe*U-Q.x,j=Ht+et*U-Q.y;let A=Te*Te+j*j;if(A<=2)return new Ce(Te,j);Ge=Math.sqrt(A/2)}else{let je=!1;Oe>Number.EPSILON?it>Number.EPSILON&&(je=!0):Oe<-Number.EPSILON?it<-Number.EPSILON&&(je=!0):Math.sign(et)===Math.sign(ut)&&(je=!0),je?(Te=-et,j=Oe,Ge=Math.sqrt(G)):(Te=Oe,j=et,Ge=Math.sqrt(G/2))}return new Ce(Te/Ge,j/Ge)}let K=[];for(let Q=0,le=Y.length,me=le-1,Te=Q+1;Q<le;Q++,me++,Te++)me===le&&(me=0),Te===le&&(Te=0),K[Q]=oe(Y[Q],Y[me],Y[Te]);let se=[],ae,Ne=K.concat();for(let Q=0,le=M;Q<le;Q++){let me=V[Q];ae=[];for(let Te=0,j=me.length,Ge=j-1,Oe=Te+1;Te<j;Te++,Ge++,Oe++)Ge===j&&(Ge=0),Oe===j&&(Oe=0),ae[Te]=oe(me[Te],me[Ge],me[Oe]);se.push(ae),Ne=Ne.concat(ae)}let _e;if(m===0)_e=dr.triangulateShape(Y,V);else{let Q=[],le=[];for(let me=0;me<m;me++){let Te=me/m,j=f*Math.cos(Te*Math.PI/2),Ge=p*Math.sin(Te*Math.PI/2)+x;for(let Oe=0,et=Y.length;Oe<et;Oe++){let it=W(Y[Oe],K[Oe],Ge);fe(it.x,it.y,-j),Te===0&&Q.push(it)}for(let Oe=0,et=M;Oe<et;Oe++){let it=V[Oe];ae=se[Oe];let ut=[];for(let G=0,ot=it.length;G<ot;G++){let je=W(it[G],ae[G],Ge);fe(je.x,je.y,-j),Te===0&&ut.push(je)}Te===0&&le.push(ut)}}_e=dr.triangulateShape(Q,le)}let J=_e.length,xe=p+x;for(let Q=0;Q<H;Q++){let le=d?W(B[Q],Ne[Q],xe):B[Q];b?(_.copy(L.normals[0]).multiplyScalar(le.x),I.copy(L.binormals[0]).multiplyScalar(le.y),R.copy(T[0]).add(_).add(I),fe(R.x,R.y,R.z)):fe(le.x,le.y,0)}for(let Q=1;Q<=u;Q++)for(let le=0;le<H;le++){let me=d?W(B[le],Ne[le],xe):B[le];b?(_.copy(L.normals[Q]).multiplyScalar(me.x),I.copy(L.binormals[Q]).multiplyScalar(me.y),R.copy(T[Q]).add(_).add(I),fe(R.x,R.y,R.z)):fe(me.x,me.y,h/u*Q)}for(let Q=m-1;Q>=0;Q--){let le=Q/m,me=f*Math.cos(le*Math.PI/2),Te=p*Math.sin(le*Math.PI/2)+x;for(let j=0,Ge=Y.length;j<Ge;j++){let Oe=W(Y[j],K[j],Te);fe(Oe.x,Oe.y,h+me)}for(let j=0,Ge=V.length;j<Ge;j++){let Oe=V[j];ae=se[j];for(let et=0,it=Oe.length;et<it;et++){let ut=W(Oe[et],ae[et],Te);b?fe(ut.x,ut.y+T[u-1].y,T[u-1].x+me):fe(ut.x,ut.y,h+me)}}}ve(),ue();function ve(){let Q=s.length/3;if(d){let le=0,me=H*le;for(let Te=0;Te<J;Te++){let j=_e[Te];Ee(j[2]+me,j[1]+me,j[0]+me)}le=u+m*2,me=H*le;for(let Te=0;Te<J;Te++){let j=_e[Te];Ee(j[0]+me,j[1]+me,j[2]+me)}}else{for(let le=0;le<J;le++){let me=_e[le];Ee(me[2],me[1],me[0])}for(let le=0;le<J;le++){let me=_e[le];Ee(me[0]+H*u,me[1]+H*u,me[2]+H*u)}}n.addGroup(Q,s.length/3-Q,0)}function ue(){let Q=s.length/3,le=0;de(Y,le),le+=Y.length;for(let me=0,Te=V.length;me<Te;me++){let j=V[me];de(j,le),le+=j.length}n.addGroup(Q,s.length/3-Q,1)}function de(Q,le){let me=Q.length;for(;--me>=0;){let Te=me,j=me-1;j<0&&(j=Q.length-1);for(let Ge=0,Oe=u+m*2;Ge<Oe;Ge++){let et=H*Ge,it=H*(Ge+1),ut=le+Te+et,G=le+j+et,ot=le+j+it,je=le+Te+it;Fe(ut,G,ot,je)}}}function fe(Q,le,me){c.push(Q),c.push(le),c.push(me)}function Ee(Q,le,me){We(Q),We(le),We(me);let Te=s.length/3,j=E.generateTopUV(n,s,Te-3,Te-2,Te-1);ke(j[0]),ke(j[1]),ke(j[2])}function Fe(Q,le,me,Te){We(Q),We(le),We(Te),We(le),We(me),We(Te);let j=s.length/3,Ge=E.generateSideWallUV(n,s,j-6,j-3,j-2,j-1);ke(Ge[0]),ke(Ge[1]),ke(Ge[3]),ke(Ge[1]),ke(Ge[2]),ke(Ge[3])}function We(Q){s.push(c[Q*3+0]),s.push(c[Q*3+1]),s.push(c[Q*3+2])}function ke(Q){r.push(Q.x),r.push(Q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return h_(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new jh[s.type]().fromJSON(s)),new i(n,e.options)}},u_={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],u=e[s*3+1];return[new Ce(r,o),new Ce(a,c),new Ce(l,u)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],h=e[n*3+2],d=e[s*3],f=e[s*3+1],p=e[s*3+2],x=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new Ce(o,1-c),new Ce(l,1-h),new Ce(d,1-p),new Ce(x,1-g)]:[new Ce(a,1-c),new Ce(u,1-h),new Ce(f,1-p),new Ce(m,1-g)]}};function h_(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var fn=class i extends Ot{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=e/a,d=t/c,f=[],p=[],x=[],m=[];for(let g=0;g<u;g++){let E=g*d-o;for(let T=0;T<l;T++){let b=T*h-r;p.push(b,-E,0),x.push(0,0,1),m.push(T/a),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let E=0;E<a;E++){let T=E+l*g,b=E+l*(g+1),L=E+1+l*(g+1),I=E+1+l*g;f.push(T,b,I),f.push(b,L,I)}this.setIndex(f),this.setAttribute("position",new Rt(p,3)),this.setAttribute("normal",new Rt(x,3)),this.setAttribute("uv",new Rt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Ha=class i extends Ot{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],u=[],h=e,d=(t-e)/s,f=new w,p=new Ce;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let g=r+m/n*o;f.x=h*Math.cos(g),f.y=h*Math.sin(g),c.push(f.x,f.y,f.z),l.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,u.push(p.x,p.y)}h+=d}for(let x=0;x<s;x++){let m=x*(n+1);for(let g=0;g<n;g++){let E=g+m,T=E,b=E+n+1,L=E+n+2,I=E+1;a.push(T,b,I),a.push(b,L,I)}}this.setIndex(a),this.setAttribute("position",new Rt(c,3)),this.setAttribute("normal",new Rt(l,3)),this.setAttribute("uv",new Rt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var an=class i extends Ot{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new w,d=new w,f=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let E=[],T=g/n,b=o+T*a,L=e*Math.cos(b),I=Math.sqrt(e*e-L*L),_=0;g===0&&o===0?_=.5/t:g===n&&c===Math.PI&&(_=-.5/t);for(let R=0;R<=t;R++){let X=R/t,B=s+X*r;h.x=-I*Math.cos(B),h.y=L,h.z=I*Math.sin(B),p.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),m.push(X+_,1-T),E.push(l++)}u.push(E)}for(let g=0;g<n;g++)for(let E=0;E<t;E++){let T=u[g][E+1],b=u[g][E],L=u[g+1][E],I=u[g+1][E+1];(g!==0||o>0)&&f.push(T,b,I),(g!==n-1||c<Math.PI)&&f.push(b,L,I)}this.setIndex(f),this.setAttribute("position",new Rt(p,3)),this.setAttribute("normal",new Rt(x,3)),this.setAttribute("uv",new Rt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var vs=class i extends Ot{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],u=[],h=[],d=new w,f=new w,p=new w;for(let x=0;x<=n;x++){let m=o+x/n*a;for(let g=0;g<=s;g++){let E=g/s*r;f.x=(e+t*Math.cos(m))*Math.cos(E),f.y=(e+t*Math.cos(m))*Math.sin(E),f.z=t*Math.sin(m),l.push(f.x,f.y,f.z),d.x=e*Math.cos(E),d.y=e*Math.sin(E),p.subVectors(f,d).normalize(),u.push(p.x,p.y,p.z),h.push(g/s),h.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){let g=(s+1)*x+m-1,E=(s+1)*(x-1)+m-1,T=(s+1)*(x-1)+m,b=(s+1)*x+m;c.push(g,E,b),c.push(E,T,b)}this.setIndex(c),this.setAttribute("position",new Rt(l,3)),this.setAttribute("normal",new Rt(u,3)),this.setAttribute("uv",new Rt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Lr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(em(s))s.isRenderTargetTexture?($e("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(em(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Pn(i){let e={};for(let t=0;t<i.length;t++){let n=Lr(i[t]);for(let s in n)e[s]=n[s]}return e}function em(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function d_(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Fd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:St.workingColorSpace}var ng={clone:Lr,merge:Pn},f_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,p_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Gi=class extends Cn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=f_,this.fragmentShader=p_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Lr(e.uniforms),this.uniformsGroups=d_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Xe().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ce().fromArray(s.value);break;case"v3":this.uniforms[n].value=new w().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ut().fromArray(s.value);break;case"m3":this.uniforms[n].value=new mt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new rt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ll=class extends Gi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},_t=class extends Cn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ic,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},zn=class extends _t{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ce(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Et(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Xe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Xe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Xe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return fr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){fr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Vn=class extends Cn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ic,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=Wl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Dl=class extends Cn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Nl=class extends Cn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Vs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function fa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function m_(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function tm(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function g_(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Wi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ul=class extends Wi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ur,endingEnd:ur}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case hr:r=e,a=2*t-n;break;case _a:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case hr:o=e,c=2*n-t;break;case _a:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),x=p*p,m=x*p,g=-d*m+2*d*x-d*p,E=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*p+1,T=(-1-f)*m+(1.5+f)*x+.5*p,b=f*m-f*x;for(let L=0;L!==a;++L)r[L]=g*o[u+L]+E*o[l+L]+T*o[c+L]+b*o[h+L];return r}},za=class extends Wi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(s-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[l+d]*h+o[c+d]*u;return r}},Fl=class extends Wi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ol=class extends Wi{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(n-t)/(s-t),x=1-p;for(let m=0;m!==a;++m)r[m]=o[l+m]*x+o[c+m]*p;return r}let d=a*2,f=e-1;for(let p=0;p!==a;++p){let x=o[l+p],m=o[c+p],g=f*d+p*2,E=h[g],T=h[g+1],b=e*d+p*2,L=u[b],I=u[b+1],_=__(n,t,E,L,s);r[p]=ig(_,x,T,I,m)}return r}};function ig(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function x_(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function __(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=ig(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let c=x_(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var Wn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Vs(t,this.TimeBufferType),this.values=Vs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Vs(e.times,Array),values:Vs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),fa(e.settings)&&(n.settings={inTangents:Vs(e.settings.inTangents,Array),outTangents:Vs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Fl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new za(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ul(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ol(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case pr:t=this.InterpolantFactoryMethodDiscrete;break;case mr:t=this.InterpolantFactoryMethodLinear;break;case hl:t=this.InterpolantFactoryMethodSmooth;break;case Zh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return $e("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return pr;case this.InterpolantFactoryMethodLinear:return mr;case this.InterpolantFactoryMethodSmooth:return hl;case this.InterpolantFactoryMethodBezier:return Zh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;fa(this.settings)&&(nm(this.settings.inTangents,e),nm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;fa(this.settings)&&(im(this.settings.inTangents,e),im(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ht("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ht("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){ht("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){ht("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&ix(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){ht("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===hl,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let h=a*n,d=h-n,f=h+n;for(let p=0;p!==n;++p){let x=t[h+p];if(x!==t[d+p]||x!==t[f+p]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,fa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function nm(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function im(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Wn.prototype.ValueTypeName="";Wn.prototype.TimeBufferType=Float32Array;Wn.prototype.ValueBufferType=Float32Array;Wn.prototype.DefaultInterpolation=mr;var Ms=class extends Wn{constructor(e,t,n){super(e,t,n)}};Ms.prototype.ValueTypeName="bool";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=pr;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Va=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}};Va.prototype.ValueTypeName="color";var Ss=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}};Ss.prototype.ValueTypeName="number";var Bl=class extends Wi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)dt.slerpFlat(r,0,o,l-a,o,l,c);return r}},Es=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Bl(this.times,this.values,this.getValueSize(),e)}};Es.prototype.ValueTypeName="quaternion";Es.prototype.InterpolantFactoryMethodSmooth=void 0;var bs=class extends Wn{constructor(e,t,n){super(e,t,n)}};bs.prototype.ValueTypeName="string";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=pr;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var qs=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}};qs.prototype.ValueTypeName="vector";var Sr=class{constructor(e="",t=-1,n=[],s=Pu){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Di(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(v_(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Wn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let u=m_(c);c=tm(c,1,u),l=tm(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Ss(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(r);if(u&&u.length>1){let h=u[1],d=s[h];d||(s[h]=d=[]),d.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function y_(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ss;case"vector":case"vector2":case"vector3":case"vector4":return qs;case"color":return Va;case"quaternion":return Es;case"bool":case"boolean":return Ms;case"string":return bs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function v_(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=y_(i.type);if(i.times===void 0){let n=[],s=[];g_(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),fa(i.settings)&&(t.settings={inTangents:Vs(i.settings.inTangents,Float32Array),outTangents:Vs(i.settings.outTangents,Float32Array)}),t}var zi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(sm(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!sm(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function sm(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Hl=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let f=l[h],p=l[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},sg=new Hl,Xi=class{constructor(e){this.manager=e!==void 0?e:sg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Xi.DEFAULT_MATERIAL_NAME="__DEFAULT";var fs={},ed=class extends Error{constructor(e,t){super(e),this.response=t}},wo=class extends Xi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=zi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(fs[e]!==void 0){fs[e].push({onLoad:t,onProgress:n,onError:s});return}fs[e]=[],fs[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&$e("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=fs[e],h=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,x=0,m=new ReadableStream({start(g){E();function E(){h.read().then(({done:T,value:b})=>{if(T)g.close();else{x+=b.byteLength;let L=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:f});for(let I=0,_=u.length;I<_;I++){let R=u[I];R.onProgress&&R.onProgress(L)}g.enqueue(b),E()}},T=>{g.error(T)})}}});return new Response(m)}else throw new ed(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a==="")return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(p=>f.decode(p))}}}).then(l=>{zi.add(`file:${e}`,l);let u=fs[e];delete fs[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(l)}}).catch(l=>{let u=fs[e];if(u===void 0)throw this.manager.itemError(e),l;delete fs[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var oo=new WeakMap,zl=class extends Xi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=zi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=oo.get(o);h===void 0&&(h=[],oo.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=po("img");function c(){u(),t&&t(this);let h=oo.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}oo.delete(this),r.manager.itemEnd(e)}function l(h){u(),s&&s(h),zi.remove(`image:${e}`);let d=oo.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(h)}oo.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),zi.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var ka=class extends Xi{constructor(e){super(e)}load(e,t,n,s){let r=new dn,o=new zl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Er=class extends Ft{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ga=class extends Er{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Xh=new rt,rm=new w,om=new w,To=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ce(512,512),this.mapType=Xn,this.map=null,this.mapPass=null,this.matrix=new rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ws,this._frameExtents=new Ce(1,1),this._viewportCount=1,this._viewports=[new Ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;rm.setFromMatrixPosition(e.matrixWorld),t.position.copy(rm),om.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(om),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Xh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Xh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===fo||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(Xh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ll=new w,ul=new dt,Hi=new w,Wa=class extends Ft{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rt,this.projectionMatrix=new rt,this.projectionMatrixInverse=new rt,this.coordinateSystem=ui,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ll,ul,Hi),Hi.x===1&&Hi.y===1&&Hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ll,ul,Hi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ll,ul,Hi),Hi.x===1&&Hi.y===1&&Hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ll,ul,Hi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},zs=new w,am=new Ce,cm=new Ce,un=class extends Wa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=gr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(pa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return gr*2*Math.atan(Math.tan(pa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){zs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(zs.x,zs.y).multiplyScalar(-e/zs.z),zs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zs.x,zs.y).multiplyScalar(-e/zs.z)}getViewSize(e,t){return this.getViewBounds(e,am,cm),t.subVectors(cm,am)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(pa*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},td=class extends To{constructor(){super(new un(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=gr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},br=class extends Er{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.target=new Ft,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new td}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},nd=class extends To{constructor(){super(new un(90,1,.5,500)),this.isPointLightShadow=!0}},wr=class extends Er{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new nd}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Tr=class extends Wa{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},id=class extends To{constructor(){super(new Tr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ys=class extends Er{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.target=new Ft,this.shadow=new id}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ws=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var qh=new WeakMap,Xa=class extends Xi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&$e("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&$e("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=zi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{qh.has(o)===!0?(s&&s(qh.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return zi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),qh.set(c,l),zi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});zi.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ao=-90,co=1,Ao=class extends Ft{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new un(ao,co,e,t);s.layers=this.layers,this.add(s);let r=new un(ao,co,e,t);r.layers=this.layers,this.add(r);let o=new un(ao,co,e,t);o.layers=this.layers,this.add(o);let a=new un(ao,co,e,t);a.layers=this.layers,this.add(a);let c=new un(ao,co,e,t);c.layers=this.layers,this.add(c);let l=new un(ao,co,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===ui)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===fo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Vl=class extends un{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var kl=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,o;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=t*this._origIndex;this._mixBufferRegion(n,s,c,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){a.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,o=s;r!==o;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,s){dt.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let o=this._workIndex*r;dt.multiplyQuaternionsFlat(e,o,e,t,e,n),dt.slerpFlat(e,t,e,t,e,o,s)}_lerp(e,t,n,s,r){let o=1-s;for(let a=0;a!==r;++a){let c=t+a;e[c]=e[c]*o+e[n+a]*s}}_lerpAdditive(e,t,n,s,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*s}}},Od="\\[\\]\\.:\\/",M_=new RegExp("["+Od+"]","g"),Bd="[^"+Od+"]",S_="[^"+Od.replace("\\.","")+"]",E_=/((?:WC+[\/:])*)/.source.replace("WC",Bd),b_=/(WCOD+)?/.source.replace("WCOD",S_),w_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bd),T_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bd),A_=new RegExp("^"+E_+b_+w_+T_+"$"),R_=["material","materials","bones","map"],sd=class{constructor(e,t,n){let s=n||kt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},kt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(M_,"")}static parseTrackName(e){let t=A_.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);R_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){$e("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ht("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ht("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ht("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ht("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){ht("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;ht("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};kt.Composite=sd;kt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};kt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};kt.prototype.GetterByBindingType=[kt.prototype._getValue_direct,kt.prototype._getValue_array,kt.prototype._getValue_arrayElement,kt.prototype._getValue_toArray];kt.prototype.SetterByBindingTypeAndVersioning=[[kt.prototype._setValue_direct,kt.prototype._setValue_direct_setNeedsUpdate,kt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_array,kt.prototype._setValue_array_setNeedsUpdate,kt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_arrayElement,kt.prototype._setValue_arrayElement_setNeedsUpdate,kt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_fromArray,kt.prototype._setValue_fromArray_setNeedsUpdate,kt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Gl=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,o=r.length,a=new Array(o),c={endingStart:ur,endingEnd:ur};for(let l=0;l!==o;++l){let u=r[l].createInterpolant(null);a[l]=u,u.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Um,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let s=this._clip.duration,r=e._clip.duration,o=r/s,a=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);let c=a.parameterPositions,l=a.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/o,l[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case Om:for(let u=0,h=c.length;u!==h;++u)c[u].evaluate(o),l[u].accumulateAdditive(a);break;case Pu:default:for(let u=0,h=c.length;u!==h;++u)c[u].evaluate(o),l[u].accumulate(s,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,o=n===Fm;if(e===0)return r===-1?s:o&&(r&1)===1?t-s:s;if(n===Ks){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=t||s<0){let a=Math.floor(s/t);s-=t*a,r+=Math.abs(a);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this._loopCount=r,this.time=s;if(o&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings;n?(s.endingStart=hr,s.endingEnd=hr):(e?s.endingStart=this.zeroSlopeAtStart?hr:ur:s.endingStart=_a,t?s.endingEnd=this.zeroSlopeAtEnd?hr:ur:s.endingEnd=_a)}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,c=o.sampleValues;return a[0]=r,c[0]=t,a[1]=r+e,c[1]=n,this}},C_=new Float32Array(1),Ci=class extends Ti{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,o=e._propertyBindings,a=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName,u=l[c];u===void 0&&(u={},l[c]=u);for(let h=0;h!==r;++h){let d=s[h],f=d.name,p=u[f];if(p!==void 0)++p.referenceCount,o[h]=p;else{if(p=o[h],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,c,f));continue}let x=t&&t._propertyBindings[h].binding.parsedPath;p=new kl(kt.create(n,f,x),d.ValueTypeName,d.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,c,f),o[h]=p}a[h].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=s.length,s.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],c=a.knownActions,l=c[c.length-1],u=e._byClipCacheIndex;l._byClipCacheIndex=u,c[u]=l,c.pop(),e._byClipCacheIndex=null;let h=a.actionByRoot,d=(e._localRoot||this._root).uuid;delete h[d],c.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,o=s[t];o===void 0&&(o={},s[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[s],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[s]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new za(new Float32Array(2),new Float32Array(2),1,C_),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,o=typeof e=="string"?Sr.findByName(s,e):e,a=o!==null?o.uuid:e,c=this._actionsByClip[a],l=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Pu),c!==void 0){let h=c.actionByRoot[r];if(h!==void 0&&h.blendMode===n)return h;l=c.knownActions[0],o===null&&(o=l._clip)}if(o===null)return null;let u=new Gl(this,o,t,n);return this._bindAction(u,l),this._addInactiveAction(u,a,r),u}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?Sr.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(s,e,r,o);let a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){let o=r.knownActions;for(let a=0,c=o.length;a!==c;++a){let l=o[a];this._deactivateAction(l);let u=l._cacheIndex,h=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(l)}delete s[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,c=a[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var lm=new rt,qa=class{constructor(e,t,n=0,s=1/0){this.ray=new Gs(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new xo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ht("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return lm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(lm),this}intersectObject(e,t=!0,n=[]){return rd(e,this,n,t),n.sort(um),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)rd(e[s],this,n,t);return n.sort(um),n}};function um(i,e){return i.distance-e.distance}function rd(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)rd(r[o],e,t,!0)}}var Ya=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,$e("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};var od=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Hd(i,e,t,n){let s=I_(n);switch(t){case Ed:return i*e;case Jl:return i*e/s.components*s.byteLength;case $l:return i*e/s.components*s.byteLength;case Zs:return i*e*2/s.components*s.byteLength;case Ql:return i*e*2/s.components*s.byteLength;case bd:return i*e*3/s.components*s.byteLength;case fi:return i*e*4/s.components*s.byteLength;case eu:return i*e*4/s.components*s.byteLength;case ja:case Ja:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case $a:case Qa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case nu:case su:return Math.max(i,16)*Math.max(e,8)/4;case tu:case iu:return Math.max(i,8)*Math.max(e,8)/2;case ru:case ou:case cu:case lu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case au:case ec:case uu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case hu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case du:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case fu:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case pu:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case mu:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case gu:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case xu:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case _u:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case yu:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case vu:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Mu:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Su:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Eu:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case bu:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case wu:case Tu:case Au:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ru:case Cu:return Math.ceil(i/4)*Math.ceil(e/4)*8;case tc:case Iu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function I_(i){switch(i){case Xn:case yd:return{byteLength:1,components:1};case Lo:case vd:case Li:return{byteLength:2,components:1};case Kl:case jl:return{byteLength:2,components:4};case Pi:case Zl:case ti:return{byteLength:4,components:1};case Md:case Sd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?$e("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Tg(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function L_(i){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,u),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<h.length;f++){let p=h[d],x=h[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,h[d]=x)}h.length=d+1;for(let f=0,p=h.length;f<p;f++){let x=h[f];i.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var D_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,N_=`#ifdef USE_ALPHAHASH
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
#endif`,U_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,F_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,O_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,B_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,H_=`#ifdef USE_AOMAP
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
#endif`,z_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,V_=`#ifdef USE_BATCHING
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
#endif`,k_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,G_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,W_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,X_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,q_=`#ifdef USE_IRIDESCENCE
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
#endif`,Y_=`#ifdef USE_BUMPMAP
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
#endif`,Z_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,K_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,j_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,J_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Q_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ey=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ty=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ny=`#define PI 3.141592653589793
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
} // validated`,iy=`vec3 transformedNormal = objectNormal;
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
#endif`,sy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ry=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,oy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ay=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cy="gl_FragColor = linearToOutputTexel( gl_FragColor );",ly=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,uy=`#ifdef USE_ENVMAP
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
#endif`,hy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,dy=`#ifdef USE_ENVMAP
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
#endif`,fy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,py=`#ifdef USE_ENVMAP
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
#endif`,my=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_y=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,yy=`#ifdef USE_GRADIENTMAP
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
}`,vy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,My=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ey=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,by=`#ifdef USE_ENVMAP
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
#endif`,wy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ty=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ay=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ry=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cy=`PhysicalMaterial material;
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
#endif`,Iy=`uniform sampler2D dfgLUT;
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
}`,Py=`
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
#endif`,Ly=`#if defined( RE_IndirectDiffuse )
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
#endif`,Dy=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ny=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Uy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Oy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,By=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ky=`#if defined( USE_POINTS_UV )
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
#endif`,Gy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qy=`#if defined( USE_MORPHCOLORS )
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
#endif`,Yy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zy=`#ifdef USE_MORPHTARGETS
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
#endif`,Ky=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Jy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$y=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ev=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,tv=`#ifdef USE_NORMALMAP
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
#endif`,nv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,iv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ov=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,av=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,uv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,dv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,pv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,xv=`float getShadowMask() {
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
}`,_v=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yv=`#ifdef USE_SKINNING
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
#endif`,vv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Mv=`#ifdef USE_SKINNING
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
#endif`,Sv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ev=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Tv=`#ifdef USE_TRANSMISSION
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
#endif`,Av=`#ifdef USE_TRANSMISSION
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
#endif`,Rv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Iv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Lv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Dv=`uniform sampler2D t2D;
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
}`,Nv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Uv=`uniform float backgroundBlurriness;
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
}`,Fv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ov=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bv=`#include <common>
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
}`,Hv=`#if DEPTH_PACKING == 3200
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
}`,zv=`#define DISTANCE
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
}`,Vv=`#define DISTANCE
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
}`,kv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Gv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wv=`uniform float scale;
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
}`,Xv=`uniform vec3 diffuse;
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
}`,qv=`#include <common>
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
}`,Yv=`uniform vec3 diffuse;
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
}`,Zv=`#define LAMBERT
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
}`,Kv=`#define LAMBERT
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
}`,jv=`#define MATCAP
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
}`,Jv=`#define MATCAP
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
}`,$v=`#define NORMAL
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
}`,Qv=`#define NORMAL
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
}`,eM=`#define PHONG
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
}`,tM=`#define PHONG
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
}`,nM=`#define STANDARD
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
}`,iM=`#define STANDARD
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
}`,sM=`#define TOON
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
}`,rM=`#define TOON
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
}`,oM=`uniform float size;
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
}`,aM=`uniform vec3 diffuse;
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
}`,cM=`#include <common>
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
}`,lM=`uniform vec3 color;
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
}`,uM=`uniform float rotation;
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
}`,hM=`uniform vec3 diffuse;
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
}`,Mt={alphahash_fragment:D_,alphahash_pars_fragment:N_,alphamap_fragment:U_,alphamap_pars_fragment:F_,alphatest_fragment:O_,alphatest_pars_fragment:B_,aomap_fragment:H_,aomap_pars_fragment:z_,batching_pars_vertex:V_,batching_vertex:k_,begin_vertex:G_,beginnormal_vertex:W_,bsdfs:X_,iridescence_fragment:q_,bumpmap_pars_fragment:Y_,clipping_planes_fragment:Z_,clipping_planes_pars_fragment:K_,clipping_planes_pars_vertex:j_,clipping_planes_vertex:J_,color_fragment:$_,color_pars_fragment:Q_,color_pars_vertex:ey,color_vertex:ty,common:ny,defaultnormal_vertex:iy,displacementmap_pars_vertex:sy,displacementmap_vertex:ry,emissivemap_fragment:oy,emissivemap_pars_fragment:ay,colorspace_fragment:cy,colorspace_pars_fragment:ly,envmap_fragment:uy,envmap_common_pars_fragment:hy,envmap_pars_fragment:dy,envmap_pars_vertex:fy,envmap_physical_pars_fragment:by,envmap_vertex:py,fog_vertex:my,fog_pars_vertex:gy,fog_fragment:xy,fog_pars_fragment:_y,gradientmap_pars_fragment:yy,lightmap_pars_fragment:vy,lights_lambert_fragment:My,lights_lambert_pars_fragment:Sy,lights_pars_begin:Ey,lights_toon_fragment:wy,lights_toon_pars_fragment:Ty,lights_phong_fragment:Ay,lights_phong_pars_fragment:Ry,lights_physical_fragment:Cy,lights_physical_pars_fragment:Iy,lights_fragment_begin:Py,lights_fragment_maps:Ly,lights_fragment_end:Dy,lightprobes_pars_fragment:Ny,logdepthbuf_fragment:Uy,logdepthbuf_pars_fragment:Fy,logdepthbuf_pars_vertex:Oy,logdepthbuf_vertex:By,map_fragment:Hy,map_pars_fragment:zy,map_particle_fragment:Vy,map_particle_pars_fragment:ky,metalnessmap_fragment:Gy,metalnessmap_pars_fragment:Wy,morphinstance_vertex:Xy,morphcolor_vertex:qy,morphnormal_vertex:Yy,morphtarget_pars_vertex:Zy,morphtarget_vertex:Ky,normal_fragment_begin:jy,normal_fragment_maps:Jy,normal_pars_fragment:$y,normal_pars_vertex:Qy,normal_vertex:ev,normalmap_pars_fragment:tv,clearcoat_normal_fragment_begin:nv,clearcoat_normal_fragment_maps:iv,clearcoat_pars_fragment:sv,iridescence_pars_fragment:rv,opaque_fragment:ov,packing:av,premultiplied_alpha_fragment:cv,project_vertex:lv,dithering_fragment:uv,dithering_pars_fragment:hv,roughnessmap_fragment:dv,roughnessmap_pars_fragment:fv,shadowmap_pars_fragment:pv,shadowmap_pars_vertex:mv,shadowmap_vertex:gv,shadowmask_pars_fragment:xv,skinbase_vertex:_v,skinning_pars_vertex:yv,skinning_vertex:vv,skinnormal_vertex:Mv,specularmap_fragment:Sv,specularmap_pars_fragment:Ev,tonemapping_fragment:bv,tonemapping_pars_fragment:wv,transmission_fragment:Tv,transmission_pars_fragment:Av,uv_pars_fragment:Rv,uv_pars_vertex:Cv,uv_vertex:Iv,worldpos_vertex:Pv,background_vert:Lv,background_frag:Dv,backgroundCube_vert:Nv,backgroundCube_frag:Uv,cube_vert:Fv,cube_frag:Ov,depth_vert:Bv,depth_frag:Hv,distance_vert:zv,distance_frag:Vv,equirect_vert:kv,equirect_frag:Gv,linedashed_vert:Wv,linedashed_frag:Xv,meshbasic_vert:qv,meshbasic_frag:Yv,meshlambert_vert:Zv,meshlambert_frag:Kv,meshmatcap_vert:jv,meshmatcap_frag:Jv,meshnormal_vert:$v,meshnormal_frag:Qv,meshphong_vert:eM,meshphong_frag:tM,meshphysical_vert:nM,meshphysical_frag:iM,meshtoon_vert:sM,meshtoon_frag:rM,points_vert:oM,points_frag:aM,shadow_vert:cM,shadow_frag:lM,sprite_vert:uM,sprite_frag:hM},ze={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new mt}},envmap:{envMap:{value:null},envMapRotation:{value:new mt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new mt},normalScale:{value:new Ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0},uvTransform:{value:new mt}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new Ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}}},Ki={basic:{uniforms:Pn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.fog]),vertexShader:Mt.meshbasic_vert,fragmentShader:Mt.meshbasic_frag},lambert:{uniforms:Pn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new Xe(0)},envMapIntensity:{value:1}}]),vertexShader:Mt.meshlambert_vert,fragmentShader:Mt.meshlambert_frag},phong:{uniforms:Pn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Mt.meshphong_vert,fragmentShader:Mt.meshphong_frag},standard:{uniforms:Pn([ze.common,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.roughnessmap,ze.metalnessmap,ze.fog,ze.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Mt.meshphysical_vert,fragmentShader:Mt.meshphysical_frag},toon:{uniforms:Pn([ze.common,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.gradientmap,ze.fog,ze.lights,{emissive:{value:new Xe(0)}}]),vertexShader:Mt.meshtoon_vert,fragmentShader:Mt.meshtoon_frag},matcap:{uniforms:Pn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,{matcap:{value:null}}]),vertexShader:Mt.meshmatcap_vert,fragmentShader:Mt.meshmatcap_frag},points:{uniforms:Pn([ze.points,ze.fog]),vertexShader:Mt.points_vert,fragmentShader:Mt.points_frag},dashed:{uniforms:Pn([ze.common,ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Mt.linedashed_vert,fragmentShader:Mt.linedashed_frag},depth:{uniforms:Pn([ze.common,ze.displacementmap]),vertexShader:Mt.depth_vert,fragmentShader:Mt.depth_frag},normal:{uniforms:Pn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,{opacity:{value:1}}]),vertexShader:Mt.meshnormal_vert,fragmentShader:Mt.meshnormal_frag},sprite:{uniforms:Pn([ze.sprite,ze.fog]),vertexShader:Mt.sprite_vert,fragmentShader:Mt.sprite_frag},background:{uniforms:{uvTransform:{value:new mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Mt.background_vert,fragmentShader:Mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new mt}},vertexShader:Mt.backgroundCube_vert,fragmentShader:Mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Mt.cube_vert,fragmentShader:Mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Mt.equirect_vert,fragmentShader:Mt.equirect_frag},distance:{uniforms:Pn([ze.common,ze.displacementmap,{referencePosition:{value:new w},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Mt.distance_vert,fragmentShader:Mt.distance_frag},shadow:{uniforms:Pn([ze.lights,ze.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:Mt.shadow_vert,fragmentShader:Mt.shadow_frag}};Ki.physical={uniforms:Pn([Ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new mt},clearcoatNormalScale:{value:new Ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new mt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new mt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new mt},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new mt},transmissionSamplerSize:{value:new Ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new mt},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new mt},anisotropyVector:{value:new Ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new mt}}]),vertexShader:Mt.meshphysical_vert,fragmentShader:Mt.meshphysical_frag};var Nu={r:0,b:0,g:0},dM=new rt,Ag=new mt;Ag.set(-1,0,0,0,1,0,0,0,1);function fM(i,e,t,n,s,r){let o=new Xe(0),a=s===!0?0:1,c,l,u=null,h=0,d=null;function f(E){let T=E.isScene===!0?E.background:null;if(T&&T.isTexture){let b=E.backgroundBlurriness>0;T=e.get(T,b)}return T}function p(E){let T=!1,b=f(E);b===null?m(o,a):b&&b.isColor&&(m(b,1),T=!0);let L=i.xr.getEnvironmentBlendMode();L==="additive"?t.buffers.color.setClear(0,0,0,1,r):L==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(E,T){let b=f(T);b&&b.isCubeTexture?(l===void 0&&(l=new Se(new ft(1,1,1),new Gi({name:"BackgroundCubeMaterial",uniforms:Lr(Ki.backgroundCube.uniforms),vertexShader:Ki.backgroundCube.vertexShader,fragmentShader:Ki.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(L,I,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=b,l.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(dM.makeRotationFromEuler(T.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Ag),l.material.toneMapped=St.getTransfer(b.colorSpace)!==Nt,(u!==b||h!==b.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=b,h=b.version,d=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new Se(new fn(2,2),new Gi({name:"BackgroundMaterial",uniforms:Lr(Ki.background.uniforms),vertexShader:Ki.background.vertexShader,fragmentShader:Ki.background.fragmentShader,side:qi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=St.getTransfer(b.colorSpace)!==Nt,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||h!==b.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=b,h=b.version,d=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function m(E,T){E.getRGB(Nu,Fd(i)),t.buffers.color.setClear(Nu.r,Nu.g,Nu.b,T,r)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(E,T=1){o.set(E),a=T,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,m(o,a)},render:p,addToRenderList:x,dispose:g}}function pM(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(V,k,y,M,Y){let W=!1,H=h(V,M,y,k);r!==H&&(r=H,l(r.object)),W=f(V,M,y,Y),W&&p(V,M,y,Y),Y!==null&&e.update(Y,i.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,b(V,k,y,M),Y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function c(){return i.createVertexArray()}function l(V){return i.bindVertexArray(V)}function u(V){return i.deleteVertexArray(V)}function h(V,k,y,M){let Y=M.wireframe===!0,W=n[k.id];W===void 0&&(W={},n[k.id]=W);let H=V.isInstancedMesh===!0?V.id:0,oe=W[H];oe===void 0&&(oe={},W[H]=oe);let K=oe[y.id];K===void 0&&(K={},oe[y.id]=K);let se=K[Y];return se===void 0&&(se=d(c()),K[Y]=se),se}function d(V){let k=[],y=[],M=[];for(let Y=0;Y<t;Y++)k[Y]=0,y[Y]=0,M[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:y,attributeDivisors:M,object:V,attributes:{},index:null}}function f(V,k,y,M){let Y=r.attributes,W=k.attributes,H=0,oe=y.getAttributes();for(let K in oe)if(oe[K].location>=0){let ae=Y[K],Ne=W[K];if(Ne===void 0&&(K==="instanceMatrix"&&V.instanceMatrix&&(Ne=V.instanceMatrix),K==="instanceColor"&&V.instanceColor&&(Ne=V.instanceColor)),ae===void 0||ae.attribute!==Ne||Ne&&ae.data!==Ne.data)return!0;H++}return r.attributesNum!==H||r.index!==M}function p(V,k,y,M){let Y={},W=k.attributes,H=0,oe=y.getAttributes();for(let K in oe)if(oe[K].location>=0){let ae=W[K];ae===void 0&&(K==="instanceMatrix"&&V.instanceMatrix&&(ae=V.instanceMatrix),K==="instanceColor"&&V.instanceColor&&(ae=V.instanceColor));let Ne={};Ne.attribute=ae,ae&&ae.data&&(Ne.data=ae.data),Y[K]=Ne,H++}r.attributes=Y,r.attributesNum=H,r.index=M}function x(){let V=r.newAttributes;for(let k=0,y=V.length;k<y;k++)V[k]=0}function m(V){g(V,0)}function g(V,k){let y=r.newAttributes,M=r.enabledAttributes,Y=r.attributeDivisors;y[V]=1,M[V]===0&&(i.enableVertexAttribArray(V),M[V]=1),Y[V]!==k&&(i.vertexAttribDivisor(V,k),Y[V]=k)}function E(){let V=r.newAttributes,k=r.enabledAttributes;for(let y=0,M=k.length;y<M;y++)k[y]!==V[y]&&(i.disableVertexAttribArray(y),k[y]=0)}function T(V,k,y,M,Y,W,H){H===!0?i.vertexAttribIPointer(V,k,y,Y,W):i.vertexAttribPointer(V,k,y,M,Y,W)}function b(V,k,y,M){x();let Y=M.attributes,W=y.getAttributes(),H=k.defaultAttributeValues;for(let oe in W){let K=W[oe];if(K.location>=0){let se=Y[oe];if(se===void 0&&(oe==="instanceMatrix"&&V.instanceMatrix&&(se=V.instanceMatrix),oe==="instanceColor"&&V.instanceColor&&(se=V.instanceColor)),se!==void 0){let ae=se.normalized,Ne=se.itemSize,_e=e.get(se);if(_e===void 0)continue;let J=_e.buffer,xe=_e.type,ve=_e.bytesPerElement,ue=xe===i.INT||xe===i.UNSIGNED_INT||se.gpuType===Zl;if(se.isInterleavedBufferAttribute){let de=se.data,fe=de.isInterleavedBuffer===!0?de.stride:de.itemSize,Ee=se.offset;if(de.isInstancedInterleavedBuffer||de.isInstancedBufferAttribute){for(let Fe=0;Fe<K.locationSize;Fe++)g(K.location+Fe,de.meshPerAttribute);V.isInstancedMesh!==!0&&M._maxInstanceCount===void 0&&(M._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let Fe=0;Fe<K.locationSize;Fe++)m(K.location+Fe);i.bindBuffer(i.ARRAY_BUFFER,J);for(let Fe=0;Fe<K.locationSize;Fe++)T(K.location+Fe,Ne/K.locationSize,xe,ae,fe*ve,(Ee+Ne/K.locationSize*Fe)*ve,ue)}else{if(se.isInstancedBufferAttribute){for(let de=0;de<K.locationSize;de++)g(K.location+de,se.meshPerAttribute);V.isInstancedMesh!==!0&&M._maxInstanceCount===void 0&&(M._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let de=0;de<K.locationSize;de++)m(K.location+de);i.bindBuffer(i.ARRAY_BUFFER,J);for(let de=0;de<K.locationSize;de++)T(K.location+de,Ne/K.locationSize,xe,ae,Ne*ve,Ne/K.locationSize*de*ve,ue)}}else if(H!==void 0){let ae=H[oe];if(ae!==void 0)switch(ae.length){case 2:i.vertexAttrib2fv(K.location,ae);break;case 3:i.vertexAttrib3fv(K.location,ae);break;case 4:i.vertexAttrib4fv(K.location,ae);break;default:i.vertexAttrib1fv(K.location,ae)}}}}E()}function L(){X();for(let V in n){let k=n[V];for(let y in k){let M=k[y];for(let Y in M){let W=M[Y];for(let H in W)u(W[H].object),delete W[H];delete M[Y]}}delete n[V]}}function I(V){if(n[V.id]===void 0)return;let k=n[V.id];for(let y in k){let M=k[y];for(let Y in M){let W=M[Y];for(let H in W)u(W[H].object),delete W[H];delete M[Y]}}delete n[V.id]}function _(V){for(let k in n){let y=n[k];for(let M in y){let Y=y[M];if(Y[V.id]===void 0)continue;let W=Y[V.id];for(let H in W)u(W[H].object),delete W[H];delete Y[V.id]}}}function R(V){for(let k in n){let y=n[k],M=V.isInstancedMesh===!0?V.id:0,Y=y[M];if(Y!==void 0){for(let W in Y){let H=Y[W];for(let oe in H)u(H[oe].object),delete H[oe];delete Y[W]}delete y[M],Object.keys(y).length===0&&delete n[k]}}}function X(){B(),o=!0,r!==s&&(r=s,l(r.object))}function B(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:X,resetDefaultState:B,dispose:L,releaseStatesOfGeometry:I,releaseStatesOfObject:R,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:E}}function mM(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function o(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),t.update(l,n,u))}function a(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let d=0;for(let f=0;f<u;f++)d+=l[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function gM(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==fi&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let R=_===Li&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Xn&&_!==ti&&!R&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&($e("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&$e("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&$e("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=i.getParameter(i.MAX_SAMPLES),I=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:E,maxVaryings:T,maxFragmentUniforms:b,maxSamples:L,samples:I}}function xM(i){let e=this,t=null,n=0,s=!1,r=!1,o=new wi,a=new mt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let p=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,g=i.get(h);if(!s||p===null||p.length===0||r&&!m)r?u(null):l();else{let E=r?0:n,T=E*4,b=g.clippingState||null;c.value=b,b=u(p,d,T,f);for(let L=0;L!==T;++L)b[L]=t[L];g.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=E}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,p){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=c.value,p!==!0||m===null){let g=f+x*4,E=d.matrixWorldInverse;a.getNormalMatrix(E),(m===null||m.length<g)&&(m=new Float32Array(g));for(let T=0,b=f;T!==x;++T,b+=4)o.copy(h[T]).applyMatrix4(E,a),o.normal.toArray(m,b),m[b+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var ac=class extends Qn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ra(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ft(5,5,5),r=new Gi({name:"CubemapFromEquirect",uniforms:Lr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:pn,blending:Ar});r.uniforms.tEquirect.value=t;let o=new Se(s,r),a=t.minFilter;return t.minFilter===di&&(t.minFilter=hn),new Ao(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},rg=256,_M=3,yM=20,Rg=256,Cg=16,vM=3,MM=new w,SM=new Xe,Uo=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ao(1,10,null),this._boxMesh=new Se(new ft(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=MM}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,p=c.autoClearStencil,x=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(e.background=c.getClearColor(SM));let m=new Ao(n,s,u);return m.position.copy(a),m.update(c,e),c.autoClear=h,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=p,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ag(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(rg,Ld(e))}_fromTexture(e,t){e.mapping===Cr||e.mapping===Io?this._setSize(e.image.length===0?rg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=og(e,!1,!1),n=Math.log2(e)-_M;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=og(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Cr||e.mapping===Io?(this._cubemapMaterial===null&&(this._cubemapMaterial=cg()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ag()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=EM(),this._integrationMaterial=bM());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Cg);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-vM)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(Rg*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=wM());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function og(i,e,t){return new ac(i,{minFilter:di,generateMipmaps:e,type:Li,colorSpace:Bn,depthBuffer:t})}function cc(i,e,t){return new Gi({name:i,uniforms:e,vertexShader:Mt.cube_vert,fragmentShader:t,side:pn,blending:Ar,depthTest:!1,depthWrite:!1})}function EM(){return cc("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Rg}u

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
	`)}function bM(){return cc("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Cg}},`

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
	`)}function wM(){return cc("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${yM}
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
	`)}function ag(){return cc("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function cg(){return cc("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function TM(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Xl||f===ql)if(e.has(d)){let p=e.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new ac(p.height);return x.fromEquirectangularTexture(i,d),e.set(d,x),d.addEventListener("dispose",l),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Xl||f===ql,x=f===Cr||f===Io;if(p||x){let m=t.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new Uo(i)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let E=d.image;return p&&E&&E.height>0||x&&E&&c(E)?(n===null&&(n=new Uo(i)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function a(d,f){return f===Xl?d.mapping=Cr:f===ql&&(d.mapping=Io),d}function c(d){let f=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function l(d){let f=d.target;f.removeEventListener("dispose",l);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function AM(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&fr("WebGLRenderer: "+n+" extension not supported."),s}}}function RM(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){c(p.target)}function c(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function l(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function u(p){let x=p.attributes;for(let m in x)e.update(x[m],i.ARRAY_BUFFER)}function h(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let E=x!==null?x.array.length:m.array.length/3-1,T=m.count>=65535?ba:Ea,b=new T(Math.ceil(E/3)*6,1),L=b.array;if(x!==null){let _=x.array;g=x.version;for(let R=0,X=0;R<E;R+=3){let B=_[R+0],V=_[R+1],k=_[R+2];L[X++]=B,L[X++]=V,L[X++]=V,L[X++]=k,L[X++]=k,L[X++]=B}}else{g=m.version;for(let _=0,R=0;_<E;_+=3){let X=_+0,B=_+1,V=_+2;L[R++]=X,L[R++]=B,L[R++]=B,L[R++]=V,L[R++]=V,L[R++]=X}}b.version=g;let I=r.get(p);I&&e.remove(I),r.set(p,b)}function d(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&h(p)}else h(p);return r.get(p)}function f(){for(let p in s){let x=s[p].deref();x!==void 0&&c(x)}}return{get:l,update:u,getWireframeAttribute:d,dispose:f}}function CM(i,e,t){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function c(h,d){i.drawElements(n,d,r,h*o),t.update(d,n,1)}function l(h,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,h*o,f),t.update(d,n,f))}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,f);let x=0;for(let m=0;m<f;m++)x+=d[m];t.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function IM(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:ht("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function PM(i,e,t){let n=new WeakMap,s=new Ut;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let X=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",X)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],T=0;f===!0&&(T=1),p===!0&&(T=2),x===!0&&(T=3);let b=a.attributes.position.count*T,L=1;b>e.maxTextureSize&&(L=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let I=new Float32Array(b*L*4*h),_=new Ma(I,b,L,h);_.type=ti,_.needsUpdate=!0;let R=T*4;for(let B=0;B<h;B++){let V=m[B],k=g[B],y=E[B],M=b*L*4*B;for(let Y=0;Y<V.count;Y++){let W=Y*R;f===!0&&(s.fromBufferAttribute(V,Y),I[M+W+0]=s.x,I[M+W+1]=s.y,I[M+W+2]=s.z,I[M+W+3]=0),p===!0&&(s.fromBufferAttribute(k,Y),I[M+W+4]=s.x,I[M+W+5]=s.y,I[M+W+6]=s.z,I[M+W+7]=0),x===!0&&(s.fromBufferAttribute(y,Y),I[M+W+8]=s.x,I[M+W+9]=s.y,I[M+W+10]=s.z,I[M+W+11]=y.itemSize===4?s.w:1)}}d={count:h,texture:_,size:new Ce(b,L)},n.set(a,d),a.addEventListener("dispose",X)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let p=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function LM(i,e,t,n,s){let r=new WeakMap;function o(l){let u=s.render.frame,h=l.geometry,d=e.get(l,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function a(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var DM={[dd]:"LINEAR_TONE_MAPPING",[fd]:"REINHARD_TONE_MAPPING",[pd]:"CINEON_TONE_MAPPING",[Ka]:"ACES_FILMIC_TONE_MAPPING",[gd]:"AGX_TONE_MAPPING",[xd]:"NEUTRAL_TONE_MAPPING",[md]:"CUSTOM_TONE_MAPPING"};function NM(i,e,t,n,s,r){let o=new Qn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,u=new Ot;u.setAttribute("position",new Rt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Rt([0,2,0,0,2,0],2));let h=new Ll({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Se(u,h),f=new Tr(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,E=null,T=[],b=!1;this.setSize=function(L,I){o.setSize(L,I),a!==null&&a.setSize(L,I),c!==null&&c.setSize(L,I);for(let _=0;_<T.length;_++){let R=T[_];R.setSize&&R.setSize(L,I)}},this.setEffects=function(L){T=L,b=T.length>0&&T[0].isRenderPass===!0;let I=o.width,_=o.height;T.length>0&&a===null&&(a=new Qn(I,_,{type:Li,depthBuffer:!1,stencilBuffer:!1}),c=new Qn(I,_,{type:Li,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&T.some(X=>X.needsDepthTexture===!0);R!==(o.depthTexture!==null)&&(R===!0&&l===null&&(l=new ys(I,_),r===!0&&(l.format=Ts,l.type=Pr)),o.dispose(),o.depthTexture=R?l:null,o.resolveDepthBuffer=R,o.storeMultisampledDepthBuffer=R);for(let X=0;X<T.length;X++){let B=T[X];B.setSize&&B.setSize(I,_),R&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(l)}},this.begin=function(L,I){if(m||L.toneMapping===Yi&&T.length===0)return!1;if(E=I,I!==null){let _=I.width,R=I.height;(o.width!==_||o.height!==R)&&this.setSize(_,R)}return b===!1&&L.setRenderTarget(o),g=L.toneMapping,L.toneMapping=Yi,!0},this.hasRenderPass=function(){return b},this.end=function(L,I){L.toneMapping=g,m=!0;let _=o,R=a;for(let X=0;X<T.length;X++){let B=T[X];B.enabled!==!1&&(B.render(L,R,_,I),B.needsSwap!==!1&&(_=R,R=R===a?c:a))}if(p!==L.outputColorSpace||x!==L.toneMapping){p=L.outputColorSpace,x=L.toneMapping,h.defines={},St.getTransfer(p)===Nt&&(h.defines.SRGB_TRANSFER="");let X=DM[x];X&&(h.defines[X]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=_.texture,L.setRenderTarget(E),L.render(d,f),E=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var Ig=new dn,Pg=new ys(1,1),Lg=new Ca(1),Dg=new Ma,Ng=new Sl,Ug=new Ra,lg=[],ug=[],hg=new Float32Array(16),dg=new Float32Array(9),fg=new Float32Array(4);function Fo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=lg[s];if(r===void 0&&(r=new Float32Array(s),lg[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function mn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function gn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ou(i,e){let t=ug[e];t===void 0&&(t=new Int32Array(e),ug[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function UM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function FM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;i.uniform2fv(this.addr,e),gn(t,e)}}function OM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(mn(t,e))return;i.uniform3fv(this.addr,e),gn(t,e)}}function BM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;i.uniform4fv(this.addr,e),gn(t,e)}}function HM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(mn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,n))return;fg.set(n),i.uniformMatrix2fv(this.addr,!1,fg),gn(t,n)}}function zM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(mn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,n))return;dg.set(n),i.uniformMatrix3fv(this.addr,!1,dg),gn(t,n)}}function VM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(mn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,n))return;hg.set(n),i.uniformMatrix4fv(this.addr,!1,hg),gn(t,n)}}function kM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function GM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;i.uniform2iv(this.addr,e),gn(t,e)}}function WM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mn(t,e))return;i.uniform3iv(this.addr,e),gn(t,e)}}function XM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;i.uniform4iv(this.addr,e),gn(t,e)}}function qM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function YM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;i.uniform2uiv(this.addr,e),gn(t,e)}}function ZM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mn(t,e))return;i.uniform3uiv(this.addr,e),gn(t,e)}}function KM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;i.uniform4uiv(this.addr,e),gn(t,e)}}function Bu(i){return i.version===0&&(i.compareFunction=Rd,i.needsUpdate=!0),i}function jM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Bu(Pg):r=Ig,t.setTexture2D(e||r,s)}function JM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Ng,s)}function $M(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Bu(Lg):r=Ug,t.setTextureCube(e||r,s)}function QM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Dg,s)}function eS(i){switch(i){case 5126:return UM;case 35664:return FM;case 35665:return OM;case 35666:return BM;case 35674:return HM;case 35675:return zM;case 35676:return VM;case 5124:case 35670:return kM;case 35667:case 35671:return GM;case 35668:case 35672:return WM;case 35669:case 35673:return XM;case 5125:return qM;case 36294:return YM;case 36295:return ZM;case 36296:return KM;case 35678:case 36198:case 36298:case 36306:case 35682:return jM;case 35679:case 36299:case 36307:return JM;case 35680:case 36300:case 36308:case 36293:return $M;case 36289:case 36303:case 36311:case 36292:return QM}}function tS(i,e){i.uniform1fv(this.addr,e)}function nS(i,e){let t=Fo(e,this.size,2);i.uniform2fv(this.addr,t)}function iS(i,e){let t=Fo(e,this.size,3);i.uniform3fv(this.addr,t)}function sS(i,e){let t=Fo(e,this.size,4);i.uniform4fv(this.addr,t)}function rS(i,e){let t=Fo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function oS(i,e){let t=Fo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function aS(i,e){let t=Fo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function cS(i,e){i.uniform1iv(this.addr,e)}function lS(i,e){i.uniform2iv(this.addr,e)}function uS(i,e){i.uniform3iv(this.addr,e)}function hS(i,e){i.uniform4iv(this.addr,e)}function dS(i,e){i.uniform1uiv(this.addr,e)}function fS(i,e){i.uniform2uiv(this.addr,e)}function pS(i,e){i.uniform3uiv(this.addr,e)}function mS(i,e){i.uniform4uiv(this.addr,e)}function gS(i,e,t){let n=this.cache,s=e.length,r=Ou(t,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Bu(Pg):o=Ig;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function xS(i,e,t){let n=this.cache,s=e.length,r=Ou(t,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Ng,r[o])}function _S(i,e,t){let n=this.cache,s=e.length,r=Ou(t,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Bu(Lg):o=Ug;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function yS(i,e,t){let n=this.cache,s=e.length,r=Ou(t,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Dg,r[o])}function vS(i){switch(i){case 5126:return tS;case 35664:return nS;case 35665:return iS;case 35666:return sS;case 35674:return rS;case 35675:return oS;case 35676:return aS;case 5124:case 35670:return cS;case 35667:case 35671:return lS;case 35668:case 35672:return uS;case 35669:case 35673:return hS;case 5125:return dS;case 36294:return fS;case 36295:return pS;case 36296:return mS;case 35678:case 36198:case 36298:case 36306:case 35682:return gS;case 35679:case 36299:case 36307:return xS;case 35680:case 36300:case 36308:case 36293:return _S;case 36289:case 36303:case 36311:case 36292:return yS}}var kd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=eS(t.type)}},Gd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=vS(t.type)}},Wd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},zd=/(\w+)(\])?(\[|\.)?/g;function pg(i,e){i.seq.push(e),i.map[e.id]=e}function MS(i,e,t){let n=i.name,s=n.length;for(zd.lastIndex=0;;){let r=zd.exec(n),o=zd.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){pg(t,l===void 0?new kd(a,i,e):new Gd(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new Wd(a),pg(t,h)),t=h}}}var No=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);MS(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function mg(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var SS=37297,ES=0;function bS(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var gg=new mt;function wS(i){St._getMatrix(gg,St.workingColorSpace,i);let e=`mat3( ${gg.elements.map(t=>t.toFixed(4))} )`;switch(St.getTransfer(i)){case ya:return[e,"LinearTransferOETF"];case Nt:return[e,"sRGBTransferOETF"];default:return $e("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function xg(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+bS(i.getShaderSource(e),a)}else return r}function TS(i,e){let t=wS(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var AS={[dd]:"Linear",[fd]:"Reinhard",[pd]:"Cineon",[Ka]:"ACESFilmic",[gd]:"AgX",[xd]:"Neutral",[md]:"Custom"};function RS(i,e){let t=AS[e];return t===void 0?($e("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Uu=new w;function CS(){St.getLuminanceCoefficients(Uu);let i=Uu.x.toFixed(4),e=Uu.y.toFixed(4),t=Uu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function IS(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oc).join(`
`)}function PS(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function LS(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function oc(i){return i!==""}function _g(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function yg(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var DS=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xd(i){return i.replace(DS,NS)}function NS(i,e){let t=Mt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Xd(t)}var US=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vg(i){return i.replace(US,FS)}function FS(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Mg(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var OS={[Za]:"SHADOWMAP_TYPE_PCF",[Ro]:"SHADOWMAP_TYPE_VSM"};function BS(i){return OS[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var HS={[Io]:"ENVMAP_MODE_REFRACTION"};function zS(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":HS[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var VS={[Wl]:"ENVMAP_BLENDING_MULTIPLY",[Lm]:"ENVMAP_BLENDING_MIX",[Dm]:"ENVMAP_BLENDING_ADD"};function kS(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":VS[i.combine]||"ENVMAP_BLENDING_NONE"}function GS(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=BS(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=zS(t),h=kS(t),d=IS(t),f=PS(r),p=s.createProgram(),x,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(oc).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(oc).join(`
`),m.length>0&&(m+=`
`)):(x=[Mg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oc).join(`
`),m=[Mg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Yi?"#define TONE_MAPPING":"",t.toneMapping!==Yi?Mt.tonemapping_pars_fragment:"",t.toneMapping!==Yi?RS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Mt.colorspace_pars_fragment,TS("linearToOutputTexel",t.outputColorSpace),CS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(oc).join(`
`)),o=Xd(o),o=_g(o,t),o=yg(o,t),a=Xd(a),a=_g(a,t),a=yg(a,t),o=vg(o),a=vg(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===Id?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Id?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let E=g+x+o,T=g+m+a,b=mg(s,s.VERTEX_SHADER,E),L=mg(s,s.FRAGMENT_SHADER,T);s.attachShader(p,b),s.attachShader(p,L),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function I(B){if(i.debug.checkShaderErrors){let V=s.getProgramInfoLog(p)||"",k=s.getShaderInfoLog(b)||"",y=s.getShaderInfoLog(L)||"",M=V.trim(),Y=k.trim(),W=y.trim(),H=!0,oe=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,b,L);else{let K=xg(s,b,"vertex"),se=xg(s,L,"fragment");ht("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+M+`
`+K+`
`+se)}else M!==""?$e("WebGLProgram: Program Info Log:",M):(Y===""||W==="")&&(oe=!1);oe&&(B.diagnostics={runnable:H,programLog:M,vertexShader:{log:Y,prefix:x},fragmentShader:{log:W,prefix:m}})}s.deleteShader(b),s.deleteShader(L),_=new No(s,p),R=LS(s,p)}let _;this.getUniforms=function(){return _===void 0&&I(this),_};let R;this.getAttributes=function(){return R===void 0&&I(this),R};let X=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return X===!1&&(X=s.getProgramParameter(p,SS)),X},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ES++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=L,this}var WS=0,qd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Yd(e),t.set(e,n)),n}},Yd=class{constructor(e){this.id=WS++,this.code=e,this.usedTimes=0}};function XS(i){return i===Zs||i===ec||i===tc}function qS(i,e,t,n,s,r){let o=new xo,a=new qd,c=new Set,l=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return c.add(_),_===0?"uv":`uv${_}`}function p(_,R,X,B,V,k){let y=B.fog,M=V.geometry,Y=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?B.environment:null,W=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,H=e.get(_.envMap||Y,W),oe=d[_.type],K=n.precision;_.precision!==null&&(K=n.getMaxPrecision(_.precision),K!==_.precision&&$e("WebGLProgram.getParameters:",_.precision,"not supported, using",K,"instead."));let se=M.morphAttributes.position||M.morphAttributes.normal||M.morphAttributes.color,ae=se!==void 0?se.length:0,Ne=0;M.morphAttributes.position!==void 0&&(Ne=1),M.morphAttributes.normal!==void 0&&(Ne=2),M.morphAttributes.color!==void 0&&(Ne=3);let _e,J,xe,ve;if(oe){let Be=Ki[oe];_e=Be.vertexShader,J=Be.fragmentShader}else{_e=_.vertexShader,J=_.fragmentShader;let Be=a.getVertexShaderStage(_),At=a.getFragmentShaderStage(_);a.update(_,Be,At),xe=Be.id,ve=At.id}let ue=i.getRenderTarget(),de=i.state.buffers.depth.getReversed(),fe=V.isInstancedMesh===!0,Ee=V.isBatchedMesh===!0,Fe=!!_.map,We=!!_.matcap,ke=!!H,Q=ke&&H.isPMREMTexture===!0,le=!!_.aoMap,me=!!_.lightMap,Te=!!_.bumpMap&&_.wireframe===!1,j=!!_.normalMap,Ge=!!_.displacementMap,Oe=!!_.emissiveMap,et=!!_.metalnessMap,it=!!_.roughnessMap,ut=_.anisotropy>0,G=_.clearcoat>0,ot=_.diffuseRoughness>0,je=_.dispersion>0,pt=_.retroreflectivity>0,Pe=_.iridescence>0,Ht=_.sheen>0,Ye=_.transmission>0,st=ut&&!!_.anisotropyMap,U=G&&!!_.clearcoatMap,A=G&&!!_.clearcoatNormalMap,te=G&&!!_.clearcoatRoughnessMap,Ae=ot&&!!_.diffuseRoughnessMap,ge=Pe&&!!_.iridescenceMap,Ue=Pe&&!!_.iridescenceThicknessMap,Me=Ht&&!!_.sheenColorMap,ne=Ht&&!!_.sheenRoughnessMap,ie=!!_.specularMap,be=!!_.specularColorMap,O=!!_.specularIntensityMap,he=Ye&&!!_.transmissionMap,ce=Ye&&!!_.thicknessMap,De=!!_.gradientMap,we=!!_.alphaMap,ye=_.alphaTest>0,Le=!!_.alphaHash,ct=!!_.extensions,Ie=Yi;_.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(Ie=i.toneMapping);let Je=Q?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,gt={shaderID:oe,shaderType:_.type,shaderName:_.name,vertexShader:_e,fragmentShader:J,defines:_.defines,customVertexShaderID:xe,customFragmentShaderID:ve,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:K,batching:Ee,batchingColor:Ee&&V._colorsTexture!==null,instancing:fe,instancingColor:fe&&V.instanceColor!==null,instancingMorph:fe&&V.morphTexture!==null,outputColorSpace:ue===null?i.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:St.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Fe,matcap:We,envMap:ke,envMapMode:ke&&H.mapping,envMapPMREM:Q,envMapMaxLod:Q?Je.length-1:null,envMapSize:Q?Je[0].width:null,aoMap:le,lightMap:me,bumpMap:Te,normalMap:j,displacementMap:Ge,emissiveMap:Oe,normalMapObjectSpace:j&&_.normalMapType===Hm,normalMapTangentSpace:j&&_.normalMapType===ic,packedNormalMap:j&&_.normalMapType===ic&&XS(_.normalMap.format),metalnessMap:et,roughnessMap:it,anisotropy:ut,anisotropyMap:st,clearcoat:G,clearcoatMap:U,clearcoatNormalMap:A,clearcoatRoughnessMap:te,diffuseRoughness:ot,diffuseRoughnessMap:Ae,dispersion:je,retroreflection:pt,iridescence:Pe,iridescenceMap:ge,iridescenceThicknessMap:Ue,sheen:Ht,sheenColorMap:Me,sheenRoughnessMap:ne,specularMap:ie,specularColorMap:be,specularIntensityMap:O,transmission:Ye,transmissionMap:he,thicknessMap:ce,gradientMap:De,opaque:_.transparent===!1&&_.blending===Co&&_.alphaToCoverage===!1,alphaMap:we,alphaTest:ye,alphaHash:Le,combine:_.combine,mapUv:Fe&&f(_.map.channel),aoMapUv:le&&f(_.aoMap.channel),lightMapUv:me&&f(_.lightMap.channel),bumpMapUv:Te&&f(_.bumpMap.channel),normalMapUv:j&&f(_.normalMap.channel),displacementMapUv:Ge&&f(_.displacementMap.channel),emissiveMapUv:Oe&&f(_.emissiveMap.channel),metalnessMapUv:et&&f(_.metalnessMap.channel),roughnessMapUv:it&&f(_.roughnessMap.channel),anisotropyMapUv:st&&f(_.anisotropyMap.channel),clearcoatMapUv:U&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:A&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:te&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ae&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:ge&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:Ue&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:ne&&f(_.sheenRoughnessMap.channel),specularMapUv:ie&&f(_.specularMap.channel),specularColorMapUv:be&&f(_.specularColorMap.channel),specularIntensityMapUv:O&&f(_.specularIntensityMap.channel),transmissionMapUv:he&&f(_.transmissionMap.channel),thicknessMapUv:ce&&f(_.thicknessMap.channel),alphaMapUv:we&&f(_.alphaMap.channel),vertexTangents:!!M.attributes.tangent&&(j||ut),vertexNormals:!!M.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!M.attributes.color&&M.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!M.attributes.uv&&(Fe||we),fog:!!y,useFog:_.fog===!0,fogExp2:!!y&&y.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||M.attributes.normal===void 0&&j===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:de,skinning:V.isSkinnedMesh===!0,hasPositionAttribute:M.attributes.position!==void 0,morphTargets:M.morphAttributes.position!==void 0,morphNormals:M.morphAttributes.normal!==void 0,morphColors:M.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:Ne,numSunLights:R.sun.length,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numSunLightShadows:R.sunShadowMap.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numLightProbeGrids:k.filter(Be=>Be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&X.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ie,decodeVideoTexture:Fe&&_.map.isVideoTexture===!0&&St.getTransfer(_.map.colorSpace)===Nt,decodeVideoTextureEmissive:Oe&&_.emissiveMap.isVideoTexture===!0&&St.getTransfer(_.emissiveMap.colorSpace)===Nt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Kt,flipSided:_.side===pn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ct&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ct&&_.extensions.multiDraw===!0||Ee)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return gt.vertexUv1s=c.has(1),gt.vertexUv2s=c.has(2),gt.vertexUv3s=c.has(3),c.clear(),gt}function x(_){let R=[];if(_.shaderID?R.push(_.shaderID):(R.push(_.customVertexShaderID),R.push(_.customFragmentShaderID)),_.defines!==void 0)for(let X in _.defines)R.push(X),R.push(_.defines[X]);return _.isRawShaderMaterial===!1&&(m(R,_),g(R,_),R.push(i.outputColorSpace)),R.push(_.customProgramCacheKey),R.join()}function m(_,R){_.push(R.precision),_.push(R.outputColorSpace),_.push(R.envMapMode),_.push(R.envMapPMREM),_.push(R.envMapMaxLod),_.push(R.envMapSize),_.push(R.mapUv),_.push(R.alphaMapUv),_.push(R.lightMapUv),_.push(R.aoMapUv),_.push(R.bumpMapUv),_.push(R.normalMapUv),_.push(R.displacementMapUv),_.push(R.emissiveMapUv),_.push(R.metalnessMapUv),_.push(R.roughnessMapUv),_.push(R.anisotropyMapUv),_.push(R.clearcoatMapUv),_.push(R.clearcoatNormalMapUv),_.push(R.clearcoatRoughnessMapUv),_.push(R.diffuseRoughnessMapUv),_.push(R.iridescenceMapUv),_.push(R.iridescenceThicknessMapUv),_.push(R.sheenColorMapUv),_.push(R.sheenRoughnessMapUv),_.push(R.specularMapUv),_.push(R.specularColorMapUv),_.push(R.specularIntensityMapUv),_.push(R.transmissionMapUv),_.push(R.thicknessMapUv),_.push(R.combine),_.push(R.fogExp2),_.push(R.sizeAttenuation),_.push(R.morphTargetsCount),_.push(R.numSunLights),_.push(R.numDirLights),_.push(R.numPointLights),_.push(R.numSpotLights),_.push(R.numSpotLightMaps),_.push(R.numHemiLights),_.push(R.numRectAreaLights),_.push(R.numSunLightShadows),_.push(R.numDirLightShadows),_.push(R.numPointLightShadows),_.push(R.numSpotLightShadows),_.push(R.numSpotLightShadowsWithMaps),_.push(R.numLightProbes),_.push(R.numLightProbeGrids),_.push(R.shadowMapType),_.push(R.toneMapping),_.push(R.numClippingPlanes),_.push(R.numClipIntersection),_.push(R.depthPacking)}function g(_,R){o.disableAll(),R.instancing&&o.enable(0),R.instancingColor&&o.enable(1),R.instancingMorph&&o.enable(2),R.matcap&&o.enable(3),R.envMap&&o.enable(4),R.normalMapObjectSpace&&o.enable(5),R.normalMapTangentSpace&&o.enable(6),R.clearcoat&&o.enable(7),R.iridescence&&o.enable(8),R.alphaTest&&o.enable(9),R.vertexColors&&o.enable(10),R.vertexAlphas&&o.enable(11),R.vertexUv1s&&o.enable(12),R.vertexUv2s&&o.enable(13),R.vertexUv3s&&o.enable(14),R.vertexTangents&&o.enable(15),R.anisotropy&&o.enable(16),R.alphaHash&&o.enable(17),R.batching&&o.enable(18),R.dispersion&&o.enable(19),R.retroreflection&&o.enable(24),R.diffuseRoughness&&o.enable(25),R.batchingColor&&o.enable(20),R.gradientMap&&o.enable(21),R.packedNormalMap&&o.enable(22),R.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),R.fog&&o.enable(0),R.useFog&&o.enable(1),R.flatShading&&o.enable(2),R.logarithmicDepthBuffer&&o.enable(3),R.reversedDepthBuffer&&o.enable(4),R.skinning&&o.enable(5),R.morphTargets&&o.enable(6),R.morphNormals&&o.enable(7),R.morphColors&&o.enable(8),R.premultipliedAlpha&&o.enable(9),R.shadowMapEnabled&&o.enable(10),R.doubleSided&&o.enable(11),R.flipSided&&o.enable(12),R.useDepthPacking&&o.enable(13),R.dithering&&o.enable(14),R.transmission&&o.enable(15),R.sheen&&o.enable(16),R.opaque&&o.enable(17),R.pointsUvs&&o.enable(18),R.decodeVideoTexture&&o.enable(19),R.decodeVideoTextureEmissive&&o.enable(20),R.alphaToCoverage&&o.enable(21),R.numLightProbeGrids>0&&o.enable(22),R.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function E(_){let R=d[_.type],X;if(R){let B=Ki[R];X=ng.clone(B.uniforms)}else X=_.uniforms;return X}function T(_,R){let X=u.get(R);return X!==void 0?++X.usedTimes:(X=new GS(i,R,_,s),l.push(X),u.set(R,X)),X}function b(_){if(--_.usedTimes===0){let R=l.indexOf(_);l[R]=l[l.length-1],l.pop(),u.delete(_.cacheKey),_.destroy()}}function L(_){a.remove(_)}function I(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:E,acquireProgram:T,releaseProgram:b,releaseShaderCache:L,programs:l,dispose:I}}function YS(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function ZS(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Sg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Eg(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,p,x,m,g){let E=i[e];return E===void 0?(E={id:d.id,object:d,geometry:f,material:p,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:g},i[e]=E):(E.id=d.id,E.object=d,E.geometry=f,E.material=p,E.materialVariant=o(d),E.groupOrder=x,E.renderOrder=d.renderOrder,E.z=m,E.group=g),e++,E}function c(d,f,p,x,m,g,E){E.reversedDepth===!0&&(m=-m);let T=a(d,f,p,x,m,g);p.transmission>0?n.push(T):p.transparent===!0?s.push(T):t.push(T)}function l(d,f,p,x,m,g){let E=a(d,f,p,x,m,g);p.transmission>0?n.unshift(E):p.transparent===!0?s.unshift(E):t.unshift(E)}function u(d,f){t.length>1&&t.sort(d||ZS),n.length>1&&n.sort(f||Sg),s.length>1&&s.sort(f||Sg)}function h(){for(let d=e,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:h,sort:u}}function KS(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Eg,i.set(n,[o])):s>=r.length?(o=new Eg,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function jS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new w,color:new Xe};break;case"SpotLight":t={position:new w,direction:new w,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new w,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new w,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new w,halfWidth:new w,halfHeight:new w};break}return i[e.id]=t,t}}}function JS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var $S=0;function QS(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function eE(i){let e=new jS,t=JS(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new w);let s=new w,r=new rt,o=new rt;function a(l){let u=0,h=0,d=0;for(let k=0;k<9;k++)n.probe[k].set(0,0,0);let f=0,p=0,x=0,m=0,g=0,E=0,T=0,b=0,L=0,I=0,_=0,R=0,X=0,B=0;l.sort(QS);for(let k=0,y=l.length;k<y;k++){let M=l[k],Y=M.color,W=M.intensity,H=M.distance,oe=null;if(M.shadow&&M.shadow.map&&(M.shadow.map.texture.format===Zs?oe=M.shadow.map.texture:oe=M.shadow.map.depthTexture||M.shadow.map.texture),M.isAmbientLight)u+=Y.r*W,h+=Y.g*W,d+=Y.b*W;else if(M.isLightProbe){for(let K=0;K<9;K++)n.probe[K].addScaledVector(M.sh.coefficients[K],W);B++}else if(M.isSunLight){let K=e.get(M);if(K.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){let se=M.shadow,ae=t.get(M);ae.shadowIntensity=se.intensity,ae.shadowBias=se.bias,ae.shadowNormalBias=se.normalBias,ae.shadowRadius=se.radius,ae.shadowMapSize.copy(se.mapSize).multiply(se.getFrameExtents()),n.sunShadow[p]=ae,n.sunShadowMap[p]=oe;let Ne=se.getViewportCount();for(let _e=0;_e<Ne;_e++)n.sunShadowMatrix[x+_e]=se.getMatrix(_e),n.sunShadowCascade[x+_e]=se._cascadeData[_e];x+=Ne,p++}n.sun[f]=K,f++}else if(M.isDirectionalLight){let K=e.get(M);if(K.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){let se=M.shadow,ae=t.get(M);ae.shadowIntensity=se.intensity,ae.shadowBias=se.bias,ae.shadowNormalBias=se.normalBias,ae.shadowRadius=se.radius,ae.shadowMapSize=se.mapSize,n.directionalShadow[m]=ae,n.directionalShadowMap[m]=oe,n.directionalShadowMatrix[m]=M.shadow.matrix,L++}n.directional[m]=K,m++}else if(M.isSpotLight){let K=e.get(M);K.position.setFromMatrixPosition(M.matrixWorld),K.color.copy(Y).multiplyScalar(W),K.distance=H,K.coneCos=Math.cos(M.angle),K.penumbraCos=Math.cos(M.angle*(1-M.penumbra)),K.decay=M.decay,n.spot[E]=K;let se=M.shadow;if(M.map&&(n.spotLightMap[R]=M.map,R++,se.updateMatrices(M),M.castShadow&&X++),n.spotLightMatrix[E]=se.matrix,M.castShadow){let ae=t.get(M);ae.shadowIntensity=se.intensity,ae.shadowBias=se.bias,ae.shadowNormalBias=se.normalBias,ae.shadowRadius=se.radius,ae.shadowMapSize=se.mapSize,n.spotShadow[E]=ae,n.spotShadowMap[E]=oe,_++}E++}else if(M.isRectAreaLight){let K=e.get(M);K.color.copy(Y).multiplyScalar(W),K.halfWidth.set(M.width*.5,0,0),K.halfHeight.set(0,M.height*.5,0),n.rectArea[T]=K,T++}else if(M.isPointLight){let K=e.get(M);if(K.color.copy(M.color).multiplyScalar(M.intensity),K.distance=M.distance,K.decay=M.decay,M.castShadow){let se=M.shadow,ae=t.get(M);ae.shadowIntensity=se.intensity,ae.shadowBias=se.bias,ae.shadowNormalBias=se.normalBias,ae.shadowRadius=se.radius,ae.shadowMapSize=se.mapSize,ae.shadowCameraNear=se.camera.near,ae.shadowCameraFar=se.camera.far,n.pointShadow[g]=ae,n.pointShadowMap[g]=oe,n.pointShadowMatrix[g]=M.shadow.matrix,I++}n.point[g]=K,g++}else if(M.isHemisphereLight){let K=e.get(M);K.skyColor.copy(M.color).multiplyScalar(W),K.groundColor.copy(M.groundColor).multiplyScalar(W),n.hemi[b]=K,b++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ze.LTC_FLOAT_1,n.rectAreaLTC2=ze.LTC_FLOAT_2):(n.rectAreaLTC1=ze.LTC_HALF_1,n.rectAreaLTC2=ze.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let V=n.hash;(V.sunLength!==f||V.directionalLength!==m||V.pointLength!==g||V.spotLength!==E||V.rectAreaLength!==T||V.hemiLength!==b||V.numSunShadows!==p||V.numDirectionalShadows!==L||V.numPointShadows!==I||V.numSpotShadows!==_||V.numSpotMaps!==R||V.numLightProbes!==B)&&(n.sun.length=f,n.directional.length=m,n.spot.length=E,n.rectArea.length=T,n.point.length=g,n.hemi.length=b,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=L,n.directionalShadowMap.length=L,n.directionalShadowMatrix.length=L,n.pointShadow.length=I,n.pointShadowMap.length=I,n.pointShadowMatrix.length=I,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+R-X,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=X,n.numLightProbes=B,V.sunLength=f,V.directionalLength=m,V.pointLength=g,V.spotLength=E,V.rectAreaLength=T,V.hemiLength=b,V.numSunShadows=p,V.numDirectionalShadows=L,V.numPointShadows=I,V.numSpotShadows=_,V.numSpotMaps=R,V.numLightProbes=B,n.version=$S++)}function c(l,u){let h=0,d=0,f=0,p=0,x=0,m=0,g=u.matrixWorldInverse;for(let E=0,T=l.length;E<T;E++){let b=l[E];if(b.isSunLight){let L=n.sun[h];L.direction.setFromMatrixPosition(b.matrixWorld),L.direction.transformDirection(g),h++}else if(b.isDirectionalLight){let L=n.directional[d];L.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),L.direction.sub(s),L.direction.transformDirection(g),d++}else if(b.isSpotLight){let L=n.spot[p];L.position.setFromMatrixPosition(b.matrixWorld),L.position.applyMatrix4(g),L.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),L.direction.sub(s),L.direction.transformDirection(g),p++}else if(b.isRectAreaLight){let L=n.rectArea[x];L.position.setFromMatrixPosition(b.matrixWorld),L.position.applyMatrix4(g),o.identity(),r.copy(b.matrixWorld),r.premultiply(g),o.extractRotation(r),L.halfWidth.set(b.width*.5,0,0),L.halfHeight.set(0,b.height*.5,0),L.halfWidth.applyMatrix4(o),L.halfHeight.applyMatrix4(o),x++}else if(b.isPointLight){let L=n.point[f];L.position.setFromMatrixPosition(b.matrixWorld),L.position.applyMatrix4(g),f++}else if(b.isHemisphereLight){let L=n.hemi[m];L.direction.setFromMatrixPosition(b.matrixWorld),L.direction.transformDirection(g),m++}}}return{setup:a,setupView:c,state:n}}function bg(i){let e=new eE(i),t=[],n=[],s=[];function r(h){u.camera=h,t.length=0,n.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):t.push(h)}function a(h){n.push(h)}function c(){e.setup(t),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function l(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function tE(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new bg(i),e.set(s,[a])):r>=o.length?(a=new bg(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var nE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,iE=`uniform sampler2D shadow_pass;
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
}`,sE=[new w(1,0,0),new w(-1,0,0),new w(0,1,0),new w(0,-1,0),new w(0,0,1),new w(0,0,-1)],rE=[new w(0,-1,0),new w(0,-1,0),new w(0,0,1),new w(0,0,-1),new w(0,-1,0),new w(0,-1,0)],wg=new rt,rc=new w,Vd=new w;function oE(i,e,t){let n=new Ws,s=new Ce,r=new Ce,o=new Ut,a=new Dl,c=new Nl,l={},u=t.maxTextureSize,h={[qi]:pn,[pn]:qi,[Kt]:Kt},d=new Gi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ce},radius:{value:4}},vertexShader:nE,fragmentShader:iE}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Ot;p.setAttribute("position",new Zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Se(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Za;let g=this.type;this.render=function(I,_,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||I.length===0)return;this.type===fm&&($e("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Za);let X=i.getRenderTarget(),B=i.getActiveCubeFace(),V=i.getActiveMipmapLevel(),k=i.state;k.setBlending(Ar),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let y=g!==this.type;y&&_.traverse(function(M){M.material&&(Array.isArray(M.material)?M.material.forEach(Y=>Y.needsUpdate=!0):M.material.needsUpdate=!0)});for(let M=0,Y=I.length;M<Y;M++){let W=I[M],H=W.shadow;if(H===void 0){$e("WebGLShadowMap:",W,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let oe=H.getFrameExtents();s.multiply(oe),r.copy(H.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/oe.x),s.x=r.x*oe.x,H.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/oe.y),s.y=r.y*oe.y,H.mapSize.y=r.y));let K=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=K,H.map===null||y===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Ro){if(W.isPointLight){$e("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Qn(s.x,s.y,{format:Zs,type:Li,minFilter:hn,magFilter:hn,generateMipmaps:!1}),H.map.texture.name=W.name+".shadowMap",H.map.depthTexture=new ys(s.x,s.y,ti),H.map.depthTexture.name=W.name+".shadowMapDepth",H.map.depthTexture.format=gs,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=on,H.map.depthTexture.magFilter=on}else W.isPointLight?(H.map=new ac(s.x),H.map.depthTexture=new Ca(s.x,Pi)):(H.map=new Qn(s.x,s.y),H.map.depthTexture=new ys(s.x,s.y,Pi)),H.map.depthTexture.name=W.name+".shadowMap",H.map.depthTexture.format=gs,this.type===Za?(H.map.depthTexture.compareFunction=K?Ad:Td,H.map.depthTexture.minFilter=hn,H.map.depthTexture.magFilter=hn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=on,H.map.depthTexture.magFilter=on);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let se=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();W.isPointLight!==!0&&H.updateMatrices(W,R);let ae=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:R.layers;for(let Ne=0;Ne<se;Ne++){let _e=H.getCamera(Ne);if(W.isPointLight){let J=H.camera,xe=H.matrix,ve=W.distance||J.far;ve!==J.far&&(J.far=ve,J.updateProjectionMatrix()),rc.setFromMatrixPosition(W.matrixWorld),J.position.copy(rc),Vd.copy(J.position),Vd.add(sE[Ne]),J.up.copy(rE[Ne]),J.lookAt(Vd),J.updateMatrixWorld(),xe.makeTranslation(-rc.x,-rc.y,-rc.z),wg.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),H._frustum.setFromProjectionMatrix(wg,J.coordinateSystem,J.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,Ne),i.clear();else{Ne===0&&(i.setRenderTarget(H.map),i.clear());let J=H.getViewport(Ne);o.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),k.viewport(o)}n=H.getFrustum(Ne),b(_,R,_e,W,ae,this.type)}H.isPointLightShadow!==!0&&this.type===Ro&&E(H,R),H.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(X,B,V)};function E(I,_){let R=e.update(x);d.defines.VSM_SAMPLES!==I.blurSamples&&(d.defines.VSM_SAMPLES=I.blurSamples,f.defines.VSM_SAMPLES=I.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),I.mapPass===null?I.mapPass=new Qn(s.x,s.y,{format:Zs,type:Li}):(I.mapPass.width!==I.map.width||I.mapPass.height!==I.map.height)&&I.mapPass.setSize(I.map.width,I.map.height),d.uniforms.shadow_pass.value=I.map.depthTexture,d.uniforms.resolution.value.set(I.map.width,I.map.height),d.uniforms.radius.value=I.radius,i.setRenderTarget(I.mapPass),i.clear(),i.renderBufferDirect(_,null,R,d,x,null),f.uniforms.shadow_pass.value=I.mapPass.texture,f.uniforms.resolution.value.set(I.map.width,I.map.height),f.uniforms.radius.value=I.radius,i.setRenderTarget(I.map),i.clear(),i.renderBufferDirect(_,null,R,f,x,null)}function T(I,_,R,X){let B=null,V=R.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(V!==void 0)B=V;else if(B=R.isPointLight===!0?c:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let k=B.uuid,y=_.uuid,M=l[k];M===void 0&&(M={},l[k]=M);let Y=M[y];Y===void 0&&(Y=B.clone(),M[y]=Y,_.addEventListener("dispose",L)),B=Y}if(B.visible=_.visible,B.wireframe=_.wireframe,X===Ro?B.side=_.shadowSide!==null?_.shadowSide:_.side:B.side=_.shadowSide!==null?_.shadowSide:h[_.side],B.alphaMap=_.alphaMap,B.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,B.map=_.map,B.clipShadows=_.clipShadows,B.clippingPlanes=_.clippingPlanes,B.clipIntersection=_.clipIntersection,B.displacementMap=_.displacementMap,B.displacementScale=_.displacementScale,B.displacementBias=_.displacementBias,B.wireframeLinewidth=_.wireframeLinewidth,B.linewidth=_.linewidth,R.isPointLight===!0&&B.isMeshDistanceMaterial===!0){let k=i.properties.get(B);k.light=R}return B}function b(I,_,R,X,B,V){if(I.visible===!1)return;if(I.layers.test(B)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&V===Ro)&&(!I.frustumCulled||I.intersectsFrustum(n))){I.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,I.matrixWorld);let M=e.update(I),Y=I.material;if(Array.isArray(Y)){let W=M.groups;for(let H=0,oe=W.length;H<oe;H++){let K=W[H],se=Y[K.materialIndex];if(se&&se.visible){let ae=T(I,se,X,V);I.onBeforeShadow(i,I,_,R,M,ae,K),i.renderBufferDirect(R,null,M,ae,I,K),I.onAfterShadow(i,I,_,R,M,ae,K)}}}else if(Y.visible){let W=T(I,Y,X,V);I.onBeforeShadow(i,I,_,R,M,W,null),i.renderBufferDirect(R,null,M,W,I,null),I.onAfterShadow(i,I,_,R,M,W,null)}}let y=I.children;for(let M=0,Y=y.length;M<Y;M++)b(y[M],_,R,X,B,V)}function L(I){I.target.removeEventListener("dispose",L);for(let R in l){let X=l[R],B=I.target.uuid;B in X&&(X[B].dispose(),delete X[B])}}}function aE(i,e){function t(){let O=!1,he=new Ut,ce=null,De=new Ut(0,0,0,0);return{setMask:function(we){ce!==we&&!O&&(i.colorMask(we,we,we,we),ce=we)},setLocked:function(we){O=we},setClear:function(we,ye,Le,ct,Ie){Ie===!0&&(we*=ct,ye*=ct,Le*=ct),he.set(we,ye,Le,ct),De.equals(he)===!1&&(i.clearColor(we,ye,Le,ct),De.copy(he))},reset:function(){O=!1,ce=null,De.set(-1,0,0,0)}}}function n(){let O=!1,he=!1,ce=null,De=null,we=null;return{setReversed:function(ye){if(he!==ye){let Le=e.get("EXT_clip_control");ye?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),he=ye;let ct=we;we=null,this.setClear(ct)}},getReversed:function(){return he},setTest:function(ye){ye?de(i.DEPTH_TEST):fe(i.DEPTH_TEST)},setMask:function(ye){ce!==ye&&!O&&(i.depthMask(ye),ce=ye)},setFunc:function(ye){if(he&&(ye=Km[ye]),De!==ye){switch(ye){case fl:i.depthFunc(i.NEVER);break;case pl:i.depthFunc(i.ALWAYS);break;case ml:i.depthFunc(i.LESS);break;case uo:i.depthFunc(i.LEQUAL);break;case gl:i.depthFunc(i.EQUAL);break;case xl:i.depthFunc(i.GEQUAL);break;case _l:i.depthFunc(i.GREATER);break;case yl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}De=ye}},setLocked:function(ye){O=ye},setClear:function(ye){we!==ye&&(we=ye,he&&(ye=1-ye),i.clearDepth(ye))},reset:function(){O=!1,ce=null,De=null,we=null,he=!1}}}function s(){let O=!1,he=null,ce=null,De=null,we=null,ye=null,Le=null,ct=null,Ie=null;return{setTest:function(Je){O||(Je?de(i.STENCIL_TEST):fe(i.STENCIL_TEST))},setMask:function(Je){he!==Je&&!O&&(i.stencilMask(Je),he=Je)},setFunc:function(Je,gt,Be){(ce!==Je||De!==gt||we!==Be)&&(i.stencilFunc(Je,gt,Be),ce=Je,De=gt,we=Be)},setOp:function(Je,gt,Be){(ye!==Je||Le!==gt||ct!==Be)&&(i.stencilOp(Je,gt,Be),ye=Je,Le=gt,ct=Be)},setLocked:function(Je){O=Je},setClear:function(Je){Ie!==Je&&(i.clearStencil(Je),Ie=Je)},reset:function(){O=!1,he=null,ce=null,De=null,we=null,ye=null,Le=null,ct=null,Ie=null}}}let r=new t,o=new n,a=new s,c={},l=new WeakMap,u={},h={},d={},f=new WeakMap,p=[],x=null,m=!1,g=null,E=null,T=null,b=null,L=null,I=null,_=null,R=new Xe(0,0,0),X=0,B=!1,V=null,k=null,y=null,M=null,Y=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,oe=0,K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(oe=parseFloat(/^WebGL (\d)/.exec(K)[1]),H=oe>=1):K.indexOf("OpenGL ES")!==-1&&(oe=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),H=oe>=2);let se=null,ae={},Ne=i.getParameter(i.SCISSOR_BOX),_e=i.getParameter(i.VIEWPORT),J=new Ut().fromArray(Ne),xe=new Ut().fromArray(_e);function ve(O,he,ce,De){let we=new Uint8Array(4),ye=i.createTexture();i.bindTexture(O,ye),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Le=0;Le<ce;Le++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(he,0,i.RGBA,1,1,De,0,i.RGBA,i.UNSIGNED_BYTE,we):i.texImage2D(he+Le,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,we);return ye}let ue={};ue[i.TEXTURE_2D]=ve(i.TEXTURE_2D,i.TEXTURE_2D,1),ue[i.TEXTURE_CUBE_MAP]=ve(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[i.TEXTURE_2D_ARRAY]=ve(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ue[i.TEXTURE_3D]=ve(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),de(i.DEPTH_TEST),o.setFunc(uo),Te(!1),j(ad),de(i.CULL_FACE),le(Ar);function de(O){u[O]!==!0&&(i.enable(O),u[O]=!0)}function fe(O){u[O]!==!1&&(i.disable(O),u[O]=!1)}function Ee(O,he){return d[O]!==he?(i.bindFramebuffer(O,he),d[O]=he,O===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=he),O===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=he),!0):!1}function Fe(O,he){let ce=p,De=!1;if(O){ce=f.get(he),ce===void 0&&(ce=[],f.set(he,ce));let we=O.textures;if(ce.length!==we.length||ce[0]!==i.COLOR_ATTACHMENT0){for(let ye=0,Le=we.length;ye<Le;ye++)ce[ye]=i.COLOR_ATTACHMENT0+ye;ce.length=we.length,De=!0}}else ce[0]!==i.BACK&&(ce[0]=i.BACK,De=!0);De&&i.drawBuffers(ce)}function We(O){return x!==O?(i.useProgram(O),x=O,!0):!1}let ke={[Rr]:i.FUNC_ADD,[mm]:i.FUNC_SUBTRACT,[gm]:i.FUNC_REVERSE_SUBTRACT};ke[xm]=i.MIN,ke[_m]=i.MAX;let Q={[ym]:i.ZERO,[vm]:i.ONE,[Mm]:i.SRC_COLOR,[ud]:i.SRC_ALPHA,[Am]:i.SRC_ALPHA_SATURATE,[wm]:i.DST_COLOR,[Em]:i.DST_ALPHA,[Sm]:i.ONE_MINUS_SRC_COLOR,[hd]:i.ONE_MINUS_SRC_ALPHA,[Tm]:i.ONE_MINUS_DST_COLOR,[bm]:i.ONE_MINUS_DST_ALPHA,[Rm]:i.CONSTANT_COLOR,[Cm]:i.ONE_MINUS_CONSTANT_COLOR,[Im]:i.CONSTANT_ALPHA,[Pm]:i.ONE_MINUS_CONSTANT_ALPHA};function le(O,he,ce,De,we,ye,Le,ct,Ie,Je){if(O===Ar){m===!0&&(fe(i.BLEND),m=!1);return}if(m===!1&&(de(i.BLEND),m=!0),O!==pm){if(O!==g||Je!==B){if((E!==Rr||L!==Rr)&&(i.blendEquation(i.FUNC_ADD),E=Rr,L=Rr),Je)switch(O){case Co:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ii:i.blendFunc(i.ONE,i.ONE);break;case cd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ld:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ht("WebGLState: Invalid blending: ",O);break}else switch(O){case Co:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ii:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case cd:ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ld:ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ht("WebGLState: Invalid blending: ",O);break}T=null,b=null,I=null,_=null,R.set(0,0,0),X=0,g=O,B=Je}return}we=we||he,ye=ye||ce,Le=Le||De,(he!==E||we!==L)&&(i.blendEquationSeparate(ke[he],ke[we]),E=he,L=we),(ce!==T||De!==b||ye!==I||Le!==_)&&(i.blendFuncSeparate(Q[ce],Q[De],Q[ye],Q[Le]),T=ce,b=De,I=ye,_=Le),(ct.equals(R)===!1||Ie!==X)&&(i.blendColor(ct.r,ct.g,ct.b,Ie),R.copy(ct),X=Ie),g=O,B=!1}function me(O,he){O.side===Kt?fe(i.CULL_FACE):de(i.CULL_FACE);let ce=O.side===pn;he&&(ce=!ce),Te(ce),O.blending===Co&&O.transparent===!1?le(Ar):le(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let De=O.stencilWrite;a.setTest(De),De&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Oe(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?de(i.SAMPLE_ALPHA_TO_COVERAGE):fe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Te(O){V!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),V=O)}function j(O){O!==hm?(de(i.CULL_FACE),O!==k&&(O===ad?i.cullFace(i.BACK):O===dm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):fe(i.CULL_FACE),k=O}function Ge(O){O!==y&&(H&&i.lineWidth(O),y=O)}function Oe(O,he,ce){O?(de(i.POLYGON_OFFSET_FILL),(M!==he||Y!==ce)&&(M=he,Y=ce,o.getReversed()&&(he=-he,ce=-ce),i.polygonOffset(he,ce))):fe(i.POLYGON_OFFSET_FILL)}function et(O){O?de(i.SCISSOR_TEST):fe(i.SCISSOR_TEST)}function it(O){O===void 0&&(O=i.TEXTURE0+W-1),se!==O&&(i.activeTexture(O),se=O)}function ut(O,he,ce){ce===void 0&&(se===null?ce=i.TEXTURE0+W-1:ce=se);let De=ae[ce];De===void 0&&(De={type:void 0,texture:void 0},ae[ce]=De),(De.type!==O||De.texture!==he)&&(se!==ce&&(i.activeTexture(ce),se=ce),i.bindTexture(O,he||ue[O]),De.type=O,De.texture=he)}function G(){let O=ae[se];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function ot(){try{i.compressedTexImage2D(...arguments)}catch(O){ht("WebGLState:",O)}}function je(){try{i.compressedTexImage3D(...arguments)}catch(O){ht("WebGLState:",O)}}function pt(){try{i.texSubImage2D(...arguments)}catch(O){ht("WebGLState:",O)}}function Pe(){try{i.texSubImage3D(...arguments)}catch(O){ht("WebGLState:",O)}}function Ht(){try{i.compressedTexSubImage2D(...arguments)}catch(O){ht("WebGLState:",O)}}function Ye(){try{i.compressedTexSubImage3D(...arguments)}catch(O){ht("WebGLState:",O)}}function st(){try{i.texStorage2D(...arguments)}catch(O){ht("WebGLState:",O)}}function U(){try{i.texStorage3D(...arguments)}catch(O){ht("WebGLState:",O)}}function A(){try{i.texImage2D(...arguments)}catch(O){ht("WebGLState:",O)}}function te(){try{i.texImage3D(...arguments)}catch(O){ht("WebGLState:",O)}}function Ae(O){return h[O]!==void 0?h[O]:i.getParameter(O)}function ge(O,he){h[O]!==he&&(i.pixelStorei(O,he),h[O]=he)}function Ue(O){J.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),J.copy(O))}function Me(O){xe.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),xe.copy(O))}function ne(O,he){let ce=l.get(he);ce===void 0&&(ce=new WeakMap,l.set(he,ce));let De=ce.get(O);De===void 0&&(De=i.getUniformBlockIndex(he,O.name),i.uniformBlockBinding(he,De,De),ce.set(O,De))}function ie(O,he,ce){let we=l.get(he).get(O);c[we]!==ce&&(i.bindBufferBase(i.UNIFORM_BUFFER,we,ce),c[we]=ce)}function be(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},se=null,ae={},d={},c={},f=new WeakMap,p=[],x=null,m=!1,g=null,E=null,T=null,b=null,L=null,I=null,_=null,R=new Xe(0,0,0),X=0,B=!1,V=null,k=null,y=null,M=null,Y=null,J.set(0,0,i.canvas.width,i.canvas.height),xe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:de,disable:fe,bindFramebuffer:Ee,drawBuffers:Fe,useProgram:We,setBlending:le,setMaterial:me,setFlipSided:Te,setCullFace:j,setLineWidth:Ge,setPolygonOffset:Oe,setScissorTest:et,activeTexture:it,bindTexture:ut,unbindTexture:G,compressedTexImage2D:ot,compressedTexImage3D:je,texImage2D:A,texImage3D:te,pixelStorei:ge,getParameter:Ae,updateUBOMapping:ne,uniformBlockBinding:ie,texStorage2D:st,texStorage3D:U,texSubImage2D:pt,texSubImage3D:Pe,compressedTexSubImage2D:Ht,compressedTexSubImage3D:Ye,scissor:Ue,viewport:Me,reset:be}}function cE(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ce,u=new WeakMap,h=new Set,d,f=new WeakMap,p=new Set,x=new FinalizationRegistry(U=>p.delete(U)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(U,A){return m?new OffscreenCanvas(U,A):po("canvas")}function E(U,A,te){let Ae=1,ge=st(U);if((ge.width>te||ge.height>te)&&(Ae=te/Math.max(ge.width,ge.height)),Ae<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let Ue=Math.floor(Ae*ge.width),Me=Math.floor(Ae*ge.height);d===void 0&&(d=g(Ue,Me));let ne=A?g(Ue,Me):d;return ne.width=Ue,ne.height=Me,ne.getContext("2d").drawImage(U,0,0,Ue,Me),$e("WebGLRenderer: Texture has been resized from ("+ge.width+"x"+ge.height+") to ("+Ue+"x"+Me+")."),ne}else return"data"in U&&$e("WebGLRenderer: Image in DataTexture is too big ("+ge.width+"x"+ge.height+")."),U;return U}function T(U){return U.generateMipmaps}function b(U){i.generateMipmap(U)}function L(U){return U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?i.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function I(U,A,te,Ae,ge,Ue=!1){if(U!==null){if(i[U]!==void 0)return i[U];$e("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let Me;Ae&&(Me=e.get("EXT_texture_norm16"),Me||$e("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ne=A;if(A===i.RED&&(te===i.FLOAT&&(ne=i.R32F),te===i.HALF_FLOAT&&(ne=i.R16F),te===i.UNSIGNED_BYTE&&(ne=i.R8),te===i.UNSIGNED_SHORT&&Me&&(ne=Me.R16_EXT),te===i.SHORT&&Me&&(ne=Me.R16_SNORM_EXT)),A===i.RED_INTEGER&&(te===i.UNSIGNED_BYTE&&(ne=i.R8UI),te===i.UNSIGNED_SHORT&&(ne=i.R16UI),te===i.UNSIGNED_INT&&(ne=i.R32UI),te===i.BYTE&&(ne=i.R8I),te===i.SHORT&&(ne=i.R16I),te===i.INT&&(ne=i.R32I)),A===i.RG&&(te===i.FLOAT&&(ne=i.RG32F),te===i.HALF_FLOAT&&(ne=i.RG16F),te===i.UNSIGNED_BYTE&&(ne=i.RG8),te===i.UNSIGNED_SHORT&&Me&&(ne=Me.RG16_EXT),te===i.SHORT&&Me&&(ne=Me.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(te===i.UNSIGNED_BYTE&&(ne=i.RG8UI),te===i.UNSIGNED_SHORT&&(ne=i.RG16UI),te===i.UNSIGNED_INT&&(ne=i.RG32UI),te===i.BYTE&&(ne=i.RG8I),te===i.SHORT&&(ne=i.RG16I),te===i.INT&&(ne=i.RG32I)),A===i.RGB_INTEGER&&(te===i.UNSIGNED_BYTE&&(ne=i.RGB8UI),te===i.UNSIGNED_SHORT&&(ne=i.RGB16UI),te===i.UNSIGNED_INT&&(ne=i.RGB32UI),te===i.BYTE&&(ne=i.RGB8I),te===i.SHORT&&(ne=i.RGB16I),te===i.INT&&(ne=i.RGB32I)),A===i.RGBA_INTEGER&&(te===i.UNSIGNED_BYTE&&(ne=i.RGBA8UI),te===i.UNSIGNED_SHORT&&(ne=i.RGBA16UI),te===i.UNSIGNED_INT&&(ne=i.RGBA32UI),te===i.BYTE&&(ne=i.RGBA8I),te===i.SHORT&&(ne=i.RGBA16I),te===i.INT&&(ne=i.RGBA32I)),A===i.RGB&&(te===i.UNSIGNED_SHORT&&Me&&(ne=Me.RGB16_EXT),te===i.SHORT&&Me&&(ne=Me.RGB16_SNORM_EXT),te===i.UNSIGNED_INT_5_9_9_9_REV&&(ne=i.RGB9_E5),te===i.UNSIGNED_INT_10F_11F_11F_REV&&(ne=i.R11F_G11F_B10F)),A===i.RGBA){let ie=Ue?ya:St.getTransfer(ge);te===i.FLOAT&&(ne=i.RGBA32F),te===i.HALF_FLOAT&&(ne=i.RGBA16F),te===i.UNSIGNED_BYTE&&(ne=ie===Nt?i.SRGB8_ALPHA8:i.RGBA8),te===i.UNSIGNED_SHORT&&Me&&(ne=Me.RGBA16_EXT),te===i.SHORT&&Me&&(ne=Me.RGBA16_SNORM_EXT),te===i.UNSIGNED_SHORT_4_4_4_4&&(ne=i.RGBA4),te===i.UNSIGNED_SHORT_5_5_5_1&&(ne=i.RGB5_A1)}return(ne===i.R16F||ne===i.R32F||ne===i.RG16F||ne===i.RG32F||ne===i.RGBA16F||ne===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function _(U,A){let te;return U?A===null||A===Pi||A===Pr?te=i.DEPTH24_STENCIL8:A===ti?te=i.DEPTH32F_STENCIL8:A===Lo&&(te=i.DEPTH24_STENCIL8,$e("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Pi||A===Pr?te=i.DEPTH_COMPONENT24:A===ti?te=i.DEPTH_COMPONENT32F:A===Lo&&(te=i.DEPTH_COMPONENT16),te}function R(U,A){return T(U)===!0||U.isFramebufferTexture&&U.minFilter!==on&&U.minFilter!==hn?Math.log2(Math.max(A.width,A.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?A.mipmaps.length:1}function X(U){let A=new WeakRef(U);n.get(U).__ref=A,p.add(A),x.register(U,A,A)}function B(U){let A=n.get(U).__ref;A!==void 0&&(p.delete(A),x.unregister(A))}function V(U){y(U.target)}function k(U){M(U.target)}function y(U){U.removeEventListener("dispose",V),B(U),W(U),U.isVideoTexture&&u.delete(U),U.isHTMLTexture&&h.delete(U)}function M(U){U.removeEventListener("dispose",k),B(U),oe(U)}function Y(){for(let U of p){let A=U.deref();A!==void 0&&(A.isRenderTarget===!0?M(A):y(A))}p.clear(),h.clear()}function W(U){let A=n.get(U);if(A.__webglInit===void 0)return;let te=U.source,Ae=f.get(te);if(Ae){let ge=Ae[A.__cacheKey];ge.usedTimes--,ge.usedTimes===0&&H(U),Object.keys(Ae).length===0&&f.delete(te)}n.remove(U)}function H(U){let A=n.get(U);i.deleteTexture(A.__webglTexture);let te=U.source,Ae=f.get(te);delete Ae[A.__cacheKey],o.memory.textures--}function oe(U){let A=n.get(U);A.__depthDisposeCallback&&A.__depthDisposeCallback();let te=U.depthTexture;if(te&&te.renderTarget===U&&y(te),U.isWebGLCubeRenderTarget)for(let ge=0;ge<6;ge++){if(Array.isArray(A.__webglFramebuffer[ge]))for(let Ue=0;Ue<A.__webglFramebuffer[ge].length;Ue++)i.deleteFramebuffer(A.__webglFramebuffer[ge][Ue]);else i.deleteFramebuffer(A.__webglFramebuffer[ge]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[ge])}else{if(Array.isArray(A.__webglFramebuffer))for(let ge=0;ge<A.__webglFramebuffer.length;ge++)i.deleteFramebuffer(A.__webglFramebuffer[ge]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ge=0;ge<A.__webglColorRenderbuffer.length;ge++)A.__webglColorRenderbuffer[ge]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[ge]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let Ae=U.textures;for(let ge=0,Ue=Ae.length;ge<Ue;ge++){let Me=n.get(Ae[ge]);Me.__webglTexture&&(i.deleteTexture(Me.__webglTexture),o.memory.textures--),n.remove(Ae[ge])}n.remove(U)}let K=0;function se(){K=0}function ae(){return K}function Ne(U){K=U}function _e(){let U=K;return U>=s.maxTextures&&$e("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+s.maxTextures),K+=1,U}function J(U){let A=[];return A.push(U.wrapS),A.push(U.wrapT),A.push(U.wrapR||0),A.push(U.magFilter),A.push(U.minFilter),A.push(U.anisotropy),A.push(U.internalFormat),A.push(U.format),A.push(U.type),A.push(U.generateMipmaps),A.push(U.mipmapsAutoUpdate),A.push(U.premultiplyAlpha),A.push(U.flipY),A.push(U.unpackAlignment),A.push(U.colorSpace),A.join()}function xe(U,A){let te=n.get(U);if(U.isVideoTexture&&Ht(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&te.__version!==U.version){let Ae=U.image;if(Ae===null)$e("WebGLRenderer: Texture marked for update but no image data found.");else if(Ae.complete===!1)$e("WebGLRenderer: Texture marked for update but image is incomplete");else{me(te,U,A);return}}else U.isExternalTexture&&(te.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,te.__webglTexture,i.TEXTURE0+A)}function ve(U,A){let te=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&te.__version!==U.version){me(te,U,A);return}else U.isExternalTexture&&(te.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,te.__webglTexture,i.TEXTURE0+A)}function ue(U,A){let te=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&te.__version!==U.version){me(te,U,A);return}t.bindTexture(i.TEXTURE_3D,te.__webglTexture,i.TEXTURE0+A)}function de(U,A){let te=n.get(U);if(U.version>0&&te.__version!==U.version){Te(te,U,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture,i.TEXTURE0+A)}let fe={[Vi]:i.REPEAT,[li]:i.CLAMP_TO_EDGE,[ho]:i.MIRRORED_REPEAT},Ee={[on]:i.NEAREST,[Yl]:i.NEAREST_MIPMAP_NEAREST,[Ir]:i.NEAREST_MIPMAP_LINEAR,[hn]:i.LINEAR,[Po]:i.LINEAR_MIPMAP_NEAREST,[di]:i.LINEAR_MIPMAP_LINEAR},Fe={[Vm]:i.NEVER,[Rd]:i.ALWAYS,[km]:i.LESS,[Td]:i.LEQUAL,[Gm]:i.EQUAL,[Ad]:i.GEQUAL,[Wm]:i.GREATER,[Xm]:i.NOTEQUAL};function We(U,A){if(A.type===ti&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===hn||A.magFilter===Po||A.magFilter===Ir||A.magFilter===di||A.minFilter===hn||A.minFilter===Po||A.minFilter===Ir||A.minFilter===di)&&$e("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(U,i.TEXTURE_WRAP_S,fe[A.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,fe[A.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,fe[A.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,Ee[A.magFilter]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,Ee[A.minFilter]),A.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,Fe[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===on||A.minFilter!==Ir&&A.minFilter!==di||A.type===ti&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let te=e.get("EXT_texture_filter_anisotropic");i.texParameterf(U,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function ke(U,A){let te=!1;U.__webglInit===void 0&&(U.__webglInit=!0,A.addEventListener("dispose",V),X(A));let Ae=A.source,ge=f.get(Ae);ge===void 0&&(ge={},f.set(Ae,ge));let Ue=J(A);if(Ue!==U.__cacheKey){ge[Ue]===void 0&&(ge[Ue]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,te=!0),ge[Ue].usedTimes++;let Me=ge[U.__cacheKey];Me!==void 0&&(ge[U.__cacheKey].usedTimes--,Me.usedTimes===0&&H(A)),U.__cacheKey=Ue,U.__webglTexture=ge[Ue].texture}return te}function Q(U,A,te){return Math.floor(Math.floor(U/te)/A)}function le(U,A,te,Ae){let Ue=U.updateRanges;if(Ue.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,te,Ae,A.data);else{Ue.sort((O,he)=>O.start-he.start);let Me=0;for(let O=1;O<Ue.length;O++){let he=Ue[Me],ce=Ue[O],De=he.start+he.count,we=Q(ce.start,A.width,4),ye=Q(he.start,A.width,4);ce.start<=De+1&&we===ye&&Q(ce.start+ce.count-1,A.width,4)===we?he.count=Math.max(he.count,ce.start+ce.count-he.start):(++Me,Ue[Me]=ce)}Ue.length=Me+1;let ne=t.getParameter(i.UNPACK_ROW_LENGTH),ie=t.getParameter(i.UNPACK_SKIP_PIXELS),be=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let O=0,he=Ue.length;O<he;O++){let ce=Ue[O],De=Math.floor(ce.start/4),we=Math.ceil(ce.count/4),ye=De%A.width,Le=Math.floor(De/A.width),ct=we,Ie=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ye),t.pixelStorei(i.UNPACK_SKIP_ROWS,Le),t.texSubImage2D(i.TEXTURE_2D,0,ye,Le,ct,Ie,te,Ae,A.data)}U.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ne),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(i.UNPACK_SKIP_ROWS,be)}}function me(U,A,te){let Ae=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(Ae=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(Ae=i.TEXTURE_3D);let ge=ke(U,A),Ue=A.source;t.bindTexture(Ae,U.__webglTexture,i.TEXTURE0+te);let Me=n.get(Ue);if(Ue.version!==Me.__version||ge===!0){if(t.activeTexture(i.TEXTURE0+te),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let Ie=St.getPrimaries(St.workingColorSpace),Je=A.colorSpace===As?null:St.getPrimaries(A.colorSpace),gt=A.colorSpace===As||Ie===Je?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt)}t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let ie=E(A.image,!1,s.maxTextureSize);ie=Ye(A,ie);let be=r.convert(A.format,A.colorSpace),O=r.convert(A.type),he=I(A.internalFormat,be,O,A.normalized,A.colorSpace,A.isVideoTexture);We(Ae,A);let ce,De=A.mipmaps,we=A.isVideoTexture!==!0,ye=Me.__version===void 0||ge===!0,Le=Ue.dataReady,ct=R(A,ie);if(A.isDepthTexture)he=_(A.format===Ts,A.type),ye&&(we?t.texStorage2D(i.TEXTURE_2D,1,he,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,he,ie.width,ie.height,0,be,O,null));else if(A.isDataTexture)if(De.length>0){we&&ye&&t.texStorage2D(i.TEXTURE_2D,ct,he,De[0].width,De[0].height);for(let Ie=0,Je=De.length;Ie<Je;Ie++)ce=De[Ie],we?Le&&t.texSubImage2D(i.TEXTURE_2D,Ie,0,0,ce.width,ce.height,be,O,ce.data):t.texImage2D(i.TEXTURE_2D,Ie,he,ce.width,ce.height,0,be,O,ce.data);A.generateMipmaps=!1}else we?(ye&&t.texStorage2D(i.TEXTURE_2D,ct,he,ie.width,ie.height),Le&&le(A,ie,be,O)):t.texImage2D(i.TEXTURE_2D,0,he,ie.width,ie.height,0,be,O,ie.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){we&&ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ct,he,De[0].width,De[0].height,ie.depth);for(let Ie=0,Je=De.length;Ie<Je;Ie++)if(ce=De[Ie],A.format!==fi)if(be!==null)if(we){if(Le)if(A.layerUpdates.size>0){let gt=Hd(ce.width,ce.height,A.format,A.type);for(let Be of A.layerUpdates){let At=ce.data.subarray(Be*gt/ce.data.BYTES_PER_ELEMENT,(Be+1)*gt/ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ie,0,0,Be,ce.width,ce.height,1,be,At)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ie,0,0,0,ce.width,ce.height,ie.depth,be,ce.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ie,he,ce.width,ce.height,ie.depth,0,ce.data,0,0);else $e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else we?Le&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Ie,0,0,0,ce.width,ce.height,ie.depth,be,O,ce.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Ie,he,ce.width,ce.height,ie.depth,0,be,O,ce.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{we&&ye&&t.texStorage2D(i.TEXTURE_2D,ct,he,De[0].width,De[0].height);for(let Ie=0,Je=De.length;Ie<Je;Ie++)ce=De[Ie],A.format!==fi?be!==null?we?Le&&t.compressedTexSubImage2D(i.TEXTURE_2D,Ie,0,0,ce.width,ce.height,be,ce.data):t.compressedTexImage2D(i.TEXTURE_2D,Ie,he,ce.width,ce.height,0,ce.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):we?Le&&t.texSubImage2D(i.TEXTURE_2D,Ie,0,0,ce.width,ce.height,be,O,ce.data):t.texImage2D(i.TEXTURE_2D,Ie,he,ce.width,ce.height,0,be,O,ce.data)}else if(A.isDataArrayTexture)if(we){if(ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ct,he,ie.width,ie.height,ie.depth),Le)if(A.layerUpdates.size>0){let Ie=Hd(ie.width,ie.height,A.format,A.type);for(let Je of A.layerUpdates){let gt=ie.data.subarray(Je*Ie/ie.data.BYTES_PER_ELEMENT,(Je+1)*Ie/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Je,ie.width,ie.height,1,be,O,gt)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,be,O,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,he,ie.width,ie.height,ie.depth,0,be,O,ie.data);else if(A.isData3DTexture)we?(ye&&t.texStorage3D(i.TEXTURE_3D,ct,he,ie.width,ie.height,ie.depth),Le&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,be,O,ie.data)):t.texImage3D(i.TEXTURE_3D,0,he,ie.width,ie.height,ie.depth,0,be,O,ie.data);else if(A.isFramebufferTexture){if(ye)if(we)t.texStorage2D(i.TEXTURE_2D,ct,he,ie.width,ie.height);else{let Ie=ie.width,Je=ie.height;for(let gt=0;gt<ct;gt++)t.texImage2D(i.TEXTURE_2D,gt,he,Ie,Je,0,be,O,null),Ie>>=1,Je>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in i){let Ie=i.canvas;if(Ie.hasAttribute("layoutsubtree")||Ie.setAttribute("layoutsubtree","true"),ie.parentNode!==Ie){Ie.appendChild(ie),h.add(A),Ie.onpaint=Je=>{let gt=Je.changedElements;for(let Be of h)gt.includes(Be.image)&&(Be.needsUpdate=!0)},Ie.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ie);else{let gt=i.RGBA,Be=i.RGBA,At=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,gt,Be,At,ie)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(De.length>0){if(we&&ye){let Ie=st(De[0]);t.texStorage2D(i.TEXTURE_2D,ct,he,Ie.width,Ie.height)}for(let Ie=0,Je=De.length;Ie<Je;Ie++)ce=De[Ie],we?Le&&t.texSubImage2D(i.TEXTURE_2D,Ie,0,0,be,O,ce):t.texImage2D(i.TEXTURE_2D,Ie,he,be,O,ce);A.generateMipmaps=!1}else if(we){if(ye){let Ie=st(ie);t.texStorage2D(i.TEXTURE_2D,ct,he,Ie.width,Ie.height)}Le&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,be,O,ie)}else t.texImage2D(i.TEXTURE_2D,0,he,be,O,ie);T(A)&&A.mipmapsAutoUpdate===!0&&b(Ae),Me.__version=Ue.version,A.onUpdate&&A.onUpdate(A)}U.__version=A.version}function Te(U,A,te){if(A.image.length!==6)return;let Ae=ke(U,A),ge=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+te);let Ue=n.get(ge);if(ge.version!==Ue.__version||Ae===!0){t.activeTexture(i.TEXTURE0+te);let Me=St.getPrimaries(St.workingColorSpace),ne=A.colorSpace===As?null:St.getPrimaries(A.colorSpace),ie=A.colorSpace===As||Me===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let be=A.isCompressedTexture||A.image[0].isCompressedTexture,O=A.image[0]&&A.image[0].isDataTexture,he=[];for(let Be=0;Be<6;Be++)!be&&!O?he[Be]=E(A.image[Be],!0,s.maxCubemapSize):he[Be]=O?A.image[Be].image:A.image[Be],he[Be]=Ye(A,he[Be]);let ce=he[0],De=r.convert(A.format,A.colorSpace),we=r.convert(A.type),ye=I(A.internalFormat,De,we,A.normalized,A.colorSpace),Le=A.isVideoTexture!==!0,ct=Ue.__version===void 0||Ae===!0,Ie=ge.dataReady,Je=R(A,ce);We(i.TEXTURE_CUBE_MAP,A);let gt;if(A.isDepthTexture){if(ye=_(A.format===Ts,A.type),ct)if(Le)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ye,ce.width,ce.height);else for(let Be=0;Be<6;Be++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,ye,ce.width,ce.height,0,De,we,null)}else if(be){Le&&ct&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Je,ye,ce.width,ce.height);for(let Be=0;Be<6;Be++){gt=he[Be].mipmaps;for(let At=0;At<gt.length;At++){let zt=gt[At];A.format!==fi?De!==null?Le?Ie&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,At,0,0,zt.width,zt.height,De,zt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,At,ye,zt.width,zt.height,0,zt.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Le?Ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,At,0,0,zt.width,zt.height,De,we,zt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,At,ye,zt.width,zt.height,0,De,we,zt.data)}}}else{if(gt=A.mipmaps,Le&&ct){gt.length>0&&Je++;let Be=st(he[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Je,ye,Be.width,Be.height)}for(let Be=0;Be<6;Be++)if(O){Le?Ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,he[Be].width,he[Be].height,De,we,he[Be].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,ye,he[Be].width,he[Be].height,0,De,we,he[Be].data);for(let At=0;At<gt.length;At++){let Kn=gt[At].image[Be].image;Le?Ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,At+1,0,0,Kn.width,Kn.height,De,we,Kn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,At+1,ye,Kn.width,Kn.height,0,De,we,Kn.data)}}else{Le?Ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,De,we,he[Be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,ye,De,we,he[Be]);for(let At=0;At<gt.length;At++){let zt=gt[At];Le?Ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,At+1,0,0,De,we,zt.image[Be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,At+1,ye,De,we,zt.image[Be])}}}T(A)&&A.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),Ue.__version=ge.version,A.onUpdate&&A.onUpdate(A)}U.__version=A.version}function j(U,A,te,Ae,ge,Ue){let Me=r.convert(te.format,te.colorSpace),ne=r.convert(te.type),ie=I(te.internalFormat,Me,ne,te.normalized,te.colorSpace),be=n.get(A),O=n.get(te);if(O.__renderTarget=A,!be.__hasExternalTextures){let he=Math.max(1,A.width>>Ue),ce=Math.max(1,A.height>>Ue);ge===i.TEXTURE_3D||ge===i.TEXTURE_2D_ARRAY?t.texImage3D(ge,Ue,ie,he,ce,A.depth,0,Me,ne,null):t.texImage2D(ge,Ue,ie,he,ce,0,Me,ne,null)}t.bindFramebuffer(i.FRAMEBUFFER,U),Pe(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ae,ge,O.__webglTexture,0,pt(A)):(ge===i.TEXTURE_2D||ge>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ge<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Ae,ge,O.__webglTexture,Ue),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ge(U,A,te){if(i.bindRenderbuffer(i.RENDERBUFFER,U),A.depthBuffer){let Ae=A.depthTexture,ge=Ae&&Ae.isDepthTexture?Ae.type:null,Ue=_(A.stencilBuffer,ge),Me=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Pe(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pt(A),Ue,A.width,A.height):te?i.renderbufferStorageMultisample(i.RENDERBUFFER,pt(A),Ue,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Ue,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Me,i.RENDERBUFFER,U)}else{let Ae=A.textures;for(let ge=0;ge<Ae.length;ge++){let Ue=Ae[ge],Me=r.convert(Ue.format,Ue.colorSpace),ne=r.convert(Ue.type),ie=I(Ue.internalFormat,Me,ne,Ue.normalized,Ue.colorSpace);Pe(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pt(A),ie,A.width,A.height):te?i.renderbufferStorageMultisample(i.RENDERBUFFER,pt(A),ie,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,ie,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Oe(U,A,te){let Ae=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,U),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ge=n.get(A.depthTexture);ge.__renderTarget=A;let Ue=Ae?A.depthTexture.image[0]:A.depthTexture.image;(!ge.__webglTexture||Ue.width!==A.width||Ue.height!==A.height)&&(Ue.width=A.width,Ue.height=A.height,A.depthTexture.needsUpdate=!0),Ae?de(A.depthTexture,0):xe(A.depthTexture,0);let Me=ge.__webglTexture,ne=pt(A),ie=Ae?i.TEXTURE_CUBE_MAP_POSITIVE_X+te:i.TEXTURE_2D,be=A.depthTexture.format===Ts?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===gs)Pe(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,be,ie,Me,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,be,ie,Me,0);else if(A.depthTexture.format===Ts)Pe(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,be,ie,Me,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,be,ie,Me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function et(U){let A=n.get(U),te=U.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==U.depthTexture){let Ae=U.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),Ae){let ge=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,Ae.removeEventListener("dispose",ge)};Ae.addEventListener("dispose",ge),A.__depthDisposeCallback=ge}A.__boundDepthTexture=Ae}if(U.depthTexture&&!A.__autoAllocateDepthBuffer)if(te)for(let Ae=0;Ae<6;Ae++)Oe(A.__webglFramebuffer[Ae],U,Ae);else U.texture.mipmaps.length>0?Oe(A.__webglFramebuffer[0],U,0):Oe(A.__webglFramebuffer,U,0);else if(te){A.__webglDepthbuffer=[];for(let Ae=0;Ae<6;Ae++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[Ae]),A.__webglDepthbuffer[Ae]===void 0)A.__webglDepthbuffer[Ae]=i.createRenderbuffer(),Ge(A.__webglDepthbuffer[Ae],U,!1);else{let ge=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ue=A.__webglDepthbuffer[Ae];i.bindRenderbuffer(i.RENDERBUFFER,Ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,Ue)}}else if(U.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),Ge(A.__webglDepthbuffer,U,!1);else{let ge=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ue=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,Ue)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function it(U,A,te){let Ae=n.get(U);A!==void 0&&j(Ae.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),te!==void 0&&et(U)}function ut(U){let A=U.texture,te=n.get(U),Ae=n.get(A);U.addEventListener("dispose",k),X(U);let ge=U.textures,Ue=U.isWebGLCubeRenderTarget===!0,Me=ge.length>1;if(Me||(Ae.__webglTexture===void 0&&(Ae.__webglTexture=i.createTexture()),Ae.__version=A.version,o.memory.textures++),Ue){te.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(A.mipmaps.length>0){te.__webglFramebuffer[ne]=[];for(let ie=0;ie<A.mipmaps.length;ie++)te.__webglFramebuffer[ne][ie]=i.createFramebuffer()}else te.__webglFramebuffer[ne]=i.createFramebuffer()}else{if(A.mipmaps.length>0){te.__webglFramebuffer=[];for(let ne=0;ne<A.mipmaps.length;ne++)te.__webglFramebuffer[ne]=i.createFramebuffer()}else te.__webglFramebuffer=i.createFramebuffer();if(Me)for(let ne=0,ie=ge.length;ne<ie;ne++){let be=n.get(ge[ne]);be.__webglTexture===void 0&&(be.__webglTexture=i.createTexture(),o.memory.textures++)}if(U.samples>0&&Pe(U)===!1){te.__webglMultisampledFramebuffer=i.createFramebuffer(),te.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,te.__webglMultisampledFramebuffer);for(let ne=0;ne<ge.length;ne++){let ie=ge[ne];te.__webglColorRenderbuffer[ne]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,te.__webglColorRenderbuffer[ne]);let be=r.convert(ie.format,ie.colorSpace),O=r.convert(ie.type),he=I(ie.internalFormat,be,O,ie.normalized,ie.colorSpace,U.isXRRenderTarget===!0),ce=pt(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,ce,he,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ne,i.RENDERBUFFER,te.__webglColorRenderbuffer[ne])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&(te.__webglDepthRenderbuffer=i.createRenderbuffer(),Ge(te.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ue){t.bindTexture(i.TEXTURE_CUBE_MAP,Ae.__webglTexture),We(i.TEXTURE_CUBE_MAP,A);for(let ne=0;ne<6;ne++)if(A.mipmaps.length>0)for(let ie=0;ie<A.mipmaps.length;ie++)j(te.__webglFramebuffer[ne][ie],U,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ie);else j(te.__webglFramebuffer[ne],U,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);T(A)?b(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(Me){for(let ne=0,ie=ge.length;ne<ie;ne++){let be=ge[ne],O=n.get(be),he=i.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(he=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(he,O.__webglTexture),We(he,be),j(te.__webglFramebuffer,U,be,i.COLOR_ATTACHMENT0+ne,he,0),T(be)&&b(he)}t.unbindTexture()}else{let ne=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(ne=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ne,Ae.__webglTexture),We(ne,A),A.mipmaps.length>0)for(let ie=0;ie<A.mipmaps.length;ie++)j(te.__webglFramebuffer[ie],U,A,i.COLOR_ATTACHMENT0,ne,ie);else j(te.__webglFramebuffer,U,A,i.COLOR_ATTACHMENT0,ne,0);T(A)?b(ne):A.mipmaps.length>0&&i.texParameteri(ne,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}U.depthBuffer&&et(U)}function G(U){let A=U.textures;for(let te=0,Ae=A.length;te<Ae;te++){let ge=A[te];if(T(ge)&&ge.mipmapsAutoUpdate===!0){let Ue=L(U),Me=n.get(ge).__webglTexture;t.bindTexture(Ue,Me),b(Ue),t.unbindTexture()}}}let ot=[];function je(U){if(U.samples>0){if(Pe(U)===!1){let A=U.textures,te=U.width,Ae=U.height,ge=i.COLOR_BUFFER_BIT,Ue=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=n.get(U),ne=A.length>1;if(ne)for(let be=0;be<A.length;be++)t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let be=0;be<A.length;be++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(ge|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(ge|=i.STENCIL_BUFFER_BIT)),ne){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Me.__webglColorRenderbuffer[be]);let O=n.get(A[be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,O,0)}i.blitFramebuffer(0,0,te,Ae,0,0,te,Ae,ge,i.NEAREST),c===!0&&(ot.length=0,ot.push(i.COLOR_ATTACHMENT0+be),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&ot.push(Ue),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ot))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ne)for(let be=0;be<A.length;be++){t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,Me.__webglColorRenderbuffer[be]);let O=n.get(A[be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,O,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&c){let A=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function pt(U){return Math.min(s.maxSamples,U.samples)}function Pe(U){let A=n.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ht(U){let A=o.render.frame;u.get(U)!==A&&(u.set(U,A),U.update())}function Ye(U,A){let te=U.colorSpace,Ae=U.format,ge=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||te!==Bn&&te!==As&&(St.getTransfer(te)===Nt?(Ae!==fi||ge!==Xn)&&$e("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ht("WebGLTextures: Unsupported texture color space:",te)),A}function st(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(l.width=U.naturalWidth||U.width,l.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(l.width=U.displayWidth,l.height=U.displayHeight):(l.width=U.width,l.height=U.height),l}this.allocateTextureUnit=_e,this.resetTextureUnits=se,this.getTextureUnits=ae,this.setTextureUnits=Ne,this.setTexture2D=xe,this.setTexture2DArray=ve,this.setTexture3D=ue,this.setTextureCube=de,this.rebindTextures=it,this.setupRenderTarget=ut,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=je,this.setupDepthRenderbuffer=et,this.setupFrameBufferTexture=j,this.useMultisampledRTT=Pe,this.dispose=Y}function lE(i,e){function t(n,s=As){let r,o=St.getTransfer(s);if(n===Xn)return i.UNSIGNED_BYTE;if(n===Kl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===jl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Md)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Sd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===yd)return i.BYTE;if(n===vd)return i.SHORT;if(n===Lo)return i.UNSIGNED_SHORT;if(n===Zl)return i.INT;if(n===Pi)return i.UNSIGNED_INT;if(n===ti)return i.FLOAT;if(n===Li)return i.HALF_FLOAT;if(n===Ed)return i.ALPHA;if(n===bd)return i.RGB;if(n===fi)return i.RGBA;if(n===gs)return i.DEPTH_COMPONENT;if(n===Ts)return i.DEPTH_STENCIL;if(n===Jl)return i.RED;if(n===$l)return i.RED_INTEGER;if(n===Zs)return i.RG;if(n===Ql)return i.RG_INTEGER;if(n===eu)return i.RGBA_INTEGER;if(n===ja||n===Ja||n===$a||n===Qa)if(o===Nt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ja)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===$a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ja)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ja)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===$a)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Qa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===tu||n===nu||n===iu||n===su)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===tu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===nu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===iu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===su)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ru||n===ou||n===au||n===cu||n===lu||n===ec||n===uu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ru||n===ou)return o===Nt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===au)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===cu)return r.COMPRESSED_R11_EAC;if(n===lu)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ec)return r.COMPRESSED_RG11_EAC;if(n===uu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===hu||n===du||n===fu||n===pu||n===mu||n===gu||n===xu||n===_u||n===yu||n===vu||n===Mu||n===Su||n===Eu||n===bu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===hu)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===du)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===fu)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===pu)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===mu)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===gu)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===xu)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_u)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===yu)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===vu)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Mu)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Su)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Eu)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===bu)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wu||n===Tu||n===Au)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===wu)return o===Nt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Tu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Au)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ru||n===Cu||n===tc||n===Iu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ru)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Cu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===tc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Iu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Pr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var uE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hE=`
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

}`,Zd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ia(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Gi({vertexShader:uE,fragmentShader:hE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Se(new fn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Kd=class extends Ti{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,d=null,f=null,p=null,x=typeof XRWebGLBinding<"u",m=new Zd,g={},E=t.getContextAttributes(),T=null,b=null,L=[],I=[],_=new Ce,R=null,X=null,B=new un;B.viewport=new Ut;let V=new un;V.viewport=new Ut;let k=[B,V],y=new Vl,M=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let xe=L[J];return xe===void 0&&(xe=new _o,L[J]=xe),xe.getTargetRaySpace()},this.getControllerGrip=function(J){let xe=L[J];return xe===void 0&&(xe=new _o,L[J]=xe),xe.getGripSpace()},this.getHand=function(J){let xe=L[J];return xe===void 0&&(xe=new _o,L[J]=xe),xe.getHandSpace()};function W(J){let xe=I.indexOf(J.inputSource);if(xe===-1)return;let ve=L[xe];ve!==void 0&&(ve.update(J.inputSource,J.frame,l||o),ve.dispatchEvent({type:J.type,data:J.inputSource}))}function H(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",oe);for(let J=0;J<L.length;J++){let xe=I[J];xe!==null&&(I[J]=null,L[J].disconnect(xe))}M=null,Y=null,m.reset();for(let J in g)delete g[J];if(e.setRenderTarget(T),f=null,d=null,h=null,s=null,b=null,_e.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(_.width,_.height,!1),X!==null){let J=X.camera;J.fov=X.fov,J.zoom=X.zoom,J.updateProjectionMatrix(),X=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&$e("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&$e("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",H),s.addEventListener("inputsourceschange",oe),E.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,ue=null,de=null;E.depth&&(de=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=E.stencil?Ts:gs,ue=E.stencil?Pr:Pi);let fe={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(fe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new Qn(d.textureWidth,d.textureHeight,{format:fi,type:Xn,depthTexture:new ys(d.textureWidth,d.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ve={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ve),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Qn(f.framebufferWidth,f.framebufferHeight,{format:fi,type:Xn,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),_e.setContext(s),_e.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function oe(J){for(let xe=0;xe<J.removed.length;xe++){let ve=J.removed[xe],ue=I.indexOf(ve);ue>=0&&(I[ue]=null,L[ue].disconnect(ve))}for(let xe=0;xe<J.added.length;xe++){let ve=J.added[xe],ue=I.indexOf(ve);if(ue===-1){for(let fe=0;fe<L.length;fe++)if(fe>=I.length){I.push(ve),ue=fe;break}else if(I[fe]===null){I[fe]=ve,ue=fe;break}if(ue===-1)break}let de=L[ue];de&&de.connect(ve)}}function K(J,xe){xe===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(xe.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let xe=J.near,ve=J.far;m.texture!==null&&(m.depthNear>0&&(xe=m.depthNear),m.depthFar>0&&(ve=m.depthFar)),y.near=V.near=B.near=xe,y.far=V.far=B.far=ve,(M!==y.near||Y!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),M=y.near,Y=y.far),y.layers.mask=J.layers.mask|6,B.layers.mask=y.layers.mask&-5,V.layers.mask=y.layers.mask&-3;let ue=J.parent,de=y.cameras;K(y,ue);for(let fe=0;fe<de.length;fe++)K(de[fe],ue);y.projectionMatrix.copy(B.projectionMatrix),y.projectionMatrixInverse.copy(B.projectionMatrixInverse),X===null&&J.isPerspectiveCamera&&(X={camera:J,fov:J.fov,zoom:J.zoom}),se(J,y,ue)};function se(J,xe,ve){ve===null?J.matrix.copy(xe.matrixWorld):(J.matrix.copy(ve.matrixWorld),J.matrix.invert(),J.matrix.multiply(xe.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(xe.projectionMatrix),J.projectionMatrixInverse.copy(xe.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=gr*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(J){c=J,d!==null&&(d.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(y)},this.getCameraTexture=function(J){return g[J]};let ae=null;function Ne(J,xe){if(u=xe.getViewerPose(l||o),p=xe,u!==null){let ve=u.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let ue=!1;ve.length!==y.cameras.length&&(y.cameras.length=0,ue=!0);for(let Fe=0;Fe<ve.length;Fe++){let We=ve[Fe],ke=null;if(f!==null)ke=f.getViewport(We);else{let le=h.getViewSubImage(d,We);ke=le.viewport,Fe===0&&(e.setRenderTargetTextures(b,le.colorTexture,le.depthStencilTexture),e.setRenderTarget(b))}let Q=k[Fe];Q===void 0&&(Q=new un,Q.layers.enable(Fe),Q.viewport=new Ut,k[Fe]=Q),Q.matrix.fromArray(We.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(We.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(ke.x,ke.y,ke.width,ke.height),Fe===0&&(y.matrix.copy(Q.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ue===!0&&y.cameras.push(Q)}let de=s.enabledFeatures;if(de&&de.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let Fe=h.getDepthInformation(ve[0]);Fe&&Fe.isValid&&Fe.texture&&m.init(Fe,s.renderState)}if(de&&de.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let Fe=0;Fe<ve.length;Fe++){let We=ve[Fe].camera;if(We){let ke=g[We];ke||(ke=new Ia,g[We]=ke);let Q=h.getCameraImage(We);ke.sourceTexture=Q}}}}for(let ve=0;ve<L.length;ve++){let ue=I[ve],de=L[ve];ue!==null&&de!==void 0&&de.update(ue,xe,l||o)}ae&&ae(J,xe),xe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xe}),p=null}let _e=new Tg;_e.setAnimationLoop(Ne),this.setAnimationLoop=function(J){ae=J},this.dispose=function(){}}},dE=new rt,Fg=new mt;Fg.set(-1,0,0,0,1,0,0,0,1);function fE(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Fd(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,E,T,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),h(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,b)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?c(m,g,E,T):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===pn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===pn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let E=e.get(g),T=E.envMap,b=E.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(dE.makeRotationFromEuler(b)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Fg),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,E,T){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*E,m.scale.value=T*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,E){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===pn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let E=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function pE(i,e,t,n){let s={},r={};function o(E,T){let b=T.program;n.uniformBlockBinding(E,b,s[E.id])}function a(E,T){let b=s[E.id];b===void 0&&(p(E),b=c(E),s[E.id]=b,E.addEventListener("dispose",m));let L=T.program;n.updateUBOMapping(E,L);let I=e.render.frame;r[E.id]!==I&&(l(E),r[E.id]=I)}function c(E){let T=i.createBuffer(),b=E.__size,L=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,b,L),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function l(E){let T=s[E.id],b=E.uniforms,L=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let I=0,_=b.length;I<_;I++){let R=b[I];if(Array.isArray(R))for(let X=0,B=R.length;X<B;X++)u(R[X],I,X,L);else u(R,I,0,L)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(E,T,b,L){if(d(E,T,b,L)===!0){let I=E.__offset,_=E.value;if(Array.isArray(_)){let R=0;for(let X=0;X<_.length;X++){let B=_[X],V=x(B,!0);h(B,E.__data,R),R+=V.storage/Float32Array.BYTES_PER_ELEMENT}}else h(_,E.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,I,E.__data)}}function h(E,T,b){typeof E=="number"||typeof E=="boolean"?T[b]=E:E.isMatrix3?(T[b]=E.elements[0],T[b+1]=E.elements[1],T[b+2]=E.elements[2],T[b+3]=0,T[b+4]=E.elements[3],T[b+5]=E.elements[4],T[b+6]=E.elements[5],T[b+7]=0,T[b+8]=E.elements[6],T[b+9]=E.elements[7],T[b+10]=E.elements[8],T[b+11]=0):ArrayBuffer.isView(E)?T.set(E.subarray(0,T.length-b),b):E.toArray(T,b)}function d(E,T,b,L){let I=E.value,_=T+"_"+b;if(Array.isArray(I)){L[_]===void 0&&(L[_]=[]);let R=L[_],X=!1;for(let B=0;B<I.length;B++)f(I[B],R,B)===!0&&(X=!0);return X}return f(I,L,_)}function f(E,T,b){if(T[b]===void 0)return typeof E=="number"||typeof E=="boolean"?T[b]=E:ArrayBuffer.isView(E)?T[b]=E.slice():T[b]=E.clone(),!0;{let L=T[b];if(typeof E=="number"||typeof E=="boolean"){if(L!==E)return T[b]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(L.equals(E)===!1)return L.copy(E),!0}}return!1}function p(E){let T=E.uniforms,b=0,L=16;for(let _=0,R=T.length;_<R;_++){let X=Array.isArray(T[_])?T[_]:[T[_]];for(let B=0,V=X.length;B<V;B++){let k=X[B],y=Array.isArray(k.value)?k.value:[k.value],M=Array.isArray(T[_])||Array.isArray(k.value),Y=b;for(let H=0,oe=y.length;H<oe;H++){let K=y[H],se=x(K,M),ae=b%L,Ne=ae%se.boundary,_e=ae+Ne;b+=Ne,_e!==0&&L-_e<se.storage&&(b+=L-_e),H===0&&(Y=b),b+=se.storage}let W=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new W((b-Y)/Float32Array.BYTES_PER_ELEMENT),k.__offset=Y}}let I=b%L;return I>0&&(b+=L-I),E.__size=b,E.__cache={},this}function x(E,T){let b={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(b.boundary=4,b.storage=4):E.isVector2?(b.boundary=8,b.storage=8):E.isVector3||E.isColor?(b.boundary=16,b.storage=12):E.isVector4?(b.boundary=16,b.storage=16):E.isMatrix3?(b.boundary=16,b.storage=48):E.isMatrix4?(b.boundary=16,b.storage=64):E.isTexture?$e("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(b.boundary=16,b.storage=E.byteLength):$e("WebGLRenderer: Unsupported uniform value type.",E),T===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(E){let T=E.target;T.removeEventListener("dispose",m),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function g(){for(let E in s)i.deleteBuffer(s[E]);s={},r={}}return{bind:o,update:a,dispose:g}}var mE=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Zi=null;function gE(){return Zi===null&&(Zi=new vo(mE,16,16,Zs,Li),Zi.name="DFG_LUT",Zi.minFilter=hn,Zi.magFilter=hn,Zi.wrapS=li,Zi.wrapT=li,Zi.generateMipmaps=!1,Zi.needsUpdate=!0),Zi}var Fu=class{constructor(e={}){let{canvas:t=qm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Xn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=f,m=new Set([eu,Ql,$l]),g=new Set([Xn,Pi,Lo,Pr,Kl,jl]),E=new Uint32Array(4),T=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},L=null,I=null,_=[],R=[],X=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let B=this,V=!1,k=null,y=null,M=null,Y=null;this._outputColorSpace=Pt;let W=0,H=0,oe=null,K=-1,se=null,ae=new Ut,Ne=new Ut,_e=null,J=new Xe(0),xe=0,ve=t.width,ue=t.height,de=1,fe=null,Ee=null,Fe=new Ut(0,0,ve,ue),We=new Ut(0,0,ve,ue),ke=!1,Q=new Ws,le=new El,me=!1,Te=!1,j=new rt,Ge=new w,Oe=new Ut,et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},it=!1;function ut(){return oe===null?de:1}let G=n;function ot(C,S){return t.getContext(C,S)}let je,pt,Pe,Ht,Ye,st,U,A,te,Ae,ge,Ue,Me,ne,ie,be,O,he,ce,De,we,ye,Le;try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Je,!1),t.addEventListener("webglcontextrestored",gt,!1),t.addEventListener("webglcontextcreationerror",Be,!1),G===null){let S="webgl2";if(G=ot(S,C),G===null)throw ot(S)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ct()}catch(C){throw t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",gt,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),ht("WebGLRenderer: "+C.message),C}function ct(){je=new AM(G),je.init(),we=new lE(G,je),pt=new gM(G,je,e,we),Pe=new aE(G,je),pt.reversedDepthBuffer&&d&&Pe.buffers.depth.setReversed(!0),y=G.createFramebuffer(),M=G.createFramebuffer(),Y=G.createFramebuffer(),Ht=new IM(G),Ye=new YS,st=new cE(G,je,Pe,Ye,pt,we,Ht),U=new TM(B),A=new L_(G),ye=new pM(G,A),te=new RM(G,A,Ht,ye),Ae=new LM(G,te,A,ye,Ht),he=new PM(G,pt,st),ie=new xM(Ye),ge=new qS(B,U,je,pt,ye,ie),Ue=new fE(B,Ye),Me=new KS,ne=new tE(je),O=new fM(B,U,Pe,Ae,p,c),be=new oE(B,Ae,pt),Le=new pE(G,Ht,pt,Pe),ce=new mM(G,je,Ht),De=new CM(G,je,Ht),Ht.programs=ge.programs,B.capabilities=pt,B.extensions=je,B.properties=Ye,B.renderLists=Me,B.shadowMap=be,B.state=Pe,B.info=Ht}x!==Xn&&(X=new NM(x,t.width,t.height,a,s,r));let Ie=new Kd(B,G);this.xr=Ie,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let C=je.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=je.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return de},this.setPixelRatio=function(C){C!==void 0&&(de=C,this.setSize(ve,ue,!1))},this.getSize=function(C){return C.set(ve,ue)},this.setSize=function(C,S,D=!0){if(Ie.isPresenting){$e("WebGLRenderer: Can't change size while VR device is presenting.");return}ve=C,ue=S,t.width=Math.floor(C*de),t.height=Math.floor(S*de),D===!0&&(t.style.width=C+"px",t.style.height=S+"px"),X!==null&&X.setSize(t.width,t.height),this.setViewport(0,0,C,S)},this.getDrawingBufferSize=function(C){return C.set(ve*de,ue*de).floor()},this.setDrawingBufferSize=function(C,S,D){ve=C,ue=S,de=D,t.width=Math.floor(C*D),t.height=Math.floor(S*D),this.setViewport(0,0,C,S)},this.setEffects=function(C){if(x===Xn){ht("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let S=0;S<C.length;S++)if(C[S].isOutputPass===!0){$e("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}X.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(ae)},this.getViewport=function(C){return C.copy(Fe)},this.setViewport=function(C,S,D,N){C.isVector4?Fe.set(C.x,C.y,C.z,C.w):Fe.set(C,S,D,N),Pe.viewport(ae.copy(Fe).multiplyScalar(ut()).round())},this.getScissor=function(C){return C.copy(We)},this.setScissor=function(C,S,D,N){C.isVector4?We.set(C.x,C.y,C.z,C.w):We.set(C,S,D,N),Pe.scissor(Ne.copy(We).multiplyScalar(ut()).round())},this.getScissorTest=function(){return ke},this.setScissorTest=function(C){Pe.setScissorTest(ke=C)},this.setOpaqueSort=function(C){fe=C},this.setTransparentSort=function(C){Ee=C},this.getClearColor=function(C){return C.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor(...arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha(...arguments)},this.clear=function(C=!0,S=!0,D=!0){let N=0;if(C){let F=!1;if(oe!==null){let q=oe.texture.format;F=m.has(q)}if(F){let q=oe.texture.type,re=g.has(q),$=O.getClearColor(),pe=O.getClearAlpha(),P=$.r,z=$.g,Z=$.b;re?(E[0]=P,E[1]=z,E[2]=Z,E[3]=pe,G.clearBufferuiv(G.COLOR,0,E)):(T[0]=P,T[1]=z,T[2]=Z,T[3]=pe,G.clearBufferiv(G.COLOR,0,T))}else N|=G.COLOR_BUFFER_BIT}S&&(N|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),D&&(N|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N!==0&&G.clear(N)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),k=C},this.dispose=function(){t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",gt,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),O.dispose(),Me.dispose(),ne.dispose(),st.dispose(),Ye.dispose(),U.dispose(),Ae.dispose(),te.dispose(),ye.dispose(),Le.dispose(),ge.dispose(),Ie.dispose(),Ie.removeEventListener("sessionstart",is),Ie.removeEventListener("sessionend",Bi),jn.stop()};function Je(C){C.preventDefault(),va("WebGLRenderer: Context Lost."),V=!0}function gt(){va("WebGLRenderer: Context Restored."),V=!1;let C=Ht.autoReset,S=be.enabled,D=be.autoUpdate,N=be.needsUpdate,F=be.type;ct(),Ht.autoReset=C,be.enabled=S,be.autoUpdate=D,be.needsUpdate=N,be.type=F}function Be(C){ht("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function At(C){let S=C.target;S.removeEventListener("dispose",At),zt(S)}function zt(C){Kn(C),Ye.remove(C)}function Kn(C){let S=Ye.get(C).programs;S!==void 0&&(S.forEach(function(D){ge.releaseProgram(D)}),C.isShaderMaterial&&ge.releaseShaderCache(C))}this.renderBufferDirect=function(C,S,D,N,F,q){S===null&&(S=et);let re=F.isMesh&&F.matrixWorld.determinantAffine()<0,$=Dc(C,S,D,N,F);Pe.setMaterial(N,re);let pe=D.index,P=1;if(N.wireframe===!0){if(pe=te.getWireframeAttribute(D),pe===void 0)return;P=2}let z=D.drawRange,Z=D.attributes.position,ee=z.start*P,Re=(z.start+z.count)*P;q!==null&&(ee=Math.max(ee,q.start*P),Re=Math.min(Re,(q.start+q.count)*P)),pe!==null?(ee=Math.max(ee,0),Re=Math.min(Re,pe.count)):Z!=null&&(ee=Math.max(ee,0),Re=Math.min(Re,Z.count));let He=Re-ee;if(He<0||He===1/0)return;ye.setup(F,N,$,D,pe);let Qe,tt=ce;if(pe!==null&&(Qe=A.get(pe),tt=De,tt.setIndex(Qe)),F.isMesh)N.wireframe===!0?(Pe.setLineWidth(N.wireframeLinewidth*ut()),tt.setMode(G.LINES)):tt.setMode(G.TRIANGLES);else if(F.isLine){let Ct=N.linewidth;Ct===void 0&&(Ct=1),Pe.setLineWidth(Ct*ut()),F.isLineSegments?tt.setMode(G.LINES):F.isLineLoop?tt.setMode(G.LINE_LOOP):tt.setMode(G.LINE_STRIP)}else F.isPoints?tt.setMode(G.POINTS):F.isSprite&&tt.setMode(G.TRIANGLES);if(F.isBatchedMesh)if(je.get("WEBGL_multi_draw"))tt.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Ct=F._multiDrawStarts,Ve=F._multiDrawCounts,Vt=F._multiDrawCount,Tt=pe?A.get(pe).bytesPerElement:1,ai=Ye.get(N).currentProgram.getUniforms();for(let Tn=0;Tn<Vt;Tn++)ai.setValue(G,"_gl_DrawID",Tn),tt.render(Ct[Tn]/Tt,Ve[Tn])}else if(F.isInstancedMesh)tt.renderInstances(ee,He,F.count);else if(D.isInstancedBufferGeometry){let Ct=D._maxInstanceCount!==void 0?D._maxInstanceCount:1/0,Ve=Math.min(D.instanceCount,Ct);tt.renderInstances(ee,He,Ve)}else tt.render(ee,He)};function nr(C,S,D,N){k!==null&&C.isNodeMaterial&&k.setObject(N,C),me===!0&&ie.setState(C,D,!1),C.transparent===!0&&C.side===Kt&&C.forceSinglePass===!1?(C.side=pn,C.needsUpdate=!0,oi(C,S,N),C.side=qi,C.needsUpdate=!0,oi(C,S,N),C.side=Kt):oi(C,S,N)}this.compile=function(C,S,D=null){D===null&&(D=C),k!==null&&k.renderStart(C,S,D),I=ne.get(D),I.init(S),R.push(I),D.traverseVisible(function(F){F.isLight&&F.layers.test(S.layers)&&(I.pushLight(F),F.castShadow&&I.pushShadow(F))}),C!==D&&C.traverseVisible(function(F){F.isLight&&F.layers.test(S.layers)&&(I.pushLight(F),F.castShadow&&I.pushShadow(F))}),I.setupLights(),k!==null&&k.updateLights(I.state.lightsArray),Te=this.localClippingEnabled,me=ie.init(this.clippingPlanes,Te),me===!0&&ie.setGlobalState(this.clippingPlanes,S),k!==null&&be.render(I.state.shadowsArray,D,S);let N=new Set;return C.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let q=F.material;if(q)if(Array.isArray(q))for(let re=0;re<q.length;re++){let $=q[re];nr($,D,S,F),N.add($)}else nr(q,D,S,F),N.add(q)}),I=R.pop(),k!==null&&k.renderEnd(),N},this.compileAsync=function(C,S,D=null){let N=this.compile(C,S,D);return new Promise(F=>{function q(){if(N.forEach(function(re){let pe=Ye.get(re).currentProgram;(pe===void 0||pe.isReady())&&N.delete(re)}),N.size===0){F(C);return}setTimeout(q,10)}je.get("KHR_parallel_shader_compile")!==null?q():setTimeout(q,10)})};let _n=null;function Fn(C){_n&&_n(C)}function is(){jn.stop()}function Bi(){jn.start()}let jn=new Tg;jn.setAnimationLoop(Fn),typeof self<"u"&&jn.setContext(self),this.setAnimationLoop=function(C){_n=C,Ie.setAnimationLoop(C),C===null?jn.stop():jn.start()},Ie.addEventListener("sessionstart",is),Ie.addEventListener("sessionend",Bi),this.render=function(C,S){if(S!==void 0&&S.isCamera!==!0){ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;k!==null&&k.renderStart(C,S);let D=Ie.enabled===!0&&Ie.isPresenting===!0,N=X!==null&&(oe===null||D)&&X.begin(B,oe);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),S.parent===null&&S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),Ie.enabled===!0&&Ie.isPresenting===!0&&(X===null||X.isCompositing()===!1)&&(Ie.cameraAutoUpdate===!0&&Ie.updateCamera(S),S=Ie.getCamera()),C.isScene===!0&&C.onBeforeRender(B,C,S,oe),I=ne.get(C,R.length),I.init(S),I.state.textureUnits=st.getTextureUnits(),R.push(I),j.multiplyMatrices(S.projectionMatrix,S.matrixWorldInverse),S.isArrayCamera?le.setFromArrayCamera(S):Q.setFromProjectionMatrix(j,ui,S.reversedDepth),Te=this.localClippingEnabled,me=ie.init(this.clippingPlanes,Te),L=Me.get(C,_.length),L.init(),_.push(L),this.info.render.frame++,Ie.enabled===!0&&Ie.isPresenting===!0){let re=B.xr.getDepthSensingMesh();re!==null&&Ds(re,S,-1/0,B.sortObjects)}Ds(C,S,0,B.sortObjects),L.finish(),k!==null&&k.updateLights(I.state.lightsArray),B.sortObjects===!0&&L.sort(fe,Ee),it=Ie.enabled===!1||Ie.isPresenting===!1||Ie.hasDepthSensing()===!1,it&&O.addToRenderList(L,C),this.info.autoReset===!0&&this.info.reset(),me===!0&&ie.beginShadows();let F=I.state.shadowsArray;if(be.render(F,C,S),me===!0&&ie.endShadows(),(N&&X.hasRenderPass())===!1){let re=L.opaque,$=L.transmissive;if(I.setupLights(),S.isArrayCamera){let pe=S.cameras;if($.length>0)for(let P=0,z=pe.length;P<z;P++){let Z=pe[P];kr(re,$,C,Z)}it&&O.render(C);for(let P=0,z=pe.length;P<z;P++){let Z=pe[P];ss(L,C,Z,Z.viewport)}}else $.length>0&&kr(re,$,C,S),it&&O.render(C),ss(L,C,S)}oe!==null&&H===0&&(st.updateMultisampleRenderTarget(oe),st.updateRenderTargetMipmap(oe)),N&&X.end(B),C.isScene===!0&&C.onAfterRender(B,C,S),ye.resetDefaultState(),K=-1,se=null,R.pop(),R.length>0?(I=R[R.length-1],st.setTextureUnits(I.state.textureUnits),me===!0&&ie.setGlobalState(B.clippingPlanes,I.state.camera)):I=null,_.pop(),_.length>0?L=_[_.length-1]:L=null,k!==null&&k.renderEnd()};function Ds(C,S,D,N){if(C.visible===!1)return;if(C.layers.test(S.layers)){if(C.isGroup)D=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(S);else if(C.isLight)I.pushLight(C),C.castShadow&&I.pushShadow(C);else if(C.isSprite){let re=S.isArrayCamera?le:Q;if(!C.frustumCulled||C.intersectsFrustum(re)){N&&Oe.setFromMatrixPosition(C.matrixWorld).applyMatrix4(j);let $=Ae.update(C),pe=C.material;pe.visible&&L.push(C,$,pe,D,Oe.z,null,S)}}else if(C.isMesh||C.isLine||C.isPoints){let re=S.isArrayCamera?le:Q;if(!C.frustumCulled||C.intersectsFrustum(re)){let $=Ae.update(C),pe=C.material;if(N&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Oe.copy(C.boundingSphere.center)):($.boundingSphere===null&&$.computeBoundingSphere(),Oe.copy($.boundingSphere.center)),Oe.applyMatrix4(C.matrixWorld).applyMatrix4(j)),Array.isArray(pe)){let P=$.groups;for(let z=0,Z=P.length;z<Z;z++){let ee=P[z],Re=pe[ee.materialIndex];Re&&Re.visible&&L.push(C,$,Re,D,Oe.z,ee,S)}}else pe.visible&&L.push(C,$,pe,D,Oe.z,null,S)}}}let q=C.children;for(let re=0,$=q.length;re<$;re++)Ds(q[re],S,D,N)}function ss(C,S,D,N){let{opaque:F,transmissive:q,transparent:re}=C;I.setupLightsView(D),me===!0&&ie.setGlobalState(B.clippingPlanes,D),N&&Pe.viewport(ae.copy(N)),F.length>0&&vi(F,S,D),q.length>0&&vi(q,S,D),re.length>0&&vi(re,S,D),Pe.buffers.depth.setTest(!0),Pe.buffers.depth.setMask(!0),Pe.buffers.color.setMask(!0),Pe.setPolygonOffset(!1)}function kr(C,S,D,N){if((D.isScene===!0?D.overrideMaterial:null)!==null)return;if(I.state.transmissionRenderTarget[N.id]===void 0){let ee=je.has("EXT_color_buffer_half_float")||je.has("EXT_color_buffer_float");I.state.transmissionRenderTarget[N.id]=new Qn(1,1,{generateMipmaps:!0,type:ee?Li:Xn,minFilter:di,samples:Math.max(4,pt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:St.workingColorSpace})}let q=I.state.transmissionRenderTarget[N.id],re=N.viewport||ae;q.setSize(re.z*B.transmissionResolutionScale,re.w*B.transmissionResolutionScale);let $=B.getRenderTarget(),pe=B.getActiveCubeFace(),P=B.getActiveMipmapLevel();B.setRenderTarget(q),B.getClearColor(J),xe=B.getClearAlpha(),xe<1&&B.setClearColor(16777215,.5),B.clear(),it&&O.render(D);let z=B.toneMapping;B.toneMapping=Yi;let Z=N.viewport;if(N.viewport!==void 0&&(N.viewport=void 0),I.setupLightsView(N),me===!0&&ie.setGlobalState(B.clippingPlanes,N),vi(C,D,N),st.updateMultisampleRenderTarget(q),st.updateRenderTargetMipmap(q),je.has("WEBGL_multisampled_render_to_texture")===!1){let ee=!1;for(let Re=0,He=S.length;Re<He;Re++){let Qe=S[Re],{object:tt,geometry:Ct,material:Ve,group:Vt}=Qe;if(Ve.side===Kt&&tt.layers.test(N.layers)){let Tt=Ve.side;Ve.side=pn,Ve.needsUpdate=!0,rs(tt,D,N,Ct,Ve,Vt),Ve.side=Tt,Ve.needsUpdate=!0,ee=!0}}ee===!0&&(st.updateMultisampleRenderTarget(q),st.updateRenderTargetMipmap(q))}B.setRenderTarget($,pe,P),B.setClearColor(J,xe),Z!==void 0&&(N.viewport=Z),B.toneMapping=z}function vi(C,S,D){let N=S.isScene===!0?S.overrideMaterial:null;for(let F=0,q=C.length;F<q;F++){let re=C[F],{object:$,geometry:pe,group:P}=re,z=re.material;z.allowOverride===!0&&N!==null&&(z=N),$.layers.test(D.layers)&&rs($,S,D,pe,z,P)}}function rs(C,S,D,N,F,q){k!==null&&F.isNodeMaterial&&k.setObject(C,F),C.onBeforeRender(B,S,D,N,F,q),C.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),F.onBeforeRender(B,S,D,N,C,q),F.transparent===!0&&F.side===Kt&&F.forceSinglePass===!1?(F.side=pn,F.needsUpdate=!0,B.renderBufferDirect(D,S,N,F,C,q),F.side=qi,F.needsUpdate=!0,B.renderBufferDirect(D,S,N,F,C,q),F.side=Kt):B.renderBufferDirect(D,S,N,F,C,q),C.onAfterRender(B,S,D,N,F,q)}function ir(C){let S=0;for(let D of C)D.texture!==null&&S++;return S}function oi(C,S,D){S.isScene!==!0&&(S=et);let N=Ye.get(C),F=I.state.lights,q=I.state.shadowsArray,re=F.state.version,$=ge.getParameters(C,F.state,q,S,D,I.state.lightProbeGridArray),pe=ge.getProgramCacheKey($),P=N.programs;N.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?S.environment:null,N.fog=S.fog;let z=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;N.envMap=U.get(C.envMap||N.environment,z),N.envMapRotation=N.environment!==null&&C.envMap===null?S.environmentRotation:C.envMapRotation,P===void 0&&(C.addEventListener("dispose",At),P=new Map,N.programs=P,N.programVariants=new Map);let Z=P.get(pe);if(Z!==void 0){if(N.currentProgram===Z&&N.lightsStateVersion===re)return sr(C,$),Z}else $.uniforms=ge.getUniforms(C),k!==null&&C.isNodeMaterial&&k.build(C,D,$),C.onBeforeCompile($,B),Z=ge.acquireProgram($,pe),P.set(pe,Z),N.uniforms=$.uniforms;let ee=N.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(ee.clippingPlanes=ie.uniform),sr(C,$),N.needsLights=ea(C),N.lightsStateVersion=re,N.needsLights&&(ee.ambientLightColor.value=F.state.ambient,ee.lightProbe.value=F.state.probe,ee.sunLights.value=F.state.sun,ee.sunLightShadows.value=F.state.sunShadow,ee.directionalLights.value=F.state.directional,ee.directionalLightShadows.value=F.state.directionalShadow,ee.spotLights.value=F.state.spot,ee.spotLightShadows.value=F.state.spotShadow,ee.rectAreaLights.value=F.state.rectArea,ee.ltc_1.value=F.state.rectAreaLTC1,ee.ltc_2.value=F.state.rectAreaLTC2,ee.pointLights.value=F.state.point,ee.pointLightShadows.value=F.state.pointShadow,ee.hemisphereLights.value=F.state.hemi,ee.sunShadowMatrix.value=F.state.sunShadowMatrix,ee.sunShadowCascade.value=F.state.sunShadowCascade,ee.directionalShadowMatrix.value=F.state.directionalShadowMatrix,ee.spotLightMatrix.value=F.state.spotLightMatrix,ee.spotLightMap.value=F.state.spotLightMap,ee.pointShadowMatrix.value=F.state.pointShadowMatrix),N.numLightProbeGrids=ir(I.state.lightProbeGridArray),N.currentProgram=Z,N.uniformsList=null,Z}function Ns(C,S,D,N,F){let q=Ye.get(C),re=q.currentProgram.id+","+N+","+F,$=q.programVariants.get(re);return $===void 0?($=oi(C,S,D),q.programVariants.set(re,$)):(q.currentProgram=$,q.uniformsList=null,q.outputColorSpace=N,q.toneMapping=F),$}function Gr(C){if(C.uniformsList===null){let S=C.currentProgram.getUniforms();C.uniformsList=No.seqWithValue(S.seq,C.uniforms)}return C.uniformsList}function sr(C,S){let D=Ye.get(C);D.outputColorSpace=S.outputColorSpace,D.batching=S.batching,D.batchingColor=S.batchingColor,D.instancing=S.instancing,D.instancingColor=S.instancingColor,D.instancingMorph=S.instancingMorph,D.skinning=S.skinning,D.morphTargets=S.morphTargets,D.morphNormals=S.morphNormals,D.morphColors=S.morphColors,D.morphTargetsCount=S.morphTargetsCount,D.numClippingPlanes=S.numClippingPlanes,D.numIntersection=S.numClipIntersection,D.vertexAlphas=S.vertexAlphas,D.vertexTangents=S.vertexTangents,D.toneMapping=S.toneMapping}function Dc(C,S,D,N,F){S.isScene!==!0&&(S=et),st.resetTextureUnits();let q=S.fog,re=N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial?S.environment:null,$=oe===null?B.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:St.workingColorSpace,pe=N.isMeshStandardMaterial||N.isMeshLambertMaterial&&!N.envMap||N.isMeshPhongMaterial&&!N.envMap,P=U.get(N.envMap||re,pe),z=N.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,Z=!!D.attributes.tangent&&(!!N.normalMap||N.anisotropy>0),ee=!!D.morphAttributes.position,Re=!!D.morphAttributes.normal,He=!!D.morphAttributes.color,Qe=Yi;N.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(Qe=B.toneMapping);let tt=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,Ct=tt!==void 0?tt.length:0,Ve=Ye.get(N),Vt=I.state.lights;if(me===!0&&(Te===!0||C!==se)){let Qt=C===se&&N.id===K;ie.setState(N,C,Qt)}let Tt=!1,ai=!1;N.version===Ve.__version?Ve.needsLights&&Ve.lightsStateVersion!==Vt.state.version||F.isBatchedMesh&&Ve.batching===!1||!F.isBatchedMesh&&Ve.batching===!0||F.isBatchedMesh&&Ve.batchingColor===!0&&F._colorsTexture===null||F.isBatchedMesh&&Ve.batchingColor===!1&&F._colorsTexture!==null||F.isInstancedMesh&&Ve.instancing===!1||!F.isInstancedMesh&&Ve.instancing===!0||F.isSkinnedMesh&&Ve.skinning===!1||!F.isSkinnedMesh&&Ve.skinning===!0||F.isInstancedMesh&&Ve.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Ve.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Ve.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Ve.instancingMorph===!1&&F.morphTexture!==null||Ve.envMap!==P||N.fog===!0&&Ve.fog!==q||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==ie.numPlanes||Ve.numIntersection!==ie.numIntersection)||Ve.vertexAlphas!==z||Ve.vertexTangents!==Z||Ve.morphTargets!==ee||Ve.morphNormals!==Re||Ve.morphColors!==He||Ve.morphTargetsCount!==Ct||Ve.numLightProbeGrids!==ir(I.state.lightProbeGridArray)?Tt=!0:(Ve.outputColorSpace!==$||Ve.toneMapping!==Qe)&&(ai=!0):(Tt=!0,Ve.__version=N.version);let Tn=Ve.currentProgram;(Tt===!0||ai===!0)&&(Tn=ai===!0?Ns(N,S,F,$,Qe):oi(N,S,F),k&&N.isNodeMaterial&&k.onUpdateProgram(N,Tn,Ve));let Nc=!1,Us=!1,rr=!1,It=Tn.getUniforms(),En=Ve.uniforms;if(Pe.useProgram(Tn.program)&&(Nc=!0,Us=!0,rr=!0),N.id!==K&&(K=N.id,Us=!0),Nc||se!==C){Pe.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),It.setValue(G,"projectionMatrix",C.projectionMatrix),It.setValue(G,"viewMatrix",C.matrixWorldInverse);let yn=It.map.cameraPosition;yn!==void 0&&yn.setValue(G,Ge.setFromMatrixPosition(C.matrixWorld)),pt.logarithmicDepthBuffer&&It.setValue(G,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(N.isMeshPhongMaterial||N.isMeshToonMaterial||N.isMeshLambertMaterial||N.isMeshBasicMaterial||N.isMeshStandardMaterial||N.isShaderMaterial)&&It.setValue(G,"isOrthographic",C.isOrthographicCamera===!0),se!==C&&(se=C,Us=!0,rr=!0)}if(Ve.needsLights&&(Vt.state.sunShadowMap.length>0&&It.setValue(G,"sunShadowMap",Vt.state.sunShadowMap,st),Vt.state.directionalShadowMap.length>0&&It.setValue(G,"directionalShadowMap",Vt.state.directionalShadowMap,st),Vt.state.spotShadowMap.length>0&&It.setValue(G,"spotShadowMap",Vt.state.spotShadowMap,st),Vt.state.pointShadowMap.length>0&&It.setValue(G,"pointShadowMap",Vt.state.pointShadowMap,st)),F.isSkinnedMesh){It.setOptional(G,F,"bindMatrix"),It.setOptional(G,F,"bindMatrixInverse");let Qt=F.skeleton;Qt&&(Qt.boneTexture===null&&Qt.computeBoneTexture(),It.setValue(G,"boneTexture",Qt.boneTexture,st))}F.isBatchedMesh&&(It.setOptional(G,F,"batchingTexture"),It.setValue(G,"batchingTexture",F._matricesTexture,st),It.setOptional(G,F,"batchingIdTexture"),It.setValue(G,"batchingIdTexture",F._indirectTexture,st),It.setOptional(G,F,"batchingColorTexture"),F._colorsTexture!==null&&It.setValue(G,"batchingColorTexture",F._colorsTexture,st));let Mi=D.morphAttributes;if((Mi.position!==void 0||Mi.normal!==void 0||Mi.color!==void 0)&&he.update(F,D,Tn),(Us||Ve.receiveShadow!==F.receiveShadow)&&(Ve.receiveShadow=F.receiveShadow,It.setValue(G,"receiveShadow",F.receiveShadow)),(N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial)&&N.envMap===null&&S.environment!==null&&(En.envMapIntensity.value=S.environmentIntensity),En.dfgLUT!==void 0&&(En.dfgLUT.value=gE()),Us){if(It.setValue(G,"toneMappingExposure",B.toneMappingExposure),Ve.needsLights&&Qo(En,rr),q&&N.fog===!0&&Ue.refreshFogUniforms(En,q),Ue.refreshMaterialUniforms(En,N,de,ue,I.state.transmissionRenderTarget[C.id]),Ve.needsLights&&Ve.numLightProbeGrids>0){let Qt=b,yn=0;for(let as of I.state.lightProbeGridArray)as.texture!==null&&(Qt.textures[yn]=as.texture,Qt.min[yn]=as.boundingBox.min,Qt.max[yn]=as.boundingBox.max,Qt.resolution[yn]=as.resolution,yn++);for(let as in Qt)Qt[as].length=yn;En.probesSH.value=Qt.textures,En.probesMin.value=Qt.min,En.probesMax.value=Qt.max,En.probesResolution.value=Qt.resolution}No.upload(G,Gr(Ve),En,st)}if(N.isShaderMaterial&&N.uniformsNeedUpdate===!0&&(No.upload(G,Gr(Ve),En,st),N.uniformsNeedUpdate=!1),N.isSpriteMaterial&&It.setValue(G,"center",F.center),It.setValue(G,"modelViewMatrix",F.modelViewMatrix),It.setValue(G,"normalMatrix",F.normalMatrix),It.setValue(G,"modelMatrix",F.matrixWorld),N.uniformsGroups!==void 0){let Qt=N.uniformsGroups;for(let yn=0,as=Qt.length;yn<as;yn++){let pp=Qt[yn];Le.update(pp,Tn),Le.bind(pp,Tn)}}return Tn}function Qo(C,S){C.ambientLightColor.needsUpdate=S,C.lightProbe.needsUpdate=S,C.sunLights.needsUpdate=S,C.sunLightShadows.needsUpdate=S,C.directionalLights.needsUpdate=S,C.directionalLightShadows.needsUpdate=S,C.pointLights.needsUpdate=S,C.pointLightShadows.needsUpdate=S,C.spotLights.needsUpdate=S,C.spotLightShadows.needsUpdate=S,C.rectAreaLights.needsUpdate=S,C.hemisphereLights.needsUpdate=S}function ea(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return oe},this.setRenderTargetTextures=function(C,S,D){let N=Ye.get(C);N.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,N.__autoAllocateDepthBuffer===!1&&(N.__useRenderToTexture=!1),Ye.get(C.texture).__webglTexture=S,Ye.get(C.depthTexture).__webglTexture=N.__autoAllocateDepthBuffer?void 0:D,N.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,S){let D=Ye.get(C);D.__webglFramebuffer=S,D.__useDefaultFramebuffer=S===void 0},this.setRenderTarget=function(C,S=0,D=0){oe=C,W=S,H=D;let N=null,F=!1,q=!1;if(C){let $=Ye.get(C);if($.__useDefaultFramebuffer!==void 0){Pe.bindFramebuffer(G.FRAMEBUFFER,$.__webglFramebuffer),ae.copy(C.viewport),Ne.copy(C.scissor),_e=C.scissorTest,Pe.viewport(ae),Pe.scissor(Ne),Pe.setScissorTest(_e),K=-1;return}else if($.__webglFramebuffer===void 0)st.setupRenderTarget(C);else if($.__hasExternalTextures)st.rebindTextures(C,Ye.get(C.texture).__webglTexture,Ye.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let z=C.depthTexture;if($.__boundDepthTexture!==z){if(z!==null&&Ye.has(z)&&(C.width!==z.image.width||C.height!==z.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");st.setupDepthRenderbuffer(C)}}let pe=C.texture;(pe.isData3DTexture||pe.isDataArrayTexture||pe.isCompressedArrayTexture)&&(q=!0);let P=Ye.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(P[S])?N=P[S][D]:N=P[S],F=!0):C.samples>0&&st.useMultisampledRTT(C)===!1?N=Ye.get(C).__webglMultisampledFramebuffer:Array.isArray(P)?N=P[D]:N=P,ae.copy(C.viewport),Ne.copy(C.scissor),_e=C.scissorTest}else ae.copy(Fe).multiplyScalar(de).floor(),Ne.copy(We).multiplyScalar(de).floor(),_e=ke;if(D!==0&&(N=y),Pe.bindFramebuffer(G.FRAMEBUFFER,N)&&Pe.drawBuffers(C,N),Pe.viewport(ae),Pe.scissor(Ne),Pe.setScissorTest(_e),F){let $=Ye.get(C.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+S,$.__webglTexture,D)}else if(q){let $=S;for(let pe=0;pe<C.textures.length;pe++){let P=Ye.get(C.textures[pe]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+pe,P.__webglTexture,D,$)}}else if(C!==null&&D!==0){let $=Ye.get(C.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,$.__webglTexture,D)}K=-1};function os(C){let S=Ye.get(C);return(S.__readFormat!==C.format||S.__readType!==C.type)&&(S.__readFormat=C.format,S.__readType=C.type,S.__formatReadable=pt.textureFormatReadable(C.format),S.__typeReadable=pt.textureTypeReadable(C.type)),S}this.readRenderTargetPixels=function(C,S,D,N,F,q,re,$=0){if(!(C&&C.isWebGLRenderTarget)){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pe=Ye.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&re!==void 0&&(pe=pe[re],Array.isArray(pe)&&(pe=pe[0])),pe){Pe.bindFramebuffer(G.FRAMEBUFFER,pe);try{let P=C.textures[$],z=P.format,Z=P.type;C.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+$);let ee=os(P);if(ee.__formatReadable===!1){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ee.__typeReadable===!1){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}S>=0&&S<=C.width-N&&D>=0&&D<=C.height-F&&G.readPixels(S,D,N,F,we.convert(z),we.convert(Z),q)}finally{let P=oe!==null?Ye.get(oe).__webglFramebuffer:null;Pe.bindFramebuffer(G.FRAMEBUFFER,P)}}},this.readRenderTargetPixelsAsync=async function(C,S,D,N,F,q,re,$=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pe=Ye.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&re!==void 0&&(pe=pe[re],Array.isArray(pe)&&(pe=pe[0])),pe)if(S>=0&&S<=C.width-N&&D>=0&&D<=C.height-F){Pe.bindFramebuffer(G.FRAMEBUFFER,pe);let P=C.textures[$],z=P.format,Z=P.type;C.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+$);let ee=os(P);if(ee.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ee.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Re=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Re),G.bufferData(G.PIXEL_PACK_BUFFER,q.byteLength,G.STREAM_READ),G.readPixels(S,D,N,F,we.convert(z),we.convert(Z),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);let He=oe!==null?Ye.get(oe).__webglFramebuffer:null;Pe.bindFramebuffer(G.FRAMEBUFFER,He);let Qe=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Zm(G,Qe,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Re),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,q),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(Re),G.deleteSync(Qe),q}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,S=null,D=0){let N=Math.pow(2,-D),F=Math.floor(C.image.width*N),q=Math.floor(C.image.height*N),re=S!==null?S.x:0,$=S!==null?S.y:0;st.setTexture2D(C,0),G.copyTexSubImage2D(G.TEXTURE_2D,D,0,0,re,$,F,q),Pe.unbindTexture()},this.copyTextureToTexture=function(C,S,D=null,N=null,F=0,q=0){let re,$,pe,P,z,Z,ee,Re,He,Qe=C.isCompressedTexture?C.mipmaps[q]:C.image;if(D!==null)re=D.max.x-D.min.x,$=D.max.y-D.min.y,pe=D.isBox3?D.max.z-D.min.z:1,P=D.min.x,z=D.min.y,Z=D.isBox3?D.min.z:0;else{let It=Math.pow(2,-F);re=Math.floor(Qe.width*It),$=Math.floor(Qe.height*It),C.isDataArrayTexture?pe=Qe.depth:C.isData3DTexture?pe=Math.floor(Qe.depth*It):pe=1,P=0,z=0,Z=0}N!==null?(ee=N.x,Re=N.y,He=N.z):(ee=0,Re=0,He=0);let tt=we.convert(S.format),Ct=we.convert(S.type),Ve;S.isData3DTexture?(st.setTexture3D(S,0),Ve=G.TEXTURE_3D):S.isDataArrayTexture||S.isCompressedArrayTexture?(st.setTexture2DArray(S,0),Ve=G.TEXTURE_2D_ARRAY):(st.setTexture2D(S,0),Ve=G.TEXTURE_2D),Pe.activeTexture(G.TEXTURE0),Pe.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,S.flipY),Pe.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),Pe.pixelStorei(G.UNPACK_ALIGNMENT,S.unpackAlignment);let Vt=Pe.getParameter(G.UNPACK_ROW_LENGTH),Tt=Pe.getParameter(G.UNPACK_IMAGE_HEIGHT),ai=Pe.getParameter(G.UNPACK_SKIP_PIXELS),Tn=Pe.getParameter(G.UNPACK_SKIP_ROWS),Nc=Pe.getParameter(G.UNPACK_SKIP_IMAGES);Pe.pixelStorei(G.UNPACK_ROW_LENGTH,Qe.width),Pe.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Qe.height),Pe.pixelStorei(G.UNPACK_SKIP_PIXELS,P),Pe.pixelStorei(G.UNPACK_SKIP_ROWS,z),Pe.pixelStorei(G.UNPACK_SKIP_IMAGES,Z);let Us=C.isDataArrayTexture||C.isData3DTexture,rr=S.isDataArrayTexture||S.isData3DTexture;if(C.isDepthTexture){let It=Ye.get(C),En=Ye.get(S),Mi=Ye.get(It.__renderTarget),Qt=Ye.get(En.__renderTarget);Pe.bindFramebuffer(G.READ_FRAMEBUFFER,Mi.__webglFramebuffer),Pe.bindFramebuffer(G.DRAW_FRAMEBUFFER,Qt.__webglFramebuffer);for(let yn=0;yn<pe;yn++)Us&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ye.get(C).__webglTexture,F,Z+yn),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ye.get(S).__webglTexture,q,He+yn)),G.blitFramebuffer(P,z,P+re,z+$,ee,Re,ee+re,Re+$,G.DEPTH_BUFFER_BIT,G.NEAREST);Pe.bindFramebuffer(G.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(F!==0||C.isRenderTargetTexture||Ye.has(C)){let It=Ye.get(C),En=Ye.get(S);Pe.bindFramebuffer(G.READ_FRAMEBUFFER,M),Pe.bindFramebuffer(G.DRAW_FRAMEBUFFER,Y);for(let Mi=0;Mi<pe;Mi++)Us?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,It.__webglTexture,F,Z+Mi):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,It.__webglTexture,F),rr?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,En.__webglTexture,q,He+Mi):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,En.__webglTexture,q),F!==0?G.blitFramebuffer(P,z,P+re,z+$,ee,Re,ee+re,Re+$,G.COLOR_BUFFER_BIT,G.NEAREST):rr?G.copyTexSubImage3D(Ve,q,ee,Re,He+Mi,P,z,re,$):G.copyTexSubImage2D(Ve,q,ee,Re,P,z,re,$);Pe.bindFramebuffer(G.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else rr?C.isDataTexture||C.isData3DTexture?G.texSubImage3D(Ve,q,ee,Re,He,re,$,pe,tt,Ct,Qe.data):S.isCompressedArrayTexture?G.compressedTexSubImage3D(Ve,q,ee,Re,He,re,$,pe,tt,Qe.data):G.texSubImage3D(Ve,q,ee,Re,He,re,$,pe,tt,Ct,Qe):C.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,q,ee,Re,re,$,tt,Ct,Qe.data):C.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,q,ee,Re,Qe.width,Qe.height,tt,Qe.data):G.texSubImage2D(G.TEXTURE_2D,q,ee,Re,re,$,tt,Ct,Qe);Pe.pixelStorei(G.UNPACK_ROW_LENGTH,Vt),Pe.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Tt),Pe.pixelStorei(G.UNPACK_SKIP_PIXELS,ai),Pe.pixelStorei(G.UNPACK_SKIP_ROWS,Tn),Pe.pixelStorei(G.UNPACK_SKIP_IMAGES,Nc),q===0&&S.generateMipmaps===!0&&S.mipmapsAutoUpdate===!0&&G.generateMipmap(Ve),Pe.unbindTexture()},this.initRenderTarget=function(C){Ye.get(C).__webglFramebuffer===void 0&&st.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?st.setTextureCube(C,0):C.isData3DTexture?st.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?st.setTexture2DArray(C,0):st.setTexture2D(C,0),Pe.unbindTexture()},this.resetState=function(){W=0,H=0,oe=null,Pe.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=St._getDrawingBufferColorSpace(e),t.unpackColorSpace=St._getUnpackColorSpace()}};function Dr(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Ot;c.morphTargetsRelative=a;let l=0;for(let u=0;u<i.length;++u){let h=i[u],d=0,f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in h.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(h.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in h.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(h.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,u),l+=p}}if(t){let u=0,h=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let p=0;p<f.count;++p)h.push(f.getX(p)+u);u+=i[d].attributes.position.count}c.setIndex(h)}for(let u in r){let h=Og(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let d=0;d<h;++d){let f=[];for(let x=0;x<o[u].length;++x)f.push(o[u][x][d]);let p=Og(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(p)}}}return c}function Og(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let u=i[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new Zt(o,t,n),c=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let h=c/t;for(let d=0,f=u.count;d<f;d++)for(let p=0;p<t;p++){let x=u.getComponent(d,p);a.setComponent(d+h,p,x)}}else o.set(u.array,c);c+=u.count*t}return s!==void 0&&(a.gpuType=s),a}function jd(i,e){if(e===wd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Do||e===nc){let t=i.getIndex();if(t===null){let r=[],o=i.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Do)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function ji(i){let e=new Map,t=new Map,n=i.clone();return Bg(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Bg(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Bg(i.children[n],e.children[n],t)}var ni=class extends Xi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new sf(t)}),this.register(function(t){return new rf(t)}),this.register(function(t){return new of(t)}),this.register(function(t){return new mf(t)}),this.register(function(t){return new gf(t)}),this.register(function(t){return new xf(t)}),this.register(function(t){return new cf(t)}),this.register(function(t){return new lf(t)}),this.register(function(t){return new uf(t)}),this.register(function(t){return new hf(t)}),this.register(function(t){return new nf(t)}),this.register(function(t){return new df(t)}),this.register(function(t){return new af(t)}),this.register(function(t){return new pf(t)}),this.register(function(t){return new ff(t)}),this.register(function(t){return new ef(t)}),this.register(function(t){return new Hu(t,bt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Hu(t,bt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new _f(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=ws.extractUrlBase(e);o=ws.resolveURL(l,this.path)}else o=ws.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new wo(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Gg){try{o[bt.KHR_BINARY_GLTF]=new yf(e)}catch(h){s&&s(h);return}r=JSON.parse(o[bt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Tf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case bt.KHR_MATERIALS_UNLIT:o[h]=new tf;break;case bt.KHR_DRACO_MESH_COMPRESSION:o[h]=new vf(r,this.dracoLoader);break;case bt.KHR_TEXTURE_TRANSFORM:o[h]=new Mf;break;case bt.KHR_MESH_QUANTIZATION:o[h]=new Sf;break;default:d.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function _E(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function tn(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var bt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},ef=class{constructor(e){this.parser=e,this.name=bt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new Xe(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],Bn);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Ys(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new wr(u),l.distance=h;break;case"spot":l=new br(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Ji(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},tf=class{constructor(){this.name=bt.KHR_MATERIALS_UNLIT}getMaterialType(){return xt}extendParams(e,t,n){let s=[];e.color=new Xe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Bn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Pt))}return Promise.all(s)}},nf=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=tn(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},sf=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return tn(this.parser,e,this.name)!==null?zn:null}extendMaterialParams(e,t){let n=tn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ce(r,r)}return Promise.all(s)}},rf=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return tn(this.parser,e,this.name)!==null?zn:null}extendMaterialParams(e,t){let n=tn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},of=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return tn(this.parser,e,this.name)!==null?zn:null}extendMaterialParams(e,t){let n=tn(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},af=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return tn(this.parser,e,this.name)!==null?zn:null}extendMaterialParams(e,t){let n=tn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},cf=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_SHEEN}getMaterialType(e){return tn(this.parser,e,this.name)!==null?zn:null}extendMaterialParams(e,t){let n=tn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Xe(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Bn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Pt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},lf=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return tn(this.parser,e,this.name)!==null?zn:null}extendMaterialParams(e,t){let n=tn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},uf=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_VOLUME}getMaterialType(e){return tn(this.parser,e,this.name)!==null?zn:null}extendMaterialParams(e,t){let n=tn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Xe().setRGB(r[0],r[1],r[2],Bn),Promise.all(s)}},hf=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_IOR}getMaterialType(e){return tn(this.parser,e,this.name)!==null?zn:null}extendMaterialParams(e,t){let n=tn(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},df=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return tn(this.parser,e,this.name)!==null?zn:null}extendMaterialParams(e,t){let n=tn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Xe().setRGB(r[0],r[1],r[2],Bn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Pt)),Promise.all(s)}},ff=class{constructor(e){this.parser=e,this.name=bt.EXT_MATERIALS_BUMP}getMaterialType(e){return tn(this.parser,e,this.name)!==null?zn:null}extendMaterialParams(e,t){let n=tn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},pf=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return tn(this.parser,e,this.name)!==null?zn:null}extendMaterialParams(e,t){let n=tn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},mf=class{constructor(e){this.parser=e,this.name=bt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},gf=class{constructor(e){this.parser=e,this.name=bt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},xf=class{constructor(e){this.parser=e,this.name=bt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Hu=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(f),u,h,d,s.mode,s.filter),f})})}else return null}},_f=class{constructor(e){this.name=bt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==pi.TRIANGLES&&l.mode!==pi.TRIANGLE_STRIP&&l.mode!==pi.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],d=l[0].count,f=[];for(let p of h){let x=new rt,m=new w,g=new dt,E=new w(1,1,1),T=new In(p.geometry,p.material,d);for(let L=0;L<d;L++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,L),c.ROTATION&&g.fromBufferAttribute(c.ROTATION,L),c.SCALE&&E.fromBufferAttribute(c.SCALE,L),T.setMatrixAt(L,x.compose(m,g,E));let b=null;for(let L in c)if(L==="_COLOR_0"){let I=c[L];T.instanceColor=new xs(I.array,I.itemSize,I.normalized)}else if(L!=="TRANSLATION"&&L!=="ROTATION"&&L!=="SCALE"){if(b===null){let _=T.geometry;b=new Ot,b.name=_.name;for(let R in _.attributes)b.setAttribute(R,_.attributes[R]);for(let R in _.morphAttributes)b.morphAttributes[R]=_.morphAttributes[R];_.index!==null&&b.setIndex(_.index),b.morphTargetsRelative=_.morphTargetsRelative;for(let R of _.groups)b.addGroup(R.start,R.count,R.materialIndex);_.boundingBox!==null&&(b.boundingBox=_.boundingBox.clone()),_.boundingSphere!==null&&(b.boundingSphere=_.boundingSphere.clone()),b.drawRange.start=_.drawRange.start,b.drawRange.count=_.drawRange.count,b.userData=Object.assign({},_.userData),T.geometry=b}let I=c[L];b.setAttribute(L,new xs(I.array,I.itemSize,I.normalized))}Ft.prototype.copy.call(T,p),this.parser.assignFinalMaterial(T),f.push(T)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},Gg="glTF",uc=12,Hg={JSON:1313821514,BIN:5130562},yf=class{constructor(e){this.name=bt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,uc),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Gg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-uc,r=new DataView(e,uc),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===Hg.JSON){let l=new Uint8Array(e,uc+o,a);this.content=n.decode(l)}else if(c===Hg.BIN){let l=uc+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},vf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=bt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let u in o){let h=bf[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=bf[u]||u.toLowerCase();if(o[u]!==void 0){let d=n.accessors[e.attributes[u]],f=Oo[d.componentType];l[h]=f.name,c[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(f){for(let p in f.attributes){let x=f.attributes[p],m=c[p];m!==void 0&&(x.normalized=m)}h(f)},a,l,Bn,d)})})}},Mf=class{constructor(){this.name=bt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Sf=class{constructor(){this.name=bt.KHR_MESH_QUANTIZATION}},zu=class extends Wi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=s-t,h=(n-t)/u,d=h*h,f=d*h,p=e*l,x=p-l,m=-2*f+3*d,g=f-d,E=1-m,T=g-d+h;for(let b=0;b!==a;b++){let L=o[x+b+a],I=o[x+b+c]*u,_=o[p+b+a],R=o[p+b]*u;r[b]=E*L+T*I+m*_+g*R}return r}},yE=new dt,Ef=class extends zu{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return yE.fromArray(r).normalize().toArray(r),r}},pi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Oo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},zg={9728:on,9729:hn,9984:Yl,9985:Po,9986:Ir,9987:di},Vg={33071:li,33648:ho,10497:Vi},Jd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},bf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},js={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},vE={CUBICSPLINE:void 0,LINEAR:mr,STEP:pr},$d={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function ME(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new _t({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:qi})),i.DefaultMaterial}function Nr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ji(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function SE(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(d)}if(s){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],d=l[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function EE(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function bE(i){let e,t=i.extensions&&i.extensions[bt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Qd(t.attributes):e=i.indices+":"+Qd(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Qd(i.targets[n]);return e}function Qd(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function wf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function wE(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var TE=new rt,Tf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new _E,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?(this.textureLoader=new ka(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Xa(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new wo(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Nr(r,a,s),Ji(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,u]of o.children.entries())r(u,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[bt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(ws.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Jd[s.type],a=Oo[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new Zt(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=Jd[s.type],l=Oo[s.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,x,m;if(f&&f!==h){let g=Math.floor(d/f),E="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count,T=t.cache.get(E);T||(x=new l(a,g*f,s.count*f/u),T=new _r(x,f/u),t.cache.add(E,T)),m=new ks(T,c,d%f/u,p)}else a===null?x=new l(s.count*c):x=new l(a,d,s.count*c),m=new Zt(x,c,p);if(s.sparse!==void 0){let g=Jd.SCALAR,E=Oo[s.sparse.indices.componentType],T=s.sparse.indices.byteOffset||0,b=s.sparse.values.byteOffset||0,L=new E(o[1],T,s.sparse.count*g),I=new l(o[2],b,s.sparse.count*c);a!==null&&(m=new Zt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let _=0,R=L.length;_<R;_++){let X=L[_];if(m.setX(X,I[_*c]),c>=2&&m.setY(X,I[_*c+1]),c>=3&&m.setZ(X,I[_*c+2]),c>=4&&m.setW(X,I[_*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return u.magFilter=zg[d.magFilter]||hn,u.minFilter=zg[d.minFilter]||di,u.wrapS=Vg[d.wrapS]||Vi,u.wrapT=Vg[d.wrapT]||Vi,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==on&&u.minFilter!==hn,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=n.getDependency("bufferView",o.bufferView).then(function(d){return new Promise(function(f,p){t.parse(d,f,p)})});else{if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(d){l=!0;let f=new Blob([d],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(c).then(function(d){return new Promise(function(f,p){let x=f;t.isImageBitmapLoader===!0&&(x=function(m){let g=new dn(m);g.needsUpdate=!0,f(g)}),t.load(ws.resolveURL(d,r.path),x,void 0,p)})})}let h=u.then(function(d){return l===!0&&a.revokeObjectURL(c),Ji(d,o),d.userData.mimeType=o.mimeType||wE(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),d});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[bt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[bt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[bt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new ki,Cn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Xs,Cn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return _t}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[bt.KHR_MATERIALS_UNLIT]){let h=s[bt.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),l.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new Xe(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Bn),a.opacity=d[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",h.baseColorTexture,Pt)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Kt);let u=r.alphaMode||$d.OPAQUE;if(u===$d.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===$d.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==xt&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Ce(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==xt&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==xt){let h=r.emissiveFactor;a.emissive=new Xe().setRGB(h[0],h[1],h[2],Bn)}return r.emissiveTexture!==void 0&&o!==xt&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Pt)),Promise.all(l).then(function(){let h=new o(a);return r.name&&(h.name=r.name),Ji(h,r),t.associations.set(h,{materials:e}),r.extensions&&Nr(s,h,r),h})}createUniqueName(e){let t=kt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[bt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return kg(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],u=bE(l),h=s[u];if(h)o.push(h.promise);else{let d;l.extensions&&l.extensions[bt.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=kg(new Ot,l,t),l.mode===pi.TRIANGLE_STRIP?d=d.then(f=>jd(f,nc)):l.mode===pi.TRIANGLE_FAN&&(d=d.then(f=>jd(f,Do))),s[u]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let u=o[c].material===void 0?ME(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let f=0,p=u.length;f<p;f++){let x=u[f],m=o[f],g,E=l[f];if(m.mode===pi.TRIANGLES||m.mode===pi.TRIANGLE_STRIP||m.mode===pi.TRIANGLE_FAN||m.mode===void 0){let T=r.isSkinnedMesh===!0,b=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");T&&b===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=T&&b?new wa(x,E):new Se(x,E),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===pi.LINES)g=new vr(x,E);else if(m.mode===pi.LINE_STRIP)g=new yr(x,E);else if(m.mode===pi.LINE_LOOP)g=new Aa(x,E);else if(m.mode===pi.POINTS)g=new _s(x,E);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&EE(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),Ji(g,r),m.extensions&&Nr(s,g,m),t.assignFinalMaterial(g),h.push(g)}for(let f=0,p=h.length;f<p;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&Nr(s,h[0],r),h[0];let d=new yt;r.extensions&&Nr(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,p=h.length;f<p;f++)d.add(h[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new un(Du.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Tr(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ji(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,u=o.length;l<u;l++){let h=o[l];if(h){a.push(h);let d=new rt;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Ta(a,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){let f=s.channels[h],p=s.samplers[f.sampler],x=f.target,m=x.node,g=s.parameters!==void 0?s.parameters[p.input]:p.input,E=s.parameters!==void 0?s.parameters[p.output]:p.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",g)),c.push(this.getDependency("accessor",E)),l.push(p),u.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],p=h[2],x=h[3],m=h[4],g=[];for(let T=0,b=d.length;T<b;T++){let L=d[T],I=f[T],_=p[T],R=x[T],X=m[T];if(L===void 0)continue;L.updateMatrix&&L.updateMatrix();let B=n._createAnimationTracks(L,I,_,R,X);if(B)for(let V=0;V<B.length;V++)g.push(B[V])}let E=new Sr(r,void 0,g);return Ji(E,s),E})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let u=l[0],h=l[1],d=l[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,TE)});for(let f=0,p=h.length;f<p;f++)u.add(h[f]);if(u.userData.pivot!==void 0&&h.length>0){let f=u.userData.pivot,p=h[0];u.pivot=new w().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],p.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new yo:l.length>1?u=new yt:l.length===1?u=l[0]:u=new Ft,u!==l[0])for(let h=0,d=l.length;h<d;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=o),Ji(u,r),r.extensions&&Nr(n,u,r),r.matrix!==void 0){let h=new rt;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new yt;n.name&&(r.name=s.createUniqueName(n.name)),Ji(r,n),n.extensions&&Nr(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,h=c.length;u<h;u++){let d=c[u];d.parent!==null?r.add(ji(d)):r.add(d)}let l=u=>{let h=new Map;for(let[d,f]of s.associations)(d instanceof Cn||d instanceof dn)&&h.set(d,f);return u.traverse(d=>{let f=s.associations.get(d);f!=null&&h.set(d,f)}),h};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];function l(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}js[r.path]===js.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(a);let u;switch(js[r.path]){case js.weights:u=Ss;break;case js.rotation:u=Es;break;case js.translation:case js.scale:u=qs;break;default:n.itemSize===1?u=Ss:u=qs;break}let h=s.interpolation!==void 0?vE[s.interpolation]:mr,d=this._getArrayFromAccessor(n);for(let f=0,p=c.length;f<p;f++){let x=new u(c[f]+"."+js[r.path],t.array,d,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),o.push(x)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=wf(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Es?Ef:zu;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function AE(i,e,t){let n=e.attributes,s=new Jt;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new w(c[0],c[1],c[2]),new w(l[0],l[1],l[2])),a.normalized){let u=wf(Oo[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new w,c=new w;for(let l=0,u=r.length;l<u;l++){let h=r[l];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){let x=wf(Oo[d.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new kn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function kg(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=bf[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return St.workingColorSpace!==Bn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${St.workingColorSpace}" not supported.`),Ji(i,e),AE(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?SE(i,e.targets,t):i})}function Wg(i,e){let t=i.geometry,n=t.attributes.position,s=i.skeleton,r=k=>s.bones.findIndex(y=>k.test(y.name)),o=k=>new w().setFromMatrixPosition(s.boneInverses[k].clone().invert()),a=r(/Head$/),c=r(/Neck$/),l=r(/LeftShoulder$/),u=r(/RightShoulder$/),h=r(/LeftFoot$/),d=r(/LeftToeBase$/);if([a,c,l,u].some(k=>k<0))return null;let f=o(a),p=o(c),x=new w(0,1,0),m=o(l).sub(o(u));m.addScaledVector(x,-m.dot(x)).normalize();let g=new w().crossVectors(m,x).normalize();h>=0&&d>=0&&o(d).sub(o(h)).dot(g)<0&&g.negate();let E=r(/HeadTop_End$/),T=E>=0?o(E).distanceTo(f):1.4*f.distanceTo(p),b=new w,L=new Float32Array(n.count),I=new Float32Array(n.count),_=.2225*T,R=k=>(k=Math.max(0,Math.min(1,k)),k*k*(3-2*k));for(let k=0;k<n.count;k++){b.fromBufferAttribute(n,k).sub(f);let y=b.dot(x)/T,M=b.dot(g)/T,Y=Math.abs(b.dot(m))/T;if(M<.05||y>.245||y<-.3)continue;let W=R((.2224-y)/.0018)*R((y+.28)/.18),H=1-R((Y-.12)/.25),oe=R((M-.05)/.2);L[k]=W*H*oe}t.setAttribute("jawW",new Zt(L,1)),t.setAttribute("gapW",new Zt(I,1));let X=f.clone().addScaledVector(x,.2*T).addScaledVector(g,-.05*T),B={uAbre:{value:0},uPivo:{value:X},uEixo:{value:m.clone()},uSinal:{value:1},uH:{value:f.clone()},uUp:{value:x.clone()},uLat:{value:m.clone()},uFr:{value:g.clone()},uA:{value:T},uYL:{value:_}},V=k=>{k.onBeforeCompile=y=>{Object.assign(y.uniforms,B),y.vertexShader=`attribute float jawW;
attribute float gapW;
varying float vGap;
varying vec3 vBind;
varying float vW;
uniform float uAbre;
uniform float uSinal;
uniform vec3 uPivo;
uniform vec3 uEixo;
`+y.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        vGap = gapW * uAbre; vBind = position; vW = jawW;
        { float a = uAbre * jawW * uSinal; vec3 r = transformed - uPivo; float c = cos(a), s = sin(a);
          transformed = uPivo + r * c + cross(uEixo, r) * s + uEixo * dot(uEixo, r) * (1.0 - c); }`),y.fragmentShader=`float bocaM = 0.0;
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
`+y.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
        { vec3 d = vBind - uH; float u = dot(d, uUp) / uA, l = dot(d, uLat) / uA, f = dot(d, uFr) / uA;
          float ab = clamp(uAbre / .03, 0.0, 1.0);
          // o que foi esticado entre o l\xE1bio de cima (peso 0) e o de baixo (peso 1) vira o "buraco" da boca
          float tt = .12 + .3 * ab; float est = smoothstep(.0, .015, vW) * (1.0 - smoothstep(tt * .6, tt, vW));
          float zona = (1.0 - smoothstep(.12, .16, abs(l))) * smoothstep(.17, .2, u) * (1.0 - smoothstep(.27, .3, u)) * smoothstep(.42, .48, f);
          float e = pow(l / .085, 2.0) + pow((u - .2225) / (.003 + .005 * ab), 2.0);
          float elip = (1.0 - smoothstep(.6, 1.0, e)) * smoothstep(.42, .48, f);
          float m = max(smoothstep(.0, .45, est * zona), elip) * smoothstep(.0, .12, ab);
          bocaM = m; bocaD = 0.0; }`).replace("#include <opaque_fragment>",`outgoingLight = mix(outgoingLight, mix(vec3(.06, .02, .015), vec3(.62, .57, .5), bocaD), bocaM * .88);
#include <opaque_fragment>`)},k.customProgramCacheKey=()=>"boca-julius",k.needsUpdate=!0};return V(i.material),{uni:B,prep:V,n:L.filter(k=>k>0).length,ng:I.filter(k=>k>0).length}}var Vu=class extends xr{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new ft;e.deleteAttribute("uv");let t=new _t({side:pn}),n=new _t,s=new wr(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Se(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new In(e,n,6),a=new Ft;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let c=new Se(e,Bo(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new Se(e,Bo(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let u=new Se(e,Bo(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let h=new Se(e,Bo(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);let d=new Se(e,Bo(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new Se(e,Bo(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Bo(i){return new Vn({color:0,emissive:16777215,emissiveIntensity:i})}function Xg(i,e){let{scene:t,tio:n,nodePos:s,ctxSom:r,saida:o,batida:a}=i,{J:c,anim:l,pop:u,aviso:h,placar:d,ruido:f,guarda:p}=e,x=[0,1,2,3,4].map(s),m=x[0],g=x[4],E=3.5,T=4.9,b=10,L=13,I=-3,_=5,R=S=>x.findIndex(D=>Math.abs(S-D)<E),X=S=>x.findIndex(D=>Math.abs(S-D)<E),B=S=>S>m-E&&S<g+E,V=(S,D)=>R(S)>=0&&B(D)||X(D)>=0&&B(S),k=S=>x.some(D=>Math.abs(S-D)<13),y={ativo:!1,pos:new w(x[3],0,m+20),yaw:0,v:0,inclina:0,estado:"anda",t:0,alvos:[],obst:[],jornais:[],fumaca:[],ultObst:new w,cdJogo:0,joga:null,derrapa:0,cachorro:null,desceu:!1,rota:[],rotaAlvo:null},M=()=>Y.set(Math.sin(y.yaw),0,Math.cos(y.yaw)),Y=new w,W=new yt;W.visible=!1,t.add(W);let H=new yt;W.add(H);let oe=(S,D=.5,N=.1)=>new _t({color:S,roughness:D,metalness:N}),K=oe(11740202,.35,.2),se=oe(1842204,.8),ae=oe(13224393,.25,.7),Ne=oe(5913122,.7),_e=oe(4868682,.6,.3),J=oe(10119996,.85),xe=(S,D,N,F,q,re,$)=>{let pe=new Se(new ft(S,D,N),F);return pe.position.set(q,re,$),H.add(pe),pe},ve=(S,D,N,F,q,re,$=0,pe=0)=>{let P=new Se(new $t(S,S,D,12),N);return P.position.set(F,q,re),P.rotation.set($,0,pe),H.add(P),P},ue=[];for(let S of[.62,-.62]){let D=new yt;D.position.set(0,.3,S),H.add(D);let N=new Se(new vs(.26,.05,8,22),se);N.rotation.y=Math.PI/2,D.add(N);for(let re=0;re<3;re++){let $=new Se(new ft(.015,.48,.015),ae);$.rotation.x=re*Math.PI/3,D.add($)}let F=new Se(new $t(.05,.05,.12,10),ae);F.rotation.z=Math.PI/2,D.add(F),ue.push(D);let q=new Se(new $t(.31,.31,.12,14,1,!0,0,Math.PI*.9),K);q.rotation.z=Math.PI/2,q.rotation.x=S>0?-.2:.5,q.position.set(0,.3,S),H.add(q)}xe(.09,.09,1.05,K,0,.55,.05).rotation.x=-.18,xe(.24,.22,.3,_e,0,.36,.02),xe(.22,.16,.36,K,0,.76,.3).rotation.x=-.12,xe(.27,.09,.52,Ne,0,.73,-.17),ve(.022,.66,ae,.06,.66,.56,-.33),ve(.022,.66,ae,-.06,.66,.56,-.33),ve(.02,.72,ae,0,1,.5,0,Math.PI/2);for(let S of[-1,1])ve(.03,.12,se,S*.36,1,.5,0,Math.PI/2);{let S=new Se(new an(.085,12,8),ae);S.position.set(0,.87,.66),H.add(S);let D=new Se(new Gn(.07,12),new xt({color:16774084}));D.position.set(0,.87,.745),H.add(D)}ve(.035,.75,ae,.16,.3,-.25,Math.PI/2-.1),xe(.5,.05,.42,_e,0,.86,-.62),xe(.46,.26,.4,J,0,1.02,-.62);let de=new $t(.055,.055,.34,10),fe=(()=>{let S=document.createElement("canvas");S.width=128,S.height=64;let D=S.getContext("2d");D.fillStyle="#ece6d6",D.fillRect(0,0,128,64),D.fillStyle="#555";for(let F=6;F<64;F+=7)D.fillRect(0,F,128,2);D.fillStyle="#c0392b",D.fillRect(58,0,10,64);let N=new bn(S);return N.colorSpace=Pt,N})(),Ee=new _t({map:fe,roughness:.8}),Fe=[];for(let S=0;S<6;S++){let D=new Se(de,Ee);D.rotation.z=Math.PI/2,D.position.set(0,1.13+S%2*.02,-.78+S*.065),H.add(D),Fe.push(D)}let We=new w(.16,.2,-.62),ke=[new w(-.34,1,.5),new w(.34,1,.5)],Q=new xt({color:2763306,transparent:!0,opacity:.5,depthWrite:!1}),le=new an(.12,8,6);for(let S=0;S<28;S++){let D=new Se(le,Q.clone());D.visible=!1,t.add(D),y.fumaca.push({m:D,t:9})}let me=0,Te=0,j=new w;function Ge(S){let D=y.fumaca[me++%y.fumaca.length];W.localToWorld(j.copy(We)),D.m.position.copy(j),D.t=0,D.vida=S?1.6:1.1,D.m.visible=!0,D.m.scale.setScalar(S?1.3:.8),D.forte=S}let Oe=new ft(.08,1,.08),et=new ft(.32,.26,.46),it=new ft(.03,.16,.1),ut=oe(3100543,.45,.4),G=oe(14034984,.5),ot=oe(7031339,.9),je=new Ha(1.05,1.35,32);function pt(S,D,N,F){let q=new yt;q.position.set(S,.16,D),q.rotation.y=N,q.scale.setScalar(1.35),t.add(q);let re=1,$=new Se(Oe,ot);$.position.y=.5,q.add($);let pe=new Se(et,ut);pe.position.y=1.08,q.add(pe);let P=new Se(it,G);P.position.set(re*-.18,1.2,.1),q.add(P);let z=new Se(je,new xt({color:16765503,transparent:!0,opacity:.8,side:Kt,depthWrite:!1}));z.rotation.x=-Math.PI/2,z.position.y=.03,q.add(z);let Z=new Se(new Ri(.32,.65,4),new xt({color:16765503}));Z.rotation.x=Math.PI,Z.position.y=2.3,q.add(Z);let ee={g:q,z:D,x:S,rua:F,anel:z,seta:Z,band:P,feito:!1,t:0};return y.alvos.push(ee),ee}function Pe(S){t.remove(S.g),S.g.traverse(D=>{D.material&&D.material!==ut&&D.material!==G&&D.material!==ot&&D.material.dispose&&D.material.dispose()})}let Ht=new Gn(.75,20),Ye=new xt({color:1380879,transparent:!0,opacity:.92,depthWrite:!1}),st=new _t({color:5205903,roughness:.05,metalness:.4,transparent:!0,opacity:.75,depthWrite:!1}),U=new $t(.3,.27,.82,14),A=oe(9212826,.4,.6),te=new $t(.33,.33,.06,14);function Ae(S,D,N){let F;if(S==="buraco")F=new Se(Ht,Ye),F.rotation.x=-Math.PI/2,F.scale.set(1,1.35,1),F.position.set(N,.015,D);else if(S==="poca")F=new Se(Ht,st),F.rotation.x=-Math.PI/2,F.scale.set(1.5,2.2,1),F.position.set(N,.012,D);else{F=new yt;let re=new Se(U,A);re.position.y=.41,F.add(re);let $=new Se(te,A);$.position.y=.84,F.add($),F.position.set(N,0,D)}t.add(F);let q={tipo:S,o:F,x:N,z:D,raio:S==="poca"?1.1:S==="buraco"?.75:.45,bateu:!1,voa:null};return y.obst.push(q),q}let ge=null,Ue=null;new ni().load("models/jogo/cachorro.glb",S=>{ge=S.scene,Ue=S.animations},void 0,()=>{});function Me(){if(!ge||y.cachorro)return!1;let S=ji(ge);S.traverse(z=>{z.isMesh&&(z.frustumCulled=!1)});let D=new Jt().setFromObject(S),N=D.max.y-D.min.y;S.scale.setScalar(.62/Math.max(.01,N));let F=new yt;F.add(S),t.add(F);let q=new Ci(S),re=z=>Ue.find(Z=>Z.name===z)||Ue[0],$=q.clipAction(re("galopando"));$.play();let pe=Math.random()<.5?-1:1,P=M();return F.position.set(y.pos.x+P.x*16+P.z*pe*5,.16,y.pos.z+P.z*16-P.x*pe*5),y.cachorro={g:F,mixer:q,corre:$,t:0,lado:pe,latido:0,vai:!1},u("\u{1F415} au au!","#fcd34d"),!0}function ne(){let S=r();if(!S)return;let D=S.currentTime;for(let N=0;N<2;N++){let F=S.createOscillator(),q=S.createGain(),re=S.createBiquadFilter();F.type="sawtooth",re.type="bandpass",re.frequency.value=900,re.Q.value=2,F.frequency.setValueAtTime(520,D+N*.18),F.frequency.exponentialRampToValueAtTime(300,D+N*.18+.1),q.gain.setValueAtTime(0,D+N*.18),q.gain.linearRampToValueAtTime(.18,D+N*.18+.01),q.gain.exponentialRampToValueAtTime(.001,D+N*.18+.12),F.connect(re),re.connect(q),q.connect(o()),F.start(D+N*.18),F.stop(D+N*.18+.14)}}let ie=null;function be(){let S=r();if(!S||ie)return;let D=S.createOscillator();D.type="sawtooth";let N=S.createBiquadFilter();N.type="lowpass",N.frequency.value=520;let F=S.createGain();F.gain.value=.5;let q=S.createOscillator();q.type="square";let re=S.createGain();re.gain.value=.45,q.connect(re),re.connect(F.gain);let $=S.createGain();$.gain.value=0,D.connect(N),N.connect(F),F.connect($),$.connect(o()),D.start(),q.start(),ie={o:D,lfo:q,vol:$,a:S}}function O(){if(ie){try{ie.vol.gain.setTargetAtTime(0,ie.a.currentTime,.05);let S=ie;setTimeout(()=>{try{S.o.stop(),S.lfo.stop()}catch{}},300)}catch{}ie=null}}function he(){if(!ie)return;let S=ie.a,D=Math.abs(y.v)/b;ie.o.frequency.setTargetAtTime(48+D*70,S.currentTime,.08),ie.lfo.frequency.setTargetAtTime(7+D*14,S.currentTime,.08),ie.vol.gain.setTargetAtTime(y.estado==="anda"?.045+Math.abs(D)*.035:0,S.currentTime,.1)}function ce(){f(.5,6e3,3e3,.45,.6);let S=r();if(S)for(let D=0;D<5;D++){let N=S.createOscillator(),F=S.createGain();N.type="sine",N.frequency.value=2500+Math.random()*3e3;let q=S.currentTime+D*.04+Math.random()*.05;F.gain.setValueAtTime(.09,q),F.gain.exponentialRampToValueAtTime(.001,q+.25),N.connect(F),F.connect(o()),N.start(q),N.stop(q+.3)}}let De=()=>{let S=r();S&&[784,1175].forEach((D,N)=>{let F=S.createOscillator(),q=S.createGain();F.type="triangle",F.frequency.value=D;let re=S.currentTime+N*.09;q.gain.setValueAtTime(.18,re),q.gain.exponentialRampToValueAtTime(.001,re+.3),F.connect(q),q.connect(o()),F.start(re),F.stop(re+.32)})},we={},ye=["Hips","LeftArm","LeftForeArm","LeftHand","RightArm","RightForeArm","RightHand"];n.obj.traverse(S=>{if(!S.isBone)return;let D=S.name.replace(/^mixamorig:?/,"");ye.includes(D)&&!we[D]&&(we[D]=S)});let Le=new w,ct=new w,Ie=new w,Je=new w,gt=new w,Be=new dt,At=new dt;function zt(S,D,N){S.getWorldPosition(Le),D.getWorldPosition(ct);let F=ct.sub(Le).normalize(),q=Ie.copy(N).sub(Le).normalize();Be.setFromUnitVectors(F,q),S.getWorldQuaternion(At),At.premultiply(Be),S.parent.getWorldQuaternion(Be),S.quaternion.copy(Be.invert().multiply(At)),S.updateMatrixWorld(!0)}function Kn(S,D,N){let F=we[S+"Arm"],q=we[S+"ForeArm"],re=we[S+"Hand"];if(!F||!q||!re)return;let $=F.getWorldPosition(new w),pe=q.getWorldPosition(new w),P=re.getWorldPosition(new w),z=$.distanceTo(pe),Z=pe.distanceTo(P),ee=Je.copy(D).sub($),Re=ee.length();Re=Math.min(Re,(z+Z)*.995),ee.normalize();let He=(z*z-Z*Z+Re*Re)/(2*Re),Qe=Math.sqrt(Math.max(0,z*z-He*He)),tt=gt.copy(N).sub($);tt.addScaledVector(ee,-tt.dot(ee)).normalize();let Ct=$.clone().addScaledVector(ee,He).addScaledVector(tt,Qe);zt(F,q,Ct),zt(q,re,D)}function nr(){y.ativo=!0,W.visible=!0,y.v=0,y.yaw=0,y.pos.set(x[3]+1.2,0,m+22),y.estado="anda",y.t=0,y.desceu=!1;for(let S of y.alvos)Pe(S);y.alvos=[];for(let S of y.obst)t.remove(S.o);y.obst=[],y.ultObst.copy(y.pos),y.rota=[],y.rotaAlvo=null,n.pos.copy(y.pos),n.yaw=0,n.yawAlvo=0,l("pose_sentado_homem",.01,1),Fn.visible=!0,be(),d()}function _n(){y.ativo=!1,W.visible=!1,Fn.visible=!1,O(),n.cenaLivre=!1;for(let S of y.alvos)Pe(S);y.alvos=[];for(let S of y.obst)t.remove(S.o);y.obst=[];for(let S of y.jornais)t.remove(S.o);y.jornais=[],y.cachorro&&(t.remove(y.cachorro.g),y.cachorro=null),n.obj.rotation.z=0}let Fn=new yt;Fn.visible=!1,t.add(Fn);{let S=new So;S.moveTo(0,.55),S.lineTo(.38,0),S.lineTo(.14,0),S.lineTo(.14,-.45),S.lineTo(-.14,-.45),S.lineTo(-.14,0),S.lineTo(-.38,0),S.closePath();let D=new Se(new bo(S,{depth:.08,bevelEnabled:!1}),new xt({color:16765503}));D.rotation.x=Math.PI/2-.45,D.position.y=0,Fn.add(D);let N=new Se(new bo(S,{depth:.05,bevelEnabled:!1}),new xt({color:3877376}));N.rotation.x=Math.PI/2-.45,N.scale.setScalar(1.18),N.position.set(0,-.03,-.02),Fn.add(N),Fn.scale.setScalar(1.3)}let is=()=>{let S=null,D=1e9;for(let N of y.alvos){if(N.feito||N.extra)continue;let F=Math.hypot(N.x-y.pos.x,N.z-y.pos.z);F<D&&(D=F,S=N)}return S},Bi=9.8;function jn(S,D){if(y.estado!=="anda"||!D&&y.cdJogo>0)return;y.cdJogo=.5;let N=S||null;if(!N){let Re=is();Re&&Math.hypot(Re.x-y.pos.x,Re.z-y.pos.z)<11&&(N=Re)}let F=M(),q=Le.set(F.z,0,-F.x),re,$,pe;N?(re=N.x,$=N.z,pe=(N.x-y.pos.x)*q.x+(N.z-y.pos.z)*q.z>0?1:-1):(pe=1,re=y.pos.x+q.x*5+F.x*y.v*.7,$=y.pos.z+q.z*5+F.z*y.v*.7);let P=new w(y.pos.x+q.x*pe*.35,1.35,y.pos.z+q.z*pe*.35),z=.7,Z=new Se(de,Ee);Z.position.copy(P),t.add(Z),y.jornais.push({o:Z,v:new w((re-P.x)/z,(.3-P.y+.5*Bi*z*z)/z,($-P.z)/z),t:0,dur:z,alvo:N,auto:!0,quem:null}),y.joga={t:0,lado:pe},f(.25,600,1800,.3,1.2);let ee=Fe[(y.jornais.length+Math.floor(y.t))%Fe.length];ee&&(ee.visible=!1,setTimeout(()=>{ee.visible=!0},900))}function Ds(S){if(S.alvo){S.alvo.feito?S.n&&ss(S.n,S.quem):kr(S.alvo,S.quem,S.n),t.remove(S.o);return}u("\u{1F62C} errou","#e5e7eb"),setTimeout(()=>t.remove(S.o),2500)}function ss(S,D){c.entregas=Math.min(c.metaE,c.entregas+S),d(),p(),c.entregas>=c.metaE&&!c.fim&&e.fimEntregas()}function kr(S,D,N){S.feito=!0,S.t=0,S.band.rotation.x=Math.PI/2,S.band.position.y=1.1,De(),ss(N||_,D),D||u("\u{1F4F0} +"+(N||_),"#fde68a")}function vi(S){y.estado==="anda"&&(y.estado="queda",y.t=0,y.vQueda=Math.max(3,y.v),y.v=0,y.motoQueda=!0,a(),l("caindo_de_cara",.08,1.35),u(S==="cachorro"?"\u{1F415} mordeu!":S==="lata"?"\u{1F5D1}\uFE0F pou!":S==="parede"?"\u{1F4A5} bateu!":"\u{1F573}\uFE0F buraco!","#fca5a5"))}function rs(S){let D=S.rua.tipo==="v"?new w(x[S.rua.i]+Math.sign(S.x-x[S.rua.i])*2,0,S.z):new w(S.x,0,x[S.rua.i]+Math.sign(S.z-x[S.rua.i])*2),N=[],F=R(y.pos.x),q=X(y.pos.z),re=$=>{let pe=0;for(let P=1;P<5;P++)Math.abs($-x[P])<Math.abs($-x[pe])&&(pe=P);return pe};if(S.rua.tipo==="v")if(F===S.rua.i)N.push(D);else{let $=q>=0?q:re(y.pos.z);q<0&&N.push(new w(y.pos.x,0,x[$])),N.push(new w(x[S.rua.i],0,x[$])),N.push(D)}else if(q===S.rua.i)N.push(D);else{let $=F>=0?F:re(y.pos.x);F<0&&N.push(new w(x[$],0,y.pos.z)),N.push(new w(x[$],0,x[S.rua.i])),N.push(D)}y.rota=N,y.rotaAlvo=S}function ir(){let S={acel:1,freia:0,vira:0},D=is();if(!D)return{acel:0,freia:1,vira:0};(y.rotaAlvo!==D||!y.rota.length)&&rs(D),Math.hypot(D.x-y.pos.x,D.z-y.pos.z)<8.5&&!D.mirado&&(D.mirado=!0,jn(D,!0));let N=y.rota[0];if(N&&Math.hypot(N.x-y.pos.x,N.z-y.pos.z)<2.8&&(y.rota.shift(),N=y.rota[0]),!N)return S.acel=0,S.freia=1,S;let F=M(),q=N.x,re=N.z;for(let P of y.obst){if(P.tipo==="poca")continue;let z=P.x-y.pos.x,Z=P.z-y.pos.z,ee=z*F.x+Z*F.z,Re=z*F.z-Z*F.x;if(ee>0&&ee<11&&Math.abs(Re)<P.raio+1){q=y.pos.x+F.x*8-F.z*(Re>0?1.8:-1.8)*-1,re=y.pos.z+F.z*8+F.x*(Re>0?1.8:-1.8)*-1;break}}let pe=Math.atan2(q-y.pos.x,re-y.pos.z)-y.yaw;return pe=Math.atan2(Math.sin(pe),Math.cos(pe)),S.vira=Math.max(-1,Math.min(1,pe*2.2)),Math.abs(pe)>.9&&y.v>4?(S.acel=0,S.freia=1):Math.abs(pe)>.5&&(S.acel=y.v<4.5?1:0),S}let oi=new w;function Ns(S,D){if(!y.ativo)return;y.t+=S,y.cdJogo-=S,n.cenaLivre=!0;let N=performance.now();if(y.esperaCena&&(y.v=Math.max(0,y.v-12*S),y.v===0&&!y.desceu&&Gr()),y.desceu){l("parado",.25,1),!y.esperaCena&&y.t>1&&sr();return}let F=0,q=0,re=0;if(D.piloto){let $=ir();F=$.acel,q=$.freia,re=$.vira}else F=D.w,q=D.s,re=D.a-D.d;if(D.acao&&jn(null,!1),y.estado==="anda"){let $=N<c.boost?L:b;F?y.v=Math.min($,y.v+(y.v<0?9:N<c.boost?8:5)*S):q?y.v=y.v>0?Math.max(0,y.v-12*S):Math.max(I,y.v-3*S):y.v=y.v>0?Math.max(0,y.v-2.4*S):Math.min(0,y.v+3*S),y.v>$&&(y.v=Math.max($,y.v-6*S)),y.derrapa>0&&(y.derrapa-=S,re+=Math.sin(y.t*18)*.9);let pe=2*Math.min(1,.3+Math.abs(y.v)/5)*Math.sign(y.v||1);if(y.yaw+=re*pe*S,!re&&Math.abs(y.v)>2){let Re=Math.round(y.yaw/(Math.PI/2))*(Math.PI/2)-y.yaw;Math.abs(Re)<.45&&(y.yaw+=Re*Math.min(1,S*3))}let P=M(),z=y.pos.x+P.x*y.v*S,Z=y.pos.z+P.z*y.v*S;V(z,Z)?(y.pos.x=z,y.pos.z=Z):y.v>7.5&&!V(z,y.pos.z)&&!V(y.pos.x,Z)?vi("parede"):V(z,y.pos.z)?(y.pos.x=z,y.v*=Math.pow(.25,S)):V(y.pos.x,Z)?(y.pos.z=Z,y.v*=Math.pow(.25,S)):y.v=0,y.inclina+=(-re*.3*Math.min(1,Math.abs(y.v)/5)-y.inclina)*Math.min(1,S*6);for(let ee of y.obst)ee.bateu||Math.hypot(ee.x-y.pos.x,ee.z-y.pos.z)<ee.raio+.55&&(ee.bateu=!0,ee.tipo==="poca"?(y.derrapa=1.1,y.v*=.65,f(.4,900,400,.35,.7),u("\u{1F4A6} escorregou","#93c5fd")):ee.tipo==="buraco"?y.v>3.5?vi("buraco"):(y.v*=.4,a()):(ee.voa={v:new w(P.x*y.v*.8+(Math.random()-.5)*3,4,P.z*y.v*.8),r:0},y.v>2.5?vi("lata"):a()));(Te-=S)<=0&&(Te=N<c.boost?.05:Math.abs(y.v)>.5?.11:.35,Ge(N<c.boost))}else if(y.estado==="queda"){let $=M();if(y.t<.7){let pe=y.pos.x+$.x*y.vQueda*.55*S,P=y.pos.z+$.z*y.vQueda*.55*S;V(pe,P)&&(y.pos.x=pe,y.pos.z=P)}y.t>1.7&&y.passo!==2&&(y.passo=2,l("levantando_do_chao",.2,2.5)),y.t>5.1&&(y.estado="anda",y.passo=0,y.t=0,l("pose_sentado_homem",.25,1))}y.estado==="anda"&&(l("pose_sentado_homem",.25,1),n.yaw=y.yaw-y.inclina*.3,n.yawAlvo=n.yaw),n.pos.copy(y.pos),Qo(),he()}function Gr(){y.desceu=!0,y.t=0,O();let S=M(),D=y.pos.x+S.z*4.6,N=y.pos.z-S.x*4.6;n.pos.set(D,.16,N),n.yaw=y.yaw}function sr(){y.desceu=!1,y.estado="anda",y.t=0,y.v=0,n.pos.copy(y.pos),be(),l("pose_sentado_homem",.2,1)}function Dc(){for(let S=0;S<30;S++){let D=Math.random()<.5?"v":"h",N=Math.floor(Math.random()*5),F=Math.random()<.5?-1:1,q=m+8+Math.random()*(g-m-16);if(k(q))continue;let re=D==="v"?x[N]+F*T:q,$=D==="v"?q:x[N]+F*T,pe=Math.hypot(re-y.pos.x,$-y.pos.z);if(pe<22||pe>(S<15?70:110)||y.alvos.some(z=>Math.hypot(z.x-re,z.z-$)<14))continue;let P=D==="v"?F>0?0:Math.PI:F>0?-Math.PI/2:Math.PI/2;return pt(re,$,P,{tipo:D,i:N})}return null}function Qo(){y.alvos.filter(D=>!D.feito).length<3&&c.entregas<c.metaE&&Dc();for(let D=y.alvos.length-1;D>=0;D--){let N=y.alvos[D];(N.feito&&N.t>2.5||Math.hypot(N.x-y.pos.x,N.z-y.pos.z)>160)&&(y.rotaAlvo===N&&(y.rotaAlvo=null),Pe(N),y.alvos.splice(D,1))}if(y.v>3&&y.pos.distanceTo(y.ultObst)>22+Math.random()*12){y.ultObst.copy(y.pos);let D=M(),N=26+Math.random()*10,F=y.pos.x+D.x*N,q=y.pos.z+D.z*N;if(V(F,q)){let re=Math.random(),$=re<.42?"buraco":re<.72?"poca":"lata",pe=(Math.random()*2-1)*2.2,P=F+D.z*pe,z=q-D.x*pe;V(P,z)&&Ae($,z,P),Math.random()<.12&&!y.cachorro&&Me()}}for(let D=y.obst.length-1;D>=0;D--){let N=y.obst[D];Math.hypot(N.x-y.pos.x,N.z-y.pos.z)>60&&(t.remove(N.o),y.obst.splice(D,1))}}i.anima(S=>{if(!y.ativo)return!0;let D=n.estado==="andar"&&!y.desceu&&y.estado!=="queda";if(y.estado==="queda"){let q=Math.min(1,y.t/.45);if(W.rotation.set(0,y.yaw,1.35*q),y.motoQueda&&(y.motoQueda=!1,W.position.set(y.pos.x,0,y.pos.z)),y.t<1.2){let re=M(),$=Math.max(0,1-y.t/1.2)*y.vQueda*.6*S;V(W.position.x+re.x*$,W.position.z+re.z*$)&&W.position.addScaledVector(re,$)}}else y.desceu||n.estado!=="andar"?(W.position.set(y.pos.x,0,y.pos.z),W.rotation.set(0,y.yaw,.12)):(W.position.set(y.pos.x,0,y.pos.z),W.rotation.set(0,y.yaw,y.inclina));for(let q of ue)q.rotation.x+=y.v*S/.3;if(D){if(W.updateMatrixWorld(!0),n.obj.position.set(y.pos.x,0,y.pos.z).addScaledVector(oi.set(Math.sin(y.yaw),0,Math.cos(y.yaw)),-.1),n.obj.rotation.set(0,y.yaw,0),n.obj.rotateZ(y.inclina*.9),n.obj.updateMatrixWorld(!0),we.Hips){let q=we.Hips.getWorldPosition(Le).y;n.obj.position.y+=.8-q,n.obj.updateMatrixWorld(!0)}for(let[q,re]of[[0,"Right"],[1,"Left"]]){let $=W.localToWorld(ke[q].clone());if(y.joga&&y.joga.lado>0==(re==="Right")){let P=y.joga.t,z=we[re+"Arm"]?we[re+"Arm"].getWorldPosition(new w):$,Z=M(),ee=new w(Z.z,0,-Z.x).multiplyScalar(y.joga.lado),Re=z.clone().addScaledVector(ee,.7).add(new w(0,.15,0)).addScaledVector(Z,.1),He=z.clone().addScaledVector(ee,.25).add(new w(0,.45,0)).addScaledVector(Z,-.25);P<.14?$.lerp(He,P/.14):P<.32?$.copy(He).lerp(Re,(P-.14)/.18):$.copy(Re).lerp($,Math.min(1,(P-.32)/.3))}let pe=W.localToWorld(new w(q===0?-.7:.7,.5,-.3));Kn(re,$,pe)}y.joga&&(y.joga.t+=S)>.7&&(y.joga=null)}else y.estado==="queda"&&n.estado==="andar"&&(n.obj.position.set(n.pos.x,0,n.pos.z),n.obj.rotation.set(0,y.yaw,0));let N=is();if(Fn.visible=!!N&&D,N){Fn.position.set(y.pos.x,2.75,y.pos.z),Fn.rotation.y=Math.atan2(N.x-y.pos.x,N.z-y.pos.z);let q=1.3+Math.sin(y.t*6)*.08;Fn.scale.setScalar(q)}for(let q=y.jornais.length-1;q>=0;q--){let re=y.jornais[q];if(re.t+=S,re.t>=re.dur){y.jornais.splice(q,1),Ds(re);continue}re.o.position.addScaledVector(re.v,S),re.v.y-=Bi*S,re.o.rotation.x+=S*12,re.o.rotation.y+=S*3}for(let q of y.alvos)q.t+=S,q.feito?(q.seta.visible=!1,q.anel.material.color.set(4906624),q.anel.material.opacity=Math.max(0,.8-q.t*.4)):(q.anel.material.opacity=.45+.4*Math.sin(q.t*6),q.seta.position.y=2.3+Math.sin(q.t*4)*.15,q.seta.rotation.y+=S*2);for(let q of y.obst)q.voa&&(q.o.position.addScaledVector(q.voa.v,S),q.voa.v.y-=Bi*S,q.o.rotation.x+=S*8,q.o.position.y<0&&(q.voa=null,q.o.rotation.set(Math.PI/2,0,0),q.o.position.y=.3));for(let q of y.fumaca){if(q.t>8)continue;q.t+=S;let re=q.t/q.vida;if(re>=1){q.m.visible=!1,q.t=9;continue}q.m.position.y+=S*.5,q.m.scale.setScalar((q.forte?1.3:.8)+re*2.2),q.m.material.opacity=(q.forte?.65:.45)*(1-re)}let F=y.cachorro;if(F){F.t+=S,F.mixer.update(S);let q=M(),re=F.vai?ct.set(F.g.position.x+Math.sin(F.g.rotation.y)*4,0,F.g.position.z+Math.cos(F.g.rotation.y)*4):ct.set(y.pos.x-q.x*.9,0,y.pos.z-q.z*.9),$=re.x-F.g.position.x,pe=re.z-F.g.position.z,P=Math.hypot($,pe),z=F.vai?7:Math.min(10.5,Math.max(6.5,y.v+1.5));P>.1&&(F.g.position.x+=$/P*Math.min(P,z*S),F.g.position.z+=pe/P*Math.min(P,z*S),F.g.rotation.y=Math.atan2($,pe)),(F.latido-=S)<=0&&(F.latido=.7+Math.random()*.6,F.vai||ne()),!F.vai&&P<1&&y.v<5&&y.estado==="anda"&&D&&(vi("cachorro"),F.vai=!0,F.t=0),!F.vai&&F.t>9&&(F.vai=!0,F.t=0,u("\u{1F415} desistiu","#e5e7eb")),F.vai&&F.t>3&&(t.remove(F.g),y.cachorro=null)}return!0});function ea(S,D){if(!y.ativo)return!1;if(S.evento)return y.esperaCena=performance.now(),!0;if(c.fim||(D=Math.max(1,Math.min(c.metaE-c.entregas,D)),!(D>0)))return!0;let N=(S.nome||"").slice(0,16),F=Math.min(6,Math.ceil(D/_)),q=D;u("\u{1F381} "+N+" +"+D+" \u{1F4F0}","#fde68a");let re=y.alvos.filter($=>!$.feito&&!$.mirado&&!$.extra).sort(($,pe)=>Math.hypot($.x-y.pos.x,$.z-y.pos.z)-Math.hypot(pe.x-y.pos.x,pe.z-y.pos.z))[0];if(!re||Math.hypot(re.x-y.pos.x,re.z-y.pos.z)>40){let $=M(),pe=y.pos.x+$.x*9+$.z*4.9,P=y.pos.z+$.z*9-$.x*4.9;re=pt(pe,P,y.yaw,{tipo:"x",i:0}),re.extra=!0}re.mirado=!0;for(let $=0;$<F;$++){let pe=$===F-1?q:Math.floor(D/F);q-=pe,setTimeout(()=>{if(!y.ativo){ss(pe,N);return}let P=new w(y.pos.x,1.4,y.pos.z),z=1.1,Z=new Se(de,Ee);Z.position.copy(P),t.add(Z),y.jornais.push({o:Z,v:new w((re.x-P.x)/z,(.3-P.y+.5*Bi*z*z)/z,(re.z-P.z)/z),t:0,dur:z,alvo:re,quem:N,n:pe})},$*260)}return!0}let os=!1;setInterval(()=>{if(!(!y.ativo||!y.esperaCena)){if(!os&&performance.now()-y.esperaCena>4e4){y.esperaCena=!1;return}n.estado==="evento"?os=!0:os&&n.estado==="andar"&&(os=!1,y.esperaCena=!1,y.t=0)}},300);function C(S,D){let N=M();if(y.desceu)return S.set(n.pos.x+N.x*5,2.4,n.pos.z+N.z*5),D.set(n.pos.x,1.2,n.pos.z),[S,D];if(y.estado==="queda")return S.set(y.pos.x+N.x*6+N.z*2,2.6,y.pos.z+N.z*6-N.x*2),D.set(y.pos.x+N.x*2,.6,y.pos.z+N.z*2),[S,D];let F=y.v<-.5?-5:7.2;return S.set(y.pos.x-N.x*F,4.3,y.pos.z-N.z*F),D.set(y.pos.x+N.x*8,1,y.pos.z+N.z*8),[S,D]}return{M:y,entra:nr,sai:_n,mover:Ns,camera:C,presente:ea,soltaCachorro:Me,jogaJornal:()=>jn(null,!1),POR_CAIXA:_}}var qg=["correndo","correndo_com_caixa","carregando_caixa","parado","pegando_objeto","arremessando","pulo","tropecando","comemorando","pose_sentado_homem","caindo_de_cara","levantando_do_chao","sentado_vitoria"],RE=new Set(["pegando_objeto","arremessando","pulo","tropecando","comemorando","caindo_de_cara","levantando_do_chao","sentado_vitoria"]);function Yg(i){let{scene:e,tio:t,trocar:n,nodePos:s,texturaJornal:r,criaCaminhao:o,batida:a,ctxSom:c,saida:l,relata:u,poeira:h,qs:d}=i,f=s(2),p=f-9,x=f+8.5,m=new w(f+3.6,0,s(2)-37.5),g=new w(m.x,0,m.z+3),E=new w(m.x+.3,.05,g.z+1.6),T=new w(f+9.35,.16,s(2)-21),b=new w(x-.05,.16,T.z),L=m.z-6.5,I=b.z+8,_=m.x-1.55,R=m.x+1.55,X=m.z-4.3,B=g.z+.35;function V(P){if(je&&je.visible&&Math.abs(je.position.z-m.z)<.5&&P.x>_&&P.x<R&&P.z>X&&P.z<B){let z=[P.x-_,R-P.x,P.z-X,B-P.z],Z=Math.min(...z);Z===z[0]?P.x=_:Z===z[1]?P.x=R:Z===z[2]?P.z=X:P.z=B}}let k=f+4,y=(()=>{try{return JSON.parse(localStorage.getItem("tioTrabalho")||"{}")}catch{return{}}})(),M={nivel:Math.max(1,y.nivel|0)||1,feitos:Math.max(0,y.feitos|0),carregando:null,estado:"livre",t:0,chao:[],voos:[],fim:!1,piloto:0,boost:0,prontoAnim:!1},Y=5,W=()=>1e3,H=()=>1e3,oe=P=>P<=1?5:P<=5?10:P<=10?20:P<=30?30:Math.round(P),K=P=>{let z=Math.max(1,Number(P.qtd)||1),Z=Number(P.moedas)||Math.max(1,Math.round((Number(P.valor)||z)/z));return oe(Z)*z};M.meta=W(M.nivel),M.feitos>=M.meta&&(M.feitos=0),M.voando=0,M.fase=y.fase==="moto"?"moto":"jornal",M.metaE=H(M.nivel),M.entregas=Math.min(M.metaE-1,Math.max(0,y.entregas|0));let se=()=>{try{localStorage.setItem("tioTrabalho",JSON.stringify({nivel:M.nivel,feitos:M.feitos,fase:M.fase,entregas:M.entregas}))}catch{}},ae=null,Ne=.548/104.3,_e=new dt().setFromAxisAngle(new w(1,0,0),-Math.PI/2),J=new dt;function xe(P){for(let z of P.tracks){let Z=z.values;if(/Hips\.position$/.test(z.name)){for(let ee=0;ee<Z.length;ee+=3){let Re=Z[ee],He=Z[ee+1],Qe=Z[ee+2];Z[ee]=Ne*Re,Z[ee+1]=Ne*Qe,Z[ee+2]=-Ne*He}for(let ee=3;ee<Z.length;ee+=3)Z[ee]=Z[0],Z[ee+1]=Z[1]}else if(/Hips\.quaternion$/.test(z.name))for(let ee=0;ee<Z.length;ee+=4)J.fromArray(Z,ee),J.premultiply(_e),J.toArray(Z,ee)}return P}let ve=new ni,ue=qg.length;for(let P of qg)ve.load("models/jogo/"+P+".glb",z=>{let Z=xe(z.animations[0]);Z.name=P;let ee=t.mixer.clipAction(Z);t.acts[P]=ee,RE.has(P)&&(ee.setLoop(Ks,1),ee.clampWhenFinished=!0),--ue===0&&(M.prontoAnim=!0,console.log("anima\xE7\xF5es do trabalho prontas"))},void 0,z=>{u("anima\xE7\xE3o do trabalho falhou: "+P+" "+(z&&z.message)),--ue===0&&(M.prontoAnim=!0)});function de(P){let z=document.createElement("canvas");z.width=256,z.height=128;let Z=z.getContext("2d");if(P){Z.fillStyle="#efe9db",Z.fillRect(0,0,256,128),Z.fillStyle="#1f3b73",Z.fillRect(0,0,256,18),Z.fillStyle="#b3242a",Z.font="bold 30px Georgia, serif",Z.textAlign="center",Z.fillText("JORNAL",128,52),Z.fillStyle="#333";for(let Re=0;Re<6;Re++)Z.fillRect(18,66+Re*9,100,4),Z.fillRect(138,66+Re*9,100,4)}else{Z.fillStyle="#e9e2d0",Z.fillRect(0,0,256,128);for(let Re=0;Re<128;Re+=3)Z.fillStyle=Re%6?"#d8cfb9":"#f6f1e4",Z.fillRect(0,Re,256,1.5)}Z.fillStyle="#7a5a33",Z.fillRect(120,0,16,128),P&&Z.fillRect(0,56,256,14);let ee=new bn(z);return ee.colorSpace=Pt,ee}let fe=new ft(.5,.26,.38),Ee=new _t({map:de(!1),roughness:.85}),Fe=new _t({map:de(!0),roughness:.8}),We=[Ee,Ee,Fe,Ee,Ee,Ee],ke=()=>{let P=new Se(fe,We);return P.castShadow=!1,e.add(P),P},Q=P=>{P&&P.parent&&P.parent.remove(P)},le=new yt;le.position.copy(T),e.add(le);{let P=new _t({color:9069111,roughness:.9});for(let He of[-.42,0,.42]){let Qe=new Se(new ft(1.2,.05,.22),P);Qe.position.set(0,.13,He),le.add(Qe)}for(let He of[-.5,0,.5]){let Qe=new Se(new ft(.14,.11,1.06),P);Qe.position.set(He,.055,0),le.add(Qe)}let z=document.createElement("canvas");z.width=256,z.height=96;let Z=z.getContext("2d");Z.fillStyle="#1f3b73",Z.fillRect(0,0,256,96),Z.fillStyle="#fff",Z.font="bold 34px Arial",Z.textAlign="center",Z.fillText("JORNAL",128,44),Z.font="bold 22px Arial",Z.fillText("DO BAIRRO",128,78);let ee=new bn(z);ee.colorSpace=Pt;let Re=new Se(new fn(.9,.34),new _t({map:ee,roughness:.6}));Re.position.set(0,1.75,-.66),le.add(Re);for(let He of[-1,1]){let Qe=new Se(new ft(.05,1.6,.05),P);Qe.position.set(He*.4,.9,-.66),le.add(Qe)}}let me=16,Te=new In(fe,We,me);Te.position.copy(T),e.add(Te);let j=new rt,Ge=new w,Oe=new w(1,1,1),et=new dt,it=new Hn;function ut(P){let z=Math.floor(P/4),Z=P%4;return Ge.set(Z%2?.27:-.27,.29+z*.27,Z<2?-.2:.2)}let G=()=>Math.max(0,M.meta-M.feitos-(M.carregando?Y:0)-M.chao.length*Y-M.voando);function ot(){let P=Math.min(me,Math.ceil(G()/Y));for(let z=0;z<P;z++)it.set(0,(z*37%7-3)*.03,0),et.setFromEuler(it),j.compose(ut(z),et,Oe),Te.setMatrixAt(z,j);Te.count=P,Te.instanceMatrix.needsUpdate=!0}let je=null,pt=null;function Pe(){let P=o(),z=P.children[0],Z=z.material.slice();Z[5]=new xt({visible:!1}),z.material=Z;let ee=new Se(new ft(2.18,2.28,4.1),new _t({color:8020552,roughness:1,side:pn}));ee.position.copy(z.position),P.add(ee);let Re=[];for(let He of[-1,1]){let Qe=new yt;Qe.position.set(He*1.15,1.85,-3),P.add(Qe);let tt=new Se(new ft(1.12,2.3,.05),new _t({color:15328211,roughness:.7}));tt.position.set(-He*.56,0,0),Qe.add(tt),Qe.rotation.y=He*1.95,Re.push(Qe)}P.userData.portas=Re,pt=new In(fe,We,64),pt.count=0,P.add(pt),P.position.copy(m),P.rotation.y=Math.PI,e.add(P),je=P,Ye()}function Ht(P){let z=Math.floor(P/16),Z=P%16,ee=Math.floor(Z/4),Re=Z%4;return Ge.set(-.8+Re*.53,.78+z*.27,.95-ee*.52)}function Ye(){if(!pt)return;let P=Math.min(64,Math.round(M.feitos/M.meta*64));for(let z=0;z<P;z++)it.set(0,(z*53%5-2)*.05,0),et.setFromEuler(it),j.compose(Ht(z),et,Oe),pt.setMatrixAt(z,j);pt.count=P,pt.instanceMatrix.needsUpdate=!0}let st=P=>P.set(m.x,1.55,g.z-.7);function U(P,z,Z,ee,Re=1){let He=c();if(!He)return;let Qe=Math.floor(He.sampleRate*P),tt=He.createBuffer(1,Qe,He.sampleRate),Ct=tt.getChannelData(0);for(let ai=0;ai<Qe;ai++)Ct[ai]=(Math.random()*2-1)*Math.pow(1-ai/Qe,1.4);let Ve=He.createBufferSource();Ve.buffer=tt;let Vt=He.createBiquadFilter();Vt.type="bandpass",Vt.Q.value=Re,Vt.frequency.setValueAtTime(z,He.currentTime),Vt.frequency.exponentialRampToValueAtTime(Z,He.currentTime+P);let Tt=He.createGain();Tt.gain.value=ee,Ve.connect(Vt),Vt.connect(Tt),Tt.connect(l()),Ve.start()}let A=()=>U(.25,2400,1200,.5,.8),te=()=>U(.35,500,2e3,.35,1.2);function Ae(){let P=c();if(!P)return;let z=P.currentTime;[523,659,784,1047].forEach((Z,ee)=>{let Re=P.createOscillator(),He=P.createGain();Re.type="triangle",Re.frequency.value=Z,He.gain.setValueAtTime(0,z+ee*.13),He.gain.linearRampToValueAtTime(.22,z+ee*.13+.02),He.gain.exponentialRampToValueAtTime(.001,z+ee*.13+(ee===3?.9:.3)),Re.connect(He),He.connect(l()),Re.start(z+ee*.13),Re.stop(z+ee*.13+1)})}let ge=()=>{let P=c();if(!P)return;let z=P.createOscillator(),Z=P.createGain();z.type="square",z.frequency.value=1150,Z.gain.setValueAtTime(.06,P.currentTime),Z.gain.setValueAtTime(0,P.currentTime+.22),z.connect(Z),Z.connect(l()),z.start(),z.stop(P.currentTime+.25)},Ue=()=>{let P=c();if(!P)return;let z=P.createOscillator(),Z=P.createGain();z.type="sine",z.frequency.setValueAtTime(880,P.currentTime),z.frequency.exponentialRampToValueAtTime(1320,P.currentTime+.08),Z.gain.setValueAtTime(.18,P.currentTime),Z.gain.exponentialRampToValueAtTime(.001,P.currentTime+.35),z.connect(Z),Z.connect(l()),z.start(),z.stop(P.currentTime+.4)},Me=document.getElementById("placa"),ne=document.getElementById("jogo-banner"),ie=document.getElementById("jogo-pops");function be(){Me&&(Me.innerHTML=M.fase==="moto"?`\u{1F6F5} ENTREGAS <b>${M.entregas}/${M.metaE}</b>`:`\u{1F4F0} CAMINH\xC3O <b>${M.feitos}/${M.meta}</b>`)}let O=document.getElementById("jogo-fade");function he(P){if(!O)return P();O.classList.add("mostra"),setTimeout(()=>{try{P()}finally{setTimeout(()=>O.classList.remove("mostra"),250)}},550)}function ce(P,z){if(!ie)return;let Z=document.createElement("div");Z.className="pop",Z.textContent=P,z&&(Z.style.color=z),Z.style.left=30+Math.random()*40+"%",ie.appendChild(Z),setTimeout(()=>Z.remove(),2600)}function De(){we(M.fase==="moto"?"\u{1F6F5} COMANDOS<small>W acelera \xB7 S freia/r\xE9 \xB7 A/D vira<br>ESPA\xC7O joga o jornal na caixa \xB7 P piloto autom\xE1tico<br>1 fase do caminh\xE3o \xB7 2 fase da moto</small>":"\u{1F4F0} COMANDOS<small>W A S D anda \xB7 SHIFT corre \xB7 ESPA\xC7O pega na banca / joga no caminh\xE3o / pula<br>P piloto autom\xE1tico \xB7 1 fase do caminh\xE3o \xB7 2 fase da moto</small>",6e3)}function we(P,z=4500){ne&&(ne.innerHTML=P,ne.classList.add("mostra"),clearTimeout(we.t),we.t=setTimeout(()=>ne.classList.remove("mostra"),z))}let ye={w:0,a:0,s:0,d:0,shift:0},Le={w:0,a:0,s:0,d:0,shift:0},ct=!1,Ie=0,Je={w:"w",arrowup:"w",a:"a",arrowleft:"a",s:"s",arrowdown:"s",d:"d",arrowright:"d",shift:"shift"};addEventListener("keydown",P=>{let z=P.key.toLowerCase();Je[z]?(ye[Je[z]]=1,Ie=performance.now(),P.preventDefault()):z===" "||z==="spacebar"?(P.repeat||(ct=!0),Ie=performance.now(),P.preventDefault()):z==="p"&&!P.repeat?Be(!M.piloto):z==="t"&&!P.repeat?De():z==="1"&&!P.repeat?C("jornal"):z==="2"&&!P.repeat&&C("moto")}),addEventListener("keyup",P=>{let z=P.key.toLowerCase();Je[z]&&(ye[Je[z]]=0)}),addEventListener("blur",()=>{ye.w=ye.a=ye.s=ye.d=0});function gt(P){P&&(P.k&&P.k in Le&&(Le[P.k]=P.v?1:0,Ie=performance.now(),P.v&&(Le.t=performance.now())),P.acao&&(ct=!0,Ie=performance.now()),"piloto"in P&&Be(!!P.piloto),(P.fase==="moto"||P.fase==="jornal")&&C(P.fase))}setInterval(()=>{Le.t&&performance.now()-Le.t>4e3&&(Le.w||Le.a||Le.s||Le.d)&&(Le.w=Le.a=Le.s=Le.d=0)},1e3);function Be(P){M.piloto=P?performance.now()+10*6e4:0;try{window.__sock&&window.__sock.emit("jogoPiloto",{on:!!P,ate:M.piloto?Date.now()+10*6e4:0})}catch{}console.log("piloto autom\xE1tico",P?"ligado (10 min)":"desligado")}let At=new w,zt=new w,Kn=new w,nr="";function _n(P,z=.18,Z=1){let ee=t.acts[P];ee&&((nr!==P||!ee.isRunning())&&(n(P,z),nr=P),ee.timeScale=Z)}let Fn=(P,z)=>Math.hypot(t.pos.x-P.x,t.pos.z-P.z)<z,is=()=>t.pos.x>b.x-1.6&&Math.abs(t.pos.z-b.z)<1.5,Bi=()=>Fn(E,1.9);function jn(){if(!(M.estado!=="livre"||M.fim)){if(!M.carregando){let P=M.chao.find(z=>Math.hypot(z.position.x-t.pos.x,z.position.z-t.pos.z)<1.3);return P?ss(P):is()&&G()>0?ss(null):vi()}if(Bi())return kr();rs()}}function Ds(P){t.yawAlvo=Math.atan2(P.x-t.pos.x,P.z-t.pos.z)}function ss(P){M.estado="pegar",M.t=0,M.doChao=P,Ds(P?P.position:T),_n("pegando_objeto",.15,1.6)}function kr(){M.estado="jogar",M.t=0,Ds(g),_n("arremessando",.15,1.35)}function vi(){M.estado="pular",M.t=0,_n("pulo",.1,1.05)}function rs(){let P=M.carregando;P&&(M.carregando=null,M.voos.push({obj:P,de:P.position.clone(),para:new w(t.pos.x+Math.sin(t.yaw)*.5,.29,t.pos.z+Math.cos(t.yaw)*.5),t:0,dur:.35,h:.1,fim:z=>{z.rotation.set(0,t.yaw+.3,0),M.chao.push(z)}}))}function ir(P){if(!M.fim){if(M.estado!=="livre"||!M.prontoAnim){M.carregando&&rs();return}if(M.estado="tropeco",M.t=0,_n("tropecando",.12,1.15),M.carregando){let z=M.carregando;M.carregando=null;let Z=At.set(Math.sin(t.yaw),0,Math.cos(t.yaw));M.voos.push({obj:z,de:z.position.clone(),para:new w(oi(t.pos.x+Z.x*1.6),.29,Ns(t.pos.z+Z.z*1.6)),t:0,dur:.6,h:.7,fim:ee=>{ee.rotation.set(0,Math.random()*3,0),M.chao.push(ee),a()}})}P&&ce("\u{1F635} "+P,"#fca5a5")}}let oi=P=>Math.max(p,Math.min(x,P)),Ns=P=>Math.max(L,Math.min(I,P));function Gr(P=0,z=Y){let Z=ke();Z.visible=!1,M.voando+=z;let ee=T.clone().add(zt.set((Math.random()-.5)*.5,1.1,0)),Re=st(new w).add(zt.set((Math.random()-.5)*.8,0,-.5));M.voos.push({obj:Z,de:ee,para:Re,t:-P,dur:1.4,h:4.5,gira:!0,fim:He=>{Q(He),M.voando-=z,sr(z)}})}function sr(P=Y){M.feitos=Math.min(M.meta,M.feitos+P),a(),Ye(),be(),se(),M.feitos>=M.meta&&!M.fim&&Qo()}function Dc(P){if(M.feitos<=0||M.fim)return ir(P);M.feitos--,Ye(),be(),se();let z=ke(),Z=st(new w),ee=T.clone().add(zt.set(0,.6,0));M.voos.push({obj:z,de:Z,para:ee,t:0,dur:1.2,h:3,gira:!0,fim:Re=>{Q(Re),ot()}}),ce("\u{1F4F0} \u22121 "+(P||""),"#fca5a5")}function Qo(){M.fim=!0,se(),setTimeout(()=>{M.carregando&&rs(),M.estado="comemora",M.t=0,_n("comemorando",.2,1),Ae(),we(`\u{1F389} CAMINH\xC3O CHEIO!<small>${M.meta} jornais carregados</small>`,6e3)},600);let P=0,z=je.userData.portas,Z=je.position.z;i.anima(ee=>{P+=ee;let Re=Math.min(1,P/1.2);if(z.forEach((He,Qe)=>{He.rotation.y=(Qe?1:-1)*1.95*(1-Re)}),P>2.2){let He=P-2.2;je.position.z=Z-2.4*He*He;for(let Qe of je.userData.rodas)Qe.rotation.x+=ee*He*6}if(P>8)return ea(),!1})}function ea(){he(()=>{for(let P of M.chao)Q(P);M.chao=[],M.fase="moto",M.entregas=0,M.metaE=H(M.nivel),M.fim=!1,M.estado="livre",je.position.copy(m),je.visible=!0,ae.entra(),se(),be(),setTimeout(()=>we(`\u{1F6F5} HORA DAS ENTREGAS!<small>${M.metaE} jornais pela cidade</small>`,4e3),600)})}function os(){M.fim=!0,se(),_n("sentado_vitoria",.2,1),Ae(),we(`\u{1F389} DIA ${M.nivel} CONCLU\xCDDO!<small>${M.metaE} jornais entregues</small>`,5500),setTimeout(()=>he(()=>{ae.sai(),M.fase="jornal",t.pos.set((p+x)/2,.16,b.z-2),t.yaw=0,t.yawAlvo=0,M.estado="livre",S()}),4500)}function C(P){P===M.fase||!ae||he(()=>{if(M.fim=!1,M.estado="livre",P==="moto"){M.carregando&&(Q(M.carregando),M.carregando=null);for(let z of M.chao)Q(z);M.chao=[],M.fase="moto",M.metaE=H(M.nivel),M.entregas>=M.metaE&&(M.entregas=0),ae.entra()}else ae.sai(),M.fase="jornal",je.position.copy(m),je.userData.portas.forEach((z,Z)=>{z.rotation.y=(Z?1:-1)*1.95}),t.pos.set((p+x)/2,.16,b.z-2),t.yaw=0,t.yawAlvo=0,ot(),Ye();se(),be()})}function S(){M.nivel++,M.meta=W(M.nivel),M.feitos=0,M.fim=!1;for(let ee of M.chao)Q(ee);M.chao=[],se(),be(),ot(),je.userData.portas.forEach((ee,Re)=>{ee.rotation.y=(Re?1:-1)*1.95}),Ye();let P=0,z=0,Z=m.z-60;je.position.set(m.x,0,Z),i.anima(ee=>{P+=ee;let Re=Math.min(1,P/6),He=1-Math.pow(1-Re,3);Re<.95&&(z-=ee)<=0&&(z=.55,ge()),je.position.z=Z+(m.z-Z)*He;for(let Qe of je.userData.rodas)Qe.rotation.x-=ee*(1-He)*10;if(Re>=1)return we(`\u{1F4F0} DIA ${M.nivel}<small>${M.meta} jornais pra carregar</small>`,3500),!1})}function D(P){if(!M.prontoAnim){_n("parado");return}if(M.fase==="moto"&&ae){ae.M.ativo||ae.entra();let tt=performance.now();M.piloto&&tt>M.piloto&&Be(!1);let Ct=ye.w||ye.a||ye.s||ye.d||Le.w||Le.a||Le.s||Le.d,Ve={w:ye.w||Le.w,a:ye.a||Le.a,s:ye.s||Le.s,d:ye.d||Le.d,acao:ct,piloto:!!M.piloto&&!Ct&&tt-Ie>1500};ct=!1,M.fim?(t.pos.copy(ae.M.pos),ae.M.v=Math.max(0,ae.M.v-8*P)):ae.mover(P,Ve);return}M.t+=P,(t.pos.x<p-.3||t.pos.x>x+.3||t.pos.z<L-.3||t.pos.z>I+.3)&&(t.pos.x=oi(t.pos.x),t.pos.z=Ns(t.pos.z),t.pos.y=.16);let z=0,Z=0,ee=performance.now();M.piloto&&ee>M.piloto&&Be(!1);let Re=ye.w||ye.a||ye.s||ye.d||Le.w||Le.a||Le.s||Le.d;if(M.piloto&&!Re&&ee-Ie>1500){let tt=M.carregando?E:M.chao[0]?M.chao[0].position:b,Ct=tt.x-t.pos.x,Ve=tt.z-t.pos.z,Vt=Math.hypot(Ct,Ve);M.estado==="livre"&&!M.fim&&((M.carregando?Bi():M.chao[0]?Vt<1.1:is()&&Vt<.9)&&G()+(M.chao.length?1:0)+(M.carregando?1:0)>0?ct=!0:Vt>.15&&(z=Ct/Vt,Z=Ve/Vt))}else z=(ye.d||Le.d)-(ye.a||Le.a),Z=(ye.s||Le.s)-(ye.w||Le.w);ct&&(ct=!1,jn());let He=Math.hypot(z,Z);if((M.estado==="livre"||M.estado==="pular")&&He>.01&&!M.fim){z/=He,Z/=He;let tt=ye.shift||Le.shift||M.piloto&&!Re,Ct=(M.carregando?tt?2.7:1.7:tt?3.6:1.9)*(ee<M.boost?1.3:1);t.pos.x=oi(t.pos.x+z*Ct*P),t.pos.z=Ns(t.pos.z+Z*Ct*P),V(t.pos),t.pos.y=Math.abs(t.pos.x-f)<4?.02:.16,t.yawAlvo=Math.atan2(z,Z),M.estado==="livre"&&(M.carregando?_n("correndo_com_caixa",.2,Ct/2.7):tt?_n("correndo",.2,Ct/2.9):_n("andar",.25,Ct/(t.passo||1.5)))}else M.estado==="livre"&&_n(M.carregando?"carregando_caixa":"parado",.25,1);if(t.yawAlvo!=null){let tt=t.yawAlvo-t.yaw;tt=Math.atan2(Math.sin(tt),Math.cos(tt)),t.yaw+=tt*Math.min(1,P*12)}if(M.estado==="pegar"){if(M.t>.62&&!M.carregando){if(M.doChao){let tt=M.chao.indexOf(M.doChao);tt>=0&&M.chao.splice(tt,1),M.carregando=M.doChao}else M.carregando=ke();A(),ot()}M.t>1.05&&(M.estado="livre",M.doChao=null)}else if(M.estado==="jogar"){if(M.t>.62&&M.carregando){let tt=M.carregando;M.carregando=null,te(),M.voando+=Y,M.voos.push({obj:tt,de:tt.position.clone(),para:st(new w).add(zt.set((Math.random()-.5)*.6,0,-.4)),t:0,dur:.6,h:1.2,gira:!0,fim:Ct=>{Q(Ct),M.voando-=Y,sr(Y),ce("\u{1F4F0} +"+Y,"#fde68a")}})}M.t>1.15&&(M.estado="livre")}else M.estado==="pular"?M.t>.85&&(M.estado="livre"):M.estado==="tropeco"?(M.t<.9&&(t.pos.x=oi(t.pos.x+Math.sin(t.yaw)*1.2*P),t.pos.z=Ns(t.pos.z+Math.cos(t.yaw)*1.2*P)),M.t>2.3&&(M.estado="livre")):M.estado==="comemora"&&M.t>2.9&&(M.estado="livre")}let N={};t.obj.traverse(P=>{P.isBone&&/LeftHand$/.test(P.name)&&(N.e=P),P.isBone&&/RightHand$/.test(P.name)&&(N.d=P)}),i.anima(P=>{if(M.carregando&&t.estado!=="andar"&&rs(),je&&(je.visible=!t.caminhao),M.carregando&&N.e&&N.d){N.e.getWorldPosition(zt),N.d.getWorldPosition(Kn);let z=M.carregando;z.position.copy(zt).add(Kn).multiplyScalar(.5),z.position.x+=Math.sin(t.yaw)*.06,z.position.z+=Math.cos(t.yaw)*.06,z.position.y+=.02,z.rotation.set(0,t.yaw,0)}for(let z=M.voos.length-1;z>=0;z--){let Z=M.voos[z];if(Z.t+=P,Z.t<0)continue;Z.obj.visible=!0;let ee=Math.min(1,Z.t/Z.dur);Z.obj.position.lerpVectors(Z.de,Z.para,ee),Z.obj.position.y+=Math.sin(Math.PI*ee)*Z.h,Z.gira&&(Z.obj.rotation.x+=P*7,Z.obj.rotation.y+=P*3),ee>=1&&(M.voos.splice(z,1),Z.fim&&Z.fim(Z.obj))}return!0});function F(P){if(!P||P.tipo!=="presente")return;let z=K(P);setTimeout(()=>{if(M.fase==="moto"&&ae&&ae.presente(P,z)||P.evento||M.fim)return;let Z=Math.min(z,G());if(Z<=0)return;let ee=Math.min(8,Math.ceil(Z/Y)),Re=Z;for(let He=0;He<ee;He++){let Qe=He===ee-1?Re:Math.floor(Z/ee);Re-=Qe,Gr(He*.2,Qe)}Ue(),ce("\u{1F381} "+(P.nome||"").slice(0,16)+" +"+Z+" \u{1F4F0}","#fde68a")},1600)}function q(P){M.boost=performance.now()+4500,ce("\u{1F4AA} "+(P&&P.nome||"").slice(0,16),"#86efac")}function re(P,z){if(M.fase==="moto"&&ae&&ae.M.ativo)return ae.camera(P,z);let Z=k+(t.pos.x-k)*.75;return P.set(Z,t.pos.y+5.4,t.pos.z+8.6),z.set(Z-.3,.9,t.pos.z-3.4),[P,z]}let $=(P,z)=>M.fase==="jornal"&&P>f-10.5&&P<f+10.5&&z>L-8&&z<I+4;return Pe(),ot(),be(),ae=Xg(i,{J:M,anim:_n,pop:ce,aviso:we,placar:be,ruido:U,guarda:se,fimEntregas:()=>os()}),t.pos.set((p+x)/2,.16,b.z-2),t.yaw=0,t.yawAlvo=0,setTimeout(()=>we(`\u{1F4F0} DIA ${M.nivel}<small>carregar o caminh\xE3o do jornal</small>`,4e3),1500),d.get("piloto")==="1"&&setTimeout(()=>Be(!0),2500),{mover:D,camera:re,presente:F,torcida:q,controleRemoto:gt,piloto:Be,naArea:$,estado:M,RUA:f,AZ0:L,AZ1:I,AX0:p,AX1:x,irPara:C,moto:()=>ae,tropecar:()=>ir("teste"),ajuda:P=>F({tipo:"presente",nome:"teste",valor:P,gift:"Rose"}),atrapalha:()=>F({tipo:"presente",nome:"teste",gift:"GG"}),zera:()=>{M.nivel=1,M.feitos=0,M.meta=W(1),se(),Ye(),ot(),be()}}}var cn=36,gi=20,wt=cn+gi,sn=4,Ur=4,Qi=gi/2,mi=Qi-Ur,Gt=i=>(i-sn/2)*wt,Af=1984;function Ze(){return Af=Af*16807%2147483647,(Af-1)/2147483646}var qn=i=>i[Math.floor(Ze()*i.length)],Bt=(i,e)=>i+Ze()*(e-i);function es(i,e,t,n=!0){let s=i*e<=65536?2:1,r=document.createElement("canvas");r.width=i*s,r.height=e*s;let o=r.getContext("2d");o.scale(s,s),t(o,i,e);let a=new bn(r);return a.colorSpace=Pt,n&&(a.wrapS=a.wrapT=Vi),a.anisotropy=8,a}function Ho(i,e,t,n,s=900){for(let r=0;r<s;r++)i.fillStyle=`rgba(${Ze()<.5?"0,0,0":"255,255,255"},${Ze()*n})`,i.fillRect(Ze()*e,Ze()*t,Bt(1,3),Bt(1,3))}function jg(i,e,t,n,s){i.fillStyle=s,i.fillRect(0,0,e,t);let r=6,o=16;for(let a=0,c=0;a<t;a+=r,c++)for(let l=c%2*-o/2;l<e;l+=o){let u=Bt(-14,14);i.fillStyle=If(n,u),i.fillRect(l+1,a+1,o-1.5,r-1.5)}}function If(i,e){let t=new Xe(i);return t.offsetHSL(0,0,e/255),"#"+t.getHexString()}var Cf=["#8a3b2a","#7a4a36","#9b5a3c","#6b3a2e","#a0705a","#5e4a42","#8c6046"];function Zg(i,e,t){return es(128,128,(n,s,r)=>{jg(n,s,r,i,"#5a5048");let o=34,a=26,c=60,l=74;n.fillStyle=e,n.fillRect(o-6,a-8,c+12,8),n.fillStyle=If(e,-30),n.fillRect(o-5,a+l,c+10,7),n.fillStyle="#e9e2cf",n.fillRect(o,a,c,l);let u=t?"#f2c66b":qn(["#24303f","#2c3a4a","#1f2833","#34404d"]);n.fillStyle=u,n.fillRect(o+4,a+4,c-8,l/2-6),n.fillRect(o+4,a+l/2+2,c-8,l/2-6),!t&&Ze()<.5&&(n.fillStyle=qn(["#c9b48a","#a9c2c9","#d8a07a","#9c8f7a"]),n.fillRect(o+4,a+4,c-8,Bt(10,30))),n.fillStyle="rgba(255,255,255,.18)",n.fillRect(o+8,a+8,8,l/2-14),Ho(n,s,r,.12,500)})}var CE=[["DELI","#c0392b"],["PIZZA","#1e7a3a"],["BARBER","#2054a8"],["LAUNDRY","#6a3d9a"],["RECORDS","#d35400"],["BODEGA","#b8860b"],["SHOES","#7f1d1d"],["DINER","#0f766e"],["GROCERY","#9a3412"],["ARCADE","#7c3aed"],["VIDEO","#be185d"],["DONUTS","#c2410c"]];function IE(i,e){return es(256,128,(t,n,s)=>{jg(t,n,s,qn(Cf),"#4e463f"),t.fillStyle="#1b1b1b",t.fillRect(10,30,236,98),t.fillStyle=e,t.fillRect(6,4,244,28),t.fillStyle="#fff6d8",t.font="bold 22px Impact, Arial Black, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText(i,128,19);for(let r=0;r<16;r++)t.fillStyle=r%2?"#f5f0e6":e,t.fillRect(8+r*15,32,15,12);t.fillStyle=Ze()<.5?"#3a4a55":"#4b4030",t.fillRect(16,50,150,72),t.fillStyle="rgba(255,220,150,.55)",t.fillRect(16,50,150,72),t.fillStyle="#d9d0b8",t.fillRect(16,84,150,3);for(let r=0;r<6;r++)t.fillStyle=qn(["#e74c3c","#f1c40f","#2ecc71","#3498db","#ecf0f1"]),t.fillRect(Bt(22,150),Bt(92,112),10,12);t.fillStyle="#2b2018",t.fillRect(180,50,52,78),t.fillStyle="#41505c",t.fillRect(186,56,40,34),Ho(t,n,s,.1,600)})}function PE(){return es(128,128,(i,e,t)=>{i.fillStyle="#8b8f94",i.fillRect(0,0,e,t);for(let n=0;n<t;n+=6)i.fillStyle="#6f7378",i.fillRect(0,n,e,2);Ho(i,e,t,.2,700)})}var LE=["FRESH","DEF","BX84","KING","BOOM","JULIUS","CREW","RAD","WILD","BEAT","DOPE","TIO","FUNK","JAM","SUPER"];function DE(){return es(256,128,(i,e,t)=>{i.clearRect(0,0,e,t);let n=qn(LE),s=qn(["#ff3b6b","#22d3ee","#facc15","#a3e635","#fb923c","#c084fc","#f472b6"]),r=qn(["#ffffff","#fde047","#38bdf8","#f97316"]);i.save(),i.translate(128,66),i.rotate(Bt(-.12,.12)),i.font=`bold ${n.length>5?50:64}px Impact, Arial Black, sans-serif`,i.textAlign="center",i.textBaseline="middle",i.lineJoin="round",i.lineWidth=16,i.strokeStyle="#111",i.strokeText(n,4,5),i.lineWidth=9,i.strokeStyle=r,i.strokeText(n,0,0);let o=i.createLinearGradient(0,-30,0,30);o.addColorStop(0,s),o.addColorStop(1,If(s,-60)),i.fillStyle=o,i.fillText(n,0,0),i.restore();for(let a=0;a<7;a++)i.fillStyle=s,i.fillRect(Bt(40,210),Bt(80,96),3,Bt(8,30));for(let a=0;a<4;a++)i.fillStyle="#fff",i.beginPath(),i.arc(Bt(30,230),Bt(20,110),3,0,7),i.fill()},!1)}function NE(){return es(256,256,(i,e,t)=>{i.fillStyle="#3a3a3d",i.fillRect(0,0,e,t),Ho(i,e,t,.18,4e3);for(let n=0;n<6;n++){i.strokeStyle="rgba(20,20,20,.5)",i.lineWidth=1,i.beginPath();let s=Ze()*e,r=Ze()*t;i.moveTo(s,r);for(let o=0;o<6;o++)s+=Bt(-20,20),r+=Bt(-20,20),i.lineTo(s,r);i.stroke()}for(let n=0;n<5;n++)i.fillStyle="rgba(25,25,28,.6)",i.beginPath(),i.ellipse(Ze()*e,Ze()*t,Bt(8,30),Bt(5,15),Ze(),0,7),i.fill()})}function UE(){return es(128,128,(i,e,t)=>{i.fillStyle="#9d9a92",i.fillRect(0,0,e,t),Ho(i,e,t,.12,1500),i.strokeStyle="#7b7870",i.lineWidth=2,i.strokeRect(1,1,e-2,t-2),i.fillStyle="rgba(60,55,50,.25)",i.beginPath(),i.arc(Bt(20,100),Bt(20,100),Bt(3,9),0,7),i.fill()})}function Kg(){return es(64,64,(i,e,t)=>{i.clearRect(0,0,e,t),i.strokeStyle="#b9bec4",i.lineWidth=2,i.beginPath(),i.moveTo(0,0),i.lineTo(e,t),i.moveTo(e,0),i.lineTo(0,t),i.stroke()})}function FE(){return es(512,512,(i,e,t)=>{i.fillStyle="#4b5a4f",i.fillRect(0,0,e,t),Ho(i,e,t,.15,3e3),i.strokeStyle="#e8e2c8",i.lineWidth=5,i.strokeRect(30,30,e-60,t-60),i.beginPath(),i.moveTo(30,t/2),i.lineTo(e-30,t/2),i.stroke(),i.beginPath(),i.arc(e/2,t/2,50,0,7),i.stroke();for(let n of[30,t-30])i.strokeRect(e/2-60,n===30?30:t-170,120,140),i.beginPath(),i.arc(e/2,n===30?170:t-170,60,0,7),i.stroke()},!1)}function ii(){return es(64,64,(i,e,t)=>{let n=i.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.3,"rgba(255,255,255,.45)"),n.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=n,i.fillRect(0,0,e,t)},!1)}function Rf(i,e,t,n,s,r,o,a,c=0){let l=new ft(i,e,t),u=l.attributes.uv,h=l.attributes.normal;for(let d=0;d<u.count;d++){let f=Math.abs(h.getX(d)),p=Math.abs(h.getY(d)),x=1,m=1;p>.5?(x=i/n,m=t/n):f>.5?(x=t/n,m=e/s):(x=i/n,m=e/s),u.setXY(d,u.getX(d)*x,u.getY(d)*m)}return c&&l.rotateY(c),l.translate(r,o,a),l}function Lt(i,e,t,n,s,r,o=0){let a=new ft(i,e,t);return o&&a.rotateY(o),a.translate(n,s,r),a}function $i(i,e,t,n,s,r,o=8){let a=new $t(i,e,t,o);return a.translate(n,s,r),a}function OE(i){return i.map(e=>{let t=e.index?e.toNonIndexed():e;for(let n of Object.keys(t.attributes))["position","normal","uv"].includes(n)||t.deleteAttribute(n);return t})}function Mn(i,e,t){if(!i.length)return null;let n=new Se(Dr(OE(i)),e);return n.matrixAutoUpdate=!1,n.updateMatrix(),t.add(n),n}function Jg(i){let e={steam:[],lampHeads:[],semaforos:[]},t=ue=>new Vn(ue),n=es(4,512,(ue,de,fe)=>{let Ee=ue.createLinearGradient(0,0,0,fe);Ee.addColorStop(0,"#3a4f9a"),Ee.addColorStop(.45,"#9a78b8"),Ee.addColorStop(.72,"#f6a473"),Ee.addColorStop(.86,"#ffd08f"),Ee.addColorStop(1,"#ffe3b5"),ue.fillStyle=Ee,ue.fillRect(0,0,de,fe)},!1);i.background=n,i.fog=new Sa(15776658,32,120);let s=NE();s.repeat.set(60,60);let r=new Se(new fn(500,500),t({map:s}));r.rotation.x=-Math.PI/2,i.add(r);let o=[];for(let ue=0;ue<9;ue++)o.push(t({map:Zg(qn(Cf),qn(["#d8cfb8","#c9c2b0","#e6dcc6","#8d8577"]),!1)}));let a=[];for(let ue=0;ue<3;ue++)a.push(t({map:Zg(qn(Cf),"#d8cfb8",!0),emissive:new Xe(5583633)}));let c=CE.map(([ue,de])=>t({map:IE(ue,de)}));c.forEach(ue=>ue.userData.geos=[]),o.concat(a).forEach(ue=>{ue.userData.geos=[]});let l=t({map:PE()});l.userData.geos=[];let u=[],h=[],d=[],f=[],p=[],x=[],m=[],g=[],E=[],T=[],b=[],L=[],I=[],_=[],R=[],X=[],B=UE();B.repeat.set(1,1);let V=[];for(let ue=0;ue<10;ue++)V.push(new Vn({map:DE(),transparent:!0,alphaTest:.05,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));let k=V.map(()=>[]),y=[1,2],M=[];for(let ue=-2;ue<=sn+1;ue++)M.push(ue);for(let ue of M)for(let de of M){let fe=Gt(ue)+gi/2,Ee=Gt(de)+gi/2,Fe=fe+cn,We=Ee+cn,ke=(fe+Fe)/2,Q=(Ee+We)/2;x.push(Rf(cn+2*mi,.16,cn+2*mi,3*(cn+2*mi)/(cn+6),3*(cn+2*mi)/(cn+6),ke,.08,Q)),m.push(Lt(cn+2*mi+.2,.17,.25,ke,.085,Ee-mi-.05),Lt(cn+2*mi+.2,.17,.25,ke,.085,We+mi+.05),Lt(.25,.17,cn+2*mi+.2,fe-mi-.05,.085,Q),Lt(.25,.17,cn+2*mi+.2,Fe+mi+.05,.085,Q));let le=ue===y[0]&&de===y[1],me=ue<0||de<0||ue>=sn||de>=sn,Te=[{ax:"x",from:fe,to:Fe,fixed:Ee,out:-1},{ax:"x",from:fe,to:Fe,fixed:We,out:1},{ax:"z",from:Ee+12,to:We-12,fixed:fe,out:-1},{ax:"z",from:Ee+12,to:We-12,fixed:Fe,out:1}];for(let j of Te){if(le&&j.out===-1)continue;let Ge=j.from;for(;Ge<j.to-3;){let Oe=Math.min(Bt(6,10),j.to-Ge);j.to-Ge-Oe<4&&(Oe=j.to-Ge);let et=Math.floor(Bt(3,6)),it=3.2,ut=et*it+(Ze()<.3?1.5:0),G=12,ot=Ge+Oe/2,je=j.ax==="x"?0:Math.PI/2,pt=j.ax==="x"?ot:j.fixed-j.out*G/2,Pe=j.ax==="x"?j.fixed-j.out*G/2:ot,Ht=Me=>j.ax==="x"?Me:j.fixed+j.out*0,Ye=Ze()<.12,st=qn(Ye?a:o),U=Ze()<.42,A=U?ut-4:ut,te=U?4+A/2:ut/2,Ae=j.ax==="x"?Oe:G,ge=j.ax==="x"?G:Oe;st.userData.geos.push(Rf(Ae,A,ge,3,it,pt,te,Pe));let Ue=Me=>j.ax==="x"?[ot,j.fixed+j.out*Me]:[j.fixed+j.out*Me,ot];if(U){let Me=Ze()<.18?l:qn(c),ne=new ft(Oe,4,G),ie=ne.attributes.uv,be=ne.attributes.normal;for(let ce=0;ce<ie.count;ce++)(j.ax==="x"?Math.abs(be.getZ(ce)):Math.abs(be.getX(ce)))>.5?Me===l&&ie.setXY(ce,ie.getX(ce)*Oe/3,ie.getY(ce)*1.3):ie.setXY(ce,ie.getX(ce)*.05,.5+ie.getY(ce)*.05);ne.rotateY(je),ne.translate(pt,2,Pe),Me.userData.geos.push(ne);let[O,he]=Ue(.6);u.push(Lt(j.ax==="x"?Oe:1.2,.15,j.ax==="x"?1.2:Oe,O,3.8,he))}else if(!me&&Ze()<.8){let ne=Bt(-Oe/4,Oe/4);for(let O=0;O<5;O++){let he=1.15-O*.21,ce=.25*(O+1),De=j.ax==="x"?[ot+ne,j.fixed+j.out*he/2]:[j.fixed+j.out*he/2,ot+ne];f.push(Lt(j.ax==="x"?1.8:he,ce,j.ax==="x"?he:1.8,De[0],ce/2,De[1]))}let ie=j.ax==="x"?[ot+ne-1.8/2,j.fixed+j.out*.58]:[j.fixed+j.out*.58,ot+ne-1.8/2],be=j.ax==="x"?[ot+ne+1.8/2,j.fixed+j.out*.58]:[j.fixed+j.out*.58,ot+ne+1.8/2];for(let O of[ie,be])d.push(Lt(j.ax==="x"?.05:1.15,.05,j.ax==="x"?1.15:.05,O[0],1.6,O[1]),Lt(.05,1,.05,O[0],1.1,O[1]))}if(h.push(Lt(Ae+.5,.5,ge+.5,pt,ut+.25,Pe)),u.push(Lt(Ae-.2,.1,ge-.2,pt,ut+.52,Pe)),!me&&Ze()<.22){let Me=pt+Bt(-2,2),ne=Pe+Bt(-2,2),ie=ut+.5;p.push($i(1.3,1.3,2.4,Me,ie+2.6,ne,10));let be=new Ri(1.45,1,10);be.translate(Me,ie+4.3,ne),p.push(be);for(let[O,he]of[[-1,-1],[1,-1],[-1,1],[1,1]])p.push(Lt(.12,1.4,.12,Me+O*.9,ie+.7,ne+he*.9))}if(!me&&et>=3&&Ze()<.45){let Me=Math.min(Oe-1.5,4),ne=ot+Bt(-(Oe-Me)/2+.3,(Oe-Me)/2-.3);for(let ie=1;ie<et;ie++){let be=ie*it+(U?1:0)+.1,O=j.ax==="x"?[ne,j.fixed+j.out*.6]:[j.fixed+j.out*.6,ne];d.push(Lt(j.ax==="x"?Me:1.2,.07,j.ax==="x"?1.2:Me,O[0],be,O[1]));let he=j.ax==="x"?[ne,j.fixed+j.out*1.18]:[j.fixed+j.out*1.18,ne];d.push(Lt(j.ax==="x"?Me:.04,.04,j.ax==="x"?.04:Me,he[0],be+.9,he[1]));for(let ye=-1;ye<=1;ye++){let Le=j.ax==="x"?[ne+ye*Me/2,he[1]]:[he[0],ne+ye*Me/2];d.push(Lt(.04,.9,.04,Le[0],be+.45,Le[1]))}new ft(.5,.06,3.6).rotateX(Math.atan2(it,Me-.6)*0);let De=new ft(Me*.85,.06,.5);De.rotateZ((ie%2?1:-1)*Math.atan2(it,Me*.85)),j.ax==="z"&&De.rotateY(Math.PI/2);let we=j.ax==="x"?[ne,j.fixed+j.out*.85]:[j.fixed+j.out*.85,ne];De.translate(we[0],be-it/2,we[1]),ie>1&&d.push(De)}}if(!me&&!U&&Ze()<.35){let Me=Math.floor(Ze()*V.length),ne=new fn(Math.min(Oe-1,5),2.5),ie=j.ax==="x"?j.out>0?0:Math.PI:j.out>0?Math.PI/2:-Math.PI/2;ne.rotateY(ie);let be=j.ax==="x"?[ot+Bt(-Oe/5,Oe/5),j.fixed+j.out*.03]:[j.fixed+j.out*.03,ot+Bt(-Oe/5,Oe/5)];ne.translate(be[0],1.7,be[1]),k[Me].push(ne)}Ge+=Oe}}if(le){let j=new Se(new fn(cn-2,cn/2+6),t({map:FE()}));j.rotation.x=-Math.PI/2,j.position.set(ke,.17,Ee+(cn/2+6)/2+.5),i.add(j);let Ge=Kg();Ge.repeat.set(30,4);let Oe=new Vn({map:Ge,transparent:!0,alphaTest:.3,side:Kt}),et=cn-1,it=4;for(let[G,ot,je,pt]of[[et,ke,Ee+.5,0],[et/2+6,fe+.5,Ee+(et/2+6)/2,Math.PI/2],[et/2+6,Fe-.5,Ee+(et/2+6)/2,Math.PI/2]]){let Pe=new fn(G,it);Pe.rotateY(pt),Pe.translate(ot,it/2+.16,je),R.push(Pe)}for(let G=0;G<=12;G++)X.push($i(.05,.05,4.2,fe+.5+G*(et/12),2.1,Ee+.5));for(let G of[Ee+3,Ee+cn/2+4]){X.push($i(.1,.1,3.6,ke,1.8,G+(G===Ee+3?-1:1))),b.push(Lt(1.8,1.1,.08,ke,3.6,G));let ot=new vs(.25,.025,6,14);ot.rotateX(Math.PI/2),ot.translate(ke,3.15,G+(G===Ee+3?.35:-.35)),T.push(ot)}let ut=Rf(cn-4,4.5,.4,3,3.2,ke,2.25,Ee+cn/2+7);o[0].userData.geos.push(ut);for(let G=0;G<4;G++){let ot=new fn(6.5,3.2);ot.rotateY(Math.PI),ot.translate(fe+5+G*8.5,2.2,Ee+cn/2+6.78),k[G*3%k.length].push(ot)}}}let Y=Gt(-2)-wt/2,W=Gt(sn+2)+wt/2;for(let ue=-2;ue<=sn+2;ue++){let de=Gt(ue);for(let fe=Y;fe<W;fe+=5)M.concat([sn+2]).some(Fe=>Math.abs(fe+1.5-Gt(Fe))<gi/2+1)||(g.push(Lt(.14,.02,3,de-.12,.015,fe+1.5),Lt(.14,.02,3,de+.12,.015,fe+1.5)),g.push(Lt(3,.02,.14,fe+1.5,.015,de-.12),Lt(3,.02,.14,fe+1.5,.015,de+.12)))}for(let ue=0;ue<=sn;ue++)for(let de=0;de<=sn;de++){let fe=Gt(ue),Ee=Gt(de);for(let le=-3;le<=3;le++){let me=Qi-1.8;E.push(Lt(.5,.02,2,fe+le*1.05,.016,Ee-me),Lt(.5,.02,2,fe+le*1.05,.016,Ee+me)),E.push(Lt(2,.02,.5,fe-me,.016,Ee+le*1.05),Lt(2,.02,.5,fe+me,.016,Ee+le*1.05))}for(let[le,me]of[[1,1],[-1,-1]]){let Te=fe+le*(Ur+.3),j=Ee+me*(gi/2+1.2);I.push($i(.09,.12,6.5,Te,3.25,j,6),Lt(1.6,.08,.08,Te-le*.8,6.4,j));let Ge=Lt(.6,.2,.35,Te-le*1.5,6.3,j);_.push(Ge),e.lampHeads.push(new w(Te-le*1.5,6.15,j))}for(let[le,me,Te]of[[-1,-1,0],[1,1,1]]){let j=fe+le*(Ur+.3),Ge=Ee+me*(Ur+.3);I.push($i(.07,.07,3.4,j,1.7,Ge,6)),I.push(Lt(.38,1.05,.32,j,3.6,Ge)),e.semaforos.push({x:j,z:Ge,axis:Te,face:Te?[0,-me]:[-le,0]})}let Fe=fe+(Ur+.3),We=Ee-gi/2-6;T.push($i(.17,.2,.7,Fe,.5,We,8),$i(.12,.12,.2,Fe,.95,We,8),Lt(.5,.1,.1,Fe,.65,We));let ke=fe-(Qi-.5),Q=Ee+gi/2+7;b.push($i(.32,.28,.95,ke,.64,Q,10),$i(.35,.35,.08,ke,1.14,Q,10)),(ue+de)%2===0&&L.push(Lt(.55,1.1,.5,fe+(Qi-.45),.7,Ee+gi/2+4),$i(.28,.28,.55,fe+(Qi-.45),1.25,Ee+gi/2+4)),e.steam.push(new w(fe+Bt(-2,2),.1,Ee+Bt(-2,2)))}Mn(x,t({map:B}),i),Mn(m,t({color:8815484}),i),Mn(g,t({color:14266938}),i),Mn(E,t({color:14276300}),i);for(let ue of o.concat(a,c,[l]))Mn(ue.userData.geos,ue,i);if(Mn(h,t({color:5983298}),i),Mn(u,t({color:3880757}),i),Mn(d,t({color:1907999}),i),Mn(f,t({color:7230534}),i),Mn(p,t({color:7031603}),i),Mn(T,t({color:11740702}),i),Mn(b,t({color:8159622}),i),Mn(L,t({color:2051724}),i),Mn(I,t({color:3095091}),i),Mn(_,new xt({color:16765834}),i),Mn(X,t({color:5922659}),i),R.length){let ue=Kg();ue.repeat.set(24,4),Mn(R,new Vn({map:ue,transparent:!0,alphaTest:.3,side:Kt}),i)}V.forEach((ue,de)=>Mn(k[de],ue,i));let H=ii(),oe=new Ot().setFromPoints(e.lampHeads),K=new _s(oe,new ki({map:H,color:16760944,size:3,sizeAttenuation:!0,transparent:!0,depthWrite:!1,blending:Ii,opacity:.55,fog:!0}));K.matrixAutoUpdate=!1,i.add(K);let se=new an(.1,8,6),ae=e.semaforos.length*3,Ne=new In(se,new xt({color:16777215}),ae),_e=new rt;e.semaforos.forEach((ue,de)=>{for(let fe=0;fe<3;fe++)_e.makeTranslation(ue.x+(ue.axis,0),3.95-fe*.33,ue.z),Ne.setMatrixAt(de*3+fe,_e.multiply(new rt().makeScale(2.1,1,2.1)))}),i.add(Ne);let J=[new Xe(3805200),new Xe(3813392),new Xe(1063448)],xe=[new Xe(16724e3),new Xe(16760864),new Xe(3211104)],ve=-1;return e.atualizaSemaforos=ue=>{let de=ue%20,fe=de<8?0:de<10?1:de<18?2:3;fe!==ve&&(ve=fe,e.semaforos.forEach((Ee,Fe)=>{let We=Ee.axis===0&&fe===0||Ee.axis===1&&fe===2,ke=Ee.axis===0&&fe===1||Ee.axis===1&&fe===3,Q=We?2:ke?1:0;for(let le=0;le<3;le++)Ne.setColorAt(Fe*3+le,le===Q?xe[le]:J[le])}),Ne.instanceColor.needsUpdate=!0)},e.atualizaSemaforos(0),e}function $g(i,e){let t=[],n=new ft(4.6,.7,1.9);n.translate(0,.65,0);let s=new ft(2.5,.6,1.75);s.translate(-.25,1.3,0);let r=new ft(2.3,.45,1.8);r.translate(-.25,1.3,0);let o=Dr([Lt(.15,.25,1.95,2.33,.45,0),Lt(.15,.25,1.95,-2.33,.45,0)]),a=new $t(.36,.36,.28,10);a.rotateX(Math.PI/2);let c=Dr([[1.45,.9],[1.45,-.9],[-1.45,.9],[-1.45,-.9]].map(([E,T])=>a.clone().translate(E,.36,T))),l=Dr([Lt(.06,.16,.4,2.31,.75,.65),Lt(.06,.16,.4,2.31,.75,-.65)]),u=(E,T)=>{let b=new In(E,T,e);return b.instanceMatrix.setUsage(sc),i.add(b),t.push(b),b},h=u(n,new Vn({color:16777215}));u(s,new Vn({color:16777215})),u(r,new Vn({color:1845043})),u(o,new Vn({color:13225168})),u(c,new Vn({color:1381653})),u(l,new xt({color:16773568}));let d=[8007199,9071931,3100495,5972787,14207909,3955322,7356948,10234410,2973246,11570519,4605514,2046559];for(let E=0;E<e;E++){let T=new Xe(qn(d));t[0].setColorAt(E,T),t[1].setColorAt(E,E%3===0?new Xe(15262416):T)}t[0].instanceColor.needsUpdate=!0,t[1].instanceColor.needsUpdate=!0;let f=new rt,p=new dt,x=new w(1,1,1),m=new w(0,1,0),g=new w;return{set(E,T,b,L){p.setFromAxisAngle(m,L),f.compose(g.set(T,0,b),p,x);for(let I of t)I.setMatrixAt(E,f)},commit(){for(let E of t)E.instanceMatrix.needsUpdate=!0}}}var Fi=new URLSearchParams(location.search),Bf={};try{Bf=JSON.parse(localStorage.getItem("tioJulius")||"{}")}catch{}var jt={usuario:(Fi.get("user")||Bf.usuario||"").replace(/^@/,""),voz:Fi.get("voz")||Bf.voz||"",auto:Fi.get("auto")==="1",demo:Fi.get("demo")==="1",jogo:Fi.get("jogo")==="1"},vt=null;jt.jogo&&document.documentElement.classList.add("modo-jogo");var Un=new Fu({antialias:!0,powerPreference:"high-performance"}),$s=1;Un.setPixelRatio($s);var Zu=document.getElementById("palco"),Sn=0,Nn=0;function M0(){Nn=innerHeight,Sn=Math.round(Nn*9/16),Sn>innerWidth&&(Sn=innerWidth,Nn=Math.round(Sn*16/9)),Zu.style.width=Sn+"px",Zu.style.height=Nn+"px",Zu.style.setProperty("--u",Sn/100+"px")}M0();Un.setSize(Sn,Nn);Un.outputColorSpace=Pt;Un.toneMapping=Ka;Un.toneMappingExposure=1.12;document.getElementById("cena").appendChild(Un.domElement);var nt=new xr,nn=new un(58,9/16,.1,130);addEventListener("resize",()=>{M0(),Un.setSize(Sn,Nn),si=0});nt.add(new Ga(16770760,6247778,1.75));var S0=new Ys(16761482,2.6);S0.position.set(-60,45,-30);nt.add(S0);var _c=new Ys(16773600,1);nt.add(_c);nt.add(_c.target);{let i=new Uo(Un);nt.environment=i.fromScene(new Vu,.04).texture,nt.environmentIntensity=.3,i.dispose()}var Hf=Jg(nt),E0=6.6,hc=4.9,Jf=[[1,0],[-1,0],[0,1],[0,-1]];function dh(i,e,t){return{i:e,j:t,d:[1,0],pts:[],off:i}}function yi(i,e=!0){let t=Jf.filter(([x,m])=>{let g=i.i+x,E=i.j+m;return!(g<0||E<0||g>sn||E>sn||e&&x===-i.d[0]&&m===-i.d[1])}),n=t.find(x=>x[0]===i.d[0]&&x[1]===i.d[1]);(!n||Ze()<.45)&&(n=t[Math.floor(Ze()*t.length)]);let s=i.d,r=i.off,o=Math.abs(r),a=new Ce(Gt(i.i),Gt(i.j)),c=new Ce(n[0],n[1]),l=new Ce(-c.y,c.x),u=new Ce(-s[1],s[0]),h=new Ce(s[0],s[1]),d=s[0]===-n[1]&&s[1]===n[0],f=n[0]===-s[1]&&n[1]===s[0];i.pts.length&&(r>0&&d||r<0&&f)&&i.pts.push(a.clone().addScaledVector(u,r).addScaledVector(h,o)),i.pts.push(a.clone().addScaledVector(l,r).addScaledVector(c,o)),i.i+=n[0],i.j+=n[1],i.d=n;let p=new Ce(Gt(i.i),Gt(i.j));i.pts.push(p.clone().addScaledVector(l,r).addScaledVector(c,-o))}var v={obj:null,mixer:null,acts:{},pos:new w,yaw:0,speed:0,walker:dh(E0,1,1),estado:"andar",fimDanca:0,cabeca:null,falando:!1,topo:1.9},Pc=!1;new ni().load(window.MODELO||"models/tio.glb",i=>{let e=i.scene;v.malhas=[],e.traverse(h=>{h.isMesh&&(h.frustumCulled=!1,v.malhas.push(h),h.material&&(h.material.metalness=0,h.material.roughness=.72)),h.isBone&&/Head$/.test(h.name)&&(v.cabeca=h),h.isBone&&/Spine2$/.test(h.name)&&(v.peito=h),h.isBone&&/(Spine2|Spine1|Spine|Hips|LeftUpLeg|RightUpLeg|LeftLeg|RightLeg|LeftArm|RightArm)$/.test(h.name)&&(v.ossosMancha=v.ossosMancha||[]).push(h)});try{let h=v.malhas.find(d=>d.isSkinnedMesh);v.boca=h&&Wg(h)}catch(h){console.warn("boca: "+h.message)}e.updateMatrixWorld(!0);let t=new Jt().setFromObject(e,!0),s=1.78/(t.max.y-t.min.y),r=new yt;e.scale.multiplyScalar(s),e.position.y=-t.min.y*s,r.add(e),nt.add(r),v.obj=r,v.mixer=new Ci(e);let o=1;e.traverse(h=>{h.name==="Armature"&&(o=h.scale.x)});for(let h of i.animations){if(/^(andar|virar|cambalhota|saltando|levantando|cancan|silly|salsa|maraschino)/.test(h.name)){for(let f of h.tracks)if(/Hips\.position$/.test(f.name)){let p=f.values,x=p.length;h.name==="andar"&&(v.passo=Math.abs(p[x-2]-p[1])*o*s/h.duration);for(let m=0;m<x;m+=3)p[m]=p[0],p[m+1]=p[1]}}if(h.name==="debatendo"){let f=i.animations.find(p=>p.name==="bravo")?.tracks.find(p=>/Hips\.position$/.test(p.name));for(let p of h.tracks)if(/Hips\.position$/.test(p.name)){let x=p.values,m=f?f.values:x;for(let g=0;g<x.length;g+=3)x[g]=m[0],x[g+1]=m[1],x[g+2]=m[2]}}let d=v.mixer.clipAction(h);v.acts[h.name]=d,(fh[h.name]?.once||/^(saltando|levantando)$/.test(h.name))&&(d.setLoop(Ks,1),d.clampWhenFinished=!0)}v.clips=i.animations;let a=null;e.traverse(h=>{h.isBone&&/Hips$/.test(h.name)&&(a=h)});{let h=[[/(Left|Right)ToeBase$/,0],[/(Left|Right)Foot$/,0],[/(Left|Right)Leg$/,.06],[/(Left|Right)Hand$/,.03],[/Head$/,.13],[/Spine2$/,.11],[/Hips$/,.1]];v.ossosChao=[],e.traverse(x=>{if(!x.isBone)return;let m=h.find(([g])=>g.test(x.name));m&&v.ossosChao.push({o:x,f:m[1],pe:m[1]===0})});let d=v.acts.bravo||v.acts.andar;d&&(d.reset().play(),v.mixer.update(.1),r.updateMatrixWorld(!0));let f=new w,p=9;for(let x of v.ossosChao)x.pe&&(p=Math.min(p,r.worldToLocal(x.o.getWorldPosition(f)).y));v.peChao=p<9?p:0,d&&(d.stop(),v.mixer.update(0));for(let x of v.ossosChao)x.pe&&(x.f=v.peChao-.01)}if(v.acts.sentar&&a){v.acts.sentar.reset().play(),v.mixer.update(1.2),r.updateMatrixWorld(!0);let h=r.worldToLocal(a.getWorldPosition(new w));v.acts.sentar.stop(),v.mixer.update(0);let d=Math.max(.25,h.y-.13);Is=$f(d),Is.position.set(h.x,d/2,h.z-.06),Is.visible=!1,r.add(Is),console.log("altura do caixote",d.toFixed(2))}{r.updateMatrixWorld(!0);let h=new w,d=-9,f=9;for(let x of v.malhas){let m=x.geometry.attributes.position;for(let g=0;g<m.count;g+=3)h.fromBufferAttribute(m,g),x.boneTransform?x.boneTransform(g,h):x.applyBoneTransform&&x.applyBoneTransform(g,h),h.applyMatrix4(x.matrixWorld),r.worldToLocal(h),h.y>1.22&&h.y<1.42&&Math.abs(h.x)<.12&&(d=Math.max(d,h.z),f=Math.min(f,h.z))}v.peitoZ=d>-9?d:.18,console.log("frente do peito",d.toFixed(3),"costas",f.toFixed(3));let p=new Map;for(let x of v.malhas){let m=x.geometry.attributes.position;for(let g=0;g<m.count;g+=2){if(h.fromBufferAttribute(m,g),x.boneTransform?x.boneTransform(g,h):x.applyBoneTransform&&x.applyBoneTransform(g,h),h.applyMatrix4(x.matrixWorld),r.worldToLocal(h),h.y<.5||h.y>1.47||Math.abs(h.x)>.3)continue;let E=Math.round(h.y/.05)+":"+Math.round(h.x/.04);(!p.has(E)||p.get(E)<h.z)&&p.set(E,h.z)}}if(v.frenteCorpo=p,v.cabeca){let x=null;for(let m of v.malhas){let g=m.geometry.attributes.position;for(let E=0;E<g.count;E+=3)h.fromBufferAttribute(g,E),m.boneTransform?m.boneTransform(E,h):m.applyBoneTransform&&m.applyBoneTransform(E,h),h.applyMatrix4(m.matrixWorld),(!x||h.y>x.y)&&(x=h.clone())}x&&(v.topoCabeca=v.cabeca.worldToLocal(x.clone()))}}console.log("velocidade dos p\xE9s",v.passo),v.acts.andar.play();let c=new Se(new Gn(.55,20),new xt({map:ii(),color:0,transparent:!0,opacity:.45,depthWrite:!1}));c.rotation.x=-Math.PI/2,c.position.y=.18,r.add(c),yi(v.walker,!1),yi(v.walker);let l=v.walker.pts.shift();v.pos.set(l.x,.16,l.y);let u=v.walker.pts[0];if(v.yaw=Math.atan2(u.x-l.x,u.y-l.y),Pc=!0,jt.jogo)try{vt=Yg({scene:nt,tio:v,trocar:Dt,nodePos:Gt,texturaJornal:O0,criaCaminhao:rp,batida:qo,ctxSom:lp,saida:()=>ri(),relata:rn,poeira:eh,qs:Fi,anima:lt}),window.__jogo=vt;for(let[h,d,f]of ph)Math.abs(d-vt.RUA)<6&&f>vt.AZ0-10&&f<vt.AZ1+14&&Ps.set(h,999,999,0)}catch(h){rn("modo jogo falhou: "+h.message)}{let[h,d]=C0("frente");Xo.copy(h),$u.copy(d)}document.getElementById("carregando").style.display="none"});var fh={danca:{dur:9},capoeira:{dur:6.9},flutuar:{dur:7.2},cambalhota:{dur:3.4,once:!0},alongar:{dur:8.6,once:!0},sentar:{dur:8.2,once:!0},bravo:{dur:7.8,once:!0}},Is=null;function $f(i){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d");t.fillStyle="#9a6b3f",t.fillRect(0,0,128,128);for(let s=0;s<4;s++)t.fillStyle=s%2?"#a87648":"#8f6038",t.fillRect(4,6+s*30,120,24);t.strokeStyle="rgba(60,35,15,.55)",t.lineWidth=3;for(let s=0;s<40;s++){t.beginPath();let r=Math.random()*128;t.moveTo(Math.random()*128,r),t.lineTo(Math.random()*128,r+Math.random()*3),t.stroke()}t.strokeStyle="#5a3a1e",t.lineWidth=8,t.strokeRect(4,4,120,120);let n=new bn(e);return n.colorSpace=Pt,new Se(new ft(.5,i,.44),new _t({map:n,roughness:.9}))}function Zo(i){let e=fh[i];if(!Pc||!e||v.estado==="evento")return;let t=i==="danca"?["danca1","danca2","robo"][Math.floor(Ze()*3)]:i;v.acts[t]&&(v.estado="acao",v.acaoAtual=i,v.restoAcao=e.dur,Dt(t,i==="sentar"?.6:.4),Is&&(Is.visible=i==="sentar"))}function BE(){Zo("danca")}function Dt(i,e=.4){let t=v.acts[i];if(t){for(let[n,s]of Object.entries(v.acts))n!==i&&(s.isRunning()?s.fadeOut(e):s.getEffectiveWeight()>0&&s.stop());t.reset().setEffectiveWeight(1).fadeIn(e).play()}}setInterval(()=>{if(!(!v.acts||v.estado!=="andar"||v.falando||jt.jogo))for(let[i,e]of Object.entries(v.acts))i==="andar"||i==="andar2"||(!e.isRunning()&&e.getEffectiveWeight()>0&&e.stop(),e.isRunning()&&e.getEffectiveWeight()<.01&&e.stop())},2e3);var bc=[],b0=14,Qg=[14039599,8362554,10251070,11053224,6988e3,11546720,14725184,3815994,4170651,15260864,11563200,14711338],e0=[[1,1,1],[1.25,1.18,1.1],[1.55,1.42,1.3],[1.8,1.62,1.45],[.85,.85,.85]];function HE(i,e,t){let n=document.createElement("canvas");n.width=i.width,n.height=i.height;let s=n.getContext("2d",{willReadFrequently:!0});s.drawImage(i,0,0);let r=s.getImageData(0,0,n.width,n.height),o=r.data,a=new Xe(e),c=a.r*255,l=a.g*255,u=a.b*255,h=0,d=0;for(let x=0;x<o.length;x+=16){let m=o[x],g=o[x+1],E=o[x+2];E>m+12&&E>g&&(h+=(m+g+E)/3,d++)}let f=d?h/d:60;for(let x=0;x<o.length;x+=4){let m=o[x],g=o[x+1],E=o[x+2];if(E>m+12&&E>g){let T=Math.min(1.6,(m+g+E)/3/f)*1.15;o[x]=Math.min(255,c*T),o[x+1]=Math.min(255,l*T),o[x+2]=Math.min(255,u*T)}else m>E+18&&m>=g&&(o[x]=Math.min(255,m*t[0]),o[x+1]=Math.min(255,g*t[1]),o[x+2]=Math.min(255,E*t[2]))}s.putImageData(r,0,0);let p=new bn(n);return p.colorSpace=Pt,p.flipY=!1,p}function zE(i){let e=ji(i);e.updateMatrixWorld(!0);let t=null;if(e.traverse(d=>{d.isBone&&/Head$/.test(d.name)&&(t=d)}),!t)return null;let n=t.getWorldPosition(new w),s=new w,r=-1e9,o=1e9,a=-1e9,c=[];if(e.traverse(d=>{if(!d.isSkinnedMesh)return;let f=d.geometry.attributes.position;for(let p=0;p<f.count;p+=2)s.fromBufferAttribute(f,p),d.applyBoneTransform(p,s),s.applyMatrix4(d.matrixWorld),s.y>n.y&&Math.abs(s.x-n.x)<n.y*.12&&(c.push(s.clone()),r=Math.max(r,s.y),o=Math.min(o,s.x),a=Math.max(a,s.x))}),!c.length)return null;let l=r-n.y,u=-1e9,h=1e9;for(let d of c)d.y>n.y+l*.3&&d.y<n.y+l*.75&&(u=Math.max(u,d.z),h=Math.min(h,d.z));return{head:t,neck:n.y,top:r,H:l,cx:(o+a)/2,w:a-o,front:u,back:h,cz:(u+h)/2,d:u-h,hx:n.x}}var t0=[2759184,4861466,1118481,9071162,13214298,10132122,6957588];function VE(i,e,t){let n=e.w/2,s=(I,_=.8)=>new _t({color:I,roughness:_,metalness:0}),r=new yt,o=I=>Math.floor(Ze()*I),a=t0[o(t0.length)],c=e.top,l=e.cx,u=e.cz,h=e.front,d=t%6,f=["cabelo","bone","chapeu","cabelo","black","careca"][d];if(f==="cabelo"||f==="black"){let I=n*(f==="black"?1.35:1.06),_=new Se(new an(I,14,10,0,Math.PI*2,0,Math.PI*(f==="black"?.62:.5)),s(a,.95));_.position.set(l,c-I*(f==="black"?.55:.62),u-e.d*.06),_.scale.set(1,f==="black"?1:.8,e.d/e.w*1.05),r.add(_)}else if(f==="bone"){let I=[12597547,2899536,2600544,15844367,16777215][o(5)],_=new Se(new an(n*1.08,14,8,0,Math.PI*2,0,Math.PI*.5),s(I));_.position.set(l,c-n*.7,u),_.scale.set(1,.75,e.d/e.w*1.08),r.add(_);let R=new Se(new $t(n*.75,n*.75,n*.08,16,1,!1,-Math.PI/2,Math.PI),s(I));R.position.set(l,c-n*.68,h-n*.15),R.scale.set(1,1,1.1),r.add(R)}else if(f==="chapeu"){let I=[3877402,2236962,12098138,5921370][o(4)],_=new Se(new $t(n*1.75,n*1.75,n*.07,20),s(I));_.position.set(l,c-n*.3,u),r.add(_);let R=new Se(new $t(n*.9,n*1.02,n*.85,18),s(I));R.position.set(l,c+n*.08,u),r.add(R);let X=new Se(new $t(n*1.03,n*1.03,n*.16,18),s(1118481));X.position.set(l,c-n*.2,u),r.add(X)}let p=[!0,!1,!0,!1,!1,!0][d]||Ze()<.25,x=["bigode","barba","","barba","bigode","cavanhaque"][d],m=e.neck+e.H*.55,g=e.neck+e.H*.36;if(p){let I=s(1118481,.4),_=n*.24;for(let X of[-1,1]){let B=new Se(new vs(_,_*.18,6,16),I);B.position.set(l+X*n*.38,m,h+n*.02),r.add(B)}let R=new Se(new ft(n*.25,_*.25,_*.25),I);R.position.set(l,m,h+n*.03),r.add(R);for(let X of[-1,1]){let B=new Se(new ft(_*.2,_*.2,e.d*.55),I);B.position.set(l+X*n*.78,m,h-e.d*.27),r.add(B)}}let E=Ze()<.3?10132122:a;if(x==="bigode"||x==="barba"){let I=new Se(new ft(n*.7,n*.13,n*.12),s(E,.95));I.position.set(l,g-n*.05,h-n*.04),r.add(I)}if(x==="barba"){let I=new Se(new an(n*.74,12,8,0,Math.PI*2,Math.PI*.55,Math.PI*.45),s(E,.95));I.position.set(l,g-n*.15,u+e.d*.1),I.scale.set(1.05,1.15,e.d/e.w*1.08),r.add(I)}if(x==="cavanhaque"){let I=new Se(new ft(n*.32,n*.42,n*.16),s(E,.95));I.position.set(l,g-n*.62,h-n*.1),r.add(I)}let T=null;i.traverse(I=>{I.isBone&&/Head$/.test(I.name)&&(T=I)});let b=i.scale.clone(),L=i.position.y;i.scale.set(1,1,1),i.position.y=0,i.updateMatrixWorld(!0),i.add(r),i.updateMatrixWorld(!0);for(let I of[...r.children])T&&T.attach(I);i.remove(r),i.scale.copy(b),i.position.y=L}function w0(){let i=v.walker,e=Math.max(0,Math.min(sn,i.i+Math.floor(Ze()*5)-2)),t=Math.max(0,Math.min(sn,i.j+Math.floor(Ze()*5)-2));return[e,t]}function Ku(i){let e=v.walker,t=Ze(),n,s,r,o;t<.7&&e.d?(n=e.i,s=e.j,r=[-e.d[0],-e.d[1]],o=Ze()<.5?-hc:hc,Xt.length>=3&&(o=hc)):([n,s]=w0(),r=Jf[Math.floor(Ze()*4)],o=Ze()<.5?-hc:hc),i.walker=dh(o,n,s),i.walker.d=r;let a=new Ce(Gt(n),Gt(s)),c=new Ce(r[0],r[1]),l=new Ce(-c.y,c.x),u=Math.abs(o),h=n+r[0],d=s+r[1];h<0||d<0||h>sn||d>sn?(yi(i.walker,!1),yi(i.walker)):(i.walker.pts.push(a.clone().addScaledVector(l,o).addScaledVector(c,u)),i.walker.i=h,i.walker.j=d,i.walker.pts.push(new Ce(Gt(h),Gt(d)).addScaledVector(l,o).addScaledVector(c,-u)),yi(i.walker));let f=i.walker.pts.shift();i.pos.set(f.x,.16,f.y);let p=i.walker.pts[0],x=Ze()*.7;i.pos.x+=(p.x-f.x)*x,i.pos.z+=(p.y-f.y)*x,i.yaw=Math.atan2(p.x-f.x,p.y-f.y)}new ni().load(window.MODELO_NPC||"models/npc.glb",i=>{let e=i.scene;e.updateMatrixWorld(!0);let t=new Jt().setFromObject(e,!0),n=t.max.y-t.min.y,s=1;e.traverse(f=>{f.name==="Armature"&&(s=f.scale.x)});let r=i.animations[0],o=1.5;for(let f of r.tracks)if(/Hips\.position$/.test(f.name)){let p=f.values,x=p.length;o=Math.abs(p[x-2]-p[1])*s/n/r.duration;for(let m=0;m<x;m+=3)p[m]=p[0],p[m+1]=p[1]}let a=null;e.traverse(f=>{f.isMesh&&(a=f.material)});let c=a.map.image,l=[];for(let f=0;f<10;f++)l.push(HE(c,Qg[f*5%Qg.length],e0[f%e0.length]));Cb={base:e,clip:r,srcMat:a,img:c,box:t,h0:n,passo:o};let u=new xt({map:ii(),color:0,transparent:!0,opacity:.35,depthWrite:!1}),h=new Gn(.45,16),d=zE(e);for(let f=0;f<b0;f++){let p=ji(e),x=1.6+Ze()*.3,m=x/n,g=.9+Ze()*.25,E=a.clone();if(E.map=l[f%l.length],E.metalness=0,E.roughness=.9,p.traverse(X=>{X.isMesh&&(X.material=E,X.frustumCulled=!1)}),p.scale.set(m*g,m,m*g),p.position.y=-t.min.y*m,d)try{VE(p,d,f)}catch(X){rn("enfeite falhou: "+X.message)}let T=new yt;T.add(p);let b=new Se(h,u);b.rotation.x=-Math.PI/2,b.position.y=.18,T.add(b),nt.add(T);let L=new Ci(p),I=L.clipAction(r);I.play(),I.time=Ze()*r.duration;let _=o*x*(.92+Ze()*.1),R={obj:T,mixer:L,act:I,vel:_,pos:new w,yaw:0,walker:null};Ku(R),bc.push(R)}});function kE(i){let e=Math.max(4,b0-Xt.length);for(let t=0;t<bc.length;t++){let n=bc[t];if(t>=e){n.obj.visible=!1;continue}let s=n.walker;for(;s.pts.length<4;)yi(s);let r=s.pts[0],o=r.x-n.pos.x,a=r.y-n.pos.z;Math.hypot(o,a)<.6&&s.pts.shift();let c=Math.atan2(o,a)-n.yaw;c=Math.atan2(Math.sin(c),Math.cos(c)),n.yaw+=Math.sign(c)*Math.min(Math.abs(c),2.4*i);let l=n.vel*(1-Math.min(.5,Math.abs(c)/2)),u=n.pos.x+Math.sin(n.yaw)*.9,h=n.pos.z+Math.cos(n.yaw)*.9;Math.hypot(u-v.pos.x,h-v.pos.z)<.75&&(l*=.2),n.pos.x+=Math.sin(n.yaw)*l*i,n.pos.z+=Math.cos(n.yaw)*l*i,n.act.timeScale=l/n.vel;let d=Math.hypot(n.pos.x-v.pos.x,n.pos.z-v.pos.z);d>55&&(Ku(n),Math.hypot(n.pos.x-nn.position.x,n.pos.z-nn.position.z)<12&&Ku(n));let f=d<60;(v.caminhao||v.cenaLivre)&&d<45||vt&&vt.naArea(n.pos.x,n.pos.z)?(f=!1,n.sumiu=!0):n.sumiu&&(n.sumiu=!1,Ku(n)),f&&Math.hypot(n.pos.x-nn.position.x,n.pos.z-nn.position.z)<1.8&&(f=!1),n.obj.visible=f,f&&(n.mixer.update(i),n.obj.position.copy(n.pos),n.obj.rotation.y=n.yaw)}}var Qf=9,ep=new Ot;ep.setAttribute("position",new Rt([0,0,.12,-.45,.12,-.05,0,0,-.18,0,0,.12,0,0,-.18,.45,.12,-.05],3));ep.computeVertexNormals();var yc=new In(ep,new xt({color:2762288,side:Kt}),Qf);yc.frustumCulled=!1;nt.add(yc);var xn={t:99,dur:14,o:new w,d:new w,offs:[]};for(let i=0;i<Qf;i++)xn.offs.push([(Ze()-.5)*6,(Ze()-.5)*2,(Ze()-.5)*6,Ze()*6]);var n0=new rt,i0=new dt,s0=new w,dc=new w,GE=new w(0,1,0);function WE(i){if(xn.t+=i,xn.t>xn.dur+10){xn.t=0;let t=Ze()*Math.PI*2;xn.d.set(Math.cos(t),0,Math.sin(t)),xn.o.copy(v.pos).addScaledVector(xn.d,-60),xn.o.y=14+Ze()*8}let e=Math.atan2(xn.d.x,xn.d.z);for(let t=0;t<Qf;t++){let n=xn.offs[t];dc.copy(xn.o).addScaledVector(xn.d,xn.t*9),dc.x+=n[0],dc.y+=n[1]+Math.sin(xn.t*1.5+n[3])*.5,dc.z+=n[2];let s=Math.sin(xn.t*14+n[3]);i0.setFromAxisAngle(GE,e),s0.set(1,s,1),n0.compose(dc,i0,s0),yc.setMatrixAt(t,n0)}yc.instanceMatrix.needsUpdate=!0,yc.visible=xn.t<xn.dur}var jo=30,T0=12,Ps=$g(nt,jo+T0),Hr=0,ph=[];for(let i=0;i<=sn&&Hr<jo;i++)for(let e=0;e<=sn&&Hr<jo;e++){if(Ze()<.4)continue;let t=Ze()<.5,n=Ze()<.5?1:-1,s=(Ze()-.5)*(wt-gi-14),r=Gt(i)+(t?wt/2+s:n*3.15),o=Gt(e)+(t?n*3.15:wt/2+s);Math.abs(r)>Gt(sn)||Math.abs(o)>Gt(sn)||(ph.push([Hr,r,o,t?0:Math.PI/2]),Ps.set(Hr++,r,o,t?0:Math.PI/2))}for(;Hr<jo;Hr++)Ps.set(Hr,999,999,0);var zf=[];for(let i=0;i<T0;i++){let e=dh(1.25,Math.floor(Ze()*(sn+1)),Math.floor(Ze()*(sn+1)));yi(e,!1),yi(e);let t=e.pts.shift();zf.push({w:e,x:t.x,z:t.y,yaw:0,v:7+Ze()*3})}var A0=3,Lc=Hf.steam.length*A0,ju=new Float32Array(Lc*3),Ju=new Float32Array(Lc*3),Vf=new Float32Array(Lc);for(let i=0;i<Lc;i++)Vf[i]=Ze()*4;var wc=new Ot;wc.setAttribute("position",new Zt(ju,3));wc.setAttribute("color",new Zt(Ju,3));var R0=new _s(wc,new ki({map:ii(),size:2.6,vertexColors:!0,transparent:!0,depthWrite:!1,blending:Ii,fog:!0}));R0.frustumCulled=!1;nt.add(R0);var XE=0,r0=null,Xo=new w(0,5,10),$u=new w,fc=new w,o0=new w,NT=new w,Yn=new w,Rs=new w,qE={atras:[-4.2,-1.2,2.4,2,1.6],lado:[1.2,-4.8,1.7,0,1.4],frente:[3.6,-.9,1.75,0,1.5],alto:[-7,-6,11,3,0],danca:[3.2,-2.2,1.5,0,1.1]};function sh(i){let e=((i.x-Gt(0))%wt+wt)%wt,t=((i.z-Gt(0))%wt+wt)%wt,n=Math.min(e,wt-e),s=Math.min(t,wt-t),r=Qi-.7;return n>r&&s>r&&(n-r<s-r?i.x+=(e<wt/2?-1:1)*(n-r):i.z+=(t<wt/2?-1:1)*(s-r)),i}function C0(i){if(vt&&v.estado!=="evento")return vt.camera(Yn,Rs);let e=v.planoEvento;if(e&&e.cam&&v.estado==="evento")return Yn.copy(e.cam),Rs.copy(e.olha),[Yn,Rs];if(e&&v.estado==="evento")return Yn.copy(e.base).addScaledVector(e.f,7.2).addScaledVector(e.r,.7),Yn.y+=2.3,Rs.copy(e.base).addScaledVector(e.r,-1.3).addScaledVector(e.f,-.4),Rs.y+=1.3,sh(Yn),[Yn,Rs];let t=qE[i],n=v.camYaw??v.yaw;fc.set(Math.sin(n),0,Math.cos(n)),o0.set(-fc.z,0,fc.x),Yn.copy(v.pos).addScaledVector(fc,t[0]).addScaledVector(o0,t[1]),Yn.y+=t[2],Rs.copy(v.pos).addScaledVector(fc,t[3]),Rs.y+=t[4],sh(Yn);let s=Math.hypot(Yn.x-v.pos.x,Yn.z-v.pos.z);return s<3.2&&i!=="frente"&&(Yn.y+=(3.2-s)*1.2),[Yn,Rs]}var wn=document.getElementById("balao"),YE=document.getElementById("b-foto"),ZE=document.getElementById("b-nome"),Fr=document.getElementById("b-perg"),Oi=document.getElementById("b-resp"),pc=new w,si=0,zo=0,a0=-1,c0=-1;function KE(){if(!v.obj||wn.style.display==="none")return;pc.copy(v.pos),pc.y+=2,pc.project(nn);let i=(pc.x*.5+.5)*Sn,e=(-pc.y*.5+.5)*Nn-18;si||(si=wn.offsetWidth,zo=wn.offsetHeight),i=Math.max(si/2+8,Math.min(Sn-si/2-8,i)),e=Math.max(zo+Nn*.07,Math.min(Nn*.6,e));let t=document.getElementById("cardapio");if(t&&t.offsetParent){let n=t.offsetTop+t.offsetHeight+8,s=t.offsetLeft-8;i+si/2>s&&e-zo<n&&(s-si>=8?i=s-si/2:e=Math.min(Nn*.6,n+zo))}(_i||v.balaoCanto)&&(i=si/2+6,e=zo+Nn*.095),i=Math.round(i-si/2),e=Math.round(e-zo),(i!==a0||e!==c0)&&(a0=i,c0=e,wn.style.transform=`translate(${i}px, ${e}px)`)}var ts=[],vc=!1,xi=new Audio,qe=null;xi.crossOrigin="anonymous";var I0=Math.max(.2,Math.min(5,parseFloat(Fi.get("volume")||"2.8"))),ku=null;function ri(){if(ku&&ku.context===qe)return ku;let i=qe.createDynamicsCompressor();return i.threshold.value=-3,i.knee.value=2,i.ratio.value=20,i.attack.value=.001,i.release.value=.12,i.connect(qe.destination),ku=i}var jE=-19;function P0(i){if(i.__g)return i.__g;let e=i.getChannelData(0),t=Math.max(1,Math.floor(i.sampleRate*.4)),n=0,s=0;for(let o=0;o+t<=e.length;o+=t){let a=0;for(let c=o;c<o+t;c+=4)a+=e[c]*e[c];a/=t/4,a>3e-5&&(n+=a,s++)}let r=s?10*Math.log10(n/s):-20;return i.__g=Math.min(4,Math.pow(10,(jE-r)/20))}var l0=!1,Mc=null,Gu=new Uint8Array(512);async function JE(){if(!l0)try{if(qe=qe||new(window.AudioContext||window.webkitAudioContext),qe.state!=="running")try{await Promise.race([qe.resume(),new Promise(n=>setTimeout(n,300))])}catch{}if(qe.state!=="running")return;l0=!0;let i=qe.createMediaElementSource(xi);Mc=qe.createAnalyser(),Mc.fftSize=512,i.connect(Mc);let e=qe.createGain();e.gain.value=I0;let t=qe.createDynamicsCompressor();t.threshold.value=-16,t.knee.value=6,t.ratio.value=5,t.attack.value=.003,t.release.value=.2,i.connect(e),e.connect(t),t.connect(ri())}catch(i){rn("amplificador falhou: "+i.message)}}var kf={garca:"sons/garca.mp3",peido:"sons/peido.mp3",freio:"sons/freio.mp3",patrao:"sons/patrao.mp3",passos:"sons/touro_passos.mp3",touroBravo:"sons/touro_bravo.mp3",mugido:"sons/touro_mugido.mp3",bizarro:"sons/touro_bizarro.mp3",grito:"sons/touro_grito.mp3",subindo:"sons/touro_subindo.mp3",caindo:"sons/touro_caindo.mp3",impacto:"sons/touro_impacto.mp3",survive:"sons/survive.mp3",briga:"sons/briga.mp3",surviveIntro:"sons/survive_intro.mp3"},Pf={},L0={};for(let[i,e]of Object.entries(kf))L0[i]=fetch(e).then(t=>t.arrayBuffer()).catch(()=>null);var Tc=!0,$o=!0,rh={};function Vr(i,e=.15){let t=rh[i];if(t){try{t.g.gain.setTargetAtTime(0,qe.currentTime,e/3),t.src.stop(qe.currentTime+e)}catch{}delete rh[i]}}async function qt(i,e=1){if($o){try{if(qe=qe||new(window.AudioContext||window.webkitAudioContext),qe.state!=="running")try{await Promise.race([qe.resume(),new Promise(t=>setTimeout(t,300))])}catch{}if(qe.state==="running"){if(!Pf[i]){let o=await L0[i];Pf[i]=qe.decodeAudioData(o?o.slice(0):await(await fetch(kf[i])).arrayBuffer())}let t=qe.createBufferSource();t.buffer=await Pf[i];let n=P0(t.buffer)*e,s=qe.createGain();s.gain.value=n,t.connect(s),s.connect(ri());let r=new Promise(o=>{t.onended=o,setTimeout(o,(t.buffer.duration+.5)*1e3)});return rh[i]={src:t,g:s,base:n},t.start(),r}}catch(t){rn("efeito "+i+" falhou: "+t.message)}try{let t=new Audio(kf[i]);return t.volume=Math.min(1,e),await t.play(),new Promise(n=>{t.onended=n,t.onerror=n,setTimeout(n,8e3)})}catch{}}}function qo(){if($o)try{qe=qe||new(window.AudioContext||window.webkitAudioContext);let i=qe.currentTime,e=qe.createBuffer(1,qe.sampleRate*.35,qe.sampleRate),t=e.getChannelData(0);for(let c=0;c<t.length;c++)t[c]=(Math.random()*2-1)*Math.pow(1-c/t.length,3);let n=qe.createBufferSource();n.buffer=e;let s=qe.createBiquadFilter();s.type="lowpass",s.frequency.value=700;let r=qe.createGain();r.gain.value=1.1,n.connect(s),s.connect(r),r.connect(ri()),n.start(i);let o=qe.createOscillator();o.type="sine",o.frequency.setValueAtTime(110,i),o.frequency.exponentialRampToValueAtTime(40,i+.3);let a=qe.createGain();a.gain.setValueAtTime(1.1,i),a.gain.exponentialRampToValueAtTime(.001,i+.35),o.connect(a),a.connect(ri()),o.start(i),o.stop(i+.4)}catch{}}function D0(i){!i||!$o||(async()=>{try{if(qe=qe||new(window.AudioContext||window.webkitAudioContext),qe.state!=="running")try{await Promise.race([qe.resume(),new Promise(e=>setTimeout(e,300))])}catch{}if(qe.state==="running"){let e=await qe.decodeAudioData(await(await fetch(i)).arrayBuffer()),t=qe.createBufferSource();t.buffer=e;let n=qe.createGain();n.gain.value=P0(e)*1.15,t.connect(n),n.connect(ri()),t.start();return}}catch{}try{let e=new Audio(i);e.volume=1,e.play().catch(()=>{})}catch{}})()}function rn(i){console.warn(i);try{window.__sock&&window.__sock.emit("log",i)}catch{}}async function Zn(i,e){let t=Math.max(2.5,i.length/14),n,s=new Promise(d=>n=d),r=!1,o=!$o;if(o&&(e=null),e){try{xi.src=e,xi.volume=1,await JE(),await xi.play(),r=!0,xi.onended=()=>n(),xi.onerror=()=>n(),await new Promise(d=>{isFinite(xi.duration)?d():xi.onloadedmetadata=d,setTimeout(d,800)}),isFinite(xi.duration)&&(t=xi.duration)}catch(d){rn("\xE1udio 1 falhou: "+(d&&d.name+" "+d.message))}if(!r)try{if(qe=qe||new(window.AudioContext||window.webkitAudioContext),qe.state!=="running")try{await Promise.race([qe.resume(),new Promise(m=>setTimeout(m,400))])}catch{}if(qe.state!=="running")throw new Error("som bloqueado: clique na tela");let d=await(await fetch(e)).arrayBuffer(),f=await qe.decodeAudioData(d),p=qe.createBufferSource();p.buffer=f;let x=qe.createGain();x.gain.value=I0,p.connect(x),x.connect(ri()),p.onended=()=>n(),p.start(),r=!0,t=f.duration,rn("\xE1udio tocado pelo 2\xBA jeito (Web Audio), estado: "+qe.state)}catch(d){rn("\xE1udio 2 falhou: "+(d&&d.name+" "+d.message))}}if(!r&&!e&&!o&&"speechSynthesis"in window){let d=new SpeechSynthesisUtterance(i);d.lang="pt-BR",d.rate=1.02,d.pitch=.8;let f=speechSynthesis.getVoices().find(p=>/pt[-_]BR/i.test(p.lang)&&/\bmale|antonio|daniel|ricardo|homem|masculin/i.test(p.name)&&!/female|feminin|maria|francisca|luciana|helo/i.test(p.name));f?(d.voice=f,d.onend=()=>n(),d.onerror=()=>n(),speechSynthesis.speak(d),r=!0):rn("sem \xE1udio para esta fala (e sem voz masculina no navegador): s\xF3 o texto")}let a=performance.now(),c=-1,l=()=>{let d=Math.min(1,(performance.now()-a)/(t*1e3*.92)),f=Math.ceil(i.length*d);f!==c&&(c=f,Oi.textContent=i.slice(0,f),si=0),d<1&&v.falando&&requestAnimationFrame(l)};l();let u=new Promise(d=>setTimeout(d,(t+6)*1e3));r||setTimeout(()=>n(),t*1e3);let h=new Promise(d=>setTimeout(d,Math.max(2500,i.length/15*1e3)));await Promise.race([Promise.all([s,h]),u]),Oi.textContent=i}var Wu=new Set;function mh(i){if(i.id){if(Wu.has(i.id))return;Wu.add(i.id),Wu.size>300&&Wu.clear()}if(i.evento||i.prioridade){let e=ts.findIndex(t=>!t.evento);if(e>=0){ts.splice(e,0,i),Ac();return}}ts.push(i),Ac()}function Cs(i){i.forcaSom=!0,ts.unshift(i),Ac()}var N0=0;setInterval(()=>{if(vc&&performance.now()-N0>15e4){if(rn("fala travada por 150 s: destravando a fila"+(Ke.voo?" (estava no voo dos bal\xF5es)":"")),Ke.voo)try{up()}catch{}vc=!1,v.falando=!1,Ac()}},5e3);async function Ac(){if(vc||!ts.length)return;vc=!0,N0=performance.now(),W0()&&!(ts[0]&&ts[0].evento==="voo")&&await _b();let i=ts.shift();if(YE.src=i.foto||"data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40"><rect width="40" height="40" fill="#f59e0b"/><text x="20" y="27" font-size="20" text-anchor="middle" fill="#fff" font-family="Arial">'+(i.nome||"?")[0].toUpperCase()+"</text></svg>"),ZE.textContent=i.nome?"@"+i.nome:"",i.presenteImg){Fr.textContent="";let n=document.createElement("img");if(n.className="presente-img",n.src=i.presenteImg,n.alt="",n.onerror=()=>{n.src="img/coracao.png"},Fr.appendChild(n),(i.qtd||1)>1){let s=document.createElement("span");s.className="presente-qtd",s.textContent=i.qtd+"x",Fr.appendChild(s)}Fr.style.display="block"}else Fr.textContent=i.pergunta||(i.tipo==="chegada"?"chegou na live \u{1F44B}":""),Fr.style.display=Fr.textContent?"block":"none";Oi.textContent="",jt.jogo||(i.acao?Zo(i.acao):i.danca&&Zo("danca"));let e=i.tipo!=="monologo"&&i.tipo!=="operador";if(wn.classList.toggle("vip",!!i.vip),e&&(wn.style.display="block",si=0,wn.classList.remove("sai"),wn.offsetWidth,wn.classList.add("entra")),v.falando=!0,r0=v.estado==="acao"?null:"frente",$o=Tc||!!i.forcaSom,hh=i.tipo==="presente",vt&&i.tipo==="presente")try{vt.presente(i)}catch(n){rn("presente no jogo: "+n.message)}i.turma&&Jo(i.turma);try{if(i.evento==="garca"){wn.style.display="none";let n=i.garcaLugares||[],s=Math.max(1,Math.min(3,n.length||i.qtd||1));for(let r=0;r<s;r++)await Xf(r,n[r]);Zo("bravo"),wn.style.display="block",si=0,await QE(.3)}else i.evento==="patrao"&&(v.musicaCena="patrao",await rb(),await qt("patrao"))}catch(n){rn("evento falhou: "+n.message)}if(i.evento==="diva")try{await Rb(i)}catch(n){rn("diva falhou: "+n.message),Ab()}else if(i.evento==="voo")try{await Eb(i)}catch(n){rn("voo falhou: "+n.message),up()}else if(i.evento==="touro"&&Rc&&Ln)try{await pb(i)}catch(n){rn("touro falhou: "+n.message),V0()}else await Zn(i.resposta,i.audio);if(i.evento==="patrao"&&v.caminhao){try{await cb(i),v.caminhao&&Zf(),i.resposta3?(Oi.textContent="",await Zn(i.resposta3,i.audio4)):i.resposta2&&!i.resposta3&&!v.protestou&&(Oi.textContent="",await Zn(i.resposta2,i.audio2))}catch(n){rn("caminh\xE3o falhou: "+n.message)}op(),gh(),v.musicaCena=null}let t=i.rapida&&ts[0]&&ts[0].rapida;await new Promise(n=>setTimeout(n,i.rapida?250:1400)),e&&!t&&(wn.classList.remove("entra"),wn.classList.add("sai"),await new Promise(n=>setTimeout(n,i.rapida?200:350)),wn.style.display="none"),v.falando=!1,hh=!1,r0=null,XE=performance.now()+4e3,i.onDone&&i.onDone(),vc=!1,setTimeout(Ac,t?60:i.rapida?200:500)}var Qu=[];function lt(i){Qu.push(i)}function $E(i){for(let e=Qu.length-1;e>=0;e--)Qu[e](i)===!1&&Qu.splice(e,1)}var QE=i=>new Promise(e=>setTimeout(e,i*1e3)),er=(i,e,t)=>{let n=e-i;return n=Math.atan2(Math.sin(n),Math.cos(n)),i+n*t},Ui=i=>i*i*(3-2*i);function tp(){let i=u=>{let h=((u-Gt(0))%wt+wt)%wt;return h<wt/2?h:h-wt},e=i(v.pos.x),t=i(v.pos.z),n=Ur-1.5,s=Qi+1.5,r=Math.abs(e)>n&&Math.abs(e)<s,o=Math.abs(t)>n&&Math.abs(t)<s,a;r&&!o?a=!0:o&&!r?a=!1:a=Math.abs(Math.cos(v.yaw))>=Math.abs(Math.sin(v.yaw));let c=a?new w(0,0,-Math.sign(e||1)):new w(Math.sign(t||1),0,0),l=new w(-c.z,0,c.x);return{f:c,r:l}}var Gf=!1;function eb(){v.estado="evento",v.camYaw=v.yaw,Gf=!0}function gh(){op(),v.balaoCanto=!1,v.estado="andar",v.camYaw=null,v.planoEvento=null,v.obj.visible=!0,Dt("andar",.5)}var tb=["rig_CharRoot","rig_CharRoot003","rig_CharRoot004","rig_CharRoot001","rig_CharRoot006","rig_CharRoot002","rig_CharRoot007","rig_CharRoot005"],nb=[1.68,1.78,1.8,1.7,1.25,1.82,1.72,1.66],Ln=null,oh=null,Wf=[],xh=null;new ni().load("models/turma.glb",i=>{i.scene.updateMatrixWorld(!0),Ln=tb.map((e,t)=>{let n=i.scene.getObjectByName(e);if(!n)return null;let s=i.animations.filter(r=>r.name.startsWith("c"+t+"_")).map(r=>{let o=r.clone();return o.name=r.name.slice(r.name.indexOf("_")+1),o});return{rig:n,clips:s,k:t,alt:nb[t]}}).filter(e=>e&&e.alt>=1.4),console.log("turma carregada",Ln.length)},void 0,i=>rn("turma.glb falhou: "+i.message));new ni().load("models/patrao.glb",i=>{oh=i.scene,Wf=i.animations;let e=i.animations.find(n=>n.name.startsWith("bravo"))?.tracks.find(n=>/Hips\.position$/.test(n.name)),t=i.animations.find(n=>n.name.startsWith("carregando"));if(e&&t){for(let n of t.tracks)if(/Hips\.position$/.test(n.name)){let s=n.values;for(let r=0;r<s.length;r+=3)s[r]=e.values[0],s[r+1]=e.values[1],s[r+2]=e.values[2]}}},void 0,i=>rn("patrao.glb falhou: "+i.message));var Rc=null,Yo=[];new ni().load("models/touro.glb",i=>{let e=new Jt().setFromObject(i.scene),t=2.7/(e.max.z-e.min.z);i.scene.scale.setScalar(t),i.scene.position.y=-e.min.y*t,Rc=i.scene,Yo=i.animations,console.log("touro carregado",Yo.map(n=>n.name+" "+n.duration.toFixed(1)).join(", "))},void 0,i=>rn("touro n\xE3o carregou: "+(i.message||i)));new ni().load("models/gaivota.glb",i=>{i.scene.updateMatrixWorld(!0);let e=new yt,t=new Jt;i.scene.traverse(r=>{if(r.isMesh){let o=new Se(r.geometry.clone().applyMatrix4(r.matrixWorld),r.material.clone());o.material.metalness=0,o.material.roughness=.8,e.add(o),t.expandByObject(o)}});let n=t.getCenter(new w),s=t.max.x-t.min.x;for(let r of e.children)r.geometry.translate(-n.x,-n.y,-n.z),r.geometry.scale(1/s,1/s,1/s);xh=e},void 0,i=>rn("gaivota.glb falhou: "+i.message));function np(i){let e=ji(i.rig);i.rig.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.position.set(0,0,0);let t=new yt;t.add(e),e.traverse(l=>{l.isMesh&&(l.frustumCulled=!1,l.material=l.material.clone(),l.material.metalness=0,l.material.roughness=.85)});let n=new Ci(e),s={};for(let l of i.clips){let u=n.clipAction(l);s[l.name]=u,fh[l.name]?.once&&(u.setLoop(Ks,1),u.clampWhenFinished=!0)}s.andar.play(),n.update(0),t.updateMatrixWorld(!0);let r=new Jt().setFromObject(t,!0),o=r.max.y-r.min.y,a=i.alt/o;e.scale.multiplyScalar(a),t.updateMatrixWorld(!0);let c=new Jt().setFromObject(t,!0);return e.position.set(-(c.min.x+c.max.x)/2,-c.min.y,-(c.min.z+c.max.z)/2),{inner:t,mixer:n,acts:s}}function ip(){if(!oh)return null;let i=ji(oh);i.traverse(u=>{u.isMesh&&(u.frustumCulled=!1,u.material&&(u.material.metalness=0))});let e=new yt;e.add(i);let t=new Ci(i),n=Wf.find(u=>u.name.startsWith("bravo"));n&&(t.clipAction(n).play(),t.update(0)),e.updateMatrixWorld(!0);let s=new Jt().setFromObject(i,!0),r=1.72/(s.max.y-s.min.y);i.scale.multiplyScalar(r),e.updateMatrixWorld(!0);let o=new Jt().setFromObject(i,!0);i.position.set(-(o.min.x+o.max.x)/2,-o.min.y,-(o.min.z+o.max.z)/2);let a=t,c={};for(let u of Wf)c[u.name.split(".")[0]]=a.clipAction(u);c.bravo&&c.bravo.play();let l=u=>{let h=null;return i.traverse(d=>{!h&&d.isBone&&d.name.replace(/[^a-z]/gi,"").toLowerCase().endsWith(u.toLowerCase())&&(h=d)}),h};return e.userData.bracos={R:[l("mixamorigRightArm"),l("mixamorigRightForeArm"),l("mixamorigRightHand")],L:[l("mixamorigLeftArm"),l("mixamorigLeftForeArm"),l("mixamorigLeftHand")]},e.userData.mixer=a,e.userData.acts=c,e.userData.ik=null,nt.add(e),lt(u=>{if(!e.parent)return!1;a.update(u),e.userData.ik&&(e.updateMatrixWorld(!0),e.userData.ik())}),e}function ib(){let i=new yt,e={value:0};for(let t of xh.children){let n=t.material.clone();n.onBeforeCompile=s=>{s.uniforms.uFlap=e,s.vertexShader=`uniform float uFlap;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        { float sx = sign(transformed.x); float ax = abs(transformed.x);
          float w = smoothstep(.06, .5, ax); float ang = uFlap * w;
          vec2 p = vec2(ax - .06, transformed.y); float c = cos(ang), s = sin(ang);
          transformed.x = sx * (.06 + p.x * c - p.y * s); transformed.y = p.x * s + p.y * c; }`)},n.customProgramCacheKey=()=>"gaivota",i.add(new Se(t.geometry,n))}return i.userData.asas=[],i.userData.flap=e,i.scale.setScalar(1.7),i}function U0(){if(xh)return ib();let i=new yt,e=new _t({color:16052714,roughness:.8}),t=new _t({color:10133670,roughness:.8}),n=new _t({color:15905076,roughness:.6}),s=new xt({color:1118481}),r=new Se(new an(.22,14,10),e);r.scale.set(1,.9,2.1),i.add(r);let o=new Se(new $t(.045,.06,.55,8),e);o.position.set(0,.2,.45),o.rotation.x=.9,i.add(o);let a=new Se(new an(.08,10,8),e);a.position.set(0,.38,.66),i.add(a);let c=new Se(new an(.016,6,6),s);c.position.set(.06,.4,.7),i.add(c);let l=c.clone();l.position.x=-.06,i.add(l);let u=new Se(new Ri(.03,.32,8),n);u.rotation.x=Math.PI/2,u.position.set(0,.36,.88),i.add(u);for(let d of[-1,1]){let f=new Se(new $t(.012,.012,.6,5),s);f.rotation.x=Math.PI/2-.2,f.position.set(d*.06,-.12,-.6),i.add(f)}let h=[];for(let d of[-1,1]){let f=new yt;f.position.set(d*.12,.08,.05),i.add(f);let p=new Ot;p.setAttribute("position",new Rt([0,0,.28,d*.95,.02,.05,0,0,-.32,d*.95,.02,.05,d*.8,0,-.25,0,0,-.32],3)),p.computeVertexNormals(),f.add(new Se(p,new _t({color:16052714,roughness:.8,side:Kt})));let x=new Se(new fn(.22,.3),new _t({color:2829099,side:Kt}));x.rotation.x=-Math.PI/2,x.position.set(d*.88,.025,-.08),f.add(x),h.push([f,d])}return i.userData.asas=h,i.scale.setScalar(.95),i}function sp(){let i=document.createElement("canvas");i.width=i.height=128;let e=i.getContext("2d");e.fillStyle="#f7f6ef";let t=(s,r,o)=>{e.beginPath(),e.arc(s,r,o,0,Math.PI*2),e.fill()};t(64,46,30),t(44,56,18),t(86,54,16),t(62,28,14);for(let[s,r,o]of[[42,46,7],[64,70,9],[88,40,6],[76,56,5]])e.fillRect(s-o/2,50,o,r),t(s,50+r,o*.75);e.fillStyle="rgba(120,130,90,.55)",t(60,44,9),t(70,50,6),e.fillStyle="rgba(40,40,40,.5)",t(56,40,4);let n=new bn(i);return n.colorSpace=Pt,n}var Ls=null,ns=[],UT=new qa,ah=null,Ko=null;function sb(){if(!v.cabeca)return null;if(v.obj.updateMatrixWorld(!0),v.topoCabeca)return v.cabeca.localToWorld(v.topoCabeca.clone());let i=v.cabeca.getWorldPosition(new w);return i.y+=.2,i}function F0(){if(Ls=Ls||sp(),Ko=Ko||new xt({map:Ls,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4}),!v.cabeca||!v.topoCabeca)return ch();let i=v.topoCabeca.clone().normalize(),e=.1,t=new Se(new an(e,20,10,0,Math.PI*2,0,Math.PI*.3),Ko),n=1/v.cabeca.getWorldScale(new w).x;t.scale.setScalar(n),t.position.copy(v.topoCabeca).addScaledVector(i,(-e+.004)*n),t.quaternion.setFromUnitVectors(new w(0,1,0),i),t.rotateY(Ze()*6.28),v.cabeca.add(t),ns.push(t),clearTimeout(ah),ah=setTimeout(()=>{for(let s of ns)s.parent&&s.parent.remove(s),s.geometry.dispose();ns.length=0},9e4)}function ch(){Ls=Ls||sp(),Ko=Ko||new xt({map:Ls,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4});let i=ns.length,e=Math.min(1,i/10),t=0,n=1.3,s=v.peitoZ||.18;for(let d=0;d<12;d++){let f=(Ze()-.5)*2*(.08+.17*e),p=1.24+Ze()*.14-e*Ze()*.7+e*Ze()*.06,x=v.frenteCorpo&&v.frenteCorpo.get(Math.round(p/.05)+":"+Math.round(f/.04));if(x!==void 0||!v.frenteCorpo){t=f,n=p,s=x??s;break}}let r=.26+Ze()*.1+e*.06,o=new Se(new fn(r*.85,r),Ko),a=v.obj.localToWorld(new w(t,n,s+.02)),c=new w(Math.sin(v.yaw),0,Math.cos(v.yaw));o.position.copy(a),o.lookAt(a.clone().add(c)),o.rotateZ((Ze()-.5)*1.6),nt.add(o);let l=v.peito||v.obj,u=1e9,h=new w;for(let d of v.ossosMancha||[]){d.getWorldPosition(h);let f=h.distanceToSquared(a);f<u&&(u=f,l=d)}for(l.attach(o),ns.push(o);ns.length>40;){let d=ns.shift();d.parent&&d.parent.remove(d),d.geometry.dispose()}clearTimeout(ah),ah=setTimeout(()=>{for(let d of ns)d.parent&&d.parent.remove(d),d.geometry.dispose();ns.length=0},9e4)}var u0=-1;function Xf(i=0,e){let t=(e?e==="careca":Ze()<.35)&&!!v.topoCabeca;return new Promise(n=>{let s=U0();nt.add(s),qt("garca"),s.traverse(x=>{if(x.isMesh){for(let m of[].concat(x.material))m.transparent=!0;x.renderOrder=20,x.onBeforeRender=m=>{let g=m.info.render.frame;u0!==g&&(u0=g,m.clearDepth())}}});let r=document.getElementById("cardapio");r&&(r.style.transition="opacity .3s",r.style.opacity=".25");let o=()=>{r&&(r.style.opacity="")},{f:a}={f:new w(Math.sin(v.yaw),0,Math.cos(v.yaw))},c=new w(a.z,0,-a.x),l=i?(i%2?-1:1)*(Xf.lado||1):Xf.lado=Ze()<.5?1:-1,u=5.2,h=0,d=!1,f=null,p=0;lt(x=>{h+=x;let m=h/u,g;m<.35?g=-12+11.7*Ui(m/.35):m<.6?g=-.3+.6*((m-.35)/.25):g=.3+14*Math.pow((m-.6)/.4,2);let E=Math.sin(m*Math.PI)*.25,T=new w(Math.sin(v.camYaw??v.yaw),0,Math.cos(v.camYaw??v.yaw)),b=new w(T.z,0,-T.x);s.position.copy(v.pos).addScaledVector(T,-1.4).addScaledVector(b,g*l*.8),s.position.y=v.pos.y+2.5+E,s.lookAt(s.position.clone().addScaledVector(b,l).add(new w(0,m>.6?.15:0,0)));let L=m>.35&&m<.6?Math.sin(h*22)*.45:Math.sin(h*11)*.7;for(let[I,_]of s.userData.asas)I.rotation.z=_*L;if(s.userData.flap&&(s.userData.flap.value=L),!d&&m>.45&&(d=!0,f=new Se(new an(.05,8,6),new xt({color:16250607,transparent:!0})),f.renderOrder=21,f.position.copy(s.position),f.position.y-=.15,nt.add(f)),f){p+=x;let I=t?sb()||v.pos.clone().setY(v.pos.y+1.75):v.pos.clone().addScaledVector(T,.18).setY(v.pos.y+1.4);f.position.lerp(I,Math.min(1,x*7+p*.12)),(f.position.distanceTo(I)<.08||p>.7)&&(nt.remove(f),f=null,t?F0():ch(),qt("peido"),n())}if(h>u)return nt.remove(s),o(),d||(ch(),qt("peido"),n()),!1})})}var Lf=null;function O0(){if(Lf)return Lf;let i=document.createElement("canvas");i.width=512,i.height=256;let e=i.getContext("2d");e.fillStyle="#f3eee2",e.fillRect(0,0,512,256),e.fillStyle="#1f3b73",e.fillRect(0,0,512,46),e.fillRect(0,210,512,46),e.fillStyle="#c0262d",e.font="bold 64px Georgia, serif",e.textAlign="center",e.fillText("JORNAL",256,112),e.fillStyle="#1b1b1b",e.font="bold 34px Georgia, serif",e.fillText("DO BAIRRO",256,156),e.font="italic 22px Georgia, serif",e.fillText("entregas desde 1962",256,192),e.fillStyle="#ffffff",e.font="bold 22px Arial",e.fillText("DAILY NEWS \u2022 DAILY NEWS \u2022 DAILY NEWS",256,31);let t=new bn(i);return t.colorSpace=Pt,Lf=t}function rp(){let i=new yt,e=new _t({color:2046835,roughness:.5}),t=new _t({color:15986402,roughness:.7}),n=new _t({map:O0(),roughness:.7}),s=new _t({color:2240576,roughness:.2,metalness:.3}),r=new _t({color:1381653,roughness:.9}),o=new _t({color:13620182,roughness:.3,metalness:.6}),a=new Se(new ft(2.3,2.4,4.2),[n,n,t,t,n,t]);a.position.set(0,1.85,-.9),i.add(a),a.geometry.groups.forEach((L,I)=>L.materialIndex=I);let c=new Se(new ft(2.2,1.7,1.8),e);c.position.set(0,1.4,2.15),i.add(c);let l=new Se(new ft(2.1,.8,.8),e);l.position.set(0,.95,3.35),i.add(l);let u=new Se(new ft(2.05,.7,.05),s);u.position.set(0,1.8,3.06),u.rotation.x=-.15,i.add(u);for(let L of[-1,1]){let I=new Se(new ft(.05,.6,.9),s);I.position.set(L*1.11,1.75,2.25),i.add(I)}let h=new yt;h.position.set(-1.12,1.25,2.2+.475),i.add(h);let d=new Se(new ft(.04,1.25,.95),new _t({color:2772111,roughness:.5}));d.position.set(0,0,-.475),h.add(d);let f=new Se(new ft(.05,.45,.7),s);f.position.set(-.01,.3,-.45),h.add(f),i.userData.portaGeo=d,i.userData.dobra=h;let p=new Se(new fn(.68,.68),new xt({color:328965}));p.rotation.x=-Math.PI/2,p.position.set(-.55,3.056,-.9),i.add(p);let x=new yt;x.position.set(-.55+.38,3.06,-.9),i.add(x);let m=new Se(new ft(.76,.05,.76),new _t({color:9080726,roughness:.45,metalness:.5}));m.position.set(-.38,.025,0),x.add(m);let g=new Se(new ft(.06,.04,.22),o);g.position.set(-.66,.065,0),x.add(g),i.userData.alcapao=x;let E=new Se(new ft(1.4,.5,.05),o);E.position.set(0,.95,3.76),i.add(E);for(let L of[-1,1]){let I=new Se(new Gn(.15,12),new xt({color:16774084}));I.position.set(L*.78,1,3.77),i.add(I)}let T=new Se(new ft(2,.3,6.6),new _t({color:2236962}));T.position.set(0,.55,.35),i.add(T);let b=[];for(let L of[2.6,-.7,-2.1])for(let I of[-1,1]){let _=new Se(new $t(.48,.48,.35,16),r);_.rotation.z=Math.PI/2,_.position.set(I*1.02,.48,L),i.add(_),b.push(_)}return i.userData.rodas=b,i}function B0(){let i=t=>{let n=((t-Gt(0))%wt+wt)%wt;return Math.abs(n<wt/2?n:n-wt)},e=Qi+1.5;return i(v.pos.x)<e&&i(v.pos.z)<e}async function rb(){if(B0()){let i=a=>{let c=((a-Gt(0))%wt+wt)%wt;return c<wt/2?c:c-wt},e=i(v.pos.x),t=i(v.pos.z),n=Qi+2.5,s=Math.abs(Math.sin(v.yaw))>=Math.abs(Math.cos(v.yaw)),r=s?new w(Math.sign(e)||1,0,0):new w(0,0,Math.sign(t)||1),o=n-Math.abs(s?e:t);if(o>0){let a=v.pos.clone(),c=a.clone().addScaledVector(r,o),l=o/1.5;v.estado="evento",Dt("andar",.25);let u=v.yaw,h=Math.atan2(r.x,r.z);await new Promise(d=>{let f=0;lt(p=>{f+=p;let x=Math.min(1,f/l);if(v.yaw=er(u,h,Math.min(1,x*4)),v.pos.lerpVectors(a,c,x),x>=1)return d(),!1})})}}return new Promise(i=>{eb(),Dt("bravo",.5);let{f:e,r:t}=tp(),n=rp();nt.add(n);let s=v.pos.clone().addScaledVector(t,-(E0-3.05)).addScaledVector(e,-1.6);s.y=0,v.planoEvento={base:v.pos.clone(),f:e,r:t};for(let[l,u,h]of ph){let d=u-s.x,f=h-s.z,p=d*e.x+f*e.z;Math.abs(d*t.x+f*t.z)<3&&p>-40&&p<8&&Ps.set(l,999,999,0)}let r=s.clone().addScaledVector(e,-34);n.position.copy(r),n.rotation.set(0,Math.atan2(e.x,e.z),0,"YXZ");let o=2.6,a=0,c=!1;lt(l=>{a+=l,!c&&a>o-1.6&&(c=!0,qt("freio"));let u=Math.min(1,a/o),h=1-Math.pow(1-u,3),d=n.position.clone();n.position.lerpVectors(r,s,h);let f=n.position.distanceTo(d)/Math.max(l,.001);for(let p of n.userData.rodas)p.rotation.x+=f*l/.48;if(n.rotation.x=u>.92&&u<1?Math.sin(a*30)*.01:0,u>=1){let p=ip();if(p){let x=n.position.clone().addScaledVector(t,1.6).addScaledVector(e,2.2);p.position.set(x.x,v.pos.y,x.z),p.rotation.y=Math.atan2(v.pos.x-x.x,v.pos.z-x.z),v.caminhao.patrao=p}return i({cam:n,f:e,r:t}),!1}}),v.caminhao={cam:n,f:e,r:t}})}function ob(){if(op(),!v.cabeca)return;v.obj.updateMatrixWorld(!0);let i=v.cabeca.getWorldPosition(new w),e=new w(0,0,1).transformDirection(v.obj.matrixWorld);e.y=0,e.normalize();let t=new w(-e.z,0,e.x),n=v.altCabeca||.26,s=new Se(new an(n*.13,16,12),new _t({color:4857180,roughness:.55,emissive:2230828}));s.scale.set(1.15,.85,.3),s.position.copy(i).addScaledVector(new w(0,1,0),n*(v.olhoY??.52)).addScaledVector(e,n*(v.olhoF??.4)).addScaledVector(t,n*(v.olhoL??.24)),s.lookAt(s.position.clone().add(e)),nt.add(s),v.cabeca.attach(s),v.olhoRoxo=s}function op(){let i=v.olhoRoxo;i&&(i.parent&&i.parent.remove(i),i.geometry.dispose(),v.olhoRoxo=null)}function ab(i=1){if($o)try{qe=qe||new(window.AudioContext||window.webkitAudioContext);let e=qe.currentTime,t=qe.createBuffer(1,qe.sampleRate*.12,qe.sampleRate),n=t.getChannelData(0);for(let u=0;u<n.length;u++)n[u]=(Math.random()*2-1)*Math.pow(1-u/n.length,5);let s=qe.createBufferSource();s.buffer=t;let r=qe.createBiquadFilter();r.type="bandpass",r.frequency.value=900+Math.random()*900,r.Q.value=.8;let o=qe.createGain();o.gain.value=1.6*i,s.connect(r),r.connect(o),o.connect(ri()),s.start(e);let a=qe.createOscillator();a.type="sine";let c=130+Math.random()*60;a.frequency.setValueAtTime(c,e),a.frequency.exponentialRampToValueAtTime(45,e+.18);let l=qe.createGain();l.gain.setValueAtTime(1.2*i,e),l.gain.exponentialRampToValueAtTime(.001,e+.22),a.connect(l),l.connect(ri()),a.start(e),a.stop(e+.25)}catch{}}function H0(i,e=16){let t=[];for(let s=0;s<e;s++){let r=new Ai(new hi({map:ii(),color:11901558,transparent:!0,opacity:.7,depthWrite:!1}));r.position.copy(i),r.position.y+=.15+Math.random()*.4,r.position.x+=(Math.random()-.5)*1.4,r.position.z+=(Math.random()-.5)*1.4;let o=.6+Math.random()*.8;r.scale.setScalar(o),nt.add(r),t.push({m:r,s0:o,v:new w((Math.random()-.5)*1.5,.4+Math.random()*.6,(Math.random()-.5)*1.5),vida:1.6+Math.random()})}let n=0;lt(s=>{n+=s;let r=0;for(let o of t){let a=n/o.vida;if(a>=1){o.m.parent&&nt.remove(o.m);continue}r++,o.m.position.addScaledVector(o.v,s*(1-a)),o.m.scale.setScalar(o.s0*(1+a*2.2)),o.m.material.opacity=.7*(1-a)}if(!r)return!1})}async function cb(i){let e=i.audio3;v.protestou=!1;let{cam:t,f:n,r:s}=v.caminhao,r=v.caminhao.patrao,o=t.position.clone().addScaledVector(s,1.35).addScaledVector(n,2.2);o.y=v.pos.y;let a=t.userData.dobra,c=(k,y)=>new Promise(M=>{if(!a)return M();let Y=a.rotation.y,W=0;lt(H=>{W+=H;let oe=Math.min(1,W/y);if(a.rotation.y=Y+(k-Y)*Ui(oe),oe>=1)return M(),!1})}),l=k=>new Promise(y=>{let M=0;lt(Y=>{if(M+=Y,M>k)return y(),!1})}),u=(k,y)=>new Promise(M=>{let Y=0;lt(W=>{Y+=W;let H=k*(1-Y/y);if(t.rotation.z=Math.sin(Y*22)*.04*H,t.position.y=Math.abs(Math.sin(Y*13))*.08*H,Y>y)return t.rotation.z=0,t.position.y=0,M(),!1})}),h=t.localToWorld(new w(0,1.3,2.15));if(r){let k=r.userData.acts,y=(Q,le=.25)=>{let me=k[Q];if(me){for(let[Te,j]of Object.entries(k))if(Te!==Q&&j.isRunning()){me.reset().play(),me.crossFadeFrom(j,le,!1);return}me.reset().play()}},M=(Q,le,me)=>new Promise(Te=>{let j=r.position.clone(),Ge=r.rotation.y,Oe=Math.atan2(le.x,le.z),et=0;lt(it=>{et+=it;let ut=Math.min(1,et/me);if(r.rotation.y=er(Ge,Oe,Math.min(1,ut*2.5)),r.position.lerpVectors(j,Q,Ui(ut)),ut>=1)return Te(),!1})}),Y=s.clone().negate(),W=t.position.clone().addScaledVector(s,1.75).addScaledVector(n,1.55);W.y=r.position.y,y("andar"),await M(W,Y,.55),k.abrir_porta&&(k.abrir_porta.timeScale=1.7,k.abrir_porta.setLoop(Ks,1),k.abrir_porta.clampWhenFinished=!0,y("abrir_porta",.2)),await l(.45),await c(1.25,.4),await l(.15),v.yaw=Math.atan2(Y.x,Y.z);let H=v.pos.clone().addScaledVector(s,.75);H.y=r.position.y,y("andar"),await M(H,Y,.8),y("bravo");let oe=null,K=null,se=[],ae=new w;v.obj.traverse(Q=>{Q.isBone&&/Neck$/.test(Q.name)&&(oe=Q),Q.isBone&&/Hips$/.test(Q.name)&&(K=Q),Q.isBone&&/(Head|Neck|Spine2|Hips|Arm|ForeArm|Hand|UpLeg|Leg|Foot)$/.test(Q.name)&&se.push(Q)});let Ne=0,_e=()=>{let Q=new w(Math.sin(r.rotation.y),0,Math.cos(r.rotation.y)),le=new w(-Q.z,0,Q.x),me=new dt().setFromAxisAngle(new w(0,1,0),r.rotation.y),Te=r.position.clone().addScaledVector(Q,.55);return Te.y=.12+.25*Ne,v.carregado={pos:Te,quat:me},{bF:Q,bR:le}};r.userData.ik=()=>{let{bF:Q,bR:le}=_e();if(!oe||!K)return;v.obj.position.copy(v.carregado.pos),v.obj.quaternion.copy(v.carregado.quat),v.obj.updateMatrixWorld(!0);let me=1e9;for(let Ge of se)Ge.getWorldPosition(ae),me=Math.min(me,ae.sub(r.position).dot(Q));me<.35&&(v.carregado.pos.addScaledVector(Q,.35-me),v.obj.position.copy(v.carregado.pos),v.obj.updateMatrixWorld(!0));let Te=oe.getWorldPosition(new w).addScaledVector(Q,-.1);Te.y+=.04;let j=K.getWorldPosition(new w).addScaledVector(Q,-.14);Ec(r.userData.bracos.R,Te,le),Ec(r.userData.bracos.L,j,le.clone().negate())},Dt(v.acts.debatendo?"debatendo":"flutuar",.2);let J=Promise.resolve();i.resposta2&&i.resposta3&&(Oi.textContent="",v.protestou=!0,J=Zn(i.resposta2,i.audio2)),await new Promise(Q=>{let le=0;lt(me=>{if(le+=me,Ne=Math.min(1,le/.35),le>.7)return Q(),!1})});let xe=o.clone().addScaledVector(s,1.3);xe.y=r.position.y,y("andar"),k.andar&&(k.andar.timeScale=1.6),await M(xe,Y,1),y("bravo"),await Promise.race([J,l(3.5)]);let ve=v.carregado.pos.clone(),ue=v.carregado.quat.clone();r.userData.ik=null,await new Promise(Q=>{let le=0;lt(me=>{le+=me;let Te=Math.min(1,le/.5),j=ve.clone().lerp(h.clone().setY(.4),Te);j.y+=Math.sin(Te*Math.PI)*1;let Ge=ue.clone().multiply(new dt().setFromAxisAngle(new w(1,0,0),Te*Math.PI*1.5));if(v.carregado={pos:j,quat:Ge},Te>=1)return Q(),!1})}),v.carregado=null,v.obj.visible=!1,v.pos.copy(o),r.visible=!1,qo();let de=u(1.4,.5);await l(.15),await c(0,.2),qo(),await de,await l(.15);let fe=qt("briga",1.1),Ee=(async()=>{await l(.3),i.briga&&(Oi.textContent="",await Zn(i.briga,i.audioBriga)),await l(.3)})(),Fe=!1,We=!1,ke=!0;fe.then(()=>{Fe=!0}),Ee.then(()=>{We=!0,ke=!1,Vr("briga",.3)}),setTimeout(()=>{ke=!1,Vr("briga",.3)},6e3),await new Promise(Q=>{let le=0,me=null;lt(Te=>{le+=Te,!ke&&me===null&&(me=le);let j=ke?1:Math.max(0,1-(le-me)*3);if(t.rotation.z=(Math.sin(le*19)*.05+Math.sin(le*31)*.025)*j,t.position.y=Math.abs(Math.sin(le*11))*.1*j,!ke&&j<=0)return t.rotation.z=0,t.position.y=0,Q(),!1})}),await l(.15)}else Dt("andar",.3),v.acts.andar.timeScale=1,await new Promise(k=>{let y=v.pos.clone(),M=v.yaw,Y=Math.atan2(o.x-y.x,o.z-y.z),W=0;lt(H=>{W+=H;let oe=Math.min(1,W/1.4);if(v.yaw=er(M,Y,Math.min(1,oe*3)),v.pos.lerpVectors(y,o,Ui(oe)),oe>=1)return k(),!1})}),v.obj.visible=!1,await u(1,1.5);let d=Math.atan2(s.x,s.z),f=new dt().setFromAxisAngle(new w(0,1,0),d),p=t.localToWorld(new w(0,3.05,-.9)).addScaledVector(s,.55),x=v.pos.y;Dt("bravo",.01),v.yaw=d,v.carregado={pos:p.clone().setY(p.y-3),quat:f.clone()},v.obj.visible=!0,v.obj.position.copy(v.carregado.pos),v.obj.quaternion.copy(f),v.mixer.update(.05),v.obj.updateMatrixWorld(!0);let m=v.cabeca?v.cabeca.getWorldPosition(new w).y-v.obj.position.y:1.6,g=p.clone().setY(p.y-m+.04),E=g.clone().setY(g.y-.45);v.carregado={pos:E.clone(),quat:f.clone()};let T=v.planoEvento,b=t.userData.alcapao;b&&(qo(),await new Promise(k=>{let y=0;lt(M=>{y+=M;let Y=Math.min(1,y/.22);if(b.rotation.z=-1.95*(1-Math.pow(1-Y,3)),Y>=1)return k(),!1})})),await l(.1),ob();let L=p.clone().setY(p.y+.22);v.balaoCanto=!0,v.planoEvento={cam:L.clone().addScaledVector(s,1.05).addScaledVector(n,.15).setY(L.y+.12),olha:L.clone().setY(L.y-.03),corte:!0},await new Promise(k=>{let y=0;lt(M=>{y+=M;let Y=Ui(Math.min(1,y/.35));if(v.carregado={pos:E.clone().lerp(g,Y),quat:f.clone()},Y>=1)return k(),!1})}),await l(1.5);let I=o.clone().addScaledVector(s,2.1).addScaledVector(n,.8);I.y=x;let _=p.clone().lerp(I,.5);v.planoEvento={cam:_.clone().addScaledVector(n,9.5).addScaledVector(s,3.2).setY(x+3.1),olha:_.clone().addScaledVector(s,.3).setY(x+2.3),corte:!0};let R=p.clone();v.acts.saltando&&Dt("saltando",.15),await new Promise(k=>{let y=0;lt(M=>{y+=M;let Y=Math.min(1,y/.5),W=g.clone().lerp(R,Ui(Y));if(W.y+=Math.sin(Y*Math.PI)*.35,v.carregado={pos:W,quat:f.clone()},Y>=1)return k(),!1})}),Dt("bravo",.25);let X=(k,y)=>new Promise(M=>{let Y=v.yaw,W=0;lt(H=>{W+=H;let oe=Ui(Math.min(1,W/y));if(v.yaw=er(Y,k,oe),v.carregado={pos:R.clone(),quat:new dt().setFromAxisAngle(new w(0,1,0),v.yaw)},oe>=1)return M(),!1})});await l(.1),await X(d+1,.3),await l(.25),await X(d-1,.4),await l(.25),await X(d,.2),await l(.1);let B=o,V=B.clone().addScaledVector(s,.3);V.y=x;{Dt("flutuar",.1),v.yaw=Math.atan2(s.x*1.7+n.x*.8,s.z*1.7+n.z*.8);let k=new dt().setFromAxisAngle(new w(0,1,0),v.yaw),y=xe=>k.clone().multiply(new dt().setFromAxisAngle(new w(1,0,0),xe)),M=new w(0,.95,0),Y=R.clone();Y.y=R.y+.95;let W=B.clone().addScaledVector(s,2.1).addScaledVector(n,.8);W.y=x+.2;let H=.8;await new Promise(xe=>{let ve=0;lt(ue=>{ve+=ue;let de=Math.min(1,ve/H),fe=Y.clone().lerp(W,de);fe.y=Y.y+(W.y-Y.y)*de*de+Math.sin(de*Math.PI)*.7;let Ee=y(Math.min(Math.PI/2,.3+de*1.6));if(v.carregado={pos:fe.clone().sub(M.clone().applyQuaternion(Ee)),quat:Ee},de>=1)return xe(),!1})}),H0(W.clone().setY(x),18),ab(1.4),v.balaoCanto=!1,qo();let oe=W.clone(),K=W.clone().addScaledVector(s,.45).addScaledVector(n,.2);await new Promise(xe=>{let ve=0;lt(ue=>{ve+=ue;let de=Math.min(1,ve/.3),fe=oe.clone().lerp(K,1-Math.pow(1-de,2)),Ee=y(Math.PI/2);if(v.carregado={pos:fe.clone().sub(M.clone().applyQuaternion(Ee)),quat:Ee},de>=1)return xe(),!1})}),v.pos.copy(K).setY(V.y);let se=v.acts.levantando,ae=y(Math.PI/2),Ne=K.clone().sub(M.clone().applyQuaternion(ae)),_e=new dt().setFromAxisAngle(new w(0,1,0),v.yaw),J=v.pos.clone();se&&(se.timeScale=0,se.time=0,Dt("levantando",.3)),await new Promise(xe=>{let ve=0;lt(ue=>{ve+=ue;let de=Ui(Math.min(1,ve/.3));if(v.carregado={pos:Ne.clone().lerp(J,de),quat:ae.clone().slerp(_e,de)},de>=1)return xe(),!1})}),v.carregado=null}if(c(0,.3),v.acts.levantando){v.acts.levantando.timeScale=2.3,v.mixer&&v.acts.levantando.getEffectiveWeight()<.9&&Dt("levantando",.25);let k=v.acts.levantando.getClip().duration/2.3;setTimeout(()=>{v.caminhao&&Zf()},900);let y=v.acts.levantando,M=y.getClip().duration;await new Promise(Y=>{let W=0;lt(H=>{if(W+=H,y.time>=M-.3||W>k*3)return Y(),!1})})}else Zf();nt.remove(r||new Ft),v.caminhao&&(v.caminhao.patrao=null),v.yaw=Math.atan2(n.x,n.z),Dt("bravo",.4)}var lb=new w;function ub(){if(!v.ossosChao||!v.obj.visible)return;let i=v.chaoY!=null?v.chaoY:v.pos.y;if(v.obj.position.y>i+3)return;v.obj.updateMatrixWorld(!0);let e=0;for(let t of v.ossosChao){let n=t.o.getWorldPosition(lb).y;e=Math.max(e,i+t.f-n)}e>.002&&(v.obj.position.y+=e,v.obj.updateMatrixWorld(!0))}var _i=null;function z0(){let i=new yt,e=ji(Rc);i.add(e),e.traverse(o=>{o.isMesh&&(o.frustumCulled=!1,o.castShadow=!1)});let t=new Ci(e),n=t.clipAction(Yo[2]||Yo[0]);n.timeScale=2.1,n.play();let s=Yo[0]?t.clipAction(Yo[0]):null,r={};return e.traverse(o=>{o.isBone&&(r[o.name.replace(/_\d+$/,"").replace("Quadruped_Skeleton_","")]=o)}),i.userData={mixer:t,corre:n,parado:s,pescoco:[r.Spine5,r.Spine6,r.Chest1].filter(Boolean),lombo:r.Spine2||r.Spine1,chifrada:0},nt.add(i),i}function hb(i){let e=Ln[(db(i.nome||"")>>>0)%Ln.length],t=np(e),n=new yt;n.add(t.inner),nt.add(n);let s=t.acts.sentar,r=0;if(s){s.play();let f=1e9,p=null;t.inner.traverse(x=>{!p&&x.isBone&&/Pelvis|Hips|bip[_\s]?\d*_?\d*$/i.test(x.name)&&(p=x)});for(let x=0;x<s.getClip().duration;x+=.2){s.time=x,t.mixer.update(0),t.inner.updateMatrixWorld(!0);let m=p?p.getWorldPosition(new w).y:0;m<f&&(f=m,r=x)}s.time=r,s.paused=!0,t.acts.andar.stop()}t.mixer.update(0),t.inner.updateMatrixWorld(!0);let o={};t.inner.traverse(f=>{let p=f.isBone&&/bip[_\s]?([LR])[_\s]?(Thigh|Calf)/i.exec(f.name);p&&!o[p[1]+p[2]]&&(o[p[1]+p[2]]=f)});let a=null;t.inner.traverse(f=>{!a&&f.isBone&&/Pelvis/i.test(f.name)&&(a=f)});let c=o.LThigh?o.LThigh.getWorldPosition(new w).y:e.alt*.45,l=null;t.inner.traverse(f=>{!l&&/^bip[_\s]?Head\d*_\d+$/i.test(f.name)&&(l=f)}),l||t.inner.traverse(f=>{!l&&f.isBone&&/head/i.test(f.name)&&!/nub|top|end/i.test(f.name)&&(l=f)}),l&&l.scale.setScalar(.001);let u=j0(i.foto,i.nome);nt.add(u);let h=document.createElement("div");h.className="morador";let d=document.createElement("span");return d.textContent="@"+String(i.nome||i.arroba||"").slice(0,18),h.append(d),{holder:n,pe:t,ossos:$0(t.inner),pernas:o,osCab:l,cab:u,rot:h,yQ:c,alt:e.alt,tchau:0}}function db(i){let e=0;for(let t of String(i))e=e*31+t.charCodeAt(0)|0;return e}function eh(i,e,t=1){let n=new Ai(new hi({map:ii(),color:11901558,transparent:!0,opacity:.6*t,depthWrite:!1}));n.position.copy(e),n.position.y+=.3+Math.random()*.5,n.position.x+=(Math.random()-.5)*1.2,n.position.z+=(Math.random()-.5)*1.2;let s=1+Math.random();n.scale.setScalar(s),nt.add(n),i.poeiras.push({m:n,t:0,s0:s,vida:2+Math.random()*1.2})}function fb(i){let e=new yt;e.position.copy(i);let t=new Se(new Ri(1.9,9,32,1,!0),new xt({color:16773572,transparent:!0,opacity:0,blending:Ii,depthWrite:!1,side:Kt}));t.position.y=4.5,e.add(t);let n=new Se(new Gn(2,32),new xt({color:16773572,transparent:!0,opacity:0,blending:Ii,depthWrite:!1}));n.rotation.x=-Math.PI/2,n.position.y=.2,e.add(n),nt.add(e);let s=1,r=0;return lt(o=>{if(r+=(s-r)*Math.min(1,o*6),t.material.opacity=.22*r,n.material.opacity=.35*r,s===0&&r<.02)return nt.remove(e),!1}),{some:()=>{s=0}}}function V0(){let i=_i;if(i){_i=null,v.musicaCena=null;for(let e of i.poeiras)nt.remove(e.m);for(let e of i.nuvens||[])nt.remove(e);i.touro&&nt.remove(i.touro),i.mont&&(nt.remove(i.mont.holder),nt.remove(i.mont.cab),i.mont.rot.remove()),v.carregado=null,v.cenaLivre=!1,v.obj.visible=!0}}async function pb(i){let e=_e=>new Promise(J=>{let xe=0;lt(ve=>{if(xe+=ve,xe>_e)return J(),!1})}),{r:t}=tp(),n=new w(Math.sin(v.yaw),0,Math.cos(v.yaw)),s=new w(-t.z,0,t.x);n.dot(s)<0&&s.negate();let r=s;v.estado="evento",v.cenaLivre=!0,Dt("bravo",.4);let o=v.pos.clone(),a=_i={poeiras:[],nuvens:[],lento:1};v.planoEvento={cam:o.clone().addScaledVector(r,5.2).addScaledVector(t,.9).setY(o.y+1.9),olha:o.clone().addScaledVector(r,-6).setY(o.y+1.1),corte:!0};let c=a.touro=z0(),l=c.userData,u=o.clone().addScaledVector(r,-34);u.y=o.y-.16,c.position.copy(u),c.rotation.y=Math.atan2(r.x,r.z),c.visible=!1;let h=a.mont=hb(i);lt(_e=>{if(_i!==a)return!1;if(l.pescocoBase&&l.pescoco.forEach((fe,Ee)=>fe.quaternion.copy(l.pescocoBase[Ee])),l.mixer.update(_e*a.lento),h.pe.mixer.timeScale=a.lento,l.pescoco.length){l.pescocoBase=l.pescoco.map(Ee=>Ee.quaternion.clone());let fe=l.chifrada;for(let Ee of l.pescoco)Ee.rotateX(fe*.5)}c.updateMatrixWorld(!0);let J=l.lombo?l.lombo.getWorldPosition(new w):c.position.clone().setY(1.3);h.holder.position.set(J.x,J.y+.32-h.yQ,J.z),h.holder.rotation.y=c.rotation.y,h.holder.visible=c.visible,h.cab.visible=c.visible,h.pe.mixer.update(_e),h.holder.updateMatrixWorld(!0);let xe=new w(Math.sin(c.rotation.y),0,Math.cos(c.rotation.y)),ve=new w(-xe.z,0,xe.x);for(let[fe,Ee]of[["L",-1],["R",1]]){let Fe=h.pernas[fe+"Thigh"],We=h.pernas[fe+"Calf"];if(!Fe||!We)continue;let ke=Fe.getWorldPosition(new w),Q=We.getWorldPosition(new w),le=Q.clone().sub(ke),me=ve.clone().multiplyScalar(Ee*Math.sign(ve.dot(ke.clone().sub(h.holder.position))||Ee));Ic(Fe,le,le.clone().normalize().addScaledVector(me,.8).normalize())}if(h.ossos){let fe=performance.now()/1e3,Ee=Math.abs(Math.sin(fe*7))*.05,Fe=h.ossos.Lupperarm.getWorldPosition(new w),We=h.ossos.Rupperarm.getWorldPosition(new w),ke=Fe.clone().add(We).multiplyScalar(.5),Q=Fe.clone().sub(ke).setY(0).normalize(),le=We.clone().sub(ke).setY(0).normalize(),me=ke.clone().addScaledVector(xe,.32);if(me.y-=.28-Ee,Ec([h.ossos.Lupperarm,h.ossos.Lforearm,h.ossos.Lhand],me.clone().addScaledVector(Q,.1),Q),h.tchau>0){let Te=We.clone().addScaledVector(le,.3+Math.sin(fe*9)*.12);Te.y+=.42,Ec([h.ossos.Rupperarm,h.ossos.Rforearm,h.ossos.Rhand],Te,le)}else Ec([h.ossos.Rupperarm,h.ossos.Rforearm,h.ossos.Rhand],me.clone().addScaledVector(le,.1),le)}h.osCab&&(h.osCab.getWorldPosition(h.cab.position),h.cab.position.y+=.1*h.alt/1.75);let ue=h.cab.position.clone();ue.y+=.3,ue.project(nn);let de=c.visible&&ue.z<1&&Math.abs(ue.x)<1.1&&Math.abs(ue.y)<1.1;h.rot.style.display=de?"flex":"none",de&&(h.rot.style.transform=`translate(${Math.round((ue.x*.5+.5)*Sn)}px, ${Math.round((-ue.y*.5+.5)*Nn)}px) translate(-50%, -100%)`);for(let fe=a.poeiras.length-1;fe>=0;fe--){let Ee=a.poeiras[fe];Ee.t+=_e*a.lento;let Fe=Ee.t/Ee.vida;Ee.m.scale.setScalar(Ee.s0*(1+Fe*3)),Ee.m.material.opacity=.6*(1-Fe),Ee.m.position.y+=_e*.4,Fe>=1&&(nt.remove(Ee.m),a.poeiras.splice(fe,1))}});let d=(_e,J,xe,ve)=>new Promise(ue=>{let de=_e.distanceTo(J),fe=J.clone().sub(_e).normalize();c.rotation.y=Math.atan2(fe.x,fe.z);let Ee=0,Fe=0;lt(We=>{if(_i!==a||(Ee=Math.min(de,Ee+xe*We*a.lento),c.position.copy(_e).addScaledVector(fe,Ee),Fe+=We,Fe>.06&&(Fe=0,eh(a,c.position,1)),ve&&ve(Ee/de),Ee>=de))return ue(),!1})});v.musicaCena="tensao",qt("passos",.5),qt("passos",.5);let f=v.yaw,p=Math.atan2(-r.x+t.x*.6,-r.z+t.z*.6);lt(_e=>{if(_i!==a||(v.yaw=er(v.yaw,p,Math.min(1,_e*4)),Math.abs(v.yaw-p)<.02))return!1});let x=!0;(async()=>{for(;x&&_i===a;){for(let _e=0;_e<3;_e++)eh(a,u,1.3);await e(.12)}})(),await e(2.6),qt("passos",.7),await Zn(i.resposta,i.audio),c.visible=!0,v.musicaCena="acao",qt("touroBravo",1),qt("passos",1);let m=o.clone().addScaledVector(r,-1.9);m.y=u.y;let g=u.clone().addScaledVector(r,5.5);setTimeout(()=>{x=!1},900);let E=v.planoEvento,T={cam:new w,olha:new w,corte:!0},b=!0;lt(()=>{if(!b||_i!==a)return!1;T.cam.copy(c.position).addScaledVector(r,4.2).addScaledVector(t,1.6),T.cam.y=c.position.y+1.9,T.olha.copy(h.cab.position),T.olha.y-=.35,T.corte=!0,v.planoEvento=T}),await d(u,g,7),l.parado&&(l.parado.reset().play(),l.parado.crossFadeFrom(l.corre,.3,!1));let L=fb(c.position);qt("mugido",.9),await e(3),L.some(),b=!1,E.corte=!0,v.planoEvento=E;{let _e=Math.atan2(r.x,r.z);lt(J=>{if(_i!==a||(v.yaw=er(v.yaw,_e,Math.min(1,J*6)),Math.abs(v.yaw-_e)<.02))return!1})}l.parado&&(l.corre.reset().play(),l.corre.crossFadeFrom(l.parado,.2,!1)),qt("touroBravo",1),qt("passos",1),setTimeout(()=>qt("passos",1),1400),await d(g,m,11,_e=>{l.chifrada=_e>.9?-(_e-.9)*10:0}),qt("mugido",.8),qo();let I=performance.now(),_=qt("grito",1.1);qt("subindo",.9);let R=0;lt(_e=>{if(R+=_e,l.chifrada=R<.18?-1+R/.18*2.2:Math.max(0,1.2-(R-.18)*3),R>.8)return l.chifrada=0,!1}),Dt(v.acts.debatendo?"debatendo":"flutuar",.1);let X=new w(0,.95,0),B=o.clone();B.y=o.y+.95,await new Promise(_e=>{let J=0;lt(xe=>{J+=xe;let ve=B.clone().addScaledVector(r,J*2.2);ve.y+=J*13-J*J*1.5;let ue=new dt().setFromAxisAngle(new w(0,1,0),v.yaw).multiply(new dt().setFromAxisAngle(new w(1,0,0),-J*5));if(v.carregado={pos:ve.sub(X.clone().applyQuaternion(ue)),quat:ue},J>1.3)return _e(),!1})}),l.corre.timeScale=.9;let V=o.clone();V.y=380;let k=V.clone().addScaledVector(r,4.6).addScaledVector(t,.6);k.y-=.4,v.planoEvento={cam:k,olha:V.clone().setY(V.y+1.7),corte:!0};let y=new hi({map:ii(),color:16777215,transparent:!0,opacity:.85,depthWrite:!1,fog:!1});for(let _e=0;_e<14;_e++){let J=new Ai(y);J.position.copy(V).addScaledVector(r,-18-Math.random()*14).addScaledVector(t,(Math.random()-.5)*40),J.position.y+=(Math.random()-.3)*30,J.scale.set(9+Math.random()*8,4+Math.random()*3,1),nt.add(J),a.nuvens.push(J)}let M=!0,Y=0;lt(_e=>{if(!M||_i!==a)return!1;Y+=_e;for(let ve of a.nuvens)ve.position.y-=_e*7,ve.position.y<V.y-20&&(ve.position.y+=45);let J=new dt().setFromAxisAngle(new w(0,1,0),Math.atan2(-r.x,-r.z)+Math.sin(Y*1.3)*.5).multiply(new dt().setFromAxisAngle(new w(0,0,1),Math.sin(Y*2.1)*.35)),xe=V.clone();xe.y+=1+Math.sin(Y*2.5)*.15,v.carregado={pos:xe.sub(X.clone().applyQuaternion(J)),quat:J}}),await Promise.race([_,e(3.2)]),await e(.15),await Zn(i.resposta2||"Pra que fazer isso?! Eu n\xE3o posso pegar atestado, sou pai de fam\xEDlia!",i.audio2),M=!1,qt("caindo",1),await new Promise(_e=>{let J=0;lt(xe=>{J+=xe;for(let de of a.nuvens)de.position.y+=xe*(8+J*14);let ve=new dt().setFromAxisAngle(new w(0,1,0),Math.atan2(-r.x,-r.z)).multiply(new dt().setFromAxisAngle(new w(1,0,0),Math.PI/2*Math.min(1,J))),ue=V.clone();if(ue.y+=1-J*J*3,v.carregado={pos:ue.sub(X.clone().applyQuaternion(ve)),quat:ve},J>1.3)return _e(),!1})});for(let _e of a.nuvens)nt.remove(_e);a.nuvens=[],v.planoEvento={cam:o.clone().addScaledVector(r,5.6).addScaledVector(t,.9).setY(o.y+2.1),olha:o.clone().addScaledVector(r,-2).setY(o.y+.7),corte:!0};let W=o.clone().addScaledVector(r,-7).addScaledVector(t,-2.6);W.y=u.y;let H=o.clone().addScaledVector(r,30).addScaledVector(t,-2.6);H.y=u.y,l.corre.timeScale=2.1,c.position.copy(W),h.tchau=1,qt("bizarro",.8),d(W,H,6.5).then(()=>{_i===a&&(c.visible=!1)});let oe=o.clone().addScaledVector(r,.6);oe.y=o.y+.2;let K=Math.atan2(r.x,r.z),se=new dt().setFromAxisAngle(new w(0,1,0),K).multiply(new dt().setFromAxisAngle(new w(1,0,0),Math.PI/2));Dt("flutuar",.1),await new Promise(_e=>{let J=0;lt(xe=>{J+=xe;let ve=Math.min(1,J/.9),ue=oe.clone();if(ue.y+=(1-ve*ve)*14,v.carregado={pos:ue.sub(X.clone().applyQuaternion(se)),quat:se},ve>=1)return _e(),!1})}),Vr("caindo",.1),qt("impacto",1.2);for(let _e=0;_e<14;_e++)eh(a,oe,.9);v.yaw=K,v.pos.copy(oe).setY(o.y);let ae={pos:oe.clone().sub(X.clone().applyQuaternion(se)),quat:se.clone()};v.carregado=ae;let Ne=v.acts.flutuar;Ne&&(Ne.time=.35,Ne.timeScale=0),await e(.8),i.audio3&&(D0(i.audio3),await e(2.2)),await e(.4);{let _e=v.acts.levantando,J=new dt().setFromAxisAngle(new w(0,1,0),K),xe=v.pos.clone();_e&&(_e.timeScale=0,_e.time=0,Dt("levantando",.5)),await new Promise(ve=>{let ue=0;lt(de=>{ue+=de;let fe=Ui(Math.min(1,ue/.5));if(v.carregado={pos:ae.pos.clone().lerp(xe,fe),quat:ae.quat.clone().slerp(J,fe)},fe>=1)return ve(),!1})}),v.carregado=null,Ne&&(Ne.timeScale=1)}if(v.acts.levantando){v.acts.levantando.timeScale=.75;let _e=v.acts.levantando,J=_e.getClip().duration;await new Promise(xe=>{let ve=0;lt(ue=>{if(ve+=ue,_e.time>=J-.3||ve>16)return xe(),!1})})}else await e(2);Dt("bravo",.3),await e(.4),i.resposta3&&(Oi.textContent="",await Zn(i.resposta3,i.audio4)),await e(.8),V0(),v.planoEvento=null,gh()}var tr=50,h0=[16726876,16760878,3654655,8118346,11824127,16742959,16740039,3073732,16773194,4881407],k0=new an(1,20,14),mb=(()=>{let i=new Ri(.16,.22,8);return i.rotateX(Math.PI),i.translate(0,-1.06,0),Dr([k0.toNonIndexed(),i.toNonIndexed()])})(),Ke={lista:[],malha:null,linhas:null,voo:!1,alvoN:0,nuvens:[]};Ke.malha=new In(mb||k0,new _t({roughness:.22,metalness:.05,transparent:!0,opacity:.9,emissive:16777215,emissiveIntensity:.06}),tr);Ke.malha.instanceMatrix.setUsage(sc);Ke.malha.count=0;Ke.malha.frustumCulled=!1;Ke.malha.renderOrder=2;for(let i=0;i<tr;i++)Ke.malha.setColorAt(i,new Xe(16777215));nt.add(Ke.malha);{let i=new Ot;i.setAttribute("position",new Zt(new Float32Array(tr*2*3+6),3)),Ke.linhas=new vr(i,new Xs({color:16052714,transparent:!0,opacity:.75})),Ke.linhas.frustumCulled=!1,nt.add(Ke.linhas)}var ap=()=>Tc||jt.modoTeste,G0=i=>Math.max(.062,Math.min(.15,.15*Math.pow(8/(8+i),.35))),Df=new Map;function gb(i){if(Df.has(i))return Df.get(i);let e=Math.PI*(3-Math.sqrt(5)),t=[];for(let n=0;n<i;n++){let s=(n+.5)/i,r=1-2*s,o=Math.sqrt(Math.max(0,1-r*r)),a=n*e,c=Math.cbrt(n*.618034%1*.85+.15);t.push(new w(Math.cos(a)*o*c,r*c*1.05,Math.sin(a)*o*c))}return Df.set(i,t),t}function qf(i=!0){let e=new Xe(h0[(Ke.lista.length*7+Math.floor(Math.random()*3))%h0.length]),t={cor:e,s:i?0:1,fase:Math.random()*6.28,rel:null,vel:new w,pos:new w};return Ke.malha.setColorAt(Ke.lista.length,e),Ke.malha.instanceColor.needsUpdate=!0,Ke.lista.push(t),i&&ap()&&Mb(),t}function Cc(i=!1){let e=Ke.lista.pop();e&&(i&&(vb(e.pos,e.cor,G0(Ke.lista.length+1)),ap()&&Sb()),Ke.malha.count=Ke.lista.length)}var th=null;function cp(i,e){i=Math.max(0,Math.min(tr,i|0)),Ke.alvoN=i;try{jt.modoTeste||(localStorage.setItem("tioBaloes",String(i)),localStorage.setItem("tioBaloesT",String(Date.now())))}catch{}if(Ke.voo){gc(i);return}if(clearTimeout(th),!e){for(;Ke.lista.length>i;)Cc();for(;Ke.lista.length<i;)qf(!1);gc(i);return}for(;Ke.lista.length>i;)Cc();gc(Ke.lista.length);let t=()=>{if(!(Ke.voo||Ke.lista.length>=Ke.alvoN)){if(!xb()){th=setTimeout(t,200);return}qf(!0),gc(Ke.lista.length),th=setTimeout(t,Ke.alvoN-Ke.lista.length>20?90:180)}};t()}var xb=()=>!Ke.voo&&v.estado!=="evento"&&wn.style.display!=="block",W0=()=>!Ke.voo&&Ke.lista.length<Ke.alvoN;async function _b(){let i=performance.now();for(;W0()&&performance.now()-i<6e3;)await new Promise(e=>setTimeout(e,100))}function gc(i){let e=document.getElementById("cont-baloes");e&&(e.textContent=`\u{1F388} ${i}/${tr}`);let t=document.getElementById("barra-baloes");t&&(t.style.width=100*i/tr+"%")}var Js=new w,d0=new w,Vo=new w,Or=new w,Xu=new w,ko=new w,f0=new w,p0=new rt,m0=new dt,g0=new w,x0=new Hn,Nf=!1;function yb(i){if(jt.jogo){Ke.malha&&(Ke.malha.visible=!1),Ke.linhas&&(Ke.linhas.visible=!1);return}let e=Ke.lista.length,t=e>0&&v.obj&&v.obj.visible&&(Ke.voo||v.estado!=="evento");if(Ke.malha.visible=t,Ke.linhas.visible=t,!t){for(let c of Ke.lista)c.rel=null;Nf=!1;return}Or.set(0,0,1).applyQuaternion(v.obj.quaternion),Or.y=0,Or.lengthSq()<1e-4&&Or.set(0,0,1),Or.normalize(),(v.peito||v.obj).getWorldPosition(Js),Js.addScaledVector(Or,-.17),Nf&&i>0?(Vo.subVectors(Js,d0).divideScalar(i),Vo.y=0,Vo.length()>6&&Vo.setLength(6)):Vo.set(0,0,0),d0.copy(Js),Nf=!0,Xu.set(-1,0,0).applyQuaternion(nn.quaternion),Xu.y=0,Xu.normalize();let n=G0(e),s=n*1.2*Math.cbrt(e)+n,r=Ke.voo?0:.15+s*.2,o=performance.now()/1e3,a=Ke.linhas.geometry.attributes.position.array;for(let c=0;c<e;c++){let l=Ke.lista[c],u=gb(e)[c];l.s<1&&(l.s=Math.min(1,l.s+i*3.2));let h=l.s<1?1-Math.pow(1-l.s,3)*(1-.25*Math.sin(l.s*9)):1;ko.set(u.x*s,.75+s*1.05+u.y*s,u.z*s).addScaledVector(Or,-.18).addScaledVector(Xu,r).addScaledVector(Vo,-.06),ko.x+=Math.sin(o*.9+l.fase)*n*.25,ko.y+=Math.sin(o*1.3+l.fase*1.7)*n*.2,ko.z+=Math.cos(o*.8+l.fase)*n*.25,l.rel||(l.rel=l.s<1?new w(0,0,0):ko.clone()),f0.copy(ko).sub(l.rel).multiplyScalar(18*i),l.vel.add(f0),l.vel.multiplyScalar(Math.exp(-i*5)),l.rel.addScaledVector(l.vel,i*3),l.pos.copy(Js).add(l.rel),x0.set(0,0,Math.sin(o+l.fase)*.1),m0.setFromEuler(x0),g0.set(n*h,n*1.18*h,n*h),p0.compose(l.pos,m0,g0),Ke.malha.setMatrixAt(c,p0);let d=c*6;a[d]=Js.x,a[d+1]=Js.y,a[d+2]=Js.z,a[d+3]=l.pos.x,a[d+4]=l.pos.y-n*1.25*h,a[d+5]=l.pos.z}Ke.malha.count=e,Ke.malha.instanceMatrix.needsUpdate=!0,Ke.linhas.geometry.setDrawRange(0,e*2),Ke.linhas.geometry.attributes.position.needsUpdate=!0}function vb(i,e,t){let n=new xt({color:e,transparent:!0,opacity:1,side:Kt}),s=[],r=new fn(t*.35,t*.22);for(let a=0;a<7;a++){let c=new Se(r,n);c.position.copy(i),nt.add(c),s.push({m:c,v:new w((Math.random()-.5)*5,Math.random()*3,(Math.random()-.5)*5),w:Math.random()*12})}let o=0;lt(a=>{o+=a;for(let c of s)c.v.y-=9*a,c.m.position.addScaledVector(c.v,a),c.m.rotation.x+=c.w*a,c.m.rotation.y+=c.w*.7*a;if(n.opacity=Math.max(0,1-o/.6),o>.6){for(let c of s)nt.remove(c.m);return r.dispose(),n.dispose(),!1}})}function lp(){if(qe=qe||new(window.AudioContext||window.webkitAudioContext),qe.state!=="running")try{qe.resume()}catch{}return qe.state==="running"?qe:null}var _0=0;function Mb(){let i=lp();if(!i)return;let e=Math.max(i.currentTime,_0);_0=e+.05;try{let n=i.createBuffer(1,i.sampleRate*.42,i.sampleRate),s=n.getChannelData(0),r=0;for(let m=0;m<s.length;m++)r=r*.6+(Math.random()*2-1)*.4,s[m]=r;let o=i.createBufferSource();o.buffer=n;let a=i.createBiquadFilter();a.type="bandpass",a.Q.value=2.2;let c=380+Math.random()*120;a.frequency.setValueAtTime(c,e),a.frequency.exponentialRampToValueAtTime(c*3.6,e+.42);let l=i.createGain();l.gain.setValueAtTime(1e-4,e),l.gain.exponentialRampToValueAtTime(.55,e+.08),l.gain.setValueAtTime(.55,e+.42*.7),l.gain.exponentialRampToValueAtTime(1e-4,e+.42),o.connect(a),a.connect(l),l.connect(ri()),o.start(e);let u=i.createOscillator();u.type="triangle";let h=e+.42*.78,d=700+Math.random()*300;u.frequency.setValueAtTime(d,h),u.frequency.linearRampToValueAtTime(d*1.5,h+.09);let f=i.createOscillator();f.frequency.value=38;let p=i.createGain();p.gain.value=60,f.connect(p),p.connect(u.frequency);let x=i.createGain();x.gain.setValueAtTime(1e-4,h),x.gain.exponentialRampToValueAtTime(.16,h+.02),x.gain.exponentialRampToValueAtTime(1e-4,h+.11),u.connect(x),x.connect(ri()),u.start(h),f.start(h),u.stop(h+.13),f.stop(h+.13)}catch{}}function Sb(i=1){let e=lp();if(!e)return;let t=e.currentTime;try{let s=e.createBuffer(1,e.sampleRate*.09,e.sampleRate),r=s.getChannelData(0);for(let h=0;h<r.length;h++)r[h]=(Math.random()*2-1)*Math.pow(1-h/r.length,6);let o=e.createBufferSource();o.buffer=s,o.playbackRate.value=.85+Math.random()*.4;let a=e.createBiquadFilter();a.type="highpass",a.frequency.value=700;let c=e.createGain();c.gain.value=1.3*i,o.connect(a),a.connect(c),c.connect(ri()),o.start(t);let l=e.createOscillator();l.type="sine",l.frequency.setValueAtTime(260+Math.random()*80,t),l.frequency.exponentialRampToValueAtTime(70,t+.07);let u=e.createGain();u.gain.setValueAtTime(.9*i,t),u.gain.exponentialRampToValueAtTime(.001,t+.09),l.connect(u),u.connect(ri()),l.start(t),l.stop(t+.1)}catch{}}var Yt={el:null,v:0,alvo:0,vel:1};function xc(i,e=.8){Yt.el||(Yt.el=new Audio("sons/vento.mp3"),Yt.el.loop=!0,Yt.el.volume=0),Yt.alvo=ap()?i:0,Yt.vel=1/Math.max(.1,e),Yt.alvo>0&&Yt.el.paused&&Yt.el.play().catch(()=>{})}setInterval(()=>{if(!Yt.el)return;let i=Yt.alvo-Yt.v,e=.05*Yt.vel;Yt.v+=Math.abs(i)<e?i:Math.sign(i)*e,Yt.el.volume=Math.max(0,Math.min(1,Yt.v)),Yt.v<=.001&&Yt.alvo===0&&!Yt.el.paused&&Yt.el.pause()},50);async function Eb(i){let e=W=>new Promise(H=>{let oe=0;lt(K=>{if(oe+=K,oe>W)return H(),!1})});for(Ke.voo=!0,clearTimeout(th);Ke.lista.length<tr;)qf(!1);v.estado="evento",v.cenaLivre=!0,v.balaoCanto=!0,Dt("bravo",.3);let t=v.pos.clone(),n=new w(Math.sin(v.yaw),0,Math.cos(v.yaw)),s=new w(-n.z,0,n.x),r=new w(0,.95,0),o=(W,H=0,oe=0)=>new dt().setFromAxisAngle(new w(0,1,0),W).multiply(new dt().setFromEuler(new Hn(H,0,oe))),a=v.yaw;v.planoEvento={cam:t.clone().addScaledVector(n,6).addScaledVector(s,1.2).setY(t.y+1.4),olha:t.clone().setY(t.y+2.4),corte:!0,ceu:!0},v.musicaCena="voo",xc(.7,1),await new Promise(W=>{let H=0;lt(oe=>{H+=oe;let K=H>1.6?Math.max(0,Math.sin((H-1.6)*5))*Math.min(.18,(H-1.6)*.08):0,se=o(a,0,Math.sin(H*6)*.04*Math.min(1,H));if(v.carregado={pos:t.clone().add(r).setY(t.y+r.y+K).sub(r.clone().applyQuaternion(se)),quat:se},H>4)return W(),!1})}),Dt(v.acts.debatendo?"debatendo":"flutuar",.25),qt("subindo",.9),xc(.35,2);let c=t.clone().add(r),l=tp(),u=t.clone().addScaledVector(n.dot(l.f)>=0?l.f:l.f.clone().negate(),7.5).addScaledVector(l.r,-1.8);sh(u);let h=new hi({map:ii(),color:16777215,transparent:!0,opacity:.8,depthWrite:!1,fog:!1}),d=Ke.nuvens=[],f=c.clone().addScaledVector(n,2).setY(c.y+25);for(let W=0;W<16;W++){let H=new Ai(h);H.position.copy(f).addScaledVector(n,(Math.random()-.3)*60).addScaledVector(s,(Math.random()-.5)*60),H.position.y+=6+Math.random()*14,H.scale.set(9+Math.random()*8,4+Math.random()*3,1),nt.add(H),d.push(H)}let p=c.clone(),x=a;await new Promise(W=>{let H=0;lt(oe=>{H+=oe;let K=Math.min(1,H/3.8);p=c.clone(),p.y+=K*K*25,p.addScaledVector(n,K*K*2);let se=o(x,0,Math.sin(H*4)*.12);if(v.carregado={pos:p.clone().sub(r.clone().applyQuaternion(se)),quat:se},v.planoEvento={cam:u.clone().setY(t.y+1.4+K*K*21),olha:p.clone().setY(p.y+1.2),corte:!0},K>=1)return W(),!1})});let m=p.clone(),g=!0,E=0,T=p.clone(),b=null,L=W=>{let H=m.clone().addScaledVector(n,W*2.4).addScaledVector(s,Math.sin(W*.45)*7);return H.y+=Math.min(1,W/4)*4+Math.sin(W*.9)*.8,H};lt(W=>{if(!g)return!1;E+=W;let H=L(E),oe=L(E+.2),K=oe.clone().sub(H);K.y=0,K.normalize(),T.copy(H);let se=s.clone().multiplyScalar(Math.cos(E*.45)>=0?-1:1),ae=H.clone().addScaledVector(K,4.8).addScaledVector(se,1.4);ae.y+=.55,b=b?b.lerp(ae,Math.min(1,W*3)):ae.clone();let Ne=b.clone().sub(H);x=er(x,Math.atan2(Ne.x,Ne.z),Math.min(1,W*4));let _e=o(x,Math.sin(E*2.2)*.1,Math.sin(E*3.1)*.18);v.carregado={pos:H.clone().sub(r.clone().applyQuaternion(_e)),quat:_e},v.planoEvento={cam:b.clone(),olha:H.clone().setY(H.y+.75),corte:!0,ceu:!0}}),await e(.6),await Zn(i.resposta||"Me desce daqui, pessoal! Pra que tanto bal\xE3o?!",i.audio),await e(.4);let I=.2;for(;Ke.lista.length>1;)Cc(!0),await e(I),I=Math.max(.035,I*.93);await e(.35),g=!1;let _=T.clone(),R=o(x);v.carregado={pos:_.clone().sub(r.clone().applyQuaternion(R)),quat:R};let X=new w(Math.sin(x),0,Math.cos(x));v.planoEvento={cam:_.clone().addScaledVector(X,2.4).setY(_.y+.75),olha:_.clone().setY(_.y+.65),corte:!0,ceu:!0},await e(.5),Cc(!0),v.musicaCena="silencio",xc(.08,.3),Dt(v.acts.flutuar?"flutuar":"bravo",.25);let B=!0;lt(W=>{if(!B)return!1;let H=performance.now()/1e3,oe=_.clone();oe.y+=Math.sin(H*2.2)*.06;let K=o(x,0,Math.sin(H*1.7)*.05);v.carregado={pos:oe.sub(r.clone().applyQuaternion(K)),quat:K}}),await e(1),await Zn(i.ultimas||"Ferrou.",i.audioUltimas),await e(.35),B=!1,xc(0,.2),qt("grito",1.1),qt("caindo",1),Dt(v.acts.debatendo?"debatendo":"flutuar",.1),await new Promise(W=>{let H=0;lt(oe=>{H+=oe;for(let ae of d)ae.position.y+=oe*(8+H*16);let K=o(x,Math.PI/2*Math.min(1,H*1.2)),se=_.clone();if(se.y-=H*H*7,v.carregado={pos:se.sub(r.clone().applyQuaternion(K)),quat:K},v.planoEvento={cam:_.clone().addScaledVector(X,2.6).setY(_.y+1.2),olha:_.clone().setY(_.y-H*H*6),corte:!0,ceu:!0},H>1.1)return W(),!1})});for(let W of d)nt.remove(W);h.dispose();let V=t.clone().addScaledVector(n,.6);V.y=t.y+.2;let k=Math.atan2(n.x,n.z),y=o(k,Math.PI/2);v.planoEvento={cam:t.clone().addScaledVector(n,5.6).addScaledVector(s,.9).setY(t.y+2.1),olha:t.clone().addScaledVector(n,-2).setY(t.y+.7),corte:!0,ceu:!0},Dt("flutuar",.1),await new Promise(W=>{let H=0;lt(oe=>{H+=oe;let K=Math.min(1,H/.8),se=V.clone();if(se.y+=(1-K*K)*14,v.carregado={pos:se.sub(r.clone().applyQuaternion(y)),quat:y},K>=1)return W(),!1})}),Vr("caindo",.1),qt("impacto",1.2),H0(V.clone().setY(t.y),22),v.yaw=k,v.pos.copy(V).setY(t.y);let M={pos:V.clone().sub(r.clone().applyQuaternion(y)),quat:y.clone()};v.carregado=M;let Y=v.acts.flutuar;Y&&(Y.time=.35,Y.timeScale=0),await e(.9),i.audio3&&(D0(i.audio3),await e(2.2)),await e(.3);{let W=v.acts.levantando,H=o(k),oe=v.pos.clone();W&&(W.timeScale=0,W.time=0,Dt("levantando",.5)),await new Promise(K=>{let se=0;lt(ae=>{se+=ae;let Ne=Ui(Math.min(1,se/.5));if(v.carregado={pos:M.pos.clone().lerp(oe,Ne),quat:M.quat.clone().slerp(H,Ne)},Ne>=1)return K(),!1})}),v.carregado=null,Y&&(Y.timeScale=1)}if(v.acts.levantando){v.acts.levantando.timeScale=.8;let W=v.acts.levantando,H=W.getClip().duration;await new Promise(oe=>{let K=0;lt(se=>{if(K+=se,W.time>=H-.3||K>14)return oe(),!1})})}else await e(2);Dt("bravo",.3),v.balaoCanto=!1,await e(.4),i.resposta2&&(Oi.textContent="",await Zn(i.resposta2,i.audio2)),await e(.6),up()}function up(){for(xc(0,.3),(v.musicaCena==="voo"||v.musicaCena==="silencio")&&(v.musicaCena=null);Ke.lista.length;)Cc();for(let e of Ke.nuvens||[])nt.remove(e);Ke.nuvens=[],Ke.voo=!1,Ke.alvoN=0,gc(0);try{jt.modoTeste||localStorage.setItem("tioBaloes","0")}catch{}v.carregado=null,v.cenaLivre=!1,v.balaoCanto=!1,v.obj.visible=!0;let i=v.acts.flutuar;i&&(i.timeScale=1),window.__sock&&window.__sock.connected&&window.__sock.emit("vooFim"),gh()}var Dn=null,Sc=!1;function X0(i,e){v.obj.updateMatrixWorld(!0);let t=new w(0,0,1).transformDirection(v.obj.matrixWorld);t.y=0,t.normalize();let n=new w(-t.z,0,t.x),s=e-i.y,r=Math.max(.1,s*.5),o=new _t({color:16110187,roughness:.65}),a=[],c=(l,u,h)=>{let d=new Se(new an(l,18,14),o);return d.position.copy(u),h&&d.scale.copy(h),d.lookAt(u.clone().add(t)),nt.add(d),a.push(d),d};c(r*1.02,new w(i.x,e-r*.45,i.z).addScaledVector(t,-r*.8),new w(1.2,.9,1)),c(r*1,new w(i.x,i.y-r*.3,i.z).addScaledVector(t,-r*1.25),new w(1.25,1.8,.6));for(let l of[-1,1])c(r*.42,new w(i.x,i.y-r*.05,i.z).addScaledVector(n,l*r*1.2).addScaledVector(t,-r*.6),new w(1,2,1));c(r*.42,new w(i.x,e+r*.02,i.z).addScaledVector(t,r*.1),new w(1.7,.45,.6));for(let l of a)v.cabeca.attach(l);return a}function bb(){if(!Dn)return;let i=Dn.pecas.filter(n=>n.userData.peruca);for(let n of i)n.parent&&n.parent.remove(n),n.geometry.dispose();v.obj.updateMatrixWorld(!0);let e=v.cabeca.getWorldPosition(new w),t=X0(e,e.y+Dn.alturaCabeca);for(let n of t)n.userData.peruca=!0,n.visible=!1;Dn.pecas=Dn.pecas.filter(n=>!n.userData.peruca).concat(t)}function hp(){if(Dn)return Dn;let i=v.malhas[0];if(!i||!i.material.map)return null;let e=i.material.map.image,t=document.createElement("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let g=0;g<r.length;g+=4){let E=r[g],T=r[g+1],b=r[g+2];if(b>E+18&&b>=T+6){let L=Math.min(1.25,Math.max(.35,(E+T+b)/3/70));r[g]=Math.min(255,245*L),r[g+1]=Math.min(255,75*L),r[g+2]=Math.min(255,165*L)}}n.putImageData(s,0,0);let o=new bn(t);o.colorSpace=i.material.map.colorSpace,o.flipY=i.material.map.flipY,o.needsUpdate=!0,v.obj.updateMatrixWorld(!0);let a=null;v.obj.traverse(g=>{!a&&g.isBone&&/Hips$/.test(g.name)&&(a=g)});let c=v.cabeca.getWorldPosition(new w),l=a.getWorldPosition(new w),u=new w,h=c.y+.2,d=.2;for(let g of v.malhas){let E=g.geometry.attributes.position;for(let T=0;T<E.count;T+=3){u.fromBufferAttribute(E,T),g.applyBoneTransform(T,u),u.applyMatrix4(g.matrixWorld),Math.hypot(u.x-c.x,u.z-c.z)<.13&&u.y>c.y&&(h=Math.max(h,u.y));let L=Math.hypot(u.x-l.x,u.z-l.z);Math.abs(u.y-(l.y+.02))<.05&&L<.3&&(d=Math.max(d,L))}}let f=X0(c,h),p={rt:d*1.08,rb:d*1.9,h:.58,rad:28,seg:6},x=new Se(new $t(p.rt,p.rb,p.h,p.rad,p.seg,!0),new _t({color:16732067,roughness:.45,metalness:.15,side:Kt}));x.position.copy(l),x.position.y-=.22,nt.add(x),a.attach(x),x.userData.sr=p;let m=g=>{let E=null;return v.obj.traverse(T=>{!E&&T.isBone&&g.test(T.name)&&(E=T)}),E};x.userData.pernas=[m(/LeftLeg$/),m(/LeftFoot$/),m(/RightLeg$/),m(/RightFoot$/)].filter(Boolean),lt(()=>{x.visible&&Tb(x)});for(let g of f)g.userData.peruca=!0;Dn={rosa:o,azul:i.material.map,pecas:[...f,x],alturaCabeca:h-c.y};for(let g of Dn.pecas)g.visible=!1;return Dn}var wb=new w;function Tb(i){let{rt:e,rb:t,h:n,rad:s,seg:r}=i.userData.sr,o=i.geometry.attributes.position;i.updateMatrixWorld(!0);let a=i.userData.pernas.map(u=>i.worldToLocal(u.getWorldPosition(wb.clone()))),c=Math.hypot(n,t-e),l=Math.atan2(t-e,n);for(let u=0;u<=s;u++){let h=u/s*Math.PI*2,d=Math.sin(h),f=Math.cos(h),p=l;for(let x of a){let m=Math.hypot(x.x,x.z);if(m<1e-4)continue;let g=(x.x*d+x.z*f)/m,E=Math.min(1,Math.max(0,(g-.55)/.35));if(E<=0)continue;let T=m-e,b=n/2-x.y;if(b<-.05||Math.hypot(T,b)>c*1.35)continue;let L=Math.atan2(T,Math.max(b,.01))+.22;L>l&&(p=Math.max(p,l+(Math.min(L,2.2)-l)*E))}for(let x=0;x<=r;x++){let m=x/r,g=x*(s+1)+u,E=e+Math.sin(p)*c*m;o.setXYZ(g,E*d,n/2-Math.cos(p)*c*m,E*f)}}o.needsUpdate=!0,i.geometry.computeVertexNormals()}var qu=null;function lh(i,e){if(!qu){let t=new yt,n=new Se(new $t(.18,1.25,7,32,1,!0),new xt({color:16774084,transparent:!0,opacity:0,blending:Ii,depthWrite:!1,side:Kt,fog:!1}));n.position.y=3.5,t.add(n);let s=new Se(new Gn(1.25,32),new xt({color:16774084,transparent:!0,opacity:0,blending:Ii,depthWrite:!1}));s.rotation.x=-Math.PI/2,s.position.y=.03,t.add(s);let r=new br(16773580,0,12,.32,.45,1);r.position.set(0,7,0),t.add(r),t.add(r.target),nt.add(t),qu={g:t,cone:n,chao:s,luz:r,k:0,alvo:0},lt(o=>{let a=qu;a.k+=(a.alvo-a.k)*Math.min(1,o*6),a.cone.material.opacity=.28*a.k,a.chao.material.opacity=.35*a.k,a.luz.intensity=60*a.k,a.g.visible=a.k>.01,Un.toneMappingExposure=1.12-.5*a.k,v.obj&&a.g.position.set(v.pos.x,v.pos.y-.16,v.pos.z)})}qu.alvo=i?1:0}function Yf(i){let e=hp();if(e){for(let t of v.malhas)t.material.map=i?e.rosa:e.azul,t.material.needsUpdate=!0;for(let t of e.pecas)t.visible=i}}function Ab(){Sc=!1;try{Yf(!1),lh(!1)}catch{}Vr("survive",.3),Vr("surviveIntro",.3)}async function Rb(i){let e=m=>new Promise(g=>{let E=0;lt(T=>{if(E+=T,E>m)return g(),!1})}),t=(m,g,E)=>new Promise(T=>{let b=0;lt(L=>{b+=L;let I=Math.min(1,b/E);if(v.yaw=m+(g-m)*Ui(I),I>=1)return T(),!1})});v.estado="evento",v.cenaLivre=!0,Dt("bravo",.3);let n=v.yaw,s=new w(Math.sin(n),0,Math.cos(n)),r=v.pos.clone();v.planoEvento={cam:r.clone().addScaledVector(s,4.3).setY(r.y+1.6),olha:r.clone().setY(r.y+1.15),corte:!0},hp(),Dt("bravo",.01),v.mixer.update(.5),bb(),Sc=!0;let o=performance.now(),a=qt("survive",1.1);for(await t(n,n+Math.PI,.6),Yf(!0);performance.now()-o<5100;)await e(.05);lh(!0,r),await t(n+Math.PI,n+Math.PI*2,.6),v.yaw=n;let c=["cancan","silly","salsa","maraschino","salsa2"].filter(m=>v.acts[m]);for(let m=c.length-1;m>0;m--){let g=Math.floor(Math.random()*(m+1));[c[m],c[g]]=[c[g],c[m]]}c.length||c.push("danca1","danca2");let l=m=>{let g=rh.survive;g&&g.g.gain.setTargetAtTime(g.base/1.1*m,qe.currentTime,.15)};l(.85);let u=o+24e3,h=0,d=()=>{Dt(c[h++%c.length],.35)};d();let f=performance.now()+4200,p=!0;lt(()=>{if(!Sc||!p)return!1;performance.now()>f&&(d(),f=performance.now()+4200)}),await e(.5),l(.45),await Zn(i.resposta,i.audio),l(.85),await e(1.2),i.resposta2&&(Oi.textContent="",l(.45),await Zn(i.resposta2,i.audio2),l(.85)),l(1.1);let x=Math.max(u+4e3,performance.now()+6e3);for(;performance.now()<x;)await e(.1);p=!1,await e(.3),Dt("bravo",.3),await t(n,n+Math.PI,.5),Yf(!1),lh(!1),await t(n+Math.PI,n+Math.PI*2,.5),v.yaw=n,Vr("survive",1),Sc=!1,Dt("bravo",.3),i.resposta3&&(Oi.textContent="",await e(.6),await Zn(i.resposta3,i.audio4)),v.cenaLivre=!1,v.planoEvento=null,gh()}var Uf=["sons/trilha2.mp3","sons/trilha1.mp3"],Ff=Math.max(0,Math.min(1,parseFloat(Fi.get("musica")??"0.35"))),Wt={el:null,i:Math.random()<.5?0:1,vol:0,tocando:!1};function q0(){Wt.el||(Wt.el=new Audio,Wt.el.preload="auto",Wt.el.onended=()=>{Wt.i=(Wt.i+1)%Uf.length,Wt.el.src=Uf[Wt.i],Wt.el.play().catch(()=>{Wt.tocando=!1})},Wt.el.src=Uf[Wt.i],Wt.el.volume=0),Wt.el.play().then(()=>{Wt.tocando=!0}).catch(()=>{Wt.tocando=!1})}setInterval(()=>{if(Ff<=0)return;let i=Pc&&Tc;if(i&&!Wt.tocando&&q0(),!Wt.el)return;let e=!i||Sc||v.musicaCena?0:v.falando?Ff*.4:Ff;Wt.vol+=(e-Wt.vol)*.25,Wt.el.volume=Math.max(0,Math.min(1,Wt.vol)),v.musicaCena&&v.estado!=="evento"?(Wt.foraCena=(Wt.foraCena||0)+1)>30&&(v.musicaCena=null,Wt.foraCena=0):Wt.foraCena=0;for(let t of Y0){let n=i&&v.musicaCena===t.nome;if(n&&!t.ligada&&(t.ligada=!0,t.el||(t.el=new Audio(t.url),t.el.loop=!0,t.el.volume=0),t.doComeco&&(t.el.currentTime=0),t.el.play().catch(()=>{})),!n&&t.ligada&&(t.ligada=!1),!t.el)continue;let s=n?v.falando?t.vol*t.naFala:t.vol:0;t.v+=(s-t.v)*.2,t.el.volume=Math.max(0,Math.min(1,t.v)),!n&&t.v<.01&&!t.el.paused&&t.el.pause()}},100);var Y0=[{nome:"patrao",url:"sons/patrao_musica.mp3",vol:.85,naFala:.65,doComeco:!1,v:0},{nome:"tensao",url:"sons/tensao.mp3",vol:.55,naFala:.7,doComeco:!0,v:0},{nome:"acao",url:"sons/acao_touro.mp3",vol:.3,naFala:.6,doComeco:!0,v:0},{nome:"voo",url:"sons/balao_magico.mp3",vol:.55,naFala:.5,doComeco:!0,v:0}];setTimeout(()=>{let i=Y0.find(e=>e.nome==="voo");i.el||(i.el=new Audio(i.url),i.el.preload="auto",i.el.loop=!0,i.el.volume=0,i.el.load()),Yt.el||(Yt.el=new Audio("sons/vento.mp3"),Yt.el.loop=!0,Yt.el.volume=0,Yt.el.preload="auto",Yt.el.load())},8e3);document.addEventListener("pointerdown",()=>{!Wt.tocando&&Wt.el&&q0()});function Zf(){let i=v.caminhao;if(!i)return;v.caminhao=null;let{cam:e,f:t}=i,n=0,s=0;lt(r=>{n+=r,s=Math.min(12,s+r*4.5),e.position.addScaledVector(t,s*r);for(let o of e.userData.rodas)o.rotation.x+=s*r/.48;if(n>7){nt.remove(e);for(let[o,a,c,l]of ph)Ps.set(o,a,c,l);return Ps.commit(),!1}})}var Cb=null,Xt=[],zr=[],mc=null;function Ib(){(!mc||Math.hypot(v.pos.x-mc.x,v.pos.z-mc.z)>.25)&&(mc={x:v.pos.x,z:v.pos.z},zr.unshift(mc),zr.length>160&&zr.pop())}function Z0(i){let e=Math.hypot(v.pos.x-(zr[0]?.x??v.pos.x),v.pos.z-(zr[0]?.z??v.pos.z)),t={x:v.pos.x,z:v.pos.z};for(let s=0;s<zr.length;s++){let r=zr[s],o=Math.hypot(r.x-t.x,r.z-t.z);if(e+o>=i&&o>0){let a=(i-e)/o;return{x:t.x+(r.x-t.x)*a,z:t.z+(r.z-t.z)*a,dx:(t.x-r.x)/o,dz:(t.z-r.z)/o}}e+=o,t=r}let n=v.yaw;return{x:v.pos.x-Math.sin(n)*i,z:v.pos.z-Math.cos(n)*i,dx:Math.sin(n),dz:Math.cos(n)}}function Pb(i){let e=0;for(let t of i)e=e*31+t.charCodeAt(0)>>>0;return e}function K0(i){if(!Ln||!Ln.length)return null;let e=Pb(i.nome),t=new Set(Xt.map(m=>m.k)),n=(e+(i.troca||0))%Ln.length;for(let m=0;m<Ln.length&&t.has(n);m++)n=(n+1)%Ln.length;let s=Ln[n],r=np(s),o=new yt;o.add(r.inner);let a=new Se(new Gn(.42,16),new xt({map:ii(),color:0,transparent:!0,opacity:.35,depthWrite:!1}));a.rotation.x=-Math.PI/2,a.position.y=.18,o.add(a);let c=$f(.44*s.alt/1.75);c.position.set(0,.22*s.alt/1.75,-.12),c.visible=!1,o.add(c),nt.add(o);let l=document.createElement("div");l.className="morador";let u=document.createElement("img");u.alt="",u.src=i.foto||"data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40"><rect width="40" height="40" fill="#0f5132"/><text x="20" y="27" font-size="20" text-anchor="middle" fill="#fff" font-family="Arial">'+(i.nome||"?")[0].toUpperCase()+"</text></svg>");let h=document.createElement("span");h.textContent="@"+(i.arroba||i.nome).slice(0,18),u.onerror=()=>{u.onerror=null,u.src="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40"><rect width="40" height="40" fill="#0f5132"/><text x="20" y="27" font-size="20" text-anchor="middle" fill="#fff" font-family="Arial">'+(i.nome||"?")[0].toUpperCase()+"</text></svg>")},l.append(h),document.getElementById("palco").appendChild(l);let d=j0(i.foto,i.nome);nt.add(d);let f=null;r.inner.traverse(m=>{!f&&/^bip[_\s]?Head\d*_\d+$/i.test(m.name)&&(f=m)}),f||r.inner.traverse(m=>{!f&&m.isBone&&/head/i.test(m.name)&&!/nub|top|end/i.test(m.name)&&(f=m)}),f&&f.scale.setScalar(.001);let p=document.createElement("div");p.className="fala-morador",document.getElementById("palco").appendChild(p);let x=Z0(8+Xt.length*1.2);return{nome:i.nome,foto:i.foto||"",arroba:i.arroba||"",troca:i.troca||0,ossos:$0(r.inner),palma:0,k:n,obj:o,mixer:r.mixer,acts:r.acts,act:r.acts.andar,vel:(v.passo||1.5)*s.alt/1.78,pos:new w(x.x,.16,x.z),yaw:Math.atan2(x.dx,x.dz),rotulo:l,cab:d,osCab:f,fala:p,caixote:c,alt:s.alt,estado:"andar",resto:0}}function dp(i,e){let t=Xt.find(o=>o.nome===i);if(!t||t.estado==="acao")return;let n=e==="danca"?"danca1":e,s=t.acts[n],r=fh[e];if(!(!s||!r)){t.estado="acao",t.resto=r.dur,t.acaoAtual=e;for(let[o,a]of Object.entries(t.acts))o!==n&&a.isRunning()&&a.fadeOut(.35);s.reset().setEffectiveWeight(1).fadeIn(.35).play(),s.timeScale=1,t.caixote.visible=e==="sentar"}}function uh(i,e){let t=Xt.find(n=>n.nome===i);!t||!e||(t.fala.textContent=e.length>70?e.slice(0,68)+"\u2026":e,t.fala.classList.add("mostra"),t.falaAte=performance.now()+Math.max(5e3,e.length*90))}function _h(i,e){let t=Xt.findIndex(r=>r.nome===i);if(t<0||!Ln)return;let n=Xt[t],s=K0({nome:i,foto:n.foto,arroba:n.arroba,troca:e??n.troca+1});s&&(s.pos.copy(n.pos),s.yaw=n.yaw,n.falaAte&&(s.fala.textContent=n.fala.textContent,s.falaAte=n.falaAte),Xt[t]=s,J0(n))}function j0(i,e){let t=document.createElement("canvas");t.width=t.height=256;let n=t.getContext("2d"),s=new bn(t);s.colorSpace=Pt;let r=a=>{if(n.clearRect(0,0,256,256),n.fillStyle="#1b1b1b",n.beginPath(),n.arc(128,128,127,0,Math.PI*2),n.fill(),n.fillStyle="#f97316",n.beginPath(),n.arc(128,128,120,0,Math.PI*2),n.fill(),n.save(),n.beginPath(),n.arc(128,128,106,0,Math.PI*2),n.clip(),a){let c=Math.min(a.width,a.height);n.drawImage(a,(a.width-c)/2,(a.height-c)/2,c,c,22,22,212,212)}else n.fillStyle="#0f5132",n.fillRect(0,0,256,256),n.fillStyle="#fff",n.font="bold 120px Arial",n.textAlign="center",n.textBaseline="middle",n.fillText((e||"?")[0].toUpperCase(),128,136);n.restore(),s.needsUpdate=!0};if(r(null),i){let a=new Image;a.crossOrigin="anonymous",a.onload=()=>r(a),a.src=/^https?:/.test(i)?"foto?u="+encodeURIComponent(i):i}let o=new Ai(new hi({map:s,alphaTest:.5,depthTest:!0,depthWrite:!0}));return o.scale.set(.44,.44,1),o.renderOrder=1,o}function J0(i){nt.remove(i.obj),i.rotulo.classList.add("sai"),setTimeout(()=>i.rotulo.remove(),600),i.fala.remove(),nt.remove(i.cab),i.cab.material.map.dispose(),i.cab.material.dispose(),i.obj.traverse(e=>{e.isMesh&&(e.material.map?.dispose(),e.material.dispose())})}var nh=null;function Jo(i){if(!Ln){nh=i;return}let e=new Set(i.map(t=>t.nome));for(let t=Xt.length-1;t>=0;t--)e.has(Xt[t].nome)||(J0(Xt[t]),Xt.splice(t,1));for(let t of i){let n=Xt.find(s=>s.nome===t.nome);n&&(t.troca||0)!==n.troca&&_h(t.nome,t.troca||0)}for(let t of i)if(!Xt.some(n=>n.nome===t.nome)){let n=K0(t);n&&Xt.push(n)}Xt.sort((t,n)=>i.findIndex(s=>s.nome===t.nome)-i.findIndex(s=>s.nome===n.nome))}var Ni=new w,hh=!1;function Lb(i,e){let t=[-.85,.85,-1.7,1.7,0],n=[-.425,.425,-1.275,1.275];return i<5?[2.1,t[i]]:i<9?[3.15,n[i-5]]:[4.2,0]}function $0(i){let e={};return i.traverse(t=>{let n=t.isBone&&/bip_?([LR])_?(UpperArm|Forearm|Hand)/i.exec(t.name);n&&!e[n[1].toUpperCase()+n[2].toLowerCase()]&&(e[n[1].toUpperCase()+n[2].toLowerCase()]=t)}),e.Lupperarm&&e.Lforearm&&e.Lhand&&e.Rupperarm&&e.Rforearm&&e.Rhand?e:null}var at={S:new w,E:new w,H:new w,T:new w,E2:new w,C:new w,q:new dt,qw:new dt,qp:new dt,a:new w,b:new w,d:new w,p:new w};function Ic(i,e,t){at.a.copy(e).normalize(),at.b.copy(t).normalize(),at.q.setFromUnitVectors(at.a,at.b),i.getWorldQuaternion(at.qw),at.qw.premultiply(at.q),i.parent.getWorldQuaternion(at.qp),i.quaternion.copy(at.qp.invert().multiply(at.qw)),i.updateMatrixWorld(!0)}function Ec([i,e,t],n,s){if(!i||!e||!t)return;let r=i.getWorldPosition(new w),o=e.getWorldPosition(new w),a=t.getWorldPosition(new w),c=r.distanceTo(o),l=o.distanceTo(a),u=n.clone().sub(r),h=Math.min(u.length(),(c+l)*.995);u.normalize();let d=(c*c-l*l+h*h)/(2*h),f=Math.sqrt(Math.max(0,c*c-d*d)),p=new w(0,-1,0).addScaledVector(s,.7);p.addScaledVector(u,-p.dot(u)).normalize();let x=r.clone().addScaledVector(u,d).addScaledVector(p,f);Ic(i,o.clone().sub(r),x.clone().sub(r)),e.getWorldPosition(o),t.getWorldPosition(a),Ic(e,a.clone().sub(o),r.clone().addScaledVector(u,h).sub(o))}function Db(i,e,t){let n=i.ossos,s=i.alt/1.75,r=new w(Math.sin(i.yaw),0,Math.cos(i.yaw)),o=n.Lupperarm.getWorldPosition(new w),a=n.Rupperarm.getWorldPosition(new w);at.C.copy(o).add(a).multiplyScalar(.5);let c=.5+.5*Math.sin(t*Math.PI*2*2.3);for(let l of["L","R"]){let u=n[l+"upperarm"],h=n[l+"forearm"],d=n[l+"hand"];u.getWorldPosition(at.S),h.getWorldPosition(at.E),d.getWorldPosition(at.H);let f=at.S.distanceTo(at.E),p=at.E.distanceTo(at.H),x=at.d.copy(at.S).sub(at.C);x.y=0,x.normalize(),at.T.copy(at.C).addScaledVector(r,.3*s).addScaledVector(x,(.035+.13*c)*s),at.T.y-=.1*s,at.T.lerpVectors(at.H,at.T,e);let m=at.a.copy(at.T).sub(at.S),g=Math.min(m.length(),(f+p)*.995);m.normalize();let E=(f*f-p*p+g*g)/(2*g),T=Math.sqrt(Math.max(0,f*f-E*E));at.p.set(0,-1,0).addScaledVector(x,.6),at.p.addScaledVector(m,-at.p.dot(m)).normalize(),at.E2.copy(at.S).addScaledVector(m,E).addScaledVector(at.p,T),at.E2.lerpVectors(at.E,at.E2,e),Ic(u,at.b.copy(at.E).sub(at.S),at.d.copy(at.E2).sub(at.S)),h.getWorldPosition(at.E),d.getWorldPosition(at.H),Ic(h,at.b.copy(at.H).sub(at.E),at.d.copy(at.T).sub(at.E))}}var Go=null;function Nb(i){if(v.obj){let c=v.pos.clone();c.y+=.1,c.project(nn);let l=v.pos.clone();l.y+=1.95,l.project(nn);let u=v.pos.distanceTo(nn.position),h=.42/Math.max(.5,u)/Math.tan(nn.fov*Math.PI/360)*Nn/2,d=(c.x*.5+.5)*Sn;Go={x0:d-h,x1:d+h,y0:(-l.y*.5+.5)*Nn,y1:(-c.y*.5+.5)*Nn}}if(nh&&Ln){let c=nh;nh=null,Jo(c)}let e=Xt.length;if(!e)return;let t=v.estado!=="andar";for(let c=0;c<e;c++){let l=Xt[e-1-c],[u,h]=Lb(c,e),d=Z0(u),f=d.dz,p=-d.dx,x=d.x+f*h,m=d.z+p*h,g=x-l.pos.x,E=m-l.pos.z,T=Math.hypot(g,E),b=t&&T<.6||vt&&vt.estado.fase==="moto"?0:Math.min(l.vel*(T>2?1.6:1),T/Math.max(i,.001)*.9);if(l.estado==="acao"&&(b=0,(l.resto-=i)<=0)){l.estado="andar";let X=l.acts[l.acaoAtual==="danca"?"danca1":l.acaoAtual];X&&X.fadeOut(.45),l.act.reset().setEffectiveWeight(1).fadeIn(.45).play(),setTimeout(()=>{l.caixote.visible=!1},450)}T>.02&&(l.pos.x+=g/T*b*i,l.pos.z+=E/T*b*i);let L=l.estado==="acao"?l.yaw:b>.15?Math.atan2(g,E):Math.atan2(v.pos.x-l.pos.x,v.pos.z-l.pos.z);l.yaw=er(l.yaw,L,Math.min(1,i*5)),l.estado==="andar"&&(l.act.timeScale=Math.min(1.6,b/l.vel)),l.mixer.update(i),l.obj.position.copy(l.pos),l.obj.rotation.y=l.yaw;let I=(hh||v.estado==="acao")&&l.estado!=="acao"&&b<.2;l.palma=Math.max(0,Math.min(1,l.palma+(I?i*3:-i*4))),l.palma>0&&l.ossos&&(l.obj.updateMatrixWorld(!0),Db(l,l.palma,performance.now()/1e3+l.k*.37));let _=Math.hypot(l.pos.x-nn.position.x,l.pos.z-nn.position.z)<1.6;l.obj.visible=!_,l.osCab?(l.obj.updateMatrixWorld(!0),l.osCab.getWorldPosition(Ni),Ni.y+=.1*l.alt/1.75):(Ni.copy(l.pos),Ni.y+=l.alt-.1);let R=Ni.distanceTo(nn.position);if(Ni.project(nn),l._vis=!_&&Ni.z<1&&Math.abs(Ni.x)<1.15&&Math.abs(Ni.y)<1.15,l._vis){l._dc=R,l._esc=Math.max(.55,Math.min(1,6/R)),l._hx=(Ni.x*.5+.5)*Sn,l._hy=(-Ni.y*.5+.5)*Nn;let X=Sn*.105*l._esc;l._x=l._hx,l._y=l._hy-X/2-3;let B=v.pos.distanceTo(nn.position);l._atras=Go&&R>B&&l._hx>Go.x0&&l._hx<Go.x1&&l._hy>Go.y0&&l._hy<Go.y1}}for(let c of Xt)c.osCab?(c.osCab.getWorldPosition(c.cab.position),c.cab.position.y+=.1*c.alt/1.75):(c.cab.position.copy(c.pos),c.cab.position.y+=c.alt-.1),c.cab.visible=c.obj.visible!==!1;let n=Xt.filter(c=>c._vis).sort((c,l)=>c._dc-l._dc),s=[],r=null;if(n.length&&wn.style.display==="block"){let c=Zu.getBoundingClientRect(),l=wn.getBoundingClientRect();r={x0:l.left-c.left-4,x1:l.right-c.left+4,y0:l.top-c.top-4,y1:l.bottom-c.top+4}}let o=(c,l,u,h)=>r&&c+u/2>r.x0&&c-u/2<r.x1&&l>r.y0&&l-h<r.y1,a=(c,l,u,h)=>{if(!o(c,l,u,h))return[c,l];let d=r.x0-u/2,f=r.x1+u/2,p=d>=u/2+2,x=f<=Sn-u/2-2;return p&&(!x||c-d<f-c)?[d,l]:x?[f,l]:[c,r.y1+h+2]};for(let c of Xt)c._vis||(c.rotulo.style.display="none",c.fala.style.display="none");for(let c of n){c.rotulo.style.display!=="flex"&&(c.rotulo.style.display="flex",c.rotW=c.rotulo.offsetWidth,c.rotH=c.rotulo.offsetHeight);let l=Math.max(.75,c._esc),u=c.rotW*l,h=c.rotH*l,d=Math.max(u/2+2,Math.min(Sn-u/2-2,c._x)),f=c._y;for(let p=0;p<12;p++){[d,f]=a(d,f,u,h);let x=s.find(m=>Math.abs(m.x-d)<(m.w+u)/2+3&&Math.abs(m.y-m.h/2-(f-h/2))<(m.h+h)/2+2);if(!x)break;f=x.y-x.h-3}if(s.push({x:d,y:f,w:u,h}),c.rotulo.style.zIndex=String(100-Math.round(c._dc)),c.rotulo.style.transform=`translate(${Math.round(d)}px, ${Math.round(f)}px) translate(-50%, -100%) scale(${l.toFixed(2)})`,c.falaAte&&performance.now()<c.falaAte){c.fala.style.display!=="block"&&(c.fala.style.display="block",c.falaW=c.fala.offsetWidth,c.falaH=c.fala.offsetHeight);let p=f-h-6,x=Math.max(c.falaW/2+4,Math.min(Sn-c.falaW/2-4,d)),m=Math.max(c.falaH+4,p);[x,m]=a(x,m,c.falaW,c.falaH),x=Math.max(c.falaW/2+4,Math.min(Sn-c.falaW/2-4,x)),c.fala.style.zIndex=String(200-Math.round(c._dc)),c.fala.style.transform=`translate(${Math.round(x-c.falaW/2)}px, ${Math.round(m-c.falaH)}px)`}else c.fala.style.display!=="none"&&(c.fala.style.display="none",c.falaAte=0)}}var Kf=!1;function Ub(){if(!(Kf||!Pc||!Ln||!oh||!xh||!Rc)){Kf=!0;try{let i=performance.now();lh(!1);try{hp()}catch(n){rn("roupa diva: "+n.message)}let e=new yt;if(Dn)for(let n of Dn.pecas)n.visible=!0;let t=n=>{n&&(n.parent&&n.parent.remove(n),e.add(n))};if(t(U0()),t(rp()),t(ip()),Rc){let n=z0();t(n)}for(let n of Ln)t(np(n).inner);if(Ls=Ls||sp(),t(new Se(new fn(.3,.36),new xt({map:Ls,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4}))),t(new Se(new an(.05,8,6),new xt({color:16250607}))),t(new Se(new Gn(.42,16),new xt({map:ii(),color:0,transparent:!0,opacity:.35,depthWrite:!1}))),t($f(.44)),t(new Ai(new hi({map:ii(),color:16777215,transparent:!0,opacity:.85,depthWrite:!1,fog:!1}))),t(new Ai(new hi({map:ii(),color:11901558,transparent:!0,opacity:.6,depthWrite:!1}))),e.position.copy(nn.position),nt.add(e),e.updateMatrixWorld(!0),Un.compile(e,nn,nt),e.traverse(n=>{let s=n.material?Array.isArray(n.material)?n.material:[n.material]:[];for(let r of s)r.map&&Un.initTexture(r.map)}),nt.remove(e),Dn){Un.compile(nt,nn);for(let n of Dn.pecas)n.visible=!1;Dn.rosa&&Un.initTexture(Dn.rosa)}console.log("eventos pr\xE9-carregados em",Math.round(performance.now()-i),"ms")}catch(i){rn("pr\xE9-carga falhou: "+i.message)}}}var Fb=setInterval(()=>{Ub(),Kf&&clearInterval(Fb)},1500);window.__criaPatrao=()=>ip();window.__turma=Jo;window.__mAcao=dp;window.__mFala=uh;window.__mTroca=_h;window.__touro=()=>Cs({nome:"Maria",arroba:"maria_teste",foto:"",pergunta:"",presenteImg:"img/capivara.png",resposta:"Meu Deus, o que \xE9 aquilo? Logo hoje!",resposta2:"Ai! Ui! Maria, pra que isso?! Ai, minha coluna!",resposta3:"Ai, Maria... nunca mais faz isso comigo, viu?",tipo:"presente",evento:"touro"});window.__diva=()=>Cs({nome:"Joao",foto:"",pergunta:"",presenteImg:"img/caracol.png",resposta:"Joao! Que vergonha! Meus vizinhos t\xE3o tudo vendo isso!",resposta2:"Essa peruca nem \xE9 minha! Se rasgar, quem paga \xE9 voc\xEA!",resposta3:"Joao, nunca mais me faz passar uma humilha\xE7\xE3o dessas, viu?",tipo:"presente",evento:"diva"});window.__palmas=i=>{hh=i};window.__suja=i=>{for(let e=0;e<i;e++)ch()};window.__manchas=ns;window.__cabOk=()=>Xt.map(i=>[i.k,i.osCab?i.osCab.name:null]);window.__naEsquina=()=>B0();window.__offs=()=>{let i=t=>{let n=((t-Gt(0))%wt+wt)%wt;return Math.abs(n<wt/2?n:n-wt)},e=t=>{let n=i(t.x),s=i(t.z);return+(n<9&&(s>=9||n<s)?n:s).toFixed(2)};return{tio:e(v.pos),turma:Xt.map(t=>e(t.pos))}};window.__evento=(i,e=1)=>mh({qtd:e,nome:"teste",foto:"",pergunta:"",presenteImg:{garca:"img/coracao.png",patrao:"img/dino.png",touro:"img/capivara.png",diva:"img/caracol.png"}[i]||"img/coracao.png",resposta:i==="patrao"?"N\xE3o acredito que voc\xEA chamou meu patr\xE3o!":"Ah, como voc\xEA faz uma coisa dessas?",resposta2:i==="patrao"?"Me solta! Me solta! Eu n\xE3o quero trabalhar!":null,resposta3:i==="patrao"?"Olha meu olho roxo! Hoje \xE9 minha folga!":null,briga:i==="patrao"?"Toma essa pra aprender que hoje \xE9 meu dia de folga!":null,tipo:"presente",evento:i});var Ob=new Ya,Br={n:0,t:0},FT=performance.now()+9e4;function Q0(){requestAnimationFrame(Q0);let i=Math.min(Ob.getDelta(),.05),e=performance.now();if(Pc){if(v.estado==="andar"&&vt)vt.mover(i);else if(v.estado==="andar"){let o=v.walker;for(;o.pts.length<4;)yi(o);let a=o.pts[0],c=a.x-v.pos.x,l=a.y-v.pos.z;Math.hypot(c,l)<.7&&o.pts.shift();let d=Math.atan2(c,l)-v.yaw;d=Math.atan2(Math.sin(d),Math.cos(d)),v.yaw+=Math.sign(d)*Math.min(Math.abs(d),2.2*i);let f=v.passo||1.5,p=f*(1-Math.min(.5,Math.abs(d)/2));v.pos.x+=Math.sin(v.yaw)*p*i,v.pos.z+=Math.cos(v.yaw)*p*i,v.acts.andar.timeScale=p/f}else v.estado==="acao"&&(v.restoAcao-=i)<=0&&(v.estado="andar",Dt("andar",v.acaoAtual==="sentar"?.7:.5),Is&&Is.visible&&setTimeout(()=>{(v.estado!=="acao"||v.acaoAtual!=="sentar")&&(Is.visible=!1)},650));v.carregado?(v.obj.position.copy(v.carregado.pos),v.obj.quaternion.copy(v.carregado.quat)):(v.obj.position.copy(v.pos),v.obj.rotation.set(0,v.yaw,0)),v.cabeca&&v.cabBase&&v.cabeca.quaternion.copy(v.cabBase),v.mixer.update(i),ub(),v.cabeca&&((v.cabBase=v.cabBase||new dt).copy(v.cabeca.quaternion),v.falando&&(v.cabeca.rotateX(Math.sin(e/160)*.05),v.cabeca.rotateY(Math.sin(e/410)*.06))),v.estado==="andar"&&Ib(),$E(i),v.carregado&&(v.obj.position.copy(v.carregado.pos),v.obj.quaternion.copy(v.carregado.quat)),Nb(i),yb(i),kE(i),WE(i),Hf.atualizaSemaforos(e/1e3);for(let o=0;o<zf.length;o++){let a=zf[o],c=a.w;for(;c.pts.length<4;)yi(c);let l=c.pts[0],u=l.x-a.x,h=l.y-a.z;Math.hypot(u,h)<1.2&&c.pts.shift();let p=Math.atan2(u,h)-a.yaw;p=Math.atan2(Math.sin(p),Math.cos(p)),a.yaw+=Math.sign(p)*Math.min(Math.abs(p),1.6*i);let m=Math.hypot(v.pos.x-(a.x+Math.sin(a.yaw)*4),v.pos.z-(a.z+Math.cos(a.yaw)*4))<4.5;if(!m){let E=a.x+Math.sin(a.yaw)*4,T=a.z+Math.cos(a.yaw)*4;for(let b of bc)if(Math.abs(b.pos.x-E)<2.5&&Math.abs(b.pos.z-T)<2.5){m=!0;break}}let g=m?0:a.v*(1-Math.min(.6,Math.abs(p)));if(a.x+=Math.sin(a.yaw)*g*i,a.z+=Math.cos(a.yaw)*g*i,Math.hypot(a.x-v.pos.x,a.z-v.pos.z)>90){let[E,T]=w0();a.w=dh(1.25,E,T),a.w.d=Jf[Math.floor(Ze()*4)],yi(a.w,!1),yi(a.w);let b=a.w.pts.shift();a.x=b.x,a.z=b.y}if((v.caminhao||v.cenaLivre)&&Math.hypot(a.x-v.pos.x,a.z-v.pos.z)<50){Ps.set(jo+o,999,999,0);continue}Ps.set(jo+o,a.x,a.z,a.yaw-Math.PI/2)}Ps.commit();for(let o=0;o<Lc;o++){let a=Hf.steam[o/A0|0],c=Vf[o]+=i;c>4&&(c=Vf[o]-=4);let l=c/4,u=.22*Math.sin(Math.PI*l);ju[o*3]=a.x+Math.sin(c*1.3)*.4*l,ju[o*3+1]=.3+l*3.2,ju[o*3+2]=a.z+Math.cos(c)*.3*l,Ju[o*3]=u,Ju[o*3+1]=u*.97,Ju[o*3+2]=u*.94}wc.attributes.position.needsUpdate=!0,wc.attributes.color.needsUpdate=!0;let t="frente",[n,s]=C0(t),r=1-Math.exp(-i*(vt&&v.estado!=="evento"?5:1.8));(Gf||v.planoEvento&&v.planoEvento.corte)&&v.planoEvento&&(v.planoEvento.corte&&(v.planoEvento.corte=!1),Gf=!1,Xo.copy(n),$u.copy(s)),Xo.lerp(n,r),v.planoEvento&&v.planoEvento.ceu||sh(Xo),$u.lerp(s,1-Math.exp(-i*4)),nn.position.copy(Xo),nn.lookAt($u),_c.position.copy(Xo),_c.position.y+=2.5,_c.target.position.copy(v.pos)}if(v.boca){let t=0;if(v.falando)if(Mc&&!xi.paused){Mc.getByteTimeDomainData(Gu);let n=0;for(let s=0;s<Gu.length;s++){let r=(Gu[s]-128)/128;n+=r*r}t=Math.min(1,Math.sqrt(n/Gu.length)*5.5)}else t=Math.max(0,Math.sin(e/95)*.5+Math.sin(e/57)*.35+.25);v.bocaK=(v.bocaK||0)+(t-(v.bocaK||0))*Math.min(1,i*(t>(v.bocaK||0)?28:16)),v.boca.uni.uAbre.value=v.bocaK*.033}if(Un.render(nt,nn),KE(),Br.n++,Br.t+=i,Br.t>2){let t=Br.n/Br.t;Br.n=0,Br.t=0;let n=t<48?Math.max(.55,$s-.1):t>58&&$s<1?Math.min(1,$s+.05):$s;n!==$s&&($s=n,Un.setPixelRatio($s))}}Q0();window.__info=()=>Un.info.render;window.__dancar=BE;window.__acao=Zo;window.__tio=v;window.__cam=nn;window.__npcs=bc;var Wo=document.getElementById("seguiu"),ih=[],jf=!1;function ex(i){ih.length>=6&&ih.pop(),ih.push(i),jf||tx()}function tx(){let i=ih.shift();if(!i){jf=!1;return}jf=!0;let e=(i.nome||"?")[0].toUpperCase();Wo.querySelector("img").src=i.foto||"data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40"><rect width="40" height="40" fill="#c2410c"/><text x="20" y="27" font-size="20" text-anchor="middle" fill="#fff" font-family="Arial">'+e+"</text></svg>"),Wo.querySelector("span").textContent="@"+(i.nome||"").slice(0,22)+" seguiu o criador",Wo.classList.remove("mostra"),Wo.offsetWidth,Wo.classList.add("mostra");let t=document.getElementById("palco"),n=["#f43f5e","#22c55e","#3b82f6","#fbbf24","#a855f7","#fff"];for(let s=0;s<26;s++){let r=document.createElement("div");r.className="confete",r.style.left=30+Math.random()*40+"%",r.style.top="calc(var(--u) * "+(14+Math.random()*5).toFixed(1)+")",r.style.background=n[s%n.length],r.style.setProperty("--dx","calc(var(--u) * "+((Math.random()-.5)*30).toFixed(1)+")"),r.style.setProperty("--r",((Math.random()-.5)*900).toFixed(0)+"deg"),r.style.animationDelay=(Math.random()*.25).toFixed(2)+"s",t.appendChild(r),setTimeout(()=>r.remove(),2300)}setTimeout(()=>{Wo.classList.remove("mostra"),setTimeout(tx,300)},3800)}window.__seguiu=ex;var Yu=document.getElementById("status");function Qs(i,e){Yu.textContent=i,Yu.className=e?"ok":"",Yu.style.opacity=1,clearTimeout(Qs.t),e&&(Qs.t=setTimeout(()=>Yu.style.opacity=0,6e3))}var y0=[["maria_lu","Oi tio Julius! De onde o senhor \xE9?","Oi Maria! Sou daqui do bairro mesmo, nascido e criado. Conhe\xE7o cada esquina dessas!"],["joaozinho77","Tio, o senhor t\xE1 indo pra onde?","T\xF4 indo pro trabalho, Jo\xE3o. Homem que \xE9 homem acorda cedo e n\xE3o reclama!"],["bia_santos","Que macac\xE3o bonito","Obrigado, Bia! Macac\xE3o de trabalhador, aguenta tudo e ainda fica elegante."],["carlos.ff","Dan\xE7a a\xED tio!","Dan\xE7ar? Carlos, aqui no bairro todo mundo sabe que eu sou o rei da pista!"],["ana_paula","Boa noite tio, tudo bem?","Boa noite, Ana Paula! Tudo \xF3timo, gra\xE7as a Deus. E por a\xED, tudo em paz?"]],Bb=0;function v0(){let[i,e,t]=y0[Bb++%y0.length];mh({nome:i,pergunta:e,resposta:t,tipo:"comentario"})}var Of=0;function Hb(){if(document.getElementById("testes"))return;let i=document.createElement("div");i.id="testes";let e=(r,o)=>{let a=document.createElement("button");a.textContent=r,a.onclick=o,i.appendChild(a)},t=(r,o)=>()=>{if(!(window.__sock&&window.__sock.connected))return o();Qs("Gerando a fala do teste\u2026",!0);let a=!1,c=setTimeout(()=>{a||(a=!0,o())},25e3);window.__sock.emit("testeEvento",r,l=>{if(!a){if(a=!0,clearTimeout(c),!l||l.erro){Qs(l&&l.erro?"Teste: "+l.erro:"Teste falhou, usando vers\xE3o simples",!1),(!l||l.erro!=="espere uns segundos")&&o();return}if(r==="bairro"){let u=Xt.map(h=>({nome:h.nome,foto:h.foto,arroba:h.arroba,troca:h.troca}));for(u.push({nome:l.nome,foto:"",arroba:l.nome});u.length>10;)u.shift();l.turma=u}Cs(l)}})};e("\u{1F9A2} Gar\xE7a",t("garca",()=>Cs({nome:"teste_garca",foto:"",pergunta:"",presenteImg:"img/coracao.png",resposta:"Ah, como voc\xEA faz uma coisa dessas? Agora vou gastar sab\xE3o pra limpar essa farda!",tipo:"presente",evento:"garca"}))),e("\u{1F69A} Patr\xE3o",t("patrao",()=>Cs({nome:"teste_patrao",foto:"",pergunta:"",presenteImg:"img/dino.png",resposta:"N\xE3o acredito que voc\xEA chamou meu patr\xE3o! Eu n\xE3o tenho paz!",resposta2:"Hoje \xE9 minha folga! N\xE3o inventem de me colocar pra trabalhar!",tipo:"presente",evento:"patrao"}))),e("\u{1F40C} Peruca e vestido",t("diva",()=>Cs({nome:"Joao",foto:"",pergunta:"",presenteImg:"img/caracol.png",resposta:"Joao! Que vergonha! Meus vizinhos t\xE3o tudo vendo isso!",resposta2:"Essa peruca nem \xE9 minha! Se rasgar, quem paga \xE9 voc\xEA!",tipo:"presente",evento:"diva"}))),e("\u{1F402} Touro",t("touro",()=>Cs({nome:"Maria",arroba:"maria_teste",foto:"",pergunta:"",presenteImg:"img/capivara.png",resposta:"Meu Deus, o que \xE9 aquilo? Logo hoje!",resposta2:"Ai! Ui! Maria, pra que isso?! Ai, minha coluna!",resposta3:"Ai, Maria... nunca mais faz isso comigo, viu?",tipo:"presente",evento:"touro"}))),e("\u{1F388} +10 bal\xF5es",()=>{let r=Math.min(tr-1,Ke.lista.length+10);window.__sock&&window.__sock.connected?window.__sock.emit("testeBaloes",r):cp(r,!0)}),e("\u{1F388} Voo (50)",t("voo",()=>Cs({nome:"Pedro",foto:"",qtd:50,pergunta:"",presenteImg:"img/rosa.png",resposta:"Me desce daqui, pessoal! Pra que tanto bal\xE3o?! Eu tenho medo de altura!",resposta2:"Ai... chega de bal\xE3o, pessoal. Quem vai pagar meu t\xE1xi?",tipo:"presente",evento:"voo"}))),e("\u{1F439} Entrar no bairro",t("bairro",()=>{Of++;let r=Xt.map(o=>({nome:o.nome,foto:o.foto,arroba:o.arroba,troca:o.troca}));for(r.push({nome:"morador_"+Of,foto:"",arroba:"morador_"+Of});r.length>10;)r.shift();Jo(r)}));let n=()=>Xt[Xt.length-1]?.nome,s=(r,o)=>()=>{let a=n();a&&(uh(a,r),o&&dp(a,o))};e("\u{1F4AC} Morador fala",s("Oi tio, t\xF4 aqui andando com voc\xEA!")),e("\u{1F483} Morador dan\xE7a",s("dan\xE7a a\xED, eu tamb\xE9m vou dan\xE7ar!","danca")),e("\u{1F504} Morador @trocar",()=>{let r=n();r&&(_h(r),uh(r,"trocou de personagem \u{1F504}"))}),e("\u{1F44F} Tio agradece",()=>Cs({nome:"teste_rosa",foto:"",qtd:3,pergunta:"",presenteImg:"img/coracao.png",resposta:"Muito obrigado pela rosa! Vou at\xE9 tomar um banho pra comemorar, reaproveitando a toalha!",tipo:"presente",acao:"danca"})),e("\u{1F9F9} Limpar turma",()=>Jo([])),jt.jogo&&(e("\u{1F4F0} Ajuda +1",()=>vt&&vt.ajuda(1)),e("\u{1F4F0} Ajuda +10",()=>vt&&vt.ajuda(10)),e("\u{1F635} Atrapalha",()=>vt&&vt.atrapalha()),e("\u{1F4AA} Torcida",()=>vt&&vt.torcida({nome:"teste"})),e("\u{1F916} Piloto",()=>vt&&vt.piloto(!vt.estado.piloto)),e("\u{1F501} Zerar dias",()=>vt&&vt.zera()),e("\u{1F6F5} Fase moto",()=>vt&&vt.irPara("moto")),e("\u{1F4F0} Fase jornal",()=>vt&&vt.irPara("jornal")),e("\u{1F415} Cachorro",()=>vt&&vt.moto().soltaCachorro())),document.getElementById("palco").appendChild(i)}function fp(i){Object.assign(jt,i);try{localStorage.setItem("tioJulius",JSON.stringify({usuario:jt.usuario,voz:jt.voz}))}catch{}if(document.getElementById("inicio").style.display="none",(jt.modoTeste||!jt.usuario)&&Hb(),jt.demo||typeof io>"u"){Qs("Modo teste (sem servidor): coment\xE1rios de exemplo",!0),setTimeout(v0,3e3),setInterval(v0,16e3);return}let e=io();e.on("connect",()=>{e.emit("iniciar",{usuario:jt.usuario,voz:jt.voz,teste:jt.modoTeste,testeAuto:Fi.get("testeauto")==="1",jogo:jt.jogo})}),e.on("jogoCtrl",n=>{vt&&vt.controleRemoto(n)}),e.on("torcida",n=>{vt&&vt.torcida(n)}),jt.jogo&&setInterval(()=>{if(vt&&e.connected){let n=vt.estado;e.emit("jogoEstado",{fase:n.fase,nivel:n.nivel,feitos:n.feitos,meta:n.meta,entregas:n.entregas,metaE:n.metaE,carregando:!!n.carregando,piloto:!!n.piloto})}},5e3),e.on("status",n=>Qs(n.texto,n.ok)),e.on("fala",n=>{n.onDone=()=>e.emit("tocou",n.id),mh(n)}),e.on("seguiu",ex),e.on("papel",n=>{Tc=!!n.voz,Tc||Qs("Esta tela est\xE1 sem voz (a voz sai s\xF3 na tela do OBS)",!0)}),e.on("turma",Jo);let t=null;e.on("recado",n=>{let s=document.getElementById("recado"),r=document.getElementById("recado-txt");!s||!r||!n||!n.texto||(r.textContent=n.texto,s.classList.add("mostra"),clearTimeout(t),t=setTimeout(()=>s.classList.remove("mostra"),Math.min(2e4,6e3+n.texto.length*90)))}),e.on("movimentoJa",n=>{v.estado!=="evento"&&Zo(n)}),e.on("baloes",n=>{if(n.teste&&!jt.modoTeste)return;let s=0;try{s=parseInt(localStorage.getItem("tioBaloes")||"0",10)||0}catch{}let r=0;try{r=parseInt(localStorage.getItem("tioBaloesT")||"0",10)||0}catch{}if(n.inicio&&!n.n&&s>0&&!jt.modoTeste&&Date.now()-r<30*6e4){e.emit("baloesTela",{n:s,t:r});return}cp(n.n,!0)}),e.on("moradorAcao",n=>dp(n.nome,n.acao)),e.on("moradorFala",n=>uh(n.nome,n.texto)),e.on("moradorTroca",n=>_h(n.nome,n.troca)),e.on("disconnect",()=>Qs("Servidor desconectado, tentando de novo\u2026")),window.__sock=e}document.getElementById("in-user").value=jt.usuario;document.getElementById("in-voz").value=jt.voz;document.getElementById("btn-live").onclick=()=>fp({usuario:document.getElementById("in-user").value.trim().replace(/^@/,""),voz:document.getElementById("in-voz").value.trim(),modoTeste:!1});document.getElementById("btn-teste").onclick=()=>fp({usuario:document.getElementById("in-user").value.trim().replace(/^@/,""),voz:document.getElementById("in-voz").value.trim(),modoTeste:!0});if(jt.auto){let i=(Fi.get("user")||"").replace(/^@/,""),e=Fi.get("teste")==="1"||!i;fp({usuario:i,modoTeste:e})}window.__careca=()=>F0();window.__baloes=i=>cp(i,!0);window.__tempoJogo=()=>{let i=0;lt(e=>{i+=e,window.__tj=i})};window.__receberFala=i=>mh(i);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
