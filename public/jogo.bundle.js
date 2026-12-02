(()=>{var Wd=0,Zc=1,Xd=2;var Mo=1,qd=2,_r=3,ui=0,rn=1,Zt=2,As=0,yr=1,Rs=2,Jc=3,$c=4,Yd=5;var Cs=100,Kd=101,Zd=102,Jd=103,$d=104,jd=200,Qd=201,ef=202,tf=203,jc=204,Qc=205,nf=206,sf=207,rf=208,of=209,af=210,lf=211,cf=212,hf=213,uf=214,Ta=0,wa=1,Aa=2,nr=3,Ra=4,Ca=5,Ia=6,Pa=7,Ja=0,df=1,ff=2,di=0,eh=1,th=2,nh=3,So=4,ih=5,sh=6,rh=7,zc="attached",pf="detached",oh=300,Is=301,vr=302,$a=303,ja=304,ii=1e3,Ln=1001,ir=1002,kt=1003,Qa=1004;var Ps=1005;var Yt=1006,Mr=1007;var Un=1008;var En=1009,ah=1010,lh=1011,Sr=1012,el=1013,Kn=1014,In=1015,Zn=1016,tl=1017,nl=1018,Ls=1020,ch=35902,hh=35899,uh=1021,dh=1022,Fn=1023,Ri=1026,Oi=1027,il=1028,sl=1029,ns=1030,rl=1031;var ol=1033,bo=33776,Eo=33777,To=33778,wo=33779,al=35840,ll=35841,cl=35842,hl=35843,ul=36196,dl=37492,fl=37496,pl=37488,ml=37489,Ao=37490,gl=37491,xl=37808,_l=37809,yl=37810,vl=37811,Ml=37812,Sl=37813,bl=37814,El=37815,Tl=37816,wl=37817,Al=37818,Rl=37819,Cl=37820,Il=37821,Pl=36492,Ll=36494,Nl=36495,Dl=36283,Ul=36284,Ro=36285,Fl=36286,Co=2200,mf=2201,gf=2202,xs=2300,_s=2301,ba=2302,Hc=2303,ps=2400,ms=2401,Zr=2402,Ol=2500,xf=2501,fh=0,Io=1,br=2,_f=3200;var Po=0,yf=1,Bi="",yt="srgb",gn="srgb-linear",Jr="linear",ht="srgb";var Ea=7680;var vf=519,Mf=512,Sf=513,bf=514,ph=515,Ef=516,Tf=517,mh=518,gh=519,xh=35044,_h=35048;var yh="300 es",Nn=2e3,sr=2001;function hm(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function um(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function rr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function wf(){let s=rr("canvas");return s.style.display="block",s}var nd={},or=null;function $r(...s){let t="THREE."+s.shift();or?or("log",t,...s):console.log(t,...s)}function Af(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let n=s[1];n&&n.isStackTrace?s[0]+=" "+n.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ne(...s){s=Af(s);let t="THREE."+s.shift();if(or)or("warn",t,...s);else{let n=s[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...s)}}function ke(...s){s=Af(s);let t="THREE."+s.shift();if(or)or("error",t,...s);else{let n=s[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...s)}}function gs(...s){let t=s.join(" ");t in nd||(nd[t]=!0,Ne(...s))}function Rf(s,t,n){return new Promise(function(i,r){function o(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:r();break;case s.TIMEOUT_EXPIRED:setTimeout(o,n);break;default:i()}}setTimeout(o,n)})}var Cf={[Ta]:Ta,[Aa]:Ia,[Ra]:Ra,[nr]:Ca,[wa]:wa,[Ia]:Aa,[Pa]:Pa,[Ca]:nr},qn=class{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){let i=this._listeners;if(i===void 0)return;let r=i[t];if(r!==void 0){let o=r.indexOf(n);o!==-1&&r.splice(o,1)}}dispatchEvent(t){let n=this._listeners;if(n===void 0)return;let i=n[t.type];if(i!==void 0){t.target=this;let r=i.slice(0);for(let o=0,a=r.length;o<a;o++)r[o].call(this,t);t.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],id=1234567,Yr=Math.PI/180,ys=180/Math.PI;function fi(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(hn[s&255]+hn[s>>8&255]+hn[s>>16&255]+hn[s>>24&255]+"-"+hn[t&255]+hn[t>>8&255]+"-"+hn[t>>16&15|64]+hn[t>>24&255]+"-"+hn[n&63|128]+hn[n>>8&255]+"-"+hn[n>>16&255]+hn[n>>24&255]+hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]).toLowerCase()}function nt(s,t,n){return Math.max(t,Math.min(n,s))}function vh(s,t){return(s%t+t)%t}function dm(s,t,n,i,r){return i+(s-t)*(r-i)/(n-t)}function fm(s,t,n){return s!==t?(n-s)/(t-s):0}function Kr(s,t,n){return(1-n)*s+n*t}function pm(s,t,n,i){return Kr(s,t,1-Math.exp(-n*i))}function mm(s,t=1){return t-Math.abs(vh(s,t*2)-t)}function gm(s,t,n){return s<=t?0:s>=n?1:(s=(s-t)/(n-t),s*s*(3-2*s))}function xm(s,t,n){return s<=t?0:s>=n?1:(s=(s-t)/(n-t),s*s*s*(s*(s*6-15)+10))}function _m(s,t){return s+Math.floor(Math.random()*(t-s+1))}function ym(s,t){return s+Math.random()*(t-s)}function vm(s){return s*(.5-Math.random())}function Mm(s){s!==void 0&&(id=s);let t=id+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Sm(s){return s*Yr}function bm(s){return s*ys}function Em(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function Tm(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Mh(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function wm(s,t,n,i,r){let o=Math.cos,a=Math.sin,l=o(n/2),c=a(n/2),h=o((t+i)/2),u=a((t+i)/2),d=o((t-i)/2),f=a((t-i)/2),p=o((i-t)/2),m=a((i-t)/2);switch(r){case"XYX":s.set(l*u,c*d,c*f,l*h);break;case"YZY":s.set(c*f,l*u,c*d,l*h);break;case"ZXZ":s.set(c*d,c*f,l*u,l*h);break;case"XZX":s.set(l*u,c*m,c*p,l*h);break;case"YXY":s.set(c*p,l*u,c*m,l*h);break;case"ZYZ":s.set(c*m,c*p,l*u,l*h);break;default:Ne("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Bl(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Sh(s,t){if(t.constructor===Float32Array)return s;let n=Bl(t);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/n,-1)}function bh(s,t){if(t.constructor===Float32Array)return s;let n=Bl(t);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*n)}var zl={DEG2RAD:Yr,RAD2DEG:ys,generateUUID:fi,clamp:nt,euclideanModulo:vh,mapLinear:dm,inverseLerp:fm,lerp:Kr,damp:pm,pingpong:mm,smoothstep:gm,smootherstep:xm,randInt:_m,randFloat:ym,randFloatSpread:vm,seededRandom:Mm,degToRad:Sm,radToDeg:bm,isPowerOfTwo:Em,ceilPowerOfTwo:Tm,floorPowerOfTwo:Mh,setQuaternionFromProperEuler:wm,normalize:bh,denormalize:Sh},ze=class{static{this.prototype.isVector2=!0}constructor(t=0,n=0){this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let n=this.x,i=this.y,r=t.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=nt(this.x,t.x,n.x),this.y=nt(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=nt(this.x,t,n),this.y=nt(this.y,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(nt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){let i=Math.cos(n),r=Math.sin(n),o=this.x-t.x,a=this.y-t.y;return this.x=o*i-a*r+t.x,this.y=o*r+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Lt=class{constructor(t=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=r}static slerpFlat(t,n,i,r,o,a,l){let c=i[r+0],h=i[r+1],u=i[r+2],d=i[r+3],f=o[a+0],p=o[a+1],m=o[a+2],_=o[a+3];if(d!==_||c!==f||h!==p||u!==m){let g=c*f+h*p+u*m+d*_;g<0&&(f=-f,p=-p,m=-m,_=-_,g=-g);let x=1-l;if(g<.9995){let M=Math.acos(g),T=Math.sin(M);x=Math.sin(x*M)/T,l=Math.sin(l*M)/T,c=c*x+f*l,h=h*x+p*l,u=u*x+m*l,d=d*x+_*l}else{c=c*x+f*l,h=h*x+p*l,u=u*x+m*l,d=d*x+_*l;let M=1/Math.sqrt(c*c+h*h+u*u+d*d);c*=M,h*=M,u*=M,d*=M}}t[n]=c,t[n+1]=h,t[n+2]=u,t[n+3]=d}static multiplyQuaternionsFlat(t,n,i,r,o,a){let l=i[r],c=i[r+1],h=i[r+2],u=i[r+3],d=o[a],f=o[a+1],p=o[a+2],m=o[a+3];return t[n]=l*m+u*d+c*p-h*f,t[n+1]=c*m+u*f+h*d-l*p,t[n+2]=h*m+u*p+l*f-c*d,t[n+3]=u*m-l*d-c*f-h*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,r){return this._x=t,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let i=t._x,r=t._y,o=t._z,a=t._order,l=Math.cos,c=Math.sin,h=l(i/2),u=l(r/2),d=l(o/2),f=c(i/2),p=c(r/2),m=c(o/2);switch(a){case"XYZ":this._x=f*u*d+h*p*m,this._y=h*p*d-f*u*m,this._z=h*u*m+f*p*d,this._w=h*u*d-f*p*m;break;case"YXZ":this._x=f*u*d+h*p*m,this._y=h*p*d-f*u*m,this._z=h*u*m-f*p*d,this._w=h*u*d+f*p*m;break;case"ZXY":this._x=f*u*d-h*p*m,this._y=h*p*d+f*u*m,this._z=h*u*m+f*p*d,this._w=h*u*d-f*p*m;break;case"ZYX":this._x=f*u*d-h*p*m,this._y=h*p*d+f*u*m,this._z=h*u*m-f*p*d,this._w=h*u*d+f*p*m;break;case"YZX":this._x=f*u*d+h*p*m,this._y=h*p*d+f*u*m,this._z=h*u*m-f*p*d,this._w=h*u*d-f*p*m;break;case"XZY":this._x=f*u*d-h*p*m,this._y=h*p*d-f*u*m,this._z=h*u*m+f*p*d,this._w=h*u*d+f*p*m;break;default:Ne("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){let i=n/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,i=n[0],r=n[4],o=n[8],a=n[1],l=n[5],c=n[9],h=n[2],u=n[6],d=n[10],f=i+l+d;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-c)*p,this._y=(o-h)*p,this._z=(a-r)*p}else if(i>l&&i>d){let p=2*Math.sqrt(1+i-l-d);this._w=(u-c)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(o+h)/p}else if(l>d){let p=2*Math.sqrt(1+l-i-d);this._w=(o-h)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+d-i-l);this._w=(a-r)/p,this._x=(o+h)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(nt(this.dot(t),-1,1)))}rotateTowards(t,n){let i=this.angleTo(t);if(i===0)return this;let r=Math.min(1,n/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let i=t._x,r=t._y,o=t._z,a=t._w,l=n._x,c=n._y,h=n._z,u=n._w;return this._x=i*u+a*l+r*h-o*c,this._y=r*u+a*c+o*l-i*h,this._z=o*u+a*h+i*c-r*l,this._w=a*u-i*l-r*c-o*h,this._onChangeCallback(),this}slerp(t,n){let i=t._x,r=t._y,o=t._z,a=t._w,l=this.dot(t);l<0&&(i=-i,r=-r,o=-o,a=-a,l=-l);let c=1-n;if(l<.9995){let h=Math.acos(l),u=Math.sin(h);c=Math.sin(c*h)/u,n=Math.sin(n*h)/u,this._x=this._x*c+i*n,this._y=this._y*c+r*n,this._z=this._z*c+o*n,this._w=this._w*c+a*n,this._onChangeCallback()}else this._x=this._x*c+i*n,this._y=this._y*c+r*n,this._z=this._z*c+o*n,this._w=this._w*c+a*n,this.normalize();return this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){let t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),o*Math.sin(n),o*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class{static{this.prototype.isVector3=!0}constructor(t=0,n=0,i=0){this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(sd.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(sd.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,i=this.y,r=this.z,o=t.elements;return this.x=o[0]*n+o[3]*i+o[6]*r,this.y=o[1]*n+o[4]*i+o[7]*r,this.z=o[2]*n+o[5]*i+o[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,i=this.y,r=this.z,o=t.elements,a=1/(o[3]*n+o[7]*i+o[11]*r+o[15]);return this.x=(o[0]*n+o[4]*i+o[8]*r+o[12])*a,this.y=(o[1]*n+o[5]*i+o[9]*r+o[13])*a,this.z=(o[2]*n+o[6]*i+o[10]*r+o[14])*a,this}applyQuaternion(t){let n=this.x,i=this.y,r=this.z,o=t.x,a=t.y,l=t.z,c=t.w,h=2*(a*r-l*i),u=2*(l*n-o*r),d=2*(o*i-a*n);return this.x=n+c*h+a*d-l*u,this.y=i+c*u+l*h-o*d,this.z=r+c*d+o*u-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,i=this.y,r=this.z,o=t.elements;return this.x=o[0]*n+o[4]*i+o[8]*r,this.y=o[1]*n+o[5]*i+o[9]*r,this.z=o[2]*n+o[6]*i+o[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=nt(this.x,t.x,n.x),this.y=nt(this.y,t.y,n.y),this.z=nt(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=nt(this.x,t,n),this.y=nt(this.y,t,n),this.z=nt(this.z,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let i=t.x,r=t.y,o=t.z,a=n.x,l=n.y,c=n.z;return this.x=r*c-o*l,this.y=o*a-i*c,this.z=i*l-r*a,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return mc.copy(this).projectOnVector(t),this.sub(mc)}reflect(t){return this.sub(mc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(nt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return n*n+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){let r=Math.sin(n)*t;return this.x=r*Math.sin(i),this.y=Math.cos(n)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mc=new I,sd=new Lt,We=class{static{this.prototype.isMatrix3=!0}constructor(t,n,i,r,o,a,l,c,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,r,o,a,l,c,h)}set(t,n,i,r,o,a,l,c,h){let u=this.elements;return u[0]=t,u[1]=r,u[2]=l,u[3]=n,u[4]=o,u[5]=c,u[6]=i,u[7]=a,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,r=n.elements,o=this.elements,a=i[0],l=i[3],c=i[6],h=i[1],u=i[4],d=i[7],f=i[2],p=i[5],m=i[8],_=r[0],g=r[3],x=r[6],M=r[1],T=r[4],b=r[7],R=r[2],A=r[5],y=r[8];return o[0]=a*_+l*M+c*R,o[3]=a*g+l*T+c*A,o[6]=a*x+l*b+c*y,o[1]=h*_+u*M+d*R,o[4]=h*g+u*T+d*A,o[7]=h*x+u*b+d*y,o[2]=f*_+p*M+m*R,o[5]=f*g+p*T+m*A,o[8]=f*x+p*b+m*y,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[1],r=t[2],o=t[3],a=t[4],l=t[5],c=t[6],h=t[7],u=t[8];return n*a*u-n*l*h-i*o*u+i*l*c+r*o*h-r*a*c}invert(){let t=this.elements,n=t[0],i=t[1],r=t[2],o=t[3],a=t[4],l=t[5],c=t[6],h=t[7],u=t[8],d=u*a-l*h,f=l*c-u*o,p=h*o-a*c,m=n*d+i*f+r*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return t[0]=d*_,t[1]=(r*h-u*i)*_,t[2]=(l*i-r*a)*_,t[3]=f*_,t[4]=(u*n-r*c)*_,t[5]=(r*o-l*n)*_,t[6]=p*_,t[7]=(i*c-h*n)*_,t[8]=(a*n-i*o)*_,this}transpose(){let t,n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,r,o,a,l){let c=Math.cos(o),h=Math.sin(o);return this.set(i*c,i*h,-i*(c*a+h*l)+a+t,-r*h,r*c,-r*(-h*a+c*l)+l+n,0,0,1),this}scale(t,n){return gs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(gc.makeScale(t,n)),this}rotate(t){return gs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(gc.makeRotation(-t)),this}translate(t,n){return gs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(gc.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){let n=this.elements,i=t.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},gc=new We,rd=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),od=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Am(){let s={enabled:!0,workingColorSpace:gn,spaces:{},convert:function(r,o,a){return this.enabled===!1||o===a||!o||!a||(this.spaces[o].transfer===ht&&(r.r=Ai(r.r),r.g=Ai(r.g),r.b=Ai(r.b)),this.spaces[o].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[o].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ht&&(r.r=tr(r.r),r.g=tr(r.g),r.b=tr(r.b))),r},workingToColorSpace:function(r,o){return this.convert(r,this.workingColorSpace,o)},colorSpaceToWorking:function(r,o){return this.convert(r,o,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Bi?Jr:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,o=this.workingColorSpace){return r.fromArray(this.spaces[o].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,o,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[o].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[gn]:{primaries:t,whitePoint:i,transfer:Jr,toXYZ:rd,fromXYZ:od,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:yt},outputColorSpaceConfig:{drawingBufferColorSpace:yt}},[yt]:{primaries:t,whitePoint:i,transfer:ht,toXYZ:rd,fromXYZ:od,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:yt}}}),s}var et=Am();function Ai(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function tr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var ks,La=class{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ks===void 0&&(ks=rr("canvas")),ks.width=t.width,ks.height=t.height;let r=ks.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=ks}return i.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let n=rr("canvas");n.width=t.width,n.height=t.height;let i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let r=i.getImageData(0,0,t.width,t.height),o=r.data;for(let a=0;a<o.length;a++)o[a]=Ai(o[a]/255)*255;return i.putImageData(r,0,0),n}else if(t.data){let n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Ai(n[i]/255)*255):n[i]=Ai(n[i]);return{data:n,width:t.width,height:t.height}}else return Ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Rm=0,ar=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Rm++}),this.uuid=fi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?t.set(n.displayWidth,n.displayHeight,0):n!==null?t.set(n.width||0,n.height||0,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let o;if(Array.isArray(r)){o=[];for(let a=0,l=r.length;a<l;a++)r[a].isDataTexture?o.push(xc(r[a].image)):o.push(xc(r[a]))}else o=xc(r);i.url=o}return n||(t.images[this.uuid]=i),i}};function xc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?La.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ne("Texture: Unable to serialize Texture."),{})}var Cm=0,_c=new I,Kt=class s extends qn{constructor(t=s.DEFAULT_IMAGE,n=s.DEFAULT_MAPPING,i=Ln,r=Ln,o=Yt,a=Un,l=Fn,c=En,h=s.DEFAULT_ANISOTROPY,u=Bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cm++}),this.uuid=fi(),this.name="",this.source=new ar(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=o,this.minFilter=a,this.anisotropy=h,this.format=l,this.internalFormat=null,this.type=c,this.offset=new ze(0,0),this.repeat=new ze(1,1),this.center=new ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(_c).x}get height(){return this.source.getSize(_c).y}get depth(){return this.source.getSize(_c).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let n in t){let i=t[n];if(i===void 0){Ne(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let r=this[n];if(r===void 0){Ne(`Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==oh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ii:t.x=t.x-Math.floor(t.x);break;case Ln:t.x=t.x<0?0:1;break;case ir:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ii:t.y=t.y-Math.floor(t.y);break;case Ln:t.y=t.y<0?0:1;break;case ir:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Kt.DEFAULT_IMAGE=null;Kt.DEFAULT_MAPPING=oh;Kt.DEFAULT_ANISOTROPY=1;var pt=class{static{this.prototype.isVector4=!0}constructor(t=0,n=0,i=0,r=1){this.x=t,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,r){return this.x=t,this.y=n,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let n=this.x,i=this.y,r=this.z,o=this.w,a=t.elements;return this.x=a[0]*n+a[4]*i+a[8]*r+a[12]*o,this.y=a[1]*n+a[5]*i+a[9]*r+a[13]*o,this.z=a[2]*n+a[6]*i+a[10]*r+a[14]*o,this.w=a[3]*n+a[7]*i+a[11]*r+a[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,i,r,o,c=t.elements,h=c[0],u=c[4],d=c[8],f=c[1],p=c[5],m=c[9],_=c[2],g=c[6],x=c[10];if(Math.abs(u-f)<.01&&Math.abs(d-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+_)<.1&&Math.abs(m+g)<.1&&Math.abs(h+p+x-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let T=(h+1)/2,b=(p+1)/2,R=(x+1)/2,A=(u+f)/4,y=(d+_)/4,E=(m+g)/4;return T>b&&T>R?T<.01?(i=0,r=.707106781,o=.707106781):(i=Math.sqrt(T),r=A/i,o=y/i):b>R?b<.01?(i=.707106781,r=0,o=.707106781):(r=Math.sqrt(b),i=A/r,o=E/r):R<.01?(i=.707106781,r=.707106781,o=0):(o=Math.sqrt(R),i=y/o,r=E/o),this.set(i,r,o,n),this}let M=Math.sqrt((g-m)*(g-m)+(d-_)*(d-_)+(f-u)*(f-u));return Math.abs(M)<.001&&(M=1),this.x=(g-m)/M,this.y=(d-_)/M,this.z=(f-u)/M,this.w=Math.acos((h+p+x-1)/2),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=nt(this.x,t.x,n.x),this.y=nt(this.y,t.y,n.y),this.z=nt(this.z,t.z,n.z),this.w=nt(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=nt(this.x,t,n),this.y=nt(this.y,t,n),this.z=nt(this.z,t,n),this.w=nt(this.w,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Na=class extends qn{constructor(t=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=i.depth,this.scissor=new pt(0,0,t,n),this.scissorTest=!1,this.viewport=new pt(0,0,t,n),this.textures=[];let r=i.count;for(let o=0;o<r;o++)this.textures[o]=new Kt({width:t,height:n,depth:i.depth}),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let n={minFilter:Yt,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++)this.textures[r].image.width=t,this.textures[r].image.height=n,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let r=Object.assign({},t.textures[n].image);this.textures[n].source=new ar(r)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let n=t.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cn=class extends Na{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}},jr=class extends Kt{constructor(t=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:r},this.magFilter=kt,this.minFilter=kt,this.wrapR=Ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Da=class extends Kt{constructor(t=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:r},this.magFilter=kt,this.minFilter=kt,this.wrapR=Ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var He=class s{static{this.prototype.isMatrix4=!0}constructor(t,n,i,r,o,a,l,c,h,u,d,f,p,m,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,r,o,a,l,c,h,u,d,f,p,m,_,g)}set(t,n,i,r,o,a,l,c,h,u,d,f,p,m,_,g){let x=this.elements;return x[0]=t,x[4]=n,x[8]=i,x[12]=r,x[1]=o,x[5]=a,x[9]=l,x[13]=c,x[2]=h,x[6]=u,x[10]=d,x[14]=f,x[3]=p,x[7]=m,x[11]=_,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){let n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){let n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return this.determinantAffine()===0?(t.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let n=this.elements,i=t.elements,r=1/Gs.setFromMatrixColumn(t,0).length(),o=1/Gs.setFromMatrixColumn(t,1).length(),a=1/Gs.setFromMatrixColumn(t,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*o,n[5]=i[5]*o,n[6]=i[6]*o,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){let n=this.elements,i=t.x,r=t.y,o=t.z,a=Math.cos(i),l=Math.sin(i),c=Math.cos(r),h=Math.sin(r),u=Math.cos(o),d=Math.sin(o);if(t.order==="XYZ"){let f=a*u,p=a*d,m=l*u,_=l*d;n[0]=c*u,n[4]=-c*d,n[8]=h,n[1]=p+m*h,n[5]=f-_*h,n[9]=-l*c,n[2]=_-f*h,n[6]=m+p*h,n[10]=a*c}else if(t.order==="YXZ"){let f=c*u,p=c*d,m=h*u,_=h*d;n[0]=f+_*l,n[4]=m*l-p,n[8]=a*h,n[1]=a*d,n[5]=a*u,n[9]=-l,n[2]=p*l-m,n[6]=_+f*l,n[10]=a*c}else if(t.order==="ZXY"){let f=c*u,p=c*d,m=h*u,_=h*d;n[0]=f-_*l,n[4]=-a*d,n[8]=m+p*l,n[1]=p+m*l,n[5]=a*u,n[9]=_-f*l,n[2]=-a*h,n[6]=l,n[10]=a*c}else if(t.order==="ZYX"){let f=a*u,p=a*d,m=l*u,_=l*d;n[0]=c*u,n[4]=m*h-p,n[8]=f*h+_,n[1]=c*d,n[5]=_*h+f,n[9]=p*h-m,n[2]=-h,n[6]=l*c,n[10]=a*c}else if(t.order==="YZX"){let f=a*c,p=a*h,m=l*c,_=l*h;n[0]=c*u,n[4]=_-f*d,n[8]=m*d+p,n[1]=d,n[5]=a*u,n[9]=-l*u,n[2]=-h*u,n[6]=p*d+m,n[10]=f-_*d}else if(t.order==="XZY"){let f=a*c,p=a*h,m=l*c,_=l*h;n[0]=c*u,n[4]=-d,n[8]=h*u,n[1]=f*d+_,n[5]=a*u,n[9]=p*d-m,n[2]=m*d-p,n[6]=l*u,n[10]=_*d+f}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Im,t,Pm)}lookAt(t,n,i){let r=this.elements;return An.subVectors(t,n),An.lengthSq()===0&&(An.z=1),An.normalize(),Vi.crossVectors(i,An),Vi.lengthSq()===0&&(Math.abs(i.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),Vi.crossVectors(i,An)),Vi.normalize(),jo.crossVectors(An,Vi),r[0]=Vi.x,r[4]=jo.x,r[8]=An.x,r[1]=Vi.y,r[5]=jo.y,r[9]=An.y,r[2]=Vi.z,r[6]=jo.z,r[10]=An.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,r=n.elements,o=this.elements,a=i[0],l=i[4],c=i[8],h=i[12],u=i[1],d=i[5],f=i[9],p=i[13],m=i[2],_=i[6],g=i[10],x=i[14],M=i[3],T=i[7],b=i[11],R=i[15],A=r[0],y=r[4],E=r[8],F=r[12],N=r[1],U=r[5],O=r[9],Z=r[13],P=r[2],K=r[6],j=r[10],Y=r[14],ce=r[3],$=r[7],te=r[11],re=r[15];return o[0]=a*A+l*N+c*P+h*ce,o[4]=a*y+l*U+c*K+h*$,o[8]=a*E+l*O+c*j+h*te,o[12]=a*F+l*Z+c*Y+h*re,o[1]=u*A+d*N+f*P+p*ce,o[5]=u*y+d*U+f*K+p*$,o[9]=u*E+d*O+f*j+p*te,o[13]=u*F+d*Z+f*Y+p*re,o[2]=m*A+_*N+g*P+x*ce,o[6]=m*y+_*U+g*K+x*$,o[10]=m*E+_*O+g*j+x*te,o[14]=m*F+_*Z+g*Y+x*re,o[3]=M*A+T*N+b*P+R*ce,o[7]=M*y+T*U+b*K+R*$,o[11]=M*E+T*O+b*j+R*te,o[15]=M*F+T*Z+b*Y+R*re,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[4],r=t[8],o=t[12],a=t[1],l=t[5],c=t[9],h=t[13],u=t[2],d=t[6],f=t[10],p=t[14],m=t[3],_=t[7],g=t[11],x=t[15],M=c*p-h*f,T=l*p-h*d,b=l*f-c*d,R=a*p-h*u,A=a*f-c*u,y=a*d-l*u;return n*(_*M-g*T+x*b)-i*(m*M-g*R+x*A)+r*(m*T-_*R+x*y)-o*(m*b-_*A+g*y)}determinantAffine(){let t=this.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10];return n*(a*u-l*h)-i*(o*u-l*c)+r*(o*h-a*c)}transpose(){let t=this.elements,n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=n,r[14]=i),this}invert(){let t=this.elements,n=t[0],i=t[1],r=t[2],o=t[3],a=t[4],l=t[5],c=t[6],h=t[7],u=t[8],d=t[9],f=t[10],p=t[11],m=t[12],_=t[13],g=t[14],x=t[15],M=n*l-i*a,T=n*c-r*a,b=n*h-o*a,R=i*c-r*l,A=i*h-o*l,y=r*h-o*c,E=u*_-d*m,F=u*g-f*m,N=u*x-p*m,U=d*g-f*_,O=d*x-p*_,Z=f*x-p*g,P=M*Z-T*O+b*U+R*N-A*F+y*E;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let K=1/P;return t[0]=(l*Z-c*O+h*U)*K,t[1]=(r*O-i*Z-o*U)*K,t[2]=(_*y-g*A+x*R)*K,t[3]=(f*A-d*y-p*R)*K,t[4]=(c*N-a*Z-h*F)*K,t[5]=(n*Z-r*N+o*F)*K,t[6]=(g*b-m*y-x*T)*K,t[7]=(u*y-f*b+p*T)*K,t[8]=(a*O-l*N+h*E)*K,t[9]=(i*N-n*O-o*E)*K,t[10]=(m*A-_*b+x*M)*K,t[11]=(d*b-u*A-p*M)*K,t[12]=(l*F-a*U-c*E)*K,t[13]=(n*U-i*F+r*E)*K,t[14]=(_*T-m*R-g*M)*K,t[15]=(u*R-d*T+f*M)*K,this}scale(t){let n=this.elements,i=t.x,r=t.y,o=t.z;return n[0]*=i,n[4]*=r,n[8]*=o,n[1]*=i,n[5]*=r,n[9]*=o,n[2]*=i,n[6]*=r,n[10]*=o,n[3]*=i,n[7]*=r,n[11]*=o,this}getMaxScaleOnAxis(){let t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){let n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){let i=Math.cos(n),r=Math.sin(n),o=1-i,a=t.x,l=t.y,c=t.z,h=o*a,u=o*l;return this.set(h*a+i,h*l-r*c,h*c+r*l,0,h*l+r*c,u*l+i,u*c-r*a,0,h*c-r*l,u*c+r*a,o*c*c+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,r,o,a){return this.set(1,i,o,0,t,1,a,0,n,r,1,0,0,0,0,1),this}compose(t,n,i){let r=this.elements,o=n._x,a=n._y,l=n._z,c=n._w,h=o+o,u=a+a,d=l+l,f=o*h,p=o*u,m=o*d,_=a*u,g=a*d,x=l*d,M=c*h,T=c*u,b=c*d,R=i.x,A=i.y,y=i.z;return r[0]=(1-(_+x))*R,r[1]=(p+b)*R,r[2]=(m-T)*R,r[3]=0,r[4]=(p-b)*A,r[5]=(1-(f+x))*A,r[6]=(g+M)*A,r[7]=0,r[8]=(m+T)*y,r[9]=(g-M)*y,r[10]=(1-(f+_))*y,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,n,i){let r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];let o=this.determinantAffine();if(o===0)return i.set(1,1,1),n.identity(),this;let a=Gs.set(r[0],r[1],r[2]).length(),l=Gs.set(r[4],r[5],r[6]).length(),c=Gs.set(r[8],r[9],r[10]).length();o<0&&(a=-a),Gn.copy(this);let h=1/a,u=1/l,d=1/c;return Gn.elements[0]*=h,Gn.elements[1]*=h,Gn.elements[2]*=h,Gn.elements[4]*=u,Gn.elements[5]*=u,Gn.elements[6]*=u,Gn.elements[8]*=d,Gn.elements[9]*=d,Gn.elements[10]*=d,n.setFromRotationMatrix(Gn),i.x=a,i.y=l,i.z=c,this}makePerspective(t,n,i,r,o,a,l=Nn,c=!1){let h=this.elements,u=2*o/(n-t),d=2*o/(i-r),f=(n+t)/(n-t),p=(i+r)/(i-r),m,_;if(c)m=o/(a-o),_=a*o/(a-o);else if(l===Nn)m=-(a+o)/(a-o),_=-2*a*o/(a-o);else if(l===sr)m=-a/(a-o),_=-a*o/(a-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return h[0]=u,h[4]=0,h[8]=f,h[12]=0,h[1]=0,h[5]=d,h[9]=p,h[13]=0,h[2]=0,h[6]=0,h[10]=m,h[14]=_,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,n,i,r,o,a,l=Nn,c=!1){let h=this.elements,u=2/(n-t),d=2/(i-r),f=-(n+t)/(n-t),p=-(i+r)/(i-r),m,_;if(c)m=1/(a-o),_=a/(a-o);else if(l===Nn)m=-2/(a-o),_=-(a+o)/(a-o);else if(l===sr)m=-1/(a-o),_=-o/(a-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return h[0]=u,h[4]=0,h[8]=0,h[12]=f,h[1]=0,h[5]=d,h[9]=0,h[13]=p,h[2]=0,h[6]=0,h[10]=m,h[14]=_,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let n=this.elements,i=t.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}},Gs=new I,Gn=new He,Im=new I(0,0,0),Pm=new I(1,1,1),Vi=new I,jo=new I,An=new I,ad=new He,ld=new Lt,si=class s{constructor(t=0,n=0,i=0,r=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,r=this._order){return this._x=t,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){let r=t.elements,o=r[0],a=r[4],l=r[8],c=r[1],h=r[5],u=r[9],d=r[2],f=r[6],p=r[10];switch(n){case"XYZ":this._y=Math.asin(nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,o)):(this._x=Math.atan2(f,h),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(l,p),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-d,o),this._z=0);break;case"ZXY":this._x=Math.asin(nt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-nt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(nt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-d,o)):(this._x=0,this._y=Math.atan2(l,p));break;case"XZY":this._z=Math.asin(-nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,h),this._y=Math.atan2(l,o)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return ad.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ad,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return ld.setFromEuler(this),this.setFromQuaternion(ld,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};si.DEFAULT_ORDER="XYZ";var lr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Lm=0,cd=new I,Vs=new Lt,Mi=new He,Qo=new I,Br=new I,Nm=new I,Dm=new Lt,hd=new I(1,0,0),ud=new I(0,1,0),dd=new I(0,0,1),fd={type:"added"},Um={type:"removed"},Ws={type:"childadded",child:null},yc={type:"childremoved",child:null},Et=class s extends qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lm++}),this.uuid=fi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new I,n=new si,i=new Lt,r=new I(1,1,1);function o(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(o),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new He},normalMatrix:{value:new We}}),this.matrix=new He,this.matrixWorld=new He,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new lr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return Vs.setFromAxisAngle(t,n),this.quaternion.multiply(Vs),this}rotateOnWorldAxis(t,n){return Vs.setFromAxisAngle(t,n),this.quaternion.premultiply(Vs),this}rotateX(t){return this.rotateOnAxis(hd,t)}rotateY(t){return this.rotateOnAxis(ud,t)}rotateZ(t){return this.rotateOnAxis(dd,t)}translateOnAxis(t,n){return cd.copy(t).applyQuaternion(this.quaternion),this.position.add(cd.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(hd,t)}translateY(t){return this.translateOnAxis(ud,t)}translateZ(t){return this.translateOnAxis(dd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Mi.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?Qo.copy(t):Qo.set(t,n,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mi.lookAt(Br,Qo,this.up):Mi.lookAt(Qo,Br,this.up),this.quaternion.setFromRotationMatrix(Mi),r&&(Mi.extractRotation(r.matrixWorld),Vs.setFromRotationMatrix(Mi),this.quaternion.premultiply(Vs.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(ke("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(fd),Ws.child=t,this.dispatchEvent(Ws),Ws.child=null):ke("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(Um),yc.child=t,this.dispatchEvent(yc),yc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Mi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Mi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Mi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(fd),Ws.child=t,this.dispatchEvent(Ws),Ws.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(t,n);if(a!==void 0)return a}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,t,Nm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,Dm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(t)}traverseAncestors(t){let n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let n=t.x,i=t.y,r=t.z,o=this.matrix.elements;o[12]+=n-o[0]*n-o[4]*i-o[8]*r,o[13]+=i-o[1]*n-o[5]*i-o[9]*r,o[14]+=r-o[2]*n-o[6]*i-o[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n,i=!1){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){let o=this.children;for(let a=0,l=o.length;a<l;a++)o[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(l=>({...l})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function o(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=o(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let c=l.shapes;if(Array.isArray(c))for(let h=0,u=c.length;h<u;h++){let d=c[h];o(t.shapes,d)}else o(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let c=0,h=this.material.length;c<h;c++)l.push(o(t.materials,this.material[c]));r.material=l}else r.material=o(t.materials,this.material);if(this.children.length>0){r.children=[];for(let l=0;l<this.children.length;l++)r.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let l=0;l<this.animations.length;l++){let c=this.animations[l];r.animations.push(o(t.animations,c))}}if(n){let l=a(t.geometries),c=a(t.materials),h=a(t.textures),u=a(t.images),d=a(t.shapes),f=a(t.skeletons),p=a(t.animations),m=a(t.nodes);l.length>0&&(i.geometries=l),c.length>0&&(i.materials=c),h.length>0&&(i.textures=h),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=r,i;function a(l){let c=[];for(let h in l){let u=l[h];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){let r=t.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Et.DEFAULT_UP=new I(0,1,0);Et.DEFAULT_MATRIX_AUTO_UPDATE=!0;Et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ot=class extends Et{constructor(){super(),this.isGroup=!0,this.type="Group"}},Fm={type:"move"},cr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ot,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ot,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ot,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let n=this._hand;if(n)for(let i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let r=null,o=null,a=null,l=this._targetRay,c=this._grip,h=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let _ of t.hand.values()){let g=n.getJointPose(_,i),x=this._getHandJoint(h,_);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let u=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],f=u.position.distanceTo(d.position),p=.02,m=.005;h.inputState.pinching&&f>p+m?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&f<=p-m&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(o=n.getPose(t.gripSpace,i),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(r=n.getPose(t.targetRaySpace,i),r===null&&o!==null&&(r=o),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Fm)))}return l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){let i=new Ot;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}},If={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wi={h:0,s:0,l:0},ea={h:0,s:0,l:0};function vc(s,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?s+(t-s)*6*n:n<1/2?t:n<2/3?s+(t-s)*6*(2/3-n):s}var Ee=class{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=yt){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,et.colorSpaceToWorking(this,n),this}setRGB(t,n,i,r=et.workingColorSpace){return this.r=t,this.g=n,this.b=i,et.colorSpaceToWorking(this,r),this}setHSL(t,n,i,r=et.workingColorSpace){if(t=vh(t,1),n=nt(n,0,1),i=nt(i,0,1),n===0)this.r=this.g=this.b=i;else{let o=i<=.5?i*(1+n):i+n-i*n,a=2*i-o;this.r=vc(a,o,t+1/3),this.g=vc(a,o,t),this.b=vc(a,o,t-1/3)}return et.colorSpaceToWorking(this,r),this}setStyle(t,n=yt){function i(o){o!==void 0&&parseFloat(o)<1&&Ne("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let o,a=r[1],l=r[2];switch(a){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,n);if(o=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(o[4]),this.setRGB(Math.min(100,parseFloat(o[1]))/100,Math.min(100,parseFloat(o[2]))/100,Math.min(100,parseFloat(o[3]))/100,n);break;case"hsl":case"hsla":if(o=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,n);break;default:Ne("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let o=r[1],a=o.length;if(a===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(o,16),n);Ne("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=yt){let i=If[t.toLowerCase()];return i!==void 0?this.setHex(i,n):Ne("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ai(t.r),this.g=Ai(t.g),this.b=Ai(t.b),this}copyLinearToSRGB(t){return this.r=tr(t.r),this.g=tr(t.g),this.b=tr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=yt){return et.workingToColorSpace(un.copy(this),t),Math.round(nt(un.r*255,0,255))*65536+Math.round(nt(un.g*255,0,255))*256+Math.round(nt(un.b*255,0,255))}getHexString(t=yt){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=et.workingColorSpace){et.workingToColorSpace(un.copy(this),n);let i=un.r,r=un.g,o=un.b,a=Math.max(i,r,o),l=Math.min(i,r,o),c,h,u=(l+a)/2;if(l===a)c=0,h=0;else{let d=a-l;switch(h=u<=.5?d/(a+l):d/(2-a-l),a){case i:c=(r-o)/d+(r<o?6:0);break;case r:c=(o-i)/d+2;break;case o:c=(i-r)/d+4;break}c/=6}return t.h=c,t.s=h,t.l=u,t}getRGB(t,n=et.workingColorSpace){return et.workingToColorSpace(un.copy(this),n),t.r=un.r,t.g=un.g,t.b=un.b,t}getStyle(t=yt){et.workingToColorSpace(un.copy(this),t);let n=un.r,i=un.g,r=un.b;return t!==yt?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,n,i){return this.getHSL(Wi),this.setHSL(Wi.h+t,Wi.s+n,Wi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(Wi),t.getHSL(ea);let i=Kr(Wi.h,ea.h,n),r=Kr(Wi.s,ea.s,n),o=Kr(Wi.l,ea.l,n);return this.setHSL(i,r,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let n=this.r,i=this.g,r=this.b,o=t.elements;return this.r=o[0]*n+o[3]*i+o[6]*r,this.g=o[1]*n+o[4]*i+o[7]*r,this.b=o[2]*n+o[5]*i+o[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new Ee;Ee.NAMES=If;var Qr=class s{constructor(t,n=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ee(t),this.near=n,this.far=i}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},vs=class extends Et{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new si,this.environmentIntensity=1,this.environmentRotation=new si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}},Vn=new I,Si=new I,Mc=new I,bi=new I,Xs=new I,qs=new I,pd=new I,Sc=new I,bc=new I,Ec=new I,Tc=new pt,wc=new pt,Ac=new pt,Zi=class s{constructor(t=new I,n=new I,i=new I){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,r){r.subVectors(i,n),Vn.subVectors(t,n),r.cross(Vn);let o=r.lengthSq();return o>0?r.multiplyScalar(1/Math.sqrt(o)):r.set(0,0,0)}static getBarycoord(t,n,i,r,o){Vn.subVectors(r,n),Si.subVectors(i,n),Mc.subVectors(t,n);let a=Vn.dot(Vn),l=Vn.dot(Si),c=Vn.dot(Mc),h=Si.dot(Si),u=Si.dot(Mc),d=a*h-l*l;if(d===0)return o.set(0,0,0),null;let f=1/d,p=(h*c-l*u)*f,m=(a*u-l*c)*f;return o.set(1-p-m,m,p)}static containsPoint(t,n,i,r){return this.getBarycoord(t,n,i,r,bi)===null?!1:bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getInterpolation(t,n,i,r,o,a,l,c){return this.getBarycoord(t,n,i,r,bi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,bi.x),c.addScaledVector(a,bi.y),c.addScaledVector(l,bi.z),c)}static getInterpolatedAttribute(t,n,i,r,o,a){return Tc.setScalar(0),wc.setScalar(0),Ac.setScalar(0),Tc.fromBufferAttribute(t,n),wc.fromBufferAttribute(t,i),Ac.fromBufferAttribute(t,r),a.setScalar(0),a.addScaledVector(Tc,o.x),a.addScaledVector(wc,o.y),a.addScaledVector(Ac,o.z),a}static isFrontFacing(t,n,i,r){return Vn.subVectors(i,n),Si.subVectors(t,n),Vn.cross(Si).dot(r)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,r){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,n,i,r){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Vn.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),Vn.cross(Si).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return s.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,r,o){return s.getInterpolation(t,this.a,this.b,this.c,n,i,r,o)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){let i=this.a,r=this.b,o=this.c,a,l;Xs.subVectors(r,i),qs.subVectors(o,i),Sc.subVectors(t,i);let c=Xs.dot(Sc),h=qs.dot(Sc);if(c<=0&&h<=0)return n.copy(i);bc.subVectors(t,r);let u=Xs.dot(bc),d=qs.dot(bc);if(u>=0&&d<=u)return n.copy(r);let f=c*d-u*h;if(f<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),n.copy(i).addScaledVector(Xs,a);Ec.subVectors(t,o);let p=Xs.dot(Ec),m=qs.dot(Ec);if(m>=0&&p<=m)return n.copy(o);let _=p*h-c*m;if(_<=0&&h>=0&&m<=0)return l=h/(h-m),n.copy(i).addScaledVector(qs,l);let g=u*m-p*d;if(g<=0&&d-u>=0&&p-m>=0)return pd.subVectors(o,r),l=(d-u)/(d-u+(p-m)),n.copy(r).addScaledVector(pd,l);let x=1/(g+_+f);return a=_*x,l=f*x,n.copy(i).addScaledVector(Xs,a).addScaledVector(qs,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Gt=class{constructor(t=new I(1/0,1/0,1/0),n=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(Wn.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(Wn.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let i=Wn.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let o=i.getAttribute("position");if(n===!0&&o!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,l=o.count;a<l;a++)t.isMesh===!0?t.getVertexPosition(a,Wn):Wn.fromBufferAttribute(o,a),Wn.applyMatrix4(t.matrixWorld),this.expandByPoint(Wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ta.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ta.copy(i.boundingBox)),ta.applyMatrix4(t.matrixWorld),this.union(ta)}let r=t.children;for(let o=0,a=r.length;o<a;o++)this.expandByObject(r[o],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Wn),Wn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(zr),na.subVectors(this.max,zr),Ys.subVectors(t.a,zr),Ks.subVectors(t.b,zr),Zs.subVectors(t.c,zr),Xi.subVectors(Ks,Ys),qi.subVectors(Zs,Ks),hs.subVectors(Ys,Zs);let n=[0,-Xi.z,Xi.y,0,-qi.z,qi.y,0,-hs.z,hs.y,Xi.z,0,-Xi.x,qi.z,0,-qi.x,hs.z,0,-hs.x,-Xi.y,Xi.x,0,-qi.y,qi.x,0,-hs.y,hs.x,0];return!Rc(n,Ys,Ks,Zs,na)||(n=[1,0,0,0,1,0,0,0,1],!Rc(n,Ys,Ks,Zs,na))?!1:(ia.crossVectors(Xi,qi),n=[ia.x,ia.y,ia.z],Rc(n,Ys,Ks,Zs,na))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ei),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ei=[new I,new I,new I,new I,new I,new I,new I,new I],Wn=new I,ta=new Gt,Ys=new I,Ks=new I,Zs=new I,Xi=new I,qi=new I,hs=new I,zr=new I,na=new I,ia=new I,us=new I;function Rc(s,t,n,i,r){for(let o=0,a=s.length-3;o<=a;o+=3){us.fromArray(s,o);let l=r.x*Math.abs(us.x)+r.y*Math.abs(us.y)+r.z*Math.abs(us.z),c=t.dot(us),h=n.dot(us),u=i.dot(us);if(Math.max(-Math.max(c,h,u),Math.min(c,h,u))>l)return!1}return!0}var Xt=new I,sa=new ze,Om=0,Ht=class extends qn{constructor(t,n,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Om++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=xh,this.updateRanges=[],this.gpuType=In,this.version=0,this._normalizationScale=t!==void 0?Bl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let r=0,o=this.itemSize;r<o;r++)this.array[t+r]=n.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)sa.fromBufferAttribute(this,n),sa.applyMatrix3(t),this.setXY(n,sa.x,sa.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Xt.fromBufferAttribute(this,n),Xt.applyMatrix3(t),this.setXYZ(n,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)Xt.fromBufferAttribute(this,n),Xt.applyMatrix4(t),this.setXYZ(n,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)Xt.fromBufferAttribute(this,n),Xt.applyNormalMatrix(t),this.setXYZ(n,Xt.x,Xt.y,Xt.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)Xt.fromBufferAttribute(this,n),Xt.transformDirection(t),this.setXYZ(n,Xt.x,Xt.y,Xt.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,n,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,r){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,n,i,r,o){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),o=this._normalize(o)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let n=this._normalizationScale;return n!==void 0?Math.max(t/n,-1):Sh(t,this.array)}_normalize(t){let n=this._normalizationScale;return n!==void 0?Math.round(t*n):bh(t,this.array)}};var eo=class extends Ht{constructor(t,n,i){super(new Uint16Array(t),n,i)}};var to=class extends Ht{constructor(t,n,i){super(new Uint32Array(t),n,i)}};var ut=class extends Ht{constructor(t,n,i){super(new Float32Array(t),n,i)}},Bm=new Gt,Hr=new I,Cc=new I,Mn=class{constructor(t=new I,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){let i=this.center;n!==void 0?i.copy(n):Bm.setFromPoints(t).getCenter(i);let r=0;for(let o=0,a=t.length;o<a;o++)r=Math.max(r,i.distanceToSquared(t[o]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){let i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Hr.subVectors(t,this.center);let n=Hr.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(Hr,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Cc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Hr.copy(t.center).add(Cc)),this.expandByPoint(Hr.copy(t.center).sub(Cc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},zm=0,Pn=new He,Ic=new Et,Js=new I,Rn=new Gt,kr=new Gt,tn=new I,Tt=class s extends qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zm++}),this.uuid=fi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(hm(t)?to:eo)(t,1):this.index=t,this}setIndirect(t,n=0){return this.indirect=t,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let o=new We().getNormalMatrix(t);i.applyNormalMatrix(o),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Pn.makeRotationFromQuaternion(t),this.applyMatrix4(Pn),this}rotateX(t){return Pn.makeRotationX(t),this.applyMatrix4(Pn),this}rotateY(t){return Pn.makeRotationY(t),this.applyMatrix4(Pn),this}rotateZ(t){return Pn.makeRotationZ(t),this.applyMatrix4(Pn),this}translate(t,n,i){return Pn.makeTranslation(t,n,i),this.applyMatrix4(Pn),this}scale(t,n,i){return Pn.makeScale(t,n,i),this.applyMatrix4(Pn),this}lookAt(t){return Ic.lookAt(t),Ic.updateMatrix(),this.applyMatrix4(Ic.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Js).negate(),this.translate(Js.x,Js.y,Js.z),this}setFromPoints(t){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let r=0,o=t.length;r<o;r++){let a=t[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ut(i,3))}else{let i=Math.min(t.length,n.count);for(let r=0;r<i;r++){let o=t[r];n.setXYZ(r,o.x,o.y,o.z||0)}t.length>n.count&&Ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gt);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,r=n.length;i<r;i++){let o=n[i];Rn.setFromBufferAttribute(o),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,Rn.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mn);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let i=this.boundingSphere.center;if(Rn.setFromBufferAttribute(t),n)for(let o=0,a=n.length;o<a;o++){let l=n[o];kr.setFromBufferAttribute(l),this.morphTargetsRelative?(tn.addVectors(Rn.min,kr.min),Rn.expandByPoint(tn),tn.addVectors(Rn.max,kr.max),Rn.expandByPoint(tn)):(Rn.expandByPoint(kr.min),Rn.expandByPoint(kr.max))}Rn.getCenter(i);let r=0;for(let o=0,a=t.count;o<a;o++)tn.fromBufferAttribute(t,o),r=Math.max(r,i.distanceToSquared(tn));if(n)for(let o=0,a=n.length;o<a;o++){let l=n[o],c=this.morphTargetsRelative;for(let h=0,u=l.count;h<u;h++)tn.fromBufferAttribute(l,h),c&&(Js.fromBufferAttribute(t,h),tn.add(Js)),r=Math.max(r,i.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,r=n.normal,o=n.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Ht(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let l=[],c=[],h=new Uint8Array(i.count);for(let F=0;F<i.count;F++)l[F]=new I,c[F]=new I;let u=new I,d=new I,f=new I,p=new ze,m=new ze,_=new ze,g=new I,x=new I;function M(F,N,U){h[F]=h[N]=h[U]=1,u.fromBufferAttribute(i,F),d.fromBufferAttribute(i,N),f.fromBufferAttribute(i,U),p.fromBufferAttribute(o,F),m.fromBufferAttribute(o,N),_.fromBufferAttribute(o,U),d.sub(u),f.sub(u),m.sub(p),_.sub(p);let O=1/(m.x*_.y-_.x*m.y);isFinite(O)&&(g.copy(d).multiplyScalar(_.y).addScaledVector(f,-m.y).multiplyScalar(O),x.copy(f).multiplyScalar(m.x).addScaledVector(d,-_.x).multiplyScalar(O),l[F].add(g),l[N].add(g),l[U].add(g),c[F].add(x),c[N].add(x),c[U].add(x))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let F=0,N=T.length;F<N;++F){let U=T[F],O=U.start,Z=U.count;for(let P=O,K=O+Z;P<K;P+=3)M(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let b=new I,R=new I,A=new I,y=new I;function E(F){A.fromBufferAttribute(r,F),y.copy(A);let N=l[F];b.copy(N),b.sub(A.multiplyScalar(A.dot(N))).normalize(),R.crossVectors(y,N);let O=R.dot(c[F])<0?-1:1;a.setXYZW(F,b.x,b.y,b.z,O)}for(let F=0,N=i.count;F<N;++F)h[F]&&E(F);this._transformed=!0}computeVertexNormals(){let t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new Ht(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let r=new I,o=new I,a=new I,l=new I,c=new I,h=new I,u=new I,d=new I;if(t)for(let f=0,p=t.count;f<p;f+=3){let m=t.getX(f+0),_=t.getX(f+1),g=t.getX(f+2);r.fromBufferAttribute(n,m),o.fromBufferAttribute(n,_),a.fromBufferAttribute(n,g),u.subVectors(a,o),d.subVectors(r,o),u.cross(d),l.fromBufferAttribute(i,m),c.fromBufferAttribute(i,_),h.fromBufferAttribute(i,g),l.add(u),c.add(u),h.add(u),i.setXYZ(m,l.x,l.y,l.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(g,h.x,h.y,h.z)}else for(let f=0,p=n.count;f<p;f+=3)r.fromBufferAttribute(n,f+0),o.fromBufferAttribute(n,f+1),a.fromBufferAttribute(n,f+2),u.subVectors(a,o),d.subVectors(r,o),u.cross(d),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)tn.fromBufferAttribute(t,n),tn.normalize(),t.setXYZ(n,tn.x,tn.y,tn.z)}toNonIndexed(){function t(l,c){let h=l.array,u=l.itemSize,d=l.normalized,f=new h.constructor(c.length*u),p=0,m=0;for(let _=0,g=c.length;_<g;_++){l.isInterleavedBufferAttribute?p=c[_]*l.data.stride+l.offset:p=c[_]*u;for(let x=0;x<u;x++)f[m++]=h[p++]}return new Ht(f,u,d)}if(this.index===null)return Ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new s,i=this.index.array,r=this.attributes;for(let l in r){let c=r[l],h=t(c,i);n.setAttribute(l,h)}let o=this.morphAttributes;for(let l in o){let c=[],h=o[l];for(let u=0,d=h.length;u<d;u++){let f=h[u],p=t(f,i);c.push(p)}n.morphAttributes[l]=c}n.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,c=a.length;l<c;l++){let h=a[l];n.addGroup(h.start,h.count,h.materialIndex)}return n}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(t[h]=c[h]);return t}t.data={attributes:{}};let n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let c in i){let h=i[c];t.data.attributes[c]=h.toJSON(t.data)}let r={},o=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],u=[];for(let d=0,f=h.length;d<f;d++){let p=h[d];u.push(p.toJSON(t.data))}u.length>0&&(r[c]=u,o=!0)}o&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let r=t.attributes;for(let h in r){let u=r[h];this.setAttribute(h,u.clone(n))}let o=t.morphAttributes;for(let h in o){let u=[],d=o[h];for(let f=0,p=d.length;f<p;f++)u.push(d[f].clone(n));this.morphAttributes[h]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,u=a.length;h<u;h++){let d=a[h];this.addGroup(d.start,d.count,d.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},hr=class{constructor(t,n){this.isInterleavedBuffer=!0,this.array=t,this.stride=n,this.count=t!==void 0?t.length/n:0,this.usage=xh,this.updateRanges=[],this.version=0,this.uuid=fi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,n,i){t*=this.stride,i*=n.stride;for(let r=0,o=this.stride;r<o;r++)this.array[t+r]=n.array[i+r];return this}set(t,n=0){return this.array.set(t,n),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let n=md(this.array);t.arrayBuffers[n]===void 0&&(t.arrayBuffers[n]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[n]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let n=md(this.array);t.arrayBuffers[n]===void 0&&(t.arrayBuffers[n]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:n,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function md(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=fi()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var mn=new I,ur=class s{constructor(t,n,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=n,this.offset=i,this.normalized=r,this._normalizationScale=t!==void 0?Bl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let n=0,i=this.data.count;n<i;n++)mn.fromBufferAttribute(this,n),mn.applyMatrix4(t),this.setXYZ(n,mn.x,mn.y,mn.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)mn.fromBufferAttribute(this,n),mn.applyNormalMatrix(t),this.setXYZ(n,mn.x,mn.y,mn.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)mn.fromBufferAttribute(this,n),mn.transformDirection(t),this.setXYZ(n,mn.x,mn.y,mn.z);return this}getComponent(t,n){let i=this.array[t*this.data.stride+this.offset+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,n,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+n]=i,this}setX(t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset]=n,this}setY(t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+1]=n,this}setZ(t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+2]=n,this}setW(t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+3]=n,this}getX(t){let n=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(n=this._denormalize(n)),n}getY(t){let n=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(n=this._denormalize(n)),n}getZ(t){let n=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(n=this._denormalize(n)),n}getW(t){let n=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(n=this._denormalize(n)),n}setXY(t,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=n,this.data.array[t+1]=i,this}setXYZ(t,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=n,this.data.array[t+1]=i,this.data.array[t+2]=r,this}setXYZW(t,n,i,r,o){return t=t*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),o=this._normalize(o)),this.data.array[t+0]=n,this.data.array[t+1]=i,this.data.array[t+2]=r,this.data.array[t+3]=o,this}clone(t){if(t===void 0){$r("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)n.push(this.data.array[r+o])}return new Ht(new this.array.constructor(n),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){$r("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)n.push(this.data.array[r+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let n=this._normalizationScale;return n!==void 0?Math.max(t/n,-1):Sh(t,this.data.array)}_normalize(t){let n=this._normalizationScale;return n!==void 0?Math.round(t*n):bh(t,this.data.array)}},Pc=new I,Hm=new I,km=new We,Xn=class{constructor(t=new I(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,r){return this.normal.set(t,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){let r=Pc.subVectors(i,n).cross(Hm.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n,i=!0){let r=t.delta(Pc),o=this.normal.dot(r);if(o===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/o;return i===!0&&(a<0||a>1)?null:n.copy(t.start).addScaledVector(r,a)}intersectsLine(t){let n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){let i=n||km.getNormalMatrix(t),r=this.coplanarPoint(Pc).applyMatrix4(t),o=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Gm=0,xn=class extends qn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gm++}),this.uuid=fi(),this.name="",this.type="Material",this.blending=yr,this.side=ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jc,this.blendDst=Qc,this.blendEquation=Cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ee(0,0,0),this.blendAlpha=0,this.depthFunc=nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ea,this.stencilZFail=Ea,this.stencilZPass=Ea,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let n in t){let i=t[n];if(i===void 0){Ne(`Material: parameter '${n}' has value of undefined.`);continue}let r=this[n];if(r===void 0){Ne(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(o=>o.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(o){let a=[];for(let l in o){let c=o[l];delete c.metadata,a.push(c)}return a}if(n){let o=r(t.textures),a=r(t.images);o.length>0&&(i.textures=o),a.length>0&&(i.images=a)}return i}fromJSON(t,n){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ee().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Xn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=n[t.map]||null),t.matcap!==void 0&&(this.matcap=n[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=n[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=n[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=n[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ze().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=n[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=n[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=n[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=n[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=n[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=n[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=n[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=n[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=n[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=n[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=n[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ze().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=n[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=n[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=n[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=n[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=n[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let n=t.clippingPlanes,i=null;if(n!==null){let r=n.length;i=new Array(r);for(let o=0;o!==r;++o)i[o]=n[o].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ti=new I,Lc=new I,ra=new I,oa=new I,Ji=class{constructor(t=new I,n=new I(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ti)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let n=Ti.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(Ti.copy(this.origin).addScaledVector(this.direction,n),Ti.distanceToSquared(t))}distanceSqToSegment(t,n,i,r){Lc.copy(t).add(n).multiplyScalar(.5),ra.copy(n).sub(t).normalize(),oa.copy(this.origin).sub(Lc);let o=t.distanceTo(n)*.5,a=-this.direction.dot(ra),l=oa.dot(this.direction),c=-oa.dot(ra),h=oa.lengthSq(),u=Math.abs(1-a*a),d,f,p,m;if(u>0)if(d=a*c-l,f=a*l-c,m=o*u,d>=0)if(f>=-m)if(f<=m){let _=1/u;d*=_,f*=_,p=d*(d+a*f+2*l)+f*(a*d+f+2*c)+h}else f=o,d=Math.max(0,-(a*f+l)),p=-d*d+f*(f+2*c)+h;else f=-o,d=Math.max(0,-(a*f+l)),p=-d*d+f*(f+2*c)+h;else f<=-m?(d=Math.max(0,-(-a*o+l)),f=d>0?-o:Math.min(Math.max(-o,-c),o),p=-d*d+f*(f+2*c)+h):f<=m?(d=0,f=Math.min(Math.max(-o,-c),o),p=f*(f+2*c)+h):(d=Math.max(0,-(a*o+l)),f=d>0?o:Math.min(Math.max(-o,-c),o),p=-d*d+f*(f+2*c)+h);else f=a>0?-o:o,d=Math.max(0,-(a*f+l)),p=-d*d+f*(f+2*c)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Lc).addScaledVector(ra,f),p}intersectSphere(t,n){if(t.radius<0)return null;Ti.subVectors(t.center,this.origin);let i=Ti.dot(this.direction),r=Ti.dot(Ti)-i*i,o=t.radius*t.radius;if(r>o)return null;let a=Math.sqrt(o-r),l=i-a,c=i+a;return c<0?null:l<0?this.at(c,n):this.at(l,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){let i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){let n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,r,o,a,l,c,h=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return h>=0?(i=(t.min.x-f.x)*h,r=(t.max.x-f.x)*h):(i=(t.max.x-f.x)*h,r=(t.min.x-f.x)*h),u>=0?(o=(t.min.y-f.y)*u,a=(t.max.y-f.y)*u):(o=(t.max.y-f.y)*u,a=(t.min.y-f.y)*u),i>a||o>r||((o>i||isNaN(i))&&(i=o),(a<r||isNaN(r))&&(r=a),d>=0?(l=(t.min.z-f.z)*d,c=(t.max.z-f.z)*d):(l=(t.max.z-f.z)*d,c=(t.min.z-f.z)*d),i>c||l>r)||((l>i||i!==i)&&(i=l),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(t){return this.intersectBox(t,Ti)!==null}intersectTriangle(t,n,i,r,o){let a=this.origin,l=this.direction,c=l.x,h=l.y,u=l.z,d=t.x-a.x,f=t.y-a.y,p=t.z-a.z,m=n.x-a.x,_=n.y-a.y,g=n.z-a.z,x=i.x-a.x,M=i.y-a.y,T=i.z-a.z,b=Math.abs(c),R=Math.abs(h),A=Math.abs(u),y,E,F,N,U,O,Z,P,K,j,Y,ce;if(b>=R&&b>=A?(F=c,O=d,K=m,ce=x,c>=0?(y=h,E=u,N=f,U=p,Z=_,P=g,j=M,Y=T):(y=u,E=h,N=p,U=f,Z=g,P=_,j=T,Y=M)):R>=A?(F=h,O=f,K=_,ce=M,h>=0?(y=u,E=c,N=p,U=d,Z=g,P=m,j=T,Y=x):(y=c,E=u,N=d,U=p,Z=m,P=g,j=x,Y=T)):(F=u,O=p,K=g,ce=T,u>=0?(y=c,E=h,N=d,U=f,Z=m,P=_,j=x,Y=M):(y=h,E=c,N=f,U=d,Z=_,P=m,j=M,Y=x)),F===0)return null;let $=y/F,te=E/F,re=1/F,Te=N-$*O,Ge=U-te*O,Q=Z-$*K,ye=P-te*K,be=j-$*ce,se=Y-te*ce,oe=be*ye-se*Q,pe=Te*se-Ge*be,we=Q*Ge-ye*Te;if(r){if(oe<0||pe<0||we<0)return null}else if((oe<0||pe<0||we<0)&&(oe>0||pe>0||we>0))return null;let Ae=oe+pe+we;if(Ae===0)return null;let Ze=re*(oe*O+pe*K+we*ce);return(Ae>0?Ze<0:Ze>0)?null:this.at(Ze/Ae,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Nt=class extends xn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.combine=Ja,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},gd=new He,ds=new Ji,aa=new Mn,xd=new I,la=new I,ca=new I,ha=new I,Nc=new I,ua=new I,_d=new I,da=new I,Fe=class extends Et{constructor(t=new Tt,n=new Nt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=r.length;o<a;o++){let l=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=o}}}}getVertexPosition(t,n){let i=this.geometry,r=i.attributes.position,o=i.morphAttributes.position,a=i.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){ua.set(0,0,0);for(let c=0,h=o.length;c<h;c++){let u=l[c],d=o[c];u!==0&&(Nc.fromBufferAttribute(d,t),a?ua.addScaledVector(Nc,u):ua.addScaledVector(Nc.sub(n),u))}n.add(ua)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,n){let i=this.geometry,r=this.material,o=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),aa.copy(i.boundingSphere),aa.applyMatrix4(o),ds.copy(t.ray).recast(t.near),!(aa.containsPoint(ds.origin)===!1&&(ds.intersectSphere(aa,xd)===null||ds.origin.distanceToSquared(xd)>(t.far-t.near)**2))&&(gd.copy(o).invert(),ds.copy(t.ray).applyMatrix4(gd),!(i.boundingBox!==null&&ds.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,ds)))}_computeIntersections(t,n,i){let r,o=this.geometry,a=this.material,l=o.index,c=o.attributes.position,h=o.attributes.uv,u=o.attributes.uv1,d=o.attributes.normal,f=o.groups,p=o.drawRange;if(l!==null)if(Array.isArray(a))for(let m=0,_=f.length;m<_;m++){let g=f[m],x=a[g.materialIndex],M=Math.max(g.start,p.start),T=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let b=M,R=T;b<R;b+=3){let A=l.getX(b),y=l.getX(b+1),E=l.getX(b+2);r=fa(this,x,t,i,h,u,d,A,y,E),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=g.materialIndex,n.push(r))}}else{let m=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let g=m,x=_;g<x;g+=3){let M=l.getX(g),T=l.getX(g+1),b=l.getX(g+2);r=fa(this,a,t,i,h,u,d,M,T,b),r&&(r.faceIndex=Math.floor(g/3),n.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,_=f.length;m<_;m++){let g=f[m],x=a[g.materialIndex],M=Math.max(g.start,p.start),T=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let b=M,R=T;b<R;b+=3){let A=b,y=b+1,E=b+2;r=fa(this,x,t,i,h,u,d,A,y,E),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=g.materialIndex,n.push(r))}}else{let m=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);for(let g=m,x=_;g<x;g+=3){let M=g,T=g+1,b=g+2;r=fa(this,a,t,i,h,u,d,M,T,b),r&&(r.faceIndex=Math.floor(g/3),n.push(r))}}}};function Vm(s,t,n,i,r,o,a,l){let c;if(t.side===rn?c=i.intersectTriangle(a,o,r,!0,l):c=i.intersectTriangle(r,o,a,t.side===ui,l),c===null)return null;da.copy(l),da.applyMatrix4(s.matrixWorld);let h=n.ray.origin.distanceTo(da);return h<n.near||h>n.far?null:{distance:h,point:da.clone(),object:s}}function fa(s,t,n,i,r,o,a,l,c,h){s.getVertexPosition(l,la),s.getVertexPosition(c,ca),s.getVertexPosition(h,ha);let u=Vm(s,t,n,i,la,ca,ha,_d);if(u){let d=new I;Zi.getBarycoord(_d,la,ca,ha,d),r&&(u.uv=Zi.getInterpolatedAttribute(r,l,c,h,d,new ze)),o&&(u.uv1=Zi.getInterpolatedAttribute(o,l,c,h,d,new ze)),a&&(u.normal=Zi.getInterpolatedAttribute(a,l,c,h,d,new I),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a:l,b:c,c:h,normal:new I,materialIndex:0};Zi.getNormal(la,ca,ha,f.normal),u.face=f,u.barycoord=d}return u}var Gr=new pt,yd=new pt,vd=new pt,Wm=new pt,Md=new He,pa=new I,Dc=new Mn,Sd=new He,Uc=new Ji,no=class extends Fe{constructor(t,n){super(t,n),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=zc,this.bindMatrix=new He,this.bindMatrixInverse=new He,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Gt),this.boundingBox.makeEmpty();let n=t.getAttribute("position");for(let i=0;i<n.count;i++)this.getVertexPosition(i,pa),this.boundingBox.expandByPoint(pa)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Mn),this.boundingSphere.makeEmpty();let n=t.getAttribute("position");for(let i=0;i<n.count;i++)this.getVertexPosition(i,pa),this.boundingSphere.expandByPoint(pa)}copy(t,n){return super.copy(t,n),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,n){let i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Dc.copy(this.boundingSphere),Dc.applyMatrix4(r),t.ray.intersectsSphere(Dc)!==!1&&(Sd.copy(r).invert(),Uc.copy(t.ray).applyMatrix4(Sd),!(this.boundingBox!==null&&Uc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,n,Uc)))}getVertexPosition(t,n){return super.getVertexPosition(t,n),this.applyBoneTransform(t,n),n}bind(t,n){this.skeleton=t,n===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),n=this.matrixWorld),this.bindMatrix.copy(n),this.bindMatrixInverse.copy(n).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new pt,n=this.geometry.attributes.skinWeight;for(let i=0,r=n.count;i<r;i++){t.fromBufferAttribute(n,i);let o=1/t.manhattanLength();o!==1/0?t.multiplyScalar(o):t.set(1,0,0,0),n.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===zc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===pf?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ne("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,n){let i=this.skeleton,r=this.geometry;yd.fromBufferAttribute(r.attributes.skinIndex,t),vd.fromBufferAttribute(r.attributes.skinWeight,t),n.isVector4?(Gr.copy(n),n.set(0,0,0,0)):(Gr.set(n.x,n.y,n.z,1),n.set(0,0,0)),Gr.applyMatrix4(this.bindMatrix);for(let o=0;o<4;o++){let a=vd.getComponent(o);if(a!==0){let l=yd.getComponent(o);Md.multiplyMatrices(i.bones[l].matrixWorld,i.boneInverses[l]),n.addScaledVector(Wm.copy(Gr).applyMatrix4(Md),a)}}return n.isVector4&&(n.w=Gr.w),n.applyMatrix4(this.bindMatrixInverse)}},dr=class extends Et{constructor(){super(),this.isBone=!0,this.type="Bone"}},fr=class extends Kt{constructor(t=null,n=1,i=1,r,o,a,l,c,h=kt,u=kt,d,f){super(null,a,l,c,h,u,r,o,d,f),this.isDataTexture=!0,this.image={data:t,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},bd=new He,Xm=new He,so=class s{constructor(t=[],n=[]){this.uuid=fi(),this.bones=t.slice(0),this.boneInverses=n,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,n=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),n.length===0)this.calculateInverses();else if(t.length!==n.length){Ne("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,r=this.bones.length;i<r;i++)this.boneInverses.push(new He)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,n=this.bones.length;t<n;t++){let i=new He;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,n=this.boneInverses,i=this.boneMatrices,r=this.boneTexture;for(let o=0,a=t.length;o<a;o++){let l=t[o]?t[o].matrixWorld:Xm;bd.multiplyMatrices(l,n[o]),bd.toArray(i,o*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let n=new Float32Array(t*t*4);n.set(this.boneMatrices);let i=new fr(n,t,t,Fn,In);return i.needsUpdate=!0,this.boneMatrices=n,this.boneTexture=i,this}getBoneByName(t){for(let n=0,i=this.bones.length;n<i;n++){let r=this.bones[n];if(r.name===t)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,n){this.uuid=t.uuid;for(let i=0,r=t.bones.length;i<r;i++){let o=t.bones[i],a=n[o];a===void 0&&(Ne("Skeleton: No bone found with UUID:",o),a=new dr),this.bones.push(a),this.boneInverses.push(new He().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let n=this.bones,i=this.boneInverses;for(let r=0,o=n.length;r<o;r++){let a=n[r];t.bones.push(a.uuid);let l=i[r];t.boneInverses.push(l.toArray())}return t}},Ci=class extends Ht{constructor(t,n,i,r=1){super(t,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},$s=new He,Ed=new He,ma=[],Td=new Gt,qm=new He,Vr=new Fe,Wr=new Mn,Dn=class extends Fe{constructor(t,n,i){super(t,n),this.isInstancedMesh=!0,this.instanceMatrix=new Ci(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,qm)}computeBoundingBox(){let t=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new Gt),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,$s),Td.copy(t.boundingBox).applyMatrix4($s),this.boundingBox.union(Td)}computeBoundingSphere(){let t=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new Mn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,$s),Wr.copy(t.boundingSphere).applyMatrix4($s),this.boundingSphere.union(Wr)}copy(t,n){return super.copy(t,n),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,n){return this.instanceColor===null?n.setRGB(1,1,1):n.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,n){return n.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,n){let i=n.morphTargetInfluences,r=this.morphTexture.source.data.data,o=i.length+1,a=t*o+1;for(let l=0;l<i.length;l++)i[l]=r[a+l]}raycast(t,n){let i=this.matrixWorld,r=this.count;if(Vr.geometry=this.geometry,Vr.material=this.material,Vr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wr.copy(this.boundingSphere),Wr.applyMatrix4(i),t.ray.intersectsSphere(Wr)!==!1))for(let o=0;o<r;o++){this.getMatrixAt(o,$s),Ed.multiplyMatrices(i,$s),Vr.matrixWorld=Ed,Vr.raycast(t,ma);for(let a=0,l=ma.length;a<l;a++){let c=ma[a];c.instanceId=o,c.object=this,n.push(c)}ma.length=0}}setColorAt(t,n){return this.instanceColor===null&&(this.instanceColor=new Ci(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,n){return n.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,n){let i=n.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new fr(new Float32Array(r*this.count),r,this.count,il,In));let o=this.morphTexture.source.data.data,a=0;for(let h=0;h<i.length;h++)a+=i[h];let l=this.geometry.morphTargetsRelative?1:1-a,c=r*t;return o[c]=l,o.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},fs=new Mn,Ym=new ze(.5,.5),ga=new I,$i=class{constructor(t=new Xn,n=new Xn,i=new Xn,r=new Xn,o=new Xn,a=new Xn){this.planes=[t,n,i,r,o,a]}set(t,n,i,r,o,a){let l=this.planes;return l[0].copy(t),l[1].copy(n),l[2].copy(i),l[3].copy(r),l[4].copy(o),l[5].copy(a),this}copy(t){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=Nn,i=!1){let r=this.planes,o=t.elements,a=o[0],l=o[1],c=o[2],h=o[3],u=o[4],d=o[5],f=o[6],p=o[7],m=o[8],_=o[9],g=o[10],x=o[11],M=o[12],T=o[13],b=o[14],R=o[15];if(r[0].setComponents(h-a,p-u,x-m,R-M).normalize(),r[1].setComponents(h+a,p+u,x+m,R+M).normalize(),r[2].setComponents(h+l,p+d,x+_,R+T).normalize(),r[3].setComponents(h-l,p-d,x-_,R-T).normalize(),i)r[4].setComponents(c,f,g,b).normalize(),r[5].setComponents(h-c,p-f,x-g,R-b).normalize();else if(r[4].setComponents(h-c,p-f,x-g,R-b).normalize(),n===Nn)r[5].setComponents(h+c,p+f,x+g,R+b).normalize();else if(n===sr)r[5].setComponents(c,f,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),fs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),fs.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(fs)}intersectsSprite(t){fs.center.set(0,0,0);let n=Ym.distanceTo(t.center);return fs.radius=.7071067811865476+n,fs.applyMatrix4(t.matrixWorld),this.intersectsSphere(fs)}intersectsSphere(t){let n=this.planes,i=t.center,r=-t.radius;for(let o=0;o<6;o++)if(n[o].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){let n=this.planes;for(let i=0;i<6;i++){let r=n[i];if(ga.x=r.normal.x>0?t.max.x:t.min.x,ga.y=r.normal.y>0?t.max.y:t.min.y,ga.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(ga)<0)return!1}return!0}containsPoint(t){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},wd=new He,Ua=class s{constructor(){this.coordinateSystem=Nn,this._frustums=[],this._count=0}setFromArrayCamera(t){let n=t.cameras,i=this._frustums;for(let r=0;r<n.length;r++){let o=n[r];wd.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),i[r]===void 0&&(i[r]=new $i),i[r].setFromProjectionMatrix(wd,o.coordinateSystem,o.reversedDepth)}return this._count=n.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(t))return!0;return!1}containsPoint(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let n=this._frustums,i=t._frustums;for(let r=0;r<t._count;r++)n[r]===void 0&&(n[r]=new $i),n[r].copy(i[r]);return this._count=t._count,this}clone(){return new s().copy(this)}};var pr=class extends xn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ee(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Fa=new I,Oa=new I,Ad=new He,Xr=new Ji,xa=new Mn,Fc=new I,Rd=new I,Ms=class extends Et{constructor(t=new Tt,n=new pr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let n=t.attributes.position,i=[0];for(let r=1,o=n.count;r<o;r++)Fa.fromBufferAttribute(n,r-1),Oa.fromBufferAttribute(n,r),i[r]=i[r-1],i[r]+=Fa.distanceTo(Oa);t.setAttribute("lineDistance",new ut(i,1))}else Ne("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,n){let i=this.geometry,r=this.matrixWorld,o=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),xa.copy(i.boundingSphere),xa.applyMatrix4(r),xa.radius+=o,t.ray.intersectsSphere(xa)===!1)return;Ad.copy(r).invert(),Xr.copy(t.ray).applyMatrix4(Ad);let l=o/((this.scale.x+this.scale.y+this.scale.z)/3),c=l*l,h=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){let p=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let _=p,g=m-1;_<g;_+=h){let x=u.getX(_),M=u.getX(_+1),T=_a(this,t,Xr,c,x,M,_);T&&n.push(T)}if(this.isLineLoop){let _=u.getX(m-1),g=u.getX(p),x=_a(this,t,Xr,c,_,g,m-1);x&&n.push(x)}}else{let p=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let _=p,g=m-1;_<g;_+=h){let x=_a(this,t,Xr,c,_,_+1,_);x&&n.push(x)}if(this.isLineLoop){let _=_a(this,t,Xr,c,m-1,p,m-1);_&&n.push(_)}}}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=r.length;o<a;o++){let l=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=o}}}}};function _a(s,t,n,i,r,o,a){let l=s.geometry.attributes.position;if(Fa.fromBufferAttribute(l,r),Oa.fromBufferAttribute(l,o),n.distanceSqToSegment(Fa,Oa,Fc,Rd)>i)return;Fc.applyMatrix4(s.matrixWorld);let h=t.ray.origin.distanceTo(Fc);if(!(h<t.near||h>t.far))return{distance:h,point:Rd.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var Cd=new I,Id=new I,ro=class extends Ms{constructor(t,n){super(t,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let n=t.attributes.position,i=[];for(let r=0,o=n.count;r<o;r+=2)Cd.fromBufferAttribute(n,r),Id.fromBufferAttribute(n,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Cd.distanceTo(Id);t.setAttribute("lineDistance",new ut(i,1))}else Ne("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},oo=class extends Ms{constructor(t,n){super(t,n),this.isLineLoop=!0,this.type="LineLoop"}},ri=class extends xn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ee(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Pd=new He,kc=new Ji,ya=new Mn,va=new I,Ii=class extends Et{constructor(t=new Tt,n=new ri){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,n){let i=this.geometry,r=this.matrixWorld,o=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ya.copy(i.boundingSphere),ya.applyMatrix4(r),ya.radius+=o,t.ray.intersectsSphere(ya)===!1)return;Pd.copy(r).invert(),kc.copy(t.ray).applyMatrix4(Pd);let l=o/((this.scale.x+this.scale.y+this.scale.z)/3),c=l*l,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let m=f,_=p;m<_;m++){let g=h.getX(m);va.fromBufferAttribute(d,g),Ld(va,g,c,r,t,n,this)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let m=f,_=p;m<_;m++)va.fromBufferAttribute(d,m),Ld(va,m,c,r,t,n,this)}}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=r.length;o<a;o++){let l=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=o}}}}};function Ld(s,t,n,i,r,o,a){let l=kc.distanceSqToPoint(s);if(l<n){let c=new I;kc.closestPointToPoint(s,c),c.applyMatrix4(i);let h=r.ray.origin.distanceTo(c);if(h<r.near||h>r.far)return;o.push({distance:h,distanceToRay:Math.sqrt(l),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var ao=class extends Kt{constructor(t=[],n=Is,i,r,o,a,l,c,h,u){super(t,n,i,r,o,a,l,c,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},oi=class extends Kt{constructor(t,n,i,r,o,a,l,c,h){super(t,n,i,r,o,a,l,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Pi=class extends Kt{constructor(t,n,i=Kn,r,o,a,l=kt,c=kt,h,u=Ri,d=1){if(u!==Ri&&u!==Oi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:n,depth:d};super(f,r,o,a,l,c,u,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ar(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let n=super.toJSON(t);return n.compareFunction=this.compareFunction,n}},lo=class extends Pi{constructor(t,n=Kn,i=Is,r,o,a=kt,l=kt,c,h=Ri){let u={width:t,height:t,depth:1},d=[u,u,u,u,u,u];super(t,t,n,i,r,o,a,l,c,h),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},co=class extends Kt{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},vt=class s extends Tt{constructor(t=1,n=1,i=1,r=1,o=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:r,heightSegments:o,depthSegments:a};let l=this;r=Math.floor(r),o=Math.floor(o),a=Math.floor(a);let c=[],h=[],u=[],d=[],f=0,p=0;m("z","y","x",-1,-1,i,n,t,a,o,0),m("z","y","x",1,-1,i,n,-t,a,o,1),m("x","z","y",1,1,t,i,n,r,a,2),m("x","z","y",1,-1,t,i,-n,r,a,3),m("x","y","z",1,-1,t,n,i,r,o,4),m("x","y","z",-1,-1,t,n,-i,r,o,5),this.setIndex(c),this.setAttribute("position",new ut(h,3)),this.setAttribute("normal",new ut(u,3)),this.setAttribute("uv",new ut(d,2));function m(_,g,x,M,T,b,R,A,y,E,F){let N=b/y,U=R/E,O=b/2,Z=R/2,P=A/2,K=y+1,j=E+1,Y=0,ce=0,$=new I;for(let te=0;te<j;te++){let re=te*U-Z;for(let Te=0;Te<K;Te++){let Ge=Te*N-O;$[_]=Ge*M,$[g]=re*T,$[x]=P,h.push($.x,$.y,$.z),$[_]=0,$[g]=0,$[x]=A>0?1:-1,u.push($.x,$.y,$.z),d.push(Te/y),d.push(1-te/E),Y+=1}}for(let te=0;te<E;te++)for(let re=0;re<y;re++){let Te=f+re+K*te,Ge=f+re+K*(te+1),Q=f+(re+1)+K*(te+1),ye=f+(re+1)+K*te;c.push(Te,Ge,ye),c.push(Ge,Q,ye),ce+=6}l.addGroup(p,ce,F),p+=ce,f+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ji=class s extends Tt{constructor(t=1,n=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:n,thetaStart:i,thetaLength:r},n=Math.max(3,n);let o=[],a=[],l=[],c=[],h=new I,u=new ze;a.push(0,0,0),l.push(0,0,1),c.push(.5,.5);for(let d=0,f=3;d<=n;d++,f+=3){let p=i+d/n*r;h.x=t*Math.cos(p),h.y=t*Math.sin(p),a.push(h.x,h.y,h.z),l.push(0,0,1),u.x=(a[f]/t+1)/2,u.y=(a[f+1]/t+1)/2,c.push(u.x,u.y)}for(let d=1;d<=n;d++)o.push(d,d+1,0);this.setIndex(o),this.setAttribute("position",new ut(a,3)),this.setAttribute("normal",new ut(l,3)),this.setAttribute("uv",new ut(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Yn=class s extends Tt{constructor(t=1,n=1,i=1,r=32,o=1,a=!1,l=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:n,height:i,radialSegments:r,heightSegments:o,openEnded:a,thetaStart:l,thetaLength:c};let h=this;r=Math.floor(r),o=Math.floor(o);let u=[],d=[],f=[],p=[],m=0,_=[],g=i/2,x=0;M(),a===!1&&(t>0&&T(!0),n>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new ut(d,3)),this.setAttribute("normal",new ut(f,3)),this.setAttribute("uv",new ut(p,2));function M(){let b=new I,R=new I,A=0,y=(n-t)/i;for(let E=0;E<=o;E++){let F=[],N=E/o,U=N*(n-t)+t;for(let O=0;O<=r;O++){let Z=O/r,P=Z*c+l,K=Math.sin(P),j=Math.cos(P);R.x=U*K,R.y=-N*i+g,R.z=U*j,d.push(R.x,R.y,R.z),b.set(K,y,j).normalize(),f.push(b.x,b.y,b.z),p.push(Z,1-N),F.push(m++)}_.push(F)}for(let E=0;E<r;E++)for(let F=0;F<o;F++){let N=_[F][E],U=_[F+1][E],O=_[F+1][E+1],Z=_[F][E+1];(t>0||F!==0)&&(u.push(N,U,Z),A+=3),(n>0||F!==o-1)&&(u.push(U,O,Z),A+=3)}h.addGroup(x,A,0),x+=A}function T(b){let R=m,A=new ze,y=new I,E=0,F=b===!0?t:n,N=b===!0?1:-1;for(let O=1;O<=r;O++)d.push(0,g*N,0),f.push(0,N,0),p.push(.5,.5),m++;let U=m;for(let O=0;O<=r;O++){let P=O/r*c+l,K=Math.cos(P),j=Math.sin(P);y.x=F*j,y.y=g*N,y.z=F*K,d.push(y.x,y.y,y.z),f.push(0,N,0),A.x=K*.5+.5,A.y=j*.5*N+.5,p.push(A.x,A.y),m++}for(let O=0;O<r;O++){let Z=R+O,P=U+O;b===!0?u.push(P,P+1,Z):u.push(P+1,P,Z),E+=3}h.addGroup(x,E,b===!0?1:2),x+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ss=class s extends Yn{constructor(t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(0,t,n,i,r,o,a,l),this.type="ConeGeometry",this.parameters={radius:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Sn=class s extends Tt{constructor(t=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:r};let o=t/2,a=n/2,l=Math.floor(i),c=Math.floor(r),h=l+1,u=c+1,d=t/l,f=n/c,p=[],m=[],_=[],g=[];for(let x=0;x<u;x++){let M=x*f-a;for(let T=0;T<h;T++){let b=T*d-o;m.push(b,-M,0),_.push(0,0,1),g.push(T/l),g.push(1-x/c)}}for(let x=0;x<c;x++)for(let M=0;M<l;M++){let T=M+h*x,b=M+h*(x+1),R=M+1+h*(x+1),A=M+1+h*x;p.push(T,b,A),p.push(b,R,A)}this.setIndex(p),this.setAttribute("position",new ut(m,3)),this.setAttribute("normal",new ut(_,3)),this.setAttribute("uv",new ut(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var ai=class s extends Tt{constructor(t=1,n=32,i=16,r=0,o=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:n,heightSegments:i,phiStart:r,phiLength:o,thetaStart:a,thetaLength:l},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));let c=Math.min(a+l,Math.PI),h=0,u=[],d=new I,f=new I,p=[],m=[],_=[],g=[];for(let x=0;x<=i;x++){let M=[],T=x/i,b=a+T*l,R=t*Math.cos(b),A=Math.sqrt(t*t-R*R),y=0;x===0&&a===0?y=.5/n:x===i&&c===Math.PI&&(y=-.5/n);for(let E=0;E<=n;E++){let F=E/n,N=r+F*o;d.x=-A*Math.cos(N),d.y=R,d.z=A*Math.sin(N),m.push(d.x,d.y,d.z),f.copy(d).normalize(),_.push(f.x,f.y,f.z),g.push(F+y,1-T),M.push(h++)}u.push(M)}for(let x=0;x<i;x++)for(let M=0;M<n;M++){let T=u[x][M+1],b=u[x][M],R=u[x+1][M],A=u[x+1][M+1];(x!==0||a>0)&&p.push(T,b,A),(x!==i-1||c<Math.PI)&&p.push(b,R,A)}this.setIndex(p),this.setAttribute("position",new ut(m,3)),this.setAttribute("normal",new ut(_,3)),this.setAttribute("uv",new ut(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ho=class s extends Tt{constructor(t=1,n=.4,i=12,r=48,o=Math.PI*2,a=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:n,radialSegments:i,tubularSegments:r,arc:o,thetaStart:a,thetaLength:l},i=Math.floor(i),r=Math.floor(r);let c=[],h=[],u=[],d=[],f=new I,p=new I,m=new I;for(let _=0;_<=i;_++){let g=a+_/i*l;for(let x=0;x<=r;x++){let M=x/r*o;p.x=(t+n*Math.cos(g))*Math.cos(M),p.y=(t+n*Math.cos(g))*Math.sin(M),p.z=n*Math.sin(g),h.push(p.x,p.y,p.z),f.x=t*Math.cos(M),f.y=t*Math.sin(M),m.subVectors(p,f).normalize(),u.push(m.x,m.y,m.z),d.push(x/r),d.push(_/i)}}for(let _=1;_<=i;_++)for(let g=1;g<=r;g++){let x=(r+1)*_+g-1,M=(r+1)*(_-1)+g-1,T=(r+1)*(_-1)+g,b=(r+1)*_+g;c.push(x,M,b),c.push(M,T,b)}this.setIndex(c),this.setAttribute("position",new ut(h,3)),this.setAttribute("normal",new ut(u,3)),this.setAttribute("uv",new ut(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Ns(s){let t={};for(let n in s){t[n]={};for(let i in s[n]){let r=s[n][i];if(Nd(r))r.isRenderTargetTexture?(Ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=r.clone();else if(Array.isArray(r))if(Nd(r[0])){let o=[];for(let a=0,l=r.length;a<l;a++)o[a]=r[a].clone();t[n][i]=o}else t[n][i]=r.slice();else t[n][i]=r}}return t}function dn(s){let t={};for(let n=0;n<s.length;n++){let i=Ns(s[n]);for(let r in i)t[r]=i[r]}return t}function Nd(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Km(s){let t=[];for(let n=0;n<s.length;n++)t.push(s[n].clone());return t}function Eh(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:et.workingColorSpace}var Pf={clone:Ns,merge:dn},Zm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,li=class extends xn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zm,this.fragmentShader=Jm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ns(t.uniforms),this.uniformsGroups=Km(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?n.uniforms[r]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?n.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[r]={type:"m4",value:a.toArray()}:n.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(t,n){if(super.fromJSON(t,n),t.uniforms!==void 0)for(let i in t.uniforms){let r=t.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=n[r.value]||null;break;case"c":this.uniforms[i].value=new Ee().setHex(r.value);break;case"v2":this.uniforms[i].value=new ze().fromArray(r.value);break;case"v3":this.uniforms[i].value=new I().fromArray(r.value);break;case"v4":this.uniforms[i].value=new pt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new We().fromArray(r.value);break;case"m4":this.uniforms[i].value=new He().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ba=class extends li{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},wt=class extends xn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Po,this.normalScale=new ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},_n=class extends wt{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ze(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return nt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(n){this.ior=(1+.4*n)/(1-.4*n)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ee(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ee(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ee(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return gs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){gs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var yn=class extends xn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Po,this.normalScale=new ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.combine=Ja,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},za=class extends xn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_f,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ha=class extends xn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ki(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function qr(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function $m(s){function t(r,o){return s[r]-s[o]}let n=s.length,i=new Array(n);for(let r=0;r!==n;++r)i[r]=r;return i.sort(t),i}function Dd(s,t,n){let i=s.length,r=new s.constructor(i);for(let o=0,a=0;a!==i;++o){let l=n[o]*t;for(let c=0;c!==t;++c)r[a++]=s[l+c]}return r}function jm(s,t,n,i){let r=1,o=s[0];for(;o!==void 0&&o[i]===void 0;)o=s[r++];if(o===void 0)return;let a=o[i];if(a!==void 0)if(Array.isArray(a))do a=o[i],a!==void 0&&(t.push(o.time),n.push(...a)),o=s[r++];while(o!==void 0);else if(a.toArray!==void 0)do a=o[i],a!==void 0&&(t.push(o.time),a.toArray(n,n.length)),o=s[r++];while(o!==void 0);else do a=o[i],a!==void 0&&(t.push(o.time),n.push(a)),o=s[r++];while(o!==void 0)}var ci=class{constructor(t,n,i,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let n=this.parameterPositions,i=this._cachedIndex,r=n[i],o=n[i-1];e:{t:{let a;n:{i:if(!(t<r)){for(let l=i+2;;){if(r===void 0){if(t<o)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===l)break;if(o=r,r=n[++i],t<r)break t}a=n.length;break n}if(!(t>=o)){let l=n[1];t<l&&(i=2,o=l);for(let c=i-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=o,o=n[--i-1],t>=o)break t}a=i,i=0;break n}break e}for(;i<a;){let l=i+a>>>1;t<n[l]?a=l:i=l+1}if(r=n[i],o=n[i-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,o,r)}return this.interpolate_(i,o,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let n=this.resultBuffer,i=this.sampleValues,r=this.valueSize,o=t*r;for(let a=0;a!==r;++a)n[a]=i[o+a];return n}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ka=class extends ci{constructor(t,n,i,r){super(t,n,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ps,endingEnd:ps}}intervalChanged_(t,n,i){let r=this.parameterPositions,o=t-2,a=t+1,l=r[o],c=r[a];if(l===void 0)switch(this.getSettings_().endingStart){case ms:o=t,l=2*n-i;break;case Zr:o=r.length-2,l=n+r[o]-r[o+1];break;default:o=t,l=i}if(c===void 0)switch(this.getSettings_().endingEnd){case ms:a=t,c=2*i-n;break;case Zr:a=1,c=i+r[1]-r[0];break;default:a=t-1,c=n}let h=(i-n)*.5,u=this.valueSize;this._weightPrev=h/(n-l),this._weightNext=h/(c-i),this._offsetPrev=o*u,this._offsetNext=a*u}interpolate_(t,n,i,r){let o=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=t*l,h=c-l,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,p=this._weightNext,m=(i-n)/(r-n),_=m*m,g=_*m,x=-f*g+2*f*_-f*m,M=(1+f)*g+(-1.5-2*f)*_+(-.5+f)*m+1,T=(-1-p)*g+(1.5+p)*_+.5*m,b=p*g-p*_;for(let R=0;R!==l;++R)o[R]=x*a[u+R]+M*a[h+R]+T*a[c+R]+b*a[d+R];return o}},uo=class extends ci{constructor(t,n,i,r){super(t,n,i,r)}interpolate_(t,n,i,r){let o=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=t*l,h=c-l,u=(i-n)/(r-n),d=1-u;for(let f=0;f!==l;++f)o[f]=a[h+f]*d+a[c+f]*u;return o}},Ga=class extends ci{constructor(t,n,i,r){super(t,n,i,r)}interpolate_(t){return this.copySampleValue_(t-1)}},Va=class extends ci{interpolate_(t,n,i,r){let o=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=t*l,h=c-l,u=this.inTangents,d=this.outTangents;if(!u||!d){let m=(i-n)/(r-n),_=1-m;for(let g=0;g!==l;++g)o[g]=a[h+g]*_+a[c+g]*m;return o}let f=l*2,p=t-1;for(let m=0;m!==l;++m){let _=a[h+m],g=a[c+m],x=p*f+m*2,M=d[x],T=d[x+1],b=t*f+m*2,R=u[b],A=u[b+1],y=eg(i,n,M,R,r);o[m]=Lf(y,_,T,A,g)}return o}};function Lf(s,t,n,i,r){let o=1-s;return o*o*o*t+3*o*o*s*n+3*o*s*s*i+s*s*s*r}function Qm(s,t,n,i,r){let o=1-s;return 3*o*o*(n-t)+6*o*s*(i-n)+3*s*s*(r-i)}function eg(s,t,n,i,r){let o=(s-t)/(r-t);for(let a=0;a<8;a++){let l=Lf(o,t,n,i,r)-s;if(Math.abs(l)<1e-10)break;let c=Qm(o,t,n,i,r);if(Math.abs(c)<1e-10)break;o=Math.max(0,Math.min(1,o-l/c))}return o}var bn=class{constructor(t,n,i,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ki(n,this.TimeBufferType),this.values=Ki(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let n=t.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(t);else{i={name:t.name,times:Ki(t.times,Array),values:Ki(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(i.interpolation=r),qr(t.settings)&&(i.settings={inTangents:Ki(t.settings.inTangents,Array),outTangents:Ki(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ga(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new uo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ka(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let n=new Va(this.times,this.values,this.getValueSize(),t);return this.settings&&(n.inTangents=this.settings.inTangents,n.outTangents=this.settings.outTangents),n}setInterpolation(t){let n;switch(t){case xs:n=this.InterpolantFactoryMethodDiscrete;break;case _s:n=this.InterpolantFactoryMethodLinear;break;case ba:n=this.InterpolantFactoryMethodSmooth;break;case Hc:n=this.InterpolantFactoryMethodBezier;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ne("KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xs;case this.InterpolantFactoryMethodLinear:return _s;case this.InterpolantFactoryMethodSmooth:return ba;case this.InterpolantFactoryMethodBezier:return Hc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]+=t;qr(this.settings)&&(Ud(this.settings.inTangents,t),Ud(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]*=t;qr(this.settings)&&(Fd(this.settings.inTangents,t),Fd(this.settings.outTangents,t))}return this}trim(t,n){let i=this.times,r=i.length,o=0,a=r-1;for(;o!==r&&i[o]<t;)++o;for(;a!==-1&&i[a]>n;)--a;if(++a,o!==0||a!==r){o>=a&&(a=Math.max(a,1),o=a-1);let l=this.getValueSize();this.times=i.slice(o,a),this.values=this.values.slice(o*l,a*l)}return this}validate(){let t=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(ke("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,r=this.values,o=i.length;o===0&&(ke("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let l=0;l!==o;l++){let c=i[l];if(typeof c=="number"&&isNaN(c)){ke("KeyframeTrack: Time is not a valid number.",this,l,c),t=!1;break}if(a!==null&&a>c){ke("KeyframeTrack: Out of order keys.",this,l,c,a),t=!1;break}a=c}if(r!==void 0&&um(r))for(let l=0,c=r.length;l!==c;++l){let h=r[l];if(isNaN(h)){ke("KeyframeTrack: Value is not a valid number.",this,l,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===ba,o=t.length-1,a=1;for(let l=1;l<o;++l){let c=!1,h=t[l],u=t[l+1];if(h!==u&&(l!==1||h!==t[0]))if(r)c=!0;else{let d=l*i,f=d-i,p=d+i;for(let m=0;m!==i;++m){let _=n[d+m];if(_!==n[f+m]||_!==n[p+m]){c=!0;break}}}if(c){if(l!==a){t[a]=t[l];let d=l*i,f=a*i;for(let p=0;p!==i;++p)n[f+p]=n[d+p]}++a}}if(o>0){t[a]=t[o];for(let l=o*i,c=a*i,h=0;h!==i;++h)n[c+h]=n[l+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=n.slice(0,a*i)):(this.times=t,this.values=n),this}clone(){let t=this.times.slice(),n=this.values.slice(),i=this.constructor,r=new i(this.name,t,n);return r.createInterpolant=this.createInterpolant,qr(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Ud(s,t){for(let n=0,i=s.length;n!==i;n+=2)s[n]+=t}function Fd(s,t){for(let n=0,i=s.length;n!==i;n+=2)s[n]*=t}bn.prototype.ValueTypeName="";bn.prototype.TimeBufferType=Float32Array;bn.prototype.ValueBufferType=Float32Array;bn.prototype.DefaultInterpolation=_s;var Li=class extends bn{constructor(t,n,i){super(t,n,i)}};Li.prototype.ValueTypeName="bool";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=xs;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var fo=class extends bn{constructor(t,n,i,r){super(t,n,i,r)}};fo.prototype.ValueTypeName="color";var Ni=class extends bn{constructor(t,n,i,r){super(t,n,i,r)}};Ni.prototype.ValueTypeName="number";var Wa=class extends ci{constructor(t,n,i,r){super(t,n,i,r)}interpolate_(t,n,i,r){let o=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=(i-n)/(r-n),h=t*l;for(let u=h+l;h!==u;h+=4)Lt.slerpFlat(o,0,a,h-l,a,h,c);return o}},Di=class extends bn{constructor(t,n,i,r){super(t,n,i,r)}InterpolantFactoryMethodLinear(t){return new Wa(this.times,this.values,this.getValueSize(),t)}};Di.prototype.ValueTypeName="quaternion";Di.prototype.InterpolantFactoryMethodSmooth=void 0;var Ui=class extends bn{constructor(t,n,i){super(t,n,i)}};Ui.prototype.ValueTypeName="string";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=xs;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var Qi=class extends bn{constructor(t,n,i,r){super(t,n,i,r)}};Qi.prototype.ValueTypeName="vector";var bs=class{constructor(t="",n=-1,i=[],r=Ol){this.name=t,this.tracks=i,this.duration=n,this.blendMode=r,this.uuid=fi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){let n=[],i=t.tracks,r=1/(t.fps||1);for(let a=0,l=i.length;a!==l;++a)n.push(ng(i[a]).scale(r));let o=new this(t.name,t.duration,n,t.blendMode);return o.uuid=t.uuid,o.userData=JSON.parse(t.userData||"{}"),o}static toJSON(t){let n=[],i=t.tracks,r={name:t.name,duration:t.duration,tracks:n,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let o=0,a=i.length;o!==a;++o)n.push(bn.toJSON(i[o]));return r}static CreateFromMorphTargetSequence(t,n,i,r){let o=n.length,a=[];for(let l=0;l<o;l++){let c=[],h=[];c.push((l+o-1)%o,l,(l+1)%o),h.push(0,1,0);let u=$m(c);c=Dd(c,1,u),h=Dd(h,1,u),!r&&c[0]===0&&(c.push(o),h.push(h[0])),a.push(new Ni(".morphTargetInfluences["+n[l].name+"]",c,h).scale(1/i))}return new this(t,-1,a)}static findByName(t,n){let i=t;if(!Array.isArray(t)){let r=t;i=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<i.length;r++)if(i[r].name===n)return i[r];return null}static CreateClipsFromMorphTargetSequences(t,n,i){let r={},o=/^([\w-]*?)([\d]+)$/;for(let l=0,c=t.length;l<c;l++){let h=t[l],u=h.name.match(o);if(u&&u.length>1){let d=u[1],f=r[d];f||(r[d]=f=[]),f.push(h)}}let a=[];for(let l in r)a.push(this.CreateFromMorphTargetSequence(l,r[l],n,i));return a}resetDuration(){let t=this.tracks,n=0;for(let i=0,r=t.length;i!==r;++i){let o=this.tracks[i];n=Math.max(n,o.times[o.times.length-1])}return this.duration=n,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let n=0;n<this.tracks.length;n++)t=t&&this.tracks[n].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let i=0;i<this.tracks.length;i++)t.push(this.tracks[i].clone());let n=new this.constructor(this.name,this.duration,t,this.blendMode);return n.userData=JSON.parse(JSON.stringify(this.userData)),n}toJSON(){return this.constructor.toJSON(this)}};function tg(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ni;case"vector":case"vector2":case"vector3":case"vector4":return Qi;case"color":return fo;case"quaternion":return Di;case"bool":case"boolean":return Li;case"string":return Ui}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function ng(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=tg(s.type);if(s.times===void 0){let i=[],r=[];jm(s.keys,i,r,"value"),s.times=i,s.values=r}let n;return t.parse!==void 0?n=t.parse(s):n=new t(s.name,s.times,s.values,s.interpolation),qr(s.settings)&&(n.settings={inTangents:Ki(s.settings.inTangents,Float32Array),outTangents:Ki(s.settings.outTangents,Float32Array)}),n}var ni={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(Od(s)||(this.files[s]=t))},get:function(s){if(this.enabled!==!1&&!Od(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Od(s){try{let t=s.slice(s.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Xa=class{constructor(t,n,i){let r=this,o=!1,a=0,l=0,c,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=i,this._abortController=null,this.itemStart=function(u){l++,o===!1&&r.onStart!==void 0&&r.onStart(u,a,l),o=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,l),a===l&&(o=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return h.push(u,d),this},this.removeHandler=function(u){let d=h.indexOf(u);return d!==-1&&h.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=h.length;d<f;d+=2){let p=h[d],m=h[d+1];if(p.global&&(p.lastIndex=0),p.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Nf=new Xa,hi=class{constructor(t){this.manager=t!==void 0?t:Nf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,n){let i=this;return new Promise(function(r,o){i.load(t,r,n,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};hi.DEFAULT_MATERIAL_NAME="__DEFAULT";var wi={},Gc=class extends Error{constructor(t,n){super(t),this.response=n}},mr=class extends hi{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,n,i,r){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let o=ni.get(`file:${t}`);if(o!==void 0){this.manager.itemStart(t),setTimeout(()=>{n&&n(o),this.manager.itemEnd(t)},0);return}if(wi[t]!==void 0){wi[t].push({onLoad:n,onProgress:i,onError:r});return}wi[t]=[],wi[t].push({onLoad:n,onProgress:i,onError:r});let a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),l=this.mimeType,c=this.responseType;fetch(a).then(h=>{if(h.status===200||h.status===0){if(h.status===0&&Ne("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||h.body===void 0||h.body.getReader===void 0)return h;let u=wi[t],d=h.body.getReader(),f=h.headers.get("X-File-Size")||h.headers.get("Content-Length"),p=f?parseInt(f):0,m=p!==0,_=0,g=new ReadableStream({start(x){M();function M(){d.read().then(({done:T,value:b})=>{if(T)x.close();else{_+=b.byteLength;let R=new ProgressEvent("progress",{lengthComputable:m,loaded:_,total:p});for(let A=0,y=u.length;A<y;A++){let E=u[A];E.onProgress&&E.onProgress(R)}x.enqueue(b),M()}},T=>{x.error(T)})}}});return new Response(g)}else throw new Gc(`fetch for "${h.url}" responded with ${h.status}: ${h.statusText}`,h)}).then(h=>{switch(c){case"arraybuffer":return h.arrayBuffer();case"blob":return h.blob();case"document":return h.text().then(u=>new DOMParser().parseFromString(u,l));case"json":return h.json();default:if(l==="")return h.text();{let d=/charset="?([^;"\s]*)"?/i.exec(l),f=d&&d[1]?d[1].toLowerCase():void 0,p=new TextDecoder(f);return h.arrayBuffer().then(m=>p.decode(m))}}}).then(h=>{ni.add(`file:${t}`,h);let u=wi[t];delete wi[t];for(let d=0,f=u.length;d<f;d++){let p=u[d];p.onLoad&&p.onLoad(h)}}).catch(h=>{let u=wi[t];if(u===void 0)throw this.manager.itemError(t),h;delete wi[t];for(let d=0,f=u.length;d<f;d++){let p=u[d];p.onError&&p.onError(h)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var js=new WeakMap,qa=class extends hi{constructor(t){super(t)}load(t,n,i,r){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let o=this,a=ni.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)o.manager.itemStart(t),setTimeout(function(){n&&n(a),o.manager.itemEnd(t)},0);else{let d=js.get(a);d===void 0&&(d=[],js.set(a,d)),d.push({onLoad:n,onError:r})}return a}let l=rr("img");function c(){u(),n&&n(this);let d=js.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onLoad&&p.onLoad(this)}js.delete(this),o.manager.itemEnd(t)}function h(d){u(),r&&r(d),ni.remove(`image:${t}`);let f=js.get(this)||[];for(let p=0;p<f.length;p++){let m=f[p];m.onError&&m.onError(d)}js.delete(this),o.manager.itemError(t),o.manager.itemEnd(t)}function u(){l.removeEventListener("load",c,!1),l.removeEventListener("error",h,!1)}return l.addEventListener("load",c,!1),l.addEventListener("error",h,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),ni.add(`image:${t}`,l),o.manager.itemStart(t),l.fetchPriority=this.priority,l.src=t,l}};var po=class extends hi{constructor(t){super(t)}load(t,n,i,r){let o=new Kt,a=new qa(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(l){o.image=l,o.needsUpdate=!0,n!==void 0&&n(o)},i,r),o}},Es=class extends Et{static registerNode(t){this.prototype._lightNode=t}constructor(t,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Ee(t),this.intensity=n}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let n=super.toJSON(t);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}},mo=class extends Es{constructor(t,n,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ee(n)}copy(t,n){return super.copy(t,n),this.groundColor.copy(t.groundColor),this}toJSON(t){let n=super.toJSON(t);return n.object.groundColor=this.groundColor.getHex(),n}},Oc=new He,Bd=new I,zd=new I,gr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ze(512,512),this.mapType=En,this.map=null,this.mapPass=null,this.matrix=new He,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $i,this._frameExtents=new ze(1,1),this._viewportCount=1,this._viewports=[new pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let n=this.camera;Bd.setFromMatrixPosition(t.matrixWorld),n.position.copy(Bd),zd.setFromMatrixPosition(t.target.matrixWorld),n.lookAt(zd),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(t,n,i,r){Oc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Oc,t.coordinateSystem,t.reversedDepth);let o=this._frameExtents,a=r?r.z/o.x:1,l=r?r.w/o.y:1,c=r?r.x/o.x:0,h=r?r.y/o.y:0;t.coordinateSystem===sr||t.reversedDepth?n.set(.5*a,0,0,.5*a+c,0,.5*l,0,.5*l+h,0,0,1,0,0,0,0,1):n.set(.5*a,0,0,.5*a+c,0,.5*l,0,.5*l+h,0,0,.5,.5,0,0,0,1),n.multiply(Oc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ma=new I,Sa=new Lt,ti=new I,go=class extends Et{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new He,this.projectionMatrix=new He,this.projectionMatrixInverse=new He,this.coordinateSystem=Nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ma,Sa,ti),ti.x===1&&ti.y===1&&ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ma,Sa,ti.set(1,1,1)).invert()}updateWorldMatrix(t,n,i=!1){super.updateWorldMatrix(t,n,i),this.matrixWorld.decompose(Ma,Sa,ti),ti.x===1&&ti.y===1&&ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ma,Sa,ti.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Yi=new I,Hd=new ze,kd=new ze,qt=class extends go{constructor(t=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let n=.5*this.getFilmHeight()/t;this.fov=ys*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Yr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ys*2*Math.atan(Math.tan(Yr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){Yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yi.x,Yi.y).multiplyScalar(-t/Yi.z),Yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Yi.x,Yi.y).multiplyScalar(-t/Yi.z)}getViewSize(t,n){return this.getViewBounds(t,Hd,kd),n.subVectors(kd,Hd)}setViewOffset(t,n,i,r,o,a){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,n=t*Math.tan(Yr*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,o=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,h=a.fullHeight;o+=a.offsetX*r/c,n-=a.offsetY*i/h,r*=a.width/c,i*=a.height/h}let l=this.filmOffset;l!==0&&(o+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+r,n,n-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},Vc=class extends gr{constructor(){super(new qt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let n=this.camera,i=ys*2*t.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,o=t.distance||n.far;(i!==n.fov||r!==n.aspect||o!==n.far)&&(n.fov=i,n.aspect=r,n.far=o,n.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},xo=class extends Es{constructor(t,n,i=0,r=Math.PI/3,o=0,a=2){super(t,n),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.distance=i,this.angle=r,this.penumbra=o,this.decay=a,this.map=null,this.shadow=new Vc}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,n){return super.copy(t,n),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let n=super.toJSON(t);return n.object.distance=this.distance,n.object.angle=this.angle,n.object.decay=this.decay,n.object.penumbra=this.penumbra,n.object.target=this.target.uuid,this.map&&this.map.isTexture&&(n.object.map=this.map.toJSON(t).uuid),n.object.shadow=this.shadow.toJSON(),n}},Wc=class extends gr{constructor(){super(new qt(90,1,.5,500)),this.isPointLightShadow=!0}},Ts=class extends Es{constructor(t,n,i=0,r=2){super(t,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Wc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,n){return super.copy(t,n),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let n=super.toJSON(t);return n.object.distance=this.distance,n.object.decay=this.decay,n.object.shadow=this.shadow.toJSON(),n}},ws=class extends go{constructor(t=-1,n=1,i=1,r=-1,o=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=r,this.near=o,this.far=a,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,r,o,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,o=i-t,a=i+t,l=r+n,c=r-n;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=h*this.view.offsetX,a=o+h*this.view.width,l-=u*this.view.offsetY,c=l-u*this.view.height}this.projectionMatrix.makeOrthographic(o,a,l,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},Xc=class extends gr{constructor(){super(new ws(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},es=class extends Es{constructor(t,n){super(t,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.shadow=new Xc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let n=super.toJSON(t);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}};var Fi=class{static extractUrlBase(t){let n=t.lastIndexOf("/");return n===-1?"./":t.slice(0,n+1)}static resolveURL(t,n){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(n)&&/^\//.test(t)&&(n=n.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:n+t)}};var Bc=new WeakMap,_o=class extends hi{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ne("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ne("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,n,i,r){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let o=this,a=ni.get(`image-bitmap:${t}`);if(a!==void 0){if(o.manager.itemStart(t),a.then){a.then(h=>{Bc.has(a)===!0?(r&&r(Bc.get(a)),o.manager.itemError(t),o.manager.itemEnd(t)):(n&&n(h),o.manager.itemEnd(t))});return}setTimeout(function(){n&&n(a),o.manager.itemEnd(t)},0);return}let l={};l.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",l.headers=this.requestHeader,l.priority=this.priority,l.cache=this.cache,l.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(t,l).then(function(h){return h.blob()}).then(function(h){return createImageBitmap(h,Object.assign({},o.options,{colorSpaceConversion:"none"}))}).then(function(h){return ni.add(`image-bitmap:${t}`,h),n&&n(h),o.manager.itemEnd(t),h}).catch(function(h){r&&r(h),Bc.set(c,h),ni.remove(`image-bitmap:${t}`),o.manager.itemError(t),o.manager.itemEnd(t)});ni.add(`image-bitmap:${t}`,c),o.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Qs=-90,er=1,xr=class extends Et{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new qt(Qs,er,t,n);r.layers=this.layers,this.add(r);let o=new qt(Qs,er,t,n);o.layers=this.layers,this.add(o);let a=new qt(Qs,er,t,n);a.layers=this.layers,this.add(a);let l=new qt(Qs,er,t,n);l.layers=this.layers,this.add(l);let c=new qt(Qs,er,t,n);c.layers=this.layers,this.add(c);let h=new qt(Qs,er,t,n);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,n=this.children.concat(),[i,r,o,a,l,c]=n;for(let h of n)this.remove(h);if(t===Nn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===sr)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of n)this.add(h),h.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[o,a,l,c,h,u]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,r),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,o),t.setRenderTarget(i,1,r),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,a),t.setRenderTarget(i,2,r),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,l),t.setRenderTarget(i,3,r),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,c),t.setRenderTarget(i,4,r),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,h),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,r),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,u),t.setRenderTarget(d,f,p),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Ya=class extends qt{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Ka=class{constructor(t,n,i){this.binding=t,this.valueSize=i;let r,o,a;switch(n){case"quaternion":r=this._slerp,o=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(i*6),this._workIndex=5;break;case"string":case"bool":r=this._select,o=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(i*5);break;default:r=this._lerp,o=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(i*5)}this._mixBufferRegion=r,this._mixBufferRegionAdditive=o,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,n){let i=this.buffer,r=this.valueSize,o=t*r+r,a=this.cumulativeWeight;if(a===0){for(let l=0;l!==r;++l)i[o+l]=i[l];a=n}else{a+=n;let l=n/a;this._mixBufferRegion(i,o,0,l,r)}this.cumulativeWeight=a}accumulateAdditive(t){let n=this.buffer,i=this.valueSize,r=i*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(n,r,0,t,i),this.cumulativeWeightAdditive+=t}apply(t){let n=this.valueSize,i=this.buffer,r=t*n+n,o=this.cumulativeWeight,a=this.cumulativeWeightAdditive,l=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,o<1){let c=n*this._origIndex;this._mixBufferRegion(i,r,c,1-o,n)}a>0&&this._mixBufferRegionAdditive(i,r,this._addIndex*n,1,n);for(let c=n,h=n+n;c!==h;++c)if(i[c]!==i[c+n]){l.setValue(i,r);break}}saveOriginalState(){let t=this.binding,n=this.buffer,i=this.valueSize,r=i*this._origIndex;t.getValue(n,r);for(let o=i,a=r;o!==a;++o)n[o]=n[r+o%i];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){let t=this._addIndex*this.valueSize,n=t+this.valueSize;for(let i=t;i<n;i++)this.buffer[i]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let t=this._origIndex*this.valueSize,n=this._addIndex*this.valueSize;for(let i=0;i<this.valueSize;i++)this.buffer[n+i]=this.buffer[t+i]}_select(t,n,i,r,o){if(r>=.5)for(let a=0;a!==o;++a)t[n+a]=t[i+a]}_slerp(t,n,i,r){Lt.slerpFlat(t,n,t,n,t,i,r)}_slerpAdditive(t,n,i,r,o){let a=this._workIndex*o;Lt.multiplyQuaternionsFlat(t,a,t,n,t,i),Lt.slerpFlat(t,n,t,n,t,a,r)}_lerp(t,n,i,r,o){let a=1-r;for(let l=0;l!==o;++l){let c=n+l;t[c]=t[c]*a+t[i+l]*r}}_lerpAdditive(t,n,i,r,o){for(let a=0;a!==o;++a){let l=n+a;t[l]=t[l]+t[i+a]*r}}},Th="\\[\\]\\.:\\/",ig=new RegExp("["+Th+"]","g"),wh="[^"+Th+"]",sg="[^"+Th.replace("\\.","")+"]",rg=/((?:WC+[\/:])*)/.source.replace("WC",wh),og=/(WCOD+)?/.source.replace("WCOD",sg),ag=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wh),lg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wh),cg=new RegExp("^"+rg+og+ag+lg+"$"),hg=["material","materials","bones","map"],qc=class{constructor(t,n,i){let r=i||xt.parseTrackName(n);this._targetGroup=t,this._bindings=t.subscribe_(n,r)}getValue(t,n){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(t,n)}setValue(t,n){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,o=i.length;r!==o;++r)i[r].setValue(t,n)}bind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].bind()}unbind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].unbind()}},xt=class s{constructor(t,n,i){this.path=n,this.parsedPath=i||s.parseTrackName(n),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,n,i):new s(t,n,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ig,"")}static parseTrackName(t){let n=cg.exec(t);if(n===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let o=i.nodeName.substring(r+1);hg.indexOf(o)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=o)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(n);if(i!==void 0)return i}if(t.children){let i=function(o){for(let a=0;a<o.length;a++){let l=o[a];if(l.name===n||l.uuid===n)return l;let c=i(l.children);if(c)return c}return null},r=i(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){let i=this.resolvedProperty;for(let r=0,o=i.length;r!==o;++r)t[n++]=i[r]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){let i=this.resolvedProperty;for(let r=0,o=i.length;r!==o;++r)i[r]=t[n++]}_setValue_array_setNeedsUpdate(t,n){let i=this.resolvedProperty;for(let r=0,o=i.length;r!==o;++r)i[r]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){let i=this.resolvedProperty;for(let r=0,o=i.length;r!==o;++r)i[r]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node,n=this.parsedPath,i=n.objectName,r=n.propertyName,o=n.propertyIndex;if(t||(t=s.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ne("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=n.objectIndex;switch(i){case"materials":if(!t.material){ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===h){h=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(h!==void 0){if(t[h]===void 0){ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[r];if(a===void 0){let h=n.nodeName;ke("PropertyBinding: Trying to update property for track: "+h+"."+r+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(o!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[o]!==void 0&&(o=t.morphTargetDictionary[o])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=o}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xt.Composite=qc;xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xt.prototype.GetterByBindingType=[xt.prototype._getValue_direct,xt.prototype._getValue_array,xt.prototype._getValue_arrayElement,xt.prototype._getValue_toArray];xt.prototype.SetterByBindingTypeAndVersioning=[[xt.prototype._setValue_direct,xt.prototype._setValue_direct_setNeedsUpdate,xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_array,xt.prototype._setValue_array_setNeedsUpdate,xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_arrayElement,xt.prototype._setValue_arrayElement_setNeedsUpdate,xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_fromArray,xt.prototype._setValue_fromArray_setNeedsUpdate,xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Za=class{constructor(t,n,i=null,r=n.blendMode){this._mixer=t,this._clip=n,this._localRoot=i,this.blendMode=r;let o=n.tracks,a=o.length,l=new Array(a),c={endingStart:ps,endingEnd:ps};for(let h=0;h!==a;++h){let u=o[h].createInterpolant(null);l[h]=u,u.settings=c}this._interpolantSettings=c,this._interpolants=l,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=mf,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,n){return this.loop=t,this.repetitions=n,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,n,i=!1){if(t.fadeOut(n),this.fadeIn(n),i===!0){let r=this._clip.duration,o=t._clip.duration,a=o/r,l=r/o;t._restoreTimeScale=t.timeScale,this._restoreTimeScale=this.timeScale,t.warp(1,a,n),this.warp(l,1,n)}return this}crossFadeTo(t,n,i=!1){return t.crossFadeFrom(this,n,i)}stopFading(){let t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,n,i){let r=this._mixer,o=r.time,a=this.timeScale,l=this._timeScaleInterpolant;l===null&&(l=r._lendControlInterpolant(),this._timeScaleInterpolant=l);let c=l.parameterPositions,h=l.sampleValues;return c[0]=o,c[1]=o+i,h[0]=t/a,h[1]=n/a,this}stopWarping(){let t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,n,i,r){if(!this.enabled){this._updateWeight(t);return}let o=this._startTime;if(o!==null){let c=(t-o)*i;c<0||i===0?n=0:(this._startTime=null,n=i*c)}n*=this._updateTimeScale(t);let a=this._updateTime(n),l=this._updateWeight(t);if(l>0){let c=this._interpolants,h=this._propertyBindings;switch(this.blendMode){case xf:for(let u=0,d=c.length;u!==d;++u)c[u].evaluate(a),h[u].accumulateAdditive(l);break;case Ol:default:for(let u=0,d=c.length;u!==d;++u)c[u].evaluate(a),h[u].accumulate(r,l)}}}_updateWeight(t){let n=0;if(this.enabled){n=this.weight;let i=this._weightInterpolant;if(i!==null){let r=i.evaluate(t)[0];n*=r,t>i.parameterPositions[1]&&(this.stopFading(),r===0&&(this.enabled=!1))}}return this._effectiveWeight=n,n}_updateTimeScale(t){let n=0;if(!this.paused){n=this.timeScale;let i=this._timeScaleInterpolant;if(i!==null){let r=i.evaluate(t)[0];n*=r,t>i.parameterPositions[1]&&(n===0?this.paused=!0:(this._restoreTimeScale!==null&&(n=this._restoreTimeScale),this.timeScale=n),this.stopWarping())}}return this._effectiveTimeScale=n,n}_updateTime(t){let n=this._clip.duration,i=this.loop,r=this.time+t,o=this._loopCount,a=i===gf;if(t===0)return o===-1?r:a&&(o&1)===1?n-r:r;if(i===Co){o===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(r>=n)r=n;else if(r<0)r=0;else{this.time=r;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=r,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(o===-1&&(t>=0?(o=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),r>=n||r<0){let l=Math.floor(r/n);r-=n*l,o+=Math.abs(l);let c=this.repetitions-o;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,r=t>0?n:0,this.time=r,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(c===1){let h=t<0;this._setEndings(h,!h,a)}else this._setEndings(!1,!1,a);this._loopCount=o,this.time=r,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:l})}}else this._loopCount=o,this.time=r;if(a&&(o&1)===1)return n-r}return r}_setEndings(t,n,i){let r=this._interpolantSettings;i?(r.endingStart=ms,r.endingEnd=ms):(t?r.endingStart=this.zeroSlopeAtStart?ms:ps:r.endingStart=Zr,n?r.endingEnd=this.zeroSlopeAtEnd?ms:ps:r.endingEnd=Zr)}_scheduleFading(t,n,i){let r=this._mixer,o=r.time,a=this._weightInterpolant;a===null&&(a=r._lendControlInterpolant(),this._weightInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=o,c[0]=n,l[1]=o+t,c[1]=i,this}},ug=new Float32Array(1),ts=class extends qn{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(t,n){let i=t._localRoot||this._root,r=t._clip.tracks,o=r.length,a=t._propertyBindings,l=t._interpolants,c=i.uuid,h=this._bindingsByRootAndName,u=h[c];u===void 0&&(u={},h[c]=u);for(let d=0;d!==o;++d){let f=r[d],p=f.name,m=u[p];if(m!==void 0)++m.referenceCount,a[d]=m;else{if(m=a[d],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,c,p));continue}let _=n&&n._propertyBindings[d].binding.parsedPath;m=new Ka(xt.create(i,p,_),f.ValueTypeName,f.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,c,p),a[d]=m}l[d].resultBuffer=m.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){let i=(t._localRoot||this._root).uuid,r=t._clip.uuid,o=this._actionsByClip[r];this._bindAction(t,o&&o.knownActions[0]),this._addInactiveAction(t,r,i)}let n=t._propertyBindings;for(let i=0,r=n.length;i!==r;++i){let o=n[i];o.useCount++===0&&(this._lendBinding(o),o.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){let n=t._propertyBindings;for(let i=0,r=n.length;i!==r;++i){let o=n[i];--o.useCount===0&&(o.restoreOriginalState(),this._takeBackBinding(o))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){let n=t._cacheIndex;return n!==null&&n<this._nActiveActions}_addInactiveAction(t,n,i){let r=this._actions,o=this._actionsByClip,a=o[n];if(a===void 0)a={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,o[n]=a;else{let l=a.knownActions;t._byClipCacheIndex=l.length,l.push(t)}t._cacheIndex=r.length,r.push(t),a.actionByRoot[i]=t}_removeInactiveAction(t){let n=this._actions,i=n[n.length-1],r=t._cacheIndex;i._cacheIndex=r,n[r]=i,n.pop(),t._cacheIndex=null;let o=t._clip.uuid,a=this._actionsByClip,l=a[o],c=l.knownActions,h=c[c.length-1],u=t._byClipCacheIndex;h._byClipCacheIndex=u,c[u]=h,c.pop(),t._byClipCacheIndex=null;let d=l.actionByRoot,f=(t._localRoot||this._root).uuid;delete d[f],c.length===0&&delete a[o],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){let n=t._propertyBindings;for(let i=0,r=n.length;i!==r;++i){let o=n[i];--o.referenceCount===0&&this._removeInactiveBinding(o)}}_lendAction(t){let n=this._actions,i=t._cacheIndex,r=this._nActiveActions++,o=n[r];t._cacheIndex=r,n[r]=t,o._cacheIndex=i,n[i]=o}_takeBackAction(t){let n=this._actions,i=t._cacheIndex,r=--this._nActiveActions,o=n[r];t._cacheIndex=r,n[r]=t,o._cacheIndex=i,n[i]=o}_addInactiveBinding(t,n,i){let r=this._bindingsByRootAndName,o=this._bindings,a=r[n];a===void 0&&(a={},r[n]=a),a[i]=t,t._cacheIndex=o.length,o.push(t)}_removeInactiveBinding(t){let n=this._bindings,i=t.binding,r=i.rootNode.uuid,o=i.path,a=this._bindingsByRootAndName,l=a[r],c=n[n.length-1],h=t._cacheIndex;c._cacheIndex=h,n[h]=c,n.pop(),delete l[o],Object.keys(l).length===0&&delete a[r]}_lendBinding(t){let n=this._bindings,i=t._cacheIndex,r=this._nActiveBindings++,o=n[r];t._cacheIndex=r,n[r]=t,o._cacheIndex=i,n[i]=o}_takeBackBinding(t){let n=this._bindings,i=t._cacheIndex,r=--this._nActiveBindings,o=n[r];t._cacheIndex=r,n[r]=t,o._cacheIndex=i,n[i]=o}_lendControlInterpolant(){let t=this._controlInterpolants,n=this._nActiveControlInterpolants++,i=t[n];return i===void 0&&(i=new uo(new Float32Array(2),new Float32Array(2),1,ug),i.__cacheIndex=n,t[n]=i),i}_takeBackControlInterpolant(t){let n=this._controlInterpolants,i=t.__cacheIndex,r=--this._nActiveControlInterpolants,o=n[r];t.__cacheIndex=r,n[r]=t,o.__cacheIndex=i,n[i]=o}clipAction(t,n,i){let r=n||this._root,o=r.uuid,a=typeof t=="string"?bs.findByName(r,t):t,l=a!==null?a.uuid:t,c=this._actionsByClip[l],h=null;if(i===void 0&&(a!==null?i=a.blendMode:i=Ol),c!==void 0){let d=c.actionByRoot[o];if(d!==void 0&&d.blendMode===i)return d;h=c.knownActions[0],a===null&&(a=h._clip)}if(a===null)return null;let u=new Za(this,a,n,i);return this._bindAction(u,h),this._addInactiveAction(u,l,o),u}existingAction(t,n){let i=n||this._root,r=i.uuid,o=typeof t=="string"?bs.findByName(i,t):t,a=o?o.uuid:t,l=this._actionsByClip[a];return l!==void 0&&l.actionByRoot[r]||null}stopAllAction(){let t=this._actions,n=this._nActiveActions;for(let i=n-1;i>=0;--i)t[i].stop();return this}update(t){t*=this.timeScale;let n=this._actions,i=this._nActiveActions,r=this.time+=t,o=Math.sign(t),a=this._accuIndex^=1;for(let h=0;h!==i;++h)n[h]._update(r,t,o,a);let l=this._bindings,c=this._nActiveBindings;for(let h=0;h!==c;++h)l[h].apply(a);return this}setTime(t){this.time=0;for(let n=0;n<this._actions.length;n++)this._actions[n].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){let n=this._actions,i=t.uuid,r=this._actionsByClip,o=r[i];if(o!==void 0){let a=o.knownActions;for(let l=0,c=a.length;l!==c;++l){let h=a[l];this._deactivateAction(h);let u=h._cacheIndex,d=n[n.length-1];h._cacheIndex=null,h._byClipCacheIndex=null,d._cacheIndex=u,n[u]=d,n.pop(),this._removeInactiveBindingsForAction(h)}delete r[i]}}uncacheRoot(t){let n=t.uuid,i=this._actionsByClip;for(let a in i){let l=i[a].actionByRoot,c=l[n];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let r=this._bindingsByRootAndName,o=r[n];if(o!==void 0)for(let a in o){let l=o[a];l.restoreOriginalState(),this._removeInactiveBinding(l)}}uncacheAction(t,n){let i=this.existingAction(t,n);i!==null&&(this._deactivateAction(i),this._removeInactiveAction(i))}};var Gd=new He,yo=class{constructor(t,n,i=0,r=1/0){this.ray=new Ji(t,n),this.near=i,this.far=r,this.camera=null,this.layers=new lr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,n){this.ray.set(t,n)}setFromCamera(t,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,n.projectionMatrix.elements[14]).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):ke("Raycaster: Unsupported camera type: "+n.type)}setFromXRController(t){return Gd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Gd),this}intersectObject(t,n=!0,i=[]){return Yc(t,this,i,n),i.sort(Vd),i}intersectObjects(t,n=!0,i=[]){for(let r=0,o=t.length;r<o;r++)Yc(t[r],this,i,n);return i.sort(Vd),i}};function Vd(s,t){return s.distance-t.distance}function Yc(s,t,n,i){let r=!0;if(s.layers.test(t.layers)&&s.raycast(t,n)===!1&&(r=!1),r===!0&&i===!0){let o=s.children;for(let a=0,l=o.length;a<l;a++)Yc(o[a],t,n,!0)}}var vo=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Ne("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let n=performance.now();t=(n-this.oldTime)/1e3,this.oldTime=n,this.elapsedTime+=t}return t}};var Kc=class{static{this.prototype.isMatrix2=!0}constructor(t,n,i,r){this.elements=[1,0,0,1],t!==void 0&&this.set(t,n,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(t,n=0){for(let i=0;i<4;i++)this.elements[i]=t[i+n];return this}set(t,n,i,r){let o=this.elements;return o[0]=t,o[2]=n,o[1]=i,o[3]=r,this}};function Ah(s,t,n,i){let r=dg(i);switch(n){case uh:return s*t;case il:return s*t/r.components*r.byteLength;case sl:return s*t/r.components*r.byteLength;case ns:return s*t*2/r.components*r.byteLength;case rl:return s*t*2/r.components*r.byteLength;case dh:return s*t*3/r.components*r.byteLength;case Fn:return s*t*4/r.components*r.byteLength;case ol:return s*t*4/r.components*r.byteLength;case bo:case Eo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case To:case wo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ll:case hl:return Math.max(s,16)*Math.max(t,8)/4;case al:case cl:return Math.max(s,8)*Math.max(t,8)/2;case ul:case dl:case pl:case ml:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case fl:case Ao:case gl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case xl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case _l:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case yl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case vl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Ml:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Sl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case bl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case El:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Tl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case wl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Al:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Rl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Cl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Il:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Pl:case Ll:case Nl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Dl:case Ul:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Ro:case Fl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function dg(s){switch(s){case En:case ah:return{byteLength:1,components:1};case Sr:case lh:case Zn:return{byteLength:2,components:1};case tl:case nl:return{byteLength:2,components:4};case Kn:case el:case In:return{byteLength:4,components:1};case ch:case hh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function tp(){let s=null,t=!1,n=null,i=null;function r(o,a){i=s.requestAnimationFrame(r),n(o,a)}return{start:function(){t!==!0&&n!==null&&s!==null&&(i=s.requestAnimationFrame(r),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(o){n=o},setContext:function(o){s=o}}}function pg(s){let t=new WeakMap;function n(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=s.HALF_FLOAT;else if(h instanceof Uint16Array)l.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=s.SHORT;else if(h instanceof Uint32Array)p=s.UNSIGNED_INT;else if(h instanceof Int32Array)p=s.INT;else if(h instanceof Int8Array)p=s.BYTE;else if(h instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){let u=c.array,d=c.updateRanges;if(s.bindBuffer(h,l),d.length===0)s.bufferSubData(h,0,u);else{d.sort((p,m)=>p.start-m.start);let f=0;for(let p=1;p<d.length;p++){let m=d[f],_=d[p];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++f,d[f]=_)}d.length=f+1;for(let p=0,m=d.length;p<m;p++){let _=d[p];s.bufferSubData(h,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,n(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var mg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gg=`#ifdef USE_ALPHAHASH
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
#endif`,xg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_g=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Mg=`#ifdef USE_AOMAP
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
#endif`,Sg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bg=`#ifdef USE_BATCHING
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
#endif`,Eg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Tg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ag=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Rg=`#ifdef USE_IRIDESCENCE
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
#endif`,Cg=`#ifdef USE_BUMPMAP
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
#endif`,Ig=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Pg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Lg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ng=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ug=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Fg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Og=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Bg=`#define PI 3.141592653589793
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
} // validated`,zg=`vec3 transformedNormal = objectNormal;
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
#endif`,Hg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qg=`#ifdef USE_ENVMAP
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
#endif`,Yg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Kg=`#ifdef USE_ENVMAP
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
#endif`,Zg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jg=`#ifdef USE_ENVMAP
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
#endif`,$g=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,e0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,t0=`#ifdef USE_GRADIENTMAP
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
}`,n0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,i0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,s0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,r0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,o0=`#ifdef USE_ENVMAP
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
#endif`,a0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,l0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,c0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,h0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,u0=`PhysicalMaterial material;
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
#endif`,d0=`uniform sampler2D dfgLUT;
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
}`,f0=`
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
#endif`,p0=`#if defined( RE_IndirectDiffuse )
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
#endif`,m0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,g0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,x0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,y0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,M0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,S0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,b0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,E0=`#if defined( USE_POINTS_UV )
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
#endif`,T0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,w0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,A0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,R0=`#if defined( USE_MORPHCOLORS )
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
#endif`,C0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I0=`#ifdef USE_MORPHTARGETS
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
#endif`,P0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,L0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,N0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,D0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,F0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,O0=`#ifdef USE_NORMALMAP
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
#endif`,B0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,z0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,H0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,k0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,G0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,V0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,W0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,X0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,q0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Y0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,K0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Z0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,J0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,j0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Q0=`float getShadowMask() {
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
}`,ex=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tx=`#ifdef USE_SKINNING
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
#endif`,nx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ix=`#ifdef USE_SKINNING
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
#endif`,sx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ox=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ax=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,lx=`#ifdef USE_TRANSMISSION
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
#endif`,hx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ux=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,px=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mx=`uniform sampler2D t2D;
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
}`,gx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xx=`uniform float backgroundBlurriness;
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
}`,_x=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vx=`#include <common>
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
}`,Mx=`#if DEPTH_PACKING == 3200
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
}`,Sx=`#define DISTANCE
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
}`,bx=`#define DISTANCE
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
}`,Ex=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Tx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wx=`uniform float scale;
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
}`,Rx=`#include <common>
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
}`,Cx=`uniform vec3 diffuse;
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
}`,Px=`#define LAMBERT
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
}`,Lx=`#define MATCAP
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
}`,Dx=`#define NORMAL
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
}`,Fx=`#define PHONG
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
}`,Ox=`#define PHONG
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
}`,Bx=`#define STANDARD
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
}`,zx=`#define STANDARD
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
}`,Hx=`#define TOON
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
}`,Gx=`uniform float size;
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
}`,Wx=`#include <common>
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
}`,Xx=`uniform vec3 color;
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
}`,qx=`uniform float rotation;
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
}`,Yx=`uniform vec3 diffuse;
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
}`,Qe={alphahash_fragment:mg,alphahash_pars_fragment:gg,alphamap_fragment:xg,alphamap_pars_fragment:_g,alphatest_fragment:yg,alphatest_pars_fragment:vg,aomap_fragment:Mg,aomap_pars_fragment:Sg,batching_pars_vertex:bg,batching_vertex:Eg,begin_vertex:Tg,beginnormal_vertex:wg,bsdfs:Ag,iridescence_fragment:Rg,bumpmap_pars_fragment:Cg,clipping_planes_fragment:Ig,clipping_planes_pars_fragment:Pg,clipping_planes_pars_vertex:Lg,clipping_planes_vertex:Ng,color_fragment:Dg,color_pars_fragment:Ug,color_pars_vertex:Fg,color_vertex:Og,common:Bg,defaultnormal_vertex:zg,displacementmap_pars_vertex:Hg,displacementmap_vertex:kg,emissivemap_fragment:Gg,emissivemap_pars_fragment:Vg,colorspace_fragment:Wg,colorspace_pars_fragment:Xg,envmap_fragment:qg,envmap_common_pars_fragment:Yg,envmap_pars_fragment:Kg,envmap_pars_vertex:Zg,envmap_physical_pars_fragment:o0,envmap_vertex:Jg,fog_vertex:$g,fog_pars_vertex:jg,fog_fragment:Qg,fog_pars_fragment:e0,gradientmap_pars_fragment:t0,lightmap_pars_fragment:n0,lights_lambert_fragment:i0,lights_lambert_pars_fragment:s0,lights_pars_begin:r0,lights_toon_fragment:a0,lights_toon_pars_fragment:l0,lights_phong_fragment:c0,lights_phong_pars_fragment:h0,lights_physical_fragment:u0,lights_physical_pars_fragment:d0,lights_fragment_begin:f0,lights_fragment_maps:p0,lights_fragment_end:m0,lightprobes_pars_fragment:g0,logdepthbuf_fragment:x0,logdepthbuf_pars_fragment:_0,logdepthbuf_pars_vertex:y0,logdepthbuf_vertex:v0,map_fragment:M0,map_pars_fragment:S0,map_particle_fragment:b0,map_particle_pars_fragment:E0,metalnessmap_fragment:T0,metalnessmap_pars_fragment:w0,morphinstance_vertex:A0,morphcolor_vertex:R0,morphnormal_vertex:C0,morphtarget_pars_vertex:I0,morphtarget_vertex:P0,normal_fragment_begin:L0,normal_fragment_maps:N0,normal_pars_fragment:D0,normal_pars_vertex:U0,normal_vertex:F0,normalmap_pars_fragment:O0,clearcoat_normal_fragment_begin:B0,clearcoat_normal_fragment_maps:z0,clearcoat_pars_fragment:H0,iridescence_pars_fragment:k0,opaque_fragment:G0,packing:V0,premultiplied_alpha_fragment:W0,project_vertex:X0,dithering_fragment:q0,dithering_pars_fragment:Y0,roughnessmap_fragment:K0,roughnessmap_pars_fragment:Z0,shadowmap_pars_fragment:J0,shadowmap_pars_vertex:$0,shadowmap_vertex:j0,shadowmask_pars_fragment:Q0,skinbase_vertex:ex,skinning_pars_vertex:tx,skinning_vertex:nx,skinnormal_vertex:ix,specularmap_fragment:sx,specularmap_pars_fragment:rx,tonemapping_fragment:ox,tonemapping_pars_fragment:ax,transmission_fragment:lx,transmission_pars_fragment:cx,uv_pars_fragment:hx,uv_pars_vertex:ux,uv_vertex:dx,worldpos_vertex:fx,background_vert:px,background_frag:mx,backgroundCube_vert:gx,backgroundCube_frag:xx,cube_vert:_x,cube_frag:yx,depth_vert:vx,depth_frag:Mx,distance_vert:Sx,distance_frag:bx,equirect_vert:Ex,equirect_frag:Tx,linedashed_vert:wx,linedashed_frag:Ax,meshbasic_vert:Rx,meshbasic_frag:Cx,meshlambert_vert:Ix,meshlambert_frag:Px,meshmatcap_vert:Lx,meshmatcap_frag:Nx,meshnormal_vert:Dx,meshnormal_frag:Ux,meshphong_vert:Fx,meshphong_frag:Ox,meshphysical_vert:Bx,meshphysical_frag:zx,meshtoon_vert:Hx,meshtoon_frag:kx,points_vert:Gx,points_frag:Vx,shadow_vert:Wx,shadow_frag:Xx,sprite_vert:qx,sprite_frag:Yx},Me={common:{diffuse:{value:new Ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new Ee(16777215)},opacity:{value:1},center:{value:new ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},mi={basic:{uniforms:dn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:dn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Ee(0)},envMapIntensity:{value:1}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:dn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Ee(0)},specular:{value:new Ee(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:dn([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new Ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:dn([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new Ee(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:dn([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:dn([Me.points,Me.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:dn([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:dn([Me.common,Me.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:dn([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:dn([Me.sprite,Me.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distance:{uniforms:dn([Me.common,Me.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distance_vert,fragmentShader:Qe.distance_frag},shadow:{uniforms:dn([Me.lights,Me.fog,{color:{value:new Ee(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};mi.physical={uniforms:dn([mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new We},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new Ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new Ee(0)},specularColor:{value:new Ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};var Hl={r:0,b:0,g:0},Kx=new He,np=new We;np.set(-1,0,0,0,1,0,0,0,1);function Zx(s,t,n,i,r,o){let a=new Ee(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function p(M){let T=M.isScene===!0?M.background:null;if(T&&T.isTexture){let b=M.backgroundBlurriness>0;T=t.get(T,b)}return T}function m(M){let T=!1,b=p(M);b===null?g(a,l):b&&b.isColor&&(g(b,1),T=!0);let R=s.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||T)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function _(M,T){let b=p(T);b&&b.isCubeTexture?(h===void 0&&(h=new Fe(new vt(1,1,1),new li({name:"BackgroundCubeMaterial",uniforms:Ns(mi.backgroundCube.uniforms),vertexShader:mi.backgroundCube.vertexShader,fragmentShader:mi.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,A,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=b,h.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Kx.makeRotationFromEuler(T.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(np),h.material.toneMapped=et.getTransfer(b.colorSpace)!==ht,(u!==b||d!==b.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=b,d=b.version,f=s.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new Fe(new Sn(2,2),new li({name:"BackgroundMaterial",uniforms:Ns(mi.background.uniforms),vertexShader:mi.background.vertexShader,fragmentShader:mi.background.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=et.getTransfer(b.colorSpace)!==ht,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||d!==b.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=b,d=b.version,f=s.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function g(M,T){M.getRGB(Hl,Eh(s)),n.buffers.color.setClear(Hl.r,Hl.g,Hl.b,T,o)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,T=1){a.set(M),l=T,g(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,g(a,l)},render:m,addToRenderList:_,dispose:x}}function Jx(s,t){let n=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},r=f(null),o=r,a=!1;function l(U,O,Z,P,K){let j=!1,Y=d(U,P,Z,O);o!==Y&&(o=Y,h(o.object)),j=p(U,P,Z,K),j&&m(U,P,Z,K),K!==null&&t.update(K,s.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,b(U,O,Z,P),K!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(K).buffer))}function c(){return s.createVertexArray()}function h(U){return s.bindVertexArray(U)}function u(U){return s.deleteVertexArray(U)}function d(U,O,Z,P){let K=P.wireframe===!0,j=i[O.id];j===void 0&&(j={},i[O.id]=j);let Y=U.isInstancedMesh===!0?U.id:0,ce=j[Y];ce===void 0&&(ce={},j[Y]=ce);let $=ce[Z.id];$===void 0&&($={},ce[Z.id]=$);let te=$[K];return te===void 0&&(te=f(c()),$[K]=te),te}function f(U){let O=[],Z=[],P=[];for(let K=0;K<n;K++)O[K]=0,Z[K]=0,P[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:Z,attributeDivisors:P,object:U,attributes:{},index:null}}function p(U,O,Z,P){let K=o.attributes,j=O.attributes,Y=0,ce=Z.getAttributes();for(let $ in ce)if(ce[$].location>=0){let re=K[$],Te=j[$];if(Te===void 0&&($==="instanceMatrix"&&U.instanceMatrix&&(Te=U.instanceMatrix),$==="instanceColor"&&U.instanceColor&&(Te=U.instanceColor)),re===void 0||re.attribute!==Te||Te&&re.data!==Te.data)return!0;Y++}return o.attributesNum!==Y||o.index!==P}function m(U,O,Z,P){let K={},j=O.attributes,Y=0,ce=Z.getAttributes();for(let $ in ce)if(ce[$].location>=0){let re=j[$];re===void 0&&($==="instanceMatrix"&&U.instanceMatrix&&(re=U.instanceMatrix),$==="instanceColor"&&U.instanceColor&&(re=U.instanceColor));let Te={};Te.attribute=re,re&&re.data&&(Te.data=re.data),K[$]=Te,Y++}o.attributes=K,o.attributesNum=Y,o.index=P}function _(){let U=o.newAttributes;for(let O=0,Z=U.length;O<Z;O++)U[O]=0}function g(U){x(U,0)}function x(U,O){let Z=o.newAttributes,P=o.enabledAttributes,K=o.attributeDivisors;Z[U]=1,P[U]===0&&(s.enableVertexAttribArray(U),P[U]=1),K[U]!==O&&(s.vertexAttribDivisor(U,O),K[U]=O)}function M(){let U=o.newAttributes,O=o.enabledAttributes;for(let Z=0,P=O.length;Z<P;Z++)O[Z]!==U[Z]&&(s.disableVertexAttribArray(Z),O[Z]=0)}function T(U,O,Z,P,K,j,Y){Y===!0?s.vertexAttribIPointer(U,O,Z,K,j):s.vertexAttribPointer(U,O,Z,P,K,j)}function b(U,O,Z,P){_();let K=P.attributes,j=Z.getAttributes(),Y=O.defaultAttributeValues;for(let ce in j){let $=j[ce];if($.location>=0){let te=K[ce];if(te===void 0&&(ce==="instanceMatrix"&&U.instanceMatrix&&(te=U.instanceMatrix),ce==="instanceColor"&&U.instanceColor&&(te=U.instanceColor)),te!==void 0){let re=te.normalized,Te=te.itemSize,Ge=t.get(te);if(Ge===void 0)continue;let Q=Ge.buffer,ye=Ge.type,be=Ge.bytesPerElement,se=ye===s.INT||ye===s.UNSIGNED_INT||te.gpuType===el;if(te.isInterleavedBufferAttribute){let oe=te.data,pe=oe.isInterleavedBuffer===!0?oe.stride:oe.itemSize,we=te.offset;if(oe.isInstancedInterleavedBuffer||oe.isInstancedBufferAttribute){for(let Ae=0;Ae<$.locationSize;Ae++)x($.location+Ae,oe.meshPerAttribute);U.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let Ae=0;Ae<$.locationSize;Ae++)g($.location+Ae);s.bindBuffer(s.ARRAY_BUFFER,Q);for(let Ae=0;Ae<$.locationSize;Ae++)T($.location+Ae,Te/$.locationSize,ye,re,pe*be,(we+Te/$.locationSize*Ae)*be,se)}else{if(te.isInstancedBufferAttribute){for(let oe=0;oe<$.locationSize;oe++)x($.location+oe,te.meshPerAttribute);U.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let oe=0;oe<$.locationSize;oe++)g($.location+oe);s.bindBuffer(s.ARRAY_BUFFER,Q);for(let oe=0;oe<$.locationSize;oe++)T($.location+oe,Te/$.locationSize,ye,re,Te*be,Te/$.locationSize*oe*be,se)}}else if(Y!==void 0){let re=Y[ce];if(re!==void 0)switch(re.length){case 2:s.vertexAttrib2fv($.location,re);break;case 3:s.vertexAttrib3fv($.location,re);break;case 4:s.vertexAttrib4fv($.location,re);break;default:s.vertexAttrib1fv($.location,re)}}}}M()}function R(){F();for(let U in i){let O=i[U];for(let Z in O){let P=O[Z];for(let K in P){let j=P[K];for(let Y in j)u(j[Y].object),delete j[Y];delete P[K]}}delete i[U]}}function A(U){if(i[U.id]===void 0)return;let O=i[U.id];for(let Z in O){let P=O[Z];for(let K in P){let j=P[K];for(let Y in j)u(j[Y].object),delete j[Y];delete P[K]}}delete i[U.id]}function y(U){for(let O in i){let Z=i[O];for(let P in Z){let K=Z[P];if(K[U.id]===void 0)continue;let j=K[U.id];for(let Y in j)u(j[Y].object),delete j[Y];delete K[U.id]}}}function E(U){for(let O in i){let Z=i[O],P=U.isInstancedMesh===!0?U.id:0,K=Z[P];if(K!==void 0){for(let j in K){let Y=K[j];for(let ce in Y)u(Y[ce].object),delete Y[ce];delete K[j]}delete Z[P],Object.keys(Z).length===0&&delete i[O]}}}function F(){N(),a=!0,o!==r&&(o=r,h(o.object))}function N(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:l,reset:F,resetDefaultState:N,dispose:R,releaseStatesOfGeometry:A,releaseStatesOfObject:E,releaseStatesOfProgram:y,initAttributes:_,enableAttribute:g,disableUnusedAttributes:M}}function $x(s,t,n){let i;function r(c){i=c}function o(c,h){s.drawArrays(i,c,h),n.update(h,i,1)}function a(c,h,u){u!==0&&(s.drawArraysInstanced(i,c,h,u),n.update(h,i,u))}function l(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let p=0;p<u;p++)f+=h[p];n.update(f,i,1)}this.setMode=r,this.render=o,this.renderInstances=a,this.renderMultiDraw=l}function jx(s,t,n,i){let r;function o(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");r=s.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(y){return!(y!==Fn&&i.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(y){let E=y===Zn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==En&&y!==In&&!E&&i.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function c(y){if(y==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=n.precision!==void 0?n.precision:"highp",u=c(h);u!==h&&(Ne("WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);let d=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&Ne("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&d===!0&&Ne("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),x=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),T=s.getParameter(s.MAX_VARYING_VECTORS),b=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),R=s.getParameter(s.MAX_SAMPLES),A=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:l,precision:h,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:M,maxVaryings:T,maxFragmentUniforms:b,maxSamples:R,samples:A}}function Qx(s){let t=this,n=null,i=0,r=!1,o=!1,a=new Xn,l=new We,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let p=d.length!==0||f||i!==0||r;return r=f,i=d.length,p},this.beginShadows=function(){o=!0,u(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(d,f){n=u(d,f,0)},this.setState=function(d,f,p){let m=d.clippingPlanes,_=d.clipIntersection,g=d.clipShadows,x=s.get(d);if(!r||m===null||m.length===0||o&&!g)o?u(null):h();else{let M=o?0:i,T=M*4,b=x.clippingState||null;c.value=b,b=u(m,f,T,p);for(let R=0;R!==T;++R)b[R]=n[R];x.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function h(){c.value!==n&&(c.value=n,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(d,f,p,m){let _=d!==null?d.length:0,g=null;if(_!==0){if(g=c.value,m!==!0||g===null){let x=p+_*4,M=f.matrixWorldInverse;l.getNormalMatrix(M),(g===null||g.length<x)&&(g=new Float32Array(x));for(let T=0,b=p;T!==_;++T,b+=4)a.copy(d[T]).applyMatrix4(M,l),a.normal.toArray(g,b),g[b+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}var Do=class extends Cn{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new ao(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new vt(5,5,5),o=new li({name:"CubemapFromEquirect",uniforms:Ns(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:rn,blending:As});o.uniforms.tEquirect.value=n;let a=new Fe(r,o),l=n.minFilter;return n.minFilter===Un&&(n.minFilter=Yt),new xr(1,10,this).update(t,a),n.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(t,n=!0,i=!0,r=!0){let o=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(n,i,r);t.setRenderTarget(o)}},Df=256,e_=3,t_=20,ip=256,sp=16,n_=3,i_=new I,s_=new Ee,Tr=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new xr(1,10,null),this._boxMesh=new Fe(new vt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,n=0,i=.1,r=100,o={}){let{size:a=256,position:l=i_}=o,c=this._renderer;this._setSize(a);let h=this._allocateTarget(),u=this._getSourceTarget(!0);n>0&&(u.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,f=c.autoClearColor,p=c.autoClearDepth,m=c.autoClearStencil,_=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(t.background=c.getClearColor(s_));let g=new xr(i,r,u);return g.position.copy(l),g.update(c,t),c.autoClear=d,c.autoClearColor=f,c.autoClearDepth=p,c.autoClearStencil=m,t.background=_,n>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(h,n)),this._applyPMREM(h),h}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Of(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ff(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,n){return n>0?1-Math.sqrt(1-t/n):0}_setSize(t){this._cubeSize=Math.max(Df,Mh(t))}_fromTexture(t,n){t.mapping===Is||t.mapping===vr?this._setSize(t.image.length===0?Df:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=n||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,n=Uf(t,!1,!1),i=Math.log2(t)-e_;for(let r=0;r<=i;r++)n.texture.mipmaps.push({width:t>>r,height:t>>r});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(t=!1){let n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Uf(n,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,n,i){let r=this._boxMesh,o=this._cubeCamera;r.material=i,o.renderTarget=t,o.activeMipmapLevel=n;let a=t.width>>n;t.viewport.set(0,0,a,a),o.update(this._renderer,r),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let n;t.mapping===Is||t.mapping===vr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Of()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ff()),n=this._equirectMaterial),n.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=r_(),this._integrationMaterial=o_());let n=this._cubeSize,i=t.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let o=this._integrationMaterial.uniforms;o.envMap.value=this._sourceTarget.texture,o.sourceLod.value=Math.log2(n/sp);for(let a=0;a<=i;a++){let l=s.lodToRoughness(a,i);if(a>i-n_)o.roughness.value=l,this._renderCube(t,a,this._integrationMaterial);else{let c=l>0?Math.log2(n)+.5*Math.log2(6/(ip*Math.pow(l,4)))+.5:0;r.roughness.value=l,r.lodBias.value=c,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,n){this._blurMaterial===null&&(this._blurMaterial=a_());let i=this._blurMaterial,r=i.uniforms,o=this._sourceTarget;r.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,r.envMap.value=o.texture,this._renderCube(t,0,i),r.envMap.value=t.texture,this._renderCube(o,0,i)}};function Uf(s,t,n){return new Do(s,{minFilter:Un,generateMipmaps:t,type:Zn,colorSpace:gn,depthBuffer:n})}function Uo(s,t,n){return new li({name:s,uniforms:t,vertexShader:Qe.cube_vert,fragmentShader:n,side:rn,blending:As,depthTest:!1,depthWrite:!1})}function r_(){return Uo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ip}u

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
	`)}function o_(){return Uo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:sp}},`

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
	`)}function a_(){return Uo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${t_}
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
	`)}function Ff(){return Uo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Of(){return Uo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function l_(s){let t=new WeakMap,n=new WeakMap,i=null;function r(f,p=!1){return f==null?null:p?a(f):o(f)}function o(f){if(f&&f.isTexture){let p=f.mapping;if(p===$a||p===ja)if(t.has(f)){let m=t.get(f).texture;return l(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let _=new Do(m.height);return _.fromEquirectangularTexture(s,f),t.set(f,_),f.addEventListener("dispose",h),l(_.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,m=p===$a||p===ja,_=p===Is||p===vr;if(m||_){let g=n.get(f),x=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==x)return i===null&&(i=new Tr(s)),g=m?i.fromEquirectangular(f,g):i.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,n.set(f,g),g.texture;if(g!==void 0)return g.texture;{let M=f.image;return m&&M&&M.height>0||_&&M&&c(M)?(i===null&&(i=new Tr(s)),g=m?i.fromEquirectangular(f):i.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,n.set(f,g),f.addEventListener("dispose",u),g.texture):null}}}return f}function l(f,p){return p===$a?f.mapping=Is:p===ja&&(f.mapping=vr),f}function c(f){let p=0,m=6;for(let _=0;_<m;_++)f[_]!==void 0&&p++;return p===m}function h(f){let p=f.target;p.removeEventListener("dispose",h);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function u(f){let p=f.target;p.removeEventListener("dispose",u);let m=n.get(p);m!==void 0&&(n.delete(p),m.dispose())}function d(){t=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:d}}function c_(s){let t={};function n(i){if(t[i]!==void 0)return t[i];let r=s.getExtension(i);return t[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let r=n(i);return r===null&&gs("WebGLRenderer: "+i+" extension not supported."),r}}}function h_(s,t,n,i){let r={},o=new WeakMap,a=new FinalizationRegistry(m=>delete r[m]);function l(m){c(m.target)}function c(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",l),delete r[m.id],a.unregister(m);let _=o.get(m);_&&(t.remove(_),o.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,n.memory.geometries--}function h(m,_){return r[_.id]!==void 0||(_.addEventListener("dispose",l),r[_.id]=new WeakRef(_),a.register(_,_.id,_),n.memory.geometries++),_}function u(m){let _=m.attributes;for(let g in _)t.update(_[g],s.ARRAY_BUFFER)}function d(m){let _=m.index,g=m.attributes.position,x=0;if(g===void 0)return;let M=_!==null?_.array.length:g.array.length/3-1,T=g.count>=65535?to:eo,b=new T(Math.ceil(M/3)*6,1),R=b.array;if(_!==null){let y=_.array;x=_.version;for(let E=0,F=0;E<M;E+=3){let N=y[E+0],U=y[E+1],O=y[E+2];R[F++]=N,R[F++]=U,R[F++]=U,R[F++]=O,R[F++]=O,R[F++]=N}}else{x=g.version;for(let y=0,E=0;y<M;y+=3){let F=y+0,N=y+1,U=y+2;R[E++]=F,R[E++]=N,R[E++]=N,R[E++]=U,R[E++]=U,R[E++]=F}}b.version=x;let A=o.get(m);A&&t.remove(A),o.set(m,b)}function f(m){let _=o.get(m);if(_){let g=m.index;g!==null&&_.version<g.version&&d(m)}else d(m);return o.get(m)}function p(){for(let m in r){let _=r[m].deref();_!==void 0&&c(_)}}return{get:h,update:u,getWireframeAttribute:f,dispose:p}}function u_(s,t,n){let i;function r(d){i=d}let o,a;function l(d){o=d.type,a=d.bytesPerElement}function c(d,f){s.drawElements(i,f,o,d*a),n.update(f,i,1)}function h(d,f,p){p!==0&&(s.drawElementsInstanced(i,f,o,d*a,p),n.update(f,i,p))}function u(d,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,o,d,0,p);let _=0;for(let g=0;g<p;g++)_+=f[g];n.update(_,i,1)}this.setMode=r,this.setIndex=l,this.render=c,this.renderInstances=h,this.renderMultiDraw=u}function d_(s){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,a,l){switch(n.calls++,a){case s.TRIANGLES:n.triangles+=l*(o/3);break;case s.LINES:n.lines+=l*(o/2);break;case s.LINE_STRIP:n.lines+=l*(o-1);break;case s.LINE_LOOP:n.lines+=l*o;break;case s.POINTS:n.points+=l*o;break;default:ke("WebGLInfo: Unknown draw mode:",a);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:r,update:i}}function f_(s,t,n){let i=new WeakMap,r=new pt;function o(a,l,c){let h=a.morphTargetInfluences,u=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,d=u!==void 0?u.length:0,f=i.get(l);if(f===void 0||f.count!==d){let F=function(){y.dispose(),i.delete(l),l.removeEventListener("dispose",F)};f!==void 0&&f.texture.dispose();let p=l.morphAttributes.position!==void 0,m=l.morphAttributes.normal!==void 0,_=l.morphAttributes.color!==void 0,g=l.morphAttributes.position||[],x=l.morphAttributes.normal||[],M=l.morphAttributes.color||[],T=0;p===!0&&(T=1),m===!0&&(T=2),_===!0&&(T=3);let b=l.attributes.position.count*T,R=1;b>t.maxTextureSize&&(R=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let A=new Float32Array(b*R*4*d),y=new jr(A,b,R,d);y.type=In,y.needsUpdate=!0;let E=T*4;for(let N=0;N<d;N++){let U=g[N],O=x[N],Z=M[N],P=b*R*4*N;for(let K=0;K<U.count;K++){let j=K*E;p===!0&&(r.fromBufferAttribute(U,K),A[P+j+0]=r.x,A[P+j+1]=r.y,A[P+j+2]=r.z,A[P+j+3]=0),m===!0&&(r.fromBufferAttribute(O,K),A[P+j+4]=r.x,A[P+j+5]=r.y,A[P+j+6]=r.z,A[P+j+7]=0),_===!0&&(r.fromBufferAttribute(Z,K),A[P+j+8]=r.x,A[P+j+9]=r.y,A[P+j+10]=r.z,A[P+j+11]=Z.itemSize===4?r.w:1)}}f={count:d,texture:y,size:new ze(b,R)},i.set(l,f),l.addEventListener("dispose",F)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,n);else{let p=0;for(let _=0;_<h.length;_++)p+=h[_];let m=l.morphTargetsRelative?1:1-p;c.getUniforms().setValue(s,"morphTargetBaseInfluence",m),c.getUniforms().setValue(s,"morphTargetInfluences",h)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,n),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:o}}function p_(s,t,n,i,r){let o=new WeakMap;function a(h){let u=r.render.frame,d=h.geometry,f=t.get(h,d);if(o.get(f)!==u&&(t.update(f),o.set(f,u)),h.isInstancedMesh&&(h.hasEventListener("dispose",c)===!1&&h.addEventListener("dispose",c),o.get(h)!==u&&(n.update(h.instanceMatrix,s.ARRAY_BUFFER),h.instanceColor!==null&&n.update(h.instanceColor,s.ARRAY_BUFFER),o.set(h,u))),h.isSkinnedMesh){let p=h.skeleton;o.get(p)!==u&&(p.update(),o.set(p,u))}return f}function l(){o=new WeakMap}function c(h){let u=h.target;u.removeEventListener("dispose",c),i.releaseStatesOfObject(u),n.remove(u.instanceMatrix),u.instanceColor!==null&&n.remove(u.instanceColor)}return{update:a,dispose:l}}var m_={[eh]:"LINEAR_TONE_MAPPING",[th]:"REINHARD_TONE_MAPPING",[nh]:"CINEON_TONE_MAPPING",[So]:"ACES_FILMIC_TONE_MAPPING",[sh]:"AGX_TONE_MAPPING",[rh]:"NEUTRAL_TONE_MAPPING",[ih]:"CUSTOM_TONE_MAPPING"};function g_(s,t,n,i,r,o){let a=new Cn(t,n,{type:s,depthBuffer:r,stencilBuffer:o,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,c=null,h=null,u=new Tt;u.setAttribute("position",new ut([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ut([0,2,0,0,2,0],2));let d=new Ba({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Fe(u,d),p=new ws(-1,1,1,-1,0,1),m=null,_=null,g=!1,x,M=null,T=[],b=!1;this.setSize=function(R,A){a.setSize(R,A),l!==null&&l.setSize(R,A),c!==null&&c.setSize(R,A);for(let y=0;y<T.length;y++){let E=T[y];E.setSize&&E.setSize(R,A)}},this.setEffects=function(R){T=R,b=T.length>0&&T[0].isRenderPass===!0;let A=a.width,y=a.height;T.length>0&&l===null&&(l=new Cn(A,y,{type:Zn,depthBuffer:!1,stencilBuffer:!1}),c=new Cn(A,y,{type:Zn,depthBuffer:!1,stencilBuffer:!1}));let E=r===!0&&T.some(F=>F.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&h===null&&(h=new Pi(A,y),o===!0&&(h.format=Oi,h.type=Ls)),a.dispose(),a.depthTexture=E?h:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let F=0;F<T.length;F++){let N=T[F];N.setSize&&N.setSize(A,y),E&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(h)}},this.begin=function(R,A){if(g||R.toneMapping===di&&T.length===0)return!1;if(M=A,A!==null){let y=A.width,E=A.height;(a.width!==y||a.height!==E)&&this.setSize(y,E)}return b===!1&&R.setRenderTarget(a),x=R.toneMapping,R.toneMapping=di,!0},this.hasRenderPass=function(){return b},this.end=function(R,A){R.toneMapping=x,g=!0;let y=a,E=l;for(let F=0;F<T.length;F++){let N=T[F];N.enabled!==!1&&(N.render(R,E,y,A),N.needsSwap!==!1&&(y=E,E=E===l?c:l))}if(m!==R.outputColorSpace||_!==R.toneMapping){m=R.outputColorSpace,_=R.toneMapping,d.defines={},et.getTransfer(m)===ht&&(d.defines.SRGB_TRANSFER="");let F=m_[_];F&&(d.defines[F]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=y.texture,R.setRenderTarget(M),R.render(f,p),M=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var rp=new Kt,op=new Pi(1,1),ap=new lo(1),lp=new jr,cp=new Da,hp=new ao,Bf=[],zf=[],Hf=new Float32Array(16),kf=new Float32Array(9),Gf=new Float32Array(4);function wr(s,t,n){let i=s[0];if(i<=0||i>0)return s;let r=t*n,o=Bf[r];if(o===void 0&&(o=new Float32Array(r),Bf[r]=o),t!==0){i.toArray(o,0);for(let a=1,l=0;a!==t;++a)l+=n,s[a].toArray(o,l)}return o}function Jt(s,t){if(s.length!==t.length)return!1;for(let n=0,i=s.length;n<i;n++)if(s[n]!==t[n])return!1;return!0}function $t(s,t){for(let n=0,i=t.length;n<i;n++)s[n]=t[n]}function Vl(s,t){let n=zf[t];n===void 0&&(n=new Int32Array(t),zf[t]=n);for(let i=0;i!==t;++i)n[i]=s.allocateTextureUnit();return n}function x_(s,t){let n=this.cache;n[0]!==t&&(s.uniform1f(this.addr,t),n[0]=t)}function __(s,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Jt(n,t))return;s.uniform2fv(this.addr,t),$t(n,t)}}function y_(s,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Jt(n,t))return;s.uniform3fv(this.addr,t),$t(n,t)}}function v_(s,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Jt(n,t))return;s.uniform4fv(this.addr,t),$t(n,t)}}function M_(s,t){let n=this.cache,i=t.elements;if(i===void 0){if(Jt(n,t))return;s.uniformMatrix2fv(this.addr,!1,t),$t(n,t)}else{if(Jt(n,i))return;Gf.set(i),s.uniformMatrix2fv(this.addr,!1,Gf),$t(n,i)}}function S_(s,t){let n=this.cache,i=t.elements;if(i===void 0){if(Jt(n,t))return;s.uniformMatrix3fv(this.addr,!1,t),$t(n,t)}else{if(Jt(n,i))return;kf.set(i),s.uniformMatrix3fv(this.addr,!1,kf),$t(n,i)}}function b_(s,t){let n=this.cache,i=t.elements;if(i===void 0){if(Jt(n,t))return;s.uniformMatrix4fv(this.addr,!1,t),$t(n,t)}else{if(Jt(n,i))return;Hf.set(i),s.uniformMatrix4fv(this.addr,!1,Hf),$t(n,i)}}function E_(s,t){let n=this.cache;n[0]!==t&&(s.uniform1i(this.addr,t),n[0]=t)}function T_(s,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Jt(n,t))return;s.uniform2iv(this.addr,t),$t(n,t)}}function w_(s,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Jt(n,t))return;s.uniform3iv(this.addr,t),$t(n,t)}}function A_(s,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Jt(n,t))return;s.uniform4iv(this.addr,t),$t(n,t)}}function R_(s,t){let n=this.cache;n[0]!==t&&(s.uniform1ui(this.addr,t),n[0]=t)}function C_(s,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Jt(n,t))return;s.uniform2uiv(this.addr,t),$t(n,t)}}function I_(s,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Jt(n,t))return;s.uniform3uiv(this.addr,t),$t(n,t)}}function P_(s,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Jt(n,t))return;s.uniform4uiv(this.addr,t),$t(n,t)}}function Wl(s){return s.version===0&&(s.compareFunction=gh,s.needsUpdate=!0),s}function L_(s,t,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(s.uniform1i(this.addr,r),i[0]=r);let o;this.type===s.SAMPLER_2D_SHADOW?o=Wl(op):o=rp,n.setTexture2D(t||o,r)}function N_(s,t,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(s.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(t||cp,r)}function D_(s,t,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(s.uniform1i(this.addr,r),i[0]=r);let o;this.type===s.SAMPLER_CUBE_SHADOW?o=Wl(ap):o=hp,n.setTextureCube(t||o,r)}function U_(s,t,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(s.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(t||lp,r)}function F_(s){switch(s){case 5126:return x_;case 35664:return __;case 35665:return y_;case 35666:return v_;case 35674:return M_;case 35675:return S_;case 35676:return b_;case 5124:case 35670:return E_;case 35667:case 35671:return T_;case 35668:case 35672:return w_;case 35669:case 35673:return A_;case 5125:return R_;case 36294:return C_;case 36295:return I_;case 36296:return P_;case 35678:case 36198:case 36298:case 36306:case 35682:return L_;case 35679:case 36299:case 36307:return N_;case 35680:case 36300:case 36308:case 36293:return D_;case 36289:case 36303:case 36311:case 36292:return U_}}function O_(s,t){s.uniform1fv(this.addr,t)}function B_(s,t){let n=wr(t,this.size,2);s.uniform2fv(this.addr,n)}function z_(s,t){let n=wr(t,this.size,3);s.uniform3fv(this.addr,n)}function H_(s,t){let n=wr(t,this.size,4);s.uniform4fv(this.addr,n)}function k_(s,t){let n=wr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,n)}function G_(s,t){let n=wr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,n)}function V_(s,t){let n=wr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,n)}function W_(s,t){s.uniform1iv(this.addr,t)}function X_(s,t){s.uniform2iv(this.addr,t)}function q_(s,t){s.uniform3iv(this.addr,t)}function Y_(s,t){s.uniform4iv(this.addr,t)}function K_(s,t){s.uniform1uiv(this.addr,t)}function Z_(s,t){s.uniform2uiv(this.addr,t)}function J_(s,t){s.uniform3uiv(this.addr,t)}function $_(s,t){s.uniform4uiv(this.addr,t)}function j_(s,t,n){let i=this.cache,r=t.length,o=Vl(n,r);Jt(i,o)||(s.uniform1iv(this.addr,o),$t(i,o));let a;this.type===s.SAMPLER_2D_SHADOW?a=Wl(op):a=rp;for(let l=0;l!==r;++l)n.setTexture2D(t[l]||a,o[l])}function Q_(s,t,n){let i=this.cache,r=t.length,o=Vl(n,r);Jt(i,o)||(s.uniform1iv(this.addr,o),$t(i,o));for(let a=0;a!==r;++a)n.setTexture3D(t[a]||cp,o[a])}function ey(s,t,n){let i=this.cache,r=t.length,o=Vl(n,r);Jt(i,o)||(s.uniform1iv(this.addr,o),$t(i,o));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Wl(ap):a=hp;for(let l=0;l!==r;++l)n.setTextureCube(t[l]||a,o[l])}function ty(s,t,n){let i=this.cache,r=t.length,o=Vl(n,r);Jt(i,o)||(s.uniform1iv(this.addr,o),$t(i,o));for(let a=0;a!==r;++a)n.setTexture2DArray(t[a]||lp,o[a])}function ny(s){switch(s){case 5126:return O_;case 35664:return B_;case 35665:return z_;case 35666:return H_;case 35674:return k_;case 35675:return G_;case 35676:return V_;case 5124:case 35670:return W_;case 35667:case 35671:return X_;case 35668:case 35672:return q_;case 35669:case 35673:return Y_;case 5125:return K_;case 36294:return Z_;case 36295:return J_;case 36296:return $_;case 35678:case 36198:case 36298:case 36306:case 35682:return j_;case 35679:case 36299:case 36307:return Q_;case 35680:case 36300:case 36308:case 36293:return ey;case 36289:case 36303:case 36311:case 36292:return ty}}var Ih=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=F_(n.type)}},Ph=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=ny(n.type)}},Lh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){let r=this.seq;for(let o=0,a=r.length;o!==a;++o){let l=r[o];l.setValue(t,n[l.id],i)}}},Rh=/(\w+)(\])?(\[|\.)?/g;function Vf(s,t){s.seq.push(t),s.map[t.id]=t}function iy(s,t,n){let i=s.name,r=i.length;for(Rh.lastIndex=0;;){let o=Rh.exec(i),a=Rh.lastIndex,l=o[1],c=o[2]==="]",h=o[3];if(c&&(l=l|0),h===void 0||h==="["&&a+2===r){Vf(n,h===void 0?new Ih(l,s,t):new Ph(l,s,t));break}else{let d=n.map[l];d===void 0&&(d=new Lh(l),Vf(n,d)),n=d}}}var Er=class{constructor(t,n){this.seq=[],this.map={};let i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let l=t.getActiveUniform(n,a),c=t.getUniformLocation(n,l.name);iy(l,c,this)}let r=[],o=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(a):o.push(a);r.length>0&&(this.seq=r.concat(o))}setValue(t,n,i,r){let o=this.map[n];o!==void 0&&o.setValue(t,i,r)}setOptional(t,n,i){let r=n[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,n,i,r){for(let o=0,a=n.length;o!==a;++o){let l=n[o],c=i[l.id];c.needsUpdate!==!1&&l.setValue(t,c.value,r)}}static seqWithValue(t,n){let i=[];for(let r=0,o=t.length;r!==o;++r){let a=t[r];a.id in n&&i.push(a)}return i}};function Wf(s,t,n){let i=s.createShader(t);return s.shaderSource(i,n),s.compileShader(i),i}var sy=37297,ry=0;function oy(s,t){let n=s.split(`
`),i=[],r=Math.max(t-6,0),o=Math.min(t+6,n.length);for(let a=r;a<o;a++){let l=a+1;i.push(`${l===t?">":" "} ${l}: ${n[a]}`)}return i.join(`
`)}var Xf=new We;function ay(s){et._getMatrix(Xf,et.workingColorSpace,s);let t=`mat3( ${Xf.elements.map(n=>n.toFixed(4))} )`;switch(et.getTransfer(s)){case Jr:return[t,"LinearTransferOETF"];case ht:return[t,"sRGBTransferOETF"];default:return Ne("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function qf(s,t,n){let i=s.getShaderParameter(t,s.COMPILE_STATUS),o=(s.getShaderInfoLog(t)||"").trim();if(i&&o==="")return"";let a=/ERROR: 0:(\d+)/.exec(o);if(a){let l=parseInt(a[1]);return n.toUpperCase()+`

`+o+`

`+oy(s.getShaderSource(t),l)}else return o}function ly(s,t){let n=ay(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var cy={[eh]:"Linear",[th]:"Reinhard",[nh]:"Cineon",[So]:"ACESFilmic",[sh]:"AgX",[rh]:"Neutral",[ih]:"Custom"};function hy(s,t){let n=cy[t];return n===void 0?(Ne("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var kl=new I;function uy(){et.getLuminanceCoefficients(kl);let s=kl.x.toFixed(4),t=kl.y.toFixed(4),n=kl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dy(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(No).join(`
`)}function fy(s){let t=[];for(let n in s){let i=s[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function py(s,t){let n={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let o=s.getActiveAttrib(t,r),a=o.name,l=1;o.type===s.FLOAT_MAT2&&(l=2),o.type===s.FLOAT_MAT3&&(l=3),o.type===s.FLOAT_MAT4&&(l=4),n[a]={type:o.type,location:s.getAttribLocation(t,a),locationSize:l}}return n}function No(s){return s!==""}function Yf(s,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Kf(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var my=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nh(s){return s.replace(my,gy)}function gy(s,t){let n=Qe[t];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Nh(n)}var xy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zf(s){return s.replace(xy,_y)}function _y(s,t,n,i){let r="";for(let o=parseInt(t);o<parseInt(n);o++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return r}function Jf(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var yy={[Mo]:"SHADOWMAP_TYPE_PCF",[_r]:"SHADOWMAP_TYPE_VSM"};function vy(s){return yy[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var My={[vr]:"ENVMAP_MODE_REFRACTION"};function Sy(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":My[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var by={[Ja]:"ENVMAP_BLENDING_MULTIPLY",[df]:"ENVMAP_BLENDING_MIX",[ff]:"ENVMAP_BLENDING_ADD"};function Ey(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":by[s.combine]||"ENVMAP_BLENDING_NONE"}function Ty(s,t,n,i){let r=s.getContext(),o=n.defines,a=n.vertexShader,l=n.fragmentShader,c=vy(n),h=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Sy(n),d=Ey(n),f=dy(n),p=fy(o),m=r.createProgram(),_,g,x=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(_=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(No).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(No).join(`
`),g.length>0&&(g+=`
`)):(_=[Jf(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(No).join(`
`),g=[Jf(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.envMap?"#define "+u:"",n.envMap?"#define "+d:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==di?"#define TONE_MAPPING":"",n.toneMapping!==di?Qe.tonemapping_pars_fragment:"",n.toneMapping!==di?hy("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,ly("linearToOutputTexel",n.outputColorSpace),uy(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(No).join(`
`)),a=Nh(a),a=Yf(a,n),a=Kf(a,n),l=Nh(l),l=Yf(l,n),l=Kf(l,n),a=Zf(a),l=Zf(l),n.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",n.glslVersion===yh?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===yh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let M=x+_+a,T=x+g+l,b=Wf(r,r.VERTEX_SHADER,M),R=Wf(r,r.FRAGMENT_SHADER,T);r.attachShader(m,b),r.attachShader(m,R),n.index0AttributeName!==void 0?r.bindAttribLocation(m,0,n.index0AttributeName):n.hasPositionAttribute===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function A(N){if(s.debug.checkShaderErrors){let U=r.getProgramInfoLog(m)||"",O=r.getShaderInfoLog(b)||"",Z=r.getShaderInfoLog(R)||"",P=U.trim(),K=O.trim(),j=Z.trim(),Y=!0,ce=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(Y=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(r,m,b,R);else{let $=qf(r,b,"vertex"),te=qf(r,R,"fragment");ke("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+P+`
`+$+`
`+te)}else P!==""?Ne("WebGLProgram: Program Info Log:",P):(K===""||j==="")&&(ce=!1);ce&&(N.diagnostics={runnable:Y,programLog:P,vertexShader:{log:K,prefix:_},fragmentShader:{log:j,prefix:g}})}r.deleteShader(b),r.deleteShader(R),y=new Er(r,m),E=py(r,m)}let y;this.getUniforms=function(){return y===void 0&&A(this),y};let E;this.getAttributes=function(){return E===void 0&&A(this),E};let F=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=r.getProgramParameter(m,sy)),F},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=ry++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=R,this}var wy=0,Dh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,n,i){let r=this._getShaderCacheForMaterial(t);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(t){let n=this.materialCache.get(t);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){let n=this.shaderCache,i=n.get(t);return i===void 0&&(i=new Uh(t),n.set(t,i)),i}},Uh=class{constructor(t){this.id=wy++,this.code=t,this.usedTimes=0}};function Ay(s){return s===ns||s===Ao||s===Ro}function Ry(s,t,n,i,r,o){let a=new lr,l=new Dh,c=new Set,h=[],u=new Map,d=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,E,F,N,U,O){let Z=N.fog,P=U.geometry,K=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?N.environment:null,j=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,Y=t.get(y.envMap||K,j),ce=f[y.type],$=i.precision;y.precision!==null&&($=i.getMaxPrecision(y.precision),$!==y.precision&&Ne("WebGLProgram.getParameters:",y.precision,"not supported, using",$,"instead."));let te=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,re=te!==void 0?te.length:0,Te=0;P.morphAttributes.position!==void 0&&(Te=1),P.morphAttributes.normal!==void 0&&(Te=2),P.morphAttributes.color!==void 0&&(Te=3);let Ge,Q,ye,be;if(ce){let ve=mi[ce];Ge=ve.vertexShader,Q=ve.fragmentShader}else{Ge=y.vertexShader,Q=y.fragmentShader;let ve=l.getVertexShaderStage(y),ft=l.getFragmentShaderStage(y);l.update(y,ve,ft),ye=ve.id,be=ft.id}let se=s.getRenderTarget(),oe=s.state.buffers.depth.getReversed(),pe=U.isInstancedMesh===!0,we=U.isBatchedMesh===!0,Ae=!!y.map,Ze=!!y.matcap,Ye=!!Y,Xe=Ye&&Y.isPMREMTexture===!0,Ke=!!y.aoMap,dt=!!y.lightMap,At=!!y.bumpMap&&y.wireframe===!1,ne=!!y.normalMap,St=!!y.displacementMap,$e=!!y.emissiveMap,It=!!y.metalnessMap,Ft=!!y.roughnessMap,zt=y.anisotropy>0,L=y.clearcoat>0,it=y.diffuseRoughness>0,gt=y.dispersion>0,at=y.retroreflectivity>0,me=y.iridescence>0,Vt=y.sheen>0,Be=y.transmission>0,Ve=zt&&!!y.anisotropyMap,w=L&&!!y.clearcoatMap,v=L&&!!y.clearcoatNormalMap,B=L&&!!y.clearcoatRoughnessMap,ae=it&&!!y.diffuseRoughnessMap,ee=me&&!!y.iridescenceMap,ge=me&&!!y.iridescenceThicknessMap,ie=Vt&&!!y.sheenColorMap,G=Vt&&!!y.sheenRoughnessMap,X=!!y.specularMap,le=!!y.specularColorMap,C=!!y.specularIntensityMap,J=Be&&!!y.transmissionMap,W=Be&&!!y.thicknessMap,he=!!y.gradientMap,de=!!y.alphaMap,fe=y.alphaTest>0,Pe=!!y.alphaHash,je=!!y.extensions,ue=di;y.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(ue=s.toneMapping);let Ue=Xe?Y.isCompressedCubeTexture?Y.image[0].mipmaps:Y.mipmaps:null,Je={shaderID:ce,shaderType:y.type,shaderName:y.name,vertexShader:Ge,fragmentShader:Q,defines:y.defines,customVertexShaderID:ye,customFragmentShaderID:be,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:$,batching:we,batchingColor:we&&U._colorsTexture!==null,instancing:pe,instancingColor:pe&&U.instanceColor!==null,instancingMorph:pe&&U.morphTexture!==null,outputColorSpace:se===null?s.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:et.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Ae,matcap:Ze,envMap:Ye,envMapMode:Ye&&Y.mapping,envMapPMREM:Xe,envMapMaxLod:Xe?Ue.length-1:null,envMapSize:Xe?Ue[0].width:null,aoMap:Ke,lightMap:dt,bumpMap:At,normalMap:ne,displacementMap:St,emissiveMap:$e,normalMapObjectSpace:ne&&y.normalMapType===yf,normalMapTangentSpace:ne&&y.normalMapType===Po,packedNormalMap:ne&&y.normalMapType===Po&&Ay(y.normalMap.format),metalnessMap:It,roughnessMap:Ft,anisotropy:zt,anisotropyMap:Ve,clearcoat:L,clearcoatMap:w,clearcoatNormalMap:v,clearcoatRoughnessMap:B,diffuseRoughness:it,diffuseRoughnessMap:ae,dispersion:gt,retroreflection:at,iridescence:me,iridescenceMap:ee,iridescenceThicknessMap:ge,sheen:Vt,sheenColorMap:ie,sheenRoughnessMap:G,specularMap:X,specularColorMap:le,specularIntensityMap:C,transmission:Be,transmissionMap:J,thicknessMap:W,gradientMap:he,opaque:y.transparent===!1&&y.blending===yr&&y.alphaToCoverage===!1,alphaMap:de,alphaTest:fe,alphaHash:Pe,combine:y.combine,mapUv:Ae&&p(y.map.channel),aoMapUv:Ke&&p(y.aoMap.channel),lightMapUv:dt&&p(y.lightMap.channel),bumpMapUv:At&&p(y.bumpMap.channel),normalMapUv:ne&&p(y.normalMap.channel),displacementMapUv:St&&p(y.displacementMap.channel),emissiveMapUv:$e&&p(y.emissiveMap.channel),metalnessMapUv:It&&p(y.metalnessMap.channel),roughnessMapUv:Ft&&p(y.roughnessMap.channel),anisotropyMapUv:Ve&&p(y.anisotropyMap.channel),clearcoatMapUv:w&&p(y.clearcoatMap.channel),clearcoatNormalMapUv:v&&p(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&p(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&p(y.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&p(y.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&p(y.iridescenceThicknessMap.channel),sheenColorMapUv:ie&&p(y.sheenColorMap.channel),sheenRoughnessMapUv:G&&p(y.sheenRoughnessMap.channel),specularMapUv:X&&p(y.specularMap.channel),specularColorMapUv:le&&p(y.specularColorMap.channel),specularIntensityMapUv:C&&p(y.specularIntensityMap.channel),transmissionMapUv:J&&p(y.transmissionMap.channel),thicknessMapUv:W&&p(y.thicknessMap.channel),alphaMapUv:de&&p(y.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(ne||zt),vertexNormals:!!P.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!P.attributes.uv&&(Ae||de),fog:!!Z,useFog:y.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||P.attributes.normal===void 0&&ne===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:oe,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:Te,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:O.filter(ve=>ve.texture!==null).length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&F.length>0,shadowMapType:s.shadowMap.type,toneMapping:ue,decodeVideoTexture:Ae&&y.map.isVideoTexture===!0&&et.getTransfer(y.map.colorSpace)===ht,decodeVideoTextureEmissive:$e&&y.emissiveMap.isVideoTexture===!0&&et.getTransfer(y.emissiveMap.colorSpace)===ht,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Zt,flipSided:y.side===rn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:je&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(je&&y.extensions.multiDraw===!0||we)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Je.vertexUv1s=c.has(1),Je.vertexUv2s=c.has(2),Je.vertexUv3s=c.has(3),c.clear(),Je}function _(y){let E=[];if(y.shaderID?E.push(y.shaderID):(E.push(y.customVertexShaderID),E.push(y.customFragmentShaderID)),y.defines!==void 0)for(let F in y.defines)E.push(F),E.push(y.defines[F]);return y.isRawShaderMaterial===!1&&(g(E,y),x(E,y),E.push(s.outputColorSpace)),E.push(y.customProgramCacheKey),E.join()}function g(y,E){y.push(E.precision),y.push(E.outputColorSpace),y.push(E.envMapMode),y.push(E.envMapPMREM),y.push(E.envMapMaxLod),y.push(E.envMapSize),y.push(E.mapUv),y.push(E.alphaMapUv),y.push(E.lightMapUv),y.push(E.aoMapUv),y.push(E.bumpMapUv),y.push(E.normalMapUv),y.push(E.displacementMapUv),y.push(E.emissiveMapUv),y.push(E.metalnessMapUv),y.push(E.roughnessMapUv),y.push(E.anisotropyMapUv),y.push(E.clearcoatMapUv),y.push(E.clearcoatNormalMapUv),y.push(E.clearcoatRoughnessMapUv),y.push(E.diffuseRoughnessMapUv),y.push(E.iridescenceMapUv),y.push(E.iridescenceThicknessMapUv),y.push(E.sheenColorMapUv),y.push(E.sheenRoughnessMapUv),y.push(E.specularMapUv),y.push(E.specularColorMapUv),y.push(E.specularIntensityMapUv),y.push(E.transmissionMapUv),y.push(E.thicknessMapUv),y.push(E.combine),y.push(E.fogExp2),y.push(E.sizeAttenuation),y.push(E.morphTargetsCount),y.push(E.numSunLights),y.push(E.numDirLights),y.push(E.numPointLights),y.push(E.numSpotLights),y.push(E.numSpotLightMaps),y.push(E.numHemiLights),y.push(E.numRectAreaLights),y.push(E.numSunLightShadows),y.push(E.numDirLightShadows),y.push(E.numPointLightShadows),y.push(E.numSpotLightShadows),y.push(E.numSpotLightShadowsWithMaps),y.push(E.numLightProbes),y.push(E.numLightProbeGrids),y.push(E.shadowMapType),y.push(E.toneMapping),y.push(E.numClippingPlanes),y.push(E.numClipIntersection),y.push(E.depthPacking)}function x(y,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function M(y){let E=f[y.type],F;if(E){let N=mi[E];F=Pf.clone(N.uniforms)}else F=y.uniforms;return F}function T(y,E){let F=u.get(E);return F!==void 0?++F.usedTimes:(F=new Ty(s,E,y,r),h.push(F),u.set(E,F)),F}function b(y){if(--y.usedTimes===0){let E=h.indexOf(y);h[E]=h[h.length-1],h.pop(),u.delete(y.cacheKey),y.destroy()}}function R(y){l.remove(y)}function A(){l.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:M,acquireProgram:T,releaseProgram:b,releaseShaderCache:R,programs:h,dispose:A}}function Cy(){let s=new WeakMap;function t(a){return s.has(a)}function n(a){let l=s.get(a);return l===void 0&&(l={},s.set(a,l)),l}function i(a){s.delete(a)}function r(a,l,c){s.get(a)[l]=c}function o(){s=new WeakMap}return{has:t,get:n,remove:i,update:r,dispose:o}}function Iy(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function $f(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function jf(){let s=[],t=0,n=[],i=[],r=[];function o(){t=0,n.length=0,i.length=0,r.length=0}function a(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function l(f,p,m,_,g,x){let M=s[t];return M===void 0?(M={id:f.id,object:f,geometry:p,material:m,materialVariant:a(f),groupOrder:_,renderOrder:f.renderOrder,z:g,group:x},s[t]=M):(M.id=f.id,M.object=f,M.geometry=p,M.material=m,M.materialVariant=a(f),M.groupOrder=_,M.renderOrder=f.renderOrder,M.z=g,M.group=x),t++,M}function c(f,p,m,_,g,x,M){M.reversedDepth===!0&&(g=-g);let T=l(f,p,m,_,g,x);m.transmission>0?i.push(T):m.transparent===!0?r.push(T):n.push(T)}function h(f,p,m,_,g,x){let M=l(f,p,m,_,g,x);m.transmission>0?i.unshift(M):m.transparent===!0?r.unshift(M):n.unshift(M)}function u(f,p){n.length>1&&n.sort(f||Iy),i.length>1&&i.sort(p||$f),r.length>1&&r.sort(p||$f)}function d(){for(let f=t,p=s.length;f<p;f++){let m=s[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:n,transmissive:i,transparent:r,init:o,push:c,unshift:h,finish:d,sort:u}}function Py(){let s=new WeakMap;function t(i,r){let o=s.get(i),a;return o===void 0?(a=new jf,s.set(i,[a])):r>=o.length?(a=new jf,o.push(a)):a=o[r],a}function n(){s=new WeakMap}return{get:t,dispose:n}}function Ly(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new I,color:new Ee};break;case"SpotLight":n={position:new I,direction:new I,color:new Ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new I,color:new Ee,distance:0,decay:0};break;case"HemisphereLight":n={direction:new I,skyColor:new Ee,groundColor:new Ee};break;case"RectAreaLight":n={color:new Ee,position:new I,halfWidth:new I,halfHeight:new I};break}return s[t.id]=n,n}}}function Ny(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=n,n}}}var Dy=0;function Uy(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Fy(s){let t=new Ly,n=Ny(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new I);let r=new I,o=new He,a=new He;function l(h){let u=0,d=0,f=0;for(let O=0;O<9;O++)i.probe[O].set(0,0,0);let p=0,m=0,_=0,g=0,x=0,M=0,T=0,b=0,R=0,A=0,y=0,E=0,F=0,N=0;h.sort(Uy);for(let O=0,Z=h.length;O<Z;O++){let P=h[O],K=P.color,j=P.intensity,Y=P.distance,ce=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===ns?ce=P.shadow.map.texture:ce=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=K.r*j,d+=K.g*j,f+=K.b*j;else if(P.isLightProbe){for(let $=0;$<9;$++)i.probe[$].addScaledVector(P.sh.coefficients[$],j);N++}else if(P.isSunLight){let $=t.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let te=P.shadow,re=n.get(P);re.shadowIntensity=te.intensity,re.shadowBias=te.bias,re.shadowNormalBias=te.normalBias,re.shadowRadius=te.radius,re.shadowMapSize.copy(te.mapSize).multiply(te.getFrameExtents()),i.sunShadow[m]=re,i.sunShadowMap[m]=ce;let Te=te.getViewportCount();for(let Ge=0;Ge<Te;Ge++)i.sunShadowMatrix[_+Ge]=te.getMatrix(Ge),i.sunShadowCascade[_+Ge]=te._cascadeData[Ge];_+=Te,m++}i.sun[p]=$,p++}else if(P.isDirectionalLight){let $=t.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let te=P.shadow,re=n.get(P);re.shadowIntensity=te.intensity,re.shadowBias=te.bias,re.shadowNormalBias=te.normalBias,re.shadowRadius=te.radius,re.shadowMapSize=te.mapSize,i.directionalShadow[g]=re,i.directionalShadowMap[g]=ce,i.directionalShadowMatrix[g]=P.shadow.matrix,R++}i.directional[g]=$,g++}else if(P.isSpotLight){let $=t.get(P);$.position.setFromMatrixPosition(P.matrixWorld),$.color.copy(K).multiplyScalar(j),$.distance=Y,$.coneCos=Math.cos(P.angle),$.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),$.decay=P.decay,i.spot[M]=$;let te=P.shadow;if(P.map&&(i.spotLightMap[E]=P.map,E++,te.updateMatrices(P),P.castShadow&&F++),i.spotLightMatrix[M]=te.matrix,P.castShadow){let re=n.get(P);re.shadowIntensity=te.intensity,re.shadowBias=te.bias,re.shadowNormalBias=te.normalBias,re.shadowRadius=te.radius,re.shadowMapSize=te.mapSize,i.spotShadow[M]=re,i.spotShadowMap[M]=ce,y++}M++}else if(P.isRectAreaLight){let $=t.get(P);$.color.copy(K).multiplyScalar(j),$.halfWidth.set(P.width*.5,0,0),$.halfHeight.set(0,P.height*.5,0),i.rectArea[T]=$,T++}else if(P.isPointLight){let $=t.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),$.distance=P.distance,$.decay=P.decay,P.castShadow){let te=P.shadow,re=n.get(P);re.shadowIntensity=te.intensity,re.shadowBias=te.bias,re.shadowNormalBias=te.normalBias,re.shadowRadius=te.radius,re.shadowMapSize=te.mapSize,re.shadowCameraNear=te.camera.near,re.shadowCameraFar=te.camera.far,i.pointShadow[x]=re,i.pointShadowMap[x]=ce,i.pointShadowMatrix[x]=P.shadow.matrix,A++}i.point[x]=$,x++}else if(P.isHemisphereLight){let $=t.get(P);$.skyColor.copy(P.color).multiplyScalar(j),$.groundColor.copy(P.groundColor).multiplyScalar(j),i.hemi[b]=$,b++}}T>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Me.LTC_FLOAT_1,i.rectAreaLTC2=Me.LTC_FLOAT_2):(i.rectAreaLTC1=Me.LTC_HALF_1,i.rectAreaLTC2=Me.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=f;let U=i.hash;(U.sunLength!==p||U.directionalLength!==g||U.pointLength!==x||U.spotLength!==M||U.rectAreaLength!==T||U.hemiLength!==b||U.numSunShadows!==m||U.numDirectionalShadows!==R||U.numPointShadows!==A||U.numSpotShadows!==y||U.numSpotMaps!==E||U.numLightProbes!==N)&&(i.sun.length=p,i.directional.length=g,i.spot.length=M,i.rectArea.length=T,i.point.length=x,i.hemi.length=b,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+E-F,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=F,i.numLightProbes=N,U.sunLength=p,U.directionalLength=g,U.pointLength=x,U.spotLength=M,U.rectAreaLength=T,U.hemiLength=b,U.numSunShadows=m,U.numDirectionalShadows=R,U.numPointShadows=A,U.numSpotShadows=y,U.numSpotMaps=E,U.numLightProbes=N,i.version=Dy++)}function c(h,u){let d=0,f=0,p=0,m=0,_=0,g=0,x=u.matrixWorldInverse;for(let M=0,T=h.length;M<T;M++){let b=h[M];if(b.isSunLight){let R=i.sun[d];R.direction.setFromMatrixPosition(b.matrixWorld),R.direction.transformDirection(x),d++}else if(b.isDirectionalLight){let R=i.directional[f];R.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(x),f++}else if(b.isSpotLight){let R=i.spot[m];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(x),R.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(x),m++}else if(b.isRectAreaLight){let R=i.rectArea[_];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(x),a.identity(),o.copy(b.matrixWorld),o.premultiply(x),a.extractRotation(o),R.halfWidth.set(b.width*.5,0,0),R.halfHeight.set(0,b.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),_++}else if(b.isPointLight){let R=i.point[p];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(x),p++}else if(b.isHemisphereLight){let R=i.hemi[g];R.direction.setFromMatrixPosition(b.matrixWorld),R.direction.transformDirection(x),g++}}}return{setup:l,setupView:c,state:i}}function Qf(s){let t=new Fy(s),n=[],i=[],r=[];function o(d){u.camera=d,n.length=0,i.length=0,r.length=0}function a(d){d.isLightProbeGrid?r.push(d):n.push(d)}function l(d){i.push(d)}function c(){t.setup(n),r.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function h(d){t.setupView(n,d)}let u={lightsArray:n,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:u,setupLights:c,setupLightsView:h,pushLight:a,pushShadow:l}}function Oy(s){let t=new WeakMap;function n(r,o=0){let a=t.get(r),l;return a===void 0?(l=new Qf(s),t.set(r,[l])):o>=a.length?(l=new Qf(s),a.push(l)):l=a[o],l}function i(){t=new WeakMap}return{get:n,dispose:i}}var By=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zy=`uniform sampler2D shadow_pass;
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
}`,Hy=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],ky=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],ep=new He,Lo=new I,Ch=new I;function Gy(s,t,n){let i=new $i,r=new ze,o=new ze,a=new pt,l=new za,c=new Ha,h={},u=n.maxTextureSize,d={[ui]:rn,[rn]:ui,[Zt]:Zt},f=new li({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ze},radius:{value:4}},vertexShader:By,fragmentShader:zy}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new Tt;m.setAttribute("position",new Ht(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Fe(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mo;let x=this.type;this.render=function(A,y,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;this.type===qd&&(Ne("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Mo);let F=s.getRenderTarget(),N=s.getActiveCubeFace(),U=s.getActiveMipmapLevel(),O=s.state;O.setBlending(As),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let Z=x!==this.type;Z&&y.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(K=>K.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,K=A.length;P<K;P++){let j=A[P],Y=j.shadow;if(Y===void 0){Ne("WebGLShadowMap:",j,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;r.copy(Y.mapSize);let ce=Y.getFrameExtents();r.multiply(ce),o.copy(Y.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(o.x=Math.floor(u/ce.x),r.x=o.x*ce.x,Y.mapSize.x=o.x),r.y>u&&(o.y=Math.floor(u/ce.y),r.y=o.y*ce.y,Y.mapSize.y=o.y));let $=s.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=$,Y.map===null||Z===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===_r){if(j.isPointLight){Ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new Cn(r.x,r.y,{format:ns,type:Zn,minFilter:Yt,magFilter:Yt,generateMipmaps:!1}),Y.map.texture.name=j.name+".shadowMap",Y.map.depthTexture=new Pi(r.x,r.y,In),Y.map.depthTexture.name=j.name+".shadowMapDepth",Y.map.depthTexture.format=Ri,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=kt,Y.map.depthTexture.magFilter=kt}else j.isPointLight?(Y.map=new Do(r.x),Y.map.depthTexture=new lo(r.x,Kn)):(Y.map=new Cn(r.x,r.y),Y.map.depthTexture=new Pi(r.x,r.y,Kn)),Y.map.depthTexture.name=j.name+".shadowMap",Y.map.depthTexture.format=Ri,this.type===Mo?(Y.map.depthTexture.compareFunction=$?mh:ph,Y.map.depthTexture.minFilter=Yt,Y.map.depthTexture.magFilter=Yt):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=kt,Y.map.depthTexture.magFilter=kt);Y.camera.updateProjectionMatrix()}Y.map.isWebGLCubeRenderTarget!==!0&&(Y.map.width!==r.x||Y.map.height!==r.y)&&Y.map.setSize(r.x,r.y);let te=Y.map.isWebGLCubeRenderTarget?6:Y.getViewportCount();j.isPointLight!==!0&&Y.updateMatrices(j,E);let re=(Y.camera.layers.mask&4294967294)!==0?Y.camera.layers:E.layers;for(let Te=0;Te<te;Te++){let Ge=Y.getCamera(Te);if(j.isPointLight){let Q=Y.camera,ye=Y.matrix,be=j.distance||Q.far;be!==Q.far&&(Q.far=be,Q.updateProjectionMatrix()),Lo.setFromMatrixPosition(j.matrixWorld),Q.position.copy(Lo),Ch.copy(Q.position),Ch.add(Hy[Te]),Q.up.copy(ky[Te]),Q.lookAt(Ch),Q.updateMatrixWorld(),ye.makeTranslation(-Lo.x,-Lo.y,-Lo.z),ep.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(ep,Q.coordinateSystem,Q.reversedDepth)}if(Y.map.isWebGLCubeRenderTarget)s.setRenderTarget(Y.map,Te),s.clear();else{Te===0&&(s.setRenderTarget(Y.map),s.clear());let Q=Y.getViewport(Te);a.set(o.x*Q.x,o.y*Q.y,o.x*Q.z,o.y*Q.w),O.viewport(a)}i=Y.getFrustum(Te),b(y,E,Ge,j,re,this.type)}Y.isPointLightShadow!==!0&&this.type===_r&&M(Y,E),Y.needsUpdate=!1}x=this.type,g.needsUpdate=!1,s.setRenderTarget(F,N,U)};function M(A,y){let E=t.update(_);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null?A.mapPass=new Cn(r.x,r.y,{format:ns,type:Zn}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),f.uniforms.shadow_pass.value=A.map.depthTexture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(y,null,E,f,_,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value.set(A.map.width,A.map.height),p.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(y,null,E,p,_,null)}function T(A,y,E,F){let N=null,U=E.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(U!==void 0)N=U;else if(N=E.isPointLight===!0?c:l,s.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let O=N.uuid,Z=y.uuid,P=h[O];P===void 0&&(P={},h[O]=P);let K=P[Z];K===void 0&&(K=N.clone(),P[Z]=K,y.addEventListener("dispose",R)),N=K}if(N.visible=y.visible,N.wireframe=y.wireframe,F===_r?N.side=y.shadowSide!==null?y.shadowSide:y.side:N.side=y.shadowSide!==null?y.shadowSide:d[y.side],N.alphaMap=y.alphaMap,N.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,N.map=y.map,N.clipShadows=y.clipShadows,N.clippingPlanes=y.clippingPlanes,N.clipIntersection=y.clipIntersection,N.displacementMap=y.displacementMap,N.displacementScale=y.displacementScale,N.displacementBias=y.displacementBias,N.wireframeLinewidth=y.wireframeLinewidth,N.linewidth=y.linewidth,E.isPointLight===!0&&N.isMeshDistanceMaterial===!0){let O=s.properties.get(N);O.light=E}return N}function b(A,y,E,F,N,U){if(A.visible===!1)return;if(A.layers.test(N)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&U===_r)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,A.matrixWorld);let P=t.update(A),K=A.material;if(Array.isArray(K)){let j=P.groups;for(let Y=0,ce=j.length;Y<ce;Y++){let $=j[Y],te=K[$.materialIndex];if(te&&te.visible){let re=T(A,te,F,U);A.onBeforeShadow(s,A,y,E,P,re,$),s.renderBufferDirect(E,null,P,re,A,$),A.onAfterShadow(s,A,y,E,P,re,$)}}}else if(K.visible){let j=T(A,K,F,U);A.onBeforeShadow(s,A,y,E,P,j,null),s.renderBufferDirect(E,null,P,j,A,null),A.onAfterShadow(s,A,y,E,P,j,null)}}let Z=A.children;for(let P=0,K=Z.length;P<K;P++)b(Z[P],y,E,F,N,U)}function R(A){A.target.removeEventListener("dispose",R);for(let E in h){let F=h[E],N=A.target.uuid;N in F&&(F[N].dispose(),delete F[N])}}}function Vy(s,t){function n(){let C=!1,J=new pt,W=null,he=new pt(0,0,0,0);return{setMask:function(de){W!==de&&!C&&(s.colorMask(de,de,de,de),W=de)},setLocked:function(de){C=de},setClear:function(de,fe,Pe,je,ue){ue===!0&&(de*=je,fe*=je,Pe*=je),J.set(de,fe,Pe,je),he.equals(J)===!1&&(s.clearColor(de,fe,Pe,je),he.copy(J))},reset:function(){C=!1,W=null,he.set(-1,0,0,0)}}}function i(){let C=!1,J=!1,W=null,he=null,de=null;return{setReversed:function(fe){if(J!==fe){let Pe=t.get("EXT_clip_control");fe?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT),J=fe;let je=de;de=null,this.setClear(je)}},getReversed:function(){return J},setTest:function(fe){fe?oe(s.DEPTH_TEST):pe(s.DEPTH_TEST)},setMask:function(fe){W!==fe&&!C&&(s.depthMask(fe),W=fe)},setFunc:function(fe){if(J&&(fe=Cf[fe]),he!==fe){switch(fe){case Ta:s.depthFunc(s.NEVER);break;case wa:s.depthFunc(s.ALWAYS);break;case Aa:s.depthFunc(s.LESS);break;case nr:s.depthFunc(s.LEQUAL);break;case Ra:s.depthFunc(s.EQUAL);break;case Ca:s.depthFunc(s.GEQUAL);break;case Ia:s.depthFunc(s.GREATER);break;case Pa:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}he=fe}},setLocked:function(fe){C=fe},setClear:function(fe){de!==fe&&(de=fe,J&&(fe=1-fe),s.clearDepth(fe))},reset:function(){C=!1,W=null,he=null,de=null,J=!1}}}function r(){let C=!1,J=null,W=null,he=null,de=null,fe=null,Pe=null,je=null,ue=null;return{setTest:function(Ue){C||(Ue?oe(s.STENCIL_TEST):pe(s.STENCIL_TEST))},setMask:function(Ue){J!==Ue&&!C&&(s.stencilMask(Ue),J=Ue)},setFunc:function(Ue,Je,ve){(W!==Ue||he!==Je||de!==ve)&&(s.stencilFunc(Ue,Je,ve),W=Ue,he=Je,de=ve)},setOp:function(Ue,Je,ve){(fe!==Ue||Pe!==Je||je!==ve)&&(s.stencilOp(Ue,Je,ve),fe=Ue,Pe=Je,je=ve)},setLocked:function(Ue){C=Ue},setClear:function(Ue){ue!==Ue&&(s.clearStencil(Ue),ue=Ue)},reset:function(){C=!1,J=null,W=null,he=null,de=null,fe=null,Pe=null,je=null,ue=null}}}let o=new n,a=new i,l=new r,c={},h=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],_=null,g=!1,x=null,M=null,T=null,b=null,R=null,A=null,y=null,E=new Ee(0,0,0),F=0,N=!1,U=null,O=null,Z=null,P=null,K=null,j=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,ce=0,$=s.getParameter(s.VERSION);$.indexOf("WebGL")!==-1?(ce=parseFloat(/^WebGL (\d)/.exec($)[1]),Y=ce>=1):$.indexOf("OpenGL ES")!==-1&&(ce=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),Y=ce>=2);let te=null,re={},Te=s.getParameter(s.SCISSOR_BOX),Ge=s.getParameter(s.VIEWPORT),Q=new pt().fromArray(Te),ye=new pt().fromArray(Ge);function be(C,J,W,he){let de=new Uint8Array(4),fe=s.createTexture();s.bindTexture(C,fe),s.texParameteri(C,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(C,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Pe=0;Pe<W;Pe++)C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY?s.texImage3D(J,0,s.RGBA,1,1,he,0,s.RGBA,s.UNSIGNED_BYTE,de):s.texImage2D(J+Pe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,de);return fe}let se={};se[s.TEXTURE_2D]=be(s.TEXTURE_2D,s.TEXTURE_2D,1),se[s.TEXTURE_CUBE_MAP]=be(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[s.TEXTURE_2D_ARRAY]=be(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),se[s.TEXTURE_3D]=be(s.TEXTURE_3D,s.TEXTURE_3D,1,1),o.setClear(0,0,0,1),a.setClear(1),l.setClear(0),oe(s.DEPTH_TEST),a.setFunc(nr),At(!1),ne(Zc),oe(s.CULL_FACE),Ke(As);function oe(C){u[C]!==!0&&(s.enable(C),u[C]=!0)}function pe(C){u[C]!==!1&&(s.disable(C),u[C]=!1)}function we(C,J){return f[C]!==J?(s.bindFramebuffer(C,J),f[C]=J,C===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=J),C===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=J),!0):!1}function Ae(C,J){let W=m,he=!1;if(C){W=p.get(J),W===void 0&&(W=[],p.set(J,W));let de=C.textures;if(W.length!==de.length||W[0]!==s.COLOR_ATTACHMENT0){for(let fe=0,Pe=de.length;fe<Pe;fe++)W[fe]=s.COLOR_ATTACHMENT0+fe;W.length=de.length,he=!0}}else W[0]!==s.BACK&&(W[0]=s.BACK,he=!0);he&&s.drawBuffers(W)}function Ze(C){return _!==C?(s.useProgram(C),_=C,!0):!1}let Ye={[Cs]:s.FUNC_ADD,[Kd]:s.FUNC_SUBTRACT,[Zd]:s.FUNC_REVERSE_SUBTRACT};Ye[Jd]=s.MIN,Ye[$d]=s.MAX;let Xe={[jd]:s.ZERO,[Qd]:s.ONE,[ef]:s.SRC_COLOR,[jc]:s.SRC_ALPHA,[af]:s.SRC_ALPHA_SATURATE,[rf]:s.DST_COLOR,[nf]:s.DST_ALPHA,[tf]:s.ONE_MINUS_SRC_COLOR,[Qc]:s.ONE_MINUS_SRC_ALPHA,[of]:s.ONE_MINUS_DST_COLOR,[sf]:s.ONE_MINUS_DST_ALPHA,[lf]:s.CONSTANT_COLOR,[cf]:s.ONE_MINUS_CONSTANT_COLOR,[hf]:s.CONSTANT_ALPHA,[uf]:s.ONE_MINUS_CONSTANT_ALPHA};function Ke(C,J,W,he,de,fe,Pe,je,ue,Ue){if(C===As){g===!0&&(pe(s.BLEND),g=!1);return}if(g===!1&&(oe(s.BLEND),g=!0),C!==Yd){if(C!==x||Ue!==N){if((M!==Cs||R!==Cs)&&(s.blendEquation(s.FUNC_ADD),M=Cs,R=Cs),Ue)switch(C){case yr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Rs:s.blendFunc(s.ONE,s.ONE);break;case Jc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case $c:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:ke("WebGLState: Invalid blending: ",C);break}else switch(C){case yr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Rs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Jc:ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $c:ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ke("WebGLState: Invalid blending: ",C);break}T=null,b=null,A=null,y=null,E.set(0,0,0),F=0,x=C,N=Ue}return}de=de||J,fe=fe||W,Pe=Pe||he,(J!==M||de!==R)&&(s.blendEquationSeparate(Ye[J],Ye[de]),M=J,R=de),(W!==T||he!==b||fe!==A||Pe!==y)&&(s.blendFuncSeparate(Xe[W],Xe[he],Xe[fe],Xe[Pe]),T=W,b=he,A=fe,y=Pe),(je.equals(E)===!1||ue!==F)&&(s.blendColor(je.r,je.g,je.b,ue),E.copy(je),F=ue),x=C,N=!1}function dt(C,J){C.side===Zt?pe(s.CULL_FACE):oe(s.CULL_FACE);let W=C.side===rn;J&&(W=!W),At(W),C.blending===yr&&C.transparent===!1?Ke(As):Ke(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),o.setMask(C.colorWrite);let he=C.stencilWrite;l.setTest(he),he&&(l.setMask(C.stencilWriteMask),l.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),l.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),$e(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?oe(s.SAMPLE_ALPHA_TO_COVERAGE):pe(s.SAMPLE_ALPHA_TO_COVERAGE)}function At(C){U!==C&&(C?s.frontFace(s.CW):s.frontFace(s.CCW),U=C)}function ne(C){C!==Wd?(oe(s.CULL_FACE),C!==O&&(C===Zc?s.cullFace(s.BACK):C===Xd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):pe(s.CULL_FACE),O=C}function St(C){C!==Z&&(Y&&s.lineWidth(C),Z=C)}function $e(C,J,W){C?(oe(s.POLYGON_OFFSET_FILL),(P!==J||K!==W)&&(P=J,K=W,a.getReversed()&&(J=-J,W=-W),s.polygonOffset(J,W))):pe(s.POLYGON_OFFSET_FILL)}function It(C){C?oe(s.SCISSOR_TEST):pe(s.SCISSOR_TEST)}function Ft(C){C===void 0&&(C=s.TEXTURE0+j-1),te!==C&&(s.activeTexture(C),te=C)}function zt(C,J,W){W===void 0&&(te===null?W=s.TEXTURE0+j-1:W=te);let he=re[W];he===void 0&&(he={type:void 0,texture:void 0},re[W]=he),(he.type!==C||he.texture!==J)&&(te!==W&&(s.activeTexture(W),te=W),s.bindTexture(C,J||se[C]),he.type=C,he.texture=J)}function L(){let C=re[te];C!==void 0&&C.type!==void 0&&(s.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function it(){try{s.compressedTexImage2D(...arguments)}catch(C){ke("WebGLState:",C)}}function gt(){try{s.compressedTexImage3D(...arguments)}catch(C){ke("WebGLState:",C)}}function at(){try{s.texSubImage2D(...arguments)}catch(C){ke("WebGLState:",C)}}function me(){try{s.texSubImage3D(...arguments)}catch(C){ke("WebGLState:",C)}}function Vt(){try{s.compressedTexSubImage2D(...arguments)}catch(C){ke("WebGLState:",C)}}function Be(){try{s.compressedTexSubImage3D(...arguments)}catch(C){ke("WebGLState:",C)}}function Ve(){try{s.texStorage2D(...arguments)}catch(C){ke("WebGLState:",C)}}function w(){try{s.texStorage3D(...arguments)}catch(C){ke("WebGLState:",C)}}function v(){try{s.texImage2D(...arguments)}catch(C){ke("WebGLState:",C)}}function B(){try{s.texImage3D(...arguments)}catch(C){ke("WebGLState:",C)}}function ae(C){return d[C]!==void 0?d[C]:s.getParameter(C)}function ee(C,J){d[C]!==J&&(s.pixelStorei(C,J),d[C]=J)}function ge(C){Q.equals(C)===!1&&(s.scissor(C.x,C.y,C.z,C.w),Q.copy(C))}function ie(C){ye.equals(C)===!1&&(s.viewport(C.x,C.y,C.z,C.w),ye.copy(C))}function G(C,J){let W=h.get(J);W===void 0&&(W=new WeakMap,h.set(J,W));let he=W.get(C);he===void 0&&(he=s.getUniformBlockIndex(J,C.name),s.uniformBlockBinding(J,he,he),W.set(C,he))}function X(C,J,W){let de=h.get(J).get(C);c[de]!==W&&(s.bindBufferBase(s.UNIFORM_BUFFER,de,W),c[de]=W)}function le(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),u={},d={},te=null,re={},f={},c={},p=new WeakMap,m=[],_=null,g=!1,x=null,M=null,T=null,b=null,R=null,A=null,y=null,E=new Ee(0,0,0),F=0,N=!1,U=null,O=null,Z=null,P=null,K=null,Q.set(0,0,s.canvas.width,s.canvas.height),ye.set(0,0,s.canvas.width,s.canvas.height),o.reset(),a.reset(),l.reset()}return{buffers:{color:o,depth:a,stencil:l},enable:oe,disable:pe,bindFramebuffer:we,drawBuffers:Ae,useProgram:Ze,setBlending:Ke,setMaterial:dt,setFlipSided:At,setCullFace:ne,setLineWidth:St,setPolygonOffset:$e,setScissorTest:It,activeTexture:Ft,bindTexture:zt,unbindTexture:L,compressedTexImage2D:it,compressedTexImage3D:gt,texImage2D:v,texImage3D:B,pixelStorei:ee,getParameter:ae,updateUBOMapping:G,uniformBlockBinding:X,texStorage2D:Ve,texStorage3D:w,texSubImage2D:at,texSubImage3D:me,compressedTexSubImage2D:Vt,compressedTexSubImage3D:Be,scissor:ge,viewport:ie,reset:le}}function Wy(s,t,n,i,r,o,a){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new ze,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,_=new FinalizationRegistry(w=>m.delete(w)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(w,v){return g?new OffscreenCanvas(w,v):rr("canvas")}function M(w,v,B){let ae=1,ee=Ve(w);if((ee.width>B||ee.height>B)&&(ae=B/Math.max(ee.width,ee.height)),ae<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let ge=Math.floor(ae*ee.width),ie=Math.floor(ae*ee.height);f===void 0&&(f=x(ge,ie));let G=v?x(ge,ie):f;return G.width=ge,G.height=ie,G.getContext("2d").drawImage(w,0,0,ge,ie),Ne("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+ge+"x"+ie+")."),G}else return"data"in w&&Ne("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),w;return w}function T(w){return w.generateMipmaps}function b(w){s.generateMipmap(w)}function R(w){return w.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?s.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function A(w,v,B,ae,ee,ge=!1){if(w!==null){if(s[w]!==void 0)return s[w];Ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let ie;ae&&(ie=t.get("EXT_texture_norm16"),ie||Ne("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let G=v;if(v===s.RED&&(B===s.FLOAT&&(G=s.R32F),B===s.HALF_FLOAT&&(G=s.R16F),B===s.UNSIGNED_BYTE&&(G=s.R8),B===s.UNSIGNED_SHORT&&ie&&(G=ie.R16_EXT),B===s.SHORT&&ie&&(G=ie.R16_SNORM_EXT)),v===s.RED_INTEGER&&(B===s.UNSIGNED_BYTE&&(G=s.R8UI),B===s.UNSIGNED_SHORT&&(G=s.R16UI),B===s.UNSIGNED_INT&&(G=s.R32UI),B===s.BYTE&&(G=s.R8I),B===s.SHORT&&(G=s.R16I),B===s.INT&&(G=s.R32I)),v===s.RG&&(B===s.FLOAT&&(G=s.RG32F),B===s.HALF_FLOAT&&(G=s.RG16F),B===s.UNSIGNED_BYTE&&(G=s.RG8),B===s.UNSIGNED_SHORT&&ie&&(G=ie.RG16_EXT),B===s.SHORT&&ie&&(G=ie.RG16_SNORM_EXT)),v===s.RG_INTEGER&&(B===s.UNSIGNED_BYTE&&(G=s.RG8UI),B===s.UNSIGNED_SHORT&&(G=s.RG16UI),B===s.UNSIGNED_INT&&(G=s.RG32UI),B===s.BYTE&&(G=s.RG8I),B===s.SHORT&&(G=s.RG16I),B===s.INT&&(G=s.RG32I)),v===s.RGB_INTEGER&&(B===s.UNSIGNED_BYTE&&(G=s.RGB8UI),B===s.UNSIGNED_SHORT&&(G=s.RGB16UI),B===s.UNSIGNED_INT&&(G=s.RGB32UI),B===s.BYTE&&(G=s.RGB8I),B===s.SHORT&&(G=s.RGB16I),B===s.INT&&(G=s.RGB32I)),v===s.RGBA_INTEGER&&(B===s.UNSIGNED_BYTE&&(G=s.RGBA8UI),B===s.UNSIGNED_SHORT&&(G=s.RGBA16UI),B===s.UNSIGNED_INT&&(G=s.RGBA32UI),B===s.BYTE&&(G=s.RGBA8I),B===s.SHORT&&(G=s.RGBA16I),B===s.INT&&(G=s.RGBA32I)),v===s.RGB&&(B===s.UNSIGNED_SHORT&&ie&&(G=ie.RGB16_EXT),B===s.SHORT&&ie&&(G=ie.RGB16_SNORM_EXT),B===s.UNSIGNED_INT_5_9_9_9_REV&&(G=s.RGB9_E5),B===s.UNSIGNED_INT_10F_11F_11F_REV&&(G=s.R11F_G11F_B10F)),v===s.RGBA){let X=ge?Jr:et.getTransfer(ee);B===s.FLOAT&&(G=s.RGBA32F),B===s.HALF_FLOAT&&(G=s.RGBA16F),B===s.UNSIGNED_BYTE&&(G=X===ht?s.SRGB8_ALPHA8:s.RGBA8),B===s.UNSIGNED_SHORT&&ie&&(G=ie.RGBA16_EXT),B===s.SHORT&&ie&&(G=ie.RGBA16_SNORM_EXT),B===s.UNSIGNED_SHORT_4_4_4_4&&(G=s.RGBA4),B===s.UNSIGNED_SHORT_5_5_5_1&&(G=s.RGB5_A1)}return(G===s.R16F||G===s.R32F||G===s.RG16F||G===s.RG32F||G===s.RGBA16F||G===s.RGBA32F)&&t.get("EXT_color_buffer_float"),G}function y(w,v){let B;return w?v===null||v===Kn||v===Ls?B=s.DEPTH24_STENCIL8:v===In?B=s.DEPTH32F_STENCIL8:v===Sr&&(B=s.DEPTH24_STENCIL8,Ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Kn||v===Ls?B=s.DEPTH_COMPONENT24:v===In?B=s.DEPTH_COMPONENT32F:v===Sr&&(B=s.DEPTH_COMPONENT16),B}function E(w,v){return T(w)===!0||w.isFramebufferTexture&&w.minFilter!==kt&&w.minFilter!==Yt?Math.log2(Math.max(v.width,v.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?v.mipmaps.length:1}function F(w){let v=new WeakRef(w);i.get(w).__ref=v,m.add(v),_.register(w,v,v)}function N(w){let v=i.get(w).__ref;v!==void 0&&(m.delete(v),_.unregister(v))}function U(w){Z(w.target)}function O(w){P(w.target)}function Z(w){w.removeEventListener("dispose",U),N(w),j(w),w.isVideoTexture&&u.delete(w),w.isHTMLTexture&&d.delete(w)}function P(w){w.removeEventListener("dispose",O),N(w),ce(w)}function K(){for(let w of m){let v=w.deref();v!==void 0&&(v.isRenderTarget===!0?P(v):Z(v))}m.clear(),d.clear()}function j(w){let v=i.get(w);if(v.__webglInit===void 0)return;let B=w.source,ae=p.get(B);if(ae){let ee=ae[v.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&Y(w),Object.keys(ae).length===0&&p.delete(B)}i.remove(w)}function Y(w){let v=i.get(w);s.deleteTexture(v.__webglTexture);let B=w.source,ae=p.get(B);delete ae[v.__cacheKey],a.memory.textures--}function ce(w){let v=i.get(w);v.__depthDisposeCallback&&v.__depthDisposeCallback();let B=w.depthTexture;if(B&&B.renderTarget===w&&Z(B),w.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(v.__webglFramebuffer[ee]))for(let ge=0;ge<v.__webglFramebuffer[ee].length;ge++)s.deleteFramebuffer(v.__webglFramebuffer[ee][ge]);else s.deleteFramebuffer(v.__webglFramebuffer[ee]);v.__webglDepthbuffer&&s.deleteRenderbuffer(v.__webglDepthbuffer[ee])}else{if(Array.isArray(v.__webglFramebuffer))for(let ee=0;ee<v.__webglFramebuffer.length;ee++)s.deleteFramebuffer(v.__webglFramebuffer[ee]);else s.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&s.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&s.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let ee=0;ee<v.__webglColorRenderbuffer.length;ee++)v.__webglColorRenderbuffer[ee]&&s.deleteRenderbuffer(v.__webglColorRenderbuffer[ee]);v.__webglDepthRenderbuffer&&s.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let ae=w.textures;for(let ee=0,ge=ae.length;ee<ge;ee++){let ie=i.get(ae[ee]);ie.__webglTexture&&(s.deleteTexture(ie.__webglTexture),a.memory.textures--),i.remove(ae[ee])}i.remove(w)}let $=0;function te(){$=0}function re(){return $}function Te(w){$=w}function Ge(){let w=$;return w>=r.maxTextures&&Ne("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+r.maxTextures),$+=1,w}function Q(w){let v=[];return v.push(w.wrapS),v.push(w.wrapT),v.push(w.wrapR||0),v.push(w.magFilter),v.push(w.minFilter),v.push(w.anisotropy),v.push(w.internalFormat),v.push(w.format),v.push(w.type),v.push(w.generateMipmaps),v.push(w.mipmapsAutoUpdate),v.push(w.premultiplyAlpha),v.push(w.flipY),v.push(w.unpackAlignment),v.push(w.colorSpace),v.join()}function ye(w,v){let B=i.get(w);if(w.isVideoTexture&&Vt(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&B.__version!==w.version){let ae=w.image;if(ae===null)Ne("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)Ne("WebGLRenderer: Texture marked for update but image is incomplete");else{dt(B,w,v);return}}else w.isExternalTexture&&(B.__webglTexture=w.sourceTexture?w.sourceTexture:null);n.bindTexture(s.TEXTURE_2D,B.__webglTexture,s.TEXTURE0+v)}function be(w,v){let B=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&B.__version!==w.version){dt(B,w,v);return}else w.isExternalTexture&&(B.__webglTexture=w.sourceTexture?w.sourceTexture:null);n.bindTexture(s.TEXTURE_2D_ARRAY,B.__webglTexture,s.TEXTURE0+v)}function se(w,v){let B=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&B.__version!==w.version){dt(B,w,v);return}n.bindTexture(s.TEXTURE_3D,B.__webglTexture,s.TEXTURE0+v)}function oe(w,v){let B=i.get(w);if(w.version>0&&B.__version!==w.version){At(B,w,v);return}n.bindTexture(s.TEXTURE_CUBE_MAP,B.__webglTexture,s.TEXTURE0+v)}let pe={[ii]:s.REPEAT,[Ln]:s.CLAMP_TO_EDGE,[ir]:s.MIRRORED_REPEAT},we={[kt]:s.NEAREST,[Qa]:s.NEAREST_MIPMAP_NEAREST,[Ps]:s.NEAREST_MIPMAP_LINEAR,[Yt]:s.LINEAR,[Mr]:s.LINEAR_MIPMAP_NEAREST,[Un]:s.LINEAR_MIPMAP_LINEAR},Ae={[Mf]:s.NEVER,[gh]:s.ALWAYS,[Sf]:s.LESS,[ph]:s.LEQUAL,[bf]:s.EQUAL,[mh]:s.GEQUAL,[Ef]:s.GREATER,[Tf]:s.NOTEQUAL};function Ze(w,v){if(v.type===In&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===Yt||v.magFilter===Mr||v.magFilter===Ps||v.magFilter===Un||v.minFilter===Yt||v.minFilter===Mr||v.minFilter===Ps||v.minFilter===Un)&&Ne("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(w,s.TEXTURE_WRAP_S,pe[v.wrapS]),s.texParameteri(w,s.TEXTURE_WRAP_T,pe[v.wrapT]),(w===s.TEXTURE_3D||w===s.TEXTURE_2D_ARRAY)&&s.texParameteri(w,s.TEXTURE_WRAP_R,pe[v.wrapR]),s.texParameteri(w,s.TEXTURE_MAG_FILTER,we[v.magFilter]),s.texParameteri(w,s.TEXTURE_MIN_FILTER,we[v.minFilter]),v.compareFunction&&(s.texParameteri(w,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(w,s.TEXTURE_COMPARE_FUNC,Ae[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===kt||v.minFilter!==Ps&&v.minFilter!==Un||v.type===In&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let B=t.get("EXT_texture_filter_anisotropic");s.texParameterf(w,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,r.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function Ye(w,v){let B=!1;w.__webglInit===void 0&&(w.__webglInit=!0,v.addEventListener("dispose",U),F(v));let ae=v.source,ee=p.get(ae);ee===void 0&&(ee={},p.set(ae,ee));let ge=Q(v);if(ge!==w.__cacheKey){ee[ge]===void 0&&(ee[ge]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,B=!0),ee[ge].usedTimes++;let ie=ee[w.__cacheKey];ie!==void 0&&(ee[w.__cacheKey].usedTimes--,ie.usedTimes===0&&Y(v)),w.__cacheKey=ge,w.__webglTexture=ee[ge].texture}return B}function Xe(w,v,B){return Math.floor(Math.floor(w/B)/v)}function Ke(w,v,B,ae){let ge=w.updateRanges;if(ge.length===0)n.texSubImage2D(s.TEXTURE_2D,0,0,0,v.width,v.height,B,ae,v.data);else{ge.sort((C,J)=>C.start-J.start);let ie=0;for(let C=1;C<ge.length;C++){let J=ge[ie],W=ge[C],he=J.start+J.count,de=Xe(W.start,v.width,4),fe=Xe(J.start,v.width,4);W.start<=he+1&&de===fe&&Xe(W.start+W.count-1,v.width,4)===de?J.count=Math.max(J.count,W.start+W.count-J.start):(++ie,ge[ie]=W)}ge.length=ie+1;let G=n.getParameter(s.UNPACK_ROW_LENGTH),X=n.getParameter(s.UNPACK_SKIP_PIXELS),le=n.getParameter(s.UNPACK_SKIP_ROWS);n.pixelStorei(s.UNPACK_ROW_LENGTH,v.width);for(let C=0,J=ge.length;C<J;C++){let W=ge[C],he=Math.floor(W.start/4),de=Math.ceil(W.count/4),fe=he%v.width,Pe=Math.floor(he/v.width),je=de,ue=1;n.pixelStorei(s.UNPACK_SKIP_PIXELS,fe),n.pixelStorei(s.UNPACK_SKIP_ROWS,Pe),n.texSubImage2D(s.TEXTURE_2D,0,fe,Pe,je,ue,B,ae,v.data)}w.clearUpdateRanges(),n.pixelStorei(s.UNPACK_ROW_LENGTH,G),n.pixelStorei(s.UNPACK_SKIP_PIXELS,X),n.pixelStorei(s.UNPACK_SKIP_ROWS,le)}}function dt(w,v,B){let ae=s.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(ae=s.TEXTURE_2D_ARRAY),v.isData3DTexture&&(ae=s.TEXTURE_3D);let ee=Ye(w,v),ge=v.source;n.bindTexture(ae,w.__webglTexture,s.TEXTURE0+B);let ie=i.get(ge);if(ge.version!==ie.__version||ee===!0){if(n.activeTexture(s.TEXTURE0+B),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let ue=et.getPrimaries(et.workingColorSpace),Ue=v.colorSpace===Bi?null:et.getPrimaries(v.colorSpace),Je=v.colorSpace===Bi||ue===Ue?s.NONE:s.BROWSER_DEFAULT_WEBGL;n.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Je)}n.pixelStorei(s.UNPACK_ALIGNMENT,v.unpackAlignment);let X=M(v.image,!1,r.maxTextureSize);X=Be(v,X);let le=o.convert(v.format,v.colorSpace),C=o.convert(v.type),J=A(v.internalFormat,le,C,v.normalized,v.colorSpace,v.isVideoTexture);Ze(ae,v);let W,he=v.mipmaps,de=v.isVideoTexture!==!0,fe=ie.__version===void 0||ee===!0,Pe=ge.dataReady,je=E(v,X);if(v.isDepthTexture)J=y(v.format===Oi,v.type),fe&&(de?n.texStorage2D(s.TEXTURE_2D,1,J,X.width,X.height):n.texImage2D(s.TEXTURE_2D,0,J,X.width,X.height,0,le,C,null));else if(v.isDataTexture)if(he.length>0){de&&fe&&n.texStorage2D(s.TEXTURE_2D,je,J,he[0].width,he[0].height);for(let ue=0,Ue=he.length;ue<Ue;ue++)W=he[ue],de?Pe&&n.texSubImage2D(s.TEXTURE_2D,ue,0,0,W.width,W.height,le,C,W.data):n.texImage2D(s.TEXTURE_2D,ue,J,W.width,W.height,0,le,C,W.data);v.generateMipmaps=!1}else de?(fe&&n.texStorage2D(s.TEXTURE_2D,je,J,X.width,X.height),Pe&&Ke(v,X,le,C)):n.texImage2D(s.TEXTURE_2D,0,J,X.width,X.height,0,le,C,X.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){de&&fe&&n.texStorage3D(s.TEXTURE_2D_ARRAY,je,J,he[0].width,he[0].height,X.depth);for(let ue=0,Ue=he.length;ue<Ue;ue++)if(W=he[ue],v.format!==Fn)if(le!==null)if(de){if(Pe)if(v.layerUpdates.size>0){let Je=Ah(W.width,W.height,v.format,v.type);for(let ve of v.layerUpdates){let ft=W.data.subarray(ve*Je/W.data.BYTES_PER_ELEMENT,(ve+1)*Je/W.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ue,0,0,ve,W.width,W.height,1,le,ft)}}else n.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ue,0,0,0,W.width,W.height,X.depth,le,W.data)}else n.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ue,J,W.width,W.height,X.depth,0,W.data,0,0);else Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else de?Pe&&n.texSubImage3D(s.TEXTURE_2D_ARRAY,ue,0,0,0,W.width,W.height,X.depth,le,C,W.data):n.texImage3D(s.TEXTURE_2D_ARRAY,ue,J,W.width,W.height,X.depth,0,le,C,W.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{de&&fe&&n.texStorage2D(s.TEXTURE_2D,je,J,he[0].width,he[0].height);for(let ue=0,Ue=he.length;ue<Ue;ue++)W=he[ue],v.format!==Fn?le!==null?de?Pe&&n.compressedTexSubImage2D(s.TEXTURE_2D,ue,0,0,W.width,W.height,le,W.data):n.compressedTexImage2D(s.TEXTURE_2D,ue,J,W.width,W.height,0,W.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):de?Pe&&n.texSubImage2D(s.TEXTURE_2D,ue,0,0,W.width,W.height,le,C,W.data):n.texImage2D(s.TEXTURE_2D,ue,J,W.width,W.height,0,le,C,W.data)}else if(v.isDataArrayTexture)if(de){if(fe&&n.texStorage3D(s.TEXTURE_2D_ARRAY,je,J,X.width,X.height,X.depth),Pe)if(v.layerUpdates.size>0){let ue=Ah(X.width,X.height,v.format,v.type);for(let Ue of v.layerUpdates){let Je=X.data.subarray(Ue*ue/X.data.BYTES_PER_ELEMENT,(Ue+1)*ue/X.data.BYTES_PER_ELEMENT);n.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Ue,X.width,X.height,1,le,C,Je)}v.clearLayerUpdates()}else n.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,X.width,X.height,X.depth,le,C,X.data)}else n.texImage3D(s.TEXTURE_2D_ARRAY,0,J,X.width,X.height,X.depth,0,le,C,X.data);else if(v.isData3DTexture)de?(fe&&n.texStorage3D(s.TEXTURE_3D,je,J,X.width,X.height,X.depth),Pe&&n.texSubImage3D(s.TEXTURE_3D,0,0,0,0,X.width,X.height,X.depth,le,C,X.data)):n.texImage3D(s.TEXTURE_3D,0,J,X.width,X.height,X.depth,0,le,C,X.data);else if(v.isFramebufferTexture){if(fe)if(de)n.texStorage2D(s.TEXTURE_2D,je,J,X.width,X.height);else{let ue=X.width,Ue=X.height;for(let Je=0;Je<je;Je++)n.texImage2D(s.TEXTURE_2D,Je,J,ue,Ue,0,le,C,null),ue>>=1,Ue>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in s){let ue=s.canvas;if(ue.hasAttribute("layoutsubtree")||ue.setAttribute("layoutsubtree","true"),X.parentNode!==ue){ue.appendChild(X),d.add(v),ue.onpaint=Ue=>{let Je=Ue.changedElements;for(let ve of d)Je.includes(ve.image)&&(ve.needsUpdate=!0)},ue.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,X);else{let Je=s.RGBA,ve=s.RGBA,ft=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Je,ve,ft,X)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(he.length>0){if(de&&fe){let ue=Ve(he[0]);n.texStorage2D(s.TEXTURE_2D,je,J,ue.width,ue.height)}for(let ue=0,Ue=he.length;ue<Ue;ue++)W=he[ue],de?Pe&&n.texSubImage2D(s.TEXTURE_2D,ue,0,0,le,C,W):n.texImage2D(s.TEXTURE_2D,ue,J,le,C,W);v.generateMipmaps=!1}else if(de){if(fe){let ue=Ve(X);n.texStorage2D(s.TEXTURE_2D,je,J,ue.width,ue.height)}Pe&&n.texSubImage2D(s.TEXTURE_2D,0,0,0,le,C,X)}else n.texImage2D(s.TEXTURE_2D,0,J,le,C,X);T(v)&&v.mipmapsAutoUpdate===!0&&b(ae),ie.__version=ge.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function At(w,v,B){if(v.image.length!==6)return;let ae=Ye(w,v),ee=v.source;n.bindTexture(s.TEXTURE_CUBE_MAP,w.__webglTexture,s.TEXTURE0+B);let ge=i.get(ee);if(ee.version!==ge.__version||ae===!0){n.activeTexture(s.TEXTURE0+B);let ie=et.getPrimaries(et.workingColorSpace),G=v.colorSpace===Bi?null:et.getPrimaries(v.colorSpace),X=v.colorSpace===Bi||ie===G?s.NONE:s.BROWSER_DEFAULT_WEBGL;n.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(s.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,X);let le=v.isCompressedTexture||v.image[0].isCompressedTexture,C=v.image[0]&&v.image[0].isDataTexture,J=[];for(let ve=0;ve<6;ve++)!le&&!C?J[ve]=M(v.image[ve],!0,r.maxCubemapSize):J[ve]=C?v.image[ve].image:v.image[ve],J[ve]=Be(v,J[ve]);let W=J[0],he=o.convert(v.format,v.colorSpace),de=o.convert(v.type),fe=A(v.internalFormat,he,de,v.normalized,v.colorSpace),Pe=v.isVideoTexture!==!0,je=ge.__version===void 0||ae===!0,ue=ee.dataReady,Ue=E(v,W);Ze(s.TEXTURE_CUBE_MAP,v);let Je;if(v.isDepthTexture){if(fe=y(v.format===Oi,v.type),je)if(Pe)n.texStorage2D(s.TEXTURE_CUBE_MAP,1,fe,W.width,W.height);else for(let ve=0;ve<6;ve++)n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,fe,W.width,W.height,0,he,de,null)}else if(le){Pe&&je&&n.texStorage2D(s.TEXTURE_CUBE_MAP,Ue,fe,W.width,W.height);for(let ve=0;ve<6;ve++){Je=J[ve].mipmaps;for(let ft=0;ft<Je.length;ft++){let Qt=Je[ft];v.format!==Fn?he!==null?Pe?ue&&n.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ft,0,0,Qt.width,Qt.height,he,Qt.data):n.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ft,fe,Qt.width,Qt.height,0,Qt.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pe?ue&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ft,0,0,Qt.width,Qt.height,he,de,Qt.data):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ft,fe,Qt.width,Qt.height,0,he,de,Qt.data)}}}else{if(Je=v.mipmaps,Pe&&je){Je.length>0&&Ue++;let ve=Ve(J[0]);n.texStorage2D(s.TEXTURE_CUBE_MAP,Ue,fe,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(C){Pe?ue&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,J[ve].width,J[ve].height,he,de,J[ve].data):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,fe,J[ve].width,J[ve].height,0,he,de,J[ve].data);for(let ft=0;ft<Je.length;ft++){let ki=Je[ft].image[ve].image;Pe?ue&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ft+1,0,0,ki.width,ki.height,he,de,ki.data):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ft+1,fe,ki.width,ki.height,0,he,de,ki.data)}}else{Pe?ue&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,he,de,J[ve]):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,fe,he,de,J[ve]);for(let ft=0;ft<Je.length;ft++){let Qt=Je[ft];Pe?ue&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ft+1,0,0,he,de,Qt.image[ve]):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ft+1,fe,he,de,Qt.image[ve])}}}T(v)&&v.mipmapsAutoUpdate===!0&&b(s.TEXTURE_CUBE_MAP),ge.__version=ee.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function ne(w,v,B,ae,ee,ge){let ie=o.convert(B.format,B.colorSpace),G=o.convert(B.type),X=A(B.internalFormat,ie,G,B.normalized,B.colorSpace),le=i.get(v),C=i.get(B);if(C.__renderTarget=v,!le.__hasExternalTextures){let J=Math.max(1,v.width>>ge),W=Math.max(1,v.height>>ge);ee===s.TEXTURE_3D||ee===s.TEXTURE_2D_ARRAY?n.texImage3D(ee,ge,X,J,W,v.depth,0,ie,G,null):n.texImage2D(ee,ge,X,J,W,0,ie,G,null)}n.bindFramebuffer(s.FRAMEBUFFER,w),me(v)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ae,ee,C.__webglTexture,0,at(v)):(ee===s.TEXTURE_2D||ee>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ae,ee,C.__webglTexture,ge),n.bindFramebuffer(s.FRAMEBUFFER,null)}function St(w,v,B){if(s.bindRenderbuffer(s.RENDERBUFFER,w),v.depthBuffer){let ae=v.depthTexture,ee=ae&&ae.isDepthTexture?ae.type:null,ge=y(v.stencilBuffer,ee),ie=v.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;me(v)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,at(v),ge,v.width,v.height):B?s.renderbufferStorageMultisample(s.RENDERBUFFER,at(v),ge,v.width,v.height):s.renderbufferStorage(s.RENDERBUFFER,ge,v.width,v.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ie,s.RENDERBUFFER,w)}else{let ae=v.textures;for(let ee=0;ee<ae.length;ee++){let ge=ae[ee],ie=o.convert(ge.format,ge.colorSpace),G=o.convert(ge.type),X=A(ge.internalFormat,ie,G,ge.normalized,ge.colorSpace);me(v)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,at(v),X,v.width,v.height):B?s.renderbufferStorageMultisample(s.RENDERBUFFER,at(v),X,v.width,v.height):s.renderbufferStorage(s.RENDERBUFFER,X,v.width,v.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function $e(w,v,B){let ae=v.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(s.FRAMEBUFFER,w),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=i.get(v.depthTexture);ee.__renderTarget=v;let ge=ae?v.depthTexture.image[0]:v.depthTexture.image;(!ee.__webglTexture||ge.width!==v.width||ge.height!==v.height)&&(ge.width=v.width,ge.height=v.height,v.depthTexture.needsUpdate=!0),ae?oe(v.depthTexture,0):ye(v.depthTexture,0);let ie=ee.__webglTexture,G=at(v),X=ae?s.TEXTURE_CUBE_MAP_POSITIVE_X+B:s.TEXTURE_2D,le=v.depthTexture.format===Oi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(v.depthTexture.format===Ri)me(v)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,le,X,ie,0,G):s.framebufferTexture2D(s.FRAMEBUFFER,le,X,ie,0);else if(v.depthTexture.format===Oi)me(v)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,le,X,ie,0,G):s.framebufferTexture2D(s.FRAMEBUFFER,le,X,ie,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function It(w){let v=i.get(w),B=w.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==w.depthTexture){let ae=w.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),ae){let ee=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,ae.removeEventListener("dispose",ee)};ae.addEventListener("dispose",ee),v.__depthDisposeCallback=ee}v.__boundDepthTexture=ae}if(w.depthTexture&&!v.__autoAllocateDepthBuffer)if(B)for(let ae=0;ae<6;ae++)$e(v.__webglFramebuffer[ae],w,ae);else w.texture.mipmaps.length>0?$e(v.__webglFramebuffer[0],w,0):$e(v.__webglFramebuffer,w,0);else if(B){v.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(n.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer[ae]),v.__webglDepthbuffer[ae]===void 0)v.__webglDepthbuffer[ae]=s.createRenderbuffer(),St(v.__webglDepthbuffer[ae],w,!1);else{let ee=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ge=v.__webglDepthbuffer[ae];s.bindRenderbuffer(s.RENDERBUFFER,ge),s.framebufferRenderbuffer(s.FRAMEBUFFER,ee,s.RENDERBUFFER,ge)}}else if(w.texture.mipmaps.length>0?n.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer[0]):n.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=s.createRenderbuffer(),St(v.__webglDepthbuffer,w,!1);else{let ee=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ge=v.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ge),s.framebufferRenderbuffer(s.FRAMEBUFFER,ee,s.RENDERBUFFER,ge)}n.bindFramebuffer(s.FRAMEBUFFER,null)}function Ft(w,v,B){let ae=i.get(w);v!==void 0&&ne(ae.__webglFramebuffer,w,w.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),B!==void 0&&It(w)}function zt(w){let v=w.texture,B=i.get(w),ae=i.get(v);w.addEventListener("dispose",O),F(w);let ee=w.textures,ge=w.isWebGLCubeRenderTarget===!0,ie=ee.length>1;if(ie||(ae.__webglTexture===void 0&&(ae.__webglTexture=s.createTexture()),ae.__version=v.version,a.memory.textures++),ge){B.__webglFramebuffer=[];for(let G=0;G<6;G++)if(v.mipmaps.length>0){B.__webglFramebuffer[G]=[];for(let X=0;X<v.mipmaps.length;X++)B.__webglFramebuffer[G][X]=s.createFramebuffer()}else B.__webglFramebuffer[G]=s.createFramebuffer()}else{if(v.mipmaps.length>0){B.__webglFramebuffer=[];for(let G=0;G<v.mipmaps.length;G++)B.__webglFramebuffer[G]=s.createFramebuffer()}else B.__webglFramebuffer=s.createFramebuffer();if(ie)for(let G=0,X=ee.length;G<X;G++){let le=i.get(ee[G]);le.__webglTexture===void 0&&(le.__webglTexture=s.createTexture(),a.memory.textures++)}if(w.samples>0&&me(w)===!1){B.__webglMultisampledFramebuffer=s.createFramebuffer(),B.__webglColorRenderbuffer=[],n.bindFramebuffer(s.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let G=0;G<ee.length;G++){let X=ee[G];B.__webglColorRenderbuffer[G]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,B.__webglColorRenderbuffer[G]);let le=o.convert(X.format,X.colorSpace),C=o.convert(X.type),J=A(X.internalFormat,le,C,X.normalized,X.colorSpace,w.isXRRenderTarget===!0),W=at(w);s.renderbufferStorageMultisample(s.RENDERBUFFER,W,J,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+G,s.RENDERBUFFER,B.__webglColorRenderbuffer[G])}s.bindRenderbuffer(s.RENDERBUFFER,null),w.depthBuffer&&(B.__webglDepthRenderbuffer=s.createRenderbuffer(),St(B.__webglDepthRenderbuffer,w,!0)),n.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ge){n.bindTexture(s.TEXTURE_CUBE_MAP,ae.__webglTexture),Ze(s.TEXTURE_CUBE_MAP,v);for(let G=0;G<6;G++)if(v.mipmaps.length>0)for(let X=0;X<v.mipmaps.length;X++)ne(B.__webglFramebuffer[G][X],w,v,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+G,X);else ne(B.__webglFramebuffer[G],w,v,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+G,0);T(v)?b(s.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),n.unbindTexture()}else if(ie){for(let G=0,X=ee.length;G<X;G++){let le=ee[G],C=i.get(le),J=s.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(J=w.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),n.bindTexture(J,C.__webglTexture),Ze(J,le),ne(B.__webglFramebuffer,w,le,s.COLOR_ATTACHMENT0+G,J,0),T(le)&&b(J)}n.unbindTexture()}else{let G=s.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(G=w.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),n.bindTexture(G,ae.__webglTexture),Ze(G,v),v.mipmaps.length>0)for(let X=0;X<v.mipmaps.length;X++)ne(B.__webglFramebuffer[X],w,v,s.COLOR_ATTACHMENT0,G,X);else ne(B.__webglFramebuffer,w,v,s.COLOR_ATTACHMENT0,G,0);T(v)?b(G):v.mipmaps.length>0&&s.texParameteri(G,s.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),n.unbindTexture()}w.depthBuffer&&It(w)}function L(w){let v=w.textures;for(let B=0,ae=v.length;B<ae;B++){let ee=v[B];if(T(ee)&&ee.mipmapsAutoUpdate===!0){let ge=R(w),ie=i.get(ee).__webglTexture;n.bindTexture(ge,ie),b(ge),n.unbindTexture()}}}let it=[];function gt(w){if(w.samples>0){if(me(w)===!1){let v=w.textures,B=w.width,ae=w.height,ee=s.COLOR_BUFFER_BIT,ge=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ie=i.get(w),G=v.length>1;if(G)for(let le=0;le<v.length;le++)n.bindFramebuffer(s.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+le,s.RENDERBUFFER,null),n.bindFramebuffer(s.FRAMEBUFFER,ie.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+le,s.TEXTURE_2D,null,0);n.bindFramebuffer(s.READ_FRAMEBUFFER,ie.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?n.bindFramebuffer(s.DRAW_FRAMEBUFFER,ie.__webglFramebuffer[0]):n.bindFramebuffer(s.DRAW_FRAMEBUFFER,ie.__webglFramebuffer);for(let le=0;le<v.length;le++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(ee|=s.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(ee|=s.STENCIL_BUFFER_BIT)),G){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ie.__webglColorRenderbuffer[le]);let C=i.get(v[le]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,C,0)}s.blitFramebuffer(0,0,B,ae,0,0,B,ae,ee,s.NEAREST),c===!0&&(it.length=0,it.push(s.COLOR_ATTACHMENT0+le),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&it.push(ge),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,it))}if(n.bindFramebuffer(s.READ_FRAMEBUFFER,null),n.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),G)for(let le=0;le<v.length;le++){n.bindFramebuffer(s.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+le,s.RENDERBUFFER,ie.__webglColorRenderbuffer[le]);let C=i.get(v[le]).__webglTexture;n.bindFramebuffer(s.FRAMEBUFFER,ie.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+le,s.TEXTURE_2D,C,0)}n.bindFramebuffer(s.DRAW_FRAMEBUFFER,ie.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&c){let v=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[v])}}}function at(w){return Math.min(r.maxSamples,w.samples)}function me(w){let v=i.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Vt(w){let v=a.render.frame;u.get(w)!==v&&(u.set(w,v),w.update())}function Be(w,v){let B=w.colorSpace,ae=w.format,ee=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||B!==gn&&B!==Bi&&(et.getTransfer(B)===ht?(ae!==Fn||ee!==En)&&Ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ke("WebGLTextures: Unsupported texture color space:",B)),v}function Ve(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(h.width=w.naturalWidth||w.width,h.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(h.width=w.displayWidth,h.height=w.displayHeight):(h.width=w.width,h.height=w.height),h}this.allocateTextureUnit=Ge,this.resetTextureUnits=te,this.getTextureUnits=re,this.setTextureUnits=Te,this.setTexture2D=ye,this.setTexture2DArray=be,this.setTexture3D=se,this.setTextureCube=oe,this.rebindTextures=Ft,this.setupRenderTarget=zt,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=It,this.setupFrameBufferTexture=ne,this.useMultisampledRTT=me,this.dispose=K}function Xy(s,t){function n(i,r=Bi){let o,a=et.getTransfer(r);if(i===En)return s.UNSIGNED_BYTE;if(i===tl)return s.UNSIGNED_SHORT_4_4_4_4;if(i===nl)return s.UNSIGNED_SHORT_5_5_5_1;if(i===ch)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===hh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===ah)return s.BYTE;if(i===lh)return s.SHORT;if(i===Sr)return s.UNSIGNED_SHORT;if(i===el)return s.INT;if(i===Kn)return s.UNSIGNED_INT;if(i===In)return s.FLOAT;if(i===Zn)return s.HALF_FLOAT;if(i===uh)return s.ALPHA;if(i===dh)return s.RGB;if(i===Fn)return s.RGBA;if(i===Ri)return s.DEPTH_COMPONENT;if(i===Oi)return s.DEPTH_STENCIL;if(i===il)return s.RED;if(i===sl)return s.RED_INTEGER;if(i===ns)return s.RG;if(i===rl)return s.RG_INTEGER;if(i===ol)return s.RGBA_INTEGER;if(i===bo||i===Eo||i===To||i===wo)if(a===ht)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===bo)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Eo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===To)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===wo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===bo)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Eo)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===To)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===wo)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===al||i===ll||i===cl||i===hl)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===al)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ll)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===cl)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===hl)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ul||i===dl||i===fl||i===pl||i===ml||i===Ao||i===gl)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(i===ul||i===dl)return a===ht?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===fl)return a===ht?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(i===pl)return o.COMPRESSED_R11_EAC;if(i===ml)return o.COMPRESSED_SIGNED_R11_EAC;if(i===Ao)return o.COMPRESSED_RG11_EAC;if(i===gl)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===xl||i===_l||i===yl||i===vl||i===Ml||i===Sl||i===bl||i===El||i===Tl||i===wl||i===Al||i===Rl||i===Cl||i===Il)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(i===xl)return a===ht?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===_l)return a===ht?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===yl)return a===ht?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===vl)return a===ht?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ml)return a===ht?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Sl)return a===ht?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===bl)return a===ht?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===El)return a===ht?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Tl)return a===ht?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===wl)return a===ht?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Al)return a===ht?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Rl)return a===ht?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Cl)return a===ht?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Il)return a===ht?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Pl||i===Ll||i===Nl)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(i===Pl)return a===ht?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ll)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Nl)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Dl||i===Ul||i===Ro||i===Fl)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(i===Dl)return o.COMPRESSED_RED_RGTC1_EXT;if(i===Ul)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ro)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Fl)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ls?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:n}}var qy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Yy=`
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

}`,Fh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){let i=new co(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let n=t.cameras[0].viewport,i=new li({vertexShader:qy,fragmentShader:Yy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Fe(new Sn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Oh=class extends qn{constructor(t,n){super();let i=this,r=null,o=1,a=null,l="local-floor",c=1,h=null,u=null,d=null,f=null,p=null,m=null,_=typeof XRWebGLBinding<"u",g=new Fh,x={},M=n.getContextAttributes(),T=null,b=null,R=[],A=[],y=new ze,E=null,F=null,N=new qt;N.viewport=new pt;let U=new qt;U.viewport=new pt;let O=[N,U],Z=new Ya,P=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ye=R[Q];return ye===void 0&&(ye=new cr,R[Q]=ye),ye.getTargetRaySpace()},this.getControllerGrip=function(Q){let ye=R[Q];return ye===void 0&&(ye=new cr,R[Q]=ye),ye.getGripSpace()},this.getHand=function(Q){let ye=R[Q];return ye===void 0&&(ye=new cr,R[Q]=ye),ye.getHandSpace()};function j(Q){let ye=A.indexOf(Q.inputSource);if(ye===-1)return;let be=R[ye];be!==void 0&&(be.update(Q.inputSource,Q.frame,h||a),be.dispatchEvent({type:Q.type,data:Q.inputSource}))}function Y(){r.removeEventListener("select",j),r.removeEventListener("selectstart",j),r.removeEventListener("selectend",j),r.removeEventListener("squeeze",j),r.removeEventListener("squeezestart",j),r.removeEventListener("squeezeend",j),r.removeEventListener("end",Y),r.removeEventListener("inputsourceschange",ce);for(let Q=0;Q<R.length;Q++){let ye=A[Q];ye!==null&&(A[Q]=null,R[Q].disconnect(ye))}P=null,K=null,g.reset();for(let Q in x)delete x[Q];if(t.setRenderTarget(T),p=null,f=null,d=null,r=null,b=null,Ge.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(y.width,y.height,!1),F!==null){let Q=F.camera;Q.fov=F.fov,Q.zoom=F.zoom,Q.updateProjectionMatrix(),F=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){o=Q,i.isPresenting===!0&&Ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){l=Q,i.isPresenting===!0&&Ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(Q){h=Q},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(r,n)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(Q){if(r=Q,r!==null){if(T=t.getRenderTarget(),r.addEventListener("select",j),r.addEventListener("selectstart",j),r.addEventListener("selectend",j),r.addEventListener("squeeze",j),r.addEventListener("squeezestart",j),r.addEventListener("squeezeend",j),r.addEventListener("end",Y),r.addEventListener("inputsourceschange",ce),M.xrCompatible!==!0&&await n.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(y),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,se=null,oe=null;M.depth&&(oe=M.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,be=M.stencil?Oi:Ri,se=M.stencil?Ls:Kn);let pe={colorFormat:n.RGBA8,depthFormat:oe,scaleFactor:o};d=this.getBinding(),f=d.createProjectionLayer(pe),r.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),b=new Cn(f.textureWidth,f.textureHeight,{format:Fn,type:En,depthTexture:new Pi(f.textureWidth,f.textureHeight,se,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let be={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:o};p=new XRWebGLLayer(r,n,be),r.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new Cn(p.framebufferWidth,p.framebufferHeight,{format:Fn,type:En,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),h=null,a=await r.requestReferenceSpace(l),Ge.setContext(r),Ge.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ce(Q){for(let ye=0;ye<Q.removed.length;ye++){let be=Q.removed[ye],se=A.indexOf(be);se>=0&&(A[se]=null,R[se].disconnect(be))}for(let ye=0;ye<Q.added.length;ye++){let be=Q.added[ye],se=A.indexOf(be);if(se===-1){for(let pe=0;pe<R.length;pe++)if(pe>=A.length){A.push(be),se=pe;break}else if(A[pe]===null){A[pe]=be,se=pe;break}if(se===-1)break}let oe=R[se];oe&&oe.connect(be)}}function $(Q,ye){ye===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ye.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(r===null)return;let ye=Q.near,be=Q.far;g.texture!==null&&(g.depthNear>0&&(ye=g.depthNear),g.depthFar>0&&(be=g.depthFar)),Z.near=U.near=N.near=ye,Z.far=U.far=N.far=be,(P!==Z.near||K!==Z.far)&&(r.updateRenderState({depthNear:Z.near,depthFar:Z.far}),P=Z.near,K=Z.far),Z.layers.mask=Q.layers.mask|6,N.layers.mask=Z.layers.mask&-5,U.layers.mask=Z.layers.mask&-3;let se=Q.parent,oe=Z.cameras;$(Z,se);for(let pe=0;pe<oe.length;pe++)$(oe[pe],se);Z.projectionMatrix.copy(N.projectionMatrix),Z.projectionMatrixInverse.copy(N.projectionMatrixInverse),F===null&&Q.isPerspectiveCamera&&(F={camera:Q,fov:Q.fov,zoom:Q.zoom}),te(Q,Z,se)};function te(Q,ye,be){be===null?Q.matrix.copy(ye.matrixWorld):(Q.matrix.copy(be.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ye.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ye.projectionMatrix),Q.projectionMatrixInverse.copy(ye.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=ys*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return Z},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(Q){c=Q,f!==null&&(f.fixedFoveation=Q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(Z)},this.getCameraTexture=function(Q){return x[Q]};let re=null;function Te(Q,ye){if(u=ye.getViewerPose(h||a),m=ye,u!==null){let be=u.views;p!==null&&(t.setRenderTargetFramebuffer(b,p.framebuffer),t.setRenderTarget(b));let se=!1;be.length!==Z.cameras.length&&(Z.cameras.length=0,se=!0);for(let Ae=0;Ae<be.length;Ae++){let Ze=be[Ae],Ye=null;if(p!==null)Ye=p.getViewport(Ze);else{let Ke=d.getViewSubImage(f,Ze);Ye=Ke.viewport,Ae===0&&(t.setRenderTargetTextures(b,Ke.colorTexture,Ke.depthStencilTexture),t.setRenderTarget(b))}let Xe=O[Ae];Xe===void 0&&(Xe=new qt,Xe.layers.enable(Ae),Xe.viewport=new pt,O[Ae]=Xe),Xe.matrix.fromArray(Ze.transform.matrix),Xe.matrix.decompose(Xe.position,Xe.quaternion,Xe.scale),Xe.projectionMatrix.fromArray(Ze.projectionMatrix),Xe.projectionMatrixInverse.copy(Xe.projectionMatrix).invert(),Xe.viewport.set(Ye.x,Ye.y,Ye.width,Ye.height),Ae===0&&(Z.matrix.copy(Xe.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale)),se===!0&&Z.cameras.push(Xe)}let oe=r.enabledFeatures;if(oe&&oe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){d=i.getBinding();let Ae=d.getDepthInformation(be[0]);Ae&&Ae.isValid&&Ae.texture&&g.init(Ae,r.renderState)}if(oe&&oe.includes("camera-access")&&_){t.state.unbindTexture(),d=i.getBinding();for(let Ae=0;Ae<be.length;Ae++){let Ze=be[Ae].camera;if(Ze){let Ye=x[Ze];Ye||(Ye=new co,x[Ze]=Ye);let Xe=d.getCameraImage(Ze);Ye.sourceTexture=Xe}}}}for(let be=0;be<R.length;be++){let se=A[be],oe=R[be];se!==null&&oe!==void 0&&oe.update(se,ye,h||a)}re&&re(Q,ye),ye.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ye}),m=null}let Ge=new tp;Ge.setAnimationLoop(Te),this.setAnimationLoop=function(Q){re=Q},this.dispose=function(){}}},Ky=new He,up=new We;up.set(-1,0,0,0,1,0,0,0,1);function Zy(s,t){function n(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function i(g,x){x.color.getRGB(g.fogColor.value,Eh(s)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function r(g,x,M,T,b){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?o(g,x):x.isMeshLambertMaterial?(o(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(o(g,x),d(g,x)):x.isMeshPhongMaterial?(o(g,x),u(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(o(g,x),f(g,x),x.isMeshPhysicalMaterial&&p(g,x,b)):x.isMeshMatcapMaterial?(o(g,x),m(g,x)):x.isMeshDepthMaterial?o(g,x):x.isMeshDistanceMaterial?(o(g,x),_(g,x)):x.isMeshNormalMaterial?o(g,x):x.isLineBasicMaterial?(a(g,x),x.isLineDashedMaterial&&l(g,x)):x.isPointsMaterial?c(g,x,M,T):x.isSpriteMaterial?h(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function o(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,n(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,n(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,n(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===rn&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,n(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===rn&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,n(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,n(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,n(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let M=t.get(x),T=M.envMap,b=M.envMapRotation;T&&(g.envMap.value=T,g.envMapRotation.value.setFromMatrix4(Ky.makeRotationFromEuler(b)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(up),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,n(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,n(x.aoMap,g.aoMapTransform))}function a(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,n(x.map,g.mapTransform))}function l(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function c(g,x,M,T){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*M,g.scale.value=T*.5,x.map&&(g.map.value=x.map,n(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,n(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function h(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,n(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,n(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function u(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function d(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function f(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,n(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,n(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function p(g,x,M){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,n(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,n(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,n(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,n(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,n(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,n(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===rn&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,n(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,n(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,n(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,n(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,n(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,n(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,n(x.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,x){x.matcap&&(g.matcap.value=x.matcap)}function _(g,x){let M=t.get(x).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Jy(s,t,n,i){let r={},o={};function a(M,T){let b=T.program;i.uniformBlockBinding(M,b,r[M.id])}function l(M,T){let b=r[M.id];b===void 0&&(m(M),b=c(M),r[M.id]=b,M.addEventListener("dispose",g));let R=T.program;i.updateUBOMapping(M,R);let A=t.render.frame;o[M.id]!==A&&(h(M),o[M.id]=A)}function c(M){let T=s.createBuffer(),b=M.__size,R=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,T),s.bufferData(s.UNIFORM_BUFFER,b,R),s.bindBuffer(s.UNIFORM_BUFFER,null),T}function h(M){let T=r[M.id],b=M.uniforms,R=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,T);for(let A=0,y=b.length;A<y;A++){let E=b[A];if(Array.isArray(E))for(let F=0,N=E.length;F<N;F++)u(E[F],A,F,R);else u(E,A,0,R)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(M,T,b,R){if(f(M,T,b,R)===!0){let A=M.__offset,y=M.value;if(Array.isArray(y)){let E=0;for(let F=0;F<y.length;F++){let N=y[F],U=_(N,!0);d(N,M.__data,E),E+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else d(y,M.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,A,M.__data)}}function d(M,T,b){typeof M=="number"||typeof M=="boolean"?T[b]=M:M.isMatrix3?(T[b]=M.elements[0],T[b+1]=M.elements[1],T[b+2]=M.elements[2],T[b+3]=0,T[b+4]=M.elements[3],T[b+5]=M.elements[4],T[b+6]=M.elements[5],T[b+7]=0,T[b+8]=M.elements[6],T[b+9]=M.elements[7],T[b+10]=M.elements[8],T[b+11]=0):ArrayBuffer.isView(M)?T.set(M.subarray(0,T.length-b),b):M.toArray(T,b)}function f(M,T,b,R){let A=M.value,y=T+"_"+b;if(Array.isArray(A)){R[y]===void 0&&(R[y]=[]);let E=R[y],F=!1;for(let N=0;N<A.length;N++)p(A[N],E,N)===!0&&(F=!0);return F}return p(A,R,y)}function p(M,T,b){if(T[b]===void 0)return typeof M=="number"||typeof M=="boolean"?T[b]=M:ArrayBuffer.isView(M)?T[b]=M.slice():T[b]=M.clone(),!0;{let R=T[b];if(typeof M=="number"||typeof M=="boolean"){if(R!==M)return T[b]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(R.equals(M)===!1)return R.copy(M),!0}}return!1}function m(M){let T=M.uniforms,b=0,R=16;for(let y=0,E=T.length;y<E;y++){let F=Array.isArray(T[y])?T[y]:[T[y]];for(let N=0,U=F.length;N<U;N++){let O=F[N],Z=Array.isArray(O.value)?O.value:[O.value],P=Array.isArray(T[y])||Array.isArray(O.value),K=b;for(let Y=0,ce=Z.length;Y<ce;Y++){let $=Z[Y],te=_($,P),re=b%R,Te=re%te.boundary,Ge=re+Te;b+=Te,Ge!==0&&R-Ge<te.storage&&(b+=R-Ge),Y===0&&(K=b),b+=te.storage}let j=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new j((b-K)/Float32Array.BYTES_PER_ELEMENT),O.__offset=K}}let A=b%R;return A>0&&(b+=R-A),M.__size=b,M.__cache={},this}function _(M,T){let b={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(b.boundary=4,b.storage=4):M.isVector2?(b.boundary=8,b.storage=8):M.isVector3||M.isColor?(b.boundary=16,b.storage=12):M.isVector4?(b.boundary=16,b.storage=16):M.isMatrix3?(b.boundary=16,b.storage=48):M.isMatrix4?(b.boundary=16,b.storage=64):M.isTexture?Ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(b.boundary=16,b.storage=M.byteLength):Ne("WebGLRenderer: Unsupported uniform value type.",M),T===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function g(M){let T=M.target;T.removeEventListener("dispose",g),s.deleteBuffer(r[T.id]),delete r[T.id],delete o[T.id]}function x(){for(let M in r)s.deleteBuffer(r[M]);r={},o={}}return{bind:a,update:l,dispose:x}}var $y=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),pi=null;function jy(){return pi===null&&(pi=new fr($y,16,16,ns,Zn),pi.name="DFG_LUT",pi.minFilter=Yt,pi.magFilter=Yt,pi.wrapS=Ln,pi.wrapT=Ln,pi.generateMipmaps=!1,pi.needsUpdate=!0),pi}var Gl=class{constructor(t={}){let{canvas:n=wf(),context:i=null,depth:r=!0,stencil:o=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:p=En}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let _=p,g=new Set([ol,rl,sl]),x=new Set([En,Kn,Sr,Ls,tl,nl]),M=new Uint32Array(4),T=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},R=null,A=null,y=[],E=[],F=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,U=!1,O=null,Z=null,P=null,K=null;this._outputColorSpace=yt;let j=0,Y=0,ce=null,$=-1,te=null,re=new pt,Te=new pt,Ge=null,Q=new Ee(0),ye=0,be=n.width,se=n.height,oe=1,pe=null,we=null,Ae=new pt(0,0,be,se),Ze=new pt(0,0,be,se),Ye=!1,Xe=new $i,Ke=new Ua,dt=!1,At=!1,ne=new He,St=new I,$e=new pt,It={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ft=!1;function zt(){return ce===null?oe:1}let L=i;function it(S,D){return n.getContext(S,D)}let gt,at,me,Vt,Be,Ve,w,v,B,ae,ee,ge,ie,G,X,le,C,J,W,he,de,fe,Pe;try{let S={alpha:!0,depth:r,stencil:o,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"187"}`),n.addEventListener("webglcontextlost",Ue,!1),n.addEventListener("webglcontextrestored",Je,!1),n.addEventListener("webglcontextcreationerror",ve,!1),L===null){let D="webgl2";if(L=it(D,S),L===null)throw it(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}je()}catch(S){throw n.removeEventListener("webglcontextlost",Ue,!1),n.removeEventListener("webglcontextrestored",Je,!1),n.removeEventListener("webglcontextcreationerror",ve,!1),ke("WebGLRenderer: "+S.message),S}function je(){gt=new c_(L),gt.init(),de=new Xy(L,gt),at=new jx(L,gt,t,de),me=new Vy(L,gt),at.reversedDepthBuffer&&f&&me.buffers.depth.setReversed(!0),Z=L.createFramebuffer(),P=L.createFramebuffer(),K=L.createFramebuffer(),Vt=new d_(L),Be=new Cy,Ve=new Wy(L,gt,me,Be,at,de,Vt),w=new l_(N),v=new pg(L),fe=new Jx(L,v),B=new h_(L,v,Vt,fe),ae=new p_(L,B,v,fe,Vt),J=new f_(L,at,Ve),X=new Qx(Be),ee=new Ry(N,w,gt,at,fe,X),ge=new Zy(N,Be),ie=new Py,G=new Oy(gt),C=new Zx(N,w,me,ae,m,c),le=new Gy(N,ae,at),Pe=new Jy(L,Vt,at,me),W=new $x(L,gt,Vt),he=new u_(L,gt,Vt),Vt.programs=ee.programs,N.capabilities=at,N.extensions=gt,N.properties=Be,N.renderLists=ie,N.shadowMap=le,N.state=me,N.info=Vt}_!==En&&(F=new g_(_,n.width,n.height,l,r,o));let ue=new Oh(N,L);this.xr=ue,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let S=gt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=gt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(S){S!==void 0&&(oe=S,this.setSize(be,se,!1))},this.getSize=function(S){return S.set(be,se)},this.setSize=function(S,D,q=!0){if(ue.isPresenting){Ne("WebGLRenderer: Can't change size while VR device is presenting.");return}be=S,se=D,n.width=Math.floor(S*oe),n.height=Math.floor(D*oe),q===!0&&(n.style.width=S+"px",n.style.height=D+"px"),F!==null&&F.setSize(n.width,n.height),this.setViewport(0,0,S,D)},this.getDrawingBufferSize=function(S){return S.set(be*oe,se*oe).floor()},this.setDrawingBufferSize=function(S,D,q){be=S,se=D,oe=q,n.width=Math.floor(S*q),n.height=Math.floor(D*q),this.setViewport(0,0,S,D)},this.setEffects=function(S){if(_===En){ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let D=0;D<S.length;D++)if(S[D].isOutputPass===!0){Ne("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(re)},this.getViewport=function(S){return S.copy(Ae)},this.setViewport=function(S,D,q,z){S.isVector4?Ae.set(S.x,S.y,S.z,S.w):Ae.set(S,D,q,z),me.viewport(re.copy(Ae).multiplyScalar(zt()).round())},this.getScissor=function(S){return S.copy(Ze)},this.setScissor=function(S,D,q,z){S.isVector4?Ze.set(S.x,S.y,S.z,S.w):Ze.set(S,D,q,z),me.scissor(Te.copy(Ze).multiplyScalar(zt()).round())},this.getScissorTest=function(){return Ye},this.setScissorTest=function(S){me.setScissorTest(Ye=S)},this.setOpaqueSort=function(S){pe=S},this.setTransparentSort=function(S){we=S},this.getClearColor=function(S){return S.copy(C.getClearColor())},this.setClearColor=function(){C.setClearColor(...arguments)},this.getClearAlpha=function(){return C.getClearAlpha()},this.setClearAlpha=function(){C.setClearAlpha(...arguments)},this.clear=function(S=!0,D=!0,q=!0){let z=0;if(S){let H=!1;if(ce!==null){let _e=ce.texture.format;H=g.has(_e)}if(H){let _e=ce.texture.type,Re=x.has(_e),xe=C.getClearColor(),Se=C.getClearAlpha(),Le=xe.r,qe=xe.g,st=xe.b;Re?(M[0]=Le,M[1]=qe,M[2]=st,M[3]=Se,L.clearBufferuiv(L.COLOR,0,M)):(T[0]=Le,T[1]=qe,T[2]=st,T[3]=Se,L.clearBufferiv(L.COLOR,0,T))}else z|=L.COLOR_BUFFER_BIT}D&&(z|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(z|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&L.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),O=S},this.dispose=function(){n.removeEventListener("webglcontextlost",Ue,!1),n.removeEventListener("webglcontextrestored",Je,!1),n.removeEventListener("webglcontextcreationerror",ve,!1),C.dispose(),ie.dispose(),G.dispose(),Ve.dispose(),Be.dispose(),w.dispose(),ae.dispose(),B.dispose(),fe.dispose(),Pe.dispose(),ee.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",qu),ue.removeEventListener("sessionend",Yu),as.stop()};function Ue(S){S.preventDefault(),$r("WebGLRenderer: Context Lost."),U=!0}function Je(){$r("WebGLRenderer: Context Restored."),U=!1;let S=Vt.autoReset,D=le.enabled,q=le.autoUpdate,z=le.needsUpdate,H=le.type;je(),Vt.autoReset=S,le.enabled=D,le.autoUpdate=q,le.needsUpdate=z,le.type=H}function ve(S){ke("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function ft(S){let D=S.target;D.removeEventListener("dispose",ft),Qt(D)}function Qt(S){ki(S),Be.remove(S)}function ki(S){let D=Be.get(S).programs;D!==void 0&&(D.forEach(function(q){ee.releaseProgram(q)}),S.isShaderMaterial&&ee.releaseShaderCache(S))}this.renderBufferDirect=function(S,D,q,z,H,_e){D===null&&(D=It);let Re=H.isMesh&&H.matrixWorld.determinantAffine()<0,xe=am(S,D,q,z,H);me.setMaterial(z,Re);let Se=q.index,Le=1;if(z.wireframe===!0){if(Se=B.getWireframeAttribute(q),Se===void 0)return;Le=2}let qe=q.drawRange,st=q.attributes.position,Ce=qe.start*Le,rt=(qe.start+qe.count)*Le;_e!==null&&(Ce=Math.max(Ce,_e.start*Le),rt=Math.min(rt,(_e.start+_e.count)*Le)),Se!==null?(Ce=Math.max(Ce,0),rt=Math.min(rt,Se.count)):st!=null&&(Ce=Math.max(Ce,0),rt=Math.min(rt,st.count));let Wt=rt-Ce;if(Wt<0||Wt===1/0)return;fe.setup(H,z,xe,q,Se);let bt,_t=W;if(Se!==null&&(bt=v.get(Se),_t=he,_t.setIndex(bt)),H.isMesh)z.wireframe===!0?(me.setLineWidth(z.wireframeLinewidth*zt()),_t.setMode(L.LINES)):_t.setMode(L.TRIANGLES);else if(H.isLine){let ln=z.linewidth;ln===void 0&&(ln=1),me.setLineWidth(ln*zt()),H.isLineSegments?_t.setMode(L.LINES):H.isLineLoop?_t.setMode(L.LINE_LOOP):_t.setMode(L.LINE_STRIP)}else H.isPoints?_t.setMode(L.POINTS):H.isSprite&&_t.setMode(L.TRIANGLES);if(H.isBatchedMesh)if(gt.get("WEBGL_multi_draw"))_t.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let ln=H._multiDrawStarts,Ie=H._multiDrawCounts,pn=H._multiDrawCount,ct=Se?v.get(Se).bytesPerElement:1,ls=Be.get(z).currentProgram.getUniforms();for(let cn=0;cn<pn;cn++)ls.setValue(L,"_gl_DrawID",cn),_t.render(ln[cn]/ct,Ie[cn])}else if(H.isInstancedMesh)_t.renderInstances(Ce,Wt,H.count);else if(q.isInstancedBufferGeometry){let ln=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Ie=Math.min(q.instanceCount,ln);_t.renderInstances(Ce,Wt,Ie)}else _t.render(Ce,Wt)};function Xu(S,D,q,z){O!==null&&S.isNodeMaterial&&O.setObject(z,S),dt===!0&&X.setState(S,q,!1),S.transparent===!0&&S.side===Zt&&S.forceSinglePass===!1?(S.side=rn,S.needsUpdate=!0,Or(S,D,z),S.side=ui,S.needsUpdate=!0,Or(S,D,z),S.side=Zt):Or(S,D,z)}this.compile=function(S,D,q=null){q===null&&(q=S),O!==null&&O.renderStart(S,D,q),A=G.get(q),A.init(D),E.push(A),q.traverseVisible(function(H){H.isLight&&H.layers.test(D.layers)&&(A.pushLight(H),H.castShadow&&A.pushShadow(H))}),S!==q&&S.traverseVisible(function(H){H.isLight&&H.layers.test(D.layers)&&(A.pushLight(H),H.castShadow&&A.pushShadow(H))}),A.setupLights(),O!==null&&O.updateLights(A.state.lightsArray),At=this.localClippingEnabled,dt=X.init(this.clippingPlanes,At),dt===!0&&X.setGlobalState(this.clippingPlanes,D),O!==null&&le.render(A.state.shadowsArray,q,D);let z=new Set;return S.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let _e=H.material;if(_e)if(Array.isArray(_e))for(let Re=0;Re<_e.length;Re++){let xe=_e[Re];Xu(xe,q,D,H),z.add(xe)}else Xu(_e,q,D,H),z.add(_e)}),A=E.pop(),O!==null&&O.renderEnd(),z},this.compileAsync=function(S,D,q=null){let z=this.compile(S,D,q);return new Promise(H=>{function _e(){if(z.forEach(function(Re){let Se=Be.get(Re).currentProgram;(Se===void 0||Se.isReady())&&z.delete(Re)}),z.size===0){H(S);return}setTimeout(_e,10)}gt.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let fc=null;function rm(S){fc&&fc(S)}function qu(){as.stop()}function Yu(){as.start()}let as=new tp;as.setAnimationLoop(rm),typeof self<"u"&&as.setContext(self),this.setAnimationLoop=function(S){fc=S,ue.setAnimationLoop(S),S===null?as.stop():as.start()},ue.addEventListener("sessionstart",qu),ue.addEventListener("sessionend",Yu),this.render=function(S,D){if(D!==void 0&&D.isCamera!==!0){ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;O!==null&&O.renderStart(S,D);let q=ue.enabled===!0&&ue.isPresenting===!0,z=F!==null&&(ce===null||q)&&F.begin(N,ce);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(D),D=ue.getCamera()),S.isScene===!0&&S.onBeforeRender(N,S,D,ce),A=G.get(S,E.length),A.init(D),A.state.textureUnits=Ve.getTextureUnits(),E.push(A),ne.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?Ke.setFromArrayCamera(D):Xe.setFromProjectionMatrix(ne,Nn,D.reversedDepth),At=this.localClippingEnabled,dt=X.init(this.clippingPlanes,At),R=ie.get(S,y.length),R.init(),y.push(R),this.info.render.frame++,ue.enabled===!0&&ue.isPresenting===!0){let Re=N.xr.getDepthSensingMesh();Re!==null&&pc(Re,D,-1/0,N.sortObjects)}pc(S,D,0,N.sortObjects),R.finish(),O!==null&&O.updateLights(A.state.lightsArray),N.sortObjects===!0&&R.sort(pe,we),Ft=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,Ft&&C.addToRenderList(R,S),this.info.autoReset===!0&&this.info.reset(),dt===!0&&X.beginShadows();let H=A.state.shadowsArray;if(le.render(H,S,D),dt===!0&&X.endShadows(),(z&&F.hasRenderPass())===!1){let Re=R.opaque,xe=R.transmissive;if(A.setupLights(),D.isArrayCamera){let Se=D.cameras;if(xe.length>0)for(let Le=0,qe=Se.length;Le<qe;Le++){let st=Se[Le];Zu(Re,xe,S,st)}Ft&&C.render(S);for(let Le=0,qe=Se.length;Le<qe;Le++){let st=Se[Le];Ku(R,S,st,st.viewport)}}else xe.length>0&&Zu(Re,xe,S,D),Ft&&C.render(S),Ku(R,S,D)}ce!==null&&Y===0&&(Ve.updateMultisampleRenderTarget(ce),Ve.updateRenderTargetMipmap(ce)),z&&F.end(N),S.isScene===!0&&S.onAfterRender(N,S,D),fe.resetDefaultState(),$=-1,te=null,E.pop(),E.length>0?(A=E[E.length-1],Ve.setTextureUnits(A.state.textureUnits),dt===!0&&X.setGlobalState(N.clippingPlanes,A.state.camera)):A=null,y.pop(),y.length>0?R=y[y.length-1]:R=null,O!==null&&O.renderEnd()};function pc(S,D,q,z){if(S.visible===!1)return;if(S.layers.test(D.layers)){if(S.isGroup)q=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(D);else if(S.isLight)A.pushLight(S),S.castShadow&&A.pushShadow(S);else if(S.isSprite){let Re=D.isArrayCamera?Ke:Xe;if(!S.frustumCulled||S.intersectsFrustum(Re)){z&&$e.setFromMatrixPosition(S.matrixWorld).applyMatrix4(ne);let xe=ae.update(S),Se=S.material;Se.visible&&R.push(S,xe,Se,q,$e.z,null,D)}}else if(S.isMesh||S.isLine||S.isPoints){let Re=D.isArrayCamera?Ke:Xe;if(!S.frustumCulled||S.intersectsFrustum(Re)){let xe=ae.update(S),Se=S.material;if(z&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),$e.copy(S.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),$e.copy(xe.boundingSphere.center)),$e.applyMatrix4(S.matrixWorld).applyMatrix4(ne)),Array.isArray(Se)){let Le=xe.groups;for(let qe=0,st=Le.length;qe<st;qe++){let Ce=Le[qe],rt=Se[Ce.materialIndex];rt&&rt.visible&&R.push(S,xe,rt,q,$e.z,Ce,D)}}else Se.visible&&R.push(S,xe,Se,q,$e.z,null,D)}}}let _e=S.children;for(let Re=0,xe=_e.length;Re<xe;Re++)pc(_e[Re],D,q,z)}function Ku(S,D,q,z){let{opaque:H,transmissive:_e,transparent:Re}=S;A.setupLightsView(q),dt===!0&&X.setGlobalState(N.clippingPlanes,q),z&&me.viewport(re.copy(z)),H.length>0&&Jo(H,D,q),_e.length>0&&Jo(_e,D,q),Re.length>0&&Jo(Re,D,q),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function Zu(S,D,q,z){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[z.id]===void 0){let Ce=gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[z.id]=new Cn(1,1,{generateMipmaps:!0,type:Ce?Zn:En,minFilter:Un,samples:Math.max(4,at.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:et.workingColorSpace})}let _e=A.state.transmissionRenderTarget[z.id],Re=z.viewport||re;_e.setSize(Re.z*N.transmissionResolutionScale,Re.w*N.transmissionResolutionScale);let xe=N.getRenderTarget(),Se=N.getActiveCubeFace(),Le=N.getActiveMipmapLevel();N.setRenderTarget(_e),N.getClearColor(Q),ye=N.getClearAlpha(),ye<1&&N.setClearColor(16777215,.5),N.clear(),Ft&&C.render(q);let qe=N.toneMapping;N.toneMapping=di;let st=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),A.setupLightsView(z),dt===!0&&X.setGlobalState(N.clippingPlanes,z),Jo(S,q,z),Ve.updateMultisampleRenderTarget(_e),Ve.updateRenderTargetMipmap(_e),gt.has("WEBGL_multisampled_render_to_texture")===!1){let Ce=!1;for(let rt=0,Wt=D.length;rt<Wt;rt++){let bt=D[rt],{object:_t,geometry:ln,material:Ie,group:pn}=bt;if(Ie.side===Zt&&_t.layers.test(z.layers)){let ct=Ie.side;Ie.side=rn,Ie.needsUpdate=!0,Ju(_t,q,z,ln,Ie,pn),Ie.side=ct,Ie.needsUpdate=!0,Ce=!0}}Ce===!0&&(Ve.updateMultisampleRenderTarget(_e),Ve.updateRenderTargetMipmap(_e))}N.setRenderTarget(xe,Se,Le),N.setClearColor(Q,ye),st!==void 0&&(z.viewport=st),N.toneMapping=qe}function Jo(S,D,q){let z=D.isScene===!0?D.overrideMaterial:null;for(let H=0,_e=S.length;H<_e;H++){let Re=S[H],{object:xe,geometry:Se,group:Le}=Re,qe=Re.material;qe.allowOverride===!0&&z!==null&&(qe=z),xe.layers.test(q.layers)&&Ju(xe,D,q,Se,qe,Le)}}function Ju(S,D,q,z,H,_e){O!==null&&H.isNodeMaterial&&O.setObject(S,H),S.onBeforeRender(N,D,q,z,H,_e),S.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),H.onBeforeRender(N,D,q,z,S,_e),H.transparent===!0&&H.side===Zt&&H.forceSinglePass===!1?(H.side=rn,H.needsUpdate=!0,N.renderBufferDirect(q,D,z,H,S,_e),H.side=ui,H.needsUpdate=!0,N.renderBufferDirect(q,D,z,H,S,_e),H.side=Zt):N.renderBufferDirect(q,D,z,H,S,_e),S.onAfterRender(N,D,q,z,H,_e)}function $u(S){let D=0;for(let q of S)q.texture!==null&&D++;return D}function Or(S,D,q){D.isScene!==!0&&(D=It);let z=Be.get(S),H=A.state.lights,_e=A.state.shadowsArray,Re=H.state.version,xe=ee.getParameters(S,H.state,_e,D,q,A.state.lightProbeGridArray),Se=ee.getProgramCacheKey(xe),Le=z.programs;z.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?D.environment:null,z.fog=D.fog;let qe=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;z.envMap=w.get(S.envMap||z.environment,qe),z.envMapRotation=z.environment!==null&&S.envMap===null?D.environmentRotation:S.envMapRotation,Le===void 0&&(S.addEventListener("dispose",ft),Le=new Map,z.programs=Le,z.programVariants=new Map);let st=Le.get(Se);if(st!==void 0){if(z.currentProgram===st&&z.lightsStateVersion===Re)return Qu(S,xe),st}else xe.uniforms=ee.getUniforms(S),O!==null&&S.isNodeMaterial&&O.build(S,q,xe),S.onBeforeCompile(xe,N),st=ee.acquireProgram(xe,Se),Le.set(Se,st),z.uniforms=xe.uniforms;let Ce=z.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ce.clippingPlanes=X.uniform),Qu(S,xe),z.needsLights=cm(S),z.lightsStateVersion=Re,z.needsLights&&(Ce.ambientLightColor.value=H.state.ambient,Ce.lightProbe.value=H.state.probe,Ce.sunLights.value=H.state.sun,Ce.sunLightShadows.value=H.state.sunShadow,Ce.directionalLights.value=H.state.directional,Ce.directionalLightShadows.value=H.state.directionalShadow,Ce.spotLights.value=H.state.spot,Ce.spotLightShadows.value=H.state.spotShadow,Ce.rectAreaLights.value=H.state.rectArea,Ce.ltc_1.value=H.state.rectAreaLTC1,Ce.ltc_2.value=H.state.rectAreaLTC2,Ce.pointLights.value=H.state.point,Ce.pointLightShadows.value=H.state.pointShadow,Ce.hemisphereLights.value=H.state.hemi,Ce.sunShadowMatrix.value=H.state.sunShadowMatrix,Ce.sunShadowCascade.value=H.state.sunShadowCascade,Ce.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ce.spotLightMatrix.value=H.state.spotLightMatrix,Ce.spotLightMap.value=H.state.spotLightMap,Ce.pointShadowMatrix.value=H.state.pointShadowMatrix),z.numLightProbeGrids=$u(A.state.lightProbeGridArray),z.currentProgram=st,z.uniformsList=null,st}function om(S,D,q,z,H){let _e=Be.get(S),Re=_e.currentProgram.id+","+z+","+H,xe=_e.programVariants.get(Re);return xe===void 0?(xe=Or(S,D,q),_e.programVariants.set(Re,xe)):(_e.currentProgram=xe,_e.uniformsList=null,_e.outputColorSpace=z,_e.toneMapping=H),xe}function ju(S){if(S.uniformsList===null){let D=S.currentProgram.getUniforms();S.uniformsList=Er.seqWithValue(D.seq,S.uniforms)}return S.uniformsList}function Qu(S,D){let q=Be.get(S);q.outputColorSpace=D.outputColorSpace,q.batching=D.batching,q.batchingColor=D.batchingColor,q.instancing=D.instancing,q.instancingColor=D.instancingColor,q.instancingMorph=D.instancingMorph,q.skinning=D.skinning,q.morphTargets=D.morphTargets,q.morphNormals=D.morphNormals,q.morphColors=D.morphColors,q.morphTargetsCount=D.morphTargetsCount,q.numClippingPlanes=D.numClippingPlanes,q.numIntersection=D.numClipIntersection,q.vertexAlphas=D.vertexAlphas,q.vertexTangents=D.vertexTangents,q.toneMapping=D.toneMapping}function am(S,D,q,z,H){D.isScene!==!0&&(D=It),Ve.resetTextureUnits();let _e=D.fog,Re=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?D.environment:null,xe=ce===null?N.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:et.workingColorSpace,Se=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Le=w.get(z.envMap||Re,Se),qe=z.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,st=!!q.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Ce=!!q.morphAttributes.position,rt=!!q.morphAttributes.normal,Wt=!!q.morphAttributes.color,bt=di;z.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(bt=N.toneMapping);let _t=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ln=_t!==void 0?_t.length:0,Ie=Be.get(z),pn=A.state.lights;if(dt===!0&&(At===!0||S!==te)){let Pt=S===te&&z.id===$;X.setState(z,S,Pt)}let ct=!1,ls=!1;z.version===Ie.__version?Ie.needsLights&&Ie.lightsStateVersion!==pn.state.version||H.isBatchedMesh&&Ie.batching===!1||!H.isBatchedMesh&&Ie.batching===!0||H.isBatchedMesh&&Ie.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Ie.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Ie.instancing===!1||!H.isInstancedMesh&&Ie.instancing===!0||H.isSkinnedMesh&&Ie.skinning===!1||!H.isSkinnedMesh&&Ie.skinning===!0||H.isInstancedMesh&&Ie.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ie.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ie.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ie.instancingMorph===!1&&H.morphTexture!==null||Ie.envMap!==Le||z.fog===!0&&Ie.fog!==_e||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==X.numPlanes||Ie.numIntersection!==X.numIntersection)||Ie.vertexAlphas!==qe||Ie.vertexTangents!==st||Ie.morphTargets!==Ce||Ie.morphNormals!==rt||Ie.morphColors!==Wt||Ie.morphTargetsCount!==ln||Ie.numLightProbeGrids!==$u(A.state.lightProbeGridArray)?ct=!0:(Ie.outputColorSpace!==xe||Ie.toneMapping!==bt)&&(ls=!0):(ct=!0,Ie.__version=z.version);let cn=Ie.currentProgram;(ct===!0||ls===!0)&&(cn=ls===!0?om(z,D,H,xe,bt):Or(z,D,H),O&&z.isNodeMaterial&&O.onUpdateProgram(z,cn,Ie));let $o=!1,Gi=!1,cs=!1,ot=cn.getUniforms(),sn=Ie.uniforms;if(me.useProgram(cn.program)&&($o=!0,Gi=!0,cs=!0),z.id!==$&&($=z.id,Gi=!0),$o||te!==S){me.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),ot.setValue(L,"projectionMatrix",S.projectionMatrix),ot.setValue(L,"viewMatrix",S.matrixWorldInverse);let en=ot.map.cameraPosition;en!==void 0&&en.setValue(L,St.setFromMatrixPosition(S.matrixWorld)),at.logarithmicDepthBuffer&&ot.setValue(L,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&ot.setValue(L,"isOrthographic",S.isOrthographicCamera===!0),te!==S&&(te=S,Gi=!0,cs=!0)}if(Ie.needsLights&&(pn.state.sunShadowMap.length>0&&ot.setValue(L,"sunShadowMap",pn.state.sunShadowMap,Ve),pn.state.directionalShadowMap.length>0&&ot.setValue(L,"directionalShadowMap",pn.state.directionalShadowMap,Ve),pn.state.spotShadowMap.length>0&&ot.setValue(L,"spotShadowMap",pn.state.spotShadowMap,Ve),pn.state.pointShadowMap.length>0&&ot.setValue(L,"pointShadowMap",pn.state.pointShadowMap,Ve)),H.isSkinnedMesh){ot.setOptional(L,H,"bindMatrix"),ot.setOptional(L,H,"bindMatrixInverse");let Pt=H.skeleton;Pt&&(Pt.boneTexture===null&&Pt.computeBoneTexture(),ot.setValue(L,"boneTexture",Pt.boneTexture,Ve))}H.isBatchedMesh&&(ot.setOptional(L,H,"batchingTexture"),ot.setValue(L,"batchingTexture",H._matricesTexture,Ve),ot.setOptional(L,H,"batchingIdTexture"),ot.setValue(L,"batchingIdTexture",H._indirectTexture,Ve),ot.setOptional(L,H,"batchingColorTexture"),H._colorsTexture!==null&&ot.setValue(L,"batchingColorTexture",H._colorsTexture,Ve));let kn=q.morphAttributes;if((kn.position!==void 0||kn.normal!==void 0||kn.color!==void 0)&&J.update(H,q,cn),(Gi||Ie.receiveShadow!==H.receiveShadow)&&(Ie.receiveShadow=H.receiveShadow,ot.setValue(L,"receiveShadow",H.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&D.environment!==null&&(sn.envMapIntensity.value=D.environmentIntensity),sn.dfgLUT!==void 0&&(sn.dfgLUT.value=jy()),Gi){if(ot.setValue(L,"toneMappingExposure",N.toneMappingExposure),Ie.needsLights&&lm(sn,cs),_e&&z.fog===!0&&ge.refreshFogUniforms(sn,_e),ge.refreshMaterialUniforms(sn,z,oe,se,A.state.transmissionRenderTarget[S.id]),Ie.needsLights&&Ie.numLightProbeGrids>0){let Pt=b,en=0;for(let vi of A.state.lightProbeGridArray)vi.texture!==null&&(Pt.textures[en]=vi.texture,Pt.min[en]=vi.boundingBox.min,Pt.max[en]=vi.boundingBox.max,Pt.resolution[en]=vi.resolution,en++);for(let vi in Pt)Pt[vi].length=en;sn.probesSH.value=Pt.textures,sn.probesMin.value=Pt.min,sn.probesMax.value=Pt.max,sn.probesResolution.value=Pt.resolution}Er.upload(L,ju(Ie),sn,Ve)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Er.upload(L,ju(Ie),sn,Ve),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&ot.setValue(L,"center",H.center),ot.setValue(L,"modelViewMatrix",H.modelViewMatrix),ot.setValue(L,"normalMatrix",H.normalMatrix),ot.setValue(L,"modelMatrix",H.matrixWorld),z.uniformsGroups!==void 0){let Pt=z.uniformsGroups;for(let en=0,vi=Pt.length;en<vi;en++){let td=Pt[en];Pe.update(td,cn),Pe.bind(td,cn)}}return cn}function lm(S,D){S.ambientLightColor.needsUpdate=D,S.lightProbe.needsUpdate=D,S.sunLights.needsUpdate=D,S.sunLightShadows.needsUpdate=D,S.directionalLights.needsUpdate=D,S.directionalLightShadows.needsUpdate=D,S.pointLights.needsUpdate=D,S.pointLightShadows.needsUpdate=D,S.spotLights.needsUpdate=D,S.spotLightShadows.needsUpdate=D,S.rectAreaLights.needsUpdate=D,S.hemisphereLights.needsUpdate=D}function cm(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return ce},this.setRenderTargetTextures=function(S,D,q){let z=Be.get(S);z.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Be.get(S.texture).__webglTexture=D,Be.get(S.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:q,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,D){let q=Be.get(S);q.__webglFramebuffer=D,q.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(S,D=0,q=0){ce=S,j=D,Y=q;let z=null,H=!1,_e=!1;if(S){let xe=Be.get(S);if(xe.__useDefaultFramebuffer!==void 0){me.bindFramebuffer(L.FRAMEBUFFER,xe.__webglFramebuffer),re.copy(S.viewport),Te.copy(S.scissor),Ge=S.scissorTest,me.viewport(re),me.scissor(Te),me.setScissorTest(Ge),$=-1;return}else if(xe.__webglFramebuffer===void 0)Ve.setupRenderTarget(S);else if(xe.__hasExternalTextures)Ve.rebindTextures(S,Be.get(S.texture).__webglTexture,Be.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let qe=S.depthTexture;if(xe.__boundDepthTexture!==qe){if(qe!==null&&Be.has(qe)&&(S.width!==qe.image.width||S.height!==qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(S)}}let Se=S.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(_e=!0);let Le=Be.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Le[D])?z=Le[D][q]:z=Le[D],H=!0):S.samples>0&&Ve.useMultisampledRTT(S)===!1?z=Be.get(S).__webglMultisampledFramebuffer:Array.isArray(Le)?z=Le[q]:z=Le,re.copy(S.viewport),Te.copy(S.scissor),Ge=S.scissorTest}else re.copy(Ae).multiplyScalar(oe).floor(),Te.copy(Ze).multiplyScalar(oe).floor(),Ge=Ye;if(q!==0&&(z=Z),me.bindFramebuffer(L.FRAMEBUFFER,z)&&me.drawBuffers(S,z),me.viewport(re),me.scissor(Te),me.setScissorTest(Ge),H){let xe=Be.get(S.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+D,xe.__webglTexture,q)}else if(_e){let xe=D;for(let Se=0;Se<S.textures.length;Se++){let Le=Be.get(S.textures[Se]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Se,Le.__webglTexture,q,xe)}}else if(S!==null&&q!==0){let xe=Be.get(S.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,xe.__webglTexture,q)}$=-1};function ed(S){let D=Be.get(S);return(D.__readFormat!==S.format||D.__readType!==S.type)&&(D.__readFormat=S.format,D.__readType=S.type,D.__formatReadable=at.textureFormatReadable(S.format),D.__typeReadable=at.textureTypeReadable(S.type)),D}this.readRenderTargetPixels=function(S,D,q,z,H,_e,Re,xe=0){if(!(S&&S.isWebGLRenderTarget)){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=Be.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Re!==void 0&&(Se=Se[Re],Array.isArray(Se)&&(Se=Se[0])),Se){me.bindFramebuffer(L.FRAMEBUFFER,Se);try{let Le=S.textures[xe],qe=Le.format,st=Le.type;S.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+xe);let Ce=ed(Le);if(Ce.__formatReadable===!1){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ce.__typeReadable===!1){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=S.width-z&&q>=0&&q<=S.height-H&&L.readPixels(D,q,z,H,de.convert(qe),de.convert(st),_e)}finally{let Le=ce!==null?Be.get(ce).__webglFramebuffer:null;me.bindFramebuffer(L.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(S,D,q,z,H,_e,Re,xe=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=Be.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Re!==void 0&&(Se=Se[Re],Array.isArray(Se)&&(Se=Se[0])),Se)if(D>=0&&D<=S.width-z&&q>=0&&q<=S.height-H){me.bindFramebuffer(L.FRAMEBUFFER,Se);let Le=S.textures[xe],qe=Le.format,st=Le.type;S.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+xe);let Ce=ed(Le);if(Ce.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ce.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let rt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,rt),L.bufferData(L.PIXEL_PACK_BUFFER,_e.byteLength,L.STREAM_READ),L.readPixels(D,q,z,H,de.convert(qe),de.convert(st),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null);let Wt=ce!==null?Be.get(ce).__webglFramebuffer:null;me.bindFramebuffer(L.FRAMEBUFFER,Wt);let bt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Rf(L,bt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,rt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,_e),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(rt),L.deleteSync(bt),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,D=null,q=0){let z=Math.pow(2,-q),H=Math.floor(S.image.width*z),_e=Math.floor(S.image.height*z),Re=D!==null?D.x:0,xe=D!==null?D.y:0;Ve.setTexture2D(S,0),L.copyTexSubImage2D(L.TEXTURE_2D,q,0,0,Re,xe,H,_e),me.unbindTexture()},this.copyTextureToTexture=function(S,D,q=null,z=null,H=0,_e=0){let Re,xe,Se,Le,qe,st,Ce,rt,Wt,bt=S.isCompressedTexture?S.mipmaps[_e]:S.image;if(q!==null)Re=q.max.x-q.min.x,xe=q.max.y-q.min.y,Se=q.isBox3?q.max.z-q.min.z:1,Le=q.min.x,qe=q.min.y,st=q.isBox3?q.min.z:0;else{let ot=Math.pow(2,-H);Re=Math.floor(bt.width*ot),xe=Math.floor(bt.height*ot),S.isDataArrayTexture?Se=bt.depth:S.isData3DTexture?Se=Math.floor(bt.depth*ot):Se=1,Le=0,qe=0,st=0}z!==null?(Ce=z.x,rt=z.y,Wt=z.z):(Ce=0,rt=0,Wt=0);let _t=de.convert(D.format),ln=de.convert(D.type),Ie;D.isData3DTexture?(Ve.setTexture3D(D,0),Ie=L.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Ve.setTexture2DArray(D,0),Ie=L.TEXTURE_2D_ARRAY):(Ve.setTexture2D(D,0),Ie=L.TEXTURE_2D),me.activeTexture(L.TEXTURE0),me.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,D.flipY),me.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),me.pixelStorei(L.UNPACK_ALIGNMENT,D.unpackAlignment);let pn=me.getParameter(L.UNPACK_ROW_LENGTH),ct=me.getParameter(L.UNPACK_IMAGE_HEIGHT),ls=me.getParameter(L.UNPACK_SKIP_PIXELS),cn=me.getParameter(L.UNPACK_SKIP_ROWS),$o=me.getParameter(L.UNPACK_SKIP_IMAGES);me.pixelStorei(L.UNPACK_ROW_LENGTH,bt.width),me.pixelStorei(L.UNPACK_IMAGE_HEIGHT,bt.height),me.pixelStorei(L.UNPACK_SKIP_PIXELS,Le),me.pixelStorei(L.UNPACK_SKIP_ROWS,qe),me.pixelStorei(L.UNPACK_SKIP_IMAGES,st);let Gi=S.isDataArrayTexture||S.isData3DTexture,cs=D.isDataArrayTexture||D.isData3DTexture;if(S.isDepthTexture){let ot=Be.get(S),sn=Be.get(D),kn=Be.get(ot.__renderTarget),Pt=Be.get(sn.__renderTarget);me.bindFramebuffer(L.READ_FRAMEBUFFER,kn.__webglFramebuffer),me.bindFramebuffer(L.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let en=0;en<Se;en++)Gi&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Be.get(S).__webglTexture,H,st+en),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Be.get(D).__webglTexture,_e,Wt+en)),L.blitFramebuffer(Le,qe,Le+Re,qe+xe,Ce,rt,Ce+Re,rt+xe,L.DEPTH_BUFFER_BIT,L.NEAREST);me.bindFramebuffer(L.READ_FRAMEBUFFER,null),me.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(H!==0||S.isRenderTargetTexture||Be.has(S)){let ot=Be.get(S),sn=Be.get(D);me.bindFramebuffer(L.READ_FRAMEBUFFER,P),me.bindFramebuffer(L.DRAW_FRAMEBUFFER,K);for(let kn=0;kn<Se;kn++)Gi?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ot.__webglTexture,H,st+kn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ot.__webglTexture,H),cs?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,sn.__webglTexture,_e,Wt+kn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,sn.__webglTexture,_e),H!==0?L.blitFramebuffer(Le,qe,Le+Re,qe+xe,Ce,rt,Ce+Re,rt+xe,L.COLOR_BUFFER_BIT,L.NEAREST):cs?L.copyTexSubImage3D(Ie,_e,Ce,rt,Wt+kn,Le,qe,Re,xe):L.copyTexSubImage2D(Ie,_e,Ce,rt,Le,qe,Re,xe);me.bindFramebuffer(L.READ_FRAMEBUFFER,null),me.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else cs?S.isDataTexture||S.isData3DTexture?L.texSubImage3D(Ie,_e,Ce,rt,Wt,Re,xe,Se,_t,ln,bt.data):D.isCompressedArrayTexture?L.compressedTexSubImage3D(Ie,_e,Ce,rt,Wt,Re,xe,Se,_t,bt.data):L.texSubImage3D(Ie,_e,Ce,rt,Wt,Re,xe,Se,_t,ln,bt):S.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,_e,Ce,rt,Re,xe,_t,ln,bt.data):S.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,_e,Ce,rt,bt.width,bt.height,_t,bt.data):L.texSubImage2D(L.TEXTURE_2D,_e,Ce,rt,Re,xe,_t,ln,bt);me.pixelStorei(L.UNPACK_ROW_LENGTH,pn),me.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ct),me.pixelStorei(L.UNPACK_SKIP_PIXELS,ls),me.pixelStorei(L.UNPACK_SKIP_ROWS,cn),me.pixelStorei(L.UNPACK_SKIP_IMAGES,$o),_e===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&L.generateMipmap(Ie),me.unbindTexture()},this.initRenderTarget=function(S){Be.get(S).__webglFramebuffer===void 0&&Ve.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Ve.setTextureCube(S,0):S.isData3DTexture?Ve.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Ve.setTexture2DArray(S,0):Ve.setTexture2D(S,0),me.unbindTexture()},this.resetState=function(){j=0,Y=0,ce=null,me.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorSpace=et._getDrawingBufferColorSpace(t),n.unpackColorSpace=et._getUnpackColorSpace()}};function Fo(s,t=!1){let n=s[0].index!==null,i=new Set(Object.keys(s[0].attributes)),r=new Set(Object.keys(s[0].morphAttributes)),o={},a={},l=s[0].morphTargetsRelative,c=new Tt;c.morphTargetsRelative=l;let h=0;for(let u=0;u<s.length;++u){let d=s[u],f=0,p=0;if(n!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in d.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(d.attributes[m]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(l!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in d.morphAttributes){if(!r.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[m].length!==s[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(d.morphAttributes[m]),p++}if(p!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(n)m=d.index.count;else if(d.attributes.position!==void 0)m=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(h,m,u),h+=m}}if(n){let u=0,d=[];for(let f=0;f<s.length;++f){let p=s[f].index;for(let m=0;m<p.count;++m)d.push(p.getX(m)+u);u+=s[f].attributes.position.count}c.setIndex(d)}for(let u in o){let d=fp(o[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,d)}for(let u in a){let d=a[u][0].length;if(d!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<d;++f){let p=[];for(let _=0;_<a[u].length;++_)p.push(a[u][_][f]);let m=fp(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(m)}}}return c}function fp(s){let t,n,i,r=-1,o=0;for(let h=0;h<s.length;++h){let u=s[h];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0&&(n=u.itemSize),n!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=u.count*n}let a=new t(o),l=new Ht(a,n,i),c=0;for(let h=0;h<s.length;++h){let u=s[h];if(u.isInterleavedBufferAttribute){let d=c/n;for(let f=0,p=u.count;f<p;f++)for(let m=0;m<n;m++){let _=u.getComponent(f,m);l.setComponent(f+d,m,_)}}else a.set(u.array,c);c+=u.count*n}return r!==void 0&&(l.gpuType=r),l}function Bh(s,t){if(t===fh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(t===br||t===Io){let n=s.getIndex();if(n===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);s.setIndex(o),n=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let i=n.count-2,r=[];if(t===br)for(let o=1;o<=i;o++)r.push(n.getX(0)),r.push(n.getX(o)),r.push(n.getX(o+1));else for(let o=0;o<i;o++)o%2===0?(r.push(n.getX(o)),r.push(n.getX(o+1)),r.push(n.getX(o+2))):(r.push(n.getX(o+2)),r.push(n.getX(o+1)),r.push(n.getX(o)));return r.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(r),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),s}function Ar(s){let t=new Map,n=new Map,i=s.clone();return pp(s,i,function(r,o){t.set(o,r),n.set(r,o)}),i.traverse(function(r){if(!r.isSkinnedMesh)return;let o=r,a=t.get(r),l=a.skeleton.bones;o.skeleton=a.skeleton.clone(),o.bindMatrix.copy(a.bindMatrix),o.skeleton.bones=l.map(function(c){return n.get(c)}),o.bind(o.skeleton,o.bindMatrix)}),i}function pp(s,t,n){n(s,t);for(let i=0;i<s.children.length;i++)pp(s.children[i],t.children[i],n)}var ss=class extends hi{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(n){return new Xh(n)}),this.register(function(n){return new qh(n)}),this.register(function(n){return new Yh(n)}),this.register(function(n){return new nu(n)}),this.register(function(n){return new iu(n)}),this.register(function(n){return new su(n)}),this.register(function(n){return new Zh(n)}),this.register(function(n){return new Jh(n)}),this.register(function(n){return new $h(n)}),this.register(function(n){return new jh(n)}),this.register(function(n){return new Wh(n)}),this.register(function(n){return new Qh(n)}),this.register(function(n){return new Kh(n)}),this.register(function(n){return new tu(n)}),this.register(function(n){return new eu(n)}),this.register(function(n){return new Gh(n)}),this.register(function(n){return new Xl(n,tt.EXT_MESHOPT_COMPRESSION)}),this.register(function(n){return new Xl(n,tt.KHR_MESHOPT_COMPRESSION)}),this.register(function(n){return new ru(n)})}load(t,n,i,r){let o=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let h=Fi.extractUrlBase(t);a=Fi.resolveURL(h,this.path)}else a=Fi.extractUrlBase(t);this.manager.itemStart(t);let l=function(h){r?r(h):console.error(h),o.manager.itemError(t),o.manager.itemEnd(t)},c=new mr(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(t,function(h){try{o.parse(h,a,function(u){n(u),o.manager.itemEnd(t)},l)}catch(u){l(u)}},i,l)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,n,i,r){let o,a={},l={},c=new TextDecoder;if(typeof t=="string")o=JSON.parse(t);else if(t instanceof ArrayBuffer)if(c.decode(new Uint8Array(t,0,4))===yp){try{a[tt.KHR_BINARY_GLTF]=new ou(t)}catch(d){r&&r(d);return}o=JSON.parse(a[tt.KHR_BINARY_GLTF].content)}else o=JSON.parse(c.decode(t));else o=t;if(o.asset===void 0||o.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let h=new fu(o,{path:n||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});h.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let d=this.pluginCallbacks[u](h);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),l[d.name]=d,a[d.name]=!0}if(o.extensionsUsed)for(let u=0;u<o.extensionsUsed.length;++u){let d=o.extensionsUsed[u],f=o.extensionsRequired||[];switch(d){case tt.KHR_MATERIALS_UNLIT:a[d]=new Vh;break;case tt.KHR_DRACO_MESH_COMPRESSION:a[d]=new au(o,this.dracoLoader);break;case tt.KHR_TEXTURE_TRANSFORM:a[d]=new lu;break;case tt.KHR_MESH_QUANTIZATION:a[d]=new cu;break;default:f.indexOf(d)>=0&&l[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}h.setExtensions(a),h.setPlugins(l),h.parse(i,r)}parseAsync(t,n){let i=this;return new Promise(function(r,o){i.parse(t,n,r,o)})}};function Qy(){let s={};return{get:function(t){return s[t]},add:function(t,n){s[t]=n},remove:function(t){delete s[t]},removeAll:function(){s={}}}}function Dt(s,t,n){let i=s.json.materials[t];return i.extensions&&i.extensions[n]?i.extensions[n]:null}var tt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Gh=class{constructor(t){this.parser=t,this.name=tt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,n=this.parser.json.nodes||[];for(let i=0,r=n.length;i<r;i++){let o=n[i];o.extensions&&o.extensions[this.name]&&o.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,o.extensions[this.name].light)}}_loadLight(t){let n=this.parser,i="light:"+t,r=n.cache.get(i);if(r)return r;let o=n.json,c=((o.extensions&&o.extensions[this.name]||{}).lights||[])[t],h,u=new Ee(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],gn);let d=c.range!==void 0?c.range:0;switch(c.type){case"directional":h=new es(u),h.target.position.set(0,0,-1),h.add(h.target);break;case"point":h=new Ts(u),h.distance=d;break;case"spot":h=new xo(u),h.distance=d,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,h.angle=c.spot.outerConeAngle,h.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,h.target.position.set(0,0,-1),h.add(h.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return h.position.set(0,0,0),gi(h,c),c.intensity!==void 0&&(h.intensity=c.intensity),h.name=n.createUniqueName(c.name||"light_"+t),r=Promise.resolve(h),n.cache.add(i,r),r}getDependency(t,n){if(t==="light")return this._loadLight(n)}createNodeAttachment(t){let n=this,i=this.parser,o=i.json.nodes[t],l=(o.extensions&&o.extensions[this.name]||{}).light;return l===void 0?null:this._loadLight(l).then(function(c){return i._getNodeRef(n.cache,l,c)})}},Vh=class{constructor(){this.name=tt.KHR_MATERIALS_UNLIT}getMaterialType(){return Nt}extendParams(t,n,i){let r=[];t.color=new Ee(1,1,1),t.opacity=1;let o=n.pbrMetallicRoughness;if(o){if(Array.isArray(o.baseColorFactor)){let a=o.baseColorFactor;t.color.setRGB(a[0],a[1],a[2],gn),t.opacity=a[3]}o.baseColorTexture!==void 0&&r.push(i.assignTexture(t,"map",o.baseColorTexture,yt))}return Promise.all(r)}},Wh=class{constructor(t){this.parser=t,this.name=tt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,n){let i=Dt(this.parser,t,this.name);return i===null||i.emissiveStrength!==void 0&&(n.emissiveIntensity=i.emissiveStrength),Promise.resolve()}},Xh=class{constructor(t){this.parser=t,this.name=tt.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){return Dt(this.parser,t,this.name)!==null?_n:null}extendMaterialParams(t,n){let i=Dt(this.parser,t,this.name);if(i===null)return Promise.resolve();let r=[];if(i.clearcoatFactor!==void 0&&(n.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(n,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(n.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(n,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(n,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){let o=i.clearcoatNormalTexture.scale;n.clearcoatNormalScale=new ze(o,o)}return Promise.all(r)}},qh=class{constructor(t){this.parser=t,this.name=tt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(t){return Dt(this.parser,t,this.name)!==null?_n:null}extendMaterialParams(t,n){let i=Dt(this.parser,t,this.name);if(i===null)return Promise.resolve();let r=[];return n.diffuseRoughness=i.diffuseRoughnessFactor!==void 0?i.diffuseRoughnessFactor:0,i.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(n,"diffuseRoughnessMap",i.diffuseRoughnessTexture)),Promise.all(r)}},Yh=class{constructor(t){this.parser=t,this.name=tt.KHR_MATERIALS_DISPERSION}getMaterialType(t){return Dt(this.parser,t,this.name)!==null?_n:null}extendMaterialParams(t,n){let i=Dt(this.parser,t,this.name);return i===null||(n.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}},Kh=class{constructor(t){this.parser=t,this.name=tt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){return Dt(this.parser,t,this.name)!==null?_n:null}extendMaterialParams(t,n){let i=Dt(this.parser,t,this.name);if(i===null)return Promise.resolve();let r=[];return i.iridescenceFactor!==void 0&&(n.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(n,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(n.iridescenceIOR=i.iridescenceIor),i.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(n,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(r)}},Zh=class{constructor(t){this.parser=t,this.name=tt.KHR_MATERIALS_SHEEN}getMaterialType(t){return Dt(this.parser,t,this.name)!==null?_n:null}extendMaterialParams(t,n){let i=Dt(this.parser,t,this.name);if(i===null)return Promise.resolve();let r=[];if(n.sheenColor=new Ee(0,0,0),n.sheenRoughness=0,n.sheen=1,i.sheenColorFactor!==void 0){let o=i.sheenColorFactor;n.sheenColor.setRGB(o[0],o[1],o[2],gn)}return i.sheenRoughnessFactor!==void 0&&(n.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(n,"sheenColorMap",i.sheenColorTexture,yt)),i.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(n,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(r)}},Jh=class{constructor(t){this.parser=t,this.name=tt.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){return Dt(this.parser,t,this.name)!==null?_n:null}extendMaterialParams(t,n){let i=Dt(this.parser,t,this.name);if(i===null)return Promise.resolve();let r=[];return i.transmissionFactor!==void 0&&(n.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(n,"transmissionMap",i.transmissionTexture)),Promise.all(r)}},$h=class{constructor(t){this.parser=t,this.name=tt.KHR_MATERIALS_VOLUME}getMaterialType(t){return Dt(this.parser,t,this.name)!==null?_n:null}extendMaterialParams(t,n){let i=Dt(this.parser,t,this.name);if(i===null)return Promise.resolve();let r=[];n.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(n,"thicknessMap",i.thicknessTexture)),n.attenuationDistance=i.attenuationDistance||1/0;let o=i.attenuationColor||[1,1,1];return n.attenuationColor=new Ee().setRGB(o[0],o[1],o[2],gn),Promise.all(r)}},jh=class{constructor(t){this.parser=t,this.name=tt.KHR_MATERIALS_IOR}getMaterialType(t){return Dt(this.parser,t,this.name)!==null?_n:null}extendMaterialParams(t,n){let i=Dt(this.parser,t,this.name);return i===null||(n.ior=i.ior!==void 0?i.ior:1.5,n.ior===0&&(n.ior=1e3)),Promise.resolve()}},Qh=class{constructor(t){this.parser=t,this.name=tt.KHR_MATERIALS_SPECULAR}getMaterialType(t){return Dt(this.parser,t,this.name)!==null?_n:null}extendMaterialParams(t,n){let i=Dt(this.parser,t,this.name);if(i===null)return Promise.resolve();let r=[];n.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&r.push(this.parser.assignTexture(n,"specularIntensityMap",i.specularTexture));let o=i.specularColorFactor||[1,1,1];return n.specularColor=new Ee().setRGB(o[0],o[1],o[2],gn),i.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(n,"specularColorMap",i.specularColorTexture,yt)),Promise.all(r)}},eu=class{constructor(t){this.parser=t,this.name=tt.EXT_MATERIALS_BUMP}getMaterialType(t){return Dt(this.parser,t,this.name)!==null?_n:null}extendMaterialParams(t,n){let i=Dt(this.parser,t,this.name);if(i===null)return Promise.resolve();let r=[];return n.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&r.push(this.parser.assignTexture(n,"bumpMap",i.bumpTexture)),Promise.all(r)}},tu=class{constructor(t){this.parser=t,this.name=tt.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){return Dt(this.parser,t,this.name)!==null?_n:null}extendMaterialParams(t,n){let i=Dt(this.parser,t,this.name);if(i===null)return Promise.resolve();let r=[];return i.anisotropyStrength!==void 0&&(n.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(n.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(n,"anisotropyMap",i.anisotropyTexture)),Promise.all(r)}},nu=class{constructor(t){this.parser=t,this.name=tt.KHR_TEXTURE_BASISU}loadTexture(t){let n=this.parser,i=n.json,r=i.textures[t];if(!r.extensions||!r.extensions[this.name])return null;let o=r.extensions[this.name],a=n.options.ktx2Loader;if(!a){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return n.loadTextureImage(t,o.source,a)}},iu=class{constructor(t){this.parser=t,this.name=tt.EXT_TEXTURE_WEBP}loadTexture(t){let n=this.name,i=this.parser,r=i.json,o=r.textures[t];if(!o.extensions||!o.extensions[n])return null;let a=o.extensions[n],l=r.images[a.source],c=i.textureLoader;if(l.uri){let h=i.options.manager.getHandler(l.uri);h!==null&&(c=h)}return i.loadTextureImage(t,a.source,c)}},su=class{constructor(t){this.parser=t,this.name=tt.EXT_TEXTURE_AVIF}loadTexture(t){let n=this.name,i=this.parser,r=i.json,o=r.textures[t];if(!o.extensions||!o.extensions[n])return null;let a=o.extensions[n],l=r.images[a.source],c=i.textureLoader;if(l.uri){let h=i.options.manager.getHandler(l.uri);h!==null&&(c=h)}return i.loadTextureImage(t,a.source,c)}},Xl=class{constructor(t,n){this.name=n,this.parser=t}loadBufferView(t){let n=this.parser.json,i=n.bufferViews[t];if(i.extensions&&i.extensions[this.name]){let r=i.extensions[this.name],o=this.parser.getDependency("buffer",r.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return o.then(function(l){let c=r.byteOffset||0,h=r.byteLength||0,u=r.count,d=r.byteStride,f=new Uint8Array(l,c,h);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,d,f,r.mode,r.filter).then(function(p){return p.buffer}):a.ready.then(function(){let p=new ArrayBuffer(u*d);return a.decodeGltfBuffer(new Uint8Array(p),u,d,f,r.mode,r.filter),p})})}else return null}},ru=class{constructor(t){this.name=tt.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let n=this.parser.json,i=n.nodes[t];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let r=n.meshes[i.mesh];for(let h of r.primitives)if(h.mode!==On.TRIANGLES&&h.mode!==On.TRIANGLE_STRIP&&h.mode!==On.TRIANGLE_FAN&&h.mode!==void 0)return null;let a=i.extensions[this.name].attributes,l=[],c={};for(let h in a)l.push(this.parser.getDependency("accessor",a[h]).then(u=>(c[h]=u,c[h])));return l.length<1?null:(l.push(this.parser.createNodeMesh(t)),Promise.all(l).then(h=>{let u=h.pop(),d=u.isGroup?u.children:[u],f=h[0].count,p=[];for(let m of d){let _=new He,g=new I,x=new Lt,M=new I(1,1,1),T=new Dn(m.geometry,m.material,f);for(let R=0;R<f;R++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,R),c.ROTATION&&x.fromBufferAttribute(c.ROTATION,R),c.SCALE&&M.fromBufferAttribute(c.SCALE,R),T.setMatrixAt(R,_.compose(g,x,M));let b=null;for(let R in c)if(R==="_COLOR_0"){let A=c[R];T.instanceColor=new Ci(A.array,A.itemSize,A.normalized)}else if(R!=="TRANSLATION"&&R!=="ROTATION"&&R!=="SCALE"){if(b===null){let y=T.geometry;b=new Tt,b.name=y.name;for(let E in y.attributes)b.setAttribute(E,y.attributes[E]);for(let E in y.morphAttributes)b.morphAttributes[E]=y.morphAttributes[E];y.index!==null&&b.setIndex(y.index),b.morphTargetsRelative=y.morphTargetsRelative;for(let E of y.groups)b.addGroup(E.start,E.count,E.materialIndex);y.boundingBox!==null&&(b.boundingBox=y.boundingBox.clone()),y.boundingSphere!==null&&(b.boundingSphere=y.boundingSphere.clone()),b.drawRange.start=y.drawRange.start,b.drawRange.count=y.drawRange.count,b.userData=Object.assign({},y.userData),T.geometry=b}let A=c[R];b.setAttribute(R,new Ci(A.array,A.itemSize,A.normalized))}Et.prototype.copy.call(T,m),this.parser.assignFinalMaterial(T),p.push(T)}return u.isGroup?(u.clear(),u.add(...p),u):p[0]}))}},yp="glTF",Oo=12,mp={JSON:1313821514,BIN:5130562},ou=class{constructor(t){this.name=tt.KHR_BINARY_GLTF,this.content=null,this.body=null;let n=new DataView(t,0,Oo),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(t.slice(0,4))),version:n.getUint32(4,!0),length:n.getUint32(8,!0)},this.header.magic!==yp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-Oo,o=new DataView(t,Oo),a=0;for(;a<r;){let l=o.getUint32(a,!0);a+=4;let c=o.getUint32(a,!0);if(a+=4,c===mp.JSON){let h=new Uint8Array(t,Oo+a,l);this.content=i.decode(h)}else if(c===mp.BIN){let h=Oo+a;this.body=t.slice(h,h+l)}a+=l}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},au=class{constructor(t,n){if(!n)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=tt.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=n,this.dracoLoader.preload()}decodePrimitive(t,n){let i=this.json,r=this.dracoLoader,o=t.extensions[this.name].bufferView,a=t.extensions[this.name].attributes,l={},c={},h={};for(let u in a){let d=uu[u]||u.toLowerCase();l[d]=a[u]}for(let u in t.attributes){let d=uu[u]||u.toLowerCase();if(a[u]!==void 0){let f=i.accessors[t.attributes[u]],p=Rr[f.componentType];h[d]=p.name,c[d]=f.normalized===!0}}return n.getDependency("bufferView",o).then(function(u){return new Promise(function(d,f){r.decodeDracoFile(u,function(p){for(let m in p.attributes){let _=p.attributes[m],g=c[m];g!==void 0&&(_.normalized=g)}d(p)},l,h,gn,f)})})}},lu=class{constructor(){this.name=tt.KHR_TEXTURE_TRANSFORM}extendTexture(t,n){if((n.texCoord===void 0||n.texCoord===t.channel)&&n.offset===void 0&&n.rotation===void 0&&n.scale===void 0)return t;if(t=t.clone(),n.texCoord!==void 0&&(t.channel=n.texCoord),n.offset!==void 0&&t.offset.fromArray(n.offset),n.rotation!==void 0&&(t.rotation=n.rotation),n.scale!==void 0&&t.repeat.fromArray(n.scale),n.rotation!==void 0){let i=Math.cos(t.rotation),r=Math.sin(t.rotation);t.matrix.set(t.repeat.x*i,t.repeat.y*r,t.offset.x,-t.repeat.x*r,t.repeat.y*i,t.offset.y,0,0,1),t.matrixAutoUpdate=!1}return t.needsUpdate=!0,t}},cu=class{constructor(){this.name=tt.KHR_MESH_QUANTIZATION}},ql=class extends ci{constructor(t,n,i,r){super(t,n,i,r)}copySampleValue_(t){let n=this.resultBuffer,i=this.sampleValues,r=this.valueSize,o=t*r*3+r;for(let a=0;a!==r;a++)n[a]=i[o+a];return n}interpolate_(t,n,i,r){let o=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=l*2,h=l*3,u=r-n,d=(i-n)/u,f=d*d,p=f*d,m=t*h,_=m-h,g=-2*p+3*f,x=p-f,M=1-g,T=x-f+d;for(let b=0;b!==l;b++){let R=a[_+b+l],A=a[_+b+c]*u,y=a[m+b+l],E=a[m+b]*u;o[b]=M*R+T*A+g*y+x*E}return o}},ev=new Lt,hu=class extends ql{interpolate_(t,n,i,r){let o=super.interpolate_(t,n,i,r);return ev.fromArray(o).normalize().toArray(o),o}},On={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Rr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},gp={9728:kt,9729:Yt,9984:Qa,9985:Mr,9986:Ps,9987:Un},xp={33071:Ln,33648:ir,10497:ii},zh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},uu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},is={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},tv={CUBICSPLINE:void 0,LINEAR:_s,STEP:xs},Hh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function nv(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new wt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ui})),s.DefaultMaterial}function Ds(s,t,n){for(let i in n.extensions)s[i]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[i]=n.extensions[i])}function gi(s,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(s.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function iv(s,t,n){let i=!1,r=!1,o=!1;for(let h=0,u=t.length;h<u;h++){let d=t[h];if(d.POSITION!==void 0&&(i=!0),d.NORMAL!==void 0&&(r=!0),d.COLOR_0!==void 0&&(o=!0),i&&r&&o)break}if(!i&&!r&&!o)return Promise.resolve(s);let a=[],l=[],c=[];for(let h=0,u=t.length;h<u;h++){let d=t[h];if(i){let f=d.POSITION!==void 0?n.getDependency("accessor",d.POSITION):s.attributes.position;a.push(f)}if(r){let f=d.NORMAL!==void 0?n.getDependency("accessor",d.NORMAL):s.attributes.normal;l.push(f)}if(o){let f=d.COLOR_0!==void 0?n.getDependency("accessor",d.COLOR_0):s.attributes.color;c.push(f)}}return Promise.all([Promise.all(a),Promise.all(l),Promise.all(c)]).then(function(h){let u=h[0],d=h[1],f=h[2];return i&&(s.morphAttributes.position=u),r&&(s.morphAttributes.normal=d),o&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function sv(s,t){if(s.updateMorphTargets(),t.weights!==void 0)for(let n=0,i=t.weights.length;n<i;n++)s.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(s.morphTargetInfluences.length===n.length){s.morphTargetDictionary={};for(let i=0,r=n.length;i<r;i++)s.morphTargetDictionary[n[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function rv(s){let t,n=s.extensions&&s.extensions[tt.KHR_DRACO_MESH_COMPRESSION];if(n?t="draco:"+n.bufferView+":"+n.indices+":"+kh(n.attributes):t=s.indices+":"+kh(s.attributes)+":"+s.mode,s.targets!==void 0)for(let i=0,r=s.targets.length;i<r;i++)t+=":"+kh(s.targets[i]);return t}function kh(s){let t="",n=Object.keys(s).sort();for(let i=0,r=n.length;i<r;i++)t+=n[i]+":"+s[n[i]]+";";return t}function du(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function ov(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var av=new He,fu=class{constructor(t={},n={}){this.json=t,this.extensions={},this.plugins={},this.options=n,this.cache=new Qy,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,r=-1,o=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let l=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(l)===!0;let c=l.match(/Version\/(\d+)/);r=i&&c?parseInt(c[1],10):-1,o=l.indexOf("Firefox")>-1,a=o?l.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&r<17||o&&a<98?(this.textureLoader=new po(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new _o(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new mr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,n){let i=this,r=this.json,o=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(a){let l={scene:a[0][r.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:r.asset,parser:i,userData:{}};return Ds(o,l,r),gi(l,r),Promise.all(i._invokeAll(function(c){return c.afterRoot&&c.afterRoot(l)})).then(function(){for(let c of l.scenes)c.updateMatrixWorld();t(l)})}).catch(n)}_markDefs(){let t=this.json.nodes||[],n=this.json.skins||[],i=this.json.meshes||[];for(let r=0,o=n.length;r<o;r++){let a=n[r].joints;for(let l=0,c=a.length;l<c;l++)t[a[l]].isBone=!0}for(let r=0,o=t.length;r<o;r++){let a=t[r];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(i[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(t,n){n!==void 0&&(t.refs[n]===void 0&&(t.refs[n]=t.uses[n]=0),t.refs[n]++)}_getNodeRef(t,n,i){if(t.refs[n]<=1)return i;let r=i.clone(),o=(a,l)=>{let c=this.associations.get(a);c!=null&&this.associations.set(l,c);for(let[h,u]of a.children.entries())o(u,l.children[h])};return o(i,r),r.name+="_instance_"+t.uses[n]++,r}_invokeOne(t){let n=Object.values(this.plugins);n.push(this);for(let i=0;i<n.length;i++){let r=t(n[i]);if(r)return r}return null}_invokeAll(t){let n=Object.values(this.plugins);n.unshift(this);let i=[];for(let r=0;r<n.length;r++){let o=t(n[r]);o&&i.push(o)}return i}getDependency(t,n){let i=t+":"+n,r=this.cache.get(i);if(!r){switch(t){case"scene":r=this.loadScene(n);break;case"node":r=this._invokeOne(function(o){return o.loadNode&&o.loadNode(n)});break;case"mesh":r=this._invokeOne(function(o){return o.loadMesh&&o.loadMesh(n)});break;case"accessor":r=this.loadAccessor(n);break;case"bufferView":r=this._invokeOne(function(o){return o.loadBufferView&&o.loadBufferView(n)});break;case"buffer":r=this.loadBuffer(n);break;case"material":r=this._invokeOne(function(o){return o.loadMaterial&&o.loadMaterial(n)});break;case"texture":r=this._invokeOne(function(o){return o.loadTexture&&o.loadTexture(n)});break;case"skin":r=this.loadSkin(n);break;case"animation":r=this._invokeOne(function(o){return o.loadAnimation&&o.loadAnimation(n)});break;case"camera":r=this.loadCamera(n);break;default:if(r=this._invokeOne(function(o){return o!=this&&o.getDependency&&o.getDependency(t,n)}),!r)throw new Error("Unknown type: "+t);break}this.cache.add(i,r)}return r}getDependencies(t){let n=this.cache.get(t);if(!n){let i=this,r=this.json[t+(t==="mesh"?"es":"s")]||[];n=Promise.all(r.map(function(o,a){return i.getDependency(t,a)})),this.cache.add(t,n)}return n}loadBuffer(t){let n=this.json.buffers[t],i=this.fileLoader;if(n.type&&n.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+n.type+" buffer type is not supported.");if(n.uri===void 0&&t===0)return Promise.resolve(this.extensions[tt.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(o,a){i.load(Fi.resolveURL(n.uri,r.path),o,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+n.uri+'".'))})})}loadBufferView(t){let n=this.json.bufferViews[t];return this.getDependency("buffer",n.buffer).then(function(i){let r=n.byteLength||0,o=n.byteOffset||0;return i.slice(o,o+r)})}loadAccessor(t){let n=this,i=this.json,r=this.json.accessors[t];if(r.bufferView===void 0&&r.sparse===void 0){let a=zh[r.type],l=Rr[r.componentType],c=r.normalized===!0,h=new l(r.count*a);return Promise.resolve(new Ht(h,a,c))}let o=[];return r.bufferView!==void 0?o.push(this.getDependency("bufferView",r.bufferView)):o.push(null),r.sparse!==void 0&&(o.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),o.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(o).then(function(a){let l=a[0],c=zh[r.type],h=Rr[r.componentType],u=h.BYTES_PER_ELEMENT,d=u*c,f=r.byteOffset||0,p=r.bufferView!==void 0?i.bufferViews[r.bufferView].byteStride:void 0,m=r.normalized===!0,_,g;if(p&&p!==d){let x=Math.floor(f/p),M="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+x+":"+r.count,T=n.cache.get(M);T||(_=new h(l,x*p,r.count*p/u),T=new hr(_,p/u),n.cache.add(M,T)),g=new ur(T,c,f%p/u,m)}else l===null?_=new h(r.count*c):_=new h(l,f,r.count*c),g=new Ht(_,c,m);if(r.sparse!==void 0){let x=zh.SCALAR,M=Rr[r.sparse.indices.componentType],T=r.sparse.indices.byteOffset||0,b=r.sparse.values.byteOffset||0,R=new M(a[1],T,r.sparse.count*x),A=new h(a[2],b,r.sparse.count*c);l!==null&&(g=new Ht(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let y=0,E=R.length;y<E;y++){let F=R[y];if(g.setX(F,A[y*c]),c>=2&&g.setY(F,A[y*c+1]),c>=3&&g.setZ(F,A[y*c+2]),c>=4&&g.setW(F,A[y*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(t){let n=this.json,i=this.options,o=n.textures[t].source,a=n.images[o],l=this.textureLoader;if(a.uri){let c=i.manager.getHandler(a.uri);c!==null&&(l=c)}return this.loadTextureImage(t,o,l)}loadTextureImage(t,n,i){let r=this,o=this.json,a=o.textures[t],l=o.images[n],c=(l.uri||l.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let h=this.loadImageSource(n,i).then(function(u){u.flipY=!1,u.name=a.name||l.name||"",u.name===""&&typeof l.uri=="string"&&l.uri.startsWith("data:image/")===!1&&(u.name=l.uri);let f=(o.samplers||{})[a.sampler]||{};return u.magFilter=gp[f.magFilter]||Yt,u.minFilter=gp[f.minFilter]||Un,u.wrapS=xp[f.wrapS]||ii,u.wrapT=xp[f.wrapT]||ii,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==kt&&u.minFilter!==Yt,r.associations.set(u,{textures:t}),u}).catch(function(){return null});return this.textureCache[c]=h,h}loadImageSource(t,n){let i=this,r=this.json,o=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(f=>f.clone());let a=r.images[t],l=self.URL||self.webkitURL,c=a.uri||"",h=!1,u;if(n.isKTX2Loader===!0&&a.bufferView!==void 0)u=i.getDependency("bufferView",a.bufferView).then(function(f){return new Promise(function(p,m){n.parse(f,p,m)})});else{if(a.bufferView!==void 0)c=i.getDependency("bufferView",a.bufferView).then(function(f){h=!0;let p=new Blob([f],{type:a.mimeType});return c=l.createObjectURL(p),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");u=Promise.resolve(c).then(function(f){return new Promise(function(p,m){let _=p;n.isImageBitmapLoader===!0&&(_=function(g){let x=new Kt(g);x.needsUpdate=!0,p(x)}),n.load(Fi.resolveURL(f,o.path),_,void 0,m)})})}let d=u.then(function(f){return h===!0&&l.revokeObjectURL(c),gi(f,a),f.userData.mimeType=a.mimeType||ov(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),f});return this.sourceCache[t]=d,d}assignTexture(t,n,i,r){let o=this;return this.getDependency("texture",i.index).then(function(a){if(!a)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(a=a.clone(),a.channel=i.texCoord),o.extensions[tt.KHR_TEXTURE_TRANSFORM]){let l=i.extensions!==void 0?i.extensions[tt.KHR_TEXTURE_TRANSFORM]:void 0;if(l){let c=o.associations.get(a);a=o.extensions[tt.KHR_TEXTURE_TRANSFORM].extendTexture(a,l),o.associations.set(a,c)}}return r!==void 0&&(a.colorSpace=r),t[n]=a,a})}assignFinalMaterial(t){let n=t.geometry,i=t.material,r=n.attributes.tangent===void 0,o=n.attributes.color!==void 0,a=n.attributes.normal===void 0;if(t.isPoints){let l="PointsMaterial:"+i.uuid,c=this.cache.get(l);c||(c=new ri,xn.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,c.sizeAttenuation=!1,this.cache.add(l,c)),i=c}else if(t.isLine){let l="LineBasicMaterial:"+i.uuid,c=this.cache.get(l);c||(c=new pr,xn.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,this.cache.add(l,c)),i=c}if(r||o||a){let l="ClonedMaterial:"+i.uuid+":";r&&(l+="derivative-tangents:"),o&&(l+="vertex-colors:"),a&&(l+="flat-shading:");let c=this.cache.get(l);c||(c=i.clone(),o&&(c.vertexColors=!0),a&&(c.flatShading=!0),r&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(l,c),this.associations.set(c,this.associations.get(i))),i=c}t.material=i}getMaterialType(){return wt}loadMaterial(t){let n=this,i=this.json,r=this.extensions,o=i.materials[t],a,l={},c=o.extensions||{},h=[];if(c[tt.KHR_MATERIALS_UNLIT]){let d=r[tt.KHR_MATERIALS_UNLIT];a=d.getMaterialType(),h.push(d.extendParams(l,o,n))}else{let d=o.pbrMetallicRoughness||{};if(l.color=new Ee(1,1,1),l.opacity=1,Array.isArray(d.baseColorFactor)){let f=d.baseColorFactor;l.color.setRGB(f[0],f[1],f[2],gn),l.opacity=f[3]}d.baseColorTexture!==void 0&&h.push(n.assignTexture(l,"map",d.baseColorTexture,yt)),l.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,l.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(h.push(n.assignTexture(l,"metalnessMap",d.metallicRoughnessTexture)),h.push(n.assignTexture(l,"roughnessMap",d.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(t)}),h.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(t,l)})))}o.doubleSided===!0&&(l.side=Zt);let u=o.alphaMode||Hh.OPAQUE;if(u===Hh.BLEND?(l.transparent=!0,l.depthWrite=!1):(l.transparent=!1,u===Hh.MASK&&(l.alphaTest=o.alphaCutoff!==void 0?o.alphaCutoff:.5)),o.normalTexture!==void 0&&a!==Nt&&(h.push(n.assignTexture(l,"normalMap",o.normalTexture)),l.normalScale=new ze(1,1),o.normalTexture.scale!==void 0)){let d=o.normalTexture.scale;l.normalScale.set(d,d)}if(o.occlusionTexture!==void 0&&a!==Nt&&(h.push(n.assignTexture(l,"aoMap",o.occlusionTexture)),o.occlusionTexture.strength!==void 0&&(l.aoMapIntensity=o.occlusionTexture.strength)),o.emissiveFactor!==void 0&&a!==Nt){let d=o.emissiveFactor;l.emissive=new Ee().setRGB(d[0],d[1],d[2],gn)}return o.emissiveTexture!==void 0&&a!==Nt&&h.push(n.assignTexture(l,"emissiveMap",o.emissiveTexture,yt)),Promise.all(h).then(function(){let d=new a(l);return o.name&&(d.name=o.name),gi(d,o),n.associations.set(d,{materials:t}),o.extensions&&Ds(r,d,o),d})}createUniqueName(t){let n=xt.sanitizeNodeName(t||"");return n in this.nodeNamesUsed?n+"_"+ ++this.nodeNamesUsed[n]:(this.nodeNamesUsed[n]=0,n)}loadGeometries(t){let n=this,i=this.extensions,r=this.primitiveCache;function o(l){return i[tt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(l,n).then(function(c){return _p(c,l,n)})}let a=[];for(let l=0,c=t.length;l<c;l++){let h=t[l],u=rv(h),d=r[u];if(d)a.push(d.promise);else{let f;h.extensions&&h.extensions[tt.KHR_DRACO_MESH_COMPRESSION]?f=o(h):f=_p(new Tt,h,n),h.mode===On.TRIANGLE_STRIP?f=f.then(p=>Bh(p,Io)):h.mode===On.TRIANGLE_FAN&&(f=f.then(p=>Bh(p,br))),r[u]={primitive:h,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(t){let n=this,i=this.json,r=this.extensions,o=i.meshes[t],a=o.primitives,l=[];for(let c=0,h=a.length;c<h;c++){let u=a[c].material===void 0?nv(this.cache):this.getDependency("material",a[c].material);l.push(u)}return l.push(n.loadGeometries(a)),Promise.all(l).then(async function(c){let h=c.slice(0,c.length-1),u=c[c.length-1],d=[];for(let p=0,m=u.length;p<m;p++){let _=u[p],g=a[p],x,M=h[p];if(g.mode===On.TRIANGLES||g.mode===On.TRIANGLE_STRIP||g.mode===On.TRIANGLE_FAN||g.mode===void 0){let T=o.isSkinnedMesh===!0,b=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");T&&b===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),x=T&&b?new no(_,M):new Fe(_,M),x.isSkinnedMesh===!0&&x.normalizeSkinWeights()}else if(g.mode===On.LINES)x=new ro(_,M);else if(g.mode===On.LINE_STRIP)x=new Ms(_,M);else if(g.mode===On.LINE_LOOP)x=new oo(_,M);else if(g.mode===On.POINTS)x=new Ii(_,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(x.geometry.morphAttributes).length>0&&sv(x,o),x.name=n.createUniqueName(o.name||"mesh_"+t),gi(x,o),g.extensions&&Ds(r,x,g),n.assignFinalMaterial(x),d.push(x)}for(let p=0,m=d.length;p<m;p++)n.associations.set(d[p],{meshes:t,primitives:p});if(d.length===1)return o.extensions&&Ds(r,d[0],o),d[0];let f=new Ot;o.extensions&&Ds(r,f,o),n.associations.set(f,{meshes:t});for(let p=0,m=d.length;p<m;p++)f.add(d[p]);return f})}loadCamera(t){let n,i=this.json.cameras[t],r=i[i.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?n=new qt(zl.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):i.type==="orthographic"&&(n=new ws(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),i.name&&(n.name=this.createUniqueName(i.name)),gi(n,i),Promise.resolve(n)}loadSkin(t){let n=this.json.skins[t],i=[];for(let r=0,o=n.joints.length;r<o;r++)i.push(this._loadNodeShallow(n.joints[r]));return n.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",n.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(r){let o=r.pop(),a=r,l=[],c=[];for(let h=0,u=a.length;h<u;h++){let d=a[h];if(d){l.push(d);let f=new He;o!==null&&f.fromArray(o.array,h*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',n.joints[h])}return new so(l,c)})}loadAnimation(t){let n=this.json,i=this,r=n.animations[t],o=r.name?r.name:"animation_"+t,a=[],l=[],c=[],h=[],u=[];for(let d=0,f=r.channels.length;d<f;d++){let p=r.channels[d],m=r.samplers[p.sampler],_=p.target,g=_.node,x=r.parameters!==void 0?r.parameters[m.input]:m.input,M=r.parameters!==void 0?r.parameters[m.output]:m.output;_.node!==void 0&&(a.push(this.getDependency("node",g)),l.push(this.getDependency("accessor",x)),c.push(this.getDependency("accessor",M)),h.push(m),u.push(_))}return Promise.all([Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h),Promise.all(u)]).then(function(d){let f=d[0],p=d[1],m=d[2],_=d[3],g=d[4],x=[];for(let T=0,b=f.length;T<b;T++){let R=f[T],A=p[T],y=m[T],E=_[T],F=g[T];if(R===void 0)continue;R.updateMatrix&&R.updateMatrix();let N=i._createAnimationTracks(R,A,y,E,F);if(N)for(let U=0;U<N.length;U++)x.push(N[U])}let M=new bs(o,void 0,x);return gi(M,r),M})}createNodeMesh(t){let n=this.json,i=this,r=n.nodes[t];return r.mesh===void 0?null:i.getDependency("mesh",r.mesh).then(function(o){let a=i._getNodeRef(i.meshCache,r.mesh,o);return r.weights!==void 0&&a.traverse(function(l){if(l.isMesh)for(let c=0,h=r.weights.length;c<h;c++)l.morphTargetInfluences[c]=r.weights[c]}),a})}loadNode(t){let n=this.json,i=this,r=n.nodes[t],o=i._loadNodeShallow(t),a=[],l=r.children||[];for(let h=0,u=l.length;h<u;h++)a.push(i.getDependency("node",l[h]));let c=r.skin===void 0?Promise.resolve(null):i.getDependency("skin",r.skin);return Promise.all([o,Promise.all(a),c]).then(function(h){let u=h[0],d=h[1],f=h[2];f!==null&&u.traverse(function(p){p.isSkinnedMesh&&p.bind(f,av)});for(let p=0,m=d.length;p<m;p++)u.add(d[p]);if(u.userData.pivot!==void 0&&d.length>0){let p=u.userData.pivot,m=d[0];u.pivot=new I().fromArray(p),u.position.x-=p[0],u.position.y-=p[1],u.position.z-=p[2],m.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(t){let n=this.json,i=this.extensions,r=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let o=n.nodes[t],a=o.name?r.createUniqueName(o.name):"",l=[],c=r._invokeOne(function(h){return h.createNodeMesh&&h.createNodeMesh(t)});return c&&l.push(c),o.camera!==void 0&&l.push(r.getDependency("camera",o.camera).then(function(h){return r._getNodeRef(r.cameraCache,o.camera,h)})),r._invokeAll(function(h){return h.createNodeAttachment&&h.createNodeAttachment(t)}).forEach(function(h){l.push(h)}),this.nodeCache[t]=Promise.all(l).then(function(h){let u;if(o.isBone===!0?u=new dr:h.length>1?u=new Ot:h.length===1?u=h[0]:u=new Et,u!==h[0])for(let d=0,f=h.length;d<f;d++)u.add(h[d]);if(o.name&&(u.userData.name=o.name,u.name=a),gi(u,o),o.extensions&&Ds(i,u,o),o.matrix!==void 0){let d=new He;d.fromArray(o.matrix),u.applyMatrix4(d)}else o.translation!==void 0&&u.position.fromArray(o.translation),o.rotation!==void 0&&u.quaternion.fromArray(o.rotation),o.scale!==void 0&&u.scale.fromArray(o.scale);if(!r.associations.has(u))r.associations.set(u,{});else if(o.mesh!==void 0&&r.meshCache.refs[o.mesh]>1){let d=r.associations.get(u);r.associations.set(u,{...d})}return r.associations.get(u).nodes=t,u}),this.nodeCache[t]}loadScene(t){let n=this.extensions,i=this.json.scenes[t],r=this,o=new Ot;i.name&&(o.name=r.createUniqueName(i.name)),gi(o,i),i.extensions&&Ds(n,o,i);let a=i.nodes||[],l=[];for(let c=0,h=a.length;c<h;c++)l.push(r.getDependency("node",a[c]));return Promise.all(l).then(function(c){for(let u=0,d=c.length;u<d;u++){let f=c[u];f.parent!==null?o.add(Ar(f)):o.add(f)}let h=u=>{let d=new Map;for(let[f,p]of r.associations)(f instanceof xn||f instanceof Kt)&&d.set(f,p);return u.traverse(f=>{let p=r.associations.get(f);p!=null&&d.set(f,p)}),d};return r.associations=h(o),o})}_createAnimationTracks(t,n,i,r,o){let a=[],l=t.name?t.name:t.uuid,c=[];function h(p){p.morphTargetInfluences&&c.push(p.name?p.name:p.uuid)}is[o.path]===is.weights?(h(t),t.isGroup&&t.children.forEach(h)):c.push(l);let u;switch(is[o.path]){case is.weights:u=Ni;break;case is.rotation:u=Di;break;case is.translation:case is.scale:u=Qi;break;default:i.itemSize===1?u=Ni:u=Qi;break}let d=r.interpolation!==void 0?tv[r.interpolation]:_s,f=this._getArrayFromAccessor(i);for(let p=0,m=c.length;p<m;p++){let _=new u(c[p]+"."+is[o.path],n.array,f,d);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),a.push(_)}return a}_getArrayFromAccessor(t){let n=t.array;if(t.normalized){let i=du(n.constructor),r=new Float32Array(n.length);for(let o=0,a=n.length;o<a;o++)r[o]=n[o]*i;n=r}return n}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(i){let r=this instanceof Di?hu:ql;return new r(this.times,this.values,this.getValueSize()/3,i)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function lv(s,t,n){let i=t.attributes,r=new Gt;if(i.POSITION!==void 0){let l=n.json.accessors[i.POSITION],c=l.min,h=l.max;if(c!==void 0&&h!==void 0){if(r.set(new I(c[0],c[1],c[2]),new I(h[0],h[1],h[2])),l.normalized){let u=du(Rr[l.componentType]);r.min.multiplyScalar(u),r.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let o=t.targets;if(o!==void 0){let l=new I,c=new I;for(let h=0,u=o.length;h<u;h++){let d=o[h];if(d.POSITION!==void 0){let f=n.json.accessors[d.POSITION],p=f.min,m=f.max;if(p!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(p[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(p[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(p[2]),Math.abs(m[2]))),f.normalized){let _=du(Rr[f.componentType]);c.multiplyScalar(_)}l.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(l)}s.boundingBox=r;let a=new Mn;r.getCenter(a.center),a.radius=r.min.distanceTo(r.max)/2,s.boundingSphere=a}function _p(s,t,n){let i=t.attributes,r=[];function o(a,l){return n.getDependency("accessor",a).then(function(c){s.setAttribute(l,c)})}for(let a in i){let l=uu[a]||a.toLowerCase();l in s.attributes||r.push(o(i[a],l))}if(t.indices!==void 0&&!s.index){let a=n.getDependency("accessor",t.indices).then(function(l){s.setIndex(l)});r.push(a)}return et.workingColorSpace!==gn&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${et.workingColorSpace}" not supported.`),gi(s,t),lv(s,t,n),Promise.all(r).then(function(){return t.targets!==void 0?iv(s,t.targets,n):s})}var Yl=class extends vs{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new vt;t.deleteAttribute("uv");let n=new wt({side:rn}),i=new wt,r=new Ts(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let o=new Fe(t,n);o.position.set(-.757,13.219,.717),o.scale.set(31.713,28.305,28.591),this.add(o);let a=new Dn(t,i,6),l=new Et;l.position.set(-10.906,2.009,1.846),l.rotation.set(0,-.195,0),l.scale.set(2.328,7.905,4.651),l.updateMatrix(),a.setMatrixAt(0,l.matrix),l.position.set(-5.607,-.754,-.758),l.rotation.set(0,.994,0),l.scale.set(1.97,1.534,3.955),l.updateMatrix(),a.setMatrixAt(1,l.matrix),l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),l.updateMatrix(),a.setMatrixAt(2,l.matrix),l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),l.updateMatrix(),a.setMatrixAt(3,l.matrix),l.position.set(2.291,-.756,-2.621),l.rotation.set(0,-.286,0),l.scale.set(1.546,1.552,1.496),l.updateMatrix(),a.setMatrixAt(4,l.matrix),l.position.set(-2.193,-.369,-5.547),l.rotation.set(0,.516,0),l.scale.set(3.875,3.487,2.986),l.updateMatrix(),a.setMatrixAt(5,l.matrix),this.add(a);let c=new Fe(t,Cr(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let h=new Fe(t,Cr(50));h.position.set(-16.109,18.021,-8.207),h.scale.set(.1,2.425,2.751),this.add(h);let u=new Fe(t,Cr(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let d=new Fe(t,Cr(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let f=new Fe(t,Cr(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let p=new Fe(t,Cr(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let t=new Set;this.traverse(n=>{n.isMesh&&(t.add(n.geometry),t.add(n.material))});for(let n of t)n.dispose()}};function Cr(s){return new yn({color:0,emissive:16777215,emissiveIntensity:s})}var on=36,Bn=14,an=on+Bn,Bt=4,Kl=4,pu=Bn/2,Ut=s=>(s-Bt/2)*an,mu=1984;function De(){return mu=mu*16807%2147483647,(mu-1)/2147483646}var Tn=s=>s[Math.floor(De()*s.length)],mt=(s,t)=>s+De()*(t-s);function _i(s,t,n,i=!0){let r=s*t<=65536?2:1,o=document.createElement("canvas");o.width=s*r,o.height=t*r;let a=o.getContext("2d");a.scale(r,r),n(a,s,t);let l=new oi(o);return l.colorSpace=yt,i&&(l.wrapS=l.wrapT=ii),l.anisotropy=8,l}function Ir(s,t,n,i,r=900){for(let o=0;o<r;o++)s.fillStyle=`rgba(${De()<.5?"0,0,0":"255,255,255"},${De()*i})`,s.fillRect(De()*t,De()*n,mt(1,3),mt(1,3))}function Sp(s,t,n,i,r){s.fillStyle=r,s.fillRect(0,0,t,n);let o=6,a=16;for(let l=0,c=0;l<n;l+=o,c++)for(let h=c%2*-a/2;h<t;h+=a){let u=mt(-14,14);s.fillStyle=_u(i,u),s.fillRect(h+1,l+1,a-1.5,o-1.5)}}function _u(s,t){let n=new Ee(s);return n.offsetHSL(0,0,t/255),"#"+n.getHexString()}var xu=["#8a3b2a","#7a4a36","#9b5a3c","#6b3a2e","#a0705a","#5e4a42","#8c6046"];function vp(s,t,n){return _i(128,128,(i,r,o)=>{Sp(i,r,o,s,"#5a5048");let a=34,l=26,c=60,h=74;i.fillStyle=t,i.fillRect(a-6,l-8,c+12,8),i.fillStyle=_u(t,-30),i.fillRect(a-5,l+h,c+10,7),i.fillStyle="#e9e2cf",i.fillRect(a,l,c,h);let u=n?"#f2c66b":Tn(["#24303f","#2c3a4a","#1f2833","#34404d"]);i.fillStyle=u,i.fillRect(a+4,l+4,c-8,h/2-6),i.fillRect(a+4,l+h/2+2,c-8,h/2-6),!n&&De()<.5&&(i.fillStyle=Tn(["#c9b48a","#a9c2c9","#d8a07a","#9c8f7a"]),i.fillRect(a+4,l+4,c-8,mt(10,30))),i.fillStyle="rgba(255,255,255,.18)",i.fillRect(a+8,l+8,8,h/2-14),Ir(i,r,o,.12,500)})}var cv=[["DELI","#c0392b"],["PIZZA","#1e7a3a"],["BARBER","#2054a8"],["LAUNDRY","#6a3d9a"],["RECORDS","#d35400"],["BODEGA","#b8860b"],["SHOES","#7f1d1d"],["DINER","#0f766e"],["GROCERY","#9a3412"],["ARCADE","#7c3aed"],["VIDEO","#be185d"],["DONUTS","#c2410c"]];function hv(s,t){return _i(256,128,(n,i,r)=>{Sp(n,i,r,Tn(xu),"#4e463f"),n.fillStyle="#1b1b1b",n.fillRect(10,30,236,98),n.fillStyle=t,n.fillRect(6,4,244,28),n.fillStyle="#fff6d8",n.font="bold 22px Impact, Arial Black, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(s,128,19);for(let o=0;o<16;o++)n.fillStyle=o%2?"#f5f0e6":t,n.fillRect(8+o*15,32,15,12);n.fillStyle=De()<.5?"#3a4a55":"#4b4030",n.fillRect(16,50,150,72),n.fillStyle="rgba(255,220,150,.55)",n.fillRect(16,50,150,72),n.fillStyle="#d9d0b8",n.fillRect(16,84,150,3);for(let o=0;o<6;o++)n.fillStyle=Tn(["#e74c3c","#f1c40f","#2ecc71","#3498db","#ecf0f1"]),n.fillRect(mt(22,150),mt(92,112),10,12);n.fillStyle="#2b2018",n.fillRect(180,50,52,78),n.fillStyle="#41505c",n.fillRect(186,56,40,34),Ir(n,i,r,.1,600)})}function uv(){return _i(128,128,(s,t,n)=>{s.fillStyle="#8b8f94",s.fillRect(0,0,t,n);for(let i=0;i<n;i+=6)s.fillStyle="#6f7378",s.fillRect(0,i,t,2);Ir(s,t,n,.2,700)})}var dv=["FRESH","DEF","BX84","KING","BOOM","JULIUS","CREW","RAD","WILD","BEAT","DOPE","TIO","FUNK","JAM","SUPER"];function fv(){return _i(256,128,(s,t,n)=>{s.clearRect(0,0,t,n);let i=Tn(dv),r=Tn(["#ff3b6b","#22d3ee","#facc15","#a3e635","#fb923c","#c084fc","#f472b6"]),o=Tn(["#ffffff","#fde047","#38bdf8","#f97316"]);s.save(),s.translate(128,66),s.rotate(mt(-.12,.12)),s.font=`bold ${i.length>5?50:64}px Impact, Arial Black, sans-serif`,s.textAlign="center",s.textBaseline="middle",s.lineJoin="round",s.lineWidth=16,s.strokeStyle="#111",s.strokeText(i,4,5),s.lineWidth=9,s.strokeStyle=o,s.strokeText(i,0,0);let a=s.createLinearGradient(0,-30,0,30);a.addColorStop(0,r),a.addColorStop(1,_u(r,-60)),s.fillStyle=a,s.fillText(i,0,0),s.restore();for(let l=0;l<7;l++)s.fillStyle=r,s.fillRect(mt(40,210),mt(80,96),3,mt(8,30));for(let l=0;l<4;l++)s.fillStyle="#fff",s.beginPath(),s.arc(mt(30,230),mt(20,110),3,0,7),s.fill()},!1)}function pv(){return _i(256,256,(s,t,n)=>{s.fillStyle="#3a3a3d",s.fillRect(0,0,t,n),Ir(s,t,n,.18,4e3);for(let i=0;i<6;i++){s.strokeStyle="rgba(20,20,20,.5)",s.lineWidth=1,s.beginPath();let r=De()*t,o=De()*n;s.moveTo(r,o);for(let a=0;a<6;a++)r+=mt(-20,20),o+=mt(-20,20),s.lineTo(r,o);s.stroke()}for(let i=0;i<5;i++)s.fillStyle="rgba(25,25,28,.6)",s.beginPath(),s.ellipse(De()*t,De()*n,mt(8,30),mt(5,15),De(),0,7),s.fill()})}function mv(){return _i(128,128,(s,t,n)=>{s.fillStyle="#9d9a92",s.fillRect(0,0,t,n),Ir(s,t,n,.12,1500),s.strokeStyle="#7b7870",s.lineWidth=2,s.strokeRect(1,1,t-2,n-2),s.fillStyle="rgba(60,55,50,.25)",s.beginPath(),s.arc(mt(20,100),mt(20,100),mt(3,9),0,7),s.fill()})}function Mp(){return _i(64,64,(s,t,n)=>{s.clearRect(0,0,t,n),s.strokeStyle="#b9bec4",s.lineWidth=2,s.beginPath(),s.moveTo(0,0),s.lineTo(t,n),s.moveTo(t,0),s.lineTo(0,n),s.stroke()})}function gv(){return _i(512,512,(s,t,n)=>{s.fillStyle="#4b5a4f",s.fillRect(0,0,t,n),Ir(s,t,n,.15,3e3),s.strokeStyle="#e8e2c8",s.lineWidth=5,s.strokeRect(30,30,t-60,n-60),s.beginPath(),s.moveTo(30,n/2),s.lineTo(t-30,n/2),s.stroke(),s.beginPath(),s.arc(t/2,n/2,50,0,7),s.stroke();for(let i of[30,n-30])s.strokeRect(t/2-60,i===30?30:n-170,120,140),s.beginPath(),s.arc(t/2,i===30?170:n-170,60,0,7),s.stroke()},!1)}function Pr(){return _i(64,64,(s,t,n)=>{let i=s.createRadialGradient(32,32,0,32,32,32);i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(.3,"rgba(255,255,255,.45)"),i.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=i,s.fillRect(0,0,t,n)},!1)}function gu(s,t,n,i,r,o,a,l,c=0){let h=new vt(s,t,n),u=h.attributes.uv,d=h.attributes.normal;for(let f=0;f<u.count;f++){let p=Math.abs(d.getX(f)),m=Math.abs(d.getY(f)),_=1,g=1;m>.5?(_=s/i,g=n/i):p>.5?(_=n/i,g=t/r):(_=s/i,g=t/r),u.setXY(f,u.getX(f)*_,u.getY(f)*g)}return c&&h.rotateY(c),h.translate(o,a,l),h}function lt(s,t,n,i,r,o,a=0){let l=new vt(s,t,n);return a&&l.rotateY(a),l.translate(i,r,o),l}function xi(s,t,n,i,r,o,a=8){let l=new Yn(s,t,n,a);return l.translate(i,r,o),l}function xv(s){return s.map(t=>{let n=t.index?t.toNonIndexed():t;for(let i of Object.keys(n.attributes))["position","normal","uv"].includes(i)||n.deleteAttribute(i);return n})}function nn(s,t,n){if(!s.length)return null;let i=new Fe(Fo(xv(s)),t);return i.matrixAutoUpdate=!1,i.updateMatrix(),n.add(i),i}function bp(s){let t={steam:[],lampHeads:[],semaforos:[]},n=se=>new yn(se),i=_i(4,512,(se,oe,pe)=>{let we=se.createLinearGradient(0,0,0,pe);we.addColorStop(0,"#3a4f9a"),we.addColorStop(.45,"#9a78b8"),we.addColorStop(.72,"#f6a473"),we.addColorStop(.86,"#ffd08f"),we.addColorStop(1,"#ffe3b5"),se.fillStyle=we,se.fillRect(0,0,oe,pe)},!1);s.background=i,s.fog=new Qr(15776658,32,120);let r=pv();r.repeat.set(60,60);let o=new Fe(new Sn(500,500),n({map:r}));o.rotation.x=-Math.PI/2,s.add(o);let a=[];for(let se=0;se<9;se++)a.push(n({map:vp(Tn(xu),Tn(["#d8cfb8","#c9c2b0","#e6dcc6","#8d8577"]),!1)}));let l=[];for(let se=0;se<3;se++)l.push(n({map:vp(Tn(xu),"#d8cfb8",!0),emissive:new Ee(5583633)}));let c=cv.map(([se,oe])=>n({map:hv(se,oe)}));c.forEach(se=>se.userData.geos=[]),a.concat(l).forEach(se=>{se.userData.geos=[]});let h=n({map:uv()});h.userData.geos=[];let u=[],d=[],f=[],p=[],m=[],_=[],g=[],x=[],M=[],T=[],b=[],R=[],A=[],y=[],E=[],F=[],N=mv();N.repeat.set(1,1);let U=[];for(let se=0;se<10;se++)U.push(new yn({map:fv(),transparent:!0,alphaTest:.05,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));let O=U.map(()=>[]),Z=[1,2],P=[];for(let se=-2;se<=Bt+1;se++)P.push(se);for(let se of P)for(let oe of P){let pe=Ut(se)+Bn/2,we=Ut(oe)+Bn/2,Ae=pe+on,Ze=we+on,Ye=(pe+Ae)/2,Xe=(we+Ze)/2;_.push(gu(on+6,.16,on+6,3,3,Ye,.08,Xe)),g.push(lt(on+6.2,.17,.25,Ye,.085,we-3.05),lt(on+6.2,.17,.25,Ye,.085,Ze+3.05),lt(.25,.17,on+6.2,pe-3.05,.085,Xe),lt(.25,.17,on+6.2,Ae+3.05,.085,Xe));let Ke=se===Z[0]&&oe===Z[1],dt=se<0||oe<0||se>=Bt||oe>=Bt,At=[{ax:"x",from:pe,to:Ae,fixed:we,out:-1},{ax:"x",from:pe,to:Ae,fixed:Ze,out:1},{ax:"z",from:we+12,to:Ze-12,fixed:pe,out:-1},{ax:"z",from:we+12,to:Ze-12,fixed:Ae,out:1}];for(let ne of At){if(Ke&&ne.out===-1)continue;let St=ne.from;for(;St<ne.to-3;){let $e=Math.min(mt(6,10),ne.to-St);ne.to-St-$e<4&&($e=ne.to-St);let It=Math.floor(mt(3,6)),Ft=3.2,zt=It*Ft+(De()<.3?1.5:0),L=12,it=St+$e/2,gt=ne.ax==="x"?0:Math.PI/2,at=ne.ax==="x"?it:ne.fixed-ne.out*L/2,me=ne.ax==="x"?ne.fixed-ne.out*L/2:it,Vt=ie=>ne.ax==="x"?ie:ne.fixed+ne.out*0,Be=De()<.12,Ve=Tn(Be?l:a),w=De()<.42,v=w?zt-4:zt,B=w?4+v/2:zt/2,ae=ne.ax==="x"?$e:L,ee=ne.ax==="x"?L:$e;Ve.userData.geos.push(gu(ae,v,ee,3,Ft,at,B,me));let ge=ie=>ne.ax==="x"?[it,ne.fixed+ne.out*ie]:[ne.fixed+ne.out*ie,it];if(w){let ie=De()<.18?h:Tn(c),G=new vt($e,4,L),X=G.attributes.uv,le=G.attributes.normal;for(let W=0;W<X.count;W++)(ne.ax==="x"?Math.abs(le.getZ(W)):Math.abs(le.getX(W)))>.5?ie===h&&X.setXY(W,X.getX(W)*$e/3,X.getY(W)*1.3):X.setXY(W,X.getX(W)*.05,.5+X.getY(W)*.05);G.rotateY(gt),G.translate(at,2,me),ie.userData.geos.push(G);let[C,J]=ge(.6);u.push(lt(ne.ax==="x"?$e:1.2,.15,ne.ax==="x"?1.2:$e,C,3.8,J))}else if(!dt&&De()<.8){let G=mt(-$e/4,$e/4);for(let C=0;C<5;C++){let J=1.15-C*.21,W=.25*(C+1),he=ne.ax==="x"?[it+G,ne.fixed+ne.out*J/2]:[ne.fixed+ne.out*J/2,it+G];p.push(lt(ne.ax==="x"?1.8:J,W,ne.ax==="x"?J:1.8,he[0],W/2,he[1]))}let X=ne.ax==="x"?[it+G-1.8/2,ne.fixed+ne.out*.58]:[ne.fixed+ne.out*.58,it+G-1.8/2],le=ne.ax==="x"?[it+G+1.8/2,ne.fixed+ne.out*.58]:[ne.fixed+ne.out*.58,it+G+1.8/2];for(let C of[X,le])f.push(lt(ne.ax==="x"?.05:1.15,.05,ne.ax==="x"?1.15:.05,C[0],1.6,C[1]),lt(.05,1,.05,C[0],1.1,C[1]))}if(d.push(lt(ae+.5,.5,ee+.5,at,zt+.25,me)),u.push(lt(ae-.2,.1,ee-.2,at,zt+.52,me)),!dt&&De()<.22){let ie=at+mt(-2,2),G=me+mt(-2,2),X=zt+.5;m.push(xi(1.3,1.3,2.4,ie,X+2.6,G,10));let le=new Ss(1.45,1,10);le.translate(ie,X+4.3,G),m.push(le);for(let[C,J]of[[-1,-1],[1,-1],[-1,1],[1,1]])m.push(lt(.12,1.4,.12,ie+C*.9,X+.7,G+J*.9))}if(!dt&&It>=3&&De()<.45){let ie=Math.min($e-1.5,4),G=it+mt(-($e-ie)/2+.3,($e-ie)/2-.3);for(let X=1;X<It;X++){let le=X*Ft+(w?1:0)+.1,C=ne.ax==="x"?[G,ne.fixed+ne.out*.6]:[ne.fixed+ne.out*.6,G];f.push(lt(ne.ax==="x"?ie:1.2,.07,ne.ax==="x"?1.2:ie,C[0],le,C[1]));let J=ne.ax==="x"?[G,ne.fixed+ne.out*1.18]:[ne.fixed+ne.out*1.18,G];f.push(lt(ne.ax==="x"?ie:.04,.04,ne.ax==="x"?.04:ie,J[0],le+.9,J[1]));for(let fe=-1;fe<=1;fe++){let Pe=ne.ax==="x"?[G+fe*ie/2,J[1]]:[J[0],G+fe*ie/2];f.push(lt(.04,.9,.04,Pe[0],le+.45,Pe[1]))}new vt(.5,.06,3.6).rotateX(Math.atan2(Ft,ie-.6)*0);let he=new vt(ie*.85,.06,.5);he.rotateZ((X%2?1:-1)*Math.atan2(Ft,ie*.85)),ne.ax==="z"&&he.rotateY(Math.PI/2);let de=ne.ax==="x"?[G,ne.fixed+ne.out*.85]:[ne.fixed+ne.out*.85,G];he.translate(de[0],le-Ft/2,de[1]),X>1&&f.push(he)}}if(!dt&&!w&&De()<.35){let ie=Math.floor(De()*U.length),G=new Sn(Math.min($e-1,5),2.5),X=ne.ax==="x"?ne.out>0?0:Math.PI:ne.out>0?Math.PI/2:-Math.PI/2;G.rotateY(X);let le=ne.ax==="x"?[it+mt(-$e/5,$e/5),ne.fixed+ne.out*.03]:[ne.fixed+ne.out*.03,it+mt(-$e/5,$e/5)];G.translate(le[0],1.7,le[1]),O[ie].push(G)}St+=$e}}if(Ke){let ne=new Fe(new Sn(on-2,on/2+6),n({map:gv()}));ne.rotation.x=-Math.PI/2,ne.position.set(Ye,.17,we+(on/2+6)/2+.5),s.add(ne);let St=Mp();St.repeat.set(30,4);let $e=new yn({map:St,transparent:!0,alphaTest:.3,side:Zt}),It=on-1,Ft=4;for(let[L,it,gt,at]of[[It,Ye,we+.5,0],[It/2+6,pe+.5,we+(It/2+6)/2,Math.PI/2],[It/2+6,Ae-.5,we+(It/2+6)/2,Math.PI/2]]){let me=new Sn(L,Ft);me.rotateY(at),me.translate(it,Ft/2+.16,gt),E.push(me)}for(let L=0;L<=12;L++)F.push(xi(.05,.05,4.2,pe+.5+L*(It/12),2.1,we+.5));for(let L of[we+3,we+on/2+4]){F.push(xi(.1,.1,3.6,Ye,1.8,L+(L===we+3?-1:1))),b.push(lt(1.8,1.1,.08,Ye,3.6,L));let it=new ho(.25,.025,6,14);it.rotateX(Math.PI/2),it.translate(Ye,3.15,L+(L===we+3?.35:-.35)),T.push(it)}let zt=gu(on-4,4.5,.4,3,3.2,Ye,2.25,we+on/2+7);a[0].userData.geos.push(zt);for(let L=0;L<4;L++){let it=new Sn(6.5,3.2);it.rotateY(Math.PI),it.translate(pe+5+L*8.5,2.2,we+on/2+6.78),O[L*3%O.length].push(it)}}}let K=Ut(-2)-an/2,j=Ut(Bt+2)+an/2;for(let se=-2;se<=Bt+2;se++){let oe=Ut(se);for(let pe=K;pe<j;pe+=5)P.concat([Bt+2]).some(Ae=>Math.abs(pe+1.5-Ut(Ae))<Bn/2+1)||(x.push(lt(.14,.02,3,oe-.12,.015,pe+1.5),lt(.14,.02,3,oe+.12,.015,pe+1.5)),x.push(lt(3,.02,.14,pe+1.5,.015,oe-.12),lt(3,.02,.14,pe+1.5,.015,oe+.12)))}for(let se=0;se<=Bt;se++)for(let oe=0;oe<=Bt;oe++){let pe=Ut(se),we=Ut(oe);for(let Ke=-3;Ke<=3;Ke++)M.push(lt(.5,.02,2,pe+Ke*1.05,.016,we-5.2),lt(.5,.02,2,pe+Ke*1.05,.016,we+5.2)),M.push(lt(2,.02,.5,pe-5.2,.016,we+Ke*1.05),lt(2,.02,.5,pe+5.2,.016,we+Ke*1.05));for(let[Ke,dt]of[[1,1],[-1,-1]]){let At=pe+Ke*(Kl+.3),ne=we+dt*(Bn/2+1.2);A.push(xi(.09,.12,6.5,At,3.25,ne,6),lt(1.6,.08,.08,At-Ke*.8,6.4,ne));let St=lt(.6,.2,.35,At-Ke*1.5,6.3,ne);y.push(St),t.lampHeads.push(new I(At-Ke*1.5,6.15,ne))}for(let[Ke,dt,At]of[[-1,-1,0],[1,1,1]]){let ne=pe+Ke*(Kl+.3),St=we+dt*(Kl+.3);A.push(xi(.07,.07,3.4,ne,1.7,St,6)),A.push(lt(.38,1.05,.32,ne,3.6,St)),t.semaforos.push({x:ne,z:St,axis:At,face:At?[0,-dt]:[-Ke,0]})}let Ae=pe+(Kl+.3),Ze=we-Bn/2-6;T.push(xi(.17,.2,.7,Ae,.5,Ze,8),xi(.12,.12,.2,Ae,.95,Ze,8),lt(.5,.1,.1,Ae,.65,Ze));let Ye=pe-(pu-.5),Xe=we+Bn/2+7;b.push(xi(.32,.28,.95,Ye,.64,Xe,10),xi(.35,.35,.08,Ye,1.14,Xe,10)),(se+oe)%2===0&&R.push(lt(.55,1.1,.5,pe+(pu-.45),.7,we+Bn/2+4),xi(.28,.28,.55,pe+(pu-.45),1.25,we+Bn/2+4)),t.steam.push(new I(pe+mt(-2,2),.1,we+mt(-2,2)))}nn(_,n({map:N}),s),nn(g,n({color:8815484}),s),nn(x,n({color:14266938}),s),nn(M,n({color:14276300}),s);for(let se of a.concat(l,c,[h]))nn(se.userData.geos,se,s);if(nn(d,n({color:5983298}),s),nn(u,n({color:3880757}),s),nn(f,n({color:1907999}),s),nn(p,n({color:7230534}),s),nn(m,n({color:7031603}),s),nn(T,n({color:11740702}),s),nn(b,n({color:8159622}),s),nn(R,n({color:2051724}),s),nn(A,n({color:3095091}),s),nn(y,new Nt({color:16765834}),s),nn(F,n({color:5922659}),s),E.length){let se=Mp();se.repeat.set(24,4),nn(E,new yn({map:se,transparent:!0,alphaTest:.3,side:Zt}),s)}U.forEach((se,oe)=>nn(O[oe],se,s));let Y=Pr(),ce=new Tt().setFromPoints(t.lampHeads),$=new Ii(ce,new ri({map:Y,color:16760944,size:3,sizeAttenuation:!0,transparent:!0,depthWrite:!1,blending:Rs,opacity:.55,fog:!0}));$.matrixAutoUpdate=!1,s.add($);let te=new ai(.1,8,6),re=t.semaforos.length*3,Te=new Dn(te,new Nt({color:16777215}),re),Ge=new He;t.semaforos.forEach((se,oe)=>{for(let pe=0;pe<3;pe++)Ge.makeTranslation(se.x+(se.axis,0),3.95-pe*.33,se.z),Te.setMatrixAt(oe*3+pe,Ge.multiply(new He().makeScale(2.1,1,2.1)))}),s.add(Te);let Q=[new Ee(3805200),new Ee(3813392),new Ee(1063448)],ye=[new Ee(16724e3),new Ee(16760864),new Ee(3211104)],be=-1;return t.atualizaSemaforos=se=>{let oe=se%20,pe=oe<8?0:oe<10?1:oe<18?2:3;pe!==be&&(be=pe,t.semaforos.forEach((we,Ae)=>{let Ze=we.axis===0&&pe===0||we.axis===1&&pe===2,Ye=we.axis===0&&pe===1||we.axis===1&&pe===3,Xe=Ze?2:Ye?1:0;for(let Ke=0;Ke<3;Ke++)Te.setColorAt(Ae*3+Ke,Ke===Xe?ye[Ke]:Q[Ke])}),Te.instanceColor.needsUpdate=!0)},t.atualizaSemaforos(0),t}function Ep(s,t){let n=[],i=new vt(4.6,.7,1.9);i.translate(0,.65,0);let r=new vt(2.5,.6,1.75);r.translate(-.25,1.3,0);let o=new vt(2.3,.45,1.8);o.translate(-.25,1.3,0);let a=Fo([lt(.15,.25,1.95,2.33,.45,0),lt(.15,.25,1.95,-2.33,.45,0)]),l=new Yn(.36,.36,.28,10);l.rotateX(Math.PI/2);let c=Fo([[1.45,.9],[1.45,-.9],[-1.45,.9],[-1.45,-.9]].map(([M,T])=>l.clone().translate(M,.36,T))),h=Fo([lt(.06,.16,.4,2.31,.75,.65),lt(.06,.16,.4,2.31,.75,-.65)]),u=(M,T)=>{let b=new Dn(M,T,t);return b.instanceMatrix.setUsage(_h),s.add(b),n.push(b),b},d=u(i,new yn({color:16777215}));u(r,new yn({color:16777215})),u(o,new yn({color:1845043})),u(a,new yn({color:13225168})),u(c,new yn({color:1381653})),u(h,new Nt({color:16773568}));let f=[8007199,9071931,3100495,5972787,14207909,3955322,7356948,10234410,2973246,11570519,4605514,2046559];for(let M=0;M<t;M++){let T=new Ee(Tn(f));n[0].setColorAt(M,T),n[1].setColorAt(M,M%3===0?new Ee(15262416):T)}n[0].instanceColor.needsUpdate=!0,n[1].instanceColor.needsUpdate=!0;let p=new He,m=new Lt,_=new I(1,1,1),g=new I(0,1,0),x=new I;return{set(M,T,b,R){m.setFromAxisAngle(g,R),p.compose(x.set(T,0,b),m,_);for(let A of n)A.setMatrixAt(M,p)},commit(){for(let M of n)M.instanceMatrix.needsUpdate=!0}}}var Fs=new URLSearchParams(location.search),Tu={};try{Tu=JSON.parse(localStorage.getItem("tioJulius")||"{}")}catch{}var zn={usuario:(Fs.get("user")||Tu.usuario||"").replace(/^@/,""),voz:Fs.get("voz")||Tu.voz||"",auto:Fs.get("auto")==="1",demo:Fs.get("demo")==="1"},ei=new Gl({antialias:!0,powerPreference:"high-performance"}),os=1;ei.setPixelRatio(os);var jl=document.getElementById("palco"),vn=0,yi=0;function kp(){yi=innerHeight,vn=Math.round(yi*9/16),vn>innerWidth&&(vn=innerWidth,yi=Math.round(vn*16/9)),jl.style.width=vn+"px",jl.style.height=yi+"px",jl.style.setProperty("--u",vn/100+"px")}kp();ei.setSize(vn,yi);ei.outputColorSpace=yt;ei.toneMapping=So;ei.toneMappingExposure=1.12;document.getElementById("cena").appendChild(ei.domElement);var Ct=new vs,wn=new qt(58,9/16,.1,130);addEventListener("resize",()=>{kp(),ei.setSize(vn,yi),zi=0});Ct.add(new mo(16770760,6247778,1.75));var Gp=new es(16761482,2.6);Gp.position.set(-60,45,-30);Ct.add(Gp);var Vo=new es(16773600,1);Ct.add(Vo);Ct.add(Vo.target);{let s=new Tr(ei);Ct.environment=s.fromScene(new Yl,.04).texture,Ct.environmentIntensity=.3,s.dispose()}var wu=bp(Ct),_v=5.4,Zl=4.75,Uu=[[1,0],[-1,0],[0,1],[0,-1]];function hc(s,t,n){return{i:t,j:n,d:[1,0],pts:[],off:s}}function Hn(s,t=!0){let n=Uu.filter(([_,g])=>{let x=s.i+_,M=s.j+g;return!(x<0||M<0||x>Bt||M>Bt||t&&_===-s.d[0]&&g===-s.d[1])}),i=n.find(_=>_[0]===s.d[0]&&_[1]===s.d[1]);(!i||De()<.45)&&(i=n[Math.floor(De()*n.length)]);let r=s.d,o=s.off,a=Math.abs(o),l=new ze(Ut(s.i),Ut(s.j)),c=new ze(i[0],i[1]),h=new ze(-c.y,c.x),u=new ze(-r[1],r[0]),d=new ze(r[0],r[1]),f=r[0]===-i[1]&&r[1]===i[0],p=i[0]===-r[1]&&i[1]===r[0];s.pts.length&&(o>0&&f||o<0&&p)&&s.pts.push(l.clone().addScaledVector(u,o).addScaledVector(d,a)),s.pts.push(l.clone().addScaledVector(h,o).addScaledVector(c,a)),s.i+=i[0],s.j+=i[1],s.d=i;let m=new ze(Ut(s.i),Ut(s.j));s.pts.push(m.clone().addScaledVector(h,o).addScaledVector(c,-a))}var V={obj:null,mixer:null,acts:{},pos:new I,yaw:0,speed:0,walker:hc(_v,1,1),estado:"andar",fimDanca:0,cabeca:null,falando:!1,topo:1.9},Fu=!1;new ss().load(window.MODELO||"models/tio.glb",s=>{let t=s.scene;V.malhas=[],t.traverse(d=>{d.isMesh&&(d.frustumCulled=!1,V.malhas.push(d),d.material&&(d.material.metalness=0,d.material.roughness=.72)),d.isBone&&/Head$/.test(d.name)&&(V.cabeca=d),d.isBone&&/Spine2$/.test(d.name)&&(V.peito=d)}),t.updateMatrixWorld(!0);let n=new Gt().setFromObject(t,!0),r=1.78/(n.max.y-n.min.y),o=new Ot;t.scale.multiplyScalar(r),t.position.y=-n.min.y*r,o.add(t),Ct.add(o),V.obj=o,V.mixer=new ts(t);let a=1;t.traverse(d=>{d.name==="Armature"&&(a=d.scale.x)});for(let d of s.animations){if(/^(andar|virar|cambalhota)/.test(d.name)){for(let p of d.tracks)if(/Hips\.position$/.test(p.name)){let m=p.values,_=m.length;d.name==="andar"&&(V.passo=Math.abs(m[_-2]-m[1])*a*r/d.duration);for(let g=0;g<_;g+=3)m[g]=m[0],m[g+1]=m[1]}}let f=V.mixer.clipAction(d);V.acts[d.name]=f,uc[d.name]?.once&&(f.setLoop(Co,1),f.clampWhenFinished=!0)}V.clips=s.animations;let l=null;if(t.traverse(d=>{d.isBone&&/Hips$/.test(d.name)&&(l=d)}),V.acts.sentar&&l){V.acts.sentar.reset().play(),V.mixer.update(1.2),o.updateMatrixWorld(!0);let d=o.worldToLocal(l.getWorldPosition(new I));V.acts.sentar.stop(),V.mixer.update(0);let f=Math.max(.25,d.y-.13);Hi=Vp(f),Hi.position.set(d.x,f/2,d.z-.06),Hi.visible=!1,o.add(Hi),console.log("altura do caixote",f.toFixed(2))}{o.updateMatrixWorld(!0);let d=new I,f=-9,p=9;for(let m of V.malhas){let _=m.geometry.attributes.position;for(let g=0;g<_.count;g+=3)d.fromBufferAttribute(_,g),m.boneTransform?m.boneTransform(g,d):m.applyBoneTransform&&m.applyBoneTransform(g,d),d.applyMatrix4(m.matrixWorld),o.worldToLocal(d),d.y>1.22&&d.y<1.42&&Math.abs(d.x)<.12&&(f=Math.max(f,d.z),p=Math.min(p,d.z))}V.peitoZ=f>-9?f:.18,console.log("frente do peito",f.toFixed(3),"costas",p.toFixed(3))}console.log("velocidade dos p\xE9s",V.passo),V.acts.andar.play();let c=new Fe(new ji(.55,20),new Nt({map:Pr(),color:0,transparent:!0,opacity:.45,depthWrite:!1}));c.rotation.x=-Math.PI/2,c.position.y=.18,o.add(c),Hn(V.walker,!1),Hn(V.walker);let h=V.walker.pts.shift();V.pos.set(h.x,.16,h.y);let u=V.walker.pts[0];V.yaw=Math.atan2(u.x-h.x,u.y-h.y),Fu=!0;{let[d,f]=Zp("frente");Go.copy(d),Iu.copy(f)}document.getElementById("carregando").style.display="none"});var uc={danca:{dur:9},capoeira:{dur:6.9},flutuar:{dur:7.2},cambalhota:{dur:3.4,once:!0},alongar:{dur:8.6,once:!0},sentar:{dur:8.2,once:!0},bravo:{dur:7.8,once:!0}},Hi=null;function Vp(s){let t=document.createElement("canvas");t.width=t.height=128;let n=t.getContext("2d");n.fillStyle="#9a6b3f",n.fillRect(0,0,128,128);for(let r=0;r<4;r++)n.fillStyle=r%2?"#a87648":"#8f6038",n.fillRect(4,6+r*30,120,24);n.strokeStyle="rgba(60,35,15,.55)",n.lineWidth=3;for(let r=0;r<40;r++){n.beginPath();let o=Math.random()*128;n.moveTo(Math.random()*128,o),n.lineTo(Math.random()*128,o+Math.random()*3),n.stroke()}n.strokeStyle="#5a3a1e",n.lineWidth=8,n.strokeRect(4,4,120,120);let i=new oi(t);return i.colorSpace=yt,new Fe(new vt(.5,s,.44),new wt({map:i,roughness:.9}))}function Wo(s){let t=uc[s];if(!Fu||!t||V.estado==="acao"||V.estado==="evento")return;let n=s==="danca"?["danca1","danca2","robo"][Math.floor(De()*3)]:s;V.acts[n]&&(V.estado="acao",V.acaoAtual=s,V.restoAcao=t.dur,Bs(n,s==="sentar"?.6:.4),Hi&&(Hi.visible=s==="sentar"))}function yv(){Wo("danca")}function Bs(s,t=.4){let n=V.acts[s];if(n){for(let[i,r]of Object.entries(V.acts))i!==s&&r.isRunning()&&r.fadeOut(t);n.reset().setEffectiveWeight(1).fadeIn(t).play()}}var qo=[],Wp=14,Tp=[14039599,8362554,10251070,11053224,6988e3,11546720,14725184,3815994,4170651,15260864,11563200,14711338],wp=[[1,1,1],[1.25,1.18,1.1],[1.55,1.42,1.3],[1.8,1.62,1.45],[.85,.85,.85]];function vv(s,t,n){let i=document.createElement("canvas");i.width=s.width,i.height=s.height;let r=i.getContext("2d",{willReadFrequently:!0});r.drawImage(s,0,0);let o=r.getImageData(0,0,i.width,i.height),a=o.data,l=new Ee(t),c=l.r*255,h=l.g*255,u=l.b*255,d=0,f=0;for(let _=0;_<a.length;_+=16){let g=a[_],x=a[_+1],M=a[_+2];M>g+12&&M>x&&(d+=(g+x+M)/3,f++)}let p=f?d/f:60;for(let _=0;_<a.length;_+=4){let g=a[_],x=a[_+1],M=a[_+2];if(M>g+12&&M>x){let T=Math.min(1.6,(g+x+M)/3/p)*1.15;a[_]=Math.min(255,c*T),a[_+1]=Math.min(255,h*T),a[_+2]=Math.min(255,u*T)}else g>M+18&&g>=x&&(a[_]=Math.min(255,g*n[0]),a[_+1]=Math.min(255,x*n[1]),a[_+2]=Math.min(255,M*n[2]))}r.putImageData(o,0,0);let m=new oi(i);return m.colorSpace=yt,m.flipY=!1,m}function Xp(){let s=V.walker,t=Math.max(0,Math.min(Bt,s.i+Math.floor(De()*5)-2)),n=Math.max(0,Math.min(Bt,s.j+Math.floor(De()*5)-2));return[t,n]}function Au(s){let t=V.walker,n=De(),i,r,o,a;n<.7&&t.d?(i=t.i,r=t.j,o=[-t.d[0],-t.d[1]],a=De()<.5?-Zl:Zl):([i,r]=Xp(),o=Uu[Math.floor(De()*4)],a=De()<.5?-Zl:Zl),s.walker=hc(a,i,r),s.walker.d=o;let l=new ze(Ut(i),Ut(r)),c=new ze(o[0],o[1]),h=new ze(-c.y,c.x),u=Math.abs(a),d=i+o[0],f=r+o[1];d<0||f<0||d>Bt||f>Bt?(Hn(s.walker,!1),Hn(s.walker)):(s.walker.pts.push(l.clone().addScaledVector(h,a).addScaledVector(c,u)),s.walker.i=d,s.walker.j=f,s.walker.pts.push(new ze(Ut(d),Ut(f)).addScaledVector(h,a).addScaledVector(c,-u)),Hn(s.walker));let p=s.walker.pts.shift();s.pos.set(p.x,.16,p.y);let m=s.walker.pts[0],_=De()*.7;s.pos.x+=(m.x-p.x)*_,s.pos.z+=(m.y-p.y)*_,s.yaw=Math.atan2(m.x-p.x,m.y-p.y)}new ss().load(window.MODELO_NPC||"models/npc.glb",s=>{let t=s.scene;t.updateMatrixWorld(!0);let n=new Gt().setFromObject(t,!0),i=n.max.y-n.min.y,r=1;t.traverse(f=>{f.name==="Armature"&&(r=f.scale.x)});let o=s.animations[0],a=1.5;for(let f of o.tracks)if(/Hips\.position$/.test(f.name)){let p=f.values,m=p.length;a=Math.abs(p[m-2]-p[1])*r/i/o.duration;for(let _=0;_<m;_+=3)p[_]=p[0],p[_+1]=p[1]}let l=null;t.traverse(f=>{f.isMesh&&(l=f.material)});let c=l.map.image,h=[];for(let f=0;f<10;f++)h.push(vv(c,Tp[f*5%Tp.length],wp[f%wp.length]));Yv={base:t,clip:o,srcMat:l,img:c,box:n,h0:i,passo:a};let u=new Nt({map:Pr(),color:0,transparent:!0,opacity:.35,depthWrite:!1}),d=new ji(.45,16);for(let f=0;f<Wp;f++){let p=Ar(t),m=1.6+De()*.3,_=m/i,g=.9+De()*.25,x=l.clone();x.map=h[f%h.length],x.metalness=0,x.roughness=.9,p.traverse(E=>{E.isMesh&&(E.material=x,E.frustumCulled=!1)}),p.scale.set(_*g,_,_*g),p.position.y=-n.min.y*_;let M=new Ot;M.add(p);let T=new Fe(d,u);T.rotation.x=-Math.PI/2,T.position.y=.18,M.add(T),Ct.add(M);let b=new ts(p),R=b.clipAction(o);R.play(),R.time=De()*o.duration;let A=a*m*(.92+De()*.1),y={obj:M,mixer:b,act:R,vel:A,pos:new I,yaw:0,walker:null};Au(y),qo.push(y)}});function Mv(s){let t=Math.max(4,Wp-Rt.length);for(let n=0;n<qo.length;n++){let i=qo[n];if(n>=t){i.obj.visible=!1;continue}let r=i.walker;for(;r.pts.length<4;)Hn(r);let o=r.pts[0],a=o.x-i.pos.x,l=o.y-i.pos.z;Math.hypot(a,l)<.6&&r.pts.shift();let c=Math.atan2(a,l)-i.yaw;c=Math.atan2(Math.sin(c),Math.cos(c)),i.yaw+=Math.sign(c)*Math.min(Math.abs(c),2.4*s);let h=i.vel*(1-Math.min(.5,Math.abs(c)/2)),u=i.pos.x+Math.sin(i.yaw)*.9,d=i.pos.z+Math.cos(i.yaw)*.9;Math.hypot(u-V.pos.x,d-V.pos.z)<.75&&(h*=.2),i.pos.x+=Math.sin(i.yaw)*h*s,i.pos.z+=Math.cos(i.yaw)*h*s,i.act.timeScale=h/i.vel;let f=Math.hypot(i.pos.x-V.pos.x,i.pos.z-V.pos.z);f>55&&(Au(i),Math.hypot(i.pos.x-wn.position.x,i.pos.z-wn.position.z)<12&&Au(i));let p=f<60;p&&Math.hypot(i.pos.x-wn.position.x,i.pos.z-wn.position.z)<1.8&&(p=!1),i.obj.visible=p,p&&(i.mixer.update(s),i.obj.position.copy(i.pos),i.obj.rotation.y=i.yaw)}}var Ou=9,Bu=new Tt;Bu.setAttribute("position",new ut([0,0,.12,-.45,.12,-.05,0,0,-.18,0,0,.12,0,0,-.18,.45,.12,-.05],3));Bu.computeVertexNormals();var Xo=new Dn(Bu,new Nt({color:2762288,side:Zt}),Ou);Xo.frustumCulled=!1;Ct.add(Xo);var jt={t:99,dur:14,o:new I,d:new I,offs:[]};for(let s=0;s<Ou;s++)jt.offs.push([(De()-.5)*6,(De()-.5)*2,(De()-.5)*6,De()*6]);var Ap=new He,Rp=new Lt,Cp=new I,Bo=new I,Sv=new I(0,1,0);function bv(s){if(jt.t+=s,jt.t>jt.dur+10){jt.t=0;let n=De()*Math.PI*2;jt.d.set(Math.cos(n),0,Math.sin(n)),jt.o.copy(V.pos).addScaledVector(jt.d,-60),jt.o.y=14+De()*8}let t=Math.atan2(jt.d.x,jt.d.z);for(let n=0;n<Ou;n++){let i=jt.offs[n];Bo.copy(jt.o).addScaledVector(jt.d,jt.t*9),Bo.x+=i[0],Bo.y+=i[1]+Math.sin(jt.t*1.5+i[3])*.5,Bo.z+=i[2];let r=Math.sin(jt.t*14+i[3]);Rp.setFromAxisAngle(Sv,t),Cp.set(1,r,1),Ap.compose(Bo,Rp,Cp),Xo.setMatrixAt(n,Ap)}Xo.instanceMatrix.needsUpdate=!0,Xo.visible=jt.t<jt.dur}var Yo=30,qp=12,rc=Ep(Ct,Yo+qp),Ur=0;for(let s=0;s<=Bt&&Ur<Yo;s++)for(let t=0;t<=Bt&&Ur<Yo;t++){if(De()<.4)continue;let n=De()<.5,i=De()<.5?1:-1,r=(De()-.5)*(an-Bn-14),o=Ut(s)+(n?an/2+r:i*3.15),a=Ut(t)+(n?i*3.15:an/2+r);Math.abs(o)>Ut(Bt)||Math.abs(a)>Ut(Bt)||rc.set(Ur++,o,a,n?0:Math.PI/2)}for(;Ur<Yo;Ur++)rc.set(Ur,999,999,0);var Ru=[];for(let s=0;s<qp;s++){let t=hc(1.25,Math.floor(De()*(Bt+1)),Math.floor(De()*(Bt+1)));Hn(t,!1),Hn(t);let n=t.pts.shift();Ru.push({w:t,x:n.x,z:n.y,yaw:0,v:7+De()*3})}var Yp=3,Zo=wu.steam.length*Yp,Ql=new Float32Array(Zo*3),ec=new Float32Array(Zo*3),Cu=new Float32Array(Zo);for(let s=0;s<Zo;s++)Cu[s]=De()*4;var Ko=new Tt;Ko.setAttribute("position",new Ht(Ql,3));Ko.setAttribute("color",new Ht(ec,3));var Kp=new Ii(Ko,new ri({map:Pr(),size:2.6,vertexColors:!0,transparent:!0,depthWrite:!1,blending:Rs,fog:!0}));Kp.frustumCulled=!1;Ct.add(Kp);var Ev=0,Ip=null,Go=new I(0,5,10),Iu=new I,zo=new I,Pp=new I,lE=new I,Jn=new I,Lr=new I,Tv={atras:[-4.2,-1.2,2.4,2,1.6],lado:[1.2,-4.8,1.7,0,1.4],frente:[3.6,-.9,1.75,0,1.5],alto:[-7,-6,11,3,0],danca:[3.2,-2.2,1.5,0,1.1]};function Pu(s){let t=((s.x-Ut(0))%an+an)%an,n=((s.z-Ut(0))%an+an)%an,i=Math.min(t,an-t),r=Math.min(n,an-n),o=6.3;return i>o&&r>o&&(i-o<r-o?s.x+=(t<an/2?-1:1)*(i-o):s.z+=(n<an/2?-1:1)*(r-o)),s}function Zp(s){let t=V.planoEvento;if(t&&V.estado==="evento")return Jn.copy(t.base).addScaledVector(t.f,7.2).addScaledVector(t.r,.7),Jn.y+=2.3,Lr.copy(t.base).addScaledVector(t.r,-1.3).addScaledVector(t.f,-.4),Lr.y+=1.3,Pu(Jn),[Jn,Lr];let n=Tv[s],i=V.camYaw??V.yaw;zo.set(Math.sin(i),0,Math.cos(i)),Pp.set(-zo.z,0,zo.x),Jn.copy(V.pos).addScaledVector(zo,n[0]).addScaledVector(Pp,n[1]),Jn.y+=n[2],Lr.copy(V.pos).addScaledVector(zo,n[3]),Lr.y+=n[4],Pu(Jn);let r=Math.hypot(Jn.x-V.pos.x,Jn.z-V.pos.z);return r<3.2&&s!=="frente"&&(Jn.y+=(3.2-r)*1.2),[Jn,Lr]}var fn=document.getElementById("balao"),wv=document.getElementById("b-foto"),Av=document.getElementById("b-nome"),yu=document.getElementById("b-perg"),oc=document.getElementById("b-resp"),Ho=new I,zi=0,vu=0,Lp=-1,Np=-1;function Rv(){if(!V.obj||fn.style.display==="none")return;Ho.copy(V.pos),Ho.y+=2,Ho.project(wn);let s=(Ho.x*.5+.5)*vn,t=(-Ho.y*.5+.5)*yi-18;zi||(zi=fn.offsetWidth,vu=fn.offsetHeight),s=Math.max(zi/2+8,Math.min(vn-zi/2-8,s)),t=Math.max(vu+yi*.07,Math.min(yi*.55,t)),s=Math.round(s-zi/2),t=Math.round(t-vu),(s!==Lp||t!==Np)&&(Lp=s,Np=t,fn.style.transform=`translate(${s}px, ${t}px)`)}var ac=[],Mu=!1,$n=new Audio,Mt=null;$n.crossOrigin="anonymous";var zu=Math.max(.2,Math.min(5,parseFloat(Fs.get("volume")||"2.2"))),Dp=!1;async function Cv(){if(!Dp)try{if(Mt=Mt||new(window.AudioContext||window.webkitAudioContext),Mt.state!=="running")try{await Promise.race([Mt.resume(),new Promise(i=>setTimeout(i,300))])}catch{}if(Mt.state!=="running")return;Dp=!0;let s=Mt.createMediaElementSource($n),t=Mt.createGain();t.gain.value=zu;let n=Mt.createDynamicsCompressor();n.threshold.value=-10,n.knee.value=6,n.ratio.value=8,n.attack.value=.003,n.release.value=.15,s.connect(t),t.connect(n),n.connect(Mt.destination)}catch(s){Qn("amplificador falhou: "+s.message)}}var Up={garca:"sons/garca.mp3",peido:"sons/peido.mp3",freio:"sons/freio.mp3"},Su={};async function tc(s,t=1){try{if(Mt=Mt||new(window.AudioContext||window.webkitAudioContext),Mt.state!=="running")try{await Promise.race([Mt.resume(),new Promise(n=>setTimeout(n,300))])}catch{}if(Mt.state==="running"){Su[s]=Su[s]||Mt.decodeAudioData(await(await fetch(Up[s])).arrayBuffer());let n=Mt.createBufferSource();n.buffer=await Su[s];let i=Mt.createGain();i.gain.value=Math.min(2.5,zu*.75)*t,n.connect(i),i.connect(Mt.destination),n.start();return}}catch(n){Qn("efeito "+s+" falhou: "+n.message)}try{let n=new Audio(Up[s]);n.volume=Math.min(1,t),n.play().catch(()=>{})}catch{}}function Qn(s){console.warn(s);try{window.__sock&&window.__sock.emit("log",s)}catch{}}async function Fp(s,t){let n=Math.max(2.5,s.length/14),i,r=new Promise(d=>i=d),o=!1;if(t){try{$n.src=t,$n.volume=1,await Cv(),await $n.play(),o=!0,$n.onended=()=>i(),$n.onerror=()=>i(),await new Promise(d=>{isFinite($n.duration)?d():$n.onloadedmetadata=d,setTimeout(d,800)}),isFinite($n.duration)&&(n=$n.duration)}catch(d){Qn("\xE1udio 1 falhou: "+(d&&d.name+" "+d.message))}if(!o)try{Mt=Mt||new(window.AudioContext||window.webkitAudioContext),Mt.state!=="running"&&await Mt.resume();let d=await(await fetch(t)).arrayBuffer(),f=await Mt.decodeAudioData(d),p=Mt.createBufferSource();p.buffer=f;let m=Mt.createGain();m.gain.value=zu,p.connect(m),m.connect(Mt.destination),p.onended=()=>i(),p.start(),o=!0,n=f.duration,Qn("\xE1udio tocado pelo 2\xBA jeito (Web Audio), estado: "+Mt.state)}catch(d){Qn("\xE1udio 2 falhou: "+(d&&d.name+" "+d.message))}}if(!o&&!t&&"speechSynthesis"in window){let d=new SpeechSynthesisUtterance(s);d.lang="pt-BR",d.rate=1.02,d.pitch=.8;let f=speechSynthesis.getVoices().find(p=>/pt[-_]BR/i.test(p.lang)&&/\bmale|antonio|daniel|ricardo|homem|masculin/i.test(p.name)&&!/female|feminin|maria|francisca|luciana|helo/i.test(p.name));f?(d.voice=f,d.onend=()=>i(),d.onerror=()=>i(),speechSynthesis.speak(d),o=!0):Qn("sem \xE1udio para esta fala (e sem voz masculina no navegador): s\xF3 o texto")}let a=performance.now(),l=-1,c=()=>{let d=Math.min(1,(performance.now()-a)/(n*1e3*.92)),f=Math.ceil(s.length*d);f!==l&&(l=f,oc.textContent=s.slice(0,f),zi=0),d<1&&V.falando&&requestAnimationFrame(c)};c();let h=new Promise(d=>setTimeout(d,(n+6)*1e3));o||setTimeout(()=>i(),n*1e3);let u=new Promise(d=>setTimeout(d,Math.max(2500,s.length/15*1e3)));await Promise.race([Promise.all([r,u]),h]),oc.textContent=s}function Hu(s){ac.push(s),ku()}function Jl(s){ac.unshift(s),ku()}async function ku(){if(Mu||!ac.length)return;Mu=!0;let s=ac.shift();wv.src=s.foto||"data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40"><rect width="40" height="40" fill="#f59e0b"/><text x="20" y="27" font-size="20" text-anchor="middle" fill="#fff" font-family="Arial">'+(s.nome||"?")[0].toUpperCase()+"</text></svg>"),Av.textContent=s.nome?"@"+s.nome:"",yu.textContent=s.pergunta||(s.tipo==="chegada"?"chegou na live \u{1F44B}":""),yu.style.display=yu.textContent?"block":"none",oc.textContent="",s.acao?Wo(s.acao):s.danca&&Wo("danca");let t=s.tipo!=="monologo";fn.classList.toggle("vip",!!s.vip),t&&(fn.style.display="block",zi=0,fn.classList.remove("sai"),fn.offsetWidth,fn.classList.add("entra")),V.falando=!0,Ip=V.estado==="acao"?null:"frente",cc=s.tipo==="presente",s.turma&&Fr(s.turma);try{s.evento==="garca"?(fn.style.display="none",await kv(),Wo("bravo"),fn.style.display="block",zi=0,await Pv(.3)):s.evento==="patrao"&&await Wv()}catch(n){Qn("evento falhou: "+n.message)}if(await Fp(s.resposta,s.audio),s.evento==="patrao"&&V.caminhao){try{await Xv(),qv(),s.resposta2&&(oc.textContent="",await Fp(s.resposta2,s.audio2))}catch(n){Qn("caminh\xE3o falhou: "+n.message)}Dv()}await new Promise(n=>setTimeout(n,1400)),t&&(fn.classList.remove("entra"),fn.classList.add("sai"),await new Promise(n=>setTimeout(n,350)),fn.style.display="none"),V.falando=!1,cc=!1,Ip=null,Ev=performance.now()+4e3,s.onDone&&s.onDone(),Mu=!1,setTimeout(ku,500)}var nc=[];function zs(s){nc.push(s)}function Iv(s){for(let t=nc.length-1;t>=0;t--)nc[t](s)===!1&&nc.splice(t,1)}var Pv=s=>new Promise(t=>setTimeout(t,s*1e3)),Jp=(s,t,n)=>{let i=t-s;return i=Math.atan2(Math.sin(i),Math.cos(i)),s+i*n},Lu=s=>s*s*(3-2*s);function Lv(){let s=Math.sin(V.yaw),t=Math.cos(V.yaw),n=Math.abs(s)>Math.abs(t)?new I(Math.sign(s),0,0):new I(0,0,Math.sign(t)),i=new I(-n.z,0,n.x);return{f:n,r:i}}function Nv(){V.estado="evento",V.camYaw=V.yaw}function Dv(){V.estado="andar",V.camYaw=null,V.planoEvento=null,V.obj.visible=!0,Bs("andar",.5)}var Uv=["rig_CharRoot","rig_CharRoot003","rig_CharRoot004","rig_CharRoot001","rig_CharRoot006","rig_CharRoot002","rig_CharRoot007","rig_CharRoot005"],Fv=[1.68,1.78,1.8,1.7,1.25,1.82,1.72,1.66],jn=null,Nu=null,$p=[],Gu=null;new ss().load("models/turma.glb",s=>{s.scene.updateMatrixWorld(!0),jn=Uv.map((t,n)=>{let i=s.scene.getObjectByName(t);if(!i)return null;let r=s.animations.filter(o=>o.name.startsWith("c"+n+"_")).map(o=>{let a=o.clone();return a.name=o.name.slice(o.name.indexOf("_")+1),a});return{rig:i,clips:r,k:n,alt:Fv[n]}}).filter(Boolean),console.log("turma carregada",jn.length)},void 0,s=>Qn("turma.glb falhou: "+s.message));new ss().load("models/patrao.glb",s=>{Nu=s.scene,$p=s.animations},void 0,s=>Qn("patrao.glb falhou: "+s.message));new ss().load("models/gaivota.glb",s=>{s.scene.updateMatrixWorld(!0);let t=new Ot,n=new Gt;s.scene.traverse(o=>{if(o.isMesh){let a=new Fe(o.geometry.clone().applyMatrix4(o.matrixWorld),o.material.clone());a.material.metalness=0,a.material.roughness=.8,t.add(a),n.expandByObject(a)}});let i=n.getCenter(new I),r=n.max.x-n.min.x;for(let o of t.children)o.geometry.translate(-i.x,-i.y,-i.z),o.geometry.scale(1/r,1/r,1/r);Gu=t},void 0,s=>Qn("gaivota.glb falhou: "+s.message));function Ov(s){let t=Ar(s.rig);s.rig.matrixWorld.decompose(t.position,t.quaternion,t.scale),t.position.set(0,0,0);let n=new Ot;n.add(t),t.traverse(h=>{h.isMesh&&(h.frustumCulled=!1,h.material=h.material.clone(),h.material.metalness=0,h.material.roughness=.85)});let i=new ts(t),r={};for(let h of s.clips){let u=i.clipAction(h);r[h.name]=u,uc[h.name]?.once&&(u.setLoop(Co,1),u.clampWhenFinished=!0)}r.andar.play(),i.update(0),n.updateMatrixWorld(!0);let o=new Gt().setFromObject(n,!0),a=o.max.y-o.min.y,l=s.alt/a;t.scale.multiplyScalar(l),n.updateMatrixWorld(!0);let c=new Gt().setFromObject(n,!0);return t.position.set(-(c.min.x+c.max.x)/2,-c.min.y,-(c.min.z+c.max.z)/2),{inner:n,mixer:i,acts:r}}function jp(){if(!Nu)return null;let s=Ar(Nu);s.traverse(c=>{c.isMesh&&(c.frustumCulled=!1,c.material&&(c.material.metalness=0))});let t=new Ot;t.add(s);let n=new ts(s),i=$p.find(c=>c.name.startsWith("bravo"));i&&(n.clipAction(i).play(),n.update(0)),t.updateMatrixWorld(!0);let r=new Gt().setFromObject(s,!0),o=1.72/(r.max.y-r.min.y);s.scale.multiplyScalar(o),t.updateMatrixWorld(!0);let a=new Gt().setFromObject(s,!0);s.position.set(-(a.min.x+a.max.x)/2,-a.min.y,-(a.min.z+a.max.z)/2);let l=n;return t.userData.mixer=l,Ct.add(t),zs(c=>{if(!t.parent)return!1;l.update(c)}),t}function Bv(){let s=new Ot,t={value:0};for(let n of Gu.children){let i=n.material.clone();i.onBeforeCompile=r=>{r.uniforms.uFlap=t,r.vertexShader=`uniform float uFlap;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        { float sx = sign(transformed.x); float ax = abs(transformed.x);
          float w = smoothstep(.06, .5, ax); float ang = uFlap * w;
          vec2 p = vec2(ax - .06, transformed.y); float c = cos(ang), s = sin(ang);
          transformed.x = sx * (.06 + p.x * c - p.y * s); transformed.y = p.x * s + p.y * c; }`)},i.customProgramCacheKey=()=>"gaivota",s.add(new Fe(n.geometry,i))}return s.userData.asas=[],s.userData.flap=t,s.scale.setScalar(1.7),s}function zv(){if(Gu)return Bv();let s=new Ot,t=new wt({color:16052714,roughness:.8}),n=new wt({color:10133670,roughness:.8}),i=new wt({color:15905076,roughness:.6}),r=new Nt({color:1118481}),o=new Fe(new ai(.22,14,10),t);o.scale.set(1,.9,2.1),s.add(o);let a=new Fe(new Yn(.045,.06,.55,8),t);a.position.set(0,.2,.45),a.rotation.x=.9,s.add(a);let l=new Fe(new ai(.08,10,8),t);l.position.set(0,.38,.66),s.add(l);let c=new Fe(new ai(.016,6,6),r);c.position.set(.06,.4,.7),s.add(c);let h=c.clone();h.position.x=-.06,s.add(h);let u=new Fe(new Ss(.03,.32,8),i);u.rotation.x=Math.PI/2,u.position.set(0,.36,.88),s.add(u);for(let f of[-1,1]){let p=new Fe(new Yn(.012,.012,.6,5),r);p.rotation.x=Math.PI/2-.2,p.position.set(f*.06,-.12,-.6),s.add(p)}let d=[];for(let f of[-1,1]){let p=new Ot;p.position.set(f*.12,.08,.05),s.add(p);let m=new Tt;m.setAttribute("position",new ut([0,0,.28,f*.95,.02,.05,0,0,-.32,f*.95,.02,.05,f*.8,0,-.25,0,0,-.32],3)),m.computeVertexNormals(),p.add(new Fe(m,new wt({color:16052714,roughness:.8,side:Zt})));let _=new Fe(new Sn(.22,.3),new wt({color:2829099,side:Zt}));_.rotation.x=-Math.PI/2,_.position.set(f*.88,.025,-.08),p.add(_),d.push([p,f])}return s.userData.asas=d,s.scale.setScalar(.95),s}function Hv(){let s=document.createElement("canvas");s.width=s.height=128;let t=s.getContext("2d");t.fillStyle="#f7f6ef";let n=(r,o,a)=>{t.beginPath(),t.arc(r,o,a,0,Math.PI*2),t.fill()};n(64,46,30),n(44,56,18),n(86,54,16),n(62,28,14);for(let[r,o,a]of[[42,46,7],[64,70,9],[88,40,6],[76,56,5]])t.fillRect(r-a/2,50,a,o),n(r,50+o,a*.75);t.fillStyle="rgba(120,130,90,.55)",n(60,44,9),n(70,50,6),t.fillStyle="rgba(40,40,40,.5)",n(56,40,4);let i=new oi(s);return i.colorSpace=yt,i}var bu=null,Dr=[],cE=new yo;function Op(){bu=bu||Hv();let s=new Fe(new Sn(.3,.36),new Nt({map:bu,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4})),t=(De()-.5)*.16,n=1.24+De()*.14,i=V.obj.localToWorld(new I(t,n,(V.peitoZ||.18)+.02)),r=new I(Math.sin(V.yaw),0,Math.cos(V.yaw));for(s.position.copy(i),s.lookAt(i.clone().add(r)),s.rotateZ((De()-.5)*.8),Ct.add(s),(V.peito||V.obj).attach(s),Dr.push(s);Dr.length>4;){let o=Dr.shift();o.parent&&o.parent.remove(o)}setTimeout(()=>{let o=Dr.indexOf(s);o>=0&&(Dr.splice(o,1),s.parent&&s.parent.remove(s))},2e4)}function kv(){return new Promise(s=>{let t=zv();Ct.add(t),tc("garca");let{f:n}={f:new I(Math.sin(V.yaw),0,Math.cos(V.yaw))},i=new I(n.z,0,-n.x),r=De()<.5?1:-1,o=5.2,a=0,l=!1,c=null,h=0;zs(u=>{a+=u;let d=a/o,f;d<.35?f=-12+11.7*Lu(d/.35):d<.6?f=-.3+.6*((d-.35)/.25):f=.3+14*Math.pow((d-.6)/.4,2);let p=Math.sin(d*Math.PI)*.25,m=new I(Math.sin(V.camYaw??V.yaw),0,Math.cos(V.camYaw??V.yaw)),_=new I(m.z,0,-m.x);t.position.copy(V.pos).addScaledVector(m,-1.4).addScaledVector(_,f*r*.8),t.position.y=V.pos.y+2.5+p,t.lookAt(t.position.clone().addScaledVector(_,r).add(new I(0,d>.6?.15:0,0)));let g=d>.35&&d<.6?Math.sin(a*22)*.45:Math.sin(a*11)*.7;for(let[x,M]of t.userData.asas)x.rotation.z=M*g;if(t.userData.flap&&(t.userData.flap.value=g),!l&&d>.45&&(l=!0,c=new Fe(new ai(.05,8,6),new Nt({color:16250607})),c.position.copy(t.position),c.position.y-=.15,Ct.add(c)),c){h+=u;let x=V.pos.clone().addScaledVector(m,.18);x.y+=1.4,c.position.lerp(x,Math.min(1,u*7+h*.12)),(c.position.distanceTo(x)<.08||h>.7)&&(Ct.remove(c),c=null,Op(),tc("peido"),s())}if(a>o)return Ct.remove(t),l||(Op(),tc("peido"),s()),!1})})}function Gv(){let s=document.createElement("canvas");s.width=512,s.height=256;let t=s.getContext("2d");t.fillStyle="#f3eee2",t.fillRect(0,0,512,256),t.fillStyle="#1f3b73",t.fillRect(0,0,512,46),t.fillRect(0,210,512,46),t.fillStyle="#c0262d",t.font="bold 64px Georgia, serif",t.textAlign="center",t.fillText("JORNAL",256,112),t.fillStyle="#1b1b1b",t.font="bold 34px Georgia, serif",t.fillText("DO BAIRRO",256,156),t.font="italic 22px Georgia, serif",t.fillText("entregas desde 1962",256,192),t.fillStyle="#ffffff",t.font="bold 22px Arial",t.fillText("DAILY NEWS \u2022 DAILY NEWS \u2022 DAILY NEWS",256,31);let n=new oi(s);return n.colorSpace=yt,n}function Vv(){let s=new Ot,t=new wt({color:2046835,roughness:.5}),n=new wt({color:15986402,roughness:.7}),i=new wt({map:Gv(),roughness:.7}),r=new wt({color:2240576,roughness:.2,metalness:.3}),o=new wt({color:1381653,roughness:.9}),a=new wt({color:13620182,roughness:.3,metalness:.6}),l=new Fe(new vt(2.3,2.4,4.2),[i,i,n,n,i,n]);l.position.set(0,1.85,-.9),s.add(l),l.geometry.groups.forEach((_,g)=>_.materialIndex=g);let c=new Fe(new vt(2.2,1.7,1.8),t);c.position.set(0,1.4,2.15),s.add(c);let h=new Fe(new vt(2.1,.8,.8),t);h.position.set(0,.95,3.35),s.add(h);let u=new Fe(new vt(2.05,.7,.05),r);u.position.set(0,1.8,3.06),u.rotation.x=-.15,s.add(u);for(let _ of[-1,1]){let g=new Fe(new vt(.05,.6,.9),r);g.position.set(_*1.11,1.75,2.25),s.add(g)}let d=new Fe(new vt(.04,1.25,.95),new wt({color:2772111,roughness:.5}));d.position.set(-1.12,1.25,2.2),s.add(d),s.userData.portaGeo=d;let f=new Fe(new vt(1.4,.5,.05),a);f.position.set(0,.95,3.76),s.add(f);for(let _ of[-1,1]){let g=new Fe(new ji(.15,12),new Nt({color:16774084}));g.position.set(_*.78,1,3.77),s.add(g)}let p=new Fe(new vt(2,.3,6.6),new wt({color:2236962}));p.position.set(0,.55,.35),s.add(p);let m=[];for(let _ of[2.6,-.7,-2.1])for(let g of[-1,1]){let x=new Fe(new Yn(.48,.48,.35,16),o);x.rotation.z=Math.PI/2,x.position.set(g*1.02,.48,_),s.add(x),m.push(x)}return s.userData.rodas=m,s}function Wv(){return new Promise(s=>{Nv(),Bs("bravo",.5);let{f:t,r:n}=Lv(),i=Vv();Ct.add(i);let r=V.pos.clone().addScaledVector(n,-2.35).addScaledVector(t,-1.6);r.y=0,V.planoEvento={base:V.pos.clone(),f:t,r:n};let o=r.clone().addScaledVector(t,-34);i.position.copy(o),i.lookAt(o.clone().add(t));let a=3.6,l=0,c=!1;zs(h=>{l+=h,!c&&l>a-2.05&&(c=!0,tc("freio"));let u=i.position.clone();i.position.lerpVectors(o,r,e);let d=i.position.distanceTo(u)/Math.max(h,.001);for(let f of i.userData.rodas)f.rotation.x+=d*h/.48;if(i.rotation.x=k>.92&&k<1?Math.sin(l*30)*.01:0,k>=1){let f=jp();if(f){let p=i.position.clone().addScaledVector(n,1.6).addScaledVector(t,2.2);f.position.set(p.x,V.pos.y,p.z),f.rotation.y=Math.atan2(V.pos.x-p.x,V.pos.z-p.z),V.caminhao.patrao=f}return s({cam:i,f:t,r:n}),!1}}),V.caminhao={cam:i,f:t,r:n}})}async function Xv(){let{cam:s,f:t,r:n}=V.caminhao;V.caminhao.patrao&&(Ct.remove(V.caminhao.patrao),V.caminhao.patrao=null);let i=s.position.clone().addScaledVector(n,1.35).addScaledVector(t,2.2);i.y=V.pos.y,Bs("andar",.3),V.acts.andar.timeScale=1,await new Promise(o=>{let a=V.pos.clone(),l=V.yaw,c=Math.atan2(i.x-a.x,i.z-a.z),h=0;zs(u=>{h+=u;let d=Math.min(1,h/1.4);if(V.yaw=Jp(l,c,Math.min(1,d*3)),V.pos.lerpVectors(a,i,Lu(d)),d>=1)return o(),!1})}),V.obj.visible=!1,await new Promise(o=>{let a=0;zs(l=>{if(a+=l,s.rotation.z=Math.sin(a*18)*.015,s.position.y=Math.abs(Math.sin(a*9))*.04,a>2.6)return s.rotation.z=0,s.position.y=0,o(),!1})}),V.yaw=Math.atan2(n.x,n.z),V.obj.visible=!0,Bs("cambalhota",.15);let r=i.clone().addScaledVector(n,1.1).addScaledVector(t,.4);await new Promise(o=>{let a=V.pos.clone(),l=0;zs(c=>{l+=c;let h=Math.min(1,l/2.4);if(V.pos.lerpVectors(a,r,Lu(Math.min(1,h*1.6))),h>=1)return o(),!1})}),V.yaw=Math.atan2(t.x,t.z),Bs("bravo",.4)}function qv(){let s=V.caminhao;if(!s)return;V.caminhao=null;let{cam:t,f:n}=s,i=0,r=0;zs(o=>{i+=o,r=Math.min(12,r+o*4.5),t.position.addScaledVector(n,r*o);for(let a of t.userData.rodas)a.rotation.x+=r*o/.48;if(i>7)return Ct.remove(t),!1})}var Yv=null,Rt=[],Os=[],ko=null;function Kv(){(!ko||Math.hypot(V.pos.x-ko.x,V.pos.z-ko.z)>.25)&&(ko={x:V.pos.x,z:V.pos.z},Os.unshift(ko),Os.length>160&&Os.pop())}function Qp(s){let t=Math.hypot(V.pos.x-(Os[0]?.x??V.pos.x),V.pos.z-(Os[0]?.z??V.pos.z)),n={x:V.pos.x,z:V.pos.z};for(let r=0;r<Os.length;r++){let o=Os[r],a=Math.hypot(o.x-n.x,o.z-n.z);if(t+a>=s&&a>0){let l=(s-t)/a;return{x:n.x+(o.x-n.x)*l,z:n.z+(o.z-n.z)*l,dx:(n.x-o.x)/a,dz:(n.z-o.z)/a}}t+=a,n=o}let i=V.yaw;return{x:V.pos.x-Math.sin(i)*s,z:V.pos.z-Math.cos(i)*s,dx:Math.sin(i),dz:Math.cos(i)}}function Zv(s){let t=0;for(let n of s)t=t*31+n.charCodeAt(0)>>>0;return t}function em(s){if(!jn||!jn.length)return null;let t=Zv(s.nome),n=new Set(Rt.map(m=>m.k)),i=(t+(s.troca||0))%jn.length;for(let m=0;m<jn.length&&n.has(i);m++)i=(i+1)%jn.length;let r=jn[i],o=Ov(r),a=new Ot;a.add(o.inner);let l=new Fe(new ji(.42,16),new Nt({map:Pr(),color:0,transparent:!0,opacity:.35,depthWrite:!1}));l.rotation.x=-Math.PI/2,l.position.y=.18,a.add(l);let c=Vp(.44*r.alt/1.75);c.position.set(0,.22*r.alt/1.75,-.12),c.visible=!1,a.add(c),Ct.add(a);let h=document.createElement("div");h.className="morador";let u=document.createElement("img");u.alt="",u.src=s.foto||"data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40"><rect width="40" height="40" fill="#0f5132"/><text x="20" y="27" font-size="20" text-anchor="middle" fill="#fff" font-family="Arial">'+(s.nome||"?")[0].toUpperCase()+"</text></svg>");let d=document.createElement("span");d.textContent="@"+(s.arroba||s.nome).slice(0,18),u.onerror=()=>{u.onerror=null,u.src="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40"><rect width="40" height="40" fill="#0f5132"/><text x="20" y="27" font-size="20" text-anchor="middle" fill="#fff" font-family="Arial">'+(s.nome||"?")[0].toUpperCase()+"</text></svg>")},h.append(u,d),document.getElementById("palco").appendChild(h);let f=document.createElement("div");f.className="fala-morador",document.getElementById("palco").appendChild(f);let p=Qp(8+Rt.length*1.2);return{nome:s.nome,foto:s.foto||"",arroba:s.arroba||"",troca:s.troca||0,ossos:$v(o.inner),palma:0,k:i,obj:a,mixer:o.mixer,acts:o.acts,act:o.acts.andar,vel:(V.passo||1.5)*r.alt/1.78,pos:new I(p.x,.16,p.z),yaw:Math.atan2(p.dx,p.dz),rotulo:h,fala:f,caixote:c,alt:r.alt,estado:"andar",resto:0}}function Vu(s,t){let n=Rt.find(a=>a.nome===s);if(!n||n.estado==="acao")return;let i=t==="danca"?"danca1":t,r=n.acts[i],o=uc[t];if(!(!r||!o)){n.estado="acao",n.resto=o.dur,n.acaoAtual=t;for(let[a,l]of Object.entries(n.acts))a!==i&&l.isRunning()&&l.fadeOut(.35);r.reset().setEffectiveWeight(1).fadeIn(.35).play(),r.timeScale=1,n.caixote.visible=t==="sentar"}}function lc(s,t){let n=Rt.find(i=>i.nome===s);!n||!t||(n.fala.textContent=t.length>70?t.slice(0,68)+"\u2026":t,n.fala.classList.add("mostra"),n.falaAte=performance.now()+Math.max(5e3,t.length*90))}function dc(s,t){let n=Rt.findIndex(o=>o.nome===s);if(n<0||!jn)return;let i=Rt[n],r=em({nome:s,foto:i.foto,arroba:i.arroba,troca:t??i.troca+1});r&&(r.pos.copy(i.pos),r.yaw=i.yaw,i.falaAte&&(r.fala.textContent=i.fala.textContent,r.falaAte=i.falaAte),Rt[n]=r,tm(i))}function tm(s){Ct.remove(s.obj),s.rotulo.classList.add("sai"),setTimeout(()=>s.rotulo.remove(),600),s.fala.remove(),s.obj.traverse(t=>{t.isMesh&&(t.material.map?.dispose(),t.material.dispose())})}var ic=null;function Fr(s){if(!jn){ic=s;return}let t=new Set(s.map(n=>n.nome));for(let n=Rt.length-1;n>=0;n--)t.has(Rt[n].nome)||(tm(Rt[n]),Rt.splice(n,1));for(let n of s){let i=Rt.find(r=>r.nome===n.nome);i&&(n.troca||0)!==i.troca&&dc(n.nome,n.troca||0)}for(let n of s)if(!Rt.some(i=>i.nome===n.nome)){let i=em(n);i&&Rt.push(i)}Rt.sort((n,i)=>s.findIndex(r=>r.nome===n.nome)-s.findIndex(r=>r.nome===i.nome))}var rs=new I,cc=!1;function Jv(s,t){if(t<=4){let o=Math.floor(s/2),a=s%2?-1:1;return[2+o*1.55+s%2*.5,a*.62]}let n=Math.floor(s/3),i=s%3,r=n%2?.45:-.2;return[2.1+n*1.75+i*.35,[-1.05,.05,1.15][i]+r]}function $v(s){let t={};return s.traverse(n=>{let i=n.isBone&&/bip_?([LR])_?(UpperArm|Forearm|Hand)/i.exec(n.name);i&&!t[i[1].toUpperCase()+i[2].toLowerCase()]&&(t[i[1].toUpperCase()+i[2].toLowerCase()]=n)}),t.Lupperarm&&t.Lforearm&&t.Lhand&&t.Rupperarm&&t.Rforearm&&t.Rhand?t:null}var Oe={S:new I,E:new I,H:new I,T:new I,E2:new I,C:new I,q:new Lt,qw:new Lt,qp:new Lt,a:new I,b:new I,d:new I,p:new I};function Bp(s,t,n){Oe.a.copy(t).normalize(),Oe.b.copy(n).normalize(),Oe.q.setFromUnitVectors(Oe.a,Oe.b),s.getWorldQuaternion(Oe.qw),Oe.qw.premultiply(Oe.q),s.parent.getWorldQuaternion(Oe.qp),s.quaternion.copy(Oe.qp.invert().multiply(Oe.qw)),s.updateMatrixWorld(!0)}function jv(s,t,n){let i=s.ossos,r=s.alt/1.75,o=new I(Math.sin(s.yaw),0,Math.cos(s.yaw)),a=i.Lupperarm.getWorldPosition(new I),l=i.Rupperarm.getWorldPosition(new I);Oe.C.copy(a).add(l).multiplyScalar(.5);let c=.5+.5*Math.sin(n*Math.PI*2*2.3);for(let h of["L","R"]){let u=i[h+"upperarm"],d=i[h+"forearm"],f=i[h+"hand"];u.getWorldPosition(Oe.S),d.getWorldPosition(Oe.E),f.getWorldPosition(Oe.H);let p=Oe.S.distanceTo(Oe.E),m=Oe.E.distanceTo(Oe.H),_=Oe.d.copy(Oe.S).sub(Oe.C);_.y=0,_.normalize(),Oe.T.copy(Oe.C).addScaledVector(o,.3*r).addScaledVector(_,(.035+.13*c)*r),Oe.T.y-=.1*r,Oe.T.lerpVectors(Oe.H,Oe.T,t);let g=Oe.a.copy(Oe.T).sub(Oe.S),x=Math.min(g.length(),(p+m)*.995);g.normalize();let M=(p*p-m*m+x*x)/(2*x),T=Math.sqrt(Math.max(0,p*p-M*M));Oe.p.set(0,-1,0).addScaledVector(_,.6),Oe.p.addScaledVector(g,-Oe.p.dot(g)).normalize(),Oe.E2.copy(Oe.S).addScaledVector(g,M).addScaledVector(Oe.p,T),Oe.E2.lerpVectors(Oe.E,Oe.E2,t),Bp(u,Oe.b.copy(Oe.E).sub(Oe.S),Oe.d.copy(Oe.E2).sub(Oe.S)),d.getWorldPosition(Oe.E),f.getWorldPosition(Oe.H),Bp(d,Oe.b.copy(Oe.H).sub(Oe.E),Oe.d.copy(Oe.T).sub(Oe.E))}}function Qv(s){if(ic&&jn){let c=ic;ic=null,Fr(c)}let t=Rt.length;if(!t)return;let n=V.estado!=="andar";for(let c=0;c<t;c++){let h=Rt[t-1-c],[u,d]=Jv(c,t),f=Qp(u),p=f.dz,m=-f.dx,_=f.x+p*d,g=f.z+m*d,x=_-h.pos.x,M=g-h.pos.z,T=Math.hypot(x,M),b=n&&T<.6?0:Math.min(h.vel*(T>2?1.6:1),T/Math.max(s,.001)*.9);if(h.estado==="acao"&&(b=0,(h.resto-=s)<=0)){h.estado="andar";let E=h.acts[h.acaoAtual==="danca"?"danca1":h.acaoAtual];E&&E.fadeOut(.45),h.act.reset().setEffectiveWeight(1).fadeIn(.45).play(),setTimeout(()=>{h.caixote.visible=!1},450)}T>.02&&(h.pos.x+=x/T*b*s,h.pos.z+=M/T*b*s);let R=h.estado==="acao"?h.yaw:b>.15?Math.atan2(x,M):Math.atan2(V.pos.x-h.pos.x,V.pos.z-h.pos.z);h.yaw=Jp(h.yaw,R,Math.min(1,s*5)),h.estado==="andar"&&(h.act.timeScale=Math.min(1.6,b/h.vel)),h.mixer.update(s),h.obj.position.copy(h.pos),h.obj.rotation.y=h.yaw;let A=(cc||V.estado==="acao")&&h.estado!=="acao"&&b<.2;h.palma=Math.max(0,Math.min(1,h.palma+(A?s*3:-s*4))),h.palma>0&&h.ossos&&(h.obj.updateMatrixWorld(!0),jv(h,h.palma,performance.now()/1e3+h.k*.37));let y=Math.hypot(h.pos.x-wn.position.x,h.pos.z-wn.position.z)<1.6;h.obj.visible=!y,rs.copy(h.pos),rs.y+=h.alt+.38,rs.project(wn),h._vis=!y&&rs.z<1&&Math.abs(rs.x)<1.1&&Math.abs(rs.y)<1.1,h._vis&&(h._dc=Math.hypot(h.pos.x-wn.position.x,h.pos.z-wn.position.z),h._esc=Math.max(.62,Math.min(1.15,6.5/h._dc))*(t>6?.85:1),h._x=(rs.x*.5+.5)*vn,h._y=(-rs.y*.5+.5)*yi)}let i=Rt.filter(c=>c._vis).sort((c,h)=>c._dc-h._dc),r=[],o=null;if(i.length&&fn.style.display==="block"){let c=jl.getBoundingClientRect(),h=fn.getBoundingClientRect();o={x0:h.left-c.left-4,x1:h.right-c.left+4,y0:h.top-c.top-4,y1:h.bottom-c.top+4}}let a=(c,h,u,d)=>o&&c+u/2>o.x0&&c-u/2<o.x1&&h>o.y0&&h-d<o.y1,l=(c,h,u,d)=>{if(!a(c,h,u,d))return[c,h];let f=o.x0-u/2,p=o.x1+u/2,m=f>=u/2+2,_=p<=vn-u/2-2;return m&&(!_||c-f<p-c)?[f,h]:_?[p,h]:[c,o.y1+d+2]};for(let c of Rt)c._vis||(c.rotulo.style.display="none",c.fala.style.display="none");for(let c of i){c.rotulo.style.display!=="flex"&&(c.rotulo.style.display="flex",c.rotW=c.rotulo.offsetWidth,c.rotH=c.rotulo.offsetHeight);let h=c.rotW*c._esc,u=c.rotH*c._esc,d=Math.max(h/2+2,Math.min(vn-h/2-2,c._x)),f=c._y;for(let p=0;p<12;p++){[d,f]=l(d,f,h,u);let m=r.find(_=>Math.abs(_.x-d)<(_.w+h)/2+3&&Math.abs(_.y-_.h/2-(f-u/2))<(_.h+u)/2+2);if(!m)break;f=m.y-m.h-3}if(r.push({x:d,y:f,w:h,h:u}),c.rotulo.style.zIndex=String(100-Math.round(c._dc)),c.rotulo.style.transform=`translate(${Math.round(d)}px, ${Math.round(f)}px) translate(-50%, -100%) scale(${c._esc.toFixed(2)})`,c.falaAte&&performance.now()<c.falaAte){c.fala.style.display!=="block"&&(c.fala.style.display="block",c.falaW=c.fala.offsetWidth,c.falaH=c.fala.offsetHeight);let p=f-u-6,m=Math.max(c.falaW/2+4,Math.min(vn-c.falaW/2-4,d)),_=Math.max(c.falaH+4,p);[m,_]=l(m,_,c.falaW,c.falaH),m=Math.max(c.falaW/2+4,Math.min(vn-c.falaW/2-4,m)),c.fala.style.zIndex=String(200-Math.round(c._dc)),c.fala.style.transform=`translate(${Math.round(m-c.falaW/2)}px, ${Math.round(_-c.falaH)}px)`}else c.fala.style.display!=="none"&&(c.fala.style.display="none",c.falaAte=0)}}window.__criaPatrao=()=>jp();window.__turma=Fr;window.__mAcao=Vu;window.__mFala=lc;window.__mTroca=dc;window.__palmas=s=>{cc=s};window.__manchas=Dr;window.__evento=s=>Hu({nome:"teste",foto:"",pergunta:"\u{1F381} teste",resposta:s==="patrao"?"N\xE3o acredito que voc\xEA chamou meu patr\xE3o!":"Ah, como voc\xEA faz uma coisa dessas?",resposta2:s==="patrao"?"Hoje \xE9 minha folga!":null,tipo:"presente",evento:s});var eM=new vo,Us={n:0,t:0},hE=performance.now()+9e4;function nm(){requestAnimationFrame(nm);let s=Math.min(eM.getDelta(),.05),t=performance.now();if(Fu){if(V.estado==="andar"){let a=V.walker;for(;a.pts.length<4;)Hn(a);let l=a.pts[0],c=l.x-V.pos.x,h=l.y-V.pos.z;Math.hypot(c,h)<.7&&a.pts.shift();let f=Math.atan2(c,h)-V.yaw;f=Math.atan2(Math.sin(f),Math.cos(f)),V.yaw+=Math.sign(f)*Math.min(Math.abs(f),2.2*s);let p=V.passo||1.5,m=p*(1-Math.min(.5,Math.abs(f)/2));V.pos.x+=Math.sin(V.yaw)*m*s,V.pos.z+=Math.cos(V.yaw)*m*s,V.acts.andar.timeScale=m/p}else V.estado==="acao"&&(V.restoAcao-=s)<=0&&(V.estado="andar",Bs("andar",V.acaoAtual==="sentar"?.7:.5),Hi&&Hi.visible&&setTimeout(()=>{(V.estado!=="acao"||V.acaoAtual!=="sentar")&&(Hi.visible=!1)},650));V.obj.position.copy(V.pos),V.obj.rotation.y=V.yaw,V.mixer.update(s),V.falando&&V.cabeca&&(V.cabeca.rotation.x+=Math.sin(t/160)*.05,V.cabeca.rotation.y+=Math.sin(t/410)*.06),V.estado==="andar"&&Kv(),Iv(s),Qv(s),Mv(s),bv(s),wu.atualizaSemaforos(t/1e3);for(let a=0;a<Ru.length;a++){let l=Ru[a],c=l.w;for(;c.pts.length<4;)Hn(c);let h=c.pts[0],u=h.x-l.x,d=h.y-l.z;Math.hypot(u,d)<1.2&&c.pts.shift();let m=Math.atan2(u,d)-l.yaw;m=Math.atan2(Math.sin(m),Math.cos(m)),l.yaw+=Math.sign(m)*Math.min(Math.abs(m),1.6*s);let g=Math.hypot(V.pos.x-(l.x+Math.sin(l.yaw)*4),V.pos.z-(l.z+Math.cos(l.yaw)*4))<4.5;if(!g){let M=l.x+Math.sin(l.yaw)*4,T=l.z+Math.cos(l.yaw)*4;for(let b of qo)if(Math.abs(b.pos.x-M)<2.5&&Math.abs(b.pos.z-T)<2.5){g=!0;break}}let x=g?0:l.v*(1-Math.min(.6,Math.abs(m)));if(l.x+=Math.sin(l.yaw)*x*s,l.z+=Math.cos(l.yaw)*x*s,Math.hypot(l.x-V.pos.x,l.z-V.pos.z)>90){let[M,T]=Xp();l.w=hc(1.25,M,T),l.w.d=Uu[Math.floor(De()*4)],Hn(l.w,!1),Hn(l.w);let b=l.w.pts.shift();l.x=b.x,l.z=b.y}rc.set(Yo+a,l.x,l.z,l.yaw-Math.PI/2)}rc.commit();for(let a=0;a<Zo;a++){let l=wu.steam[a/Yp|0],c=Cu[a]+=s;c>4&&(c=Cu[a]-=4);let h=c/4,u=.22*Math.sin(Math.PI*h);Ql[a*3]=l.x+Math.sin(c*1.3)*.4*h,Ql[a*3+1]=.3+h*3.2,Ql[a*3+2]=l.z+Math.cos(c)*.3*h,ec[a*3]=u,ec[a*3+1]=u*.97,ec[a*3+2]=u*.94}Ko.attributes.position.needsUpdate=!0,Ko.attributes.color.needsUpdate=!0;let n="frente",[i,r]=Zp(n),o=1-Math.exp(-s*1.8);Go.lerp(i,o),Pu(Go),Iu.lerp(r,1-Math.exp(-s*4)),wn.position.copy(Go),wn.lookAt(Iu),Vo.position.copy(Go),Vo.position.y+=2.5,Vo.target.position.copy(V.pos)}if(ei.render(Ct,wn),Rv(),Us.n++,Us.t+=s,Us.t>2){let n=Us.n/Us.t;Us.n=0,Us.t=0;let i=n<48?Math.max(.55,os-.1):n>58&&os<1?Math.min(1,os+.05):os;i!==os&&(os=i,ei.setPixelRatio(os))}}nm();window.__info=()=>ei.info.render;window.__dancar=yv;window.__acao=Wo;window.__tio=V;window.__cam=wn;window.__npcs=qo;var Nr=document.getElementById("seguiu"),sc=[],Du=!1;function im(s){sc.length>=6&&sc.pop(),sc.push(s),Du||sm()}function sm(){let s=sc.shift();if(!s){Du=!1;return}Du=!0;let t=(s.nome||"?")[0].toUpperCase();Nr.querySelector("img").src=s.foto||"data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40"><rect width="40" height="40" fill="#c2410c"/><text x="20" y="27" font-size="20" text-anchor="middle" fill="#fff" font-family="Arial">'+t+"</text></svg>"),Nr.querySelector("span").textContent="@"+(s.nome||"").slice(0,22)+" seguiu o criador",Nr.classList.remove("mostra"),Nr.offsetWidth,Nr.classList.add("mostra");let n=document.getElementById("palco"),i=["#f43f5e","#22c55e","#3b82f6","#fbbf24","#a855f7","#fff"];for(let r=0;r<26;r++){let o=document.createElement("div");o.className="confete",o.style.left=30+Math.random()*40+"%",o.style.top="calc(var(--u) * "+(14+Math.random()*5).toFixed(1)+")",o.style.background=i[r%i.length],o.style.setProperty("--dx","calc(var(--u) * "+((Math.random()-.5)*30).toFixed(1)+")"),o.style.setProperty("--r",((Math.random()-.5)*900).toFixed(0)+"deg"),o.style.animationDelay=(Math.random()*.25).toFixed(2)+"s",n.appendChild(o),setTimeout(()=>o.remove(),2300)}setTimeout(()=>{Nr.classList.remove("mostra"),setTimeout(sm,300)},3800)}window.__seguiu=im;var $l=document.getElementById("status");function Hs(s,t){$l.textContent=s,$l.className=t?"ok":"",$l.style.opacity=1,clearTimeout(Hs.t),t&&(Hs.t=setTimeout(()=>$l.style.opacity=0,6e3))}var zp=[["maria_lu","Oi tio Julius! De onde o senhor \xE9?","Oi Maria! Sou daqui do bairro mesmo, nascido e criado. Conhe\xE7o cada esquina dessas!"],["joaozinho77","Tio, o senhor t\xE1 indo pra onde?","T\xF4 indo pro trabalho, Jo\xE3o. Homem que \xE9 homem acorda cedo e n\xE3o reclama!"],["bia_santos","Que macac\xE3o bonito","Obrigado, Bia! Macac\xE3o de trabalhador, aguenta tudo e ainda fica elegante."],["carlos.ff","Dan\xE7a a\xED tio!","Dan\xE7ar? Carlos, aqui no bairro todo mundo sabe que eu sou o rei da pista!"],["ana_paula","Boa noite tio, tudo bem?","Boa noite, Ana Paula! Tudo \xF3timo, gra\xE7as a Deus. E por a\xED, tudo em paz?"]],tM=0;function Hp(){let[s,t,n]=zp[tM++%zp.length];Hu({nome:s,pergunta:t,resposta:n,tipo:"comentario"})}var Eu=0;function nM(){if(document.getElementById("testes"))return;let s=document.createElement("div");s.id="testes";let t=(o,a)=>{let l=document.createElement("button");l.textContent=o,l.onclick=a,s.appendChild(l)},n=(o,a)=>()=>{if(!(window.__sock&&window.__sock.connected))return a();Hs("Gerando a fala do teste\u2026",!0);let l=!1,c=setTimeout(()=>{l||(l=!0,a())},25e3);window.__sock.emit("testeEvento",o,h=>{if(!l){if(l=!0,clearTimeout(c),!h||h.erro){Hs(h&&h.erro?"Teste: "+h.erro:"Teste falhou, usando vers\xE3o simples",!1),(!h||h.erro!=="espere uns segundos")&&a();return}if(o==="bairro"){let u=Rt.map(d=>({nome:d.nome,foto:d.foto,arroba:d.arroba,troca:d.troca}));for(u.push({nome:h.nome,foto:"",arroba:h.nome});u.length>10;)u.shift();h.turma=u}Jl(h)}})};t("\u{1F9A2} Gar\xE7a",n("garca",()=>Jl({nome:"teste_garca",foto:"",pergunta:"\u{1F381} Finger Heart",resposta:"Ah, como voc\xEA faz uma coisa dessas? Agora vou gastar sab\xE3o pra limpar essa farda!",tipo:"presente",evento:"garca"}))),t("\u{1F69A} Patr\xE3o",n("patrao",()=>Jl({nome:"teste_patrao",foto:"",pergunta:"\u{1F381} Mini Dino",resposta:"N\xE3o acredito que voc\xEA chamou meu patr\xE3o! Eu n\xE3o tenho paz!",resposta2:"Hoje \xE9 minha folga! N\xE3o inventem de me colocar pra trabalhar!",tipo:"presente",evento:"patrao"}))),t("\u{1F439} Entrar no bairro",n("bairro",()=>{Eu++;let o=Rt.map(a=>({nome:a.nome,foto:a.foto,arroba:a.arroba,troca:a.troca}));for(o.push({nome:"morador_"+Eu,foto:"",arroba:"morador_"+Eu});o.length>10;)o.shift();Fr(o)}));let i=()=>Rt[Rt.length-1]?.nome,r=(o,a)=>()=>{let l=i();l&&(lc(l,o),a&&Vu(l,a))};t("\u{1F4AC} Morador fala",r("Oi tio, t\xF4 aqui andando com voc\xEA!")),t("\u{1F483} Morador dan\xE7a",r("dan\xE7a a\xED, eu tamb\xE9m vou dan\xE7ar!","danca")),t("\u{1F504} Morador @trocar",()=>{let o=i();o&&(dc(o),lc(o,"trocou de personagem \u{1F504}"))}),t("\u{1F44F} Tio agradece",()=>Jl({nome:"teste_rosa",foto:"",pergunta:"\u{1F381} Rose",resposta:"Muito obrigado pela rosa! Vou at\xE9 tomar um banho pra comemorar, reaproveitando a toalha!",tipo:"presente",acao:"danca"})),t("\u{1F9F9} Limpar turma",()=>Fr([])),document.getElementById("palco").appendChild(s)}function Wu(s){Object.assign(zn,s);try{localStorage.setItem("tioJulius",JSON.stringify({usuario:zn.usuario,voz:zn.voz}))}catch{}if(document.getElementById("inicio").style.display="none",(zn.modoTeste||!zn.usuario)&&nM(),zn.demo||typeof io>"u"){Hs("Modo teste (sem servidor): coment\xE1rios de exemplo",!0),setTimeout(Hp,3e3),setInterval(Hp,16e3);return}let t=io();t.on("connect",()=>{t.emit("iniciar",{usuario:zn.usuario,voz:zn.voz,teste:zn.modoTeste})}),t.on("status",n=>Hs(n.texto,n.ok)),t.on("fala",n=>{n.onDone=()=>t.emit("tocou",n.id),Hu(n)}),t.on("seguiu",im),t.on("turma",Fr),t.on("moradorAcao",n=>Vu(n.nome,n.acao)),t.on("moradorFala",n=>lc(n.nome,n.texto)),t.on("moradorTroca",n=>dc(n.nome,n.troca)),t.on("disconnect",()=>Hs("Servidor desconectado, tentando de novo\u2026")),window.__sock=t}document.getElementById("in-user").value=zn.usuario;document.getElementById("in-voz").value=zn.voz;document.getElementById("btn-live").onclick=()=>Wu({usuario:document.getElementById("in-user").value.trim().replace(/^@/,""),voz:document.getElementById("in-voz").value.trim(),modoTeste:!1});document.getElementById("btn-teste").onclick=()=>Wu({usuario:document.getElementById("in-user").value.trim().replace(/^@/,""),voz:document.getElementById("in-voz").value.trim(),modoTeste:!0});if(zn.auto){let s=(Fs.get("user")||"").replace(/^@/,""),t=Fs.get("teste")==="1"||!s;Wu({usuario:s,modoTeste:t})}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
