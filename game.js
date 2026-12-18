(()=>{var td=0,Uh=1,ed=2;var Fh=0,Ho=1,nd=2,Cr=3,cs=0,In=1,Xn=2,Ns=0,Ir=1,Us=2,Oh=3,Bh=4,id=5;var Fs=100,sd=101,rd=102,od=103,ad=104,ld=200,cd=201,hd=202,ud=203,zh=204,kh=205,fd=206,dd=207,pd=208,md=209,gd=210,xd=211,_d=212,vd=213,yd=214,Ha=0,Wa=1,Xa=2,pr=3,qa=4,Ya=5,Za=6,Ja=7,Tl=0,Md=1,bd=2,yi=0,Gh=1,Vh=2,Hh=3,Wh=4,Xh=5,qh=6,Yh=7;var Zh=300,Os=301,Pr=302,Al=303,El=304,mr=1e3,gi=1001,Ka=1002,Ue=1003,Rl=1004;var Wo=1005;var Rn=1006,Cl=1007;var ki=1008;var Bn=1009,Jh=1010,Kh=1011,Lr=1012,Il=1013,hi=1014,Qn=1015,ui=1016,Pl=1017,Ll=1018,Bs=1020,$h=35902,jh=35899,Qh=1021,tu=1022,fi=1023,Ni=1026,Gi=1027,Dl=1028,Nl=1029,hs=1030,Ul=1031;var Fl=1033,Xo=33776,qo=33777,Yo=33778,Zo=33779,Ol=35840,Bl=35841,zl=35842,kl=35843,Gl=36196,Vl=37492,Hl=37496,Wl=37488,Xl=37489,Jo=37490,ql=37491,Yl=37808,Zl=37809,Jl=37810,Kl=37811,$l=37812,jl=37813,Ql=37814,tc=37815,ec=37816,nc=37817,ic=37818,sc=37819,rc=37820,oc=37821,ac=36492,lc=36494,cc=36495,hc=36283,uc=36284,Ko=36285,fc=36286;var co=2300,$a=2301,ka=2302,Sh=2303,wh=2400,Th=2401,Ah=2402;var Sd=3200;var dc=0,wd=1,Vi="",tn="srgb",ho="srgb-linear",uo="linear",Ae="srgb";var Ga=7680;var Td=519,Ad=512,Ed=513,Rd=514,eu=515,Cd=516,Id=517,nu=518,iu=519,su=35044;var ru="300 es",$n=2e3,gr=2001;function T0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function A0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function xr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Pd(){let i=xr("canvas");return i.style.display="block",i}var _f={},_r=null;function fo(...i){let t="THREE."+i.shift();_r?_r("log",t,...i):console.log(t,...i)}function Ld(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Jt(...i){i=Ld(i);let t="THREE."+i.shift();if(_r)_r("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Kt(...i){i=Ld(i);let t="THREE."+i.shift();if(_r)_r("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function so(...i){let t=i.join(" ");t in _f||(_f[t]=!0,Jt(...i))}function Dd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Nd={[Ha]:Ha,[Xa]:Za,[qa]:qa,[pr]:Ya,[Wa]:Wa,[Za]:Xa,[Ja]:Ja,[Ya]:pr},xi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],vf=1234567,ro=Math.PI/180,vr=180/Math.PI;function Hi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(xn[i&255]+xn[i>>8&255]+xn[i>>16&255]+xn[i>>24&255]+"-"+xn[t&255]+xn[t>>8&255]+"-"+xn[t>>16&15|64]+xn[t>>24&255]+"-"+xn[e&63|128]+xn[e>>8&255]+"-"+xn[e>>16&255]+xn[e>>24&255]+xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]).toLowerCase()}function de(i,t,e){return Math.max(t,Math.min(e,i))}function ou(i,t){return(i%t+t)%t}function E0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function R0(i,t,e){return i!==t?(e-i)/(t-i):0}function oo(i,t,e){return(1-e)*i+e*t}function C0(i,t,e,n){return oo(i,t,1-Math.exp(-e*n))}function I0(i,t=1){return t-Math.abs(ou(i,t*2)-t)}function P0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function L0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function D0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function N0(i,t){return i+Math.random()*(t-i)}function U0(i){return i*(.5-Math.random())}function F0(i){i!==void 0&&(vf=i);let t=vf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function O0(i){return i*ro}function B0(i){return i*vr}function z0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function k0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function au(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function G0(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*u,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*d,a*h,a*l);break;default:Jt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function pc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function lu(i,t){if(t.constructor===Float32Array)return i;let e=pc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function cu(i,t){if(t.constructor===Float32Array)return i;let e=pc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Pn={DEG2RAD:ro,RAD2DEG:vr,generateUUID:Hi,clamp:de,euclideanModulo:ou,mapLinear:E0,inverseLerp:R0,lerp:oo,damp:C0,pingpong:I0,smoothstep:P0,smootherstep:L0,randInt:D0,randFloat:N0,randFloatSpread:U0,seededRandom:F0,degToRad:O0,radToDeg:B0,isPowerOfTwo:z0,ceilPowerOfTwo:k0,floorPowerOfTwo:au,setQuaternionFromProperEuler:G0,normalize:cu,denormalize:lu},dt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},_i=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],v=r[o+3];if(u!==v||c!==f||l!==d||h!==g){let p=c*f+l*d+h*g+u*v;p<0&&(f=-f,d=-d,g=-g,v=-v,p=-p);let m=1-a;if(p<.9995){let _=Math.acos(p),M=Math.sin(_);m=Math.sin(m*_)/M,a=Math.sin(a*_)/M,c=c*m+f*a,l=l*m+d*a,h=h*m+g*a,u=u*m+v*a}else{c=c*m+f*a,l=l*m+d*a,h=h*m+g*a,u=u*m+v*a;let _=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=_,l*=_,h*=_,u*=_}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*d-l*f,t[e+1]=c*g+h*f+l*u-a*d,t[e+2]=l*g+h*d+a*f-c*u,t[e+3]=h*g-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:Jt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(de(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(yf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(yf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Qc.copy(this).projectOnVector(t),this.sub(Qc)}reflect(t){return this.sub(Qc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Qc=new O,yf=new _i,ne=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],v=s[0],p=s[3],m=s[6],_=s[1],M=s[4],y=s[7],E=s[2],S=s[5],x=s[8];return r[0]=o*v+a*_+c*E,r[3]=o*p+a*M+c*S,r[6]=o*m+a*y+c*x,r[1]=l*v+h*_+u*E,r[4]=l*p+h*M+u*S,r[7]=l*m+h*y+u*x,r[2]=f*v+d*_+g*E,r[5]=f*p+d*M+g*S,r[8]=f*m+d*y+g*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,g=e*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=u*v,t[1]=(s*l-h*n)*v,t[2]=(a*n-s*o)*v,t[3]=f*v,t[4]=(h*e-s*c)*v,t[5]=(s*r-a*e)*v,t[6]=d*v,t[7]=(n*c-l*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return so("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(th.makeScale(t,e)),this}rotate(t){return so("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(th.makeRotation(-t)),this}translate(t,e){return so("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(th.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},th=new ne,Mf=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bf=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function V0(){let i={enabled:!0,workingColorSpace:ho,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ae&&(s.r=Di(s.r),s.g=Di(s.g),s.b=Di(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ae&&(s.r=dr(s.r),s.g=dr(s.g),s.b=dr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Vi?uo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ho]:{primaries:t,whitePoint:n,transfer:uo,toXYZ:Mf,fromXYZ:bf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:tn},outputColorSpaceConfig:{drawingBufferColorSpace:tn}},[tn]:{primaries:t,whitePoint:n,transfer:Ae,toXYZ:Mf,fromXYZ:bf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:tn}}}),i}var ve=V0();function Di(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function dr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Zs,ja=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Zs===void 0&&(Zs=xr("canvas")),Zs.width=t.width,Zs.height=t.height;let s=Zs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Zs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=xr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Di(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Di(e[n]/255)*255):e[n]=Di(e[n]);return{data:e,width:t.width,height:t.height}}else return Jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},H0=0,yr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=Hi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(eh(s[o].image)):r.push(eh(s[o]))}else r=eh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function eh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ja.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Jt("Texture: Unable to serialize Texture."),{})}var W0=0,nh=new O,yn=class i extends xi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=gi,s=gi,r=Rn,o=ki,a=fi,c=Bn,l=i.DEFAULT_ANISOTROPY,h=Vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:W0++}),this.uuid=Hi(),this.name="",this.source=new yr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(nh).x}get height(){return this.source.getSize(nh).y}get depth(){return this.source.getSize(nh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Jt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Zh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case mr:t.x=t.x-Math.floor(t.x);break;case gi:t.x=t.x<0?0:1;break;case Ka:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case mr:t.y=t.y-Math.floor(t.y);break;case gi:t.y=t.y<0?0:1;break;case Ka:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};yn.DEFAULT_IMAGE=null;yn.DEFAULT_MAPPING=Zh;yn.DEFAULT_ANISOTROPY=1;var Oe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],v=c[2],p=c[6],m=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+p)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(l+1)/2,y=(d+1)/2,E=(m+1)/2,S=(h+f)/4,x=(u+v)/4,w=(g+p)/4;return M>y&&M>E?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=S/n,r=x/n):y>E?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=S/s,r=w/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=x/r,s=w/r),this.set(n,s,r,e),this}let _=Math.sqrt((p-g)*(p-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(p-g)/_,this.y=(u-v)/_,this.z=(f-h)/_,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this.w=de(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this.w=de(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Qa=class extends xi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Oe(0,0,t,e),this.scissorTest=!1,this.viewport=new Oe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new yn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Rn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new yr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cn=class extends Qa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},po=class extends yn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var tl=class extends yn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ie=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,c,l,h,u,f,d,g,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,f,d,g,v,p)}set(t,e,n,s,r,o,a,c,l,h,u,f,d,g,v,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Js.setFromMatrixColumn(t,0).length(),r=1/Js.setFromMatrixColumn(t,1).length(),o=1/Js.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,g=a*h,v=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+g*l,e[5]=f-v*l,e[9]=-a*c,e[2]=v-f*l,e[6]=g+d*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,g=l*h,v=l*u;e[0]=f+v*a,e[4]=g*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=v+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,g=l*h,v=l*u;e[0]=f-v*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=v-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,d=o*u,g=a*h,v=a*u;e[0]=c*h,e[4]=g*l-d,e[8]=f*l+v,e[1]=c*u,e[5]=v*l+f,e[9]=d*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,d=o*l,g=a*c,v=a*l;e[0]=c*h,e[4]=v-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+g,e[10]=f-v*u}else if(t.order==="XZY"){let f=o*c,d=o*l,g=a*c,v=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+v,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(X0,t,q0)}lookAt(t,e,n){let s=this.elements;return kn.subVectors(t,e),kn.lengthSq()===0&&(kn.z=1),kn.normalize(),ji.crossVectors(n,kn),ji.lengthSq()===0&&(Math.abs(n.z)===1?kn.x+=1e-4:kn.z+=1e-4,kn.normalize(),ji.crossVectors(n,kn)),ji.normalize(),pa.crossVectors(kn,ji),s[0]=ji.x,s[4]=pa.x,s[8]=kn.x,s[1]=ji.y,s[5]=pa.y,s[9]=kn.y,s[2]=ji.z,s[6]=pa.z,s[10]=kn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],v=n[6],p=n[10],m=n[14],_=n[3],M=n[7],y=n[11],E=n[15],S=s[0],x=s[4],w=s[8],P=s[12],I=s[1],D=s[5],k=s[9],Y=s[13],C=s[2],B=s[6],K=s[10],H=s[14],at=s[3],Z=s[7],et=s[11],it=s[15];return r[0]=o*S+a*I+c*C+l*at,r[4]=o*x+a*D+c*B+l*Z,r[8]=o*w+a*k+c*K+l*et,r[12]=o*P+a*Y+c*H+l*it,r[1]=h*S+u*I+f*C+d*at,r[5]=h*x+u*D+f*B+d*Z,r[9]=h*w+u*k+f*K+d*et,r[13]=h*P+u*Y+f*H+d*it,r[2]=g*S+v*I+p*C+m*at,r[6]=g*x+v*D+p*B+m*Z,r[10]=g*w+v*k+p*K+m*et,r[14]=g*P+v*Y+p*H+m*it,r[3]=_*S+M*I+y*C+E*at,r[7]=_*x+M*D+y*B+E*Z,r[11]=_*w+M*k+y*K+E*et,r[15]=_*P+M*Y+y*H+E*it,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],v=t[7],p=t[11],m=t[15],_=c*d-l*f,M=a*d-l*u,y=a*f-c*u,E=o*d-l*h,S=o*f-c*h,x=o*u-a*h;return e*(v*_-p*M+m*y)-n*(g*_-p*E+m*S)+s*(g*M-v*E+m*x)-r*(g*y-v*S+p*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],h=t[10];return e*(o*h-a*l)-n*(r*h-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],v=t[13],p=t[14],m=t[15],_=e*a-n*o,M=e*c-s*o,y=e*l-r*o,E=n*c-s*a,S=n*l-r*a,x=s*l-r*c,w=h*v-u*g,P=h*p-f*g,I=h*m-d*g,D=u*p-f*v,k=u*m-d*v,Y=f*m-d*p,C=_*Y-M*k+y*D+E*I-S*P+x*w;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/C;return t[0]=(a*Y-c*k+l*D)*B,t[1]=(s*k-n*Y-r*D)*B,t[2]=(v*x-p*S+m*E)*B,t[3]=(f*S-u*x-d*E)*B,t[4]=(c*I-o*Y-l*P)*B,t[5]=(e*Y-s*I+r*P)*B,t[6]=(p*y-g*x-m*M)*B,t[7]=(h*x-f*y+d*M)*B,t[8]=(o*k-a*I+l*w)*B,t[9]=(n*I-e*k-r*w)*B,t[10]=(g*S-v*y+m*_)*B,t[11]=(u*y-h*S-d*_)*B,t[12]=(a*P-o*D-c*w)*B,t[13]=(e*D-n*P+s*w)*B,t[14]=(v*M-g*E-p*_)*B,t[15]=(h*E-u*M+f*_)*B,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,g=r*u,v=o*h,p=o*u,m=a*u,_=c*l,M=c*h,y=c*u,E=n.x,S=n.y,x=n.z;return s[0]=(1-(v+m))*E,s[1]=(d+y)*E,s[2]=(g-M)*E,s[3]=0,s[4]=(d-y)*S,s[5]=(1-(f+m))*S,s[6]=(p+_)*S,s[7]=0,s[8]=(g+M)*x,s[9]=(p-_)*x,s[10]=(1-(f+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Js.set(s[0],s[1],s[2]).length(),a=Js.set(s[4],s[5],s[6]).length(),c=Js.set(s[8],s[9],s[10]).length();r<0&&(o=-o),oi.copy(this);let l=1/o,h=1/a,u=1/c;return oi.elements[0]*=l,oi.elements[1]*=l,oi.elements[2]*=l,oi.elements[4]*=h,oi.elements[5]*=h,oi.elements[6]*=h,oi.elements[8]*=u,oi.elements[9]*=u,oi.elements[10]*=u,e.setFromRotationMatrix(oi),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,s,r,o,a=$n,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),g,v;if(c)g=r/(o-r),v=o*r/(o-r);else if(a===$n)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===gr)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=$n,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),g,v;if(c)g=1/(o-r),v=o/(o-r);else if(a===$n)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===gr)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Js=new O,oi=new Ie,X0=new O(0,0,0),q0=new O(1,1,1),ji=new O,pa=new O,kn=new O,Sf=new Ie,wf=new _i,Ui=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(de(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-de(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(de(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-de(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(de(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-de(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Sf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Sf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return wf.setFromEuler(this),this.setFromQuaternion(wf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ui.DEFAULT_ORDER="XYZ";var mo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Y0=0,Tf=new O,Ks=new _i,Ai=new Ie,ma=new O,Zr=new O,Z0=new O,J0=new _i,Af=new O(1,0,0),Ef=new O(0,1,0),Rf=new O(0,0,1),Cf={type:"added"},K0={type:"removed"},$s={type:"childadded",child:null},ih={type:"childremoved",child:null},en=class i extends xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Y0++}),this.uuid=Hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new O,e=new Ui,n=new _i,s=new O(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ie},normalMatrix:{value:new ne}}),this.matrix=new Ie,this.matrixWorld=new Ie,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new mo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ks.setFromAxisAngle(t,e),this.quaternion.multiply(Ks),this}rotateOnWorldAxis(t,e){return Ks.setFromAxisAngle(t,e),this.quaternion.premultiply(Ks),this}rotateX(t){return this.rotateOnAxis(Af,t)}rotateY(t){return this.rotateOnAxis(Ef,t)}rotateZ(t){return this.rotateOnAxis(Rf,t)}translateOnAxis(t,e){return Tf.copy(t).applyQuaternion(this.quaternion),this.position.add(Tf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Af,t)}translateY(t){return this.translateOnAxis(Ef,t)}translateZ(t){return this.translateOnAxis(Rf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ai.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ma.copy(t):ma.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ai.lookAt(Zr,ma,this.up):Ai.lookAt(ma,Zr,this.up),this.quaternion.setFromRotationMatrix(Ai),s&&(Ai.extractRotation(s.matrixWorld),Ks.setFromRotationMatrix(Ai),this.quaternion.premultiply(Ks.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Kt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Cf),$s.child=t,this.dispatchEvent($s),$s.child=null):Kt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(K0),ih.child=t,this.dispatchEvent(ih),ih.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ai.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ai.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ai),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Cf),$s.child=t,this.dispatchEvent($s),$s.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,t,Z0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,J0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};en.DEFAULT_UP=new O(0,1,0);en.DEFAULT_MATRIX_AUTO_UPDATE=!0;en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Li=class extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}},$0={type:"move"},Mr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Li,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Li,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Li,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let v of t.hand.values()){let p=e.getJointPose(v,n),m=this._getHandJoint(l,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent($0)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Li;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ud={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qi={h:0,s:0,l:0},ga={h:0,s:0,l:0};function sh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Qt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=tn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ve.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ve.workingColorSpace){return this.r=t,this.g=e,this.b=n,ve.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ve.workingColorSpace){if(t=ou(t,1),e=de(e,0,1),n=de(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=sh(o,r,t+1/3),this.g=sh(o,r,t),this.b=sh(o,r,t-1/3)}return ve.colorSpaceToWorking(this,s),this}setStyle(t,e=tn){function n(r){r!==void 0&&parseFloat(r)<1&&Jt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Jt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=tn){let n=Ud[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Di(t.r),this.g=Di(t.g),this.b=Di(t.b),this}copyLinearToSRGB(t){return this.r=dr(t.r),this.g=dr(t.g),this.b=dr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=tn){return ve.workingToColorSpace(_n.copy(this),t),Math.round(de(_n.r*255,0,255))*65536+Math.round(de(_n.g*255,0,255))*256+Math.round(de(_n.b*255,0,255))}getHexString(t=tn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ve.workingColorSpace){ve.workingToColorSpace(_n.copy(this),e);let n=_n.r,s=_n.g,r=_n.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ve.workingColorSpace){return ve.workingToColorSpace(_n.copy(this),e),t.r=_n.r,t.g=_n.g,t.b=_n.b,t}getStyle(t=tn){ve.workingToColorSpace(_n.copy(this),t);let e=_n.r,n=_n.g,s=_n.b;return t!==tn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Qi),this.setHSL(Qi.h+t,Qi.s+e,Qi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Qi),t.getHSL(ga);let n=oo(Qi.h,ga.h,e),s=oo(Qi.s,ga.s,e),r=oo(Qi.l,ga.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_n=new Qt;Qt.NAMES=Ud;var go=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Qt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Fi=class extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ui,this.environmentIntensity=1,this.environmentRotation=new Ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ai=new O,Ei=new O,rh=new O,Ri=new O,js=new O,Qs=new O,If=new O,oh=new O,ah=new O,lh=new O,ch=new Oe,hh=new Oe,uh=new Oe,Pi=class i{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ai.subVectors(t,e),s.cross(ai);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ai.subVectors(s,e),Ei.subVectors(n,e),rh.subVectors(t,e);let o=ai.dot(ai),a=ai.dot(Ei),c=ai.dot(rh),l=Ei.dot(Ei),h=Ei.dot(rh),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ri)===null?!1:Ri.x>=0&&Ri.y>=0&&Ri.x+Ri.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Ri)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ri.x),c.addScaledVector(o,Ri.y),c.addScaledVector(a,Ri.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return ch.setScalar(0),hh.setScalar(0),uh.setScalar(0),ch.fromBufferAttribute(t,e),hh.fromBufferAttribute(t,n),uh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ch,r.x),o.addScaledVector(hh,r.y),o.addScaledVector(uh,r.z),o}static isFrontFacing(t,e,n,s){return ai.subVectors(n,e),Ei.subVectors(t,e),ai.cross(Ei).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ai.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),ai.cross(Ei).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;js.subVectors(s,n),Qs.subVectors(r,n),oh.subVectors(t,n);let c=js.dot(oh),l=Qs.dot(oh);if(c<=0&&l<=0)return e.copy(n);ah.subVectors(t,s);let h=js.dot(ah),u=Qs.dot(ah);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),e.copy(n).addScaledVector(js,o);lh.subVectors(t,r);let d=js.dot(lh),g=Qs.dot(lh);if(g>=0&&d<=g)return e.copy(r);let v=d*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Qs,a);let p=h*g-d*u;if(p<=0&&u-h>=0&&d-g>=0)return If.subVectors(r,s),a=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(If,a);let m=1/(p+v+f);return o=v*m,a=f*m,e.copy(n).addScaledVector(js,o).addScaledVector(Qs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},vi=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(li.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(li.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=li.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,li):li.fromBufferAttribute(r,o),li.applyMatrix4(t.matrixWorld),this.expandByPoint(li);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),xa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xa.copy(n.boundingBox)),xa.applyMatrix4(t.matrixWorld),this.union(xa)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,li),li.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Jr),_a.subVectors(this.max,Jr),tr.subVectors(t.a,Jr),er.subVectors(t.b,Jr),nr.subVectors(t.c,Jr),ts.subVectors(er,tr),es.subVectors(nr,er),bs.subVectors(tr,nr);let e=[0,-ts.z,ts.y,0,-es.z,es.y,0,-bs.z,bs.y,ts.z,0,-ts.x,es.z,0,-es.x,bs.z,0,-bs.x,-ts.y,ts.x,0,-es.y,es.x,0,-bs.y,bs.x,0];return!fh(e,tr,er,nr,_a)||(e=[1,0,0,0,1,0,0,0,1],!fh(e,tr,er,nr,_a))?!1:(va.crossVectors(ts,es),e=[va.x,va.y,va.z],fh(e,tr,er,nr,_a))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,li).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(li).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ci),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ci=[new O,new O,new O,new O,new O,new O,new O,new O],li=new O,xa=new vi,tr=new O,er=new O,nr=new O,ts=new O,es=new O,bs=new O,Jr=new O,_a=new O,va=new O,Ss=new O;function fh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ss.fromArray(i,r);let a=s.x*Math.abs(Ss.x)+s.y*Math.abs(Ss.y)+s.z*Math.abs(Ss.z),c=t.dot(Ss),l=e.dot(Ss),h=n.dot(Ss);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var $e=new O,ya=new dt,j0=0,jn=class extends xi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:j0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=su,this.updateRanges=[],this.gpuType=Qn,this.version=0,this._normalizationScale=t!==void 0?pc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ya.fromBufferAttribute(this,e),ya.applyMatrix3(t),this.setXY(e,ya.x,ya.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix3(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):lu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):cu(t,this.array)}};var xo=class extends jn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var _o=class extends jn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Me=class extends jn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Q0=new vi,Kr=new O,dh=new O,is=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Q0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Kr.subVectors(t,this.center);let e=Kr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Kr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(dh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Kr.copy(t.center).add(dh)),this.expandByPoint(Kr.copy(t.center).sub(dh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},tm=0,Kn=new Ie,ph=new en,ir=new O,Gn=new vi,$r=new vi,hn=new O,un=class i extends xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=Hi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(T0(t)?_o:xo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ne().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Kn.makeRotationFromQuaternion(t),this.applyMatrix4(Kn),this}rotateX(t){return Kn.makeRotationX(t),this.applyMatrix4(Kn),this}rotateY(t){return Kn.makeRotationY(t),this.applyMatrix4(Kn),this}rotateZ(t){return Kn.makeRotationZ(t),this.applyMatrix4(Kn),this}translate(t,e,n){return Kn.makeTranslation(t,e,n),this.applyMatrix4(Kn),this}scale(t,e,n){return Kn.makeScale(t,e,n),this.applyMatrix4(Kn),this}lookAt(t){return ph.lookAt(t),ph.updateMatrix(),this.applyMatrix4(ph.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ir).negate(),this.translate(ir.x,ir.y,ir.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Me(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Gn.setFromBufferAttribute(r),this.morphTargetsRelative?(hn.addVectors(this.boundingBox.min,Gn.min),this.boundingBox.expandByPoint(hn),hn.addVectors(this.boundingBox.max,Gn.max),this.boundingBox.expandByPoint(hn)):(this.boundingBox.expandByPoint(Gn.min),this.boundingBox.expandByPoint(Gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new is);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let n=this.boundingSphere.center;if(Gn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];$r.setFromBufferAttribute(a),this.morphTargetsRelative?(hn.addVectors(Gn.min,$r.min),Gn.expandByPoint(hn),hn.addVectors(Gn.max,$r.max),Gn.expandByPoint(hn)):(Gn.expandByPoint($r.min),Gn.expandByPoint($r.max))}Gn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)hn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(hn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)hn.fromBufferAttribute(a,l),c&&(ir.fromBufferAttribute(t,l),hn.add(ir)),s=Math.max(s,n.distanceToSquared(hn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new jn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let P=0;P<n.count;P++)a[P]=new O,c[P]=new O;let h=new O,u=new O,f=new O,d=new dt,g=new dt,v=new dt,p=new O,m=new O;function _(P,I,D){l[P]=l[I]=l[D]=1,h.fromBufferAttribute(n,P),u.fromBufferAttribute(n,I),f.fromBufferAttribute(n,D),d.fromBufferAttribute(r,P),g.fromBufferAttribute(r,I),v.fromBufferAttribute(r,D),u.sub(h),f.sub(h),g.sub(d),v.sub(d);let k=1/(g.x*v.y-v.x*g.y);isFinite(k)&&(p.copy(u).multiplyScalar(v.y).addScaledVector(f,-g.y).multiplyScalar(k),m.copy(f).multiplyScalar(g.x).addScaledVector(u,-v.x).multiplyScalar(k),a[P].add(p),a[I].add(p),a[D].add(p),c[P].add(m),c[I].add(m),c[D].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let P=0,I=M.length;P<I;++P){let D=M[P],k=D.start,Y=D.count;for(let C=k,B=k+Y;C<B;C+=3)_(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let y=new O,E=new O,S=new O,x=new O;function w(P){S.fromBufferAttribute(s,P),x.copy(S);let I=a[P];y.copy(I),y.sub(S.multiplyScalar(S.dot(I))).normalize(),E.crossVectors(x,I);let k=E.dot(c[P])<0?-1:1;o.setXYZW(P,y.x,y.y,y.z,k)}for(let P=0,I=n.count;P<I;++P)l[P]&&w(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new jn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new O,r=new O,o=new O,a=new O,c=new O,l=new O,h=new O,u=new O;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),v=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,p),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)hn.fromBufferAttribute(t,e),hn.normalize(),t.setXYZ(e,hn.x,hn.y,hn.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,g=0;for(let v=0,p=c.length;v<p;v++){a.isInterleavedBufferAttribute?d=c[v]*a.data.stride+a.offset:d=c[v]*h;for(let m=0;m<h;m++)f[g++]=l[d++]}return new jn(f,h,u)}if(this.index===null)return Jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},el=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=su,this.updateRanges=[],this.version=0,this.uuid=Hi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Pf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Pf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Pf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Hi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var En=new O,vo=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?pc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)En.fromBufferAttribute(this,e),En.applyMatrix4(t),this.setXYZ(e,En.x,En.y,En.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)En.fromBufferAttribute(this,e),En.applyNormalMatrix(t),this.setXYZ(e,En.x,En.y,En.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)En.fromBufferAttribute(this,e),En.transformDirection(t),this.setXYZ(e,En.x,En.y,En.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){fo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new jn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){fo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):lu(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):cu(t,this.data.array)}},mh=new O,em=new O,nm=new ne,ci=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=mh.subVectors(n,e).cross(em.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(mh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||nm.getNormalMatrix(t),s=this.coplanarPoint(mh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},im=0,Oi=class extends xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=Hi(),this.name="",this.type="Material",this.blending=Ir,this.side=cs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zh,this.blendDst=kh,this.blendEquation=Fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qt(0,0,0),this.blendAlpha=0,this.depthFunc=pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Td,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ga,this.stencilZFail=Ga,this.stencilZPass=Ga,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Jt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Qt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ci().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new dt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new dt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},br=class extends Oi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Qt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},sr,jr=new O,rr=new O,or=new O,ar=new dt,Qr=new dt,Fd=new Ie,Ma=new O,to=new O,ba=new O,Lf=new dt,gh=new dt,Df=new dt,yo=class extends en{constructor(t=new br){if(super(),this.isSprite=!0,this.type="Sprite",sr===void 0){sr=new un;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new el(e,5);sr.setIndex([0,1,2,0,2,3]),sr.setAttribute("position",new vo(n,3,0,!1)),sr.setAttribute("uv",new vo(n,2,3,!1))}this.geometry=sr,this.material=t,this.center=new dt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Kt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),rr.setFromMatrixScale(this.matrixWorld),Fd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),or.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&rr.multiplyScalar(-or.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Sa(Ma.set(-.5,-.5,0),or,o,rr,s,r),Sa(to.set(.5,-.5,0),or,o,rr,s,r),Sa(ba.set(.5,.5,0),or,o,rr,s,r),Lf.set(0,0),gh.set(1,0),Df.set(1,1);let a=t.ray.intersectTriangle(Ma,to,ba,!1,jr);if(a===null&&(Sa(to.set(-.5,.5,0),or,o,rr,s,r),gh.set(0,1),a=t.ray.intersectTriangle(Ma,ba,to,!1,jr),a===null))return;let c=t.ray.origin.distanceTo(jr);c<t.near||c>t.far||e.push({distance:c,point:jr.clone(),uv:Pi.getInterpolation(jr,Ma,to,ba,Lf,gh,Df,new dt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function Sa(i,t,e,n,s,r){ar.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Qr.x=r*ar.x-s*ar.y,Qr.y=s*ar.x+r*ar.y):Qr.copy(ar),i.copy(t),i.x+=Qr.x,i.y+=Qr.y,i.applyMatrix4(Fd)}var Ii=new O,xh=new O,wa=new O,Ta=new O,nl=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ii)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ii.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ii.copy(this.origin).addScaledVector(this.direction,e),Ii.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){xh.copy(t).add(e).multiplyScalar(.5),wa.copy(e).sub(t).normalize(),Ta.copy(this.origin).sub(xh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(wa),a=Ta.dot(this.direction),c=-Ta.dot(wa),l=Ta.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let v=1/h;u*=v,f*=v,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(xh).addScaledVector(wa,f),d}intersectSphere(t,e){if(t.radius<0)return null;Ii.subVectors(t.center,this.origin);let n=Ii.dot(this.direction),s=Ii.dot(Ii)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ii)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,u=t.x-o.x,f=t.y-o.y,d=t.z-o.z,g=e.x-o.x,v=e.y-o.y,p=e.z-o.z,m=n.x-o.x,_=n.y-o.y,M=n.z-o.z,y=Math.abs(c),E=Math.abs(l),S=Math.abs(h),x,w,P,I,D,k,Y,C,B,K,H,at;if(y>=E&&y>=S?(P=c,k=u,B=g,at=m,c>=0?(x=l,w=h,I=f,D=d,Y=v,C=p,K=_,H=M):(x=h,w=l,I=d,D=f,Y=p,C=v,K=M,H=_)):E>=S?(P=l,k=f,B=v,at=_,l>=0?(x=h,w=c,I=d,D=u,Y=p,C=g,K=M,H=m):(x=c,w=h,I=u,D=d,Y=g,C=p,K=m,H=M)):(P=h,k=d,B=p,at=M,h>=0?(x=c,w=l,I=u,D=f,Y=g,C=v,K=m,H=_):(x=l,w=c,I=f,D=u,Y=v,C=g,K=_,H=m)),P===0)return null;let Z=x/P,et=w/P,it=1/P,At=I-Z*k,Gt=D-et*k,A=Y-Z*B,F=C-et*B,z=K-Z*at,q=H-et*at,J=z*F-q*A,ct=At*q-Gt*z,Dt=A*Gt-F*At;if(s){if(J<0||ct<0||Dt<0)return null}else if((J<0||ct<0||Dt<0)&&(J>0||ct>0||Dt>0))return null;let Nt=J+ct+Dt;if(Nt===0)return null;let Lt=it*(J*k+ct*B+Dt*at);return(Nt>0?Lt<0:Lt>0)?null:this.at(Lt/Nt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},We=class extends Oi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.combine=Tl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Nf=new Ie,ws=new nl,Aa=new is,Uf=new O,Ea=new O,Ra=new O,Ca=new O,_h=new O,Ia=new O,Ff=new O,Pa=new O,Mn=class extends en{constructor(t=new un,e=new We){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Ia.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(_h.fromBufferAttribute(u,t),o?Ia.addScaledVector(_h,h):Ia.addScaledVector(_h.sub(e),h))}e.add(Ia)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Aa.copy(n.boundingSphere),Aa.applyMatrix4(r),ws.copy(t.ray).recast(t.near),!(Aa.containsPoint(ws.origin)===!1&&(ws.intersectSphere(Aa,Uf)===null||ws.origin.distanceToSquared(Uf)>(t.far-t.near)**2))&&(Nf.copy(r).invert(),ws.copy(t.ray).applyMatrix4(Nf),!(n.boundingBox!==null&&ws.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ws)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let p=f[g],m=o[p.materialIndex],_=Math.max(p.start,d.start),M=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let y=_,E=M;y<E;y+=3){let S=a.getX(y),x=a.getX(y+1),w=a.getX(y+2);s=La(this,m,t,n,l,h,u,S,x,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let p=g,m=v;p<m;p+=3){let _=a.getX(p),M=a.getX(p+1),y=a.getX(p+2);s=La(this,o,t,n,l,h,u,_,M,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let p=f[g],m=o[p.materialIndex],_=Math.max(p.start,d.start),M=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let y=_,E=M;y<E;y+=3){let S=y,x=y+1,w=y+2;s=La(this,m,t,n,l,h,u,S,x,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let p=g,m=v;p<m;p+=3){let _=p,M=p+1,y=p+2;s=La(this,o,t,n,l,h,u,_,M,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function sm(i,t,e,n,s,r,o,a){let c;if(t.side===In?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===cs,a),c===null)return null;Pa.copy(a),Pa.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Pa);return l<e.near||l>e.far?null:{distance:l,point:Pa.clone(),object:i}}function La(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Ea),i.getVertexPosition(c,Ra),i.getVertexPosition(l,Ca);let h=sm(i,t,e,n,Ea,Ra,Ca,Ff);if(h){let u=new O;Pi.getBarycoord(Ff,Ea,Ra,Ca,u),s&&(h.uv=Pi.getInterpolatedAttribute(s,a,c,l,u,new dt)),r&&(h.uv1=Pi.getInterpolatedAttribute(r,a,c,l,u,new dt)),o&&(h.normal=Pi.getInterpolatedAttribute(o,a,c,l,u,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new O,materialIndex:0};Pi.getNormal(Ea,Ra,Ca,f.normal),h.face=f,h.barycoord=u}return h}var Mo=class extends yn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Ue,h=Ue,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var bo=class extends jn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},lr=new Ie,Of=new Ie,Da=[],Bf=new vi,rm=new Ie,eo=new Mn,no=new is,Es=class extends Mn{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new bo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,rm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new vi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,lr),Bf.copy(t.boundingBox).applyMatrix4(lr),this.boundingBox.union(Bf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new is),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,lr),no.copy(t.boundingSphere).applyMatrix4(lr),this.boundingSphere.union(no)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(eo.geometry=this.geometry,eo.material=this.material,eo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),no.copy(this.boundingSphere),no.applyMatrix4(n),t.ray.intersectsSphere(no)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,lr),Of.multiplyMatrices(n,lr),eo.matrixWorld=Of,eo.raycast(t,Da);for(let o=0,a=Da.length;o<a;o++){let c=Da[o];c.instanceId=r,c.object=this,e.push(c)}Da.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new bo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Mo(new Float32Array(s*this.count),s,this.count,Dl,Qn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ts=new is,om=new dt(.5,.5),Na=new O,ss=class{constructor(t=new ci,e=new ci,n=new ci,s=new ci,r=new ci,o=new ci){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=$n,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],v=r[9],p=r[10],m=r[11],_=r[12],M=r[13],y=r[14],E=r[15];if(s[0].setComponents(l-o,d-h,m-g,E-_).normalize(),s[1].setComponents(l+o,d+h,m+g,E+_).normalize(),s[2].setComponents(l+a,d+u,m+v,E+M).normalize(),s[3].setComponents(l-a,d-u,m-v,E-M).normalize(),n)s[4].setComponents(c,f,p,y).normalize(),s[5].setComponents(l-c,d-f,m-p,E-y).normalize();else if(s[4].setComponents(l-c,d-f,m-p,E-y).normalize(),e===$n)s[5].setComponents(l+c,d+f,m+p,E+y).normalize();else if(e===gr)s[5].setComponents(c,f,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ts.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ts.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ts)}intersectsSprite(t){Ts.center.set(0,0,0);let e=om.distanceTo(t.center);return Ts.radius=.7071067811865476+e,Ts.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ts)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Na.x=s.normal.x>0?t.max.x:t.min.x,Na.y=s.normal.y>0?t.max.y:t.min.y,Na.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Na)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},zf=new Ie,il=class i{constructor(){this.coordinateSystem=$n,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];zf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ss),n[s].setFromProjectionMatrix(zf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ss),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var So=class extends yn{constructor(t=[],e=Os,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},wo=class extends yn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Bi=class extends yn{constructor(t,e,n=hi,s,r,o,a=Ue,c=Ue,l,h=Ni,u=1){if(h!==Ni&&h!==Gi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new yr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},To=class extends Bi{constructor(t,e=hi,n=Os,s,r,o=Ue,a=Ue,c,l=Ni){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ao=class extends yn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},rs=class i extends un{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Me(l,3)),this.setAttribute("normal",new Me(h,3)),this.setAttribute("uv",new Me(u,2));function g(v,p,m,_,M,y,E,S,x,w,P){let I=y/x,D=E/w,k=y/2,Y=E/2,C=S/2,B=x+1,K=w+1,H=0,at=0,Z=new O;for(let et=0;et<K;et++){let it=et*D-Y;for(let At=0;At<B;At++){let Gt=At*I-k;Z[v]=Gt*_,Z[p]=it*M,Z[m]=C,l.push(Z.x,Z.y,Z.z),Z[v]=0,Z[p]=0,Z[m]=S>0?1:-1,h.push(Z.x,Z.y,Z.z),u.push(At/x),u.push(1-et/w),H+=1}}for(let et=0;et<w;et++)for(let it=0;it<x;it++){let At=f+it+B*et,Gt=f+it+B*(et+1),A=f+(it+1)+B*(et+1),F=f+(it+1)+B*et;c.push(At,Gt,F),c.push(Gt,A,F),at+=6}a.addGroup(d,at,P),d+=at,f+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Eo=class i extends un{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,v=[],p=n/2,m=0;_(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Me(u,3)),this.setAttribute("normal",new Me(f,3)),this.setAttribute("uv",new Me(d,2));function _(){let y=new O,E=new O,S=0,x=(e-t)/n;for(let w=0;w<=r;w++){let P=[],I=w/r,D=I*(e-t)+t;for(let k=0;k<=s;k++){let Y=k/s,C=Y*c+a,B=Math.sin(C),K=Math.cos(C);E.x=D*B,E.y=-I*n+p,E.z=D*K,u.push(E.x,E.y,E.z),y.set(B,x,K).normalize(),f.push(y.x,y.y,y.z),d.push(Y,1-I),P.push(g++)}v.push(P)}for(let w=0;w<s;w++)for(let P=0;P<r;P++){let I=v[P][w],D=v[P+1][w],k=v[P+1][w+1],Y=v[P][w+1];(t>0||P!==0)&&(h.push(I,D,Y),S+=3),(e>0||P!==r-1)&&(h.push(D,k,Y),S+=3)}l.addGroup(m,S,0),m+=S}function M(y){let E=g,S=new dt,x=new O,w=0,P=y===!0?t:e,I=y===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,p*I,0),f.push(0,I,0),d.push(.5,.5),g++;let D=g;for(let k=0;k<=s;k++){let C=k/s*c+a,B=Math.cos(C),K=Math.sin(C);x.x=P*K,x.y=p*I,x.z=P*B,u.push(x.x,x.y,x.z),f.push(0,I,0),S.x=B*.5+.5,S.y=K*.5*I+.5,d.push(S.x,S.y),g++}for(let k=0;k<s;k++){let Y=E+k,C=D+k;y===!0?h.push(C,C+1,Y):h.push(C+1,C,Y),w+=3}l.addGroup(m,w,y===!0?1:2),m+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var sl=class i extends un{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new Me(r,3)),this.setAttribute("normal",new Me(r.slice(),3)),this.setAttribute("uv",new Me(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let M=new O,y=new O,E=new O;for(let S=0;S<e.length;S+=3)d(e[S+0],M),d(e[S+1],y),d(e[S+2],E),c(M,y,E,_)}function c(_,M,y,E){let S=E+1,x=[];for(let w=0;w<=S;w++){x[w]=[];let P=_.clone().lerp(y,w/S),I=M.clone().lerp(y,w/S),D=S-w;for(let k=0;k<=D;k++)k===0&&w===S?x[w][k]=P:x[w][k]=P.clone().lerp(I,k/D)}for(let w=0;w<S;w++)for(let P=0;P<2*(S-w)-1;P++){let I=Math.floor(P/2);P%2===0?(f(x[w][I+1]),f(x[w+1][I]),f(x[w][I])):(f(x[w][I+1]),f(x[w+1][I+1]),f(x[w+1][I]))}}function l(_){let M=new O;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(_),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function h(){let _=new O;for(let M=0;M<r.length;M+=3){_.x=r[M+0],_.y=r[M+1],_.z=r[M+2];let y=p(_)/2/Math.PI+.5,E=m(_)/Math.PI+.5;o.push(y,1-E)}g(),u()}function u(){for(let _=0;_<o.length;_+=6){let M=o[_+0],y=o[_+2],E=o[_+4],S=Math.max(M,y,E),x=Math.min(M,y,E);S>.9&&x<.1&&(M<.2&&(o[_+0]+=1),y<.2&&(o[_+2]+=1),E<.2&&(o[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,M){let y=_*3;M.x=t[y+0],M.y=t[y+1],M.z=t[y+2]}function g(){let _=new O,M=new O,y=new O,E=new O,S=new dt,x=new dt,w=new dt;for(let P=0,I=0;P<r.length;P+=9,I+=6){_.set(r[P+0],r[P+1],r[P+2]),M.set(r[P+3],r[P+4],r[P+5]),y.set(r[P+6],r[P+7],r[P+8]),S.set(o[I+0],o[I+1]),x.set(o[I+2],o[I+3]),w.set(o[I+4],o[I+5]),E.copy(_).add(M).add(y).divideScalar(3);let D=p(E);v(S,I+0,_,D),v(x,I+2,M,D),v(w,I+4,y,D)}}function v(_,M,y,E){E<0&&_.x===1&&(o[M]=_.x-1),y.x===0&&y.z===0&&(o[M]=E/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Jt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new dt:new O);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new O,s=[],r=[],o=[],a=new O,c=new Ie;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new O)}r[0]=new O,o[0]=new O;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(de(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(de(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Sr=class extends Vn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new dt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},rl=class extends Sr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function hu(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var kf=new O,Gf=new O,vh=new hu,yh=new hu,Mh=new hu,ol=class extends Vn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new O){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Gf.subVectors(s[0],s[1]).add(s[0]),l=Gf);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(kf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=kf),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),g<1e-4&&(g=v),p<1e-4&&(p=v),vh.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,v,p),yh.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,v,p),Mh.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,v,p)}else this.curveType==="catmullrom"&&(vh.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),yh.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Mh.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(vh.calc(c),yh.calc(c),Mh.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Vf(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function am(i,t){let e=1-i;return e*e*t}function lm(i,t){return 2*(1-i)*i*t}function cm(i,t){return i*i*t}function ao(i,t,e,n){return am(i,t)+lm(i,e)+cm(i,n)}function hm(i,t){let e=1-i;return e*e*e*t}function um(i,t){let e=1-i;return 3*e*e*i*t}function fm(i,t){return 3*(1-i)*i*i*t}function dm(i,t){return i*i*i*t}function lo(i,t,e,n,s){return hm(i,t)+um(i,e)+fm(i,n)+dm(i,s)}var Ro=class extends Vn{constructor(t=new dt,e=new dt,n=new dt,s=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new dt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(lo(t,s.x,r.x,o.x,a.x),lo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},al=class extends Vn{constructor(t=new O,e=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new O){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(lo(t,s.x,r.x,o.x,a.x),lo(t,s.y,r.y,o.y,a.y),lo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Co=class extends Vn{constructor(t=new dt,e=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new dt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ll=class extends Vn{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Io=class extends Vn{constructor(t=new dt,e=new dt,n=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new dt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ao(t,s.x,r.x,o.x),ao(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},cl=class extends Vn{constructor(t=new O,e=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new O){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ao(t,s.x,r.x,o.x),ao(t,s.y,r.y,o.y),ao(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Po=class extends Vn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new dt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Vf(a,c.x,l.x,h.x,u.x),Vf(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new dt().fromArray(s))}return this}},Eh=Object.freeze({__proto__:null,ArcCurve:rl,CatmullRomCurve3:ol,CubicBezierCurve:Ro,CubicBezierCurve3:al,EllipseCurve:Sr,LineCurve:Co,LineCurve3:ll,QuadraticBezierCurve:Io,QuadraticBezierCurve3:cl,SplineCurve:Po}),hl=class extends Vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Eh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Eh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Rs=class extends hl{constructor(t){super(),this.type="Path",this.currentPoint=new dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Co(this.currentPoint.clone(),new dt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Io(this.currentPoint.clone(),new dt(t,e),new dt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Ro(this.currentPoint.clone(),new dt(t,e),new dt(n,s),new dt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Po(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new Sr(t,e,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},wr=class extends Rs{constructor(t){super(t),this.uuid=Hi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Rs().fromJSON(s))}return this}};function pm(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Od(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=vm(i,t,r,e)),i.length>80*e){a=i[0],c=i[1];let h=a,u=c;for(let f=e;f<s;f+=e){let d=i[f],g=i[f+1];d<a&&(a=d),g<c&&(c=g),d>h&&(h=d),g>u&&(u=g)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Lo(r,o,e,a,c,l,0),o}function Od(i,t,e,n,s){let r;if(s===Im(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Hf(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Hf(o/n|0,i[o],i[o+1],r);return r&&Tr(r,r.next)&&(No(r),r=r.next),r}function Cs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Tr(e,e.next)||ke(e.prev,e,e.next)===0)){if(No(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Lo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&wm(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?gm(i,n,s,r):mm(i)){t.push(c.i,i.i,l.i),No(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=xm(Cs(i),t),Lo(i,t,e,n,s,r,2)):o===2&&_m(i,t,e,n,s,r):Lo(Cs(i),t,e,n,s,r,1);break}}}function mm(i){let t=i.prev,e=i,n=i.next;if(ke(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(s,r,o),u=Math.min(a,c,l),f=Math.max(s,r,o),d=Math.max(a,c,l),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&io(s,a,r,c,o,l,g.x,g.y)&&ke(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function gm(i,t,e,n){let s=i.prev,r=i,o=i.next;if(ke(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,c,l),g=Math.min(h,u,f),v=Math.max(a,c,l),p=Math.max(h,u,f),m=Rh(d,g,t,e,n),_=Rh(v,p,t,e,n),M=i.prevZ,y=i.nextZ;for(;M&&M.z>=m&&y&&y.z<=_;){if(M.x>=d&&M.x<=v&&M.y>=g&&M.y<=p&&M!==s&&M!==o&&io(a,h,c,u,l,f,M.x,M.y)&&ke(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=d&&y.x<=v&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&io(a,h,c,u,l,f,y.x,y.y)&&ke(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=m;){if(M.x>=d&&M.x<=v&&M.y>=g&&M.y<=p&&M!==s&&M!==o&&io(a,h,c,u,l,f,M.x,M.y)&&ke(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=_;){if(y.x>=d&&y.x<=v&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&io(a,h,c,u,l,f,y.x,y.y)&&ke(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function xm(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Tr(n,s)&&zd(n,e,e.next,s)&&Do(n,s)&&Do(s,n)&&(t.push(n.i,e.i,s.i),No(e),No(e.next),e=i=s),e=e.next}while(e!==i);return Cs(e)}function _m(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Em(o,a)){let c=kd(o,a);o=Cs(o,o.next),c=Cs(c,c.next),Lo(o,t,e,n,s,r,0),Lo(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function vm(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=Od(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Am(l))}s.sort(ym);for(let r=0;r<s.length;r++)e=Mm(s[r],e);return e}function ym(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Mm(i,t){let e=bm(i,t);if(!e)return t;let n=kd(e,i);return Cs(n,n.next),Cs(e,e.next)}function bm(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Tr(i,e))return e;do{if(Tr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Bd(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);Do(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Sm(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Sm(i,t){return ke(i.prev,i,t.prev)<0&&ke(t.next,i,i.next)<0}function wm(i,t,e,n){let s=i;do s.z===0&&(s.z=Rh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Tm(s)}function Tm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Rh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Am(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Bd(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function io(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Bd(i,t,e,n,s,r,o,a)}function Em(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Rm(i,t)&&(Do(i,t)&&Do(t,i)&&Cm(i,t)&&(ke(i.prev,i,t.prev)||ke(i,t.prev,t))||Tr(i,t)&&ke(i.prev,i,i.next)>0&&ke(t.prev,t,t.next)>0)}function ke(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Tr(i,t){return i.x===t.x&&i.y===t.y}function zd(i,t,e,n){let s=Fa(ke(i,t,e)),r=Fa(ke(i,t,n)),o=Fa(ke(e,n,i)),a=Fa(ke(e,n,t));return!!(s!==r&&o!==a||s===0&&Ua(i,e,t)||r===0&&Ua(i,n,t)||o===0&&Ua(e,i,n)||a===0&&Ua(e,t,n))}function Ua(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Fa(i){return i>0?1:i<0?-1:0}function Rm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&zd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Do(i,t){return ke(i.prev,i,i.next)<0?ke(i,t,i.next)>=0&&ke(i,i.prev,t)>=0:ke(i,t,i.prev)<0||ke(i,i.next,t)<0}function Cm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function kd(i,t){let e=Ch(i.i,i.x,i.y),n=Ch(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Hf(i,t,e,n){let s=Ch(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function No(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ch(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Im(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Ih=class{static triangulate(t,e,n=2){return pm(t,e,n)}},As=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Wf(t),Xf(n,t);let o=t.length;e.forEach(Wf);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Xf(n,e[c]);let a=Ih.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Wf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Xf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Uo=class i extends un{constructor(t=new wr([new dt(.5,.5),new dt(-.5,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new Me(s,3)),this.setAttribute("uv",new Me(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:Pm,M,y=!1,E,S,x,w;if(m){M=m.getSpacedPoints(h),y=!0,f=!1;let rt=m.isCatmullRomCurve3?m.closed:!1;E=m.computeFrenetFrames(h,rt),S=new O,x=new O,w=new O}f||(p=0,d=0,g=0,v=0);let P=a.extractPoints(l),I=P.shape,D=P.holes;if(!As.isClockWise(I)){I=I.reverse();for(let rt=0,mt=D.length;rt<mt;rt++){let gt=D[rt];As.isClockWise(gt)&&(D[rt]=gt.reverse())}}function Y(rt){let gt=10000000000000001e-36,Pt=rt[0];for(let bt=1;bt<=rt.length;bt++){let se=bt%rt.length,kt=rt[se],pe=kt.x-Pt.x,ge=kt.y-Pt.y,Se=pe*pe+ge*ge,U=Math.max(Math.abs(kt.x),Math.abs(kt.y),Math.abs(Pt.x),Math.abs(Pt.y)),Je=gt*U*U;if(Se<=Je){rt.splice(se,1),bt--;continue}Pt=kt}}Y(I),D.forEach(Y);let C=D.length,B=I;for(let rt=0;rt<C;rt++){let mt=D[rt];I=I.concat(mt)}function K(rt,mt,gt){return mt||Kt("ExtrudeGeometry: vec does not exist"),rt.clone().addScaledVector(mt,gt)}let H=I.length;function at(rt,mt,gt){let Pt,bt,se,kt=rt.x-mt.x,pe=rt.y-mt.y,ge=gt.x-rt.x,Se=gt.y-rt.y,U=kt*kt+pe*pe,Je=kt*Se-pe*ge;if(Math.abs(Je)>Number.EPSILON){let fe=Math.sqrt(U),Pe=Math.sqrt(ge*ge+Se*Se),St=mt.x-pe/fe,He=mt.y+kt/fe,Yt=gt.x-Se/Pe,jt=gt.y+ge/Pe,R=((Yt-St)*Se-(jt-He)*ge)/(kt*Se-pe*ge);Pt=St+kt*R-rt.x,bt=He+pe*R-rt.y;let b=Pt*Pt+bt*bt;if(b<=2)return new dt(Pt,bt);se=Math.sqrt(b/2)}else{let fe=!1;kt>Number.EPSILON?ge>Number.EPSILON&&(fe=!0):kt<-Number.EPSILON?ge<-Number.EPSILON&&(fe=!0):Math.sign(pe)===Math.sign(Se)&&(fe=!0),fe?(Pt=-pe,bt=kt,se=Math.sqrt(U)):(Pt=kt,bt=pe,se=Math.sqrt(U/2))}return new dt(Pt/se,bt/se)}let Z=[];for(let rt=0,mt=B.length,gt=mt-1,Pt=rt+1;rt<mt;rt++,gt++,Pt++)gt===mt&&(gt=0),Pt===mt&&(Pt=0),Z[rt]=at(B[rt],B[gt],B[Pt]);let et=[],it,At=Z.concat();for(let rt=0,mt=C;rt<mt;rt++){let gt=D[rt];it=[];for(let Pt=0,bt=gt.length,se=bt-1,kt=Pt+1;Pt<bt;Pt++,se++,kt++)se===bt&&(se=0),kt===bt&&(kt=0),it[Pt]=at(gt[Pt],gt[se],gt[kt]);et.push(it),At=At.concat(it)}let Gt;if(p===0)Gt=As.triangulateShape(B,D);else{let rt=[],mt=[];for(let gt=0;gt<p;gt++){let Pt=gt/p,bt=d*Math.cos(Pt*Math.PI/2),se=g*Math.sin(Pt*Math.PI/2)+v;for(let kt=0,pe=B.length;kt<pe;kt++){let ge=K(B[kt],Z[kt],se);ct(ge.x,ge.y,-bt),Pt===0&&rt.push(ge)}for(let kt=0,pe=C;kt<pe;kt++){let ge=D[kt];it=et[kt];let Se=[];for(let U=0,Je=ge.length;U<Je;U++){let fe=K(ge[U],it[U],se);ct(fe.x,fe.y,-bt),Pt===0&&Se.push(fe)}Pt===0&&mt.push(Se)}}Gt=As.triangulateShape(rt,mt)}let A=Gt.length,F=g+v;for(let rt=0;rt<H;rt++){let mt=f?K(I[rt],At[rt],F):I[rt];y?(x.copy(E.normals[0]).multiplyScalar(mt.x),S.copy(E.binormals[0]).multiplyScalar(mt.y),w.copy(M[0]).add(x).add(S),ct(w.x,w.y,w.z)):ct(mt.x,mt.y,0)}for(let rt=1;rt<=h;rt++)for(let mt=0;mt<H;mt++){let gt=f?K(I[mt],At[mt],F):I[mt];y?(x.copy(E.normals[rt]).multiplyScalar(gt.x),S.copy(E.binormals[rt]).multiplyScalar(gt.y),w.copy(M[rt]).add(x).add(S),ct(w.x,w.y,w.z)):ct(gt.x,gt.y,u/h*rt)}for(let rt=p-1;rt>=0;rt--){let mt=rt/p,gt=d*Math.cos(mt*Math.PI/2),Pt=g*Math.sin(mt*Math.PI/2)+v;for(let bt=0,se=B.length;bt<se;bt++){let kt=K(B[bt],Z[bt],Pt);ct(kt.x,kt.y,u+gt)}for(let bt=0,se=D.length;bt<se;bt++){let kt=D[bt];it=et[bt];for(let pe=0,ge=kt.length;pe<ge;pe++){let Se=K(kt[pe],it[pe],Pt);y?ct(Se.x,Se.y+M[h-1].y,M[h-1].x+gt):ct(Se.x,Se.y,u+gt)}}}z(),q();function z(){let rt=s.length/3;if(f){let mt=0,gt=H*mt;for(let Pt=0;Pt<A;Pt++){let bt=Gt[Pt];Dt(bt[2]+gt,bt[1]+gt,bt[0]+gt)}mt=h+p*2,gt=H*mt;for(let Pt=0;Pt<A;Pt++){let bt=Gt[Pt];Dt(bt[0]+gt,bt[1]+gt,bt[2]+gt)}}else{for(let mt=0;mt<A;mt++){let gt=Gt[mt];Dt(gt[2],gt[1],gt[0])}for(let mt=0;mt<A;mt++){let gt=Gt[mt];Dt(gt[0]+H*h,gt[1]+H*h,gt[2]+H*h)}}n.addGroup(rt,s.length/3-rt,0)}function q(){let rt=s.length/3,mt=0;J(B,mt),mt+=B.length;for(let gt=0,Pt=D.length;gt<Pt;gt++){let bt=D[gt];J(bt,mt),mt+=bt.length}n.addGroup(rt,s.length/3-rt,1)}function J(rt,mt){let gt=rt.length;for(;--gt>=0;){let Pt=gt,bt=gt-1;bt<0&&(bt=rt.length-1);for(let se=0,kt=h+p*2;se<kt;se++){let pe=H*se,ge=H*(se+1),Se=mt+Pt+pe,U=mt+bt+pe,Je=mt+bt+ge,fe=mt+Pt+ge;Nt(Se,U,Je,fe)}}}function ct(rt,mt,gt){c.push(rt),c.push(mt),c.push(gt)}function Dt(rt,mt,gt){Lt(rt),Lt(mt),Lt(gt);let Pt=s.length/3,bt=_.generateTopUV(n,s,Pt-3,Pt-2,Pt-1);Xt(bt[0]),Xt(bt[1]),Xt(bt[2])}function Nt(rt,mt,gt,Pt){Lt(rt),Lt(mt),Lt(Pt),Lt(mt),Lt(gt),Lt(Pt);let bt=s.length/3,se=_.generateSideWallUV(n,s,bt-6,bt-3,bt-2,bt-1);Xt(se[0]),Xt(se[1]),Xt(se[3]),Xt(se[1]),Xt(se[2]),Xt(se[3])}function Lt(rt){s.push(c[rt*3+0]),s.push(c[rt*3+1]),s.push(c[rt*3+2])}function Xt(rt){r.push(rt.x),r.push(rt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Lm(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Eh[s.type]().fromJSON(s)),new i(n,t.options)}},Pm={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new dt(r,o),new dt(a,c),new dt(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],g=t[s*3+2],v=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new dt(o,1-c),new dt(l,1-u),new dt(f,1-g),new dt(v,1-m)]:[new dt(a,1-c),new dt(h,1-u),new dt(d,1-g),new dt(p,1-m)]}};function Lm(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Is=class i extends sl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Xe=class i extends un{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,d=[],g=[],v=[],p=[];for(let m=0;m<h;m++){let _=m*f-o;for(let M=0;M<l;M++){let y=M*u-r;g.push(y,-_,0),v.push(0,0,1),p.push(M/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let _=0;_<a;_++){let M=_+l*m,y=_+l*(m+1),E=_+1+l*(m+1),S=_+1+l*m;d.push(M,y,S),d.push(y,E,S)}this.setIndex(d),this.setAttribute("position",new Me(g,3)),this.setAttribute("normal",new Me(v,3)),this.setAttribute("uv",new Me(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Fo=class i extends un{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=t,f=(e-t)/s,d=new O,g=new dt;for(let v=0;v<=s;v++){for(let p=0;p<=n;p++){let m=r+p/n*o;d.x=u*Math.cos(m),d.y=u*Math.sin(m),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let v=0;v<s;v++){let p=v*(n+1);for(let m=0;m<n;m++){let _=m+p,M=_,y=_+n+1,E=_+n+2,S=_+1;a.push(M,y,S),a.push(y,E,S)}}this.setIndex(a),this.setAttribute("position",new Me(c,3)),this.setAttribute("normal",new Me(l,3)),this.setAttribute("uv",new Me(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Oo=class i extends un{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new O,f=new O,d=[],g=[],v=[],p=[];for(let m=0;m<=n;m++){let _=[],M=m/n,y=o+M*a,E=t*Math.cos(y),S=Math.sqrt(t*t-E*E),x=0;m===0&&o===0?x=.5/e:m===n&&c===Math.PI&&(x=-.5/e);for(let w=0;w<=e;w++){let P=w/e,I=s+P*r;u.x=-S*Math.cos(I),u.y=E,u.z=S*Math.sin(I),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),p.push(P+x,1-M),_.push(l++)}h.push(_)}for(let m=0;m<n;m++)for(let _=0;_<e;_++){let M=h[m][_+1],y=h[m][_],E=h[m+1][_],S=h[m+1][_+1];(m!==0||o>0)&&d.push(M,y,S),(m!==n-1||c<Math.PI)&&d.push(y,E,S)}this.setIndex(d),this.setAttribute("position",new Me(g,3)),this.setAttribute("normal",new Me(v,3)),this.setAttribute("uv",new Me(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Hn=class i extends un{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],u=[],f=new O,d=new O,g=new O;for(let v=0;v<=n;v++){let p=o+v/n*a;for(let m=0;m<=s;m++){let _=m/s*r;d.x=(t+e*Math.cos(p))*Math.cos(_),d.y=(t+e*Math.cos(p))*Math.sin(_),d.z=e*Math.sin(p),l.push(d.x,d.y,d.z),f.x=t*Math.cos(_),f.y=t*Math.sin(_),g.subVectors(d,f).normalize(),h.push(g.x,g.y,g.z),u.push(m/s),u.push(v/n)}}for(let v=1;v<=n;v++)for(let p=1;p<=s;p++){let m=(s+1)*v+p-1,_=(s+1)*(v-1)+p-1,M=(s+1)*(v-1)+p,y=(s+1)*v+p;c.push(m,_,y),c.push(_,M,y)}this.setIndex(c),this.setAttribute("position",new Me(l,3)),this.setAttribute("normal",new Me(h,3)),this.setAttribute("uv",new Me(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function zs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(qf(s))s.isRenderTargetTexture?(Jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(qf(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function bn(i){let t={};for(let e=0;e<i.length;e++){let n=zs(i[e]);for(let s in n)t[s]=n[s]}return t}function qf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Dm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function uu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ve.workingColorSpace}var Gd={clone:zs,merge:bn},Nm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Um=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,On=class extends Oi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Nm,this.fragmentShader=Um,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=zs(t.uniforms),this.uniformsGroups=Dm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Qt().setHex(s.value);break;case"v2":this.uniforms[n].value=new dt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new O().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Oe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ne().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ie().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ul=class extends On{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ps=class extends Oi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dc,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.combine=Tl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},fl=class extends Oi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},dl=class extends Oi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function cr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Oa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var os=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},pl=class extends os{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wh,endingEnd:wh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Th:r=t,a=2*e-n;break;case Ah:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Th:o=t,c=2*n-e;break;case Ah:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),v=g*g,p=v*g,m=-f*p+2*f*v-f*g,_=(1+f)*p+(-1.5-2*f)*v+(-.5+f)*g+1,M=(-1-d)*p+(1.5+d)*v+.5*g,y=d*p-d*v;for(let E=0;E!==a;++E)r[E]=m*o[h+E]+_*o[l+E]+M*o[c+E]+y*o[u+E];return r}},ml=class extends os{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},gl=class extends os{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},xl=class extends os{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-e)/(s-e),v=1-g;for(let p=0;p!==a;++p)r[p]=o[l+p]*v+o[c+p]*g;return r}let f=a*2,d=t-1;for(let g=0;g!==a;++g){let v=o[l+g],p=o[c+g],m=d*f+g*2,_=u[m],M=u[m+1],y=t*f+g*2,E=h[y],S=h[y+1],x=Om(n,e,_,E,s);r[g]=Vd(x,v,M,S,p)}return r}};function Vd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Fm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Om(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Vd(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let c=Fm(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var Wn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=cr(e,this.TimeBufferType),this.values=cr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:cr(t.times,Array),values:cr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Oa(t.settings)&&(n.settings={inTangents:cr(t.settings.inTangents,Array),outTangents:cr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new gl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ml(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new pl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new xl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case co:e=this.InterpolantFactoryMethodDiscrete;break;case $a:e=this.InterpolantFactoryMethodLinear;break;case ka:e=this.InterpolantFactoryMethodSmooth;break;case Sh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Jt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return co;case this.InterpolantFactoryMethodLinear:return $a;case this.InterpolantFactoryMethodSmooth:return ka;case this.InterpolantFactoryMethodBezier:return Sh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Oa(this.settings)&&(Yf(this.settings.inTangents,t),Yf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Oa(this.settings)&&(Zf(this.settings.inTangents,t),Zf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Kt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Kt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){Kt("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){Kt("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&A0(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Kt("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ka,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let v=e[u+g];if(v!==e[f+g]||v!==e[d+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Oa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Yf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Zf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Wn.prototype.ValueTypeName="";Wn.prototype.TimeBufferType=Float32Array;Wn.prototype.ValueBufferType=Float32Array;Wn.prototype.DefaultInterpolation=$a;var as=class extends Wn{constructor(t,e,n){super(t,e,n)}};as.prototype.ValueTypeName="bool";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=co;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var _l=class extends Wn{constructor(t,e,n,s){super(t,e,n,s)}};_l.prototype.ValueTypeName="color";var vl=class extends Wn{constructor(t,e,n,s){super(t,e,n,s)}};vl.prototype.ValueTypeName="number";var yl=class extends os{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)_i.slerpFlat(r,0,o,l-a,o,l,c);return r}},Bo=class extends Wn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new yl(this.times,this.values,this.getValueSize(),t)}};Bo.prototype.ValueTypeName="quaternion";Bo.prototype.InterpolantFactoryMethodSmooth=void 0;var ls=class extends Wn{constructor(t,e,n){super(t,e,n)}};ls.prototype.ValueTypeName="string";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=co;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var Ml=class extends Wn{constructor(t,e,n,s){super(t,e,n,s)}};Ml.prototype.ValueTypeName="vector";var Va={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Jf(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Jf(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Jf(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var bl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Hd=new bl,Ar=class{constructor(t){this.manager=t!==void 0?t:Hd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ar.DEFAULT_MATERIAL_NAME="__DEFAULT";var hr=new WeakMap,Sl=class extends Ar{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Va.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=hr.get(o);u===void 0&&(u=[],hr.set(o,u)),u.push({onLoad:e,onError:s})}return o}let a=xr("img");function c(){h(),e&&e(this);let u=hr.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}hr.delete(this),r.manager.itemEnd(t)}function l(u){h(),s&&s(u),Va.remove(`image:${t}`);let f=hr.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onError&&g.onError(u)}hr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Va.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var zo=class extends Ar{constructor(t){super(t)}load(t,e,n,s){let r=new yn,o=new Sl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Er=class extends en{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Qt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ls=class extends Er{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},bh=new Ie,Kf=new O,$f=new O,ko=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.mapType=Bn,this.map=null,this.mapPass=null,this.matrix=new Ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ss,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new Oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Kf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Kf),$f.setFromMatrixPosition(t.target.matrixWorld),e.lookAt($f),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){bh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(bh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===gr||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(bh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ba=new O,za=new _i,mi=new O,Go=class extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ie,this.projectionMatrix=new Ie,this.projectionMatrixInverse=new Ie,this.coordinateSystem=$n,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ba,za,mi),mi.x===1&&mi.y===1&&mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ba,za,mi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Ba,za,mi),mi.x===1&&mi.y===1&&mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ba,za,mi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ns=new O,jf=new dt,Qf=new dt,vn=class extends Go{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=vr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ro*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return vr*2*Math.atan(Math.tan(ro*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ns.x,ns.y).multiplyScalar(-t/ns.z),ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ns.x,ns.y).multiplyScalar(-t/ns.z)}getViewSize(t,e){return this.getViewBounds(t,jf,Qf),e.subVectors(Qf,jf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ro*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ph=class extends ko{constructor(){super(new vn(90,1,.5,500)),this.isPointLightShadow=!0}},Vo=class extends Er{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ph}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},zi=class extends Go{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Lh=class extends ko{constructor(){super(new zi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ds=class extends Er{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.shadow=new Lh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ur=-90,fr=1,Rr=class extends en{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new vn(ur,fr,t,e);s.layers=this.layers,this.add(s);let r=new vn(ur,fr,t,e);r.layers=this.layers,this.add(r);let o=new vn(ur,fr,t,e);o.layers=this.layers,this.add(o);let a=new vn(ur,fr,t,e);a.layers=this.layers,this.add(a);let c=new vn(ur,fr,t,e);c.layers=this.layers,this.add(c);let l=new vn(ur,fr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===$n)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===gr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},wl=class extends vn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var fu="\\[\\]\\.:\\/",Bm=new RegExp("["+fu+"]","g"),du="[^"+fu+"]",zm="[^"+fu.replace("\\.","")+"]",km=/((?:WC+[\/:])*)/.source.replace("WC",du),Gm=/(WCOD+)?/.source.replace("WCOD",zm),Vm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",du),Hm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",du),Wm=new RegExp("^"+km+Gm+Vm+Hm+"$"),Xm=["material","materials","bones","map"],Dh=class{constructor(t,e,n){let s=n||Ne.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ne=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Bm,"")}static parseTrackName(t){let e=Wm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Xm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Kt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Kt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Kt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Kt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Kt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;Kt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ne.Composite=Dh;Ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ne.prototype.GetterByBindingType=[Ne.prototype._getValue_direct,Ne.prototype._getValue_array,Ne.prototype._getValue_arrayElement,Ne.prototype._getValue_toArray];Ne.prototype.SetterByBindingTypeAndVersioning=[[Ne.prototype._setValue_direct,Ne.prototype._setValue_direct_setNeedsUpdate,Ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_array,Ne.prototype._setValue_array_setNeedsUpdate,Ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_arrayElement,Ne.prototype._setValue_arrayElement_setNeedsUpdate,Ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_fromArray,Ne.prototype._setValue_fromArray_setNeedsUpdate,Ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var n1=new Float32Array(1);var Nh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function pu(i,t,e,n){let s=qm(n);switch(e){case Qh:return i*t;case Dl:return i*t/s.components*s.byteLength;case Nl:return i*t/s.components*s.byteLength;case hs:return i*t*2/s.components*s.byteLength;case Ul:return i*t*2/s.components*s.byteLength;case tu:return i*t*3/s.components*s.byteLength;case fi:return i*t*4/s.components*s.byteLength;case Fl:return i*t*4/s.components*s.byteLength;case Xo:case qo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Yo:case Zo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Bl:case kl:return Math.max(i,16)*Math.max(t,8)/4;case Ol:case zl:return Math.max(i,8)*Math.max(t,8)/2;case Gl:case Vl:case Wl:case Xl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Hl:case Jo:case ql:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Zl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Jl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Kl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case $l:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case jl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ql:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case tc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ec:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case nc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ic:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case sc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case rc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case oc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ac:case lc:case cc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case hc:case uc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ko:case fc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function qm(i){switch(i){case Bn:case Jh:return{byteLength:1,components:1};case Lr:case Kh:case ui:return{byteLength:2,components:1};case Pl:case Ll:return{byteLength:2,components:4};case hi:case Il:case Qn:return{byteLength:4,components:1};case $h:case jh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function up(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Zm(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],v=u[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let v=u[d];i.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Jm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Km=`#ifdef USE_ALPHAHASH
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
#endif`,$m=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,eg=`#ifdef USE_AOMAP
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
#endif`,ng=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ig=`#ifdef USE_BATCHING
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
#endif`,sg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,og=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ag=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lg=`#ifdef USE_IRIDESCENCE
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
#endif`,cg=`#ifdef USE_BUMPMAP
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
#endif`,hg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ug=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,dg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,mg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,gg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,xg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,_g=`#define PI 3.141592653589793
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
} // validated`,vg=`vec3 transformedNormal = objectNormal;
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
#endif`,yg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Mg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ag=`#ifdef USE_ENVMAP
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
#endif`,Eg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Rg=`#ifdef USE_ENVMAP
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
#endif`,Cg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ig=`#ifdef USE_ENVMAP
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
#endif`,Pg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Lg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Dg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ng=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ug=`#ifdef USE_GRADIENTMAP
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
}`,Fg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Og=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,kg=`#ifdef USE_ENVMAP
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
#endif`,Gg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Hg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xg=`PhysicalMaterial material;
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
#endif`,qg=`uniform sampler2D dfgLUT;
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
}`,Yg=`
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
#endif`,Zg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Kg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,$g=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ex=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,nx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ix=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,sx=`#if defined( USE_POINTS_UV )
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
#endif`,rx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ox=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ax=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lx=`#if defined( USE_MORPHCOLORS )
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
#endif`,cx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hx=`#ifdef USE_MORPHTARGETS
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
#endif`,ux=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,dx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,px=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,xx=`#ifdef USE_NORMALMAP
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
#endif`,_x=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Mx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,bx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Sx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,wx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Tx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ax=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ex=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ix=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Px=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Dx=`float getShadowMask() {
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
}`,Nx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ux=`#ifdef USE_SKINNING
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
#endif`,Fx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ox=`#ifdef USE_SKINNING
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
#endif`,Bx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Vx=`#ifdef USE_TRANSMISSION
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
#endif`,Hx=`#ifdef USE_TRANSMISSION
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
#endif`,Wx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Zx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jx=`uniform sampler2D t2D;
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
}`,Kx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$x=`uniform float backgroundBlurriness;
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
}`,jx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t_=`#include <common>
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
}`,e_=`#if DEPTH_PACKING == 3200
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
}`,n_=`#define DISTANCE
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
}`,i_=`#define DISTANCE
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
}`,s_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,r_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o_=`uniform float scale;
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
}`,a_=`uniform vec3 diffuse;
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
}`,l_=`#include <common>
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
}`,c_=`uniform vec3 diffuse;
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
}`,h_=`#define LAMBERT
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
}`,u_=`#define LAMBERT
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
}`,f_=`#define MATCAP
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
}`,d_=`#define MATCAP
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
}`,p_=`#define NORMAL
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
}`,m_=`#define NORMAL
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
}`,g_=`#define PHONG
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
}`,x_=`#define PHONG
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
}`,__=`#define STANDARD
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
}`,v_=`#define STANDARD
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
}`,y_=`#define TOON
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
}`,M_=`#define TOON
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
}`,b_=`uniform float size;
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
}`,S_=`uniform vec3 diffuse;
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
}`,w_=`#include <common>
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
}`,T_=`uniform vec3 color;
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
}`,A_=`uniform float rotation;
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
}`,E_=`uniform vec3 diffuse;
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
}`,he={alphahash_fragment:Jm,alphahash_pars_fragment:Km,alphamap_fragment:$m,alphamap_pars_fragment:jm,alphatest_fragment:Qm,alphatest_pars_fragment:tg,aomap_fragment:eg,aomap_pars_fragment:ng,batching_pars_vertex:ig,batching_vertex:sg,begin_vertex:rg,beginnormal_vertex:og,bsdfs:ag,iridescence_fragment:lg,bumpmap_pars_fragment:cg,clipping_planes_fragment:hg,clipping_planes_pars_fragment:ug,clipping_planes_pars_vertex:fg,clipping_planes_vertex:dg,color_fragment:pg,color_pars_fragment:mg,color_pars_vertex:gg,color_vertex:xg,common:_g,defaultnormal_vertex:vg,displacementmap_pars_vertex:yg,displacementmap_vertex:Mg,emissivemap_fragment:bg,emissivemap_pars_fragment:Sg,colorspace_fragment:wg,colorspace_pars_fragment:Tg,envmap_fragment:Ag,envmap_common_pars_fragment:Eg,envmap_pars_fragment:Rg,envmap_pars_vertex:Cg,envmap_physical_pars_fragment:kg,envmap_vertex:Ig,fog_vertex:Pg,fog_pars_vertex:Lg,fog_fragment:Dg,fog_pars_fragment:Ng,gradientmap_pars_fragment:Ug,lightmap_pars_fragment:Fg,lights_lambert_fragment:Og,lights_lambert_pars_fragment:Bg,lights_pars_begin:zg,lights_toon_fragment:Gg,lights_toon_pars_fragment:Vg,lights_phong_fragment:Hg,lights_phong_pars_fragment:Wg,lights_physical_fragment:Xg,lights_physical_pars_fragment:qg,lights_fragment_begin:Yg,lights_fragment_maps:Zg,lights_fragment_end:Jg,lightprobes_pars_fragment:Kg,logdepthbuf_fragment:$g,logdepthbuf_pars_fragment:jg,logdepthbuf_pars_vertex:Qg,logdepthbuf_vertex:tx,map_fragment:ex,map_pars_fragment:nx,map_particle_fragment:ix,map_particle_pars_fragment:sx,metalnessmap_fragment:rx,metalnessmap_pars_fragment:ox,morphinstance_vertex:ax,morphcolor_vertex:lx,morphnormal_vertex:cx,morphtarget_pars_vertex:hx,morphtarget_vertex:ux,normal_fragment_begin:fx,normal_fragment_maps:dx,normal_pars_fragment:px,normal_pars_vertex:mx,normal_vertex:gx,normalmap_pars_fragment:xx,clearcoat_normal_fragment_begin:_x,clearcoat_normal_fragment_maps:vx,clearcoat_pars_fragment:yx,iridescence_pars_fragment:Mx,opaque_fragment:bx,packing:Sx,premultiplied_alpha_fragment:wx,project_vertex:Tx,dithering_fragment:Ax,dithering_pars_fragment:Ex,roughnessmap_fragment:Rx,roughnessmap_pars_fragment:Cx,shadowmap_pars_fragment:Ix,shadowmap_pars_vertex:Px,shadowmap_vertex:Lx,shadowmask_pars_fragment:Dx,skinbase_vertex:Nx,skinning_pars_vertex:Ux,skinning_vertex:Fx,skinnormal_vertex:Ox,specularmap_fragment:Bx,specularmap_pars_fragment:zx,tonemapping_fragment:kx,tonemapping_pars_fragment:Gx,transmission_fragment:Vx,transmission_pars_fragment:Hx,uv_pars_fragment:Wx,uv_pars_vertex:Xx,uv_vertex:qx,worldpos_vertex:Yx,background_vert:Zx,background_frag:Jx,backgroundCube_vert:Kx,backgroundCube_frag:$x,cube_vert:jx,cube_frag:Qx,depth_vert:t_,depth_frag:e_,distance_vert:n_,distance_frag:i_,equirect_vert:s_,equirect_frag:r_,linedashed_vert:o_,linedashed_frag:a_,meshbasic_vert:l_,meshbasic_frag:c_,meshlambert_vert:h_,meshlambert_frag:u_,meshmatcap_vert:f_,meshmatcap_frag:d_,meshnormal_vert:p_,meshnormal_frag:m_,meshphong_vert:g_,meshphong_frag:x_,meshphysical_vert:__,meshphysical_frag:v_,meshtoon_vert:y_,meshtoon_frag:M_,points_vert:b_,points_frag:S_,shadow_vert:w_,shadow_frag:T_,sprite_vert:A_,sprite_frag:E_},Rt={common:{diffuse:{value:new Qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new Qt(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},bi={basic:{uniforms:bn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:bn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Qt(0)},envMapIntensity:{value:1}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:bn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Qt(0)},specular:{value:new Qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:bn([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new Qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:bn([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new Qt(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:bn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:bn([Rt.points,Rt.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:bn([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:bn([Rt.common,Rt.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:bn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:bn([Rt.sprite,Rt.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distance:{uniforms:bn([Rt.common,Rt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distance_vert,fragmentShader:he.distance_frag},shadow:{uniforms:bn([Rt.lights,Rt.fog,{color:{value:new Qt(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};bi.physical={uniforms:bn([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ne},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new Qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new Qt(0)},specularColor:{value:new Qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};var mc={r:0,b:0,g:0},R_=new Ie,fp=new ne;fp.set(-1,0,0,0,1,0,0,0,1);function C_(i,t,e,n,s,r){let o=new Qt(0),a=s===!0?0:1,c,l,h=null,u=0,f=null;function d(_){let M=_.isScene===!0?_.background:null;if(M&&M.isTexture){let y=_.backgroundBlurriness>0;M=t.get(M,y)}return M}function g(_){let M=!1,y=d(_);y===null?p(o,a):y&&y.isColor&&(p(y,1),M=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(_,M){let y=d(M);y&&y.isCubeTexture?(l===void 0&&(l=new Mn(new rs(1,1,1),new On({name:"BackgroundCubeMaterial",uniforms:zs(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(E,S,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(R_.makeRotationFromEuler(M.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(fp),l.material.toneMapped=ve.getTransfer(y.colorSpace)!==Ae,(h!==y||u!==y.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,f=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Mn(new Xe(2,2),new On({name:"BackgroundMaterial",uniforms:zs(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:cs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=ve.getTransfer(y.colorSpace)!==Ae,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,f=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,M){_.getRGB(mc,uu(i)),e.buffers.color.setClear(mc.r,mc.g,mc.b,M,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,M=1){o.set(_),a=M,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,p(o,a)},render:g,addToRenderList:v,dispose:m}}function I_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(D,k,Y,C,B){let K=!1,H=u(D,C,Y,k);r!==H&&(r=H,l(r.object)),K=d(D,C,Y,B),K&&g(D,C,Y,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,y(D,k,Y,C),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function c(){return i.createVertexArray()}function l(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function u(D,k,Y,C){let B=C.wireframe===!0,K=n[k.id];K===void 0&&(K={},n[k.id]=K);let H=D.isInstancedMesh===!0?D.id:0,at=K[H];at===void 0&&(at={},K[H]=at);let Z=at[Y.id];Z===void 0&&(Z={},at[Y.id]=Z);let et=Z[B];return et===void 0&&(et=f(c()),Z[B]=et),et}function f(D){let k=[],Y=[],C=[];for(let B=0;B<e;B++)k[B]=0,Y[B]=0,C[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:Y,attributeDivisors:C,object:D,attributes:{},index:null}}function d(D,k,Y,C){let B=r.attributes,K=k.attributes,H=0,at=Y.getAttributes();for(let Z in at)if(at[Z].location>=0){let it=B[Z],At=K[Z];if(At===void 0&&(Z==="instanceMatrix"&&D.instanceMatrix&&(At=D.instanceMatrix),Z==="instanceColor"&&D.instanceColor&&(At=D.instanceColor)),it===void 0||it.attribute!==At||At&&it.data!==At.data)return!0;H++}return r.attributesNum!==H||r.index!==C}function g(D,k,Y,C){let B={},K=k.attributes,H=0,at=Y.getAttributes();for(let Z in at)if(at[Z].location>=0){let it=K[Z];it===void 0&&(Z==="instanceMatrix"&&D.instanceMatrix&&(it=D.instanceMatrix),Z==="instanceColor"&&D.instanceColor&&(it=D.instanceColor));let At={};At.attribute=it,it&&it.data&&(At.data=it.data),B[Z]=At,H++}r.attributes=B,r.attributesNum=H,r.index=C}function v(){let D=r.newAttributes;for(let k=0,Y=D.length;k<Y;k++)D[k]=0}function p(D){m(D,0)}function m(D,k){let Y=r.newAttributes,C=r.enabledAttributes,B=r.attributeDivisors;Y[D]=1,C[D]===0&&(i.enableVertexAttribArray(D),C[D]=1),B[D]!==k&&(i.vertexAttribDivisor(D,k),B[D]=k)}function _(){let D=r.newAttributes,k=r.enabledAttributes;for(let Y=0,C=k.length;Y<C;Y++)k[Y]!==D[Y]&&(i.disableVertexAttribArray(Y),k[Y]=0)}function M(D,k,Y,C,B,K,H){H===!0?i.vertexAttribIPointer(D,k,Y,B,K):i.vertexAttribPointer(D,k,Y,C,B,K)}function y(D,k,Y,C){v();let B=C.attributes,K=Y.getAttributes(),H=k.defaultAttributeValues;for(let at in K){let Z=K[at];if(Z.location>=0){let et=B[at];if(et===void 0&&(at==="instanceMatrix"&&D.instanceMatrix&&(et=D.instanceMatrix),at==="instanceColor"&&D.instanceColor&&(et=D.instanceColor)),et!==void 0){let it=et.normalized,At=et.itemSize,Gt=t.get(et);if(Gt===void 0)continue;let A=Gt.buffer,F=Gt.type,z=Gt.bytesPerElement,q=F===i.INT||F===i.UNSIGNED_INT||et.gpuType===Il;if(et.isInterleavedBufferAttribute){let J=et.data,ct=J.isInterleavedBuffer===!0?J.stride:J.itemSize,Dt=et.offset;if(J.isInstancedInterleavedBuffer||J.isInstancedBufferAttribute){for(let Nt=0;Nt<Z.locationSize;Nt++)m(Z.location+Nt,J.meshPerAttribute);D.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Nt=0;Nt<Z.locationSize;Nt++)p(Z.location+Nt);i.bindBuffer(i.ARRAY_BUFFER,A);for(let Nt=0;Nt<Z.locationSize;Nt++)M(Z.location+Nt,At/Z.locationSize,F,it,ct*z,(Dt+At/Z.locationSize*Nt)*z,q)}else{if(et.isInstancedBufferAttribute){for(let J=0;J<Z.locationSize;J++)m(Z.location+J,et.meshPerAttribute);D.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let J=0;J<Z.locationSize;J++)p(Z.location+J);i.bindBuffer(i.ARRAY_BUFFER,A);for(let J=0;J<Z.locationSize;J++)M(Z.location+J,At/Z.locationSize,F,it,At*z,At/Z.locationSize*J*z,q)}}else if(H!==void 0){let it=H[at];if(it!==void 0)switch(it.length){case 2:i.vertexAttrib2fv(Z.location,it);break;case 3:i.vertexAttrib3fv(Z.location,it);break;case 4:i.vertexAttrib4fv(Z.location,it);break;default:i.vertexAttrib1fv(Z.location,it)}}}}_()}function E(){P();for(let D in n){let k=n[D];for(let Y in k){let C=k[Y];for(let B in C){let K=C[B];for(let H in K)h(K[H].object),delete K[H];delete C[B]}}delete n[D]}}function S(D){if(n[D.id]===void 0)return;let k=n[D.id];for(let Y in k){let C=k[Y];for(let B in C){let K=C[B];for(let H in K)h(K[H].object),delete K[H];delete C[B]}}delete n[D.id]}function x(D){for(let k in n){let Y=n[k];for(let C in Y){let B=Y[C];if(B[D.id]===void 0)continue;let K=B[D.id];for(let H in K)h(K[H].object),delete K[H];delete B[D.id]}}}function w(D){for(let k in n){let Y=n[k],C=D.isInstancedMesh===!0?D.id:0,B=Y[C];if(B!==void 0){for(let K in B){let H=B[K];for(let at in H)h(H[at].object),delete H[at];delete B[K]}delete Y[C],Object.keys(Y).length===0&&delete n[k]}}}function P(){I(),o=!0,r!==s&&(r=s,l(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:I,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:p,disableUnusedAttributes:_}}function P_(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function o(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function a(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let f=0;for(let d=0;d<h;d++)f+=l[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function L_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==fi&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let w=x===ui&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Bn&&x!==Qn&&!w&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Jt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:y,maxSamples:E,samples:S}}function D_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ci,a=new ne,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):l();else{let _=r?0:n,M=_*4,y=m.clippingState||null;c.value=y,y=h(g,f,M,d);for(let E=0;E!==M;++E)y[E]=e[E];m.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){let v=u!==null?u.length:0,p=null;if(v!==0){if(p=c.value,g!==!0||p===null){let m=d+v*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(p===null||p.length<m)&&(p=new Float32Array(m));for(let M=0,y=d;M!==v;++M,y+=4)o.copy(u[M]).applyMatrix4(_,a),o.normal.toArray(p,y),p[y+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}var Qo=class extends Cn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new So(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new rs(5,5,5),r=new On({name:"CubemapFromEquirect",uniforms:zs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:In,blending:Ns});r.uniforms.tEquirect.value=e;let o=new Mn(s,r),a=e.minFilter;return e.minFilter===ki&&(e.minFilter=Rn),new Rr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Wd=256,N_=3,U_=20,dp=256,pp=16,F_=3,O_=new O,B_=new Qt,xc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Rr(1,10,null),this._boxMesh=new Mn(new rs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=O_}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,f=c.autoClearColor,d=c.autoClearDepth,g=c.autoClearStencil,v=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(t.background=c.getClearColor(B_));let p=new Rr(n,s,h);return p.position.copy(a),p.update(c,t),c.autoClear=u,c.autoClearColor=f,c.autoClearDepth=d,c.autoClearStencil=g,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Wd,au(t))}_fromTexture(t,e){t.mapping===Os||t.mapping===Pr?this._setSize(t.image.length===0?Wd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Xd(t,!1,!1),n=Math.log2(t)-N_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Xd(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Os||t.mapping===Pr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yd()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=qd()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=z_(),this._integrationMaterial=k_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/pp);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-F_)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(dp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=G_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Xd(i,t,e){return new Qo(i,{minFilter:ki,generateMipmaps:t,type:ui,colorSpace:ho,depthBuffer:e})}function ta(i,t,e){return new On({name:i,uniforms:t,vertexShader:he.cube_vert,fragmentShader:e,side:In,blending:Ns,depthTest:!1,depthWrite:!1})}function z_(){return ta("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${dp}u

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
	`)}function k_(){return ta("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:pp}},`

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
	`)}function G_(){return ta("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${U_}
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
	`)}function qd(){return ta("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Yd(){return ta("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function V_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Al||d===El)if(t.has(f)){let g=t.get(f).texture;return a(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let v=new Qo(g.height);return v.fromEquirectangularTexture(i,f),t.set(f,v),f.addEventListener("dispose",l),a(v.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,g=d===Al||d===El,v=d===Os||d===Pr;if(g||v){let p=e.get(f),m=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new xc(i)),p=g?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),p.texture;if(p!==void 0)return p.texture;{let _=f.image;return g&&_&&_.height>0||v&&_&&c(_)?(n===null&&(n=new xc(i)),p=g?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function a(f,d){return d===Al?f.mapping=Os:d===El&&(f.mapping=Pr),f}function c(f){let d=0,g=6;for(let v=0;v<g;v++)f[v]!==void 0&&d++;return d===g}function l(f){let d=f.target;d.removeEventListener("dispose",l);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function H_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&so("WebGLRenderer: "+n+" extension not supported."),s}}}function W_(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){c(g.target)}function c(g){g.index!==null&&t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let v=r.get(g);v&&(t.remove(v),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function l(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),e.memory.geometries++),v}function h(g){let v=g.attributes;for(let p in v)t.update(v[p],i.ARRAY_BUFFER)}function u(g){let v=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let _=v!==null?v.array.length:p.array.length/3-1,M=p.count>=65535?_o:xo,y=new M(Math.ceil(_/3)*6,1),E=y.array;if(v!==null){let x=v.array;m=v.version;for(let w=0,P=0;w<_;w+=3){let I=x[w+0],D=x[w+1],k=x[w+2];E[P++]=I,E[P++]=D,E[P++]=D,E[P++]=k,E[P++]=k,E[P++]=I}}else{m=p.version;for(let x=0,w=0;x<_;x+=3){let P=x+0,I=x+1,D=x+2;E[w++]=P,E[w++]=I,E[w++]=I,E[w++]=D,E[w++]=D,E[w++]=P}}y.version=m;let S=r.get(g);S&&t.remove(S),r.set(g,y)}function f(g){let v=r.get(g);if(v){let p=g.index;p!==null&&v.version<p.version&&u(g)}else u(g);return r.get(g)}function d(){for(let g in s){let v=s[g].deref();v!==void 0&&c(v)}}return{get:l,update:h,getWireframeAttribute:f,dispose:d}}function X_(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,f){i.drawElements(n,f,r,u*o),e.update(f,n,1)}function l(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*o,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let v=0;for(let p=0;p<d;p++)v+=f[p];e.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function q_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Kt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Y_(i,t,e){let n=new WeakMap,s=new Oe;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let P=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",P)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],M=0;d===!0&&(M=1),g===!0&&(M=2),v===!0&&(M=3);let y=a.attributes.position.count*M,E=1;y>t.maxTextureSize&&(E=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let S=new Float32Array(y*E*4*u),x=new po(S,y,E,u);x.type=Qn,x.needsUpdate=!0;let w=M*4;for(let I=0;I<u;I++){let D=p[I],k=m[I],Y=_[I],C=y*E*4*I;for(let B=0;B<D.count;B++){let K=B*w;d===!0&&(s.fromBufferAttribute(D,B),S[C+K+0]=s.x,S[C+K+1]=s.y,S[C+K+2]=s.z,S[C+K+3]=0),g===!0&&(s.fromBufferAttribute(k,B),S[C+K+4]=s.x,S[C+K+5]=s.y,S[C+K+6]=s.z,S[C+K+7]=0),v===!0&&(s.fromBufferAttribute(Y,B),S[C+K+8]=s.x,S[C+K+9]=s.y,S[C+K+10]=s.z,S[C+K+11]=Y.itemSize===4?s.w:1)}}f={count:u,texture:x,size:new dt(y,E)},n.set(a,f),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Z_(i,t,e,n,s){let r=new WeakMap;function o(l){let h=s.render.frame,u=l.geometry,f=t.get(l,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var J_={[Gh]:"LINEAR_TONE_MAPPING",[Vh]:"REINHARD_TONE_MAPPING",[Hh]:"CINEON_TONE_MAPPING",[Wh]:"ACES_FILMIC_TONE_MAPPING",[qh]:"AGX_TONE_MAPPING",[Yh]:"NEUTRAL_TONE_MAPPING",[Xh]:"CUSTOM_TONE_MAPPING"};function K_(i,t,e,n,s,r){let o=new Cn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new un;h.setAttribute("position",new Me([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Me([0,2,0,0,2,0],2));let u=new ul({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Mn(h,u),d=new zi(-1,1,1,-1,0,1),g=null,v=null,p=!1,m,_=null,M=[],y=!1;this.setSize=function(E,S){o.setSize(E,S),a!==null&&a.setSize(E,S),c!==null&&c.setSize(E,S);for(let x=0;x<M.length;x++){let w=M[x];w.setSize&&w.setSize(E,S)}},this.setEffects=function(E){M=E,y=M.length>0&&M[0].isRenderPass===!0;let S=o.width,x=o.height;M.length>0&&a===null&&(a=new Cn(S,x,{type:ui,depthBuffer:!1,stencilBuffer:!1}),c=new Cn(S,x,{type:ui,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&M.some(P=>P.needsDepthTexture===!0);w!==(o.depthTexture!==null)&&(w===!0&&l===null&&(l=new Bi(S,x),r===!0&&(l.format=Gi,l.type=Bs)),o.dispose(),o.depthTexture=w?l:null,o.resolveDepthBuffer=w,o.storeMultisampledDepthBuffer=w);for(let P=0;P<M.length;P++){let I=M[P];I.setSize&&I.setSize(S,x),w&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(l)}},this.begin=function(E,S){if(p||E.toneMapping===yi&&M.length===0)return!1;if(_=S,S!==null){let x=S.width,w=S.height;(o.width!==x||o.height!==w)&&this.setSize(x,w)}return y===!1&&E.setRenderTarget(o),m=E.toneMapping,E.toneMapping=yi,!0},this.hasRenderPass=function(){return y},this.end=function(E,S){E.toneMapping=m,p=!0;let x=o,w=a;for(let P=0;P<M.length;P++){let I=M[P];I.enabled!==!1&&(I.render(E,w,x,S),I.needsSwap!==!1&&(x=w,w=w===a?c:a))}if(g!==E.outputColorSpace||v!==E.toneMapping){g=E.outputColorSpace,v=E.toneMapping,u.defines={},ve.getTransfer(g)===Ae&&(u.defines.SRGB_TRANSFER="");let P=J_[v];P&&(u.defines[P]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=x.texture,E.setRenderTarget(_),E.render(f,d),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var mp=new yn,gp=new Bi(1,1),xp=new To(1),_p=new po,vp=new tl,yp=new So,Zd=[],Jd=[],Kd=new Float32Array(16),$d=new Float32Array(9),jd=new Float32Array(4);function Nr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Zd[s];if(r===void 0&&(r=new Float32Array(s),Zd[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function nn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function sn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function vc(i,t){let e=Jd[t];e===void 0&&(e=new Int32Array(t),Jd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function $_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function j_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2fv(this.addr,t),sn(e,t)}}function Q_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(nn(e,t))return;i.uniform3fv(this.addr,t),sn(e,t)}}function tv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4fv(this.addr,t),sn(e,t)}}function ev(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;jd.set(n),i.uniformMatrix2fv(this.addr,!1,jd),sn(e,n)}}function nv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;$d.set(n),i.uniformMatrix3fv(this.addr,!1,$d),sn(e,n)}}function iv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;Kd.set(n),i.uniformMatrix4fv(this.addr,!1,Kd),sn(e,n)}}function sv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function rv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2iv(this.addr,t),sn(e,t)}}function ov(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;i.uniform3iv(this.addr,t),sn(e,t)}}function av(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4iv(this.addr,t),sn(e,t)}}function lv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function cv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2uiv(this.addr,t),sn(e,t)}}function hv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;i.uniform3uiv(this.addr,t),sn(e,t)}}function uv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4uiv(this.addr,t),sn(e,t)}}function yc(i){return i.version===0&&(i.compareFunction=iu,i.needsUpdate=!0),i}function fv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=yc(gp):r=mp,e.setTexture2D(t||r,s)}function dv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||vp,s)}function pv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=yc(xp):r=yp,e.setTextureCube(t||r,s)}function mv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||_p,s)}function gv(i){switch(i){case 5126:return $_;case 35664:return j_;case 35665:return Q_;case 35666:return tv;case 35674:return ev;case 35675:return nv;case 35676:return iv;case 5124:case 35670:return sv;case 35667:case 35671:return rv;case 35668:case 35672:return ov;case 35669:case 35673:return av;case 5125:return lv;case 36294:return cv;case 36295:return hv;case 36296:return uv;case 35678:case 36198:case 36298:case 36306:case 35682:return fv;case 35679:case 36299:case 36307:return dv;case 35680:case 36300:case 36308:case 36293:return pv;case 36289:case 36303:case 36311:case 36292:return mv}}function xv(i,t){i.uniform1fv(this.addr,t)}function _v(i,t){let e=Nr(t,this.size,2);i.uniform2fv(this.addr,e)}function vv(i,t){let e=Nr(t,this.size,3);i.uniform3fv(this.addr,e)}function yv(i,t){let e=Nr(t,this.size,4);i.uniform4fv(this.addr,e)}function Mv(i,t){let e=Nr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function bv(i,t){let e=Nr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Sv(i,t){let e=Nr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function wv(i,t){i.uniform1iv(this.addr,t)}function Tv(i,t){i.uniform2iv(this.addr,t)}function Av(i,t){i.uniform3iv(this.addr,t)}function Ev(i,t){i.uniform4iv(this.addr,t)}function Rv(i,t){i.uniform1uiv(this.addr,t)}function Cv(i,t){i.uniform2uiv(this.addr,t)}function Iv(i,t){i.uniform3uiv(this.addr,t)}function Pv(i,t){i.uniform4uiv(this.addr,t)}function Lv(i,t,e){let n=this.cache,s=t.length,r=vc(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=yc(gp):o=mp;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Dv(i,t,e){let n=this.cache,s=t.length,r=vc(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||vp,r[o])}function Nv(i,t,e){let n=this.cache,s=t.length,r=vc(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=yc(xp):o=yp;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Uv(i,t,e){let n=this.cache,s=t.length,r=vc(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||_p,r[o])}function Fv(i){switch(i){case 5126:return xv;case 35664:return _v;case 35665:return vv;case 35666:return yv;case 35674:return Mv;case 35675:return bv;case 35676:return Sv;case 5124:case 35670:return wv;case 35667:case 35671:return Tv;case 35668:case 35672:return Av;case 35669:case 35673:return Ev;case 5125:return Rv;case 36294:return Cv;case 36295:return Iv;case 36296:return Pv;case 35678:case 36198:case 36298:case 36306:case 35682:return Lv;case 35679:case 36299:case 36307:return Dv;case 35680:case 36300:case 36308:case 36293:return Nv;case 36289:case 36303:case 36311:case 36292:return Uv}}var xu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=gv(e.type)}},_u=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Fv(e.type)}},vu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},mu=/(\w+)(\])?(\[|\.)?/g;function Qd(i,t){i.seq.push(t),i.map[t.id]=t}function Ov(i,t,e){let n=i.name,s=n.length;for(mu.lastIndex=0;;){let r=mu.exec(n),o=mu.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Qd(e,l===void 0?new xu(a,i,t):new _u(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new vu(a),Qd(e,u)),e=u}}}var Dr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);Ov(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function tp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Bv=37297,zv=0;function kv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var ep=new ne;function Gv(i){ve._getMatrix(ep,ve.workingColorSpace,i);let t=`mat3( ${ep.elements.map(e=>e.toFixed(4))} )`;switch(ve.getTransfer(i)){case uo:return[t,"LinearTransferOETF"];case Ae:return[t,"sRGBTransferOETF"];default:return Jt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function np(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+kv(i.getShaderSource(t),a)}else return r}function Vv(i,t){let e=Gv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Hv={[Gh]:"Linear",[Vh]:"Reinhard",[Hh]:"Cineon",[Wh]:"ACESFilmic",[qh]:"AgX",[Yh]:"Neutral",[Xh]:"Custom"};function Wv(i,t){let e=Hv[t];return e===void 0?(Jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var gc=new O;function Xv(){ve.getLuminanceCoefficients(gc);let i=gc.x.toFixed(4),t=gc.y.toFixed(4),e=gc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(jo).join(`
`)}function Yv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Zv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function jo(i){return i!==""}function ip(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function sp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Jv=/^[ \t]*#include +<([\w\d./]+)>/gm;function yu(i){return i.replace(Jv,Kv)}function Kv(i,t){let e=he[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return yu(e)}var $v=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rp(i){return i.replace($v,jv)}function jv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function op(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Qv={[Ho]:"SHADOWMAP_TYPE_PCF",[Cr]:"SHADOWMAP_TYPE_VSM"};function ty(i){return Qv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ey={[Pr]:"ENVMAP_MODE_REFRACTION"};function ny(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":ey[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var iy={[Tl]:"ENVMAP_BLENDING_MULTIPLY",[Md]:"ENVMAP_BLENDING_MIX",[bd]:"ENVMAP_BLENDING_ADD"};function sy(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":iy[i.combine]||"ENVMAP_BLENDING_NONE"}function ry(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=ty(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=ny(e),u=sy(e),f=qv(e),d=Yv(r),g=s.createProgram(),v,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(jo).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(jo).join(`
`),p.length>0&&(p+=`
`)):(v=[op(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(jo).join(`
`),p=[op(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==yi?"#define TONE_MAPPING":"",e.toneMapping!==yi?he.tonemapping_pars_fragment:"",e.toneMapping!==yi?Wv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,Vv("linearToOutputTexel",e.outputColorSpace),Xv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(jo).join(`
`)),o=yu(o),o=ip(o,e),o=sp(o,e),a=yu(a),a=ip(a,e),a=sp(a,e),o=rp(o),a=rp(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",e.glslVersion===ru?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ru?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=m+v+o,M=m+p+a,y=tp(s,s.VERTEX_SHADER,_),E=tp(s,s.FRAGMENT_SHADER,M);s.attachShader(g,y),s.attachShader(g,E),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function S(I){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(g)||"",k=s.getShaderInfoLog(y)||"",Y=s.getShaderInfoLog(E)||"",C=D.trim(),B=k.trim(),K=Y.trim(),H=!0,at=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,y,E);else{let Z=np(s,y,"vertex"),et=np(s,E,"fragment");Kt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+C+`
`+Z+`
`+et)}else C!==""?Jt("WebGLProgram: Program Info Log:",C):(B===""||K==="")&&(at=!1);at&&(I.diagnostics={runnable:H,programLog:C,vertexShader:{log:B,prefix:v},fragmentShader:{log:K,prefix:p}})}s.deleteShader(y),s.deleteShader(E),x=new Dr(s,g),w=Zv(s,g)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(g,Bv)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=zv++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=E,this}var oy=0,Mu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new bu(t),e.set(t,n)),n}},bu=class{constructor(t){this.id=oy++,this.code=t,this.usedTimes=0}};function ay(i){return i===hs||i===Jo||i===Ko}function ly(i,t,e,n,s,r){let o=new mo,a=new Mu,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return c.add(x),x===0?"uv":`uv${x}`}function g(x,w,P,I,D,k){let Y=I.fog,C=D.geometry,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?I.environment:null,K=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,H=t.get(x.envMap||B,K),at=f[x.type],Z=n.precision;x.precision!==null&&(Z=n.getMaxPrecision(x.precision),Z!==x.precision&&Jt("WebGLProgram.getParameters:",x.precision,"not supported, using",Z,"instead."));let et=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,it=et!==void 0?et.length:0,At=0;C.morphAttributes.position!==void 0&&(At=1),C.morphAttributes.normal!==void 0&&(At=2),C.morphAttributes.color!==void 0&&(At=3);let Gt,A,F,z;if(at){let Et=bi[at];Gt=Et.vertexShader,A=Et.fragmentShader}else{Gt=x.vertexShader,A=x.fragmentShader;let Et=a.getVertexShaderStage(x),Ce=a.getFragmentShaderStage(x);a.update(x,Et,Ce),F=Et.id,z=Ce.id}let q=i.getRenderTarget(),J=i.state.buffers.depth.getReversed(),ct=D.isInstancedMesh===!0,Dt=D.isBatchedMesh===!0,Nt=!!x.map,Lt=!!x.matcap,Xt=!!H,rt=Xt&&H.isPMREMTexture===!0,mt=!!x.aoMap,gt=!!x.lightMap,Pt=!!x.bumpMap&&x.wireframe===!1,bt=!!x.normalMap,se=!!x.displacementMap,kt=!!x.emissiveMap,pe=!!x.metalnessMap,ge=!!x.roughnessMap,Se=x.anisotropy>0,U=x.clearcoat>0,Je=x.diffuseRoughness>0,fe=x.dispersion>0,Pe=x.retroreflectivity>0,St=x.iridescence>0,He=x.sheen>0,Yt=x.transmission>0,jt=Se&&!!x.anisotropyMap,R=U&&!!x.clearcoatMap,b=U&&!!x.clearcoatNormalMap,W=U&&!!x.clearcoatRoughnessMap,ht=Je&&!!x.diffuseRoughnessMap,ot=St&&!!x.iridescenceMap,xt=St&&!!x.iridescenceThicknessMap,wt=He&&!!x.sheenColorMap,Q=He&&!!x.sheenRoughnessMap,tt=!!x.specularMap,vt=!!x.specularColorMap,L=!!x.specularIntensityMap,nt=Yt&&!!x.transmissionMap,j=Yt&&!!x.thicknessMap,yt=!!x.gradientMap,ft=!!x.alphaMap,_t=x.alphaTest>0,Vt=!!x.alphaHash,ce=!!x.extensions,ut=yi;x.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(ut=i.toneMapping);let qt=rt?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,le={shaderID:at,shaderType:x.type,shaderName:x.name,vertexShader:Gt,fragmentShader:A,defines:x.defines,customVertexShaderID:F,customFragmentShaderID:z,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:Z,batching:Dt,batchingColor:Dt&&D._colorsTexture!==null,instancing:ct,instancingColor:ct&&D.instanceColor!==null,instancingMorph:ct&&D.morphTexture!==null,outputColorSpace:q===null?i.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:ve.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Nt,matcap:Lt,envMap:Xt,envMapMode:Xt&&H.mapping,envMapPMREM:rt,envMapMaxLod:rt?qt.length-1:null,envMapSize:rt?qt[0].width:null,aoMap:mt,lightMap:gt,bumpMap:Pt,normalMap:bt,displacementMap:se,emissiveMap:kt,normalMapObjectSpace:bt&&x.normalMapType===wd,normalMapTangentSpace:bt&&x.normalMapType===dc,packedNormalMap:bt&&x.normalMapType===dc&&ay(x.normalMap.format),metalnessMap:pe,roughnessMap:ge,anisotropy:Se,anisotropyMap:jt,clearcoat:U,clearcoatMap:R,clearcoatNormalMap:b,clearcoatRoughnessMap:W,diffuseRoughness:Je,diffuseRoughnessMap:ht,dispersion:fe,retroreflection:Pe,iridescence:St,iridescenceMap:ot,iridescenceThicknessMap:xt,sheen:He,sheenColorMap:wt,sheenRoughnessMap:Q,specularMap:tt,specularColorMap:vt,specularIntensityMap:L,transmission:Yt,transmissionMap:nt,thicknessMap:j,gradientMap:yt,opaque:x.transparent===!1&&x.blending===Ir&&x.alphaToCoverage===!1,alphaMap:ft,alphaTest:_t,alphaHash:Vt,combine:x.combine,mapUv:Nt&&d(x.map.channel),aoMapUv:mt&&d(x.aoMap.channel),lightMapUv:gt&&d(x.lightMap.channel),bumpMapUv:Pt&&d(x.bumpMap.channel),normalMapUv:bt&&d(x.normalMap.channel),displacementMapUv:se&&d(x.displacementMap.channel),emissiveMapUv:kt&&d(x.emissiveMap.channel),metalnessMapUv:pe&&d(x.metalnessMap.channel),roughnessMapUv:ge&&d(x.roughnessMap.channel),anisotropyMapUv:jt&&d(x.anisotropyMap.channel),clearcoatMapUv:R&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:b&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ht&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:ot&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:Q&&d(x.sheenRoughnessMap.channel),specularMapUv:tt&&d(x.specularMap.channel),specularColorMapUv:vt&&d(x.specularColorMap.channel),specularIntensityMapUv:L&&d(x.specularIntensityMap.channel),transmissionMapUv:nt&&d(x.transmissionMap.channel),thicknessMapUv:j&&d(x.thicknessMap.channel),alphaMapUv:ft&&d(x.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(bt||Se),vertexNormals:!!C.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!C.attributes.uv&&(Nt||ft),fog:!!Y,useFog:x.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||C.attributes.normal===void 0&&bt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:J,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:At,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:k.filter(Et=>Et.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:ut,decodeVideoTexture:Nt&&x.map.isVideoTexture===!0&&ve.getTransfer(x.map.colorSpace)===Ae,decodeVideoTextureEmissive:kt&&x.emissiveMap.isVideoTexture===!0&&ve.getTransfer(x.emissiveMap.colorSpace)===Ae,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Xn,flipSided:x.side===In,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ce&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ce&&x.extensions.multiDraw===!0||Dt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return le.vertexUv1s=c.has(1),le.vertexUv2s=c.has(2),le.vertexUv3s=c.has(3),c.clear(),le}function v(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)w.push(P),w.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(p(w,x),m(w,x),w.push(i.outputColorSpace)),w.push(x.customProgramCacheKey),w.join()}function p(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbes),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function m(x,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function _(x){let w=f[x.type],P;if(w){let I=bi[w];P=Gd.clone(I.uniforms)}else P=x.uniforms;return P}function M(x,w){let P=h.get(w);return P!==void 0?++P.usedTimes:(P=new ry(i,w,x,s),l.push(P),h.set(w,P)),P}function y(x){if(--x.usedTimes===0){let w=l.indexOf(x);l[w]=l[l.length-1],l.pop(),h.delete(x.cacheKey),x.destroy()}}function E(x){a.remove(x)}function S(){a.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:_,acquireProgram:M,releaseProgram:y,releaseShaderCache:E,programs:l,dispose:S}}function cy(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function hy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function ap(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function lp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,g,v,p,m){let _=i[t];return _===void 0?(_={id:f.id,object:f,geometry:d,material:g,materialVariant:o(f),groupOrder:v,renderOrder:f.renderOrder,z:p,group:m},i[t]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=g,_.materialVariant=o(f),_.groupOrder=v,_.renderOrder=f.renderOrder,_.z=p,_.group=m),t++,_}function c(f,d,g,v,p,m,_){_.reversedDepth===!0&&(p=-p);let M=a(f,d,g,v,p,m);g.transmission>0?n.push(M):g.transparent===!0?s.push(M):e.push(M)}function l(f,d,g,v,p,m){let _=a(f,d,g,v,p,m);g.transmission>0?n.unshift(_):g.transparent===!0?s.unshift(_):e.unshift(_)}function h(f,d){e.length>1&&e.sort(f||hy),n.length>1&&n.sort(d||ap),s.length>1&&s.sort(d||ap)}function u(){for(let f=t,d=i.length;f<d;f++){let g=i[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function uy(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new lp,i.set(n,[o])):s>=r.length?(o=new lp,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function fy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new O,color:new Qt};break;case"SpotLight":e={position:new O,direction:new O,color:new Qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Qt,groundColor:new Qt};break;case"RectAreaLight":e={color:new Qt,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function dy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var py=0;function my(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function gy(i){let t=new fy,e=dy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new O);let s=new O,r=new Ie,o=new Ie;function a(l){let h=0,u=0,f=0;for(let k=0;k<9;k++)n.probe[k].set(0,0,0);let d=0,g=0,v=0,p=0,m=0,_=0,M=0,y=0,E=0,S=0,x=0,w=0,P=0,I=0;l.sort(my);for(let k=0,Y=l.length;k<Y;k++){let C=l[k],B=C.color,K=C.intensity,H=C.distance,at=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===hs?at=C.shadow.map.texture:at=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=B.r*K,u+=B.g*K,f+=B.b*K;else if(C.isLightProbe){for(let Z=0;Z<9;Z++)n.probe[Z].addScaledVector(C.sh.coefficients[Z],K);I++}else if(C.isSunLight){let Z=t.get(C);if(Z.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let et=C.shadow,it=e.get(C);it.shadowIntensity=et.intensity,it.shadowBias=et.bias,it.shadowNormalBias=et.normalBias,it.shadowRadius=et.radius,it.shadowMapSize.copy(et.mapSize).multiply(et.getFrameExtents()),n.sunShadow[g]=it,n.sunShadowMap[g]=at;let At=et.getViewportCount();for(let Gt=0;Gt<At;Gt++)n.sunShadowMatrix[v+Gt]=et.getMatrix(Gt),n.sunShadowCascade[v+Gt]=et._cascadeData[Gt];v+=At,g++}n.sun[d]=Z,d++}else if(C.isDirectionalLight){let Z=t.get(C);if(Z.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let et=C.shadow,it=e.get(C);it.shadowIntensity=et.intensity,it.shadowBias=et.bias,it.shadowNormalBias=et.normalBias,it.shadowRadius=et.radius,it.shadowMapSize=et.mapSize,n.directionalShadow[p]=it,n.directionalShadowMap[p]=at,n.directionalShadowMatrix[p]=C.shadow.matrix,E++}n.directional[p]=Z,p++}else if(C.isSpotLight){let Z=t.get(C);Z.position.setFromMatrixPosition(C.matrixWorld),Z.color.copy(B).multiplyScalar(K),Z.distance=H,Z.coneCos=Math.cos(C.angle),Z.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),Z.decay=C.decay,n.spot[_]=Z;let et=C.shadow;if(C.map&&(n.spotLightMap[w]=C.map,w++,et.updateMatrices(C),C.castShadow&&P++),n.spotLightMatrix[_]=et.matrix,C.castShadow){let it=e.get(C);it.shadowIntensity=et.intensity,it.shadowBias=et.bias,it.shadowNormalBias=et.normalBias,it.shadowRadius=et.radius,it.shadowMapSize=et.mapSize,n.spotShadow[_]=it,n.spotShadowMap[_]=at,x++}_++}else if(C.isRectAreaLight){let Z=t.get(C);Z.color.copy(B).multiplyScalar(K),Z.halfWidth.set(C.width*.5,0,0),Z.halfHeight.set(0,C.height*.5,0),n.rectArea[M]=Z,M++}else if(C.isPointLight){let Z=t.get(C);if(Z.color.copy(C.color).multiplyScalar(C.intensity),Z.distance=C.distance,Z.decay=C.decay,C.castShadow){let et=C.shadow,it=e.get(C);it.shadowIntensity=et.intensity,it.shadowBias=et.bias,it.shadowNormalBias=et.normalBias,it.shadowRadius=et.radius,it.shadowMapSize=et.mapSize,it.shadowCameraNear=et.camera.near,it.shadowCameraFar=et.camera.far,n.pointShadow[m]=it,n.pointShadowMap[m]=at,n.pointShadowMatrix[m]=C.shadow.matrix,S++}n.point[m]=Z,m++}else if(C.isHemisphereLight){let Z=t.get(C);Z.skyColor.copy(C.color).multiplyScalar(K),Z.groundColor.copy(C.groundColor).multiplyScalar(K),n.hemi[y]=Z,y++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Rt.LTC_FLOAT_1,n.rectAreaLTC2=Rt.LTC_FLOAT_2):(n.rectAreaLTC1=Rt.LTC_HALF_1,n.rectAreaLTC2=Rt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let D=n.hash;(D.sunLength!==d||D.directionalLength!==p||D.pointLength!==m||D.spotLength!==_||D.rectAreaLength!==M||D.hemiLength!==y||D.numSunShadows!==g||D.numDirectionalShadows!==E||D.numPointShadows!==S||D.numSpotShadows!==x||D.numSpotMaps!==w||D.numLightProbes!==I)&&(n.sun.length=d,n.directional.length=p,n.spot.length=_,n.rectArea.length=M,n.point.length=m,n.hemi.length=y,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+w-P,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=I,D.sunLength=d,D.directionalLength=p,D.pointLength=m,D.spotLength=_,D.rectAreaLength=M,D.hemiLength=y,D.numSunShadows=g,D.numDirectionalShadows=E,D.numPointShadows=S,D.numSpotShadows=x,D.numSpotMaps=w,D.numLightProbes=I,n.version=py++)}function c(l,h){let u=0,f=0,d=0,g=0,v=0,p=0,m=h.matrixWorldInverse;for(let _=0,M=l.length;_<M;_++){let y=l[_];if(y.isSunLight){let E=n.sun[u];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(m),u++}else if(y.isDirectionalLight){let E=n.directional[f];E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),f++}else if(y.isSpotLight){let E=n.spot[g];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),g++}else if(y.isRectAreaLight){let E=n.rectArea[v];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),v++}else if(y.isPointLight){let E=n.point[d];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let E=n.hemi[p];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(m),p++}}}return{setup:a,setupView:c,state:n}}function cp(i){let t=new gy(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function c(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function l(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function xy(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new cp(i),t.set(s,[a])):r>=o.length?(a=new cp(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var _y=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vy=`uniform sampler2D shadow_pass;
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
}`,yy=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],My=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],hp=new Ie,$o=new O,gu=new O;function by(i,t,e){let n=new ss,s=new dt,r=new dt,o=new Oe,a=new fl,c=new dl,l={},h=e.maxTextureSize,u={[cs]:In,[In]:cs,[Xn]:Xn},f=new On({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:_y,fragmentShader:vy}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new un;g.setAttribute("position",new jn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Mn(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ho;let m=this.type;this.render=function(S,x,w){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===nd&&(Jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ho);let P=i.getRenderTarget(),I=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),k=i.state;k.setBlending(Ns),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let Y=m!==this.type;Y&&x.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(B=>B.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,B=S.length;C<B;C++){let K=S[C],H=K.shadow;if(H===void 0){Jt("WebGLShadowMap:",K,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let at=H.getFrameExtents();s.multiply(at),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/at.x),s.x=r.x*at.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/at.y),s.y=r.y*at.y,H.mapSize.y=r.y));let Z=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=Z,H.map===null||Y===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Cr){if(K.isPointLight){Jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Cn(s.x,s.y,{format:hs,type:ui,minFilter:Rn,magFilter:Rn,generateMipmaps:!1}),H.map.texture.name=K.name+".shadowMap",H.map.depthTexture=new Bi(s.x,s.y,Qn),H.map.depthTexture.name=K.name+".shadowMapDepth",H.map.depthTexture.format=Ni,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Ue,H.map.depthTexture.magFilter=Ue}else K.isPointLight?(H.map=new Qo(s.x),H.map.depthTexture=new To(s.x,hi)):(H.map=new Cn(s.x,s.y),H.map.depthTexture=new Bi(s.x,s.y,hi)),H.map.depthTexture.name=K.name+".shadowMap",H.map.depthTexture.format=Ni,this.type===Ho?(H.map.depthTexture.compareFunction=Z?nu:eu,H.map.depthTexture.minFilter=Rn,H.map.depthTexture.magFilter=Rn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Ue,H.map.depthTexture.magFilter=Ue);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let et=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();K.isPointLight!==!0&&H.updateMatrices(K,w);let it=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:w.layers;for(let At=0;At<et;At++){let Gt=H.getCamera(At);if(K.isPointLight){let A=H.camera,F=H.matrix,z=K.distance||A.far;z!==A.far&&(A.far=z,A.updateProjectionMatrix()),$o.setFromMatrixPosition(K.matrixWorld),A.position.copy($o),gu.copy(A.position),gu.add(yy[At]),A.up.copy(My[At]),A.lookAt(gu),A.updateMatrixWorld(),F.makeTranslation(-$o.x,-$o.y,-$o.z),hp.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse),H._frustum.setFromProjectionMatrix(hp,A.coordinateSystem,A.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,At),i.clear();else{At===0&&(i.setRenderTarget(H.map),i.clear());let A=H.getViewport(At);o.set(r.x*A.x,r.y*A.y,r.x*A.z,r.y*A.w),k.viewport(o)}n=H.getFrustum(At),y(x,w,Gt,K,it,this.type)}H.isPointLightShadow!==!0&&this.type===Cr&&_(H,w),H.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(P,I,D)};function _(S,x){let w=t.update(v);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new Cn(s.x,s.y,{format:hs,type:ui}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(x,null,w,f,v,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(x,null,w,d,v,null)}function M(S,x,w,P){let I=null,D=w.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(D!==void 0)I=D;else if(I=w.isPointLight===!0?c:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let k=I.uuid,Y=x.uuid,C=l[k];C===void 0&&(C={},l[k]=C);let B=C[Y];B===void 0&&(B=I.clone(),C[Y]=B,x.addEventListener("dispose",E)),I=B}if(I.visible=x.visible,I.wireframe=x.wireframe,P===Cr?I.side=x.shadowSide!==null?x.shadowSide:x.side:I.side=x.shadowSide!==null?x.shadowSide:u[x.side],I.alphaMap=x.alphaMap,I.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,I.map=x.map,I.clipShadows=x.clipShadows,I.clippingPlanes=x.clippingPlanes,I.clipIntersection=x.clipIntersection,I.displacementMap=x.displacementMap,I.displacementScale=x.displacementScale,I.displacementBias=x.displacementBias,I.wireframeLinewidth=x.wireframeLinewidth,I.linewidth=x.linewidth,w.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let k=i.properties.get(I);k.light=w}return I}function y(S,x,w,P,I,D){if(S.visible===!1)return;if(S.layers.test(I)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&D===Cr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,S.matrixWorld);let C=t.update(S),B=S.material;if(Array.isArray(B)){let K=C.groups;for(let H=0,at=K.length;H<at;H++){let Z=K[H],et=B[Z.materialIndex];if(et&&et.visible){let it=M(S,et,P,D);S.onBeforeShadow(i,S,x,w,C,it,Z),i.renderBufferDirect(w,null,C,it,S,Z),S.onAfterShadow(i,S,x,w,C,it,Z)}}}else if(B.visible){let K=M(S,B,P,D);S.onBeforeShadow(i,S,x,w,C,K,null),i.renderBufferDirect(w,null,C,K,S,null),S.onAfterShadow(i,S,x,w,C,K,null)}}let Y=S.children;for(let C=0,B=Y.length;C<B;C++)y(Y[C],x,w,P,I,D)}function E(S){S.target.removeEventListener("dispose",E);for(let w in l){let P=l[w],I=S.target.uuid;I in P&&(P[I].dispose(),delete P[I])}}}function Sy(i,t){function e(){let L=!1,nt=new Oe,j=null,yt=new Oe(0,0,0,0);return{setMask:function(ft){j!==ft&&!L&&(i.colorMask(ft,ft,ft,ft),j=ft)},setLocked:function(ft){L=ft},setClear:function(ft,_t,Vt,ce,ut){ut===!0&&(ft*=ce,_t*=ce,Vt*=ce),nt.set(ft,_t,Vt,ce),yt.equals(nt)===!1&&(i.clearColor(ft,_t,Vt,ce),yt.copy(nt))},reset:function(){L=!1,j=null,yt.set(-1,0,0,0)}}}function n(){let L=!1,nt=!1,j=null,yt=null,ft=null;return{setReversed:function(_t){if(nt!==_t){let Vt=t.get("EXT_clip_control");_t?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),nt=_t;let ce=ft;ft=null,this.setClear(ce)}},getReversed:function(){return nt},setTest:function(_t){_t?J(i.DEPTH_TEST):ct(i.DEPTH_TEST)},setMask:function(_t){j!==_t&&!L&&(i.depthMask(_t),j=_t)},setFunc:function(_t){if(nt&&(_t=Nd[_t]),yt!==_t){switch(_t){case Ha:i.depthFunc(i.NEVER);break;case Wa:i.depthFunc(i.ALWAYS);break;case Xa:i.depthFunc(i.LESS);break;case pr:i.depthFunc(i.LEQUAL);break;case qa:i.depthFunc(i.EQUAL);break;case Ya:i.depthFunc(i.GEQUAL);break;case Za:i.depthFunc(i.GREATER);break;case Ja:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}yt=_t}},setLocked:function(_t){L=_t},setClear:function(_t){ft!==_t&&(ft=_t,nt&&(_t=1-_t),i.clearDepth(_t))},reset:function(){L=!1,j=null,yt=null,ft=null,nt=!1}}}function s(){let L=!1,nt=null,j=null,yt=null,ft=null,_t=null,Vt=null,ce=null,ut=null;return{setTest:function(qt){L||(qt?J(i.STENCIL_TEST):ct(i.STENCIL_TEST))},setMask:function(qt){nt!==qt&&!L&&(i.stencilMask(qt),nt=qt)},setFunc:function(qt,le,Et){(j!==qt||yt!==le||ft!==Et)&&(i.stencilFunc(qt,le,Et),j=qt,yt=le,ft=Et)},setOp:function(qt,le,Et){(_t!==qt||Vt!==le||ce!==Et)&&(i.stencilOp(qt,le,Et),_t=qt,Vt=le,ce=Et)},setLocked:function(qt){L=qt},setClear:function(qt){ut!==qt&&(i.clearStencil(qt),ut=qt)},reset:function(){L=!1,nt=null,j=null,yt=null,ft=null,_t=null,Vt=null,ce=null,ut=null}}}let r=new e,o=new n,a=new s,c={},l=new WeakMap,h={},u={},f={},d=new WeakMap,g=[],v=null,p=!1,m=null,_=null,M=null,y=null,E=null,S=null,x=null,w=new Qt(0,0,0),P=0,I=!1,D=null,k=null,Y=null,C=null,B=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,at=0,Z=i.getParameter(i.VERSION);Z.indexOf("WebGL")!==-1?(at=parseFloat(/^WebGL (\d)/.exec(Z)[1]),H=at>=1):Z.indexOf("OpenGL ES")!==-1&&(at=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),H=at>=2);let et=null,it={},At=i.getParameter(i.SCISSOR_BOX),Gt=i.getParameter(i.VIEWPORT),A=new Oe().fromArray(At),F=new Oe().fromArray(Gt);function z(L,nt,j,yt){let ft=new Uint8Array(4),_t=i.createTexture();i.bindTexture(L,_t),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Vt=0;Vt<j;Vt++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(nt,0,i.RGBA,1,1,yt,0,i.RGBA,i.UNSIGNED_BYTE,ft):i.texImage2D(nt+Vt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ft);return _t}let q={};q[i.TEXTURE_2D]=z(i.TEXTURE_2D,i.TEXTURE_2D,1),q[i.TEXTURE_CUBE_MAP]=z(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[i.TEXTURE_2D_ARRAY]=z(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),q[i.TEXTURE_3D]=z(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(i.DEPTH_TEST),o.setFunc(pr),Pt(!1),bt(Uh),J(i.CULL_FACE),mt(Ns);function J(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function ct(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function Dt(L,nt){return f[L]!==nt?(i.bindFramebuffer(L,nt),f[L]=nt,L===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=nt),L===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=nt),!0):!1}function Nt(L,nt){let j=g,yt=!1;if(L){j=d.get(nt),j===void 0&&(j=[],d.set(nt,j));let ft=L.textures;if(j.length!==ft.length||j[0]!==i.COLOR_ATTACHMENT0){for(let _t=0,Vt=ft.length;_t<Vt;_t++)j[_t]=i.COLOR_ATTACHMENT0+_t;j.length=ft.length,yt=!0}}else j[0]!==i.BACK&&(j[0]=i.BACK,yt=!0);yt&&i.drawBuffers(j)}function Lt(L){return v!==L?(i.useProgram(L),v=L,!0):!1}let Xt={[Fs]:i.FUNC_ADD,[sd]:i.FUNC_SUBTRACT,[rd]:i.FUNC_REVERSE_SUBTRACT};Xt[od]=i.MIN,Xt[ad]=i.MAX;let rt={[ld]:i.ZERO,[cd]:i.ONE,[hd]:i.SRC_COLOR,[zh]:i.SRC_ALPHA,[gd]:i.SRC_ALPHA_SATURATE,[pd]:i.DST_COLOR,[fd]:i.DST_ALPHA,[ud]:i.ONE_MINUS_SRC_COLOR,[kh]:i.ONE_MINUS_SRC_ALPHA,[md]:i.ONE_MINUS_DST_COLOR,[dd]:i.ONE_MINUS_DST_ALPHA,[xd]:i.CONSTANT_COLOR,[_d]:i.ONE_MINUS_CONSTANT_COLOR,[vd]:i.CONSTANT_ALPHA,[yd]:i.ONE_MINUS_CONSTANT_ALPHA};function mt(L,nt,j,yt,ft,_t,Vt,ce,ut,qt){if(L===Ns){p===!0&&(ct(i.BLEND),p=!1);return}if(p===!1&&(J(i.BLEND),p=!0),L!==id){if(L!==m||qt!==I){if((_!==Fs||E!==Fs)&&(i.blendEquation(i.FUNC_ADD),_=Fs,E=Fs),qt)switch(L){case Ir:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Us:i.blendFunc(i.ONE,i.ONE);break;case Oh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Bh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Kt("WebGLState: Invalid blending: ",L);break}else switch(L){case Ir:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Us:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Oh:Kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bh:Kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Kt("WebGLState: Invalid blending: ",L);break}M=null,y=null,S=null,x=null,w.set(0,0,0),P=0,m=L,I=qt}return}ft=ft||nt,_t=_t||j,Vt=Vt||yt,(nt!==_||ft!==E)&&(i.blendEquationSeparate(Xt[nt],Xt[ft]),_=nt,E=ft),(j!==M||yt!==y||_t!==S||Vt!==x)&&(i.blendFuncSeparate(rt[j],rt[yt],rt[_t],rt[Vt]),M=j,y=yt,S=_t,x=Vt),(ce.equals(w)===!1||ut!==P)&&(i.blendColor(ce.r,ce.g,ce.b,ut),w.copy(ce),P=ut),m=L,I=!1}function gt(L,nt){L.side===Xn?ct(i.CULL_FACE):J(i.CULL_FACE);let j=L.side===In;nt&&(j=!j),Pt(j),L.blending===Ir&&L.transparent===!1?mt(Ns):mt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let yt=L.stencilWrite;a.setTest(yt),yt&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),kt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):ct(i.SAMPLE_ALPHA_TO_COVERAGE)}function Pt(L){D!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),D=L)}function bt(L){L!==td?(J(i.CULL_FACE),L!==k&&(L===Uh?i.cullFace(i.BACK):L===ed?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ct(i.CULL_FACE),k=L}function se(L){L!==Y&&(H&&i.lineWidth(L),Y=L)}function kt(L,nt,j){L?(J(i.POLYGON_OFFSET_FILL),(C!==nt||B!==j)&&(C=nt,B=j,o.getReversed()&&(nt=-nt,j=-j),i.polygonOffset(nt,j))):ct(i.POLYGON_OFFSET_FILL)}function pe(L){L?J(i.SCISSOR_TEST):ct(i.SCISSOR_TEST)}function ge(L){L===void 0&&(L=i.TEXTURE0+K-1),et!==L&&(i.activeTexture(L),et=L)}function Se(L,nt,j){j===void 0&&(et===null?j=i.TEXTURE0+K-1:j=et);let yt=it[j];yt===void 0&&(yt={type:void 0,texture:void 0},it[j]=yt),(yt.type!==L||yt.texture!==nt)&&(et!==j&&(i.activeTexture(j),et=j),i.bindTexture(L,nt||q[L]),yt.type=L,yt.texture=nt)}function U(){let L=it[et];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Je(){try{i.compressedTexImage2D(...arguments)}catch(L){Kt("WebGLState:",L)}}function fe(){try{i.compressedTexImage3D(...arguments)}catch(L){Kt("WebGLState:",L)}}function Pe(){try{i.texSubImage2D(...arguments)}catch(L){Kt("WebGLState:",L)}}function St(){try{i.texSubImage3D(...arguments)}catch(L){Kt("WebGLState:",L)}}function He(){try{i.compressedTexSubImage2D(...arguments)}catch(L){Kt("WebGLState:",L)}}function Yt(){try{i.compressedTexSubImage3D(...arguments)}catch(L){Kt("WebGLState:",L)}}function jt(){try{i.texStorage2D(...arguments)}catch(L){Kt("WebGLState:",L)}}function R(){try{i.texStorage3D(...arguments)}catch(L){Kt("WebGLState:",L)}}function b(){try{i.texImage2D(...arguments)}catch(L){Kt("WebGLState:",L)}}function W(){try{i.texImage3D(...arguments)}catch(L){Kt("WebGLState:",L)}}function ht(L){return u[L]!==void 0?u[L]:i.getParameter(L)}function ot(L,nt){u[L]!==nt&&(i.pixelStorei(L,nt),u[L]=nt)}function xt(L){A.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),A.copy(L))}function wt(L){F.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),F.copy(L))}function Q(L,nt){let j=l.get(nt);j===void 0&&(j=new WeakMap,l.set(nt,j));let yt=j.get(L);yt===void 0&&(yt=i.getUniformBlockIndex(nt,L.name),i.uniformBlockBinding(nt,yt,yt),j.set(L,yt))}function tt(L,nt,j){let ft=l.get(nt).get(L);c[ft]!==j&&(i.bindBufferBase(i.UNIFORM_BUFFER,ft,j),c[ft]=j)}function vt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},et=null,it={},f={},c={},d=new WeakMap,g=[],v=null,p=!1,m=null,_=null,M=null,y=null,E=null,S=null,x=null,w=new Qt(0,0,0),P=0,I=!1,D=null,k=null,Y=null,C=null,B=null,A.set(0,0,i.canvas.width,i.canvas.height),F.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:J,disable:ct,bindFramebuffer:Dt,drawBuffers:Nt,useProgram:Lt,setBlending:mt,setMaterial:gt,setFlipSided:Pt,setCullFace:bt,setLineWidth:se,setPolygonOffset:kt,setScissorTest:pe,activeTexture:ge,bindTexture:Se,unbindTexture:U,compressedTexImage2D:Je,compressedTexImage3D:fe,texImage2D:b,texImage3D:W,pixelStorei:ot,getParameter:ht,updateUBOMapping:Q,uniformBlockBinding:tt,texStorage2D:jt,texStorage3D:R,texSubImage2D:Pe,texSubImage3D:St,compressedTexSubImage2D:He,compressedTexSubImage3D:Yt,scissor:xt,viewport:wt,reset:vt}}function wy(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new dt,h=new WeakMap,u=new Set,f,d=new WeakMap,g=new Set,v=new FinalizationRegistry(R=>g.delete(R)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,b){return p?new OffscreenCanvas(R,b):xr("canvas")}function _(R,b,W){let ht=1,ot=jt(R);if((ot.width>W||ot.height>W)&&(ht=W/Math.max(ot.width,ot.height)),ht<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let xt=Math.floor(ht*ot.width),wt=Math.floor(ht*ot.height);f===void 0&&(f=m(xt,wt));let Q=b?m(xt,wt):f;return Q.width=xt,Q.height=wt,Q.getContext("2d").drawImage(R,0,0,xt,wt),Jt("WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+xt+"x"+wt+")."),Q}else return"data"in R&&Jt("WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),R;return R}function M(R){return R.generateMipmaps}function y(R){i.generateMipmap(R)}function E(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(R,b,W,ht,ot,xt=!1){if(R!==null){if(i[R]!==void 0)return i[R];Jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let wt;ht&&(wt=t.get("EXT_texture_norm16"),wt||Jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=b;if(b===i.RED&&(W===i.FLOAT&&(Q=i.R32F),W===i.HALF_FLOAT&&(Q=i.R16F),W===i.UNSIGNED_BYTE&&(Q=i.R8),W===i.UNSIGNED_SHORT&&wt&&(Q=wt.R16_EXT),W===i.SHORT&&wt&&(Q=wt.R16_SNORM_EXT)),b===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.R8UI),W===i.UNSIGNED_SHORT&&(Q=i.R16UI),W===i.UNSIGNED_INT&&(Q=i.R32UI),W===i.BYTE&&(Q=i.R8I),W===i.SHORT&&(Q=i.R16I),W===i.INT&&(Q=i.R32I)),b===i.RG&&(W===i.FLOAT&&(Q=i.RG32F),W===i.HALF_FLOAT&&(Q=i.RG16F),W===i.UNSIGNED_BYTE&&(Q=i.RG8),W===i.UNSIGNED_SHORT&&wt&&(Q=wt.RG16_EXT),W===i.SHORT&&wt&&(Q=wt.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.RG8UI),W===i.UNSIGNED_SHORT&&(Q=i.RG16UI),W===i.UNSIGNED_INT&&(Q=i.RG32UI),W===i.BYTE&&(Q=i.RG8I),W===i.SHORT&&(Q=i.RG16I),W===i.INT&&(Q=i.RG32I)),b===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),W===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),W===i.UNSIGNED_INT&&(Q=i.RGB32UI),W===i.BYTE&&(Q=i.RGB8I),W===i.SHORT&&(Q=i.RGB16I),W===i.INT&&(Q=i.RGB32I)),b===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),W===i.UNSIGNED_INT&&(Q=i.RGBA32UI),W===i.BYTE&&(Q=i.RGBA8I),W===i.SHORT&&(Q=i.RGBA16I),W===i.INT&&(Q=i.RGBA32I)),b===i.RGB&&(W===i.UNSIGNED_SHORT&&wt&&(Q=wt.RGB16_EXT),W===i.SHORT&&wt&&(Q=wt.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),b===i.RGBA){let tt=xt?uo:ve.getTransfer(ot);W===i.FLOAT&&(Q=i.RGBA32F),W===i.HALF_FLOAT&&(Q=i.RGBA16F),W===i.UNSIGNED_BYTE&&(Q=tt===Ae?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&wt&&(Q=wt.RGBA16_EXT),W===i.SHORT&&wt&&(Q=wt.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function x(R,b){let W;return R?b===null||b===hi||b===Bs?W=i.DEPTH24_STENCIL8:b===Qn?W=i.DEPTH32F_STENCIL8:b===Lr&&(W=i.DEPTH24_STENCIL8,Jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===hi||b===Bs?W=i.DEPTH_COMPONENT24:b===Qn?W=i.DEPTH_COMPONENT32F:b===Lr&&(W=i.DEPTH_COMPONENT16),W}function w(R,b){return M(R)===!0||R.isFramebufferTexture&&R.minFilter!==Ue&&R.minFilter!==Rn?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function P(R){let b=new WeakRef(R);n.get(R).__ref=b,g.add(b),v.register(R,b,b)}function I(R){let b=n.get(R).__ref;b!==void 0&&(g.delete(b),v.unregister(b))}function D(R){Y(R.target)}function k(R){C(R.target)}function Y(R){R.removeEventListener("dispose",D),I(R),K(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function C(R){R.removeEventListener("dispose",k),I(R),at(R)}function B(){for(let R of g){let b=R.deref();b!==void 0&&(b.isRenderTarget===!0?C(b):Y(b))}g.clear(),u.clear()}function K(R){let b=n.get(R);if(b.__webglInit===void 0)return;let W=R.source,ht=d.get(W);if(ht){let ot=ht[b.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&H(R),Object.keys(ht).length===0&&d.delete(W)}n.remove(R)}function H(R){let b=n.get(R);i.deleteTexture(b.__webglTexture);let W=R.source,ht=d.get(W);delete ht[b.__cacheKey],o.memory.textures--}function at(R){let b=n.get(R);b.__depthDisposeCallback&&b.__depthDisposeCallback();let W=R.depthTexture;if(W&&W.renderTarget===R&&Y(W),R.isWebGLCubeRenderTarget)for(let ot=0;ot<6;ot++){if(Array.isArray(b.__webglFramebuffer[ot]))for(let xt=0;xt<b.__webglFramebuffer[ot].length;xt++)i.deleteFramebuffer(b.__webglFramebuffer[ot][xt]);else i.deleteFramebuffer(b.__webglFramebuffer[ot]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[ot])}else{if(Array.isArray(b.__webglFramebuffer))for(let ot=0;ot<b.__webglFramebuffer.length;ot++)i.deleteFramebuffer(b.__webglFramebuffer[ot]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ot=0;ot<b.__webglColorRenderbuffer.length;ot++)b.__webglColorRenderbuffer[ot]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[ot]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let ht=R.textures;for(let ot=0,xt=ht.length;ot<xt;ot++){let wt=n.get(ht[ot]);wt.__webglTexture&&(i.deleteTexture(wt.__webglTexture),o.memory.textures--),n.remove(ht[ot])}n.remove(R)}let Z=0;function et(){Z=0}function it(){return Z}function At(R){Z=R}function Gt(){let R=Z;return R>=s.maxTextures&&Jt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),Z+=1,R}function A(R){let b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.mipmapsAutoUpdate),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function F(R,b){let W=n.get(R);if(R.isVideoTexture&&He(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&W.__version!==R.version){let ht=R.image;if(ht===null)Jt("WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)Jt("WebGLRenderer: Texture marked for update but image is incomplete");else{gt(W,R,b);return}}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+b)}function z(R,b){let W=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){gt(W,R,b);return}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+b)}function q(R,b){let W=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){gt(W,R,b);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+b)}function J(R,b){let W=n.get(R);if(R.version>0&&W.__version!==R.version){Pt(W,R,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+b)}let ct={[mr]:i.REPEAT,[gi]:i.CLAMP_TO_EDGE,[Ka]:i.MIRRORED_REPEAT},Dt={[Ue]:i.NEAREST,[Rl]:i.NEAREST_MIPMAP_NEAREST,[Wo]:i.NEAREST_MIPMAP_LINEAR,[Rn]:i.LINEAR,[Cl]:i.LINEAR_MIPMAP_NEAREST,[ki]:i.LINEAR_MIPMAP_LINEAR},Nt={[Ad]:i.NEVER,[iu]:i.ALWAYS,[Ed]:i.LESS,[eu]:i.LEQUAL,[Rd]:i.EQUAL,[nu]:i.GEQUAL,[Cd]:i.GREATER,[Id]:i.NOTEQUAL};function Lt(R,b){if(b.type===Qn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Rn||b.magFilter===Cl||b.magFilter===Wo||b.magFilter===ki||b.minFilter===Rn||b.minFilter===Cl||b.minFilter===Wo||b.minFilter===ki)&&Jt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,ct[b.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,ct[b.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,ct[b.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Dt[b.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Dt[b.minFilter]),b.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Nt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Ue||b.minFilter!==Wo&&b.minFilter!==ki||b.type===Qn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Xt(R,b){let W=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",D),P(b));let ht=b.source,ot=d.get(ht);ot===void 0&&(ot={},d.set(ht,ot));let xt=A(b);if(xt!==R.__cacheKey){ot[xt]===void 0&&(ot[xt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),ot[xt].usedTimes++;let wt=ot[R.__cacheKey];wt!==void 0&&(ot[R.__cacheKey].usedTimes--,wt.usedTimes===0&&H(b)),R.__cacheKey=xt,R.__webglTexture=ot[xt].texture}return W}function rt(R,b,W){return Math.floor(Math.floor(R/W)/b)}function mt(R,b,W,ht){let xt=R.updateRanges;if(xt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,W,ht,b.data);else{xt.sort((L,nt)=>L.start-nt.start);let wt=0;for(let L=1;L<xt.length;L++){let nt=xt[wt],j=xt[L],yt=nt.start+nt.count,ft=rt(j.start,b.width,4),_t=rt(nt.start,b.width,4);j.start<=yt+1&&ft===_t&&rt(j.start+j.count-1,b.width,4)===ft?nt.count=Math.max(nt.count,j.start+j.count-nt.start):(++wt,xt[wt]=j)}xt.length=wt+1;let Q=e.getParameter(i.UNPACK_ROW_LENGTH),tt=e.getParameter(i.UNPACK_SKIP_PIXELS),vt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let L=0,nt=xt.length;L<nt;L++){let j=xt[L],yt=Math.floor(j.start/4),ft=Math.ceil(j.count/4),_t=yt%b.width,Vt=Math.floor(yt/b.width),ce=ft,ut=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,_t),e.pixelStorei(i.UNPACK_SKIP_ROWS,Vt),e.texSubImage2D(i.TEXTURE_2D,0,_t,Vt,ce,ut,W,ht,b.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Q),e.pixelStorei(i.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(i.UNPACK_SKIP_ROWS,vt)}}function gt(R,b,W){let ht=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ht=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ht=i.TEXTURE_3D);let ot=Xt(R,b),xt=b.source;e.bindTexture(ht,R.__webglTexture,i.TEXTURE0+W);let wt=n.get(xt);if(xt.version!==wt.__version||ot===!0){if(e.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let ut=ve.getPrimaries(ve.workingColorSpace),qt=b.colorSpace===Vi?null:ve.getPrimaries(b.colorSpace),le=b.colorSpace===Vi||ut===qt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,le)}e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let tt=_(b.image,!1,s.maxTextureSize);tt=Yt(b,tt);let vt=r.convert(b.format,b.colorSpace),L=r.convert(b.type),nt=S(b.internalFormat,vt,L,b.normalized,b.colorSpace,b.isVideoTexture);Lt(ht,b);let j,yt=b.mipmaps,ft=b.isVideoTexture!==!0,_t=wt.__version===void 0||ot===!0,Vt=xt.dataReady,ce=w(b,tt);if(b.isDepthTexture)nt=x(b.format===Gi,b.type),_t&&(ft?e.texStorage2D(i.TEXTURE_2D,1,nt,tt.width,tt.height):e.texImage2D(i.TEXTURE_2D,0,nt,tt.width,tt.height,0,vt,L,null));else if(b.isDataTexture)if(yt.length>0){ft&&_t&&e.texStorage2D(i.TEXTURE_2D,ce,nt,yt[0].width,yt[0].height);for(let ut=0,qt=yt.length;ut<qt;ut++)j=yt[ut],ft?Vt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,j.width,j.height,vt,L,j.data):e.texImage2D(i.TEXTURE_2D,ut,nt,j.width,j.height,0,vt,L,j.data);b.generateMipmaps=!1}else ft?(_t&&e.texStorage2D(i.TEXTURE_2D,ce,nt,tt.width,tt.height),Vt&&mt(b,tt,vt,L)):e.texImage2D(i.TEXTURE_2D,0,nt,tt.width,tt.height,0,vt,L,tt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ft&&_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ce,nt,yt[0].width,yt[0].height,tt.depth);for(let ut=0,qt=yt.length;ut<qt;ut++)if(j=yt[ut],b.format!==fi)if(vt!==null)if(ft){if(Vt)if(b.layerUpdates.size>0){let le=pu(j.width,j.height,b.format,b.type);for(let Et of b.layerUpdates){let Ce=j.data.subarray(Et*le/j.data.BYTES_PER_ELEMENT,(Et+1)*le/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,Et,j.width,j.height,1,vt,Ce)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,j.width,j.height,tt.depth,vt,j.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ut,nt,j.width,j.height,tt.depth,0,j.data,0,0);else Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ft?Vt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,j.width,j.height,tt.depth,vt,L,j.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ut,nt,j.width,j.height,tt.depth,0,vt,L,j.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{ft&&_t&&e.texStorage2D(i.TEXTURE_2D,ce,nt,yt[0].width,yt[0].height);for(let ut=0,qt=yt.length;ut<qt;ut++)j=yt[ut],b.format!==fi?vt!==null?ft?Vt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ut,0,0,j.width,j.height,vt,j.data):e.compressedTexImage2D(i.TEXTURE_2D,ut,nt,j.width,j.height,0,j.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ft?Vt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,j.width,j.height,vt,L,j.data):e.texImage2D(i.TEXTURE_2D,ut,nt,j.width,j.height,0,vt,L,j.data)}else if(b.isDataArrayTexture)if(ft){if(_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ce,nt,tt.width,tt.height,tt.depth),Vt)if(b.layerUpdates.size>0){let ut=pu(tt.width,tt.height,b.format,b.type);for(let qt of b.layerUpdates){let le=tt.data.subarray(qt*ut/tt.data.BYTES_PER_ELEMENT,(qt+1)*ut/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,qt,tt.width,tt.height,1,vt,L,le)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,vt,L,tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,nt,tt.width,tt.height,tt.depth,0,vt,L,tt.data);else if(b.isData3DTexture)ft?(_t&&e.texStorage3D(i.TEXTURE_3D,ce,nt,tt.width,tt.height,tt.depth),Vt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,vt,L,tt.data)):e.texImage3D(i.TEXTURE_3D,0,nt,tt.width,tt.height,tt.depth,0,vt,L,tt.data);else if(b.isFramebufferTexture){if(_t)if(ft)e.texStorage2D(i.TEXTURE_2D,ce,nt,tt.width,tt.height);else{let ut=tt.width,qt=tt.height;for(let le=0;le<ce;le++)e.texImage2D(i.TEXTURE_2D,le,nt,ut,qt,0,vt,L,null),ut>>=1,qt>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){let ut=i.canvas;if(ut.hasAttribute("layoutsubtree")||ut.setAttribute("layoutsubtree","true"),tt.parentNode!==ut){ut.appendChild(tt),u.add(b),ut.onpaint=qt=>{let le=qt.changedElements;for(let Et of u)le.includes(Et.image)&&(Et.needsUpdate=!0)},ut.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,tt);else{let le=i.RGBA,Et=i.RGBA,Ce=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,le,Et,Ce,tt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(yt.length>0){if(ft&&_t){let ut=jt(yt[0]);e.texStorage2D(i.TEXTURE_2D,ce,nt,ut.width,ut.height)}for(let ut=0,qt=yt.length;ut<qt;ut++)j=yt[ut],ft?Vt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,vt,L,j):e.texImage2D(i.TEXTURE_2D,ut,nt,vt,L,j);b.generateMipmaps=!1}else if(ft){if(_t){let ut=jt(tt);e.texStorage2D(i.TEXTURE_2D,ce,nt,ut.width,ut.height)}Vt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt,L,tt)}else e.texImage2D(i.TEXTURE_2D,0,nt,vt,L,tt);M(b)&&b.mipmapsAutoUpdate===!0&&y(ht),wt.__version=xt.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function Pt(R,b,W){if(b.image.length!==6)return;let ht=Xt(R,b),ot=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+W);let xt=n.get(ot);if(ot.version!==xt.__version||ht===!0){e.activeTexture(i.TEXTURE0+W);let wt=ve.getPrimaries(ve.workingColorSpace),Q=b.colorSpace===Vi?null:ve.getPrimaries(b.colorSpace),tt=b.colorSpace===Vi||wt===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let vt=b.isCompressedTexture||b.image[0].isCompressedTexture,L=b.image[0]&&b.image[0].isDataTexture,nt=[];for(let Et=0;Et<6;Et++)!vt&&!L?nt[Et]=_(b.image[Et],!0,s.maxCubemapSize):nt[Et]=L?b.image[Et].image:b.image[Et],nt[Et]=Yt(b,nt[Et]);let j=nt[0],yt=r.convert(b.format,b.colorSpace),ft=r.convert(b.type),_t=S(b.internalFormat,yt,ft,b.normalized,b.colorSpace),Vt=b.isVideoTexture!==!0,ce=xt.__version===void 0||ht===!0,ut=ot.dataReady,qt=w(b,j);Lt(i.TEXTURE_CUBE_MAP,b);let le;if(b.isDepthTexture){if(_t=x(b.format===Gi,b.type),ce)if(Vt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,_t,j.width,j.height);else for(let Et=0;Et<6;Et++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,_t,j.width,j.height,0,yt,ft,null)}else if(vt){Vt&&ce&&e.texStorage2D(i.TEXTURE_CUBE_MAP,qt,_t,j.width,j.height);for(let Et=0;Et<6;Et++){le=nt[Et].mipmaps;for(let Ce=0;Ce<le.length;Ce++){let ln=le[Ce];b.format!==fi?yt!==null?Vt?ut&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Ce,0,0,ln.width,ln.height,yt,ln.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Ce,_t,ln.width,ln.height,0,ln.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Vt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Ce,0,0,ln.width,ln.height,yt,ft,ln.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Ce,_t,ln.width,ln.height,0,yt,ft,ln.data)}}}else{if(le=b.mipmaps,Vt&&ce){le.length>0&&qt++;let Et=jt(nt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,qt,_t,Et.width,Et.height)}for(let Et=0;Et<6;Et++)if(L){Vt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,nt[Et].width,nt[Et].height,yt,ft,nt[Et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,_t,nt[Et].width,nt[Et].height,0,yt,ft,nt[Et].data);for(let Ce=0;Ce<le.length;Ce++){let Ki=le[Ce].image[Et].image;Vt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Ce+1,0,0,Ki.width,Ki.height,yt,ft,Ki.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Ce+1,_t,Ki.width,Ki.height,0,yt,ft,Ki.data)}}else{Vt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,yt,ft,nt[Et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,_t,yt,ft,nt[Et]);for(let Ce=0;Ce<le.length;Ce++){let ln=le[Ce];Vt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Ce+1,0,0,yt,ft,ln.image[Et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Ce+1,_t,yt,ft,ln.image[Et])}}}M(b)&&b.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),xt.__version=ot.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function bt(R,b,W,ht,ot,xt){let wt=r.convert(W.format,W.colorSpace),Q=r.convert(W.type),tt=S(W.internalFormat,wt,Q,W.normalized,W.colorSpace),vt=n.get(b),L=n.get(W);if(L.__renderTarget=b,!vt.__hasExternalTextures){let nt=Math.max(1,b.width>>xt),j=Math.max(1,b.height>>xt);ot===i.TEXTURE_3D||ot===i.TEXTURE_2D_ARRAY?e.texImage3D(ot,xt,tt,nt,j,b.depth,0,wt,Q,null):e.texImage2D(ot,xt,tt,nt,j,0,wt,Q,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),St(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,ot,L.__webglTexture,0,Pe(b)):(ot===i.TEXTURE_2D||ot>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ht,ot,L.__webglTexture,xt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function se(R,b,W){if(i.bindRenderbuffer(i.RENDERBUFFER,R),b.depthBuffer){let ht=b.depthTexture,ot=ht&&ht.isDepthTexture?ht.type:null,xt=x(b.stencilBuffer,ot),wt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;St(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pe(b),xt,b.width,b.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pe(b),xt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,xt,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,R)}else{let ht=b.textures;for(let ot=0;ot<ht.length;ot++){let xt=ht[ot],wt=r.convert(xt.format,xt.colorSpace),Q=r.convert(xt.type),tt=S(xt.internalFormat,wt,Q,xt.normalized,xt.colorSpace);St(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pe(b),tt,b.width,b.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pe(b),tt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,tt,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function kt(R,b,W){let ht=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ot=n.get(b.depthTexture);ot.__renderTarget=b;let xt=ht?b.depthTexture.image[0]:b.depthTexture.image;(!ot.__webglTexture||xt.width!==b.width||xt.height!==b.height)&&(xt.width=b.width,xt.height=b.height,b.depthTexture.needsUpdate=!0),ht?J(b.depthTexture,0):F(b.depthTexture,0);let wt=ot.__webglTexture,Q=Pe(b),tt=ht?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,vt=b.depthTexture.format===Gi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===Ni)St(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,tt,wt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,vt,tt,wt,0);else if(b.depthTexture.format===Gi)St(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,tt,wt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,vt,tt,wt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pe(R){let b=n.get(R),W=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){let ht=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ht){let ot=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ht.removeEventListener("dispose",ot)};ht.addEventListener("dispose",ot),b.__depthDisposeCallback=ot}b.__boundDepthTexture=ht}if(R.depthTexture&&!b.__autoAllocateDepthBuffer)if(W)for(let ht=0;ht<6;ht++)kt(b.__webglFramebuffer[ht],R,ht);else R.texture.mipmaps.length>0?kt(b.__webglFramebuffer[0],R,0):kt(b.__webglFramebuffer,R,0);else if(W){b.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[ht]),b.__webglDepthbuffer[ht]===void 0)b.__webglDepthbuffer[ht]=i.createRenderbuffer(),se(b.__webglDepthbuffer[ht],R,!1);else{let ot=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=b.__webglDepthbuffer[ht];i.bindRenderbuffer(i.RENDERBUFFER,xt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,xt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),se(b.__webglDepthbuffer,R,!1);else{let ot=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,xt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,xt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ge(R,b,W){let ht=n.get(R);b!==void 0&&bt(ht.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&pe(R)}function Se(R){let b=R.texture,W=n.get(R),ht=n.get(b);R.addEventListener("dispose",k),P(R);let ot=R.textures,xt=R.isWebGLCubeRenderTarget===!0,wt=ot.length>1;if(wt||(ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture()),ht.__version=b.version,o.memory.textures++),xt){W.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(b.mipmaps.length>0){W.__webglFramebuffer[Q]=[];for(let tt=0;tt<b.mipmaps.length;tt++)W.__webglFramebuffer[Q][tt]=i.createFramebuffer()}else W.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(b.mipmaps.length>0){W.__webglFramebuffer=[];for(let Q=0;Q<b.mipmaps.length;Q++)W.__webglFramebuffer[Q]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(wt)for(let Q=0,tt=ot.length;Q<tt;Q++){let vt=n.get(ot[Q]);vt.__webglTexture===void 0&&(vt.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&St(R)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Q=0;Q<ot.length;Q++){let tt=ot[Q];W.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[Q]);let vt=r.convert(tt.format,tt.colorSpace),L=r.convert(tt.type),nt=S(tt.internalFormat,vt,L,tt.normalized,tt.colorSpace,R.isXRRenderTarget===!0),j=Pe(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,nt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,W.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),se(W.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(xt){e.bindTexture(i.TEXTURE_CUBE_MAP,ht.__webglTexture),Lt(i.TEXTURE_CUBE_MAP,b);for(let Q=0;Q<6;Q++)if(b.mipmaps.length>0)for(let tt=0;tt<b.mipmaps.length;tt++)bt(W.__webglFramebuffer[Q][tt],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,tt);else bt(W.__webglFramebuffer[Q],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);M(b)?y(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(wt){for(let Q=0,tt=ot.length;Q<tt;Q++){let vt=ot[Q],L=n.get(vt),nt=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(nt=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(nt,L.__webglTexture),Lt(nt,vt),bt(W.__webglFramebuffer,R,vt,i.COLOR_ATTACHMENT0+Q,nt,0),M(vt)&&y(nt)}e.unbindTexture()}else{let Q=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Q=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Q,ht.__webglTexture),Lt(Q,b),b.mipmaps.length>0)for(let tt=0;tt<b.mipmaps.length;tt++)bt(W.__webglFramebuffer[tt],R,b,i.COLOR_ATTACHMENT0,Q,tt);else bt(W.__webglFramebuffer,R,b,i.COLOR_ATTACHMENT0,Q,0);M(b)?y(Q):b.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&pe(R)}function U(R){let b=R.textures;for(let W=0,ht=b.length;W<ht;W++){let ot=b[W];if(M(ot)&&ot.mipmapsAutoUpdate===!0){let xt=E(R),wt=n.get(ot).__webglTexture;e.bindTexture(xt,wt),y(xt),e.unbindTexture()}}}let Je=[];function fe(R){if(R.samples>0){if(St(R)===!1){let b=R.textures,W=R.width,ht=R.height,ot=i.COLOR_BUFFER_BIT,xt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=n.get(R),Q=b.length>1;if(Q)for(let vt=0;vt<b.length;vt++)e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let vt=0;vt<b.length;vt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ot|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ot|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,wt.__webglColorRenderbuffer[vt]);let L=n.get(b[vt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,L,0)}i.blitFramebuffer(0,0,W,ht,0,0,W,ht,ot,i.NEAREST),c===!0&&(Je.length=0,Je.push(i.COLOR_ATTACHMENT0+vt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Je.push(xt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Je))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let vt=0;vt<b.length;vt++){e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,wt.__webglColorRenderbuffer[vt]);let L=n.get(b[vt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,L,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&c){let b=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Pe(R){return Math.min(s.maxSamples,R.samples)}function St(R){let b=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function He(R){let b=o.render.frame;h.get(R)!==b&&(h.set(R,b),R.update())}function Yt(R,b){let W=R.colorSpace,ht=R.format,ot=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||W!==ho&&W!==Vi&&(ve.getTransfer(W)===Ae?(ht!==fi||ot!==Bn)&&Jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Kt("WebGLTextures: Unsupported texture color space:",W)),b}function jt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=Gt,this.resetTextureUnits=et,this.getTextureUnits=it,this.setTextureUnits=At,this.setTexture2D=F,this.setTexture2DArray=z,this.setTexture3D=q,this.setTextureCube=J,this.rebindTextures=ge,this.setupRenderTarget=Se,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=fe,this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=St,this.dispose=B}function Ty(i,t){function e(n,s=Vi){let r,o=ve.getTransfer(s);if(n===Bn)return i.UNSIGNED_BYTE;if(n===Pl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ll)return i.UNSIGNED_SHORT_5_5_5_1;if(n===$h)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===jh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Jh)return i.BYTE;if(n===Kh)return i.SHORT;if(n===Lr)return i.UNSIGNED_SHORT;if(n===Il)return i.INT;if(n===hi)return i.UNSIGNED_INT;if(n===Qn)return i.FLOAT;if(n===ui)return i.HALF_FLOAT;if(n===Qh)return i.ALPHA;if(n===tu)return i.RGB;if(n===fi)return i.RGBA;if(n===Ni)return i.DEPTH_COMPONENT;if(n===Gi)return i.DEPTH_STENCIL;if(n===Dl)return i.RED;if(n===Nl)return i.RED_INTEGER;if(n===hs)return i.RG;if(n===Ul)return i.RG_INTEGER;if(n===Fl)return i.RGBA_INTEGER;if(n===Xo||n===qo||n===Yo||n===Zo)if(o===Ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Xo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Xo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===qo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Yo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Zo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ol||n===Bl||n===zl||n===kl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ol)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Bl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===zl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===kl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Gl||n===Vl||n===Hl||n===Wl||n===Xl||n===Jo||n===ql)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Gl||n===Vl)return o===Ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Hl)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Wl)return r.COMPRESSED_R11_EAC;if(n===Xl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Jo)return r.COMPRESSED_RG11_EAC;if(n===ql)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Yl||n===Zl||n===Jl||n===Kl||n===$l||n===jl||n===Ql||n===tc||n===ec||n===nc||n===ic||n===sc||n===rc||n===oc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Yl)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Zl)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Jl)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Kl)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$l)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===jl)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ql)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===tc)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ec)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===nc)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ic)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===sc)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===rc)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===oc)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ac||n===lc||n===cc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ac)return o===Ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===lc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===cc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===hc||n===uc||n===Ko||n===fc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===hc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===uc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ko)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===fc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Bs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Ay=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ey=`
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

}`,Su=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ao(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new On({vertexShader:Ay,fragmentShader:Ey,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Mn(new Xe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wu=class extends xi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null,v=typeof XRWebGLBinding<"u",p=new Su,m={},_=e.getContextAttributes(),M=null,y=null,E=[],S=[],x=new dt,w=null,P=null,I=new vn;I.viewport=new Oe;let D=new vn;D.viewport=new Oe;let k=[I,D],Y=new wl,C=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(A){let F=E[A];return F===void 0&&(F=new Mr,E[A]=F),F.getTargetRaySpace()},this.getControllerGrip=function(A){let F=E[A];return F===void 0&&(F=new Mr,E[A]=F),F.getGripSpace()},this.getHand=function(A){let F=E[A];return F===void 0&&(F=new Mr,E[A]=F),F.getHandSpace()};function K(A){let F=S.indexOf(A.inputSource);if(F===-1)return;let z=E[F];z!==void 0&&(z.update(A.inputSource,A.frame,l||o),z.dispatchEvent({type:A.type,data:A.inputSource}))}function H(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",at);for(let A=0;A<E.length;A++){let F=S[A];F!==null&&(S[A]=null,E[A].disconnect(F))}C=null,B=null,p.reset();for(let A in m)delete m[A];if(t.setRenderTarget(M),d=null,f=null,u=null,s=null,y=null,Gt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(x.width,x.height,!1),P!==null){let A=P.camera;A.fov=P.fov,A.zoom=P.zoom,A.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(A){r=A,n.isPresenting===!0&&Jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(A){a=A,n.isPresenting===!0&&Jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(A){l=A},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(A){if(s=A,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",H),s.addEventListener("inputsourceschange",at),_.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let z=null,q=null,J=null;_.depth&&(J=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,z=_.stencil?Gi:Ni,q=_.stencil?Bs:hi);let ct={colorFormat:e.RGBA8,depthFormat:J,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(ct),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new Cn(f.textureWidth,f.textureHeight,{format:fi,type:Bn,depthTexture:new Bi(f.textureWidth,f.textureHeight,q,void 0,void 0,void 0,void 0,void 0,void 0,z),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let z={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,z),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Cn(d.framebufferWidth,d.framebufferHeight,{format:fi,type:Bn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Gt.setContext(s),Gt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function at(A){for(let F=0;F<A.removed.length;F++){let z=A.removed[F],q=S.indexOf(z);q>=0&&(S[q]=null,E[q].disconnect(z))}for(let F=0;F<A.added.length;F++){let z=A.added[F],q=S.indexOf(z);if(q===-1){for(let ct=0;ct<E.length;ct++)if(ct>=S.length){S.push(z),q=ct;break}else if(S[ct]===null){S[ct]=z,q=ct;break}if(q===-1)break}let J=E[q];J&&J.connect(z)}}function Z(A,F){F===null?A.matrixWorld.copy(A.matrix):A.matrixWorld.multiplyMatrices(F.matrixWorld,A.matrix),A.matrixWorldInverse.copy(A.matrixWorld).invert()}this.updateCamera=function(A){if(s===null)return;let F=A.near,z=A.far;p.texture!==null&&(p.depthNear>0&&(F=p.depthNear),p.depthFar>0&&(z=p.depthFar)),Y.near=D.near=I.near=F,Y.far=D.far=I.far=z,(C!==Y.near||B!==Y.far)&&(s.updateRenderState({depthNear:Y.near,depthFar:Y.far}),C=Y.near,B=Y.far),Y.layers.mask=A.layers.mask|6,I.layers.mask=Y.layers.mask&-5,D.layers.mask=Y.layers.mask&-3;let q=A.parent,J=Y.cameras;Z(Y,q);for(let ct=0;ct<J.length;ct++)Z(J[ct],q);Y.projectionMatrix.copy(I.projectionMatrix),Y.projectionMatrixInverse.copy(I.projectionMatrixInverse),P===null&&A.isPerspectiveCamera&&(P={camera:A,fov:A.fov,zoom:A.zoom}),et(A,Y,q)};function et(A,F,z){z===null?A.matrix.copy(F.matrixWorld):(A.matrix.copy(z.matrixWorld),A.matrix.invert(),A.matrix.multiply(F.matrixWorld)),A.matrix.decompose(A.position,A.quaternion,A.scale),A.updateMatrixWorld(!0),A.projectionMatrix.copy(F.projectionMatrix),A.projectionMatrixInverse.copy(F.projectionMatrixInverse),A.isPerspectiveCamera&&(A.fov=vr*2*Math.atan(1/A.projectionMatrix.elements[5]),A.zoom=1)}this.getCamera=function(){return Y},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(A){c=A,f!==null&&(f.fixedFoveation=A),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=A)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(Y)},this.getCameraTexture=function(A){return m[A]};let it=null;function At(A,F){if(h=F.getViewerPose(l||o),g=F,h!==null){let z=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let q=!1;z.length!==Y.cameras.length&&(Y.cameras.length=0,q=!0);for(let Nt=0;Nt<z.length;Nt++){let Lt=z[Nt],Xt=null;if(d!==null)Xt=d.getViewport(Lt);else{let mt=u.getViewSubImage(f,Lt);Xt=mt.viewport,Nt===0&&(t.setRenderTargetTextures(y,mt.colorTexture,mt.depthStencilTexture),t.setRenderTarget(y))}let rt=k[Nt];rt===void 0&&(rt=new vn,rt.layers.enable(Nt),rt.viewport=new Oe,k[Nt]=rt),rt.matrix.fromArray(Lt.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(Lt.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(Xt.x,Xt.y,Xt.width,Xt.height),Nt===0&&(Y.matrix.copy(rt.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale)),q===!0&&Y.cameras.push(rt)}let J=s.enabledFeatures;if(J&&J.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let Nt=u.getDepthInformation(z[0]);Nt&&Nt.isValid&&Nt.texture&&p.init(Nt,s.renderState)}if(J&&J.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let Nt=0;Nt<z.length;Nt++){let Lt=z[Nt].camera;if(Lt){let Xt=m[Lt];Xt||(Xt=new Ao,m[Lt]=Xt);let rt=u.getCameraImage(Lt);Xt.sourceTexture=rt}}}}for(let z=0;z<E.length;z++){let q=S[z],J=E[z];q!==null&&J!==void 0&&J.update(q,F,l||o)}it&&it(A,F),F.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:F}),g=null}let Gt=new up;Gt.setAnimationLoop(At),this.setAnimationLoop=function(A){it=A},this.dispose=function(){}}},Ry=new Ie,Mp=new ne;Mp.set(-1,0,0,0,1,0,0,0,1);function Cy(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,uu(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,_,M,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,y)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),v(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,_,M):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===In&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===In&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let _=t.get(m),M=_.envMap,y=_.envMapRotation;M&&(p.envMap.value=M,p.envMapRotation.value.setFromMatrix4(Ry.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Mp),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,_,M){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*_,p.scale.value=M*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,_){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===In&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){let _=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Iy(i,t,e,n){let s={},r={};function o(_,M){let y=M.program;n.uniformBlockBinding(_,y,s[_.id])}function a(_,M){let y=s[_.id];y===void 0&&(g(_),y=c(_),s[_.id]=y,_.addEventListener("dispose",p));let E=M.program;n.updateUBOMapping(_,E);let S=t.render.frame;r[_.id]!==S&&(l(_),r[_.id]=S)}function c(_){let M=i.createBuffer(),y=_.__size,E=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,y,E),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function l(_){let M=s[_.id],y=_.uniforms,E=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let S=0,x=y.length;S<x;S++){let w=y[S];if(Array.isArray(w))for(let P=0,I=w.length;P<I;P++)h(w[P],S,P,E);else h(w,S,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,M,y,E){if(f(_,M,y,E)===!0){let S=_.__offset,x=_.value;if(Array.isArray(x)){let w=0;for(let P=0;P<x.length;P++){let I=x[P],D=v(I,!0);u(I,_.__data,w),w+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,_.__data)}}function u(_,M,y){typeof _=="number"||typeof _=="boolean"?M[y]=_:_.isMatrix3?(M[y]=_.elements[0],M[y+1]=_.elements[1],M[y+2]=_.elements[2],M[y+3]=0,M[y+4]=_.elements[3],M[y+5]=_.elements[4],M[y+6]=_.elements[5],M[y+7]=0,M[y+8]=_.elements[6],M[y+9]=_.elements[7],M[y+10]=_.elements[8],M[y+11]=0):ArrayBuffer.isView(_)?M.set(_.subarray(0,M.length-y),y):_.toArray(M,y)}function f(_,M,y,E){let S=_.value,x=M+"_"+y;if(Array.isArray(S)){E[x]===void 0&&(E[x]=[]);let w=E[x],P=!1;for(let I=0;I<S.length;I++)d(S[I],w,I)===!0&&(P=!0);return P}return d(S,E,x)}function d(_,M,y){if(M[y]===void 0)return typeof _=="number"||typeof _=="boolean"?M[y]=_:ArrayBuffer.isView(_)?M[y]=_.slice():M[y]=_.clone(),!0;{let E=M[y];if(typeof _=="number"||typeof _=="boolean"){if(E!==_)return M[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(E.equals(_)===!1)return E.copy(_),!0}}return!1}function g(_){let M=_.uniforms,y=0,E=16;for(let x=0,w=M.length;x<w;x++){let P=Array.isArray(M[x])?M[x]:[M[x]];for(let I=0,D=P.length;I<D;I++){let k=P[I],Y=Array.isArray(k.value)?k.value:[k.value],C=Array.isArray(M[x])||Array.isArray(k.value),B=y;for(let H=0,at=Y.length;H<at;H++){let Z=Y[H],et=v(Z,C),it=y%E,At=it%et.boundary,Gt=it+At;y+=At,Gt!==0&&E-Gt<et.storage&&(y+=E-Gt),H===0&&(B=y),y+=et.storage}let K=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new K((y-B)/Float32Array.BYTES_PER_ELEMENT),k.__offset=B}}let S=y%E;return S>0&&(y+=E-S),_.__size=y,_.__cache={},this}function v(_,M){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?Jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):Jt("WebGLRenderer: Unsupported uniform value type.",_),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(_){let M=_.target;M.removeEventListener("dispose",p),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:m}}var Py=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Mi=null;function Ly(){return Mi===null&&(Mi=new Mo(Py,16,16,hs,ui),Mi.name="DFG_LUT",Mi.minFilter=Rn,Mi.magFilter=Rn,Mi.wrapS=gi,Mi.wrapT=gi,Mi.generateMipmaps=!1,Mi.needsUpdate=!0),Mi}var _c=class{constructor(t={}){let{canvas:e=Pd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Bn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let v=d,p=new Set([Fl,Ul,Nl]),m=new Set([Bn,hi,Lr,Bs,Pl,Ll]),_=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},E=null,S=null,x=[],w=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,D=!1,k=null,Y=null,C=null,B=null;this._outputColorSpace=tn;let K=0,H=0,at=null,Z=-1,et=null,it=new Oe,At=new Oe,Gt=null,A=new Qt(0),F=0,z=e.width,q=e.height,J=1,ct=null,Dt=null,Nt=new Oe(0,0,z,q),Lt=new Oe(0,0,z,q),Xt=!1,rt=new ss,mt=new il,gt=!1,Pt=!1,bt=new Ie,se=new O,kt=new Oe,pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ge=!1;function Se(){return at===null?J:1}let U=n;function Je(T,N){return e.getContext(T,N)}let fe,Pe,St,He,Yt,jt,R,b,W,ht,ot,xt,wt,Q,tt,vt,L,nt,j,yt,ft,_t,Vt;try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",qt,!1),e.addEventListener("webglcontextrestored",le,!1),e.addEventListener("webglcontextcreationerror",Et,!1),U===null){let N="webgl2";if(U=Je(N,T),U===null)throw Je(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ce()}catch(T){throw e.removeEventListener("webglcontextlost",qt,!1),e.removeEventListener("webglcontextrestored",le,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),Kt("WebGLRenderer: "+T.message),T}function ce(){fe=new H_(U),fe.init(),ft=new Ty(U,fe),Pe=new L_(U,fe,t,ft),St=new Sy(U,fe),Pe.reversedDepthBuffer&&f&&St.buffers.depth.setReversed(!0),Y=U.createFramebuffer(),C=U.createFramebuffer(),B=U.createFramebuffer(),He=new q_(U),Yt=new cy,jt=new wy(U,fe,St,Yt,Pe,ft,He),R=new V_(I),b=new Zm(U),_t=new I_(U,b),W=new W_(U,b,He,_t),ht=new Z_(U,W,b,_t,He),nt=new Y_(U,Pe,jt),tt=new D_(Yt),ot=new ly(I,R,fe,Pe,_t,tt),xt=new Cy(I,Yt),wt=new uy,Q=new xy(fe),L=new C_(I,R,St,ht,g,c),vt=new by(I,ht,Pe),Vt=new Iy(U,He,Pe,St),j=new P_(U,fe,He),yt=new X_(U,fe,He),He.programs=ot.programs,I.capabilities=Pe,I.extensions=fe,I.properties=Yt,I.renderLists=wt,I.shadowMap=vt,I.state=St,I.info=He}v!==Bn&&(P=new K_(v,e.width,e.height,a,s,r));let ut=new wu(I,U);this.xr=ut,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let T=fe.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=fe.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(T){T!==void 0&&(J=T,this.setSize(z,q,!1))},this.getSize=function(T){return T.set(z,q)},this.setSize=function(T,N,$=!0){if(ut.isPresenting){Jt("WebGLRenderer: Can't change size while VR device is presenting.");return}z=T,q=N,e.width=Math.floor(T*J),e.height=Math.floor(N*J),$===!0&&(e.style.width=T+"px",e.style.height=N+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,T,N)},this.getDrawingBufferSize=function(T){return T.set(z*J,q*J).floor()},this.setDrawingBufferSize=function(T,N,$){z=T,q=N,J=$,e.width=Math.floor(T*$),e.height=Math.floor(N*$),this.setViewport(0,0,T,N)},this.setEffects=function(T){if(v===Bn){Kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let N=0;N<T.length;N++)if(T[N].isOutputPass===!0){Jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(it)},this.getViewport=function(T){return T.copy(Nt)},this.setViewport=function(T,N,$,V){T.isVector4?Nt.set(T.x,T.y,T.z,T.w):Nt.set(T,N,$,V),St.viewport(it.copy(Nt).multiplyScalar(Se()).round())},this.getScissor=function(T){return T.copy(Lt)},this.setScissor=function(T,N,$,V){T.isVector4?Lt.set(T.x,T.y,T.z,T.w):Lt.set(T,N,$,V),St.scissor(At.copy(Lt).multiplyScalar(Se()).round())},this.getScissorTest=function(){return Xt},this.setScissorTest=function(T){St.setScissorTest(Xt=T)},this.setOpaqueSort=function(T){ct=T},this.setTransparentSort=function(T){Dt=T},this.getClearColor=function(T){return T.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(T=!0,N=!0,$=!0){let V=0;if(T){let X=!1;if(at!==null){let Tt=at.texture.format;X=p.has(Tt)}if(X){let Tt=at.texture.type,Ut=m.has(Tt),Mt=L.getClearColor(),It=L.getClearAlpha(),Bt=Mt.r,re=Mt.g,xe=Mt.b;Ut?(_[0]=Bt,_[1]=re,_[2]=xe,_[3]=It,U.clearBufferuiv(U.COLOR,0,_)):(M[0]=Bt,M[1]=re,M[2]=xe,M[3]=It,U.clearBufferiv(U.COLOR,0,M))}else V|=U.COLOR_BUFFER_BIT}N&&(V|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(V|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&U.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),k=T},this.dispose=function(){e.removeEventListener("webglcontextlost",qt,!1),e.removeEventListener("webglcontextrestored",le,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),L.dispose(),wt.dispose(),Q.dispose(),jt.dispose(),Yt.dispose(),R.dispose(),ht.dispose(),W.dispose(),_t.dispose(),Vt.dispose(),ot.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",lf),ut.removeEventListener("sessionend",cf),vs.stop()};function qt(T){T.preventDefault(),fo("WebGLRenderer: Context Lost."),D=!0}function le(){fo("WebGLRenderer: Context Restored."),D=!1;let T=He.autoReset,N=vt.enabled,$=vt.autoUpdate,V=vt.needsUpdate,X=vt.type;ce(),He.autoReset=T,vt.enabled=N,vt.autoUpdate=$,vt.needsUpdate=V,vt.type=X}function Et(T){Kt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Ce(T){let N=T.target;N.removeEventListener("dispose",Ce),ln(N)}function ln(T){Ki(T),Yt.remove(T)}function Ki(T){let N=Yt.get(T).programs;N!==void 0&&(N.forEach(function($){ot.releaseProgram($)}),T.isShaderMaterial&&ot.releaseShaderCache(T))}this.renderBufferDirect=function(T,N,$,V,X,Tt){N===null&&(N=pe);let Ut=X.isMesh&&X.matrixWorld.determinantAffine()<0,Mt=b0(T,N,$,V,X);St.setMaterial(V,Ut);let It=$.index,Bt=1;if(V.wireframe===!0){if(It=W.getWireframeAttribute($),It===void 0)return;Bt=2}let re=$.drawRange,xe=$.attributes.position,Ft=re.start*Bt,_e=(re.start+re.count)*Bt;Tt!==null&&(Ft=Math.max(Ft,Tt.start*Bt),_e=Math.min(_e,(Tt.start+Tt.count)*Bt)),It!==null?(Ft=Math.max(Ft,0),_e=Math.min(_e,It.count)):xe!=null&&(Ft=Math.max(Ft,0),_e=Math.min(_e,xe.count));let Ke=_e-Ft;if(Ke<0||Ke===1/0)return;_t.setup(X,V,Mt,$,It);let De,Le=j;if(It!==null&&(De=b.get(It),Le=yt,Le.setIndex(De)),X.isMesh)V.wireframe===!0?(St.setLineWidth(V.wireframeLinewidth*Se()),Le.setMode(U.LINES)):Le.setMode(U.TRIANGLES);else if(X.isLine){let mn=V.linewidth;mn===void 0&&(mn=1),St.setLineWidth(mn*Se()),X.isLineSegments?Le.setMode(U.LINES):X.isLineLoop?Le.setMode(U.LINE_LOOP):Le.setMode(U.LINE_STRIP)}else X.isPoints?Le.setMode(U.POINTS):X.isSprite&&Le.setMode(U.TRIANGLES);if(X.isBatchedMesh)if(fe.get("WEBGL_multi_draw"))Le.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let mn=X._multiDrawStarts,Ot=X._multiDrawCounts,An=X._multiDrawCount,we=It?b.get(It).bytesPerElement:1,ys=Yt.get(V).currentProgram.getUniforms();for(let gn=0;gn<An;gn++)ys.setValue(U,"_gl_DrawID",gn),Le.render(mn[gn]/we,Ot[gn])}else if(X.isInstancedMesh)Le.renderInstances(Ft,Ke,X.count);else if($.isInstancedBufferGeometry){let mn=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Ot=Math.min($.instanceCount,mn);Le.renderInstances(Ft,Ke,Ot)}else Le.render(Ft,Ke)};function af(T,N,$,V){k!==null&&T.isNodeMaterial&&k.setObject(V,T),gt===!0&&tt.setState(T,$,!1),T.transparent===!0&&T.side===Xn&&T.forceSinglePass===!1?(T.side=In,T.needsUpdate=!0,Yr(T,N,V),T.side=cs,T.needsUpdate=!0,Yr(T,N,V),T.side=Xn):Yr(T,N,V)}this.compile=function(T,N,$=null){$===null&&($=T),k!==null&&k.renderStart(T,N,$),S=Q.get($),S.init(N),w.push(S),$.traverseVisible(function(X){X.isLight&&X.layers.test(N.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),T!==$&&T.traverseVisible(function(X){X.isLight&&X.layers.test(N.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),S.setupLights(),k!==null&&k.updateLights(S.state.lightsArray),Pt=this.localClippingEnabled,gt=tt.init(this.clippingPlanes,Pt),gt===!0&&tt.setGlobalState(this.clippingPlanes,N),k!==null&&vt.render(S.state.shadowsArray,$,N);let V=new Set;return T.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let Tt=X.material;if(Tt)if(Array.isArray(Tt))for(let Ut=0;Ut<Tt.length;Ut++){let Mt=Tt[Ut];af(Mt,$,N,X),V.add(Mt)}else af(Tt,$,N,X),V.add(Tt)}),S=w.pop(),k!==null&&k.renderEnd(),V},this.compileAsync=function(T,N,$=null){let V=this.compile(T,N,$);return new Promise(X=>{function Tt(){if(V.forEach(function(Ut){let It=Yt.get(Ut).currentProgram;(It===void 0||It.isReady())&&V.delete(Ut)}),V.size===0){X(T);return}setTimeout(Tt,10)}fe.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let $c=null;function y0(T){$c&&$c(T)}function lf(){vs.stop()}function cf(){vs.start()}let vs=new up;vs.setAnimationLoop(y0),typeof self<"u"&&vs.setContext(self),this.setAnimationLoop=function(T){$c=T,ut.setAnimationLoop(T),T===null?vs.stop():vs.start()},ut.addEventListener("sessionstart",lf),ut.addEventListener("sessionend",cf),this.render=function(T,N){if(N!==void 0&&N.isCamera!==!0){Kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;k!==null&&k.renderStart(T,N);let $=ut.enabled===!0&&ut.isPresenting===!0,V=P!==null&&(at===null||$)&&P.begin(I,at);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(N),N=ut.getCamera()),T.isScene===!0&&T.onBeforeRender(I,T,N,at),S=Q.get(T,w.length),S.init(N),S.state.textureUnits=jt.getTextureUnits(),w.push(S),bt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?mt.setFromArrayCamera(N):rt.setFromProjectionMatrix(bt,$n,N.reversedDepth),Pt=this.localClippingEnabled,gt=tt.init(this.clippingPlanes,Pt),E=wt.get(T,x.length),E.init(),x.push(E),this.info.render.frame++,ut.enabled===!0&&ut.isPresenting===!0){let Ut=I.xr.getDepthSensingMesh();Ut!==null&&jc(Ut,N,-1/0,I.sortObjects)}jc(T,N,0,I.sortObjects),E.finish(),k!==null&&k.updateLights(S.state.lightsArray),I.sortObjects===!0&&E.sort(ct,Dt),ge=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,ge&&L.addToRenderList(E,T),this.info.autoReset===!0&&this.info.reset(),gt===!0&&tt.beginShadows();let X=S.state.shadowsArray;if(vt.render(X,T,N),gt===!0&&tt.endShadows(),(V&&P.hasRenderPass())===!1){let Ut=E.opaque,Mt=E.transmissive;if(S.setupLights(),N.isArrayCamera){let It=N.cameras;if(Mt.length>0)for(let Bt=0,re=It.length;Bt<re;Bt++){let xe=It[Bt];uf(Ut,Mt,T,xe)}ge&&L.render(T);for(let Bt=0,re=It.length;Bt<re;Bt++){let xe=It[Bt];hf(E,T,xe,xe.viewport)}}else Mt.length>0&&uf(Ut,Mt,T,N),ge&&L.render(T),hf(E,T,N)}at!==null&&H===0&&(jt.updateMultisampleRenderTarget(at),jt.updateRenderTargetMipmap(at)),V&&P.end(I),T.isScene===!0&&T.onAfterRender(I,T,N),_t.resetDefaultState(),Z=-1,et=null,w.pop(),w.length>0?(S=w[w.length-1],jt.setTextureUnits(S.state.textureUnits),gt===!0&&tt.setGlobalState(I.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,k!==null&&k.renderEnd()};function jc(T,N,$,V){if(T.visible===!1)return;if(T.layers.test(N.layers)){if(T.isGroup)$=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(N);else if(T.isLight)S.pushLight(T),T.castShadow&&S.pushShadow(T);else if(T.isSprite){let Ut=N.isArrayCamera?mt:rt;if(!T.frustumCulled||T.intersectsFrustum(Ut)){V&&kt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(bt);let Mt=ht.update(T),It=T.material;It.visible&&E.push(T,Mt,It,$,kt.z,null,N)}}else if(T.isMesh||T.isLine||T.isPoints){let Ut=N.isArrayCamera?mt:rt;if(!T.frustumCulled||T.intersectsFrustum(Ut)){let Mt=ht.update(T),It=T.material;if(V&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),kt.copy(T.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),kt.copy(Mt.boundingSphere.center)),kt.applyMatrix4(T.matrixWorld).applyMatrix4(bt)),Array.isArray(It)){let Bt=Mt.groups;for(let re=0,xe=Bt.length;re<xe;re++){let Ft=Bt[re],_e=It[Ft.materialIndex];_e&&_e.visible&&E.push(T,Mt,_e,$,kt.z,Ft,N)}}else It.visible&&E.push(T,Mt,It,$,kt.z,null,N)}}}let Tt=T.children;for(let Ut=0,Mt=Tt.length;Ut<Mt;Ut++)jc(Tt[Ut],N,$,V)}function hf(T,N,$,V){let{opaque:X,transmissive:Tt,transparent:Ut}=T;S.setupLightsView($),gt===!0&&tt.setGlobalState(I.clippingPlanes,$),V&&St.viewport(it.copy(V)),X.length>0&&fa(X,N,$),Tt.length>0&&fa(Tt,N,$),Ut.length>0&&fa(Ut,N,$),St.buffers.depth.setTest(!0),St.buffers.depth.setMask(!0),St.buffers.color.setMask(!0),St.setPolygonOffset(!1)}function uf(T,N,$,V){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[V.id]===void 0){let Ft=fe.has("EXT_color_buffer_half_float")||fe.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[V.id]=new Cn(1,1,{generateMipmaps:!0,type:Ft?ui:Bn,minFilter:ki,samples:Math.max(4,Pe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ve.workingColorSpace})}let Tt=S.state.transmissionRenderTarget[V.id],Ut=V.viewport||it;Tt.setSize(Ut.z*I.transmissionResolutionScale,Ut.w*I.transmissionResolutionScale);let Mt=I.getRenderTarget(),It=I.getActiveCubeFace(),Bt=I.getActiveMipmapLevel();I.setRenderTarget(Tt),I.getClearColor(A),F=I.getClearAlpha(),F<1&&I.setClearColor(16777215,.5),I.clear(),ge&&L.render($);let re=I.toneMapping;I.toneMapping=yi;let xe=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),S.setupLightsView(V),gt===!0&&tt.setGlobalState(I.clippingPlanes,V),fa(T,$,V),jt.updateMultisampleRenderTarget(Tt),jt.updateRenderTargetMipmap(Tt),fe.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let _e=0,Ke=N.length;_e<Ke;_e++){let De=N[_e],{object:Le,geometry:mn,material:Ot,group:An}=De;if(Ot.side===Xn&&Le.layers.test(V.layers)){let we=Ot.side;Ot.side=In,Ot.needsUpdate=!0,ff(Le,$,V,mn,Ot,An),Ot.side=we,Ot.needsUpdate=!0,Ft=!0}}Ft===!0&&(jt.updateMultisampleRenderTarget(Tt),jt.updateRenderTargetMipmap(Tt))}I.setRenderTarget(Mt,It,Bt),I.setClearColor(A,F),xe!==void 0&&(V.viewport=xe),I.toneMapping=re}function fa(T,N,$){let V=N.isScene===!0?N.overrideMaterial:null;for(let X=0,Tt=T.length;X<Tt;X++){let Ut=T[X],{object:Mt,geometry:It,group:Bt}=Ut,re=Ut.material;re.allowOverride===!0&&V!==null&&(re=V),Mt.layers.test($.layers)&&ff(Mt,N,$,It,re,Bt)}}function ff(T,N,$,V,X,Tt){k!==null&&X.isNodeMaterial&&k.setObject(T,X),T.onBeforeRender(I,N,$,V,X,Tt),T.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),X.onBeforeRender(I,N,$,V,T,Tt),X.transparent===!0&&X.side===Xn&&X.forceSinglePass===!1?(X.side=In,X.needsUpdate=!0,I.renderBufferDirect($,N,V,X,T,Tt),X.side=cs,X.needsUpdate=!0,I.renderBufferDirect($,N,V,X,T,Tt),X.side=Xn):I.renderBufferDirect($,N,V,X,T,Tt),T.onAfterRender(I,N,$,V,X,Tt)}function df(T){let N=0;for(let $ of T)$.texture!==null&&N++;return N}function Yr(T,N,$){N.isScene!==!0&&(N=pe);let V=Yt.get(T),X=S.state.lights,Tt=S.state.shadowsArray,Ut=X.state.version,Mt=ot.getParameters(T,X.state,Tt,N,$,S.state.lightProbeGridArray),It=ot.getProgramCacheKey(Mt),Bt=V.programs;V.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?N.environment:null,V.fog=N.fog;let re=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;V.envMap=R.get(T.envMap||V.environment,re),V.envMapRotation=V.environment!==null&&T.envMap===null?N.environmentRotation:T.envMapRotation,Bt===void 0&&(T.addEventListener("dispose",Ce),Bt=new Map,V.programs=Bt,V.programVariants=new Map);let xe=Bt.get(It);if(xe!==void 0){if(V.currentProgram===xe&&V.lightsStateVersion===Ut)return mf(T,Mt),xe}else Mt.uniforms=ot.getUniforms(T),k!==null&&T.isNodeMaterial&&k.build(T,$,Mt),T.onBeforeCompile(Mt,I),xe=ot.acquireProgram(Mt,It),Bt.set(It,xe),V.uniforms=Mt.uniforms;let Ft=V.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ft.clippingPlanes=tt.uniform),mf(T,Mt),V.needsLights=w0(T),V.lightsStateVersion=Ut,V.needsLights&&(Ft.ambientLightColor.value=X.state.ambient,Ft.lightProbe.value=X.state.probe,Ft.sunLights.value=X.state.sun,Ft.sunLightShadows.value=X.state.sunShadow,Ft.directionalLights.value=X.state.directional,Ft.directionalLightShadows.value=X.state.directionalShadow,Ft.spotLights.value=X.state.spot,Ft.spotLightShadows.value=X.state.spotShadow,Ft.rectAreaLights.value=X.state.rectArea,Ft.ltc_1.value=X.state.rectAreaLTC1,Ft.ltc_2.value=X.state.rectAreaLTC2,Ft.pointLights.value=X.state.point,Ft.pointLightShadows.value=X.state.pointShadow,Ft.hemisphereLights.value=X.state.hemi,Ft.sunShadowMatrix.value=X.state.sunShadowMatrix,Ft.sunShadowCascade.value=X.state.sunShadowCascade,Ft.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ft.spotLightMatrix.value=X.state.spotLightMatrix,Ft.spotLightMap.value=X.state.spotLightMap,Ft.pointShadowMatrix.value=X.state.pointShadowMatrix),V.numLightProbeGrids=df(S.state.lightProbeGridArray),V.currentProgram=xe,V.uniformsList=null,xe}function M0(T,N,$,V,X){let Tt=Yt.get(T),Ut=Tt.currentProgram.id+","+V+","+X,Mt=Tt.programVariants.get(Ut);return Mt===void 0?(Mt=Yr(T,N,$),Tt.programVariants.set(Ut,Mt)):(Tt.currentProgram=Mt,Tt.uniformsList=null,Tt.outputColorSpace=V,Tt.toneMapping=X),Mt}function pf(T){if(T.uniformsList===null){let N=T.currentProgram.getUniforms();T.uniformsList=Dr.seqWithValue(N.seq,T.uniforms)}return T.uniformsList}function mf(T,N){let $=Yt.get(T);$.outputColorSpace=N.outputColorSpace,$.batching=N.batching,$.batchingColor=N.batchingColor,$.instancing=N.instancing,$.instancingColor=N.instancingColor,$.instancingMorph=N.instancingMorph,$.skinning=N.skinning,$.morphTargets=N.morphTargets,$.morphNormals=N.morphNormals,$.morphColors=N.morphColors,$.morphTargetsCount=N.morphTargetsCount,$.numClippingPlanes=N.numClippingPlanes,$.numIntersection=N.numClipIntersection,$.vertexAlphas=N.vertexAlphas,$.vertexTangents=N.vertexTangents,$.toneMapping=N.toneMapping}function b0(T,N,$,V,X){N.isScene!==!0&&(N=pe),jt.resetTextureUnits();let Tt=N.fog,Ut=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?N.environment:null,Mt=at===null?I.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:ve.workingColorSpace,It=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Bt=R.get(V.envMap||Ut,It),re=V.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,xe=!!$.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ft=!!$.morphAttributes.position,_e=!!$.morphAttributes.normal,Ke=!!$.morphAttributes.color,De=yi;V.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(De=I.toneMapping);let Le=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,mn=Le!==void 0?Le.length:0,Ot=Yt.get(V),An=S.state.lights;if(gt===!0&&(Pt===!0||T!==et)){let ze=T===et&&V.id===Z;tt.setState(V,T,ze)}let we=!1,ys=!1;V.version===Ot.__version?Ot.needsLights&&Ot.lightsStateVersion!==An.state.version||X.isBatchedMesh&&Ot.batching===!1||!X.isBatchedMesh&&Ot.batching===!0||X.isBatchedMesh&&Ot.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Ot.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Ot.instancing===!1||!X.isInstancedMesh&&Ot.instancing===!0||X.isSkinnedMesh&&Ot.skinning===!1||!X.isSkinnedMesh&&Ot.skinning===!0||X.isInstancedMesh&&Ot.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ot.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ot.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ot.instancingMorph===!1&&X.morphTexture!==null||Ot.envMap!==Bt||V.fog===!0&&Ot.fog!==Tt||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==tt.numPlanes||Ot.numIntersection!==tt.numIntersection)||Ot.vertexAlphas!==re||Ot.vertexTangents!==xe||Ot.morphTargets!==Ft||Ot.morphNormals!==_e||Ot.morphColors!==Ke||Ot.morphTargetsCount!==mn||Ot.numLightProbeGrids!==df(S.state.lightProbeGridArray)?we=!0:(Ot.outputColorSpace!==Mt||Ot.toneMapping!==De)&&(ys=!0):(we=!0,Ot.__version=V.version);let gn=Ot.currentProgram;(we===!0||ys===!0)&&(gn=ys===!0?M0(V,N,X,Mt,De):Yr(V,N,X),k&&V.isNodeMaterial&&k.onUpdateProgram(V,gn,Ot));let da=!1,$i=!1,Ms=!1,be=gn.getUniforms(),fn=Ot.uniforms;if(St.useProgram(gn.program)&&(da=!0,$i=!0,Ms=!0),V.id!==Z&&(Z=V.id,$i=!0),da||et!==T){St.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),be.setValue(U,"projectionMatrix",T.projectionMatrix),be.setValue(U,"viewMatrix",T.matrixWorldInverse);let cn=be.map.cameraPosition;cn!==void 0&&cn.setValue(U,se.setFromMatrixPosition(T.matrixWorld)),Pe.logarithmicDepthBuffer&&be.setValue(U,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&be.setValue(U,"isOrthographic",T.isOrthographicCamera===!0),et!==T&&(et=T,$i=!0,Ms=!0)}if(Ot.needsLights&&(An.state.sunShadowMap.length>0&&be.setValue(U,"sunShadowMap",An.state.sunShadowMap,jt),An.state.directionalShadowMap.length>0&&be.setValue(U,"directionalShadowMap",An.state.directionalShadowMap,jt),An.state.spotShadowMap.length>0&&be.setValue(U,"spotShadowMap",An.state.spotShadowMap,jt),An.state.pointShadowMap.length>0&&be.setValue(U,"pointShadowMap",An.state.pointShadowMap,jt)),X.isSkinnedMesh){be.setOptional(U,X,"bindMatrix"),be.setOptional(U,X,"bindMatrixInverse");let ze=X.skeleton;ze&&(ze.boneTexture===null&&ze.computeBoneTexture(),be.setValue(U,"boneTexture",ze.boneTexture,jt))}X.isBatchedMesh&&(be.setOptional(U,X,"batchingTexture"),be.setValue(U,"batchingTexture",X._matricesTexture,jt),be.setOptional(U,X,"batchingIdTexture"),be.setValue(U,"batchingIdTexture",X._indirectTexture,jt),be.setOptional(U,X,"batchingColorTexture"),X._colorsTexture!==null&&be.setValue(U,"batchingColorTexture",X._colorsTexture,jt));let ri=$.morphAttributes;if((ri.position!==void 0||ri.normal!==void 0||ri.color!==void 0)&&nt.update(X,$,gn),($i||Ot.receiveShadow!==X.receiveShadow)&&(Ot.receiveShadow=X.receiveShadow,be.setValue(U,"receiveShadow",X.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&N.environment!==null&&(fn.envMapIntensity.value=N.environmentIntensity),fn.dfgLUT!==void 0&&(fn.dfgLUT.value=Ly()),$i){if(be.setValue(U,"toneMappingExposure",I.toneMappingExposure),Ot.needsLights&&S0(fn,Ms),Tt&&V.fog===!0&&xt.refreshFogUniforms(fn,Tt),xt.refreshMaterialUniforms(fn,V,J,q,S.state.transmissionRenderTarget[T.id]),Ot.needsLights&&Ot.numLightProbeGrids>0){let ze=y,cn=0;for(let Ti of S.state.lightProbeGridArray)Ti.texture!==null&&(ze.textures[cn]=Ti.texture,ze.min[cn]=Ti.boundingBox.min,ze.max[cn]=Ti.boundingBox.max,ze.resolution[cn]=Ti.resolution,cn++);for(let Ti in ze)ze[Ti].length=cn;fn.probesSH.value=ze.textures,fn.probesMin.value=ze.min,fn.probesMax.value=ze.max,fn.probesResolution.value=ze.resolution}Dr.upload(U,pf(Ot),fn,jt)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Dr.upload(U,pf(Ot),fn,jt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&be.setValue(U,"center",X.center),be.setValue(U,"modelViewMatrix",X.modelViewMatrix),be.setValue(U,"normalMatrix",X.normalMatrix),be.setValue(U,"modelMatrix",X.matrixWorld),V.uniformsGroups!==void 0){let ze=V.uniformsGroups;for(let cn=0,Ti=ze.length;cn<Ti;cn++){let xf=ze[cn];Vt.update(xf,gn),Vt.bind(xf,gn)}}return gn}function S0(T,N){T.ambientLightColor.needsUpdate=N,T.lightProbe.needsUpdate=N,T.sunLights.needsUpdate=N,T.sunLightShadows.needsUpdate=N,T.directionalLights.needsUpdate=N,T.directionalLightShadows.needsUpdate=N,T.pointLights.needsUpdate=N,T.pointLightShadows.needsUpdate=N,T.spotLights.needsUpdate=N,T.spotLightShadows.needsUpdate=N,T.rectAreaLights.needsUpdate=N,T.hemisphereLights.needsUpdate=N}function w0(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return at},this.setRenderTargetTextures=function(T,N,$){let V=Yt.get(T);V.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Yt.get(T.texture).__webglTexture=N,Yt.get(T.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:$,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,N){let $=Yt.get(T);$.__webglFramebuffer=N,$.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(T,N=0,$=0){at=T,K=N,H=$;let V=null,X=!1,Tt=!1;if(T){let Mt=Yt.get(T);if(Mt.__useDefaultFramebuffer!==void 0){St.bindFramebuffer(U.FRAMEBUFFER,Mt.__webglFramebuffer),it.copy(T.viewport),At.copy(T.scissor),Gt=T.scissorTest,St.viewport(it),St.scissor(At),St.setScissorTest(Gt),Z=-1;return}else if(Mt.__webglFramebuffer===void 0)jt.setupRenderTarget(T);else if(Mt.__hasExternalTextures)jt.rebindTextures(T,Yt.get(T.texture).__webglTexture,Yt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let re=T.depthTexture;if(Mt.__boundDepthTexture!==re){if(re!==null&&Yt.has(re)&&(T.width!==re.image.width||T.height!==re.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");jt.setupDepthRenderbuffer(T)}}let It=T.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(Tt=!0);let Bt=Yt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Bt[N])?V=Bt[N][$]:V=Bt[N],X=!0):T.samples>0&&jt.useMultisampledRTT(T)===!1?V=Yt.get(T).__webglMultisampledFramebuffer:Array.isArray(Bt)?V=Bt[$]:V=Bt,it.copy(T.viewport),At.copy(T.scissor),Gt=T.scissorTest}else it.copy(Nt).multiplyScalar(J).floor(),At.copy(Lt).multiplyScalar(J).floor(),Gt=Xt;if($!==0&&(V=Y),St.bindFramebuffer(U.FRAMEBUFFER,V)&&St.drawBuffers(T,V),St.viewport(it),St.scissor(At),St.setScissorTest(Gt),X){let Mt=Yt.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+N,Mt.__webglTexture,$)}else if(Tt){let Mt=N;for(let It=0;It<T.textures.length;It++){let Bt=Yt.get(T.textures[It]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+It,Bt.__webglTexture,$,Mt)}}else if(T!==null&&$!==0){let Mt=Yt.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Mt.__webglTexture,$)}Z=-1};function gf(T){let N=Yt.get(T);return(N.__readFormat!==T.format||N.__readType!==T.type)&&(N.__readFormat=T.format,N.__readType=T.type,N.__formatReadable=Pe.textureFormatReadable(T.format),N.__typeReadable=Pe.textureTypeReadable(T.type)),N}this.readRenderTargetPixels=function(T,N,$,V,X,Tt,Ut,Mt=0){if(!(T&&T.isWebGLRenderTarget)){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=Yt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ut!==void 0&&(It=It[Ut],Array.isArray(It)&&(It=It[0])),It){St.bindFramebuffer(U.FRAMEBUFFER,It);try{let Bt=T.textures[Mt],re=Bt.format,xe=Bt.type;T.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Mt);let Ft=gf(Bt);if(Ft.__formatReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ft.__typeReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=T.width-V&&$>=0&&$<=T.height-X&&U.readPixels(N,$,V,X,ft.convert(re),ft.convert(xe),Tt)}finally{let Bt=at!==null?Yt.get(at).__webglFramebuffer:null;St.bindFramebuffer(U.FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(T,N,$,V,X,Tt,Ut,Mt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=Yt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ut!==void 0&&(It=It[Ut],Array.isArray(It)&&(It=It[0])),It)if(N>=0&&N<=T.width-V&&$>=0&&$<=T.height-X){St.bindFramebuffer(U.FRAMEBUFFER,It);let Bt=T.textures[Mt],re=Bt.format,xe=Bt.type;T.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Mt);let Ft=gf(Bt);if(Ft.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ft.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _e=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,_e),U.bufferData(U.PIXEL_PACK_BUFFER,Tt.byteLength,U.STREAM_READ),U.readPixels(N,$,V,X,ft.convert(re),ft.convert(xe),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let Ke=at!==null?Yt.get(at).__webglFramebuffer:null;St.bindFramebuffer(U.FRAMEBUFFER,Ke);let De=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Dd(U,De,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,_e),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Tt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(_e),U.deleteSync(De),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,N=null,$=0){let V=Math.pow(2,-$),X=Math.floor(T.image.width*V),Tt=Math.floor(T.image.height*V),Ut=N!==null?N.x:0,Mt=N!==null?N.y:0;jt.setTexture2D(T,0),U.copyTexSubImage2D(U.TEXTURE_2D,$,0,0,Ut,Mt,X,Tt),St.unbindTexture()},this.copyTextureToTexture=function(T,N,$=null,V=null,X=0,Tt=0){let Ut,Mt,It,Bt,re,xe,Ft,_e,Ke,De=T.isCompressedTexture?T.mipmaps[Tt]:T.image;if($!==null)Ut=$.max.x-$.min.x,Mt=$.max.y-$.min.y,It=$.isBox3?$.max.z-$.min.z:1,Bt=$.min.x,re=$.min.y,xe=$.isBox3?$.min.z:0;else{let be=Math.pow(2,-X);Ut=Math.floor(De.width*be),Mt=Math.floor(De.height*be),T.isDataArrayTexture?It=De.depth:T.isData3DTexture?It=Math.floor(De.depth*be):It=1,Bt=0,re=0,xe=0}V!==null?(Ft=V.x,_e=V.y,Ke=V.z):(Ft=0,_e=0,Ke=0);let Le=ft.convert(N.format),mn=ft.convert(N.type),Ot;N.isData3DTexture?(jt.setTexture3D(N,0),Ot=U.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(jt.setTexture2DArray(N,0),Ot=U.TEXTURE_2D_ARRAY):(jt.setTexture2D(N,0),Ot=U.TEXTURE_2D),St.activeTexture(U.TEXTURE0),St.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,N.flipY),St.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),St.pixelStorei(U.UNPACK_ALIGNMENT,N.unpackAlignment);let An=St.getParameter(U.UNPACK_ROW_LENGTH),we=St.getParameter(U.UNPACK_IMAGE_HEIGHT),ys=St.getParameter(U.UNPACK_SKIP_PIXELS),gn=St.getParameter(U.UNPACK_SKIP_ROWS),da=St.getParameter(U.UNPACK_SKIP_IMAGES);St.pixelStorei(U.UNPACK_ROW_LENGTH,De.width),St.pixelStorei(U.UNPACK_IMAGE_HEIGHT,De.height),St.pixelStorei(U.UNPACK_SKIP_PIXELS,Bt),St.pixelStorei(U.UNPACK_SKIP_ROWS,re),St.pixelStorei(U.UNPACK_SKIP_IMAGES,xe);let $i=T.isDataArrayTexture||T.isData3DTexture,Ms=N.isDataArrayTexture||N.isData3DTexture;if(T.isDepthTexture){let be=Yt.get(T),fn=Yt.get(N),ri=Yt.get(be.__renderTarget),ze=Yt.get(fn.__renderTarget);St.bindFramebuffer(U.READ_FRAMEBUFFER,ri.__webglFramebuffer),St.bindFramebuffer(U.DRAW_FRAMEBUFFER,ze.__webglFramebuffer);for(let cn=0;cn<It;cn++)$i&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Yt.get(T).__webglTexture,X,xe+cn),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Yt.get(N).__webglTexture,Tt,Ke+cn)),U.blitFramebuffer(Bt,re,Bt+Ut,re+Mt,Ft,_e,Ft+Ut,_e+Mt,U.DEPTH_BUFFER_BIT,U.NEAREST);St.bindFramebuffer(U.READ_FRAMEBUFFER,null),St.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(X!==0||T.isRenderTargetTexture||Yt.has(T)){let be=Yt.get(T),fn=Yt.get(N);St.bindFramebuffer(U.READ_FRAMEBUFFER,C),St.bindFramebuffer(U.DRAW_FRAMEBUFFER,B);for(let ri=0;ri<It;ri++)$i?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,be.__webglTexture,X,xe+ri):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,be.__webglTexture,X),Ms?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,fn.__webglTexture,Tt,Ke+ri):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,fn.__webglTexture,Tt),X!==0?U.blitFramebuffer(Bt,re,Bt+Ut,re+Mt,Ft,_e,Ft+Ut,_e+Mt,U.COLOR_BUFFER_BIT,U.NEAREST):Ms?U.copyTexSubImage3D(Ot,Tt,Ft,_e,Ke+ri,Bt,re,Ut,Mt):U.copyTexSubImage2D(Ot,Tt,Ft,_e,Bt,re,Ut,Mt);St.bindFramebuffer(U.READ_FRAMEBUFFER,null),St.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Ms?T.isDataTexture||T.isData3DTexture?U.texSubImage3D(Ot,Tt,Ft,_e,Ke,Ut,Mt,It,Le,mn,De.data):N.isCompressedArrayTexture?U.compressedTexSubImage3D(Ot,Tt,Ft,_e,Ke,Ut,Mt,It,Le,De.data):U.texSubImage3D(Ot,Tt,Ft,_e,Ke,Ut,Mt,It,Le,mn,De):T.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Tt,Ft,_e,Ut,Mt,Le,mn,De.data):T.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Tt,Ft,_e,De.width,De.height,Le,De.data):U.texSubImage2D(U.TEXTURE_2D,Tt,Ft,_e,Ut,Mt,Le,mn,De);St.pixelStorei(U.UNPACK_ROW_LENGTH,An),St.pixelStorei(U.UNPACK_IMAGE_HEIGHT,we),St.pixelStorei(U.UNPACK_SKIP_PIXELS,ys),St.pixelStorei(U.UNPACK_SKIP_ROWS,gn),St.pixelStorei(U.UNPACK_SKIP_IMAGES,da),Tt===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&U.generateMipmap(Ot),St.unbindTexture()},this.initRenderTarget=function(T){Yt.get(T).__webglFramebuffer===void 0&&jt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?jt.setTextureCube(T,0):T.isData3DTexture?jt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?jt.setTexture2DArray(T,0):jt.setTexture2D(T,0),St.unbindTexture()},this.resetState=function(){K=0,H=0,at=null,St.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ve._getDrawingBufferColorSpace(t),e.unpackColorSpace=ve._getUnpackColorSpace()}};var te=(i,t,e="",n="")=>({id:i,label:t,lines:e?e.split("|"):[],fx:n}),Wi=(i,t="\u5BBF\u820E\u306E\u7121\u7DDA\u3067\u9023\u7D61\u3092\u53D7\u3051\u308B")=>te("radio",t,i),ks=i=>Wi(i,"\u5BBF\u820E\u306E\u7121\u7DDA\u3067\u696D\u52D9\u5831\u544A"),Gs=i=>te("camera","\u706F\u53F0\u3092\u4E0A\u308A\u3001\u5317\u306E\u6D77\u3092\u64AE\u5F71\u3059\u308B",i,"photo"),Ur=i=>te("bed","\u5BBF\u820E\u306E\u30D9\u30C3\u30C9\u3067\u4F11\u3080",i,"sleep"),Tu=["","\u7740\u4EFB","\u6F02\u7740\u7269","\u6D6E\u4E0A","\u5FD8\u308C\u7269","\u9759\u6C34","\u5E30\u308A\u652F\u5EA6","\u5E72\u6F6E"],Au=["\u4E00\u65E5\u76EE\u3002\u8239\u9154\u3044\u304C\u6CBB\u3063\u305F\u3002\u6D77\u3092\u4E00\u679A\u64AE\u308B\u3060\u3051\u3067\u3001\u4E00\u9031\u9593\u3067\u516B\u5341\u4E07\u3002\u5E30\u3063\u305F\u3089\u6BCD\u3055\u3093\u306E\u5E97\u306E\u96E8\u6F0F\u308A\u3092\u76F4\u3057\u3066\u3084\u308D\u3046\u3002\u3053\u3093\u306A\u697D\u306A\u4ED5\u4E8B\u3001\u8AB0\u306B\u3082\u6559\u3048\u305F\u304F\u306A\u3044\u3002","\u4E8C\u65E5\u76EE\u3002\u897F\u306E\u6D5C\u3067\u30B4\u30DF\u62FE\u3044\u3002\u888B\u306B\u65E5\u4ED8\u3092\u66F8\u3051\u3068\u8A00\u308F\u308C\u305F\u3002\u5199\u771F\u306E\u53F3\u4E0B\u306B\u5F71\u3002\u96F2\u304B\u3068\u601D\u3063\u3066\u7A7A\u3092\u898B\u305F\u3089\u3001\u96F2\u306A\u3093\u304B\u3072\u3068\u3064\u3082\u306A\u304B\u3063\u305F\u3002","\u4E09\u65E5\u76EE\u3002\u9BE8\u3002\u3042\u3093\u306A\u5927\u304D\u3055\u3001\u3042\u308A\u5F97\u306A\u3044\u3002\u7121\u7DDA\u306E\u5411\u3053\u3046\u3067\u8AB0\u304B\u304C\u300C\u4E88\u5B9A\u3088\u308A\u516D\u79D2\u65E9\u3044\u300D\u3068\u8A00\u3063\u305F\u3002\u4F55\u306E\u4E88\u5B9A\u3060\u3002\u306A\u305C\u8AB0\u3082\u9A5A\u304B\u306A\u3044\uFF1F","\u56DB\u65E5\u76EE\u3002\u5348\u524D\u4E8C\u6642\u3001\u5E8A\u306E\u4E0B\u3067\u6B6F\u8ECA\u306E\u97F3\u3002\u6795\u3092\u901A\u3057\u3066\u6B6F\u306B\u97FF\u304F\u3002\u5916\u306B\u51FA\u305F\u3002\u6D77\u306E\u5E95\u3067\u767D\u3044\u5149\u304C\u3072\u3068\u3064\u3001\u70B9\u3044\u305F\u308A\u6D88\u3048\u305F\u308A\u3057\u3066\u3044\u305F\u3002","\u4E94\u65E5\u76EE\u3002\u6CE2\u304C\u6B62\u307E\u3063\u305F\u3002\u64AE\u5F71\u6642\u523B\u3074\u3063\u305F\u308A\u3060\u3002\u3053\u308C\u306F\u4F55\u304B\u306E\u5B9F\u9A13\u3058\u3083\u306A\u3044\u306E\u304B\u3002\u6BCE\u671D\u3001\u5FC5\u305A\u5922\u3092\u898B\u305F\u304B\u8A0A\u304B\u308C\u308B\u3002\u88AB\u9A13\u8005\u306F\u6D77\u304B\u3001\u305D\u308C\u3068\u3082\u3001","\u516D\u65E5\u76EE\u3002\u6D77\u4E2D\u306E\u5149\u304C\u5897\u3048\u305F\u3002\u76EE\u3092\u3064\u3076\u3063\u3066\u3082\u683C\u5B50\u304C\u713C\u304D\u4ED8\u3044\u3066\u6D88\u3048\u306A\u3044\u3002\u3042\u3068\u4E00\u65E5\u3002\u660E\u65E5\u3055\u3048\u7D42\u308F\u308C\u3070\u5E30\u308C\u308B\u3002\u65E9\u304F\u5E30\u308A\u305F\u3044\u3002","\u4E03\u65E5\u76EE\u3002\u6D77\u6C34\u304C\u5168\u90E8\u6D88\u3048\u305F\u3002\u5317\u306E\u6D77\u5E95\u306B\u6249\u3002\u7121\u7DDA\u306E\u7537\u304C\u305D\u3053\u307E\u3067\u6B69\u3044\u3066\u6765\u3044\u3068\u8A00\u3046\u3002\u8239\u306F\u3069\u3046\u3057\u305F\u3068\u8A0A\u3044\u305F\u3089\u3001\u8FCE\u3048\u306F\u3082\u3046\u4E0B\u306B\u3044\u308B\u3068\u3002\u3044\u307E\u3001\u6249\u304C\u5185\u5074\u304B\u3089"].map(i=>"\u624B\u5E33\u3000\uFF0F\u3000\u4F50\u4F2F \u6E4A>"+i),bp=["\u6C42\u4EBA\u7968>\u96E2\u5CF6\u3067\u306E\u5B9A\u70B9\u64AE\u5F71\u3002\u5B9F\u50CD\u4E00\u65E5\u4E00\u679A\u3001\u4E03\u65E5\u9593\u3002\u98DF\u4F4F\u30FB\u5F80\u5FA9\u9001\u8FCE\u4ED8\u304D\u3002\u5831\u916C\u516B\u5341\u4E07\u5186\u3002","\u8239\u9577>\u3042\u308C\u304C\u51EA\u5F85\u3061\u3060\u3002\u4E09\u5341\u5E74\u524D\u306B\u822A\u8DEF\u304C\u5909\u308F\u3063\u3066\u304B\u3089\u3001\u3042\u306E\u706F\u3092\u76EE\u5370\u306B\u3059\u308B\u8239\u306F\u4E00\u96BB\u3082\u306A\u3044\u3002","\u8239\u9577>\u685F\u6A4B\u3092\u307E\u3063\u3059\u3050\u884C\u3063\u305F\u3089\u5BBF\u820E\u3060\u3002\u7121\u7DDA\u3092\u53D6\u3063\u3066\u304F\u308C\u3002\u3042\u3068\u306F\u5148\u65B9\u304C\u6559\u3048\u3066\u304F\u308C\u308B\u3002","\u4E03\u65E5\u9593\u3002\u6D77\u3092\u773A\u3081\u3066\u66AE\u3089\u3059\u306E\u3082\u3001\u60AA\u304F\u306A\u3044\u3002"],qe=[null,[Wi("\u7121\u7DDA\u3000\u9AD8\u702C>\u3053\u3061\u3089\u89B3\u6E2C\u90E8\u3001\u9AD8\u702C\u3067\u3059\u3002\u51EA\u5F85\u3061\u706F\u53F0\u3001\u5FDC\u7B54\u9858\u3044\u307E\u3059\u3002\u3053\u3061\u3089\u306E\u58F0\u306F\u805E\u3053\u3048\u307E\u3059\u304B\uFF1F|\u805E\u3053\u3048\u307E\u3059\u3002\u4ECA\u65E5\u304B\u3089\u304A\u4E16\u8A71\u306B\u306A\u308A\u307E\u3059\u3002|\u7121\u7DDA\u3000\u9AD8\u702C>\u822A\u6D77\u3001\u304A\u75B2\u308C\u3055\u307E\u3067\u3057\u305F\u3002\u3053\u308C\u304B\u3089\u4E03\u65E5\u9593\u3001\u706F\u53F0\u306E\u5317\u5074\u304B\u3089\u6D77\u306E\u5199\u771F\u3092\u6BCE\u65E5\u4E00\u679A\u3001\u304A\u9858\u3044\u3057\u307E\u3059\u3002|\u7121\u7DDA\u3000\u9AD8\u702C>\u64AE\u5F71\u3068\u5831\u544A\u304C\u6E08\u3081\u3070\u3001\u3042\u3068\u306F\u81EA\u7531\u6642\u9593\u3067\u3059\u3002\u5CF6\u306B\u3044\u308B\u306E\u306F\u3042\u306A\u305F\u3060\u3051\u3067\u3059\u304B\u3089\u3001\u8DB3\u5143\u306B\u306F\u5341\u5206\u304A\u6C17\u3092\u3064\u3051\u3066\u3002|\u7121\u7DDA\u3000\u9AD8\u702C>\u307E\u305A\u306F\u5BDD\u5177\u3068\u53F0\u6240\u306E\u78BA\u8A8D\u3092\u3002\u8239\u9577\u304C\u7F6E\u3044\u305F\u98DF\u6599\u3082\u904B\u3073\u8FBC\u3093\u3067\u304F\u3060\u3055\u3044\u3002"),te("bed","\u5BBF\u820E\u306E\u30D9\u30C3\u30C9\u3092\u78BA\u8A8D\u3059\u308B","\u30B7\u30FC\u30C4\u304C\u4E7E\u3044\u3066\u3044\u308B\u3002\u6795\u306B\u3001\u6D17\u3044\u305F\u3066\u306E\u77F3\u9E78\u306E\u5302\u3044\u3002|\u68DA\u306E\u9685\u306B\u300C\u671D\u306F\u7121\u7DDA\u3002\u591C\u306F\u6D88\u706F\u300D\u3068\u925B\u7B46\u3067\u66F8\u3044\u3066\u3042\u308B\u3002"),te("sink","\u53F0\u6240\u306E\u6C34\u9053\u3092\u78BA\u8A8D\u3059\u308B","\u2026\u2026\u3057\u3087\u3063\u3071\u3044\u3002|\u5C11\u3057\u6D41\u3057\u7D9A\u3051\u308B\u3068\u3001\u900F\u660E\u306A\u51B7\u305F\u3044\u6C34\u306B\u5909\u308F\u3063\u305F\u3002"),te("food","\u685F\u6A4B\u306E\u98DF\u6599\u7BB1\u3092\u904B\u3076","\u4FDD\u5B58\u98DF\u3001\u4E7E\u30D1\u30F3\u3001\u679C\u7269\u3002\u304D\u3063\u3061\u308A\u4E03\u65E5\u5206\u3060\u3002|\u7DCA\u6025\u7528\u306E\u6C34\u3060\u3051\u3001\u3069\u3046\u3044\u3046\u308F\u3051\u304B\u4E8C\u4EBA\u5206\u3042\u308B\u3002"),te("pantry","\u53F0\u6240\u306E\u68DA\u306B\u98DF\u6599\u3092\u3057\u307E\u3046","\u7F36\u8A70\u306E\u30E9\u30D9\u30EB\u3092\u624B\u524D\u306B\u5411\u3051\u3066\u4E26\u3079\u305F\u3002\u3053\u308C\u3067\u4E00\u9031\u9593\u306F\u56F0\u3089\u306A\u3044\u3002"),te("album","\u7121\u7DDA\u673A\u306E\u96A3\u3067\u64AE\u5F71\u624B\u9806\u3092\u8AAD\u3080","\u64AE\u5F71\u8981\u9818>\u5317\u5074\u306E\u4E09\u811A\u306B\u5099\u3048\u4ED8\u3051\u306E\u30AB\u30E1\u30E9\u3092\u4F7F\u3046\u3053\u3068\u3002\u6C34\u5E73\u7DDA\u3092\u5165\u308C\u3001\u4E2D\u592E\u306E\u6E2C\u5B9A\u57DF\u304B\u3089\u5916\u308C\u306A\u3044\u3053\u3068\u3002|\u64AE\u5F71\u8981\u9818>\uFF25\u3067\u69CB\u3048\u3001\u30DE\u30A6\u30B9\u3067\u5411\u304D\u3092\u8ABF\u6574\u3002\u30DB\u30A4\u30FC\u30EB\u3067\u500D\u7387\u3001\u53F3\u30DC\u30BF\u30F3\u3092\u62BC\u3057\u306A\u304C\u3089\u30DB\u30A4\u30FC\u30EB\u3067\u30D4\u30F3\u30C8\u3092\u5408\u308F\u305B\u3001\uFF25\u3067\u64AE\u5F71\u3002\u64AE\u5F71\u5F8C\u306F\u3053\u306E\u53F0\u5E33\u3067\u8A18\u9332\u3092\u95B2\u89A7\u3067\u304D\u308B\u3002|\u64AE\u5F71\u8981\u9818>\u706F\u53F0\u306F\u5BBF\u820E\u306E\u88CF\u624B\u3002\u968E\u6BB5\u306F\u5165\u53E3\u306B\u8E0F\u307F\u8FBC\u3080\u3053\u3068\u3002\u5E30\u308A\u306F\u5357\u5074\u306E\u5E8A\u306B\u3042\u308B\u964D\u308A\u53E3\u3078\u3002"),te("motor","\u6771\u306E\u767A\u96FB\u6A5F\u5C0F\u5C4B\u3067\u96FB\u5727\u3092\u78BA\u8A8D","\u91DD\u306F\u7DD1\u306E\u5E2F\u306E\u4E2D\u3002\u306A\u304B\u306A\u304B\u5927\u304D\u306A\u97F3\u3060\u3002|\u9001\u96FB\u5148\u306F\u5BBF\u820E\u3001\u706F\u53F0\u3001\u5009\u5EAB\u3002\u305D\u308C\u3068\u3001\u8A18\u53F7\u304C\u5857\u308A\u3064\u3076\u3055\u308C\u305F\u592A\u3044\u30B1\u30FC\u30D6\u30EB\u304C\u4E00\u672C\u3002"),Gs("\u4E00\u9762\u306E\u6D77\u3002\u8239\u5F71\u3082\u3001\u98DB\u884C\u6A5F\u96F2\u3082\u306A\u3044\u3002|\u3042\u305D\u3053\u304C\u4E16\u754C\u306E\u7AEF\u3060\u3068\u8A00\u308F\u308C\u305F\u3089\u3001\u4FE1\u3058\u3066\u3057\u307E\u3044\u305D\u3046\u3060\u3002"),ks("\u64AE\u5F71\u304C\u7D42\u308F\u308A\u307E\u3057\u305F\u3002\u7279\u306B\u5909\u308F\u3063\u305F\u3053\u3068\u306F\u3042\u308A\u307E\u305B\u3093\u3002|\u7121\u7DDA\u3000\u9AD8\u702C>\u78BA\u8A8D\u3057\u307E\u3057\u305F\u3002\u3053\u308C\u3092\u57FA\u6E96\u3068\u3057\u307E\u3059\u3002\u660E\u65E5\u3082\u540C\u3058\u5834\u6240\u304B\u3089\u304A\u9858\u3044\u3057\u307E\u3059\u3002|\u3042\u306E\u3001\u672C\u5F53\u306B\u3053\u308C\u3060\u3051\u3067\u3044\u3044\u3093\u3067\u3059\u304B\u3002|\u7121\u7DDA\u3000\u9AD8\u702C>\u3048\u3048\u3002\u4F55\u3082\u306A\u3044\u3001\u3068\u3044\u3046\u306E\u3082\u5927\u5207\u306A\u8A18\u9332\u3067\u3059\u3002\u6D88\u706F\u306F\u30D9\u30C3\u30C9\u304B\u3089\u3069\u3046\u305E\u3002\u3088\u3044\u591C\u3092\u3002"),Ur("\u98A8\u304C\u7159\u7A81\u3092\u9CF4\u3089\u3057\u3066\u3044\u308B\u3002|\u6CE2\u306E\u6570\u3092\u6570\u3048\u3066\u3044\u305F\u3089\u3001\u3044\u3064\u306E\u307E\u306B\u304B\u7720\u3063\u3066\u3044\u305F\u3002")],[Wi("\u7121\u7DDA\u3000\u9AD8\u702C>\u304A\u306F\u3088\u3046\u3054\u3056\u3044\u307E\u3059\u3002\u3088\u304F\u7720\u308C\u307E\u3057\u305F\u304B\u3002\u5922\u306F\u3054\u89A7\u306B\uFF1F|\u3044\u3048\u3001\u3050\u3063\u3059\u308A\u3067\u3059\u3002|\u7121\u7DDA\u3000\u9AD8\u702C>\u7D50\u69CB\u3067\u3059\u3002\u4ECA\u65E5\u306F\u897F\u306E\u6D5C\u3092\u3072\u3068\u901A\u308A\u6B69\u3044\u3066\u3001\u6F02\u7740\u7269\u3092\u56DE\u53CE\u3057\u3066\u304F\u3060\u3055\u3044\u3002\u5009\u5EAB\u524D\u306B\u56DE\u53CE\u7BB1\u304C\u3042\u308A\u307E\u3059\u3002|\u7121\u7DDA\u3000\u9AD8\u702C>\u3069\u3053\u304B\u3089\u6D41\u308C\u3066\u304D\u305F\u3082\u306E\u3067\u3082\u3001\u5CF6\u306B\u3042\u308B\u3046\u3061\u306F\u79C1\u305F\u3061\u306E\u8CAC\u4EFB\u3067\u3059\u3002"),te("bottle","\u897F\u306E\u6D5C\u3067\u30D7\u30E9\u30B9\u30C1\u30C3\u30AF\u5BB9\u5668\u3092\u62FE\u3046","\u4E2D\u306B\u7802\u304C\u8A70\u307E\u3063\u3066\u3001\u6301\u3061\u4E0A\u3052\u308B\u3068\u305A\u3063\u3057\u308A\u91CD\u3044\u3002|\u30E9\u30D9\u30EB\u306B\u306F\u3001\u3046\u3061\u306E\u8FD1\u6240\u306E\u30B9\u30FC\u30D1\u30FC\u306E\u540D\u524D\u304C\u3042\u3063\u305F\u3002"),te("can","\u6D5C\u6CBF\u3044\u3092\u5317\u3078\u9032\u307F\u3001\u7A7A\u304D\u7F36\u3092\u62FE\u3046","\u8C9D\u304C\u3073\u3063\u3057\u308A\u4ED8\u3044\u3066\u3044\u308B\u3002\u98F2\u307F\u53E3\u306B\u3001\u5C0F\u3055\u306A\u87F9\u304C\u631F\u307E\u3063\u3066\u3044\u305F\u3002|\u305D\u3063\u3068\u5916\u3057\u3066\u3001\u6C34\u8FBA\u306B\u9003\u304C\u3057\u305F\u3002"),te("bag","\u5317\u897F\u306E\u5CA9\u5834\u3067\u888B\u3092\u56DE\u53CE\u3059\u308B","\u6D77\u85FB\u306B\u7D61\u307E\u3063\u305F\u888B\u3092\u5F15\u304D\u5265\u304C\u3057\u305F\u3002|\u6C34\u306E\u4E2D\u3067\u306F\u3001\u307E\u308B\u3067\u751F\u304D\u7269\u307F\u305F\u3044\u306B\u81A8\u3089\u3093\u3067\u3044\u305F\u3002"),te("bin","\u897F\u5009\u5EAB\u306E\u56DE\u53CE\u7BB1\u306B\u5165\u308C\u308B","\u84CB\u306E\u88CF\u306B\u7D30\u304B\u3044\u6B63\u306E\u5B57\u3002\u6570\u3048\u5207\u308C\u306A\u3044\u3002|\u6700\u5F8C\u306E\u4E00\u753B\u3060\u3051\u3001\u307E\u3060\u30A4\u30F3\u30AF\u304C\u4E7E\u3044\u3066\u3044\u306A\u3044\u3002"),Gs("\u2026\u2026\u3093\uFF1F\u3000\u6D77\u9762\u306E\u4E0B\u3001\u9ED2\u3044\u3068\u3053\u308D\u3002|\u30EC\u30F3\u30BA\u304B\u3089\u76EE\u3092\u96E2\u3059\u3068\u3001\u5F71\u306A\u3093\u3066\u3069\u3053\u306B\u3082\u306A\u3044\u3002"),te("album","\u53F0\u5E33\u3067\u6628\u65E5\u306E\u6D77\u3068\u898B\u6BD4\u3079\u308B","\u6628\u65E5\u306F\u306A\u3044\u3002\u67D3\u307F\u306A\u3089\u540C\u3058\u3068\u3053\u308D\u306B\u51FA\u308B\u306F\u305A\u3060\u3002|\u7AEF\u304B\u3089\u7AEF\u307E\u3067\u3001\u3069\u308C\u3060\u3051\u306E\u9577\u3055\u304C\u3042\u308B\u3093\u3060\u308D\u3046\u3002","compare"),ks("\u6D77\u306E\u4E0B\u306B\u3001\u4F55\u304B\u5199\u3063\u3066\u3044\u307E\u3059\u3002\u5927\u304D\u306A\u5F71\u307F\u305F\u3044\u306A\u2026\u2026\u3002|\u7121\u7DDA\u3000\u9AD8\u702C>\u306F\u3044\u3002\u554F\u984C\u3042\u308A\u307E\u305B\u3093\u3002|\u4F55\u304B\u306E\u7FA4\u308C\u3067\u3059\u304B\uFF1F\u3000\u8239\u306A\u3089\u3001\u6D45\u702C\u306B\u8FD1\u3059\u304E\u308B\u3093\u3058\u3083\u3002|\u7121\u7DDA\u3000\u9AD8\u702C>\u5199\u771F\u306B\u306F\u53CE\u307E\u3063\u3066\u3044\u307E\u3059\u306D\u3002\u3067\u3057\u305F\u3089\u3001\u305D\u306E\u307E\u307E\u3067\u3002|\u2026\u2026\u6DF7\u4FE1\u304B\u3002\u5411\u3053\u3046\u304B\u3089\u3082\u3001\u540C\u3058\u6CE2\u306E\u97F3\u304C\u805E\u3053\u3048\u305F\u3002"),Ur("\u7A93\u306E\u5916\u3067\u3001\u7802\u5229\u3092\u8E0F\u3080\u97F3\u304C\u3057\u305F\u3002|\u4E00\u5EA6\u3060\u3051\u3002\u3042\u3068\u306F\u307E\u305F\u6CE2\u306E\u97F3\u3002")],[Wi("\u7121\u7DDA\u3000\u9AD8\u702C>\u672C\u65E5\u306F\u64AE\u5F71\u306E\u524D\u306B\u3001\u5317\u306E\u5CAC\u306E\u6F6E\u4F4D\u8A08\u3092\u8AAD\u3093\u3067\u304F\u3060\u3055\u3044\u3002|\u6628\u65E5\u306E\u5F71\u304C\u6C17\u306B\u306A\u308B\u3093\u3067\u3059\u304C\u2026\u2026\u3002|\u7121\u7DDA\u3000\u9AD8\u702C>\u3053\u3061\u3089\u3067\u3082\u7D4C\u904E\u3092\u898B\u3066\u3044\u307E\u3059\u3002\u4ECA\u65E5\u306F\u7279\u306B\u3001\u64AE\u5F71\u53F0\u304B\u3089\u96E2\u308C\u306A\u3044\u3088\u3046\u306B\u3002"),te("north","\u5317\u306E\u5CAC\u3067\u6F6E\u4F4D\u8A08\u3092\u8ABF\u3079\u308B","\u76EE\u76DB\u308A\u306F\u5E73\u5E38\u3002\u306A\u306E\u306B\u3001\u6FE1\u308C\u305F\u7DDA\u304C\u982D\u306E\u4E0A\u307E\u3067\u7D9A\u3044\u3066\u3044\u308B\u3002|\u9CE5\u304C\u4E00\u6589\u306B\u9678\u306E\u65B9\u3078\u98DB\u3093\u3067\u3044\u3063\u305F\u3002"),Gs("\u2026\u2026\u606F\u304C\u3001\u3067\u304D\u306A\u3044\u3002|\u3042\u308C\u3060\u3051\u306E\u3082\u306E\u304C\u3001\u305F\u3063\u305F\u4ECA\u3001\u8DB3\u306E\u4E0B\u306B\u623B\u3063\u3066\u3044\u3063\u305F\u3002|\u706F\u53F0\u306E\u56DE\u8EE2\u97F3\u304C\u6B62\u307E\u3063\u305F\u3002\u5BBF\u820E\u306E\u7A93\u3082\u771F\u3063\u6697\u3060\u3002"),te("motor","\u6771\u306E\u767A\u96FB\u6A5F\u3092\u8ABF\u3079\u308B","\u904E\u8CA0\u8377\u3002\u5B89\u5168\u88C5\u7F6E\u304C\u4F5C\u52D5\u3057\u3066\u3044\u308B\u3002|\u70B9\u691C\u7968>\u8D64\u3044\u4E88\u5099\u30D2\u30E5\u30FC\u30BA\u306F\u897F\u5009\u5EAB\u306E\u5099\u54C1\u68DA\u3002\u4EA4\u63DB\u5F8C\u306B\u4E3B\u96FB\u6E90\u3092\u623B\u3057\u3001\u685F\u6A4B\u306E\u8A98\u5C0E\u706F\u3092\u78BA\u8A8D\u3002"),te("fuse","\u897F\u5009\u5EAB\u3067\u4E88\u5099\u30D2\u30E5\u30FC\u30BA\u3092\u53D6\u308B","\u6B8B\u308A\u306F\u4E00\u672C\u3002\u7BB1\u306B\u306F\u300C\u4E09\u65E5\u76EE\u7528\u300D\u3068\u66F8\u3044\u3066\u3042\u308B\u3002|\u2026\u2026\u4E09\u65E5\u76EE\uFF1F"),te("motor","\u767A\u96FB\u6A5F\u306E\u30D2\u30E5\u30FC\u30BA\u3092\u4EA4\u63DB","\u7126\u3052\u305F\u7AEF\u5B50\u3092\u629C\u3044\u3066\u3001\u65B0\u3057\u3044\u30D2\u30E5\u30FC\u30BA\u3092\u5DEE\u3057\u8FBC\u3093\u3060\u3002"),te("switch","\u96A3\u306E\u914D\u96FB\u76E4\u3067\u4E3B\u96FB\u6E90\u3092\u623B\u3059","\u2026\u2026\u52D5\u3044\u305F\u3002\u5E8A\u304B\u3089\u4F1D\u308F\u308B\u9707\u3048\u304C\u3001\u307E\u3060\u811A\u306B\u6B8B\u3063\u3066\u3044\u308B\u3002"),te("pier","\u685F\u6A4B\u306E\u8A98\u5C0E\u706F\u3092\u70B9\u691C\u3059\u308B","\u70B9\u706F\u3057\u3066\u3044\u308B\u3002|\u677F\u306B\u6DF1\u3044\u50B7\u3002\u685F\u6A4B\u306E\u5148\u7AEF\u304C\u3001\u5CF6\u306B\u5411\u304B\u3063\u3066\u6298\u308C\u66F2\u304C\u3063\u3066\u3044\u308B\u3002"),ks("\u30AF\u30B8\u30E9\u3067\u3059\uFF01\u3000\u706F\u53F0\u3088\u308A\u3001\u5CF6\u3088\u308A\u5927\u304D\u306A\u2026\u2026\u3002\u6D77\u304C\u4E38\u3054\u3068\u8D77\u304D\u4E0A\u304C\u3063\u3066\u3001\u305D\u308C\u3067\u3001|\u7121\u7DDA\u3000\u9AD8\u702C>\u5199\u771F\u306F\u64AE\u308C\u307E\u3057\u305F\u304B\u3002|\u2026\u2026\u805E\u3044\u3066\u307E\u3059\uFF1F\u3000\u767A\u96FB\u6A5F\u307E\u3067\u6B62\u307E\u3063\u305F\u3093\u3067\u3059\u3088\u3002|\u7121\u7DDA\u3000\u9AD8\u702C>\u306F\u3044\u3002\u3067\u3059\u304B\u3089\u3001\u505C\u96FB\u306E\u524D\u306B\u5199\u771F\u304C\u64AE\u308C\u305F\u304B\u3069\u3046\u304B\u3092\u4F3A\u3063\u3066\u3044\u307E\u3059\u3002|\u2026\u2026\u64AE\u308C\u307E\u3057\u305F\u3002|\u7121\u7DDA\u3000\u9AD8\u702C>\u52A9\u304B\u308A\u307E\u3059\u3002\u660E\u65E5\u306F\u5009\u5EAB\u306E\u6574\u7406\u3092\u304A\u9858\u3044\u3057\u307E\u3059\u3002"),Ur("\u76EE\u3092\u3064\u3076\u308B\u305F\u3073\u3001\u3042\u306E\u76EE\u304C\u6D6E\u304B\u3093\u3060\u3002|\u3053\u3063\u3061\u3092\u898B\u3066\u3059\u3089\u3044\u306A\u304B\u3063\u305F\u3002")],[Wi("\u7121\u7DDA\u3000\u9AD8\u702C>\u897F\u5009\u5EAB\u306E\u901A\u8DEF\u3092\u7A7A\u3051\u3066\u304F\u3060\u3055\u3044\u3002\u6628\u65E5\u306E\u63FA\u308C\u3067\u8377\u5D29\u308C\u3057\u3066\u3044\u308B\u304B\u3082\u3057\u308C\u307E\u305B\u3093\u3002|\u6628\u65E5\u306E\u3053\u3068\u3001\u8AB0\u304B\u8ABF\u3079\u306B\u6765\u308B\u3093\u3067\u3059\u3088\u306D\uFF1F|\u7121\u7DDA\u3000\u9AD8\u702C>\u73FE\u5834\u306B\u306F\u3042\u306A\u305F\u304C\u3044\u3089\u3063\u3057\u3083\u3044\u307E\u3059\u3002\u8A18\u9332\u3092\u7D9A\u3051\u3066\u304F\u3060\u3055\u3044\u3002"),te("crate","\u897F\u5009\u5EAB\u306E\u6728\u7BB1\u3092\u52D5\u304B\u3059","\u5E8A\u306B\u5F15\u304D\u305A\u3063\u305F\u8DE1\u304C\u3042\u308B\u3002\u68DA\u306E\u5965\u304B\u3089\u3001\u3053\u3053\u307E\u3067\u3002"),te("rope","\u5009\u5EAB\u306E\u30ED\u30FC\u30D7\u3092\u5DFB\u304D\u53D6\u308B","\u7E04\u306E\u4E0B\u304B\u3089\u3001\u5C0F\u3055\u306A\u9375\u304C\u843D\u3061\u305F\u3002\u30BF\u30B0\u306B\u300C\u4F50\u4F2F\u300D\u3068\u3042\u308B\u3002"),te("case","\u5965\u306E\u53E4\u3044\u7BB1\u3092\u958B\u3051\u308B",["\u9375\u304C\u5408\u3063\u305F\u3002\u6CB9\u7D19\u306B\u5305\u307E\u308C\u305F\u624B\u5E33\u3068\u3001\u5199\u771F\u306E\u675F\u3002","\u898B\u8FD4\u3057\u306B\u300C\u51EA\u5F85\u3061\u706F\u53F0\u3000\u81E8\u6642\u89B3\u6E2C\u54E1\u3000\u4F50\u4F2F \u6E4A\u300D\u3002\u76F4\u8FD1\u306E\u52E4\u52D9\u306F\u3001\u5148\u9031\u3060\u3002",...Au,"\u2026\u2026\u6700\u5F8C\u306E\u30DA\u30FC\u30B8\u3060\u3051\u3001\u5F37\u3044\u529B\u3067\u30DA\u30F3\u3092\u5F15\u304D\u305A\u3063\u305F\u8DE1\u304C\u3042\u308B\u3002"].join("|")),te("prints","\u7BB1\u306E\u6A2A\u306B\u3042\u308B\u5199\u771F\u3092\u9806\u306B\u898B\u308B","\u3042\u306E\u30AF\u30B8\u30E9\u3060\u3002\u80F8\u3073\u308C\u306E\u767D\u3044\u50B7\u307E\u3067\u540C\u3058\u3060\u3002|\u6700\u5F8C\u306E\u4E00\u679A\u306B\u3001\u64AE\u5F71\u8005\u306E\u5F71\u304C\u4F38\u3073\u3066\u3044\u308B\u3002\u96A3\u306B\u3082\u3046\u3072\u3068\u3064\u3001\u80CC\u306E\u9AD8\u3044\u5F71\u3002","archive"),te("ticket","\u5009\u5EAB\u306E\u65C5\u884C\u9784\u3092\u8ABF\u3079\u308B","\u6298\u308A\u7573\u307E\u308C\u305F\u30B7\u30E3\u30C4\u3001\u8CA1\u5E03\u3001\u9375\u675F\u3002\u30DD\u30B1\u30C3\u30C8\u306B\u3001\u5E30\u308A\u306E\u8239\u306E\u4E57\u8239\u5238\u3002|\u4E57\u8239\u65E5\u3001\u5148\u9031\u306E\u65E5\u66DC\u65E5\u3002\u534A\u5238\u304C\u3001\u305D\u306E\u307E\u307E\u4ED8\u3044\u3066\u3044\u308B\u3002|\u4F50\u4F2F\u3055\u3093\u306F\u3001\u3069\u3046\u3084\u3063\u3066\u5E30\u3063\u305F\u3093\u3060\uFF1F"),Gs("\u4F55\u3082\u3044\u306A\u3044\u3002\u6628\u65E5\u306E\u3053\u3068\u304C\u5618\u307F\u305F\u3044\u3060\u3002|\u624B\u5E33\u3069\u304A\u308A\u306A\u3089\u3001\u4ECA\u591C\u306F\u2026\u2026\u3002"),ks("\u4F50\u4F2F\u3055\u3093\u3068\u3044\u3046\u4EBA\u3092\u77E5\u3063\u3066\u3044\u307E\u3059\u304B\u3002\u8377\u7269\u304C\u5168\u90E8\u6B8B\u3063\u3066\u307E\u3059\u3002|\u7121\u7DDA\u3000\u9AD8\u702C>\u2026\u2026\u3069\u3061\u3089\u3067\u3001\u305D\u306E\u540D\u524D\u3092\uFF1F|\u5009\u5EAB\u3067\u3059\u3002\u3042\u306E\u4EBA\u306F\u5E30\u308C\u305F\u3093\u3067\u3059\u304B\u3002|\u7121\u7DDA\u3000\u9AD8\u702C>\u524D\u4EFB\u306E\u65B9\u306B\u3064\u3044\u3066\u306F\u3001\u3059\u3067\u306B\u3053\u3061\u3089\u3067\u5BFE\u5FDC\u6E08\u307F\u3067\u3059\u3002\u3042\u306A\u305F\u304C\u6C17\u306B\u3059\u308B\u5FC5\u8981\u306F\u3042\u308A\u307E\u305B\u3093\u3002|\u3060\u3063\u305F\u3089\u672C\u4EBA\u3068\u8A71\u3092\u3055\u305B\u3066\u304F\u3060\u3055\u3044\u3002|\u7121\u7DDA\u3000\u9AD8\u702C>\u660E\u65E5\u306F\u65E9\u3044\u3067\u3059\u3088\u3002\u304A\u4F11\u307F\u304F\u3060\u3055\u3044\u3002"),te("sink","\u5E8A\u4E0B\u306E\u97F3\u3092\u53F0\u6240\u3067\u78BA\u304B\u3081\u308B","\u2026\u2026\u30B4\u30A6\u30F3\u3002\u2026\u2026\u30B4\u30A6\u30F3\u3002|\u86C7\u53E3\u306E\u5148\u306B\u6E9C\u307E\u3063\u305F\u6EF4\u304C\u3001\u4E00\u62CD\u3054\u3068\u306B\u9707\u3048\u308B\u3002\u767A\u96FB\u6A5F\u3068\u306F\u5168\u304F\u9055\u3046\u5468\u671F\u3060\u3002"),Ur("\u5348\u524D\u4E8C\u6642\u3002|\u5E8A\u306E\u3059\u3050\u4E0B\u3067\u3001\u5927\u304D\u306A\u3082\u306E\u304C\u304B\u307F\u5408\u3046\u97F3\u304C\u3057\u305F\u3002")],[Wi("\u7121\u7DDA\u3000\u9AD8\u702C>\u5009\u5EAB\u306B\u89B3\u6E2C\u5668\u304C\u5C4A\u3044\u3066\u3044\u307E\u3059\u3002\u6771\u3001\u897F\u3001\u5317\u306E\u4E09\u5730\u70B9\u3067\u6E2C\u5B9A\u3092\u3002\u9806\u756A\u306F\u304A\u4EFB\u305B\u3057\u307E\u3059\u3002|\u5C4A\u3044\u305F\u3063\u3066\u3001\u8239\u304C\u6765\u305F\u3093\u3067\u3059\u304B\uFF1F|\u7121\u7DDA\u3000\u9AD8\u702C>\u8A2D\u7F6E\u304C\u7D42\u308F\u308C\u3070\u3001\u81EA\u52D5\u3067\u540C\u671F\u304C\u59CB\u307E\u308A\u307E\u3059\u3002\u6C34\u9762\u3092\u3088\u304F\u898B\u3066\u304A\u3044\u3066\u304F\u3060\u3055\u3044\u3002"),te("kit","\u897F\u5009\u5EAB\u304B\u3089\u89B3\u6E2C\u5668\u3092\u6301\u3061\u51FA\u3059","\u4E09\u811A\u304C\u4E09\u672C\u3002\u68B1\u5305\u6750\u306E\u5185\u5074\u3060\u3051\u3001\u6D77\u6C34\u3067\u6FE1\u308C\u3066\u3044\u308B\u3002|\u53D7\u9818\u66F8\u306B\u3001\u3059\u3067\u306B\u81EA\u5206\u306E\u7F72\u540D\u304C\u3042\u3063\u305F\u3002"),te("east","\u6771\u5CB8\u306B\u7B2C\u4E00\u89B3\u6E2C\u5668\u3092\u8A2D\u7F6E","\u89B3\u6E2C\u5668 \uFF21>\u6CE2\u9AD8 1.24 m\u3000\u5468\u671F 8.2 \u79D2\u3000\uFF0F\u3000\u5F85\u6A5F|\u76EE\u306E\u524D\u3067\u3046\u306D\u3063\u305F\u6CE2\u304C\u3001\u5CA9\u306B\u767D\u304F\u7815\u3051\u305F\u3002"),te("west","\u897F\u5CB8\u306B\u7B2C\u4E8C\u89B3\u6E2C\u5668\u3092\u8A2D\u7F6E","\u89B3\u6E2C\u5668 \uFF22>\u6CE2\u9AD8 0.61 m\u3000\u5468\u671F 8.2 \u79D2\u3000\uFF0F\u3000\u5F85\u6A5F|\u6628\u65E5\u307E\u3067\u3042\u308C\u3060\u3051\u3042\u3063\u305F\u6F02\u7740\u7269\u304C\u3001\u3072\u3068\u3064\u3082\u306A\u3044\u3002"),te("north","\u5317\u306E\u5CAC\u306B\u7B2C\u4E09\u89B3\u6E2C\u5668\u3092\u63A5\u7D9A","\u89B3\u6E2C\u5668 \uFF23>\u5317\u5074\u306E\u4FE1\u53F7\u3092\u6355\u6349\u3002\u767A\u4FE1\u6E90\u306F\u771F\u4E0B\u3001\u6DF1\u5EA6\u4E0D\u660E\u3002"),te("north","\u6F6E\u4F4D\u8A08\u306E\u5024\u3092\u3082\u3046\u4E00\u5EA6\u78BA\u8A8D","\u89B3\u6E2C\u5668 \uFF23>\u6CE2\u9AD8 0.000 m\u3000\u5468\u671F \u2015\u2015\u3000\uFF0F\u3000\u56FA\u5B9A\u5B8C\u4E86|\u98A8\u306F\u5439\u3044\u3066\u3044\u308B\u3002\u306A\u306E\u306B\u3001\u6CE2\u304C\u4E00\u3064\u3082\u7ACB\u305F\u306A\u3044\u3002|\u6D77\u306B\u6620\u3063\u305F\u96F2\u3060\u3051\u304C\u3001\u3086\u3063\u304F\u308A\u6D41\u308C\u3066\u3044\u308B\u3002"),te("east","\u6771\u5CB8\u3067\u540C\u671F\u72B6\u614B\u3092\u78BA\u8A8D\u3059\u308B","\u89B3\u6E2C\u5668 \uFF21>\u533A\u753B 04 \u304B\u3089 09\u3001\u6607\u964D\u8A66\u9A13\u306B\u79FB\u884C\u3002|\u6D77\u306B\u3001\u7D99\u304E\u76EE\u304C\u3042\u308B\u3002\u307E\u308B\u3067\u5E8A\u677F\u3060\u3002"),Gs("\u4E0A\u304C\u3063\u3066\u3001\u6B62\u307E\u3063\u3066\u3001\u4E0B\u304C\u308B\u3002\u79D2\u91DD\u3068\u3074\u3063\u305F\u308A\u5408\u3063\u3066\u3044\u308B\u3002|\u3053\u306E\u5CF6\u5168\u4F53\u304C\u3001\u4F55\u304B\u306E\u6A5F\u68B0\u306E\u4E0A\u306B\u3042\u308B\u3002"),ks("\u7121\u7DDA\u3000\u9AD8\u702C>\u4ECA\u671D\u306E\u5922\u306E\u3053\u3068\u3092\u4F3A\u3046\u306E\u3092\u5FD8\u308C\u3066\u3044\u307E\u3057\u305F\u3002|\u2026\u2026\u6D77\u3092\u52D5\u304B\u3057\u3066\u308B\u306E\u306F\u3001\u3042\u306A\u305F\u3067\u3059\u304B\uFF1F|\u7121\u7DDA\u3000\u9AD8\u702C>\u79C1\u306B\u3001\u305D\u3093\u306A\u6A29\u9650\u306F\u3042\u308A\u307E\u305B\u3093\u3002|\u6A29\u9650\u3002\u3067\u304D\u306A\u3044\u3001\u3068\u306F\u8A00\u308F\u306A\u304B\u3063\u305F\u3002"),Ur("\u6CE2\u306E\u306A\u3044\u591C\u304C\u3001\u3053\u308C\u307B\u3069\u9759\u304B\u3060\u3068\u306F\u601D\u308F\u306A\u304B\u3063\u305F\u3002|\u6A5F\u68B0\u306E\u97F3\u3092\u805E\u304B\u306A\u3044\u3088\u3046\u306B\u3001\u8033\u306B\u30BF\u30AA\u30EB\u3092\u62BC\u3057\u5F53\u3066\u305F\u3002")],[Wi("\u7121\u7DDA\u3000\u9AD8\u702C>\u660E\u65E5\u306E\u9000\u52E4\u306B\u5099\u3048\u3066\u3001\u8A18\u9332\u306E\u6574\u7406\u3092\u304A\u9858\u3044\u3057\u307E\u3059\u3002\u672C\u65E5\u306F\u706F\u53F0\u306E\u70B9\u706F\u5F8C\u306B\u64AE\u5F71\u3092\u3002|\u8FCE\u3048\u306F\u4F55\u6642\u3067\u3059\u304B\uFF1F|\u7121\u7DDA\u3000\u9AD8\u702C>\u6700\u5F8C\u306E\u4E00\u679A\u3092\u53D7\u3051\u53D6\u308A\u6B21\u7B2C\u3001\u3053\u3061\u3089\u304B\u3089\u2026\u2026\u30B6\u30C3\u2026\u2026\u3054\u6848\u5185\u3092\u3002"),te("album","\u53F0\u5E33\u3067\u4E94\u65E5\u5206\u306E\u5199\u771F\u3092\u6574\u7406","\u6C34\u5E73\u7DDA\u3092\u5408\u308F\u305B\u3066\u91CD\u306D\u308B\u3002\u3069\u306E\u5199\u771F\u3067\u3082\u3001\u5F71\u306E\u4E2D\u5FC3\u306F\u540C\u3058\u3060\u3002|\u30AB\u30E1\u30E9\u304C\u5411\u3044\u3066\u3044\u308B\u306E\u306F\u3001\u6D77\u5E95\u306E\u4E00\u70B9\u3060\u3002","sort"),te("pack","\u30D9\u30C3\u30C9\u8107\u306E\u9784\u306B\u8377\u7269\u3092\u307E\u3068\u3081\u308B","\u7740\u66FF\u3048\u3002\u5145\u96FB\u5668\u3002\u8CA1\u5E03\u3002\u5E30\u308A\u306E\u5207\u7B26\u3002|\u4F50\u4F2F\u3055\u3093\u306E\u9784\u3068\u3001\u540C\u3058\u8A70\u3081\u65B9\u3060\u3002"),te("pier","\u685F\u6A4B\u3067\u8FCE\u3048\u306E\u6642\u523B\u8868\u3092\u78BA\u8A8D","\u904B\u822A\u8868>\u51EA\u5F85\u3061\u822A\u8DEF\u3000\u5FA9\u8DEF\u904B\u4F11\u3000\u6B21\u56DE\u5165\u6E2F\u672A\u5B9A|\u7D19\u306E\u88CF\u306F\u771F\u3063\u767D\u3060\u3063\u305F\u3002\u96FB\u8A71\u3082\u901A\u3058\u306A\u3044\u3002"),te("motor","\u767A\u96FB\u6A5F\u306E\u5730\u4E0B\u9001\u96FB\u3092\u78BA\u8A8D\u3059\u308B","\u9001\u96FB\u91CF\u304C\u30BC\u30ED\u3060\u3002\u306A\u306E\u306B\u3001\u5730\u9762\u304C\u9CF4\u3063\u3066\u3044\u308B\u3002|\u2026\u2026\u9055\u3046\u3002\u91DD\u304C\u9006\u306B\u632F\u308A\u5207\u308C\u3066\u3044\u308B\u3002\u4E0B\u304B\u3089\u3001\u96FB\u6C17\u304C\u6765\u3066\u3044\u308B\u3002"),Wi("\u5FDC\u7B54\u3057\u3066\u304F\u3060\u3055\u3044\u3002\u685F\u6A4B\u306B\u904B\u4F11\u3063\u3066\u2026\u2026\u3002|\u7121\u7DDA\u3000\u9AD8\u702C>\u2026\u2026\u70B9\u706F\u3001\u78BA\u8A8D\u3002\u305D\u3061\u3089\u304B\u3089\u2026\u2026\u4F55\u5217\u3001\u898B\u3048\u2026\u2026\u307E\u3059\u304B\u3002|\u4F55\u306E\u8A71\u3067\u3059\u304B\uFF1F|\u7121\u7DDA\u3000\u9AD8\u702C>\u5317\u2026\u2026\u6C34\u5E73\u7DDA\u2026\u2026\u7D76\u5BFE\u306B\u3001\u5149\u306E\u4E2D\u2026\u2026\u30B6\u30B6\u30C3\u2026\u2026\u3002","\u7121\u7DDA\u306E\u5468\u6CE2\u6570\u3092\u5408\u308F\u305B\u308B"),Gs("\u6D77\u306E\u4E0B\u304B\u3089\u3001\u3053\u3063\u3061\u3092\u898B\u4E0A\u3052\u3066\u3044\u308B\u3002|\u4E00\u3064\u305A\u3064\u6D88\u3048\u3066\u3044\u304F\u3002\u7AEF\u304B\u3089\u9806\u756A\u306B\u3002\u5CF6\u306B\u5411\u304B\u3063\u3066\u3002"),te("north","\u5317\u306E\u89B3\u6E2C\u5668\u304B\u3089\u6700\u5F8C\u306E\u8A18\u9332\u3092\u56DE\u53CE","\u89B3\u6E2C\u5668 \uFF23>\u925B\u76F4\u5909\u4F4D\u3000\u8A08\u6E2C\u9650\u754C\u3002\u6392\u51FA\u958B\u59CB\u307E\u3067 06:00:00|\u91D1\u5C5E\u306E\u811A\u304C\u3001\u71B1\u304F\u3066\u89E6\u308C\u306A\u3044\u3002\u5730\u9762\u306E\u5965\u3067\u8B66\u7B1B\u304C\u9CF4\u3063\u3066\u3044\u308B\u3002"),ks("\u9AD8\u702C\u3055\u3093\u3002\u304A\u9858\u3044\u3067\u3059\u3001\u4ECA\u3059\u3050\u8FCE\u3048\u3092\u3002|\u7121\u7DDA\u3000\u9AD8\u702C>\u2026\u2026\u671D\u2026\u2026\u5916\u3078\u3002\u8DB3\u5143\u2026\u2026\u3054\u6CE8\u610F\u2026\u2026\u3002|\u7121\u7DDA>\u30B6\u30C3\u2026\u2026\u30B6\u30C3\u2026\u2026\u3002|\u3082\u3046\u8AB0\u3082\u51FA\u306A\u3044\u3002\u660E\u65E5\u3001\u3042\u306E\u624B\u5E33\u306E\u6700\u5F8C\u306E\u30DA\u30FC\u30B8\u306B\u306A\u308B\u3002"),Ur("\u9784\u3092\u62B1\u3044\u3066\u6A2A\u306B\u306A\u3063\u305F\u3002|\u591C\u660E\u3051\u524D\u3002\u5CF6\u3054\u3068\u5927\u304D\u304F\u50BE\u304F\u5922\u3092\u898B\u305F\u3002|\u5922\u306E\u4E2D\u3067\u3001\u8AB0\u304B\u304C\u5E95\u306E\u6813\u3092\u629C\u3044\u305F\u3002")],[te("window","\u7A93\u304B\u3089\u5916\u3092\u78BA\u304B\u3081\u308B","\u2026\u2026\u6CE2\u306E\u97F3\u304C\u3057\u306A\u3044\u3002|\u6D77\u304C\u3001\u306A\u3044\u3002"),Wi("\u7121\u7DDA\u3000\u9AD8\u702C>\u304A\u306F\u3088\u3046\u3054\u3056\u3044\u307E\u3059\u3002\u6700\u5F8C\u306E\u64AE\u5F71\u3092\u304A\u9858\u3044\u3057\u307E\u3059\u3002|\u6D77\u304C\u306A\u3044\u3093\u3067\u3059\u3088\u3002\u4F55\u3092\u64AE\u308C\u3070\u3044\u3044\u3093\u3067\u3059\u304B\u3002|\u7121\u7DDA\u3000\u9AD8\u702C>\u3044\u3064\u3082\u3068\u540C\u3058\u5834\u6240\u3092\u3002\u30EC\u30F3\u30BA\u306E\u4E2D\u5FC3\u306B\u3042\u308B\u3082\u306E\u3092\u3001\u3088\u304F\u899A\u3048\u3066\u304A\u3044\u3066\u304F\u3060\u3055\u3044\u3002"),Gs("\u56DB\u89D2\u3044\u3001\u91D1\u5C5E\u306E\u2026\u2026\u6249\u3060\u3002|\u4F50\u4F2F\u3055\u3093\u306E\u5199\u771F\u3068\u540C\u3058\u3002\u7E01\u306E\u767D\u3044\u5149\u304C\u3001\u3053\u3061\u3089\u304B\u3089\u3067\u3082\u898B\u3048\u308B\u3002"),ks("\u7121\u7DDA\u3000\u9AD8\u702C>\u4E03\u679A\u3001\u78BA\u304B\u306B\u53D7\u9818\u3057\u307E\u3057\u305F\u3002\u6700\u5F8C\u306E\u696D\u52D9\u3067\u3059\u3002\u5317\u306E\u5CAC\u304B\u3089\u6D77\u5E95\u306B\u964D\u308A\u3066\u3001\u6249\u307E\u3067\u304A\u8D8A\u3057\u304F\u3060\u3055\u3044\u3002|\u50D5\u3082\u3001\u5BFE\u5FDC\u6E08\u307F\u306B\u3059\u308B\u3093\u3067\u3059\u304B\u3002|\u7121\u7DDA\u3000\u9AD8\u702C>\u2026\u2026\u76F4\u63A5\u304A\u8A71\u3057\u3057\u307E\u3057\u3087\u3046\u3002\u5411\u3053\u3046\u5074\u3067\u3001\u304A\u5F85\u3061\u3057\u3066\u3044\u307E\u3059\u3002"),te("north","\u5317\u306E\u5CAC\u304B\u3089\u6D77\u5E95\u3078\u306E\u9053\u3092\u63A2\u3059","\u6FE1\u308C\u305F\u5CA9\u808C\u306B\u3001\u767D\u3044\u8A98\u5C0E\u706F\u304C\u7D9A\u3044\u3066\u3044\u308B\u3002|\u9060\u304F\u3067\u4F55\u304B\u304C\u9CF4\u3044\u305F\u3002\u3082\u3046\u6CF3\u3052\u308B\u5834\u6240\u306A\u3093\u3066\u3001\u3069\u3053\u306B\u3082\u306A\u3044\u306E\u306B\u3002"),te("wreck","\u767D\u3044\u706F\u3092\u305F\u3069\u308A\u6C88\u6CA1\u8239\u3092\u8ABF\u3079\u308B","\u8239\u4F53\u306E\u540D\u524D\u304C\u8AAD\u3081\u308B\u3002\u521D\u65E5\u306B\u4E57\u3063\u3066\u304D\u305F\u8239\u3060\u3002|\u5857\u88C5\u306E\u4E0B\u304B\u3089\u9306\u304C\u6D6E\u304D\u51FA\u3066\u3044\u308B\u3002\u4F55\u5E74\u3082\u524D\u304B\u3089\u6C88\u3093\u3067\u3044\u305F\u307F\u305F\u3044\u306B\u3002"),te("gate","\u5317\u306E\u6D77\u5E95\u306B\u3042\u308B\u6249\u3092\u958B\u304F","\u9375\u304C\u3001\u5185\u5074\u304B\u3089\u5916\u308C\u305F\u3002|\u51B7\u305F\u3044\u7A7A\u6C17\u304C\u8DB3\u5143\u3078\u6D41\u308C\u3066\u304F\u308B\u3002\u968E\u6BB5\u306E\u5965\u306B\u3001\u9752\u3044\u5149\u3002","enter"),te("scan","\u968E\u6BB5\u3092\u4E0B\u308A\u3001\u5165\u57DF\u7AEF\u672B\u3092\u8ABF\u3079\u308B","\u5165\u57DF\u7AEF\u672B>\u5916\u90E8\u89B3\u6E2C\u54E1 008\u3000\u7167\u5408\u5B8C\u4E86\u3002\u547C\u5438\u74B0\u5883\u3092\u8ABF\u6574\u6E08\u307F\u3002|\u5165\u57DF\u7AEF\u672B>\u89B3\u6E2C\u5C64\u306E\u6C34\u91CF\u306F\u73FE\u5728 0 \uFF05\u3002\u5E30\u9084\u6642\u306E\u518D\u5145\u586B\u306B\u3054\u6CE8\u610F\u304F\u3060\u3055\u3044\u3002|\u6570\u5B57\u306E\u6A2A\u306B\u4E26\u3076\u6587\u5B57\u304C\u3001\u898B\u3066\u3044\u308B\u3046\u3061\u306B\u65E5\u672C\u8A9E\u306B\u5909\u308F\u3063\u3066\u3044\u304F\u3002"),te("tank","\u5DE6\u306E\u53CE\u5BB9\u69FD\u3067\u751F\u4F53\u8A18\u9332\u3092\u8AAD\u3080","\u751F\u4F53\u8A18\u9332>\u6CBF\u5CB8\u7A2E\u3000\u9069\u5FDC\u8A66\u9A13 41\u3002\u9C13\u306B\u4EE3\u308F\u308B\u6FFE\u904E\u5668\u3092\u88C5\u7740\u3002\u5927\u6C17\u4E2D\u3067\u306E\u6D3B\u52D5\u6642\u9593\u3092\u5EF6\u9577\u3002|\u30AC\u30E9\u30B9\u306E\u5411\u3053\u3046\u306E\u89E6\u624B\u304C\u3001\u6307\u306E\u52D5\u304D\u306B\u5408\u308F\u305B\u3066\u4F38\u3073\u305F\u3002|\u751F\u4F53\u8A18\u9332>\u9678\u4E0A\u3067\u306E\u79FB\u52D5\u306B\u6210\u529F\u3002\u6B21\u6BB5\u968E\u306F\u5E02\u8857\u5730\u74B0\u5883\u3078\u306E\u9806\u5FDC\u3002"),te("control","\u53F3\u5074\u306E\u6D77\u6D0B\u5236\u5FA1\u5353\u3092\u8ABF\u3079\u308B","\u5236\u5FA1\u5C65\u6B74>\u7B2C\uFF15\u65E5\u3000\u8868\u5C64\u306E\u56FA\u5B9A\u3002\u533A\u753B\u5358\u4F4D\u306E\u6607\u964D\u3002\u5916\u90E8\u753B\u50CF\u3068\u540C\u671F\u3002|\u5236\u5FA1\u5C65\u6B74>\u7B2C\uFF16\u65E5\u3000\u8A98\u5C0E\u683C\u5B50\u70B9\u706F\u3002\u7B2C\uFF17\u65E5\u3000\u5168\u6C34\u91CF\u3092\u4E0B\u5C64\u306B\u8EE2\u9001\u3002|\u3042\u306E\u5149\u306F\u3001\u6D77\u306E\u5E95\u306B\u8D70\u308B\u914D\u7BA1\u306E\u4F4D\u7F6E\u3060\u3063\u305F\u3002\u5CF6\u306E\u4E0B\u306B\u3001\u3082\u3046\u4E00\u3064\u6D77\u304C\u3042\u308B\u3002"),te("whalelog","\u5DE8\u5927\u53CE\u5BB9\u533A\u753B\u306E\u89B3\u6E2C\u7A93\u3078\u9032\u3080","\u2026\u2026\u3044\u305F\u3002\u3042\u306E\u50B7\u3060\u3002|\u653E\u6D41\u8A18\u9332>\u642C\u9001\u4F53 01\u3002\u4E09\u65E5\u76EE\u3001\u5916\u6D0B\u3078\u4E00\u6642\u653E\u6D41\u3002\u8DF3\u8E8D\u5F8C\u306B\u56DE\u53CE\u3002\u89B3\u6E2C\u5854\u3068\u306E\u63A5\u89E6\u306A\u3057\u3002|\u653E\u6D41\u8A18\u9332>\u5916\u90E8\u5199\u771F\u306B\u3088\u308A\u59FF\u52E2\u3092\u88DC\u6B63\u3002\u80CC\u90E8\u64CD\u7E26\u5E2D\u306E\u53D6\u4ED8\u3092\u8A31\u53EF\u3002|\u64CD\u7E26\u5E2D\u2026\u2026\uFF1F\u3000\u8AB0\u3092\u4E57\u305B\u308B\u3064\u3082\u308A\u3060\u3002"),te("office","\u901A\u4FE1\u5353\u3067\u97F3\u58F0\u8A18\u9332\u3092\u5FA9\u5143\u3059\u308B","\u901A\u4FE1\u8A18\u9332\u3000\u9AD8\u702C>\u3053\u3061\u3089\u5730\u4E0A\u9023\u7D61\u54E1\u3001\u9AD8\u702C\u3002\u4E03\u65E5\u5206\u306E\u5916\u90E8\u753B\u50CF\u3092\u8EE2\u9001\u3057\u307E\u3059\u3002\u89B3\u6E2C\u54E1\u306F\u3053\u308C\u304B\u3089\u4E0B\u3078\u3002|\u901A\u4FE1\u8A18\u9332\u3000\u9AD8\u702C>\u306F\u3044\u3001\u4EBA\u9593\u3067\u3059\u3002\u79C1\u3068\u540C\u3058\u3002\u2026\u2026\u3048\u3048\u3001\u6761\u4EF6\u306F\u79C1\u306E\u65B9\u304B\u3089\u8AAC\u660E\u3057\u3066\u3042\u308A\u307E\u3059\u3002|\u901A\u4FE1\u8A18\u9332\u3000\u9AD8\u702C>\u3044\u3048\u3002\u305D\u3053\u307E\u3067\u306F\u3001\u307E\u3060\u3002|\u5F8C\u308D\u3067\u3001\u4F55\u304B\u304C\u6C34\u304B\u3089\u9019\u3044\u51FA\u3057\u305F\u3002"),te("mind","\u6700\u6DF1\u90E8\u306E\u5149\u306B\u8FD1\u3065\u304F","","contact")]],Sp=["\uFF1F\uFF1F\uFF1F>\u2026\u2026\u3002","\u2026\u2026\u3002","\uFF1F\uFF1F\uFF1F>\u805E\u3053\u3048\u308B\u304B\u3002","\u306F\u3044\u3002","\uFF1F\uFF1F\uFF1F>\u3088\u304B\u3063\u305F\u3002\u3053\u308C\u3001\u53E3\u304C\u3069\u3053\u304B\u5206\u304B\u308A\u3065\u3089\u3044\u307F\u305F\u3044\u3067\u306D\u3002\u305F\u3044\u3066\u3044\u7686\u3001\u305D\u3063\u3061\u306E\u52A0\u6E7F\u5668\u306B\u8FD4\u4E8B\u3059\u308B\u3093\u3060\u3002","\u6D77\u306E\u7BA1\u7406\u8005>\u6D77\u306E\u7BA1\u7406\u3092\u3057\u3066\u3044\u308B\u3002\u307E\u305A\u306F\u4E03\u65E5\u9593\u3001\u3054\u82E6\u52B4\u3060\u3063\u305F\u3002\u541B\u306E\u5199\u771F\u3001\u52A9\u304B\u3063\u305F\u3088\u3002","\u3042\u306E\u5B9F\u9A13\u306E\u305F\u3081\u306B\u3001\u50D5\u3092\uFF1F","\u6D77\u306E\u7BA1\u7406\u8005>\u4E0B\u304B\u3089\u3060\u3068\u6C34\u9762\u306E\u88CF\u3057\u304B\u898B\u3048\u306A\u3044\u3060\u308D\u3046\u3002\u9BE8\u304C\u3069\u308C\u3060\u3051\u51FA\u305F\u304B\u3001\u6D77\u304C\u304D\u3061\u3093\u3068\u6B62\u307E\u3063\u305F\u304B\u3002\u5916\u304B\u3089\u306E\u4E00\u679A\u304C\u8981\u308B\u3002","\u6D77\u306E\u7BA1\u7406\u8005>\u9AD8\u702C\u541B\u3082\u541B\u3068\u540C\u3058\u4EBA\u9593\u3060\u3002\u4E8B\u60C5\u3092\u8A71\u3057\u305F\u3089\u3001\u5730\u4E0A\u3067\u306E\u63A1\u7528\u3068\u9023\u7D61\u3092\u5F15\u304D\u53D7\u3051\u3066\u304F\u308C\u3066\u306D\u3002","\u4F55\u3092\u3059\u308B\u3064\u3082\u308A\u3067\u3059\u304B\u3002","\u6D77\u306E\u7BA1\u7406\u8005>\u541B\u304C\u4E8C\u65E5\u76EE\u306B\u62FE\u3063\u305F\u888B\u3002\u3042\u308C\u3092\u4ECA\u671D\u3001\u3046\u3061\u306E\u30A6\u30DF\u30AC\u30E1\u304C\u307E\u305F\u98DF\u3079\u304B\u3051\u305F\u3002\u4ECA\u6708\u3067\u4F55\u5EA6\u76EE\u3060\u3068\u601D\u3046\uFF1F","\u6D77\u306E\u7BA1\u7406\u8005>\u7A7A\u304D\u7F36\u306B\u982D\u304C\u306F\u307E\u3063\u305F\u30BF\u30B3\u3002\u7DB2\u304C\u53D6\u308C\u306A\u3044\u9BE8\u3002\u7247\u4ED8\u3051\u3066\u3082\u3001\u6B21\u306E\u6F6E\u3067\u307E\u305F\u6765\u308B\u3002\u4F55\u5341\u5E74\u3082\u3060\u3002","\u6D77\u306E\u7BA1\u7406\u8005>\u4E00\u5EA6\u3001\u5730\u4E0A\u306E\u9023\u4E2D\u306B\u3082\u75DB\u3044\u76EE\u3092\u898B\u3066\u3082\u3089\u3046\u3002\u3053\u3063\u3061\u304B\u3089\u51FA\u5411\u3044\u3066\u3001\u5168\u90E8\u3001\u6301\u3061\u4E3B\u306E\u7384\u95A2\u306B\u8FD4\u3059\u3002","\u3042\u306E\u5927\u304D\u3055\u306E\u30AF\u30B8\u30E9\u3067\uFF1F","\u6D77\u306E\u7BA1\u7406\u8005>\u5206\u5225\u306F\u3053\u3063\u3061\u3067\u6E08\u307E\u305B\u305F\u3002\u305D\u3053\u306F\u3061\u3083\u3093\u3068\u3059\u308B\u3002","\u6D77\u306E\u7BA1\u7406\u8005>\u554F\u984C\u304C\u4E00\u3064\u3042\u308B\u3002\u5730\u4E0A\u306E\u4EA4\u5DEE\u70B9\u3001\u53F3\u6298\u306E\u30BF\u30A4\u30DF\u30F3\u30B0\u304C\u3088\u304F\u5206\u304B\u3089\u306A\u3044\u3002","\u6D77\u306E\u7BA1\u7406\u8005>\u541B\u3001\u904B\u8EE2\u3067\u304D\u308B\uFF1F"],wp=[["\u64CD\u7E26\u5E2D>\u642C\u9001\u4F53 01\u3001\u5730\u4E0A\u3078\u3002\u53F3\u6298\u3057\u307E\u3059\u3002","\u30A6\u30A4\u30F3\u30AB\u30FC\u3001\u3069\u3053\u3060\u3053\u308C\uFF01\uFF1F"],["\u6D77\u306E\u7BA1\u7406\u8005>\u96A3\u306E\u30A4\u30EB\u30AB\u306B\u3064\u3044\u3066\u3044\u3063\u3066\u3002\u5148\u9031\u5165\u3063\u305F\u4EBA\u3001\u3082\u3046\u9053\u3092\u899A\u3048\u3066\u308B\u304B\u3089\u3002"],["\u30A4\u30EB\u30AB\u306E\u64CD\u7E26\u58EB>\u3042\u3001\u4ECA\u9031\u306E\u4EBA\uFF1F\u3000\u3069\u3046\u3082\u3002\u4F50\u4F2F\u3067\u3059\u3002","\u4F50\u4F2F\u2026\u2026\u6E4A\uFF1F\u3000\u3042\u306E\u624B\u5E33\u306E\u2026\u2026","\u304A\u524D\u3001\u751F\u304D\u3066\u305F\u3093\u304B\u30FC\u3044\uFF01"],["\u4F50\u4F2F>\u3046\u3093\u3002\u624B\u5E33\u66F8\u3044\u3066\u305F\u3089\u3001\u5185\u5074\u304B\u3089\u30C9\u30A2\u958B\u3044\u3066\u3055\u3002\u8AAC\u660E\u805E\u3044\u3066\u3001\u305D\u306E\u5834\u3067\u5165\u793E\u3002","\u5E30\u308A\u306E\u5207\u7B26\u3082\u8CA1\u5E03\u3082\u7F6E\u3044\u305F\u307E\u307E\u3067\uFF01\uFF1F","\u4F50\u4F2F>\u3060\u3063\u3066\u7D66\u6599\u3001\u6841\u304C\u4E8C\u3064\u9055\u3046\u3093\u3060\u3088\u3002\u5B9F\u5BB6\u306E\u5C4B\u6839\u3069\u3053\u308D\u304B\u5546\u5E97\u8857\u3054\u3068\u76F4\u305B\u308B\u3088\u3002","\u2026\u2026\u308F\u304B\u308B\u3002"],["\u7121\u7DDA\u3000\u9AD8\u702C>\u304A\u4E8C\u4EBA\u3068\u3082\u3001\u4ECA\u65E5\u306E\u696D\u52D9\u3067\u3059\u3002\u5730\u4E0A\u306E\u5199\u771F\u3092\u4E00\u679A\u304A\u9858\u3044\u3057\u307E\u3059\u3002","\u4F50\u4F2F>\u3058\u3083\u3001\u7B11\u3063\u3066\u30FC\uFF01","\u305D\u3063\u3061\u304C\u64AE\u308B\u3093\u304B\u30FC\u3044\uFF01"]];var Xi={gloves:"\u8ECD\u624B",sacks:"\u5206\u5225\u888B",brush:"\u30D6\u30E9\u30B7",cloth:"\u96D1\u5DFE",torch:"\u61D0\u4E2D\u96FB\u706F",tester:"\u30C6\u30B9\u30BF\u30FC",box:"\u5DE5\u5177\u7BB1",driver:"\u30C9\u30E9\u30A4\u30D0\u30FC",wrench:"\u30EC\u30F3\u30C1",fuse:"\u4E88\u5099\u30D2\u30E5\u30FC\u30BA",kit:"\u89B3\u6E2C\u5668 \xD73",cells:"\u4E88\u5099\u96FB\u6C60"},Vs={homeRack:Object.keys(Xi).slice(0,6),westRack:Object.keys(Xi).slice(6)},ea=i=>Vs.homeRack.includes(i)?"homeRack":"westRack";var di=["east","west","north"],Mc=["bottle","can","bag","glass","seal"],Tp=[];for(let i=1;i<=7;i++){let t=Tp[i]=[],e=(o,a,c="board",l="",h="",u="",f="",d=[])=>{let g=qe[i][a],v={...g,key:o,i:a,pre:c?c.split(" "):[],need:l?l.split(" "):[],work:h,label:u||g.label,id:f||g.id,extra:d};return a<0&&Object.assign(v,{lines:[],fx:""}),t.push(v),v};i===7&&e("window",0,""),e("call",i===7?1:0,i===7?"window":"","","radio"),e("board",-1,"call","","","\u5BBF\u820E\u5165\u53E3\u306E\u63B2\u793A\u677F\u3067\u6307\u793A\u66F8\u3092\u53D6\u308B","board");let n=(o,a="board")=>e("photo",o,a),s=()=>e("lens",-1,"board","cloth brush","clean","\u706F\u53F0\u4E0A\u968E\u306E\u30EC\u30F3\u30BA\u3092\u4E21\u9762\u6E05\u6383","lens"),r=o=>e("report",o,t.map(a=>a.key).join(" "),"","radio");if(i===1&&(e("bedcheck",1),e("water",2),e("food",3),e("stock",4,"food"),e("manual",5),e("inspect",6,"board","tester","volts"),s(),n(7,"manual lens"),r(8)),i===2){for(let[o,a]of Mc.entries())e(a,o<3?o+1:-1,"board","gloves sacks","trash",["\u897F\u6D5C\u5357\u7AEF\u3000\u5BB9\u5668","\u897F\u6D5C\u4E2D\u592E\u3000\u7A7A\u304D\u7F36","\u5317\u897F\u306E\u5CA9\u5834\u3000\u888B","\u897F\u6D5C\u5357\u5BC4\u308A\u3000\u30AC\u30E9\u30B9\u74F6","\u897F\u6D5C\u5317\u5BC4\u308A\u3000\u6F02\u7740\u7269"][o],a);e("collect",4,Mc.join(" "),"sacks","tie","\u897F\u5009\u5EAB\u524D\u3067\u888B\u3092\u9589\u3058\u3066\u56DE\u53CE\u7BB1\u3078"),n(5),e("compare",6,"photo","","desk"),r(7)}if(i===3&&(e("tide",1),e("spares",4,"board","","","\u897F\u5009\u5EAB\u3067\u4E88\u5099\u54C1\u3092\u78BA\u4FDD\u3059\u308B","tool-fuse"),n(2,"tide"),e("repair",3,"photo spares","box driver fuse tester","repair","\u6771\u306E\u767A\u96FB\u6A5F\u3092\u4FEE\u7406\u30FB\u518D\u59CB\u52D5","motor",[5,6]).lines=qe[i][5].lines.concat(qe[i][6].lines),e("pier",7,"repair"),r(8)),i===4&&(s(),e("store",1,"board","gloves","store","\u897F\u5009\u5EAB\u306E\u8377\u3092\u52D5\u304B\u3057\u4E2D\u3092\u8ABF\u3079\u308B","crate",[2,3]).lines=[...qe[i][1].lines,...qe[i][2].lines,...qe[i][3].lines],e("prints",4,"store"),e("ticket",5,"store"),n(6,"ticket prints lens"),r(7),e("knock",8,"report")),i===5&&(e("instruments",1,"board","","","\u897F\u5009\u5EAB\u3067\u89B3\u6E2C\u5668\u3092\u53D7\u3051\u53D6\u308B","tool-kit"),di.forEach((o,a)=>e(o,a+2,"instruments","kit wrench cells","tripod",["\u6771\u5CB8 \uFF21\u3000\u65B9\u4F4D 090\xB0","\u897F\u5CB8 \uFF22\u3000\u65B9\u4F4D 270\xB0","\u5317\u5CAC \uFF23\u3000\u65B9\u4F4D 000\xB0"][a])),n(7,di.join(" ")),r(8)),i===6&&(e("sort",1,"board","","desk"),e("pack",2),e("pier",3),e("supply",4,"board","tester","volts"),e("static",5,"sort pack pier supply","","radio"),n(6,"static"),e("retrieve",7,"photo","torch"),r(8)),i===7){n(2),r(3);let o="report";for(let a=4;a<qe[7].length;a++){let c=qe[7][a].id;e(c,a,o,c==="gate"?"torch":""),o=c}}else e("sleep",qe[i].length-1,i===4?"knock":"report")}var Si=i=>Tp[i.day],Dy=(i,t)=>Si(i).find(e=>e.key===t),Zt=(i,t)=>i.jobs[t]==="done",bc=(i,t)=>!Zt(i,t.key)&&t.pre.every(e=>Zt(i,e)),Fr=i=>Si(i).filter(t=>bc(i,t)),Eu=(i,t)=>t.need.filter(e=>!i.bag.includes(e)),Sc=i=>i.day===3&&Zt(i,"photo")&&!Zt(i,"repair");function wc(i,t){return["call","board","window","sleep"].includes(t.key)?!1:i.day===3&&["repair","pier"].includes(t.key)?Zt(i,"photo"):i.day===4&&["ticket","prints","knock"].includes(t.key)?t.key==="knock"?Zt(i,"report"):Zt(i,"store"):i.day===7&&t.i>=4?Zt(i,"report")&&(t.i<=6||Zt(i,"gate")&&t.i<=i.step):!0}function Ru(i){let t=Fr(i);return t.find(e=>e.key===i.pin)||t[0]||Si(i).at(-1)}function na(i){for(let t of Si(i))!i.jobs[t.key]&&(bc(i,t)||Zt(i,"board")&&wc(i,t))&&(i.jobs[t.key]="accepted");i.step=Math.max(0,(Fr(i)[0]||Si(i).at(-1)).i),i.pin&&Zt(i,i.pin)&&(i.pin=null)}function Ap(i,t){i.jobs[t.key]="done";for(let e of[t.i,...t.extra])e>=0&&!i.records.includes(i.day+"-"+e)&&i.records.push(i.day+"-"+e);t.key==="collect"&&us(i,"sacks"),t.key==="repair"&&us(i,"fuse"),i.day===5&&di.every(e=>Zt(i,e))&&(us(i,"kit"),us(i,"cells")),na(i)}function us(i,t){i.bag=i.bag.filter(e=>e!==t),i.spent.includes(t)||i.spent.push(t)}var ia=i=>[...new Set(Si(i).flatMap(t=>t.need))];function sa(i,t){return Object.assign(i,{version:2,day:t,step:0,pos:null,jobs:{},partial:{},pin:null,bag:[],spent:[],bike:{x:3.8,z:19.7,yaw:-Math.PI/2,ride:!1,loaded:!1},radio:i.radio||{power:!1,mhz:154,fine:2,trim:1}}),na(i),i}function Tc(i){let t=i.day,e=i.step,n=i.pos,s=sa({...i},t);s.pos=n;for(let r of Si(s))r.i>=0&&Math.max(r.i,...r.extra)<e&&(s.jobs[r.key]="done");return Zt(s,"call")&&(s.jobs.board="done",s.radio={power:!0,mhz:156,fine:8,trim:3},s.bag=ia(s),t===3&&(s.jobs.spares="done"),t===5&&(s.jobs.instruments="done"),t===2&&e>=4&&(s.jobs.glass="done",s.jobs.seal="done"),s.photos.length===t&&Dy(s,"lens")&&(s.jobs.lens="done"),t===4&&e>1&&e<4&&(s.partial.store={moved:!0,rope:e>=3}),t===3&&e>5&&(s.partial.repair={off:!0,bolts:[1,1,1,1],open:!0,found:!0,removed:!0,fitted:!0}),Zt(s,"repair")&&us(s,"fuse"),Zt(s,"collect")&&us(s,"sacks"),t===5&&di.every(r=>Zt(s,r))&&(us(s,"cells"),us(s,"kit"))),na(s),s}var Ac="nagi.1",Cu=()=>sa({version:1,day:1,step:0,photos:[],records:[],pos:null,clear:!1},1),Ep={master:65,music:54,env:65,se:64,mouse:45,fov:72,speed:50,bob:35,quality:1};function Rp(i){try{return JSON.parse(localStorage.getItem(i))}catch{return null}}var Be={...Ep},Ny=Rp(Ac+".cfg");for(let i in Ep){let t=Ny?.[i];Number.isInteger(t)&&t>=(i==="fov"?55:0)&&t<=(i==="quality"?2:100)&&(Be[i]=t)}function ra(i){try{return i?localStorage.setItem(Ac,JSON.stringify(i)):localStorage.setItem(Ac+".cfg",JSON.stringify(Be)),!0}catch{return!1}}function Iu(){let i=Rp(Ac);if(![1,2].includes(i?.version)||!qe[i.day]?.[i.step]||!Array.isArray(i.records)||!Array.isArray(i.photos)||i.version===2&&(!i.jobs||!i.partial||!i.bike||!i.radio||!Array.isArray(i.bag)||!Array.isArray(i.spent)))return null;let t=i.day-1+Number(i.version===1?i.step>qe[i.day].findIndex(e=>e.fx==="photo"):Zt(i,"photo"));return i.photos.length!==t||i.photos.some(e=>!e?.startsWith("data:image/jpeg"))?null:((!Array.isArray(i.pos)||i.pos.length!==6||!i.pos.every(Number.isFinite)||Math.hypot(i.pos[0],i.pos[1])>171||i.pos[5]!==-1)&&(i.pos=null),i.version===1?Tc(i):(na(i),i))}function Cp(i,t,e){let n=[270,360,450][e],s=Math.min(n/t,3*n/i);return[Math.max(1,Math.round(i*s)),Math.max(1,Math.round(t*s))]}function Ip(i){let t=new Cn(1,1,{minFilter:Ue,magFilter:Ue,generateMipmaps:!1,samples:0,colorSpace:tn}),e=new Fi,n=new zi(-1,1,1,-1,0,1),s=new On({uniforms:{defocus:{value:0},source:{value:t.texture}},depthTest:!1,depthWrite:!1,vertexShader:"void main(){ gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`
      uniform sampler2D source;uniform float defocus;
      const float bayer[16] = float[16](
         0.,  8.,  2., 10.,
        12.,  4., 14.,  6.,
         3., 11.,  1.,  9.,
        15.,  7., 13.,  5.
      );
      void main(){
        ivec2 pixel=ivec2(gl_FragCoord.xy);
        vec3 rgb=sRGBTransferOETF(texelFetch(source,pixel,0)).rgb;
        if(defocus>0.){
          ivec2 d=ivec2(int(defocus),0),limit=textureSize(source,0)-1;
          for(int i=0;i<4;i++){
           rgb+=sRGBTransferOETF(texelFetch(source,clamp(pixel+d,ivec2(0),limit),0)).rgb;
           d=ivec2(-d.y,d.x);
          }
          rgb*=.2;
        }
        float luma=dot(rgb, vec3(.299,.587,.114));
        // Cooler shadow tones, warm lamps. Retain contrast around the horizon.
        rgb=mix(vec3(luma),rgb,.84);
        rgb=(rgb-.38)*1.065+.38;
        rgb+=vec3(.016,.032,.055)*(1.-smoothstep(.03,.42,luma));
        rgb+=vec3(.026,.008,-.023)*smoothstep(.6,1.,luma);
        float d=(bayer[(pixel.x & 3)+4*(pixel.y & 3)]-7.5)/16.;
        rgb=floor(clamp(rgb,0.,1.)*31.+.5+d*.74)/31.;
        gl_FragColor=vec4(rgb,1.);
      }`}),r=new Mn(new Xe(2,2),s);return r.frustumCulled=!1,e.add(r),i.info.autoReset=!1,{resize(o,a){t.width===o&&t.height===a||(t.setSize(o,a),i.setSize(o,a,!1))},defocus:s.uniforms.defocus,render(o,a,c){i.info.reset(),i.setRenderTarget(t),i.render(o,a),c&&(i.autoClear=!1,i.clearDepth(),i.render(c.scene,c.camera),i.autoClear=!0),i.setRenderTarget(null),i.render(e,n)}}}function Pp(i){let t=new Image;t.onload=()=>{let e=i.getContext("2d");e.imageSmoothingEnabled=!1,e.drawImage(t,0,0,i.width,i.height)},t.src="title.png"}var Uy=new Map([["wood",[7819320,8543042,9003593,9003078,11765848,10253129,5847340,5456689]],["plaster",[11642250,8681825,6321781,14274218,9581610]],["metal",[2569783,4409418,3491923,4080710,4080704,4744539,1450797]],["stone",[4802121,3619644,5657684,7103321,5327942]],["cloth",[4279891,8275254,6846328]]]),Lp=new Map;for(let[i,t]of Uy)for(let e of t)Lp.set(e,i);function Dp(i){return Lp.get(i)}function Np(i,t,e,n){let s=347;function r(a){return s=Math.imul(16807,s)>>>0,Math.floor(s*a/4294967296)}function o(a,c,l,h,u){t.fillStyle="rgb("+u+","+u+","+u+")",t.fillRect(a,c,l,h)}if(o(0,0,e,n,243),i==="wood")for(let a=0;a<n;a+=16){o(0,a,e,16,225+r(28)),o(0,a,e,1,162),o(0,a+1,e,1,253);let c=8+r(e-16);for(let l=0;l<27;l++){let h=r(e),u=a+2+r(14);o(h,u,3+r(16),1,192+r(61))}for(let l=-2;l<=2;l++){let h=7-Math.abs(l)*3;o(c-h,a+8+l,h*2+1,1,197)}o(c-2,a+8,5,1,155)}else if(i==="metal"){for(let a=0;a<86;a++){let c=r(e),l=r(n);o(c,l,r(6)+1,1,212+r(38))}for(let a of[0,e-1])o(a,0,1,n,179),o(0,a,e,1,179);for(let a of[3,e-5])for(let c of[3,n-5])o(a,c,2,2,135),o(a,c,2,1,254)}else if(i==="cloth"){for(let a=0;a<n;a++)for(let c=a%2;c<e;c+=2)o(c,a,1,1,209);for(let a of[1,n-2])o(0,a,e,1,182)}else{let a=i==="stone";for(let c=0;c<(a?116:44);c++){let l=r(e),h=r(n),u=(a?168:200)+r(50);for(let f=0;f<4;f++)o(l,h,1+r(5),1+r(3),u),l+=r(5)-2,h+=r(4)-1}if(!a)for(let c=0;c<25;c++){let l=r(e),h=r(21);o(l,0,1+r(3),h,212+r(36)),o(l,n-r(11),1+r(5),11,192+r(32))}for(let c=0;c<230;c++)o(r(e),r(n),1,1,180+r(76))}}var Ye=O,qn=2*Math.PI,Pu=75871;function oe(){return Pu=Math.imul(Pu,1664525)+1013904223>>>0,Pu/4294967296}function pt(i,t=0,e=0,n=0){let s=new Li;return i.add(s),s.position.set(t,e,n),s}var Lu=new Map,Du=new Map;function Ec(i,t){return Du.has(i)||Du.set(i,t()),Du.get(i)}var Nu=new Map;function Fy(i){if(!i)return null;if(Nu.has(i))return Nu.get(i);let t=Yn(64,64,(e,n,s)=>Np(i,e,n,s));return Nu.set(i,t),t}function Oy(i){return typeof i=="object"?i:(Lu.has(i)||Lu.set(i,typeof i=="string"&&i[0]==="!"?new We({color:i.slice(1)}):new Ps({color:i,map:Fy(Dp(i)),flatShading:!0,side:Xn})),Lu.get(i))}function Ee(i,t,e,n,s,r,o=1,a=1,c=1){let l=new Mn(t,Oy(e));return l.position.set(n,s,r),l.scale.set(o,a,c),l.castShadow=l.receiveShadow=!l.material.isMeshBasicMaterial&&!l.material.transparent,i.add(l),l}var G=(i,t,e,n,s,r,o,a)=>Ee(i,Ec("box",()=>new rs),t,e,n,s,r,o,a),Ht=(i,t,e,n,s,r,o,a,c=1)=>Ee(i,Ec("ball"+c,()=>new Is(1,Math.min(1,c))),t,e,n,s,r,o,a),lt=(i,t,e,n,s,r,o,a=r,c=8)=>Ee(i,Ec("c"+a/r+"n"+c,()=>new Eo(a/r,1,1,c)),t,e,n,s,r,o,r);function Wt(i,t,e,n,s,r=5){let o=new Ye(...e),a=new Ye(...n),c=lt(i,t,...o.clone().lerp(a,.5).toArray(),s,o.distanceTo(a),s,r);return c.quaternion.setFromUnitVectors(new Ye(0,1,0),a.sub(o).normalize()),c}function Yn(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new wo(n);return s.colorSpace=tn,s.magFilter=Ue,s.minFilter=Rl,s}function ye(i,t,e,n,s,r,o,a="#22373a",c="#ffeec6",l=0){let h=Yn(192,Math.round(192*o/r),(f,d,g)=>{f.fillStyle=a,f.fillRect(0,0,d,g),f.strokeStyle=c,f.lineWidth=1,f.strokeRect(2.5,2.5,d-5,g-5),f.fillStyle=c,f.textAlign="center",f.textBaseline="middle",f.font="bold "+Math.round(g*.58)+'px "Yu Gothic",sans-serif',f.fillText(t,d/2,g*.53,d*.9)}),u=Ee(i,Ec("plane",()=>new Xe),new We({map:h}),e,n,s,r,o,1);return u.rotation.y=l,u}function fs(i,t,e,n,s,r,o){let a=new Vo(t,r,o,1.55);return a.position.set(e,n,s),i.add(a),a}var Up;function Zn(i,t,e,n,s,r){Up??=Yn(32,32,a=>{let c=a.createRadialGradient(16,16,1,16,16,16);c.addColorStop(0,"white"),c.addColorStop(.23,"#ffffff66"),c.addColorStop(1,"#ffffff00"),a.fillStyle=c,a.fillRect(0,0,32,32)});let o=new yo(new br({map:Up,color:t,transparent:!0,blending:Us,depthWrite:!1}));return o.position.set(e,n,s),o.scale.set(r,r,1),i.add(o),o}function ei(i){i.updateWorldMatrix(!0,!0);let t=i.matrixWorld.clone().invert(),e=new Map;i.traverse(n=>{if(!n.isMesh||n.material.transparent||n.isInstancedMesh)return;let s=n.geometry.id+"_"+n.material.id;e.has(s)||e.set(s,[]),e.get(s).push(n)});for(let n of e.values()){if(n.length<3)continue;let s=n[0],r=new Es(s.geometry,s.material,n.length);r.castShadow=s.castShadow,r.receiveShadow=s.receiveShadow,n.forEach((o,a)=>{r.setMatrixAt(a,t.clone().multiply(o.matrixWorld)),o.removeFromParent()}),i.add(r)}}var Fp=`
uniform float time,mode,sw,shadow,dark,photo;
uniform vec3 top,horizon,sun;
varying vec3 world;
float hash(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
float fbm(vec2 p){return noise(p)*.5+noise(p*2.1)*.27+noise(p*4.3)*.15+noise(p*9.)*.08;}
float block(vec2 p){vec2 q=abs(p-vec2(0.,-94.));return (1.-smoothstep(41.,43.,q.x))*(1.-smoothstep(16.,18.,q.y));}
float wave(vec2 p){
 if(mode>0.5&&mode<2.5)return mode>1.5?block(p)*5.*(.5+.5*sin(time*1.33)):0.;
 float r=length(p-vec2(0.,-108.));
 return sin(p.x*.41+p.y*.55+time)*.16+sin(p.y*.78-time*1.3)*.15+sin(p.x*.9+p.y*1.1+time*2.)*.065+
 sw*exp(-r*r*.00052)*10.+shadow*2.*sin(r*.32-time*4.)*exp(-abs(r-62.)*.022);}
`,By=`
void main(){
 vec3 d=normalize(world-cameraPosition);float y=max(.001,d.y);
 vec2 p=d.xz/(y+.06)*1.65+vec2(time*.009,0.);
 float cloud=fbm(p+fbm(p*1.4));
 cloud=floor(cloud*23.+.5)/23.;
 vec3 color=mix(horizon,top,pow(y,.54));
 color=mix(color,mix(top*.49,horizon*.93,smoothstep(.41,.78,cloud)),smoothstep(.36,.62,cloud)*smoothstep(.01,.2,y)*.92);
 float l=max(dot(sun,d),0.);
 color+=vec3(1.,.74,.43)*(pow(l,22.)*.24+pow(l,440.)*.44+smoothstep(.99948,.99954,l)*.86)*(1.-dark*.69);
 color+=dark*step(.998,hash(floor(p*190.)))*smoothstep(.14,.7,y);
 gl_FragColor=sRGBTransferEOTF(vec4(color,1.));
}`,zy=`
void main(){
 vec3 v=normalize(cameraPosition-world);vec2 p=world.xz;float dist=distance(world,cameraPosition);
 vec3 n=normalize(cross(dFdx(world),dFdy(world)));if(n.y<0.)n=-n;
 if(mode<.5||mode>2.5){float s=time*.36;
 vec2 tile=floor(p*vec2(3.,6.))/vec2(3.,6.);
 n=normalize(n+vec3(noise(tile*2.-s)-.5,0.,fbm(tile*vec2(1.5,4.)+s)-.5)*.25);}
 vec3 r=reflect(-v,n);
 float f=pow(1.-max(0.,dot(v,n)),3.);
 float shine=max(0.,dot(r,sun));
 vec3 c=mix(vec3(.043,.21,.25)*(1.-.76*dark),mix(horizon,top,max(0.,r.y)),.14+.75*f);
 float sparkle=pow(shine,240.)+pow(shine,32.)*.19;
 c+=vec3(1.,.82,.56)*floor(sparkle*12.+.5)/12.*(1.-dark*.46);
 if(mode>.5&&mode<2.5)c=mix(horizon,top,sqrt(max(0.,r.y)))*(.74+.22*fbm(r.xz/(r.y+.06)*2.+time*.006));
 else c+=smoothstep(.26,.48,world.y)*.27*(.3+noise(p*3.));
 if(mode>2.5&&p.y< -57.&&p.y> -178.&&abs(p.x)<103.){
 float h=length(mod(p+10.,20.)-10.);c+=vec3(.22,1.,.94)*(.52+.29*sin(time*1.6+p.y*.057))*(exp(-h*.29)+1.-smoothstep(.8,2.7,h));}
 if(photo>.5){vec2 q=p-vec2(0.,-109.);q.y+=q.x*.26+3.*noise(p*.12);c*=.19+.81*smoothstep(.55,1.15,length(q/vec2(74.,17.)));}
 c*=1.-shadow*.68;
 gl_FragColor=sRGBTransferEOTF(vec4(mix(c,horizon,smoothstep(75.,520.,dist)*.94),1.));
}`;function Op(i){let t=new _c({canvas:i,antialias:!1,powerPreference:"high-performance"}),e=Ip(t);t.shadowMap.type=Fh,t.shadowMap.autoUpdate=!1;let n=new Fi,s=new vn(72,1,.055,1e3),r=new Ls(13230067,8417382,1.6),o=new Ds(16772557,2);n.add(r,o),Object.assign(o.shadow.camera,{left:-38,right:38,bottom:-38,top:38,near:.1,far:160}),o.castShadow=!0,o.shadow.mapSize.set(1024,1024),o.shadow.normalBias=.028,o.shadow.bias=-25e-5,n.fog=new go(9613756,.005);let a={};for(let M of["time","mode","sw","shadow","dark","photo"])a[M]={value:0};for(let M of["top","horizon","sun"])a[M]={value:new Ye};function c(M,y){return new On({uniforms:a,side:Xn,vertexShader:Fp+`
 void main(){world=(modelMatrix*vec4(position,1.)).xyz;`+(y?"world.y=wave(world.xz);":"")+`
 gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);}`,fragmentShader:Fp+M})}let l=Ee(n,new Oo(750,20,12),c(By,!1),0,0,0),h=new Xe(1300,1300,224,224);h.rotateX(-Math.PI/2);let u=h.attributes.position;for(let M=0;M<u.count;M++)for(let y of["X","Z"]){let E=u["get"+y](M)/650;u["set"+y](M,E*145+E**5*505)}let f=Ee(n,h,c(zy,!0),0,0,0);l.castShadow=f.castShadow=!1;function d(){e.resize(...Cp(innerWidth,innerHeight,Be.quality)),s.aspect=innerWidth/innerHeight,s.updateProjectionMatrix(),t.shadowMap.enabled=Be.quality>0,t.shadowMap.needsUpdate=!0}d(),window.addEventListener("resize",d);let g=[[4086644,15980207,16763280,1.64,2,.24],[2708856,12375251,16773069,1.75,2.12,.55],[3290712,15701097,16752481,.89,2.05,.11],[396572,3230563,8564198,.43,.63,.32],[2702150,11844525,15196874,1.2,1.02,.21],[1055526,2243398,8441564,.64,.31,.5],[2456519,16771796,16770479,2,2.3,.65]];function v(M,y){let[E,S,x,w,P,I]=g[M],D=y?1-Math.exp(-y*.7):1,k=(Y,C)=>Y.lerp(new Ye().fromArray(new Qt(C).convertLinearToSRGB().toArray()),D);k(a.top.value,E),k(a.horizon.value,S),a.dark.value=Pn.lerp(a.dark.value,M===3?1:0,D),a.sun.value.lerp(new Ye(.51,I,-1).normalize(),D).normalize(),o.position.copy(a.sun.value).multiplyScalar(85),o.color.lerp(new Qt(x),D),r.intensity=Pn.lerp(r.intensity,w,D),o.intensity=Pn.lerp(o.intensity,P,D),n.fog.color.lerp(new Qt(S),D),n.fog.density=M===5?.009:M===6?.003:.0049}let p=-1,m=-1;function _(M){(Math.abs(o.position.y-m)>.12||a.time.value-p>.65||a.shadow.value>0)&&(t.shadowMap.needsUpdate=!0,p=a.time.value,m=o.position.y),l.position.copy(s.position),e.render(n,s,M)}return{defocus:e.defocus,renderer:t,scene:n,cam:s,u:a,dome:l,ocean:f,light:o,hemi:r,resize:d,lighting:v,draw:_}}var me=Pn.clamp,Sn=new Set;function Or(){for(let i of["KeyW","KeyA","KeyS","KeyD"])Sn.delete(i)}var Uu=-14,Cc=28;function Fe(i,t){let e=Math.hypot(i,t);if(e<32)return 6;let n=Math.atan2(i,t),s=53+2*Math.sin(n*5)+Math.sin(n*8);return e<s?6-(e-32)/(s-32)*6+.35*Math.sin(i*.5)*Math.sin(t*.4)*Math.sin((e-32)/(s-32)*Math.PI):-Math.min(13,(e-s)*.49)+Math.max(0,Math.min(1,(e-78)/10))*(.54*Math.sin(i*.18)+.35*Math.cos(t*.27))}function Bp(i,t,e,n){return e?Math.max(0,Math.min(6,(t-42)*.4)):n?Cc:Math.abs(i)<2.25&&t>=47&&t<=68?Math.max(1.68,Fe(i,t)):Fe(i,t)}var Rc=class{constructor(t,e){this.cam=t,this.step=e,this.walk=0}spawn(t,e,n=0,s=0,r=0,o=-1){Object.assign(this,{x:t,z:e,yaw:n,pitch:s,top:r,stair:o}),this.walk=0,this.velocity=0,this.sprint=0,this.bob=0,this.y=null}save(){return[this.x,this.z,this.yaw,this.pitch,+this.top,this.stair]}look(t,e,n){let s=(55e-5+Be.mouse*36e-6)*(n?.43:1);this.yaw-=t*s,this.pitch=me(this.pitch-e*s,-1.42,1.42),n&&(this.yaw=me(this.yaw,-.24,.24),this.pitch=me(this.pitch,-.5,.09))}free(t,e,n){if(this.top)return Math.hypot(t,e+18.78)>.51&&Math.hypot(t,e-Uu)<5.48&&Math.hypot(t,e-Uu)>2.15;if(n.lab){if(e>57.4||e<-76||Math.abs(t)>(e>40?3.35:15.4))return!1}else if(Math.hypot(t,e-Uu)<4.45||Math.hypot(t,e)>171||n.day!==7&&Bp(t,e,!1,!1)<.42||Math.abs(t)<2.55&&e>50&&e<68.3&&Math.abs(this.x)>2.25&&e>53||Math.abs(this.x)<=2.25&&this.z>50&&(Math.abs(t)>2.25||e>68))return!1;return!n.walls.some(([s,r,o,a])=>t>s&&t<r&&e>o&&e<a)}update(t,e,n=0){let s=+Sn.has("KeyW")-Sn.has("KeyS"),r=+Sn.has("KeyD")-Sn.has("KeyA"),o=s||r,a=o&&(Sn.has("ShiftLeft")||Sn.has("ShiftRight"));this.sprint=Pn.damp(this.sprint,a?1:0,12,t);let c=1+.7*this.sprint;this.velocity=Pn.damp(this.velocity,o?1:0,15,t);let l=0;if(o){let h=t*(this.top?2.2:e.lab?2.55:2.85)*this.velocity*c,u=Math.max(1,Math.ceil(h/.125)),f=h/(u*Math.hypot(s,r)),d=(r*Math.cos(this.yaw)-s*Math.sin(this.yaw))*f,g=(-s*Math.cos(this.yaw)-r*Math.sin(this.yaw))*f,{x:v,z:p}=this;for(let m=0;m<u;m++)this.free(this.x+d,this.z,e)&&(this.x+=d),this.free(this.x,this.z+g,e)&&(this.z+=g);l=Math.hypot(this.x-v,this.z-p)}if(this.bob=Pn.damp(this.bob,l>1e-5?this.velocity*(1+.15*this.sprint):0,20,t),l>0){let h=this.walk;this.walk+=l*4.6/(1+.16*this.sprint),Math.floor(h/Math.PI)!==Math.floor(this.walk/Math.PI)&&this.step(this.top||e.lab?"metal":this.z>47&&Math.abs(this.x)<2.4||Math.abs(this.x)<8&&Math.abs(this.z-12)<5?"wood":"sand")}this.view(e,n,t)}view(t,e=0,n=.1){let s=Bp(this.x,this.z,t.lab,this.top);this.y=this.y==null?s:Pn.damp(this.y,s,22,n);let r=Be.bob/100;this.cam.position.set(this.x,this.y+1.66+r*(Math.sin(this.walk)*.062*this.bob+e*Math.sin(performance.now()*.071)),this.z),this.cam.rotation.set(this.pitch,this.yaw,e*r*.25*Math.cos(performance.now()*.04),"YXZ")}interact(t,e){let n=this.cam.getWorldDirection(new O),s=this.cam.position,r=null,o=-1;for(let a of t.targets){if(a.show&&!a.show())continue;let c=a.v.clone().sub(s),l=c.length(),h=n.dot(c.normalize());if(l>a.range||h<.66||l*Math.sqrt(Math.max(0,1-h*h))>a.size+.045*l||t.barriers.some(([f,d,g,v])=>{for(let p=.16;p<l-.38;p+=.12){let m=s.x+c.x*p,_=s.z+c.z*p;if(m>f&&m<d&&_>g&&_<v)return!0}return!1}))continue;let u=h-l*.008+(a.id===e?.075:0);u>o&&(o=u,r=a)}return r}};var je=7819320,ue=2569783,Ln=14274218,ds=9581610,ps="!#ffda88";function zp(i){let t=pt(i),e=pt(t),n=pt(t),s=pt(t),r=pt(e),o=[],a=[],c=[],l=(A,F,z,q,J=!1)=>{a.push([A-z/2-.29,A+z/2+.29,F-q/2-.29,F+q/2+.29]),J&&c.push([A-z/2,A+z/2,F-q/2,F+q/2])},h=(A,F,z,q,J="\u8ABF\u3079\u308B",ct=.59,Dt=3.25,Nt)=>o.push({id:A,v:new Ye(F,z,q),label:J,size:ct,range:Dt,show:Nt}),u={},f=[],d=(A,F,z,q,J)=>{l(F,z,q,J),f.push([A,a.at(-1)])};function g(A,F,z,q){return u[A]=pt(n,F,z,q)}let v=new Xe(430,430,336,336);v.rotateX(-Math.PI*.5);let p=v.attributes.position,m=[];for(let A=0;A<p.count;A++){let F=p.getX(A)+oe()*.62,z=p.getZ(A)+oe()*.62,q=Fe(F,z);p.setXYZ(A,F,q-.075,z);let J=Math.abs(F)<1.65&&z>=-14||Math.abs(z+1)<1.48&&Math.abs(F)<24||Math.abs(F-11)<1.38&&z>-2&&z<20||Math.abs(z-20)<1.46&&F>=0&&F<11,ct=new Qt(q<-.2?7956819:q<2?12033138:J?10192998:6448707).multiplyScalar(.69+oe()*.4);m.push(ct.r,ct.g,ct.b)}v.setAttribute("color",new Me(m,3)),v.computeVertexNormals();let _=Yn(64,64,A=>{A.fillStyle="#f9f9f9",A.fillRect(0,0,64,64);for(let F=0;F<34e3;F++){let z=oe(),q=Math.floor(oe()*64),J=Math.floor(oe()*64);F>=1350||(A.fillStyle=["#a4a4a4","#cbcbcb","#e3e3e3","#f4f4f4"][Math.floor(z*4)],A.fillRect(q,J,1+F%3,1),F%13===0&&A.fillRect(q+1,J+1,2,1))}});_.wrapS=_.wrapT=mr,_.repeat.set(69,69);let M=Ee(e,v,new Ps({flatShading:!0,vertexColors:!0,map:_}),0,0,0);M.castShadow=!1;let y=v.index.array,E=new Uint32Array(y.length),S=0,x=y.length;for(let A=0;A<y.length;A+=3){let F=y[A],z=y[A+1],q=y[A+2],J=Math.max(p.getY(F),p.getY(z),p.getY(q))<-3,ct=J?x-=3:S;E[ct]=F,E[ct+1]=z,E[ct+2]=q,J||(S+=3)}y.set(E),M.onBeforeRender=()=>v.setDrawRange(0,s.visible?y.length:S),lt(e,8418912,0,-16,0,615,3);for(let A=0;A<850;A++){let F=oe()*qn,z=32+oe()*29,q=z*Math.sin(F),J=z*Math.cos(F),ct=Fe(q,J),Dt=.23+oe()**4*4;if(Math.abs(q)<5||Math.abs(J)<5||q<-25&&z>43&&z<53||Math.abs(J+42)<4)continue;ct>0&&Dt>.66&&l(q,J,Dt*1.43,Dt*1.4),Ht(r,[4802121,3619644,5657684,7103321][A%4],q,ct-Dt*.15,J,Dt,Dt*(.55+oe()),Dt*.85,0).rotation.set(oe(),F,oe()*.35)}for(let A=0;A<1800;A++){let F=oe()*86-43,z=oe()*86-43,q=Fe(F,z);if(!(q<2||Math.abs(F)<2||Math.abs(z+1)<2||Math.abs(F)<9&&Math.abs(z-12)<6||Math.abs(F)<5&&z<0||Math.abs(Math.abs(F)-20)<6&&Math.abs(z+5)<6))for(let J=0;J<3;J++)lt(r,[9405257,4738345,10655578][J],F+J*.09,q+.12,z,.075,.24+oe()*.46,0,3).rotation.z=oe()-.5}for(let A=0;A<700;A++){let F=oe()*qn,z=62+oe()*136,q=z*Math.cos(F),J=z*Math.sin(F),ct=Fe(q,J);if(!(Math.abs(q)<9&&J<0))if(A%4===0)for(let Dt=0;Dt<4;Dt++)Ht(s,3751206,q+.15*Dt,ct+.45,J,.2,.5+oe(),.06,0).rotation.z=oe()-.5;else{let Dt=oe()**4*6+.22;Ht(s,5327942,q,ct,J,Dt,Dt*.8,Dt,0),Dt>1&&l(q,J,Dt*1.55,Dt*1.55)}}for(let A=0;A<43;A++)G(r,A%3?je:9003078,0,1.55,47+A*.5,4.6,.25,.477);for(let A=0;A<6;A++)for(let F of[-2.3,2.3])lt(r,je,F,-1,48+A*3.8,.18,7),lt(r,ue,F,2.28,48+A*3.8,.197,.13);for(let A of[-1.8,1.8])lt(r,ue,A,3,65,.068,3),lt(r,ps,A,4.5,65,.19,.4),Zn(e,16759143,A,4.5,65,2);h("pier",1.8,3.8,65,"\u70B9\u691C\u3059\u308B",.94);let w=(A,F,z,q,J=1)=>{G(A,je,F,z,q,J,J,J);for(let ct of[-1,1])G(A,11765848,F+ct*.39*J,z,q,J*.11,J*1.05,J*1.04),G(A,10253129,F,z+ct*J*.41,q,1.03*J,.1*J,1.06*J);G(A,12888955,F,z,q+.54*J,.55*J,.25*J,.01)};d("food",-1,56,1,1),w(g("food",-1,2.21,56),0,0,0),h("food",-1,2.25,56,"\u6301\u3061\u4E0A\u3052\u308B");function P(A,F,z,q,J,ct){let Dt=pt(r,A,6,F);function Nt(Lt,Xt,rt,mt,gt,Pt,bt=ct,se=!0){G(Dt,bt,Lt,Xt,rt,mt,gt,Pt),se&&l(A+Lt,F+rt,mt,Pt,!0)}for(let Lt=0;Lt<q*2;Lt++)G(Dt,Lt%2?8543042:9003593,0,.002,Lt*.5-q/2+.25,z,.044,.488);for(let Lt of[-1,1]){Nt(Lt*z/2,.52,0,.22,1.05,q),Nt(Lt*z/2,2.98,0,.22,.84,q,ct,!1);for(let Xt of[-1,1])Nt(Lt*z/2,1.82,Xt*(q/4+.79),.22,1.54,q/2-1.58,ct,!1);Nt(Lt*z/2,1.82,0,.22,1.54,.075,ue,!1);for(let Xt of[1,2.57])Nt(Lt*z/2,Xt,0,.36,.1,3.4,je,!1);Nt(Lt*(z/4+.58),1.7,q/2,z/2-1.16,3.4,.23);for(let Xt of[-1,1])G(Dt,je,Lt*z/2,1.7,Xt*q/2,.38,3.5,.38);G(Dt,je,Lt*1.15,1.5,q/2,.2,3,.43),G(Dt,4080704,Lt*z/4,3.9,0,z*.55,.17,q+1).rotation.z=-Lt*Math.atan(2/z);for(let Xt=0;Xt<8;Xt++)G(Dt,5456689,Lt*(z/4+.59),.22+Xt*.4,q/2+.13,z/2-1.19,.022,.025)}Nt(0,1.7,-q/2,z,3.4,.23),G(Dt,je,0,3,q/2,2.5,.83,.36),ye(Dt,J,0,3.08,q/2+.19,2.15,.54),G(Dt,4405552,0,3.45,0,z,.18,q);for(let Lt=0;Lt<6;Lt++)for(let Xt of[-1,1])G(Dt,ct,0,3.5+Lt*.155,Xt*q/2,z*(1-Lt/6),.16,.14);G(Dt,ue,0,4.45,0,.22,.19,q+1);for(let Lt of[-1,1])G(Dt,je,Lt*(z/2-.25),2.71,0,.15,.16,q);lt(Dt,ue,0,3.16,0,.05,.5),lt(Dt,1848886,0,2.91,0,.44,.25,.14),Ht(Dt,ps,0,2.76,0,.14,.14,.14),fs(e,16758632,A,8.5,F,z>10?11:7,z*.83),Zn(e,16760430,A,8.75,F,1.15)}P(0,12,16,10,"\u89B3 \u6E2C \u5BBF \u820E",11642250),P(-20,-5,10,9,"\u897F \u5009 \u5EAB",8681825),P(20,-5,10,9,"\u767A \u96FB \u5BA4",6321781);for(let A of[-6,-3,3,6])G(r,je,A,9.32,12,.25,.3,10);for(let[A,F]of[[0,17],[-20,-.5],[20,-.5]]){G(r,ue,A,9.61,F+.5,4.1,.14,1.45).rotation.x=.11;for(let z of[-1,1])G(r,je,A+z*1.88,7.76,F+.94,.16,3.58,.16),Wt(r,je,[A+z*1.88,8.86,F+.95],[A+z*1.32,9.51,F+.95],.08);G(r,ue,A+1.51,8.37,F+.25,.32,.62,.27),G(r,ps,A+1.51,8.37,F+.32,.24,.38,.32),Zn(e,16760434,A+1.51,8.37,F+.52,1.47)}G(r,je,-2.35,7.37,8.75,.2,2.8,3.5),l(-2.35,8.75,.2,3.5,!0),ye(r,"\u7121 \u7DDA \u5BA4",-4.9,8.69,7.13,1.85,.46);function I(A,F,z,q){G(r,je,A,6.87,F,z,.14,q),l(A,F,z,q);for(let J of[-1,1])for(let ct of[-1,1])G(r,ue,A+J*(z/2-.12),6.41,F+ct*(q/2-.1),.1,.84,.1)}I(-5,8.17,4.6,1.45),G(r,ue,-5,7.32,8.2,1.6,.78,.9);for(let A=0;A<8;A++)G(r,527114,-5.48,7.08+A*.064,8.66,.5,.035,.04);G(r,ps,-4.68,7.5,8.67,.73,.21,.04);for(let A=0;A<4;A++)lt(r,6910060,-4.97+A*.2,7.15,8.71,.076,.11).rotation.x=1.57;Wt(r,ue,[-5.62,7.6,8.2],[-5.93,8.55,8.2],.02),fs(e,16758888,-5,7.95,8.95,3,5),h("radio",-5,7.36,8.55,"\u7121\u7DDA\u3092\u4F7F\u3046",.85);for(let A=0;A<5;A++)G(r,A===4?7024421:Ln,-3.45,6.96+A*.042,8.48,.86,.04,.67).rotation.y=.14;ye(r,"\u89B3\u6E2C\u53F0\u5E33",-3.44,7.05,8.86,.82,.24),h("album",-3.46,7.1,8.55,"\u8A18\u9332\u3092\u898B\u308B");for(let A=0;A<3;A++)G(r,je,-7.7,6.45+A*.5,14.73,.48,.075,2.6);for(let A=0;A<20;A++)lt(r,[11822393,10065271,9190706][A%3],-7.64,6.62+Math.floor(A/7)*.5,13.66+A%7*.36,.134,.29);h("pantry",-7.62,7.15,14.75,"\u68DA\u3092\u8ABF\u3079\u308B",1),G(r,9210228,-5.01,6.52,16.28,3.7,1.04,1.22),l(-5,16.28,3.7,1.22),G(r,ue,-5.4,7.05,16.24,1.38,.05,.82),lt(r,ue,-5.4,7.32,16.59,.04,.54),G(r,ue,-5.4,7.56,16.38,.08,.09,.42);for(let A=0;A<4;A++)lt(r,A%2?Ln:7878437,-4.4+A*.3,7.18,16.33,.1,.29);h("sink",-5.42,7.2,16.22,"\u86C7\u53E3\u3092\u8ABF\u3079\u308B",.91),G(r,je,5.86,6.32,8.34,3.46,.58,1.76),l(5.86,8.34,3.46,1.76),G(r,Ln,5.86,6.7,8.34,3.42,.25,1.72),G(r,4279891,5.36,6.87,8.34,2.42,.22,1.77),Ht(r,Ln,7,6.91,8.3,.44,.18,.69);for(let A=0;A<4;A++)G(r,6846328,4.4+A*.12,6.99,8.34,.045,.025,1.78);h("bed",5.83,6.92,8.72,"\u30D9\u30C3\u30C9\u3092\u8ABF\u3079\u308B",1.25);function D(A,F,z){G(A,5847340,F,6.39,z,1.17,.78,.55);for(let q of[-1,1])G(A,11902313,F+.39*q,6.39,z,.08,.81,.58);G(A,ue,F,6.83,z,.36,.12,.1)}D(r,3.14,8.2),l(3.14,8.2,1.16,.56),h("pack",3.14,6.53,8.2,"\u9784\u3092\u8ABF\u3079\u308B"),h("window",7.94,7.8,12,"\u5916\u3092\u898B\u308B",1.35),I(5.13,15.57,3.2,1.35);for(let A=0;A<9;A++)G(r,[Ln,10574133,4678747][A%3],4+A*.18,7.25,15.72,.16,.6+oe()*.18,.43);ye(r,"12\u3000\uFF0F\u3000\u51EA\u5F85\u3061",3.4,8.1,7.15,1.45,.52),G(r,8275254,1.56,6.046,12,4.55,.02,3.3);for(let A of[-1,1])G(r,13805685,1.56,6.062,12+A*1.48,4.45,.01,.04);let k=(A,F,z,q,J,ct=0)=>{ye(r,F,z,q,J,1.38,.58,"#c3ad83","#392e20",ct),h(A,z,q,J,"\u8AAD\u3080",.73)};k("route","\u65E7 \u822A \u8DEF \u56F3",-1.14,7.61,7.13),k("shifts","\u5F53 \u76F4 \u8868",1.12,7.61,7.13),k("water","\u98F2 \u7528 \u6C34",-23,7.98,-9.34),k("meter","\u9001 \u96FB \u53F0 \u5E33",22.4,7.45,-.64,Math.PI);for(let A=0;A<4;A++){G(r,12956815,-6+A*.68,7.85,16.855,.56,.75,.015).rotation.z=oe()*.17;for(let F=0;F<6;F++)G(r,7956812,-6+A*.68,7.62+.091*F,16.839,oe()*.28+.16,.012,.008)}let Y=(A,F)=>{G(r,je,A,6.46,F,.67,.1,.67),G(r,je,A,6.98,F+.31,.66,.37,.11);for(let z of[-1,1])for(let q of[-1,1])G(r,je,A+z*.27,q>0?6.55:6.24,F+q*.28,.06,q>0?1.1:.48,.06);l(A,F,.62,.62)};Y(-6.57,9.56),Y(5.63,14.1),lt(r,Ln,-6.24,7.1,8.55,.128,.31),Ee(r,new Hn(.089,.025,4,8),Ln,-6.11,7.12,8.55);for(let A=0;A<5;A++)G(r,[12029274,Ln,6375987][A%3],6.19,7+A*.085,15.6,.7,.076,.67).rotation.y=oe()*.27;G(r,je,6.93,6.43,15.44,1.14,.82,1.08),l(6.93,15.44,1.14,1.08),lt(r,ue,6.93,7.27,15.44,.04,.94),lt(r,11233846,6.93,7.74,15.44,.42,.49,.24),Zn(e,16756058,6.93,7.52,15.44,1.46),I(-20,-8.45,7.8,1.42),d("crate",-20,-4,1.6,1.6),w(g("crate",-20,6.81,-4),0,0,0,1.6),h("crate",-20,6.9,-4,"\u6728\u7BB1\u3092\u8ABF\u3079\u308B",1.05);for(let A=0;A<6;A++)w(r,-24,6.7+A%2*1.36,-3-Math.floor(A/2)*1.55,1.33);l(-24,-4.5,1.4,4.7);for(let A=0;A<5;A++)Ee(g("rope"+A,-22,6.1+A*.112,-5.5),new Hn(.53,.068,4,12),12225620,0,0,0).rotation.x=1.57;h("rope",-22,6.42,-5.5,"\u8ABF\u3079\u308B",.86),w(r,-21,7.4,-8.46,.88),h("case",-21,7.45,-8.16,"\u53E4\u3044\u7BB1\u3092\u8ABF\u3079\u308B");for(let A=0;A<5;A++)G(r,Ln,-19.6,6.97+A*.018,-8.06,.83,.017,.56).rotation.y=oe();h("prints",-19.6,7.08,-8.09,"\u5199\u771F\u3092\u8ABF\u3079\u308B"),D(r,-16.1,-6.2),l(-16.1,-6.2,1.17,.55),ye(r,"\u5FA9\u8DEF\u3000\u4F50\u4F2F \u6E4A",-16.1,6.52,-5.912,.71,.28,"#edd9a4","#63261c"),h("ticket",-16.1,6.6,-6.2,"\u9784\u3092\u8ABF\u3079\u308B"),l(-17,1,1.38,1.38),lt(r,4023902,-17,6.68,1,.72,1.36),lt(r,ue,-17,7.38,1,.77,.11),h("bin",-17,7.22,1,"\u56DE\u53CE\u7BB1\u3092\u8ABF\u3079\u308B"),G(r,ue,19,6.52,-5.5,4.2,1,2.2),l(19,-5.5,4.2,2.2),lt(r,4744539,19,7.68,-5.5,.81,3.72).rotation.z=1.57;for(let A=0;A<12;A++)lt(r,ue,17.5+A*.2,7.68,-5.5,.85,.085).rotation.z=1.57;G(r,ds,19,7.4,-4.58,1.27,.82,.3),ye(r,"\u4E3B\u767A\u96FB\u6A5F",19,7.58,-4.42,1,.27),h("motor",19,7.36,-4.43,"\u767A\u96FB\u6A5F\u3092\u8ABF\u3079\u308B",1.33),G(r,ue,23,7.48,-7,1.32,2.95,.74),G(r,ds,23,7.48,-6.57,.26,.68,.35),h("switch",23,7.48,-6.6,"\u914D\u96FB\u76E4\u3092\u8ABF\u3079\u308B");for(let A=0;A<3;A++)lt(r,ue,17+A*.54,7.66,-8.6,.18,3.32),lt(r,ds,17+A*.54,7.2,-8.6,.21,.21);for(let[A,F,z]of[["bottle",-42,22],["can",-48,5],["bag",-42,-19]]){let q=Fe(F,z)+.16,J=g(A,F,q,z);A==="bag"?(Ht(J,Ln,0,0,0,.6,.21,.47,0),Ht(J,Ln,.47,.09,0,.23,.07,.19,0)):(lt(J,A==="can"?ds:8899275,0,0,0,.17,.46).rotation.z=1.48,lt(J,Ln,.25,.02,0,.14,.095).rotation.z=1.48),h(A,F,q,z,"\u62FE\u3046",.49,3.6)}for(let[A,F,z]of[["east",43,0],["west",-43,0],["north",0,-44]]){let q=Fe(F,z),J=g(A,F,q,z);lt(r,ue,F,q+.94,z,.09,1.88),lt(r,ps,F,q+1.97,z,.13,.24);for(let ct=0;ct<6;ct++)lt(r,ds,F,q+.33*ct,z,.099,.11);for(let ct=0;ct<3;ct++)Wt(J,ue,[Math.sin(ct*2.094)*.72,0,Math.cos(ct*2.094)*.72],[0,1.33,0],.038);G(J,15050311,0,1.43,0,.76,.43,.42),h(A,F,q+1.41,z,"\u6E2C\u5B9A\u70B9\u3092\u8ABF\u3079\u308B",.82)}for(let A of[-10,10])for(let F of[-24,2,21])if(lt(r,je,A,8.13,F,.093,4.33),G(r,ue,A,10.31,F,1.55,.12,.12),lt(r,ps,A,10.07,F,.21,.28),Zn(e,16758868,A,10,F,2),F<20)for(let z=0;z<8;z++){let q=J=>[A,10.42-Math.sin(J/8*Math.PI)*1.3,F+J/8*(F<0?26:19)];Wt(r,ue,q(z),q(z+1),.018)}let C=pt(e,0,0,-14),B=pt(C);for(let A=0;A<24;A++){let F=A*qn/24,z=pt(B,Math.sin(F)*4,6,Math.cos(F)*4);z.rotation.y=F,A>1&&A<23&&G(z,Ln,0,1.55,0,1.11,3.1,.31);for(let q=0;q<6;q++){let J=A%6===0&&q%2===1;G(z,q===3?ds:Ln,0,4.675+q*3.15,0,1.11,J?1.2:3.16,.31)}G(z,ue,0,22.56,1.65,.055,1.13,.055),G(z,ue,0,23.12,1.65,1.51,.07,.07),G(z,ue,0,22.59,1.65,1.51,.038,.038)}lt(B,ue,0,17,0,.47,22);for(let A=0;A<126;A++){let F=A*qn/42,z=pt(B,0,6+A*22/126,0);z.rotation.y=F,G(z,4409418,0,-.1,2.82,.61,.17,2.22),G(z,11772026,-.23,.001,2.8,.05,.015,2.21),A%2===0&&lt(z,ue,0,.49,1.78,.028,1),Wt(z,ue,[0,1,1.78],[.27,1.175,1.76],.038),A%14===6&&(G(z,ps,0,1.76,3.79,.35,.54,.16),Zn(C,16761719,0,1.76,0,.1).position.set(Math.sin(F)*3.59,1.76+A*22/126+6,Math.cos(F)*3.59))}ye(B,"\u706F\u3000\u53F0",0,9.52,4.19,2.1,.58),h("up",0,7.55,-10,"\u87BA\u65CB\u968E\u6BB5\u3092\u4E0A\u308B",1.55,4);let K=new wr;K.absarc(0,0,5.85,0,qn,!1);let H=new Rs;H.moveTo(-3.85,-3.92),H.lineTo(-3.85,.6),H.lineTo(.6,.6),H.lineTo(.6,-3.92),H.closePath(),K.holes.push(H),Ee(B,new Uo(K,{depth:.24,bevelEnabled:!1}),4080710,0,Cc-.24,0).rotation.x=-Math.PI/2;let at=G(C,4080710,-1.625,Cc-.12,1.66,4.46,.24,4.53);lt(B,Ln,0,29,0,1.99,2),lt(B,ps,0,31.22,0,1.45,2.46);for(let A=0;A<12;A++)lt(B,ue,Math.sin(A*qn/12)*1.76,31.25,Math.cos(A*qn/12)*1.76,.07,2.7);lt(B,ue,0,32.61,0,2.44,.26),lt(B,ds,0,33.62,0,2.44,1.87,.15),lt(B,ue,0,35,0,.067,2.1),G(at,ue,.36,.66,.35,.45,.13,.36),ye(at,"\u25BC\u3000\u968E\u6BB5",.36,.73,.35,.375,.14).rotation.x=-1.57,h("down",0,28.15,-10.7,"\u968E\u6BB5\u3092\u4E0B\u308A\u308B",1.38,3.9);for(let A=0;A<3;A++)Wt(B,ue,[Math.sin(A*2.094)*.6,28,-4.78+Math.cos(A*2.094)*.6],[0,29.36,-4.78],.05);G(B,ue,0,29.54,-4.78,.77,.49,.4),lt(B,1054231,0,29.55,-5.1,.19,.42).rotation.x=1.57,h("camera",0,29.5,-18.78,"\u30AB\u30E1\u30E9\u3092\u8ABF\u3079\u308B",.72);let Z=pt(C,0,31,0),et=lt(Z,new We({color:16767624,transparent:!0,opacity:.069,depthWrite:!1,blending:Us}),0,0,-94,18,.01,1);et.scale.y=188,et.rotation.x=1.57,Zn(C,16764520,0,31,0,13);for(let A of[-.24,.24])lt(B,12097905,A,29.76,-4.54,.072,.12).rotation.x=Math.PI*.5;G(B,1383712,0,29.54,-4.56,.3,.18,.1),G(B,8693423,0,29.54,-4.49,.21,.115,.02);for(let A=0;A<9;A++){let F=-54-A*9,z=A%2?2.8:-2.8,q=Fe(z,F);lt(s,ue,z,q+1,F,.12,2),Ht(s,"!#c0fffd",z,q+2,F,.15,.25,.15),Zn(s,11403263,z,q+2,F,2)}let it=pt(s,9,-13,-96);it.rotation.z=-.26,it.rotation.y=.28;for(let A=0;A<8;A++)G(it,A>5?ds:4995376,0,A*.43,0,3+.43*A,.41,14+A*.59);G(it,12102795,0,4,-2,4,3,6),lt(it,ue,0,6,0,.12,13);for(let A=0;A<4;A++)G(it,ue,-2.03,4.6,-4+A*1.3,.12,.9,1);ye(it,"\u306A\u304E\u4E38",0,2.85,9,3.8,1),l(9,-96,8,18),h("wreck",5,-11,-90,"\u8239\u4F53\u3092\u8ABF\u3079\u308B",2.7,5,()=>s.visible);let At=Fe(0,-134),Gt=[];G(s,396044,0,At+3,-134,10,8,.44);for(let A of[-1,1]){let F=pt(n,A*2.08,At+3,-133.36);Gt.push(F),G(F,ue,0,0,0,4.11,7,.38);for(let z=-2;z<3;z++)G(F,4609627,0,z*1.2,0,4.1,1.1,.46);G(F,"!#b9ffff",-A*1.85,0,.3,.07,6,.12)}for(let A of[-3,3])G(s,"!#9dfff6",A,At+2.6,-132.6,.11,5,.2);return l(0,-133.5,10,2),h("gate",0,At+2,-132,"\u6249\u3092\u8ABF\u3079\u308B",3.1,5,()=>s.visible),ei(r),ei(B),ei(s),{root:t,targets:o,walls:a,barriers:c,mounted:f,doors:Gt,hatch:at,beam:Z,abyss:s,pieces:u,land:e,tower:C,props:n,lab:!1}}function kp(i,t,e,n=12){let s=[],r=[];e.forEach(([a,c,l,h],u)=>{for(let f=0;f<n;f++){let d=qn*f/n;s.push(a,c+Math.cos(d)*l,Math.sin(d)*h);let g=u*n+f,v=u*n+(f+1)%n;u&&r.push(g-n,v-n,g,v-n,v,g)}});let o=new un;return o.setAttribute("position",new Me(s,3)),o.setIndex(r),o.computeVertexNormals(),Ee(i,o,t,0,0,0)}function oa(i,t=!1){let e=pt(i),n=pt(e),s=pt(e,-59,1,0),r=t?5212065:2306881,o=t?14280679:8689305,a=t?"!#39ffff":1384747,c=[[-62,1,1,2],[-50,0,4,5],[-36,0,8,8],[-18,0,13.4,12],[3,0,16,14],[23,0,16,14],[38,1,14,13],[50,1,11,11],[59,0,8,8],[65,-1,4,4],[67,-2,.1,.1]];t&&c.splice(7,4,[47,2,9,9],[51,0,5,7],[55,-2,3,6],[72,-3,2,3],[74,-3,.3,.4]),kp(n,r,c),kp(n,o,c.map(([l,h,u,f])=>[l,h-u*.59,u*.48,f*.84]));for(let l of[-1,1]){let h=Ht(n,r,0,-8,l*19,23,2.3,5);h.rotation.y=l*.58,h.rotation.z=.23,Ht(s,r,-7,0,l*10,8,1.55,14).rotation.y=l*-.57,Ht(n,a,39,0,l*12.72,2.2,1.28,.66),Ht(n,t?"!#89fcff":527375,39,.06,l*13.21,1.32,.88,.54),Ht(n,"!#e9faff",39.45,.26,l*13.71,.19,.16,.11);for(let u=6;u<c.length-1;u++){let[f,d,g,v]=c[u],[p,m,_,M]=c[u+1];Wt(n,a,[f,d-g*.32,l*v*.965],[p,m-_*.32,l*M*.965],.32)}if(t){for(let u of[-25,-13,0,12,24,34]){let f=u<-14?11:u>30?14.8:16.27;lt(n,2439248,u,0,0,f,.93,f,10).rotation.z=1.57,lt(n,a,u+.52,0,0,f,.36,f,10).rotation.z=1.57}lt(n,2110273,19,0,l*14,5,2).rotation.x=1.57,lt(n,a,19,0,l*15.1,3,.5).rotation.x=1.57}else{for(let u=0;u<45;u++){let f=oe()*47-14,d=oe()*10-3;Ht(n,u%3?3360079:5465193,f,d,l*(13.94-d*d*.029-Math.max(0,-f)*.135),oe()*1.8,.32,.17,0)}for(let u=0;u<3;u++)Wt(n,11974308,[15+u*2,7,l*12.6],[21+u*2,-2,l*14.2],.27)}}return lt(n,r,-21,12,0,6,t?18:9,.24,6).rotation.z=.5,ei(n),{g:e,tail:s,move(l){s.rotation.z=Math.sin(l*2)*.33,s.rotation.x=Math.sin(l)*.14}}}function Ic(i,t,e,n,s,r=!1){let o=pt(i,t,e,n);o.scale.setScalar(s);let a=pt(o),c=[];Ht(a,r?1452084:4357004,0,1,0,2.2,2.35,1.94,2);for(let l=0;l<13;l++){let h=qn*l/13,u=Math.sin(h),f=Math.cos(h);Ht(a,r?2705748:6532284,u*1.64,.57,f*1.45,.55,1.63,.56),Ht(a,"!#67dfdf",u*2.11,.35,f*1.95,.065,.64,.07);let d=pt(o,u*1.45,-.42,f*1.36);c.push(d);for(let g=0;g<7;g++){let v=p=>[u*p*p*.042,-p*.68,f*p*p*.042+Math.sin(p*.87)*.42];Wt(d,2441296,v(g),v(g+1),.31-g*.038),g%2===0&&Ht(d,"!#44c3c1",...v(g),.15,.16,.16)}}for(let l=-2;l<=2;l++){let h=l*.65,u=.53+Math.abs(l)*.32,f=2.05-l*l*.082,d=l?.236:.48;Ht(a,463897,h,u,f,d*1.32,d*1.43,d),Ht(a,"!#ffcf79",h,u,f+d*.65,d,d,.6*d),Ht(a,726038,h,u,f+d*1.19,.23*d,.85*d,.19*d)}return ei(a),c.forEach(ei),{g:o,move(l){o.position.y=e+Math.sin(l*.76)*s*.33,c.forEach((h,u)=>{h.rotation.z=.31*Math.sin(l+u),h.rotation.x=.23*Math.cos(u+l)})}}}function Pc(i,t,e,n,s){let r=pt(i,t,e,n),o=[];r.scale.setScalar(s),Ht(r,3163484,0,0,0,1.12,.46,1.68),Ht(r,10666942,0,-.21,0,1,.28,1.58);for(let a of[-1,1]){let c=pt(r,a*.69,0,0),l=new un,h=[[0,.3,1.29],[1.56,.11,.7],[3.45,.42,-.69],[1.82,0,-.61],[0,-.08,-1.23],[.4,.24,0]];l.setAttribute("position",new Me(h.flatMap(([u,f,d])=>[u*a,f,d]),3)),l.setIndex([0,1,5,1,2,5,2,3,5,3,4,5]),l.computeVertexNormals(),Ee(c,l,5270151,0,0,0),Ht(r,1515564,a*.69,0,1.1,.21,.17,.26),Ht(r,"!#9effff",a*.7,0,1.31,.12,.065,.11),Wt(r,7771030,[a*.49,0,1],[a*.59,.18,2.03],.16);for(let u=0;u<5;u++)Ht(c,"!#64d7f9",a*(.41+u*.39),.282,.36-u*.096,.07,.042,.09);o.push(c)}return Wt(r,2504520,[0,.07,-1],[0,.02,-5.78],.055),{g:r,move(a){r.position.y=e+Math.sin(a+t)*s*.38,o.forEach((c,l)=>c.rotation.z=Math.sin(a*1.9+t)*(l?1:-1)*.42)}}}function Fu(i,t){let e=pt(i,18,16.36,0);e.rotation.y=Math.PI/2;let n=t?15300903:3376276,s=t?13734760:15775882,r=2366490,o=2636874;lt(e,o,0,0,0,2,.3),G(e,o,0,.55,-.22,.63,.86,.18),G(e,o,0,.45,0,.63,.15,.5),G(e,o,0,.79,.65,1.3,.27,.45);for(let l=0;l<7;l++)G(e,l%2?"!#f7aa24":"!#b5ffff",-.43+l*.14,.94,.6,.091,.025,.14);for(let l of[-1,1])Wt(e,o,[l*.74,0,-.5],[l*.74,1.2,-.5],.045),Wt(e,o,[l*.74,1.2,-.5],[l*.74,.9,.91],.045),Wt(e,2503234,[l*.14,.58,0],[l*.14,.62,.41],.114),Wt(e,2503234,[l*.14,.62,.41],[l*.14,.22,.47],.087),Ht(e,r,l*.14,.2,.52,.1,.08,.17),Wt(e,n,[l*.228,1.05,0],[l*.29,.82,.14],.087),Wt(e,n,[l*.29,.82,.14],[l*.234,1,.4],.076),Ht(e,s,l*.23,1,.43,.06,.079,.087),Wt(e,o,[l*.23,.78,.43],[l*.23,1.09,.43],.031);lt(e,n,0,.84,0,.188,.59,.253,9).scale.z=.158;for(let l of[-1,1])Wt(e,16178864,[l*.1,.6,.123],[l*.16,1.12,.126],.028);lt(e,s,0,1.15,0,.073,.17);let a=pt(e,0,1.318,0);Ht(a,s,0,0,0,.116,.157,.128,2),Ht(a,s,0,-.064,.049,.098,.09,.084),Ht(a,r,0,.064,-.024,.133,.125,.145),Ht(a,s,0,-.03,.13,.019,.033,.026);for(let l of[-1,1])Ht(a,s,l*.111,-.014,0,.026,.042,.023),Ht(a,r,l*.052,.001,.117,.019,.009,.009),G(a,r,l*.051,.027,.119,.058,.008,.012).rotation.z=l*.1,t&&Ht(a,3159610,l*.052,0,.122,.049,.031,.014);t&&(G(a,r,0,.006,.133,.09,.008,.008),lt(a,2241874,0,.142,0,.146,.099,.112),Ht(a,1516597,0,.105,.105,.124,.013,.12));let c=Ht(a,7421490,0,-.084,.128,.038,.006,.009);return ye(e,t?"\u4F50 \u4F2F":"\u89B3 \u6E2C \u54E1",0,.89,.17,.18,.065,"#efe7cf","#111111"),l=>{a.rotation.y=(t?1:-1)*(.38+.22*Math.sin(l*2)),a.rotation.x=.09*Math.sin(l*3),c.scale.y=.009+.008*Math.sin(l*18)}}function Gp(i){let t=pt(i),e=pt(t),n=[],s=[],r=[],o=1450797,a=3491923,c="!#90fcff",l="!#ffbb66",h=new We({color:4250330,transparent:!0,opacity:.13,depthWrite:!1});for(let p=0;p<30;p++)G(e,a,0,(29-p)*.2,57-p*.5,7.4,.36,.52);for(let p of[-1,1]){G(e,o,p*3.85,5,49,.6,14,18),G(e,c,p*3.49,5.2,49,.1,.14,17).rotation.x=-.38,G(e,o,p*34,19,40,60,50,1),G(e,o,p*51,20,-18,2,56,120),G(e,a,p*16,0,-18,.32,1.9,118);for(let m=0;m<5;m++)lt(e,a,p*(18+m*2),-1,-20,.79,120).rotation.x=1.57;for(let m=-74;m<40;m+=10){lt(e,o,p*18,17,m,1.36,56,1.36,8),lt(e,c,p*18,4,m,1.4,.3,1.4,8),G(e,a,p*18,35,m,35,2,2),G(e,c,p*9,33.9,m,12,.1,.32);for(let _=0;_<3;_++)lt(e,a,p*(31+_*4),20,m,1.75,59),lt(e,c,p*(31+_*4),7+_*2,m,1.8,.2)}}G(e,o,0,6,58,8,9,1),G(e,o,0,10,-79,110,95,1),G(e,o,0,46,-18,102,1,118);for(let p=0;p<30;p++){let m=40-p*4;for(let _=-3;_<=3;_++)G(e,_%2===0?a:o,_*4.6,-.32,m,4.56,.61,3.96);for(let _ of[-4,4])G(e,c,_,0,m,.07,.03,3.81)}fs(t,8191999,0,5,26,61,34),fs(t,7797503,0,6,-44,69,35);for(let p of[-1,1])for(let m of[23,5]){lt(e,o,p*11,1,m,4.37,2),lt(e,h,p*11,8,m,4,12,4,12);for(let _ of[2,14])lt(e,c,p*11,_,m,4.2,.13),lt(e,a,p*11,_+.26,m,4.3,.32);r.push((p*m>12||p*m<-12?Ic:Pc)(t,p*11,8,m,m>10?1.11:.92)),Zn(t,1625064,p*11,7,m,15),s.push([p*11-4.3,p*11+4.3,m-4.3,m+4.3])}G(e,h,-16,18,-36,.25,53,75);let u=oa(t);u.g.position.set(-32,18,-35),u.g.rotation.y=-Math.PI*.5,u.g.scale.setScalar(.63),fs(t,6802909,-18,18,-12,310,52);for(let p of[-1,1])for(let m of[-20,-38,-56])G(e,c,15.75*p,6,m,.13,13,.25),Zn(t,8186618,15.75*p,5,m,4);function f(p,m,_,M){G(e,a,_,.74,M,2.1,1.47,.88),G(e,o,_,1.63,M,2.45,.86,.46),ye(e,m,_,1.66,M+.237,2.32,.67,"#06282f","#88fff4"),s.push([_-1.35,_+1.35,M-.79,M+.79]),n.push({id:p,label:"\u7AEF\u672B\u3092\u8AAD\u3080",v:new Ye(_,1.5,M+.34),range:4,size:1.42})}f("scan","01\u3000\u5165\u57DF\u7167\u5408",0,35),f("tank","02\u3000\u9069\u5FDC\u8A66\u9A13",-9,29),f("control","03\u3000\u6D77\u6D0B\u5236\u5FA1",9,11),f("whalelog","04\u3000\u653E\u6D41\u8A18\u9332",-13,-15),f("office","05\u3000\u901A\u4FE1\u8A18\u9332",5,-39);let d=Ic(t,0,10,-69,2.45,!0);for(let p=0;p<3;p++)Ee(e,new Hn(9+p*2,.12,4,24),p===1?l:c,0,11,-76);Zn(t,16031325,0,12,-75,39);let g=fs(t,7460351,1,13,-57,0,38);n.push({id:"mind",v:new Ye(0,3,-61),range:6,size:4,label:"\u547C\u3073\u304B\u3051\u308B"});let v=pt(t,0,-10,-59);for(let p=-11;p<=11;p++)for(let m=0;m<5;m++){let _=Math.floor(oe()*8+6);for(let M=0;M<_;M++){let y=pt(v,p*.81,M*.22,-m*.49);y.rotation.y=oe()*.35-.17,G(y,14930848,0,0,0,.76,.214,.41),G(y,16775402,0,0,0,.147,.224,.42),m===0&&M%2===0&&ye(y,"\xA5 10000",0,0,.214,.65,.183,"#e4d8ae","#594736")}}return ei(v),ei(e),{lab:!0,root:t,walls:s,targets:n,barriers:[],cash:v,spot:g,boss:d,update(p){r.forEach(m=>m.move(p)),d.move(p),u.move(p),u.g.position.y=17+Math.sin(p*.42)*2}}}function Vp(i){let t=oa(i),e=pt(i),n=new Es(new Is(1,0),new We({color:13954282,transparent:!0,opacity:.62}),1150);e.add(n),n.frustumCulled=!1;let s=Array.from({length:n.count},()=>[oe()*qn,oe(),oe(),oe()]),r=new en;function o(a,c){let l=me((a-2.7)/7.7,0,1);t.g.position.set((l-.5)*96,-31+78*Math.sin(Math.PI*l),-106),t.g.rotation.z=1.04-l*2,t.g.rotation.x=-.25,t.g.scale.setScalar(1.44),t.g.visible=a>2.55&&a<12.3,a>10.4&&(t.g.position.y-=(a-10.4)*53),t.move(a),c.u.sw.value=me((a-1.7)*.61,0,1)*me((5-a)*.62,0,1),c.u.shadow.value=Math.sin(l*Math.PI),e.visible=a>=3&&a<14,e.visible&&(s.forEach(([h,u,f,d],g)=>{let v=a-(g<490?3:8.9)-d*1.55,p=u*42+v*(4+11*u),m=v*(13+f*36)-11*v*v;r.position.set(Math.sin(h)*p*1.4+(g<490?-19:19),m,-105+Math.cos(h)*p*.66),r.scale.setScalar(v<0||m<0?.001:1.8*(1.22-d)),r.scale.y*=1.95,r.updateMatrix(),n.setMatrixAt(g,r.matrix)}),n.instanceMatrix.needsUpdate=!0)}return{run:o,hide(){e.visible=t.g.visible=!1}}}function Hp(i){let t=pt(i),e=pt(t),n=pt(t);G(e,4937571,0,-1,0,990,2,900);for(let h=-15;h<=15;h++)for(let u=-7;u<=7;u++){let f=h*26,d=u*26;if(!u||!(h%6))continue;let g=6+oe()**2*29,v=[12745815,10927556,15062972,7968683,15519137][Math.floor(oe()*5)];G(e,v,f,g*.5,d,20,g,19),G(e,5464680,f,g+1,d,8,2,6);for(let p=3;p<g;p+=4)for(let m of[-1,1])G(e,3757161,f,p,d+9.55*m,17,1.7,.2)}for(let h=-50;h<51;h++)G(e,16777215,h*8,.04,0,4,.05,.52);ei(e);let s=oa(n),r=oa(n,!0);s.g.position.set(0,63,0),r.g.position.set(25,60,-66),r.g.scale.setScalar(.83);let o=Fu(s.g,!1),a=Fu(r.g,!0),c=[];for(let h=0;h<12;h++){let u=(h%2?Ic:Pc)(n,-42-oe()*135,55+oe()*47,oe()*190-95,2+oe()*2);h%2===0&&(u.g.rotation.y=Math.PI/2),c.push(u)}for(let h=0;h<5;h++){let u=Pc(n,55-h*30,41+h*3,37+h*10,2.3);u.g.rotation.y=Math.PI/2,c.push(u)}function l(h,u,f){n.position.x=-190+h*7%380,s.g.position.y=65+Math.sin(h)*1.6,r.g.position.y=61+Math.cos(h)*2,s.move(h),r.move(h+1),o(h),a(h),c.forEach(g=>g.move(h));let d=n.position.x;if(u===2||u===3){let g=u===2?r.g:s.g,v=g.scale.x,p=g.position.y+v*17.65;f.position.set(d+g.position.x+19.24*v,p+.19*v,g.position.z+.59*v),f.lookAt(d+g.position.x+18*v,p-.08*v,g.position.z)}else{let g=[[127,94,113,0,60,0],[87,85,-91,0,55,-45],[0],[0],[136,111,135,0,53,-19],[104,127,232,-38,55,-22]],[v,p,m,_,M,y]=g[u]||g[5];f.position.set(d+v,p+Math.sin(h*.35)*7,m+Math.sin(h*.25)*18),f.lookAt(d+_,M,y)}}return{root:t,update:l}}var ms={route:["\u65E7\u822A\u8DEF\u56F3>\u662D\u548C\u4E94\u5341\u4E00\u5E74\u3001\u5341\u6708\u6539\u8A02\u3002\u706F\u53F0\u3092\u4E2D\u5FC3\u306B\u3001\u8D64\u925B\u7B46\u3067\u4E09\u3064\u306E\u5186\u304C\u63CF\u304B\u308C\u3066\u3044\u308B\u3002\u5185\u5074\u304B\u3089\u4E94\u6D77\u91CC\u3001\u5341\u4E94\u6D77\u91CC\u3001\u4E09\u5341\u6D77\u91CC\u3002","\u65E7\u822A\u8DEF\u56F3>\u4F59\u767D\u306B\u5C0F\u3055\u306A\u5B57\u3067\u300C\u5341\u4E00\u6708\u4E09\u65E5\u3001\u6C7D\u7B1B\u3092\u805E\u304F\u3002\u6771\u5357\u6771\u3002\u8996\u754C\u826F\u597D\u3001\u8239\u5F71\u306A\u3057\u300D\u3002\u305D\u306E\u4E0B\u306B\u306F\u3001\u540C\u3058\u7B46\u8DE1\u3067\u3073\u3063\u3057\u308A\u3068\u65E5\u4ED8\u304C\u7D9A\u3044\u3066\u3044\u308B\u3002","\u65E7\u822A\u8DEF\u56F3>\u6700\u5F8C\u306E\u66F8\u304D\u8FBC\u307F\u306F\u3001\u5341\u4E8C\u6708\u4E8C\u5341\u4E8C\u65E5\u3002\u300C\u672C\u65E5\u3001\u6C7D\u7B1B\u306B\u5FDC\u7B54\u3002\u660E\u304B\u308A\u3092\u4E8C\u5EA6\u906E\u308B\u3002\u76F4\u4E0B\u3088\u308A\u540C\u3058\u9593\u9694\u3067\u4E8C\u5EA6\u3001\u5149\u304C\u8FD4\u3063\u305F\u300D\u3002","\u65E7\u822A\u8DEF\u56F3>\u6D88\u3057\u30B4\u30E0\u306E\u8DE1\u3092\u659C\u3081\u304B\u3089\u898B\u308B\u3002\u5186\u306E\u4E2D\u5FC3\u306B\u3042\u3063\u305F\u306E\u306F\u706F\u53F0\u306E\u8A18\u53F7\u3067\u306F\u306A\u3044\u3002\u6DF1\u3055\u3092\u793A\u3059\u6570\u5B57\u3060\u3002"],shifts:["\u5F53\u76F4\u8868>\u65E5\u66DC\u65E5\u304B\u3089\u571F\u66DC\u65E5\u307E\u3067\u3001\u4E03\u3064\u306E\u6B04\u3002\u3069\u306E\u9031\u306B\u3082\u4E00\u4EBA\u306E\u540D\u524D\u3057\u304B\u306A\u3044\u3002\u4E8C\u304B\u6708\u524D\u304B\u3089\u3001\u3059\u3079\u3066\u306E\u7F72\u540D\u304C\u540C\u3058\u4EBA\u306E\u4EE3\u7B46\u306B\u5909\u308F\u3063\u3066\u3044\u308B\u3002","\u5F53\u76F4\u8868>\u6B04\u5916\u306E\u7533\u3057\u9001\u308A\u3002\u4E00\u3001\u7121\u7DDA\u306E\u6642\u5831\u304C\u4E8C\u91CD\u306B\u805E\u3053\u3048\u308B\u5834\u5408\u3001\u5F8C\u304B\u3089\u805E\u3053\u3048\u305F\u65B9\u306B\u6642\u8A08\u3092\u5408\u308F\u305B\u308B\u3053\u3068\u3002","\u5F53\u76F4\u8868>\u4E8C\u3001\u5C31\u5BDD\u5F8C\u306B\u6765\u8A2A\u8005\u304C\u3042\u3063\u3066\u3082\u5FDC\u7B54\u3057\u306A\u3044\u3002\u591C\u9593\u306E\u9023\u7D61\u54E1\u306F\u3001\u6238\u53E3\u3092\u4F7F\u7528\u3057\u306A\u3044\u3002","\u5F53\u76F4\u8868>\u4E09\u3001\u4E03\u65E5\u76EE\u3092\u8FCE\u3048\u308B\u8005\u306B\u7FCC\u9031\u306E\u5F53\u76F4\u8005\u306E\u6C0F\u540D\u3092\u77E5\u3089\u305B\u306A\u3044\u3002\u7B46\u5727\u304C\u5F37\u3059\u304E\u3066\u3001\u7D19\u304C\u7834\u308C\u304B\u3051\u3066\u3044\u308B\u3002"],water:["\u98F2\u7528\u6C34\u306E\u899A\u66F8>\u8CAF\u6C34\u69FD\u306E\u6383\u9664\u306F\u6708\u306B\u4E8C\u5EA6\u3002\u53D6\u6C34\u5F01\u3092\u9589\u3058\u3066\u304B\u3089\u3001\u6D77\u5074\u306E\u6392\u6C34\u53E3\u3092\u78BA\u304B\u3081\u308B\u3053\u3068\u3002","\u98F2\u7528\u6C34\u306E\u899A\u66F8>\u4E8C\u6708\u516B\u65E5\u3002\u8CAF\u6C34\u69FD\u306B\u9B5A\u304C\u3044\u308B\u3002\u3053\u3053\u306F\u96E8\u6C34\u3057\u304B\u5165\u3089\u306A\u3044\u306F\u305A\u3002\u307E\u3060\u900F\u660E\u3067\u3001\u76EE\u3060\u3051\u304C\u5999\u306B\u9752\u3044\u3002","\u98F2\u7528\u6C34\u306E\u899A\u66F8>\u4E8C\u6708\u4E5D\u65E5\u3002\u7DB2\u3092\u6301\u3063\u3066\u898B\u306B\u884C\u304F\u3068\u4F55\u3082\u3044\u306A\u3044\u3002\u68AF\u5B50\u3092\u4E0B\u308A\u3066\u307F\u308B\u3002\u69FD\u306E\u5E95\u306B\u3001\u624B\u306E\u3072\u3089\u307B\u3069\u306E\u84CB\u3002\u8033\u3092\u5F53\u3066\u308B\u3068\u547C\u5438\u97F3\u304C\u3057\u305F\u3002","\u98F2\u7528\u6C34\u306E\u899A\u66F8>\u4E8C\u6708\u5341\u65E5\u3002\u6C34\u8CEA\u691C\u67FB\u3001\u7570\u5E38\u306A\u3057\u3002\u4E0B\u306E\u968E\u304B\u3089\u3001\u3082\u3046\u958B\u3051\u306A\u3044\u3067\u307B\u3057\u3044\u3068\u9023\u7D61\u304C\u3042\u3063\u305F\u3002"],meter:["\u9001\u96FB\u53F0\u5E33>\u5BBF\u820E\u3001\u706F\u53F0\u3001\u5009\u5EAB\u3002\u4E09\u672C\u306E\u6298\u308C\u7DDA\u306F\u3044\u3064\u3082\u540C\u3058\u6642\u523B\u306B\u4E0A\u4E0B\u3057\u3066\u3044\u308B\u3002\u56DB\u672C\u76EE\u3060\u3051\u76EE\u76DB\u308A\u304C\u9055\u3046\u3002\u5358\u4F4D\u306E\u524D\u306B\u3001\u624B\u66F8\u304D\u306E\uFF2D\u3002","\u9001\u96FB\u53F0\u5E33>\u62C5\u5F53\u8005\u6240\u898B\u3002\u5317\u5074\u306E\u56DE\u7DDA\u304B\u3089\u3001\u767A\u96FB\u6A5F\u306E\u6700\u5927\u51FA\u529B\u3092\u5927\u5E45\u306B\u4E0A\u56DE\u308B\u9006\u6F6E\u6D41\u3092\u78BA\u8A8D\u3002\u63A5\u7D9A\u5148\u3092\u78BA\u8A8D\u3059\u308B\u305F\u3081\u3001\u6577\u8A2D\u56F3\u3092\u8ACB\u6C42\u3057\u305F\u3002","\u9001\u96FB\u53F0\u5E33>\u56DE\u7B54\u66F8\u3002\u8A72\u5F53\u306E\u30B1\u30FC\u30D6\u30EB\u306F\u4E0A\u9678\u4EE5\u524D\u304B\u3089\u6577\u8A2D\u3055\u308C\u3066\u304A\u308A\u3001\u5F53\u65B9\u306B\u7BA1\u7406\u6A29\u306F\u3042\u308A\u307E\u305B\u3093\u3002\u5CF6\u5074\u3067\u5207\u308A\u96E2\u3057\u3001\u5148\u7AEF\u3092\u6D77\u306B\u623B\u3057\u3066\u304F\u3060\u3055\u3044\u3002","\u9001\u96FB\u53F0\u5E33>\u8FFD\u8A18\u3002\u6628\u591C\u5207\u65AD\u3057\u305F\u5148\u7AEF\u304C\u3001\u4ECA\u671D\u306B\u306F\u5143\u901A\u308A\u306B\u306A\u3063\u3066\u3044\u305F\u3002\u4F5C\u696D\u8005\u4E8C\u540D\u304C\u78BA\u8A8D\u3002\u63A5\u5408\u90E8\u306F\u898B\u5F53\u305F\u3089\u305A\u3002"]};var $t=i=>document.getElementById(i);function Te(i,t=!0){$t(i).hidden=!t}var Wp;function dn(i,t=2900){$t("toast").textContent=i,clearTimeout(Wp),Wp=setTimeout(()=>$t("toast").textContent="",t)}var Lc,Hs;function Nc(i){Hs=[...i.querySelectorAll("button:enabled")];function t(e){Lc?.classList.remove("selected"),Lc=e,e?.classList.add("selected")}Hs.forEach(e=>e.onmouseenter=()=>t(e)),t(Hs[0])}function Xp(i){["KeyW","KeyS","ArrowUp","ArrowDown"].includes(i)?Hs[(Hs.indexOf(Lc)+Hs.length+(["KeyW","ArrowUp"].includes(i)?-1:1))%Hs.length]?.onmouseenter():(i==="KeyE"||i==="Enter")&&Lc?.click()}function Ws(i,t,e){Te("modal"),$t("modal").innerHTML='<section class="panel"><h2>'+i+"</h2><p>"+t+"</p><nav></nav></section>";let n=$t("modal").querySelector("nav");for(let[s,r]of e){let o=document.createElement("button");o.innerText=s,o.onclick=r,n.append(o)}Nc(n)}function qp(i,t){Ws("\u8A2D\u5B9A","",[]);let e=$t("modal").querySelector("p"),n=["\u30DE\u30B9\u30BF\u30FC\u97F3\u91CF","BGM \u97F3\u91CF","\u74B0\u5883\u97F3\u97F3\u91CF","\u52B9\u679C\u97F3\u97F3\u91CF","\u30DE\u30A6\u30B9\u611F\u5EA6","\u8996\u91CE\u89D2","\u6587\u5B57\u9001\u308A\u901F\u5EA6","\u30AB\u30E1\u30E9\u306E\u63FA\u308C","\u63CF\u753B\u54C1\u8CEA"];Object.keys(Be).forEach((r,o)=>{let a=document.createElement("label");a.innerHTML=n[o]+(r==="quality"?'<select><option value="0">\u8EFD\u91CF</option><option value="1">\u6A19\u6E96</option><option value="2">\u9AD8\u7CBE\u7D30</option></select>':'<input type="range" min="'+(r==="fov"?55:0)+'" max="100"><output></output>'),e.append(a);let c=a.firstElementChild;c.value=Be[r];function l(){c.nextSibling&&(c.nextSibling.innerText=Be[r])}c.oninput=()=>{Be[r]=Number(c.value),l(),ra(),t()},l()}),e.insertAdjacentHTML("beforeend",'<label>\u30D5\u30EB\u30B9\u30AF\u30EA\u30FC\u30F3<input type="checkbox"></label><button id="back">\u623B\u308B</button>');let s=e.querySelector("[type=checkbox]");s.checked=!!document.fullscreenElement,s.onchange=async()=>{try{await(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen())}catch{dn("\u5168\u753B\u9762\u306B\u5909\u66F4\u3067\u304D\u307E\u305B\u3093")}s.checked=!!document.fullscreenElement},$t("back").onclick=i,Nc(e)}var Dc=class{constructor(t){this.tick=t}start(t,e){this.lines=[...t],this.done=e,this.next()}next(){if(!this.lines.length){Te("talk",!1),this.done();return}let t=this.lines.shift().split(">");this.name=t.length===2?t[0]:"\u79C1",this.line=t.at(-1),this.progress=0,this.draw(),Te("talk")}draw(){$t("talk").innerHTML="<strong>"+this.name+"</strong>"+this.line.slice(0,this.progress)+"<small>\uFF25 "+(this.progress>=this.line.length?"\u25BE":"\u2026")+"</small>"}update(t){if(this.progress>=this.line.length)return;let e=Math.floor(this.progress);this.progress+=t*(10+Be.speed*.45),e!==Math.floor(this.progress)&&(this.draw(),e%2===0&&this.tick(this.name))}advance(){this.progress<this.line.length?(this.progress=this.line.length,this.draw()):this.next()}};var ky={"7-9":{title:"\u6B8B\u7559\u6CE2\u5F62\u306E\u5FA9\u5143",tag:"ARCHIVE  /  03",labels:["\u56FA\u5B9A","\u70B9\u706F","\u8EE2\u9001"],units:[" \u65E5"," \u65E5"," \u65E5"],start:[0,0,0],values:Array(3).fill([1,2,3,4,5,6,7]),correct:[4,5,6],text:"\u89B3\u6E2C\u7AEF\u672B\u3000\uFF5C\u3000\u6D77\u9762\u304C\u505C\u6B62\u3057\u305F\u65E5\u3001\u683C\u5B50\u72B6\u306E\u5149\u304C\u73FE\u308C\u305F\u65E5\u3001\u6D77\u6C34\u304C\u6D88\u3048\u305F\u65E5\u3092\u7167\u5408\u3057\u3066\u304F\u3060\u3055\u3044\u3002",hint:"\u624B\u5E33\u3068\u81EA\u5206\u306E\u8A18\u9332\u306F\u4E00\u81F4\u3057\u3066\u3044\u308B\u3002\uFF15\u65E5\u76EE\u3001\uFF16\u65E5\u76EE\u3001\uFF17\u65E5\u76EE\u3002"}};function Yp(i,t,e){let n=ky[i];if(!n)return null;let s=[...n.start],r=0,o=0,a="",c=$t("instrument"),l=()=>s.every((u,f)=>u===n.correct[f]);function h(){let u=s.reduce((d,g,v)=>d+Math.abs(g-n.correct[v]),0),f=Math.max(3,100-u*11);c.innerHTML="<article><small>"+n.tag+"</small><h2>"+n.title+'</h2><section><div class="needle" style="left:'+f+'%"></div></section><p>'+n.text+"</p>"+n.labels.map((d,g)=>'<div class="dial '+(g===r?"selected":"")+'">'+d+"<span> \u25C2\u3000"+n.values[g][s[g]]+n.units[g]+"\u3000\u25B8 </span></div>").join("")+'<p class="msg">'+(o>=2?n.hint:a)+"</p><small>"+(n.labels.length>1?"\uFF37 \uFF33\u3000\u9805\u76EE\u3000\u3000":"")+"\uFF21 \uFF24\u3000\u8ABF\u6574\u3000\u3000 \uFF25\u3000\u78BA\u5B9A</small></article>",c.querySelector("section").classList.toggle("green",l())}return Te("instrument"),h(),u=>{let f=n.labels.length;if(u==="KeyE"){if(l()){t.fx("switch"),Te("instrument",!1),e();return}o++,a="\u7167\u5408\u3067\u304D\u307E\u305B\u3093\u3002\u8A2D\u5B9A\u5024\u3092\u518D\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002",t.play(132,76,.33,.17,"triangle")}else{if(a="",u==="KeyW"||u==="KeyS")r=(r+f+(u==="KeyW"?-1:1))%f;else if(u==="KeyA"||u==="KeyD"){let d=n.values[r].length;s[r]=(s[r]+d+(u==="KeyA"?-1:1))%d}else return;t.fx("ui")}h()}}var Uc=class{init(){if(this.ctx){this.ctx.resume();return}let t=this.ctx=new AudioContext,e=t.createDynamicsCompressor();e.threshold.value=-16,e.ratio.value=7,e.connect(t.destination),this.master=t.createGain(),this.master.connect(e);for(let r of["music","se","env"])this[r]=t.createGain(),this[r].connect(this.master);let n=t.createBuffer(1,t.sampleRate*4,t.sampleRate),s=n.getChannelData(0);for(let r=0;r<s.length;r++)s[r]=Math.random()*2-1;this.buffer=n,this.layers=[];for(let r of[520,1700,82,46,104,32]){let o;if(r>150){o=t.createBufferSource(),o.buffer=n,o.loop=!0;let l=t.createBiquadFilter();l.frequency.value=r,o.connect(l),o.start(),o=l}else o=t.createOscillator(),o.type=r===104?"triangle":"sine",o.frequency.value=r,o.start();let a=t.createGain(),c=t.createStereoPanner();a.gain.value=0,o.connect(a),a.connect(c),c.connect(this.env),this.layers.push({gain:a,pan:c})}this.beat=0,this.next=0,this.bird=0,this.volume()}volume(t=!1){if(this.ctx)for(let e of["master","se","env","music"])this[e].gain.setTargetAtTime(e==="master"&&(this.muted||t)?0:(Be[e]/100)**1.3,this.ctx.currentTime,.04)}play(t,e,n,s,r="sine",o="se",a=0,c=0){let l=this.ctx;if(!l)return;let h,u,f=l.currentTime+a;r==="noise"?(h=l.createBufferSource(),h.buffer=this.buffer,h.loop=!0,u=l.createBiquadFilter(),h.connect(u)):(h=u=l.createOscillator(),u.type=r),u.frequency.setValueAtTime(t,f),u.frequency.exponentialRampToValueAtTime(e,f+n);let d=l.createGain();d.gain.setValueAtTime(1e-4,f),d.gain.exponentialRampToValueAtTime(s,f+Math.min(.08,n*.16)),d.gain.exponentialRampToValueAtTime(1e-4,f+n);let g=l.createStereoPanner();g.pan.value=c,u.connect(d),d.connect(g),g.connect(this[o]),h.start(f),h.stop(f+n+.03),h.onended=()=>{h.disconnect(),u.disconnect(),d.disconnect(),g.disconnect()}}fx(t){let e=(...n)=>this.play(...n);switch(t){case"check":case"pencil":e(3700,1950,.14,.12,"noise"),e(2300,4600,.19,.11,"noise","se",.093);break;case"fold":e(1800,4200,.28,.24,"noise"),e(3100,530,.29,.21,"noise","se",.13);break;case"wipe":e(1230,565,.23,.13,"noise");break;case"chain":e(3600,2450,.096,.093,"noise"),e(1990,830,.081,.07,"noise","se",.073);break;case"click":e(1280,270,.065,.118,"triangle"),e(2500,460,.056,.13,"noise");break;case"creak":e(440,160,1.16,.087,"triangle"),e(1720,190,.86,.22,"noise");break;case"brake":e(1380,840,.38,.059,"triangle"),e(1180,100,.5,.15,"noise");break;case"bell":for(let n of[0,.14])for(let s of[1140,1750,2870])e(s,s-7,.86,.072,"sine","se",n);break;case"shutter":e(3600,110,.13,.65,"noise"),e(760,185,.11,.21,"square"),e(5100,150,.19,.44,"noise","se",.125);break;case"radio":e(2300,390,.8,.25,"noise"),e(1120,1120,.16,.07);break;case"wood":case"metal":case"sand":e(t==="sand"?1800:750,90,.26,.25,"noise"),t!=="sand"&&e(t==="wood"?111:470,75,.22,.09,"triangle");break;case"cash":for(let n=0;n<12;n++)e(510+100*n,710+n*160,.38,.1,"triangle","se",n*.049),e(4400,3200,.08,.25,"noise","se",n*.049);break;case"gate":case"switch":e(510,54,1.7,.45,"noise"),e(115,36,1.55,.33,"triangle"),e(71,26,.45,.48,"sine","se",1.04);break;case"call":e(78,340,4.5,.31),e(171,71,5,.19,"triangle"),e(42,31,6,.47);break;case"splash":e(55,23,5,.76),e(1780,75,6,.94,"noise"),e(83,24,2.8,.36,"triangle");break;case"bot":e(140,1060,.67,.14,"triangle"),e(120,550,.46,.16,"triangle","se",.3);break;case"page":e(3600,460,.26,.22,"noise");break;default:e(670,1080,.115,.09,"triangle"),e(3100,410,.13,.07,"noise")}}update(t,e,n,s,r,o){if(!this.ctx)return;let a=this.ctx.currentTime;t!==this.track&&(this.track=t,this.beat=0,this.next=a,this.music.gain.setTargetAtTime(t==="cut"?0:(Be.music/100)**1.3,a,.025));let c=t==="cut",l=t==="lab",h=!o&&s!==7&&!l&&!c&&t!=="city"&&t!=="still",u=n?.x||0,f=n?.z||0,d=Math.hypot(u-19,f+5),g=Math.atan2(19-u,f+5)+(n?.yaw||0),v=[h?.35+.19*Math.sin(e*1.17):0,l?.03:.045,s>3?.044:0,l?.18:.023,r?.26/(1+d*.22):0,s>=6?.11:0];if(o&&(v=[s===7||t==="still"?0:.05,.01,.02,.035,0,s>=5?.09:0]),this.layers.forEach(({gain:_,pan:M},y)=>{_.gain.setTargetAtTime(c||t==="city"?0:v[y],a,c?.026:.34),M.pan.setTargetAtTime(y===4?Math.sin(g):y===0?.38*Math.sin(e*.46):0,a,.2)}),a>this.bird&&h&&s<4&&(this.bird=a+8+Math.random()*15,this.play(1240,615,.94,.049,"sine","env",0,.61),this.play(1420,720,.63,.035,"sine","env",.36,.62)),a<this.next||c||t==="normal")return;let p=this.beat++,m=(_,M,y,E="sine",S=_)=>this.play(_,S,M,y,E,"music");if(t==="city"){this.next=a+.171;let M=130.81*2**([0,5,7,0,9,5,7,7][Math.floor(p/8)%8]/12),y=[0,4,7,12,14,12,7,4,7,9,12,16,14,7,4,2][p%16];if(m(M*2**(y/12)*2,.35,.19,"triangle"),p%2===0&&(m(M/2,.38,.23,"triangle"),m(165,.24,.28,"sine",41)),p%4===2&&m(5e3,.18,.19,"noise",840),p%8===0)for(let E of[0,4,7])m(M*2**(E/12),1.17,.046,"sawtooth")}else{this.next=a+(l?1.29:2.6);let _=(t==="title"?[146.83,220,293.66,164.81,130.81,220,196,110]:l?[49,50,73,98,103,51]:[55,56,82,41,39])[p%(t==="title"?8:l?6:5)];m(_,6,.14),m(_*.501,6,.18),m(_*2.01,3,.046,"triangle"),s===7&&p%7===4&&this.play(235,64,5,.084,"sine","env",0,-.65)}}};function Fc(i){i.draw();let t=i.renderer.domElement,e=document.createElement("canvas");e.width=Math.min(936,t.width),e.height=Math.round(e.width*t.height/t.width);let n=e.getContext("2d");return n.imageSmoothingEnabled=!1,n.drawImage(t,0,0,e.width,e.height),e.toDataURL("image/jpeg",.89)}function Ou(i,t){i.u.photo.value=t===2?1:0;let e=Fc(i);return i.u.photo.value=0,$t("flash").animate([{opacity:.94},{opacity:0}],{duration:390}),e}function Zp(i,t,e){let n=[],s=i.cam,r=s.clone(),o=[i.u.mode.value,i.ocean.visible,t.abyss.visible];s.position.set(0,29.73,-19.45),s.rotation.set(-.23,0,0,"YXZ");for(let a of[1,3,6,7,8])i.lighting(a===6?3:a>=7?4:1),i.u.mode.value=a===6?3:0,i.ocean.visible=a<7,t.abyss.visible=a>=7,t.doors.forEach(c=>c.visible=a>=7),a===3&&e.run(6.1,i),a===8&&(s.position.set(0,-9,-117),s.lookAt(0,-10,-134)),n.push(Fc(i)),e.hide(),i.u.shadow.value=i.u.sw.value=0;return t.doors.forEach(a=>a.visible=o[2]),s.copy(r),[i.u.mode.value,i.ocean.visible,t.abyss.visible]=o,n}function Bu(i,t,e){Te("album");let n=e==="compare"||e==="browse"&&i.length>1,s=n?[(t+i.length-1)%i.length,t]:[t],r=$t("album");r.className=n?"pair":"";let o=e==="archive"?"\u4F50\u4F2F\u306E\u5199\u771F\u3000"+(t+1)+" / 5":s.map(a=>"\u7B2C "+(a+1)+" \u65E5").join("\u3000\u3000\u3000\uFF0F\u3000\u3000\u3000");r.innerHTML=s.map(a=>'<img alt="\u89B3\u6E2C\u5199\u771F" src="'+i[a]+'">').join("")+"<div>"+o+"\u3000\u3000"+(e==="browse"?"\uFF21\u30FB\uFF24\u3000\u6BD4\u8F03\u3000\u3000\uFF25\u3000\u9589\u3058\u308B":e==="photo"?t===2?"\uFF25\u3000\u63A1\u7528\u3000\u3000\uFF32\u3000\u9023\u5199\u306E\u5225\u30AB\u30C3\u30C8":"\uFF25\u3000\u63A1\u7528\u3000\u3000\uFF32\u3000\u64AE\u308A\u76F4\u3059":"\uFF25\u3000\u6B21\u3078")+"</div>"}var qi=2240562,gs=9846573,Yi=11974057,aa=7753267,zu=14195771;function Dn(i,t,e=0,n=0,s=0,r=1){let o=pt(i,e,n,s);o.scale.setScalar(r);let a=(...l)=>G(o,...l),c=(...l)=>lt(o,...l);if(t==="box"||t==="kit"){a(t==="kit"?zu:gs,0,0,0,.86,.42,.45),a(qi,0,.09,0,.88,.038,.46),a(qi,0,.32,0,.33,.055,.07);for(let l of[-1,1])if(a(qi,.15*l,.26,0,.045,.13,.07),a(Yi,l*.28,.068,.238,.067,.145,.03),t==="kit")for(let h=0;h<3;h++)Wt(o,Yi,[-.43,.12+h*.06,-.22],[.43,.12+h*.06,-.22],.025)}else if(t==="fuse"||t==="cells")for(let l of t==="cells"?[-.16,.16]:[0]){c(t==="fuse"?gs:3895897,l,0,0,.12,.46);for(let h of[-1,1])c(Yi,l,h*.22,0,.128,.115);c(zu,l,.105,0,.123,.05),t==="cells"&&c(Yi,l,.29,0,.06,.045)}else if(t==="driver"||t==="wrench"||t==="torch"){let l=pt(o);if(l.rotation.z=-.98,lt(l,t==="driver"?gs:qi,0,-.18,0,.09,.51),lt(l,Yi,0,.14,0,.038,.48),t==="torch"&&(lt(l,qi,0,.13,0,.11,.46,.185),lt(l,"!#ffdc8b",0,.365,0,.16,.02)),t==="wrench")for(let h of[-1,1])Wt(l,Yi,[0,.27,0],[h*.14,.42,0],.062)}else if(t==="tester"){a(zu,0,0,0,.47,.67,.22),a(qi,0,0,.12,.38,.57,.03),a(12636589,0,.16,.15,.32,.16,.03),c(Yi,0,-.088,.17,.11,.095).rotation.x=1.57;for(let l of[-1,1])Wt(o,l===1?gs:qi,[l*.1,-.2,.18],[l*.31,-.3,.2],.021),Wt(o,l===1?gs:qi,[l*.31,-.3,.2],[l*.31,.12,.2],.033),Wt(o,Yi,[l*.31,.12,.2],[l*.31,.26,.2],.015)}else if(t==="gloves")for(let l of[-1,1]){let h=pt(o,l*.18,0,0);h.rotation.z=l*.16,G(h,14012080,0,0,0,.27,.31,.13),G(h,3562085,0,-.17,0,.26,.09,.14);for(let u=0;u<4;u++)lt(h,14012080,u*.068-.1,.165,0,.034,.205-Math.abs(u-1)*.028);Ht(h,13617062,-l*.135,.024,0,.055,.11,.06).rotation.z=l*.48}else if(t==="cloth")for(let l=0;l<3;l++)a(l===1?9479579:14735031,0,l*.088-.04,0,.61,.085,.39).rotation.y=l*.09;else if(t==="sacks")for(let l=0;l<3;l++)c([3632997,4677763,9134403][l],(l-1)*.245,0,0,.122,.49),c(15655616,(l-1)*.245,.012,0,.126,.13);else if(t==="brush"){a(aa,0,.04,0,.72,.14,.24),a(aa,.18,.16,0,.32,.14,.18);for(let l=-5;l<=5;l++)a(l%2?11440977:13349747,l*.06,-.11,0,.049,.17,.22)}return o}function Oc(i,t){let e=pt(i);if(t==="bag"){Ht(e,13617320,0,-.065,0,.39,.3,.21,0);for(let s of[-1,1])Wt(e,13617320,[s*.18,.07,0],[s*.21,.38,0],.05),Wt(e,13617320,[s*.21,.38,0],[0,.29,0],.047)}else if(t==="seal")lt(e,3764084,0,0,0,.32,.13,.32,10).rotation.x=1.57,ye(e,"008",0,0,.072,.46,.19,"#194445","#f2c782"),ye(e,"\u2212134",0,0,-.072,.46,.19,"#194445","#f2c782",Math.PI);else if(t==="can"){lt(e,gs,0,0,0,.21,.52);for(let n of[-.266,.266])lt(e,Yi,0,n,0,.219,.04);lt(e,15322004,0,.025,0,.215,.155),Ht(e,qi,0,.291,.075,.048,.016,.087)}else{let n=t==="glass"?2642244:8632260;lt(e,n,0,-.07,0,.19,.46),lt(e,n,0,.205,0,.19,.11,.075),lt(e,n,0,.317,0,.075,.14),lt(e,t==="glass"?n:3241118,0,.405,0,.095,.056),lt(e,15325619,0,-.038,0,.196,.189),ye(e,t==="glass"?"\u785D\u5B50":"PET",0,-.04,.199,.206,.096,"#e6d9b4","#263c36")}return e}function Gy(i){let t=pt(i,2.91,7.63,16.76);t.rotation.y=Math.PI,G(t,aa,0,0,0,3.15,1.91,.16),G(t,9856573,0,0,.09,2.99,1.75,.045);for(let s=0;s<3;s++)for(let r of[-1,1]){let o=pt(t,r*(.89+s*.049),-.45+s*.44,.134+s*.003);o.rotation.z=r*(s*.088-.12),G(o,[13020274,12366745,14995360][s],0,0,0,.79,.67,.01);for(let a=0;a<4;a++)G(o,9074527,0,-.18+a*.087,.008,.57-a*.048,.013,.009);Ht(o,gs,0,.26,.024,.032,.032,.026)}ye(t,"\u5341\u4E8C\u6708\u3000 7",-1,.56,.169,.76,.21,"#903e2c"),ye(t,"\u591C\u306F\u6238\u7DE0\u308A",.99,-.36,.168,.78,.23,"#c4af81","#392d23",0).rotation.z=-.1;let e=Yn(96,80,s=>{s.fillStyle="#657f7d",s.fillRect(0,0,96,80),s.fillStyle="#b5ae73",s.beginPath(),s.ellipse(48,40,33,34,.3,0,7),s.fill(),s.fillStyle="#ded3aa",s.fillRect(46,15,4,65),s.fillRect(24,33,49,4),s.fillStyle="#572e27";for(let[r,o]of[[48,20],[48,50],[23,34],[73,34]])s.fillRect(r-5,o-4,10,8)});Ee(t,new Xe(.81,.67),new We({map:e}),.99,.34,.19);let n=pt(t,0,0,.22);G(n,14931373,0,0,0,1.03,1.42,.021),ye(n,"\u696D\u52D9\u6307\u793A\u66F8",0,.43,.023,.87,.24,"#e4d8b5","#29231b");for(let s=0;s<7;s++)G(n,8549468,-.04,.214-s*.104,.02,.78-s%3*.05,.013,.005);return G(n,12166260,.415,-.605,.023,.14,.14,.016).rotation.z=.78,Ht(n,gs,0,.65,.057,.046,.046,.05),n}function Jp(i){let t=pt(i.root),e=Gy(t),n={},s=(h,u,f,d,g,v=.42,p=2.8,m)=>i.targets.push({id:h,v:new Ye(u,f,d),label:g,size:v,range:p,show:m});s("board",2.91,7.7,16.51,"\u6307\u793A\u66F8\u3092\u53D6\u308B",1.02,3.2);for(let[h,u,f,d]of[["homeRack",-1.97,8.9,Math.PI/2],["westRack",-22.54,-1.02,Math.PI]]){let g=pt(t,u,6,f);g.rotation.y=d,G(g,5653301,0,1,0,2.89,2.13,.09);for(let M of[.54,1.19,1.94])G(g,aa,0,M,.27,2.96,.1,.59);for(let M of[-1.435,1.435])G(g,aa,M,1,.255,.096,2,.6);ye(g,"\u8CB8 \u51FA \u5099 \u54C1\u3000\uFF0F\u3000\u4E00\u62EC",0,2.154,.31,2.22,.36);let v=(M,y,E)=>g.localToWorld(new Ye(M,y,E));s(h,...v(0,2.15,.33).toArray(),"\u5FC5\u8981\u306A\u5099\u54C1\u3092\u307E\u3068\u3081\u3066\u53D6\u308B",.41,3.1);let p=v(0,0,.26),m=d===Math.PI?1.7:.49,_=d===Math.PI?.49:1.7;i.walls.push([p.x-m,p.x+m,p.z-_,p.z+_]),Vs[h].forEach((M,y)=>{let E=(y%3-1)*.89,S=y<3?1.56:.9;n[M]=Dn(g,M,E,S,.32,.89),s("tool-"+M,...v(E,S,.43).toArray(),"\u53D6\u308B\u3000"+Xi[M],.336,2.82,()=>n[M].visible)})}for(let[h,u,f]of[["glass",-46,14],["seal",-47,-7]]){let d=Oc(t,h);d.position.set(u,Fe(u,f)+.12,f),d.rotation.z=1.34,i.pieces[h]=d,s(h,...d.position.toArray(),"\u3057\u3083\u304C\u3093\u3067\u8ABF\u3079\u308B",.65,3.6,()=>d.visible)}let r=Oc(t,"seal");r.position.set(-46,Fe(-46,-10)+.15,-10),s("echo",...r.position.toArray(),"\u3082\u3046\u4E00\u5EA6\u8ABF\u3079\u308B",.65,3.5,()=>r.visible);let o=pt(i.tower,0,29.28,-2.05);lt(o,10057290,0,0,0,.62,.19).rotation.x=1.57;let a=lt(o,7572618,0,0,-.112,.54,.055);a.rotation.x=1.57;let c=lt(o,"!#ffdf98",0,0,-.12,.54,.06);c.rotation.x=1.57,s("lens",0,29.28,-16.22,"\u96C6\u5149\u30EC\u30F3\u30BA\u3092\u6E05\u6383",.56,2.2);let l=G(t,"!#85eb95",19,7.24,-4.39,.48,.08,.04);return h=>{e.visible=!Zt(h,"board");for(let[u,f]of Object.entries(n))f.visible=!h.bag.includes(u)&&!h.spent.includes(u);r.visible=h.day===2&&Zt(h,"seal"),c.visible=Zt(h,"lens")||![1,4].includes(h.day),i.beam.children[0].material.opacity=c.visible?.085:.034,l.visible=!(h.day===3&&Zt(h,"photo")&&!Zt(h,"repair"))}}var wn=11118745,Br=3493445,ku=9721143,la=1513752;function Vy(i){let t=pt(i),e=pt(t,0,.95,-.56);for(let c of[-1,1]){let l=pt(t,0,.355,c*.565);for(let[h,u,f]of[[.346,.036,la],[.31,.017,wn],[.26,.007,7830129]])Ee(l,new Hn(h,u,5,24),f,0,0,0).rotation.y=Math.PI/2;for(let h=0;h<12;h++){let u=h*Math.PI/6;Wt(l,wn,[.035*Math.sign(Math.cos(u)),0,0],[0,.31*Math.sin(u),.31*Math.cos(u)],.005)}Wt(l,wn,[-.1,0,0],[.1,0,0],.035);for(let h=-5;h<5;h++){let u=f=>[0,.395*Math.cos(f*.29),.395*Math.sin(f*.29)];Wt(l,h===3?ku:Br,u(h),u(h+1),.047)}for(let h of[-1,1])Wt(t,Br,[h*.073,.36,c*.565],[h*.05,.93,c*.39],.022);Wt(t,Br,[0,.31,.06],[0,.92,c*.39],.028),Wt(t,Br,[0,.31,.06],[0,.355,c*.565],.021),Wt(e,wn,[0,.12,.1],[c*.34,.13,.22],.021),Wt(e,la,[c*.34,.13,.22],[c*.39,.124,.397],.039),Wt(e,wn,[c*.28,.134,.2],[c*.41,.165,.305],.012),Wt(e,la,[c*.26,.129,.18],[c*.16,-.14,-.01],.007);for(let h=0;h<=8;h++)Wt(e,wn,[c*.246,-.11,-.13+h*.045],[c*.279,.184,-.13+h*.045],.006),Wt(e,wn,[-.24+h*.06,-.11,-.13],[(-.24+h*.06)*1.15,.184,-.164],.006)}for(let c=0;c<4;c++){let l=-.11+c*.1,h=.49+c*.024;for(let u of[-1,1])Wt(e,c===3?ku:wn,[-h/2,l,.02+.171*u],[h/2,l,.02+.171*u],.008),Wt(e,wn,[u*h/2,l,-.15],[u*h/2,l,.19],.008)}G(e,Br,0,-.118,.02,.49,.018,.35),lt(e,wn,-.27,.18,.236,.054,.047),Ht(e,11965782,-.27,.212,.236,.055,.037,.055),Wt(e,la,[-.27,.193,.23],[-.278,.2,.309],.014),Wt(t,wn,[0,.65,-.44],[0,1.08,-.46],.034),Wt(t,ku,[0,.57,-.18],[0,.62,-.22],.031),Ht(t,4467747,0,.955,.31,.17,.07,.226),G(t,Br,0,.816,.685,.305,.052,.49);for(let c of[-1,1])Wt(t,wn,[c*.127,.82,.88],[c*.075,.36,.565],.015),Wt(t,wn,[.054,.31+.093*c,.06],[.054,.355+.044*c,.565],.013),Wt(t,wn,[0,.31,.06],[c*.12,.31+c*.15,.06],.017),G(t,la,c*.15,.31+c*.15,.06,.116,.032,.089);lt(t,wn,.053,.31,.06,.112,.032).rotation.z=1.57;let n=Wt(t,wn,[0,.38,.28],[-.198,0,.57],.02),s=ye(t,"\u81EA\u7531\u306B\u3069\u3046\u305E",-.287,1.01,-.523,.375,.175,"#e7d6a9","#382c1c",-Math.PI/2),r=pt(e,0,.004,.03),o=pt(t,0,.97,.717),a={};for(let c of["brush","cloth","gloves","torch","tester","driver","fuse","cells","wrench","kit","box","sacks"]){let l=["box","kit","sacks"].includes(c);a[c]=Dn(l?o:r,c,0,0,0,l?.55:.4)}return{g:t,handle:e,stand:n,note:s,cargo:r,rear:o,items:a}}function Hy(i,t){return Fe(i,t)<2?"\u7802\u6D5C":Math.abs(i)<2||Math.abs(t+1)<2||Math.abs(i-11)<1.8&&t>=-2&&t<21||Math.abs(t-20)<2&&i>=0&&i<13?"\u5C0F\u9053":"\u8349\u5730"}var Bc=class{constructor(t,e){this.w=t,this.audio=e,this.model=Vy(t.root),this.target={id:"bike",label:"\u81EA\u8EE2\u8ECA\u306B\u4E57\u308B",v:new Ye,range:3.1,size:1.02,show:()=>this.model.g.visible&&!this.ride},t.targets.push(this.target)}bind(t,e){this.s=t,this.p=e,this.b=t.bike,this.speed=this.look=this.steer=this.travel=this.lastBell=0,this.pitch=-.33,(t.day===1||e.top||!this.safe(this.b.x,this.b.z,this.b.yaw)&&this.b.ride)&&(this.b.ride=!1),this.sync()}get ride(){return this.b.ride}sync(){let{g:t,stand:e,note:n,cargo:s,rear:r}=this.model,o=this.b;t.visible=this.s.day>=2,t.position.set(o.x,Fe(o.x,o.z),o.z),t.rotation.y=o.yaw,this.target.v.copy(t.position),this.target.v.y+=.84,e.visible=!o.ride,n.visible=!this.s.bikeNote&&!o.ride,s.visible=o.loaded&&this.s.bag.length>0,r.visible=o.loaded;let a=0,c=0;for(let[l,h]of Object.entries(this.model.items))h.visible=this.s.bag.includes(l),h.visible&&(h.parent===r?h.position.set(0,.25*c++,0):(h.position.set(a%2?.118:-.118,.03+.06*Math.floor(a/2),.06*(a%3-1)),a++));this.target.label=n.visible?"\u81EA\u8EE2\u8ECA\u306E\u30E1\u30E2\u3092\u8AAD\u3080":"\u4E57\u308B\u3000\uFF0F\u3000\uFF32\u3000\u8377\u7269\u306E\u7A4D\u307F\u964D\u308D\u3057"}safe(t,e,n){for(let s of[-.82,0,.82]){let r=t+Math.sin(n)*s,o=e+Math.cos(n)*s;if(Fe(r,o)<.76||Math.hypot(r,o-0)>52||Math.abs(r)<2.65&&o>46.7||!this.p.free(r,o,this.w)||Math.abs(r)<8.4&&o>6.6&&o<17.45||Math.abs(Math.abs(r)-20)<5.4&&o>-9.9&&o<-.06||Math.hypot(r,o+14)<5.1||Math.abs(Math.abs(r)-10)<.46&&[-24,2,21].some(a=>Math.abs(o-a)<.46))return!1}return!0}toggle(){let t=this.b,e=this.p;if(t.ride){for(let n of[t.yaw,t.yaw+Math.PI,t.yaw+1.57,t.yaw-1.57]){let s=t.x+.9*Math.cos(n),r=t.z-.9*Math.sin(n);if(e.free(s,r,this.w)&&Fe(s,r)>.53){e.spawn(s,r,t.yaw,-.1);break}}t.loaded=!1}else e.spawn(t.x,t.z,t.yaw),t.loaded=this.s.bag.length>0;t.ride=!t.ride,this.speed=this.look=this.steer=0,this.pitch=-.33,this.sync(),Or(),this.audio.fx("chain")}mouse(t,e){let n=55e-5+Be.mouse*36e-6;this.look=me(this.look-t*n,-1.52,1.52),this.pitch=me(this.pitch-e*n,-1.05,.56)}update(t){let e=this.b,n=this.p,s=this.audio,r=Hy(e.x,e.z),o=r==="\u5C0F\u9053"?0:r==="\u8349\u5730"?1:2,a=Sn.has("KeyS"),c=Sn.has("KeyW")&&!a;a&&!this.braking&&this.speed>1&&s.fx("brake"),this.braking=a,this.speed=Pn.damp(this.speed,c?[10.25,6.3,4.35][o]:0,a?5:c?1.55:.58+o*.5,t),this.speed<.045&&(this.speed=0),this.steer=Pn.damp(this.steer,+Sn.has("KeyA")-Sn.has("KeyD"),10,t);let l=this.steer*t*(2.12-this.speed*.064);this.safe(e.x,e.z,e.yaw+l)&&(e.yaw+=l);let h=this.speed*t,u=Math.ceil(h/.105);for(let v=0;v<u;v++){let p=e.x-Math.sin(e.yaw)*h/u,m=e.z-Math.cos(e.yaw)*h/u;if(!this.safe(p,m,e.yaw)){this.speed=0;break}e.x=p,e.z=m}let f=this.travel;this.travel+=this.speed*t,Math.floor(f/1.28)!==Math.floor(this.travel/1.28)&&(s.play([750,1800,970][o],155,.37,.08+o*.034,"noise","env"),c&&s.fx("chain"),c&&Math.floor(this.travel/1.28)%3===0&&s.play(150,76,.18,.063,"triangle")),this.sync();let d=(Fe(e.x-Math.sin(e.yaw)*.6,e.z-Math.cos(e.yaw)*.6)-Fe(e.x+Math.sin(e.yaw)*.6,e.z+Math.cos(e.yaw)*.6))/1.2,g=this.model;return g.g.rotation.order="YXZ",g.g.rotation.x=d,g.handle.rotation.y=this.steer*.21,n.x=e.x,n.z=e.z,n.yaw=e.yaw,n.y=n.y==null?Fe(n.x,n.z):Pn.damp(n.y,Fe(n.x,n.z),28,t),n.cam.position.set(n.x+.46*Math.sin(e.yaw),n.y+1.58+.002*Be.bob*(.007+o*.013)*this.speed*Math.sin(this.travel*6),n.z+.46*Math.cos(e.yaw)),n.cam.rotation.set(this.pitch+d*.55,n.yaw+this.look,-this.steer*this.speed*65e-6*Be.bob,"YXZ"),r}};function Kp(i,t){G(i,Qe,0,0,-.39,11.43,5.81,.75),G(i,t,0,.03,0,11.17,5.62,.36);for(let e of[-1,1])for(let n of[-1,1])wi(i,5.32*e,2.53*n,.22,.114,xs)}function $p(i){let{root:t,sound:e,state:n}=i,s=n.radio;Kp(t,5264197),Ze(t,"\u6C96\u5408\u89B3\u6E2C\u90E8\u3000\u53D7\u4FE1\u6A5F\u3000NR-16",-2.73,2.24,4.49,.5);for(let g=0;g<14;g++)G(t,Qe,-3.3,-.79+g*.189,.24,3,.091,.1);for(let g=0;g<3;g++)for(let v=0;v<5;v++)G(t,9080440,-4.61+v*.62,-.74+g*1.13,.28,.036,1,.02);let r=zr(t,1.98,1.62,.31,5.52,1.06),o=pt(t,-4.24,-1.84,.4);G(o,Qe,0,0,0,.86,1.11,.32);let a=G(o,_s,0,0,.18,.67,.62,.18);Ze(t,"\u96FB\u6E90",-3,-1.82,1.12),i.action("power","\u96FB\u6E90\u3092\u5207\u308A\u66FF\u3048\u308B",o,.95,1.23,()=>{s.power=!s.power,e.fx("click")});let c=[["mhz","\u4E3B\u540C\u8ABF",0,153,159],["fine","\u5FAE\u8ABF\u6574",2,0,9],["trim","\u96D1\u97F3\u6291\u5236",4,0,5]],l=[];for(let[g,v,p,m,_]of c){let E=function(S){if(!s.power)return i.message("\u5DE6\u306E\u8D64\u3044\u30B9\u30A4\u30C3\u30C1\u3067\u96FB\u6E90\u3092\u5165\u308C\u308B");s[g]=me(s[g]+S,m,_),e.fx("click")},M=ca(t,p,-.32,.4,.7);l.push(M),Ze(t,v,p,-1.53,1.68,.41);let y=0;i.action(g,"\u4E0A\u4E0B\u306B\u30C9\u30E9\u30C3\u30B0\u30FB\u30DB\u30A4\u30FC\u30EB\u3067\u8ABF\u6574",M,1.79,1.63,{down:()=>y=0,drag:(S,x,w,P)=>{y+=P+w,Math.abs(y)>.31&&(E(Math.sign(y)),y=0)},wheel:S=>E(-S)})}let h=pt(t,2,-2.25,.36);G(h,Qe,0,0,0,3.51,.55,.31),ye(h,"\u901A\u3000\u4FE1",0,0,.17,3.28,.43,"#734537");let u=()=>s.power&&s.mhz===156&&s.fine===8&&s.trim===3,f=Ht(t,"!#90ffab",4.74,-2.25,.33,.14,.14,.12);i.action("tx","\u901A\u4FE1\u30DC\u30BF\u30F3",h,3.51,.7,()=>{if(e.fx("radio"),!s.power)return i.message("\u96FB\u6E90\u304C\u5165\u3063\u3066\u3044\u306A\u3044");if(u()){i.done("\u89B3\u6E2C\u90E8\u3000\uFF0F\u3000\u56DE\u7DDA\u63A5\u7D9A");return}if(s.mhz===155&&s.fine===4)return i.message(n.day<3?"\u2026\u2026\u56DB\u79D2\u304A\u304D\u306E\u77ED\u3044\u4FE1\u53F7\u3060\u3002":"\u53D7\u4FE1\u8A18\u9332\u300C\u50D5\u3082\u3001\u5BFE\u5FDC\u6E08\u307F\u306B\u3059\u308B\u3093\u3067\u3059\u304B\u300D\u2026\u2026\u4ECA\u306E\u306F\u3001\u50D5\u306E\u58F0\u3060\u3002",5);i.message("\u96D1\u97F3\u3067\u805E\u304D\u53D6\u308C\u306A\u3044\u3002\u53D7\u4FE1\u5F37\u5EA6\u3092\u4E0A\u3052\u3088\u3046")}),i.job.key==="static"&&!i.data.lost&&(s.mhz=155,s.fine=4,s.trim=1,i.data.lost=!0);let d=0;return g=>{let v=Math.min(1,Math.abs(s.mhz-156)*.46+Math.abs(s.fine-8)*.13+Math.abs(s.trim-3)*.16);a.position.y=s.power?.18:-.18,f.visible=u(),c.forEach(([p,m,_,M,y],E)=>l[E].rotation.z=2.14-4.28*(s[p]-M)/(y-M)),r(s.power?s.mhz+"."+s.fine+" MHz  "+Math.round((1-v)*100)+"%":"OFF"),s.power&&(d-=g)<=0&&!i.end&&(d=.17,v&&e.play(2300,570,.33,v*.175,"noise","env"),s.mhz===155&&s.fine===4?e.play(635,580,.115,.08,"triangle","env"):u()&&e.play(412,423,.26,.015,"sine","env")),i.help=s.power?u()?"\u53D7\u4FE1\u826F\u597D\u3002\u901A\u4FE1\u30DC\u30BF\u30F3\u3067\u547C\u3073\u51FA\u3059":"\u6307\u5B9A\u5C40 156.8 MHz\u3000\uFF0F\u3000\u96D1\u97F3\u6291\u5236\u3092\u56DE\u3057\u3066\u53D7\u4FE1\u5F37\u5EA6\u3092\u6700\u5927\u306B\u3059\u308B":"\u96FB\u6E90\u3092\u5165\u308C\u3001\u5C40\u306E\u5468\u6CE2\u6570\u306B\u540C\u8ABF\u3059\u308B"}}function Gu(i){let{root:t,data:e,sound:n,job:s,state:r}=i,o=s.work==="repair";Kp(t,4085075),Ze(t,"DG\u201341\u3000\u4E3B\u767A\u96FB\u6A5F",-3.94,2.15,2.52,.44);let a=pt(t,-4.27,1,.3);G(a,Qe,0,0,0,.87,1.54,.16);let c=G(a,_s,0,0,.23,.72,.64,.35);ye(a,"\u5165",.8,.43,.18,.45,.4),ye(a,"\u5207",.8,-.43,.18,.45,.4);let l=pt(t,.35,.08,.27);G(l,Qe,0,0,0,5.42,4.29,.21);let h=Dn(t,"tester",4.14,-.32,.42,3.12),u=zr(t,4.14,.19,.94,1.16,.55),f=pt(t,3.26,-1.54,.95);lt(f,_s,0,-.23,0,.113,.77),lt(f,xs,0,.31,0,.039,.37),Ze(t,"\u691C\u67FB\u68D2",3.45,-2.17,1.51);let d=-1,g=()=>{if(o&&!e.open)return i.message("\u30AB\u30D0\u30FC\u306E\u4E0B\u306B\u7AEF\u5B50\u304C\u3042\u308B");if(d<0)return i.message("\u8D64\u3044\u691C\u67FB\u68D2\u306E\u5148\u3092\u4E38\u3044\u7AEF\u5B50\u3078");e.measured=d,n.fx("click"),o&&d===1&&!e.fitted?(e.found=!0,i.message("\uFF22\u3060\u3051\u5C0E\u901A\u304C\u306A\u3044\u3002\u9ED2\u304F\u713C\u3051\u3066\u3044\u308B\u3002")):!o&&d===(r.day===1?1:2)?i.done(r.day===1?"\u5BBF\u820E\u56DE\u8DEF\u3000100 V \uFF0F \u6B63\u5E38":"\u5730\u4E0B\u56DE\u7DDA\u3000\u2212240 V \uFF0F \u9006\u6D41"):o?i.message("\u3053\u306E\u56DE\u8DEF\u306B\u306F\u5C0E\u901A\u304C\u3042\u308B"):i.message("\u5225\u306E\u56DE\u8DEF\u306E\u7AEF\u5B50\u3082\u8ABF\u3079\u3088\u3046")};i.action("probe","\u8D64\u3044\u691C\u67FB\u68D2\u3092\u7AEF\u5B50\u307E\u3067\u30C9\u30E9\u30C3\u30B0",f,.85,1.24,{drag:(S,x)=>{f.position.set(S,x-.42,1.37),d=Math.round((S-.35)/1.54)+1,(d<0||d>2||Math.abs(x+1.12)>.56||Math.abs(S-.35-(d-1)*1.54)>.52)&&(d=-1)},up:()=>{g(),f.position.set(3.26,-1.54,.95),d=-1}});let v;for(let S=0;S<3;S++){let x=(S-1)*1.54;G(l,Xs,x,.28,.165,1.18,3.4,.096);for(let w of[-.48,.79])G(l,Jn,x,w,.33,.67,.27,.33);Ze(l,["\uFF21\u3000\u706F","\uFF22\u3000\u5BBF","\uFF23\u3000\u4E0B"][S],x,1.46,1.25,.43),wi(l,x,-1.2,.36,.254,xs),S===1&&o?(v=Dn(l,"fuse",x,.15,.48,2.12),G(v,2695451,0,.02,.12,.21,.18,.06),i.action("burnt","\u9ED2\u3044\u30D2\u30E5\u30FC\u30BA\u3092\u3064\u307E\u3093\u3067\u5F15\u304D\u51FA\u3059",v,.88,1.5,{drag:(w,P)=>{e.found&&!e.removed&&(v.position.x=w-.35,v.position.y=P-.08)},up:()=>{if(!e.found)return i.message("\u5148\u306B\u30C6\u30B9\u30BF\u30FC\u3067\u5C0E\u901A\u3092\u8ABF\u3079\u308B");i.distance>.82?(e.removed=!0,n.fx("click")):(v.position.set(0,.15,.48),i.message("\u5916\u5074\u307E\u3067\u5F15\u304D\u629C\u304F"))}})):Dn(l,"fuse",x,.15,.48,2.12)}if(!o)return a.visible=!1,()=>{u(e.measured===void 0?"V \u2014":["200","100","\u2212240"][e.measured]),i.help="\u691C\u67FB\u68D2\u3092"+(r.day===1?"\u5BBF\u820E\uFF08\u5BBF\uFF09":"\u5730\u4E0B\uFF08\u4E0B\uFF09")+"\u306E\u4E38\u3044\u7AEF\u5B50\u307E\u3067\u30C9\u30E9\u30C3\u30B0"};let p=pt(t,.35,.08,1.02);G(p,9321519,0,0,0,5.55,4.47,.24);for(let S=0;S<6;S++)G(p,Qe,0,-1.2+S*.178,.15,2.52,.067,.06);Ze(p,"\u96FB\u6E90\u3092\u5207\u3063\u3066\u304B\u3089\u958B\u653E",0,.73,3.81,.55);let m=[];e.bolts??=[0,0,0,0];let _=Dn(t,"driver",-4.18,-1.25,1.35,1.95),M=Dn(t,"fuse",-2.99,-1.45,.54,1.85);i.action("spare","\u4E88\u5099\u3092\uFF22\u306E\u53D7\u3051\u91D1\u5177\u3078\u30C9\u30E9\u30C3\u30B0",M,.75,1.32,{drag:(S,x)=>{e.removed&&M.position.set(S,x,1.24)},up:(S,x)=>{e.removed&&Math.abs(S-.35)<.57&&Math.abs(x-.23)<.83?(e.fitted=!0,n.fx("click")):(M.position.set(-2.99,-1.45,.54),i.message("\u53E4\u3044\u90E8\u54C1\u3092\u629C\u3044\u3066\u540C\u3058\u4F4D\u7F6E\u3078"))}}),i.action("lever","\u4E3B\u96FB\u6E90\u3092\u4E0A\u4E0B\u306B\u64CD\u4F5C",a,1.12,1.73,()=>{e.off?e.closed?(e.started=!0,n.fx("switch"),n.play(42,115,1.72,.24,"triangle"),i.done("\u4E3B\u96FB\u6E90\u5FA9\u5E30\u3000\uFF0F\u3000\u5B9A\u683C\u904B\u8EE2",1.4)):i.message("\u4EA4\u63DB\u3057\u3066\u30AB\u30D0\u30FC\u3092\u9589\u3058\u308B\u307E\u3067\u901A\u96FB\u3067\u304D\u306A\u3044"):(e.off=!0,n.fx("switch"))});let y=[];for(let S=0;S<4;S++)y.push(Ht(t,"!#75b0bd",-.81+S*.73,1,.93,.045,.124,.045));let E=pt(t,.35,2.44,.44);Ze(E,"\u30AB\u30D0\u30FC\u3092\u9589\u3058\u308B",0,0,3.64,.47),i.action("cover","\u30AB\u30D0\u30FC\u3092\u623B\u3059",E,3.74,.53,()=>{e.closed=!0,e.open=!1,n.fx("metal")}),i.action("panel","\u30AB\u30D0\u30FC\u3092\u5916\u3059",p,5.4,4.35,()=>{e.bolts.every(S=>S===1)&&!e.closed&&(e.open=!0,e.wet=i.elapsed,n.fx("metal"),i.message("\u2026\u2026\u5185\u5074\u304B\u3089\u6D77\u6C34\u304C\u6EF4\u3063\u3066\u3044\u308B\u3002",2.6))});for(let S=0;S<4;S++){let w=function(P){if(!e.off)return i.message("\u307E\u305A\u5DE6\u306E\u4E3B\u96FB\u6E90\u3092\u5207\u308B");e.closed||(e.bolts[S]=me(e.bolts[S]+P,0,1),n.fx("click"))},x=wi(p,(S%2?1:-1)*2.29,(S<2?1:-1)*1.77,.26,.214,xs);m.push(x),i.action("screw"+S,"\u53CD\u6642\u8A08\u56DE\u308A\u306B\u56DE\u3059\u30FB\u30DB\u30A4\u30FC\u30EB\u4E0A",x,.85,.8,{wheel:P=>w(-P*.5),drag:(P,I,D,k)=>{let Y=P-x.position.x-.35,C=I-x.position.y-.08;w((Y*k-C*D)/Math.max(.06,Y*Y+C*C)/5)}})}return()=>{for(let S=0;S<4;S++){m[S].rotation.z=e.bolts[S]*5,m[S].visible=e.closed||e.bolts[S]<1;let x=i.hit(i.mx,i.my);x?.id==="screw"+S&&e.off&&!e.closed?_.position.set(i.mx+.55,i.my+.43,1.69):x?.id.startsWith("screw")||_.position.set(-4.18,-1.25,1.35)}y.forEach((S,x)=>{S.visible=!!e.open&&i.elapsed-e.wet<3.3,S.position.y=1.6-((i.elapsed+x*.27)%1)**2*3.77}),c.position.y=e.off&&!e.started?-.41:.41,p.visible=!e.open,E.visible=!!(e.fitted&&e.open),l.visible=!!e.open,v.visible=!e.removed,M.visible=!e.closed,e.fitted&&M.position.set(.35,.23,.72),u(e.measured===void 0?"\u03A9 \u2014":e.measured===1&&!e.fitted?"OL":"0.3"),i.help=e.off?e.closed?"\u4E3B\u96FB\u6E90\u3092\u5165\u308C\u308B":e.open?e.found?e.removed?e.fitted?"\u30AB\u30D0\u30FC\u3092\u9589\u3058\u3066\u518D\u8D77\u52D5":"\u5DE6\u306E\u4E88\u5099\u3092\u7A7A\u3044\u305F\u91D1\u5177\u306B\u5DEE\u3057\u8FBC\u3080":"\u713C\u3051\u305F\u90E8\u54C1\u3092\u5F15\u304D\u629C\u304F":"\u691C\u67FB\u68D2\u3092\u5404\u7AEF\u5B50\u3078\u3002OL \u306F\u65AD\u7DDA":e.bolts.every(S=>S===1)?"\u30AB\u30D0\u30FC\u3092\u5916\u3059":"\u56DB\u9685\u306E\u30CD\u30B8\u3092\u53CD\u6642\u8A08\u56DE\u308A\u306B\u7DE9\u3081\u308B":"\u4E3B\u96FB\u6E90\u3092\u5207\u308B"}}var Wy=["\u30D7\u30E9","\u91D1\u5C5E","\u30AC\u30E9\u30B9"],Vu=[4487019,4349308,9791299];function Hu(i){let{root:t,data:e,job:n,sound:s}=i,r=n.work==="tie",o=[],a=[],c={can:1,bottle:0,bag:0,glass:2,seal:1}[n.id],l=i.state.partial.open??=[!1,!1,!1];e.tied??=[!1,!1,!1];for(let f=0;f<3;f++){let d=(f-1)*3.64,g=pt(t,d,-1.88,0);Ht(g,Vu[f],0,0,0,1.46,1.12,.94,1);let v=pt(g,0,.69,.36);Ht(v,Qe,0,0,.25,1.28,.37,.52);for(let m of[-1,1])G(v,Vu[f],m*1.18,.08,.49,.19,.51,.19).rotation.z=-m*.38;Ze(g,Wy[f],0,-.19,1.7,.57,1.03);let p=pt(g,0,.97,.54);for(let m of[-1,1])Ht(p,Vu[f],m*.19,.1,0,.36,.17,.13,0).rotation.z=m*.54;G(p,kr,0,-.06,0,.19,.22,.13),a.push(v),o.push(p),i.action("sack"+f,r?"\u888B\u306E\u53E3\u3092\u6A2A\u306B\u7D5E\u3063\u3066\u7D50\u3076":"\u53E3\u3092\u6A2A\u306B\u5F15\u3044\u3066\u958B\u304F",v,2.86,1.15,{drag:(m,_)=>{Math.abs(m-i.sx)>.63&&(r?e.tied[f]=!0:l[f]=!0,e.sound||(e.sound=!0,s.fx("fold")))},down:()=>e.sound=!1,up:()=>{r&&e.tied.every(Boolean)&&i.done("\u4E09\u3064\u306E\u888B\u3092\u56DE\u53CE\u7BB1\u3078")}})}if(r)return Dn(t,"gloves",0,1.4,.22,3.5),()=>{i.help="\u305D\u308C\u305E\u308C\u306E\u888B\u306E\u53E3\u3092\u6A2A\u306B\u7D5E\u308A\u3001\u7D50\u3076",o.forEach((f,d)=>{f.visible=e.tied[d],a[d].scale.x=f.visible?.22:1})};let h=Oc(t,n.id);h.scale.setScalar(3.18),h.position.set(0,1.37,1.3);let u=Dn(t,"gloves",-2.61,1.35,1,1.69);return e.yaw??=0,i.action("debris","\u30C9\u30E9\u30C3\u30B0\u3067\u62FE\u3046\u3000\uFF0F\u3000\u30DB\u30A4\u30FC\u30EB\u3067\u56DE\u8EE2",h,2.72,2.65,{wheel:f=>{e.yaw+=f*.52},drag:(f,d,g,v,p)=>{p===2?(e.yaw+=g,h.rotation.x-=v):h.position.set(f,d,1.38)},up:(f,d,g)=>{if(g===2)return;let v=1+Math.round(f/3.64);d<-.57&&d>-3.37&&v>=0&&v<=2&&(v!==c?i.message(n.id==="seal"?"\u7DD1\u9752\u3060\u3002\u91D1\u5C5E\u306E\u672D\u3089\u3057\u3044\u3002":"\u6750\u8CEA\u304C\u9055\u3046\u3002\u56DE\u3057\u3066\u78BA\u304B\u3081\u3088\u3046"):l[v]?(e.put=!0,s.fx("fold"),i.done(n.id==="seal"?"\u300C008\u300D\u2026\u2026\u81EA\u5206\u306E\u8077\u54E1\u756A\u53F7\u3060\u3002":"\u5206\u5225\u3057\u3066\u888B\u306B\u5165\u308C\u305F",n.id==="seal"?2.8:.82)):i.message("\u5148\u306B\u888B\u306E\u53E3\u3092\u6A2A\u306B\u5F15\u3044\u3066\u5E83\u3052\u3088\u3046")),h.position.set(0,1.37,1.3)}}),()=>{h.visible=!e.put,h.rotation.y=e.yaw,u.rotation.z=.25,a.forEach((f,d)=>{f.scale.x=l[d]?1:.39,f.scale.y=l[d]?1:.37,o[d].visible=!1}),i.help=e.put?"\u56DE\u53CE\u6E08\u307F":"\u54C1\u7269\u3092\u56DE\u3057\u3066\u6750\u8CEA\u3092\u78BA\u8A8D\u3002\u888B\u306E\u53E3\u3092\u6A2A\u306B\u5E83\u3052\u3001\u54C1\u7269\u3092\u30C9\u30E9\u30C3\u30B0"}}function jp(i){let{root:t,data:e,sound:n,state:s}=i;e.face??=0,e.tool??="brush";let r=pt(t,-.82,0,0);for(let[m,_,M]of[[3.22,0,6045997],[3.08,.18,Jn],[2.91,.31,Xs],[2.78,.38,3430752]])lt(r,M,0,0,_,m,.28,m,24).rotation.x=Math.PI/2;for(let m=0;m<8;m++)wi(r,Math.cos(m*.785)*3.07,Math.sin(m*.785)*3.07,.4,.091,Qe);let o=96;e.grids||(e.grids=[0,1].map(m=>{let _=Array(o*o).fill("0");for(let M=0;M<(s.day===4?18:27);M++){let y=M*2.4+m,E=48+Math.cos(y)*(7+M*13%34),S=48+Math.sin(y)*(7+M*13%34);for(let x=0;x<_.length;x++){let w=x%o,P=Math.floor(x/o);(w-E)**2+(P-S)**2<(M%2?14:30+10*Math.sin(w*P))&&(w-48)**2+(P-48)**2<45**2&&(_[x]=M%2?"2":"1")}}return _.join("")}));let a=Yn(o,o,()=>{}),c=a.image.getContext("2d"),l=Ee(r,new Xe(5.63,5.63),new We({map:a,transparent:!0,depthWrite:!1}),0,0,.58),h=[];for(let[m,_,M]of[["brush","\u30D6\u30E9\u30B7\u3000\u5869",1.95],["cloth","\u96D1\u5DFE\u3000\u6C34\u6EF4",.15]]){let y=Dn(t,m,4.42,M,.7,1.98);h.push(y),Ze(t,_,4.42,M-.58,2.34,.42),i.action(m,"\u6E05\u6383\u7528\u5177\u3092\u6301\u3064",[4.42,M-.2],2.58,1.53,()=>{e.tool=m,n.fx("page")})}let u=ca(t,4.42,-1.85,.3,.58);Ze(t,"\u88CF\u8FD4\u3059",4.42,-2.78,1.82,.43);let f=0,d=0,g=-1,v=!0;i.action("turn","\u30EC\u30F3\u30BA\u3092\u88CF\u8FD4\u3059",u,1.6,1.58,()=>{e.face=1-e.face,f=.49,v=!0,n.fx("metal")});function p(m,_){if(f>0)return;let M=e.grids[e.face].split(""),y=Math.round((m+.82)/5.63*o+48),E=Math.round(48-_/5.63*o),S=e.tool==="brush"?"1":"2";for(let P=-9;P<=9;P++)for(let I=-9;I<=9;I++){let D=(E+I)*o+y+P;y+P>=0&&y+P<o&&M[D]===S&&P*P+I*I<=81&&(M[D]="0")}i.elapsed-g>.13&&(g=i.elapsed,n.fx("wipe"));let x=M.join(""),w=x.split(S).length-1;e.grids[e.face]=w<=10?x.replaceAll(S,"0"):x,v=!0,s.day===4&&!e.seen&&e.face===1&&(e.seen=!0,d=.72),e.grids.every(P=>!/[12]/.test(P))&&i.done("\u5149\u306E\u8F2A\u90ED\u304C\u623B\u3063\u305F")}return i.action("lens","\u5DE6\u30DC\u30BF\u30F3\u3092\u62BC\u3057\u3066\u62ED\u304F",r,5.8,5.8,{down:p,drag:(m,_,M,y)=>{let E=Math.ceil(Math.hypot(M,y)/.24);for(let S=1;S<=E;S++)p(m-M+S*M/E,_-y+S*y/E)}}),m=>{if(f=Math.max(0,f-m),r.scale.x=Math.max(.03,Math.abs(Math.cos(f*6.41))),d>0&&(v=!0,d-=m),v){v=!1,c.clearRect(0,0,o,o),d>0&&(c.fillStyle="#061418d4",c.beginPath(),c.ellipse(55,36,6,9,0,0,7),c.fill(),c.fillRect(45,45,20,29));for(let y=0;y<96;y+=4)c.strokeStyle="#7cc5bf51",c.beginPath(),c.arc(48,48,y/2,0,7),c.stroke();let M=e.grids[e.face];for(let y=0;y<M.length;y++)M[y]!=="0"&&(c.fillStyle=M[y]==="1"?y%3?"#ecdfc1":"#cbb395":y%7?"#66b7df":"#cff6ff",c.fillRect(y%o,Math.floor(y/o),1,1));a.needsUpdate=!0}h.forEach((M,y)=>{let E=y===0==(e.tool==="brush"),S=E&&i.held?.id==="lens";M.position.set(S?i.mx:4.42,S?i.my:1.95-1.8*y,S?1.55:.7),M.rotation.z=E?.21:0});let _=M=>/[12]/.test(e.grids[M])?"\u672A\u6E05\u6383":"\u6E08";i.help=(e.face?"\u88CF\u9762":"\u8868\u9762")+"\u3000\uFF0F\u3000"+(e.tool==="brush"?"\u30D6\u30E9\u30B7\u3067\u767D\u3044\u5869\u3092\u843D\u3068\u3059":"\u96D1\u5DFE\u3067\u9752\u3044\u6C34\u6EF4\u3092\u62ED\u3046")+"\u3000\u3000\u8868 "+_(0)+" \u30FB \u88CF "+_(1)}}function Qp(i){let{data:t,root:e,sound:n}=i,s=pt(e),r=pt(e),o=pt(r,0,.68,.18),a=pt(e,0,.12,1.32);G(e,5256997,0,0,-1.52,11.5,5.88,.41);for(let u=-4;u<=4;u++)G(e,8740932,u*1.24,0,-1.28,1.19,5.66,.16);function c(u,f,d,g,v,p){G(u,7684905,f,d,g,v,p,.64);for(let m of[-1,1]){G(u,10909772,f+m*v*.41,d,g+.35,.23,p+.04,.12),G(u,10054718,f,d+m*p*.41,g+.36,v+.04,.22,.12);for(let _ of[-1,1])wi(u,f+m*v*.41,d+_*p*.41,g+.44,.075,Qe)}}c(s,0,0,1.72,4.78,4.55),Ze(s,"\u89B3\u6E2C\u6A5F\u6750\u3000\uFF0F\u3000\u53D6\u6271\u6CE8\u610F",0,0,3.35,.58,2.34),s.position.x=t.moved?-3.71:0,G(r,Qe,0,0,-.82,3.97,3.64,.7),c(o,0,-.63,-.56,3.88,3.47),Ze(o,"\u4F50\u3000\u4F2F",0,-.68,1.46,.52,.01);for(let u=0;u<8;u++)Ee(a,new Hn(1.15-u*.094,.082,5,16),12358752,0,0,u*.04);let l=pt(e,.22,-.28,.36);Ee(l,new Hn(.22,.066,5,12),Jn,0,0,0),G(l,Jn,.59,0,0,.81,.113,.105),G(l,Jn,.91,-.085,0,.17,.24,.1);let h=[];for(let[u,f]of["\u624B\u7D19","\u624B\u5E33","\u5199\u771F"].entries()){let d=pt(e,(u-1)*1.16,0,.05);G(d,u===1?7751224:kr,0,0,0,1.07,1.57,.13),u===2&&(G(d,8361364,0,.24,.09,.93,.84,.056),G(d,3496035,0,.046,.13,.93,.47,.067)),ye(d,f,0,-.42,.15,.81,.34),h.push(d),i.action("doc"+u,"\u624B\u306B\u53D6\u3063\u3066\u8ABF\u3079\u308B",d,1.11,1.78,()=>{t["read"+u]=!0,n.fx("page"),i.message(["\u300C\u6BCD\u3055\u3093\u3078\u3002\u65E5\u66DC\u306E\u8239\u3067\u5E30\u308B\u3002\u99C5\u3067\u5F85\u3063\u3066\u3066\u300D","\u88CF\u8868\u7D19\u306B\u4E03\u65E5\u9593\u306E\u8A18\u9332\u304C\u6B8B\u3063\u3066\u3044\u308B\u3002","\u65E5\u4ED8\u304C\u9055\u3046\u306E\u306B\u3001\u540C\u3058\u6D77\u304C\u5199\u3063\u3066\u3044\u308B\u3002"][u],2.6),t.read0&&t.read1&&t.read2&&i.done("\u624B\u7D19\u3068\u5199\u771F\u3092\u53D6\u308A\u51FA\u3057\u305F\u3002\u624B\u5E33\u3092\u958B\u3053\u3046\u3002",1.7)})}return i.action("lid","\u4E0A\u3078\u5F15\u3044\u3066\u84CB\u3092\u958B\u3051\u308B",o,4,4.5,{drag:(u,f)=>{if(!t.key)return i.message("\u7E04\u306E\u4E0B\u306B\u4F55\u304B\u3042\u308B");f-i.sy>.84&&(t.open=!0,n.fx("wood"))}}),i.action("key","\u5C0F\u3055\u306A\u9375\u3092\u62FE\u3046",l,2.15,.82,()=>{t.key=!0,n.fx("click")}),i.action("rope","\u90AA\u9B54\u306A\u7E04\u3092\u53F3\u3078\u79FB\u3059",a,2.55,2.55,{drag:(u,f)=>{a.position.x=me(u,0,4),u>2.3&&(t.rope=!0)},up:()=>{a.position.x=t.rope?4:0,n.fx("wipe")}}),i.action("crate","\u6728\u7BB1\u3092\u5DE6\u3078\u5F15\u304F",s,4.84,4.6,{drag:(u,f,d)=>{s.position.x=me(s.position.x+d,-4,0),s.position.x<-2.98&&(t.moved=!0)},up:()=>{s.position.x=t.moved?-3.71:0,n.fx("wood")}}),()=>{a.visible=!!t.moved&&!t.rope,l.visible=!!t.rope&&!t.key,o.visible=!t.open,h.forEach((u,f)=>{u.visible=!!t.open,u.position.y=t["read"+f]?-1.69:0,u.rotation.z=t["read"+f]?.22:0}),i.help=t.moved?t.rope?t.key?t.open?"\u4E2D\u306E\u4E09\u70B9\u3092\u624B\u306B\u53D6\u308B":"\u84CB\u3092\u4E0A\u306B\u5F15\u3044\u3066\u958B\u3051\u308B":"\u843D\u3061\u3066\u3044\u308B\u9375\u3092\u62FE\u3046":"\u7E04\u3092\u53F3\u3078\u5916\u3059":"\u6728\u7BB1\u3092\u5DE6\u306B\u305A\u3089\u3057\u5965\u3092\u8ABF\u3079\u308B"}}function t0(i){let{data:t,job:e,root:n,sound:s,state:r}=i,o=di.indexOf(e.key),a=[90,270,0][o],c=[[43,0],[-43,0],[0,-44]][o],l=[0,1,2].map(C=>Fe(c[0]+1.32*Math.sin(C*2.094),c[1]+1.32*Math.cos(C*2.094))),h=l.map(C=>Math.round((Math.max(...l)-C)*6)+1),u=di.some(C=>Zt(r,C));t.legs??=h.map((C,B)=>u&&B===0?C:0),t.az??=[40,320,30][o];let f=[],d=[],g=pt(n,-1.4,1.35,.22);G(g,Jn,0,0,0,3.83,1.71,.64),G(g,Qe,0,0,.36,3.62,1.49,.15);let v=pt(g,-.91,.03,.51);G(v,12509337,0,0,0,1.53,.53,.08);for(let C of[-.19,.19])G(v,Qe,C,0,.06,.031,.54,.02);let p=Ht(v,16644561,0,0,.12,.128,.162,.11),m=ca(g,.91,0,.58,.57),_=zr(n,4.42,1.94,.71,2.92,.91),M=lt(g,Xs,0,1,0,.43,.36),y=G(g,_s,0,1.26,0,.16,.15,.78),E=pt(n,-1.4,-.24,1);Dn(E,"kit",0,0,0,4.14),Ze(E,"\u8A2D\u7F6E\u4F4D\u7F6E",0,-1.44,2.74,.48),i.action("place","\u30B1\u30FC\u30B9\u3092\u5730\u9762\u3078\u4E0B\u308D\u3059",E,4,3,{drag:(C,B)=>{i.sy-B>.76&&(t.placed=!0,s.fx("metal"))}});let S=()=>h.every((C,B)=>C===t.legs[B]);for(let C=0;C<3;C++){let it=function(At){t.spread&&(t.legs[C]=me(t.legs[C]+At,0,10),s.fx("click"))},B=-1.4+(C-1)*2.25,K=pt(n,B,-2.16+h[C]*.18,.23);G(K,6116423,0,-.35,-.29,2.19,.43,.31);let H=lt(n,xs,B,0,0,.115,1),at=lt(n,Qe,B,0,0,.083,1),Z=wi(n,B,-.5,.54,.22,Jn),et=zr(n,B,-2.78,.54,1.67,.52);f.push({x:B,foot:K,upper:H,lower:at,bolt:Z,display:et}),i.action("leg"+C,"\u30DB\u30A4\u30FC\u30EB\u4E0A\u3067\u4F38\u3070\u3059\u30FB\u4E0B\u3067\u7E2E\u3081\u308B",Z,.95,1.03,{wheel:At=>it(-At)})}let x=pt(n,-1.4,-.28,1.07);Ze(x,"\u811A\u3092\u958B\u304F\u3000\u2194",0,0,3,.62),i.action("spread","\u6A2A\u306B\u5F15\u3044\u3066\u4E09\u811A\u3092\u5E83\u3052\u308B",x,3.2,.99,{drag:C=>{Math.abs(C-i.sx)>1&&(t.spread=!0,s.fx("click"))}}),i.action("az","\u30DB\u30A4\u30FC\u30EB\u3067\u30BB\u30F3\u30B5\u30FC\u3092\u56DE\u3059",m,1.36,1.36,{wheel:C=>{t.az=(t.az-10*C+360)%360,s.fx("click")}});let w=pt(n,3.42,-1.66,.78);lt(w,Jn,0,.29,0,.113,.34),lt(w,Xs,0,-.03,0,.204,.49);let P=lt(n,Qe,0,0,.42,.049,1),I=[];for(let C=0;C<3;C++){let B=3.3+C*1.14;wi(n,B,.47,.66,.284,[_s,Xs,Jn][C]),Ze(n,["\u8D64","\u7DD1","\u9EC4"][C],B,-.16,.82,.4),I.push(B)}let D=wi(n,5.53,-1.62,.72,.44,_s);Ze(n,"\u96FB\u6E90",5.53,-2.41,1.39,.46),i.action("lead","\u7DD1\u306E\u30D7\u30E9\u30B0\u3092\u540C\u3058\u8272\u306E\u7AEF\u5B50\u3078",w,.88,1.13,{drag:(C,B)=>{w.position.set(C,B,1)},up:(C,B)=>{t.cable=Math.abs(C-I[1])<.45&&Math.abs(B-.47)<.46,t.cable?(s.fx("click"),w.position.set(I[1],.47,1)):(i.message("\u7DD1\u306E\u7AEF\u5B50\u306B\u63A5\u7D9A\u3059\u308B"),w.position.set(3.42,-1.66,.78))}});let k=()=>t.spread&&S()&&t.az===a&&t.cable;i.action("boot","\u96FB\u6E90\u3092\u5165\u308C\u3066\u6CE2\u9AD8\u3092\u8AAD\u3080",D,1,1,()=>{if(!k())return i.message("\u6C34\u5E73\u30FB\u6307\u5B9A\u65B9\u4F4D\u30FB\u7DD1\u306E\u30B1\u30FC\u30D6\u30EB\u3092\u78BA\u8A8D");t.boot=!0,D.rotation.z=1.57,s.fx("radio"),i.done(o===2?"\u53D7\u4FE1\u3000\uFF0F\u3000\u9707\u6E90\u306F\u5CF6\u306E\u771F\u4E0B\u2026\u2026\uFF1F":"\u53D7\u4FE1\u3000\uFF0F\u3000\u6E2C\u5B9A\u30C7\u30FC\u30BF\u3092\u4FDD\u5B58",1.84)});let Y=Dn(n,"wrench",-5.38,-.36,1.03,1.73);return()=>{let C=t.legs.map((at,Z)=>at-h[Z]);E.visible=!t.placed,g.visible=!!t.placed,x.visible=t.placed&&!t.spread,f.forEach(({x:at,foot:Z,upper:et,lower:it,bolt:At,display:Gt},A)=>{let F=t.spread?at:-1.4+(A-1)*.32,z=-2.16+h[A]*.18-C[A]*.155;et.visible=it.visible=!!t.placed,At.visible=!!t.spread;let q=(ct,Dt,Nt,Lt,Xt)=>{ct.position.x=(Dt+Lt)/2,ct.position.y=(Nt+Xt)/2,ct.scale.y=Math.hypot(Lt-Dt,Xt-Nt),ct.rotation.z=-Math.atan2(Lt-Dt,Xt-Nt)},J=(F-1.4)*.5;q(et,-1.4,.68,J,-.38),q(it,J,-.38,F,z),At.position.x=J,At.rotation.z=t.legs[A]*.52,Gt(t.spread?C[A]===0?"\u6C34\u5E73":C[A]<0?"\u77ED "+-C[A]:"\u9577 "+C[A]:"\u2014")});let B=i.hit(i.mx,i.my);Y.visible=!!t.spread,Y.position.x=B?.id.startsWith("leg")?B.node.position.x-.31:-5.38,p.position.x=me((C[2]-C[0])*.17,-.6,.6),p.position.y=me((C[1]-(C[0]+C[2])/2)*.09,-.15,.15),g.rotation.z=(C[2]-C[0])*.048,m.rotation.z=-t.az*Math.PI/180,y.rotation.y=m.rotation.z,t.cable&&!i.held&&w.position.set(I[1],.47,1);let K=w.position.x-2.56,H=w.position.y+2.43;P.scale.y=Math.hypot(K,H),P.position.set(2.56+K/2,-2.43+H/2,.64),P.rotation.z=-Math.atan2(K,H),_(t.boot?["1.24 m","0.61 m","\u2212134 m"][o]:t.az+"\xB0 / "+a+"\xB0"),i.help=t.placed?t.spread?S()?t.az!==a?"\u53F3\u306E\u30C0\u30A4\u30E4\u30EB\u3067\u65B9\u4F4D\u3092 "+a+"\xB0 \u306B\u5408\u308F\u305B\u308B":t.cable?"\u96FB\u6E90\u3092\u5165\u308C\u3066\u53D7\u4FE1\u3092\u78BA\u8A8D":"\u7DD1\u306E\u30D7\u30E9\u30B0\u3092\u540C\u8272\u306E\u7AEF\u5B50\u306B\u633F\u3059":"\u4E09\u672C\u306E\u91D1\u5177\u306B\u30DB\u30A4\u30FC\u30EB\u3002\u811A\u3092\u4F38\u7E2E\u3057\u3066\u6C34\u6E96\u5668\u3092\u4E2D\u592E\u3078":"\u6A2A\u3078\u5F15\u3044\u3066\u811A\u3092\u5C55\u958B":"\u30B1\u30FC\u30B9\u3092\u4E0B\u306B\u30C9\u30E9\u30C3\u30B0\u3057\u3066\u8A2D\u7F6E"}}function e0(i){let{root:t,state:e,data:n,sound:s}=i,r=e.day===2?2:5;G(t,7819320,0,0,0,13.41,6.8,.26);for(let p of[-6.49,6.49])G(t,5517091,p,0,.18,.18,6.74,.12);let o=[];n.positions??=r===2?[[-3.18,0],[3.18,0]]:[[-4.15,1.52],[0,1.52],[4.15,1.52],[-2.14,-1.36],[2.14,-1.36]],n.marked??=[];let a=[],c=pt(t,5.41,-2.63,7.1);Wt(c,Jn,[0,0,0],[1,.78,0],.064),Wt(c,3353897,[0,0,0],[-.15,-.114,0],.04),Ze(t,"\u925B\u7B46",5.69,-2.96,1.13,.41);let l=Yn(256,144,()=>{}),h=l.image.getContext("2d"),u=Ee(t,new Xe(8.8,4.95),new We({map:l,transparent:!0,depthWrite:!1}),0,.2,6.8);function f(p,m){let _=(p/8.8+.5)*256,M=(.5-(m-.2)/4.95)*144,y=a.at(-1);y&&(h.strokeStyle="#a6231e",h.lineWidth=1.9,h.beginPath(),h.moveTo(...y),h.lineTo(_,M),h.stroke(),l.needsUpdate=!0),a.push([_,M]),a.length%5===0&&s.fx("pencil")}function d(p){if(a.length<4)return;let m=a.map(I=>I[0]),_=a.map(I=>I[1]),M=Math.min(...m),y=Math.max(...m),E=Math.min(..._),S=Math.max(..._),x=e.frames?.[p+1]||[.5,p===1?.62:.5];if(!(Math.hypot(m[0]-m.at(-1),_[0]-_.at(-1))<Math.max(20,(y-M)*.52)&&y-M>16&&S-E>9&&y-M<237))return i.message("\u8D64\u925B\u7B46\u3067\u5C0F\u3055\u304F\u4E00\u5468\u3001\u59CB\u70B9\u307E\u3067\u623B\u305D\u3046\u3002");if(p===0)return i.message("\u521D\u65E5\u306F\u305F\u3060\u306E\u6CE2\u3060\u3002\u5225\u306E\u65E5\u306B\u4F55\u304C\u5909\u308F\u3063\u305F\uFF1F");if(x[0]*256<M-11||x[0]*256>y+11||x[1]*144<E-10||x[1]*144>S+10)return i.message(E<40?"\u7A7A\u3058\u3083\u306A\u3044\u3002\u6C34\u9762\u306E\u4E0B\u3092\u898B\u3088\u3046\u3002":"\u4E2D\u592E\u306B\u4F4D\u7F6E\u3092\u5408\u308F\u305B\u3066\u898B\u76F4\u305D\u3046\u3002");n.marked.includes(p)||n.marked.push(p),n["ink"+p]=a.slice(0,360);let P=["","\u4E8C\u65E5\u76EE\u3060\u3051\u3001\u6D77\u306E\u4E2D\u306B\u5E2F\u306E\u3088\u3046\u306A\u5F71\u3002","\u767D\u3044\u50B7\u304C\u3042\u308B\u3002\u5F71\u306E\u4E2D\u5FC3\u3067\u8DF3\u306D\u305F\u3093\u3060\u3002","\u540C\u3058\u6D77\u57DF\u306B\u3001\u4ECA\u306F\u4F55\u3082\u3044\u306A\u3044\u3002","\u3053\u3053\u3060\u3051\u76F4\u7DDA\u3060\u3002\u6CE2\u306B\u89D2\u306A\u3093\u3066\u3067\u304D\u308B\u304B\uFF1F"][p];i.message(P,3.1),n.marked.includes(1)&&(r===2||n.marked.includes(2))&&i.done(P,2.1)}function g(p){if(n.zoom=p,h.clearRect(0,0,256,144),n["ink"+p]){h.strokeStyle="#a6231e",h.lineWidth=2,h.beginPath();for(let m of n["ink"+p])h.lineTo(...m);h.stroke()}l.needsUpdate=!0,s.fx("page")}for(let p=0;p<r;p++){let m=pt(t),_=r===2?5.89:3.92;G(m,kr,0,-.023,0,1.04,.684,.025);let M=new zo().load(e.photos[p]);M.colorSpace=tn,M.magFilter=Ue,Ee(m,new Xe(1,.5625),new We({map:M}),0,0,.018),ye(m,"\u7B2C "+(p+1)+" \u65E5",0,-.322,.021,.32,.072,"#e5dbb8","#29251e"),o.push(m),i.action("photo"+p,"\u30C9\u30E9\u30C3\u30B0\u3067\u79FB\u52D5\u30FB\u30AF\u30EA\u30C3\u30AF\u3067\u62E1\u5927",m,_,_*.68,{drag:(y,E,S,x)=>{n.zoom==null&&(n.positions[p]=[me(n.positions[p][0]+S,-5.4,5.4),me(n.positions[p][1]+x,-2.23,2.23)])},up:()=>{i.distance<.15&&g(p)}})}n.zoom!=null&&g(n.zoom);let v=pt(t,0,.2,7);return i.action("enlarge","\u5DE6\u30C9\u30E9\u30C3\u30B0\u3067\u56F2\u3080\u3000\uFF0F\u3000\u30AF\u30EA\u30C3\u30AF\u3067\u673A\u306B\u623B\u3059",v,13,6.67,{down:(p,m)=>{a=[],h.clearRect(0,0,256,144),l.needsUpdate=!0,f(p,m)},drag:(p,m)=>f(p,m),up:()=>{i.distance<.25?g(null):d(n.zoom)}}),()=>{let p=n.zoom!=null;u.visible=v.visible=p,o.forEach((m,_)=>{let M=n.zoom===_;m.scale.setScalar(M?8.8:r===2?5.89:3.92),m.position.set(...M?[0,.2]:n.positions[_],M?5:.4+_*.19)}),c.position.set(p?i.mx+.15:5.41,p?i.my+.114:-2.54,7.1),i.help=p?"\u7B2C "+(n.zoom+1)+"\u65E5\u3000\u8D64\u925B\u7B46\u3067\u7570\u5909\u306E\u4E2D\u5FC3\u3092\u56F2\u3080\u3000\uFF0F\u3000\u30AF\u30EA\u30C3\u30AF\u3067\u623B\u3059":r===2?"\u4E8C\u679A\u306E\u6D77\u3092\u898B\u6BD4\u3079\u3066\u3001\u5F71\u306E\u3042\u308B\u5199\u771F\u3092\u624B\u306B\u53D6\u308B":"\u4E8C\u65E5\u76EE\u306E\u5F71\u3068\u4E09\u65E5\u76EE\u306E\u9BE8\u3092\u305D\u308C\u305E\u308C\u56F2\u3080\u3000\u3000\u78BA\u8A8D "+n.marked.filter(m=>[1,2].includes(m)).length+" / 2"}}var Jn=13080916,xs=9016716,Qe=1648682,_s=10304041,kr=14866098,Xs=3627345;function Ze(i,t,e,n,s,r=.46,o=.52){return G(i,Qe,e,n,o-.05,s+.06,r+.06,.09),ye(i,t,e,n,o+.005,s,r,"#213637","#ffefc2")}function wi(i,t,e,n,s,r){let o=pt(i,t,e,n);return lt(o,r,0,0,0,s,.22,s,12).rotation.x=Math.PI/2,G(o,Qe,0,0,.12,s*1.6,s*.23,.035),o}function ca(i,t,e,n,s=.54){let r=pt(i,t,e,n);lt(r,xs,0,0,0,s*1.14,.13,s*1.14,14).rotation.x=1.57,lt(r,Qe,0,0,.17,s,.33,s,12).rotation.x=1.57;for(let o=0;o<12;o++){let a=o*Math.PI/6;G(r,4543831,Math.sin(a)*s*.91,Math.cos(a)*s*.91,.27,.074,.095,.18).rotation.z=-a}return G(r,kr,0,s*.54,.35,.056,s*.68,.045),r}function zr(i,t,e,n,s,r){let o=Yn(384,Math.round(384*r/s),()=>{}),a=o.image.getContext("2d"),c=Ee(i,new Xe(s,r),new We({map:o}),t,e,n),l="";return(h,u="#b6ffcc")=>{if(l===h+u)return;l=h+u;let f=o.image.height;a.fillStyle="#102426",a.fillRect(0,0,384,f),a.font="bold "+Math.round(f*.66)+"px monospace",a.textAlign="center",a.textBaseline="middle",a.fillStyle=u,a.fillText(h,192,f*.53,368),o.needsUpdate=!0}}var Xy={radio:$p,volts:Gu,repair:Gu,trash:Hu,tie:Hu,store:Qp,tripod:t0,clean:jp,desk:e0},zc=class{constructor(t,e,n,s,r,o){this.sound=s,this.job=t,this.state=e,this.write=r,this.finish=o,this.data=e.partial[t.key]??={},this.regions=[],this.elapsed=0,this.mx=this.my=0,this.scene=new Fi,this.camera=new zi(-8,8,4.5,-4.5,.05,70),this.camera.position.z=28;let a=new Ds(16771796,2.55);a.position.set(-4,7,8),this.scene.add(a,new Ls(16774874,9346467,1.72)),this.root=pt(this.scene),this.root.position.y=-7,this.ring=Ee(this.scene,new Fo(.114,.143,16),new We({color:16768648,depthTest:!1,transparent:!0}),0,0,18),this.ring.renderOrder=30,this.from=n.cam.position.clone(),this.to=this.from.clone().addScaledVector(n.cam.getWorldDirection(new Ye),.32),t.work==="trash"&&(this.to.y-=.73),this.world=n.cam,this.update=Xy[t.work](this),Te("bench"),this.frame(0)}action(t,e,n,s,r,o){this.regions.push({id:t,hint:e,node:n,width:s,height:r,...typeof o=="function"?{down:o}:o})}center(t){let e=t.node;if(Array.isArray(e))return e;for(let n=e;n;n=n.parent)if(!n.visible)return null;return e.getWorldPosition(new Ye).toArray()}get targets(){return this.regions.flatMap(t=>{let e=this.center(t);return e?[{id:t.id,x:e[0],y:e[1],w:t.width,h:t.height}]:[]})}hit(t,e){for(let n=this.regions.length-1;n>=0;n--){let s=this.regions[n],r=this.center(s);if(r&&Math.abs(r[0]-t)<s.width/2&&Math.abs(r[1]-e)<s.height/2)return s}}point(t,e,n,s=0,r=0){if(this.elapsed<.34||this.end)return;let o=e-this.mx,a=n-this.my;this.mx=e,this.my=n;let c=this.hit(e,n);t==="down"?(this.held=c,this.button=r,this.sx=e,this.sy=n,this.distance=0,c?.down?.(e,n,r)):t==="move"?(this.distance+=Math.hypot(o,a),this.held?.drag?.(e,n,o,a,this.button)):t==="up"?(this.held?.up?.(e,n,this.button),this.held=null):c?.wheel?.(s,e,n),this.update(0),t!=="move"&&this.write()}input(t,e){let n=(e.clientX-innerWidth/2)/this.unit,s=(innerHeight/2-e.clientY)/this.unit;this.point(t,n,s,Math.sign(e.deltaY||0),e.button)}message(t,e=2){this.note=t,this.until=this.elapsed+e}done(t="\u4F5C\u696D\u5B8C\u4E86",e=.83){this.end||(this.message(t,e+1),this.end=this.elapsed+e,this.data.finished=!0,this.sound.fx("check"))}frame(t){this.elapsed+=t;let e=1-(1-me(this.elapsed/.38,0,1))**3;this.root.position.y=-7*(1-e),this.world.position.lerpVectors(this.from,this.to,e),this.unit=Math.min(innerWidth/14.8,innerHeight/9);let n=this.camera;n.right=innerWidth/this.unit/2,n.left=-n.right,n.top=innerHeight/this.unit/2,n.bottom=-n.top,n.updateProjectionMatrix(),this.update(t),this.data.finished&&!this.end&&this.done();let s=this.held||this.hit(this.mx,this.my);this.ring.visible=!!s&&!this.held&&e===1,this.ring.position.set(this.mx,this.my,18);let r=this.elapsed<this.until?this.note:this.help,o=s?typeof s.hint=="function"?s.hint():s.hint:"",a=$t("bench"),c="<strong>"+this.job.label+"</strong><span>"+r+"</span><small>"+(o||"\u90E8\u54C1\u306B\u30DE\u30A6\u30B9\u3092\u5408\u308F\u305B\u308B")+"\u3000\uFF0F\u3000Esc\u3000\u4E2D\u65AD</small>";this.content!==c&&(this.content=c,a.innerHTML=c),this.end&&this.elapsed>=this.end&&this.finish()}dispose(){this.world.position.copy(this.from),this.scene.traverse(t=>{let e=t.material;e?.map&&!e.flatShading&&(e.map.dispose(),e.dispose()),(t.geometry?.type==="RingGeometry"||t.geometry?.type==="PlaneGeometry"&&t.geometry.parameters.width!==1||t.geometry?.type==="TorusGeometry")&&t.geometry.dispose()}),this.ring.material.dispose(),Te("bench",!1)}};var qy=["","\u5317\u306E\u4E09\u811A\u306F\u6E05\u6383\u3068\u624B\u9806\u78BA\u8A8D\u306E\u5F8C\u306B\u4F7F\u7528\u3002","\u897F\u6D5C\u3067\uFF15\u70B9\u3092\u5206\u5225\u3057\u3001\u5009\u5EAB\u524D\u306E\u56DE\u53CE\u7BB1\u3078\u3002","\u505C\u96FB\u306B\u5099\u3048\u3001\u4E88\u5099\u54C1\u306F\u671D\u306E\u3046\u3061\u306B\u643A\u884C\u3002","\u5009\u5EAB\u306E\u8377\u306F\u7C97\u96D1\u306B\u6271\u308F\u306A\u3044\u3053\u3068\u3002","\u4E09\u5730\u70B9\u3092\u597D\u304D\u306A\u9806\u306B\u3002\u6700\u5F8C\u306E\u4E00\u53F0\u3067\u81EA\u52D5\u540C\u671F\u3002","\u64AE\u5F71\u306F\u65E5\u6CA1\u5F8C\u3002\u6DF7\u4FE1\u6642\u306F\u518D\u540C\u8ABF\u3002","\u5317\u5074\u306E\u5730\u9762\u304C\u7DE9\u3093\u3067\u3044\u307E\u3059\u3002\u8DB3\u5143\u306B\u6CE8\u610F\u3002"];function Wu(i){let t=Si(i).filter(r=>wc(i,r)),e=[...new Set([...ia(i),...i.bag])];$t("paper").classList.toggle("compact",e.length>6||t.length>10);let n=i.day===4&&!Zt(i,"store"),s=i.day===3&&Zt(i,"photo")?"\u505C\u96FB\u767A\u751F\u3000\u4FEE\u7406\u30FB\u706F\u706B\u78BA\u8A8D\u3092\u8FFD\u52A0":i.day===4&&Zt(i,"store")?"\u6B8B\u7559\u54C1\u3092\u7167\u5408\u3059\u308B\u3053\u3068":i.day===7&&Zt(i,"report")?"\u5317\u306E\u6D77\u5E95\u3078\u3002\u8FCE\u3048\u306F\u4E0B\u3067\u5F85\u6A5F\u3002":"";$t("paper").innerHTML="<article><header>\u51EA\u5F85\u3061\u706F\u53F0\u3000\u696D\u52D9\u6307\u793A\u66F8<em>\u89B3\u6E2C\u90E8<br>\u7BA1\u7406\u5370</em></header><div>\u52E4\u52D9\u65E5\u3000\u3000\u7B2C "+i.day+" \u65E5\u3000\u3000\u3000\u3000\u62C5\u5F53\u3000\u81E8\u6642\u8077\u54E1\u3000\u3000\u3000\u3000\u7121\u7DDA 156.8 MHz</div><section><div><b>\u672C\u65E5\u306E\u696D\u52D9</b>"+t.map(r=>'<p class="'+(i.pin===r.key?"pinned ":"")+(Zt(i,r.key)?"checked":"")+'"><i>'+(Zt(i,r.key)?"\u2713":"")+"</i>"+r.label+(i.jobs[r.key]==="progress"?"\u3000\u9014\u4E2D":"")+"</p>").join("")+(n?'<p class="unknown"><i>\u2713</i>\u5E30\u308A\u306E\u5207\u7B26\u3092\u9810\u304B\u308B</p>':"")+"</div><aside><b>\u643A\u884C\u54C1</b>"+["homeRack","westRack"].map((r,o)=>{let a=e.filter(c=>ea(c)===r);return a.length?"<h4>"+(o?"\u897F\u5009\u5EAB\u30FB\u5165\u53E3\u8107":"\u5BBF\u820E\u30FB\u7121\u7DDA\u5BA4\u306E\u6A2A")+"</h4>"+a.map(c=>"<p><i>"+(i.bag.includes(c)?"\u2713":i.spent.includes(c)?"\u6E08":"")+"</i>"+Xi[c]+"</p>").join(""):""}).join("")+'<h4>\u5CF6\u5185\u7565\u56F3\u3000\u2191 \u5317</h4><div class="map">\u5317\u5CAC<br>\u706F\u53F0<br>\u897F\u5009\u5EAB \u2500 \u767A\u96FB\u5BA4<br>\u5BBF\u820E<br>\u685F\u6A4B</div></aside></section><strong>'+s+"</strong><div>"+qy[i.day]+"\u3000\u5099\u54C1\u306F\u5C31\u5BDD\u6642\u306B\u8FD4\u5374\u3002</div><footer>\uFF37 \uFF33 \uFF0F \u30DB\u30A4\u30FC\u30EB\u3000\u6848\u5185\u5148\u3092\u9078\u3076\u3000\u3000Tab\u30FBEsc\u3000\u3057\u307E\u3046</footer></article>"}function Xu(i,t){let e=Si(i).filter(n=>wc(i,n)&&bc(i,n));if(e.length){let n=e.findIndex(s=>s.key===i.pin);i.pin=e[(n+e.length+t)%e.length].key}Wu(i)}Pp($t("cover"));var ha=$t("view"),ee=new Uc,qr=new URLSearchParams(location.search).has("debug"),ie,Ge,Tn,Gr,Vr,Ji,Ct,Re,st,zt="title",an=!1,pi="",Fn=!1,zn=0,Zi=0,ae=0,ni,ii,Qu,Nn=-1,Ys=0,qu=0,qs,Wc=-1,ua,a0,Gc=0,Yu,n0=!1,kc=0,Xc=!1,Hr,Un,rn,l0,i0=0,qc=()=>Hr||Ru(st);function on(){st.pos=Ct.save(),Wr()}function tf(){Un?.dispose(),Un=null,Hr=null,ie&&(ie.u.photo.value=0,ie.defocus.value=0)}var ef=new Dc(i=>ee.play(i==="\u79C1"?690:i.includes("\u7121\u7DDA")?1040:860,430,.044,.042,"triangle"));function Yy(){if(!ie){ie=Op(ha),Ge=zp(ie.scene),l0=Jp(Ge),rn=new Bc(Ge,ee),Vr=Vp(ie.scene),Vr.hide(),Ji=pt(ie.scene),G(Ji,10447424,0,0,0,5,.5,6);for(let i of[-2.4,2.4])G(Ji,3819600,i,.5,0,.18,1.2,6),Wt(Ji,11712685,[i,1.3,2],[i,1.3,-3],.07);Ct=new Rc(ie.cam,i=>{(!qr||!window.qa.silentSteps)&&ee.fx(i)})}}function Ve(i){i!=="walk"&&($t("toast").textContent=""),zt=i,ae=0,Or(),ii=null;for(let t of["paper","bench","finder","talk","album","hud","cinema","card","instrument"])Te(t,!1);Te("hud",["walk","aim"].includes(zt)),Te("finder",zt==="aim"),Te("cinema",["intro","gate","reveal","whale","contact","city","cash","outro"].includes(zt)||Nn>=0),$t("hint").innerText=""}function pn(i,t){if(!i.length){t();return}Ve("talk"),ef.start(i,t)}function si(i,t){Ve(i),ni=t,zn=0}function Vc(i,t,e,n=3.6){si("card",e),Gc=n,$t("card").innerHTML="<h2>"+i+"</h2>"+t,$t("card").style.opacity=1,Te("card")}function Wr(){qr||!ra(st)&&!n0&&(dn("\u4FDD\u5B58\u3067\u304D\u307E\u305B\u3093\u3002\u30D6\u30E9\u30A6\u30B6\u306E\u7A7A\u304D\u5BB9\u91CF\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002",6e3),n0=!0)}function c0(){$t("sound").innerHTML='<svg viewBox="0 0 24 24"><path d="M3 9h4l5-5v16l-5-5H3z '+(ee.muted?"M16 9l6 6m0-6-6 6":"M16 8q4 4 0 8M19 5q7 7 0 14")+'"/></svg>'}$t("sound").onclick=()=>{ee.init(),ee.muted=!ee.muted,ee.volume(),c0()};c0();window.addEventListener("pointerdown",()=>ee.init(),{once:!0});function Yc(){Fn&&zt==="walk"&&on(),tf(),Fn=an=!1,pi="",Nn=-1,Ve("title"),Te("home"),Te("modal",!1),Te("view",!1),document.exitPointerLock?.(),ee.volume(),$t("toast").textContent="",ua=Iu(),$t("load").disabled=!ua,Nc($t("menu"))}function Xr(){pi="",Te("modal",!1),an?Jc():Yc()}function h0(){pi="settings",qp(Xr,()=>{ie?.resize(),ee.volume(an)})}$t("config").onclick=h0;$t("credits").onclick=()=>{pi="credits",Ws("\u30AF\u30EC\u30B8\u30C3\u30C8",`\u51EA\u5F85\u3061\u306E\u706F\u53F0
THE STILLWATER LIGHT

\u4F01\u753B\u539F\u6848\u3000\u706F\u53F0\u30D0\u30A4\u30C8
\u811A\u672C\u30FB\u9020\u5F62\u30FB\u30D7\u30ED\u30B0\u30E9\u30E0\u3000Codex
\u4F5C\u66F2\u30FB\u52B9\u679C\u97F3\u3000\u30AA\u30EA\u30B8\u30CA\u30EB\u5408\u6210\u97F3\u6E90
\u30BF\u30A4\u30C8\u30EB\u753B\u3000OpenAI image_gen

3D \u63CF\u753B\u3000Three.js \uFF0F MIT License`,[["\u623B\u308B",Xr]])};$t("new").onclick=()=>{ee.init(),ua?(pi="confirm",Ws("\u306F\u3058\u3081\u304B\u3089","\u6700\u521D\u306E\u4E0A\u9678\u6642\u306B\u4FDD\u5B58\u8A18\u9332\u3092\u4E0A\u66F8\u304D\u3057\u307E\u3059\u3002",[["\u623B\u308B",Xr],["\u6700\u521D\u304B\u3089\u59CB\u3081\u308B",()=>Hc()]])):Hc()};$t("load").onclick=()=>{ua&&Hc(ua)};function Zc(){if(document.pointerLockElement!==ha)try{ha.requestPointerLock?.()?.catch(()=>{Fn&&!an&&dn("\u753B\u9762\u3092\u30AF\u30EA\u30C3\u30AF\u3057\u3066\u8996\u70B9\u64CD\u4F5C\u3092\u958B\u59CB\u3000\uFF0F\u3000\u30C9\u30E9\u30C3\u30B0\u3067\u3082\u64CD\u4F5C\u3067\u304D\u307E\u3059")})}catch{}}function Hc(i){ee.init();try{Yy()}catch(t){console.error(t),dn("3D\u63CF\u753B\u3092\u958B\u59CB\u3067\u304D\u307E\u305B\u3093\u3002WebGL 2 \u3092\u6709\u52B9\u306B\u3057\u3066\u304F\u3060\u3055\u3044\u3002",8e3);return}tf(),Fn=!0,an=!1,pi="",Nn=-1,qs=null,Te("modal",!1),Te("home",!1),Te("view"),Zc(),ee.volume(),st=i||Cu(),Ku(),i?(Ve("walk"),dn("\u7B2C "+st.day+" \u65E5\u3000\u8A18\u9332\u304B\u3089\u518D\u958B")):(Ji.visible=!0,si("intro",()=>{Ji.visible=!1,Ct.spawn(0,62,0,.01),Ct.view(Re),pn(bp,()=>{Ve("walk"),Wr(),dn("\uFF37\uFF21\uFF33\uFF24\u3000\u79FB\u52D5\u3000\u3000Shift\u3000\u30C0\u30C3\u30B7\u30E5\u3000\u3000\u30DE\u30A6\u30B9\u3000\u8996\u70B9\u3000\u3000\uFF25\u3000\u8ABF\u3079\u308B\u3000\u3000Esc\u3000\u4F11\u61A9",6500)})}))}function Jc(){if(!Fn||an&&pi)return;an=!0,Or(),ee.volume(!0),document.exitPointerLock?.();let i=[["\u30B2\u30FC\u30E0\u518D\u958B",Zu],["\u8A2D\u5B9A",h0]];st.records.some(t=>ms[t])&&i.push(["\u767A\u898B\u3057\u305F\u8CC7\u6599",()=>{pi="notes",Ws("\u767A\u898B\u3057\u305F\u8CC7\u6599","",st.records.filter(t=>ms[t]).map(t=>[ms[t][0].split(">")[0],()=>{Ws(ms[t][0].split(">")[0],ms[t].map(e=>e.split(">").at(-1)).join("\\n\\n"),[["\u623B\u308B",Xr]])}]).concat([["\u623B\u308B",Xr]]))}]),zt==="walk"&&i.push(["\u8DB3\u5834\u306B\u623B\u308B",()=>{Ju(),Zu()}]),i.push(["\u30BF\u30A4\u30C8\u30EB\u3078",Yc]),Ws("\u4E00\u6642\u505C\u6B62","\u7B2C "+st.day+" \u65E5\u3000"+Tu[st.day]+"\u3000\uFF0F\u3000"+qc().label+`
\uFF37\uFF21\uFF33\uFF24\u3000\u79FB\u52D5\u3000\u3000Shift\u3000\u30C0\u30C3\u30B7\u30E5
\u30DE\u30A6\u30B9\u3000\u8996\u70B9\u3000\u3000\uFF25\u3000\u6C7A\u5B9A`,i)}function Zu(){an=!1,Te("modal",!1),Or(),ee.volume(),zt!=="bench"&&Zc()}function Ju(){rn.ride&&rn.toggle(),Re.lab?Ct.spawn(0,56,0,-.16):Ct.top?Ct.spawn(2.95,-12.25,.5):st.day===1&&st.step===0?Ct.spawn(0,62,0,0):Ct.spawn(5.6,10.55,1.54,-.08),Ct.view(Re)}function Ku(){let i=st.day,t=st.step;i===7&&t>=7&&!Tn&&(Tn=Gp(ie.scene)),Re=i===7&&t>=7?Tn:Ge,Ge.root.visible=Re===Ge,Ge.day=i,Tn&&(Tn.root.visible=Re===Tn,Tn.cash.visible=!1,Tn.spot.intensity=0),Gr&&(Gr.root.visible=!1),Ji.visible=!1,Vr.hide(),ie.u.sw.value=ie.u.shadow.value=0,ie.dome.visible=!Re.lab,ie.ocean.visible=!Re.lab&&i!==7,Ge.abyss.visible=i===7,Ge.doors.forEach((e,n)=>{e.visible=i===7,e.position.x=n?2.08:-2.08}),ie.scene.background=new Qt(594971),rn.bind(st,Ct),st.pos?.length===6&&st.pos[5]<0?Ct.spawn(...st.pos):Ju(),Kc(!0),Ct.free(Ct.x,Ct.z,Re)||Ju(),Ct.y=null,Ct.view(Re)}function Kc(i=!1){let t=st.day,e=st.step,n=st.photos.length===t,s=t===5&&di.every(c=>Zt(st,c)),r=Re.lab?5:t===7?4:Zt(st,"report")||t===6&&Zt(st,"static")?3:n||t===6&&Fr(st).some(c=>c.key==="static")?2:t>=3?4:Zt(st,"board")?1:0;Wc=r,i&&ie.lighting(r),ie.u.mode.value=s?2:t===6&&Zt(st,"static")&&!Zt(st,"retrieve")?3:0,a0=Re.lab?"lab":s?"still":t>=4||t===3&&n?"tense":"normal";let o=Sc(st);Ge.beam.visible=!o,Ge.land.traverse(c=>{c.isPointLight&&(c.visible=!o)}),Tn&&Re.lab&&(Tn.boss.g.visible=e>=12);let a=Ge.pieces;for(let c of Ge.targets)a[c.id]&&!["east","west","north"].includes(c.id)&&(c.show=()=>a[c.id].visible);Ge.targets.find(c=>c.id==="rope").show=()=>a.rope0.visible;for(let[c,l]of Object.entries(a))l.visible=c==="food"?t===1&&!Zt(st,"food"):Mc.includes(c)?t===2&&!Zt(st,c):c==="crate"||c.startsWith("rope")?t<4||t===4&&!Zt(st,"store"):di.includes(c)&&(t>5||t===5&&Zt(st,c));Ge.targets.find(c=>c.id==="board").label=Zt(st,"board")?"\u6307\u793A\u66F8\u3092\u8AAD\u307F\u8FD4\u3059":Zt(st,"call")?"\u6307\u793A\u66F8\u3092\u53D6\u308B":"\u63B2\u793A\u677F\u3000\u671D\u306E\u9023\u7D61\u5F8C\u306B\u53D7\u3051\u53D6\u308B",l0(st),rn.sync();for(let[c,l]of Ge.mounted){let h=Ge.walls.indexOf(l);a[c].visible&&h===-1&&Ge.walls.push(l),!a[c].visible&&h!==-1&&Ge.walls.splice(h,1)}$t("task").innerHTML="<small>\u7B2C "+t+" \u65E5\u3000\uFF0F\u3000"+["\u671D","\u663C","\u5915","\u591C","\u66C7\u5929","\u5730\u4E0B"][r]+"</small>"+(Zt(st,"board")?"Tab\u3000\u696D\u52D9\u6307\u793A\u66F8":qc().label)}function u0(){let i=Hr;if(Ap(st,i),Hr=null,i.fx==="sleep"){sa(st,st.day+1),Wr(),Vc("\u7B2C "+st.day+" \u65E5",Tu[st.day],()=>{Ku(),Ve("walk")});return}if(i.fx==="enter"){st.pos=null,Wr(),Vc("\u6C34\u6DF1\u3000\u2015 \u2015 \u2015","\u5916\u90E8\u89B3\u6E2C\u54E1\u3000008",()=>{Ku(),Ve("walk")});return}if(i.key==="repair"&&ee.fx("switch"),Kc(),on(),Ve("walk"),i.work&&!qr&&!document.pointerLockElement&&dn("\u753B\u9762\u3092\u30AF\u30EA\u30C3\u30AF\u3057\u3066\u8996\u70B9\u64CD\u4F5C\u306B\u623B\u308B"),i.key==="board"){ee.fx("click"),nf();return}Zt(st,"board")&&ee.fx("pencil"),i.work==="tripod"&&di.every(t=>Zt(st,t))&&(ie.u.mode.value=1,ie.cam.lookAt(Ct.x*2,0,Ct.z*2),si("still",()=>pn(qe[5][5].lines,()=>{ie.u.mode.value=2,ie.cam.lookAt(0,0,-94),si("still",()=>pn(qe[5][6].lines,()=>Ve("walk")))})))}function nf(){if(!Zt(st,"board"))return dn("\u671D\u306E\u9023\u7D61\u5F8C\u3001\u5BBF\u820E\u5165\u53E3\u306E\u63B2\u793A\u677F\u3078\u3002");Ve("paper"),st.pin??=Ru(st).key,Wu(st),Te("paper"),ee.fx("fold"),$t("paper").animate([{transform:"translateY(90%) rotate(13deg) scaleY(.16)"},{transform:"translateY(3%) scaleY(.44)"},{transform:"none"}],{duration:385,easing:"ease-out"})}function Zy(){ee.fx("fold"),Ve("pocket"),Te("paper"),$t("paper").animate([{transform:"none"},{transform:"translateY(78%) rotate(-9deg) scaleY(.13)"}],{duration:245,fill:"none"}),on()}function sf(i,t,e){Ve("album");let n=["sort","archive"].includes(t)?0:i.length-1;Qu={images:i,i:n,type:t,done:e},Bu(i,n,t),ee.fx("page")}function Jy(i){let t=Qu;if(t.type==="photo"&&i==="KeyR"){if(st.negative){m0();return}delete st.pending,on(),p0();return}if(t.type==="browse"&&["KeyA","KeyD"].includes(i))t.i=(t.i+t.images.length+(i==="KeyA"?-1:1))%t.images.length;else if(i==="KeyE"){if(!["archive","sort"].includes(t.type)||++t.i===t.images.length){Te("album",!1),t.done();return}}else return;ee.fx("page"),Bu(t.images,t.i,t.type)}function f0(i){let t=Zp(ie,Ge,Vr);Kc(!0),sf(t,"archive",i)}function d0(i){Hr=i,st.jobs[i.key]="progress";let t=()=>pn(i.lines,u0);if(ee.fx(i.id),i.work){let e=()=>{Ve("bench"),Xc=!1,kc=0,document.exitPointerLock?.(),Un=new zc(i,st,ie,ee,on,()=>{Un.dispose(),Un=null,t()}),on()};i.key==="repair"&&!st.partial.repair?pn(qe[3][3].lines,e):e();return}if(i.i===9&&st.day===7&&(Yu=Yp("7-9",ee,t),Yu)){Ve("instrument"),Te("instrument");return}if(i.fx==="photo"){st.pending?rf():st.negative?m0():p0();return}i.fx==="enter"?(Ct.spawn(0,-127),Ct.view(Re),si("gate",t)):i.id==="window"?(Ct.spawn(6.5,12,-Math.PI/2,-.12),Ct.view(Re),si("reveal",t)):i.fx==="archive"?f0(t):i.fx==="contact"?si("contact",()=>pn(Sp,t1)):t()}function p0(){ie.lighting(Wc);let i=st.partial.photo??={zoom:35,focus:4};Ct.yaw=i.yaw??.14,Ct.pitch=i.pitch??-.12,ie.cam.position.set(0,29.65,-19.59),Ve("aim"),$t("guide").innerHTML="",qs=null}function $u(){let{zoom:i,focus:t}=st.partial.photo;return i!==50?"\u30BA\u30FC\u30E0\u3092 50 mm \u3078":t!==8?"\u7126\u70B9\u3092 \u221E \u306E\u76EE\u76DB 8 \u3078":Math.abs(Ct.yaw)>.062?Ct.yaw>0?"\u53F3\u3078":"\u5DE6\u3078":Math.abs(Ct.pitch+.225)>.045?Ct.pitch>-.225?"\u5C11\u3057\u4E0B\u3078":"\u5C11\u3057\u4E0A\u3078":""}function s0(){qs||ee.fx("shutter");let i=st.day;st.pending=qs||Ou(ie,i),st.frames??={},st.frames[i]=i===3?[.5,.5]:[.5+Ct.yaw*.6,(i===2?.62:.5)+(Ct.pitch+.225)],qs=null,ie.u.photo.value=0,on(),rf()}function rf(){sf([...st.photos,st.pending],"photo",()=>{st.photos.push(st.pending),delete st.pending,delete st.negative;let i=Hr.lines;u0(),Qu=null,pn(i,()=>Ve("walk"))})}function m0(){[st.pending,st.negative]=[st.negative,st.pending],on(),ee.fx("shutter"),rf()}function Ky(i){let t=()=>Ve("walk"),e=n=>pn([n],t);if(ms[i])st.records.includes(i)||(st.records.push(i),Wr()),pn(ms[i],t);else if(i==="album"&&st.photos.length)sf(st.photos,"browse",t);else if(i==="case"&&st.records.includes("4-3"))pn(Au,t);else if(i==="prints"&&st.records.includes("4-4"))f0(t);else if(Re.lab){let n=qe[7].find(s=>s.id===i);qe[7].indexOf(n)<st.step?pn(n.lines,t):e("\u5F85\u6A5F\u4E2D\u3002\u3072\u3068\u3064\u524D\u306E\u8A18\u9332\u304B\u3089\u9806\u306B\u8A8D\u8A3C\u3059\u308B\u3088\u3046\u3060\u3002")}else e({radio:"\u53D7\u4FE1\u5F85\u6A5F\u4E2D\u3002\u96D1\u97F3\u304C\u3072\u3069\u3044\u3002",camera:st.photos.length===st.day?"\u4ECA\u65E5\u306E\u4E00\u679A\u306F\u64AE\u308A\u7D42\u3048\u305F\u3002":"\u64AE\u5F71\u306E\u524D\u306B\u3001\u6E08\u307E\u305B\u308B\u3053\u3068\u304C\u3042\u308B\u3002",bed:"\u307E\u3060\u4ED5\u4E8B\u304C\u6B8B\u3063\u3066\u3044\u308B\u3002",album:"\u307E\u3060\u8A18\u9332\u306F\u306A\u3044\u3002",window:"\u5869\u304C\u3053\u3073\u308A\u3064\u3044\u305F\u7A93\u3002\u98A8\u304C\u5439\u304F\u3068\u5C0F\u3055\u304F\u9CF4\u308B\u3002",motor:"\u8033\u3092\u8FD1\u3065\u3051\u308B\u3068\u3001\u5225\u306E\u97F3\u304C\u91CD\u306A\u3063\u3066\u3044\u308B\u6C17\u304C\u3059\u308B\u3002",gate:"\u6249\u306F\u9589\u307E\u3063\u3066\u3044\u308B\u3002",pantry:"\u7F36\u8A70\u306E\u84CB\u306B\u3001\u4E00\u65E5\u305A\u3064\u65E5\u4ED8\u304C\u632F\u3063\u3066\u3042\u308B\u3002",sink:"\u6C34\u53D7\u3051\u306B\u767D\u3044\u5869\u306E\u7D50\u6676\u304C\u3064\u3044\u3066\u3044\u308B\u3002",ticket:"\u4ED6\u4EBA\u306E\u79C1\u7269\u3060\u3002\u305D\u3063\u3068\u3057\u3066\u304A\u3053\u3046\u3002",pier:"\u6B21\u306E\u8239\u306E\u59FF\u306F\u306A\u3044\u3002",north:"\u6F6E\u4F4D\u8A08\u3002\u6700\u3082\u9AD8\u3044\u76EE\u76DB\u308A\u306F\u8D64\u304F\u5857\u3089\u308C\u3066\u3044\u308B\u3002"}[i]||"\u4ECA\u306F\u89E6\u3089\u305A\u306B\u304A\u3053\u3046\u3002")}function $y(){si("warp",()=>{Ve("walk"),on()}),$t("card").innerHTML="",$t("card").style.opacity=0,Te("card"),ee.fx("creak");for(let i=0;i<5;i++)ee.play(Ct.top?385:560,118,.22,.23,"noise","se",.13+i*.23)}function jy(i){if(!Zt(st,"board"))return dn("\u6307\u793A\u66F8\u3092\u53D7\u3051\u53D6\u3063\u3066\u304B\u3089\u8CB8\u51FA\u68DA\u3078\u3002");let t=(Vs[i]?ia(st).filter(n=>Vs[i].includes(n)):[i.slice(5)]).filter(n=>!st.bag.includes(n)&&!st.spent.includes(n));if(!t.length)return dn("\u3053\u306E\u68DA\u3067\u5FC5\u8981\u306A\u7269\u306F\u63C3\u3063\u305F\u3002");st.bag.push(...t),ee.fx("metal"),Kc(),on();let e=Fr(st).find(n=>t.some(s=>n.id==="tool-"+s));e?d0(e):dn("\u643A\u884C\u3000"+t.map(n=>Xi[n]).join(" \u30FB "))}function Qy(){if(rn.ride){rn.toggle(),on();return}if(!ii)return;let i=ii.id;if(i==="up"||i==="down")return dn("\u968E\u6BB5\u306E\u5165\u53E3\u307E\u3067\u6B69\u3044\u3066\u9032\u3080");if(i==="bike"){if(!st.bikeNote)return st.bikeNote=!0,rn.sync(),on(),pn(["\u30CF\u30F3\u30C9\u30EB\u306E\u7D19\u7247>\u304A\u4ED5\u4E8B\u306B\u304A\u4F7F\u3044\u304F\u3060\u3055\u3044\u3002\u30D9\u30EB\u306F\u9CF4\u308A\u307E\u3059\u3002","\u6628\u65E5\u3001\u3053\u3053\u306B\u306F\u4F55\u3082\u306A\u304B\u3063\u305F\u3002\u2026\u2026\u307E\u3060\u30B5\u30C9\u30EB\u304C\u6E29\u304B\u3044\u3002"],()=>Ve("walk"));rn.toggle(),on();return}if(i==="board"&&Zt(st,"board"))return nf();if(i==="echo")return pn(["\u300C008\u300D\u3002\u888B\u306E\u5E95\u306B\u5165\u308C\u305F\u306F\u305A\u306A\u306E\u306B\u3002"],()=>Ve("walk"));if(Vs[i]||i.startsWith("tool-"))return jy(i);let t=Fr(st).find(n=>n.id===i);if(!t)return Ky(i);let e=Eu(st,t);if(e.length)return st.pin=t.key,dn(e.map(n=>Xi[n]).join("\u30FB")+" \u304C\u8981\u308B\u3002"+(ea(e[0])==="homeRack"?"\u5BBF\u820E":"\u897F\u5009\u5EAB")+"\u306E\u68DA\u3078\u3002",4400);d0(t)}function g0(){let i=qc(),t=Eu(st,i),e=t.length?ea(t[0]):i.id,n=["lens","camera"].includes(e),s=n&&!Ct.top?"up":!n&&Ct.top?"down":e,r=Re.targets.find(u=>u.id===s),o=$t("guide");if(o.innerHTML="",ii=rn.ride?null:Ct.interact(Re,s),$t("hint").textContent=rn.ride?"\uFF37 \u6F15\u3050\u3000\uFF33 \u5236\u52D5\u3000\uFF21 \uFF24 \u65CB\u56DE\u3000\uFF22 \u30D9\u30EB\u3000\uFF25 \u964D\u308A\u308B":ii?["up","down"].includes(ii.id)?"\u5165\u53E3\u306B\u9032\u3080\u3000\uFF0F\u3000"+ii.label:"\uFF25\u3000"+(ii.id===e&&i.fx==="photo"?"\u30AB\u30E1\u30E9\u3092\u69CB\u3048\u308B":ii.label):"",!r||ii?.id===s)return;let a=r.v.clone(),c=ie.cam.position.distanceTo(a);if(!Re.lab&&!Ct.top)for(let[u,f,d,g]of[[0,12,8,5],[20,-5,5,4.5],[-20,-5,5,4.5]]){let v=(_,M)=>Math.abs(_-u)<d&&Math.abs(M-f)<g,p=v(Ct.x,Ct.z),m=v(a.x,a.z);if(p!==m&&(p||Ct.z<f+g+.6||Math.abs(Ct.x-u)>1.9)){if(!p&&Ct.z<f+g+.6){let _=u+(Ct.x>u?1:-1)*(d+1.6);Math.abs(Ct.x-u)<d+.6&&Ct.z<f-g?a.set(_,7.5,f-g-1.25):Math.abs(Ct.x-u)>d?a.set(_,7.5,f+g+1.85):a.set(u,7.45,f+g-.49)}else a.set(u,7.45,f+g+(p?1.4:.65));break}}s==="up"&&Ct.z<-10&&a.set(Ct.x>0?5.6:-5.6,7.5,-8),ie.cam.updateMatrixWorld();let l=a.clone().sub(ie.cam.position),h=ie.cam.getWorldDirection(new Ye).dot(l)<0;a.project(ie.cam),h&&(a.x=-Math.sign(a.x||1)*2,a.y=0),o.style.left=me(50+a.x*50,5,95)+"%",o.style.top=me(50-a.y*50,15,86)+"%",o.innerHTML=(a.x<-.93?"\u25C2":a.x>.93?"\u25B8":"\u25C7")+(c>4?"<br>"+Math.ceil(c)+" m":"")}function t1(){Ve("choose"),Ys=0,x0()}function x0(){Te("talk"),$t("talk").innerHTML="<strong>\u8FD4\u7B54\u3092\u9078\u3076\u3000\u3000\uFF21\u30FB\uFF24 \uFF0F \uFF25</strong>"+["\u5354\u529B\u3059\u308B","\u6B62\u3081\u308B"].map((i,t)=>'<b class="'+(t===Ys?"selected":"")+'">'+(t===Ys?"\u25B8 ":"")+i+"</b>").join("")}function e1(){Ys?pn(["\u6B62\u3081\u307E\u3059\u3002\u8857\u306E\u4EBA\u305F\u3061\u3060\u3063\u3066\u3001\u307F\u3093\u306A\u304C\u6D77\u3092\u6C5A\u3057\u305F\u308F\u3051\u3058\u3083\u306A\u3044\u3002\u50D5\u306F\u4EBA\u985E\u306E\u5074\u306B\u7ACB\u3061\u307E\u3059\u3002","\u6D77\u306E\u7BA1\u7406\u8005>\u305D\u3046\u304B\u3002\u2026\u2026\u3061\u306A\u307F\u306B\u3001\u3053\u3061\u3089\u304C\u521D\u6708\u306E\u304A\u7D66\u6599\u3002"],()=>si("cash",()=>pn(["\u2026\u2026\u3002","\u4F55\u6642\u51FA\u52E4\u3067\u3059\u304B\u3002","\u6D77\u306E\u7BA1\u7406\u8005>\u4EBA\u985E\u306F\uFF1F","\u5F15\u304D\u7D99\u304E\u307E\u3059\u3002"],r0))):pn(["\u5354\u529B\u3057\u307E\u3059\u3002\u3072\u3068\u307E\u305A\u3001\u514D\u8A31\u306F\u666E\u901A\u8ECA\u3067\u3059\u3002","\u6D77\u306E\u7BA1\u7406\u8005>\u5927\u4E08\u592B\u3002\u9BE8\u306F\u30AA\u30FC\u30C8\u30DE\u3060\u3002"],r0)}function r0(){ee.fx("gate"),Vc("\u5730\u4E0A\u9032\u51FA\u8A08\u753B","\u4F5C\u6226\u540D\u3000\u3000\u5206\u5225\u53CE\u96C6",()=>{Gr||(Gr=Hp(ie.scene)),Tn.root.visible=!1,ie.dome.visible=!0,Gr.root.visible=!0,Wc=6,ie.lighting(6),qu=0,Nn=0,_0()},2.8)}function _0(){if(Nn===5){si("outro",()=>{st.clear=!0,Wr(),Vc("\u51EA\u5F85\u3061\u306E\u706F\u53F0",`THE STILLWATER LIGHT

\u81E8\u6642\u89B3\u6E2C\u54E1\u3000\u6B63\u793E\u54E1\u767B\u7528

\u539F\u6848\u3000\u706F\u53F0\u30D0\u30A4\u30C8\u3000\u3000\u5236\u4F5C\u3000Codex
\u97F3\u697D\u3000\u30AA\u30EA\u30B8\u30CA\u30EB\u5408\u6210\u97F3\u6E90\u3000\u3000\u63CF\u753B\u3000Three.js

\u7D42\u3000\u3000\uFF0F\u3000\u3000\uFF25\u3000\u30BF\u30A4\u30C8\u30EB\u3078`,Yc,19)});return}ee.fx(Nn%2?"bot":"call"),si("city",()=>pn(wp[Nn],()=>{Nn++,_0()}))}function of(i){if(pi||!Fn||an){i==="Escape"&&pi?Xr():i==="Escape"&&an?Zu():(pi!=="settings"||i==="KeyE")&&Xp(i);return}if(!["pocket","warp"].includes(zt)){if(zt==="paper"){i==="Tab"||i==="Escape"?Zy():(i==="KeyW"||i==="KeyS")&&Xu(st,i==="KeyW"?-1:1);return}if(zt==="walk"){if(i==="Tab")return nf();if(i==="KeyB"&&rn.ride)return ee.fx("bell");if(i==="KeyR"&&ii?.id==="bike"&&st.bikeNote)return st.bike.loaded=!st.bike.loaded&&st.bag.length>0,rn.sync(),on(),ee.fx("fold"),dn(st.bike.loaded?"\u8377\u53F0\u3068\u304B\u3054\u306B\u8F09\u305B\u305F\u3002":"\u8377\u7269\u306F\u624B\u5143\u306B\u3042\u308B\u3002")}if(i==="Escape"&&(zt==="bench"||zt==="aim")){tf(),on(),Ve("walk"),Ct.view(Re),dn("\u9014\u4E2D\u7D4C\u904E\u3092\u8A18\u9332\u3057\u307E\u3057\u305F");return}if(i==="Escape"){Jc();return}if(zt==="instrument"){Yu(i);return}if(zt==="album"){Jy(i);return}if(zt==="choose"){["KeyA","KeyD","KeyW","KeyS","ArrowLeft","ArrowRight"].includes(i)&&(Ys=1-Ys,ee.fx("ui"),x0()),i==="KeyE"&&e1();return}if(i==="KeyE"){if(zt==="talk")ef.advance(),zt==="walk"&&!qr&&Zc();else if(zt==="walk")Qy();else if(zt==="intro"&&ae>.8||zt==="card"&&ae>.65)ni();else if(zt==="aim"){if($u())return dn($u());st.day===3?si("whale",s0):s0()}}}}document.addEventListener("keydown",i=>{Fn&&i.code==="Tab"&&i.preventDefault(),!i.repeat&&(Fn||ee.init(),!an&&["walk","aim"].includes(zt)&&["KeyW","KeyA","KeyS","KeyD","ShiftLeft","ShiftRight"].includes(i.code)&&Sn.add(i.code),of(i.code))});document.addEventListener("keyup",i=>Sn.delete(i.code));document.addEventListener("pointerlockchange",()=>{document.pointerLockElement?kc=performance.now():Fn&&!an&&kc&&(kc=0,zt==="paper"||zt==="aim"?of("Escape"):["bench","pocket","warp"].includes(zt)||Jc())});ha.oncontextmenu=i=>i.preventDefault();ha.onmousedown=i=>{if(!(!Fn||an)){if(Un)return Un.input("down",i);(zt==="walk"||zt==="aim")&&(Xc=!0,Zc())}};document.onmouseup=i=>{Xc=!1,an||Un?.input("up",i)};document.addEventListener("mousemove",i=>{if(!(!Fn||an)){if(Un)return Un.input("move",i);(document.pointerLockElement||Xc)&&(zt==="walk"&&rn.ride?rn.mouse(i.movementX,i.movementY):["walk","aim"].includes(zt)&&(Ct.look(i.movementX,i.movementY,zt==="aim"),zt==="aim"&&Object.assign(st.partial.photo,{yaw:Ct.yaw,pitch:Ct.pitch})))}});document.addEventListener("wheel",i=>{if(!Fn||an)return;i.preventDefault();let t=Math.sign(i.deltaY);if(Un)Un.input("wheel",i);else if(zt==="paper")Xu(st,t);else if(zt==="aim"){let e=st.partial.photo;i.shiftKey||i.buttons&2?e.focus=me(e.focus-t,0,10):e.zoom=me(e.zoom-t*5,25,70),ee.fx("click")}},{passive:!1});window.addEventListener("pagehide",()=>{Fn&&["walk","bench","paper","aim"].includes(zt)&&on()});window.addEventListener("blur",()=>{Sn.clear(),Fn&&!an&&!qr&&Jc()});function ju(i){ae+=i,Zi+=i;let{cam:t,u:e}=ie,n=st.day,s=zt==="aim"||zt==="whale"?2*Math.atan(28.3/st.partial.photo.zoom)*180/Math.PI:Nn>=0?54:Be.fov;t.fov!==s&&(t.fov=s,t.updateProjectionMatrix()),e.time.value=Zi,ie.lighting(Wc,i),Ge.beam.rotation.y=Zi*.48,Ge.beam.visible=!Sc(st),Re.lab&&Nn<0&&Tn.update(Zi),Nn>=0&&zt!=="card"&&(qu+=i,Gr.update(qu,Nn,t));let r=n===6&&Zt(st,"static")?.033:0;if(zt==="walk")rn.ride?(rn.update(i),Zi-i0>4&&(on(),i0=Zi)):Ct.update(i,Re,r),!rn.ride&&!Re.lab&&Math.abs(Ct.x)<.99&&(Ct.top?Math.abs(Ct.z+10.7)<.76:Ct.z<=-8.96&&Ct.z>-10.6)?$y():g0();else if(zt==="warp")$t("card").style.opacity=me(Math.min(ae,1.48-ae)*2.52,0,1),!zn&&ae>=.69&&(Ct.top?Ct.spawn(0,-7.65,Math.PI,0):Ct.spawn(2.95,-12.25,.52,-.06,1),Ct.view(Re),zn++),ae>=1.48&&ni();else if(zt==="bench")Un.frame(i);else if(zt==="pocket")ae>.236&&Ve("walk");else if(zt==="still")ae>2.5&&ni();else if(zt==="aim"){t.rotation.set(Ct.pitch,Ct.yaw,0,"YXZ");let c=st.partial.photo;ie.defocus.value=Math.min(4,Math.abs(c.focus-8)),e.photo.value=n===2?1:0,$t("finder").querySelector("b").textContent="\u25CF\u3000"+c.zoom+" mm\u3000\u2502\u3000\u7126\u70B9 "+c.focus+"\u3000\u2502\u3000"+($u()||"\u5408\u7126"),$t("hint").innerText="\u30DB\u30A4\u30FC\u30EB\u3000\u30BA\u30FC\u30E0\u3000\u3000Shift \uFF0B \u30DB\u30A4\u30FC\u30EB\u3000\u7126\u70B9\u3000\u3000\uFF25\u3000\u64AE\u5F71"}else if(zt==="talk")ef.update(i);else if(zt==="card")$t("card").style.opacity=me((Gc-ae)*1.5,0,1),ae>Gc&&ni();else if(zt==="intro"){let c=me(ae/14,0,1),l=69+142*(1-c)**1.28;Ji.position.set(0,.68+Math.sin(Zi*1.7)*.21,l),t.position.set(0,Ji.position.y+2.1,l),t.lookAt(0,12,-14),c>=1&&ni()}else if(zt==="gate")Ge.doors.forEach((c,l)=>c.position.x=(l?1:-1)*(2.08+3.68*me(ae*.55,0,1))),t.position.z=-127-ae*1.3,ae>=3.4&&ni();else if(zt==="reveal")t.position.x=6.5+me(ae*.4,0,1)*1.17,t.rotation.set(-.08-.14*Math.sin(ae*.65),-Math.PI/2+.36*Math.sin(ae*1.2),0,"YXZ"),ae>4.6&&ni();else if(zt==="whale"){Vr.run(ae,ie);let c=me((ae-2.7)/7.7,0,1);t.rotation.set(-.25+Math.sin(c*Math.PI)*.52+Math.sin(Zi*67)*(ae>9?.059:0)*Be.bob/100,.18-.36*c,0,"YXZ"),zn===0&&ae>=2.8&&(ee.fx("call"),ee.play(270,1180,3,.74,"noise"),zn++),zn===1&&ae>=6.4&&(qs=Ou(ie,3),st.pending=qs,on(),ee.fx("shutter"),zn++),zn===2&&!st.negative&&ae>=6.94&&(st.negative=Fc(ie),on()),zn===2&&ae>=9.2&&(ee.fx("splash"),zn++),ae>=14&&(Vr.hide(),e.shadow.value=0,ni())}else zt==="contact"?(t.position.set(0,3+ae*.44,-53-ae*.31),t.lookAt(0,4+Math.min(7,ae*1.53),-69),Tn.spot.intensity=me(ae-2,0,2)*99,!zn&&ae>1.4&&(ee.fx("call"),zn++),ae>6&&ni()):zt==="cash"?(t.position.set(0,3.3,-51),t.lookAt(0,2,-62),Tn.cash.visible=!0,Tn.cash.position.y=-9+9*me((ae-.82)*3,0,1),zn===0&&ae>1.1&&(ee.fx("cash"),zn++),ae>3.4&&ni()):(zt==="city"&&ae>(Nn<2?3.9:1.5)||zt==="outro"&&ae>8)&&ni();let o=!Re.lab&&!Ct.top&&Math.abs(Ct.x)<8&&Math.abs(Ct.z-12)<5,a=Nn>=0?"city":zt==="cash"||Tn?.cash.visible&&Re.lab||zt==="whale"&&ae<2.8?"cut":zt==="whale"?"tense":a0;ee.update(a,Zi,Ct,n,!Sc(st),o),ie.draw(Un)}var o0=performance.now();function v0(i){requestAnimationFrame(v0);let t=Math.min(.1,(i-o0)/1e3);if(o0=i,!Fn){ee.ctx&&ee.update("title",i/1e3,null,1,!1,!1);return}an||ju(t)}Yc();requestAnimationFrame(v0);qr&&(window.qa={get data(){return{mode:zt,paused:an,day:st?.day,k:st?.step,job:st&&qc(),pos:Ct?.save(),focus:ii?.id,sceneId:Nn,choice:Ys,photos:st?.photos.length,clock:ae,lines:$t("talk").innerText,draws:ie?.renderer.info.render.calls}},get bench(){return Un},get bike(){return rn},get world(){return Re},get player(){return Ct},get graphics(){return ie},press:of,step:ju,skip(){ae=zt==="card"?Gc:zt==="whale"?13.99:20,ju(.04)},jump(i,t){let e=Cu();e.day=i,e.step=t,e.photos=Array(i-1+ +(t>qe[i].findIndex(n=>n.fx==="photo"))).fill("data:image/jpeg,"),Hc(Tc(e))},get state(){return st},save:()=>ra(st),restore:Iu,days:qe,aim(i,t,e){let n=Re.targets.find(r=>r.id===e);Ct.spawn(i,t,0,0,+(e==="down"||e==="camera"||e==="lens")),Ct.view(Re);let s=n.v.clone().sub(ie.cam.position);Ct.yaw=Math.atan2(-s.x,-s.z),Ct.pitch=Math.atan2(s.y,Math.hypot(s.x,s.z)),Ct.view(Re),g0()}});})();
/*! For license information please see game.js.LEGAL.txt */
