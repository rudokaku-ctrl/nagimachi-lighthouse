(()=>{var ep=0,Au=1,ip=2;var Eu=0,va=1,np=2,jr=3,Rs=0,Hi=1,Wi=2,js=0,Qr=1,Qs=2,Ru=3,Cu=4,sp=5;var tr=100,rp=101,op=102,ap=103,lp=104,cp=200,hp=201,up=202,fp=203,Pu=204,Iu=205,dp=206,pp=207,mp=208,gp=209,xp=210,_p=211,yp=212,vp=213,Mp=214,Tl=0,Al=1,El=2,Fr=3,Rl=4,Cl=5,Pl=6,Il=7,lc=0,bp=1,Sp=2,Un=0,Lu=1,Du=2,Nu=3,Uu=4,Fu=5,Ou=6,Bu=7;var ku=300,er=301,to=302,cc=303,hc=304,Or=1e3,Pn=1001,Ll=1002,Oe=1003,uc=1004;var Ma=1005;var Gi=1006,fc=1007;var is=1008;var Ji=1009,zu=1010,Gu=1011,eo=1012,dc=1013,Sn=1014,cn=1015,wn=1016,pc=1017,mc=1018,ir=1020,Vu=35902,Hu=35899,Wu=1021,Xu=1022,Tn=1023,Jn=1026,ns=1027,gc=1028,xc=1029,Cs=1030,_c=1031;var yc=1033,ba=33776,Sa=33777,wa=33778,Ta=33779,vc=35840,Mc=35841,bc=35842,Sc=35843,wc=36196,Tc=37492,Ac=37496,Ec=37488,Rc=37489,Aa=37490,Cc=37491,Pc=37808,Ic=37809,Lc=37810,Dc=37811,Nc=37812,Uc=37813,Fc=37814,Oc=37815,Bc=37816,kc=37817,zc=37818,Gc=37819,Vc=37820,Hc=37821,Wc=36492,Xc=36494,qc=36495,Yc=36283,Kc=36284,Ea=36285,Zc=36286;var zo=2300,Dl=2301,bl=2302,pu=2303,mu=2400,gu=2401,xu=2402;var wp=3200;var Jc=0,Tp=1,ss="",hi="srgb",Go="srgb-linear",Vo="linear",Ie="srgb";var Sl=7680;var Ap=519,Ep=512,Rp=513,Cp=514,qu=515,Pp=516,Ip=517,Yu=518,Ku=519,Zu=35044;var Ju="300 es",ln=2e3,Br=2001;function Km(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Zm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function kr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Lp(){let n=kr("canvas");return n.style.display="block",n}var xd={},zr=null;function Ho(...n){let t="THREE."+n.shift();zr?zr("log",t,...n):console.log(t,...n)}function Dp(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function $t(...n){n=Dp(n);let t="THREE."+n.shift();if(zr)zr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function te(...n){n=Dp(n);let t="THREE."+n.shift();if(zr)zr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Uo(...n){let t=n.join(" ");t in xd||(xd[t]=!0,$t(...n))}function Np(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Up={[Tl]:Tl,[El]:Pl,[Rl]:Rl,[Fr]:Cl,[Al]:Al,[Pl]:El,[Il]:Il,[Cl]:Fr},In=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ai=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],_d=1234567,Fo=Math.PI/180,Gr=180/Math.PI;function rs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ai[n&255]+Ai[n>>8&255]+Ai[n>>16&255]+Ai[n>>24&255]+"-"+Ai[t&255]+Ai[t>>8&255]+"-"+Ai[t>>16&15|64]+Ai[t>>24&255]+"-"+Ai[e&63|128]+Ai[e>>8&255]+"-"+Ai[e>>16&255]+Ai[e>>24&255]+Ai[i&255]+Ai[i>>8&255]+Ai[i>>16&255]+Ai[i>>24&255]).toLowerCase()}function ge(n,t,e){return Math.max(t,Math.min(e,n))}function $u(n,t){return(n%t+t)%t}function Jm(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function $m(n,t,e){return n!==t?(e-n)/(t-n):0}function Oo(n,t,e){return(1-e)*n+e*t}function jm(n,t,e,i){return Oo(n,t,1-Math.exp(-e*i))}function Qm(n,t=1){return t-Math.abs($u(n,t*2)-t)}function tg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function eg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function ig(n,t){return n+Math.floor(Math.random()*(t-n+1))}function ng(n,t){return n+Math.random()*(t-n)}function sg(n){return n*(.5-Math.random())}function rg(n){n!==void 0&&(_d=n);let t=_d+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function og(n){return n*Fo}function ag(n){return n*Gr}function lg(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function cg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function ju(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function hg(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),f=o((t-i)/2),p=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*u,l*f,a*c);break;case"YZY":n.set(l*f,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*f,a*h,a*c);break;case"XZX":n.set(a*h,l*g,l*p,a*c);break;case"YXY":n.set(l*p,a*h,l*g,a*c);break;case"ZYZ":n.set(l*g,l*p,a*h,a*c);break;default:$t("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function $c(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Qu(n,t){if(t.constructor===Float32Array)return n;let e=$c(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function tf(n,t){if(t.constructor===Float32Array)return n;let e=$c(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Xe={DEG2RAD:Fo,RAD2DEG:Gr,generateUUID:rs,clamp:ge,euclideanModulo:$u,mapLinear:Jm,inverseLerp:$m,lerp:Oo,damp:jm,pingpong:Qm,smoothstep:tg,smootherstep:eg,randInt:ig,randFloat:ng,randFloatSpread:sg,seededRandom:rg,degToRad:og,radToDeg:ag,isPowerOfTwo:lg,ceilPowerOfTwo:cg,floorPowerOfTwo:ju,setQuaternionFromProperEuler:hg,normalize:tf,denormalize:Qu},pt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ge(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ge(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ln=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],p=r[o+1],g=r[o+2],x=r[o+3];if(u!==x||l!==f||c!==p||h!==g){let d=l*f+c*p+h*g+u*x;d<0&&(f=-f,p=-p,g=-g,x=-x,d=-d);let m=1-a;if(d<.9995){let _=Math.acos(d),v=Math.sin(_);m=Math.sin(m*_)/v,a=Math.sin(a*_)/v,l=l*m+f*a,c=c*m+p*a,h=h*m+g*a,u=u*m+x*a}else{l=l*m+f*a,c=c*m+p*a,h=h*m+g*a,u=u*m+x*a;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],f=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*p-c*f,t[e+1]=l*g+h*f+c*u-a*p,t[e+2]=c*g+h*p+a*f-l*u,t[e+3]=h*g-a*u-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),f=l(i/2),p=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"YXZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"ZXY":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"ZYX":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"YZX":this._x=f*h*u+c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u-f*p*g;break;case"XZY":this._x=f*h*u-c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u+f*p*g;break;default:$t("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(i>a&&i>u){let p=2*Math.sqrt(1+i-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-i-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ge(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(yd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(yd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ge(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Hh.copy(this).projectOnVector(t),this.sub(Hh)}reflect(t){return this.sub(Hh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ge(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Hh=new O,yd=new Ln,se=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],p=i[5],g=i[8],x=s[0],d=s[3],m=s[6],_=s[1],v=s[4],M=s[7],E=s[2],A=s[5],y=s[8];return r[0]=o*x+a*_+l*E,r[3]=o*d+a*v+l*A,r[6]=o*m+a*M+l*y,r[1]=c*x+h*_+u*E,r[4]=c*d+h*v+u*A,r[7]=c*m+h*M+u*y,r[2]=f*x+p*_+g*E,r[5]=f*d+p*v+g*A,r[8]=f*m+p*M+g*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,p=c*r-o*l,g=e*u+i*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*c-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=f*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=p*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Uo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Wh.makeScale(t,e)),this}rotate(t){return Uo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Wh.makeRotation(-t)),this}translate(t,e){return Uo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Wh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Wh=new se,vd=new se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Md=new se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ug(){let n={enabled:!0,workingColorSpace:Go,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ie&&(s.r=Zn(s.r),s.g=Zn(s.g),s.b=Zn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ie&&(s.r=Ur(s.r),s.g=Ur(s.g),s.b=Ur(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ss?Vo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Go]:{primaries:t,whitePoint:i,transfer:Vo,toXYZ:vd,fromXYZ:Md,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:hi},outputColorSpaceConfig:{drawingBufferColorSpace:hi}},[hi]:{primaries:t,whitePoint:i,transfer:Ie,toXYZ:vd,fromXYZ:Md,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:hi}}}),n}var be=ug();function Zn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ur(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var gr,Nl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{gr===void 0&&(gr=kr("canvas")),gr.width=t.width,gr.height=t.height;let s=gr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=gr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=kr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Zn(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Zn(e[i]/255)*255):e[i]=Zn(e[i]);return{data:e,width:t.width,height:t.height}}else return $t("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},fg=0,Vr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:fg++}),this.uuid=rs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Xh(s[o].image)):r.push(Xh(s[o]))}else r=Xh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Xh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Nl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:($t("Texture: Unable to serialize Texture."),{})}var dg=0,qh=new O,Ci=class n extends In{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Pn,s=Pn,r=Gi,o=is,a=Tn,l=Ji,c=n.DEFAULT_ANISOTROPY,h=ss){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:dg++}),this.uuid=rs(),this.name="",this.source=new Vr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new se,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(qh).x}get height(){return this.source.getSize(qh).y}get depth(){return this.source.getSize(qh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){$t(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$t(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ku)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Or:t.x=t.x-Math.floor(t.x);break;case Pn:t.x=t.x<0?0:1;break;case Ll:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Or:t.y=t.y-Math.floor(t.y);break;case Pn:t.y=t.y<0?0:1;break;case Ll:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ci.DEFAULT_IMAGE=null;Ci.DEFAULT_MAPPING=ku;Ci.DEFAULT_ANISOTROPY=1;var ze=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],g=l[9],x=l[2],d=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-d)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+d)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,M=(p+1)/2,E=(m+1)/2,A=(h+f)/4,y=(u+x)/4,b=(g+d)/4;return v>M&&v>E?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=A/i,r=y/i):M>E?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=A/s,r=b/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=y/r,s=b/r),this.set(i,s,r,e),this}let _=Math.sqrt((d-g)*(d-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(d-g)/_,this.y=(u-x)/_,this.z=(f-h)/_,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this.w=ge(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this.w=ge(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ge(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ul=class extends In{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ze(0,0,t,e),this.scissorTest=!1,this.viewport=new ze(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Ci({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Gi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Vr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pi=class extends Ul{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Wo=class extends Ci{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Oe,this.minFilter=Oe,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Fl=class extends Ci{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Oe,this.minFilter=Oe,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Le=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,o,a,l,c,h,u,f,p,g,x,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,f,p,g,x,d)}set(t,e,i,s,r,o,a,l,c,h,u,f,p,g,x,d){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=p,m[7]=g,m[11]=x,m[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/xr.setFromMatrixColumn(t,0).length(),r=1/xr.setFromMatrixColumn(t,1).length(),o=1/xr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,p=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+g*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=g+p*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,p=l*u,g=c*h,x=c*u;e[0]=f+x*a,e[4]=g*a-p,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=p*a-g,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,p=l*u,g=c*h,x=c*u;e[0]=f-x*a,e[4]=-o*u,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,p=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=g*c-p,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=p*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,p=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-f*u,e[8]=g*u+p,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*u+g,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*l,p=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=o*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(pg,t,mg)}lookAt(t,e,i){let s=this.elements;return Qi.subVectors(t,e),Qi.lengthSq()===0&&(Qi.z=1),Qi.normalize(),_s.crossVectors(i,Qi),_s.lengthSq()===0&&(Math.abs(i.z)===1?Qi.x+=1e-4:Qi.z+=1e-4,Qi.normalize(),_s.crossVectors(i,Qi)),_s.normalize(),Ka.crossVectors(Qi,_s),s[0]=_s.x,s[4]=Ka.x,s[8]=Qi.x,s[1]=_s.y,s[5]=Ka.y,s[9]=Qi.y,s[2]=_s.z,s[6]=Ka.z,s[10]=Qi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],p=i[13],g=i[2],x=i[6],d=i[10],m=i[14],_=i[3],v=i[7],M=i[11],E=i[15],A=s[0],y=s[4],b=s[8],L=s[12],C=s[1],D=s[5],z=s[9],q=s[13],R=s[2],I=s[6],H=s[10],G=s[14],it=s[3],W=s[7],tt=s[11],rt=s[15];return r[0]=o*A+a*C+l*R+c*it,r[4]=o*y+a*D+l*I+c*W,r[8]=o*b+a*z+l*H+c*tt,r[12]=o*L+a*q+l*G+c*rt,r[1]=h*A+u*C+f*R+p*it,r[5]=h*y+u*D+f*I+p*W,r[9]=h*b+u*z+f*H+p*tt,r[13]=h*L+u*q+f*G+p*rt,r[2]=g*A+x*C+d*R+m*it,r[6]=g*y+x*D+d*I+m*W,r[10]=g*b+x*z+d*H+m*tt,r[14]=g*L+x*q+d*G+m*rt,r[3]=_*A+v*C+M*R+E*it,r[7]=_*y+v*D+M*I+E*W,r[11]=_*b+v*z+M*H+E*tt,r[15]=_*L+v*q+M*G+E*rt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],p=t[14],g=t[3],x=t[7],d=t[11],m=t[15],_=l*p-c*f,v=a*p-c*u,M=a*f-l*u,E=o*p-c*h,A=o*f-l*h,y=o*u-a*h;return e*(x*_-d*v+m*M)-i*(g*_-d*E+m*A)+s*(g*v-x*E+m*y)-r*(g*M-x*A+d*y)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],p=t[11],g=t[12],x=t[13],d=t[14],m=t[15],_=e*a-i*o,v=e*l-s*o,M=e*c-r*o,E=i*l-s*a,A=i*c-r*a,y=s*c-r*l,b=h*x-u*g,L=h*d-f*g,C=h*m-p*g,D=u*d-f*x,z=u*m-p*x,q=f*m-p*d,R=_*q-v*z+M*D+E*C-A*L+y*b;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/R;return t[0]=(a*q-l*z+c*D)*I,t[1]=(s*z-i*q-r*D)*I,t[2]=(x*y-d*A+m*E)*I,t[3]=(f*A-u*y-p*E)*I,t[4]=(l*C-o*q-c*L)*I,t[5]=(e*q-s*C+r*L)*I,t[6]=(d*M-g*y-m*v)*I,t[7]=(h*y-f*M+p*v)*I,t[8]=(o*z-a*C+c*b)*I,t[9]=(i*C-e*z-r*b)*I,t[10]=(g*A-x*M+m*_)*I,t[11]=(u*M-h*A-p*_)*I,t[12]=(a*L-o*D-l*b)*I,t[13]=(e*D-i*L+s*b)*I,t[14]=(x*v-g*E-d*_)*I,t[15]=(h*E-u*v+f*_)*I,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,p=r*h,g=r*u,x=o*h,d=o*u,m=a*u,_=l*c,v=l*h,M=l*u,E=i.x,A=i.y,y=i.z;return s[0]=(1-(x+m))*E,s[1]=(p+M)*E,s[2]=(g-v)*E,s[3]=0,s[4]=(p-M)*A,s[5]=(1-(f+m))*A,s[6]=(d+_)*A,s[7]=0,s[8]=(g+v)*y,s[9]=(d-_)*y,s[10]=(1-(f+x))*y,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=xr.set(s[0],s[1],s[2]).length(),a=xr.set(s[4],s[5],s[6]).length(),l=xr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),xn.copy(this);let c=1/o,h=1/a,u=1/l;return xn.elements[0]*=c,xn.elements[1]*=c,xn.elements[2]*=c,xn.elements[4]*=h,xn.elements[5]*=h,xn.elements[6]*=h,xn.elements[8]*=u,xn.elements[9]*=u,xn.elements[10]*=u,e.setFromRotationMatrix(xn),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=ln,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),p=(i+s)/(i-s),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===ln)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Br)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=ln,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),f=-(e+t)/(e-t),p=-(i+s)/(i-s),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===ln)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===Br)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},xr=new O,xn=new Le,pg=new O(0,0,0),mg=new O(1,1,1),_s=new O,Ka=new O,Qi=new O,bd=new Le,Sd=new Ln,$n=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ge(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ge(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ge(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ge(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:$t("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return bd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(bd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Sd.setFromEuler(this),this.setFromQuaternion(Sd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$n.DEFAULT_ORDER="XYZ";var Xo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},gg=0,wd=new O,_r=new Ln,Vn=new Le,Za=new O,wo=new O,xg=new O,_g=new Ln,Td=new O(1,0,0),Ad=new O(0,1,0),Ed=new O(0,0,1),Rd={type:"added"},yg={type:"removed"},yr={type:"childadded",child:null},Yh={type:"childremoved",child:null},oi=class n extends In{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gg++}),this.uuid=rs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new O,e=new $n,i=new Ln,s=new O(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Le},normalMatrix:{value:new se}}),this.matrix=new Le,this.matrixWorld=new Le,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return _r.setFromAxisAngle(t,e),this.quaternion.multiply(_r),this}rotateOnWorldAxis(t,e){return _r.setFromAxisAngle(t,e),this.quaternion.premultiply(_r),this}rotateX(t){return this.rotateOnAxis(Td,t)}rotateY(t){return this.rotateOnAxis(Ad,t)}rotateZ(t){return this.rotateOnAxis(Ed,t)}translateOnAxis(t,e){return wd.copy(t).applyQuaternion(this.quaternion),this.position.add(wd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Td,t)}translateY(t){return this.translateOnAxis(Ad,t)}translateZ(t){return this.translateOnAxis(Ed,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Vn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Za.copy(t):Za.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),wo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vn.lookAt(wo,Za,this.up):Vn.lookAt(Za,wo,this.up),this.quaternion.setFromRotationMatrix(Vn),s&&(Vn.extractRotation(s.matrixWorld),_r.setFromRotationMatrix(Vn),this.quaternion.premultiply(_r.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(te("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Rd),yr.child=t,this.dispatchEvent(yr),yr.child=null):te("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(yg),Yh.child=t,this.dispatchEvent(Yh),Yh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Vn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Vn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Vn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Rd),yr.child=t,this.dispatchEvent(yr),yr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,t,xg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,_g,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};oi.DEFAULT_UP=new O(0,1,0);oi.DEFAULT_MATRIX_AUTO_UPDATE=!0;oi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Kn=class extends oi{constructor(){super(),this.isGroup=!0,this.type="Group"}},vg={type:"move"},Hr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let d=e.getJointPose(x,i),m=this._getHandJoint(c,x);d!==null&&(m.matrix.fromArray(d.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=d.radius),m.visible=d!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(vg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Kn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Fp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ys={h:0,s:0,l:0},Ja={h:0,s:0,l:0};function Kh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Qt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=hi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,be.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=be.workingColorSpace){return this.r=t,this.g=e,this.b=i,be.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=be.workingColorSpace){if(t=$u(t,1),e=ge(e,0,1),i=ge(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Kh(o,r,t+1/3),this.g=Kh(o,r,t),this.b=Kh(o,r,t-1/3)}return be.colorSpaceToWorking(this,s),this}setStyle(t,e=hi){function i(r){r!==void 0&&parseFloat(r)<1&&$t("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:$t("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);$t("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=hi){let i=Fp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):$t("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Zn(t.r),this.g=Zn(t.g),this.b=Zn(t.b),this}copyLinearToSRGB(t){return this.r=Ur(t.r),this.g=Ur(t.g),this.b=Ur(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=hi){return be.workingToColorSpace(Ei.copy(this),t),Math.round(ge(Ei.r*255,0,255))*65536+Math.round(ge(Ei.g*255,0,255))*256+Math.round(ge(Ei.b*255,0,255))}getHexString(t=hi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=be.workingColorSpace){be.workingToColorSpace(Ei.copy(this),e);let i=Ei.r,s=Ei.g,r=Ei.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=be.workingColorSpace){return be.workingToColorSpace(Ei.copy(this),e),t.r=Ei.r,t.g=Ei.g,t.b=Ei.b,t}getStyle(t=hi){be.workingToColorSpace(Ei.copy(this),t);let e=Ei.r,i=Ei.g,s=Ei.b;return t!==hi?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ys),this.setHSL(ys.h+t,ys.s+e,ys.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ys),t.getHSL(Ja);let i=Oo(ys.h,Ja.h,e),s=Oo(ys.s,Ja.s,e),r=Oo(ys.l,Ja.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ei=new Qt;Qt.NAMES=Fp;var qo=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Qt(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Mn=class extends oi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $n,this.environmentIntensity=1,this.environmentRotation=new $n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},_n=new O,Hn=new O,Zh=new O,Wn=new O,vr=new O,Mr=new O,Cd=new O,Jh=new O,$h=new O,jh=new O,Qh=new ze,tu=new ze,eu=new ze,Yn=class n{constructor(t=new O,e=new O,i=new O){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),_n.subVectors(t,e),s.cross(_n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){_n.subVectors(s,e),Hn.subVectors(i,e),Zh.subVectors(t,e);let o=_n.dot(_n),a=_n.dot(Hn),l=_n.dot(Zh),c=Hn.dot(Hn),h=Hn.dot(Zh),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-p-g,g,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Wn)===null?!1:Wn.x>=0&&Wn.y>=0&&Wn.x+Wn.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Wn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Wn.x),l.addScaledVector(o,Wn.y),l.addScaledVector(a,Wn.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Qh.setScalar(0),tu.setScalar(0),eu.setScalar(0),Qh.fromBufferAttribute(t,e),tu.fromBufferAttribute(t,i),eu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Qh,r.x),o.addScaledVector(tu,r.y),o.addScaledVector(eu,r.z),o}static isFrontFacing(t,e,i,s){return _n.subVectors(i,e),Hn.subVectors(t,e),_n.cross(Hn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return _n.subVectors(this.c,this.b),Hn.subVectors(this.a,this.b),_n.cross(Hn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;vr.subVectors(s,i),Mr.subVectors(r,i),Jh.subVectors(t,i);let l=vr.dot(Jh),c=Mr.dot(Jh);if(l<=0&&c<=0)return e.copy(i);$h.subVectors(t,s);let h=vr.dot($h),u=Mr.dot($h);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(vr,o);jh.subVectors(t,r);let p=vr.dot(jh),g=Mr.dot(jh);if(g>=0&&p<=g)return e.copy(r);let x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(Mr,a);let d=h*g-p*u;if(d<=0&&u-h>=0&&p-g>=0)return Cd.subVectors(r,s),a=(u-h)/(u-h+(p-g)),e.copy(s).addScaledVector(Cd,a);let m=1/(d+x+f);return o=x*m,a=f*m,e.copy(i).addScaledVector(vr,o).addScaledVector(Mr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Dn=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(yn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(yn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=yn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,yn):yn.fromBufferAttribute(r,o),yn.applyMatrix4(t.matrixWorld),this.expandByPoint(yn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),$a.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),$a.copy(i.boundingBox)),$a.applyMatrix4(t.matrixWorld),this.union($a)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,yn),yn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(To),ja.subVectors(this.max,To),br.subVectors(t.a,To),Sr.subVectors(t.b,To),wr.subVectors(t.c,To),vs.subVectors(Sr,br),Ms.subVectors(wr,Sr),Gs.subVectors(br,wr);let e=[0,-vs.z,vs.y,0,-Ms.z,Ms.y,0,-Gs.z,Gs.y,vs.z,0,-vs.x,Ms.z,0,-Ms.x,Gs.z,0,-Gs.x,-vs.y,vs.x,0,-Ms.y,Ms.x,0,-Gs.y,Gs.x,0];return!iu(e,br,Sr,wr,ja)||(e=[1,0,0,0,1,0,0,0,1],!iu(e,br,Sr,wr,ja))?!1:(Qa.crossVectors(vs,Ms),e=[Qa.x,Qa.y,Qa.z],iu(e,br,Sr,wr,ja))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,yn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(yn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Xn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Xn=[new O,new O,new O,new O,new O,new O,new O,new O],yn=new O,$a=new Dn,br=new O,Sr=new O,wr=new O,vs=new O,Ms=new O,Gs=new O,To=new O,ja=new O,Qa=new O,Vs=new O;function iu(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Vs.fromArray(n,r);let a=s.x*Math.abs(Vs.x)+s.y*Math.abs(Vs.y)+s.z*Math.abs(Vs.z),l=t.dot(Vs),c=e.dot(Vs),h=i.dot(Vs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var ri=new O,tl=new pt,Mg=0,Ki=class extends In{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Mg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Zu,this.updateRanges=[],this.gpuType=cn,this.version=0,this._normalizationScale=t!==void 0?$c(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)tl.fromBufferAttribute(this,e),tl.applyMatrix3(t),this.setXY(e,tl.x,tl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ri.fromBufferAttribute(this,e),ri.applyMatrix3(t),this.setXYZ(e,ri.x,ri.y,ri.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ri.fromBufferAttribute(this,e),ri.applyMatrix4(t),this.setXYZ(e,ri.x,ri.y,ri.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ri.fromBufferAttribute(this,e),ri.applyNormalMatrix(t),this.setXYZ(e,ri.x,ri.y,ri.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ri.fromBufferAttribute(this,e),ri.transformDirection(t),this.setXYZ(e,ri.x,ri.y,ri.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Qu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):tf(t,this.array)}};var Yo=class extends Ki{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ko=class extends Ki{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var xe=class extends Ki{constructor(t,e,i){super(new Float32Array(t),e,i)}},bg=new Dn,Ao=new O,nu=new O,jn=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):bg.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ao.subVectors(t,this.center);let e=Ao.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ao,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(nu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ao.copy(t.center).add(nu)),this.expandByPoint(Ao.copy(t.center).sub(nu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Sg=0,an=new Le,su=new oi,Tr=new O,tn=new Dn,Eo=new Dn,gi=new O,Ke=class n extends In{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sg++}),this.uuid=rs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Km(t)?Ko:Yo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new se().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return an.makeRotationFromQuaternion(t),this.applyMatrix4(an),this}rotateX(t){return an.makeRotationX(t),this.applyMatrix4(an),this}rotateY(t){return an.makeRotationY(t),this.applyMatrix4(an),this}rotateZ(t){return an.makeRotationZ(t),this.applyMatrix4(an),this}translate(t,e,i){return an.makeTranslation(t,e,i),this.applyMatrix4(an),this}scale(t,e,i){return an.makeScale(t,e,i),this.applyMatrix4(an),this}lookAt(t){return su.lookAt(t),su.updateMatrix(),this.applyMatrix4(su.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Tr).negate(),this.translate(Tr.x,Tr.y,Tr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new xe(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&$t("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];tn.setFromBufferAttribute(r),this.morphTargetsRelative?(gi.addVectors(this.boundingBox.min,tn.min),this.boundingBox.expandByPoint(gi),gi.addVectors(this.boundingBox.max,tn.max),this.boundingBox.expandByPoint(gi)):(this.boundingBox.expandByPoint(tn.min),this.boundingBox.expandByPoint(tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&te('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new jn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let i=this.boundingSphere.center;if(tn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Eo.setFromBufferAttribute(a),this.morphTargetsRelative?(gi.addVectors(tn.min,Eo.min),tn.expandByPoint(gi),gi.addVectors(tn.max,Eo.max),tn.expandByPoint(gi)):(tn.expandByPoint(Eo.min),tn.expandByPoint(Eo.max))}tn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)gi.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(gi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)gi.fromBufferAttribute(a,c),l&&(Tr.fromBufferAttribute(t,c),gi.add(Tr)),s=Math.max(s,i.distanceToSquared(gi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&te('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){te("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Ki(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let L=0;L<i.count;L++)a[L]=new O,l[L]=new O;let h=new O,u=new O,f=new O,p=new pt,g=new pt,x=new pt,d=new O,m=new O;function _(L,C,D){c[L]=c[C]=c[D]=1,h.fromBufferAttribute(i,L),u.fromBufferAttribute(i,C),f.fromBufferAttribute(i,D),p.fromBufferAttribute(r,L),g.fromBufferAttribute(r,C),x.fromBufferAttribute(r,D),u.sub(h),f.sub(h),g.sub(p),x.sub(p);let z=1/(g.x*x.y-x.x*g.y);isFinite(z)&&(d.copy(u).multiplyScalar(x.y).addScaledVector(f,-g.y).multiplyScalar(z),m.copy(f).multiplyScalar(g.x).addScaledVector(u,-x.x).multiplyScalar(z),a[L].add(d),a[C].add(d),a[D].add(d),l[L].add(m),l[C].add(m),l[D].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let L=0,C=v.length;L<C;++L){let D=v[L],z=D.start,q=D.count;for(let R=z,I=z+q;R<I;R+=3)_(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let M=new O,E=new O,A=new O,y=new O;function b(L){A.fromBufferAttribute(s,L),y.copy(A);let C=a[L];M.copy(C),M.sub(A.multiplyScalar(A.dot(C))).normalize(),E.crossVectors(y,C);let z=E.dot(l[L])<0?-1:1;o.setXYZW(L,M.x,M.y,M.z,z)}for(let L=0,C=i.count;L<C;++L)c[L]&&b(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Ki(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let s=new O,r=new O,o=new O,a=new O,l=new O,c=new O,h=new O,u=new O;if(t)for(let f=0,p=t.count;f<p;f+=3){let g=t.getX(f+0),x=t.getX(f+1),d=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,d),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,d),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(d,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)gi.fromBufferAttribute(t,e),gi.normalize(),t.setXYZ(e,gi.x,gi.y,gi.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),p=0,g=0;for(let x=0,d=l.length;x<d;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*h;for(let m=0;m<h;m++)f[g++]=c[p++]}return new Ki(f,h,u)}if(this.index===null)return $t("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=t(f,i);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ol=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Zu,this.updateRanges=[],this.version=0,this.uuid=rs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Pd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Pd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Pd(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=rs()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var zi=new O,Zo=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?$c(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)zi.fromBufferAttribute(this,e),zi.applyMatrix4(t),this.setXYZ(e,zi.x,zi.y,zi.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)zi.fromBufferAttribute(this,e),zi.applyNormalMatrix(t),this.setXYZ(e,zi.x,zi.y,zi.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)zi.fromBufferAttribute(this,e),zi.transformDirection(t),this.setXYZ(e,zi.x,zi.y,zi.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Ho("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ki(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ho("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Qu(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):tf(t,this.data.array)}},ru=new O,wg=new O,Tg=new se,vn=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=ru.subVectors(i,e).cross(wg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(ru),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Tg.getNormalMatrix(t),s=this.coplanarPoint(ru).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Ag=0,Nn=class extends In{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ag++}),this.uuid=rs(),this.name="",this.type="Material",this.blending=Qr,this.side=Rs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pu,this.blendDst=Iu,this.blendEquation=tr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qt(0,0,0),this.blendAlpha=0,this.depthFunc=Fr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ap,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Sl,this.stencilZFail=Sl,this.stencilZPass=Sl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){$t(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$t(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Qt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new vn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new pt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Wr=class extends Nn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Qt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ar,Ro=new O,Er=new O,Rr=new O,Cr=new pt,Co=new pt,Op=new Le,el=new O,Po=new O,il=new O,Id=new pt,ou=new pt,Ld=new pt,Jo=class extends oi{constructor(t=new Wr){if(super(),this.isSprite=!0,this.type="Sprite",Ar===void 0){Ar=new Ke;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ol(e,5);Ar.setIndex([0,1,2,0,2,3]),Ar.setAttribute("position",new Zo(i,3,0,!1)),Ar.setAttribute("uv",new Zo(i,2,3,!1))}this.geometry=Ar,this.material=t,this.center=new pt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&te('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Er.setFromMatrixScale(this.matrixWorld),Op.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Rr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Er.multiplyScalar(-Rr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;nl(el.set(-.5,-.5,0),Rr,o,Er,s,r),nl(Po.set(.5,-.5,0),Rr,o,Er,s,r),nl(il.set(.5,.5,0),Rr,o,Er,s,r),Id.set(0,0),ou.set(1,0),Ld.set(1,1);let a=t.ray.intersectTriangle(el,Po,il,!1,Ro);if(a===null&&(nl(Po.set(-.5,.5,0),Rr,o,Er,s,r),ou.set(0,1),a=t.ray.intersectTriangle(el,il,Po,!1,Ro),a===null))return;let l=t.ray.origin.distanceTo(Ro);l<t.near||l>t.far||e.push({distance:l,point:Ro.clone(),uv:Yn.getInterpolation(Ro,el,Po,il,Id,ou,Ld,new pt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function nl(n,t,e,i,s,r){Cr.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Co.x=r*Cr.x-s*Cr.y,Co.y=s*Cr.x+r*Cr.y):Co.copy(Cr),n.copy(t),n.x+=Co.x,n.y+=Co.y,n.applyMatrix4(Op)}var qn=new O,au=new O,sl=new O,rl=new O,$o=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,qn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=qn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(qn.copy(this.origin).addScaledVector(this.direction,e),qn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){au.copy(t).add(e).multiplyScalar(.5),sl.copy(e).sub(t).normalize(),rl.copy(this.origin).sub(au);let r=t.distanceTo(e)*.5,o=-this.direction.dot(sl),a=rl.dot(this.direction),l=-rl.dot(sl),c=rl.lengthSq(),h=Math.abs(1-o*o),u,f,p,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,p=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(au).addScaledVector(sl,f),p}intersectSphere(t,e){if(t.radius<0)return null;qn.subVectors(t.center,this.origin);let i=qn.dot(this.direction),s=qn.dot(qn)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,qn)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,f=t.y-o.y,p=t.z-o.z,g=e.x-o.x,x=e.y-o.y,d=e.z-o.z,m=i.x-o.x,_=i.y-o.y,v=i.z-o.z,M=Math.abs(l),E=Math.abs(c),A=Math.abs(h),y,b,L,C,D,z,q,R,I,H,G,it;if(M>=E&&M>=A?(L=l,z=u,I=g,it=m,l>=0?(y=c,b=h,C=f,D=p,q=x,R=d,H=_,G=v):(y=h,b=c,C=p,D=f,q=d,R=x,H=v,G=_)):E>=A?(L=c,z=f,I=x,it=_,c>=0?(y=h,b=l,C=p,D=u,q=d,R=g,H=v,G=m):(y=l,b=h,C=u,D=p,q=g,R=d,H=m,G=v)):(L=h,z=p,I=d,it=v,h>=0?(y=l,b=c,C=u,D=f,q=g,R=x,H=m,G=_):(y=c,b=l,C=f,D=u,q=x,R=g,H=_,G=m)),L===0)return null;let W=y/L,tt=b/L,rt=1/L,Ct=C-W*z,Xt=D-tt*z,T=q-W*I,k=R-tt*I,V=H-W*it,Z=G-tt*it,J=V*k-Z*T,ht=Ct*Z-Xt*V,Ot=T*Xt-k*Ct;if(s){if(J<0||ht<0||Ot<0)return null}else if((J<0||ht<0||Ot<0)&&(J>0||ht>0||Ot>0))return null;let Bt=J+ht+Ot;if(Bt===0)return null;let Ut=rt*(J*z+ht*I+Ot*it);return(Bt>0?Ut<0:Ut>0)?null:this.at(Ut/Bt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ge=class extends Nn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=lc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Dd=new Le,Hs=new $o,ol=new jn,Nd=new O,al=new O,ll=new O,cl=new O,lu=new O,hl=new O,Ud=new O,ul=new O,Ii=class extends oi{constructor(t=new Ke,e=new Ge){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){hl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(lu.fromBufferAttribute(u,t),o?hl.addScaledVector(lu,h):hl.addScaledVector(lu.sub(e),h))}e.add(hl)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ol.copy(i.boundingSphere),ol.applyMatrix4(r),Hs.copy(t.ray).recast(t.near),!(ol.containsPoint(Hs.origin)===!1&&(Hs.intersectSphere(ol,Nd)===null||Hs.origin.distanceToSquared(Nd)>(t.far-t.near)**2))&&(Dd.copy(r).invert(),Hs.copy(t.ray).applyMatrix4(Dd),!(i.boundingBox!==null&&Hs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Hs)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let d=f[g],m=o[d.materialIndex],_=Math.max(d.start,p.start),v=Math.min(a.count,Math.min(d.start+d.count,p.start+p.count));for(let M=_,E=v;M<E;M+=3){let A=a.getX(M),y=a.getX(M+1),b=a.getX(M+2);s=fl(this,m,t,i,c,h,u,A,y,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let d=g,m=x;d<m;d+=3){let _=a.getX(d),v=a.getX(d+1),M=a.getX(d+2);s=fl(this,o,t,i,c,h,u,_,v,M),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let d=f[g],m=o[d.materialIndex],_=Math.max(d.start,p.start),v=Math.min(l.count,Math.min(d.start+d.count,p.start+p.count));for(let M=_,E=v;M<E;M+=3){let A=M,y=M+1,b=M+2;s=fl(this,m,t,i,c,h,u,A,y,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let d=g,m=x;d<m;d+=3){let _=d,v=d+1,M=d+2;s=fl(this,o,t,i,c,h,u,_,v,M),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}};function Eg(n,t,e,i,s,r,o,a){let l;if(t.side===Hi?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Rs,a),l===null)return null;ul.copy(a),ul.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(ul);return c<e.near||c>e.far?null:{distance:c,point:ul.clone(),object:n}}function fl(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,al),n.getVertexPosition(l,ll),n.getVertexPosition(c,cl);let h=Eg(n,t,e,i,al,ll,cl,Ud);if(h){let u=new O;Yn.getBarycoord(Ud,al,ll,cl,u),s&&(h.uv=Yn.getInterpolatedAttribute(s,a,l,c,u,new pt)),r&&(h.uv1=Yn.getInterpolatedAttribute(r,a,l,c,u,new pt)),o&&(h.normal=Yn.getInterpolatedAttribute(o,a,l,c,u,new O),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new O,materialIndex:0};Yn.getNormal(al,ll,cl,f.normal),h.face=f,h.barycoord=u}return h}var jo=class extends Ci{constructor(t=null,e=1,i=1,s,r,o,a,l,c=Oe,h=Oe,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qo=class extends Ki{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Pr=new Le,Fd=new Le,dl=[],Od=new Dn,Rg=new Le,Io=new Ii,Lo=new jn,qs=class extends Ii{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Qo(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Rg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Dn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Pr),Od.copy(t.boundingBox).applyMatrix4(Pr),this.boundingBox.union(Od)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new jn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Pr),Lo.copy(t.boundingSphere).applyMatrix4(Pr),this.boundingSphere.union(Lo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Io.geometry=this.geometry,Io.material=this.material,Io.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Lo.copy(this.boundingSphere),Lo.applyMatrix4(i),t.ray.intersectsSphere(Lo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Pr),Fd.multiplyMatrices(i,Pr),Io.matrixWorld=Fd,Io.raycast(t,dl);for(let o=0,a=dl.length;o<a;o++){let l=dl[o];l.instanceId=r,l.object=this,e.push(l)}dl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Qo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new jo(new Float32Array(s*this.count),s,this.count,gc,cn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ws=new jn,Cg=new pt(.5,.5),pl=new O,Ss=class{constructor(t=new vn,e=new vn,i=new vn,s=new vn,r=new vn,o=new vn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ln,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],p=r[7],g=r[8],x=r[9],d=r[10],m=r[11],_=r[12],v=r[13],M=r[14],E=r[15];if(s[0].setComponents(c-o,p-h,m-g,E-_).normalize(),s[1].setComponents(c+o,p+h,m+g,E+_).normalize(),s[2].setComponents(c+a,p+u,m+x,E+v).normalize(),s[3].setComponents(c-a,p-u,m-x,E-v).normalize(),i)s[4].setComponents(l,f,d,M).normalize(),s[5].setComponents(c-l,p-f,m-d,E-M).normalize();else if(s[4].setComponents(c-l,p-f,m-d,E-M).normalize(),e===ln)s[5].setComponents(c+l,p+f,m+d,E+M).normalize();else if(e===Br)s[5].setComponents(l,f,d,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ws.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ws.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ws)}intersectsSprite(t){Ws.center.set(0,0,0);let e=Cg.distanceTo(t.center);return Ws.radius=.7071067811865476+e,Ws.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ws)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(pl.x=s.normal.x>0?t.max.x:t.min.x,pl.y=s.normal.y>0?t.max.y:t.min.y,pl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(pl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Bd=new Le,Bl=class n{constructor(){this.coordinateSystem=ln,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Bd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ss),i[s].setFromProjectionMatrix(Bd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ss),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Xr=class extends Nn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Qt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},kl=new O,zl=new O,kd=new Le,Do=new $o,ml=new jn,cu=new O,zd=new O,ta=class extends oi{constructor(t=new Ke,e=new Xr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)kl.fromBufferAttribute(e,s-1),zl.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=kl.distanceTo(zl);t.setAttribute("lineDistance",new xe(i,1))}else $t("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ml.copy(i.boundingSphere),ml.applyMatrix4(s),ml.radius+=r,t.ray.intersectsSphere(ml)===!1)return;kd.copy(s).invert(),Do.copy(t.ray).applyMatrix4(kd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=p,d=g-1;x<d;x+=c){let m=h.getX(x),_=h.getX(x+1),v=gl(this,t,Do,l,m,_,x);v&&e.push(v)}if(this.isLineLoop){let x=h.getX(g-1),d=h.getX(p),m=gl(this,t,Do,l,x,d,g-1);m&&e.push(m)}}else{let p=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=p,d=g-1;x<d;x+=c){let m=gl(this,t,Do,l,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){let x=gl(this,t,Do,l,g-1,p,g-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function gl(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(kl.fromBufferAttribute(a,s),zl.fromBufferAttribute(a,r),e.distanceSqToSegment(kl,zl,cu,zd)>i)return;cu.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(cu);if(!(c<t.near||c>t.far))return{distance:c,point:zd.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var ea=class extends Ci{constructor(t=[],e=er,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ia=class extends Ci{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Qn=class extends Ci{constructor(t,e,i=Sn,s,r,o,a=Oe,l=Oe,c,h=Jn,u=1){if(h!==Jn&&h!==ns)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Vr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},na=class extends Qn{constructor(t,e=Sn,i=er,s,r,o=Oe,a=Oe,l,c=Jn){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},sa=class extends Ci{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ws=class n extends Ke{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,p=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new xe(c,3)),this.setAttribute("normal",new xe(h,3)),this.setAttribute("uv",new xe(u,2));function g(x,d,m,_,v,M,E,A,y,b,L){let C=M/y,D=E/b,z=M/2,q=E/2,R=A/2,I=y+1,H=b+1,G=0,it=0,W=new O;for(let tt=0;tt<H;tt++){let rt=tt*D-q;for(let Ct=0;Ct<I;Ct++){let Xt=Ct*C-z;W[x]=Xt*_,W[d]=rt*v,W[m]=R,c.push(W.x,W.y,W.z),W[x]=0,W[d]=0,W[m]=A>0?1:-1,h.push(W.x,W.y,W.z),u.push(Ct/y),u.push(1-tt/b),G+=1}}for(let tt=0;tt<b;tt++)for(let rt=0;rt<y;rt++){let Ct=f+rt+I*tt,Xt=f+rt+I*(tt+1),T=f+(rt+1)+I*(tt+1),k=f+(rt+1)+I*tt;l.push(Ct,Xt,k),l.push(Xt,T,k),it+=6}a.addGroup(p,it,L),p+=it,f+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ra=class n extends Ke{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],p=[],g=0,x=[],d=i/2,m=0;_(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new xe(u,3)),this.setAttribute("normal",new xe(f,3)),this.setAttribute("uv",new xe(p,2));function _(){let M=new O,E=new O,A=0,y=(e-t)/i;for(let b=0;b<=r;b++){let L=[],C=b/r,D=C*(e-t)+t;for(let z=0;z<=s;z++){let q=z/s,R=q*l+a,I=Math.sin(R),H=Math.cos(R);E.x=D*I,E.y=-C*i+d,E.z=D*H,u.push(E.x,E.y,E.z),M.set(I,y,H).normalize(),f.push(M.x,M.y,M.z),p.push(q,1-C),L.push(g++)}x.push(L)}for(let b=0;b<s;b++)for(let L=0;L<r;L++){let C=x[L][b],D=x[L+1][b],z=x[L+1][b+1],q=x[L][b+1];(t>0||L!==0)&&(h.push(C,D,q),A+=3),(e>0||L!==r-1)&&(h.push(D,z,q),A+=3)}c.addGroup(m,A,0),m+=A}function v(M){let E=g,A=new pt,y=new O,b=0,L=M===!0?t:e,C=M===!0?1:-1;for(let z=1;z<=s;z++)u.push(0,d*C,0),f.push(0,C,0),p.push(.5,.5),g++;let D=g;for(let z=0;z<=s;z++){let R=z/s*l+a,I=Math.cos(R),H=Math.sin(R);y.x=L*H,y.y=d*C,y.z=L*I,u.push(y.x,y.y,y.z),f.push(0,C,0),A.x=I*.5+.5,A.y=H*.5*C+.5,p.push(A.x,A.y),g++}for(let z=0;z<s;z++){let q=E+z,R=D+z;M===!0?h.push(R,R+1,q):h.push(R+1,R,q),b+=3}c.addGroup(m,b,M===!0?1:2),m+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Gl=class n extends Ke{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new xe(r,3)),this.setAttribute("normal",new xe(r.slice(),3)),this.setAttribute("uv",new xe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let v=new O,M=new O,E=new O;for(let A=0;A<e.length;A+=3)p(e[A+0],v),p(e[A+1],M),p(e[A+2],E),l(v,M,E,_)}function l(_,v,M,E){let A=E+1,y=[];for(let b=0;b<=A;b++){y[b]=[];let L=_.clone().lerp(M,b/A),C=v.clone().lerp(M,b/A),D=A-b;for(let z=0;z<=D;z++)z===0&&b===A?y[b][z]=L:y[b][z]=L.clone().lerp(C,z/D)}for(let b=0;b<A;b++)for(let L=0;L<2*(A-b)-1;L++){let C=Math.floor(L/2);L%2===0?(f(y[b][C+1]),f(y[b+1][C]),f(y[b][C])):(f(y[b][C+1]),f(y[b+1][C+1]),f(y[b+1][C]))}}function c(_){let v=new O;for(let M=0;M<r.length;M+=3)v.x=r[M+0],v.y=r[M+1],v.z=r[M+2],v.normalize().multiplyScalar(_),r[M+0]=v.x,r[M+1]=v.y,r[M+2]=v.z}function h(){let _=new O;for(let v=0;v<r.length;v+=3){_.x=r[v+0],_.y=r[v+1],_.z=r[v+2];let M=d(_)/2/Math.PI+.5,E=m(_)/Math.PI+.5;o.push(M,1-E)}g(),u()}function u(){for(let _=0;_<o.length;_+=6){let v=o[_+0],M=o[_+2],E=o[_+4],A=Math.max(v,M,E),y=Math.min(v,M,E);A>.9&&y<.1&&(v<.2&&(o[_+0]+=1),M<.2&&(o[_+2]+=1),E<.2&&(o[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function p(_,v){let M=_*3;v.x=t[M+0],v.y=t[M+1],v.z=t[M+2]}function g(){let _=new O,v=new O,M=new O,E=new O,A=new pt,y=new pt,b=new pt;for(let L=0,C=0;L<r.length;L+=9,C+=6){_.set(r[L+0],r[L+1],r[L+2]),v.set(r[L+3],r[L+4],r[L+5]),M.set(r[L+6],r[L+7],r[L+8]),A.set(o[C+0],o[C+1]),y.set(o[C+2],o[C+3]),b.set(o[C+4],o[C+5]),E.copy(_).add(v).add(M).divideScalar(3);let D=d(E);x(A,C+0,_,D),x(y,C+2,v,D),x(b,C+4,M,D)}}function x(_,v,M,E){E<0&&_.x===1&&(o[v]=_.x-1),M.x===0&&M.z===0&&(o[v]=E/2/Math.PI+.5)}function d(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var en=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){$t("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],f=i[s+1]-h,p=(o-h)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new pt:new O);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new O,s=[],r=[],o=[],a=new O,l=new Le;for(let p=0;p<=t;p++){let g=p/t;s[p]=this.getTangentAt(g,new O)}r[0]=new O,o[0]=new O;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ge(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(ge(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},qr=class extends en{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new pt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*u+this.aX,c=f*u+p*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Vl=class extends qr{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ef(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,p*=h,s(o,a,f,p)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Gd=new O,Vd=new O,hu=new ef,uu=new ef,fu=new ef,Hl=class extends en{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new O){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Vd.subVectors(s[0],s[1]).add(s[0]),c=Vd);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Gd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Gd),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(f),p),d=Math.pow(f.distanceToSquared(h),p);x<1e-4&&(x=1),g<1e-4&&(g=x),d<1e-4&&(d=x),hu.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,x,d),uu.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,x,d),fu.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,x,d)}else this.curveType==="catmullrom"&&(hu.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),uu.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),fu.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(hu.calc(l),uu.calc(l),fu.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Hd(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function Pg(n,t){let e=1-n;return e*e*t}function Ig(n,t){return 2*(1-n)*n*t}function Lg(n,t){return n*n*t}function Bo(n,t,e,i){return Pg(n,t)+Ig(n,e)+Lg(n,i)}function Dg(n,t){let e=1-n;return e*e*e*t}function Ng(n,t){let e=1-n;return 3*e*e*n*t}function Ug(n,t){return 3*(1-n)*n*n*t}function Fg(n,t){return n*n*n*t}function ko(n,t,e,i,s){return Dg(n,t)+Ng(n,e)+Ug(n,i)+Fg(n,s)}var oa=class extends en{constructor(t=new pt,e=new pt,i=new pt,s=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new pt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ko(t,s.x,r.x,o.x,a.x),ko(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Wl=class extends en{constructor(t=new O,e=new O,i=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new O){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ko(t,s.x,r.x,o.x,a.x),ko(t,s.y,r.y,o.y,a.y),ko(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},aa=class extends en{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xl=class extends en{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},la=class extends en{constructor(t=new pt,e=new pt,i=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new pt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Bo(t,s.x,r.x,o.x),Bo(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ql=class extends en{constructor(t=new O,e=new O,i=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new O){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Bo(t,s.x,r.x,o.x),Bo(t,s.y,r.y,o.y),Bo(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ca=class extends en{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(Hd(a,l.x,c.x,h.x,u.x),Hd(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new pt().fromArray(s))}return this}},_u=Object.freeze({__proto__:null,ArcCurve:Vl,CatmullRomCurve3:Hl,CubicBezierCurve:oa,CubicBezierCurve3:Wl,EllipseCurve:qr,LineCurve:aa,LineCurve3:Xl,QuadraticBezierCurve:la,QuadraticBezierCurve3:ql,SplineCurve:ca}),Yl=class extends en{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new _u[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new _u[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ys=class extends Yl{constructor(t){super(),this.type="Path",this.currentPoint=new pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new aa(this.currentPoint.clone(),new pt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new la(this.currentPoint.clone(),new pt(t,e),new pt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new oa(this.currentPoint.clone(),new pt(t,e),new pt(i,s),new pt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new ca(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new qr(t,e,i,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Yr=class extends Ys{constructor(t){super(t),this.uuid=rs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Ys().fromJSON(s))}return this}};function Og(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Bp(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=Vg(n,t,r,e)),n.length>80*e){a=n[0],l=n[1];let h=a,u=l;for(let f=e;f<s;f+=e){let p=n[f],g=n[f+1];p<a&&(a=p),g<l&&(l=g),p>h&&(h=p),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return ha(r,o,e,a,l,c,0),o}function Bp(n,t,e,i,s){let r;if(s===Qg(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=Wd(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=Wd(o/i|0,n[o],n[o+1],r);return r&&Kr(r,r.next)&&(fa(r),r=r.next),r}function Ks(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Kr(e,e.next)||$e(e.prev,e,e.next)===0)){if(fa(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function ha(n,t,e,i,s,r,o){if(!n)return;!o&&r&&Yg(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?kg(n,i,s,r):Bg(n)){t.push(l.i,n.i,c.i),fa(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=zg(Ks(n),t),ha(n,t,e,i,s,r,2)):o===2&&Gg(n,t,e,i,s,r):ha(Ks(n),t,e,i,s,r,1);break}}}function Bg(n){let t=n.prev,e=n,i=n.next;if($e(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),p=Math.max(a,l,c),g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=p&&No(s,a,r,l,o,c,g.x,g.y)&&$e(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function kg(n,t,e,i){let s=n.prev,r=n,o=n.next;if($e(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,p=Math.min(a,l,c),g=Math.min(h,u,f),x=Math.max(a,l,c),d=Math.max(h,u,f),m=yu(p,g,t,e,i),_=yu(x,d,t,e,i),v=n.prevZ,M=n.nextZ;for(;v&&v.z>=m&&M&&M.z<=_;){if(v.x>=p&&v.x<=x&&v.y>=g&&v.y<=d&&v!==s&&v!==o&&No(a,h,l,u,c,f,v.x,v.y)&&$e(v.prev,v,v.next)>=0||(v=v.prevZ,M.x>=p&&M.x<=x&&M.y>=g&&M.y<=d&&M!==s&&M!==o&&No(a,h,l,u,c,f,M.x,M.y)&&$e(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;v&&v.z>=m;){if(v.x>=p&&v.x<=x&&v.y>=g&&v.y<=d&&v!==s&&v!==o&&No(a,h,l,u,c,f,v.x,v.y)&&$e(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;M&&M.z<=_;){if(M.x>=p&&M.x<=x&&M.y>=g&&M.y<=d&&M!==s&&M!==o&&No(a,h,l,u,c,f,M.x,M.y)&&$e(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function zg(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Kr(i,s)&&zp(i,e,e.next,s)&&ua(i,s)&&ua(s,i)&&(t.push(i.i,e.i,s.i),fa(e),fa(e.next),e=n=s),e=e.next}while(e!==n);return Ks(e)}function Gg(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Jg(o,a)){let l=Gp(o,a);o=Ks(o,o.next),l=Ks(l,l.next),ha(o,t,e,i,s,r,0),ha(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Vg(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=Bp(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Zg(c))}s.sort(Hg);for(let r=0;r<s.length;r++)e=Wg(s[r],e);return e}function Hg(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Wg(n,t){let e=Xg(n,t);if(!e)return t;let i=Gp(e,n);return Ks(i,i.next),Ks(e,e.next)}function Xg(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(Kr(n,e))return e;do{if(Kr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&kp(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let u=Math.abs(s-e.y)/(i-e.x);ua(e,n)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&qg(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function qg(n,t){return $e(n.prev,n,t.prev)<0&&$e(t.next,n,n.next)<0}function Yg(n,t,e,i){let s=n;do s.z===0&&(s.z=yu(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Kg(s)}function Kg(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function yu(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Zg(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function kp(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function No(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&kp(n,t,e,i,s,r,o,a)}function Jg(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!$g(n,t)&&(ua(n,t)&&ua(t,n)&&jg(n,t)&&($e(n.prev,n,t.prev)||$e(n,t.prev,t))||Kr(n,t)&&$e(n.prev,n,n.next)>0&&$e(t.prev,t,t.next)>0)}function $e(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Kr(n,t){return n.x===t.x&&n.y===t.y}function zp(n,t,e,i){let s=_l($e(n,t,e)),r=_l($e(n,t,i)),o=_l($e(e,i,n)),a=_l($e(e,i,t));return!!(s!==r&&o!==a||s===0&&xl(n,e,t)||r===0&&xl(n,i,t)||o===0&&xl(e,n,i)||a===0&&xl(e,t,i))}function xl(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function _l(n){return n>0?1:n<0?-1:0}function $g(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&zp(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function ua(n,t){return $e(n.prev,n,n.next)<0?$e(n,t,n.next)>=0&&$e(n,n.prev,t)>=0:$e(n,t,n.prev)<0||$e(n,n.next,t)<0}function jg(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Gp(n,t){let e=vu(n.i,n.x,n.y),i=vu(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Wd(n,t,e,i){let s=vu(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function fa(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function vu(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Qg(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Mu=class{static triangulate(t,e,i=2){return Og(t,e,i)}},Xs=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Xd(t),qd(i,t);let o=t.length;e.forEach(Xd);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,qd(i,e[l]);let a=Mu.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Xd(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function qd(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var da=class n extends Ke{constructor(t=new Yr([new pt(.5,.5),new pt(-.5,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new xe(s,3)),this.setAttribute("uv",new xe(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:p-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,d=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:tx,v,M=!1,E,A,y,b;if(m){v=m.getSpacedPoints(h),M=!0,f=!1;let lt=m.isCatmullRomCurve3?m.closed:!1;E=m.computeFrenetFrames(h,lt),A=new O,y=new O,b=new O}f||(d=0,p=0,g=0,x=0);let L=a.extractPoints(c),C=L.shape,D=L.holes;if(!Xs.isClockWise(C)){C=C.reverse();for(let lt=0,gt=D.length;lt<gt;lt++){let xt=D[lt];Xs.isClockWise(xt)&&(D[lt]=xt.reverse())}}function q(lt){let xt=10000000000000001e-36,Nt=lt[0];for(let wt=1;wt<=lt.length;wt++){let oe=wt%lt.length,Wt=lt[oe],_e=Wt.x-Nt.x,ye=Wt.y-Nt.y,Re=_e*_e+ye*ye,B=Math.max(Math.abs(Wt.x),Math.abs(Wt.y),Math.abs(Nt.x),Math.abs(Nt.y)),ni=xt*B*B;if(Re<=ni){lt.splice(oe,1),wt--;continue}Nt=Wt}}q(C),D.forEach(q);let R=D.length,I=C;for(let lt=0;lt<R;lt++){let gt=D[lt];C=C.concat(gt)}function H(lt,gt,xt){return gt||te("ExtrudeGeometry: vec does not exist"),lt.clone().addScaledVector(gt,xt)}let G=C.length;function it(lt,gt,xt){let Nt,wt,oe,Wt=lt.x-gt.x,_e=lt.y-gt.y,ye=xt.x-lt.x,Re=xt.y-lt.y,B=Wt*Wt+_e*_e,ni=Wt*Re-_e*ye;if(Math.abs(ni)>Number.EPSILON){let me=Math.sqrt(B),Ue=Math.sqrt(ye*ye+Re*Re),Tt=gt.x-_e/me,Qe=gt.y+Wt/me,Jt=xt.x-Re/Ue,ie=xt.y+ye/Ue,P=((Jt-Tt)*Re-(ie-Qe)*ye)/(Wt*Re-_e*ye);Nt=Tt+Wt*P-lt.x,wt=Qe+_e*P-lt.y;let S=Nt*Nt+wt*wt;if(S<=2)return new pt(Nt,wt);oe=Math.sqrt(S/2)}else{let me=!1;Wt>Number.EPSILON?ye>Number.EPSILON&&(me=!0):Wt<-Number.EPSILON?ye<-Number.EPSILON&&(me=!0):Math.sign(_e)===Math.sign(Re)&&(me=!0),me?(Nt=-_e,wt=Wt,oe=Math.sqrt(B)):(Nt=Wt,wt=_e,oe=Math.sqrt(B/2))}return new pt(Nt/oe,wt/oe)}let W=[];for(let lt=0,gt=I.length,xt=gt-1,Nt=lt+1;lt<gt;lt++,xt++,Nt++)xt===gt&&(xt=0),Nt===gt&&(Nt=0),W[lt]=it(I[lt],I[xt],I[Nt]);let tt=[],rt,Ct=W.concat();for(let lt=0,gt=R;lt<gt;lt++){let xt=D[lt];rt=[];for(let Nt=0,wt=xt.length,oe=wt-1,Wt=Nt+1;Nt<wt;Nt++,oe++,Wt++)oe===wt&&(oe=0),Wt===wt&&(Wt=0),rt[Nt]=it(xt[Nt],xt[oe],xt[Wt]);tt.push(rt),Ct=Ct.concat(rt)}let Xt;if(d===0)Xt=Xs.triangulateShape(I,D);else{let lt=[],gt=[];for(let xt=0;xt<d;xt++){let Nt=xt/d,wt=p*Math.cos(Nt*Math.PI/2),oe=g*Math.sin(Nt*Math.PI/2)+x;for(let Wt=0,_e=I.length;Wt<_e;Wt++){let ye=H(I[Wt],W[Wt],oe);ht(ye.x,ye.y,-wt),Nt===0&&lt.push(ye)}for(let Wt=0,_e=R;Wt<_e;Wt++){let ye=D[Wt];rt=tt[Wt];let Re=[];for(let B=0,ni=ye.length;B<ni;B++){let me=H(ye[B],rt[B],oe);ht(me.x,me.y,-wt),Nt===0&&Re.push(me)}Nt===0&&gt.push(Re)}}Xt=Xs.triangulateShape(lt,gt)}let T=Xt.length,k=g+x;for(let lt=0;lt<G;lt++){let gt=f?H(C[lt],Ct[lt],k):C[lt];M?(y.copy(E.normals[0]).multiplyScalar(gt.x),A.copy(E.binormals[0]).multiplyScalar(gt.y),b.copy(v[0]).add(y).add(A),ht(b.x,b.y,b.z)):ht(gt.x,gt.y,0)}for(let lt=1;lt<=h;lt++)for(let gt=0;gt<G;gt++){let xt=f?H(C[gt],Ct[gt],k):C[gt];M?(y.copy(E.normals[lt]).multiplyScalar(xt.x),A.copy(E.binormals[lt]).multiplyScalar(xt.y),b.copy(v[lt]).add(y).add(A),ht(b.x,b.y,b.z)):ht(xt.x,xt.y,u/h*lt)}for(let lt=d-1;lt>=0;lt--){let gt=lt/d,xt=p*Math.cos(gt*Math.PI/2),Nt=g*Math.sin(gt*Math.PI/2)+x;for(let wt=0,oe=I.length;wt<oe;wt++){let Wt=H(I[wt],W[wt],Nt);ht(Wt.x,Wt.y,u+xt)}for(let wt=0,oe=D.length;wt<oe;wt++){let Wt=D[wt];rt=tt[wt];for(let _e=0,ye=Wt.length;_e<ye;_e++){let Re=H(Wt[_e],rt[_e],Nt);M?ht(Re.x,Re.y+v[h-1].y,v[h-1].x+xt):ht(Re.x,Re.y,u+xt)}}}V(),Z();function V(){let lt=s.length/3;if(f){let gt=0,xt=G*gt;for(let Nt=0;Nt<T;Nt++){let wt=Xt[Nt];Ot(wt[2]+xt,wt[1]+xt,wt[0]+xt)}gt=h+d*2,xt=G*gt;for(let Nt=0;Nt<T;Nt++){let wt=Xt[Nt];Ot(wt[0]+xt,wt[1]+xt,wt[2]+xt)}}else{for(let gt=0;gt<T;gt++){let xt=Xt[gt];Ot(xt[2],xt[1],xt[0])}for(let gt=0;gt<T;gt++){let xt=Xt[gt];Ot(xt[0]+G*h,xt[1]+G*h,xt[2]+G*h)}}i.addGroup(lt,s.length/3-lt,0)}function Z(){let lt=s.length/3,gt=0;J(I,gt),gt+=I.length;for(let xt=0,Nt=D.length;xt<Nt;xt++){let wt=D[xt];J(wt,gt),gt+=wt.length}i.addGroup(lt,s.length/3-lt,1)}function J(lt,gt){let xt=lt.length;for(;--xt>=0;){let Nt=xt,wt=xt-1;wt<0&&(wt=lt.length-1);for(let oe=0,Wt=h+d*2;oe<Wt;oe++){let _e=G*oe,ye=G*(oe+1),Re=gt+Nt+_e,B=gt+wt+_e,ni=gt+wt+ye,me=gt+Nt+ye;Bt(Re,B,ni,me)}}}function ht(lt,gt,xt){l.push(lt),l.push(gt),l.push(xt)}function Ot(lt,gt,xt){Ut(lt),Ut(gt),Ut(xt);let Nt=s.length/3,wt=_.generateTopUV(i,s,Nt-3,Nt-2,Nt-1);Yt(wt[0]),Yt(wt[1]),Yt(wt[2])}function Bt(lt,gt,xt,Nt){Ut(lt),Ut(gt),Ut(Nt),Ut(gt),Ut(xt),Ut(Nt);let wt=s.length/3,oe=_.generateSideWallUV(i,s,wt-6,wt-3,wt-2,wt-1);Yt(oe[0]),Yt(oe[1]),Yt(oe[3]),Yt(oe[1]),Yt(oe[2]),Yt(oe[3])}function Ut(lt){s.push(l[lt*3+0]),s.push(l[lt*3+1]),s.push(l[lt*3+2])}function Yt(lt){r.push(lt.x),r.push(lt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return ex(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new _u[s.type]().fromJSON(s)),new n(i,t.options)}},tx={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new pt(r,o),new pt(a,l),new pt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[s*3],p=t[s*3+1],g=t[s*3+2],x=t[r*3],d=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new pt(o,1-l),new pt(c,1-u),new pt(f,1-g),new pt(x,1-m)]:[new pt(a,1-l),new pt(h,1-u),new pt(p,1-g),new pt(d,1-m)]}};function ex(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Zs=class n extends Gl{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var ti=class n extends Ke{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,p=[],g=[],x=[],d=[];for(let m=0;m<h;m++){let _=m*f-o;for(let v=0;v<c;v++){let M=v*u-r;g.push(M,-_,0),x.push(0,0,1),d.push(v/a),d.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<a;_++){let v=_+c*m,M=_+c*(m+1),E=_+1+c*(m+1),A=_+1+c*m;p.push(v,M,A),p.push(M,E,A)}this.setIndex(p),this.setAttribute("position",new xe(g,3)),this.setAttribute("normal",new xe(x,3)),this.setAttribute("uv",new xe(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},pa=class n extends Ke{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=t,f=(e-t)/s,p=new O,g=new pt;for(let x=0;x<=s;x++){for(let d=0;d<=i;d++){let m=r+d/i*o;p.x=u*Math.cos(m),p.y=u*Math.sin(m),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let x=0;x<s;x++){let d=x*(i+1);for(let m=0;m<i;m++){let _=m+d,v=_,M=_+i+1,E=_+i+2,A=_+1;a.push(v,M,A),a.push(M,E,A)}}this.setIndex(a),this.setAttribute("position",new xe(l,3)),this.setAttribute("normal",new xe(c,3)),this.setAttribute("uv",new xe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var ma=class n extends Ke{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new O,f=new O,p=[],g=[],x=[],d=[];for(let m=0;m<=i;m++){let _=[],v=m/i,M=o+v*a,E=t*Math.cos(M),A=Math.sqrt(t*t-E*E),y=0;m===0&&o===0?y=.5/e:m===i&&l===Math.PI&&(y=-.5/e);for(let b=0;b<=e;b++){let L=b/e,C=s+L*r;u.x=-A*Math.cos(C),u.y=E,u.z=A*Math.sin(C),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),d.push(L+y,1-v),_.push(c++)}h.push(_)}for(let m=0;m<i;m++)for(let _=0;_<e;_++){let v=h[m][_+1],M=h[m][_],E=h[m+1][_],A=h[m+1][_+1];(m!==0||o>0)&&p.push(v,M,A),(m!==i-1||l<Math.PI)&&p.push(M,E,A)}this.setIndex(p),this.setAttribute("position",new xe(g,3)),this.setAttribute("normal",new xe(x,3)),this.setAttribute("uv",new xe(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Vi=class n extends Ke{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new O,p=new O,g=new O;for(let x=0;x<=i;x++){let d=o+x/i*a;for(let m=0;m<=s;m++){let _=m/s*r;p.x=(t+e*Math.cos(d))*Math.cos(_),p.y=(t+e*Math.cos(d))*Math.sin(_),p.z=e*Math.sin(d),c.push(p.x,p.y,p.z),f.x=t*Math.cos(_),f.y=t*Math.sin(_),g.subVectors(p,f).normalize(),h.push(g.x,g.y,g.z),u.push(m/s),u.push(x/i)}}for(let x=1;x<=i;x++)for(let d=1;d<=s;d++){let m=(s+1)*x+d-1,_=(s+1)*(x-1)+d-1,v=(s+1)*(x-1)+d,M=(s+1)*x+d;l.push(m,_,M),l.push(_,v,M)}this.setIndex(l),this.setAttribute("position",new xe(c,3)),this.setAttribute("normal",new xe(h,3)),this.setAttribute("uv",new xe(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function nr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Yd(s))s.isRenderTargetTexture?($t("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Yd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Li(n){let t={};for(let e=0;e<n.length;e++){let i=nr(n[e]);for(let s in i)t[s]=i[s]}return t}function Yd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function ix(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function nf(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:be.workingColorSpace}var Vp={clone:nr,merge:Li},nx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Zi=class extends Nn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nx,this.fragmentShader=sx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=nr(t.uniforms),this.uniformsGroups=ix(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Qt().setHex(s.value);break;case"v2":this.uniforms[i].value=new pt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new O().fromArray(s.value);break;case"v4":this.uniforms[i].value=new ze().fromArray(s.value);break;case"m3":this.uniforms[i].value=new se().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Le().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Kl=class extends Zi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Js=class extends Nn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jc,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=lc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Zl=class extends Nn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Jl=class extends Nn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ir(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function yl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Ts=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];i:{t:{let o;e:{n:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break i}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},$l=class extends Ts{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mu,endingEnd:mu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case gu:r=t,a=2*e-i;break;case xu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case gu:o=t,l=2*i-e;break;case xu:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(i-e)/(s-e),x=g*g,d=x*g,m=-f*d+2*f*x-f*g,_=(1+f)*d+(-1.5-2*f)*x+(-.5+f)*g+1,v=(-1-p)*d+(1.5+p)*x+.5*g,M=p*d-p*x;for(let E=0;E!==a;++E)r[E]=m*o[h+E]+_*o[c+E]+v*o[l+E]+M*o[u+E];return r}},jl=class extends Ts{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Ql=class extends Ts{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},tc=class extends Ts{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(i-e)/(s-e),x=1-g;for(let d=0;d!==a;++d)r[d]=o[c+d]*x+o[l+d]*g;return r}let f=a*2,p=t-1;for(let g=0;g!==a;++g){let x=o[c+g],d=o[l+g],m=p*f+g*2,_=u[m],v=u[m+1],M=t*f+g*2,E=h[M],A=h[M+1],y=ox(i,e,_,E,s);r[g]=Hp(y,x,v,A,d)}return r}};function Hp(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function rx(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function ox(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=Hp(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=rx(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var nn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ir(e,this.TimeBufferType),this.values=Ir(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ir(t.times,Array),values:Ir(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),yl(t.settings)&&(i.settings={inTangents:Ir(t.settings.inTangents,Array),outTangents:Ir(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ql(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new jl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new $l(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new tc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case zo:e=this.InterpolantFactoryMethodDiscrete;break;case Dl:e=this.InterpolantFactoryMethodLinear;break;case bl:e=this.InterpolantFactoryMethodSmooth;break;case pu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return $t("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return zo;case this.InterpolantFactoryMethodLinear:return Dl;case this.InterpolantFactoryMethodSmooth:return bl;case this.InterpolantFactoryMethodBezier:return pu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;yl(this.settings)&&(Kd(this.settings.inTangents,t),Kd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;yl(this.settings)&&(Zd(this.settings.inTangents,t),Zd(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(te("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(te("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){te("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){te("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Zm(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){te("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===bl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*i,f=u-i,p=u+i;for(let g=0;g!==i;++g){let x=e[u+g];if(x!==e[f+g]||x!==e[p+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let p=0;p!==i;++p)e[f+p]=e[u+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,yl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Kd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Zd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}nn.prototype.ValueTypeName="";nn.prototype.TimeBufferType=Float32Array;nn.prototype.ValueBufferType=Float32Array;nn.prototype.DefaultInterpolation=Dl;var As=class extends nn{constructor(t,e,i){super(t,e,i)}};As.prototype.ValueTypeName="bool";As.prototype.ValueBufferType=Array;As.prototype.DefaultInterpolation=zo;As.prototype.InterpolantFactoryMethodLinear=void 0;As.prototype.InterpolantFactoryMethodSmooth=void 0;var ec=class extends nn{constructor(t,e,i,s){super(t,e,i,s)}};ec.prototype.ValueTypeName="color";var ic=class extends nn{constructor(t,e,i,s){super(t,e,i,s)}};ic.prototype.ValueTypeName="number";var nc=class extends Ts{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ln.slerpFlat(r,0,o,c-a,o,c,l);return r}},ga=class extends nn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new nc(this.times,this.values,this.getValueSize(),t)}};ga.prototype.ValueTypeName="quaternion";ga.prototype.InterpolantFactoryMethodSmooth=void 0;var Es=class extends nn{constructor(t,e,i){super(t,e,i)}};Es.prototype.ValueTypeName="string";Es.prototype.ValueBufferType=Array;Es.prototype.DefaultInterpolation=zo;Es.prototype.InterpolantFactoryMethodLinear=void 0;Es.prototype.InterpolantFactoryMethodSmooth=void 0;var sc=class extends nn{constructor(t,e,i,s){super(t,e,i,s)}};sc.prototype.ValueTypeName="vector";var wl={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(Jd(n)||(this.files[n]=t))},get:function(n){if(this.enabled!==!1&&!Jd(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Jd(n){try{let t=n.slice(n.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var rc=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Wp=new rc,Zr=class{constructor(t){this.manager=t!==void 0?t:Wp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Zr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Lr=new WeakMap,oc=class extends Zr{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=wl.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=Lr.get(o);u===void 0&&(u=[],Lr.set(o,u)),u.push({onLoad:e,onError:s})}return o}let a=kr("img");function l(){h(),e&&e(this);let u=Lr.get(this)||[];for(let f=0;f<u.length;f++){let p=u[f];p.onLoad&&p.onLoad(this)}Lr.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),wl.remove(`image:${t}`);let f=Lr.get(this)||[];for(let p=0;p<f.length;p++){let g=f[p];g.onError&&g.onError(u)}Lr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),wl.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var xa=class extends Zr{constructor(t){super(t)}load(t,e,i,s){let r=new Ci,o=new oc(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},Jr=class extends oi{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Qt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ts=class extends Jr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(oi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},du=new Le,$d=new O,jd=new O,_a=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.mapType=Ji,this.map=null,this.mapPass=null,this.matrix=new Le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ss,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;$d.setFromMatrixPosition(t.matrixWorld),e.position.copy($d),jd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(jd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){du.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(du,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Br||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(du)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},vl=new O,Ml=new Ln,Cn=new O,ya=class extends oi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Le,this.projectionMatrix=new Le,this.projectionMatrixInverse=new Le,this.coordinateSystem=ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(vl,Ml,Cn),Cn.x===1&&Cn.y===1&&Cn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vl,Ml,Cn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(vl,Ml,Cn),Cn.x===1&&Cn.y===1&&Cn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vl,Ml,Cn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},bs=new O,Qd=new pt,tp=new pt,Ri=class extends ya{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Gr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Fo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Gr*2*Math.atan(Math.tan(Fo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(bs.x,bs.y).multiplyScalar(-t/bs.z),bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(bs.x,bs.y).multiplyScalar(-t/bs.z)}getViewSize(t,e){return this.getViewBounds(t,Qd,tp),e.subVectors(tp,Qd)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Fo*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var bu=class extends _a{constructor(){super(new Ri(90,1,.5,500)),this.isPointLightShadow=!0}},$s=class extends Jr{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new bu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},bn=class extends ya{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Su=class extends _a{constructor(){super(new bn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},es=class extends Jr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(oi.DEFAULT_UP),this.updateMatrix(),this.target=new oi,this.shadow=new Su}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Dr=-90,Nr=1,$r=class extends oi{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ri(Dr,Nr,t,e);s.layers=this.layers,this.add(s);let r=new Ri(Dr,Nr,t,e);r.layers=this.layers,this.add(r);let o=new Ri(Dr,Nr,t,e);o.layers=this.layers,this.add(o);let a=new Ri(Dr,Nr,t,e);a.layers=this.layers,this.add(a);let l=new Ri(Dr,Nr,t,e);l.layers=this.layers,this.add(l);let c=new Ri(Dr,Nr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ln)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Br)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let d=!1;t.isWebGLRenderer===!0?d=t.state.buffers.depth.getReversed():d=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},ac=class extends Ri{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var sf="\\[\\]\\.:\\/",ax=new RegExp("["+sf+"]","g"),rf="[^"+sf+"]",lx="[^"+sf.replace("\\.","")+"]",cx=/((?:WC+[\/:])*)/.source.replace("WC",rf),hx=/(WCOD+)?/.source.replace("WCOD",lx),ux=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",rf),fx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",rf),dx=new RegExp("^"+cx+hx+ux+fx+"$"),px=["material","materials","bones","map"],wu=class{constructor(t,e,i){let s=i||We.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},We=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ax,"")}static parseTrackName(t){let e=dx.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);px.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){$t("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){te("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){te("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){te("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){te("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){te("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;te("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};We.Composite=wu;We.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};We.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};We.prototype.GetterByBindingType=[We.prototype._getValue_direct,We.prototype._getValue_array,We.prototype._getValue_arrayElement,We.prototype._getValue_toArray];We.prototype.SetterByBindingTypeAndVersioning=[[We.prototype._setValue_direct,We.prototype._setValue_direct_setNeedsUpdate,We.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[We.prototype._setValue_array,We.prototype._setValue_array_setNeedsUpdate,We.prototype._setValue_array_setMatrixWorldNeedsUpdate],[We.prototype._setValue_arrayElement,We.prototype._setValue_arrayElement_setNeedsUpdate,We.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[We.prototype._setValue_fromArray,We.prototype._setValue_fromArray_setNeedsUpdate,We.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var FM=new Float32Array(1);var Tu=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function of(n,t,e,i){let s=mx(i);switch(e){case Wu:return n*t;case gc:return n*t/s.components*s.byteLength;case xc:return n*t/s.components*s.byteLength;case Cs:return n*t*2/s.components*s.byteLength;case _c:return n*t*2/s.components*s.byteLength;case Xu:return n*t*3/s.components*s.byteLength;case Tn:return n*t*4/s.components*s.byteLength;case yc:return n*t*4/s.components*s.byteLength;case ba:case Sa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case wa:case Ta:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Mc:case Sc:return Math.max(n,16)*Math.max(t,8)/4;case vc:case bc:return Math.max(n,8)*Math.max(t,8)/2;case wc:case Tc:case Ec:case Rc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ac:case Aa:case Cc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Pc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ic:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Lc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Dc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Nc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Uc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Fc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Oc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Bc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case kc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case zc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Gc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Vc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Hc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Wc:case Xc:case qc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Yc:case Kc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ea:case Zc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function mx(n){switch(n){case Ji:case zu:return{byteLength:1,components:1};case eo:case Gu:case wn:return{byteLength:2,components:1};case pc:case mc:return{byteLength:2,components:4};case Sn:case dc:case cn:return{byteLength:4,components:1};case Vu:case Hu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?$t("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function f0(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function xx(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<u.length;p++){let g=u[f],x=u[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let p=0,g=u.length;p<g;p++){let x=u[p];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var _x=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yx=`#ifdef USE_ALPHAHASH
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
#endif`,vx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wx=`#ifdef USE_AOMAP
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
#endif`,Tx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ax=`#ifdef USE_BATCHING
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
#endif`,Ex=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Px=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ix=`#ifdef USE_IRIDESCENCE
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
#endif`,Lx=`#ifdef USE_BUMPMAP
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
#endif`,Dx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Nx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ux=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ox=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Bx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,kx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,zx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
} // validated`,Vx=`vec3 transformedNormal = objectNormal;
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
#endif`,Wx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Kx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zx=`#ifdef USE_ENVMAP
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
#endif`,Jx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,$x=`#ifdef USE_ENVMAP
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
#endif`,jx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qx=`#ifdef USE_ENVMAP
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
#endif`,t1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,e1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,i1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,n1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,s1=`#ifdef USE_GRADIENTMAP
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
}`,r1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,o1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,a1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,l1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,c1=`#ifdef USE_ENVMAP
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
#endif`,h1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,u1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,f1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,d1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,p1=`PhysicalMaterial material;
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
#endif`,m1=`uniform sampler2D dfgLUT;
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
}`,g1=`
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
#endif`,x1=`#if defined( RE_IndirectDiffuse )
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
#endif`,_1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,y1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,v1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,M1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,b1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,S1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,w1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,T1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,A1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,E1=`#if defined( USE_POINTS_UV )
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
#endif`,R1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,C1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,P1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,I1=`#if defined( USE_MORPHCOLORS )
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
#endif`,L1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,D1=`#ifdef USE_MORPHTARGETS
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
#endif`,N1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,U1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,F1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,O1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,B1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,k1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,z1=`#ifdef USE_NORMALMAP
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
#endif`,G1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,V1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,H1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,W1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,X1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,q1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Y1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,K1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Z1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,J1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,j1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Q1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,t_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,e_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,i_=`float getShadowMask() {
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
}`,n_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,s_=`#ifdef USE_SKINNING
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
#endif`,r_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,o_=`#ifdef USE_SKINNING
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
#endif`,a_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,l_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,c_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,h_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,u_=`#ifdef USE_TRANSMISSION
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
#endif`,f_=`#ifdef USE_TRANSMISSION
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
#endif`,d_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,x_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,__=`uniform sampler2D t2D;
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
}`,y_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,v_=`uniform float backgroundBlurriness;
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
}`,M_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,b_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,S_=`#include <common>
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
}`,w_=`#if DEPTH_PACKING == 3200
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
}`,T_=`#define DISTANCE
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
}`,A_=`#define DISTANCE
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
}`,E_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,R_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C_=`uniform float scale;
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
}`,P_=`uniform vec3 diffuse;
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
}`,I_=`#include <common>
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
}`,L_=`uniform vec3 diffuse;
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
}`,D_=`#define LAMBERT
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
}`,N_=`#define LAMBERT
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
}`,U_=`#define MATCAP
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
}`,F_=`#define MATCAP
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
}`,O_=`#define NORMAL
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
}`,B_=`#define NORMAL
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
}`,k_=`#define PHONG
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
}`,z_=`#define PHONG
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
}`,G_=`#define STANDARD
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
}`,V_=`#define STANDARD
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
}`,H_=`#define TOON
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
}`,W_=`#define TOON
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
}`,X_=`uniform float size;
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
}`,q_=`uniform vec3 diffuse;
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
}`,Y_=`#include <common>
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
}`,K_=`uniform vec3 color;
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
}`,Z_=`uniform float rotation;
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
}`,J_=`uniform vec3 diffuse;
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
}`,de={alphahash_fragment:_x,alphahash_pars_fragment:yx,alphamap_fragment:vx,alphamap_pars_fragment:Mx,alphatest_fragment:bx,alphatest_pars_fragment:Sx,aomap_fragment:wx,aomap_pars_fragment:Tx,batching_pars_vertex:Ax,batching_vertex:Ex,begin_vertex:Rx,beginnormal_vertex:Cx,bsdfs:Px,iridescence_fragment:Ix,bumpmap_pars_fragment:Lx,clipping_planes_fragment:Dx,clipping_planes_pars_fragment:Nx,clipping_planes_pars_vertex:Ux,clipping_planes_vertex:Fx,color_fragment:Ox,color_pars_fragment:Bx,color_pars_vertex:kx,color_vertex:zx,common:Gx,defaultnormal_vertex:Vx,displacementmap_pars_vertex:Hx,displacementmap_vertex:Wx,emissivemap_fragment:Xx,emissivemap_pars_fragment:qx,colorspace_fragment:Yx,colorspace_pars_fragment:Kx,envmap_fragment:Zx,envmap_common_pars_fragment:Jx,envmap_pars_fragment:$x,envmap_pars_vertex:jx,envmap_physical_pars_fragment:c1,envmap_vertex:Qx,fog_vertex:t1,fog_pars_vertex:e1,fog_fragment:i1,fog_pars_fragment:n1,gradientmap_pars_fragment:s1,lightmap_pars_fragment:r1,lights_lambert_fragment:o1,lights_lambert_pars_fragment:a1,lights_pars_begin:l1,lights_toon_fragment:h1,lights_toon_pars_fragment:u1,lights_phong_fragment:f1,lights_phong_pars_fragment:d1,lights_physical_fragment:p1,lights_physical_pars_fragment:m1,lights_fragment_begin:g1,lights_fragment_maps:x1,lights_fragment_end:_1,lightprobes_pars_fragment:y1,logdepthbuf_fragment:v1,logdepthbuf_pars_fragment:M1,logdepthbuf_pars_vertex:b1,logdepthbuf_vertex:S1,map_fragment:w1,map_pars_fragment:T1,map_particle_fragment:A1,map_particle_pars_fragment:E1,metalnessmap_fragment:R1,metalnessmap_pars_fragment:C1,morphinstance_vertex:P1,morphcolor_vertex:I1,morphnormal_vertex:L1,morphtarget_pars_vertex:D1,morphtarget_vertex:N1,normal_fragment_begin:U1,normal_fragment_maps:F1,normal_pars_fragment:O1,normal_pars_vertex:B1,normal_vertex:k1,normalmap_pars_fragment:z1,clearcoat_normal_fragment_begin:G1,clearcoat_normal_fragment_maps:V1,clearcoat_pars_fragment:H1,iridescence_pars_fragment:W1,opaque_fragment:X1,packing:q1,premultiplied_alpha_fragment:Y1,project_vertex:K1,dithering_fragment:Z1,dithering_pars_fragment:J1,roughnessmap_fragment:$1,roughnessmap_pars_fragment:j1,shadowmap_pars_fragment:Q1,shadowmap_pars_vertex:t_,shadowmap_vertex:e_,shadowmask_pars_fragment:i_,skinbase_vertex:n_,skinning_pars_vertex:s_,skinning_vertex:r_,skinnormal_vertex:o_,specularmap_fragment:a_,specularmap_pars_fragment:l_,tonemapping_fragment:c_,tonemapping_pars_fragment:h_,transmission_fragment:u_,transmission_pars_fragment:f_,uv_pars_fragment:d_,uv_pars_vertex:p_,uv_vertex:m_,worldpos_vertex:g_,background_vert:x_,background_frag:__,backgroundCube_vert:y_,backgroundCube_frag:v_,cube_vert:M_,cube_frag:b_,depth_vert:S_,depth_frag:w_,distance_vert:T_,distance_frag:A_,equirect_vert:E_,equirect_frag:R_,linedashed_vert:C_,linedashed_frag:P_,meshbasic_vert:I_,meshbasic_frag:L_,meshlambert_vert:D_,meshlambert_frag:N_,meshmatcap_vert:U_,meshmatcap_frag:F_,meshnormal_vert:O_,meshnormal_frag:B_,meshphong_vert:k_,meshphong_frag:z_,meshphysical_vert:G_,meshphysical_frag:V_,meshtoon_vert:H_,meshtoon_frag:W_,points_vert:X_,points_frag:q_,shadow_vert:Y_,shadow_frag:K_,sprite_vert:Z_,sprite_frag:J_},It={common:{diffuse:{value:new Qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new se}},envmap:{envMap:{value:null},envMapRotation:{value:new se},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new se},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0},uvTransform:{value:new se}},sprite:{diffuse:{value:new Qt(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}}},On={basic:{uniforms:Li([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:Li([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Qt(0)},envMapIntensity:{value:1}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:Li([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Qt(0)},specular:{value:new Qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:Li([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new Qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:Li([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new Qt(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:Li([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:Li([It.points,It.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:Li([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:Li([It.common,It.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:Li([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:Li([It.sprite,It.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new se}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distance:{uniforms:Li([It.common,It.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:de.distance_vert,fragmentShader:de.distance_frag},shadow:{uniforms:Li([It.lights,It.fog,{color:{value:new Qt(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};On.physical={uniforms:Li([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new se},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new se},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new se},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new se},sheen:{value:0},sheenColor:{value:new Qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new se},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new se},attenuationDistance:{value:0},attenuationColor:{value:new Qt(0)},specularColor:{value:new Qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new se},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new se}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};var jc={r:0,b:0,g:0},$_=new Le,d0=new se;d0.set(-1,0,0,0,1,0,0,0,1);function j_(n,t,e,i,s,r){let o=new Qt(0),a=s===!0?0:1,l,c,h=null,u=0,f=null;function p(_){let v=_.isScene===!0?_.background:null;if(v&&v.isTexture){let M=_.backgroundBlurriness>0;v=t.get(v,M)}return v}function g(_){let v=!1,M=p(_);M===null?d(o,a):M&&M.isColor&&(d(M,1),v=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(_,v){let M=p(v);M&&M.isCubeTexture?(c===void 0&&(c=new Ii(new ws(1,1,1),new Zi({name:"BackgroundCubeMaterial",uniforms:nr(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:Hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,A,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4($_.makeRotationFromEuler(v.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(d0),c.material.toneMapped=be.getTransfer(M.colorSpace)!==Ie,(h!==M||u!==M.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=M,u=M.version,f=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Ii(new ti(2,2),new Zi({name:"BackgroundMaterial",uniforms:nr(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:Rs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=be.getTransfer(M.colorSpace)!==Ie,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||u!==M.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=M,u=M.version,f=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function d(_,v){_.getRGB(jc,nf(n)),e.buffers.color.setClear(jc.r,jc.g,jc.b,v,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,v=1){o.set(_),a=v,d(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,d(o,a)},render:g,addToRenderList:x,dispose:m}}function Q_(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(D,z,q,R,I){let H=!1,G=u(D,R,q,z);r!==G&&(r=G,c(r.object)),H=p(D,R,q,I),H&&g(D,R,q,I),I!==null&&t.update(I,n.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,M(D,z,q,R),I!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function l(){return n.createVertexArray()}function c(D){return n.bindVertexArray(D)}function h(D){return n.deleteVertexArray(D)}function u(D,z,q,R){let I=R.wireframe===!0,H=i[z.id];H===void 0&&(H={},i[z.id]=H);let G=D.isInstancedMesh===!0?D.id:0,it=H[G];it===void 0&&(it={},H[G]=it);let W=it[q.id];W===void 0&&(W={},it[q.id]=W);let tt=W[I];return tt===void 0&&(tt=f(l()),W[I]=tt),tt}function f(D){let z=[],q=[],R=[];for(let I=0;I<e;I++)z[I]=0,q[I]=0,R[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:q,attributeDivisors:R,object:D,attributes:{},index:null}}function p(D,z,q,R){let I=r.attributes,H=z.attributes,G=0,it=q.getAttributes();for(let W in it)if(it[W].location>=0){let rt=I[W],Ct=H[W];if(Ct===void 0&&(W==="instanceMatrix"&&D.instanceMatrix&&(Ct=D.instanceMatrix),W==="instanceColor"&&D.instanceColor&&(Ct=D.instanceColor)),rt===void 0||rt.attribute!==Ct||Ct&&rt.data!==Ct.data)return!0;G++}return r.attributesNum!==G||r.index!==R}function g(D,z,q,R){let I={},H=z.attributes,G=0,it=q.getAttributes();for(let W in it)if(it[W].location>=0){let rt=H[W];rt===void 0&&(W==="instanceMatrix"&&D.instanceMatrix&&(rt=D.instanceMatrix),W==="instanceColor"&&D.instanceColor&&(rt=D.instanceColor));let Ct={};Ct.attribute=rt,rt&&rt.data&&(Ct.data=rt.data),I[W]=Ct,G++}r.attributes=I,r.attributesNum=G,r.index=R}function x(){let D=r.newAttributes;for(let z=0,q=D.length;z<q;z++)D[z]=0}function d(D){m(D,0)}function m(D,z){let q=r.newAttributes,R=r.enabledAttributes,I=r.attributeDivisors;q[D]=1,R[D]===0&&(n.enableVertexAttribArray(D),R[D]=1),I[D]!==z&&(n.vertexAttribDivisor(D,z),I[D]=z)}function _(){let D=r.newAttributes,z=r.enabledAttributes;for(let q=0,R=z.length;q<R;q++)z[q]!==D[q]&&(n.disableVertexAttribArray(q),z[q]=0)}function v(D,z,q,R,I,H,G){G===!0?n.vertexAttribIPointer(D,z,q,I,H):n.vertexAttribPointer(D,z,q,R,I,H)}function M(D,z,q,R){x();let I=R.attributes,H=q.getAttributes(),G=z.defaultAttributeValues;for(let it in H){let W=H[it];if(W.location>=0){let tt=I[it];if(tt===void 0&&(it==="instanceMatrix"&&D.instanceMatrix&&(tt=D.instanceMatrix),it==="instanceColor"&&D.instanceColor&&(tt=D.instanceColor)),tt!==void 0){let rt=tt.normalized,Ct=tt.itemSize,Xt=t.get(tt);if(Xt===void 0)continue;let T=Xt.buffer,k=Xt.type,V=Xt.bytesPerElement,Z=k===n.INT||k===n.UNSIGNED_INT||tt.gpuType===dc;if(tt.isInterleavedBufferAttribute){let J=tt.data,ht=J.isInterleavedBuffer===!0?J.stride:J.itemSize,Ot=tt.offset;if(J.isInstancedInterleavedBuffer||J.isInstancedBufferAttribute){for(let Bt=0;Bt<W.locationSize;Bt++)m(W.location+Bt,J.meshPerAttribute);D.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Bt=0;Bt<W.locationSize;Bt++)d(W.location+Bt);n.bindBuffer(n.ARRAY_BUFFER,T);for(let Bt=0;Bt<W.locationSize;Bt++)v(W.location+Bt,Ct/W.locationSize,k,rt,ht*V,(Ot+Ct/W.locationSize*Bt)*V,Z)}else{if(tt.isInstancedBufferAttribute){for(let J=0;J<W.locationSize;J++)m(W.location+J,tt.meshPerAttribute);D.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let J=0;J<W.locationSize;J++)d(W.location+J);n.bindBuffer(n.ARRAY_BUFFER,T);for(let J=0;J<W.locationSize;J++)v(W.location+J,Ct/W.locationSize,k,rt,Ct*V,Ct/W.locationSize*J*V,Z)}}else if(G!==void 0){let rt=G[it];if(rt!==void 0)switch(rt.length){case 2:n.vertexAttrib2fv(W.location,rt);break;case 3:n.vertexAttrib3fv(W.location,rt);break;case 4:n.vertexAttrib4fv(W.location,rt);break;default:n.vertexAttrib1fv(W.location,rt)}}}}_()}function E(){L();for(let D in i){let z=i[D];for(let q in z){let R=z[q];for(let I in R){let H=R[I];for(let G in H)h(H[G].object),delete H[G];delete R[I]}}delete i[D]}}function A(D){if(i[D.id]===void 0)return;let z=i[D.id];for(let q in z){let R=z[q];for(let I in R){let H=R[I];for(let G in H)h(H[G].object),delete H[G];delete R[I]}}delete i[D.id]}function y(D){for(let z in i){let q=i[z];for(let R in q){let I=q[R];if(I[D.id]===void 0)continue;let H=I[D.id];for(let G in H)h(H[G].object),delete H[G];delete I[D.id]}}}function b(D){for(let z in i){let q=i[z],R=D.isInstancedMesh===!0?D.id:0,I=q[R];if(I!==void 0){for(let H in I){let G=I[H];for(let it in G)h(G[it].object),delete G[it];delete I[H]}delete q[R],Object.keys(q).length===0&&delete i[z]}}}function L(){C(),o=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:C,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfObject:b,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:d,disableUnusedAttributes:_}}function ty(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let p=0;p<h;p++)f+=c[p];e.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function ey(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(y){return!(y!==Tn&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let b=y===wn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==Ji&&y!==cn&&!b&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&($t("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&$t("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&$t("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),d=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),A=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:d,maxAttributes:m,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:M,maxSamples:E,samples:A}}function iy(n){let t=this,e=null,i=0,s=!1,r=!1,o=new vn,a=new se,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||i!==0||s;return s=f,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){let g=u.clippingPlanes,x=u.clipIntersection,d=u.clipShadows,m=n.get(u);if(!s||g===null||g.length===0||r&&!d)r?h(null):c();else{let _=r?0:i,v=_*4,M=m.clippingState||null;l.value=M,M=h(g,f,v,p);for(let E=0;E!==v;++E)M[E]=e[E];m.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,p,g){let x=u!==null?u.length:0,d=null;if(x!==0){if(d=l.value,g!==!0||d===null){let m=p+x*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(d===null||d.length<m)&&(d=new Float32Array(m));for(let v=0,M=p;v!==x;++v,M+=4)o.copy(u[v]).applyMatrix4(_,a),o.normal.toArray(d,M),d[M+3]=o.constant}l.value=d,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,d}}var Pa=class extends Pi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ea(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ws(5,5,5),r=new Zi({name:"CubemapFromEquirect",uniforms:nr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Hi,blending:js});r.uniforms.tEquirect.value=e;let o=new Ii(s,r),a=e.minFilter;return e.minFilter===is&&(e.minFilter=Gi),new $r(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Xp=256,ny=3,sy=20,p0=256,m0=16,ry=3,oy=new O,ay=new Qt,th=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new $r(1,10,null),this._boxMesh=new Ii(new ws(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=oy}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(ay));let d=new $r(i,s,h);return d.position.copy(a),d.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=g,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Xp,ju(t))}_fromTexture(t,e){t.mapping===er||t.mapping===to?this._setSize(t.image.length===0?Xp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=qp(t,!1,!1),i=Math.log2(t)-ny;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=qp(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===er||t.mapping===to?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kp()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Yp()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ly(),this._integrationMaterial=cy());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/m0);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-ry)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(p0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=hy());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function qp(n,t,e){return new Pa(n,{minFilter:is,generateMipmaps:t,type:wn,colorSpace:Go,depthBuffer:e})}function Ia(n,t,e){return new Zi({name:n,uniforms:t,vertexShader:de.cube_vert,fragmentShader:e,side:Hi,blending:js,depthTest:!1,depthWrite:!1})}function ly(){return Ia("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${p0}u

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
	`)}function cy(){return Ia("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:m0}},`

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
	`)}function hy(){return Ia("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${sy}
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
	`)}function Yp(){return Ia("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Kp(){return Ia("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function uy(n){let t=new WeakMap,e=new WeakMap,i=null;function s(f,p=!1){return f==null?null:p?o(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===cc||p===hc)if(t.has(f)){let g=t.get(f).texture;return a(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let x=new Pa(g.height);return x.fromEquirectangularTexture(n,f),t.set(f,x),f.addEventListener("dispose",c),a(x.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,g=p===cc||p===hc,x=p===er||p===to;if(g||x){let d=e.get(f),m=d!==void 0?d.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return i===null&&(i=new th(n)),d=g?i.fromEquirectangular(f,d):i.fromCubemap(f,d),d.texture.pmremVersion=f.pmremVersion,e.set(f,d),d.texture;if(d!==void 0)return d.texture;{let _=f.image;return g&&_&&_.height>0||x&&_&&l(_)?(i===null&&(i=new th(n)),d=g?i.fromEquirectangular(f):i.fromCubemap(f),d.texture.pmremVersion=f.pmremVersion,e.set(f,d),f.addEventListener("dispose",h),d.texture):null}}}return f}function a(f,p){return p===cc?f.mapping=er:p===hc&&(f.mapping=to),f}function l(f){let p=0,g=6;for(let x=0;x<g;x++)f[x]!==void 0&&p++;return p===g}function c(f){let p=f.target;p.removeEventListener("dispose",c);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function h(f){let p=f.target;p.removeEventListener("dispose",h);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function fy(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Uo("WebGLRenderer: "+i+" extension not supported."),s}}}function dy(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let d in g.attributes)t.remove(g.attributes[d]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let x=r.get(g);x&&(t.remove(x),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(g){let x=g.attributes;for(let d in x)t.update(x[d],n.ARRAY_BUFFER)}function u(g){let x=g.index,d=g.attributes.position,m=0;if(d===void 0)return;let _=x!==null?x.array.length:d.array.length/3-1,v=d.count>=65535?Ko:Yo,M=new v(Math.ceil(_/3)*6,1),E=M.array;if(x!==null){let y=x.array;m=x.version;for(let b=0,L=0;b<_;b+=3){let C=y[b+0],D=y[b+1],z=y[b+2];E[L++]=C,E[L++]=D,E[L++]=D,E[L++]=z,E[L++]=z,E[L++]=C}}else{m=d.version;for(let y=0,b=0;y<_;y+=3){let L=y+0,C=y+1,D=y+2;E[b++]=L,E[b++]=C,E[b++]=C,E[b++]=D,E[b++]=D,E[b++]=L}}M.version=m;let A=r.get(g);A&&t.remove(A),r.set(g,M)}function f(g){let x=r.get(g);if(x){let d=g.index;d!==null&&x.version<d.version&&u(g)}else u(g);return r.get(g)}function p(){for(let g in s){let x=s[g].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:p}}function py(n,t,e){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){n.drawElements(i,f,r,u*o),e.update(f,i,1)}function c(u,f,p){p!==0&&(n.drawElementsInstanced(i,f,r,u*o,p),e.update(f,i,p))}function h(u,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,p);let x=0;for(let d=0;d<p;d++)x+=f[d];e.update(x,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function my(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:te("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function gy(n,t,e){let i=new WeakMap,s=new ze;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let L=function(){y.dispose(),i.delete(a),a.removeEventListener("dispose",L)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],v=0;p===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let M=a.attributes.position.count*v,E=1;M>t.maxTextureSize&&(E=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let A=new Float32Array(M*E*4*u),y=new Wo(A,M,E,u);y.type=cn,y.needsUpdate=!0;let b=v*4;for(let C=0;C<u;C++){let D=d[C],z=m[C],q=_[C],R=M*E*4*C;for(let I=0;I<D.count;I++){let H=I*b;p===!0&&(s.fromBufferAttribute(D,I),A[R+H+0]=s.x,A[R+H+1]=s.y,A[R+H+2]=s.z,A[R+H+3]=0),g===!0&&(s.fromBufferAttribute(z,I),A[R+H+4]=s.x,A[R+H+5]=s.y,A[R+H+6]=s.z,A[R+H+7]=0),x===!0&&(s.fromBufferAttribute(q,I),A[R+H+8]=s.x,A[R+H+9]=s.y,A[R+H+10]=s.z,A[R+H+11]=q.itemSize===4?s.w:1)}}f={count:u,texture:y,size:new pt(M,E)},i.set(a,f),a.addEventListener("dispose",L)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function xy(n,t,e,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var _y={[Lu]:"LINEAR_TONE_MAPPING",[Du]:"REINHARD_TONE_MAPPING",[Nu]:"CINEON_TONE_MAPPING",[Uu]:"ACES_FILMIC_TONE_MAPPING",[Ou]:"AGX_TONE_MAPPING",[Bu]:"NEUTRAL_TONE_MAPPING",[Fu]:"CUSTOM_TONE_MAPPING"};function yy(n,t,e,i,s,r){let o=new Pi(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Ke;h.setAttribute("position",new xe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new xe([0,2,0,0,2,0],2));let u=new Kl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ii(h,u),p=new bn(-1,1,1,-1,0,1),g=null,x=null,d=!1,m,_=null,v=[],M=!1;this.setSize=function(E,A){o.setSize(E,A),a!==null&&a.setSize(E,A),l!==null&&l.setSize(E,A);for(let y=0;y<v.length;y++){let b=v[y];b.setSize&&b.setSize(E,A)}},this.setEffects=function(E){v=E,M=v.length>0&&v[0].isRenderPass===!0;let A=o.width,y=o.height;v.length>0&&a===null&&(a=new Pi(A,y,{type:wn,depthBuffer:!1,stencilBuffer:!1}),l=new Pi(A,y,{type:wn,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&v.some(L=>L.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&c===null&&(c=new Qn(A,y),r===!0&&(c.format=ns,c.type=ir)),o.dispose(),o.depthTexture=b?c:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let L=0;L<v.length;L++){let C=v[L];C.setSize&&C.setSize(A,y),b&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(E,A){if(d||E.toneMapping===Un&&v.length===0)return!1;if(_=A,A!==null){let y=A.width,b=A.height;(o.width!==y||o.height!==b)&&this.setSize(y,b)}return M===!1&&E.setRenderTarget(o),m=E.toneMapping,E.toneMapping=Un,!0},this.hasRenderPass=function(){return M},this.end=function(E,A){E.toneMapping=m,d=!0;let y=o,b=a;for(let L=0;L<v.length;L++){let C=v[L];C.enabled!==!1&&(C.render(E,b,y,A),C.needsSwap!==!1&&(y=b,b=b===a?l:a))}if(g!==E.outputColorSpace||x!==E.toneMapping){g=E.outputColorSpace,x=E.toneMapping,u.defines={},be.getTransfer(g)===Ie&&(u.defines.SRGB_TRANSFER="");let L=_y[x];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=y.texture,E.setRenderTarget(_),E.render(f,p),_=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var g0=new Ci,x0=new Qn(1,1),_0=new na(1),y0=new Wo,v0=new Fl,M0=new ea,Zp=[],Jp=[],$p=new Float32Array(16),jp=new Float32Array(9),Qp=new Float32Array(4);function no(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Zp[s];if(r===void 0&&(r=new Float32Array(s),Zp[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function ui(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function fi(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function ih(n,t){let e=Jp[t];e===void 0&&(e=new Int32Array(t),Jp[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function vy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function My(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ui(e,t))return;n.uniform2fv(this.addr,t),fi(e,t)}}function by(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ui(e,t))return;n.uniform3fv(this.addr,t),fi(e,t)}}function Sy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ui(e,t))return;n.uniform4fv(this.addr,t),fi(e,t)}}function wy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ui(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),fi(e,t)}else{if(ui(e,i))return;Qp.set(i),n.uniformMatrix2fv(this.addr,!1,Qp),fi(e,i)}}function Ty(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ui(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),fi(e,t)}else{if(ui(e,i))return;jp.set(i),n.uniformMatrix3fv(this.addr,!1,jp),fi(e,i)}}function Ay(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ui(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),fi(e,t)}else{if(ui(e,i))return;$p.set(i),n.uniformMatrix4fv(this.addr,!1,$p),fi(e,i)}}function Ey(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Ry(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ui(e,t))return;n.uniform2iv(this.addr,t),fi(e,t)}}function Cy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ui(e,t))return;n.uniform3iv(this.addr,t),fi(e,t)}}function Py(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ui(e,t))return;n.uniform4iv(this.addr,t),fi(e,t)}}function Iy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Ly(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ui(e,t))return;n.uniform2uiv(this.addr,t),fi(e,t)}}function Dy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ui(e,t))return;n.uniform3uiv(this.addr,t),fi(e,t)}}function Ny(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ui(e,t))return;n.uniform4uiv(this.addr,t),fi(e,t)}}function nh(n){return n.version===0&&(n.compareFunction=Ku,n.needsUpdate=!0),n}function Uy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=nh(x0):r=g0,e.setTexture2D(t||r,s)}function Fy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||v0,s)}function Oy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=nh(_0):r=M0,e.setTextureCube(t||r,s)}function By(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||y0,s)}function ky(n){switch(n){case 5126:return vy;case 35664:return My;case 35665:return by;case 35666:return Sy;case 35674:return wy;case 35675:return Ty;case 35676:return Ay;case 5124:case 35670:return Ey;case 35667:case 35671:return Ry;case 35668:case 35672:return Cy;case 35669:case 35673:return Py;case 5125:return Iy;case 36294:return Ly;case 36295:return Dy;case 36296:return Ny;case 35678:case 36198:case 36298:case 36306:case 35682:return Uy;case 35679:case 36299:case 36307:return Fy;case 35680:case 36300:case 36308:case 36293:return Oy;case 36289:case 36303:case 36311:case 36292:return By}}function zy(n,t){n.uniform1fv(this.addr,t)}function Gy(n,t){let e=no(t,this.size,2);n.uniform2fv(this.addr,e)}function Vy(n,t){let e=no(t,this.size,3);n.uniform3fv(this.addr,e)}function Hy(n,t){let e=no(t,this.size,4);n.uniform4fv(this.addr,e)}function Wy(n,t){let e=no(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Xy(n,t){let e=no(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function qy(n,t){let e=no(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Yy(n,t){n.uniform1iv(this.addr,t)}function Ky(n,t){n.uniform2iv(this.addr,t)}function Zy(n,t){n.uniform3iv(this.addr,t)}function Jy(n,t){n.uniform4iv(this.addr,t)}function $y(n,t){n.uniform1uiv(this.addr,t)}function jy(n,t){n.uniform2uiv(this.addr,t)}function Qy(n,t){n.uniform3uiv(this.addr,t)}function tv(n,t){n.uniform4uiv(this.addr,t)}function ev(n,t,e){let i=this.cache,s=t.length,r=ih(e,s);ui(i,r)||(n.uniform1iv(this.addr,r),fi(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=nh(x0):o=g0;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function iv(n,t,e){let i=this.cache,s=t.length,r=ih(e,s);ui(i,r)||(n.uniform1iv(this.addr,r),fi(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||v0,r[o])}function nv(n,t,e){let i=this.cache,s=t.length,r=ih(e,s);ui(i,r)||(n.uniform1iv(this.addr,r),fi(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=nh(_0):o=M0;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function sv(n,t,e){let i=this.cache,s=t.length,r=ih(e,s);ui(i,r)||(n.uniform1iv(this.addr,r),fi(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||y0,r[o])}function rv(n){switch(n){case 5126:return zy;case 35664:return Gy;case 35665:return Vy;case 35666:return Hy;case 35674:return Wy;case 35675:return Xy;case 35676:return qy;case 5124:case 35670:return Yy;case 35667:case 35671:return Ky;case 35668:case 35672:return Zy;case 35669:case 35673:return Jy;case 5125:return $y;case 36294:return jy;case 36295:return Qy;case 36296:return tv;case 35678:case 36198:case 36298:case 36306:case 35682:return ev;case 35679:case 36299:case 36307:return iv;case 35680:case 36300:case 36308:case 36293:return nv;case 36289:case 36303:case 36311:case 36292:return sv}}var cf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=ky(e.type)}},hf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=rv(e.type)}},uf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},af=/(\w+)(\])?(\[|\.)?/g;function t0(n,t){n.seq.push(t),n.map[t.id]=t}function ov(n,t,e){let i=n.name,s=i.length;for(af.lastIndex=0;;){let r=af.exec(i),o=af.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){t0(e,c===void 0?new cf(a,n,t):new hf(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new uf(a),t0(e,u)),e=u}}}var io=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);ov(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function e0(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var av=37297,lv=0;function cv(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var i0=new se;function hv(n){be._getMatrix(i0,be.workingColorSpace,n);let t=`mat3( ${i0.elements.map(e=>e.toFixed(4))} )`;switch(be.getTransfer(n)){case Vo:return[t,"LinearTransferOETF"];case Ie:return[t,"sRGBTransferOETF"];default:return $t("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function n0(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+cv(n.getShaderSource(t),a)}else return r}function uv(n,t){let e=hv(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var fv={[Lu]:"Linear",[Du]:"Reinhard",[Nu]:"Cineon",[Uu]:"ACESFilmic",[Ou]:"AgX",[Bu]:"Neutral",[Fu]:"Custom"};function dv(n,t){let e=fv[t];return e===void 0?($t("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Qc=new O;function pv(){be.getLuminanceCoefficients(Qc);let n=Qc.x.toFixed(4),t=Qc.y.toFixed(4),e=Qc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ca).join(`
`)}function gv(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function xv(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Ca(n){return n!==""}function s0(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function r0(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var _v=/^[ \t]*#include +<([\w\d./]+)>/gm;function ff(n){return n.replace(_v,yv)}function yv(n,t){let e=de[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ff(e)}var vv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function o0(n){return n.replace(vv,Mv)}function Mv(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function a0(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var bv={[va]:"SHADOWMAP_TYPE_PCF",[jr]:"SHADOWMAP_TYPE_VSM"};function Sv(n){return bv[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var wv={[to]:"ENVMAP_MODE_REFRACTION"};function Tv(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":wv[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Av={[lc]:"ENVMAP_BLENDING_MULTIPLY",[bp]:"ENVMAP_BLENDING_MIX",[Sp]:"ENVMAP_BLENDING_ADD"};function Ev(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Av[n.combine]||"ENVMAP_BLENDING_NONE"}function Rv(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Sv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Tv(e),u=Ev(e),f=mv(e),p=gv(r),g=s.createProgram(),x,d,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ca).join(`
`),x.length>0&&(x+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ca).join(`
`),d.length>0&&(d+=`
`)):(x=[a0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ca).join(`
`),d=[a0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Un?"#define TONE_MAPPING":"",e.toneMapping!==Un?de.tonemapping_pars_fragment:"",e.toneMapping!==Un?dv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,uv("linearToOutputTexel",e.outputColorSpace),pv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ca).join(`
`)),o=ff(o),o=s0(o,e),o=r0(o,e),a=ff(a),a=s0(a,e),a=r0(a,e),o=o0(o),a=o0(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,d=["#define varying in",e.glslVersion===Ju?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ju?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let _=m+x+o,v=m+d+a,M=e0(s,s.VERTEX_SHADER,_),E=e0(s,s.FRAGMENT_SHADER,v);s.attachShader(g,M),s.attachShader(g,E),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function A(C){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(g)||"",z=s.getShaderInfoLog(M)||"",q=s.getShaderInfoLog(E)||"",R=D.trim(),I=z.trim(),H=q.trim(),G=!0,it=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,M,E);else{let W=n0(s,M,"vertex"),tt=n0(s,E,"fragment");te("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+R+`
`+W+`
`+tt)}else R!==""?$t("WebGLProgram: Program Info Log:",R):(I===""||H==="")&&(it=!1);it&&(C.diagnostics={runnable:G,programLog:R,vertexShader:{log:I,prefix:x},fragmentShader:{log:H,prefix:d}})}s.deleteShader(M),s.deleteShader(E),y=new io(s,g),b=xv(s,g)}let y;this.getUniforms=function(){return y===void 0&&A(this),y};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(g,av)),L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=lv++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=E,this}var Cv=0,df=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new pf(t),e.set(t,i)),i}},pf=class{constructor(t){this.id=Cv++,this.code=t,this.usedTimes=0}};function Pv(n){return n===Cs||n===Aa||n===Ea}function Iv(n,t,e,i,s,r){let o=new Xo,a=new df,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(y){return l.add(y),y===0?"uv":`uv${y}`}function g(y,b,L,C,D,z){let q=C.fog,R=D.geometry,I=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?C.environment:null,H=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,G=t.get(y.envMap||I,H),it=f[y.type],W=i.precision;y.precision!==null&&(W=i.getMaxPrecision(y.precision),W!==y.precision&&$t("WebGLProgram.getParameters:",y.precision,"not supported, using",W,"instead."));let tt=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,rt=tt!==void 0?tt.length:0,Ct=0;R.morphAttributes.position!==void 0&&(Ct=1),R.morphAttributes.normal!==void 0&&(Ct=2),R.morphAttributes.color!==void 0&&(Ct=3);let Xt,T,k,V;if(it){let Pt=On[it];Xt=Pt.vertexShader,T=Pt.fragmentShader}else{Xt=y.vertexShader,T=y.fragmentShader;let Pt=a.getVertexShaderStage(y),De=a.getFragmentShaderStage(y);a.update(y,Pt,De),k=Pt.id,V=De.id}let Z=n.getRenderTarget(),J=n.state.buffers.depth.getReversed(),ht=D.isInstancedMesh===!0,Ot=D.isBatchedMesh===!0,Bt=!!y.map,Ut=!!y.matcap,Yt=!!G,lt=Yt&&G.isPMREMTexture===!0,gt=!!y.aoMap,xt=!!y.lightMap,Nt=!!y.bumpMap&&y.wireframe===!1,wt=!!y.normalMap,oe=!!y.displacementMap,Wt=!!y.emissiveMap,_e=!!y.metalnessMap,ye=!!y.roughnessMap,Re=y.anisotropy>0,B=y.clearcoat>0,ni=y.diffuseRoughness>0,me=y.dispersion>0,Ue=y.retroreflectivity>0,Tt=y.iridescence>0,Qe=y.sheen>0,Jt=y.transmission>0,ie=Re&&!!y.anisotropyMap,P=B&&!!y.clearcoatMap,S=B&&!!y.clearcoatNormalMap,Y=B&&!!y.clearcoatRoughnessMap,ut=ni&&!!y.diffuseRoughnessMap,ct=Tt&&!!y.iridescenceMap,yt=Tt&&!!y.iridescenceThicknessMap,At=Qe&&!!y.sheenColorMap,et=Qe&&!!y.sheenRoughnessMap,nt=!!y.specularMap,Mt=!!y.specularColorMap,U=!!y.specularIntensityMap,st=Jt&&!!y.transmissionMap,j=Jt&&!!y.thicknessMap,bt=!!y.gradientMap,dt=!!y.alphaMap,vt=y.alphaTest>0,qt=!!y.alphaHash,fe=!!y.extensions,ft=Un;y.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(ft=n.toneMapping);let Zt=lt?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,ue={shaderID:it,shaderType:y.type,shaderName:y.name,vertexShader:Xt,fragmentShader:T,defines:y.defines,customVertexShaderID:k,customFragmentShaderID:V,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:W,batching:Ot,batchingColor:Ot&&D._colorsTexture!==null,instancing:ht,instancingColor:ht&&D.instanceColor!==null,instancingMorph:ht&&D.morphTexture!==null,outputColorSpace:Z===null?n.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:be.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Bt,matcap:Ut,envMap:Yt,envMapMode:Yt&&G.mapping,envMapPMREM:lt,envMapMaxLod:lt?Zt.length-1:null,envMapSize:lt?Zt[0].width:null,aoMap:gt,lightMap:xt,bumpMap:Nt,normalMap:wt,displacementMap:oe,emissiveMap:Wt,normalMapObjectSpace:wt&&y.normalMapType===Tp,normalMapTangentSpace:wt&&y.normalMapType===Jc,packedNormalMap:wt&&y.normalMapType===Jc&&Pv(y.normalMap.format),metalnessMap:_e,roughnessMap:ye,anisotropy:Re,anisotropyMap:ie,clearcoat:B,clearcoatMap:P,clearcoatNormalMap:S,clearcoatRoughnessMap:Y,diffuseRoughness:ni,diffuseRoughnessMap:ut,dispersion:me,retroreflection:Ue,iridescence:Tt,iridescenceMap:ct,iridescenceThicknessMap:yt,sheen:Qe,sheenColorMap:At,sheenRoughnessMap:et,specularMap:nt,specularColorMap:Mt,specularIntensityMap:U,transmission:Jt,transmissionMap:st,thicknessMap:j,gradientMap:bt,opaque:y.transparent===!1&&y.blending===Qr&&y.alphaToCoverage===!1,alphaMap:dt,alphaTest:vt,alphaHash:qt,combine:y.combine,mapUv:Bt&&p(y.map.channel),aoMapUv:gt&&p(y.aoMap.channel),lightMapUv:xt&&p(y.lightMap.channel),bumpMapUv:Nt&&p(y.bumpMap.channel),normalMapUv:wt&&p(y.normalMap.channel),displacementMapUv:oe&&p(y.displacementMap.channel),emissiveMapUv:Wt&&p(y.emissiveMap.channel),metalnessMapUv:_e&&p(y.metalnessMap.channel),roughnessMapUv:ye&&p(y.roughnessMap.channel),anisotropyMapUv:ie&&p(y.anisotropyMap.channel),clearcoatMapUv:P&&p(y.clearcoatMap.channel),clearcoatNormalMapUv:S&&p(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&p(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ut&&p(y.diffuseRoughnessMap.channel),iridescenceMapUv:ct&&p(y.iridescenceMap.channel),iridescenceThicknessMapUv:yt&&p(y.iridescenceThicknessMap.channel),sheenColorMapUv:At&&p(y.sheenColorMap.channel),sheenRoughnessMapUv:et&&p(y.sheenRoughnessMap.channel),specularMapUv:nt&&p(y.specularMap.channel),specularColorMapUv:Mt&&p(y.specularColorMap.channel),specularIntensityMapUv:U&&p(y.specularIntensityMap.channel),transmissionMapUv:st&&p(y.transmissionMap.channel),thicknessMapUv:j&&p(y.thicknessMap.channel),alphaMapUv:dt&&p(y.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(wt||Re),vertexNormals:!!R.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!R.attributes.uv&&(Bt||dt),fog:!!q,useFog:y.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||R.attributes.normal===void 0&&wt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:J,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:Ct,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:z.filter(Pt=>Pt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:ft,decodeVideoTexture:Bt&&y.map.isVideoTexture===!0&&be.getTransfer(y.map.colorSpace)===Ie,decodeVideoTextureEmissive:Wt&&y.emissiveMap.isVideoTexture===!0&&be.getTransfer(y.emissiveMap.colorSpace)===Ie,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Wi,flipSided:y.side===Hi,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:fe&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(fe&&y.extensions.multiDraw===!0||Ot)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ue.vertexUv1s=l.has(1),ue.vertexUv2s=l.has(2),ue.vertexUv3s=l.has(3),l.clear(),ue}function x(y){let b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(let L in y.defines)b.push(L),b.push(y.defines[L]);return y.isRawShaderMaterial===!1&&(d(b,y),m(b,y),b.push(n.outputColorSpace)),b.push(y.customProgramCacheKey),b.join()}function d(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapPMREM),y.push(b.envMapMaxLod),y.push(b.envMapSize),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.diffuseRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.numSunLights),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numSunLightShadows),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbes),y.push(b.numLightProbeGrids),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function m(y,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function _(y){let b=f[y.type],L;if(b){let C=On[b];L=Vp.clone(C.uniforms)}else L=y.uniforms;return L}function v(y,b){let L=h.get(b);return L!==void 0?++L.usedTimes:(L=new Rv(n,b,y,s),c.push(L),h.set(b,L)),L}function M(y){if(--y.usedTimes===0){let b=c.indexOf(y);c[b]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function E(y){a.remove(y)}function A(){a.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:_,acquireProgram:v,releaseProgram:M,releaseShaderCache:E,programs:c,dispose:A}}function Lv(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Dv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function l0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function c0(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function a(f,p,g,x,d,m){let _=n[t];return _===void 0?(_={id:f.id,object:f,geometry:p,material:g,materialVariant:o(f),groupOrder:x,renderOrder:f.renderOrder,z:d,group:m},n[t]=_):(_.id=f.id,_.object=f,_.geometry=p,_.material=g,_.materialVariant=o(f),_.groupOrder=x,_.renderOrder=f.renderOrder,_.z=d,_.group=m),t++,_}function l(f,p,g,x,d,m,_){_.reversedDepth===!0&&(d=-d);let v=a(f,p,g,x,d,m);g.transmission>0?i.push(v):g.transparent===!0?s.push(v):e.push(v)}function c(f,p,g,x,d,m){let _=a(f,p,g,x,d,m);g.transmission>0?i.unshift(_):g.transparent===!0?s.unshift(_):e.unshift(_)}function h(f,p){e.length>1&&e.sort(f||Dv),i.length>1&&i.sort(p||l0),s.length>1&&s.sort(p||l0)}function u(){for(let f=t,p=n.length;f<p;f++){let g=n[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Nv(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new c0,n.set(i,[o])):s>=r.length?(o=new c0,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Uv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new O,color:new Qt};break;case"SpotLight":e={position:new O,direction:new O,color:new Qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Qt,groundColor:new Qt};break;case"RectAreaLight":e={color:new Qt,position:new O,halfWidth:new O,halfHeight:new O};break}return n[t.id]=e,e}}}function Fv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Ov=0;function Bv(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function kv(n){let t=new Uv,e=Fv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new O);let s=new O,r=new Le,o=new Le;function a(c){let h=0,u=0,f=0;for(let z=0;z<9;z++)i.probe[z].set(0,0,0);let p=0,g=0,x=0,d=0,m=0,_=0,v=0,M=0,E=0,A=0,y=0,b=0,L=0,C=0;c.sort(Bv);for(let z=0,q=c.length;z<q;z++){let R=c[z],I=R.color,H=R.intensity,G=R.distance,it=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Cs?it=R.shadow.map.texture:it=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=I.r*H,u+=I.g*H,f+=I.b*H;else if(R.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(R.sh.coefficients[W],H);C++}else if(R.isSunLight){let W=t.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let tt=R.shadow,rt=e.get(R);rt.shadowIntensity=tt.intensity,rt.shadowBias=tt.bias,rt.shadowNormalBias=tt.normalBias,rt.shadowRadius=tt.radius,rt.shadowMapSize.copy(tt.mapSize).multiply(tt.getFrameExtents()),i.sunShadow[g]=rt,i.sunShadowMap[g]=it;let Ct=tt.getViewportCount();for(let Xt=0;Xt<Ct;Xt++)i.sunShadowMatrix[x+Xt]=tt.getMatrix(Xt),i.sunShadowCascade[x+Xt]=tt._cascadeData[Xt];x+=Ct,g++}i.sun[p]=W,p++}else if(R.isDirectionalLight){let W=t.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let tt=R.shadow,rt=e.get(R);rt.shadowIntensity=tt.intensity,rt.shadowBias=tt.bias,rt.shadowNormalBias=tt.normalBias,rt.shadowRadius=tt.radius,rt.shadowMapSize=tt.mapSize,i.directionalShadow[d]=rt,i.directionalShadowMap[d]=it,i.directionalShadowMatrix[d]=R.shadow.matrix,E++}i.directional[d]=W,d++}else if(R.isSpotLight){let W=t.get(R);W.position.setFromMatrixPosition(R.matrixWorld),W.color.copy(I).multiplyScalar(H),W.distance=G,W.coneCos=Math.cos(R.angle),W.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),W.decay=R.decay,i.spot[_]=W;let tt=R.shadow;if(R.map&&(i.spotLightMap[b]=R.map,b++,tt.updateMatrices(R),R.castShadow&&L++),i.spotLightMatrix[_]=tt.matrix,R.castShadow){let rt=e.get(R);rt.shadowIntensity=tt.intensity,rt.shadowBias=tt.bias,rt.shadowNormalBias=tt.normalBias,rt.shadowRadius=tt.radius,rt.shadowMapSize=tt.mapSize,i.spotShadow[_]=rt,i.spotShadowMap[_]=it,y++}_++}else if(R.isRectAreaLight){let W=t.get(R);W.color.copy(I).multiplyScalar(H),W.halfWidth.set(R.width*.5,0,0),W.halfHeight.set(0,R.height*.5,0),i.rectArea[v]=W,v++}else if(R.isPointLight){let W=t.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),W.distance=R.distance,W.decay=R.decay,R.castShadow){let tt=R.shadow,rt=e.get(R);rt.shadowIntensity=tt.intensity,rt.shadowBias=tt.bias,rt.shadowNormalBias=tt.normalBias,rt.shadowRadius=tt.radius,rt.shadowMapSize=tt.mapSize,rt.shadowCameraNear=tt.camera.near,rt.shadowCameraFar=tt.camera.far,i.pointShadow[m]=rt,i.pointShadowMap[m]=it,i.pointShadowMatrix[m]=R.shadow.matrix,A++}i.point[m]=W,m++}else if(R.isHemisphereLight){let W=t.get(R);W.skyColor.copy(R.color).multiplyScalar(H),W.groundColor.copy(R.groundColor).multiplyScalar(H),i.hemi[M]=W,M++}}v>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=It.LTC_FLOAT_1,i.rectAreaLTC2=It.LTC_FLOAT_2):(i.rectAreaLTC1=It.LTC_HALF_1,i.rectAreaLTC2=It.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let D=i.hash;(D.sunLength!==p||D.directionalLength!==d||D.pointLength!==m||D.spotLength!==_||D.rectAreaLength!==v||D.hemiLength!==M||D.numSunShadows!==g||D.numDirectionalShadows!==E||D.numPointShadows!==A||D.numSpotShadows!==y||D.numSpotMaps!==b||D.numLightProbes!==C)&&(i.sun.length=p,i.directional.length=d,i.spot.length=_,i.rectArea.length=v,i.point.length=m,i.hemi.length=M,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+b-L,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=C,D.sunLength=p,D.directionalLength=d,D.pointLength=m,D.spotLength=_,D.rectAreaLength=v,D.hemiLength=M,D.numSunShadows=g,D.numDirectionalShadows=E,D.numPointShadows=A,D.numSpotShadows=y,D.numSpotMaps=b,D.numLightProbes=C,i.version=Ov++)}function l(c,h){let u=0,f=0,p=0,g=0,x=0,d=0,m=h.matrixWorldInverse;for(let _=0,v=c.length;_<v;_++){let M=c[_];if(M.isSunLight){let E=i.sun[u];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(m),u++}else if(M.isDirectionalLight){let E=i.directional[f];E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),f++}else if(M.isSpotLight){let E=i.spot[g];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),g++}else if(M.isRectAreaLight){let E=i.rectArea[x];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){let E=i.point[p];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(m),p++}else if(M.isHemisphereLight){let E=i.hemi[d];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(m),d++}}}return{setup:a,setupView:l,state:i}}function h0(n){let t=new kv(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){i.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function zv(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new h0(n),t.set(s,[a])):r>=o.length?(a=new h0(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Gv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Vv=`uniform sampler2D shadow_pass;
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
}`,Hv=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],Wv=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],u0=new Le,Ra=new O,lf=new O;function Xv(n,t,e){let i=new Ss,s=new pt,r=new pt,o=new ze,a=new Zl,l=new Jl,c={},h=e.maxTextureSize,u={[Rs]:Hi,[Hi]:Rs,[Wi]:Wi},f=new Zi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:Gv,fragmentShader:Vv}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new Ke;g.setAttribute("position",new Ki(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ii(g,f),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=va;let m=this.type;this.render=function(A,y,b){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||A.length===0)return;this.type===np&&($t("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=va);let L=n.getRenderTarget(),C=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),z=n.state;z.setBlending(js),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let q=m!==this.type;q&&y.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(I=>I.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,I=A.length;R<I;R++){let H=A[R],G=H.shadow;if(G===void 0){$t("WebGLShadowMap:",H,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let it=G.getFrameExtents();s.multiply(it),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/it.x),s.x=r.x*it.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/it.y),s.y=r.y*it.y,G.mapSize.y=r.y));let W=n.state.buffers.depth.getReversed();if(G.camera._reversedDepth=W,G.map===null||q===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===jr){if(H.isPointLight){$t("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Pi(s.x,s.y,{format:Cs,type:wn,minFilter:Gi,magFilter:Gi,generateMipmaps:!1}),G.map.texture.name=H.name+".shadowMap",G.map.depthTexture=new Qn(s.x,s.y,cn),G.map.depthTexture.name=H.name+".shadowMapDepth",G.map.depthTexture.format=Jn,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Oe,G.map.depthTexture.magFilter=Oe}else H.isPointLight?(G.map=new Pa(s.x),G.map.depthTexture=new na(s.x,Sn)):(G.map=new Pi(s.x,s.y),G.map.depthTexture=new Qn(s.x,s.y,Sn)),G.map.depthTexture.name=H.name+".shadowMap",G.map.depthTexture.format=Jn,this.type===va?(G.map.depthTexture.compareFunction=W?Yu:qu,G.map.depthTexture.minFilter=Gi,G.map.depthTexture.magFilter=Gi):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Oe,G.map.depthTexture.magFilter=Oe);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let tt=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();H.isPointLight!==!0&&G.updateMatrices(H,b);let rt=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:b.layers;for(let Ct=0;Ct<tt;Ct++){let Xt=G.getCamera(Ct);if(H.isPointLight){let T=G.camera,k=G.matrix,V=H.distance||T.far;V!==T.far&&(T.far=V,T.updateProjectionMatrix()),Ra.setFromMatrixPosition(H.matrixWorld),T.position.copy(Ra),lf.copy(T.position),lf.add(Hv[Ct]),T.up.copy(Wv[Ct]),T.lookAt(lf),T.updateMatrixWorld(),k.makeTranslation(-Ra.x,-Ra.y,-Ra.z),u0.multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse),G._frustum.setFromProjectionMatrix(u0,T.coordinateSystem,T.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)n.setRenderTarget(G.map,Ct),n.clear();else{Ct===0&&(n.setRenderTarget(G.map),n.clear());let T=G.getViewport(Ct);o.set(r.x*T.x,r.y*T.y,r.x*T.z,r.y*T.w),z.viewport(o)}i=G.getFrustum(Ct),M(y,b,Xt,H,rt,this.type)}G.isPointLightShadow!==!0&&this.type===jr&&_(G,b),G.needsUpdate=!1}m=this.type,d.needsUpdate=!1,n.setRenderTarget(L,C,D)};function _(A,y){let b=t.update(x);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null?A.mapPass=new Pi(s.x,s.y,{format:Cs,type:wn}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),f.uniforms.shadow_pass.value=A.map.depthTexture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(y,null,b,f,x,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value.set(A.map.width,A.map.height),p.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(y,null,b,p,x,null)}function v(A,y,b,L){let C=null,D=b.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(D!==void 0)C=D;else if(C=b.isPointLight===!0?l:a,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let z=C.uuid,q=y.uuid,R=c[z];R===void 0&&(R={},c[z]=R);let I=R[q];I===void 0&&(I=C.clone(),R[q]=I,y.addEventListener("dispose",E)),C=I}if(C.visible=y.visible,C.wireframe=y.wireframe,L===jr?C.side=y.shadowSide!==null?y.shadowSide:y.side:C.side=y.shadowSide!==null?y.shadowSide:u[y.side],C.alphaMap=y.alphaMap,C.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,C.map=y.map,C.clipShadows=y.clipShadows,C.clippingPlanes=y.clippingPlanes,C.clipIntersection=y.clipIntersection,C.displacementMap=y.displacementMap,C.displacementScale=y.displacementScale,C.displacementBias=y.displacementBias,C.wireframeLinewidth=y.wireframeLinewidth,C.linewidth=y.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let z=n.properties.get(C);z.light=b}return C}function M(A,y,b,L,C,D){if(A.visible===!1)return;if(A.layers.test(C)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&D===jr)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,A.matrixWorld);let R=t.update(A),I=A.material;if(Array.isArray(I)){let H=R.groups;for(let G=0,it=H.length;G<it;G++){let W=H[G],tt=I[W.materialIndex];if(tt&&tt.visible){let rt=v(A,tt,L,D);A.onBeforeShadow(n,A,y,b,R,rt,W),n.renderBufferDirect(b,null,R,rt,A,W),A.onAfterShadow(n,A,y,b,R,rt,W)}}}else if(I.visible){let H=v(A,I,L,D);A.onBeforeShadow(n,A,y,b,R,H,null),n.renderBufferDirect(b,null,R,H,A,null),A.onAfterShadow(n,A,y,b,R,H,null)}}let q=A.children;for(let R=0,I=q.length;R<I;R++)M(q[R],y,b,L,C,D)}function E(A){A.target.removeEventListener("dispose",E);for(let b in c){let L=c[b],C=A.target.uuid;C in L&&(L[C].dispose(),delete L[C])}}}function qv(n,t){function e(){let U=!1,st=new ze,j=null,bt=new ze(0,0,0,0);return{setMask:function(dt){j!==dt&&!U&&(n.colorMask(dt,dt,dt,dt),j=dt)},setLocked:function(dt){U=dt},setClear:function(dt,vt,qt,fe,ft){ft===!0&&(dt*=fe,vt*=fe,qt*=fe),st.set(dt,vt,qt,fe),bt.equals(st)===!1&&(n.clearColor(dt,vt,qt,fe),bt.copy(st))},reset:function(){U=!1,j=null,bt.set(-1,0,0,0)}}}function i(){let U=!1,st=!1,j=null,bt=null,dt=null;return{setReversed:function(vt){if(st!==vt){let qt=t.get("EXT_clip_control");vt?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT),st=vt;let fe=dt;dt=null,this.setClear(fe)}},getReversed:function(){return st},setTest:function(vt){vt?J(n.DEPTH_TEST):ht(n.DEPTH_TEST)},setMask:function(vt){j!==vt&&!U&&(n.depthMask(vt),j=vt)},setFunc:function(vt){if(st&&(vt=Up[vt]),bt!==vt){switch(vt){case Tl:n.depthFunc(n.NEVER);break;case Al:n.depthFunc(n.ALWAYS);break;case El:n.depthFunc(n.LESS);break;case Fr:n.depthFunc(n.LEQUAL);break;case Rl:n.depthFunc(n.EQUAL);break;case Cl:n.depthFunc(n.GEQUAL);break;case Pl:n.depthFunc(n.GREATER);break;case Il:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}bt=vt}},setLocked:function(vt){U=vt},setClear:function(vt){dt!==vt&&(dt=vt,st&&(vt=1-vt),n.clearDepth(vt))},reset:function(){U=!1,j=null,bt=null,dt=null,st=!1}}}function s(){let U=!1,st=null,j=null,bt=null,dt=null,vt=null,qt=null,fe=null,ft=null;return{setTest:function(Zt){U||(Zt?J(n.STENCIL_TEST):ht(n.STENCIL_TEST))},setMask:function(Zt){st!==Zt&&!U&&(n.stencilMask(Zt),st=Zt)},setFunc:function(Zt,ue,Pt){(j!==Zt||bt!==ue||dt!==Pt)&&(n.stencilFunc(Zt,ue,Pt),j=Zt,bt=ue,dt=Pt)},setOp:function(Zt,ue,Pt){(vt!==Zt||qt!==ue||fe!==Pt)&&(n.stencilOp(Zt,ue,Pt),vt=Zt,qt=ue,fe=Pt)},setLocked:function(Zt){U=Zt},setClear:function(Zt){ft!==Zt&&(n.clearStencil(Zt),ft=Zt)},reset:function(){U=!1,st=null,j=null,bt=null,dt=null,vt=null,qt=null,fe=null,ft=null}}}let r=new e,o=new i,a=new s,l={},c=new WeakMap,h={},u={},f={},p=new WeakMap,g=[],x=null,d=!1,m=null,_=null,v=null,M=null,E=null,A=null,y=null,b=new Qt(0,0,0),L=0,C=!1,D=null,z=null,q=null,R=null,I=null,H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,it=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(W)[1]),G=it>=1):W.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),G=it>=2);let tt=null,rt={},Ct=n.getParameter(n.SCISSOR_BOX),Xt=n.getParameter(n.VIEWPORT),T=new ze().fromArray(Ct),k=new ze().fromArray(Xt);function V(U,st,j,bt){let dt=new Uint8Array(4),vt=n.createTexture();n.bindTexture(U,vt),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let qt=0;qt<j;qt++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(st,0,n.RGBA,1,1,bt,0,n.RGBA,n.UNSIGNED_BYTE,dt):n.texImage2D(st+qt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,dt);return vt}let Z={};Z[n.TEXTURE_2D]=V(n.TEXTURE_2D,n.TEXTURE_2D,1),Z[n.TEXTURE_CUBE_MAP]=V(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[n.TEXTURE_2D_ARRAY]=V(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Z[n.TEXTURE_3D]=V(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(n.DEPTH_TEST),o.setFunc(Fr),Nt(!1),wt(Au),J(n.CULL_FACE),gt(js);function J(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function ht(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function Ot(U,st){return f[U]!==st?(n.bindFramebuffer(U,st),f[U]=st,U===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=st),U===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=st),!0):!1}function Bt(U,st){let j=g,bt=!1;if(U){j=p.get(st),j===void 0&&(j=[],p.set(st,j));let dt=U.textures;if(j.length!==dt.length||j[0]!==n.COLOR_ATTACHMENT0){for(let vt=0,qt=dt.length;vt<qt;vt++)j[vt]=n.COLOR_ATTACHMENT0+vt;j.length=dt.length,bt=!0}}else j[0]!==n.BACK&&(j[0]=n.BACK,bt=!0);bt&&n.drawBuffers(j)}function Ut(U){return x!==U?(n.useProgram(U),x=U,!0):!1}let Yt={[tr]:n.FUNC_ADD,[rp]:n.FUNC_SUBTRACT,[op]:n.FUNC_REVERSE_SUBTRACT};Yt[ap]=n.MIN,Yt[lp]=n.MAX;let lt={[cp]:n.ZERO,[hp]:n.ONE,[up]:n.SRC_COLOR,[Pu]:n.SRC_ALPHA,[xp]:n.SRC_ALPHA_SATURATE,[mp]:n.DST_COLOR,[dp]:n.DST_ALPHA,[fp]:n.ONE_MINUS_SRC_COLOR,[Iu]:n.ONE_MINUS_SRC_ALPHA,[gp]:n.ONE_MINUS_DST_COLOR,[pp]:n.ONE_MINUS_DST_ALPHA,[_p]:n.CONSTANT_COLOR,[yp]:n.ONE_MINUS_CONSTANT_COLOR,[vp]:n.CONSTANT_ALPHA,[Mp]:n.ONE_MINUS_CONSTANT_ALPHA};function gt(U,st,j,bt,dt,vt,qt,fe,ft,Zt){if(U===js){d===!0&&(ht(n.BLEND),d=!1);return}if(d===!1&&(J(n.BLEND),d=!0),U!==sp){if(U!==m||Zt!==C){if((_!==tr||E!==tr)&&(n.blendEquation(n.FUNC_ADD),_=tr,E=tr),Zt)switch(U){case Qr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Qs:n.blendFunc(n.ONE,n.ONE);break;case Ru:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Cu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:te("WebGLState: Invalid blending: ",U);break}else switch(U){case Qr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Qs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ru:te("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Cu:te("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:te("WebGLState: Invalid blending: ",U);break}v=null,M=null,A=null,y=null,b.set(0,0,0),L=0,m=U,C=Zt}return}dt=dt||st,vt=vt||j,qt=qt||bt,(st!==_||dt!==E)&&(n.blendEquationSeparate(Yt[st],Yt[dt]),_=st,E=dt),(j!==v||bt!==M||vt!==A||qt!==y)&&(n.blendFuncSeparate(lt[j],lt[bt],lt[vt],lt[qt]),v=j,M=bt,A=vt,y=qt),(fe.equals(b)===!1||ft!==L)&&(n.blendColor(fe.r,fe.g,fe.b,ft),b.copy(fe),L=ft),m=U,C=!1}function xt(U,st){U.side===Wi?ht(n.CULL_FACE):J(n.CULL_FACE);let j=U.side===Hi;st&&(j=!j),Nt(j),U.blending===Qr&&U.transparent===!1?gt(js):gt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let bt=U.stencilWrite;a.setTest(bt),bt&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Wt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?J(n.SAMPLE_ALPHA_TO_COVERAGE):ht(n.SAMPLE_ALPHA_TO_COVERAGE)}function Nt(U){D!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),D=U)}function wt(U){U!==ep?(J(n.CULL_FACE),U!==z&&(U===Au?n.cullFace(n.BACK):U===ip?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ht(n.CULL_FACE),z=U}function oe(U){U!==q&&(G&&n.lineWidth(U),q=U)}function Wt(U,st,j){U?(J(n.POLYGON_OFFSET_FILL),(R!==st||I!==j)&&(R=st,I=j,o.getReversed()&&(st=-st,j=-j),n.polygonOffset(st,j))):ht(n.POLYGON_OFFSET_FILL)}function _e(U){U?J(n.SCISSOR_TEST):ht(n.SCISSOR_TEST)}function ye(U){U===void 0&&(U=n.TEXTURE0+H-1),tt!==U&&(n.activeTexture(U),tt=U)}function Re(U,st,j){j===void 0&&(tt===null?j=n.TEXTURE0+H-1:j=tt);let bt=rt[j];bt===void 0&&(bt={type:void 0,texture:void 0},rt[j]=bt),(bt.type!==U||bt.texture!==st)&&(tt!==j&&(n.activeTexture(j),tt=j),n.bindTexture(U,st||Z[U]),bt.type=U,bt.texture=st)}function B(){let U=rt[tt];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function ni(){try{n.compressedTexImage2D(...arguments)}catch(U){te("WebGLState:",U)}}function me(){try{n.compressedTexImage3D(...arguments)}catch(U){te("WebGLState:",U)}}function Ue(){try{n.texSubImage2D(...arguments)}catch(U){te("WebGLState:",U)}}function Tt(){try{n.texSubImage3D(...arguments)}catch(U){te("WebGLState:",U)}}function Qe(){try{n.compressedTexSubImage2D(...arguments)}catch(U){te("WebGLState:",U)}}function Jt(){try{n.compressedTexSubImage3D(...arguments)}catch(U){te("WebGLState:",U)}}function ie(){try{n.texStorage2D(...arguments)}catch(U){te("WebGLState:",U)}}function P(){try{n.texStorage3D(...arguments)}catch(U){te("WebGLState:",U)}}function S(){try{n.texImage2D(...arguments)}catch(U){te("WebGLState:",U)}}function Y(){try{n.texImage3D(...arguments)}catch(U){te("WebGLState:",U)}}function ut(U){return u[U]!==void 0?u[U]:n.getParameter(U)}function ct(U,st){u[U]!==st&&(n.pixelStorei(U,st),u[U]=st)}function yt(U){T.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),T.copy(U))}function At(U){k.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),k.copy(U))}function et(U,st){let j=c.get(st);j===void 0&&(j=new WeakMap,c.set(st,j));let bt=j.get(U);bt===void 0&&(bt=n.getUniformBlockIndex(st,U.name),n.uniformBlockBinding(st,bt,bt),j.set(U,bt))}function nt(U,st,j){let dt=c.get(st).get(U);l[dt]!==j&&(n.bindBufferBase(n.UNIFORM_BUFFER,dt,j),l[dt]=j)}function Mt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},tt=null,rt={},f={},l={},p=new WeakMap,g=[],x=null,d=!1,m=null,_=null,v=null,M=null,E=null,A=null,y=null,b=new Qt(0,0,0),L=0,C=!1,D=null,z=null,q=null,R=null,I=null,T.set(0,0,n.canvas.width,n.canvas.height),k.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:J,disable:ht,bindFramebuffer:Ot,drawBuffers:Bt,useProgram:Ut,setBlending:gt,setMaterial:xt,setFlipSided:Nt,setCullFace:wt,setLineWidth:oe,setPolygonOffset:Wt,setScissorTest:_e,activeTexture:ye,bindTexture:Re,unbindTexture:B,compressedTexImage2D:ni,compressedTexImage3D:me,texImage2D:S,texImage3D:Y,pixelStorei:ct,getParameter:ut,updateUBOMapping:et,uniformBlockBinding:nt,texStorage2D:ie,texStorage3D:P,texSubImage2D:Ue,texSubImage3D:Tt,compressedTexSubImage2D:Qe,compressedTexSubImage3D:Jt,scissor:yt,viewport:At,reset:Mt}}function Yv(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pt,h=new WeakMap,u=new Set,f,p=new WeakMap,g=new Set,x=new FinalizationRegistry(P=>g.delete(P)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,S){return d?new OffscreenCanvas(P,S):kr("canvas")}function _(P,S,Y){let ut=1,ct=ie(P);if((ct.width>Y||ct.height>Y)&&(ut=Y/Math.max(ct.width,ct.height)),ut<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let yt=Math.floor(ut*ct.width),At=Math.floor(ut*ct.height);f===void 0&&(f=m(yt,At));let et=S?m(yt,At):f;return et.width=yt,et.height=At,et.getContext("2d").drawImage(P,0,0,yt,At),$t("WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+yt+"x"+At+")."),et}else return"data"in P&&$t("WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),P;return P}function v(P){return P.generateMipmaps}function M(P){n.generateMipmap(P)}function E(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function A(P,S,Y,ut,ct,yt=!1){if(P!==null){if(n[P]!==void 0)return n[P];$t("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let At;ut&&(At=t.get("EXT_texture_norm16"),At||$t("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let et=S;if(S===n.RED&&(Y===n.FLOAT&&(et=n.R32F),Y===n.HALF_FLOAT&&(et=n.R16F),Y===n.UNSIGNED_BYTE&&(et=n.R8),Y===n.UNSIGNED_SHORT&&At&&(et=At.R16_EXT),Y===n.SHORT&&At&&(et=At.R16_SNORM_EXT)),S===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(et=n.R8UI),Y===n.UNSIGNED_SHORT&&(et=n.R16UI),Y===n.UNSIGNED_INT&&(et=n.R32UI),Y===n.BYTE&&(et=n.R8I),Y===n.SHORT&&(et=n.R16I),Y===n.INT&&(et=n.R32I)),S===n.RG&&(Y===n.FLOAT&&(et=n.RG32F),Y===n.HALF_FLOAT&&(et=n.RG16F),Y===n.UNSIGNED_BYTE&&(et=n.RG8),Y===n.UNSIGNED_SHORT&&At&&(et=At.RG16_EXT),Y===n.SHORT&&At&&(et=At.RG16_SNORM_EXT)),S===n.RG_INTEGER&&(Y===n.UNSIGNED_BYTE&&(et=n.RG8UI),Y===n.UNSIGNED_SHORT&&(et=n.RG16UI),Y===n.UNSIGNED_INT&&(et=n.RG32UI),Y===n.BYTE&&(et=n.RG8I),Y===n.SHORT&&(et=n.RG16I),Y===n.INT&&(et=n.RG32I)),S===n.RGB_INTEGER&&(Y===n.UNSIGNED_BYTE&&(et=n.RGB8UI),Y===n.UNSIGNED_SHORT&&(et=n.RGB16UI),Y===n.UNSIGNED_INT&&(et=n.RGB32UI),Y===n.BYTE&&(et=n.RGB8I),Y===n.SHORT&&(et=n.RGB16I),Y===n.INT&&(et=n.RGB32I)),S===n.RGBA_INTEGER&&(Y===n.UNSIGNED_BYTE&&(et=n.RGBA8UI),Y===n.UNSIGNED_SHORT&&(et=n.RGBA16UI),Y===n.UNSIGNED_INT&&(et=n.RGBA32UI),Y===n.BYTE&&(et=n.RGBA8I),Y===n.SHORT&&(et=n.RGBA16I),Y===n.INT&&(et=n.RGBA32I)),S===n.RGB&&(Y===n.UNSIGNED_SHORT&&At&&(et=At.RGB16_EXT),Y===n.SHORT&&At&&(et=At.RGB16_SNORM_EXT),Y===n.UNSIGNED_INT_5_9_9_9_REV&&(et=n.RGB9_E5),Y===n.UNSIGNED_INT_10F_11F_11F_REV&&(et=n.R11F_G11F_B10F)),S===n.RGBA){let nt=yt?Vo:be.getTransfer(ct);Y===n.FLOAT&&(et=n.RGBA32F),Y===n.HALF_FLOAT&&(et=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(et=nt===Ie?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT&&At&&(et=At.RGBA16_EXT),Y===n.SHORT&&At&&(et=At.RGBA16_SNORM_EXT),Y===n.UNSIGNED_SHORT_4_4_4_4&&(et=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(et=n.RGB5_A1)}return(et===n.R16F||et===n.R32F||et===n.RG16F||et===n.RG32F||et===n.RGBA16F||et===n.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function y(P,S){let Y;return P?S===null||S===Sn||S===ir?Y=n.DEPTH24_STENCIL8:S===cn?Y=n.DEPTH32F_STENCIL8:S===eo&&(Y=n.DEPTH24_STENCIL8,$t("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Sn||S===ir?Y=n.DEPTH_COMPONENT24:S===cn?Y=n.DEPTH_COMPONENT32F:S===eo&&(Y=n.DEPTH_COMPONENT16),Y}function b(P,S){return v(P)===!0||P.isFramebufferTexture&&P.minFilter!==Oe&&P.minFilter!==Gi?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function L(P){let S=new WeakRef(P);i.get(P).__ref=S,g.add(S),x.register(P,S,S)}function C(P){let S=i.get(P).__ref;S!==void 0&&(g.delete(S),x.unregister(S))}function D(P){q(P.target)}function z(P){R(P.target)}function q(P){P.removeEventListener("dispose",D),C(P),H(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&u.delete(P)}function R(P){P.removeEventListener("dispose",z),C(P),it(P)}function I(){for(let P of g){let S=P.deref();S!==void 0&&(S.isRenderTarget===!0?R(S):q(S))}g.clear(),u.clear()}function H(P){let S=i.get(P);if(S.__webglInit===void 0)return;let Y=P.source,ut=p.get(Y);if(ut){let ct=ut[S.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&G(P),Object.keys(ut).length===0&&p.delete(Y)}i.remove(P)}function G(P){let S=i.get(P);n.deleteTexture(S.__webglTexture);let Y=P.source,ut=p.get(Y);delete ut[S.__cacheKey],o.memory.textures--}function it(P){let S=i.get(P);S.__depthDisposeCallback&&S.__depthDisposeCallback();let Y=P.depthTexture;if(Y&&Y.renderTarget===P&&q(Y),P.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(S.__webglFramebuffer[ct]))for(let yt=0;yt<S.__webglFramebuffer[ct].length;yt++)n.deleteFramebuffer(S.__webglFramebuffer[ct][yt]);else n.deleteFramebuffer(S.__webglFramebuffer[ct]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[ct])}else{if(Array.isArray(S.__webglFramebuffer))for(let ct=0;ct<S.__webglFramebuffer.length;ct++)n.deleteFramebuffer(S.__webglFramebuffer[ct]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ct=0;ct<S.__webglColorRenderbuffer.length;ct++)S.__webglColorRenderbuffer[ct]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[ct]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let ut=P.textures;for(let ct=0,yt=ut.length;ct<yt;ct++){let At=i.get(ut[ct]);At.__webglTexture&&(n.deleteTexture(At.__webglTexture),o.memory.textures--),i.remove(ut[ct])}i.remove(P)}let W=0;function tt(){W=0}function rt(){return W}function Ct(P){W=P}function Xt(){let P=W;return P>=s.maxTextures&&$t("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,P}function T(P){let S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.mipmapsAutoUpdate),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function k(P,S){let Y=i.get(P);if(P.isVideoTexture&&Qe(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&Y.__version!==P.version){let ut=P.image;if(ut===null)$t("WebGLRenderer: Texture marked for update but no image data found.");else if(ut.complete===!1)$t("WebGLRenderer: Texture marked for update but image is incomplete");else{xt(Y,P,S);return}}else P.isExternalTexture&&(Y.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+S)}function V(P,S){let Y=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){xt(Y,P,S);return}else P.isExternalTexture&&(Y.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+S)}function Z(P,S){let Y=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){xt(Y,P,S);return}e.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+S)}function J(P,S){let Y=i.get(P);if(P.version>0&&Y.__version!==P.version){Nt(Y,P,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+S)}let ht={[Or]:n.REPEAT,[Pn]:n.CLAMP_TO_EDGE,[Ll]:n.MIRRORED_REPEAT},Ot={[Oe]:n.NEAREST,[uc]:n.NEAREST_MIPMAP_NEAREST,[Ma]:n.NEAREST_MIPMAP_LINEAR,[Gi]:n.LINEAR,[fc]:n.LINEAR_MIPMAP_NEAREST,[is]:n.LINEAR_MIPMAP_LINEAR},Bt={[Ep]:n.NEVER,[Ku]:n.ALWAYS,[Rp]:n.LESS,[qu]:n.LEQUAL,[Cp]:n.EQUAL,[Yu]:n.GEQUAL,[Pp]:n.GREATER,[Ip]:n.NOTEQUAL};function Ut(P,S){if(S.type===cn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Gi||S.magFilter===fc||S.magFilter===Ma||S.magFilter===is||S.minFilter===Gi||S.minFilter===fc||S.minFilter===Ma||S.minFilter===is)&&$t("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,ht[S.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,ht[S.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,ht[S.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,Ot[S.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,Ot[S.minFilter]),S.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,Bt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Oe||S.minFilter!==Ma&&S.minFilter!==is||S.type===cn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");n.texParameterf(P,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function Yt(P,S){let Y=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",D),L(S));let ut=S.source,ct=p.get(ut);ct===void 0&&(ct={},p.set(ut,ct));let yt=T(S);if(yt!==P.__cacheKey){ct[yt]===void 0&&(ct[yt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),ct[yt].usedTimes++;let At=ct[P.__cacheKey];At!==void 0&&(ct[P.__cacheKey].usedTimes--,At.usedTimes===0&&G(S)),P.__cacheKey=yt,P.__webglTexture=ct[yt].texture}return Y}function lt(P,S,Y){return Math.floor(Math.floor(P/Y)/S)}function gt(P,S,Y,ut){let yt=P.updateRanges;if(yt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,Y,ut,S.data);else{yt.sort((U,st)=>U.start-st.start);let At=0;for(let U=1;U<yt.length;U++){let st=yt[At],j=yt[U],bt=st.start+st.count,dt=lt(j.start,S.width,4),vt=lt(st.start,S.width,4);j.start<=bt+1&&dt===vt&&lt(j.start+j.count-1,S.width,4)===dt?st.count=Math.max(st.count,j.start+j.count-st.start):(++At,yt[At]=j)}yt.length=At+1;let et=e.getParameter(n.UNPACK_ROW_LENGTH),nt=e.getParameter(n.UNPACK_SKIP_PIXELS),Mt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let U=0,st=yt.length;U<st;U++){let j=yt[U],bt=Math.floor(j.start/4),dt=Math.ceil(j.count/4),vt=bt%S.width,qt=Math.floor(bt/S.width),fe=dt,ft=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,vt),e.pixelStorei(n.UNPACK_SKIP_ROWS,qt),e.texSubImage2D(n.TEXTURE_2D,0,vt,qt,fe,ft,Y,ut,S.data)}P.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,et),e.pixelStorei(n.UNPACK_SKIP_PIXELS,nt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Mt)}}function xt(P,S,Y){let ut=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ut=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ut=n.TEXTURE_3D);let ct=Yt(P,S),yt=S.source;e.bindTexture(ut,P.__webglTexture,n.TEXTURE0+Y);let At=i.get(yt);if(yt.version!==At.__version||ct===!0){if(e.activeTexture(n.TEXTURE0+Y),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let ft=be.getPrimaries(be.workingColorSpace),Zt=S.colorSpace===ss?null:be.getPrimaries(S.colorSpace),ue=S.colorSpace===ss||ft===Zt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue)}e.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment);let nt=_(S.image,!1,s.maxTextureSize);nt=Jt(S,nt);let Mt=r.convert(S.format,S.colorSpace),U=r.convert(S.type),st=A(S.internalFormat,Mt,U,S.normalized,S.colorSpace,S.isVideoTexture);Ut(ut,S);let j,bt=S.mipmaps,dt=S.isVideoTexture!==!0,vt=At.__version===void 0||ct===!0,qt=yt.dataReady,fe=b(S,nt);if(S.isDepthTexture)st=y(S.format===ns,S.type),vt&&(dt?e.texStorage2D(n.TEXTURE_2D,1,st,nt.width,nt.height):e.texImage2D(n.TEXTURE_2D,0,st,nt.width,nt.height,0,Mt,U,null));else if(S.isDataTexture)if(bt.length>0){dt&&vt&&e.texStorage2D(n.TEXTURE_2D,fe,st,bt[0].width,bt[0].height);for(let ft=0,Zt=bt.length;ft<Zt;ft++)j=bt[ft],dt?qt&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,j.width,j.height,Mt,U,j.data):e.texImage2D(n.TEXTURE_2D,ft,st,j.width,j.height,0,Mt,U,j.data);S.generateMipmaps=!1}else dt?(vt&&e.texStorage2D(n.TEXTURE_2D,fe,st,nt.width,nt.height),qt&&gt(S,nt,Mt,U)):e.texImage2D(n.TEXTURE_2D,0,st,nt.width,nt.height,0,Mt,U,nt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){dt&&vt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,fe,st,bt[0].width,bt[0].height,nt.depth);for(let ft=0,Zt=bt.length;ft<Zt;ft++)if(j=bt[ft],S.format!==Tn)if(Mt!==null)if(dt){if(qt)if(S.layerUpdates.size>0){let ue=of(j.width,j.height,S.format,S.type);for(let Pt of S.layerUpdates){let De=j.data.subarray(Pt*ue/j.data.BYTES_PER_ELEMENT,(Pt+1)*ue/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,Pt,j.width,j.height,1,Mt,De)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,j.width,j.height,nt.depth,Mt,j.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ft,st,j.width,j.height,nt.depth,0,j.data,0,0);else $t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else dt?qt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,j.width,j.height,nt.depth,Mt,U,j.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ft,st,j.width,j.height,nt.depth,0,Mt,U,j.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{dt&&vt&&e.texStorage2D(n.TEXTURE_2D,fe,st,bt[0].width,bt[0].height);for(let ft=0,Zt=bt.length;ft<Zt;ft++)j=bt[ft],S.format!==Tn?Mt!==null?dt?qt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ft,0,0,j.width,j.height,Mt,j.data):e.compressedTexImage2D(n.TEXTURE_2D,ft,st,j.width,j.height,0,j.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?qt&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,j.width,j.height,Mt,U,j.data):e.texImage2D(n.TEXTURE_2D,ft,st,j.width,j.height,0,Mt,U,j.data)}else if(S.isDataArrayTexture)if(dt){if(vt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,fe,st,nt.width,nt.height,nt.depth),qt)if(S.layerUpdates.size>0){let ft=of(nt.width,nt.height,S.format,S.type);for(let Zt of S.layerUpdates){let ue=nt.data.subarray(Zt*ft/nt.data.BYTES_PER_ELEMENT,(Zt+1)*ft/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Zt,nt.width,nt.height,1,Mt,U,ue)}S.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,Mt,U,nt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,st,nt.width,nt.height,nt.depth,0,Mt,U,nt.data);else if(S.isData3DTexture)dt?(vt&&e.texStorage3D(n.TEXTURE_3D,fe,st,nt.width,nt.height,nt.depth),qt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,Mt,U,nt.data)):e.texImage3D(n.TEXTURE_3D,0,st,nt.width,nt.height,nt.depth,0,Mt,U,nt.data);else if(S.isFramebufferTexture){if(vt)if(dt)e.texStorage2D(n.TEXTURE_2D,fe,st,nt.width,nt.height);else{let ft=nt.width,Zt=nt.height;for(let ue=0;ue<fe;ue++)e.texImage2D(n.TEXTURE_2D,ue,st,ft,Zt,0,Mt,U,null),ft>>=1,Zt>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in n){let ft=n.canvas;if(ft.hasAttribute("layoutsubtree")||ft.setAttribute("layoutsubtree","true"),nt.parentNode!==ft){ft.appendChild(nt),u.add(S),ft.onpaint=Zt=>{let ue=Zt.changedElements;for(let Pt of u)ue.includes(Pt.image)&&(Pt.needsUpdate=!0)},ft.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,nt);else{let ue=n.RGBA,Pt=n.RGBA,De=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,ue,Pt,De,nt)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(bt.length>0){if(dt&&vt){let ft=ie(bt[0]);e.texStorage2D(n.TEXTURE_2D,fe,st,ft.width,ft.height)}for(let ft=0,Zt=bt.length;ft<Zt;ft++)j=bt[ft],dt?qt&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,Mt,U,j):e.texImage2D(n.TEXTURE_2D,ft,st,Mt,U,j);S.generateMipmaps=!1}else if(dt){if(vt){let ft=ie(nt);e.texStorage2D(n.TEXTURE_2D,fe,st,ft.width,ft.height)}qt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Mt,U,nt)}else e.texImage2D(n.TEXTURE_2D,0,st,Mt,U,nt);v(S)&&S.mipmapsAutoUpdate===!0&&M(ut),At.__version=yt.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function Nt(P,S,Y){if(S.image.length!==6)return;let ut=Yt(P,S),ct=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+Y);let yt=i.get(ct);if(ct.version!==yt.__version||ut===!0){e.activeTexture(n.TEXTURE0+Y);let At=be.getPrimaries(be.workingColorSpace),et=S.colorSpace===ss?null:be.getPrimaries(S.colorSpace),nt=S.colorSpace===ss||At===et?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let Mt=S.isCompressedTexture||S.image[0].isCompressedTexture,U=S.image[0]&&S.image[0].isDataTexture,st=[];for(let Pt=0;Pt<6;Pt++)!Mt&&!U?st[Pt]=_(S.image[Pt],!0,s.maxCubemapSize):st[Pt]=U?S.image[Pt].image:S.image[Pt],st[Pt]=Jt(S,st[Pt]);let j=st[0],bt=r.convert(S.format,S.colorSpace),dt=r.convert(S.type),vt=A(S.internalFormat,bt,dt,S.normalized,S.colorSpace),qt=S.isVideoTexture!==!0,fe=yt.__version===void 0||ut===!0,ft=ct.dataReady,Zt=b(S,j);Ut(n.TEXTURE_CUBE_MAP,S);let ue;if(S.isDepthTexture){if(vt=y(S.format===ns,S.type),fe)if(qt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,vt,j.width,j.height);else for(let Pt=0;Pt<6;Pt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,vt,j.width,j.height,0,bt,dt,null)}else if(Mt){qt&&fe&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Zt,vt,j.width,j.height);for(let Pt=0;Pt<6;Pt++){ue=st[Pt].mipmaps;for(let De=0;De<ue.length;De++){let pi=ue[De];S.format!==Tn?bt!==null?qt?ft&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,De,0,0,pi.width,pi.height,bt,pi.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,De,vt,pi.width,pi.height,0,pi.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qt?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,De,0,0,pi.width,pi.height,bt,dt,pi.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,De,vt,pi.width,pi.height,0,bt,dt,pi.data)}}}else{if(ue=S.mipmaps,qt&&fe){ue.length>0&&Zt++;let Pt=ie(st[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Zt,vt,Pt.width,Pt.height)}for(let Pt=0;Pt<6;Pt++)if(U){qt?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,st[Pt].width,st[Pt].height,bt,dt,st[Pt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,vt,st[Pt].width,st[Pt].height,0,bt,dt,st[Pt].data);for(let De=0;De<ue.length;De++){let gs=ue[De].image[Pt].image;qt?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,De+1,0,0,gs.width,gs.height,bt,dt,gs.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,De+1,vt,gs.width,gs.height,0,bt,dt,gs.data)}}else{qt?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,bt,dt,st[Pt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,vt,bt,dt,st[Pt]);for(let De=0;De<ue.length;De++){let pi=ue[De];qt?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,De+1,0,0,bt,dt,pi.image[Pt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,De+1,vt,bt,dt,pi.image[Pt])}}}v(S)&&S.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),yt.__version=ct.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function wt(P,S,Y,ut,ct,yt){let At=r.convert(Y.format,Y.colorSpace),et=r.convert(Y.type),nt=A(Y.internalFormat,At,et,Y.normalized,Y.colorSpace),Mt=i.get(S),U=i.get(Y);if(U.__renderTarget=S,!Mt.__hasExternalTextures){let st=Math.max(1,S.width>>yt),j=Math.max(1,S.height>>yt);ct===n.TEXTURE_3D||ct===n.TEXTURE_2D_ARRAY?e.texImage3D(ct,yt,nt,st,j,S.depth,0,At,et,null):e.texImage2D(ct,yt,nt,st,j,0,At,et,null)}e.bindFramebuffer(n.FRAMEBUFFER,P),Tt(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ut,ct,U.__webglTexture,0,Ue(S)):(ct===n.TEXTURE_2D||ct>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ut,ct,U.__webglTexture,yt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function oe(P,S,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,P),S.depthBuffer){let ut=S.depthTexture,ct=ut&&ut.isDepthTexture?ut.type:null,yt=y(S.stencilBuffer,ct),At=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Tt(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ue(S),yt,S.width,S.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ue(S),yt,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,yt,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,At,n.RENDERBUFFER,P)}else{let ut=S.textures;for(let ct=0;ct<ut.length;ct++){let yt=ut[ct],At=r.convert(yt.format,yt.colorSpace),et=r.convert(yt.type),nt=A(yt.internalFormat,At,et,yt.normalized,yt.colorSpace);Tt(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ue(S),nt,S.width,S.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ue(S),nt,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,nt,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Wt(P,S,Y){let ut=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ct=i.get(S.depthTexture);ct.__renderTarget=S;let yt=ut?S.depthTexture.image[0]:S.depthTexture.image;(!ct.__webglTexture||yt.width!==S.width||yt.height!==S.height)&&(yt.width=S.width,yt.height=S.height,S.depthTexture.needsUpdate=!0),ut?J(S.depthTexture,0):k(S.depthTexture,0);let At=ct.__webglTexture,et=Ue(S),nt=ut?n.TEXTURE_CUBE_MAP_POSITIVE_X+Y:n.TEXTURE_2D,Mt=S.depthTexture.format===ns?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(S.depthTexture.format===Jn)Tt(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Mt,nt,At,0,et):n.framebufferTexture2D(n.FRAMEBUFFER,Mt,nt,At,0);else if(S.depthTexture.format===ns)Tt(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Mt,nt,At,0,et):n.framebufferTexture2D(n.FRAMEBUFFER,Mt,nt,At,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function _e(P){let S=i.get(P),Y=P.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==P.depthTexture){let ut=P.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ut){let ct=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ut.removeEventListener("dispose",ct)};ut.addEventListener("dispose",ct),S.__depthDisposeCallback=ct}S.__boundDepthTexture=ut}if(P.depthTexture&&!S.__autoAllocateDepthBuffer)if(Y)for(let ut=0;ut<6;ut++)Wt(S.__webglFramebuffer[ut],P,ut);else P.texture.mipmaps.length>0?Wt(S.__webglFramebuffer[0],P,0):Wt(S.__webglFramebuffer,P,0);else if(Y){S.__webglDepthbuffer=[];for(let ut=0;ut<6;ut++)if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[ut]),S.__webglDepthbuffer[ut]===void 0)S.__webglDepthbuffer[ut]=n.createRenderbuffer(),oe(S.__webglDepthbuffer[ut],P,!1);else{let ct=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,yt=S.__webglDepthbuffer[ut];n.bindRenderbuffer(n.RENDERBUFFER,yt),n.framebufferRenderbuffer(n.FRAMEBUFFER,ct,n.RENDERBUFFER,yt)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),oe(S.__webglDepthbuffer,P,!1);else{let ct=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,yt=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,yt),n.framebufferRenderbuffer(n.FRAMEBUFFER,ct,n.RENDERBUFFER,yt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ye(P,S,Y){let ut=i.get(P);S!==void 0&&wt(ut.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&_e(P)}function Re(P){let S=P.texture,Y=i.get(P),ut=i.get(S);P.addEventListener("dispose",z),L(P);let ct=P.textures,yt=P.isWebGLCubeRenderTarget===!0,At=ct.length>1;if(At||(ut.__webglTexture===void 0&&(ut.__webglTexture=n.createTexture()),ut.__version=S.version,o.memory.textures++),yt){Y.__webglFramebuffer=[];for(let et=0;et<6;et++)if(S.mipmaps.length>0){Y.__webglFramebuffer[et]=[];for(let nt=0;nt<S.mipmaps.length;nt++)Y.__webglFramebuffer[et][nt]=n.createFramebuffer()}else Y.__webglFramebuffer[et]=n.createFramebuffer()}else{if(S.mipmaps.length>0){Y.__webglFramebuffer=[];for(let et=0;et<S.mipmaps.length;et++)Y.__webglFramebuffer[et]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(At)for(let et=0,nt=ct.length;et<nt;et++){let Mt=i.get(ct[et]);Mt.__webglTexture===void 0&&(Mt.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&Tt(P)===!1){Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let et=0;et<ct.length;et++){let nt=ct[et];Y.__webglColorRenderbuffer[et]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[et]);let Mt=r.convert(nt.format,nt.colorSpace),U=r.convert(nt.type),st=A(nt.internalFormat,Mt,U,nt.normalized,nt.colorSpace,P.isXRRenderTarget===!0),j=Ue(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,j,st,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+et,n.RENDERBUFFER,Y.__webglColorRenderbuffer[et])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),oe(Y.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(yt){e.bindTexture(n.TEXTURE_CUBE_MAP,ut.__webglTexture),Ut(n.TEXTURE_CUBE_MAP,S);for(let et=0;et<6;et++)if(S.mipmaps.length>0)for(let nt=0;nt<S.mipmaps.length;nt++)wt(Y.__webglFramebuffer[et][nt],P,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+et,nt);else wt(Y.__webglFramebuffer[et],P,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);v(S)?M(n.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(At){for(let et=0,nt=ct.length;et<nt;et++){let Mt=ct[et],U=i.get(Mt),st=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(st=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(st,U.__webglTexture),Ut(st,Mt),wt(Y.__webglFramebuffer,P,Mt,n.COLOR_ATTACHMENT0+et,st,0),v(Mt)&&M(st)}e.unbindTexture()}else{let et=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(et=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(et,ut.__webglTexture),Ut(et,S),S.mipmaps.length>0)for(let nt=0;nt<S.mipmaps.length;nt++)wt(Y.__webglFramebuffer[nt],P,S,n.COLOR_ATTACHMENT0,et,nt);else wt(Y.__webglFramebuffer,P,S,n.COLOR_ATTACHMENT0,et,0);v(S)?M(et):S.mipmaps.length>0&&n.texParameteri(et,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&_e(P)}function B(P){let S=P.textures;for(let Y=0,ut=S.length;Y<ut;Y++){let ct=S[Y];if(v(ct)&&ct.mipmapsAutoUpdate===!0){let yt=E(P),At=i.get(ct).__webglTexture;e.bindTexture(yt,At),M(yt),e.unbindTexture()}}}let ni=[];function me(P){if(P.samples>0){if(Tt(P)===!1){let S=P.textures,Y=P.width,ut=P.height,ct=n.COLOR_BUFFER_BIT,yt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,At=i.get(P),et=S.length>1;if(et)for(let Mt=0;Mt<S.length;Mt++)e.bindFramebuffer(n.FRAMEBUFFER,At.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,At.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let Mt=0;Mt<S.length;Mt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ct|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ct|=n.STENCIL_BUFFER_BIT)),et){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,At.__webglColorRenderbuffer[Mt]);let U=i.get(S[Mt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,U,0)}n.blitFramebuffer(0,0,Y,ut,0,0,Y,ut,ct,n.NEAREST),l===!0&&(ni.length=0,ni.push(n.COLOR_ATTACHMENT0+Mt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&ni.push(yt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ni))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),et)for(let Mt=0;Mt<S.length;Mt++){e.bindFramebuffer(n.FRAMEBUFFER,At.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.RENDERBUFFER,At.__webglColorRenderbuffer[Mt]);let U=i.get(S[Mt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,At.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.TEXTURE_2D,U,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let S=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function Ue(P){return Math.min(s.maxSamples,P.samples)}function Tt(P){let S=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Qe(P){let S=o.render.frame;h.get(P)!==S&&(h.set(P,S),P.update())}function Jt(P,S){let Y=P.colorSpace,ut=P.format,ct=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||Y!==Go&&Y!==ss&&(be.getTransfer(Y)===Ie?(ut!==Tn||ct!==Ji)&&$t("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):te("WebGLTextures: Unsupported texture color space:",Y)),S}function ie(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Xt,this.resetTextureUnits=tt,this.getTextureUnits=rt,this.setTextureUnits=Ct,this.setTexture2D=k,this.setTexture2DArray=V,this.setTexture3D=Z,this.setTextureCube=J,this.rebindTextures=ye,this.setupRenderTarget=Re,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=me,this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=Tt,this.dispose=I}function Kv(n,t){function e(i,s=ss){let r,o=be.getTransfer(s);if(i===Ji)return n.UNSIGNED_BYTE;if(i===pc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===mc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Vu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Hu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===zu)return n.BYTE;if(i===Gu)return n.SHORT;if(i===eo)return n.UNSIGNED_SHORT;if(i===dc)return n.INT;if(i===Sn)return n.UNSIGNED_INT;if(i===cn)return n.FLOAT;if(i===wn)return n.HALF_FLOAT;if(i===Wu)return n.ALPHA;if(i===Xu)return n.RGB;if(i===Tn)return n.RGBA;if(i===Jn)return n.DEPTH_COMPONENT;if(i===ns)return n.DEPTH_STENCIL;if(i===gc)return n.RED;if(i===xc)return n.RED_INTEGER;if(i===Cs)return n.RG;if(i===_c)return n.RG_INTEGER;if(i===yc)return n.RGBA_INTEGER;if(i===ba||i===Sa||i===wa||i===Ta)if(o===Ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ba)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ba)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Sa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===wa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ta)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===vc||i===Mc||i===bc||i===Sc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===vc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Mc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===bc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Sc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===wc||i===Tc||i===Ac||i===Ec||i===Rc||i===Aa||i===Cc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===wc||i===Tc)return o===Ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ac)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ec)return r.COMPRESSED_R11_EAC;if(i===Rc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Aa)return r.COMPRESSED_RG11_EAC;if(i===Cc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Pc||i===Ic||i===Lc||i===Dc||i===Nc||i===Uc||i===Fc||i===Oc||i===Bc||i===kc||i===zc||i===Gc||i===Vc||i===Hc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Pc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ic)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Lc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Dc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Nc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Uc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Fc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Oc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Bc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===kc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===zc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Gc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Vc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Hc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Wc||i===Xc||i===qc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Wc)return o===Ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Xc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===qc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Yc||i===Kc||i===Ea||i===Zc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Yc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Kc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ea)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Zc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ir?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Zv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jv=`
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

}`,mf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new sa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Zi({vertexShader:Zv,fragmentShader:Jv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ii(new ti(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gf=class extends In{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,g=null,x=typeof XRWebGLBinding<"u",d=new mf,m={},_=e.getContextAttributes(),v=null,M=null,E=[],A=[],y=new pt,b=null,L=null,C=new Ri;C.viewport=new ze;let D=new Ri;D.viewport=new ze;let z=[C,D],q=new ac,R=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(T){let k=E[T];return k===void 0&&(k=new Hr,E[T]=k),k.getTargetRaySpace()},this.getControllerGrip=function(T){let k=E[T];return k===void 0&&(k=new Hr,E[T]=k),k.getGripSpace()},this.getHand=function(T){let k=E[T];return k===void 0&&(k=new Hr,E[T]=k),k.getHandSpace()};function H(T){let k=A.indexOf(T.inputSource);if(k===-1)return;let V=E[k];V!==void 0&&(V.update(T.inputSource,T.frame,c||o),V.dispatchEvent({type:T.type,data:T.inputSource}))}function G(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",it);for(let T=0;T<E.length;T++){let k=A[T];k!==null&&(A[T]=null,E[T].disconnect(k))}R=null,I=null,d.reset();for(let T in m)delete m[T];if(t.setRenderTarget(v),p=null,f=null,u=null,s=null,M=null,Xt.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(y.width,y.height,!1),L!==null){let T=L.camera;T.fov=L.fov,T.zoom=L.zoom,T.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(T){r=T,i.isPresenting===!0&&$t("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(T){a=T,i.isPresenting===!0&&$t("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(T){c=T},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(T){if(s=T,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",G),s.addEventListener("inputsourceschange",it),_.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let V=null,Z=null,J=null;_.depth&&(J=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,V=_.stencil?ns:Jn,Z=_.stencil?ir:Sn);let ht={colorFormat:e.RGBA8,depthFormat:J,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(ht),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new Pi(f.textureWidth,f.textureHeight,{format:Tn,type:Ji,depthTexture:new Qn(f.textureWidth,f.textureHeight,Z,void 0,void 0,void 0,void 0,void 0,void 0,V),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let V={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,V),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Pi(p.framebufferWidth,p.framebufferHeight,{format:Tn,type:Ji,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Xt.setContext(s),Xt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function it(T){for(let k=0;k<T.removed.length;k++){let V=T.removed[k],Z=A.indexOf(V);Z>=0&&(A[Z]=null,E[Z].disconnect(V))}for(let k=0;k<T.added.length;k++){let V=T.added[k],Z=A.indexOf(V);if(Z===-1){for(let ht=0;ht<E.length;ht++)if(ht>=A.length){A.push(V),Z=ht;break}else if(A[ht]===null){A[ht]=V,Z=ht;break}if(Z===-1)break}let J=E[Z];J&&J.connect(V)}}function W(T,k){k===null?T.matrixWorld.copy(T.matrix):T.matrixWorld.multiplyMatrices(k.matrixWorld,T.matrix),T.matrixWorldInverse.copy(T.matrixWorld).invert()}this.updateCamera=function(T){if(s===null)return;let k=T.near,V=T.far;d.texture!==null&&(d.depthNear>0&&(k=d.depthNear),d.depthFar>0&&(V=d.depthFar)),q.near=D.near=C.near=k,q.far=D.far=C.far=V,(R!==q.near||I!==q.far)&&(s.updateRenderState({depthNear:q.near,depthFar:q.far}),R=q.near,I=q.far),q.layers.mask=T.layers.mask|6,C.layers.mask=q.layers.mask&-5,D.layers.mask=q.layers.mask&-3;let Z=T.parent,J=q.cameras;W(q,Z);for(let ht=0;ht<J.length;ht++)W(J[ht],Z);q.projectionMatrix.copy(C.projectionMatrix),q.projectionMatrixInverse.copy(C.projectionMatrixInverse),L===null&&T.isPerspectiveCamera&&(L={camera:T,fov:T.fov,zoom:T.zoom}),tt(T,q,Z)};function tt(T,k,V){V===null?T.matrix.copy(k.matrixWorld):(T.matrix.copy(V.matrixWorld),T.matrix.invert(),T.matrix.multiply(k.matrixWorld)),T.matrix.decompose(T.position,T.quaternion,T.scale),T.updateMatrixWorld(!0),T.projectionMatrix.copy(k.projectionMatrix),T.projectionMatrixInverse.copy(k.projectionMatrixInverse),T.isPerspectiveCamera&&(T.fov=Gr*2*Math.atan(1/T.projectionMatrix.elements[5]),T.zoom=1)}this.getCamera=function(){return q},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(T){l=T,f!==null&&(f.fixedFoveation=T),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=T)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(q)},this.getCameraTexture=function(T){return m[T]};let rt=null;function Ct(T,k){if(h=k.getViewerPose(c||o),g=k,h!==null){let V=h.views;p!==null&&(t.setRenderTargetFramebuffer(M,p.framebuffer),t.setRenderTarget(M));let Z=!1;V.length!==q.cameras.length&&(q.cameras.length=0,Z=!0);for(let Bt=0;Bt<V.length;Bt++){let Ut=V[Bt],Yt=null;if(p!==null)Yt=p.getViewport(Ut);else{let gt=u.getViewSubImage(f,Ut);Yt=gt.viewport,Bt===0&&(t.setRenderTargetTextures(M,gt.colorTexture,gt.depthStencilTexture),t.setRenderTarget(M))}let lt=z[Bt];lt===void 0&&(lt=new Ri,lt.layers.enable(Bt),lt.viewport=new ze,z[Bt]=lt),lt.matrix.fromArray(Ut.transform.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.projectionMatrix.fromArray(Ut.projectionMatrix),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert(),lt.viewport.set(Yt.x,Yt.y,Yt.width,Yt.height),Bt===0&&(q.matrix.copy(lt.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale)),Z===!0&&q.cameras.push(lt)}let J=s.enabledFeatures;if(J&&J.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let Bt=u.getDepthInformation(V[0]);Bt&&Bt.isValid&&Bt.texture&&d.init(Bt,s.renderState)}if(J&&J.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let Bt=0;Bt<V.length;Bt++){let Ut=V[Bt].camera;if(Ut){let Yt=m[Ut];Yt||(Yt=new sa,m[Ut]=Yt);let lt=u.getCameraImage(Ut);Yt.sourceTexture=lt}}}}for(let V=0;V<E.length;V++){let Z=A[V],J=E[V];Z!==null&&J!==void 0&&J.update(Z,k,c||o)}rt&&rt(T,k),k.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:k}),g=null}let Xt=new f0;Xt.setAnimationLoop(Ct),this.setAnimationLoop=function(T){rt=T},this.dispose=function(){}}},$v=new Le,b0=new se;b0.set(-1,0,0,0,1,0,0,0,1);function jv(n,t){function e(d,m){d.matrixAutoUpdate===!0&&d.updateMatrix(),m.value.copy(d.matrix)}function i(d,m){m.color.getRGB(d.fogColor.value,nf(n)),m.isFog?(d.fogNear.value=m.near,d.fogFar.value=m.far):m.isFogExp2&&(d.fogDensity.value=m.density)}function s(d,m,_,v,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(d,m):m.isMeshLambertMaterial?(r(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(d,m),u(d,m)):m.isMeshPhongMaterial?(r(d,m),h(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(d,m),f(d,m),m.isMeshPhysicalMaterial&&p(d,m,M)):m.isMeshMatcapMaterial?(r(d,m),g(d,m)):m.isMeshDepthMaterial?r(d,m):m.isMeshDistanceMaterial?(r(d,m),x(d,m)):m.isMeshNormalMaterial?r(d,m):m.isLineBasicMaterial?(o(d,m),m.isLineDashedMaterial&&a(d,m)):m.isPointsMaterial?l(d,m,_,v):m.isSpriteMaterial?c(d,m):m.isShadowMaterial?(d.color.value.copy(m.color),d.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(d,m){d.opacity.value=m.opacity,m.color&&d.diffuse.value.copy(m.color),m.emissive&&d.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(d.map.value=m.map,e(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.bumpMap&&(d.bumpMap.value=m.bumpMap,e(m.bumpMap,d.bumpMapTransform),d.bumpScale.value=m.bumpScale,m.side===Hi&&(d.bumpScale.value*=-1)),m.normalMap&&(d.normalMap.value=m.normalMap,e(m.normalMap,d.normalMapTransform),d.normalScale.value.copy(m.normalScale),m.side===Hi&&d.normalScale.value.negate()),m.displacementMap&&(d.displacementMap.value=m.displacementMap,e(m.displacementMap,d.displacementMapTransform),d.displacementScale.value=m.displacementScale,d.displacementBias.value=m.displacementBias),m.emissiveMap&&(d.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,d.emissiveMapTransform)),m.specularMap&&(d.specularMap.value=m.specularMap,e(m.specularMap,d.specularMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest);let _=t.get(m),v=_.envMap,M=_.envMapRotation;v&&(d.envMap.value=v,d.envMapRotation.value.setFromMatrix4($v.makeRotationFromEuler(M)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(b0),d.reflectivity.value=m.reflectivity,d.ior.value=m.ior,d.refractionRatio.value=m.refractionRatio),m.lightMap&&(d.lightMap.value=m.lightMap,d.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,d.lightMapTransform)),m.aoMap&&(d.aoMap.value=m.aoMap,d.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,d.aoMapTransform))}function o(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,m.map&&(d.map.value=m.map,e(m.map,d.mapTransform))}function a(d,m){d.dashSize.value=m.dashSize,d.totalSize.value=m.dashSize+m.gapSize,d.scale.value=m.scale}function l(d,m,_,v){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.size.value=m.size*_,d.scale.value=v*.5,m.map&&(d.map.value=m.map,e(m.map,d.uvTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function c(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.rotation.value=m.rotation,m.map&&(d.map.value=m.map,e(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function h(d,m){d.specular.value.copy(m.specular),d.shininess.value=Math.max(m.shininess,1e-4)}function u(d,m){m.gradientMap&&(d.gradientMap.value=m.gradientMap)}function f(d,m){d.metalness.value=m.metalness,m.metalnessMap&&(d.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,d.metalnessMapTransform)),d.roughness.value=m.roughness,m.roughnessMap&&(d.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,d.roughnessMapTransform)),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)}function p(d,m,_){d.ior.value=m.ior,m.diffuseRoughness>0&&(d.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),m.sheen>0&&(d.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),d.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(d.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,d.sheenColorMapTransform)),m.sheenRoughnessMap&&(d.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,d.sheenRoughnessMapTransform))),m.clearcoat>0&&(d.clearcoat.value=m.clearcoat,d.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(d.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,d.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(d.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Hi&&d.clearcoatNormalScale.value.negate())),m.dispersion>0&&(d.dispersion.value=m.dispersion),m.retroreflectivity>0&&(d.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(d.iridescence.value=m.iridescence,d.iridescenceIOR.value=m.iridescenceIOR,d.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(d.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,d.iridescenceMapTransform)),m.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),m.transmission>0&&(d.transmission.value=m.transmission,d.transmissionSamplerMap.value=_.texture,d.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(d.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,d.transmissionMapTransform)),d.thickness.value=m.thickness,m.thicknessMap&&(d.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=m.attenuationDistance,d.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(d.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(d.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=m.specularIntensity,d.specularColor.value.copy(m.specularColor),m.specularColorMap&&(d.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,d.specularColorMapTransform)),m.specularIntensityMap&&(d.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,m){m.matcap&&(d.matcap.value=m.matcap)}function x(d,m){let _=t.get(m).light;d.referencePosition.value.setFromMatrixPosition(_.matrixWorld),d.nearDistance.value=_.shadow.camera.near,d.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Qv(n,t,e,i){let s={},r={};function o(_,v){let M=v.program;i.uniformBlockBinding(_,M,s[_.id])}function a(_,v){let M=s[_.id];M===void 0&&(g(_),M=l(_),s[_.id]=M,_.addEventListener("dispose",d));let E=v.program;i.updateUBOMapping(_,E);let A=t.render.frame;r[_.id]!==A&&(c(_),r[_.id]=A)}function l(_){let v=n.createBuffer(),M=_.__size,E=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,M,E),n.bindBuffer(n.UNIFORM_BUFFER,null),v}function c(_){let v=s[_.id],M=_.uniforms,E=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let A=0,y=M.length;A<y;A++){let b=M[A];if(Array.isArray(b))for(let L=0,C=b.length;L<C;L++)h(b[L],A,L,E);else h(b,A,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,v,M,E){if(f(_,v,M,E)===!0){let A=_.__offset,y=_.value;if(Array.isArray(y)){let b=0;for(let L=0;L<y.length;L++){let C=y[L],D=x(C,!0);u(C,_.__data,b),b+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(y,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,A,_.__data)}}function u(_,v,M){typeof _=="number"||typeof _=="boolean"?v[M]=_:_.isMatrix3?(v[M]=_.elements[0],v[M+1]=_.elements[1],v[M+2]=_.elements[2],v[M+3]=0,v[M+4]=_.elements[3],v[M+5]=_.elements[4],v[M+6]=_.elements[5],v[M+7]=0,v[M+8]=_.elements[6],v[M+9]=_.elements[7],v[M+10]=_.elements[8],v[M+11]=0):ArrayBuffer.isView(_)?v.set(_.subarray(0,v.length-M),M):_.toArray(v,M)}function f(_,v,M,E){let A=_.value,y=v+"_"+M;if(Array.isArray(A)){E[y]===void 0&&(E[y]=[]);let b=E[y],L=!1;for(let C=0;C<A.length;C++)p(A[C],b,C)===!0&&(L=!0);return L}return p(A,E,y)}function p(_,v,M){if(v[M]===void 0)return typeof _=="number"||typeof _=="boolean"?v[M]=_:ArrayBuffer.isView(_)?v[M]=_.slice():v[M]=_.clone(),!0;{let E=v[M];if(typeof _=="number"||typeof _=="boolean"){if(E!==_)return v[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(E.equals(_)===!1)return E.copy(_),!0}}return!1}function g(_){let v=_.uniforms,M=0,E=16;for(let y=0,b=v.length;y<b;y++){let L=Array.isArray(v[y])?v[y]:[v[y]];for(let C=0,D=L.length;C<D;C++){let z=L[C],q=Array.isArray(z.value)?z.value:[z.value],R=Array.isArray(v[y])||Array.isArray(z.value),I=M;for(let G=0,it=q.length;G<it;G++){let W=q[G],tt=x(W,R),rt=M%E,Ct=rt%tt.boundary,Xt=rt+Ct;M+=Ct,Xt!==0&&E-Xt<tt.storage&&(M+=E-Xt),G===0&&(I=M),M+=tt.storage}let H=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new H((M-I)/Float32Array.BYTES_PER_ELEMENT),z.__offset=I}}let A=M%E;return A>0&&(M+=E-A),_.__size=M,_.__cache={},this}function x(_,v){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?$t("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):$t("WebGLRenderer: Unsupported uniform value type.",_),v===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function d(_){let v=_.target;v.removeEventListener("dispose",d),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function m(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:m}}var tM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Fn=null;function eM(){return Fn===null&&(Fn=new jo(tM,16,16,Cs,wn),Fn.name="DFG_LUT",Fn.minFilter=Gi,Fn.magFilter=Gi,Fn.wrapS=Pn,Fn.wrapT=Pn,Fn.generateMipmaps=!1,Fn.needsUpdate=!0),Fn}var eh=class{constructor(t={}){let{canvas:e=Lp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:p=Ji}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;let x=p,d=new Set([yc,_c,xc]),m=new Set([Ji,Sn,eo,ir,pc,mc]),_=new Uint32Array(4),v=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},E=null,A=null,y=[],b=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Un,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,D=!1,z=null,q=null,R=null,I=null;this._outputColorSpace=hi;let H=0,G=0,it=null,W=-1,tt=null,rt=new ze,Ct=new ze,Xt=null,T=new Qt(0),k=0,V=e.width,Z=e.height,J=1,ht=null,Ot=null,Bt=new ze(0,0,V,Z),Ut=new ze(0,0,V,Z),Yt=!1,lt=new Ss,gt=new Bl,xt=!1,Nt=!1,wt=new Le,oe=new O,Wt=new ze,_e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ye=!1;function Re(){return it===null?J:1}let B=i;function ni(w,F){return e.getContext(w,F)}let me,Ue,Tt,Qe,Jt,ie,P,S,Y,ut,ct,yt,At,et,nt,Mt,U,st,j,bt,dt,vt,qt;try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Zt,!1),e.addEventListener("webglcontextrestored",ue,!1),e.addEventListener("webglcontextcreationerror",Pt,!1),B===null){let F="webgl2";if(B=ni(F,w),B===null)throw ni(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}fe()}catch(w){throw e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",ue,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),te("WebGLRenderer: "+w.message),w}function fe(){me=new fy(B),me.init(),dt=new Kv(B,me),Ue=new ey(B,me,t,dt),Tt=new qv(B,me),Ue.reversedDepthBuffer&&f&&Tt.buffers.depth.setReversed(!0),q=B.createFramebuffer(),R=B.createFramebuffer(),I=B.createFramebuffer(),Qe=new my(B),Jt=new Lv,ie=new Yv(B,me,Tt,Jt,Ue,dt,Qe),P=new uy(C),S=new xx(B),vt=new Q_(B,S),Y=new dy(B,S,Qe,vt),ut=new xy(B,Y,S,vt,Qe),st=new gy(B,Ue,ie),nt=new iy(Jt),ct=new Iv(C,P,me,Ue,vt,nt),yt=new jv(C,Jt),At=new Nv,et=new zv(me),U=new j_(C,P,Tt,ut,g,l),Mt=new Xv(C,ut,Ue),qt=new Qv(B,Qe,Ue,Tt),j=new ty(B,me,Qe),bt=new py(B,me,Qe),Qe.programs=ct.programs,C.capabilities=Ue,C.extensions=me,C.properties=Jt,C.renderLists=At,C.shadowMap=Mt,C.state=Tt,C.info=Qe}x!==Ji&&(L=new yy(x,e.width,e.height,a,s,r));let ft=new gf(C,B);this.xr=ft,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let w=me.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=me.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(w){w!==void 0&&(J=w,this.setSize(V,Z,!1))},this.getSize=function(w){return w.set(V,Z)},this.setSize=function(w,F,$=!0){if(ft.isPresenting){$t("WebGLRenderer: Can't change size while VR device is presenting.");return}V=w,Z=F,e.width=Math.floor(w*J),e.height=Math.floor(F*J),$===!0&&(e.style.width=w+"px",e.style.height=F+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,w,F)},this.getDrawingBufferSize=function(w){return w.set(V*J,Z*J).floor()},this.setDrawingBufferSize=function(w,F,$){V=w,Z=F,J=$,e.width=Math.floor(w*$),e.height=Math.floor(F*$),this.setViewport(0,0,w,F)},this.setEffects=function(w){if(x===Ji){te("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let F=0;F<w.length;F++)if(w[F].isOutputPass===!0){$t("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(rt)},this.getViewport=function(w){return w.copy(Bt)},this.setViewport=function(w,F,$,X){w.isVector4?Bt.set(w.x,w.y,w.z,w.w):Bt.set(w,F,$,X),Tt.viewport(rt.copy(Bt).multiplyScalar(Re()).round())},this.getScissor=function(w){return w.copy(Ut)},this.setScissor=function(w,F,$,X){w.isVector4?Ut.set(w.x,w.y,w.z,w.w):Ut.set(w,F,$,X),Tt.scissor(Ct.copy(Ut).multiplyScalar(Re()).round())},this.getScissorTest=function(){return Yt},this.setScissorTest=function(w){Tt.setScissorTest(Yt=w)},this.setOpaqueSort=function(w){ht=w},this.setTransparentSort=function(w){Ot=w},this.getClearColor=function(w){return w.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(w=!0,F=!0,$=!0){let X=0;if(w){let K=!1;if(it!==null){let Et=it.texture.format;K=d.has(Et)}if(K){let Et=it.texture.type,zt=m.has(Et),St=U.getClearColor(),Lt=U.getClearAlpha(),Ht=St.r,ae=St.g,ve=St.b;zt?(_[0]=Ht,_[1]=ae,_[2]=ve,_[3]=Lt,B.clearBufferuiv(B.COLOR,0,_)):(v[0]=Ht,v[1]=ae,v[2]=ve,v[3]=Lt,B.clearBufferiv(B.COLOR,0,v))}else X|=B.COLOR_BUFFER_BIT}F&&(X|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(X|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&B.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),z=w},this.dispose=function(){e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",ue,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),U.dispose(),At.dispose(),et.dispose(),ie.dispose(),Jt.dispose(),P.dispose(),ut.dispose(),Y.dispose(),vt.dispose(),qt.dispose(),ct.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",ad),ft.removeEventListener("sessionend",ld),Bs.stop()};function Zt(w){w.preventDefault(),Ho("WebGLRenderer: Context Lost."),D=!0}function ue(){Ho("WebGLRenderer: Context Restored."),D=!1;let w=Qe.autoReset,F=Mt.enabled,$=Mt.autoUpdate,X=Mt.needsUpdate,K=Mt.type;fe(),Qe.autoReset=w,Mt.enabled=F,Mt.autoUpdate=$,Mt.needsUpdate=X,Mt.type=K}function Pt(w){te("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function De(w){let F=w.target;F.removeEventListener("dispose",De),pi(F)}function pi(w){gs(w),Jt.remove(w)}function gs(w){let F=Jt.get(w).programs;F!==void 0&&(F.forEach(function($){ct.releaseProgram($)}),w.isShaderMaterial&&ct.releaseShaderCache(w))}this.renderBufferDirect=function(w,F,$,X,K,Et){F===null&&(F=_e);let zt=K.isMesh&&K.matrixWorld.determinantAffine()<0,St=Xm(w,F,$,X,K);Tt.setMaterial(X,zt);let Lt=$.index,Ht=1;if(X.wireframe===!0){if(Lt=Y.getWireframeAttribute($),Lt===void 0)return;Ht=2}let ae=$.drawRange,ve=$.attributes.position,Gt=ae.start*Ht,Me=(ae.start+ae.count)*Ht;Et!==null&&(Gt=Math.max(Gt,Et.start*Ht),Me=Math.min(Me,(Et.start+Et.count)*Ht)),Lt!==null?(Gt=Math.max(Gt,0),Me=Math.min(Me,Lt.count)):ve!=null&&(Gt=Math.max(Gt,0),Me=Math.min(Me,ve.count));let si=Me-Gt;if(si<0||si===1/0)return;vt.setup(K,X,St,$,Lt);let ke,Fe=j;if(Lt!==null&&(ke=S.get(Lt),Fe=bt,Fe.setIndex(ke)),K.isMesh)X.wireframe===!0?(Tt.setLineWidth(X.wireframeLinewidth*Re()),Fe.setMode(B.LINES)):Fe.setMode(B.TRIANGLES);else if(K.isLine){let wi=X.linewidth;wi===void 0&&(wi=1),Tt.setLineWidth(wi*Re()),K.isLineSegments?Fe.setMode(B.LINES):K.isLineLoop?Fe.setMode(B.LINE_LOOP):Fe.setMode(B.LINE_STRIP)}else K.isPoints?Fe.setMode(B.POINTS):K.isSprite&&Fe.setMode(B.TRIANGLES);if(K.isBatchedMesh)if(me.get("WEBGL_multi_draw"))Fe.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let wi=K._multiDrawStarts,Vt=K._multiDrawCounts,ki=K._multiDrawCount,Ce=Lt?S.get(Lt).bytesPerElement:1,ks=Jt.get(X).currentProgram.getUniforms();for(let Ti=0;Ti<ki;Ti++)ks.setValue(B,"_gl_DrawID",Ti),Fe.render(wi[Ti]/Ce,Vt[Ti])}else if(K.isInstancedMesh)Fe.renderInstances(Gt,si,K.count);else if($.isInstancedBufferGeometry){let wi=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Vt=Math.min($.instanceCount,wi);Fe.renderInstances(Gt,si,Vt)}else Fe.render(Gt,si)};function od(w,F,$,X){z!==null&&w.isNodeMaterial&&z.setObject(X,w),xt===!0&&nt.setState(w,$,!1),w.transparent===!0&&w.side===Wi&&w.forceSinglePass===!1?(w.side=Hi,w.needsUpdate=!0,So(w,F,X),w.side=Rs,w.needsUpdate=!0,So(w,F,X),w.side=Wi):So(w,F,X)}this.compile=function(w,F,$=null){$===null&&($=w),z!==null&&z.renderStart(w,F,$),A=et.get($),A.init(F),b.push(A),$.traverseVisible(function(K){K.isLight&&K.layers.test(F.layers)&&(A.pushLight(K),K.castShadow&&A.pushShadow(K))}),w!==$&&w.traverseVisible(function(K){K.isLight&&K.layers.test(F.layers)&&(A.pushLight(K),K.castShadow&&A.pushShadow(K))}),A.setupLights(),z!==null&&z.updateLights(A.state.lightsArray),Nt=this.localClippingEnabled,xt=nt.init(this.clippingPlanes,Nt),xt===!0&&nt.setGlobalState(this.clippingPlanes,F),z!==null&&Mt.render(A.state.shadowsArray,$,F);let X=new Set;return w.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Et=K.material;if(Et)if(Array.isArray(Et))for(let zt=0;zt<Et.length;zt++){let St=Et[zt];od(St,$,F,K),X.add(St)}else od(Et,$,F,K),X.add(Et)}),A=b.pop(),z!==null&&z.renderEnd(),X},this.compileAsync=function(w,F,$=null){let X=this.compile(w,F,$);return new Promise(K=>{function Et(){if(X.forEach(function(zt){let Lt=Jt.get(zt).currentProgram;(Lt===void 0||Lt.isReady())&&X.delete(zt)}),X.size===0){K(w);return}setTimeout(Et,10)}me.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let Gh=null;function Hm(w){Gh&&Gh(w)}function ad(){Bs.stop()}function ld(){Bs.start()}let Bs=new f0;Bs.setAnimationLoop(Hm),typeof self<"u"&&Bs.setContext(self),this.setAnimationLoop=function(w){Gh=w,ft.setAnimationLoop(w),w===null?Bs.stop():Bs.start()},ft.addEventListener("sessionstart",ad),ft.addEventListener("sessionend",ld),this.render=function(w,F){if(F!==void 0&&F.isCamera!==!0){te("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;z!==null&&z.renderStart(w,F);let $=ft.enabled===!0&&ft.isPresenting===!0,X=L!==null&&(it===null||$)&&L.begin(C,it);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(F),F=ft.getCamera()),w.isScene===!0&&w.onBeforeRender(C,w,F,it),A=et.get(w,b.length),A.init(F),A.state.textureUnits=ie.getTextureUnits(),b.push(A),wt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?gt.setFromArrayCamera(F):lt.setFromProjectionMatrix(wt,ln,F.reversedDepth),Nt=this.localClippingEnabled,xt=nt.init(this.clippingPlanes,Nt),E=At.get(w,y.length),E.init(),y.push(E),this.info.render.frame++,ft.enabled===!0&&ft.isPresenting===!0){let zt=C.xr.getDepthSensingMesh();zt!==null&&Vh(zt,F,-1/0,C.sortObjects)}Vh(w,F,0,C.sortObjects),E.finish(),z!==null&&z.updateLights(A.state.lightsArray),C.sortObjects===!0&&E.sort(ht,Ot),ye=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,ye&&U.addToRenderList(E,w),this.info.autoReset===!0&&this.info.reset(),xt===!0&&nt.beginShadows();let K=A.state.shadowsArray;if(Mt.render(K,w,F),xt===!0&&nt.endShadows(),(X&&L.hasRenderPass())===!1){let zt=E.opaque,St=E.transmissive;if(A.setupLights(),F.isArrayCamera){let Lt=F.cameras;if(St.length>0)for(let Ht=0,ae=Lt.length;Ht<ae;Ht++){let ve=Lt[Ht];hd(zt,St,w,ve)}ye&&U.render(w);for(let Ht=0,ae=Lt.length;Ht<ae;Ht++){let ve=Lt[Ht];cd(E,w,ve,ve.viewport)}}else St.length>0&&hd(zt,St,w,F),ye&&U.render(w),cd(E,w,F)}it!==null&&G===0&&(ie.updateMultisampleRenderTarget(it),ie.updateRenderTargetMipmap(it)),X&&L.end(C),w.isScene===!0&&w.onAfterRender(C,w,F),vt.resetDefaultState(),W=-1,tt=null,b.pop(),b.length>0?(A=b[b.length-1],ie.setTextureUnits(A.state.textureUnits),xt===!0&&nt.setGlobalState(C.clippingPlanes,A.state.camera)):A=null,y.pop(),y.length>0?E=y[y.length-1]:E=null,z!==null&&z.renderEnd()};function Vh(w,F,$,X){if(w.visible===!1)return;if(w.layers.test(F.layers)){if(w.isGroup)$=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(F);else if(w.isLight)A.pushLight(w),w.castShadow&&A.pushShadow(w);else if(w.isSprite){let zt=F.isArrayCamera?gt:lt;if(!w.frustumCulled||w.intersectsFrustum(zt)){X&&Wt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(wt);let St=ut.update(w),Lt=w.material;Lt.visible&&E.push(w,St,Lt,$,Wt.z,null,F)}}else if(w.isMesh||w.isLine||w.isPoints){let zt=F.isArrayCamera?gt:lt;if(!w.frustumCulled||w.intersectsFrustum(zt)){let St=ut.update(w),Lt=w.material;if(X&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Wt.copy(w.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),Wt.copy(St.boundingSphere.center)),Wt.applyMatrix4(w.matrixWorld).applyMatrix4(wt)),Array.isArray(Lt)){let Ht=St.groups;for(let ae=0,ve=Ht.length;ae<ve;ae++){let Gt=Ht[ae],Me=Lt[Gt.materialIndex];Me&&Me.visible&&E.push(w,St,Me,$,Wt.z,Gt,F)}}else Lt.visible&&E.push(w,St,Lt,$,Wt.z,null,F)}}}let Et=w.children;for(let zt=0,St=Et.length;zt<St;zt++)Vh(Et[zt],F,$,X)}function cd(w,F,$,X){let{opaque:K,transmissive:Et,transparent:zt}=w;A.setupLightsView($),xt===!0&&nt.setGlobalState(C.clippingPlanes,$),X&&Tt.viewport(rt.copy(X)),K.length>0&&qa(K,F,$),Et.length>0&&qa(Et,F,$),zt.length>0&&qa(zt,F,$),Tt.buffers.depth.setTest(!0),Tt.buffers.depth.setMask(!0),Tt.buffers.color.setMask(!0),Tt.setPolygonOffset(!1)}function hd(w,F,$,X){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[X.id]===void 0){let Gt=me.has("EXT_color_buffer_half_float")||me.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[X.id]=new Pi(1,1,{generateMipmaps:!0,type:Gt?wn:Ji,minFilter:is,samples:Math.max(4,Ue.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:be.workingColorSpace})}let Et=A.state.transmissionRenderTarget[X.id],zt=X.viewport||rt;Et.setSize(zt.z*C.transmissionResolutionScale,zt.w*C.transmissionResolutionScale);let St=C.getRenderTarget(),Lt=C.getActiveCubeFace(),Ht=C.getActiveMipmapLevel();C.setRenderTarget(Et),C.getClearColor(T),k=C.getClearAlpha(),k<1&&C.setClearColor(16777215,.5),C.clear(),ye&&U.render($);let ae=C.toneMapping;C.toneMapping=Un;let ve=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),A.setupLightsView(X),xt===!0&&nt.setGlobalState(C.clippingPlanes,X),qa(w,$,X),ie.updateMultisampleRenderTarget(Et),ie.updateRenderTargetMipmap(Et),me.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let Me=0,si=F.length;Me<si;Me++){let ke=F[Me],{object:Fe,geometry:wi,material:Vt,group:ki}=ke;if(Vt.side===Wi&&Fe.layers.test(X.layers)){let Ce=Vt.side;Vt.side=Hi,Vt.needsUpdate=!0,ud(Fe,$,X,wi,Vt,ki),Vt.side=Ce,Vt.needsUpdate=!0,Gt=!0}}Gt===!0&&(ie.updateMultisampleRenderTarget(Et),ie.updateRenderTargetMipmap(Et))}C.setRenderTarget(St,Lt,Ht),C.setClearColor(T,k),ve!==void 0&&(X.viewport=ve),C.toneMapping=ae}function qa(w,F,$){let X=F.isScene===!0?F.overrideMaterial:null;for(let K=0,Et=w.length;K<Et;K++){let zt=w[K],{object:St,geometry:Lt,group:Ht}=zt,ae=zt.material;ae.allowOverride===!0&&X!==null&&(ae=X),St.layers.test($.layers)&&ud(St,F,$,Lt,ae,Ht)}}function ud(w,F,$,X,K,Et){z!==null&&K.isNodeMaterial&&z.setObject(w,K),w.onBeforeRender(C,F,$,X,K,Et),w.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),K.onBeforeRender(C,F,$,X,w,Et),K.transparent===!0&&K.side===Wi&&K.forceSinglePass===!1?(K.side=Hi,K.needsUpdate=!0,C.renderBufferDirect($,F,X,K,w,Et),K.side=Rs,K.needsUpdate=!0,C.renderBufferDirect($,F,X,K,w,Et),K.side=Wi):C.renderBufferDirect($,F,X,K,w,Et),w.onAfterRender(C,F,$,X,K,Et)}function fd(w){let F=0;for(let $ of w)$.texture!==null&&F++;return F}function So(w,F,$){F.isScene!==!0&&(F=_e);let X=Jt.get(w),K=A.state.lights,Et=A.state.shadowsArray,zt=K.state.version,St=ct.getParameters(w,K.state,Et,F,$,A.state.lightProbeGridArray),Lt=ct.getProgramCacheKey(St),Ht=X.programs;X.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?F.environment:null,X.fog=F.fog;let ae=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;X.envMap=P.get(w.envMap||X.environment,ae),X.envMapRotation=X.environment!==null&&w.envMap===null?F.environmentRotation:w.envMapRotation,Ht===void 0&&(w.addEventListener("dispose",De),Ht=new Map,X.programs=Ht,X.programVariants=new Map);let ve=Ht.get(Lt);if(ve!==void 0){if(X.currentProgram===ve&&X.lightsStateVersion===zt)return pd(w,St),ve}else St.uniforms=ct.getUniforms(w),z!==null&&w.isNodeMaterial&&z.build(w,$,St),w.onBeforeCompile(St,C),ve=ct.acquireProgram(St,Lt),Ht.set(Lt,ve),X.uniforms=St.uniforms;let Gt=X.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Gt.clippingPlanes=nt.uniform),pd(w,St),X.needsLights=Ym(w),X.lightsStateVersion=zt,X.needsLights&&(Gt.ambientLightColor.value=K.state.ambient,Gt.lightProbe.value=K.state.probe,Gt.sunLights.value=K.state.sun,Gt.sunLightShadows.value=K.state.sunShadow,Gt.directionalLights.value=K.state.directional,Gt.directionalLightShadows.value=K.state.directionalShadow,Gt.spotLights.value=K.state.spot,Gt.spotLightShadows.value=K.state.spotShadow,Gt.rectAreaLights.value=K.state.rectArea,Gt.ltc_1.value=K.state.rectAreaLTC1,Gt.ltc_2.value=K.state.rectAreaLTC2,Gt.pointLights.value=K.state.point,Gt.pointLightShadows.value=K.state.pointShadow,Gt.hemisphereLights.value=K.state.hemi,Gt.sunShadowMatrix.value=K.state.sunShadowMatrix,Gt.sunShadowCascade.value=K.state.sunShadowCascade,Gt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Gt.spotLightMatrix.value=K.state.spotLightMatrix,Gt.spotLightMap.value=K.state.spotLightMap,Gt.pointShadowMatrix.value=K.state.pointShadowMatrix),X.numLightProbeGrids=fd(A.state.lightProbeGridArray),X.currentProgram=ve,X.uniformsList=null,ve}function Wm(w,F,$,X,K){let Et=Jt.get(w),zt=Et.currentProgram.id+","+X+","+K,St=Et.programVariants.get(zt);return St===void 0?(St=So(w,F,$),Et.programVariants.set(zt,St)):(Et.currentProgram=St,Et.uniformsList=null,Et.outputColorSpace=X,Et.toneMapping=K),St}function dd(w){if(w.uniformsList===null){let F=w.currentProgram.getUniforms();w.uniformsList=io.seqWithValue(F.seq,w.uniforms)}return w.uniformsList}function pd(w,F){let $=Jt.get(w);$.outputColorSpace=F.outputColorSpace,$.batching=F.batching,$.batchingColor=F.batchingColor,$.instancing=F.instancing,$.instancingColor=F.instancingColor,$.instancingMorph=F.instancingMorph,$.skinning=F.skinning,$.morphTargets=F.morphTargets,$.morphNormals=F.morphNormals,$.morphColors=F.morphColors,$.morphTargetsCount=F.morphTargetsCount,$.numClippingPlanes=F.numClippingPlanes,$.numIntersection=F.numClipIntersection,$.vertexAlphas=F.vertexAlphas,$.vertexTangents=F.vertexTangents,$.toneMapping=F.toneMapping}function Xm(w,F,$,X,K){F.isScene!==!0&&(F=_e),ie.resetTextureUnits();let Et=F.fog,zt=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?F.environment:null,St=it===null?C.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:be.workingColorSpace,Lt=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Ht=P.get(X.envMap||zt,Lt),ae=X.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,ve=!!$.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Gt=!!$.morphAttributes.position,Me=!!$.morphAttributes.normal,si=!!$.morphAttributes.color,ke=Un;X.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(ke=C.toneMapping);let Fe=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,wi=Fe!==void 0?Fe.length:0,Vt=Jt.get(X),ki=A.state.lights;if(xt===!0&&(Nt===!0||w!==tt)){let Je=w===tt&&X.id===W;nt.setState(X,w,Je)}let Ce=!1,ks=!1;X.version===Vt.__version?Vt.needsLights&&Vt.lightsStateVersion!==ki.state.version||K.isBatchedMesh&&Vt.batching===!1||!K.isBatchedMesh&&Vt.batching===!0||K.isBatchedMesh&&Vt.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Vt.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Vt.instancing===!1||!K.isInstancedMesh&&Vt.instancing===!0||K.isSkinnedMesh&&Vt.skinning===!1||!K.isSkinnedMesh&&Vt.skinning===!0||K.isInstancedMesh&&Vt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Vt.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Vt.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Vt.instancingMorph===!1&&K.morphTexture!==null||Vt.envMap!==Ht||X.fog===!0&&Vt.fog!==Et||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==nt.numPlanes||Vt.numIntersection!==nt.numIntersection)||Vt.vertexAlphas!==ae||Vt.vertexTangents!==ve||Vt.morphTargets!==Gt||Vt.morphNormals!==Me||Vt.morphColors!==si||Vt.morphTargetsCount!==wi||Vt.numLightProbeGrids!==fd(A.state.lightProbeGridArray)?Ce=!0:(Vt.outputColorSpace!==St||Vt.toneMapping!==ke)&&(ks=!0):(Ce=!0,Vt.__version=X.version);let Ti=Vt.currentProgram;(Ce===!0||ks===!0)&&(Ti=ks===!0?Wm(X,F,K,St,ke):So(X,F,K),z&&X.isNodeMaterial&&z.onUpdateProgram(X,Ti,Vt));let Ya=!1,xs=!1,zs=!1,Te=Ti.getUniforms(),yi=Vt.uniforms;if(Tt.useProgram(Ti.program)&&(Ya=!0,xs=!0,zs=!0),X.id!==W&&(W=X.id,xs=!0),Ya||tt!==w){Tt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Te.setValue(B,"projectionMatrix",w.projectionMatrix),Te.setValue(B,"viewMatrix",w.matrixWorldInverse);let mi=Te.map.cameraPosition;mi!==void 0&&mi.setValue(B,oe.setFromMatrixPosition(w.matrixWorld)),Ue.logarithmicDepthBuffer&&Te.setValue(B,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Te.setValue(B,"isOrthographic",w.isOrthographicCamera===!0),tt!==w&&(tt=w,xs=!0,zs=!0)}if(Vt.needsLights&&(ki.state.sunShadowMap.length>0&&Te.setValue(B,"sunShadowMap",ki.state.sunShadowMap,ie),ki.state.directionalShadowMap.length>0&&Te.setValue(B,"directionalShadowMap",ki.state.directionalShadowMap,ie),ki.state.spotShadowMap.length>0&&Te.setValue(B,"spotShadowMap",ki.state.spotShadowMap,ie),ki.state.pointShadowMap.length>0&&Te.setValue(B,"pointShadowMap",ki.state.pointShadowMap,ie)),K.isSkinnedMesh){Te.setOptional(B,K,"bindMatrix"),Te.setOptional(B,K,"bindMatrixInverse");let Je=K.skeleton;Je&&(Je.boneTexture===null&&Je.computeBoneTexture(),Te.setValue(B,"boneTexture",Je.boneTexture,ie))}K.isBatchedMesh&&(Te.setOptional(B,K,"batchingTexture"),Te.setValue(B,"batchingTexture",K._matricesTexture,ie),Te.setOptional(B,K,"batchingIdTexture"),Te.setValue(B,"batchingIdTexture",K._indirectTexture,ie),Te.setOptional(B,K,"batchingColorTexture"),K._colorsTexture!==null&&Te.setValue(B,"batchingColorTexture",K._colorsTexture,ie));let gn=$.morphAttributes;if((gn.position!==void 0||gn.normal!==void 0||gn.color!==void 0)&&st.update(K,$,Ti),(xs||Vt.receiveShadow!==K.receiveShadow)&&(Vt.receiveShadow=K.receiveShadow,Te.setValue(B,"receiveShadow",K.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&F.environment!==null&&(yi.envMapIntensity.value=F.environmentIntensity),yi.dfgLUT!==void 0&&(yi.dfgLUT.value=eM()),xs){if(Te.setValue(B,"toneMappingExposure",C.toneMappingExposure),Vt.needsLights&&qm(yi,zs),Et&&X.fog===!0&&yt.refreshFogUniforms(yi,Et),yt.refreshMaterialUniforms(yi,X,J,Z,A.state.transmissionRenderTarget[w.id]),Vt.needsLights&&Vt.numLightProbeGrids>0){let Je=M,mi=0;for(let Gn of A.state.lightProbeGridArray)Gn.texture!==null&&(Je.textures[mi]=Gn.texture,Je.min[mi]=Gn.boundingBox.min,Je.max[mi]=Gn.boundingBox.max,Je.resolution[mi]=Gn.resolution,mi++);for(let Gn in Je)Je[Gn].length=mi;yi.probesSH.value=Je.textures,yi.probesMin.value=Je.min,yi.probesMax.value=Je.max,yi.probesResolution.value=Je.resolution}io.upload(B,dd(Vt),yi,ie)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(io.upload(B,dd(Vt),yi,ie),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Te.setValue(B,"center",K.center),Te.setValue(B,"modelViewMatrix",K.modelViewMatrix),Te.setValue(B,"normalMatrix",K.normalMatrix),Te.setValue(B,"modelMatrix",K.matrixWorld),X.uniformsGroups!==void 0){let Je=X.uniformsGroups;for(let mi=0,Gn=Je.length;mi<Gn;mi++){let gd=Je[mi];qt.update(gd,Ti),qt.bind(gd,Ti)}}return Ti}function qm(w,F){w.ambientLightColor.needsUpdate=F,w.lightProbe.needsUpdate=F,w.sunLights.needsUpdate=F,w.sunLightShadows.needsUpdate=F,w.directionalLights.needsUpdate=F,w.directionalLightShadows.needsUpdate=F,w.pointLights.needsUpdate=F,w.pointLightShadows.needsUpdate=F,w.spotLights.needsUpdate=F,w.spotLightShadows.needsUpdate=F,w.rectAreaLights.needsUpdate=F,w.hemisphereLights.needsUpdate=F}function Ym(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return it},this.setRenderTargetTextures=function(w,F,$){let X=Jt.get(w);X.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Jt.get(w.texture).__webglTexture=F,Jt.get(w.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:$,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,F){let $=Jt.get(w);$.__webglFramebuffer=F,$.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(w,F=0,$=0){it=w,H=F,G=$;let X=null,K=!1,Et=!1;if(w){let St=Jt.get(w);if(St.__useDefaultFramebuffer!==void 0){Tt.bindFramebuffer(B.FRAMEBUFFER,St.__webglFramebuffer),rt.copy(w.viewport),Ct.copy(w.scissor),Xt=w.scissorTest,Tt.viewport(rt),Tt.scissor(Ct),Tt.setScissorTest(Xt),W=-1;return}else if(St.__webglFramebuffer===void 0)ie.setupRenderTarget(w);else if(St.__hasExternalTextures)ie.rebindTextures(w,Jt.get(w.texture).__webglTexture,Jt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let ae=w.depthTexture;if(St.__boundDepthTexture!==ae){if(ae!==null&&Jt.has(ae)&&(w.width!==ae.image.width||w.height!==ae.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ie.setupDepthRenderbuffer(w)}}let Lt=w.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(Et=!0);let Ht=Jt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ht[F])?X=Ht[F][$]:X=Ht[F],K=!0):w.samples>0&&ie.useMultisampledRTT(w)===!1?X=Jt.get(w).__webglMultisampledFramebuffer:Array.isArray(Ht)?X=Ht[$]:X=Ht,rt.copy(w.viewport),Ct.copy(w.scissor),Xt=w.scissorTest}else rt.copy(Bt).multiplyScalar(J).floor(),Ct.copy(Ut).multiplyScalar(J).floor(),Xt=Yt;if($!==0&&(X=q),Tt.bindFramebuffer(B.FRAMEBUFFER,X)&&Tt.drawBuffers(w,X),Tt.viewport(rt),Tt.scissor(Ct),Tt.setScissorTest(Xt),K){let St=Jt.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+F,St.__webglTexture,$)}else if(Et){let St=F;for(let Lt=0;Lt<w.textures.length;Lt++){let Ht=Jt.get(w.textures[Lt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Lt,Ht.__webglTexture,$,St)}}else if(w!==null&&$!==0){let St=Jt.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,St.__webglTexture,$)}W=-1};function md(w){let F=Jt.get(w);return(F.__readFormat!==w.format||F.__readType!==w.type)&&(F.__readFormat=w.format,F.__readType=w.type,F.__formatReadable=Ue.textureFormatReadable(w.format),F.__typeReadable=Ue.textureTypeReadable(w.type)),F}this.readRenderTargetPixels=function(w,F,$,X,K,Et,zt,St=0){if(!(w&&w.isWebGLRenderTarget)){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=Jt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&zt!==void 0&&(Lt=Lt[zt],Array.isArray(Lt)&&(Lt=Lt[0])),Lt){Tt.bindFramebuffer(B.FRAMEBUFFER,Lt);try{let Ht=w.textures[St],ae=Ht.format,ve=Ht.type;w.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+St);let Gt=md(Ht);if(Gt.__formatReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Gt.__typeReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=w.width-X&&$>=0&&$<=w.height-K&&B.readPixels(F,$,X,K,dt.convert(ae),dt.convert(ve),Et)}finally{let Ht=it!==null?Jt.get(it).__webglFramebuffer:null;Tt.bindFramebuffer(B.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(w,F,$,X,K,Et,zt,St=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=Jt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&zt!==void 0&&(Lt=Lt[zt],Array.isArray(Lt)&&(Lt=Lt[0])),Lt)if(F>=0&&F<=w.width-X&&$>=0&&$<=w.height-K){Tt.bindFramebuffer(B.FRAMEBUFFER,Lt);let Ht=w.textures[St],ae=Ht.format,ve=Ht.type;w.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+St);let Gt=md(Ht);if(Gt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Gt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Me=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Me),B.bufferData(B.PIXEL_PACK_BUFFER,Et.byteLength,B.STREAM_READ),B.readPixels(F,$,X,K,dt.convert(ae),dt.convert(ve),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let si=it!==null?Jt.get(it).__webglFramebuffer:null;Tt.bindFramebuffer(B.FRAMEBUFFER,si);let ke=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Np(B,ke,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Me),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Et),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Me),B.deleteSync(ke),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,F=null,$=0){let X=Math.pow(2,-$),K=Math.floor(w.image.width*X),Et=Math.floor(w.image.height*X),zt=F!==null?F.x:0,St=F!==null?F.y:0;ie.setTexture2D(w,0),B.copyTexSubImage2D(B.TEXTURE_2D,$,0,0,zt,St,K,Et),Tt.unbindTexture()},this.copyTextureToTexture=function(w,F,$=null,X=null,K=0,Et=0){let zt,St,Lt,Ht,ae,ve,Gt,Me,si,ke=w.isCompressedTexture?w.mipmaps[Et]:w.image;if($!==null)zt=$.max.x-$.min.x,St=$.max.y-$.min.y,Lt=$.isBox3?$.max.z-$.min.z:1,Ht=$.min.x,ae=$.min.y,ve=$.isBox3?$.min.z:0;else{let Te=Math.pow(2,-K);zt=Math.floor(ke.width*Te),St=Math.floor(ke.height*Te),w.isDataArrayTexture?Lt=ke.depth:w.isData3DTexture?Lt=Math.floor(ke.depth*Te):Lt=1,Ht=0,ae=0,ve=0}X!==null?(Gt=X.x,Me=X.y,si=X.z):(Gt=0,Me=0,si=0);let Fe=dt.convert(F.format),wi=dt.convert(F.type),Vt;F.isData3DTexture?(ie.setTexture3D(F,0),Vt=B.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(ie.setTexture2DArray(F,0),Vt=B.TEXTURE_2D_ARRAY):(ie.setTexture2D(F,0),Vt=B.TEXTURE_2D),Tt.activeTexture(B.TEXTURE0),Tt.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,F.flipY),Tt.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),Tt.pixelStorei(B.UNPACK_ALIGNMENT,F.unpackAlignment);let ki=Tt.getParameter(B.UNPACK_ROW_LENGTH),Ce=Tt.getParameter(B.UNPACK_IMAGE_HEIGHT),ks=Tt.getParameter(B.UNPACK_SKIP_PIXELS),Ti=Tt.getParameter(B.UNPACK_SKIP_ROWS),Ya=Tt.getParameter(B.UNPACK_SKIP_IMAGES);Tt.pixelStorei(B.UNPACK_ROW_LENGTH,ke.width),Tt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ke.height),Tt.pixelStorei(B.UNPACK_SKIP_PIXELS,Ht),Tt.pixelStorei(B.UNPACK_SKIP_ROWS,ae),Tt.pixelStorei(B.UNPACK_SKIP_IMAGES,ve);let xs=w.isDataArrayTexture||w.isData3DTexture,zs=F.isDataArrayTexture||F.isData3DTexture;if(w.isDepthTexture){let Te=Jt.get(w),yi=Jt.get(F),gn=Jt.get(Te.__renderTarget),Je=Jt.get(yi.__renderTarget);Tt.bindFramebuffer(B.READ_FRAMEBUFFER,gn.__webglFramebuffer),Tt.bindFramebuffer(B.DRAW_FRAMEBUFFER,Je.__webglFramebuffer);for(let mi=0;mi<Lt;mi++)xs&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Jt.get(w).__webglTexture,K,ve+mi),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Jt.get(F).__webglTexture,Et,si+mi)),B.blitFramebuffer(Ht,ae,Ht+zt,ae+St,Gt,Me,Gt+zt,Me+St,B.DEPTH_BUFFER_BIT,B.NEAREST);Tt.bindFramebuffer(B.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(K!==0||w.isRenderTargetTexture||Jt.has(w)){let Te=Jt.get(w),yi=Jt.get(F);Tt.bindFramebuffer(B.READ_FRAMEBUFFER,R),Tt.bindFramebuffer(B.DRAW_FRAMEBUFFER,I);for(let gn=0;gn<Lt;gn++)xs?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Te.__webglTexture,K,ve+gn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Te.__webglTexture,K),zs?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,yi.__webglTexture,Et,si+gn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,yi.__webglTexture,Et),K!==0?B.blitFramebuffer(Ht,ae,Ht+zt,ae+St,Gt,Me,Gt+zt,Me+St,B.COLOR_BUFFER_BIT,B.NEAREST):zs?B.copyTexSubImage3D(Vt,Et,Gt,Me,si+gn,Ht,ae,zt,St):B.copyTexSubImage2D(Vt,Et,Gt,Me,Ht,ae,zt,St);Tt.bindFramebuffer(B.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else zs?w.isDataTexture||w.isData3DTexture?B.texSubImage3D(Vt,Et,Gt,Me,si,zt,St,Lt,Fe,wi,ke.data):F.isCompressedArrayTexture?B.compressedTexSubImage3D(Vt,Et,Gt,Me,si,zt,St,Lt,Fe,ke.data):B.texSubImage3D(Vt,Et,Gt,Me,si,zt,St,Lt,Fe,wi,ke):w.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Et,Gt,Me,zt,St,Fe,wi,ke.data):w.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Et,Gt,Me,ke.width,ke.height,Fe,ke.data):B.texSubImage2D(B.TEXTURE_2D,Et,Gt,Me,zt,St,Fe,wi,ke);Tt.pixelStorei(B.UNPACK_ROW_LENGTH,ki),Tt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ce),Tt.pixelStorei(B.UNPACK_SKIP_PIXELS,ks),Tt.pixelStorei(B.UNPACK_SKIP_ROWS,Ti),Tt.pixelStorei(B.UNPACK_SKIP_IMAGES,Ya),Et===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&B.generateMipmap(Vt),Tt.unbindTexture()},this.initRenderTarget=function(w){Jt.get(w).__webglFramebuffer===void 0&&ie.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?ie.setTextureCube(w,0):w.isData3DTexture?ie.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?ie.setTexture2DArray(w,0):ie.setTexture2D(w,0),Tt.unbindTexture()},this.resetState=function(){H=0,G=0,it=null,Tt.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=be._getDrawingBufferColorSpace(t),e.unpackColorSpace=be._getUnpackColorSpace()}};var ne=(n,t,e="",i="")=>({id:n,label:t,lines:e?e.split("|"):[],fx:i}),os=(n,t="\u5BBF\u820E\u306E\u7121\u7DDA\u3067\u9023\u7D61\u3092\u53D7\u3051\u308B")=>ne("radio",t,n),sr=n=>os(n,"\u5BBF\u820E\u306E\u7121\u7DDA\u3067\u696D\u52D9\u5831\u544A"),rr=n=>ne("camera","\u706F\u53F0\u3092\u4E0A\u308A\u3001\u5317\u306E\u6D77\u3092\u64AE\u5F71\u3059\u308B",n,"photo"),so=n=>ne("bed","\u5BBF\u820E\u306E\u30D9\u30C3\u30C9\u3067\u4F11\u3080",n,"sleep"),xf=["","\u7740\u4EFB","\u6F02\u7740\u7269","\u6D6E\u4E0A","\u5FD8\u308C\u7269","\u9759\u6C34","\u5E30\u308A\u652F\u5EA6","\u5E72\u6F6E"],_f=["\u4E00\u65E5\u76EE\u3002\u8239\u9154\u3044\u304C\u6CBB\u3063\u305F\u3002\u6D77\u3092\u4E00\u679A\u64AE\u308B\u3060\u3051\u3067\u3001\u4E00\u9031\u9593\u3067\u516B\u5341\u4E07\u3002\u5E30\u3063\u305F\u3089\u6BCD\u3055\u3093\u306E\u5E97\u306E\u96E8\u6F0F\u308A\u3092\u76F4\u3057\u3066\u3084\u308D\u3046\u3002\u3053\u3093\u306A\u697D\u306A\u4ED5\u4E8B\u3001\u8AB0\u306B\u3082\u6559\u3048\u305F\u304F\u306A\u3044\u3002","\u4E8C\u65E5\u76EE\u3002\u897F\u306E\u6D5C\u3067\u30B4\u30DF\u62FE\u3044\u3002\u888B\u306B\u65E5\u4ED8\u3092\u66F8\u3051\u3068\u8A00\u308F\u308C\u305F\u3002\u5199\u771F\u306E\u53F3\u4E0B\u306B\u5F71\u3002\u96F2\u304B\u3068\u601D\u3063\u3066\u7A7A\u3092\u898B\u305F\u3089\u3001\u96F2\u306A\u3093\u304B\u3072\u3068\u3064\u3082\u306A\u304B\u3063\u305F\u3002","\u4E09\u65E5\u76EE\u3002\u9BE8\u3002\u3042\u3093\u306A\u5927\u304D\u3055\u3001\u3042\u308A\u5F97\u306A\u3044\u3002\u7121\u7DDA\u306E\u5411\u3053\u3046\u3067\u8AB0\u304B\u304C\u300C\u4E88\u5B9A\u3088\u308A\u516D\u79D2\u65E9\u3044\u300D\u3068\u8A00\u3063\u305F\u3002\u4F55\u306E\u4E88\u5B9A\u3060\u3002\u306A\u305C\u8AB0\u3082\u9A5A\u304B\u306A\u3044\uFF1F","\u56DB\u65E5\u76EE\u3002\u5348\u524D\u4E8C\u6642\u3001\u5E8A\u306E\u4E0B\u3067\u6B6F\u8ECA\u306E\u97F3\u3002\u6795\u3092\u901A\u3057\u3066\u6B6F\u306B\u97FF\u304F\u3002\u5916\u306B\u51FA\u305F\u3002\u6D77\u306E\u5E95\u3067\u767D\u3044\u5149\u304C\u3072\u3068\u3064\u3001\u70B9\u3044\u305F\u308A\u6D88\u3048\u305F\u308A\u3057\u3066\u3044\u305F\u3002","\u4E94\u65E5\u76EE\u3002\u6CE2\u304C\u6B62\u307E\u3063\u305F\u3002\u64AE\u5F71\u6642\u523B\u3074\u3063\u305F\u308A\u3060\u3002\u3053\u308C\u306F\u4F55\u304B\u306E\u5B9F\u9A13\u3058\u3083\u306A\u3044\u306E\u304B\u3002\u6BCE\u671D\u3001\u5FC5\u305A\u5922\u3092\u898B\u305F\u304B\u8A0A\u304B\u308C\u308B\u3002\u88AB\u9A13\u8005\u306F\u6D77\u304B\u3001\u305D\u308C\u3068\u3082\u3001","\u516D\u65E5\u76EE\u3002\u6D77\u4E2D\u306E\u5149\u304C\u5897\u3048\u305F\u3002\u76EE\u3092\u3064\u3076\u3063\u3066\u3082\u683C\u5B50\u304C\u713C\u304D\u4ED8\u3044\u3066\u6D88\u3048\u306A\u3044\u3002\u3042\u3068\u4E00\u65E5\u3002\u660E\u65E5\u3055\u3048\u7D42\u308F\u308C\u3070\u5E30\u308C\u308B\u3002\u65E9\u304F\u5E30\u308A\u305F\u3044\u3002","\u4E03\u65E5\u76EE\u3002\u6D77\u6C34\u304C\u5168\u90E8\u6D88\u3048\u305F\u3002\u5317\u306E\u6D77\u5E95\u306B\u6249\u3002\u7121\u7DDA\u306E\u7537\u304C\u305D\u3053\u307E\u3067\u6B69\u3044\u3066\u6765\u3044\u3068\u8A00\u3046\u3002\u8239\u306F\u3069\u3046\u3057\u305F\u3068\u8A0A\u3044\u305F\u3089\u3001\u8FCE\u3048\u306F\u3082\u3046\u4E0B\u306B\u3044\u308B\u3068\u3002\u3044\u307E\u3001\u6249\u304C\u5185\u5074\u304B\u3089"].map(n=>"\u624B\u5E33\u3000\uFF0F\u3000\u4F50\u4F2F \u6E4A>"+n),S0=["\u6C42\u4EBA\u7968>\u96E2\u5CF6\u3067\u306E\u5B9A\u70B9\u64AE\u5F71\u3002\u5B9F\u50CD\u4E00\u65E5\u4E00\u679A\u3001\u4E03\u65E5\u9593\u3002\u98DF\u4F4F\u30FB\u5F80\u5FA9\u9001\u8FCE\u4ED8\u304D\u3002\u5831\u916C\u516B\u5341\u4E07\u5186\u3002","\u8239\u9577>\u3042\u308C\u304C\u51EA\u5F85\u3061\u3060\u3002\u4E09\u5341\u5E74\u524D\u306B\u822A\u8DEF\u304C\u5909\u308F\u3063\u3066\u304B\u3089\u3001\u3042\u306E\u706F\u3092\u76EE\u5370\u306B\u3059\u308B\u8239\u306F\u4E00\u96BB\u3082\u306A\u3044\u3002","\u8239\u9577>\u685F\u6A4B\u3092\u307E\u3063\u3059\u3050\u884C\u3063\u305F\u3089\u5BBF\u820E\u3060\u3002\u7121\u7DDA\u3092\u53D6\u3063\u3066\u304F\u308C\u3002\u3042\u3068\u306F\u5148\u65B9\u304C\u6559\u3048\u3066\u304F\u308C\u308B\u3002","\u4E03\u65E5\u9593\u3002\u6D77\u3092\u773A\u3081\u3066\u66AE\u3089\u3059\u306E\u3082\u3001\u60AA\u304F\u306A\u3044\u3002"],ei=[null,[os("\u7121\u7DDA\u3000\u9AD8\u702C>\u3053\u3061\u3089\u89B3\u6E2C\u90E8\u3001\u9AD8\u702C\u3067\u3059\u3002\u51EA\u5F85\u3061\u706F\u53F0\u3001\u5FDC\u7B54\u9858\u3044\u307E\u3059\u3002\u3053\u3061\u3089\u306E\u58F0\u306F\u805E\u3053\u3048\u307E\u3059\u304B\uFF1F|\u805E\u3053\u3048\u307E\u3059\u3002\u4ECA\u65E5\u304B\u3089\u304A\u4E16\u8A71\u306B\u306A\u308A\u307E\u3059\u3002|\u7121\u7DDA\u3000\u9AD8\u702C>\u822A\u6D77\u3001\u304A\u75B2\u308C\u3055\u307E\u3067\u3057\u305F\u3002\u3053\u308C\u304B\u3089\u4E03\u65E5\u9593\u3001\u706F\u53F0\u306E\u5317\u5074\u304B\u3089\u6D77\u306E\u5199\u771F\u3092\u6BCE\u65E5\u4E00\u679A\u3001\u304A\u9858\u3044\u3057\u307E\u3059\u3002|\u7121\u7DDA\u3000\u9AD8\u702C>\u64AE\u5F71\u3068\u5831\u544A\u304C\u6E08\u3081\u3070\u3001\u3042\u3068\u306F\u81EA\u7531\u6642\u9593\u3067\u3059\u3002\u5CF6\u306B\u3044\u308B\u306E\u306F\u3042\u306A\u305F\u3060\u3051\u3067\u3059\u304B\u3089\u3001\u8DB3\u5143\u306B\u306F\u5341\u5206\u304A\u6C17\u3092\u3064\u3051\u3066\u3002|\u7121\u7DDA\u3000\u9AD8\u702C>\u307E\u305A\u306F\u5BDD\u5177\u3068\u53F0\u6240\u306E\u78BA\u8A8D\u3092\u3002\u8239\u9577\u304C\u7F6E\u3044\u305F\u98DF\u6599\u3082\u904B\u3073\u8FBC\u3093\u3067\u304F\u3060\u3055\u3044\u3002"),ne("bed","\u5BBF\u820E\u306E\u30D9\u30C3\u30C9\u3092\u78BA\u8A8D\u3059\u308B","\u30B7\u30FC\u30C4\u304C\u4E7E\u3044\u3066\u3044\u308B\u3002\u6795\u306B\u3001\u6D17\u3044\u305F\u3066\u306E\u77F3\u9E78\u306E\u5302\u3044\u3002|\u68DA\u306E\u9685\u306B\u300C\u671D\u306F\u7121\u7DDA\u3002\u591C\u306F\u6D88\u706F\u300D\u3068\u925B\u7B46\u3067\u66F8\u3044\u3066\u3042\u308B\u3002"),ne("sink","\u53F0\u6240\u306E\u6C34\u9053\u3092\u78BA\u8A8D\u3059\u308B","\u2026\u2026\u3057\u3087\u3063\u3071\u3044\u3002|\u5C11\u3057\u6D41\u3057\u7D9A\u3051\u308B\u3068\u3001\u900F\u660E\u306A\u51B7\u305F\u3044\u6C34\u306B\u5909\u308F\u3063\u305F\u3002"),ne("food","\u685F\u6A4B\u306E\u98DF\u6599\u7BB1\u3092\u904B\u3076","\u4FDD\u5B58\u98DF\u3001\u4E7E\u30D1\u30F3\u3001\u679C\u7269\u3002\u304D\u3063\u3061\u308A\u4E03\u65E5\u5206\u3060\u3002|\u7DCA\u6025\u7528\u306E\u6C34\u3060\u3051\u3001\u3069\u3046\u3044\u3046\u308F\u3051\u304B\u4E8C\u4EBA\u5206\u3042\u308B\u3002"),ne("pantry","\u53F0\u6240\u306E\u68DA\u306B\u98DF\u6599\u3092\u3057\u307E\u3046","\u7F36\u8A70\u306E\u30E9\u30D9\u30EB\u3092\u624B\u524D\u306B\u5411\u3051\u3066\u4E26\u3079\u305F\u3002\u3053\u308C\u3067\u4E00\u9031\u9593\u306F\u56F0\u3089\u306A\u3044\u3002"),ne("album","\u7121\u7DDA\u673A\u306E\u96A3\u3067\u64AE\u5F71\u624B\u9806\u3092\u8AAD\u3080","\u64AE\u5F71\u8981\u9818>\u5317\u5074\u306E\u4E09\u811A\u306B\u5099\u3048\u4ED8\u3051\u306E\u30AB\u30E1\u30E9\u3092\u4F7F\u3046\u3053\u3068\u3002\u6C34\u5E73\u7DDA\u3092\u5165\u308C\u3001\u4E2D\u592E\u306E\u6E2C\u5B9A\u57DF\u304B\u3089\u5916\u308C\u306A\u3044\u3053\u3068\u3002|\u64AE\u5F71\u8981\u9818>\uFF25\u3067\u69CB\u3048\u3001\u30DE\u30A6\u30B9\u304B\u65B9\u5411\u30AD\u30FC\u3067\u5411\u304D\u3092\u8ABF\u6574\u3002\uFF37\uFF33\u3067\u500D\u7387\u3001\uFF21\uFF24\u3067\u30D4\u30F3\u30C8\u3092\u5408\u308F\u305B\u3001\uFF25\u3067\u64AE\u5F71\u3002\u30DB\u30A4\u30FC\u30EB\u3067\u3082\u8ABF\u6574\u3067\u304D\u308B\u3002\u64AE\u5F71\u5F8C\u306F\u3053\u306E\u53F0\u5E33\u3067\u8A18\u9332\u3092\u95B2\u89A7\u3067\u304D\u308B\u3002|\u64AE\u5F71\u8981\u9818>\u706F\u53F0\u306F\u5BBF\u820E\u306E\u88CF\u624B\u3002\u968E\u6BB5\u306F\u5165\u53E3\u306B\u8E0F\u307F\u8FBC\u3080\u3053\u3068\u3002\u5E30\u308A\u306F\u5357\u5074\u306E\u5E8A\u306B\u3042\u308B\u964D\u308A\u53E3\u3078\u3002"),ne("motor","\u6771\u306E\u767A\u96FB\u6A5F\u5C0F\u5C4B\u3067\u96FB\u5727\u3092\u78BA\u8A8D","\u91DD\u306F\u7DD1\u306E\u5E2F\u306E\u4E2D\u3002\u306A\u304B\u306A\u304B\u5927\u304D\u306A\u97F3\u3060\u3002|\u9001\u96FB\u5148\u306F\u5BBF\u820E\u3001\u706F\u53F0\u3001\u5009\u5EAB\u3002\u305D\u308C\u3068\u3001\u8A18\u53F7\u304C\u5857\u308A\u3064\u3076\u3055\u308C\u305F\u592A\u3044\u30B1\u30FC\u30D6\u30EB\u304C\u4E00\u672C\u3002"),rr("\u4E00\u9762\u306E\u6D77\u3002\u8239\u5F71\u3082\u3001\u98DB\u884C\u6A5F\u96F2\u3082\u306A\u3044\u3002|\u3042\u305D\u3053\u304C\u4E16\u754C\u306E\u7AEF\u3060\u3068\u8A00\u308F\u308C\u305F\u3089\u3001\u4FE1\u3058\u3066\u3057\u307E\u3044\u305D\u3046\u3060\u3002"),sr("\u64AE\u5F71\u304C\u7D42\u308F\u308A\u307E\u3057\u305F\u3002\u7279\u306B\u5909\u308F\u3063\u305F\u3053\u3068\u306F\u3042\u308A\u307E\u305B\u3093\u3002|\u7121\u7DDA\u3000\u9AD8\u702C>\u78BA\u8A8D\u3057\u307E\u3057\u305F\u3002\u3053\u308C\u3092\u57FA\u6E96\u3068\u3057\u307E\u3059\u3002\u660E\u65E5\u3082\u540C\u3058\u5834\u6240\u304B\u3089\u304A\u9858\u3044\u3057\u307E\u3059\u3002|\u3042\u306E\u3001\u672C\u5F53\u306B\u3053\u308C\u3060\u3051\u3067\u3044\u3044\u3093\u3067\u3059\u304B\u3002|\u7121\u7DDA\u3000\u9AD8\u702C>\u3048\u3048\u3002\u4F55\u3082\u306A\u3044\u3001\u3068\u3044\u3046\u306E\u3082\u5927\u5207\u306A\u8A18\u9332\u3067\u3059\u3002\u6D88\u706F\u306F\u30D9\u30C3\u30C9\u304B\u3089\u3069\u3046\u305E\u3002\u3088\u3044\u591C\u3092\u3002"),so("\u98A8\u304C\u7159\u7A81\u3092\u9CF4\u3089\u3057\u3066\u3044\u308B\u3002|\u6CE2\u306E\u6570\u3092\u6570\u3048\u3066\u3044\u305F\u3089\u3001\u3044\u3064\u306E\u307E\u306B\u304B\u7720\u3063\u3066\u3044\u305F\u3002")],[os("\u7121\u7DDA\u3000\u9AD8\u702C>\u304A\u306F\u3088\u3046\u3054\u3056\u3044\u307E\u3059\u3002\u3088\u304F\u7720\u308C\u307E\u3057\u305F\u304B\u3002\u5922\u306F\u3054\u89A7\u306B\uFF1F|\u3044\u3048\u3001\u3050\u3063\u3059\u308A\u3067\u3059\u3002|\u7121\u7DDA\u3000\u9AD8\u702C>\u7D50\u69CB\u3067\u3059\u3002\u4ECA\u65E5\u306F\u897F\u306E\u6D5C\u3092\u3072\u3068\u901A\u308A\u6B69\u3044\u3066\u3001\u6F02\u7740\u7269\u3092\u56DE\u53CE\u3057\u3066\u304F\u3060\u3055\u3044\u3002\u5009\u5EAB\u524D\u306B\u56DE\u53CE\u7BB1\u304C\u3042\u308A\u307E\u3059\u3002|\u7121\u7DDA\u3000\u9AD8\u702C>\u3069\u3053\u304B\u3089\u6D41\u308C\u3066\u304D\u305F\u3082\u306E\u3067\u3082\u3001\u5CF6\u306B\u3042\u308B\u3046\u3061\u306F\u79C1\u305F\u3061\u306E\u8CAC\u4EFB\u3067\u3059\u3002"),ne("bottle","\u897F\u306E\u6D5C\u3067\u30D7\u30E9\u30B9\u30C1\u30C3\u30AF\u5BB9\u5668\u3092\u62FE\u3046","\u4E2D\u306B\u7802\u304C\u8A70\u307E\u3063\u3066\u3001\u6301\u3061\u4E0A\u3052\u308B\u3068\u305A\u3063\u3057\u308A\u91CD\u3044\u3002|\u30E9\u30D9\u30EB\u306B\u306F\u3001\u3046\u3061\u306E\u8FD1\u6240\u306E\u30B9\u30FC\u30D1\u30FC\u306E\u540D\u524D\u304C\u3042\u3063\u305F\u3002"),ne("can","\u6D5C\u6CBF\u3044\u3092\u5317\u3078\u9032\u307F\u3001\u7A7A\u304D\u7F36\u3092\u62FE\u3046","\u8C9D\u304C\u3073\u3063\u3057\u308A\u4ED8\u3044\u3066\u3044\u308B\u3002\u98F2\u307F\u53E3\u306B\u3001\u5C0F\u3055\u306A\u87F9\u304C\u631F\u307E\u3063\u3066\u3044\u305F\u3002|\u305D\u3063\u3068\u5916\u3057\u3066\u3001\u6C34\u8FBA\u306B\u9003\u304C\u3057\u305F\u3002"),ne("bag","\u5317\u897F\u306E\u5CA9\u5834\u3067\u888B\u3092\u56DE\u53CE\u3059\u308B","\u6D77\u85FB\u306B\u7D61\u307E\u3063\u305F\u888B\u3092\u5F15\u304D\u5265\u304C\u3057\u305F\u3002|\u6C34\u306E\u4E2D\u3067\u306F\u3001\u307E\u308B\u3067\u751F\u304D\u7269\u307F\u305F\u3044\u306B\u81A8\u3089\u3093\u3067\u3044\u305F\u3002"),ne("bin","\u897F\u5009\u5EAB\u306E\u56DE\u53CE\u7BB1\u306B\u5165\u308C\u308B","\u84CB\u306E\u88CF\u306B\u7D30\u304B\u3044\u6B63\u306E\u5B57\u3002\u6570\u3048\u5207\u308C\u306A\u3044\u3002|\u6700\u5F8C\u306E\u4E00\u753B\u3060\u3051\u3001\u307E\u3060\u30A4\u30F3\u30AF\u304C\u4E7E\u3044\u3066\u3044\u306A\u3044\u3002"),rr("\u2026\u2026\u3093\uFF1F\u3000\u6D77\u9762\u306E\u4E0B\u3001\u9ED2\u3044\u3068\u3053\u308D\u3002|\u30EC\u30F3\u30BA\u304B\u3089\u76EE\u3092\u96E2\u3059\u3068\u3001\u5F71\u306A\u3093\u3066\u3069\u3053\u306B\u3082\u306A\u3044\u3002"),ne("album","\u53F0\u5E33\u3067\u6628\u65E5\u306E\u6D77\u3068\u898B\u6BD4\u3079\u308B","\u6628\u65E5\u306F\u306A\u3044\u3002\u67D3\u307F\u306A\u3089\u540C\u3058\u3068\u3053\u308D\u306B\u51FA\u308B\u306F\u305A\u3060\u3002|\u7AEF\u304B\u3089\u7AEF\u307E\u3067\u3001\u3069\u308C\u3060\u3051\u306E\u9577\u3055\u304C\u3042\u308B\u3093\u3060\u308D\u3046\u3002","compare"),sr("\u6D77\u306E\u4E0B\u306B\u3001\u4F55\u304B\u5199\u3063\u3066\u3044\u307E\u3059\u3002\u5927\u304D\u306A\u5F71\u307F\u305F\u3044\u306A\u2026\u2026\u3002|\u7121\u7DDA\u3000\u9AD8\u702C>\u306F\u3044\u3002\u554F\u984C\u3042\u308A\u307E\u305B\u3093\u3002|\u4F55\u304B\u306E\u7FA4\u308C\u3067\u3059\u304B\uFF1F\u3000\u8239\u306A\u3089\u3001\u6D45\u702C\u306B\u8FD1\u3059\u304E\u308B\u3093\u3058\u3083\u3002|\u7121\u7DDA\u3000\u9AD8\u702C>\u5199\u771F\u306B\u306F\u53CE\u307E\u3063\u3066\u3044\u307E\u3059\u306D\u3002\u3067\u3057\u305F\u3089\u3001\u305D\u306E\u307E\u307E\u3067\u3002|\u2026\u2026\u6DF7\u4FE1\u304B\u3002\u5411\u3053\u3046\u304B\u3089\u3082\u3001\u540C\u3058\u6CE2\u306E\u97F3\u304C\u805E\u3053\u3048\u305F\u3002"),so("\u7A93\u306E\u5916\u3067\u3001\u7802\u5229\u3092\u8E0F\u3080\u97F3\u304C\u3057\u305F\u3002|\u4E00\u5EA6\u3060\u3051\u3002\u3042\u3068\u306F\u307E\u305F\u6CE2\u306E\u97F3\u3002")],[os("\u7121\u7DDA\u3000\u9AD8\u702C>\u672C\u65E5\u306F\u64AE\u5F71\u306E\u524D\u306B\u3001\u5317\u306E\u5CAC\u306E\u6F6E\u4F4D\u8A08\u3092\u8AAD\u3093\u3067\u304F\u3060\u3055\u3044\u3002|\u6628\u65E5\u306E\u5F71\u304C\u6C17\u306B\u306A\u308B\u3093\u3067\u3059\u304C\u2026\u2026\u3002|\u7121\u7DDA\u3000\u9AD8\u702C>\u3053\u3061\u3089\u3067\u3082\u7D4C\u904E\u3092\u898B\u3066\u3044\u307E\u3059\u3002\u4ECA\u65E5\u306F\u7279\u306B\u3001\u64AE\u5F71\u53F0\u304B\u3089\u96E2\u308C\u306A\u3044\u3088\u3046\u306B\u3002"),ne("north","\u5317\u306E\u5CAC\u3067\u6F6E\u4F4D\u8A08\u3092\u8ABF\u3079\u308B","\u76EE\u76DB\u308A\u306F\u5E73\u5E38\u3002\u306A\u306E\u306B\u3001\u6FE1\u308C\u305F\u7DDA\u304C\u982D\u306E\u4E0A\u307E\u3067\u7D9A\u3044\u3066\u3044\u308B\u3002|\u9CE5\u304C\u4E00\u6589\u306B\u9678\u306E\u65B9\u3078\u98DB\u3093\u3067\u3044\u3063\u305F\u3002"),rr("\u2026\u2026\u606F\u304C\u3001\u3067\u304D\u306A\u3044\u3002|\u3042\u308C\u3060\u3051\u306E\u3082\u306E\u304C\u3001\u305F\u3063\u305F\u4ECA\u3001\u8DB3\u306E\u4E0B\u306B\u623B\u3063\u3066\u3044\u3063\u305F\u3002|\u706F\u53F0\u306E\u56DE\u8EE2\u97F3\u304C\u6B62\u307E\u3063\u305F\u3002\u5BBF\u820E\u306E\u7A93\u3082\u771F\u3063\u6697\u3060\u3002"),ne("motor","\u6771\u306E\u767A\u96FB\u6A5F\u3092\u8ABF\u3079\u308B","\u904E\u8CA0\u8377\u3002\u5B89\u5168\u88C5\u7F6E\u304C\u4F5C\u52D5\u3057\u3066\u3044\u308B\u3002|\u70B9\u691C\u7968>\u8D64\u3044\u4E88\u5099\u30D2\u30E5\u30FC\u30BA\u306F\u897F\u5009\u5EAB\u306E\u5099\u54C1\u68DA\u3002\u4EA4\u63DB\u5F8C\u306B\u4E3B\u96FB\u6E90\u3092\u623B\u3057\u3001\u685F\u6A4B\u306E\u8A98\u5C0E\u706F\u3092\u78BA\u8A8D\u3002"),ne("fuse","\u897F\u5009\u5EAB\u3067\u4E88\u5099\u30D2\u30E5\u30FC\u30BA\u3092\u53D6\u308B","\u6B8B\u308A\u306F\u4E00\u672C\u3002\u7BB1\u306B\u306F\u300C\u4E09\u65E5\u76EE\u7528\u300D\u3068\u66F8\u3044\u3066\u3042\u308B\u3002|\u2026\u2026\u4E09\u65E5\u76EE\uFF1F"),ne("motor","\u767A\u96FB\u6A5F\u306E\u30D2\u30E5\u30FC\u30BA\u3092\u4EA4\u63DB","\u7126\u3052\u305F\u7AEF\u5B50\u3092\u629C\u3044\u3066\u3001\u65B0\u3057\u3044\u30D2\u30E5\u30FC\u30BA\u3092\u5DEE\u3057\u8FBC\u3093\u3060\u3002"),ne("switch","\u96A3\u306E\u914D\u96FB\u76E4\u3067\u4E3B\u96FB\u6E90\u3092\u623B\u3059","\u2026\u2026\u52D5\u3044\u305F\u3002\u5E8A\u304B\u3089\u4F1D\u308F\u308B\u9707\u3048\u304C\u3001\u307E\u3060\u811A\u306B\u6B8B\u3063\u3066\u3044\u308B\u3002"),ne("pier","\u685F\u6A4B\u306E\u8A98\u5C0E\u706F\u3092\u70B9\u691C\u3059\u308B","\u70B9\u706F\u3057\u3066\u3044\u308B\u3002|\u677F\u306B\u6DF1\u3044\u50B7\u3002\u685F\u6A4B\u306E\u5148\u7AEF\u304C\u3001\u5CF6\u306B\u5411\u304B\u3063\u3066\u6298\u308C\u66F2\u304C\u3063\u3066\u3044\u308B\u3002"),sr("\u30AF\u30B8\u30E9\u3067\u3059\uFF01\u3000\u706F\u53F0\u3088\u308A\u3001\u5CF6\u3088\u308A\u5927\u304D\u306A\u2026\u2026\u3002\u6D77\u304C\u4E38\u3054\u3068\u8D77\u304D\u4E0A\u304C\u3063\u3066\u3001\u305D\u308C\u3067\u3001|\u7121\u7DDA\u3000\u9AD8\u702C>\u5199\u771F\u306F\u64AE\u308C\u307E\u3057\u305F\u304B\u3002|\u2026\u2026\u805E\u3044\u3066\u307E\u3059\uFF1F\u3000\u767A\u96FB\u6A5F\u307E\u3067\u6B62\u307E\u3063\u305F\u3093\u3067\u3059\u3088\u3002|\u7121\u7DDA\u3000\u9AD8\u702C>\u306F\u3044\u3002\u3067\u3059\u304B\u3089\u3001\u505C\u96FB\u306E\u524D\u306B\u5199\u771F\u304C\u64AE\u308C\u305F\u304B\u3069\u3046\u304B\u3092\u4F3A\u3063\u3066\u3044\u307E\u3059\u3002|\u2026\u2026\u64AE\u308C\u307E\u3057\u305F\u3002|\u7121\u7DDA\u3000\u9AD8\u702C>\u52A9\u304B\u308A\u307E\u3059\u3002\u660E\u65E5\u306F\u5009\u5EAB\u306E\u6574\u7406\u3092\u304A\u9858\u3044\u3057\u307E\u3059\u3002"),so("\u76EE\u3092\u3064\u3076\u308B\u305F\u3073\u3001\u3042\u306E\u76EE\u304C\u6D6E\u304B\u3093\u3060\u3002|\u3053\u3063\u3061\u3092\u898B\u3066\u3059\u3089\u3044\u306A\u304B\u3063\u305F\u3002")],[os("\u7121\u7DDA\u3000\u9AD8\u702C>\u897F\u5009\u5EAB\u306E\u901A\u8DEF\u3092\u7A7A\u3051\u3066\u304F\u3060\u3055\u3044\u3002\u6628\u65E5\u306E\u63FA\u308C\u3067\u8377\u5D29\u308C\u3057\u3066\u3044\u308B\u304B\u3082\u3057\u308C\u307E\u305B\u3093\u3002|\u6628\u65E5\u306E\u3053\u3068\u3001\u8AB0\u304B\u8ABF\u3079\u306B\u6765\u308B\u3093\u3067\u3059\u3088\u306D\uFF1F|\u7121\u7DDA\u3000\u9AD8\u702C>\u73FE\u5834\u306B\u306F\u3042\u306A\u305F\u304C\u3044\u3089\u3063\u3057\u3083\u3044\u307E\u3059\u3002\u8A18\u9332\u3092\u7D9A\u3051\u3066\u304F\u3060\u3055\u3044\u3002"),ne("crate","\u897F\u5009\u5EAB\u306E\u6728\u7BB1\u3092\u52D5\u304B\u3059","\u5E8A\u306B\u5F15\u304D\u305A\u3063\u305F\u8DE1\u304C\u3042\u308B\u3002\u68DA\u306E\u5965\u304B\u3089\u3001\u3053\u3053\u307E\u3067\u3002"),ne("rope","\u5009\u5EAB\u306E\u30ED\u30FC\u30D7\u3092\u5DFB\u304D\u53D6\u308B","\u7E04\u306E\u4E0B\u304B\u3089\u3001\u5C0F\u3055\u306A\u9375\u304C\u843D\u3061\u305F\u3002\u30BF\u30B0\u306B\u300C\u4F50\u4F2F\u300D\u3068\u3042\u308B\u3002"),ne("case","\u5965\u306E\u53E4\u3044\u7BB1\u3092\u958B\u3051\u308B",["\u9375\u304C\u5408\u3063\u305F\u3002\u6CB9\u7D19\u306B\u5305\u307E\u308C\u305F\u624B\u5E33\u3068\u3001\u5199\u771F\u306E\u675F\u3002","\u898B\u8FD4\u3057\u306B\u300C\u51EA\u5F85\u3061\u706F\u53F0\u3000\u81E8\u6642\u89B3\u6E2C\u54E1\u3000\u4F50\u4F2F \u6E4A\u300D\u3002\u76F4\u8FD1\u306E\u52E4\u52D9\u306F\u3001\u5148\u9031\u3060\u3002",..._f,"\u2026\u2026\u6700\u5F8C\u306E\u30DA\u30FC\u30B8\u3060\u3051\u3001\u5F37\u3044\u529B\u3067\u30DA\u30F3\u3092\u5F15\u304D\u305A\u3063\u305F\u8DE1\u304C\u3042\u308B\u3002"].join("|")),ne("prints","\u7BB1\u306E\u6A2A\u306B\u3042\u308B\u5199\u771F\u3092\u9806\u306B\u898B\u308B","\u3042\u306E\u30AF\u30B8\u30E9\u3060\u3002\u80F8\u3073\u308C\u306E\u767D\u3044\u50B7\u307E\u3067\u540C\u3058\u3060\u3002|\u6700\u5F8C\u306E\u4E00\u679A\u306B\u3001\u64AE\u5F71\u8005\u306E\u5F71\u304C\u4F38\u3073\u3066\u3044\u308B\u3002\u96A3\u306B\u3082\u3046\u3072\u3068\u3064\u3001\u80CC\u306E\u9AD8\u3044\u5F71\u3002","archive"),ne("ticket","\u5009\u5EAB\u306E\u65C5\u884C\u9784\u3092\u8ABF\u3079\u308B","\u6298\u308A\u7573\u307E\u308C\u305F\u30B7\u30E3\u30C4\u3001\u8CA1\u5E03\u3001\u9375\u675F\u3002\u30DD\u30B1\u30C3\u30C8\u306B\u3001\u5E30\u308A\u306E\u8239\u306E\u4E57\u8239\u5238\u3002|\u4E57\u8239\u65E5\u3001\u5148\u9031\u306E\u65E5\u66DC\u65E5\u3002\u534A\u5238\u304C\u3001\u305D\u306E\u307E\u307E\u4ED8\u3044\u3066\u3044\u308B\u3002|\u4F50\u4F2F\u3055\u3093\u306F\u3001\u3069\u3046\u3084\u3063\u3066\u5E30\u3063\u305F\u3093\u3060\uFF1F"),rr("\u4F55\u3082\u3044\u306A\u3044\u3002\u6628\u65E5\u306E\u3053\u3068\u304C\u5618\u307F\u305F\u3044\u3060\u3002|\u624B\u5E33\u3069\u304A\u308A\u306A\u3089\u3001\u4ECA\u591C\u306F\u2026\u2026\u3002"),sr("\u4F50\u4F2F\u3055\u3093\u3068\u3044\u3046\u4EBA\u3092\u77E5\u3063\u3066\u3044\u307E\u3059\u304B\u3002\u8377\u7269\u304C\u5168\u90E8\u6B8B\u3063\u3066\u307E\u3059\u3002|\u7121\u7DDA\u3000\u9AD8\u702C>\u2026\u2026\u3069\u3061\u3089\u3067\u3001\u305D\u306E\u540D\u524D\u3092\uFF1F|\u5009\u5EAB\u3067\u3059\u3002\u3042\u306E\u4EBA\u306F\u5E30\u308C\u305F\u3093\u3067\u3059\u304B\u3002|\u7121\u7DDA\u3000\u9AD8\u702C>\u524D\u4EFB\u306E\u65B9\u306B\u3064\u3044\u3066\u306F\u3001\u3059\u3067\u306B\u3053\u3061\u3089\u3067\u5BFE\u5FDC\u6E08\u307F\u3067\u3059\u3002\u3042\u306A\u305F\u304C\u6C17\u306B\u3059\u308B\u5FC5\u8981\u306F\u3042\u308A\u307E\u305B\u3093\u3002|\u3060\u3063\u305F\u3089\u672C\u4EBA\u3068\u8A71\u3092\u3055\u305B\u3066\u304F\u3060\u3055\u3044\u3002|\u7121\u7DDA\u3000\u9AD8\u702C>\u660E\u65E5\u306F\u65E9\u3044\u3067\u3059\u3088\u3002\u304A\u4F11\u307F\u304F\u3060\u3055\u3044\u3002"),ne("sink","\u5E8A\u4E0B\u306E\u97F3\u3092\u53F0\u6240\u3067\u78BA\u304B\u3081\u308B","\u2026\u2026\u30B4\u30A6\u30F3\u3002\u2026\u2026\u30B4\u30A6\u30F3\u3002|\u86C7\u53E3\u306E\u5148\u306B\u6E9C\u307E\u3063\u305F\u6EF4\u304C\u3001\u4E00\u62CD\u3054\u3068\u306B\u9707\u3048\u308B\u3002\u767A\u96FB\u6A5F\u3068\u306F\u5168\u304F\u9055\u3046\u5468\u671F\u3060\u3002"),so("\u5348\u524D\u4E8C\u6642\u3002|\u5E8A\u306E\u3059\u3050\u4E0B\u3067\u3001\u5927\u304D\u306A\u3082\u306E\u304C\u304B\u307F\u5408\u3046\u97F3\u304C\u3057\u305F\u3002")],[os("\u7121\u7DDA\u3000\u9AD8\u702C>\u5009\u5EAB\u306B\u89B3\u6E2C\u5668\u304C\u5C4A\u3044\u3066\u3044\u307E\u3059\u3002\u6771\u3001\u897F\u3001\u5317\u306E\u4E09\u5730\u70B9\u3067\u6E2C\u5B9A\u3092\u3002\u9806\u756A\u306F\u304A\u4EFB\u305B\u3057\u307E\u3059\u3002|\u5C4A\u3044\u305F\u3063\u3066\u3001\u8239\u304C\u6765\u305F\u3093\u3067\u3059\u304B\uFF1F|\u7121\u7DDA\u3000\u9AD8\u702C>\u8A2D\u7F6E\u304C\u7D42\u308F\u308C\u3070\u3001\u81EA\u52D5\u3067\u540C\u671F\u304C\u59CB\u307E\u308A\u307E\u3059\u3002\u6C34\u9762\u3092\u3088\u304F\u898B\u3066\u304A\u3044\u3066\u304F\u3060\u3055\u3044\u3002"),ne("kit","\u897F\u5009\u5EAB\u304B\u3089\u89B3\u6E2C\u5668\u3092\u6301\u3061\u51FA\u3059","\u4E09\u811A\u304C\u4E09\u672C\u3002\u68B1\u5305\u6750\u306E\u5185\u5074\u3060\u3051\u3001\u6D77\u6C34\u3067\u6FE1\u308C\u3066\u3044\u308B\u3002|\u53D7\u9818\u66F8\u306B\u3001\u3059\u3067\u306B\u81EA\u5206\u306E\u7F72\u540D\u304C\u3042\u3063\u305F\u3002"),ne("east","\u6771\u5CB8\u306B\u7B2C\u4E00\u89B3\u6E2C\u5668\u3092\u8A2D\u7F6E","\u89B3\u6E2C\u5668 \uFF21>\u6CE2\u9AD8 1.24 m\u3000\u5468\u671F 8.2 \u79D2\u3000\uFF0F\u3000\u5F85\u6A5F|\u76EE\u306E\u524D\u3067\u3046\u306D\u3063\u305F\u6CE2\u304C\u3001\u5CA9\u306B\u767D\u304F\u7815\u3051\u305F\u3002"),ne("west","\u897F\u5CB8\u306B\u7B2C\u4E8C\u89B3\u6E2C\u5668\u3092\u8A2D\u7F6E","\u89B3\u6E2C\u5668 \uFF22>\u6CE2\u9AD8 0.61 m\u3000\u5468\u671F 8.2 \u79D2\u3000\uFF0F\u3000\u5F85\u6A5F|\u6628\u65E5\u307E\u3067\u3042\u308C\u3060\u3051\u3042\u3063\u305F\u6F02\u7740\u7269\u304C\u3001\u3072\u3068\u3064\u3082\u306A\u3044\u3002"),ne("north","\u5317\u306E\u5CAC\u306B\u7B2C\u4E09\u89B3\u6E2C\u5668\u3092\u63A5\u7D9A","\u89B3\u6E2C\u5668 \uFF23>\u5317\u5074\u306E\u4FE1\u53F7\u3092\u6355\u6349\u3002\u767A\u4FE1\u6E90\u306F\u771F\u4E0B\u3001\u6DF1\u5EA6\u4E0D\u660E\u3002"),ne("north","\u6F6E\u4F4D\u8A08\u306E\u5024\u3092\u3082\u3046\u4E00\u5EA6\u78BA\u8A8D","\u89B3\u6E2C\u5668 \uFF23>\u6CE2\u9AD8 0.000 m\u3000\u5468\u671F \u2015\u2015\u3000\uFF0F\u3000\u56FA\u5B9A\u5B8C\u4E86|\u98A8\u306F\u5439\u3044\u3066\u3044\u308B\u3002\u306A\u306E\u306B\u3001\u6CE2\u304C\u4E00\u3064\u3082\u7ACB\u305F\u306A\u3044\u3002|\u6D77\u306B\u6620\u3063\u305F\u96F2\u3060\u3051\u304C\u3001\u3086\u3063\u304F\u308A\u6D41\u308C\u3066\u3044\u308B\u3002"),ne("east","\u6771\u5CB8\u3067\u540C\u671F\u72B6\u614B\u3092\u78BA\u8A8D\u3059\u308B","\u89B3\u6E2C\u5668 \uFF21>\u533A\u753B 04 \u304B\u3089 09\u3001\u6607\u964D\u8A66\u9A13\u306B\u79FB\u884C\u3002|\u6D77\u306B\u3001\u7D99\u304E\u76EE\u304C\u3042\u308B\u3002\u307E\u308B\u3067\u5E8A\u677F\u3060\u3002"),rr("\u4E0A\u304C\u3063\u3066\u3001\u6B62\u307E\u3063\u3066\u3001\u4E0B\u304C\u308B\u3002\u79D2\u91DD\u3068\u3074\u3063\u305F\u308A\u5408\u3063\u3066\u3044\u308B\u3002|\u3053\u306E\u5CF6\u5168\u4F53\u304C\u3001\u4F55\u304B\u306E\u6A5F\u68B0\u306E\u4E0A\u306B\u3042\u308B\u3002"),sr("\u7121\u7DDA\u3000\u9AD8\u702C>\u4ECA\u671D\u306E\u5922\u306E\u3053\u3068\u3092\u4F3A\u3046\u306E\u3092\u5FD8\u308C\u3066\u3044\u307E\u3057\u305F\u3002|\u2026\u2026\u6D77\u3092\u52D5\u304B\u3057\u3066\u308B\u306E\u306F\u3001\u3042\u306A\u305F\u3067\u3059\u304B\uFF1F|\u7121\u7DDA\u3000\u9AD8\u702C>\u79C1\u306B\u3001\u305D\u3093\u306A\u6A29\u9650\u306F\u3042\u308A\u307E\u305B\u3093\u3002|\u6A29\u9650\u3002\u3067\u304D\u306A\u3044\u3001\u3068\u306F\u8A00\u308F\u306A\u304B\u3063\u305F\u3002"),so("\u6CE2\u306E\u306A\u3044\u591C\u304C\u3001\u3053\u308C\u307B\u3069\u9759\u304B\u3060\u3068\u306F\u601D\u308F\u306A\u304B\u3063\u305F\u3002|\u6A5F\u68B0\u306E\u97F3\u3092\u805E\u304B\u306A\u3044\u3088\u3046\u306B\u3001\u8033\u306B\u30BF\u30AA\u30EB\u3092\u62BC\u3057\u5F53\u3066\u305F\u3002")],[os("\u7121\u7DDA\u3000\u9AD8\u702C>\u660E\u65E5\u306E\u9000\u52E4\u306B\u5099\u3048\u3066\u3001\u8A18\u9332\u306E\u6574\u7406\u3092\u304A\u9858\u3044\u3057\u307E\u3059\u3002\u672C\u65E5\u306F\u706F\u53F0\u306E\u70B9\u706F\u5F8C\u306B\u64AE\u5F71\u3092\u3002|\u8FCE\u3048\u306F\u4F55\u6642\u3067\u3059\u304B\uFF1F|\u7121\u7DDA\u3000\u9AD8\u702C>\u6700\u5F8C\u306E\u4E00\u679A\u3092\u53D7\u3051\u53D6\u308A\u6B21\u7B2C\u3001\u3053\u3061\u3089\u304B\u3089\u2026\u2026\u30B6\u30C3\u2026\u2026\u3054\u6848\u5185\u3092\u3002"),ne("album","\u53F0\u5E33\u3067\u4E94\u65E5\u5206\u306E\u5199\u771F\u3092\u6574\u7406","\u6C34\u5E73\u7DDA\u3092\u5408\u308F\u305B\u3066\u91CD\u306D\u308B\u3002\u3069\u306E\u5199\u771F\u3067\u3082\u3001\u5F71\u306E\u4E2D\u5FC3\u306F\u540C\u3058\u3060\u3002|\u30AB\u30E1\u30E9\u304C\u5411\u3044\u3066\u3044\u308B\u306E\u306F\u3001\u6D77\u5E95\u306E\u4E00\u70B9\u3060\u3002","sort"),ne("pack","\u30D9\u30C3\u30C9\u8107\u306E\u9784\u306B\u8377\u7269\u3092\u307E\u3068\u3081\u308B","\u7740\u66FF\u3048\u3002\u5145\u96FB\u5668\u3002\u8CA1\u5E03\u3002\u5E30\u308A\u306E\u5207\u7B26\u3002|\u4F50\u4F2F\u3055\u3093\u306E\u9784\u3068\u3001\u540C\u3058\u8A70\u3081\u65B9\u3060\u3002"),ne("pier","\u685F\u6A4B\u3067\u8FCE\u3048\u306E\u6642\u523B\u8868\u3092\u78BA\u8A8D","\u904B\u822A\u8868>\u51EA\u5F85\u3061\u822A\u8DEF\u3000\u5FA9\u8DEF\u904B\u4F11\u3000\u6B21\u56DE\u5165\u6E2F\u672A\u5B9A|\u7D19\u306E\u88CF\u306F\u771F\u3063\u767D\u3060\u3063\u305F\u3002\u96FB\u8A71\u3082\u901A\u3058\u306A\u3044\u3002"),ne("motor","\u767A\u96FB\u6A5F\u306E\u5730\u4E0B\u9001\u96FB\u3092\u78BA\u8A8D\u3059\u308B","\u9001\u96FB\u91CF\u304C\u30BC\u30ED\u3060\u3002\u306A\u306E\u306B\u3001\u5730\u9762\u304C\u9CF4\u3063\u3066\u3044\u308B\u3002|\u2026\u2026\u9055\u3046\u3002\u91DD\u304C\u9006\u306B\u632F\u308A\u5207\u308C\u3066\u3044\u308B\u3002\u4E0B\u304B\u3089\u3001\u96FB\u6C17\u304C\u6765\u3066\u3044\u308B\u3002"),os("\u5FDC\u7B54\u3057\u3066\u304F\u3060\u3055\u3044\u3002\u685F\u6A4B\u306B\u904B\u4F11\u3063\u3066\u2026\u2026\u3002|\u7121\u7DDA\u3000\u9AD8\u702C>\u2026\u2026\u70B9\u706F\u3001\u78BA\u8A8D\u3002\u305D\u3061\u3089\u304B\u3089\u2026\u2026\u4F55\u5217\u3001\u898B\u3048\u2026\u2026\u307E\u3059\u304B\u3002|\u4F55\u306E\u8A71\u3067\u3059\u304B\uFF1F|\u7121\u7DDA\u3000\u9AD8\u702C>\u5317\u2026\u2026\u6C34\u5E73\u7DDA\u2026\u2026\u7D76\u5BFE\u306B\u3001\u5149\u306E\u4E2D\u2026\u2026\u30B6\u30B6\u30C3\u2026\u2026\u3002","\u7121\u7DDA\u306E\u5468\u6CE2\u6570\u3092\u5408\u308F\u305B\u308B"),rr("\u6D77\u306E\u4E0B\u304B\u3089\u3001\u3053\u3063\u3061\u3092\u898B\u4E0A\u3052\u3066\u3044\u308B\u3002|\u4E00\u3064\u305A\u3064\u6D88\u3048\u3066\u3044\u304F\u3002\u7AEF\u304B\u3089\u9806\u756A\u306B\u3002\u5CF6\u306B\u5411\u304B\u3063\u3066\u3002"),ne("north","\u5317\u306E\u89B3\u6E2C\u5668\u304B\u3089\u6700\u5F8C\u306E\u8A18\u9332\u3092\u56DE\u53CE","\u89B3\u6E2C\u5668 \uFF23>\u925B\u76F4\u5909\u4F4D\u3000\u8A08\u6E2C\u9650\u754C\u3002\u6392\u51FA\u958B\u59CB\u307E\u3067 06:00:00|\u91D1\u5C5E\u306E\u811A\u304C\u3001\u71B1\u304F\u3066\u89E6\u308C\u306A\u3044\u3002\u5730\u9762\u306E\u5965\u3067\u8B66\u7B1B\u304C\u9CF4\u3063\u3066\u3044\u308B\u3002"),sr("\u9AD8\u702C\u3055\u3093\u3002\u304A\u9858\u3044\u3067\u3059\u3001\u4ECA\u3059\u3050\u8FCE\u3048\u3092\u3002|\u7121\u7DDA\u3000\u9AD8\u702C>\u2026\u2026\u671D\u2026\u2026\u5916\u3078\u3002\u8DB3\u5143\u2026\u2026\u3054\u6CE8\u610F\u2026\u2026\u3002|\u7121\u7DDA>\u30B6\u30C3\u2026\u2026\u30B6\u30C3\u2026\u2026\u3002|\u3082\u3046\u8AB0\u3082\u51FA\u306A\u3044\u3002\u660E\u65E5\u3001\u3042\u306E\u624B\u5E33\u306E\u6700\u5F8C\u306E\u30DA\u30FC\u30B8\u306B\u306A\u308B\u3002"),so("\u9784\u3092\u62B1\u3044\u3066\u6A2A\u306B\u306A\u3063\u305F\u3002|\u591C\u660E\u3051\u524D\u3002\u5CF6\u3054\u3068\u5927\u304D\u304F\u50BE\u304F\u5922\u3092\u898B\u305F\u3002|\u5922\u306E\u4E2D\u3067\u3001\u8AB0\u304B\u304C\u5E95\u306E\u6813\u3092\u629C\u3044\u305F\u3002")],[ne("window","\u7A93\u304B\u3089\u5916\u3092\u78BA\u304B\u3081\u308B","\u2026\u2026\u6CE2\u306E\u97F3\u304C\u3057\u306A\u3044\u3002|\u6D77\u304C\u3001\u306A\u3044\u3002"),os("\u7121\u7DDA\u3000\u9AD8\u702C>\u304A\u306F\u3088\u3046\u3054\u3056\u3044\u307E\u3059\u3002\u6700\u5F8C\u306E\u64AE\u5F71\u3092\u304A\u9858\u3044\u3057\u307E\u3059\u3002|\u6D77\u304C\u306A\u3044\u3093\u3067\u3059\u3088\u3002\u4F55\u3092\u64AE\u308C\u3070\u3044\u3044\u3093\u3067\u3059\u304B\u3002|\u7121\u7DDA\u3000\u9AD8\u702C>\u3044\u3064\u3082\u3068\u540C\u3058\u5834\u6240\u3092\u3002\u30EC\u30F3\u30BA\u306E\u4E2D\u5FC3\u306B\u3042\u308B\u3082\u306E\u3092\u3001\u3088\u304F\u899A\u3048\u3066\u304A\u3044\u3066\u304F\u3060\u3055\u3044\u3002"),rr("\u56DB\u89D2\u3044\u3001\u91D1\u5C5E\u306E\u2026\u2026\u6249\u3060\u3002|\u4F50\u4F2F\u3055\u3093\u306E\u5199\u771F\u3068\u540C\u3058\u3002\u7E01\u306E\u767D\u3044\u5149\u304C\u3001\u3053\u3061\u3089\u304B\u3089\u3067\u3082\u898B\u3048\u308B\u3002"),sr("\u7121\u7DDA\u3000\u9AD8\u702C>\u4E03\u679A\u3001\u78BA\u304B\u306B\u53D7\u9818\u3057\u307E\u3057\u305F\u3002\u6700\u5F8C\u306E\u696D\u52D9\u3067\u3059\u3002\u5317\u306E\u5CAC\u304B\u3089\u6D77\u5E95\u306B\u964D\u308A\u3066\u3001\u6249\u307E\u3067\u304A\u8D8A\u3057\u304F\u3060\u3055\u3044\u3002|\u50D5\u3082\u3001\u5BFE\u5FDC\u6E08\u307F\u306B\u3059\u308B\u3093\u3067\u3059\u304B\u3002|\u7121\u7DDA\u3000\u9AD8\u702C>\u2026\u2026\u76F4\u63A5\u304A\u8A71\u3057\u3057\u307E\u3057\u3087\u3046\u3002\u5411\u3053\u3046\u5074\u3067\u3001\u304A\u5F85\u3061\u3057\u3066\u3044\u307E\u3059\u3002"),ne("north","\u5317\u306E\u5CAC\u304B\u3089\u6D77\u5E95\u3078\u306E\u9053\u3092\u63A2\u3059","\u6FE1\u308C\u305F\u5CA9\u808C\u306B\u3001\u767D\u3044\u8A98\u5C0E\u706F\u304C\u7D9A\u3044\u3066\u3044\u308B\u3002|\u9060\u304F\u3067\u4F55\u304B\u304C\u9CF4\u3044\u305F\u3002\u3082\u3046\u6CF3\u3052\u308B\u5834\u6240\u306A\u3093\u3066\u3001\u3069\u3053\u306B\u3082\u306A\u3044\u306E\u306B\u3002"),ne("wreck","\u767D\u3044\u706F\u3092\u305F\u3069\u308A\u6C88\u6CA1\u8239\u3092\u8ABF\u3079\u308B","\u8239\u4F53\u306E\u540D\u524D\u304C\u8AAD\u3081\u308B\u3002\u521D\u65E5\u306B\u4E57\u3063\u3066\u304D\u305F\u8239\u3060\u3002|\u5857\u88C5\u306E\u4E0B\u304B\u3089\u9306\u304C\u6D6E\u304D\u51FA\u3066\u3044\u308B\u3002\u4F55\u5E74\u3082\u524D\u304B\u3089\u6C88\u3093\u3067\u3044\u305F\u307F\u305F\u3044\u306B\u3002"),ne("gate","\u5317\u306E\u6D77\u5E95\u306B\u3042\u308B\u6249\u3092\u958B\u304F","\u9375\u304C\u3001\u5185\u5074\u304B\u3089\u5916\u308C\u305F\u3002|\u51B7\u305F\u3044\u7A7A\u6C17\u304C\u8DB3\u5143\u3078\u6D41\u308C\u3066\u304F\u308B\u3002\u968E\u6BB5\u306E\u5965\u306B\u3001\u9752\u3044\u5149\u3002","enter"),ne("scan","\u968E\u6BB5\u3092\u4E0B\u308A\u3001\u5165\u57DF\u7AEF\u672B\u3092\u8ABF\u3079\u308B","\u5165\u57DF\u7AEF\u672B>\u5916\u90E8\u89B3\u6E2C\u54E1 008\u3000\u7167\u5408\u5B8C\u4E86\u3002\u547C\u5438\u74B0\u5883\u3092\u8ABF\u6574\u6E08\u307F\u3002|\u5165\u57DF\u7AEF\u672B>\u89B3\u6E2C\u5C64\u306E\u6C34\u91CF\u306F\u73FE\u5728 0 \uFF05\u3002\u5E30\u9084\u6642\u306E\u518D\u5145\u586B\u306B\u3054\u6CE8\u610F\u304F\u3060\u3055\u3044\u3002|\u6570\u5B57\u306E\u6A2A\u306B\u4E26\u3076\u6587\u5B57\u304C\u3001\u898B\u3066\u3044\u308B\u3046\u3061\u306B\u65E5\u672C\u8A9E\u306B\u5909\u308F\u3063\u3066\u3044\u304F\u3002"),ne("tank","\u5DE6\u306E\u53CE\u5BB9\u69FD\u3067\u751F\u4F53\u8A18\u9332\u3092\u8AAD\u3080","\u751F\u4F53\u8A18\u9332>\u6CBF\u5CB8\u7A2E\u3000\u9069\u5FDC\u8A66\u9A13 41\u3002\u9C13\u306B\u4EE3\u308F\u308B\u6FFE\u904E\u5668\u3092\u88C5\u7740\u3002\u5927\u6C17\u4E2D\u3067\u306E\u6D3B\u52D5\u6642\u9593\u3092\u5EF6\u9577\u3002|\u30AC\u30E9\u30B9\u306E\u5411\u3053\u3046\u306E\u89E6\u624B\u304C\u3001\u6307\u306E\u52D5\u304D\u306B\u5408\u308F\u305B\u3066\u4F38\u3073\u305F\u3002|\u751F\u4F53\u8A18\u9332>\u9678\u4E0A\u3067\u306E\u79FB\u52D5\u306B\u6210\u529F\u3002\u6B21\u6BB5\u968E\u306F\u5E02\u8857\u5730\u74B0\u5883\u3078\u306E\u9806\u5FDC\u3002"),ne("control","\u53F3\u5074\u306E\u6D77\u6D0B\u5236\u5FA1\u5353\u3092\u8ABF\u3079\u308B","\u5236\u5FA1\u5C65\u6B74>\u7B2C\uFF15\u65E5\u3000\u8868\u5C64\u306E\u56FA\u5B9A\u3002\u533A\u753B\u5358\u4F4D\u306E\u6607\u964D\u3002\u5916\u90E8\u753B\u50CF\u3068\u540C\u671F\u3002|\u5236\u5FA1\u5C65\u6B74>\u7B2C\uFF16\u65E5\u3000\u8A98\u5C0E\u683C\u5B50\u70B9\u706F\u3002\u7B2C\uFF17\u65E5\u3000\u5168\u6C34\u91CF\u3092\u4E0B\u5C64\u306B\u8EE2\u9001\u3002|\u3042\u306E\u5149\u306F\u3001\u6D77\u306E\u5E95\u306B\u8D70\u308B\u914D\u7BA1\u306E\u4F4D\u7F6E\u3060\u3063\u305F\u3002\u5CF6\u306E\u4E0B\u306B\u3001\u3082\u3046\u4E00\u3064\u6D77\u304C\u3042\u308B\u3002"),ne("whalelog","\u5DE8\u5927\u53CE\u5BB9\u533A\u753B\u306E\u89B3\u6E2C\u7A93\u3078\u9032\u3080","\u2026\u2026\u3044\u305F\u3002\u3042\u306E\u50B7\u3060\u3002|\u653E\u6D41\u8A18\u9332>\u642C\u9001\u4F53 01\u3002\u4E09\u65E5\u76EE\u3001\u5916\u6D0B\u3078\u4E00\u6642\u653E\u6D41\u3002\u8DF3\u8E8D\u5F8C\u306B\u56DE\u53CE\u3002\u89B3\u6E2C\u5854\u3068\u306E\u63A5\u89E6\u306A\u3057\u3002|\u653E\u6D41\u8A18\u9332>\u5916\u90E8\u5199\u771F\u306B\u3088\u308A\u59FF\u52E2\u3092\u88DC\u6B63\u3002\u80CC\u90E8\u64CD\u7E26\u5E2D\u306E\u53D6\u4ED8\u3092\u8A31\u53EF\u3002|\u64CD\u7E26\u5E2D\u2026\u2026\uFF1F\u3000\u8AB0\u3092\u4E57\u305B\u308B\u3064\u3082\u308A\u3060\u3002"),ne("office","\u901A\u4FE1\u5353\u3067\u97F3\u58F0\u8A18\u9332\u3092\u5FA9\u5143\u3059\u308B","\u901A\u4FE1\u8A18\u9332\u3000\u9AD8\u702C>\u3053\u3061\u3089\u5730\u4E0A\u9023\u7D61\u54E1\u3001\u9AD8\u702C\u3002\u4E03\u65E5\u5206\u306E\u5916\u90E8\u753B\u50CF\u3092\u8EE2\u9001\u3057\u307E\u3059\u3002\u89B3\u6E2C\u54E1\u306F\u3053\u308C\u304B\u3089\u4E0B\u3078\u3002|\u901A\u4FE1\u8A18\u9332\u3000\u9AD8\u702C>\u306F\u3044\u3001\u4EBA\u9593\u3067\u3059\u3002\u79C1\u3068\u540C\u3058\u3002\u2026\u2026\u3048\u3048\u3001\u6761\u4EF6\u306F\u79C1\u306E\u65B9\u304B\u3089\u8AAC\u660E\u3057\u3066\u3042\u308A\u307E\u3059\u3002|\u901A\u4FE1\u8A18\u9332\u3000\u9AD8\u702C>\u3044\u3048\u3002\u305D\u3053\u307E\u3067\u306F\u3001\u307E\u3060\u3002|\u5F8C\u308D\u3067\u3001\u4F55\u304B\u304C\u6C34\u304B\u3089\u9019\u3044\u51FA\u3057\u305F\u3002"),ne("mind","\u6700\u6DF1\u90E8\u306E\u5149\u306B\u8FD1\u3065\u304F","","contact")]],w0=["\uFF1F\uFF1F\uFF1F>\u2026\u2026\u3002","\u2026\u2026\u3002","\uFF1F\uFF1F\uFF1F>\u805E\u3053\u3048\u308B\u304B\u3002","\u306F\u3044\u3002","\uFF1F\uFF1F\uFF1F>\u3088\u304B\u3063\u305F\u3002\u3053\u308C\u3001\u53E3\u304C\u3069\u3053\u304B\u5206\u304B\u308A\u3065\u3089\u3044\u307F\u305F\u3044\u3067\u306D\u3002\u305F\u3044\u3066\u3044\u7686\u3001\u305D\u3063\u3061\u306E\u52A0\u6E7F\u5668\u306B\u8FD4\u4E8B\u3059\u308B\u3093\u3060\u3002","\u6D77\u306E\u7BA1\u7406\u8005>\u6D77\u306E\u7BA1\u7406\u3092\u3057\u3066\u3044\u308B\u3002\u307E\u305A\u306F\u4E03\u65E5\u9593\u3001\u3054\u82E6\u52B4\u3060\u3063\u305F\u3002\u541B\u306E\u5199\u771F\u3001\u52A9\u304B\u3063\u305F\u3088\u3002","\u3042\u306E\u5B9F\u9A13\u306E\u305F\u3081\u306B\u3001\u50D5\u3092\uFF1F","\u6D77\u306E\u7BA1\u7406\u8005>\u4E0B\u304B\u3089\u3060\u3068\u6C34\u9762\u306E\u88CF\u3057\u304B\u898B\u3048\u306A\u3044\u3060\u308D\u3046\u3002\u9BE8\u304C\u3069\u308C\u3060\u3051\u51FA\u305F\u304B\u3001\u6D77\u304C\u304D\u3061\u3093\u3068\u6B62\u307E\u3063\u305F\u304B\u3002\u5916\u304B\u3089\u306E\u4E00\u679A\u304C\u8981\u308B\u3002","\u6D77\u306E\u7BA1\u7406\u8005>\u9AD8\u702C\u541B\u3082\u541B\u3068\u540C\u3058\u4EBA\u9593\u3060\u3002\u4E8B\u60C5\u3092\u8A71\u3057\u305F\u3089\u3001\u5730\u4E0A\u3067\u306E\u63A1\u7528\u3068\u9023\u7D61\u3092\u5F15\u304D\u53D7\u3051\u3066\u304F\u308C\u3066\u306D\u3002","\u4F55\u3092\u3059\u308B\u3064\u3082\u308A\u3067\u3059\u304B\u3002","\u6D77\u306E\u7BA1\u7406\u8005>\u541B\u304C\u4E8C\u65E5\u76EE\u306B\u62FE\u3063\u305F\u888B\u3002\u3042\u308C\u3092\u4ECA\u671D\u3001\u3046\u3061\u306E\u30A6\u30DF\u30AC\u30E1\u304C\u307E\u305F\u98DF\u3079\u304B\u3051\u305F\u3002\u4ECA\u6708\u3067\u4F55\u5EA6\u76EE\u3060\u3068\u601D\u3046\uFF1F","\u6D77\u306E\u7BA1\u7406\u8005>\u7A7A\u304D\u7F36\u306B\u982D\u304C\u306F\u307E\u3063\u305F\u30BF\u30B3\u3002\u7DB2\u304C\u53D6\u308C\u306A\u3044\u9BE8\u3002\u7247\u4ED8\u3051\u3066\u3082\u3001\u6B21\u306E\u6F6E\u3067\u307E\u305F\u6765\u308B\u3002\u4F55\u5341\u5E74\u3082\u3060\u3002","\u6D77\u306E\u7BA1\u7406\u8005>\u4E00\u5EA6\u3001\u5730\u4E0A\u306E\u9023\u4E2D\u306B\u3082\u75DB\u3044\u76EE\u3092\u898B\u3066\u3082\u3089\u3046\u3002\u3053\u3063\u3061\u304B\u3089\u51FA\u5411\u3044\u3066\u3001\u5168\u90E8\u3001\u6301\u3061\u4E3B\u306E\u7384\u95A2\u306B\u8FD4\u3059\u3002","\u3042\u306E\u5927\u304D\u3055\u306E\u30AF\u30B8\u30E9\u3067\uFF1F","\u6D77\u306E\u7BA1\u7406\u8005>\u5206\u5225\u306F\u3053\u3063\u3061\u3067\u6E08\u307E\u305B\u305F\u3002\u305D\u3053\u306F\u3061\u3083\u3093\u3068\u3059\u308B\u3002","\u6D77\u306E\u7BA1\u7406\u8005>\u554F\u984C\u304C\u4E00\u3064\u3042\u308B\u3002\u5730\u4E0A\u306E\u4EA4\u5DEE\u70B9\u3001\u53F3\u6298\u306E\u30BF\u30A4\u30DF\u30F3\u30B0\u304C\u3088\u304F\u5206\u304B\u3089\u306A\u3044\u3002","\u6D77\u306E\u7BA1\u7406\u8005>\u541B\u3001\u904B\u8EE2\u3067\u304D\u308B\uFF1F"],T0=[["\u64CD\u7E26\u5E2D>\u642C\u9001\u4F53 01\u3001\u5730\u4E0A\u3078\u3002\u53F3\u6298\u3057\u307E\u3059\u3002","\u30A6\u30A4\u30F3\u30AB\u30FC\u3001\u3069\u3053\u3060\u3053\u308C\uFF01\uFF1F"],["\u6D77\u306E\u7BA1\u7406\u8005>\u96A3\u306E\u30A4\u30EB\u30AB\u306B\u3064\u3044\u3066\u3044\u3063\u3066\u3002\u5148\u9031\u5165\u3063\u305F\u4EBA\u3001\u3082\u3046\u9053\u3092\u899A\u3048\u3066\u308B\u304B\u3089\u3002"],["\u30A4\u30EB\u30AB\u306E\u64CD\u7E26\u58EB>\u3042\u3001\u4ECA\u9031\u306E\u4EBA\uFF1F\u3000\u3069\u3046\u3082\u3002\u4F50\u4F2F\u3067\u3059\u3002","\u4F50\u4F2F\u2026\u2026\u6E4A\uFF1F\u3000\u3042\u306E\u624B\u5E33\u306E\u2026\u2026","\u304A\u524D\u3001\u751F\u304D\u3066\u305F\u3093\u304B\u30FC\u3044\uFF01"],["\u4F50\u4F2F>\u3046\u3093\u3002\u624B\u5E33\u66F8\u3044\u3066\u305F\u3089\u3001\u5185\u5074\u304B\u3089\u30C9\u30A2\u958B\u3044\u3066\u3055\u3002\u8AAC\u660E\u805E\u3044\u3066\u3001\u305D\u306E\u5834\u3067\u5165\u793E\u3002","\u5E30\u308A\u306E\u5207\u7B26\u3082\u8CA1\u5E03\u3082\u7F6E\u3044\u305F\u307E\u307E\u3067\uFF01\uFF1F","\u4F50\u4F2F>\u3060\u3063\u3066\u7D66\u6599\u3001\u6841\u304C\u4E8C\u3064\u9055\u3046\u3093\u3060\u3088\u3002\u5B9F\u5BB6\u306E\u5C4B\u6839\u3069\u3053\u308D\u304B\u5546\u5E97\u8857\u3054\u3068\u76F4\u305B\u308B\u3088\u3002","\u2026\u2026\u308F\u304B\u308B\u3002"],["\u7121\u7DDA\u3000\u9AD8\u702C>\u304A\u4E8C\u4EBA\u3068\u3082\u3001\u4ECA\u65E5\u306E\u696D\u52D9\u3067\u3059\u3002\u5730\u4E0A\u306E\u5199\u771F\u3092\u4E00\u679A\u304A\u9858\u3044\u3057\u307E\u3059\u3002","\u4F50\u4F2F>\u3058\u3083\u3001\u7B11\u3063\u3066\u30FC\uFF01","\u305D\u3063\u3061\u304C\u64AE\u308B\u3093\u304B\u30FC\u3044\uFF01"]];var xi={gloves:"\u8ECD\u624B",sacks:"\u5206\u5225\u888B",brush:"\u30D6\u30E9\u30B7",cloth:"\u96D1\u5DFE",torch:"\u61D0\u4E2D\u96FB\u706F",tester:"\u30C6\u30B9\u30BF\u30FC",box:"\u5DE5\u5177\u7BB1",driver:"\u30C9\u30E9\u30A4\u30D0\u30FC",wrench:"\u30EC\u30F3\u30C1",fuse:"\u4E88\u5099\u30D2\u30E5\u30FC\u30BA",kit:"\u89B3\u6E2C\u5668 \xD73",cells:"\u4E88\u5099\u96FB\u6C60"},hn={homeRack:Object.keys(xi).slice(0,6),westRack:Object.keys(xi).slice(6)},or=n=>hn.homeRack.includes(n)?"homeRack":"westRack";var An=["east","west","north"],sh=["bottle","can","bag","glass","seal"],A0=[];for(let n=1;n<=7;n++){let t=A0[n]=[],e=(o,a,l="board",c="",h="",u="",f="",p=[])=>{let g=ei[n][a],x={...g,key:o,i:a,pre:l?l.split(" "):[],need:c?c.split(" "):[],work:h,label:u||g.label,id:f||g.id,extra:p};return a<0&&Object.assign(x,{lines:[],fx:""}),t.push(x),x};n===7&&e("window",0,""),e("call",n===7?1:0,n===7?"window":"","","radio"),e("board",-1,"call","","","\u5BBF\u820E\u5165\u53E3\u306E\u63B2\u793A\u677F\u3067\u6307\u793A\u66F8\u3092\u53D6\u308B","board");let i=(o,a="board")=>e("photo",o,a),s=()=>e("lens",-1,"board","cloth brush","clean","\u706F\u53F0\u4E0A\u968E\u306E\u30EC\u30F3\u30BA\u3092\u4E21\u9762\u6E05\u6383","lens"),r=o=>e("report",o,t.map(a=>a.key).join(" "),"","radio");if(n===1&&(e("bedcheck",1),e("water",2),e("food",3),e("stock",4,"food"),e("manual",5),e("inspect",6,"board","tester","volts"),s(),i(7,"manual lens"),r(8)),n===2){for(let[o,a]of sh.entries())e(a,o<3?o+1:-1,"board","gloves sacks","trash",["\u897F\u6D5C\u5357\u7AEF\u3000\u5BB9\u5668","\u897F\u6D5C\u4E2D\u592E\u3000\u7A7A\u304D\u7F36","\u5317\u897F\u306E\u5CA9\u5834\u3000\u888B","\u897F\u6D5C\u5357\u5BC4\u308A\u3000\u30AC\u30E9\u30B9\u74F6","\u897F\u6D5C\u5317\u5BC4\u308A\u3000\u6F02\u7740\u7269"][o],a);e("collect",4,sh.join(" "),"sacks","tie","\u897F\u5009\u5EAB\u524D\u3067\u888B\u3092\u9589\u3058\u3066\u56DE\u53CE\u7BB1\u3078"),i(5),e("compare",6,"photo","","desk"),r(7)}if(n===3&&(e("tide",1),e("spares",4,"board","","","\u897F\u5009\u5EAB\u3067\u4E88\u5099\u54C1\u3092\u78BA\u4FDD\u3059\u308B","tool-fuse"),i(2,"tide"),e("repair",3,"photo spares","box driver fuse tester","repair","\u6771\u306E\u767A\u96FB\u6A5F\u3092\u4FEE\u7406\u30FB\u518D\u59CB\u52D5","motor",[5,6]).lines=ei[n][5].lines.concat(ei[n][6].lines),e("pier",7,"repair"),r(8)),n===4&&(s(),e("store",1,"board","gloves","store","\u897F\u5009\u5EAB\u306E\u8377\u3092\u52D5\u304B\u3057\u4E2D\u3092\u8ABF\u3079\u308B","crate",[2,3]).lines=[...ei[n][1].lines,...ei[n][2].lines,...ei[n][3].lines],e("prints",4,"store"),e("ticket",5,"store"),i(6,"ticket prints lens"),r(7),e("knock",8,"report")),n===5&&(e("instruments",1,"board","","","\u897F\u5009\u5EAB\u3067\u89B3\u6E2C\u5668\u3092\u53D7\u3051\u53D6\u308B","tool-kit"),An.forEach((o,a)=>e(o,a+2,"instruments","kit wrench cells","tripod",["\u6771\u5CB8 \uFF21\u3000\u65B9\u4F4D 090\xB0","\u897F\u5CB8 \uFF22\u3000\u65B9\u4F4D 270\xB0","\u5317\u5CAC \uFF23\u3000\u65B9\u4F4D 000\xB0"][a])),i(7,An.join(" ")),r(8)),n===6&&(e("sort",1,"board","","desk"),e("pack",2),e("pier",3),e("supply",4,"board","tester","volts"),e("static",5,"sort pack pier supply","","radio"),i(6,"static"),e("retrieve",7,"photo","torch"),r(8)),n===7){i(2),r(3);let o="report";for(let a=4;a<ei[7].length;a++){let l=ei[7][a].id;e(l,a,o,l==="gate"?"torch":""),o=l}}else e("sleep",ei[n].length-1,n===4?"knock":"report")}var as=n=>A0[n.day],yf=(n,t)=>as(n).find(e=>e.key===t),Kt=(n,t)=>n.jobs[t]==="done",rh=(n,t)=>!Kt(n,t.key)&&t.pre.every(e=>Kt(n,e)),ro=n=>as(n).filter(t=>rh(n,t)),vf=(n,t)=>t.need.filter(e=>!n.bag.includes(e)),oh=n=>n.day===3&&Kt(n,"photo")&&!Kt(n,"repair");function Mf(n,t){return["call","board","window","sleep"].includes(t.key)?!1:n.day===3&&["repair","pier"].includes(t.key)?Kt(n,"photo"):n.day===4&&["ticket","prints","knock"].includes(t.key)?t.key==="knock"?Kt(n,"report"):Kt(n,"store"):n.day===7&&t.i>=4?Kt(n,"report")&&(t.i<=6||Kt(n,"gate")&&t.i<=n.step):!0}function bf(n){let t=ro(n);return t.find(e=>e.key===n.pin)||t[0]||as(n).at(-1)}function La(n){for(let t of as(n))!n.jobs[t.key]&&(rh(n,t)||Kt(n,"board")&&Mf(n,t))&&(n.jobs[t.key]="accepted");n.step=Math.max(0,(ro(n)[0]||as(n).at(-1)).i),n.pin&&Kt(n,n.pin)&&(n.pin=null)}function E0(n,t){n.jobs[t.key]="done";for(let e of[t.i,...t.extra])e>=0&&!n.records.includes(n.day+"-"+e)&&n.records.push(n.day+"-"+e);t.key==="collect"&&Ps(n,"sacks"),t.key==="repair"&&Ps(n,"fuse"),n.day===5&&An.every(e=>Kt(n,e))&&(Ps(n,"kit"),Ps(n,"cells")),La(n)}function Ps(n,t){n.bag=n.bag.filter(e=>e!==t),n.spent.includes(t)||n.spent.push(t)}var ar=n=>[...new Set(as(n).flatMap(t=>t.need))];function Da(n,t){return Object.assign(n,{version:2,day:t,step:0,pos:null,jobs:{},partial:{},pin:null,bag:[],spent:[],bike:{x:3.8,z:19.7,yaw:-Math.PI/2,ride:!1,loaded:!1},radio:n.radio||{power:!1,mhz:154,fine:2,trim:1}}),La(n),n}function ah(n){let t=n.day,e=n.step,i=n.pos,s=Da({...n},t);s.pos=i;for(let r of as(s))r.i>=0&&Math.max(r.i,...r.extra)<e&&(s.jobs[r.key]="done");return Kt(s,"call")&&(s.jobs.board="done",s.radio={power:!0,mhz:156,fine:8,trim:3},s.bag=ar(s),t===3&&(s.jobs.spares="done"),t===5&&(s.jobs.instruments="done"),t===2&&e>=4&&(s.jobs.glass="done",s.jobs.seal="done"),s.photos.length===t&&yf(s,"lens")&&(s.jobs.lens="done"),t===4&&e>1&&e<4&&(s.partial.store={moved:!0,rope:e>=3}),t===3&&e>5&&(s.partial.repair={off:!0,bolts:[1,1,1,1],open:!0,found:!0,removed:!0,fitted:!0}),Kt(s,"repair")&&Ps(s,"fuse"),Kt(s,"collect")&&Ps(s,"sacks"),t===5&&An.every(r=>Kt(s,r))&&(Ps(s,"cells"),Ps(s,"kit"))),La(s),s}var lh="nagi.1",Sf=()=>Da({version:1,day:1,step:0,photos:[],records:[],pos:null,clear:!1},1),R0={master:65,music:54,env:65,se:64,mouse:45,fov:72,speed:50,bob:35,quality:1};function C0(n){try{return JSON.parse(localStorage.getItem(n))}catch{return null}}var Ve={...R0},iM=C0(lh+".cfg");for(let n in R0){let t=iM?.[n];Number.isInteger(t)&&t>=(n==="fov"?55:0)&&t<=(n==="quality"?2:100)&&(Ve[n]=t)}function Na(n){try{return n?localStorage.setItem(lh,JSON.stringify(n)):localStorage.setItem(lh+".cfg",JSON.stringify(Ve)),!0}catch{return!1}}function wf(){let n=C0(lh);if(![1,2].includes(n?.version)||!ei[n.day]?.[n.step]||!Array.isArray(n.records)||!Array.isArray(n.photos)||n.version===2&&(!n.jobs||!n.partial||!n.bike||!n.radio||!Array.isArray(n.bag)||!Array.isArray(n.spent)))return null;let t=n.day-1+Number(n.version===1?n.step>ei[n.day].findIndex(e=>e.fx==="photo"):Kt(n,"photo"));return n.photos.length!==t||n.photos.some(e=>!e?.startsWith("data:image/jpeg"))?null:((!Array.isArray(n.pos)||n.pos.length!==6||!n.pos.every(Number.isFinite)||Math.hypot(n.pos[0],n.pos[1])>171||n.pos[5]!==-1)&&(n.pos=null),n.version===1?ah(n):(La(n),n))}function P0(n,t,e){let i=[270,360,450][e],s=Math.min(i/t,3*i/n);return[Math.max(1,Math.round(n*s)),Math.max(1,Math.round(t*s))]}function I0(n){let t=new Pi(1,1,{minFilter:Oe,magFilter:Oe,generateMipmaps:!1,samples:0,colorSpace:hi}),e=new Pi(1,1,{depthBuffer:!1,minFilter:Oe,magFilter:Oe}),i=new Ge({color:16777215,side:Wi}),s=new Mn,r=new bn(-1,1,1,-1,0,1),o=new Zi({uniforms:{silhouette:{value:e.texture},pulse:{value:0},defocus:{value:0},source:{value:t.texture}},depthTest:!1,depthWrite:!1,vertexShader:"void main(){ gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`
      uniform sampler2D source;uniform float defocus;
      uniform sampler2D silhouette;
      uniform float pulse;
      float sampleMask(ivec2 p){
        return texelFetch(silhouette,clamp(p,ivec2(0),textureSize(silhouette,0)-1),0).r;
      }
      float edge(ivec2 p,int r){
        ivec2 v=ivec2(r,0);
        float a=0.;
        for(int i=0;i<4;i++){
          a=max(a,max(sampleMask(p+v),sampleMask(p+v+ivec2(-v.y,v.x))));
          v=ivec2(-v.y,v.x);
        }
        return a;
      }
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
        if(pulse>0. && sampleMask(pixel)<.5){
          float glow=edge(pixel,1)*.81+edge(pixel,2)*.21+edge(pixel,3)*.09+edge(pixel,4)*.035;
          rgb=mix(rgb,vec3(182.,255.,69.)/255.,min(1.,glow*pulse));
        }
        gl_FragColor=vec4(rgb,1.);
      }`}),a=new Ii(new ti(2,2),o);return a.frustumCulled=!1,s.add(a),n.info.autoReset=!1,{resize(l,c){t.width===l&&t.height===c||(t.setSize(l,c),e.setSize(l,c),n.setSize(l,c,!1))},defocus:o.uniforms.defocus,render(l,c,h){if(n.info.reset(),n.setRenderTarget(t),n.render(l,c),h&&h.scene!==l&&(n.autoClear=!1,n.clearDepth(),n.render(h.scene,h.camera),n.autoClear=!0),o.uniforms.pulse.value=0,h?.highlight){let{scene:u,camera:f,highlight:p}=h,g=f.layers.mask,x=n.getClearColor(new Qt),d=n.getClearAlpha();p.traverse(_=>_.layers.enable(2)),f.layers.set(2);let m=u.background;u.background=null,u.overrideMaterial=i,n.setClearColor(0,0),n.setRenderTarget(e),n.render(u,f),n.setClearColor(x,d),u.background=m,u.overrideMaterial=null,f.layers.mask=g,p.traverse(_=>_.layers.disable(2)),o.uniforms.pulse.value=.92+.12*Math.sin(h.elapsed*2.6)}n.setRenderTarget(null),n.render(s,r)}}}function L0(n){let t=new Image;t.onload=()=>{let e=n.getContext("2d");e.imageSmoothingEnabled=!1,e.drawImage(t,0,0,n.width,n.height)},t.src="title.png"}var nM=new Map([["wood",[7819320,8543042,9003593,9003078,11765848,10253129,5847340,5456689]],["plaster",[11642250,8681825,6321781,14274218,9581610]],["metal",[2569783,4409418,3491923,4080710,4080704,4744539,1450797]],["stone",[4802121,3619644,5657684,7103321,5327942]],["cloth",[4279891,8275254,6846328]]]),D0=new Map;for(let[n,t]of nM)for(let e of t)D0.set(e,n);function N0(n){return D0.get(n)}function U0(n,t,e,i){let s=347;function r(a){return s=Math.imul(16807,s)>>>0,Math.floor(s*a/4294967296)}function o(a,l,c,h,u){t.fillStyle="rgb("+u+","+u+","+u+")",t.fillRect(a,l,c,h)}if(o(0,0,e,i,243),n==="wood")for(let a=0;a<i;a+=16){o(0,a,e,16,225+r(28)),o(0,a,e,1,162),o(0,a+1,e,1,253);let l=8+r(e-16);for(let c=0;c<27;c++){let h=r(e),u=a+2+r(14);o(h,u,3+r(16),1,192+r(61))}for(let c=-2;c<=2;c++){let h=7-Math.abs(c)*3;o(l-h,a+8+c,h*2+1,1,197)}o(l-2,a+8,5,1,155)}else if(n==="metal"){for(let a=0;a<86;a++){let l=r(e),c=r(i);o(l,c,r(6)+1,1,212+r(38))}for(let a of[0,e-1])o(a,0,1,i,179),o(0,a,e,1,179);for(let a of[3,e-5])for(let l of[3,i-5])o(a,l,2,2,135),o(a,l,2,1,254)}else if(n==="cloth"){for(let a=0;a<i;a++)for(let l=a%2;l<e;l+=2)o(l,a,1,1,209);for(let a of[1,i-2])o(0,a,e,1,182)}else{let a=n==="stone";for(let l=0;l<(a?116:44);l++){let c=r(e),h=r(i),u=(a?168:200)+r(50);for(let f=0;f<4;f++)o(c,h,1+r(5),1+r(3),u),c+=r(5)-2,h+=r(4)-1}if(!a)for(let l=0;l<25;l++){let c=r(e),h=r(21);o(c,0,1+r(3),h,212+r(36)),o(c,i-r(11),1+r(5),11,192+r(32))}for(let l=0;l<230;l++)o(r(e),r(i),1,1,180+r(76))}}var we=O,sn=2*Math.PI,Tf=75871;function le(){return Tf=Math.imul(Tf,1664525)+1013904223>>>0,Tf/4294967296}function ot(n,t=0,e=0,i=0){let s=new Kn;return n.add(s),s.position.set(t,e,i),s}var Af=new Map,Ef=new Map;function ch(n,t){return Ef.has(n)||Ef.set(n,t()),Ef.get(n)}var Rf=new Map;function sM(n){if(!n)return null;if(Rf.has(n))return Rf.get(n);let t=rn(64,64,(e,i,s)=>U0(n,e,i,s));return Rf.set(n,t),t}function rM(n){return typeof n=="object"?n:(Af.has(n)||Af.set(n,typeof n=="string"&&n[0]==="!"?new Ge({color:n.slice(1)}):new Js({color:n,map:sM(N0(n)),flatShading:!0,side:Wi})),Af.get(n))}function Se(n,t,e,i,s,r,o=1,a=1,l=1){let c=new Ii(t,rM(e));return c.position.set(i,s,r),c.scale.set(o,a,l),c.castShadow=c.receiveShadow=!c.material.isMeshBasicMaterial&&!c.material.transparent,n.add(c),c}var N=(n,t,e,i,s,r,o,a)=>Se(n,ch("box",()=>new ws),t,e,i,s,r,o,a),Dt=(n,t,e,i,s,r,o,a,l=1)=>Se(n,ch("ball"+l,()=>new Zs(1,Math.min(1,l))),t,e,i,s,r,o,a),at=(n,t,e,i,s,r,o,a=r,l=8)=>Se(n,ch("c"+a/r+"n"+l,()=>new ra(a/r,1,1,l)),t,e,i,s,r,o,r);function Rt(n,t,e,i,s,r=5){let o=new we(...e),a=new we(...i),l=at(n,t,...o.clone().lerp(a,.5).toArray(),s,o.distanceTo(a),s,r);return l.quaternion.setFromUnitVectors(new we(0,1,0),a.sub(o).normalize()),l}function rn(n,t,e){let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),n,t);let s=new ia(i);return s.colorSpace=hi,s.magFilter=Oe,s.minFilter=uc,s}function ce(n,t,e,i,s,r,o,a="#22373a",l="#ffeec6",c=0){let h=rn(192,Math.round(192*o/r),(f,p,g)=>{f.fillStyle=a,f.fillRect(0,0,p,g),f.strokeStyle=l,f.lineWidth=1,f.strokeRect(2.5,2.5,p-5,g-5),f.fillStyle=l,f.textAlign="center",f.textBaseline="middle",f.font="bold "+Math.round(g*.58)+'px "Yu Gothic",sans-serif',f.fillText(t,p/2,g*.53,p*.9)}),u=Se(n,ch("plane",()=>new ti),new Ge({map:h}),e,i,s,r,o,1);return u.rotation.y=c,u}function Is(n,t,e,i,s,r,o){let a=new $s(t,r,o,1.55);return a.position.set(e,i,s),n.add(a),a}var F0;function on(n,t,e,i,s,r){F0??=rn(32,32,a=>{let l=a.createRadialGradient(16,16,1,16,16,16);l.addColorStop(0,"white"),l.addColorStop(.23,"#ffffff66"),l.addColorStop(1,"#ffffff00"),a.fillStyle=l,a.fillRect(0,0,32,32)});let o=new Jo(new Wr({map:F0,color:t,transparent:!0,blending:Qs,depthWrite:!1}));return o.position.set(e,i,s),o.scale.set(r,r,1),n.add(o),o}function ai(n){n.updateWorldMatrix(!0,!0);let t=n.matrixWorld.clone().invert(),e=new Map;n.traverse(i=>{if(!i.isMesh||i.material.transparent||i.isInstancedMesh)return;let s=i.geometry.id+"_"+i.material.id;e.has(s)||e.set(s,[]),e.get(s).push(i)});for(let i of e.values()){if(i.length<3)continue;let s=i[0],r=new qs(s.geometry,s.material,i.length);r.castShadow=s.castShadow,r.receiveShadow=s.receiveShadow,i.forEach((o,a)=>{r.setMatrixAt(a,t.clone().multiply(o.matrixWorld)),o.removeFromParent()}),n.add(r)}}var O0=`
uniform float time,mode,sw,shadow,dark,photo,quiet,watch,beacon;
uniform vec4 wake,drift;
uniform vec3 top,horizon,sun;
varying vec3 world;
float hash(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
float fbm(vec2 p){return noise(p)*.5+noise(p*2.1)*.27+noise(p*4.3)*.15+noise(p*9.)*.08;}
float block(vec2 p){vec2 q=abs(p-vec2(0.,-94.));return (1.-smoothstep(41.,43.,q.x))*(1.-smoothstep(16.,18.,q.y));}
float wave(vec2 p){
 if(quiet>.5)return 0.;
 if(mode>0.5&&mode<2.5)return mode>1.5?block(p)*5.*(.5+.5*sin(time*1.33)):0.;
 float r=length(p-vec2(0.,-108.));
 return sin(p.x*.41+p.y*.55+time)*.16+sin(p.y*.78-time*1.3)*.15+sin(p.x*.9+p.y*1.1+time*2.)*.065+
 sw*exp(-r*r*.00052)*10.+shadow*2.*sin(r*.32-time*4.)*exp(-abs(r-62.)*.022);}
`,oM=`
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
}`,aM=`
void main(){
 vec3 v=normalize(cameraPosition-world);vec2 p=world.xz;float dist=distance(world,cameraPosition);
 vec3 n=normalize(cross(dFdx(world),dFdy(world)));if(n.y<0.)n=-n;
 if(quiet<.5&&(mode<.5||mode>2.5)){float s=time*.36;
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
 if(dark>.02&&beacon>.5){
  vec2 rel=p-vec2(0.,-14.);
  float beam=dot(normalize(rel),-vec2(sin(time*.48),cos(time*.48)));
  c+=vec3(.53,.37,.16)*smoothstep(.994,1.,beam)*dark*(.51+.31*noise(p*1.65))*(1.-smoothstep(75.,185.,length(rel)));
 }
 if(quiet<.5&&mode<.5&&length(p)<64.){
  float a=atan(p.x,p.y);
  float edge=length(p)-(53.+2.*sin(a*5.)+sin(a*8.));
  float foam=abs(edge-.97*sin(time*1.36+a*13.)+.58*noise(p*2.));
  c+=vec3(.32,.4,.39)*(1.-smoothstep(.13,.74,foam))*(.54+noise(p*4.))*(1.-.69*dark);
 }
 c*=1.-shadow*.68;
 if(wake.w>0.&&wake.z<4.){
   float waveFront=length(p-wake.xy)-wake.z*wake.w;
   float width=max(.065,.003*dist);
   c+=vec3(.49,.66,.64)*(1.-smoothstep(0.,width,min(abs(waveFront),abs(waveFront+.57))))*(1.-smoothstep(1.,4.,wake.z));
 }
 if(drift.w>0.){
   vec2 q=p-drift.xy,dir=vec2(cos(drift.z),-sin(drift.z));
   vec2 uv=vec2(dot(q,dir),dot(q,dir.yx*vec2(-1.,1.)));
   uv.y+=sin(time*2.+uv.x*.4)*.48;
   c*=1.-.86*drift.w*(1.-smoothstep(.65,1.14,length(uv/vec2(8.7,2.46))));
 }
 if(watch>.5){
   float h=length(mod(p+7.,14.)-7.);
   c+=vec3(.21,.89,.82)*smoothstep(.24,.88,sin(time*2.25))*(exp(-h*.7)+.44*(1.-smoothstep(.4,1.5,h)));
 }
 gl_FragColor=sRGBTransferEOTF(vec4(mix(c,horizon,smoothstep(75.,520.,dist)*.94),1.));
}`;function B0(n){let t=new eh({canvas:n,antialias:!1,powerPreference:"high-performance"}),e=I0(t);t.shadowMap.type=Eu,t.shadowMap.autoUpdate=!1;let i=new Mn,s=new Ri(72,1,.055,1e3),r=new ts(13230067,8417382,1.6),o=new es(16772557,2);i.add(r,o),Object.assign(o.shadow.camera,{left:-38,right:38,bottom:-38,top:38,near:.1,far:160}),o.castShadow=!0,o.shadow.mapSize.set(1024,1024),o.shadow.normalBias=.028,o.shadow.bias=-25e-5,i.fog=new qo(9613756,.005);let a={};for(let v of["time","mode","sw","shadow","dark","photo","quiet","watch","beacon"])a[v]={value:0};for(let v of["wake","drift"])a[v]={value:new ze};for(let v of["top","horizon","sun"])a[v]={value:new we};function l(v,M){return new Zi({uniforms:a,side:Wi,vertexShader:O0+`
 void main(){world=(modelMatrix*vec4(position,1.)).xyz;`+(M?"world.y=wave(world.xz);":"")+`
 gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);}`,fragmentShader:O0+v})}let c=Se(i,new ma(750,20,12),l(oM,!1),0,0,0),h=new ti(1300,1300,224,224);h.rotateX(-Math.PI/2);let u=h.attributes.position;for(let v=0;v<u.count;v++)for(let M of["X","Z"]){let E=u["get"+M](v)/650;u["set"+M](v,E*145+E**5*505)}let f=Se(i,h,l(aM,!0),0,0,0);c.castShadow=f.castShadow=!1;function p(){e.resize(...P0(innerWidth,innerHeight,Ve.quality)),s.aspect=innerWidth/innerHeight,s.updateProjectionMatrix(),t.shadowMap.enabled=Ve.quality>0,t.shadowMap.needsUpdate=!0}p(),window.addEventListener("resize",p);let g=[[4086644,15980207,16763280,1.64,2,.24],[2708856,12375251,16773069,1.75,2.12,.55],[3290712,15701097,16752481,.89,2.05,.11],[396572,3230563,8564198,.43,.63,.32],[2702150,11844525,15196874,1.2,1.02,.21],[1055526,2243398,8441564,.64,.31,.5],[2456519,16771796,16770479,2,2.3,.65]];function x(v,M){let[E,A,y,b,L,C]=g[v],D=M?1-Math.exp(-M*.7):1,z=(q,R)=>q.lerp(new we().fromArray(new Qt(R).convertLinearToSRGB().toArray()),D);z(a.top.value,E),z(a.horizon.value,A),a.dark.value=Xe.lerp(a.dark.value,v===3?1:0,D),a.sun.value.lerp((v===2?new we(-1,C,-.15):new we(.51,C,-1)).normalize(),D).normalize(),o.position.copy(a.sun.value).multiplyScalar(85),o.color.lerp(new Qt(y),D),r.intensity=Xe.lerp(r.intensity,b,D),o.intensity=Xe.lerp(o.intensity,L,D),i.fog.color.lerp(new Qt(A),D),i.fog.density=v===5?.009:v===6?.003:.0049}let d=-1,m=-1;function _(v){(Math.abs(o.position.y-m)>.12||a.time.value-d>.65||a.shadow.value>0)&&(t.shadowMap.needsUpdate=!0,d=a.time.value,m=o.position.y),c.position.copy(s.position),e.render(i,s,v)}return{defocus:e.defocus,renderer:t,scene:i,cam:s,u:a,dome:c,ocean:f,light:o,hemi:r,resize:p,lighting:x,draw:_}}var kt=Xe.clamp,_i=new Set;function oo(){for(let n of["KeyW","KeyA","KeyS","KeyD"])_i.delete(n)}var Cf=-14,uh=28;function Pe(n,t){let e=Math.hypot(n,t);if(e<32)return 6;let i=Math.atan2(n,t),s=53+2*Math.sin(i*5)+Math.sin(i*8);return e<s?6-(e-32)/(s-32)*6+.35*Math.sin(n*.5)*Math.sin(t*.4)*Math.sin((e-32)/(s-32)*Math.PI):-Math.min(13,(e-s)*.49)+Math.max(0,Math.min(1,(e-78)/10))*(.54*Math.sin(n*.18)+.35*Math.cos(t*.27))}function Ua(n,t,e,i){return e?Math.max(0,Math.min(6,(t-42)*.4)):i?uh:Math.abs(n)<2.25&&t>=47&&t<=68?Math.max(1.68,Pe(n,t)):Pe(n,t)}var hh=class{constructor(t,e){this.cam=t,this.step=e,this.walk=0}spawn(t,e,i=0,s=0,r=0,o=-1){Object.assign(this,{x:t,z:e,yaw:i,pitch:s,top:r,stair:o}),this.walk=0,this.velocity=0,this.sprint=0,this.bob=0,this.y=null}save(){return[this.x,this.z,this.yaw,this.pitch,+this.top,this.stair]}look(t,e,i){let s=(55e-5+Ve.mouse*36e-6)*(i?.43:1);this.yaw-=t*s,this.pitch=kt(this.pitch-e*s,-1.42,1.42),i&&(this.yaw=kt(this.yaw,-.24,.24),this.pitch=kt(this.pitch,-.5,.09))}free(t,e,i){if(this.top)return Math.hypot(t,e+18.78)>.51&&Math.hypot(t+4.95,e+14)>.65&&Math.hypot(t,e-Cf)<5.48&&Math.hypot(t,e-Cf)>2.15;if(i.lab){if(e>57.4||e<-76||Math.abs(t)>(e>40?3.35:15.4))return!1}else if(Math.hypot(t,e-Cf)<4.45||Math.hypot(t,e)>171||i.day!==7&&Ua(t,e,!1,!1)<.42||Math.abs(t)<2.55&&e>50&&e<68.3&&Math.abs(this.x)>2.25&&e>53||Math.abs(this.x)<=2.25&&this.z>50&&(Math.abs(t)>2.25||e>68))return!1;return!i.walls.some(([s,r,o,a])=>t>s&&t<r&&e>o&&e<a)}update(t,e,i=0){let s=+_i.has("KeyW")-_i.has("KeyS"),r=+_i.has("KeyD")-_i.has("KeyA"),o=s||r,a=o&&(_i.has("ShiftLeft")||_i.has("ShiftRight"));this.sprint=Xe.damp(this.sprint,a?1:0,12,t);let l=1+.7*this.sprint;this.velocity=Xe.damp(this.velocity,o?1:0,15,t);let c=0;if(o){let h=t*(this.top?2.2:e.lab?2.55:2.85)*this.velocity*l,u=Math.max(1,Math.ceil(h/.125)),f=h/(u*Math.hypot(s,r)),p=(r*Math.cos(this.yaw)-s*Math.sin(this.yaw))*f,g=(-s*Math.cos(this.yaw)-r*Math.sin(this.yaw))*f,{x,z:d}=this;for(let m=0;m<u;m++)this.free(this.x+p,this.z,e)&&(this.x+=p),this.free(this.x,this.z+g,e)&&(this.z+=g);c=Math.hypot(this.x-x,this.z-d)}if(this.bob=Xe.damp(this.bob,c>1e-5?this.velocity*(1+.15*this.sprint):0,20,t),c>0){let h=this.walk;this.walk+=c*4.6/(1+.16*this.sprint),Math.floor(h/Math.PI)!==Math.floor(this.walk/Math.PI)&&this.step(this.top||e.lab?"metal":this.z>47&&Math.abs(this.x)<2.4||Math.abs(this.x)<8&&Math.abs(this.z-12)<5?"wood":"sand")}this.view(e,i,t)}view(t,e=0,i=.1){let s=Ua(this.x,this.z,t.lab,this.top);this.y=this.y==null?s:Xe.damp(this.y,s,22,i);let r=Ve.bob/100;this.cam.position.set(this.x,this.y+1.66+r*(Math.sin(this.walk)*.062*this.bob+e*Math.sin(performance.now()*.071)),this.z),this.cam.rotation.set(this.pitch,this.yaw,e*r*.25*Math.cos(performance.now()*.04),"YXZ")}interact(t,e){let i=this.cam.getWorldDirection(new O),s=this.cam.position,r=null,o=-1;for(let a of t.targets){if(a.show&&!a.show())continue;let l=a.v.clone().sub(s),c=l.length(),h=i.dot(l.normalize());if(c>a.range||h<.66||c*Math.sqrt(Math.max(0,1-h*h))>a.size+.045*c||t.barriers.some(([f,p,g,x])=>{for(let d=.16;d<c-.38;d+=.12){let m=s.x+l.x*d,_=s.z+l.z*d;if(m>f&&m<p&&_>g&&_<x)return!0}return!1}))continue;let u=h-c*.008+(a.id===e?.075:0);u>o&&(o=u,r=a)}return r}};var li=7819320,pe=2569783,Xi=14274218,Ls=9581610,Ds="!#ffda88";function k0(n){let t=ot(n),e=ot(t),i=ot(t),s=ot(t),r=ot(e),o=[],a=[],l=[],c=(T,k,V,Z,J=!1)=>{a.push([T-V/2-.29,T+V/2+.29,k-Z/2-.29,k+Z/2+.29]),J&&l.push([T-V/2,T+V/2,k-Z/2,k+Z/2])},h=(T,k,V,Z,J="\u8ABF\u3079\u308B",ht=.59,Ot=3.25,Bt)=>o.push({id:T,v:new we(k,V,Z),label:J,size:ht,range:Ot,show:Bt}),u={},f=[],p=(T,k,V,Z,J)=>{c(k,V,Z,J),f.push([T,a.at(-1)])};function g(T,k,V,Z){return u[T]=ot(i,k,V,Z)}let x=new ti(430,430,336,336);x.rotateX(-Math.PI*.5);let d=x.attributes.position,m=[];for(let T=0;T<d.count;T++){let k=d.getX(T)+le()*.62,V=d.getZ(T)+le()*.62,Z=Pe(k,V);d.setXYZ(T,k,Z-.075,V);let J=Math.abs(k)<1.65&&V>=-14||Math.abs(V+1)<1.48&&Math.abs(k)<24||Math.abs(k-11)<1.38&&V>-2&&V<20||Math.abs(V-20)<1.46&&k>=0&&k<11,ht=new Qt(Z<-.2?7956819:Z<2?12033138:J?10192998:6448707).multiplyScalar(.69+le()*.4);m.push(ht.r,ht.g,ht.b)}x.setAttribute("color",new xe(m,3)),x.computeVertexNormals();let _=rn(64,64,T=>{T.fillStyle="#f9f9f9",T.fillRect(0,0,64,64);for(let k=0;k<34e3;k++){let V=le(),Z=Math.floor(le()*64),J=Math.floor(le()*64);k>=1350||(T.fillStyle=["#a4a4a4","#cbcbcb","#e3e3e3","#f4f4f4"][Math.floor(V*4)],T.fillRect(Z,J,1+k%3,1),k%13===0&&T.fillRect(Z+1,J+1,2,1))}});_.wrapS=_.wrapT=Or,_.repeat.set(69,69);let v=Se(e,x,new Js({flatShading:!0,vertexColors:!0,map:_}),0,0,0);v.castShadow=!1;let M=x.index.array,E=new Uint32Array(M.length),A=0,y=M.length;for(let T=0;T<M.length;T+=3){let k=M[T],V=M[T+1],Z=M[T+2],J=Math.max(d.getY(k),d.getY(V),d.getY(Z))<-3,ht=J?y-=3:A;E[ht]=k,E[ht+1]=V,E[ht+2]=Z,J||(A+=3)}M.set(E),v.onBeforeRender=()=>x.setDrawRange(0,s.visible?M.length:A),at(e,8418912,0,-16,0,615,3);for(let T=0;T<850;T++){let k=le()*sn,V=32+le()*29,Z=V*Math.sin(k),J=V*Math.cos(k),ht=Pe(Z,J),Ot=.23+le()**4*4;if(Math.abs(Z)<5||Math.abs(J)<5||Z<-25&&V>43&&V<53||Math.abs(J+42)<4)continue;ht>0&&Ot>.66&&c(Z,J,Ot*1.43,Ot*1.4),Dt(r,[4802121,3619644,5657684,7103321][T%4],Z,ht-Ot*.15,J,Ot,Ot*(.55+le()),Ot*.85,0).rotation.set(le(),k,le()*.35)}for(let T=0;T<1800;T++){let k=le()*86-43,V=le()*86-43,Z=Pe(k,V);if(!(Z<2||Math.abs(k)<2||Math.abs(V+1)<2||Math.abs(k)<9&&Math.abs(V-12)<6||Math.abs(k)<5&&V<0||Math.abs(Math.abs(k)-20)<6&&Math.abs(V+5)<6))for(let J=0;J<3;J++)at(r,[9405257,4738345,10655578][J],k+J*.09,Z+.12,V,.075,.24+le()*.46,0,3).rotation.z=le()-.5}for(let T=0;T<700;T++){let k=le()*sn,V=62+le()*136,Z=V*Math.cos(k),J=V*Math.sin(k),ht=Pe(Z,J);if(!(Math.abs(Z)<9&&J<0))if(T%4===0)for(let Ot=0;Ot<4;Ot++)Dt(s,3751206,Z+.15*Ot,ht+.45,J,.2,.5+le(),.06,0).rotation.z=le()-.5;else{let Ot=le()**4*6+.22;Dt(s,5327942,Z,ht,J,Ot,Ot*.8,Ot,0),Ot>1&&c(Z,J,Ot*1.55,Ot*1.55)}}for(let T=0;T<43;T++)N(r,T%3?li:9003078,0,1.55,47+T*.5,4.6,.25,.477);for(let T=0;T<6;T++)for(let k of[-2.3,2.3])at(r,li,k,-1,48+T*3.8,.18,7),at(r,pe,k,2.28,48+T*3.8,.197,.13);for(let T of[-1.8,1.8])at(r,pe,T,3,65,.068,3),at(r,Ds,T,4.5,65,.19,.4),on(e,16759143,T,4.5,65,2);h("pier",1.8,3.8,65,"\u70B9\u691C\u3059\u308B",.94);let b=(T,k,V,Z,J=1)=>{N(T,li,k,V,Z,J,J,J);for(let ht of[-1,1])N(T,11765848,k+ht*.39*J,V,Z,J*.11,J*1.05,J*1.04),N(T,10253129,k,V+ht*J*.41,Z,1.03*J,.1*J,1.06*J);N(T,12888955,k,V,Z+.54*J,.55*J,.25*J,.01)};p("food",-1,56,1,1),b(g("food",-1,2.21,56),0,0,0),h("food",-1,2.25,56,"\u6301\u3061\u4E0A\u3052\u308B");function L(T,k,V,Z,J,ht){let Ot=ot(r,T,6,k);function Bt(Ut,Yt,lt,gt,xt,Nt,wt=ht,oe=!0){N(Ot,wt,Ut,Yt,lt,gt,xt,Nt),oe&&c(T+Ut,k+lt,gt,Nt,!0)}for(let Ut=0;Ut<Z*2;Ut++)N(Ot,Ut%2?8543042:9003593,0,.002,Ut*.5-Z/2+.25,V,.044,.488);for(let Ut of[-1,1]){Bt(Ut*V/2,.52,0,.22,1.05,Z),Bt(Ut*V/2,2.98,0,.22,.84,Z,ht,!1);for(let Yt of[-1,1])Bt(Ut*V/2,1.82,Yt*(Z/4+.79),.22,1.54,Z/2-1.58,ht,!1);Bt(Ut*V/2,1.82,0,.22,1.54,.075,pe,!1);for(let Yt of[1,2.57])Bt(Ut*V/2,Yt,0,.36,.1,3.4,li,!1);Bt(Ut*(V/4+.58),1.7,Z/2,V/2-1.16,3.4,.23);for(let Yt of[-1,1])N(Ot,li,Ut*V/2,1.7,Yt*Z/2,.38,3.5,.38);N(Ot,li,Ut*1.15,1.5,Z/2,.2,3,.43),N(Ot,4080704,Ut*V/4,3.9,0,V*.55,.17,Z+1).rotation.z=-Ut*Math.atan(2/V);for(let Yt=0;Yt<8;Yt++)N(Ot,5456689,Ut*(V/4+.59),.22+Yt*.4,Z/2+.13,V/2-1.19,.022,.025)}Bt(0,1.7,-Z/2,V,3.4,.23),N(Ot,li,0,3,Z/2,2.5,.83,.36),ce(Ot,J,0,3.08,Z/2+.19,2.15,.54),N(Ot,4405552,0,3.45,0,V,.18,Z);for(let Ut=0;Ut<6;Ut++)for(let Yt of[-1,1])N(Ot,ht,0,3.5+Ut*.155,Yt*Z/2,V*(1-Ut/6),.16,.14);N(Ot,pe,0,4.45,0,.22,.19,Z+1);for(let Ut of[-1,1])N(Ot,li,Ut*(V/2-.25),2.71,0,.15,.16,Z);at(Ot,pe,0,3.16,0,.05,.5),at(Ot,1848886,0,2.91,0,.44,.25,.14),Dt(Ot,Ds,0,2.76,0,.14,.14,.14),Is(e,16758632,T,8.5,k,V>10?11:7,V*.83),on(e,16760430,T,8.75,k,1.15)}L(0,12,16,10,"\u89B3 \u6E2C \u5BBF \u820E",11642250),L(-20,-5,10,9,"\u897F \u5009 \u5EAB",8681825),L(20,-5,10,9,"\u767A \u96FB \u5BA4",6321781);for(let T of[-6,-3,3,6])N(r,li,T,9.32,12,.25,.3,10);for(let[T,k]of[[0,17],[-20,-.5],[20,-.5]]){N(r,pe,T,9.61,k+.5,4.1,.14,1.45).rotation.x=.11;for(let V of[-1,1])N(r,li,T+V*1.88,7.76,k+.94,.16,3.58,.16),Rt(r,li,[T+V*1.88,8.86,k+.95],[T+V*1.32,9.51,k+.95],.08);N(r,pe,T+1.51,8.37,k+.25,.32,.62,.27),N(r,Ds,T+1.51,8.37,k+.32,.24,.38,.32),on(e,16760434,T+1.51,8.37,k+.52,1.47)}N(r,li,-2.35,7.37,8.75,.2,2.8,3.5),c(-2.35,8.75,.2,3.5,!0),ce(r,"\u7121 \u7DDA \u5BA4",-4.9,8.69,7.13,1.85,.46);function C(T,k,V,Z){N(r,li,T,6.87,k,V,.14,Z),c(T,k,V,Z);for(let J of[-1,1])for(let ht of[-1,1])N(r,pe,T+J*(V/2-.12),6.41,k+ht*(Z/2-.1),.1,.84,.1)}C(-5,8.17,4.6,1.45),N(r,pe,-5,7.32,8.2,1.6,.78,.9);for(let T=0;T<8;T++)N(r,527114,-5.48,7.08+T*.064,8.66,.5,.035,.04);N(r,Ds,-4.68,7.5,8.67,.73,.21,.04);for(let T=0;T<4;T++)at(r,6910060,-4.97+T*.2,7.15,8.71,.076,.11).rotation.x=1.57;Rt(r,pe,[-5.62,7.6,8.2],[-5.93,8.55,8.2],.02),Is(e,16758888,-5,7.95,8.95,3,5),h("radio",-5,7.36,8.55,"\u7121\u7DDA\u3092\u4F7F\u3046",.85);for(let T=0;T<5;T++)N(r,T===4?7024421:Xi,-3.45,6.96+T*.042,8.48,.86,.04,.67).rotation.y=.14;ce(r,"\u89B3\u6E2C\u53F0\u5E33",-3.44,7.05,8.86,.82,.24),h("album",-3.46,7.1,8.55,"\u8A18\u9332\u3092\u898B\u308B");for(let T=0;T<3;T++)N(r,li,-7.7,6.45+T*.5,14.73,.48,.075,2.6);for(let T=0;T<20;T++)at(r,[11822393,10065271,9190706][T%3],-7.64,6.62+Math.floor(T/7)*.5,13.66+T%7*.36,.134,.29);h("pantry",-7.62,7.15,14.75,"\u68DA\u3092\u8ABF\u3079\u308B",1),N(r,9210228,-5.01,6.52,16.28,3.7,1.04,1.22),c(-5,16.28,3.7,1.22),N(r,pe,-5.4,7.05,16.24,1.38,.05,.82),at(r,pe,-5.4,7.32,16.59,.04,.54),N(r,pe,-5.4,7.56,16.38,.08,.09,.42);for(let T=0;T<4;T++)at(r,T%2?Xi:7878437,-4.4+T*.3,7.18,16.33,.1,.29);h("sink",-5.42,7.2,16.22,"\u86C7\u53E3\u3092\u8ABF\u3079\u308B",.91),N(r,li,5.86,6.32,8.34,3.46,.58,1.76),c(5.86,8.34,3.46,1.76),N(r,Xi,5.86,6.7,8.34,3.42,.25,1.72),N(r,4279891,5.36,6.87,8.34,2.42,.22,1.77),Dt(r,Xi,7,6.91,8.3,.44,.18,.69);for(let T=0;T<4;T++)N(r,6846328,4.4+T*.12,6.99,8.34,.045,.025,1.78);h("bed",5.83,6.92,8.72,"\u30D9\u30C3\u30C9\u3092\u8ABF\u3079\u308B",1.25);function D(T,k,V){N(T,5847340,k,6.39,V,1.17,.78,.55);for(let Z of[-1,1])N(T,11902313,k+.39*Z,6.39,V,.08,.81,.58);N(T,pe,k,6.83,V,.36,.12,.1)}D(r,3.14,8.2),c(3.14,8.2,1.16,.56),h("pack",3.14,6.53,8.2,"\u9784\u3092\u8ABF\u3079\u308B"),h("window",7.94,7.8,12,"\u5916\u3092\u898B\u308B",1.35),C(5.13,15.57,3.2,1.35);for(let T=0;T<9;T++)N(r,[Xi,10574133,4678747][T%3],4+T*.18,7.25,15.72,.16,.6+le()*.18,.43);ce(r,"12\u3000\uFF0F\u3000\u51EA\u5F85\u3061",3.4,8.1,7.15,1.45,.52),N(r,8275254,1.56,6.046,12,4.55,.02,3.3);for(let T of[-1,1])N(r,13805685,1.56,6.062,12+T*1.48,4.45,.01,.04);let z=(T,k,V,Z,J,ht=0)=>{ce(r,k,V,Z,J,1.38,.58,"#c3ad83","#392e20",ht),h(T,V,Z,J,"\u8AAD\u3080",.73)};z("route","\u65E7 \u822A \u8DEF \u56F3",-1.14,7.61,7.13),z("shifts","\u5F53 \u76F4 \u8868",1.12,7.61,7.13),z("water","\u98F2 \u7528 \u6C34",-23,7.98,-9.34),z("meter","\u9001 \u96FB \u53F0 \u5E33",22.4,7.45,-.64,Math.PI);for(let T=0;T<4;T++){N(r,12956815,-6+T*.68,7.85,16.855,.56,.75,.015).rotation.z=le()*.17;for(let k=0;k<6;k++)N(r,7956812,-6+T*.68,7.62+.091*k,16.839,le()*.28+.16,.012,.008)}let q=(T,k)=>{N(r,li,T,6.46,k,.67,.1,.67),N(r,li,T,6.98,k+.31,.66,.37,.11);for(let V of[-1,1])for(let Z of[-1,1])N(r,li,T+V*.27,Z>0?6.55:6.24,k+Z*.28,.06,Z>0?1.1:.48,.06);c(T,k,.62,.62)};q(-6.57,9.56),q(5.63,14.1),at(r,Xi,-6.24,7.1,8.55,.128,.31),Se(r,new Vi(.089,.025,4,8),Xi,-6.11,7.12,8.55);for(let T=0;T<5;T++)N(r,[12029274,Xi,6375987][T%3],6.19,7+T*.085,15.6,.7,.076,.67).rotation.y=le()*.27;N(r,li,6.93,6.43,15.44,1.14,.82,1.08),c(6.93,15.44,1.14,1.08),at(r,pe,6.93,7.27,15.44,.04,.94),at(r,11233846,6.93,7.74,15.44,.42,.49,.24),on(e,16756058,6.93,7.52,15.44,1.46),C(-20,-8.45,7.8,1.42),p("crate",-20,-4,1.6,1.6),b(g("crate",-20,6.81,-4),0,0,0,1.6),h("crate",-20,6.9,-4,"\u6728\u7BB1\u3092\u8ABF\u3079\u308B",1.05);for(let T=0;T<6;T++)b(r,-24,6.7+T%2*1.36,-3-Math.floor(T/2)*1.55,1.33);c(-24,-4.5,1.4,4.7);for(let T=0;T<5;T++)Se(g("rope"+T,-22,6.1+T*.112,-5.5),new Vi(.53,.068,4,12),12225620,0,0,0).rotation.x=1.57;h("rope",-22,6.42,-5.5,"\u8ABF\u3079\u308B",.86),b(r,-21,7.4,-8.46,.88),h("case",-21,7.45,-8.16,"\u53E4\u3044\u7BB1\u3092\u8ABF\u3079\u308B");for(let T=0;T<5;T++)N(r,Xi,-19.6,6.97+T*.018,-8.06,.83,.017,.56).rotation.y=le();h("prints",-19.6,7.08,-8.09,"\u5199\u771F\u3092\u8ABF\u3079\u308B"),D(r,-16.1,-6.2),c(-16.1,-6.2,1.17,.55),ce(r,"\u5FA9\u8DEF\u3000\u4F50\u4F2F \u6E4A",-16.1,6.52,-5.912,.71,.28,"#edd9a4","#63261c"),h("ticket",-16.1,6.6,-6.2,"\u9784\u3092\u8ABF\u3079\u308B"),c(-17,1,1.38,1.38),at(r,4023902,-17,6.68,1,.72,1.36),at(r,pe,-17,7.38,1,.77,.11),h("bin",-17,7.22,1,"\u56DE\u53CE\u7BB1\u3092\u8ABF\u3079\u308B"),N(r,pe,19,6.52,-5.5,4.2,1,2.2),c(19,-5.5,4.2,2.2),at(r,4744539,19,7.68,-5.5,.81,3.72).rotation.z=1.57;for(let T=0;T<12;T++)at(r,pe,17.5+T*.2,7.68,-5.5,.85,.085).rotation.z=1.57;N(r,Ls,19,7.4,-4.58,1.27,.82,.3),ce(r,"\u4E3B\u767A\u96FB\u6A5F",19,7.58,-4.42,1,.27),h("motor",19,7.36,-4.43,"\u767A\u96FB\u6A5F\u3092\u8ABF\u3079\u308B",1.33),N(r,pe,23,7.48,-7,1.32,2.95,.74),N(r,Ls,23,7.48,-6.57,.26,.68,.35),h("switch",23,7.48,-6.6,"\u914D\u96FB\u76E4\u3092\u8ABF\u3079\u308B");for(let T=0;T<3;T++)at(r,pe,17+T*.54,7.66,-8.6,.18,3.32),at(r,Ls,17+T*.54,7.2,-8.6,.21,.21);for(let[T,k,V]of[["bottle",-42,22],["can",-48,5],["bag",-42,-19]]){let Z=Pe(k,V)+.16,J=g(T,k,Z,V);T==="bag"?(Dt(J,Xi,0,0,0,.6,.21,.47,0),Dt(J,Xi,.47,.09,0,.23,.07,.19,0)):(at(J,T==="can"?Ls:8899275,0,0,0,.17,.46).rotation.z=1.48,at(J,Xi,.25,.02,0,.14,.095).rotation.z=1.48),h(T,k,Z,V,"\u62FE\u3046",.49,3.6)}for(let[T,k,V]of[["east",43,0],["west",-43,0],["north",0,-44]]){let Z=Pe(k,V),J=g(T,k,Z,V);at(r,pe,k,Z+.94,V,.09,1.88),at(r,Ds,k,Z+1.97,V,.13,.24);for(let ht=0;ht<6;ht++)at(r,Ls,k,Z+.33*ht,V,.099,.11);for(let ht=0;ht<3;ht++)Rt(J,pe,[Math.sin(ht*2.094)*.72,0,Math.cos(ht*2.094)*.72],[0,1.33,0],.038);N(J,15050311,0,1.43,0,.76,.43,.42),h(T,k,Z+1.41,V,"\u6E2C\u5B9A\u70B9\u3092\u8ABF\u3079\u308B",.82)}for(let T of[-10,10])for(let k of[-24,2,21])if(at(r,li,T,8.13,k,.093,4.33),N(r,pe,T,10.31,k,1.55,.12,.12),at(r,Ds,T,10.07,k,.21,.28),on(e,16758868,T,10,k,2),k<20)for(let V=0;V<8;V++){let Z=J=>[T,10.42-Math.sin(J/8*Math.PI)*1.3,k+J/8*(k<0?26:19)];Rt(r,pe,Z(V),Z(V+1),.018)}let R=ot(e,0,0,-14),I=ot(R);for(let T=0;T<24;T++){let k=T*sn/24,V=ot(I,Math.sin(k)*4,6,Math.cos(k)*4);V.rotation.y=k,T>1&&T<23&&N(V,Xi,0,1.55,0,1.11,3.1,.31);for(let Z=0;Z<6;Z++){let J=T%6===0&&Z%2===1;N(V,Z===3?Ls:Xi,0,4.675+Z*3.15,0,1.11,J?1.2:3.16,.31)}N(V,pe,0,22.56,1.65,.055,1.13,.055),N(V,pe,0,23.12,1.65,1.51,.07,.07),N(V,pe,0,22.59,1.65,1.51,.038,.038)}at(I,pe,0,17,0,.47,22);for(let T=0;T<126;T++){let k=T*sn/42,V=ot(I,0,6+T*22/126,0);V.rotation.y=k,N(V,4409418,0,-.1,2.82,.61,.17,2.22),N(V,11772026,-.23,.001,2.8,.05,.015,2.21),T%2===0&&at(V,pe,0,.49,1.78,.028,1),Rt(V,pe,[0,1,1.78],[.27,1.175,1.76],.038),T%14===6&&(N(V,Ds,0,1.76,3.79,.35,.54,.16),on(R,16761719,0,1.76,0,.1).position.set(Math.sin(k)*3.59,1.76+T*22/126+6,Math.cos(k)*3.59))}ce(I,"\u706F\u3000\u53F0",0,9.52,4.19,2.1,.58),h("up",0,7.55,-10,"\u87BA\u65CB\u968E\u6BB5\u3092\u4E0A\u308B",1.55,4);let H=new Yr;H.absarc(0,0,5.85,0,sn,!1);let G=new Ys;G.moveTo(-3.85,-3.92),G.lineTo(-3.85,.6),G.lineTo(.6,.6),G.lineTo(.6,-3.92),G.closePath(),H.holes.push(G),Se(I,new da(H,{depth:.24,bevelEnabled:!1}),4080710,0,uh-.24,0).rotation.x=-Math.PI/2;let it=N(R,4080710,-1.625,uh-.12,1.66,4.46,.24,4.53);at(I,Xi,0,29,0,1.99,2),at(I,Ds,0,31.22,0,1.45,2.46);for(let T=0;T<12;T++)at(I,pe,Math.sin(T*sn/12)*1.76,31.25,Math.cos(T*sn/12)*1.76,.07,2.7);at(I,pe,0,32.61,0,2.44,.26),at(I,Ls,0,33.62,0,2.44,1.87,.15),at(I,pe,0,35,0,.067,2.1),N(it,pe,.36,.66,.35,.45,.13,.36),ce(it,"\u25BC\u3000\u968E\u6BB5",.36,.73,.35,.375,.14).rotation.x=-1.57,h("down",0,28.15,-10.7,"\u968E\u6BB5\u3092\u4E0B\u308A\u308B",1.38,3.9);for(let T=0;T<3;T++)Rt(I,pe,[Math.sin(T*2.094)*.6,28,-4.78+Math.cos(T*2.094)*.6],[0,29.36,-4.78],.05);N(I,pe,0,29.54,-4.78,.77,.49,.4),at(I,1054231,0,29.55,-5.1,.19,.42).rotation.x=1.57,h("camera",0,29.5,-18.78,"\u30AB\u30E1\u30E9\u3092\u8ABF\u3079\u308B",.72);let W=ot(R,0,31,0),tt=at(W,new Ge({color:16767624,transparent:!0,opacity:.069,depthWrite:!1,blending:Qs}),0,0,-94,18,.01,1);tt.scale.y=188,tt.rotation.x=1.57,on(R,16764520,0,31,0,13);for(let T of[-.24,.24])at(I,12097905,T,29.76,-4.54,.072,.12).rotation.x=Math.PI*.5;N(I,1383712,0,29.54,-4.56,.3,.18,.1),N(I,8693423,0,29.54,-4.49,.21,.115,.02);for(let T=0;T<9;T++){let k=-54-T*9,V=T%2?2.8:-2.8,Z=Pe(V,k);at(s,pe,V,Z+1,k,.12,2),Dt(s,"!#c0fffd",V,Z+2,k,.15,.25,.15),on(s,11403263,V,Z+2,k,2)}let rt=ot(s,9,-13,-96);rt.rotation.z=-.26,rt.rotation.y=.28;for(let T=0;T<8;T++)N(rt,T>5?Ls:4995376,0,T*.43,0,3+.43*T,.41,14+T*.59);N(rt,12102795,0,4,-2,4,3,6),at(rt,pe,0,6,0,.12,13);for(let T=0;T<4;T++)N(rt,pe,-2.03,4.6,-4+T*1.3,.12,.9,1);ce(rt,"\u306A\u304E\u4E38",0,2.85,9,3.8,1),c(9,-96,8,18),h("wreck",5,-11,-90,"\u8239\u4F53\u3092\u8ABF\u3079\u308B",2.7,5,()=>s.visible);let Ct=Pe(0,-134),Xt=[];N(s,396044,0,Ct+3,-134,10,8,.44);for(let T of[-1,1]){let k=ot(i,T*2.08,Ct+3,-133.36);Xt.push(k),N(k,pe,0,0,0,4.11,7,.38);for(let V=-2;V<3;V++)N(k,4609627,0,V*1.2,0,4.1,1.1,.46);N(k,"!#b9ffff",-T*1.85,0,.3,.07,6,.12)}for(let T of[-3,3])N(s,"!#9dfff6",T,Ct+2.6,-132.6,.11,5,.2);return c(0,-133.5,10,2),h("gate",0,Ct+2,-132,"\u6249\u3092\u8ABF\u3079\u308B",3.1,5,()=>s.visible),ai(r),ai(I),ai(s),{root:t,targets:o,walls:a,barriers:l,mounted:f,doors:Xt,hatch:it,beam:W,abyss:s,pieces:u,land:e,tower:R,props:i,lab:!1}}function z0(n,t,e,i=12){let s=[],r=[];e.forEach(([a,l,c,h],u)=>{for(let f=0;f<i;f++){let p=sn*f/i;s.push(a,l+Math.cos(p)*c,Math.sin(p)*h);let g=u*i+f,x=u*i+(f+1)%i;u&&r.push(g-i,x-i,g,x-i,x,g)}});let o=new Ke;return o.setAttribute("position",new xe(s,3)),o.setIndex(r),o.computeVertexNormals(),Se(n,o,t,0,0,0)}function Fa(n,t=!1){let e=ot(n),i=ot(e),s=ot(e,-59,1,0),r=t?5212065:2306881,o=t?14280679:8689305,a=t?"!#39ffff":1384747,l=[[-62,1,1,2],[-50,0,4,5],[-36,0,8,8],[-18,0,13.4,12],[3,0,16,14],[23,0,16,14],[38,1,14,13],[50,1,11,11],[59,0,8,8],[65,-1,4,4],[67,-2,.1,.1]];t&&l.splice(7,4,[47,2,9,9],[51,0,5,7],[55,-2,3,6],[72,-3,2,3],[74,-3,.3,.4]),z0(i,r,l),z0(i,o,l.map(([c,h,u,f])=>[c,h-u*.59,u*.48,f*.84]));for(let c of[-1,1]){let h=Dt(i,r,0,-8,c*19,23,2.3,5);h.rotation.y=c*.58,h.rotation.z=.23,Dt(s,r,-7,0,c*10,8,1.55,14).rotation.y=c*-.57,Dt(i,a,39,0,c*12.72,2.2,1.28,.66),Dt(i,t?"!#89fcff":527375,39,.06,c*13.21,1.32,.88,.54),Dt(i,"!#e9faff",39.45,.26,c*13.71,.19,.16,.11);for(let u=6;u<l.length-1;u++){let[f,p,g,x]=l[u],[d,m,_,v]=l[u+1];Rt(i,a,[f,p-g*.32,c*x*.965],[d,m-_*.32,c*v*.965],.32)}if(t){for(let u of[-25,-13,0,12,24,34]){let f=u<-14?11:u>30?14.8:16.27;at(i,2439248,u,0,0,f,.93,f,10).rotation.z=1.57,at(i,a,u+.52,0,0,f,.36,f,10).rotation.z=1.57}at(i,2110273,19,0,c*14,5,2).rotation.x=1.57,at(i,a,19,0,c*15.1,3,.5).rotation.x=1.57}else{for(let u=0;u<45;u++){let f=le()*47-14,p=le()*10-3;Dt(i,u%3?3360079:5465193,f,p,c*(13.94-p*p*.029-Math.max(0,-f)*.135),le()*1.8,.32,.17,0)}for(let u=0;u<3;u++)Rt(i,11974308,[15+u*2,7,c*12.6],[21+u*2,-2,c*14.2],.27)}}return at(i,r,-21,12,0,6,t?18:9,.24,6).rotation.z=.5,ai(i),{g:e,tail:s,move(c){s.rotation.z=Math.sin(c*2)*.33,s.rotation.x=Math.sin(c)*.14}}}function fh(n,t,e,i,s,r=!1){let o=ot(n,t,e,i);o.scale.setScalar(s);let a=ot(o),l=[];Dt(a,r?1452084:4357004,0,1,0,2.2,2.35,1.94,2);for(let c=0;c<13;c++){let h=sn*c/13,u=Math.sin(h),f=Math.cos(h);Dt(a,r?2705748:6532284,u*1.64,.57,f*1.45,.55,1.63,.56),Dt(a,"!#67dfdf",u*2.11,.35,f*1.95,.065,.64,.07);let p=ot(o,u*1.45,-.42,f*1.36);l.push(p);for(let g=0;g<7;g++){let x=d=>[u*d*d*.042,-d*.68,f*d*d*.042+Math.sin(d*.87)*.42];Rt(p,2441296,x(g),x(g+1),.31-g*.038),g%2===0&&Dt(p,"!#44c3c1",...x(g),.15,.16,.16)}}for(let c=-2;c<=2;c++){let h=c*.65,u=.53+Math.abs(c)*.32,f=2.05-c*c*.082,p=c?.236:.48;Dt(a,463897,h,u,f,p*1.32,p*1.43,p),Dt(a,"!#ffcf79",h,u,f+p*.65,p,p,.6*p),Dt(a,726038,h,u,f+p*1.19,.23*p,.85*p,.19*p)}return ai(a),l.forEach(ai),{g:o,move(c){o.position.y=e+Math.sin(c*.76)*s*.33,l.forEach((h,u)=>{h.rotation.z=.31*Math.sin(c+u),h.rotation.x=.23*Math.cos(u+c)})}}}function dh(n,t,e,i,s){let r=ot(n,t,e,i),o=[];r.scale.setScalar(s),Dt(r,3163484,0,0,0,1.12,.46,1.68),Dt(r,10666942,0,-.21,0,1,.28,1.58);for(let a of[-1,1]){let l=ot(r,a*.69,0,0),c=new Ke,h=[[0,.3,1.29],[1.56,.11,.7],[3.45,.42,-.69],[1.82,0,-.61],[0,-.08,-1.23],[.4,.24,0]];c.setAttribute("position",new xe(h.flatMap(([u,f,p])=>[u*a,f,p]),3)),c.setIndex([0,1,5,1,2,5,2,3,5,3,4,5]),c.computeVertexNormals(),Se(l,c,5270151,0,0,0),Dt(r,1515564,a*.69,0,1.1,.21,.17,.26),Dt(r,"!#9effff",a*.7,0,1.31,.12,.065,.11),Rt(r,7771030,[a*.49,0,1],[a*.59,.18,2.03],.16);for(let u=0;u<5;u++)Dt(l,"!#64d7f9",a*(.41+u*.39),.282,.36-u*.096,.07,.042,.09);o.push(l)}return Rt(r,2504520,[0,.07,-1],[0,.02,-5.78],.055),{g:r,move(a){r.position.y=e+Math.sin(a+t)*s*.38,o.forEach((l,c)=>l.rotation.z=Math.sin(a*1.9+t)*(c?1:-1)*.42)}}}function Pf(n,t){let e=ot(n,18,16.36,0);e.rotation.y=Math.PI/2;let i=t?15300903:3376276,s=t?13734760:15775882,r=2366490,o=2636874;at(e,o,0,0,0,2,.3),N(e,o,0,.55,-.22,.63,.86,.18),N(e,o,0,.45,0,.63,.15,.5),N(e,o,0,.79,.65,1.3,.27,.45);for(let c=0;c<7;c++)N(e,c%2?"!#f7aa24":"!#b5ffff",-.43+c*.14,.94,.6,.091,.025,.14);for(let c of[-1,1])Rt(e,o,[c*.74,0,-.5],[c*.74,1.2,-.5],.045),Rt(e,o,[c*.74,1.2,-.5],[c*.74,.9,.91],.045),Rt(e,2503234,[c*.14,.58,0],[c*.14,.62,.41],.114),Rt(e,2503234,[c*.14,.62,.41],[c*.14,.22,.47],.087),Dt(e,r,c*.14,.2,.52,.1,.08,.17),Rt(e,i,[c*.228,1.05,0],[c*.29,.82,.14],.087),Rt(e,i,[c*.29,.82,.14],[c*.234,1,.4],.076),Dt(e,s,c*.23,1,.43,.06,.079,.087),Rt(e,o,[c*.23,.78,.43],[c*.23,1.09,.43],.031);at(e,i,0,.84,0,.188,.59,.253,9).scale.z=.158;for(let c of[-1,1])Rt(e,16178864,[c*.1,.6,.123],[c*.16,1.12,.126],.028);at(e,s,0,1.15,0,.073,.17);let a=ot(e,0,1.318,0);Dt(a,s,0,0,0,.116,.157,.128,2),Dt(a,s,0,-.064,.049,.098,.09,.084),Dt(a,r,0,.064,-.024,.133,.125,.145),Dt(a,s,0,-.03,.13,.019,.033,.026);for(let c of[-1,1])Dt(a,s,c*.111,-.014,0,.026,.042,.023),Dt(a,r,c*.052,.001,.117,.019,.009,.009),N(a,r,c*.051,.027,.119,.058,.008,.012).rotation.z=c*.1,t&&Dt(a,3159610,c*.052,0,.122,.049,.031,.014);t&&(N(a,r,0,.006,.133,.09,.008,.008),at(a,2241874,0,.142,0,.146,.099,.112),Dt(a,1516597,0,.105,.105,.124,.013,.12));let l=Dt(a,7421490,0,-.084,.128,.038,.006,.009);return ce(e,t?"\u4F50 \u4F2F":"\u89B3 \u6E2C \u54E1",0,.89,.17,.18,.065,"#efe7cf","#111111"),c=>{a.rotation.y=(t?1:-1)*(.38+.22*Math.sin(c*2)),a.rotation.x=.09*Math.sin(c*3),l.scale.y=.009+.008*Math.sin(c*18)}}function G0(n){let t=ot(n),e=ot(t),i=[],s=[],r=[],o=1450797,a=3491923,l="!#90fcff",c="!#ffbb66",h=new Ge({color:4250330,transparent:!0,opacity:.13,depthWrite:!1});for(let d=0;d<30;d++)N(e,a,0,(29-d)*.2,57-d*.5,7.4,.36,.52);for(let d of[-1,1]){N(e,o,d*3.85,5,49,.6,14,18),N(e,l,d*3.49,5.2,49,.1,.14,17).rotation.x=-.38,N(e,o,d*34,19,40,60,50,1),N(e,o,d*51,20,-18,2,56,120),N(e,a,d*16,0,-18,.32,1.9,118);for(let m=0;m<5;m++)at(e,a,d*(18+m*2),-1,-20,.79,120).rotation.x=1.57;for(let m=-74;m<40;m+=10){at(e,o,d*18,17,m,1.36,56,1.36,8),at(e,l,d*18,4,m,1.4,.3,1.4,8),N(e,a,d*18,35,m,35,2,2),N(e,l,d*9,33.9,m,12,.1,.32);for(let _=0;_<3;_++)at(e,a,d*(31+_*4),20,m,1.75,59),at(e,l,d*(31+_*4),7+_*2,m,1.8,.2)}}N(e,o,0,6,58,8,9,1),N(e,o,0,10,-79,110,95,1),N(e,o,0,46,-18,102,1,118);for(let d=0;d<30;d++){let m=40-d*4;for(let _=-3;_<=3;_++)N(e,_%2===0?a:o,_*4.6,-.32,m,4.56,.61,3.96);for(let _ of[-4,4])N(e,l,_,0,m,.07,.03,3.81)}Is(t,8191999,0,5,26,61,34),Is(t,7797503,0,6,-44,69,35);for(let d of[-1,1])for(let m of[23,5]){at(e,o,d*11,1,m,4.37,2),at(e,h,d*11,8,m,4,12,4,12);for(let _ of[2,14])at(e,l,d*11,_,m,4.2,.13),at(e,a,d*11,_+.26,m,4.3,.32);r.push((d*m>12||d*m<-12?fh:dh)(t,d*11,8,m,m>10?1.11:.92)),on(t,1625064,d*11,7,m,15),s.push([d*11-4.3,d*11+4.3,m-4.3,m+4.3])}N(e,h,-16,18,-36,.25,53,75);let u=Fa(t);u.g.position.set(-32,18,-35),u.g.rotation.y=-Math.PI*.5,u.g.scale.setScalar(.63),Is(t,6802909,-18,18,-12,310,52);for(let d of[-1,1])for(let m of[-20,-38,-56])N(e,l,15.75*d,6,m,.13,13,.25),on(t,8186618,15.75*d,5,m,4);function f(d,m,_,v){N(e,a,_,.74,v,2.1,1.47,.88),N(e,o,_,1.63,v,2.45,.86,.46),ce(e,m,_,1.66,v+.237,2.32,.67,"#06282f","#88fff4"),s.push([_-1.35,_+1.35,v-.79,v+.79]),i.push({id:d,label:"\u7AEF\u672B\u3092\u8AAD\u3080",v:new we(_,1.5,v+.34),range:4,size:1.42})}f("scan","01\u3000\u5165\u57DF\u7167\u5408",0,35),f("tank","02\u3000\u9069\u5FDC\u8A66\u9A13",-9,29),f("control","03\u3000\u6D77\u6D0B\u5236\u5FA1",9,11),f("whalelog","04\u3000\u653E\u6D41\u8A18\u9332",-13,-15),f("office","05\u3000\u901A\u4FE1\u8A18\u9332",5,-39);let p=fh(t,0,10,-69,2.45,!0);for(let d=0;d<3;d++)Se(e,new Vi(9+d*2,.12,4,24),d===1?c:l,0,11,-76);on(t,16031325,0,12,-75,39);let g=Is(t,7460351,1,13,-57,0,38);i.push({id:"mind",v:new we(0,3,-61),range:6,size:4,label:"\u547C\u3073\u304B\u3051\u308B"});let x=ot(t,0,-10,-59);for(let d=-11;d<=11;d++)for(let m=0;m<5;m++){let _=Math.floor(le()*8+6);for(let v=0;v<_;v++){let M=ot(x,d*.81,v*.22,-m*.49);M.rotation.y=le()*.35-.17,N(M,14930848,0,0,0,.76,.214,.41),N(M,16775402,0,0,0,.147,.224,.42),m===0&&v%2===0&&ce(M,"\xA5 10000",0,0,.214,.65,.183,"#e4d8ae","#594736")}}return ai(x),ai(e),{lab:!0,root:t,walls:s,targets:i,barriers:[],cash:x,spot:g,boss:p,update(d){r.forEach(m=>m.move(d)),p.move(d),u.move(d),u.g.position.y=17+Math.sin(d*.42)*2}}}function V0(n){let t=Fa(n),e=ot(n),i=new qs(new Zs(1,0),new Ge({color:13954282,transparent:!0,opacity:.62}),1150);e.add(i),i.frustumCulled=!1;let s=Array.from({length:i.count},()=>[le()*sn,le(),le(),le()]),r=new oi;function o(a,l){let c=kt((a-2.7)/7.7,0,1);t.g.position.set((c-.5)*96,-31+78*Math.sin(Math.PI*c),-106),t.g.rotation.z=1.04-c*2,t.g.rotation.x=-.25,t.g.scale.setScalar(1.44),t.g.visible=a>2.55&&a<12.3,a>10.4&&(t.g.position.y-=(a-10.4)*53),t.move(a),l.u.sw.value=kt((a-1.7)*.61,0,1)*kt((5-a)*.62,0,1),l.u.shadow.value=Math.sin(c*Math.PI),e.visible=a>=3&&a<14,e.visible&&(s.forEach(([h,u,f,p],g)=>{let x=a-(g<490?3:8.9)-p*1.55,d=u*42+x*(4+11*u),m=x*(13+f*36)-11*x*x;r.position.set(Math.sin(h)*d*1.4+(g<490?-19:19),m,-105+Math.cos(h)*d*.66),r.scale.setScalar(x<0||m<0?.001:1.8*(1.22-p)),r.scale.y*=1.95,r.updateMatrix(),i.setMatrixAt(g,r.matrix)}),i.instanceMatrix.needsUpdate=!0)}return{run:o,hide(){e.visible=t.g.visible=!1}}}function H0(n){let t=ot(n),e=ot(t),i=ot(t);N(e,4937571,0,-1,0,990,2,900);for(let h=-15;h<=15;h++)for(let u=-7;u<=7;u++){let f=h*26,p=u*26;if(!u||!(h%6))continue;let g=6+le()**2*29,x=[12745815,10927556,15062972,7968683,15519137][Math.floor(le()*5)];N(e,x,f,g*.5,p,20,g,19),N(e,5464680,f,g+1,p,8,2,6);for(let d=3;d<g;d+=4)for(let m of[-1,1])N(e,3757161,f,d,p+9.55*m,17,1.7,.2)}for(let h=-50;h<51;h++)N(e,16777215,h*8,.04,0,4,.05,.52);ai(e);let s=Fa(i),r=Fa(i,!0);s.g.position.set(0,63,0),r.g.position.set(25,60,-66),r.g.scale.setScalar(.83);let o=Pf(s.g,!1),a=Pf(r.g,!0),l=[];for(let h=0;h<12;h++){let u=(h%2?fh:dh)(i,-42-le()*135,55+le()*47,le()*190-95,2+le()*2);h%2===0&&(u.g.rotation.y=Math.PI/2),l.push(u)}for(let h=0;h<5;h++){let u=dh(i,55-h*30,41+h*3,37+h*10,2.3);u.g.rotation.y=Math.PI/2,l.push(u)}function c(h,u,f){i.position.x=-190+h*7%380,s.g.position.y=65+Math.sin(h)*1.6,r.g.position.y=61+Math.cos(h)*2,s.move(h),r.move(h+1),o(h),a(h),l.forEach(g=>g.move(h));let p=i.position.x;if(u===2||u===3){let g=u===2?r.g:s.g,x=g.scale.x,d=g.position.y+x*17.65;f.position.set(p+g.position.x+19.24*x,d+.19*x,g.position.z+.59*x),f.lookAt(p+g.position.x+18*x,d-.08*x,g.position.z)}else{let g=[[127,94,113,0,60,0],[87,85,-91,0,55,-45],[0],[0],[136,111,135,0,53,-19],[104,127,232,-38,55,-22]],[x,d,m,_,v,M]=g[u]||g[5];f.position.set(p+x,d+Math.sin(h*.35)*7,m+Math.sin(h*.25)*18),f.lookAt(p+_,v,M)}}return{root:t,update:c}}var Ns={route:["\u65E7\u822A\u8DEF\u56F3>\u662D\u548C\u4E94\u5341\u4E00\u5E74\u3001\u5341\u6708\u6539\u8A02\u3002\u706F\u53F0\u3092\u4E2D\u5FC3\u306B\u3001\u8D64\u925B\u7B46\u3067\u4E09\u3064\u306E\u5186\u304C\u63CF\u304B\u308C\u3066\u3044\u308B\u3002\u5185\u5074\u304B\u3089\u4E94\u6D77\u91CC\u3001\u5341\u4E94\u6D77\u91CC\u3001\u4E09\u5341\u6D77\u91CC\u3002","\u65E7\u822A\u8DEF\u56F3>\u4F59\u767D\u306B\u5C0F\u3055\u306A\u5B57\u3067\u300C\u5341\u4E00\u6708\u4E09\u65E5\u3001\u6C7D\u7B1B\u3092\u805E\u304F\u3002\u6771\u5357\u6771\u3002\u8996\u754C\u826F\u597D\u3001\u8239\u5F71\u306A\u3057\u300D\u3002\u305D\u306E\u4E0B\u306B\u306F\u3001\u540C\u3058\u7B46\u8DE1\u3067\u3073\u3063\u3057\u308A\u3068\u65E5\u4ED8\u304C\u7D9A\u3044\u3066\u3044\u308B\u3002","\u65E7\u822A\u8DEF\u56F3>\u6700\u5F8C\u306E\u66F8\u304D\u8FBC\u307F\u306F\u3001\u5341\u4E8C\u6708\u4E8C\u5341\u4E8C\u65E5\u3002\u300C\u672C\u65E5\u3001\u6C7D\u7B1B\u306B\u5FDC\u7B54\u3002\u660E\u304B\u308A\u3092\u4E8C\u5EA6\u906E\u308B\u3002\u76F4\u4E0B\u3088\u308A\u540C\u3058\u9593\u9694\u3067\u4E8C\u5EA6\u3001\u5149\u304C\u8FD4\u3063\u305F\u300D\u3002","\u65E7\u822A\u8DEF\u56F3>\u6D88\u3057\u30B4\u30E0\u306E\u8DE1\u3092\u659C\u3081\u304B\u3089\u898B\u308B\u3002\u5186\u306E\u4E2D\u5FC3\u306B\u3042\u3063\u305F\u306E\u306F\u706F\u53F0\u306E\u8A18\u53F7\u3067\u306F\u306A\u3044\u3002\u6DF1\u3055\u3092\u793A\u3059\u6570\u5B57\u3060\u3002"],shifts:["\u5F53\u76F4\u8868>\u65E5\u66DC\u65E5\u304B\u3089\u571F\u66DC\u65E5\u307E\u3067\u3001\u4E03\u3064\u306E\u6B04\u3002\u3069\u306E\u9031\u306B\u3082\u4E00\u4EBA\u306E\u540D\u524D\u3057\u304B\u306A\u3044\u3002\u4E8C\u304B\u6708\u524D\u304B\u3089\u3001\u3059\u3079\u3066\u306E\u7F72\u540D\u304C\u540C\u3058\u4EBA\u306E\u4EE3\u7B46\u306B\u5909\u308F\u3063\u3066\u3044\u308B\u3002","\u5F53\u76F4\u8868>\u6B04\u5916\u306E\u7533\u3057\u9001\u308A\u3002\u4E00\u3001\u7121\u7DDA\u306E\u6642\u5831\u304C\u4E8C\u91CD\u306B\u805E\u3053\u3048\u308B\u5834\u5408\u3001\u5F8C\u304B\u3089\u805E\u3053\u3048\u305F\u65B9\u306B\u6642\u8A08\u3092\u5408\u308F\u305B\u308B\u3053\u3068\u3002","\u5F53\u76F4\u8868>\u4E8C\u3001\u5C31\u5BDD\u5F8C\u306B\u6765\u8A2A\u8005\u304C\u3042\u3063\u3066\u3082\u5FDC\u7B54\u3057\u306A\u3044\u3002\u591C\u9593\u306E\u9023\u7D61\u54E1\u306F\u3001\u6238\u53E3\u3092\u4F7F\u7528\u3057\u306A\u3044\u3002","\u5F53\u76F4\u8868>\u4E09\u3001\u4E03\u65E5\u76EE\u3092\u8FCE\u3048\u308B\u8005\u306B\u7FCC\u9031\u306E\u5F53\u76F4\u8005\u306E\u6C0F\u540D\u3092\u77E5\u3089\u305B\u306A\u3044\u3002\u7B46\u5727\u304C\u5F37\u3059\u304E\u3066\u3001\u7D19\u304C\u7834\u308C\u304B\u3051\u3066\u3044\u308B\u3002"],water:["\u98F2\u7528\u6C34\u306E\u899A\u66F8>\u8CAF\u6C34\u69FD\u306E\u6383\u9664\u306F\u6708\u306B\u4E8C\u5EA6\u3002\u53D6\u6C34\u5F01\u3092\u9589\u3058\u3066\u304B\u3089\u3001\u6D77\u5074\u306E\u6392\u6C34\u53E3\u3092\u78BA\u304B\u3081\u308B\u3053\u3068\u3002","\u98F2\u7528\u6C34\u306E\u899A\u66F8>\u4E8C\u6708\u516B\u65E5\u3002\u8CAF\u6C34\u69FD\u306B\u9B5A\u304C\u3044\u308B\u3002\u3053\u3053\u306F\u96E8\u6C34\u3057\u304B\u5165\u3089\u306A\u3044\u306F\u305A\u3002\u307E\u3060\u900F\u660E\u3067\u3001\u76EE\u3060\u3051\u304C\u5999\u306B\u9752\u3044\u3002","\u98F2\u7528\u6C34\u306E\u899A\u66F8>\u4E8C\u6708\u4E5D\u65E5\u3002\u7DB2\u3092\u6301\u3063\u3066\u898B\u306B\u884C\u304F\u3068\u4F55\u3082\u3044\u306A\u3044\u3002\u68AF\u5B50\u3092\u4E0B\u308A\u3066\u307F\u308B\u3002\u69FD\u306E\u5E95\u306B\u3001\u624B\u306E\u3072\u3089\u307B\u3069\u306E\u84CB\u3002\u8033\u3092\u5F53\u3066\u308B\u3068\u547C\u5438\u97F3\u304C\u3057\u305F\u3002","\u98F2\u7528\u6C34\u306E\u899A\u66F8>\u4E8C\u6708\u5341\u65E5\u3002\u6C34\u8CEA\u691C\u67FB\u3001\u7570\u5E38\u306A\u3057\u3002\u4E0B\u306E\u968E\u304B\u3089\u3001\u3082\u3046\u958B\u3051\u306A\u3044\u3067\u307B\u3057\u3044\u3068\u9023\u7D61\u304C\u3042\u3063\u305F\u3002"],meter:["\u9001\u96FB\u53F0\u5E33>\u5BBF\u820E\u3001\u706F\u53F0\u3001\u5009\u5EAB\u3002\u4E09\u672C\u306E\u6298\u308C\u7DDA\u306F\u3044\u3064\u3082\u540C\u3058\u6642\u523B\u306B\u4E0A\u4E0B\u3057\u3066\u3044\u308B\u3002\u56DB\u672C\u76EE\u3060\u3051\u76EE\u76DB\u308A\u304C\u9055\u3046\u3002\u5358\u4F4D\u306E\u524D\u306B\u3001\u624B\u66F8\u304D\u306E\uFF2D\u3002","\u9001\u96FB\u53F0\u5E33>\u62C5\u5F53\u8005\u6240\u898B\u3002\u5317\u5074\u306E\u56DE\u7DDA\u304B\u3089\u3001\u767A\u96FB\u6A5F\u306E\u6700\u5927\u51FA\u529B\u3092\u5927\u5E45\u306B\u4E0A\u56DE\u308B\u9006\u6F6E\u6D41\u3092\u78BA\u8A8D\u3002\u63A5\u7D9A\u5148\u3092\u78BA\u8A8D\u3059\u308B\u305F\u3081\u3001\u6577\u8A2D\u56F3\u3092\u8ACB\u6C42\u3057\u305F\u3002","\u9001\u96FB\u53F0\u5E33>\u56DE\u7B54\u66F8\u3002\u8A72\u5F53\u306E\u30B1\u30FC\u30D6\u30EB\u306F\u4E0A\u9678\u4EE5\u524D\u304B\u3089\u6577\u8A2D\u3055\u308C\u3066\u304A\u308A\u3001\u5F53\u65B9\u306B\u7BA1\u7406\u6A29\u306F\u3042\u308A\u307E\u305B\u3093\u3002\u5CF6\u5074\u3067\u5207\u308A\u96E2\u3057\u3001\u5148\u7AEF\u3092\u6D77\u306B\u623B\u3057\u3066\u304F\u3060\u3055\u3044\u3002","\u9001\u96FB\u53F0\u5E33>\u8FFD\u8A18\u3002\u6628\u591C\u5207\u65AD\u3057\u305F\u5148\u7AEF\u304C\u3001\u4ECA\u671D\u306B\u306F\u5143\u901A\u308A\u306B\u306A\u3063\u3066\u3044\u305F\u3002\u4F5C\u696D\u8005\u4E8C\u540D\u304C\u78BA\u8A8D\u3002\u63A5\u5408\u90E8\u306F\u898B\u5F53\u305F\u3089\u305A\u3002"]};var Ft=n=>document.getElementById(n);function re(n,t=!0){Ft(n).hidden=!t}var W0;function di(n,t=2900){Ft("toast").textContent=n,clearTimeout(W0),W0=setTimeout(()=>Ft("toast").textContent="",t)}var ph,lr;function gh(n){lr=[...n.querySelectorAll("button:enabled")];function t(e){ph?.classList.remove("selected"),ph=e,e?.classList.add("selected")}lr.forEach(e=>e.onmouseenter=()=>t(e)),t(lr[0])}function X0(n){["KeyW","KeyS","ArrowUp","ArrowDown"].includes(n)?lr[(lr.indexOf(ph)+lr.length+(["KeyW","ArrowUp"].includes(n)?-1:1))%lr.length]?.onmouseenter():(n==="KeyE"||n==="Enter")&&ph?.click()}function cr(n,t,e){re("modal"),Ft("modal").innerHTML='<section class="panel"><h2>'+n+"</h2><p>"+t+"</p><nav></nav></section>";let i=Ft("modal").querySelector("nav");for(let[s,r]of e){let o=document.createElement("button");o.innerText=s,o.onclick=r,i.append(o)}gh(i)}function q0(n,t){cr("\u8A2D\u5B9A","",[]);let e=Ft("modal").querySelector("p"),i=["\u30DE\u30B9\u30BF\u30FC\u97F3\u91CF","BGM \u97F3\u91CF","\u74B0\u5883\u97F3\u97F3\u91CF","\u52B9\u679C\u97F3\u97F3\u91CF","\u30DE\u30A6\u30B9\u611F\u5EA6","\u8996\u91CE\u89D2","\u6587\u5B57\u9001\u308A\u901F\u5EA6","\u30AB\u30E1\u30E9\u306E\u63FA\u308C","\u63CF\u753B\u54C1\u8CEA"];Object.keys(Ve).forEach((r,o)=>{let a=document.createElement("label");a.innerHTML=i[o]+(r==="quality"?'<select><option value="0">\u8EFD\u91CF</option><option value="1">\u6A19\u6E96</option><option value="2">\u9AD8\u7CBE\u7D30</option></select>':'<input type="range" min="'+(r==="fov"?55:0)+'" max="100"><output></output>'),e.append(a);let l=a.firstElementChild;l.value=Ve[r];function c(){l.nextSibling&&(l.nextSibling.innerText=Ve[r])}l.oninput=()=>{Ve[r]=Number(l.value),c(),Na(),t()},c()}),e.insertAdjacentHTML("beforeend",'<label>\u30D5\u30EB\u30B9\u30AF\u30EA\u30FC\u30F3<input type="checkbox"></label><button id="back">\u623B\u308B</button>');let s=e.querySelector("[type=checkbox]");s.checked=!!document.fullscreenElement,s.onchange=async()=>{try{await(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen())}catch{di("\u5168\u753B\u9762\u306B\u5909\u66F4\u3067\u304D\u307E\u305B\u3093")}s.checked=!!document.fullscreenElement},Ft("back").onclick=n,gh(e)}var mh=class{constructor(t){this.tick=t}start(t,e){this.lines=[...t],this.done=e,this.next()}next(){if(!this.lines.length){re("talk",!1),this.done();return}let t=this.lines.shift().split(">");this.name=t.length===2?t[0]:"\u79C1",this.line=t.at(-1),this.progress=0,this.draw(),re("talk")}draw(){Ft("talk").innerHTML="<strong>"+this.name+"</strong>"+this.line.slice(0,this.progress)+"<small>\uFF25 "+(this.progress>=this.line.length?"\u25BE":"\u2026")+"</small>"}update(t){if(this.progress>=this.line.length)return;let e=Math.floor(this.progress);this.progress+=t*(10+Ve.speed*.45),e!==Math.floor(this.progress)&&(this.draw(),e%2===0&&this.tick(this.name))}advance(){this.progress<this.line.length?(this.progress=this.line.length,this.draw()):this.next()}};var lM={"7-9":{title:"\u6B8B\u7559\u6CE2\u5F62\u306E\u5FA9\u5143",tag:"ARCHIVE  /  03",labels:["\u56FA\u5B9A","\u70B9\u706F","\u8EE2\u9001"],units:[" \u65E5"," \u65E5"," \u65E5"],start:[0,0,0],values:Array(3).fill([1,2,3,4,5,6,7]),correct:[4,5,6],text:"\u89B3\u6E2C\u7AEF\u672B\u3000\uFF5C\u3000\u6D77\u9762\u304C\u505C\u6B62\u3057\u305F\u65E5\u3001\u683C\u5B50\u72B6\u306E\u5149\u304C\u73FE\u308C\u305F\u65E5\u3001\u6D77\u6C34\u304C\u6D88\u3048\u305F\u65E5\u3092\u7167\u5408\u3057\u3066\u304F\u3060\u3055\u3044\u3002",hint:"\u624B\u5E33\u3068\u81EA\u5206\u306E\u8A18\u9332\u306F\u4E00\u81F4\u3057\u3066\u3044\u308B\u3002\uFF15\u65E5\u76EE\u3001\uFF16\u65E5\u76EE\u3001\uFF17\u65E5\u76EE\u3002"}};function Y0(n,t,e,i){let s=lM[n];if(!s)return null;let r=i.values??=[...s.start],o=i.row??0,a=0,l="",c=Ft("instrument"),h=()=>r.every((f,p)=>f===s.correct[p]);function u(){let f=r.reduce((g,x,d)=>g+Math.abs(x-s.correct[d]),0),p=Math.max(3,100-f*11);c.innerHTML="<article><small>"+s.tag+"</small><h2>"+s.title+'</h2><section><div class="needle" style="left:'+p+'%"></div></section><p>'+s.text+"</p>"+s.labels.map((g,x)=>'<div class="dial '+(x===o?"selected":"")+'">'+g+"<span> \u25C2\u3000"+s.values[x][r[x]]+s.units[x]+"\u3000\u25B8 </span></div>").join("")+'<p class="msg">'+(a>=2?s.hint:l)+"</p>",c.querySelector("section").classList.toggle("green",h())}return re("instrument"),u(),f=>{let p=s.labels.length;if(f==="KeyE"){if(h()){t.fx("switch"),re("instrument",!1),e();return}a++,l="\u7167\u5408\u3067\u304D\u307E\u305B\u3093\u3002\u8A2D\u5B9A\u5024\u3092\u518D\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002",t.play(132,76,.33,.17,"triangle")}else{if(l="",f==="KeyA"||f==="KeyD")i.row=o=(o+p+(f==="KeyA"?-1:1))%p;else if(f==="KeyW"||f==="KeyS")r[o]=Math.max(0,Math.min(s.values[o].length-1,r[o]+(f==="KeyW"?1:-1)));else return;t.fx("ui")}u()}}var xh=class{init(){if(this.ctx){this.ctx.resume();return}let t=this.ctx=new AudioContext,e=t.createDynamicsCompressor();e.threshold.value=-16,e.ratio.value=7,e.connect(t.destination),this.master=t.createGain(),this.master.connect(e);for(let r of["music","se","env"])this[r]=t.createGain(),this[r].connect(this.master);let i=t.createBuffer(1,t.sampleRate*4,t.sampleRate),s=i.getChannelData(0);for(let r=0;r<s.length;r++)s[r]=Math.random()*2-1;this.buffer=i,this.layers=[];for(let r of[520,1700,82,46,104,32]){let o;if(r>150){o=t.createBufferSource(),o.buffer=i,o.loop=!0;let c=t.createBiquadFilter();c.frequency.value=r,o.connect(c),o.start(),o=c}else o=t.createOscillator(),o.type=r===104?"triangle":"sine",o.frequency.value=r,o.start();let a=t.createGain(),l=t.createStereoPanner();a.gain.value=0,o.connect(a),a.connect(l),l.connect(this.env),this.layers.push({gain:a,pan:l})}this.beat=0,this.next=0,this.bird=0,this.volume()}volume(t=!1){if(this.ctx)for(let e of["master","se","env","music"])this[e].gain.setTargetAtTime(e==="master"&&(this.muted||t)?0:(Ve[e]/100)**1.3,this.ctx.currentTime,.04)}play(t,e,i,s,r="sine",o="se",a=0,l=0){let c=this.ctx;if(!c||s<=0)return;let h,u,f=c.currentTime+a;r==="noise"?(h=c.createBufferSource(),h.buffer=this.buffer,h.loop=!0,u=c.createBiquadFilter(),h.connect(u)):(h=u=c.createOscillator(),u.type=r),u.frequency.setValueAtTime(t,f),u.frequency.exponentialRampToValueAtTime(e,f+i);let p=c.createGain();p.gain.setValueAtTime(1e-4,f),p.gain.exponentialRampToValueAtTime(s,f+Math.min(.08,i*.16)),p.gain.exponentialRampToValueAtTime(1e-4,f+i);let g=c.createStereoPanner();g.pan.value=l,u.connect(p),p.connect(g),g.connect(this[o]),h.start(f),h.stop(f+i+.03),h.onended=()=>{h.disconnect(),u.disconnect(),p.disconnect(),g.disconnect()}}fx(t){let e=(...i)=>this.play(...i);switch(t){case"check":case"pencil":e(3700,1950,.14,.12,"noise"),e(2300,4600,.19,.11,"noise","se",.093);break;case"fold":e(1800,4200,.28,.24,"noise"),e(3100,530,.29,.21,"noise","se",.13);break;case"wipe":e(1230,565,.23,.13,"noise");break;case"chain":e(3600,2450,.096,.093,"noise"),e(1990,830,.081,.07,"noise","se",.073);break;case"click":e(1280,270,.065,.118,"triangle"),e(2500,460,.056,.13,"noise");break;case"creak":e(440,160,1.16,.087,"triangle"),e(1720,190,.86,.22,"noise");break;case"brake":e(1380,840,.38,.059,"triangle"),e(1180,100,.5,.15,"noise");break;case"bell":for(let i of[0,.14])for(let s of[1140,1750,2870])e(s,s-7,.86,.072,"sine","se",i);break;case"shutter":e(3600,110,.13,.65,"noise"),e(760,185,.11,.21,"square"),e(5100,150,.19,.44,"noise","se",.125);break;case"radio":e(2300,390,.8,.25,"noise"),e(1120,1120,.16,.07);break;case"wood":case"metal":case"sand":e(t==="sand"?1800:750,90,.26,.25,"noise"),t!=="sand"&&e(t==="wood"?111:470,75,.22,.09,"triangle");break;case"cash":for(let i=0;i<12;i++)e(510+100*i,710+i*160,.38,.1,"triangle","se",i*.049),e(4400,3200,.08,.25,"noise","se",i*.049);break;case"gate":case"switch":e(510,54,1.7,.45,"noise"),e(115,36,1.55,.33,"triangle"),e(71,26,.45,.48,"sine","se",1.04);break;case"call":e(78,340,4.5,.31),e(171,71,5,.19,"triangle"),e(42,31,6,.47);break;case"splash":e(55,23,5,.76),e(1780,75,6,.94,"noise"),e(83,24,2.8,.36,"triangle");break;case"bot":e(140,1060,.67,.14,"triangle"),e(120,550,.46,.16,"triangle","se",.3);break;case"page":e(3600,460,.26,.22,"noise");break;default:e(670,1080,.115,.09,"triangle"),e(3100,410,.13,.07,"noise")}}update(t,e,i,s,r,o,a=!1){if(!this.ctx)return;let l=this.ctx.currentTime;t!==this.track&&(this.track=t,this.beat=0,this.next=l,this.music.gain.setTargetAtTime(t==="cut"?0:(Ve.music/100)**1.3,l,.025));let c=t==="cut",h=t==="lab",u=!a&&!o&&s!==7&&!h&&!c&&t!=="city"&&t!=="still",f=i?.x||0,p=i?.z||0,g=Math.hypot(f-19,p+5),x=Math.atan2(19-f,p+5)+(i?.yaw||0),d=[u?.35+.19*Math.sin(e*1.17):0,h?.03:.045,s>3?.044:0,h?.18:.023,r?.26/(1+g*.22):0,s>=6?.11:0];if(o&&(d=[s===7||t==="still"?0:.05,.01,.02,.035,0,s>=5?.09:0]),this.layers.forEach(({gain:v,pan:M},E)=>{v.gain.setTargetAtTime(c||t==="city"?0:d[E],l,c?.026:.34),M.pan.setTargetAtTime(E===4?Math.sin(x):E===0?.38*Math.sin(e*.46):0,l,.2)}),l>this.bird&&u&&s<4&&(this.bird=l+8+Math.random()*15,this.play(1240,615,.94,.049,"sine","env",0,.61),this.play(1420,720,.63,.035,"sine","env",.36,.62)),l<this.next||c||t==="normal")return;let m=this.beat++,_=(v,M,E,A="sine",y=v)=>this.play(v,y,M,E,A,"music");if(t==="city"){this.next=l+.171;let M=130.81*2**([0,5,7,0,9,5,7,7][Math.floor(m/8)%8]/12),E=[0,4,7,12,14,12,7,4,7,9,12,16,14,7,4,2][m%16];if(_(M*2**(E/12)*2,.35,.19,"triangle"),m%2===0&&(_(M/2,.38,.23,"triangle"),_(165,.24,.28,"sine",41)),m%4===2&&_(5e3,.18,.19,"noise",840),m%8===0)for(let A of[0,4,7])_(M*2**(A/12),1.17,.046,"sawtooth")}else{this.next=l+(h?1.29:2.6);let v=(t==="title"?[146.83,220,293.66,164.81,130.81,220,196,110]:h?[49,50,73,98,103,51]:[55,56,82,41,39])[m%(t==="title"?8:h?6:5)];_(v,6,.14),_(v*.501,6,.18),_(v*2.01,3,.046,"triangle"),s===7&&m%7===4&&this.play(235,64,5,.084,"sine","env",0,-.65)}}};function _h(n){n.draw();let t=n.renderer.domElement,e=document.createElement("canvas");e.width=Math.min(936,t.width),e.height=Math.round(e.width*t.height/t.width);let i=e.getContext("2d");return i.imageSmoothingEnabled=!1,i.drawImage(t,0,0,e.width,e.height),e.toDataURL("image/jpeg",.89)}function If(n,t){n.u.photo.value=t===2?1:0;let e=_h(n);return n.u.photo.value=0,Ft("flash").animate([{opacity:.94},{opacity:0}],{duration:390}),e}function K0(n,t,e){let i=[],s=n.cam,r=s.clone(),o=[n.u.mode.value,n.ocean.visible,t.abyss.visible];s.position.set(0,29.73,-19.45),s.rotation.set(-.23,0,0,"YXZ");for(let a of[1,3,6,7,8])n.lighting(a===6?3:a>=7?4:1),n.u.mode.value=a===6?3:0,n.ocean.visible=a<7,t.abyss.visible=a>=7,t.doors.forEach(l=>l.visible=a>=7),a===3&&e.run(6.1,n),a===8&&(s.position.set(0,-9,-117),s.lookAt(0,-10,-134)),i.push(_h(n)),e.hide(),n.u.shadow.value=n.u.sw.value=0;return t.doors.forEach(a=>a.visible=o[2]),s.copy(r),[n.u.mode.value,n.ocean.visible,t.abyss.visible]=o,i}function Lf(n,t,e){re("album");let i=e==="compare"||e==="browse"&&n.length>1,s=i?[(t+n.length-1)%n.length,t]:[t],r=Ft("album");r.className=i?"pair":"";let o=e==="archive"?"\u4F50\u4F2F\u306E\u5199\u771F\u3000"+(t+1)+" / 5":s.map(a=>"\u7B2C "+(a+1)+" \u65E5").join("\u3000\u3000\u3000\uFF0F\u3000\u3000\u3000");r.innerHTML=s.map(a=>'<img alt="\u89B3\u6E2C\u5199\u771F" src="'+n[a]+'">').join("")+"<div>"+o+"\u3000\u3000"+(e==="browse"?"\uFF21\u30FB\uFF24\u3000\u6BD4\u8F03\u3000\u3000\uFF25\u3000\u9589\u3058\u308B":e==="photo"?t===2?"\uFF25\u3000\u63A1\u7528\u3000\u3000\uFF32\u3000\u9023\u5199\u306E\u5225\u30AB\u30C3\u30C8":"\uFF25\u3000\u63A1\u7528\u3000\u3000\uFF32\u3000\u64AE\u308A\u76F4\u3059":"\uFF25\u3000\u6B21\u3078")+"</div>"}var ls=2240562,Us=9846573,cs=11974057,Oa=7753267,Df=14195771;function vi(n,t,e=0,i=0,s=0,r=1){let o=ot(n,e,i,s);o.scale.setScalar(r);let a=(...c)=>N(o,...c),l=(...c)=>at(o,...c);if(t==="box"||t==="kit"){a(t==="kit"?Df:Us,0,0,0,.86,.42,.45),a(ls,0,.09,0,.88,.038,.46),a(ls,0,.32,0,.33,.055,.07);for(let c of[-1,1])if(a(ls,.15*c,.26,0,.045,.13,.07),a(cs,c*.28,.068,.238,.067,.145,.03),t==="kit")for(let h=0;h<3;h++)Rt(o,cs,[-.43,.12+h*.06,-.22],[.43,.12+h*.06,-.22],.025)}else if(t==="fuse"||t==="cells")for(let c of t==="cells"?[-.16,.16]:[0]){l(t==="fuse"?Us:3895897,c,0,0,.12,.46);for(let h of[-1,1])l(cs,c,h*.22,0,.128,.115);l(Df,c,.105,0,.123,.05),t==="cells"&&l(cs,c,.29,0,.06,.045)}else if(t==="driver"||t==="wrench"||t==="torch"){let c=ot(o);if(c.rotation.z=-.98,at(c,t==="driver"?Us:ls,0,-.18,0,.09,.51),at(c,cs,0,.14,0,.038,.48),t==="torch"&&(at(c,ls,0,.13,0,.11,.46,.185),at(c,"!#ffdc8b",0,.365,0,.16,.02)),t==="wrench")for(let h of[-1,1])Rt(c,cs,[0,.27,0],[h*.14,.42,0],.062)}else if(t==="tester"){a(Df,0,0,0,.47,.67,.22),a(ls,0,0,.12,.38,.57,.03),a(12636589,0,.16,.15,.32,.16,.03),l(cs,0,-.088,.17,.11,.095).rotation.x=1.57;for(let c of[-1,1])Rt(o,c===1?Us:ls,[c*.1,-.2,.18],[c*.31,-.3,.2],.021),Rt(o,c===1?Us:ls,[c*.31,-.3,.2],[c*.31,.12,.2],.033),Rt(o,cs,[c*.31,.12,.2],[c*.31,.26,.2],.015)}else if(t==="gloves")for(let c of[-1,1]){let h=ot(o,c*.18,0,0);h.rotation.z=c*.16,N(h,14012080,0,0,0,.27,.31,.13),N(h,3562085,0,-.17,0,.26,.09,.14);for(let u=0;u<4;u++)at(h,14012080,u*.068-.1,.165,0,.034,.205-Math.abs(u-1)*.028);Dt(h,13617062,-c*.135,.024,0,.055,.11,.06).rotation.z=c*.48}else if(t==="cloth")for(let c=0;c<3;c++)a(c===1?9479579:14735031,0,c*.088-.04,0,.61,.085,.39).rotation.y=c*.09;else if(t==="sacks")for(let c=0;c<3;c++)l([3632997,4677763,9134403][c],(c-1)*.245,0,0,.122,.49),l(15655616,(c-1)*.245,.012,0,.126,.13);else if(t==="brush"){a(Oa,0,.04,0,.72,.14,.24),a(Oa,.18,.16,0,.32,.14,.18);for(let c=-5;c<=5;c++)a(c%2?11440977:13349747,c*.06,-.11,0,.049,.17,.22)}return o}function yh(n,t){let e=ot(n);if(t==="bag"){Dt(e,13617320,0,-.065,0,.39,.3,.21,0);for(let s of[-1,1])Rt(e,13617320,[s*.18,.07,0],[s*.21,.38,0],.05),Rt(e,13617320,[s*.21,.38,0],[0,.29,0],.047)}else if(t==="seal")at(e,3764084,0,0,0,.32,.13,.32,10).rotation.x=1.57,ce(e,"008",0,0,.072,.46,.19,"#194445","#f2c782"),ce(e,"\u2212134",0,0,-.072,.46,.19,"#194445","#f2c782",Math.PI);else if(t==="can"){at(e,Us,0,0,0,.21,.52);for(let i of[-.266,.266])at(e,cs,0,i,0,.219,.04);at(e,15322004,0,.025,0,.215,.155),Dt(e,ls,0,.291,.075,.048,.016,.087)}else{let i=t==="glass"?2642244:8632260;at(e,i,0,-.07,0,.19,.46),at(e,i,0,.205,0,.19,.11,.075),at(e,i,0,.317,0,.075,.14),at(e,t==="glass"?i:3241118,0,.405,0,.095,.056),at(e,15325619,0,-.038,0,.196,.189),ce(e,t==="glass"?"\u785D\u5B50":"PET",0,-.04,.199,.206,.096,"#e6d9b4","#263c36")}return e}function cM(n){let t=ot(n,2.91,7.63,16.76);t.rotation.y=Math.PI,N(t,Oa,0,0,0,3.15,1.91,.16),N(t,9856573,0,0,.09,2.99,1.75,.045);for(let s=0;s<3;s++)for(let r of[-1,1]){let o=ot(t,r*(.89+s*.049),-.45+s*.44,.134+s*.003);o.rotation.z=r*(s*.088-.12),N(o,[13020274,12366745,14995360][s],0,0,0,.79,.67,.01);for(let a=0;a<4;a++)N(o,9074527,0,-.18+a*.087,.008,.57-a*.048,.013,.009);Dt(o,Us,0,.26,.024,.032,.032,.026)}ce(t,"\u5341\u4E8C\u6708\u3000 7",-1,.56,.169,.76,.21,"#903e2c"),ce(t,"\u591C\u306F\u6238\u7DE0\u308A",.99,-.36,.168,.78,.23,"#c4af81","#392d23",0).rotation.z=-.1;let e=rn(96,80,s=>{s.fillStyle="#657f7d",s.fillRect(0,0,96,80),s.fillStyle="#b5ae73",s.beginPath(),s.ellipse(48,40,33,34,.3,0,7),s.fill(),s.fillStyle="#ded3aa",s.fillRect(46,15,4,65),s.fillRect(24,33,49,4),s.fillStyle="#572e27";for(let[r,o]of[[48,20],[48,50],[23,34],[73,34]])s.fillRect(r-5,o-4,10,8)});Se(t,new ti(.81,.67),new Ge({map:e}),.99,.34,.19);let i=ot(t,0,0,.22);N(i,14931373,0,0,0,1.03,1.42,.021),ce(i,"\u696D\u52D9\u6307\u793A\u66F8",0,.43,.023,.87,.24,"#e4d8b5","#29231b");for(let s=0;s<7;s++)N(i,8549468,-.04,.214-s*.104,.02,.78-s%3*.05,.013,.005);return N(i,12166260,.415,-.605,.023,.14,.14,.016).rotation.z=.78,Dt(i,Us,0,.65,.057,.046,.046,.05),i}function Z0(n){let t=ot(n.root),e=cM(t),i={},s=(h,u,f,p,g,x=.42,d=2.8,m)=>n.targets.push({id:h,v:new we(u,f,p),label:g,size:x,range:d,show:m});s("board",2.91,7.7,16.51,"\u6307\u793A\u66F8\u3092\u53D6\u308B",1.02,3.2);for(let[h,u,f,p]of[["homeRack",-1.97,8.9,Math.PI/2],["westRack",-22.54,-1.02,Math.PI]]){let g=ot(t,u,6,f);g.rotation.y=p,N(g,5653301,0,1,0,2.89,2.13,.09);for(let v of[.54,1.19,1.94])N(g,Oa,0,v,.27,2.96,.1,.59);for(let v of[-1.435,1.435])N(g,Oa,v,1,.255,.096,2,.6);ce(g,"\u8CB8 \u51FA \u5099 \u54C1\u3000\uFF0F\u3000\u4E00\u62EC",0,2.154,.31,2.22,.36);let x=(v,M,E)=>g.localToWorld(new we(v,M,E));s(h,...x(0,2.15,.33).toArray(),"\u8CB8\u51FA\u68DA\u3092\u958B\u304F\u3000\uFF0F\u3000\u4E00\u62EC\u53D6\u5F97",.41,3.1);let d=x(0,0,.26),m=p===Math.PI?1.7:.49,_=p===Math.PI?.49:1.7;n.walls.push([d.x-m,d.x+m,d.z-_,d.z+_]),hn[h].forEach((v,M)=>{let E=(M%3-1)*.89,A=M<3?1.56:.9;i[v]=vi(g,v,E,A,.32,.89),s("tool-"+v,...x(E,A,.43).toArray(),"\u8CB8\u51FA\u68DA\u3000"+xi[v],.336,2.82,()=>i[v].visible)})}for(let[h,u,f]of[["glass",-46,14],["seal",-47,-7]]){let p=yh(t,h);p.position.set(u,Pe(u,f)+.12,f),p.rotation.z=1.34,n.pieces[h]=p,s(h,...p.position.toArray(),"\u3057\u3083\u304C\u3093\u3067\u8ABF\u3079\u308B",.65,3.6,()=>p.visible)}let r=yh(t,"seal");r.position.set(-46,Pe(-46,-10)+.15,-10),s("echo",...r.position.toArray(),"\u3082\u3046\u4E00\u5EA6\u8ABF\u3079\u308B",.65,3.5,()=>r.visible);let o=ot(n.tower,0,29.28,-2.05);at(o,10057290,0,0,0,.62,.19).rotation.x=1.57;let a=at(o,7572618,0,0,-.112,.54,.055);a.rotation.x=1.57;let l=at(o,"!#ffdf98",0,0,-.12,.54,.06);l.rotation.x=1.57,s("lens",0,29.28,-16.22,"\u96C6\u5149\u30EC\u30F3\u30BA\u3092\u6E05\u6383",.56,2.2);let c=N(t,"!#85eb95",19,7.24,-4.39,.48,.08,.04);return h=>{e.visible=!Kt(h,"board");for(let[u,f]of Object.entries(i))f.visible=!h.bag.includes(u)&&!h.spent.includes(u);r.visible=h.day===2&&Kt(h,"seal"),l.visible=Kt(h,"lens")||![1,4].includes(h.day),n.beam.children[0].material.opacity=l.visible?.085:.034,c.visible=!(h.day===3&&Kt(h,"photo")&&!Kt(h,"repair"))}}var Ni=11118745,ao=3493445,Nf=9721143,Ba=1513752;function hM(n){let t=ot(n),e=ot(t,0,.95,-.56);for(let l of[-1,1]){let c=ot(t,0,.355,l*.565);for(let[h,u,f]of[[.346,.036,Ba],[.31,.017,Ni],[.26,.007,7830129]])Se(c,new Vi(h,u,5,24),f,0,0,0).rotation.y=Math.PI/2;for(let h=0;h<12;h++){let u=h*Math.PI/6;Rt(c,Ni,[.035*Math.sign(Math.cos(u)),0,0],[0,.31*Math.sin(u),.31*Math.cos(u)],.005)}Rt(c,Ni,[-.1,0,0],[.1,0,0],.035);for(let h=-5;h<5;h++){let u=f=>[0,.395*Math.cos(f*.29),.395*Math.sin(f*.29)];Rt(c,h===3?Nf:ao,u(h),u(h+1),.047)}for(let h of[-1,1])Rt(t,ao,[h*.073,.36,l*.565],[h*.05,.93,l*.39],.022);Rt(t,ao,[0,.31,.06],[0,.92,l*.39],.028),Rt(t,ao,[0,.31,.06],[0,.355,l*.565],.021),Rt(e,Ni,[0,.12,.1],[l*.34,.13,.22],.021),Rt(e,Ba,[l*.34,.13,.22],[l*.39,.124,.397],.039),Rt(e,Ni,[l*.28,.134,.2],[l*.41,.165,.305],.012),Rt(e,Ba,[l*.26,.129,.18],[l*.16,-.14,-.01],.007);for(let h=0;h<=8;h++)Rt(e,Ni,[l*.246,-.11,-.13+h*.045],[l*.279,.184,-.13+h*.045],.006),Rt(e,Ni,[-.24+h*.06,-.11,-.13],[(-.24+h*.06)*1.15,.184,-.164],.006)}for(let l=0;l<4;l++){let c=-.11+l*.1,h=.49+l*.024;for(let u of[-1,1])Rt(e,l===3?Nf:Ni,[-h/2,c,.02+.171*u],[h/2,c,.02+.171*u],.008),Rt(e,Ni,[u*h/2,c,-.15],[u*h/2,c,.19],.008)}N(e,ao,0,-.118,.02,.49,.018,.35),at(e,Ni,-.27,.18,.236,.054,.047),Dt(e,11965782,-.27,.212,.236,.055,.037,.055),Rt(e,Ba,[-.27,.193,.23],[-.278,.2,.309],.014),Rt(t,Ni,[0,.65,-.44],[0,1.08,-.46],.034),Rt(t,Nf,[0,.57,-.18],[0,.62,-.22],.031),Dt(t,4467747,0,.955,.31,.17,.07,.226),N(t,ao,0,.816,.685,.305,.052,.49);for(let l of[-1,1])Rt(t,Ni,[l*.127,.82,.88],[l*.075,.36,.565],.015),Rt(t,Ni,[.054,.31+.093*l,.06],[.054,.355+.044*l,.565],.013),Rt(t,Ni,[0,.31,.06],[l*.12,.31+l*.15,.06],.017),N(t,Ba,l*.15,.31+l*.15,.06,.116,.032,.089);at(t,Ni,.053,.31,.06,.112,.032).rotation.z=1.57;let i=Rt(t,Ni,[0,.38,.28],[-.198,0,.57],.02),s=ce(t,"\u81EA\u7531\u306B\u3069\u3046\u305E",-.287,1.01,-.523,.375,.175,"#e7d6a9","#382c1c",-Math.PI/2),r=ot(e,0,.004,.03),o=ot(t,0,.97,.717),a={};for(let l of["brush","cloth","gloves","torch","tester","driver","fuse","cells","wrench","kit","box","sacks"]){let c=["box","kit","sacks"].includes(l);a[l]=vi(c?o:r,l,0,0,0,c?.55:.4)}return{g:t,handle:e,stand:i,note:s,cargo:r,rear:o,items:a}}function uM(n,t){return Pe(n,t)<2?"\u7802\u6D5C":Math.abs(n)<2||Math.abs(t+1)<2||Math.abs(n-11)<1.8&&t>=-2&&t<21||Math.abs(t-20)<2&&n>=0&&n<13?"\u5C0F\u9053":"\u8349\u5730"}var vh=class{constructor(t,e){this.w=t,this.audio=e,this.model=hM(t.root),this.target={id:"bike",label:"\u81EA\u8EE2\u8ECA\u306B\u4E57\u308B",v:new we,range:3.1,size:1.02,show:()=>this.model.g.visible&&!this.ride},t.targets.push(this.target)}bind(t,e){this.s=t,this.p=e,this.b=t.bike,this.speed=this.look=this.steer=this.travel=this.lastBell=0,this.pitch=-.33,(t.day===1||e.top||!this.safe(this.b.x,this.b.z,this.b.yaw)&&this.b.ride)&&(this.b.ride=!1),this.sync()}get ride(){return this.b.ride}sync(){let{g:t,stand:e,note:i,cargo:s,rear:r}=this.model,o=this.b;t.visible=this.s.day>=2,t.position.set(o.x,Pe(o.x,o.z),o.z),t.rotation.y=o.yaw,this.target.v.copy(t.position),this.target.v.y+=.84,e.visible=!o.ride,i.visible=!this.s.bikeNote&&!o.ride,s.visible=o.loaded&&this.s.bag.length>0,r.visible=o.loaded;let a=0,l=0;for(let[c,h]of Object.entries(this.model.items))h.visible=this.s.bag.includes(c),h.visible&&(h.parent===r?h.position.set(0,.25*l++,0):(h.position.set(a%2?.118:-.118,.03+.06*Math.floor(a/2),.06*(a%3-1)),a++));this.target.label=i.visible?"\u81EA\u8EE2\u8ECA\u306E\u30E1\u30E2\u3092\u8AAD\u3080":"\u4E57\u308B\u3000\uFF0F\u3000\uFF32\u3000\u8377\u7269\u306E\u7A4D\u307F\u964D\u308D\u3057"}safe(t,e,i){for(let s of[-.82,0,.82]){let r=t+Math.sin(i)*s,o=e+Math.cos(i)*s;if(Pe(r,o)<.76||Math.hypot(r,o-0)>52||Math.abs(r)<2.65&&o>46.7||!this.p.free(r,o,this.w)||Math.abs(r)<8.4&&o>6.6&&o<17.45||Math.abs(Math.abs(r)-20)<5.4&&o>-9.9&&o<-.06||Math.hypot(r,o+14)<5.1||Math.abs(Math.abs(r)-10)<.46&&[-24,2,21].some(a=>Math.abs(o-a)<.46))return!1}return!0}toggle(){let t=this.b,e=this.p;if(t.ride){for(let i of[t.yaw,t.yaw+Math.PI,t.yaw+1.57,t.yaw-1.57]){let s=t.x+.9*Math.cos(i),r=t.z-.9*Math.sin(i);if(e.free(s,r,this.w)&&Pe(s,r)>.53){e.spawn(s,r,t.yaw,-.1);break}}t.loaded=!1}else e.spawn(t.x,t.z,t.yaw),t.loaded=this.s.bag.length>0;t.ride=!t.ride,this.speed=this.look=this.steer=0,this.pitch=-.33,this.sync(),oo(),this.audio.fx("chain")}mouse(t,e){let i=55e-5+Ve.mouse*36e-6;this.look=kt(this.look-t*i,-1.52,1.52),this.pitch=kt(this.pitch-e*i,-1.05,.56)}update(t){let e=this.b,i=this.p,s=this.audio,r=uM(e.x,e.z),o=r==="\u5C0F\u9053"?0:r==="\u8349\u5730"?1:2,a=_i.has("KeyS"),l=_i.has("KeyW")&&!a;a&&!this.braking&&this.speed>1&&s.fx("brake"),this.braking=a,this.speed=Xe.damp(this.speed,l?[10.25,6.3,4.35][o]:0,a?5:l?1.55:.58+o*.5,t),this.speed<.045&&(this.speed=0),this.steer=Xe.damp(this.steer,+_i.has("KeyA")-_i.has("KeyD"),10,t);let c=this.steer*t*(2.12-this.speed*.064);this.safe(e.x,e.z,e.yaw+c)&&(e.yaw+=c);let h=this.speed*t,u=Math.ceil(h/.105);for(let x=0;x<u;x++){let d=e.x-Math.sin(e.yaw)*h/u,m=e.z-Math.cos(e.yaw)*h/u;if(!this.safe(d,m,e.yaw)){this.speed=0;break}e.x=d,e.z=m}let f=this.travel;this.travel+=this.speed*t,Math.floor(f/1.28)!==Math.floor(this.travel/1.28)&&(s.play([750,1800,970][o],155,.37,.08+o*.034,"noise","env"),l&&s.fx("chain"),l&&Math.floor(this.travel/1.28)%3===0&&s.play(150,76,.18,.063,"triangle")),this.sync();let p=(Pe(e.x-Math.sin(e.yaw)*.6,e.z-Math.cos(e.yaw)*.6)-Pe(e.x+Math.sin(e.yaw)*.6,e.z+Math.cos(e.yaw)*.6))/1.2,g=this.model;return g.g.rotation.order="YXZ",g.g.rotation.x=p,g.handle.rotation.y=this.steer*.21,i.x=e.x,i.z=e.z,i.yaw=e.yaw,i.y=i.y==null?Pe(i.x,i.z):Xe.damp(i.y,Pe(i.x,i.z),28,t),i.cam.position.set(i.x+.46*Math.sin(e.yaw),i.y+1.58+.002*Ve.bob*(.007+o*.013)*this.speed*Math.sin(this.travel*6),i.z+.46*Math.cos(e.yaw)),i.cam.rotation.set(this.pitch+p*.55,i.yaw+this.look,-this.steer*this.speed*65e-6*Ve.bob,"YXZ"),r}};var un=[["\u590F\u306E\u7D42\u308F\u308A",84,62,"guitar","14516325 41652351",[2,4,5,4,2,1,0,2,1,-1,0,1,2,4,1,0],[5,7,6,4,5,4,2,0,1,2,3,2,1,-1,0,4]],["\u6D77\u5CB8\u7DDA",108,60,"city","43662551 34567121",[4,6,8,7,6,4,2,3,4,6,7,8,5,4,2,1],[9,8,7,4,6,5,2,4,5,7,9,8,4,3,1,2]],["\u5348\u5F8C\u4E09\u6642",92,63,"jazz","16253625 47362511",[2,4,6,5,3,1,0,-1,2,4,7,6,5,2,1,4],[8,6,5,4,1,2,3,6,5,3,2,0,-2,0,2,1]],["\u5915\u66AE\u308C\u306E\u6E2F",72,58,"harbor","14653425 63415641",[0,1,2,5,4,2,1,-2,-1,0,2,1,4,3,2,0],[4,5,7,5,4,2,4,6,8,7,4,2,3,1,0,-2]],["\u661F\u306E\u898B\u3048\u308B\u591C",62,65,"stars","61413256 34561741",[7,4,2,1,0,2,5,4,8,7,6,4,5,2,1,0],[2,4,7,9,8,6,4,5,7,6,4,2,1,0,2,4]],["\u9060\u3044\u590F\u4F11\u307F",98,64,"bell","15143625 45413251",[4,2,0,2,4,5,7,5,4,2,4,1,0,-2,1,0],[7,9,8,7,5,7,4,2,3,5,4,2,1,2,0,0]],["\u96E8\u306E\u505C\u7559\u6240",76,61,"rain","62453626 41736526",[2,1,0,-2,-1,2,4,3,2,0,1,2,-1,0,-2,-2],[5,4,2,3,4,6,5,2,4,1,2,0,1,2,-1,0]],["\u7121\u984C",56,58,"ghost","67362736 26374626",[0,-1,-2,0,2,1,-2,-4,0,1,0,-1,-2,0,-4,-2],[5,1,4,0,2,-1,0,-2,4,1,2,0,1,-1,-4,-2]]].map(([n,t,e,i,s,r,o])=>({title:n,bpm:t,key:e,style:i,chords:s.replace(" ",""),a:r,b:o,duration:7680/t})),hr=22050,fM=Math.PI*2;function dM(n,t){let{duration:e,key:i,bpm:s,chords:r,style:o,a,b:l}=un[t],c=60/s,h=n.createBuffer(1,Math.ceil(hr*e),hr),u=h.getChannelData(0),f=new Map,p=47+t,g=()=>(p=Math.imul(1664525,p)+1013904223>>>0)/4294967296-.5,x=v=>i+12*Math.floor(v/7)+[0,2,4,5,7,9,11][(v%7+7)%7];function d(v,M,E,A,y="keys"){let b=y+M,L=Math.floor(hr*E*c),C=Math.round(v*c*hr),D=f.get(b);if(!D||D.length<L){let z=440*2**((M-69)/12),q=z*fM;D=new Float32Array(Math.max(L,Math.floor(hr*(y==="pad"?5:1.7))));let R=Math.sin,I=Math.exp;for(let H=0;H<D.length;H++){let G=H/hr,it=q*G,W;switch(y){case"pick":W=(R(it)+.42*R(2.003*it)+(.4*R(3*it)+.16*R(6*it))*I(-10*G)+g()*.16*I(-110*G))*I(-3*G);break;case"bass":W=(R(it)+.24*R(2*it))*I(-1.85*G);break;case"pad":W=(R(it)+R(it*1.003)+.29*R(1.998*it))*.43*(1-I(-4*G))*I(-.46*G);break;case"bell":W=(R(it)+.27*R(3.01*it)+.13*R(4.13*it))*I(-2.5*G);break;case"kick":W=R(288*G+19*(1-I(-31*G)))*I(-10*G);break;case"brush":W=g()*I(-16*G);break;case"hat":W=g()*I(-49*G);break;default:W=(R(it+.63*R(it*2.001)*I(-6*G))+.32*R(2.002*it)+.13*R(3.005*it)*I(-6*G))*I(-1.67*G)}D[H]=W*Math.min(1,H/75)}f.set(b,D)}for(let z=0;z<L&&z+C<u.length;z++)u[z+C]+=A*D[z]*Math.min(1,(L-z)/760)}let m=o==="jazz",_=m||o==="city";for(let v=0;v<32;v++){let M=v>>3,E=v%8,A=v*4,y=Number(r[(M===2?8:0)+E])-1,b=M===2?l:a,L=o==="stars"||o==="ghost",C=v===31,D=C?o==="ghost"||o==="rain"?5:0:y;if(d(A,x(D-14),_?1.6:3.6,.157,"bass"),!C&&!L&&d(A+2+(_?.51:0),x(D-10),1.25,.111,"bass"),o==="guitar"||o==="rain"||o==="bell"){let I=M===2?[0,4,7,2,4,2,7,4]:[0,2,4,7,4,2,6,4];for(let H=0;H<(C?4:8);H++)d(A+H/2,x(D-7+I[H]),1.56,.091,"pick")}else for(let I of[0,2,4,6])d(A+(_?.45:0)+I*.012,x(D-7+I),_?1.35:4.28,.08,_?"keys":"pad"),_&&!C&&d(A+2.5+I*.013,x(D-7+I),1.27,.066);if(!C&&_){for(let I=0;I<8;I++)d(A+I*.5+(m&&I%2?.138:0),40,.19,I%2?.05:.08,"hat");for(let I=0;I<2;I++)d(A+I*2,38,.65,m?.072:.167,"kick"),d(A+I*2+1,43,.63,m?.09:.17,"brush")}if(M===2||M===3&&E<5)for(let I of[0,4])d(A,x(D+I),4,.048,"pad");if(M===0&&E<2)continue;let z=o==="guitar"?"pick":o==="bell"||o==="stars"?"bell":o==="ghost"?"pad":"keys",q=E*2;if(C){d(A,x(D),3.8,.23,z);continue}let R=m?.64:o==="city"?.5:0;d(A+R,x(b[q]),1.68,.195,z),d(A+2,x(b[q+1]),L?2.55:1.42,.176,z),(M===1||M===2)&&E%2===0&&(d(A+1.5,x(b[q]+1),.48,.116,z),d(A+3+R*.5,x(b[q+1]+(M===1?2:-1)),.65,.118,z))}for(let v=0;v<u.length;v++){let M=v>5890?u[v-5890]*.159:0;u[v]=Math.tanh(u[v]+M+g()*(o==="rain"?.023:.005))*Math.min(1,v/1100,(u.length-v)/hr)}return h}var lo=[-7.36,7.29,12.02],Mh=class{constructor(t){this.sound=t}bind(t,e){this.disconnect(),this.state=t,this.deck=t.leisure.deck,this.save=e,this.slow=0,this.motor=0,this.delay=0,this.echo=0,this.listen=0,this.elapsed=0}disconnect(){this.source&&(this.source.stop(),this.source.disconnect(),this.source=null)}init(){if(this.bus)return;let t=this.sound,e=t.ctx;this.bus=e.createGain(),this.bus.gain.value=0,this.filter=e.createBiquadFilter(),this.filter.type="lowpass",this.pan=e.createStereoPanner(),this.bus.connect(this.filter).connect(this.pan).connect(t.music)}start(){let t=this.deck,e=this.sound.ctx;this.init(),this.index!==t.id&&(this.buffer=dM(e,t.id),this.index=t.id);let i=this.source=e.createBufferSource();i.buffer=this.buffer,i.loop=!0,i.connect(this.bus),i.start(0,t.pos[t.id]||0),this.last=e.currentTime}action(t){let e=this.deck,i=this.sound;i.fx("click"),t==="play"&&e.id!=null?(e.playing=!0,this.delay=.21):t==="stop"||t==="eject"||typeof t=="number"?(e.playing&&t==="stop"&&this.state.day===6&&!this.state.leisure.events.afterStop&&(this.echo=1.95),this.disconnect(),e.playing=!1,t!=="stop"&&(e.id=t==="eject"?null:t)):e.id!=null&&["rew","ff"].includes(t)&&(e.pos[e.id]=kt((e.pos[e.id]||0)+(t==="ff"?10:-10),0,un[e.id].duration-.05),this.disconnect(),i.play(1050,2600,.33,.104,"triangle")),this.save()}update(t,e,i,s,r){let o=this.deck,a=this.state.day,l=this.sound.ctx;if(!l)return;if(r){this.disconnect();return}let c=lo[0]-e.position.x,h=lo[2]-e.position.z,u=Math.hypot(c,h,lo[1]-e.position.y),f=o.volume/10*(i?1:.39)/(1+.07*u*u)*(s?.16:1),p=this.state.leisure.events;if(this.echo>0&&(this.echo-=t)<=0&&!o.playing&&u<10&&(this.sound.play(430,390,1.1,.093*f,"triangle","music"),this.sound.play(1120,220,.46,.158*f,"noise","music"),p.afterStop=!0,this.save()),!o.playing||o.id==null||(this.delay-=t)>0)return;this.source||this.start();let g=l.currentTime;if(this.elapsed+=t,f>.07&&(this.listen+=t),this.listen>11&&!p["music"+a]&&a>=3&&a<=5){if(p["music"+a]=!0,a===3&&this.sound.play(4450,150,.65,.32*f,"noise","music"),a===4)for(let d of[0,1])this.sound.play(d?840:330,d?230:960,1.24,.18*f,"noise","music",d*1.35);a===5&&(this.slow=3.6),this.save()}this.slow>0&&(this.slow-=t);let x=(this.slow>0?.66:1)+.0028*Math.sin(this.elapsed*3.7)+.0015*Math.sin(this.elapsed*19);this.source.playbackRate.setTargetAtTime(x,g,.08),o.pos[o.id]=((o.pos[o.id]||0)+Math.max(0,g-this.last)*this.source.playbackRate.value)%this.buffer.duration,this.last=g,this.filter.frequency.setTargetAtTime(i?11200:630,g,.13),this.bus.gain.setTargetAtTime(f*1.4,g,.105),this.pan.pan.setTargetAtTime(kt((c*e.matrixWorld.elements[0]+h*e.matrixWorld.elements[2])/Math.max(1,u),-.91,.91),g,.07),this.elapsed>=(this.motor||0)&&(this.motor=this.elapsed+.56,f>.05&&this.sound.play(96,92,.6,.019*f,"triangle","music"))}};var hs=new Map,J0={ArrowUp:"\u2191",ArrowDown:"\u2193",ArrowLeft:"\u2190",ArrowRight:"\u2192",Escape:"Esc",Tab:"Tab"},qi=n=>hs.has(n);function j0(n){return hs.has(n)?!1:(hs.set(n,{age:0,next:1/0}),Q0(n,!0),!0)}function Uf(n){hs.delete(n),Q0(n,!1)}function bh(){for(let n of hs.keys())Uf(n)}function Q0(n,t){for(let e of Ft("controls").querySelectorAll("kbd"))e.dataset.key===n&&e.classList.toggle("down",t)}function us(n,t=!1){let e=hs.get(n);e&&(e.next=t?.135:.32,e.fast=t)}function tm(n,t){for(let[e,i]of hs)for(i.age+=n;hs.has(e)&&i.age>=i.next;)i.next+=i.fast?i.age>.7?.025:.04:i.age>1.1?.069:.128,t(e)||(i.next=1/0)}var $0="";function qe(...n){let t=n.filter(Boolean),e=t.flat().join("|");$0!==e&&($0=e,re("controls",!!t.length),Ft("controls").innerHTML=t.map(([i,s])=>"<span>"+(i==="arrows"?["ArrowLeft","ArrowUp","ArrowDown","ArrowRight"]:J0[i]?[i]:[...i].map(o=>"Key"+o)).map(o=>'<kbd data-key="'+o+'" class="'+(hs.has(o)?"down":"")+'">'+(J0[o]||o.slice(3))+"</kbd>").join("")+s+"</span>").join(""))}var Mi={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,1],ArrowDown:[0,-1]},bi={KeyA:[-1,0],KeyD:[1,0],KeyW:[0,1],KeyS:[0,-1]};var Bn=1450797,fs=4409418,En=12302502,em=15391147,nm=[13789506,5671835,13148234,10766130,4606325,7579254,6320763,8546391],ka={play:"\u518D\u751F",stop:"\u505C\u6B62",rew:"\u5DFB\u623B",ff:"\u65E9\u9001",eject:"\u53D6\u51FA",volume:"\u97F3\u91CF"};function fn(n,t,e,i,s,r,o){let a=at(n,t,e,i,s,r,o,r,16);return a.rotation.x=Math.PI/2,a}function co(n,t){let e=ot(n),i=[];N(e,Bn,0,0,0,2.56,1.48,.24),N(e,em,0,.08,.13,2.37,1.1,.04);let s=N(e,nm[t],0,.4,.17,2.34,.34,.036),r=ce(e,t===7?"08   /   \u2014":"0"+(t+1)+"   "+un[t].title,0,.41,.2,2.11,.31,"#e4dabc","#221e21");N(e,Bn,0,-.12,.17,1.87,.57,.06),N(e,fs,0,-.12,.21,.53,.21,.03),N(e,fs,0,-.61,.14,1.99,.23,.1);for(let o of[-1,1]){let a=ot(e,.54*o,-.12,.215);fn(a,em,0,0,0,.222,.055),fn(a,Bn,0,0,.034,.11,.025);for(let l=0;l<3;l++)N(a,fs,0,0,.055,.41,.035,.02).rotation.z=l*Math.PI/3;fn(e,En,1.14*o,-.56,.13,.046,.02),i.push(a)}return{g:e,wheels:i,strip:s,label:r}}function Ff(n,t=!1){let e=ot(n),i=ot(e);N(i,fs,0,.5,0,11,4.16,1.74),N(i,En,0,.5,.9,10.96,4.05,.11),N(i,Bn,0,.49,.98,10.73,3.85,.07),N(i,fs,0,.34,1.02,3.73,3.36,.06),N(i,En,0,3.09,0,6.92,.16,.41),N(i,Bn,0,3.11,0,5.52,.21,.45),Rt(i,En,[-4.98,2.59,0],[-.32,3.72,0],.044),Rt(i,En,[-.32,3.72,0],[4.99,4.95,0],.024);for(let h of[-1,1]){N(i,En,3.39*h,2.8,0,.15,.56,.41);let u=3.69*h;fn(i,fs,u,.18,1.06,1.58,.11),fn(i,En,u,.18,1.12,1.47,.08),fn(i,Bn,u,.18,1.18,1.4,.08),fn(i,fs,u,.18,1.23,1.13,.05),fn(i,Bn,u,.18,1.28,.55,.07),fn(i,En,u,.18,1.33,.34,.05);for(let f=-11;f<=11;f++)N(i,Bn,u,.18+f*.117,1.4,2*Math.sqrt(1.91-(f*.117)**2),.057,.047);for(let f=0;f<3;f++)fn(i,fs,u+h*(.66+f*.34),2,1.12,.127,.14)}ce(i,"NAGI   \u2022   STEREO    76",-3.6,1.99,1.06,2.75,.37),ce(i,"FM     76    80    84    88    92",0,1.81,1.08,3.4,.46,"#151f22","#efcf8f"),N(i,12473908,.45,1.81,1.09,.046,.38,.03);for(let h=0;h<43;h++)N(i,h%3?7819320:11510403,Math.sin(h*42)*5.28,h%2?2.39:-1.4,1.04,.03+.13*(h%4),.025,.01);N(i,Bn,0,.49,1.09,3.16,1.94,.1),ai(i);let s=ot(e,0,-.45,1.55);for(let h of[-1,1])N(s,En,1.58*h,.94,0,.075,1.93,.13),N(s,Bn,0,.94+h*.91,0,3.14,.12,.13);N(s,new Ge({color:12047817,transparent:!0,opacity:.12,depthWrite:!1}),0,.94,0,3.1,1.76,.05);let r={};Object.keys(ka).slice(0,-1).forEach((h,u)=>{let f=r[h]=ot(e,(u-2)*.713,-.93,1.33);N(f,h==="stop"?10764080:En,0,0,0,.64,.59,.4),ce(f,ka[h],0,0,.21,.59,.35,"#e4dec5","#222329")});let o=r.volume=ot(e,2.56,1.99,1.17);fn(o,En,0,0,0,.39,.38),fn(o,fs,0,0,.23,.32,.11),N(o,"!#f8de93",0,.2,.3,.052,.22,.035);let a=N(e,"!#ff992f",-5,2,1.18,.2,.1,.04),l=t?un.map((h,u)=>co(e,u)):[co(e,0)];l.forEach(h=>{h.g.position.set(0,.49,1.29),h.g.visible=!1});function c(h,u,f=0){s.rotation.x=f,a.visible=h.playing,o.rotation.z=(5-h.volume)*.48;for(let p in r)p!=="volume"&&(r[p].position.z=p===u||p==="play"&&h.playing?1.17:1.33);l.forEach((p,g)=>{p.g.visible=h.id!=null&&(!t||h.id===g),p.g.visible&&(t||(p.strip.material.color.set(nm[h.id]),p.label.visible=h.id===0),p.wheels.forEach((x,d)=>x.rotation.z=-(h.pos[h.id]||0)*(d?3.4:4.2)))})}return t||(l[0].strip.material=l[0].strip.material.clone()),{g:e,sync:c,keys:r,lid:s,slot:l}}var im=n=>Math.floor(n/60)+":"+String(Math.floor(n%60)).padStart(2,"0"),Sh=class{constructor(t){this.music=t;let e=this.scene=new Mn;this.camera=new bn(-8,8,4.5,-4.5,.05,70),this.camera.position.z=28;let i=new es(16770237,2.5);i.position.set(-6,10,9),e.add(new ts(16775142,10853771,1.9),i),N(e,2569783,0,.1,-1.44,12.23,7.98,.27),N(e,7819320,0,-2.69,-1.2,12.02,1.79,.12),this.unitDeck=Ff(e,!0),this.row=un.map((s,r)=>co(e,r).g)}open(){this.d=this.music.deck,this.owned=this.music.state.leisure.tapes,this.selected=this.d.id==null?0:this.d.playing?"stop":"play",this.elapsed=0,this.motion=null,this.drag=!1,re("outing"),this.frame(0)}volume(t){let e=this.d,i=kt(e.volume+t,0,10);i!==e.volume&&(e.volume=i,this.music.sound.fx("click"),this.music.save())}choose(t){this.motion||this.selected===t||(this.selected=t,this.music.sound.fx("ui"))}key(t){if(this.motion)return;let[e,i]=bi[t]||[],s=this.owned.concat(Object.keys(ka));e&&this.choose(s[(s.indexOf(this.selected)+e+s.length)%s.length]),i&&(this.volume(i),us(t)),t==="KeyE"&&this.use()}use(){let t=this.selected,e=this.d;if(this.motion||t==="volume"||typeof t=="string"&&e.id==null)return;if(typeof t=="number"&&e.id===t){this.choose(e.playing?"stop":"play");return}let i=typeof t=="number"||t==="eject";this.motion={id:t,old:e.id,age:0,swap:i},i?(this.music.action("eject"),this.music.sound.fx("creak")):this.music.action(t)}pointer(t,e){if(this.motion)return;let i=(t.clientX-innerWidth/2)/this.unit,s=(innerHeight/2-t.clientY)/this.unit;if(this.drag&&!e){this.volume(Math.round((this.drag.y-t.clientY)/10)+this.drag.v-this.d.volume);return}if(!e&&!t.movementX&&!t.movementY)return;let r=this.owned.find(l=>Math.abs(i-this.row[l].position.x)<.74&&Math.abs(s+2.64)<.63),o=Object.keys(ka).find(l=>{let c=this.unitDeck.keys[l].position,h=l==="volume"?.46:.35;return Math.abs(i-c.x)<h&&Math.abs(s-c.y)<h}),a=r??o;a!=null&&(this.choose(a),e&&(a==="volume"?(this.volume(i>=this.unitDeck.keys.volume.position.x?1:-1),this.drag={y:t.clientY,v:this.d.volume}):this.use()))}frame(t){this.elapsed+=t;let e=this.unit=Math.min(innerWidth/13,innerHeight/10.3),i=innerWidth/2/e,s=innerHeight/2/e;Object.assign(this.camera,{left:-i,right:i,top:s,bottom:-s}),this.camera.updateProjectionMatrix();let r=this.d,o=this.motion,a=this.unitDeck,l=0,c=0;if(o){o.age+=t;let d=o.swap?1.45:.28;o.swap&&(c=1.11*kt(Math.min(o.age,1.45-o.age)*3.2,0,1),l=Xe.smoothstep(o.age,.45,1.16)),o.age>=d&&(typeof o.id=="number"&&(this.music.action(o.id),this.selected="play"),o.id==="play"&&(this.selected="stop"),o.id==="stop"&&(this.selected="play"),this.motion=null)}a.sync(r,this.motion?.id,c),this.row.forEach((d,m)=>{let _=(this.owned.indexOf(m)-(this.owned.length-1)/2)*1.48,v=0;this.motion&&o.swap&&(m===o.id&&(v=l),m===o.old&&(v=1-Xe.smoothstep(o.age,.15,.7))),d.visible=this.owned.includes(m)&&m!==r.id,d.scale.setScalar(.53+.47*v),d.position.set(_*(1-v),-2.64+3.13*v,1.29+Math.sin(v*Math.PI)*3),d.rotation.z=Math.sin(v*Math.PI)*-.11});let h=this.selected,u=typeof h=="number";this.highlight=u?h===r.id?a.slot[h].g:this.row[h]:a.keys[h];let f=u?h===r.id?"\u64CD\u4F5C\u3078":"\u30BB\u30C3\u30C8":ka[h],p=u?"0"+(h+1)+"\u3000"+un[h].title+"\u3000\uFF0F\u3000"+f:f,x=(r.id==null?"\u30C6\u30FC\u30D7\u306A\u3057":(r.playing?"\u25B6 ":"\u25A0 ")+un[r.id].title+"\u3000"+im(r.pos[r.id]||0)+" / "+im(un[r.id].duration))+"\u3000\u3000\u3000\u97F3\u91CF "+r.volume+"\u3000\u3000\uFF5C\u3000"+p;Ft("outing").textContent!==x&&(Ft("outing").textContent=x),qe(!this.motion&&["AD","\u9078\u629E"],!this.motion&&["WS","\u97F3\u91CF"],!this.motion&&h!=="volume"&&(u||r.id!=null)&&["E",f],["Escape","\u96E2\u308C\u308B"])}};var kn=[["\u30A2\u30B8",26,170,.14,4485497,15185747,1,6,[9,5,4,7],"\u91D1\u8272\u306E\u7DDA\u304C\u3001\u5915\u65E5\u3092\u3059\u304F\u3063\u305F\u307F\u305F\u3044\u3060\u3002"],["\u30A4\u30EF\u30B7",16,39,.103,5471385,12243932,.74,11,[10,9,2,4],"\u5C0F\u3055\u3044\u306E\u306B\u3001\u6307\u306E\u9593\u3067\u3088\u304F\u8DF3\u306D\u308B\u3002"],["\u30B5\u30D0",38,520,.124,2648176,8500402,1.32,8,[6,3,5,10],"\u80CC\u4E2D\u306E\u7E1E\u304C\u3001\u3055\u3063\u304D\u306E\u6CE2\u306E\u5F62\u3068\u305D\u3063\u304F\u308A\u3060\u3002"],["\u30E1\u30D0\u30EB",22,180,.205,8934716,13277015,1.12,5,[4,2,9,4],"\u5927\u304D\u306A\u76EE\u3002\u6C34\u306E\u4E2D\u304B\u3089\u4F55\u304C\u898B\u3048\u308B\u3093\u3060\u308D\u3046\u3002"],["\u30AB\u30B5\u30B4",25,260,.192,10240308,15244122,1.26,4,[2,1,10,6],"\u80CC\u3073\u308C\u306F\u7ACB\u6D3E\u306A\u738B\u51A0\u3060\u3002\u6C17\u3092\u3064\u3051\u3066\u623B\u305D\u3046\u3002"],["\u30BF\u30A4",51,1900,.222,12342865,16164480,1.65,6,[2,3,4,7],"\u982C\u306B\u5C0F\u3055\u306A\u9752\u3044\u661F\u304C\u6563\u3063\u3066\u3044\u308B\u3002"],["\u30D2\u30E9\u30E1",44,1080,.24,7430980,11705954,1.44,3,[2,10,1,3],"\u7802\u306E\u4E0A\u306B\u5BDD\u3066\u3044\u305F\u3089\u3001\u898B\u3064\u3051\u3089\u308C\u305D\u3046\u306B\u306A\u3044\u3002"],["\u30D5\u30B0",21,266,.254,5859142,15258242,.92,4,[4,7,4,2],"\u3075\u304F\u3089\u3093\u3060\u3002\u3053\u3063\u3061\u3082\u601D\u308F\u305A\u606F\u3092\u6B62\u3081\u305F\u3002"],["\u30A4\u30AB",32,295,.126,12160897,16307385,1.25,7,[5,4,7,6],"\u8272\u304C\u5909\u308F\u308B\u305F\u3073\u3001\u6D77\u306E\u8272\u307E\u3067\u5909\u308F\u308B\u6C17\u304C\u3057\u305F\u3002"],["\u30BF\u30B3",48,880,.19,10176820,15174754,1.51,3.5,[3,1,8,4],"\u516B\u672C\u3068\u3082\u3001\u5225\u306E\u65B9\u3078\u5E30\u308A\u305F\u304C\u3063\u3066\u3044\u308B\u3002"],["\u6DF1\u6D77\u9B5A\u30FB\u591C\u5149\u306E\u4F7F\u3044",82,990,.072,3358809,7202524,1.9,2.7,[1,1,2,2],"\u6D45\u702C\u306B\u3044\u308B\u306F\u305A\u304C\u306A\u3044\u3002\u76EE\u3092\u9589\u3058\u3066\u3082\u9752\u3044\u70B9\u304C\u6B8B\u308B\u3002"]].map(([n,t,e,i,s,r,o,a,l,c])=>({name:n,length:t,mass:e,h:i,back:s,fin:r,power:o,hz:a,odds:l,note:c})),za=["\u685F\u6A4B","\u897F\u306E\u7802\u6D5C","\u5317\u306E\u5CA9\u5834","\u706F\u53F0\u4E0B\u306E\u6D77\u5CB8"];function om(n,t,e,i){let s=kn.map(({odds:c},h)=>{let u=e===2||e===3;return h===10?t>=4?c[n]*(u?3:1):0:c[n]*(u?[3,4,8,9].includes(h)?1.8:.71:[0,1,2].includes(h)?1.4:1)*(i>17&&[2,5,6].includes(h)?1.65:1)}),r=Math.random()*s.reduce((c,h)=>c+h),o=s.findIndex(c=>(r-=c)<0),a=kn[o],l=.65+.42*Math.random()+.48*Math.random();return{id:o,length:Math.round(a.length*l*10)/10,weight:Math.round(a.mass*l**3),site:n,day:t}}function am(n,t){let e=n[t.id],i=!e||t.length>e.best.length;return n[t.id]={count:(e?.count||0)+1,best:i?t:e.best,last:t},i}function wh(n){return n.length.toFixed(1)+" cm\u3000"+(n.weight>=1e3?(n.weight/1e3).toFixed(2)+" kg":n.weight+" g")+"\u3000\uFF0F\u3000\u7B2C "+n.day+" \u65E5\u3000"+za[n.site]}var sm=n=>"#"+n.toString(16).padStart(6,"0");function rm(n,t,e){let i=Math.round(n.h*78),s=e?sm(n.back):"#464137",r=e?sm(n.fin):s;return'<svg viewBox="0 0 66 48" shape-rendering="crispEdges">'+(t>=8&&t<10?Array.from({length:6},(a,l)=>'<path stroke="'+r+'" stroke-width="2" fill="none" d="M41 '+(18+2*l)+"q14 "+(l*2-5)+" 21 "+(l*4-10)+'"/>').join(""):'<path fill="'+r+'" d="M48 23l14 -11 -4 11 4 12z M22 17l12 -'+(i-2)+" 7 "+i+'z"/>')+'<path fill="'+s+'" d="M3 24L14 '+(24-i*.7)+" 25 "+(24-i)+" 38 "+(24-i*.72)+" 53 22 53 26 34 "+(24+i*.87)+" 20 "+(24+i)+" 9 "+(24+i*.46)+'Z"/>'+(e?'<path fill="'+r+'" d="M13 26L48 24 25 '+(23+i)+'Z"/><rect x="12" y="19" width="4" height="4" fill="#fff2bb"/><rect x="13" y="20" width="2" height="2"/>':"")+"</svg>"}function lm(n,t){let e=kn[t],i=n[t],s=Ft("journal");s.innerHTML="<article><header>\u51EA\u5F85\u3061\u3000\u91E3\u308A\u624B\u5E33<small>\u767A\u898B\u3000"+Object.keys(n).length+" \uFF0F 11</small></header><section>"+kn.map((r,o)=>'<button data-fish="'+o+'" class="'+(t===o?"lit":"")+'">'+rm(r,o,n[o])+(n[o]?r.name.split("\u30FB")[0]:"\uFF1F\uFF1F\uFF1F")+"</button>").join("")+"</section><aside>"+rm(e,t,i)+"<h3>"+(i?e.name:"\u672A\u8A18\u9332")+"</h3>"+(i?"<b>\u91E3\u679C "+i.count+" \u5339\u3000\uFF0F\u3000\u6700\u5927 "+i.best.length+" cm</b><p>\u81EA\u5DF1\u8A18\u9332<br>"+wh(i.best)+"</p><p>\u524D\u56DE<br>"+wh(i.last)+"</p><em>"+e.note+"</em>":"<p>\u307E\u3060\u898B\u306C\u4E00\u5339\u306E\u305F\u3081\u306E\u4F59\u767D\u3002</p>")+'</aside><button data-close="1">\u9589\u3058\u308B</button></article>',re("journal"),qe(["AD","\u9B5A\u3092\u9078\u3076"],["WS","\u6BB5"],["E","\u9589\u3058\u308B"],["Escape","\u623B\u308B"])}function cm(n,t){let e=kn[t],i=ot(n),{h:s,fin:r,back:o}=e,a=[],l=t===8||t===9,c=ot(i,.287,0,0),h=t===6?.034:t===7||t===9?.19:.093;function u(x,d,m,_,v){let M=new Ke;M.setAttribute("position",new xe([...m,0,..._,0,...v,0],3)),M.computeVertexNormals(),Se(x,M,d,0,0,0)}let p=(l?[[-.5,.1],[-.43,.74],[-.29,1],[-.13,.85],[.01,.54],[.08,.68],[.15,.32]]:[[-.5,.09],[-.415,.54],[-.27,.9],[-.095,1],[.07,.86],[.22,.41],[.308,.18]]).map(([x,d])=>Array.from({length:10},(m,_)=>[x,d*s*Math.cos(_*.62832),d*h*Math.sin(_*.62832)])),g=[[],[],[]];for(let x=1;x<p.length;x++)for(let d=0;d<10;d++){let m=(d+1)%10,_=p[x-1],v=p[x],M=Math.min(d,9-d);g[M<2?0:M===2?1:2].push(..._[d],...v[d],..._[m],..._[m],...v[d],...v[m])}if(g.forEach((x,d)=>{let m=new Ke;m.setAttribute("position",new xe(x,3)),m.computeVertexNormals(),Se(i,m,[o,t===0?r:l||t===6?o:11581867,l?r:t===6?9206873:15655621][d],0,0,0)}),l){for(let x=0;x<(t===8?10:8);x++){let d=ot(i,.1,(x-4)*.009,Math.sin(x)*.052);a.push(d),Rt(d,r,[0,0,0],[.2,.012,0],.023),Rt(d,o,[.2,.012,0],[.34+x%3*.056,-.035,Math.cos(x)*.08],.016);for(let m=1;m<=4;m++)Dt(d,14989968,.045*m,0,.019,.012,.012,.009,0)}if(t===8)for(let x of[-1,1])u(i,r,[-.49,0],[-.32,x*.21],[-.16,0])}else{for(let d of[-1,1])u(c,r,[-.01,.032*d],[.215,d*(t===10?.08:.17)],[.145,0]),u(c,r,[-.01,.032*d],[.145,0],[-.01,-.032*d]),Dt(i,r,-.18,-s*.29,d*h*.91,.11,s*.18,.011,0).rotation.z=-.44;let x=t===4||t===6?12:5;for(let d=0;d<x;d++){let m=-.24+.43*d/x,_=s*(.96-2*(m+.08)**2);u(i,d%2?r:o,[m,_*.75],[m+.077,_+(t===4?.108:.053)],[m+.105,_*.68]),t===6&&u(i,r,[m,-_*.75],[m+.028,-_-.05],[m+.09,-_*.72])}for(let d=0;d<13;d++){let m=-.22+d*.032,_=h*(.96-2.25*(m+.09)**2);t===2?Rt(i,1914436,[m,s*.76,_*.62],[m+.034,s*.19,_],.011):t!==0&&d%2===0&&Dt(i,t===5||t===10?"!#7ddddd":t===7?15193476:r,m,s*(.23+.25*Math.sin(d*2)),_,.014,.014,.012,0)}Rt(i,4270374,[-.5,-.006,.019],[-.401,-s*.21,.055],.008),t===10&&(Rt(i,r,[-.3,.05,0],[-.46,.21,0],.008),Dt(i,"!#a8ffe3",-.46,.21,0,.028,.028,.028))}for(let x of[-1,1]){let d=l?.055:-.368,m=s*.28,_=x*h*.75,v=t===3?.052:.034;Dt(i,15388292,d,m,_,v,v,.02),Dt(i,729123,d,m,_+x*.012,v*.73,v*.73,.014),Dt(i,"!#eff2dd",d-.009,m+.012,_+x*.026,.008,.008,.006)}return{g:i,animate(x){c.rotation.y=Math.sin(x*e.hz*2)*.78,a.forEach((d,m)=>d.rotation.z=(m-4)*.092+.2*Math.sin(m+x*e.hz)),i.rotation.z=.07*Math.sin(x*e.hz),i.rotation.y=.35*Math.sin(x*1.72)}}}var Th=2569783,pM=9581610,Of=12290886;function Bf(n,t,e,i){let s=ot(n,t,e,i);for(let o of[-1,1])at(s,Th,.048*o,0,0,.078,.018,.078,12).rotation.z=1.57;at(s,Of,0,0,0,.057,.097).rotation.z=1.57;let r=ot(s,.072,0,0);return Rt(r,Of,[0,0,0],[0,.078,0],.011),at(r,5847340,.026,.078,0,.015,.072).rotation.z=1.57,r}function kf(n,t){let e=ot(n);return e.scale.setScalar(t),at(e,"!#ffe9a2",0,.07,0,.024,.51),Dt(e,"!#fc5b32",0,.24,0,.092,.15,.092),at(e,Th,0,.12,0,.075,.03),Dt(e,"!#ffeabe",0,.045,0,.071,.087,.071),e}function zf(n){if(n.top)return;if(Math.abs(n.x)<2.26&&n.z>=58)return 0;if(!(Math.hypot(n.x,n.z)<45||Pe(n.x,n.z)<.32||Math.abs(n.x)<3&&n.z>0)){if(n.z<-39&&Math.abs(n.x)<25)return 2;if(n.x<0)return 1;if(n.z<=5)return 3}}var mM=new we(0,1,0);function gM(n,t,e){n.position.copy(t).lerp(e,.5),n.scale.y=t.distanceTo(e),n.quaternion.setFromUnitVectors(mM,e.clone().sub(t).normalize())}function xM(n,t,e){return Math.sin(n*.41+t*.55+e)*.16+Math.sin(t*.78-e*1.3)*.15+Math.sin(n*.9+t*1.1+e*2)*.065}var Ah=class{constructor(t,e){this.G=t,this.sound=e;let i=this.world=ot(t.scene);i.visible=!1;let s=this.rig=ot(i);this.segments=Array.from({length:12},(a,l)=>{let c=.024-l*.00155,h=at(s,l<2?7819320:l%3===0?pM:Th,0,0,0,c,1,c*.94),u=at(s,Of,0,0,0,c*1.17,.031),f=Se(s,new Vi(.022,.005,4,8),Th,0,0,0);return f.visible=l%2===1,{o:h,band:u,loop:f}}),this.crank=Bf(s,.26,-.196,-.46),this.spool=this.crank.parent;let r=this.line=new Ke;r.setAttribute("position",new Ki(new Float32Array(39),3));let o=new ta(r,new Xr({color:16775132,transparent:!0,opacity:.79}));o.frustumCulled=!1,i.add(o),this.bob=kf(i,1.65),this.spray=Array.from({length:14},()=>Dt(i,"!#c6eee6",0,0,0,.041,.073,.04,0)),this.models=[],this.lamp=new $s(16768931,1.55,2),s.add(this.lamp),this.lamp.position.set(-.22,.56,-.17)}start(t,e,i,s,r){this.state=t,this.site=i,this.light=s,this.save=r,this.origin=this.G.cam.position.clone(),this.base=i===0?Math.PI:Math.atan2(-e.x,-e.z),this.turn=0,this.pitch=0,this.range=16,this.elapsed=0,this.world.visible=!0,this.lean=this.tension=this.side=0,this.lastMessage=null,this.until=0,this.splashAt=-10,this.mouseUp(),this.phase("aim"),this.G.u.quiet.value=t.day===5?1:0,re("outing")}mouseUp(){this.wind=this.give=!1}close(){this.world.visible=!1,this.G.u.quiet.value=0,this.G.u.drift.value.w=0,this.G.u.wake.value.w=0,this.model&&(this.model.g.visible=!1),this.mouseUp()}phase(t){this.stage=t,this.age=0,this.tick=0,t==="aim"&&(this.side=this.tension=this.lean=0,this.rangeNow=this.range,this.model&&(this.model.g.visible=!1))}adjust(t,e,i=0){this.stage==="aim"?(this.turn=kt(this.turn-t,-.96,.96),this.pitch=kt(this.pitch+e,-.24,.135),this.range=kt(this.range+i,10,26)):this.stage==="fight"&&(this.lean=kt(this.lean+t*4,-1,1))}key(t){Mi[t]&&this.adjust(Mi[t][0]*.032,Mi[t][1]*.022),(t==="KeyW"||t==="KeyS")&&this.adjust(0,0,t==="KeyW"?1:-1),t==="KeyE"&&this.action()}action(){let t=this.sound;if(this.stage==="aim"){if(this.frame(0,this.G.u.time.value),Pe(this.destination.x,this.destination.z)>-.12){this.notify("\u6D45\u3059\u304E\u308B\u3002\u3082\u3046\u5C11\u3057\u6C96\u3078\u6295\u3052\u3088\u3046\u3002");return}this.rangeNow=this.range,this.wait=5+Math.random()*15,this.fish=om(this.site,this.state.day,this.light,this.range),this.traits=kn[this.fish.id],this.shadow=this.state.day===3&&!this.state.leisure.events.under&&Math.random()<.45,this.phase("cast"),t.play(340,2600,.48,.18,"noise")}else if(this.stage==="bite"){this.tension=.37,this.phase("fight");let e=this.state.leisure.events;this.strange=this.state.day===6&&!e.tug,this.strange&&(e.tug=!0,this.save()),this.burst=!0,this.period=this.strange?2.4:1.55,this.direction=Math.random()<.5?-1:1,this.splash(),t.fx("click")}else this.stage==="wait"?this.fail("\u5C11\u3057\u65E9\u304B\u3063\u305F\u3002\u4ED5\u639B\u3051\u3092\u56DE\u53CE\u3057\u305F\u3002"):this.stage==="caught"&&(this.phase("aim"),this.splash(),this.notify("\u624B\u306E\u4E2D\u304B\u3089\u3001\u6D77\u3078\u5E30\u3063\u3066\u3044\u3063\u305F\u3002"))}notify(t){this.msg=t,this.until=this.elapsed+2.55}fail(t){this.phase("aim"),this.notify(t),this.sound.fx("wipe")}splash(){this.splashAt=this.elapsed,this.sound.play(2250,355,.52,.3,"noise"),this.state.day!==5&&this.G.u.wake.value.set(this.destination.x,this.destination.z,0,1.52)}fight(t){let e=qi,i=this.wind||e("KeyW"),s=this.give||e("KeyS"),r=e("KeyA"),o=e("KeyD");(r||o)&&(this.lean=Xe.damp(this.lean,+o-r,9,t)),(this.period-=t)<=0&&(this.burst=!this.burst,this.period=this.burst?1.65+Math.random()*1.02:2.65+Math.random()*1.65,this.burst&&(this.direction*=-1,this.splash()));let a=this.strange&&this.age<2.4,l=this.traits.power*(a?1.78:1);a&&this.age<.55&&(this.tension+=.56*t);let c=this.burst?this.direction*(.7+.25*Math.sin(this.age*this.traits.hz)):.26*Math.sin(this.age*2);this.side=Xe.damp(this.side,c,2.4,t);let h=kt(-this.lean*this.side,-1,1),u=this.burst?.23*l+(i?.47:0)-h*.21:.02*l+(i?.115:0);if(this.tension+=t*(u-.49*this.tension-(s?.46:0)),this.tension=kt(this.tension,.045,1.2),this.rangeNow+=t*((this.burst?.5*l:0)+(s?1.05:i?-(this.burst?.64:3.25+h):0)),this.tension>=1)return this.fail("\u7CF8\u304C\u5207\u308C\u305F\u3002\u5F37\u3044\u5F15\u304D\u306B\u306F\u7AFF\u3092\u9006\u3078\u5012\u3057\u3001\u5C11\u3057\u7CF8\u3092\u9001\u308D\u3046\u3002");if(this.rangeNow>this.range+12)return this.fail("\u7CF8\u304C\u51FA\u304D\u3063\u3066\u3057\u307E\u3063\u305F\u3002");if(this.rangeNow<2.65){this.phase("caught");let f=this.state.leisure.book;this.best=am(f,this.fish),this.save(),this.model=this.models[this.fish.id]??=cm(this.rig,this.fish.id),this.model.g.visible=!0,this.model.g.position.set(-.1,.035,-1.05),this.model.g.scale.setScalar(kt(.54+this.fish.length*.007,.57,1.06)),this.sound.fx("check");return}(i||s)&&(this.crank.rotation.x+=t*(s?-5:15)),this.age>=this.tick&&(this.tick=this.age+(i?.13:.35),(i||s)&&this.sound.play(i?2300:880,480,.081,.145,"noise"),this.burst&&this.sound.play(960,310,.28,.14,"noise"),this.tension>.68&&this.sound.play(780,1420,.22,.072,"triangle"))}frame(t,e){this.elapsed+=t,this.age+=t;let{G:i,stage:s,state:r,origin:o}=this,a=i.cam;if(s==="aim"){let I=+qi("ArrowRight")-qi("ArrowLeft"),H=+qi("ArrowUp")-qi("ArrowDown");this.adjust(I*t*.76,H*t*.48,(+qi("KeyW")-qi("KeyS"))*t*6),this.rangeNow=this.range}s==="cast"&&this.age>=.93&&(this.phase("wait"),this.splash()),s==="wait"&&this.age>=this.wait&&(this.phase("bite"),this.splash()),s==="bite"&&this.age>2.36&&this.fail("\u6D6E\u304D\u304C\u623B\u3063\u305F\u3002\u9B5A\u304C\u96E2\u308C\u305F\u3088\u3046\u3060\u3002"),s==="fight"&&this.fight(t);let l=this.stage==="aim",c=this.stage==="fight",h=this.stage==="caught",u=this.base+this.turn,f=new we(-Math.sin(u),0,-Math.cos(u)),p=new we(Math.cos(u),0,-Math.sin(u)),g=this.rangeNow,x=this.destination=o.clone().addScaledVector(f,g).addScaledVector(p,this.side*Math.min(g*.23,4)),m=r.day===5||i.u.mode.value===1||i.u.mode.value===2?0:xM(x.x,x.z,e);x.y=Math.max(Pe(x.x,x.z)+.18,m);let _=x.y,v=this.stage==="wait"&&this.wait-this.age<2.6;v&&(x.x+=.14*Math.sin(e*16),x.y-=.12*(1+Math.sin(e*13))),this.stage==="bite"&&(x.y-=.91),c&&this.burst&&(x.y-=.24+.2*Math.sin(e*11)),r.day===5&&!l&&(x.y+=.12*Math.sin(e*4)),a.position.copy(o);let M=h?-.09:-Math.atan2(o.y-_,Math.max(6,g))-.03+this.pitch*(l?1:.12);a.rotation.set(M,u,0,"YXZ"),this.rig.position.copy(o),this.rig.quaternion.copy(a.quaternion);let E=this.stage==="cast"?Math.min(1,this.age/.93):0,A=this.tension*(.75+.14*Math.sin(this.age*13)),y=new we(.295,-.46,-.13),b=y;for(let[I,{o:H,band:G,loop:it}]of this.segments.entries()){let W=(I+1)/12,tt=new we(.295+(h?.62:-.18)*W+.86*(h?0:this.lean)*W,.9*W-.46-.76*A*W*W+.7*W*Math.sin(E*Math.PI*2)+(h?.61*W:0),-.13-2.23*W);gM(H,b,tt),G.position.copy(tt),it.position.copy(tt),it.position.y-=.026,b=tt}let L=b.clone().applyQuaternion(a.quaternion).add(o),C=this.bob;if(C.visible=!h,l||E){let I=L.clone().addScaledVector(p,-.13).add(new we(0,-.74,0));C.position.copy(I).lerp(x,E),C.position.y+=4.3*Math.sin(E*Math.PI),C.scale.setScalar(.54+E*1.11)}else C.position.copy(x),C.scale.setScalar(1.65);C.rotation.z=v?.47*Math.sin(e*16):c?-.5*this.side:.07*Math.sin(e*3),h&&(this.model.animate(this.age),this.model.g.position.y=.036+.028*Math.sin(this.age*4));let D=h?new we(-.32,.1,-1.05).applyQuaternion(a.quaternion).add(o):C.position;for(let I=0;I<=12;I++){let H=I/12,G=L.clone().lerp(D,H);G.y-=Math.sin(H*Math.PI)*(c?.66*(1-this.tension):l||h?.02:.43),this.line.attributes.position.setXYZ(I,G.x,G.y,G.z)}this.line.attributes.position.needsUpdate=!0;let z=this.elapsed-this.splashAt;if(this.spray.forEach((I,H)=>{let G=c&&this.burst?(this.age+H*.08)%.52:z;I.visible=!h&&!l&&G>=0&&G<.56,I.visible&&I.position.set(x.x+Math.cos(H*2.4)*G*2,_+G*(2.9+H%3-G*8),x.z+Math.sin(H*2.4)*G*2)}),i.u.wake.value.w&&(i.u.wake.value.z=z),this.shadow&&this.stage==="wait"&&this.age>1&&this.age<5){let I=x.clone().addScaledVector(p,(this.age-3)*8);i.u.drift.value.set(I.x,I.z,u,Math.sin((this.age-1)*Math.PI/4)),r.leisure.events.under||(r.leisure.events.under=!0,this.save())}else i.u.drift.value.w=0;let q="",R=["Escape","\u7D42\u4E86"];if(l)qe(["arrows","\u5411\u304D"],["WS","\u98DB\u8DDD\u96E2"],["E","\u6295\u3052\u308B"],R),q=this.elapsed<this.until?this.msg:za[this.site]+"\u3000\uFF0F\u3000"+Math.round(this.range)+" m\u3000\u3000\u6D6E\u304D\u304C\u6C88\u3093\u3060\u3089\u7AFF\u3092\u5F15\u304F";else if(h){qe(["E","\u6D77\u306B\u5E30\u3059"],R);let I=this.fish;q="<strong>"+this.traits.name+"</strong>\u3000"+wh(I)+"<br>\u81EA\u5DF1\u8A18\u9332\u3000"+r.leisure.book[I.id].best.length+" cm"+(this.best?"\u3000\u66F4\u65B0":"")}else c?(qe(["AD","\u7AFF\u3092\u50BE\u3051\u308B"],["W","\u5DFB\u304F"],["S","\u7CF8\u3092\u9001\u308B"],R),this.age<3&&(q="\u5F15\u304D\u3068\u9006\u306B\u7AFF\u3092\u5012\u3057\u3001\u5F31\u307E\u3063\u305F\u3089\u5DFB\u304F\u3002")):this.stage==="cast"?qe(R):qe(["E","\u7AFF\u3092\u5F15\u304F"],R);q!==this.lastMessage&&(Ft("outing").innerHTML=q,this.lastMessage=q)}};var hm=[[-3.6,-29,.08,"\u4E00\u9031\u9593\u3060\u3051\u3063\u3066\u3044\u3046\u306E\u304C\u3001\u5C11\u3057\u60DC\u3057\u3044\u3002"],[-46,1.55,1.42,"\u6BCD\u3055\u3093\u306B\u3082\u898B\u305B\u3066\u3084\u308A\u305F\u3044\u306A\u3002"],[-4.3,19.44,Math.PI,"\u2026\u2026\u3053\u3053\u3067\u66AE\u3089\u3059\u306E\u3082\u3001\u60AA\u304F\u306A\u3044\u304B\u3082\u3057\u308C\u306A\u3044\u3002"],[-1.56,63.34,1.57,"\u2026\u2026\u9759\u304B\u3060\u306A\u3002"],[2.33,-45.66,.04,"\u3053\u3093\u306A\u5834\u6240\u304C\u3001\u307E\u3060\u65E5\u672C\u306B\u3042\u3063\u305F\u3093\u3060\u3002"]],_M=["\u6628\u65E5\u307E\u3067\u3001\u3053\u3093\u306A\u306B\u9759\u304B\u3060\u3063\u305F\u304B\uFF1F","\u65E9\u304F\u5E30\u308A\u305F\u3044\u3002","\u2026\u2026\u3082\u3046\u3001\u3053\u3053\u3067\u91E3\u308A\u3092\u3059\u308B\u6C17\u306B\u306F\u306A\u308C\u306A\u3044\u3002"];function yM(n,t,[e,i,s,r],o){let a=Ua(e,i),l=ot(n.root,e,a,i);l.rotation.y=s;let c=[9003078,4748402,7819320,11765848,11709856][o],h=[7819320,8863272,9003078,4409418,2569783][o],u=o===3?1.69:2.15;for(let _ of[-1,1]){let v=_*(u/2-.16);if(o===2)Rt(l,h,[v,.19,-.33],[v,.19,.33],.18,8);else{for(let M of[-.21,.21])N(l,h,v,.15,M,.105,.56,.1);N(l,h,v,.4,0,.12,.12,.64),o!==3&&Rt(l,h,[v,.39,.24],[v,1.07,.36],.063),(o===1||o===4)&&(Rt(l,h,[v,.41,-.18],[v,.72,-.24],.043),Rt(l,h,[v,.72,-.24],[v,.72,.29],.054))}}if(o===2)Rt(l,c,[-1.2,.396,0],[1.2,.396,0],.235,9),N(l,11765848,0,.59,0,2.35,.062,.35);else{for(let _=0;_<4;_++)N(l,o===3&&_===1?7819320:c,0,.46,(_-1.5)*.15,u,.09,.134);if(o!==3)for(let _=0;_<(o===4?1:3);_++)N(l,c,0,.86+(_-1)*.142,.28+_*.02,u,o===4?.23:.127,.087);for(let _=0;_<20;_++)N(l,_%3?7819320:11765848,Math.sin(_*152)*.84,.508,Math.sin(_*84)*.2,.04+_*.006,.006,.017);for(let _ of[-1,1])for(let v=0;v<4;v++)at(l,h,_*(u/2-.16),.51,(v-1.5)*.15,.015,.012)}ai(l);let f=ot(l);for(let _=0;_<10;_++)Dt(f,2503223,.58+.12*Math.sin(_*5),o===2?.624:.512,Math.cos(_*7)*.103,.078+_*.01,.007,.078,0);ai(f);let p=Math.abs(Math.cos(s)),g=Math.abs(Math.sin(s)),x=p*u*.5+g*.28+.23,d=g*u*.5+p*.28+.23;n.walls.push([e-x,e+x,i-d,i+d]);let m=t("seat"+o,e,a+.67,i,"\u5EA7\u308B",1,2.82);return m.highlight=l,{pos:new we(e,a+(o===2?1.36:1.21),i),yaw:s,line:r,wet:f,target:m}}var Eh=class{constructor(t,e,i,s,r){Object.assign(this,{G:t,sound:s,save:r}),this.seats=hm.map((a,l)=>yM(e,i,a,l));let o=this.boat=ot(e.root);N(o,2569783,0,.63,0,16,1.88,4),N(o,11227189,0,.21,0,16,.41,4.03),N(o,14669757,-2,2.52,0,5,2.31,3.42),N(o,4409418,-2,3.04,0,5.08,.63,3.53),at(o,9581610,-5,3.2,0,.61,3.8),at(o,4409418,4,4.1,0,.102,6),Rt(o,4409418,[4,7,0],[7,2,0],.056),this.gulls=Array.from({length:6},()=>{let a=ot(e.root);Dt(a,13026489,0,0,0,.15,.14,.38,0);let l=[-1,1].map(c=>{let h=ot(a);return Rt(h,14802378,[0,0,0],[.65*c,.21,0],.099),Rt(h,4409418,[.65*c,.21,0],[1.19*c,.03,.12],.057),h});return{g:a,wings:l}}),this.grass=[];for(let[a,l,c]of hm)if(!(l>50))for(let h of[-1,1]){let u=a+Math.cos(c)*h*1.66-Math.sin(c)*2,f=l-Math.sin(c)*h*1.66-Math.cos(c)*2,p=ot(e.root,u,Ua(u,f)-.044,f);for(let g=0;g<18;g++){let x=at(p,g%3?6842165:9994822,Math.sin(g*1.5)*.42,.23,Math.cos(g*4)*.34,.041,.6+.22*Math.sin(g*7),.002,3);x.rotation.z=Math.sin(g)*.52}ai(p),this.grass.push(p)}}scenery(t,e,i){let s=t<4&&i!==3,r=e*.013+1.42;this.boat.visible=s,this.boat.position.set(-137*Math.sin(r),.29*Math.sin(e),-137*Math.cos(r)),this.boat.rotation.y=r,this.gulls.forEach(({g:o,wings:a},l)=>{o.visible=s;let c=l*.44+e*.067;o.position.set(-58*Math.sin(c),8+l+Math.sin(e*.61+l),-58*Math.cos(c)),o.rotation.y=c+1.57,a.forEach((h,u)=>h.rotation.z=(u?1:-1)*(.15+.33*Math.sin(e*4+l)))}),this.grass.forEach((o,a)=>o.rotation.z=.14*Math.sin(e*2.2+a)+.07*Math.cos(3*e+a))}sit(t,e,i){let s=this.seats[t],r=this.G.cam;this.i=t,this.seat=s,this.state=i,this.blend=0,this.idle=0,this.age=0,this.thought=0,this.up=!1,this.origin=r.position.clone(),this.startYaw=e.yaw,this.startPitch=e.pitch;let o=s.yaw-e.yaw;this.yaw=e.yaw+Math.atan2(Math.sin(o),Math.cos(o)),this.pitch=-.115,this.sound.fx("wood"),re("outing"),this.G.u.watch.value=+(i.day===6)}look(t,e){!t&&!e||(this.idle=0,this.yaw-=t,this.pitch=kt(this.pitch+e,-1.29,1.39))}frame(t){let{cam:e,u:i}=this.G,{day:s,leisure:{events:r}}=this.state;if(this.age+=t,this.idle+=t,this.blend=kt(this.blend+(this.up?-1:1)*t*1.18,0,1),this.up&&!this.blend)return!0;this.look((+qi("ArrowRight")-qi("ArrowLeft"))*t*1.39,(+qi("ArrowUp")-qi("ArrowDown"))*t*1.19);let o=Xe.smoothstep(this.blend,0,1);if(e.position.copy(this.origin).lerp(this.seat.pos,o),e.rotation.set(Xe.lerp(this.startPitch,this.pitch,o),Xe.lerp(this.startYaw,this.yaw,o),0,"YXZ"),this.idle<3.3&&!this.up?qe(["arrows","\u898B\u6E21\u3059"],["E","\u7ACB\u3061\u4E0A\u304C\u308B"]):qe(),s===3&&this.age>7&&!r.rings&&this.idle>2&&this.pitch>-.6&&this.pitch<.25&&Math.cos(this.yaw-this.seat.yaw)>.8){r.rings=!0,this.save();let c=this.yaw;i.wake.value.set(e.position.x-54*Math.sin(c),e.position.z-54*Math.cos(c),0,3.75)}else i.wake.value.w&&(i.wake.value.z+=t);let a=s===6?this.i%3:this.i,l=(s===6?"fear":"thought")+a;this.age>14&&!this.up&&s!==7&&!r[l]&&this.idle>7&&(r[l]=!0,this.thought=4.4+t,Ft("outing").textContent=s===6?_M[a]:this.seat.line,this.save()),(this.up||(this.thought-=t)<=0)&&(Ft("outing").textContent="")}};function vM(n){let t=ot(n,-2.12,6,16.23);Rt(t,7819320,[0,0,0],[0,.74,0],.044),Rt(t,2569783,[0,.74,0],[-.16,2.9,.52],.026);for(let e=0;e<=5;e++)at(t,e%2?13937250:9581610,-.032*e,.74+e*.43,.104*e,.034,.082);Bf(t,0,.67,-.063),Rt(t,14931375,[-.16,2.9,.52],[-.23,.94,.05],.006),kf(t,.73).position.set(-.23,.94,.05),at(t,6848129,.43,.23,-.03,.2,.46,.265),at(t,2569783,.43,.46,-.03,.235,.012);for(let e of[-1,1])Rt(t,4409418,[.43+e*.26,.42,-.03],[.43,.72,-.03],.014);N(t,2569783,-.46,.18,0,.58,.36,.43),N(t,9845798,-.46,.34,0,.61,.09,.48),N(t,11765848,-.46,.26,-.23,.11,.124,.025),N(t,15655095,-.46,.43,0,.3,.11,.26);for(let e=0;e<9;e++)Dt(t,11625286,-.46+.094*Math.cos(e*4),.49,.081*Math.sin(e),.028,.023,.049,0);return ce(t,"\u91E3 \u5177",-.46,.12,-.22,.32,.119,"#e2cb8a","#432b17",Math.PI),ai(t),t}function MM(n,t){let e=ot(n.root,-7.36,6,12.02);e.rotation.y=Math.PI/2,N(e,7819320,0,.94,0,2.87,.13,.84),N(e,9003078,0,.49,0,2.74,.85,.74);for(let r of[-.91,0,.91])N(e,11765848,r,.49,.38,.88,.72,.04),N(e,4409418,r,.72,.43,.28,.05,.076);n.walls.push([-8,-6.67,10.34,13.68]);let i=Ff(e);i.g.position.y=lo[1]-6,i.g.scale.setScalar(.132),t("deck",...lo,"\u30E9\u30B8\u30AB\u30BB\u3092\u4F7F\u3046",.74).highlight=i.g;for(let r=0;r<3;r++){let o=co(e,r).g;o.position.set(-1.08,1.059+r*.077,.15),o.rotation.x=-1.31,o.rotation.z=r*.09,o.scale.setScalar(.19)}let s=N(e,4609097,1.074,1.07,.14,.56,.13,.49);return ce(e,"\u91E3\u308A\u624B\u5E33",1.074,1.138,.14,.5,.2,"#d9c694","#23251d").rotation.x=-1.57,t("journal",-7.2,7.12,10.94,"\u91E3\u308A\u624B\u5E33\u3092\u958B\u304F",.49).highlight=s,i}var Rh=class{constructor(t,e,i,s,r){Object.assign(this,{G:t,sound:i,save:s,leave:r});let o=(a,l,c,h,u,f=.64,p=3.13,g)=>{let x={id:a,v:new we(l,c,h),label:u,size:f,range:p,show:g,leisure:!0};return e.targets.push(x),x};this.gear=vM(e.root),o("rod",-2.12,7.12,16.22,"\u91E3\u308A\u9053\u5177\u3092\u6301\u3061\u51FA\u3059",.87,3,()=>this.gear.visible).highlight=this.gear,this.unit=MM(e,o),this.music=new Mh(i),this.fishing=new Ah(t,i),this.sea=new Eh(t,e,o,i,s),this.finds=[[-44,4.1],[-4.95,-14,28],[1.53,60.2,1.68],[-24.05,2.7],[1.6,-47.46]].map(([a,l,c=Pe(a,l)],h)=>{let u=h+3,f=ot(e.root,a,c,l),p=co(f,u).g;p.position.y=.923,p.scale.setScalar(.21),p.rotation.x=-.53,N(f,7819320,0,.34,0,.67,.84,.57),N(f,9003078,0,.751,0,.74,.062,.64);for(let g of[-1,1])N(f,4409418,g*.24,.37,0,.065,.85,.63);return c!==28&&e.walls.push([a-.54,a+.54,l-.52,l+.52]),o("tape"+u,a,c+.95,l,"\u30C6\u30FC\u30D7\u3092\u62FE\u3046\u30000"+(u+1)+"\u3000"+un[u].title,.62,2.96,()=>p.visible).highlight=p,p})}bind(t,e){this.close(),this.state=t,this.p=e,this.timer=0,this.index=0;let i=t.leisure??={rod:!1,book:{},events:{},tapes:[0,1,2],deck:{id:null,pos:{},volume:7,playing:!1}};this.gear.visible=!i.rod,this.finds.forEach((s,r)=>s.visible=!i.tapes.includes(r+3)),this.sea.seats.forEach(s=>s.wet.visible=t.day===4),this.music.bind(t,this.save)}suggest(){let t=this.p;if(t.top)return;let e=this.sea.seats.find(s=>Math.hypot(t.x-s.pos.x,t.z-s.pos.z)<1.68);if(e)return e.target;let i=zf(t);if(i!=null&&this.state.day<7&&this.state.leisure.rod)return{id:"fish",label:"\u91E3\u308A\u3092\u3059\u308B\u3000\uFF0F\u3000"+za[i],leisure:!0}}enter(t,e,i){let s=this.state.leisure;if(t==="rod"||t.startsWith("tape")){if(t==="rod"){if(s.rod)return;s.rod=!0,this.gear.visible=!1,di("\u91E3\u308A\u9053\u5177\u3092\u6301\u3061\u51FA\u3057\u305F\u3002\u685F\u6A4B\u3001\u897F\u306E\u6D5C\u3001\u5317\u306E\u5CA9\u5834\u3001\u706F\u53F0\u4E0B\u306E\u6D77\u5CB8\u3067\u4F7F\u3048\u308B\u3002",5200)}else{let r=+t.slice(4);if(s.tapes.includes(r))return;s.tapes.push(r),s.tapes.sort(),this.finds[r-3].visible=!1,di("\u30AB\u30BB\u30C3\u30C8\u30000"+(r+1)+"\u300C"+un[r].title+"\u300D\u3000\u5BBF\u820E\u306E\u30E9\u30B8\u30AB\u30BB\u3067\u8074\u3051\u308B\u3002")}this.sound.fx("fold"),this.save();return}i(),this.kind=t.startsWith("seat")?"seat":t,this.kind==="seat"&&this.sea.sit(+t.slice(4),this.p,this.state),t==="fish"&&(this.fishing.start(this.state,this.p,zf(this.p),e,this.save),this.fishing.frame(0,this.G.u.time.value)),t==="journal"&&this.page(this.index),t==="deck"&&(this.layer=this.panel??=new Sh(this.music),this.panel.open())}page(t){this.index=(t+kn.length)%kn.length,lm(this.state.leisure.book,this.index),this.sound.fx("page")}close(){this.kind=null,this.layer=null,this.fishing.close(),this.G.u.watch.value=0,re("journal",!1),re("outing",!1),Ft("outing").textContent=""}key(t){if(this.kind==="seat"){(t==="KeyE"||t==="Escape")&&(this.sea.up=!0),Mi[t]&&this.sea.look(...Mi[t].map(e=>e*.046));return}if(t==="Escape")return this.leave();if(this.kind==="journal"){if(t==="KeyE")return this.leave();bi[t]&&this.page(this.index+bi[t][0]-bi[t][1]*4)}this.kind==="deck"&&this.panel.key(t),this.kind==="fish"&&this.fishing.key(t)}mouseUp(){this.fishing.mouseUp(),this.panel&&(this.panel.drag=!1)}pointer(t,e){let i=e==="wheel"?-Math.sign(t.deltaY):0;if(this.kind==="deck")return i?this.panel.volume(i):e==="down"&&t.button===2?this.leave():this.panel.pointer(t,e==="down");if(this.kind==="journal"){i&&this.page(this.index-i),e==="down"&&t.button===2&&this.leave();return}let s=this.fishing;if(e==="move"){let r=55e-5+Ve.mouse*36e-6;this.kind==="seat"?this.sea.look(t.movementX*r,-t.movementY*r):s.adjust(t.movementX*r,-t.movementY*r)}e==="down"&&(this.kind==="seat"?this.sea.up=!0:t.button===1||t.button===2&&s.stage!=="fight"?this.leave():s.stage==="fight"?(s.wind=t.button===0,s.give=t.button===2):s.action()),i&&s.adjust(0,0,i)}frame(t,e){this.kind==="seat"&&this.sea.frame(t)&&this.leave(),this.kind==="fish"&&this.fishing.frame(t,e),this.layer?.frame(t)}ambient(t,e,i,s,r,o,a){this.music.update(t,this.G.cam,i,s,r),!r&&(this.unit.sync(this.music.deck),this.sea.scenery(this.state.day,e,a),this.music.deck.playing&&o&&(this.timer+=t)>10&&(this.timer=0,this.save()))}};var Gf=["Escape","\u4E2D\u65AD"],bM={power:"\u96FB\u6E90",mhz:"\u4E3B\u540C\u8ABF",fine:"\u5FAE\u8ABF\u6574",trim:"\u96D1\u97F3\u6291\u5236",tx:"\u901A\u4FE1",lever:"\u4E3B\u96FB\u6E90",panel:"\u4FDD\u8B77\u30AB\u30D0\u30FC",cover:"\u4FDD\u8B77\u30AB\u30D0\u30FC",burnt:"\u713C\u3051\u305F\u30D2\u30E5\u30FC\u30BA",spare:"\u4E88\u5099\u30D2\u30E5\u30FC\u30BA",probe:"\u691C\u67FB\u68D2",place:"\u6A5F\u6750\u30B1\u30FC\u30B9",spread:"\u4E09\u811A",az:"\u65B9\u4F4D",lead:"\u30B1\u30FC\u30D6\u30EB",boot:"\u96FB\u6E90",brush:"\u5869\u7528\u30D6\u30E9\u30B7",cloth:"\u6C34\u6EF4\u7528\u306E\u96D1\u5DFE",turn:"\u30EC\u30F3\u30BA",debris:"\u6F02\u7740\u7269",crate:"\u6728\u7BB1",rope:"\u7E04",lid:"\u84CB",key:"\u9375",all:"\u5FC5\u8981\u54C1\u3092\u4E00\u62EC"},SM=["0","1","2"],ho=n=>SM.map(t=>n+t),um=(n,t)=>Array.from({length:t},(e,i)=>n+i),Vf=(n,t,e)=>n[(n.indexOf(t)+e+n.length)%n.length];function fm(n){let t=Number(n.at(-1));return n.startsWith("port")?["\u8D64\u7AEF\u5B50","\u7DD1\u7AEF\u5B50","\u9EC4\u7AEF\u5B50"][t]:n.startsWith("slot")?["\uFF21 \u706F\u53F0","\uFF22 \u5BBF\u820E","\uFF23 \u5730\u4E0B"][t]:n.startsWith("sack")?["\u30D7\u30E9\u30B9\u30C1\u30C3\u30AF","\u91D1\u5C5E","\u30AC\u30E9\u30B9"][t]:n.startsWith("doc")?["\u624B\u7D19","\u624B\u5E33","\u5199\u771F"][t]:n.startsWith("leg")?["\u5DE6\u811A","\u4E2D\u592E\u811A","\u53F3\u811A"][t]:n.startsWith("screw")?["\u5DE6\u4E0A","\u53F3\u4E0A","\u5DE6\u4E0B","\u53F3\u4E0B"][t]+"\u306E\u30CD\u30B8":n.startsWith("photo")?"\u7B2C "+(t+1)+" \u65E5":bM[n]||xi[n]||""}var Ch=class{constructor(t){this.a=t,this.d=t.data,this.kind=t.job.work,this.selected=t.job.initial,this.keyboard=!1,this.d.cursor??=this.kind==="clean"?[-.82,0]:[-2.6,1.36]}region(t=this.selected){return this.a.regions.find(e=>e.id===t)}choices(){let{a:t,d:e,kind:i}=this;if(e.carry==="lead")return ho("port");if(e.carry==="probe"||e.carry==="spare")return ho("slot");switch(i){case"rack":return["all",...hn[t.job.id]];case"radio":return t.state.radio.power?["power","mhz","fine","trim","tx"]:["power"];case"volts":return["probe"];case"repair":return!e.off||e.closed?["lever"]:e.open?e.found?e.removed?e.fitted?["cover"]:["spare"]:["burnt","probe"]:["probe"]:e.bolts.every(s=>s===1)?["panel"]:um("screw",4).filter((s,r)=>e.bolts[r]<1);case"tripod":return e.placed?e.spread?[...ho("leg"),"az","lead","boot"]:["spread"]:["place"];case"trash":return["debris",...ho("sack")];case"tie":return ho("sack").filter((s,r)=>!e.tied[r]);case"desk":return e.zoom==null?um("photo",e.positions.length):["enlarge"];case"store":return e.moved?e.rope?e.key?e.open?ho("doc"):["lid"]:["key"]:["rope"]:["crate"];case"clean":return["lens","brush","cloth","turn"]}}select(t,e=!0){!t||this.selected===t||(this.selected=t,e&&this.a.sound.fx("ui"))}sync(){let t=this.choices();return t.includes(this.selected)||this.select(t[0],!1),t}pointer(t,e,i,s){let{a:r,d:o}=this;if(t==="wheel"&&this.keyboard)return this.region();if(t==="move"&&i===r.mx&&s===r.my)return;if(t==="up")return e;t==="down"&&(e?.keyboardOnly||(o.carry=null),(e?.id==="rope"||e?.id==="crate")&&(o.lift=!1,o.offset=0)),this.mouseUsed=!0,this.keyboard=!1;let a=r.held||e;return a&&this.choices().includes(a.id)&&(this.select(a.id,!1),a.id==="lens"&&(o.cursor=[kt(i,-3.58,1.94),kt(s,-2.74,2.74)]),a.id==="enlarge"&&(o.cursor=[kt(i,-3.97,3.97),kt(s,-1.9,2.3)])),e}pull(t,e,i){let s=this.a,r=this.region(t),[o,a]=s.center(r);s.sx=o,s.sy=a,s.distance=Math.hypot(e-o,i-a),r.down?.(o,a,0),r.drag?.(e,i,e-o,i-a,0),r.up?.(e,i,0)}adjust(t){let{d:e,a:i,selected:s}=this;if(s==="crate"||s==="rope"){if(!e.lift)return!1;let r=this.region(),o=s==="crate"?-1:1;e.offset=kt((e.offset||0)+t*.44,0,3.8),r.node.position.x=o*e.offset,i.sound.fx("wipe")}else if(this.kind==="rack"){let r=hn[i.job.id],o=r.indexOf(s);this.select(o<0?r[t>0?3:0]:o<3?t>0?"all":r[o+3]:t>0?r[o-3]:"all")}else if(this.kind==="desk")if(t>0&&e.zoom==null)i.zoom(Number(s.at(-1)));else if(t<0&&e.zoom!=null){let r=e.zoom;i.zoom(null),this.select("photo"+r)}else return!1;else if(this.kind==="trash")this.region("debris").wheel(-t);else if(this.region()?.wheel)this.region().wheel(-t);else return!1;return!0}confirm(){let{a:t,d:e,selected:i}=this,s=Number(i.at(-1));if(i==="probe"||i==="lead"||i==="spare")e.carry=i,this.select(i==="lead"?"port0":"slot0");else if(e.carry){let r=e.carry;e.carry=null;let[o,a]=t.center(this.region());this.pull(r,o,r==="spare"?.23:a),r==="lead"&&this.select(e.cable?"boot":"lead")}else if(i==="burnt")this.pull(i,-3.6,1.27);else if(i==="debris")e.picked=!0,this.select("sack0"),t.sound.fx("fold");else if(i.startsWith("sack")){let r=(s-1)*3.64;this.kind==="tie"||!t.state.partial.open[s]?this.pull(i,r+1,-1.2):e.picked?this.pull("debris",r,-1.37):(t.message("\u5148\u306B\u6F02\u7740\u7269\u3092\u624B\u306B\u53D6\u308B"),this.select("debris"))}else if(i==="place")this.pull(i,-1.4,-2.3);else if(i==="spread")this.pull(i,1.2,0);else if(i==="lid")this.pull(i,0,2.5);else if(i==="crate"||i==="rope")if(!e.lift)e.lift=!0,e.offset=0,t.sound.fx("wood");else{let r=this.region(),o=r.node.position.x;r.node.position.x=0,this.pull(i,o,0),e.lift=!1,e.offset=0,this.choices()[0]===i&&t.message("\u3082\u3063\u3068\u7AEF\u307E\u3067\u52D5\u304B\u3057\u3066\u304B\u3089\u7F6E\u3053\u3046")}else i==="enlarge"?t.markAt(...e.cursor):i.startsWith("photo")?t.zoom(s):i==="lens"?this.region().down(...e.cursor):i==="all"||this.kind==="rack"?this.region().down():this.region().wheel?(this.kind==="tripod"||this.kind==="radio")&&this.select(Vf(this.choices(),i,1)):(this.region().down?.(),this.kind==="clean"&&this.select("lens",!1))}key(t,e=!1){let{a:i,d:s,kind:r}=this;if(i.end||i.elapsed<.34||i.held)return!1;let o=this.sync(),a=this.selected;if(!bi[t]&&!Mi[t]&&!["KeyE","KeyQ"].includes(t))return!1;this.keyboard=!0;let[l,c]=bi[t]||[0,0],h=a==="lens",u=a==="enlarge";if(e&&(this.repeating!==a||this.repeatKey!==t&&!h&&!u))return!1;if(h&&bi[t]||u&&Mi[t]){let[f,p]=h?[l,c]:Mi[t],[g,x]=s.cursor,d=kt(g+f*.16,h?-3.58:-3.97,h?1.94:3.97),m=kt(x+p*.16,h?-2.74:-1.9,h?2.74:2.3);s.cursor=[d,m],h&&qi("KeyE")&&this.region().drag(d,m,d-g,m-x),e||us(t,!0)}else if(r==="clean"&&t==="KeyQ")this.select(h?s.tool:"lens");else if(l)if(u)i.zoom((s.zoom+l+s.positions.length)%s.positions.length);else if(r==="rack"&&a!=="all"){let f=hn[i.job.id],p=Math.floor(f.indexOf(a)/3)*3;this.select(Vf(f.slice(p,p+3),a,l))}else this.select(Vf(o,a,l));else if(c){if(!this.adjust(c))return!1;!e&&!["rack","desk"].includes(r)&&us(t)}else if(t==="KeyE")this.confirm();else return!1;return this.repeating=a,this.repeatKey=t,i.disposed?!1:(i.update(0),this.sync(),i.dirty=!0,!0)}paint(){let{a:t,d:e,kind:i}=this;if(t.end)return t.highlight=null,t.ring.visible=!1,qe(),"";let s=this.sync(),r=this.selected,o=this.region();t.highlight=o?.model||o?.node;let a=r==="lens"||r==="enlarge";if(t.ring.visible=a,a){let[u,f]=e.cursor;t.ring.position.set(u,f,18),t.ring.scale.setScalar(r==="lens"?3.55:3.25),t.highlight=t.ring}let l={probe:"\u691C\u67FB\u68D2\u3092\u6301\u3064",spare:"\u4E88\u5099\u3092\u6301\u3064",burnt:"\u5F15\u304D\u629C\u304F",lead:"\u30D7\u30E9\u30B0\u3092\u6301\u3064",place:"\u4E0B\u308D\u3059",spread:"\u811A\u3092\u958B\u304F",lid:"\u958B\u3051\u308B",debris:"\u62FE\u3046",tx:"\u901A\u4FE1",key:"\u62FE\u3046",cover:"\u9589\u3058\u308B",panel:"\u5916\u3059",boot:"\u8D77\u52D5",lever:e.off?"\u518D\u59CB\u52D5":"\u5207\u308B",power:"\u96FB\u6E90",turn:"\u88CF\u8FD4\u3059",brush:"\u6301\u3064",cloth:"\u6301\u3064"}[r],c=o?.wheel?"\u8ABF\u6574":"",h=s.length>1&&["AD","\u9078\u629E"];return e.carry&&(l=e.carry==="probe"?"\u6E2C\u5B9A":e.carry==="lead"?"\u63A5\u7D9A":"\u306F\u3081\u308B"),r.startsWith("screw")&&(c="\u7DE9\u3081\u308B\u30FB\u7DE0\u3081\u308B"),r.startsWith("doc")&&(l="\u8ABF\u3079\u308B"),r.startsWith("leg")&&(c="\u4F38\u7E2E"),r==="az"&&(c="\u65B9\u4F4D"),o?.wheel&&["tripod","radio"].includes(i)&&(l="\u6B21\u3078"),r.startsWith("sack")&&(l=i==="tie"?"\u7D50\u3076":t.state.partial.open[r.at(-1)]?e.picked?"\u5165\u308C\u308B":"\u54C1\u7269\u3078":"\u888B\u3092\u958B\u304F"),i==="trash"&&(c="\u54C1\u7269\u3092\u56DE\u3059"),i==="rack"&&(c="\u6BB5",h=["AD","\u9078\u629E"],l=r==="all"?"\u4E00\u62EC\u53D6\u5F97":t.state.spent.includes(r)?"":t.state.bag.includes(r)?"\u8FD4\u5374":"\u53D6\u5F97"),(r==="crate"||r==="rope")&&(l=e.lift?"\u7F6E\u304F":"\u6301\u3064",c=e.lift?"\u62BC\u3059\u30FB\u5F15\u304F":""),i==="desk"?qe(["AD","\u5199\u771F"],[a?"S":"W",a?"\u7E2E\u5C0F":"\u62E1\u5927"],a&&["arrows","\u4F4D\u7F6E"],["E",a?"\u56F2\u3080":"\u8ABF\u67FB"],Gf):r==="lens"?qe(["WASD","\u79FB\u52D5"],["E","\u9577\u62BC\u3057\u3067\u62ED\u304F"],["Q","\u7528\u5177\u30FB\u88CF\u8FD4\u3057"],Gf):qe(h,c&&["WS",c],l&&["E",l],e.carry?["Escape","\u53D6\u6D88"]:Gf),r==="lens"?fm(e.tool):r==="enlarge"?"\u7B2C "+(e.zoom+1)+" \u65E5":fm(r)}};function dm(n){let{state:t,root:e,job:i}=n,s=ar(t);N(e,6309684,0,0,-.62,10.8,6.14,.18);for(let a of[-3,-.55,1.85,3])N(e,9593153,0,a,-.14,10.88,.18,1.25);for(let a of[-5.33,5.33])N(e,8278584,a,0,0,.19,6.2,1.13);let r=ot(e,0,2.42,.59);Ze(r,"\u5FC5\u8981\u54C1\u3092\u307E\u3068\u3081\u3066\u501F\u308A\u308B",0,0,5.09,.63),n.action("all","\u5FC5\u8981\u54C1\u3092\u4E00\u62EC\u53D6\u5F97",r,5.2,.79,()=>i.take("all"));let o=hn[i.id].map((a,l)=>{let c=ot(e,(l%3-1)*3.42,l<3?.71:-1.72,0),h=vi(c,a,0,.25,.32,2.04),u=ot(c,0,-.76,.75);Ze(u,xi[a],0,0,2.86,.53),s.includes(a)&&N(u,Yi,-1.56,0,.56,.13,.52,.05);let f=n.action(a,"\u8CB8\u51FA\u30FB\u8FD4\u5374",c,3.22,2.25,()=>i.take(a));return{tool:h,tag:u,region:f,id:a}});return()=>{for(let{tool:l,region:c,tag:h,id:u}of o)l.visible=!t.bag.includes(u)&&!t.spent.includes(u),c.model=l.visible?l:h;let a=n.inputKeys.selected;n.help=a==="all"?"\u91D1\u306E\u5370\u306F\u4ECA\u65E5\u306E\u5FC5\u8981\u54C1\u3000\uFF0F\u3000\u4E0B\u306E\u68DA\u3067\u500B\u5225\u306B\u8CB8\u51FA\u30FB\u8FD4\u5374":xi[a]+"\u3000"+(t.spent.includes(a)?"\u4F7F\u7528\u6E08\u307F":t.bag.includes(a)?"\u643A\u884C\u4E2D":s.includes(a)?"\u4ECA\u65E5\u306E\u5FC5\u8981\u54C1":"\u8CB8\u51FA\u53EF")}}function pm(n,t){N(n,ci,0,0,-.39,11.43,5.81,.75),N(n,t,0,.03,0,11.17,5.62,.36);for(let e of[-1,1])for(let i of[-1,1])zn(n,5.32*e,2.53*i,.22,.114,Fs)}function mm(n){let{root:t,sound:e,state:i}=n,s=i.radio;pm(t,5264197),Ze(t,"\u6C96\u5408\u89B3\u6E2C\u90E8\u3000\u53D7\u4FE1\u6A5F\u3000NR-16",-2.73,2.24,4.49,.5);for(let g=0;g<14;g++)N(t,ci,-3.3,-.79+g*.189,.24,3,.091,.1);for(let g=0;g<3;g++)for(let x=0;x<5;x++)N(t,9080440,-4.61+x*.62,-.74+g*1.13,.28,.036,1,.02);let r=uo(t,1.98,1.62,.31,5.52,1.06),o=ot(t,-4.24,-1.84,.4);N(o,ci,0,0,0,.86,1.11,.32);let a=N(o,Os,0,0,.18,.67,.62,.18);Ze(t,"\u96FB\u6E90",-3,-1.82,1.12),n.action("power","\u96FB\u6E90\u3092\u5207\u308A\u66FF\u3048\u308B",o,.95,1.23,()=>{s.power=!s.power,e.fx("click")});let l=[["mhz","\u4E3B\u540C\u8ABF",0,153,159],["fine","\u5FAE\u8ABF\u6574",2,0,9],["trim","\u96D1\u97F3\u6291\u5236",4,0,5]],c=[];for(let[g,x,d,m,_]of l){let E=function(A){if(!s.power)return n.message("\u5DE6\u306E\u8D64\u3044\u30B9\u30A4\u30C3\u30C1\u3067\u96FB\u6E90\u3092\u5165\u308C\u308B");s[g]=kt(s[g]+A,m,_),e.fx("click")},v=Ga(t,d,-.32,.4,.7);c.push(v),Ze(t,x,d,-1.53,1.68,.41);let M=0;n.action(g,"\u4E0A\u4E0B\u306B\u30C9\u30E9\u30C3\u30B0\u30FB\u30DB\u30A4\u30FC\u30EB\u3067\u8ABF\u6574",v,1.79,1.63,{down:()=>M=0,drag:(A,y,b,L)=>{M+=L+b,Math.abs(M)>.31&&(E(Math.sign(M)),M=0)},wheel:A=>E(-A)})}let h=ot(t,2,-2.25,.36);N(h,ci,0,0,0,3.51,.55,.31),ce(h,"\u901A\u3000\u4FE1",0,0,.17,3.28,.43,"#734537");let u=()=>s.power&&s.mhz===156&&s.fine===8&&s.trim===3,f=Dt(t,"!#90ffab",4.74,-2.25,.33,.14,.14,.12);n.action("tx","\u901A\u4FE1\u30DC\u30BF\u30F3",h,3.51,.7,()=>{if(e.fx("radio"),!s.power)return n.message("\u96FB\u6E90\u304C\u5165\u3063\u3066\u3044\u306A\u3044");if(u()){n.done("\u89B3\u6E2C\u90E8\u3000\uFF0F\u3000\u56DE\u7DDA\u63A5\u7D9A");return}if(s.mhz===155&&s.fine===4)return n.message(i.day<3?"\u2026\u2026\u56DB\u79D2\u304A\u304D\u306E\u77ED\u3044\u4FE1\u53F7\u3060\u3002":"\u53D7\u4FE1\u8A18\u9332\u300C\u50D5\u3082\u3001\u5BFE\u5FDC\u6E08\u307F\u306B\u3059\u308B\u3093\u3067\u3059\u304B\u300D\u2026\u2026\u4ECA\u306E\u306F\u3001\u50D5\u306E\u58F0\u3060\u3002",5);n.message("\u96D1\u97F3\u3067\u805E\u304D\u53D6\u308C\u306A\u3044\u3002\u53D7\u4FE1\u5F37\u5EA6\u3092\u4E0A\u3052\u3088\u3046")}),n.job.key==="static"&&!n.data.lost&&(s.mhz=155,s.fine=4,s.trim=1,n.data.lost=!0);let p=0;return g=>{let x=Math.min(1,Math.abs(s.mhz-156)*.46+Math.abs(s.fine-8)*.13+Math.abs(s.trim-3)*.16);a.position.y=s.power?.18:-.18,f.visible=u(),l.forEach(([d,m,_,v,M],E)=>c[E].rotation.z=2.14-4.28*(s[d]-v)/(M-v)),r(s.power?s.mhz+"."+s.fine+" MHz  "+Math.round((1-x)*100)+"%":"OFF"),s.power&&(p-=g)<=0&&!n.end&&(p=.17,x&&e.play(2300,570,.33,x*.175,"noise","env"),s.mhz===155&&s.fine===4?e.play(635,580,.115,.08,"triangle","env"):u()&&e.play(412,423,.26,.015,"sine","env")),n.help=s.power?u()?"\u53D7\u4FE1\u826F\u597D\u3002\u901A\u4FE1\u30DC\u30BF\u30F3\u3067\u547C\u3073\u51FA\u3059":"\u6307\u5B9A\u5C40 156.8 MHz\u3000\uFF0F\u3000\u96D1\u97F3\u6291\u5236\u3092\u56DE\u3057\u3066\u53D7\u4FE1\u5F37\u5EA6\u3092\u6700\u5927\u306B\u3059\u308B":"\u96FB\u6E90\u3092\u5165\u308C\u3001\u5C40\u306E\u5468\u6CE2\u6570\u306B\u540C\u8ABF\u3059\u308B"}}function Hf(n){let{root:t,data:e,sound:i,job:s,state:r}=n,o=s.work==="repair";pm(t,4085075),Ze(t,"DG\u201341\u3000\u4E3B\u767A\u96FB\u6A5F",-3.94,2.15,2.52,.44);let a=ot(t,-4.27,1,.3);N(a,ci,0,0,0,.87,1.54,.16);let l=N(a,Os,0,0,.23,.72,.64,.35);ce(a,"\u5165",.8,.43,.18,.45,.4),ce(a,"\u5207",.8,-.43,.18,.45,.4);let c=ot(t,.35,.08,.27);N(c,ci,0,0,0,5.42,4.29,.21);let h=vi(t,"tester",4.14,-.32,.42,3.12),u=uo(t,4.14,.19,.94,1.16,.55),f=ot(t,3.26,-1.54,.95);at(f,Os,0,-.23,0,.113,.77),at(f,Fs,0,.31,0,.039,.37),Ze(t,"\u691C\u67FB\u68D2",3.45,-2.17,1.51);let p=-1;function g(){e.carry==="probe"?f.position.x=.35+(Number(n.inputKeys.selected.at(-1))-1)*1.54:n.held||(f.position.x=3.26)}let x=()=>{if(o&&!e.open)return n.message("\u30AB\u30D0\u30FC\u306E\u4E0B\u306B\u7AEF\u5B50\u304C\u3042\u308B");if(p<0)return n.message("\u8D64\u3044\u691C\u67FB\u68D2\u306E\u5148\u3092\u4E38\u3044\u7AEF\u5B50\u3078");e.measured=p,i.fx("click"),o&&p===1&&!e.fitted?(e.found=!0,n.message("\uFF22\u3060\u3051\u5C0E\u901A\u304C\u306A\u3044\u3002\u9ED2\u304F\u713C\u3051\u3066\u3044\u308B\u3002")):!o&&p===(r.day===1?1:2)?n.done(r.day===1?"\u5BBF\u820E\u56DE\u8DEF\u3000100 V \uFF0F \u6B63\u5E38":"\u5730\u4E0B\u56DE\u7DDA\u3000\u2212240 V \uFF0F \u9006\u6D41"):o?n.message("\u3053\u306E\u56DE\u8DEF\u306B\u306F\u5C0E\u901A\u304C\u3042\u308B"):n.message("\u5225\u306E\u56DE\u8DEF\u306E\u7AEF\u5B50\u3082\u8ABF\u3079\u3088\u3046")};n.action("probe","\u8D64\u3044\u691C\u67FB\u68D2\u3092\u7AEF\u5B50\u307E\u3067\u30C9\u30E9\u30C3\u30B0",f,.85,1.24,{drag:(y,b)=>{f.position.set(y,b-.42,1.37),p=Math.round((y-.35)/1.54)+1,(p<0||p>2||Math.abs(b+1.12)>.56||Math.abs(y-.35-(p-1)*1.54)>.52)&&(p=-1)},up:()=>{x(),f.position.set(3.26,-1.54,.95),p=-1}});let d;for(let y=0;y<3;y++){let b=(y-1)*1.54;N(c,ur,b,.28,.165,1.18,3.4,.096);for(let C of[-.48,.79])N(c,Yi,b,C,.33,.67,.27,.33);Ze(c,["\uFF21\u3000\u706F","\uFF22\u3000\u5BBF","\uFF23\u3000\u4E0B"][y],b,1.46,1.25,.43);let L=zn(c,b,-1.2,.36,.254,Fs);n.action("slot"+y,"\u7AEF\u5B50",L,.55,.55,{keyboardOnly:!0}),y===1&&o?(d=vi(c,"fuse",b,.15,.48,2.12),N(d,2695451,0,.02,.12,.21,.18,.06),n.action("burnt","\u9ED2\u3044\u30D2\u30E5\u30FC\u30BA\u3092\u3064\u307E\u3093\u3067\u5F15\u304D\u51FA\u3059",d,.88,1.5,{drag:(C,D)=>{e.found&&!e.removed&&(d.position.x=C-.35,d.position.y=D-.08)},up:()=>{if(!e.found)return n.message("\u5148\u306B\u30C6\u30B9\u30BF\u30FC\u3067\u5C0E\u901A\u3092\u8ABF\u3079\u308B");n.distance>.82?(e.removed=!0,i.fx("click")):(d.position.set(0,.15,.48),n.message("\u5916\u5074\u307E\u3067\u5F15\u304D\u629C\u304F"))}})):vi(c,"fuse",b,.15,.48,2.12)}if(!o)return a.visible=!1,()=>{g(),u(e.measured===void 0?"V \u2014":["200","100","\u2212240"][e.measured]),n.help="\u691C\u67FB\u68D2\u3092"+(r.day===1?"\u5BBF\u820E\uFF08\u5BBF\uFF09":"\u5730\u4E0B\uFF08\u4E0B\uFF09")+"\u306E\u4E38\u3044\u7AEF\u5B50\u306B\u5F53\u3066\u308B"};let m=ot(t,.35,.08,1.02);N(m,9321519,0,0,0,5.55,4.47,.24);for(let y=0;y<6;y++)N(m,ci,0,-1.2+y*.178,.15,2.52,.067,.06);Ze(m,"\u96FB\u6E90\u3092\u5207\u3063\u3066\u304B\u3089\u958B\u653E",0,.73,3.81,.55);let _=[];e.bolts??=[0,0,0,0];let v=vi(t,"driver",-4.18,-1.25,1.35,1.95);v.rotation.z=Math.PI;let M=vi(t,"fuse",-2.99,-1.45,.54,1.85);n.action("spare","\u4E88\u5099\u3092\uFF22\u306E\u53D7\u3051\u91D1\u5177\u3078\u30C9\u30E9\u30C3\u30B0",M,.75,1.32,{drag:(y,b)=>{e.removed&&M.position.set(y,b,1.24)},up:(y,b)=>{e.removed&&Math.abs(y-.35)<.57&&Math.abs(b-.23)<.83?(e.fitted=!0,i.fx("click")):(M.position.set(-2.99,-1.45,.54),n.message("\u53E4\u3044\u90E8\u54C1\u3092\u629C\u3044\u3066\u540C\u3058\u4F4D\u7F6E\u3078"))}}),n.action("lever","\u4E3B\u96FB\u6E90\u3092\u4E0A\u4E0B\u306B\u64CD\u4F5C",a,1.12,1.73,()=>{e.off?e.closed?(e.started=!0,i.fx("switch"),i.play(42,115,1.72,.24,"triangle"),n.done("\u4E3B\u96FB\u6E90\u5FA9\u5E30\u3000\uFF0F\u3000\u5B9A\u683C\u904B\u8EE2",1.4)):n.message("\u4EA4\u63DB\u3057\u3066\u30AB\u30D0\u30FC\u3092\u9589\u3058\u308B\u307E\u3067\u901A\u96FB\u3067\u304D\u306A\u3044"):(e.off=!0,i.fx("switch"))});let E=[];for(let y=0;y<4;y++)E.push(Dt(t,"!#75b0bd",-.81+y*.73,1,.93,.045,.124,.045));let A=ot(t,.35,2.44,.44);Ze(A,"\u30AB\u30D0\u30FC\u3092\u9589\u3058\u308B",0,0,3.64,.47),n.action("cover","\u30AB\u30D0\u30FC\u3092\u623B\u3059",A,3.74,.53,()=>{e.closed=!0,e.open=!1,i.fx("metal")}),n.action("panel","\u30AB\u30D0\u30FC\u3092\u5916\u3059",m,5.4,4.35,()=>{e.bolts.every(y=>y===1)&&!e.closed&&(e.open=!0,e.wet=n.elapsed,i.fx("metal"),n.message("\u2026\u2026\u5185\u5074\u304B\u3089\u6D77\u6C34\u304C\u6EF4\u3063\u3066\u3044\u308B\u3002",2.6))});for(let y=0;y<4;y++){let L=function(C){if(!e.off)return n.message("\u307E\u305A\u5DE6\u306E\u4E3B\u96FB\u6E90\u3092\u5207\u308B");e.closed||(e.bolts[y]=kt(e.bolts[y]+C,0,1),i.fx("click"))},b=zn(m,(y%2?1:-1)*2.29,(y<2?1:-1)*1.77,.26,.214,Fs);_.push(b),n.action("screw"+y,"\u53CD\u6642\u8A08\u56DE\u308A\u306B\u56DE\u3059\u30FB\u30DB\u30A4\u30FC\u30EB\u4E0A",b,.85,.8,{wheel:C=>L(-C*.5),drag:(C,D,z,q)=>{let R=C-b.position.x-.35,I=D-b.position.y-.08;L((R*q-I*z)/Math.max(.06,R*R+I*I)/5)}})}return()=>{for(let y=0;y<4;y++){_[y].rotation.z=e.bolts[y]*5,_[y].visible=e.closed||e.bolts[y]<1;let b=n.inputKeys.keyboard?n.inputKeys.region():n.hit(n.mx,n.my),[L,C]=n.inputKeys.keyboard&&b?n.center(b)||[0,0]:[n.mx,n.my];b?.id==="screw"+y&&e.off&&!e.closed?v.position.set(L+.72,C+.55,1.69):b?.id.startsWith("screw")||v.position.set(-4.18,-1.25,1.35)}E.forEach((y,b)=>{y.visible=!!e.open&&n.elapsed-e.wet<3.3,y.position.y=1.6-((n.elapsed+b*.27)%1)**2*3.77}),l.position.y=e.off&&!e.started?-.41:.41,m.visible=!e.open,A.visible=!!(e.fitted&&e.open),c.visible=!!e.open,d.visible=!e.removed,M.visible=!e.closed,g(),e.carry==="spare"?M.position.set(.35+(Number(n.inputKeys.selected.at(-1))-1)*1.54,.24,1.2):e.fitted?M.position.set(.35,.23,.72):n.held||M.position.set(-2.99,-1.45,.54),u(e.measured===void 0?"\u03A9 \u2014":e.measured===1&&!e.fitted?"OL":"0.3"),n.help=e.off?e.closed?"\u4E3B\u96FB\u6E90\u3092\u5165\u308C\u308B":e.open?e.found?e.removed?e.fitted?"\u30AB\u30D0\u30FC\u3092\u9589\u3058\u3066\u518D\u8D77\u52D5":"\u5DE6\u306E\u4E88\u5099\u3092\u7A7A\u3044\u305F\u91D1\u5177\u306B\u5DEE\u3057\u8FBC\u3080":"\u713C\u3051\u305F\u90E8\u54C1\u3092\u5F15\u304D\u629C\u304F":"\u691C\u67FB\u68D2\u3092\u5404\u7AEF\u5B50\u3078\u3002OL \u306F\u65AD\u7DDA":e.bolts.every(y=>y===1)?"\u30AB\u30D0\u30FC\u3092\u5916\u3059":"\u56DB\u9685\u306E\u30CD\u30B8\u3092\u53CD\u6642\u8A08\u56DE\u308A\u306B\u7DE9\u3081\u308B":"\u4E3B\u96FB\u6E90\u3092\u5207\u308B"}}var wM=["\u30D7\u30E9","\u91D1\u5C5E","\u30AC\u30E9\u30B9"],Wf=[4487019,4349308,9791299];function Xf(n){let{root:t,data:e,job:i,sound:s}=n,r=i.work==="tie",o=[],a=[],l={can:1,bottle:0,bag:0,glass:2,seal:1}[i.id],c=n.state.partial.open??=[!1,!1,!1];e.tied??=[!1,!1,!1];for(let f=0;f<3;f++){let p=(f-1)*3.64,g=ot(t,p,-1.88,0);Dt(g,Wf[f],0,0,0,1.46,1.12,.94,1);let x=ot(g,0,.69,.36);Dt(x,ci,0,0,.25,1.28,.37,.52);for(let m of[-1,1])N(x,Wf[f],m*1.18,.08,.49,.19,.51,.19).rotation.z=-m*.38;Ze(g,wM[f],0,-.19,1.7,.57,1.03);let d=ot(g,0,.97,.54);for(let m of[-1,1])Dt(d,Wf[f],m*.19,.1,0,.36,.17,.13,0).rotation.z=m*.54;N(d,fo,0,-.06,0,.19,.22,.13),a.push(x),o.push(d),n.action("sack"+f,r?"\u888B\u306E\u53E3\u3092\u6A2A\u306B\u7D5E\u3063\u3066\u7D50\u3076":"\u53E3\u3092\u6A2A\u306B\u5F15\u3044\u3066\u958B\u304F",x,2.86,1.15,{drag:(m,_)=>{Math.abs(m-n.sx)>.63&&(r?e.tied[f]=!0:c[f]=!0,e.sound||(e.sound=!0,s.fx("fold")))},down:()=>e.sound=!1,up:()=>{r&&e.tied.every(Boolean)&&n.done("\u4E09\u3064\u306E\u888B\u3092\u56DE\u53CE\u7BB1\u3078")}})}if(r)return vi(t,"gloves",0,1.4,.22,3.5),()=>{n.help="\u305D\u308C\u305E\u308C\u306E\u888B\u306E\u53E3\u3092\u6A2A\u306B\u7D5E\u308A\u3001\u7D50\u3076",o.forEach((f,p)=>{f.visible=e.tied[p],a[p].scale.x=f.visible?.22:1})};let h=yh(t,i.id);h.scale.setScalar(3.18),h.position.set(0,1.37,1.3);let u=vi(t,"gloves",-2.61,1.35,1,1.69);return e.yaw??=0,n.action("debris","\u30C9\u30E9\u30C3\u30B0\u3067\u62FE\u3046\u3000\uFF0F\u3000\u30DB\u30A4\u30FC\u30EB\u3067\u56DE\u8EE2",h,2.72,2.65,{wheel:f=>{e.yaw+=f*.52},drag:(f,p,g,x,d)=>{d===2?(e.yaw+=g,h.rotation.x-=x):h.position.set(f,p,1.38)},up:(f,p,g)=>{if(g===2)return;let x=1+Math.round(f/3.64);p<-.57&&p>-3.37&&x>=0&&x<=2&&(x!==l?n.message(i.id==="seal"?"\u7DD1\u9752\u3060\u3002\u91D1\u5C5E\u306E\u672D\u3089\u3057\u3044\u3002":"\u6750\u8CEA\u304C\u9055\u3046\u3002\u56DE\u3057\u3066\u78BA\u304B\u3081\u3088\u3046"):c[x]?(e.put=!0,s.fx("fold"),n.done(i.id==="seal"?"\u300C008\u300D\u2026\u2026\u81EA\u5206\u306E\u8077\u54E1\u756A\u53F7\u3060\u3002":"\u5206\u5225\u3057\u3066\u888B\u306B\u5165\u308C\u305F",i.id==="seal"?2.8:.82)):n.message("\u5148\u306B\u888B\u306E\u53E3\u3092\u6A2A\u306B\u5F15\u3044\u3066\u5E83\u3052\u3088\u3046")),h.position.set(0,1.37,1.3)}}),()=>{h.visible=!e.put,!n.held&&e.picked&&h.position.set(0,1.55,1.38),u.position.x=e.picked?-1.37:-2.61,h.rotation.y=e.yaw,u.rotation.z=.25,a.forEach((f,p)=>{f.scale.x=c[p]?1:.39,f.scale.y=c[p]?1:.37,o[p].visible=!1}),n.help=e.put?"\u56DE\u53CE\u6E08\u307F":"\u6750\u8CEA\u3092\u78BA\u8A8D\u3057\u3001\u888B\u306E\u53E3\u3092\u5E83\u3052\u3066\u5206\u5225\u3059\u308B"}}function gm(n){let{root:t,data:e,sound:i,state:s}=n;e.face??=0,e.tool??="brush";let r=ot(t,-.82,0,0);for(let[m,_,v]of[[3.22,0,6045997],[3.08,.18,Yi],[2.91,.31,ur],[2.78,.38,3430752]])at(r,v,0,0,_,m,.28,m,24).rotation.x=Math.PI/2;for(let m=0;m<8;m++)zn(r,Math.cos(m*.785)*3.07,Math.sin(m*.785)*3.07,.4,.091,ci);let o=96;e.grids||(e.grids=[0,1].map(m=>{let _=Array(o*o).fill("0");for(let v=0;v<(s.day===4?18:27);v++){let M=v*2.4+m,E=48+Math.cos(M)*(7+v*13%34),A=48+Math.sin(M)*(7+v*13%34);for(let y=0;y<_.length;y++){let b=y%o,L=Math.floor(y/o);(b-E)**2+(L-A)**2<(v%2?14:30+10*Math.sin(b*L))&&(b-48)**2+(L-48)**2<45**2&&(_[y]=v%2?"2":"1")}}return _.join("")}));let a=rn(o,o,()=>{}),l=a.image.getContext("2d"),c=Se(r,new ti(5.63,5.63),new Ge({map:a,transparent:!0,depthWrite:!1}),0,0,.58),h=[];for(let[m,_,v]of[["brush","\u30D6\u30E9\u30B7\u3000\u5869",1.95],["cloth","\u96D1\u5DFE\u3000\u6C34\u6EF4",.15]]){let M=vi(t,m,4.42,v,.7,1.98);h.push(M),Ze(t,_,4.42,v-.58,2.34,.42);let E=n.action(m,"\u6E05\u6383\u7528\u5177\u3092\u6301\u3064",[4.42,v-.2],2.58,1.53,()=>{e.tool=m,i.fx("page")});E.model=M}let u=Ga(t,4.42,-1.85,.3,.58);Ze(t,"\u88CF\u8FD4\u3059",4.42,-2.78,1.82,.43);let f=0,p=0,g=-1,x=!0;n.action("turn","\u30EC\u30F3\u30BA\u3092\u88CF\u8FD4\u3059",u,1.6,1.58,()=>{e.face=1-e.face,f=.49,x=!0,i.fx("metal")});function d(m,_){if(f>0)return;let v=e.grids[e.face].split(""),M=Math.round((m+.82)/5.63*o+48),E=Math.round(48-_/5.63*o),A=e.tool==="brush"?"1":"2";for(let L=-9;L<=9;L++)for(let C=-9;C<=9;C++){let D=(E+C)*o+M+L;M+L>=0&&M+L<o&&v[D]===A&&L*L+C*C<=81&&(v[D]="0")}n.elapsed-g>.13&&(g=n.elapsed,i.fx("wipe"));let y=v.join(""),b=y.split(A).length-1;e.grids[e.face]=b<=10?y.replaceAll(A,"0"):y,x=!0,s.day===4&&!e.seen&&e.face===1&&(e.seen=!0,p=.72),e.grids.every(L=>!/[12]/.test(L))&&n.done("\u5149\u306E\u8F2A\u90ED\u304C\u623B\u3063\u305F")}return n.action("lens","\u5DE6\u30DC\u30BF\u30F3\u3092\u62BC\u3057\u3066\u62ED\u304F",r,5.8,5.8,{down:d,drag:(m,_,v,M)=>{let E=Math.ceil(Math.hypot(v,M)/.24);for(let A=1;A<=E;A++)d(m-v+A*v/E,_-M+A*M/E)}}),m=>{if(f=Math.max(0,f-m),r.scale.x=Math.max(.03,Math.abs(Math.cos(f*6.41))),p>0&&(x=!0,p-=m),x){x=!1,l.clearRect(0,0,o,o),p>0&&(l.fillStyle="#061418d4",l.beginPath(),l.ellipse(55,36,6,9,0,0,7),l.fill(),l.fillRect(45,45,20,29));for(let M=0;M<96;M+=4)l.strokeStyle="#7cc5bf51",l.beginPath(),l.arc(48,48,M/2,0,7),l.stroke();let v=e.grids[e.face];for(let M=0;M<v.length;M++)v[M]!=="0"&&(l.fillStyle=v[M]==="1"?M%3?"#ecdfc1":"#cbb395":M%7?"#66b7df":"#cff6ff",l.fillRect(M%o,Math.floor(M/o),1,1));a.needsUpdate=!0}h.forEach((v,M)=>{let E=M===0==(e.tool==="brush"),A=E&&(n.held?.id==="lens"||n.inputKeys.keyboard&&n.inputKeys.selected==="lens"),[y,b]=n.inputKeys.keyboard?e.cursor:[n.mx,n.my];v.position.set(A?y+.32:4.42,A?b+.29:1.95-1.8*M,A?1.55:.7),v.rotation.z=E?.21:0});let _=v=>/[12]/.test(e.grids[v])?"\u672A\u6E05\u6383":"\u6E08";n.help=(e.face?"\u88CF\u9762":"\u8868\u9762")+"\u3000\uFF0F\u3000"+(e.tool==="brush"?"\u30D6\u30E9\u30B7\u3067\u767D\u3044\u5869\u3092\u843D\u3068\u3059":"\u96D1\u5DFE\u3067\u9752\u3044\u6C34\u6EF4\u3092\u62ED\u3046")+"\u3000\u3000\u8868 "+_(0)+" \u30FB \u88CF "+_(1)}}function xm(n){let{data:t,root:e,sound:i}=n,s=ot(e),r=ot(e),o=ot(r,0,.68,.18),a=ot(e,0,.12,1.32);N(e,5256997,0,0,-1.52,11.5,5.88,.41);for(let u=-4;u<=4;u++)N(e,8740932,u*1.24,0,-1.28,1.19,5.66,.16);function l(u,f,p,g,x,d){N(u,7684905,f,p,g,x,d,.64);for(let m of[-1,1]){N(u,10909772,f+m*x*.41,p,g+.35,.23,d+.04,.12),N(u,10054718,f,p+m*d*.41,g+.36,x+.04,.22,.12);for(let _ of[-1,1])zn(u,f+m*x*.41,p+_*d*.41,g+.44,.075,ci)}}l(s,0,0,1.72,4.78,4.55),Ze(s,"\u89B3\u6E2C\u6A5F\u6750\u3000\uFF0F\u3000\u53D6\u6271\u6CE8\u610F",0,0,3.35,.58,2.34),s.position.x=t.moved?-3.71:0,N(r,ci,0,0,-.82,3.97,3.64,.7),l(o,0,-.63,-.56,3.88,3.47),Ze(o,"\u4F50\u3000\u4F2F",0,-.68,1.46,.52,.01);for(let u=0;u<8;u++)Se(a,new Vi(1.15-u*.094,.082,5,16),12358752,0,0,u*.04);let c=ot(e,.22,-.28,.36);Se(c,new Vi(.22,.066,5,12),Yi,0,0,0),N(c,Yi,.59,0,0,.81,.113,.105),N(c,Yi,.91,-.085,0,.17,.24,.1);let h=[];for(let[u,f]of["\u624B\u7D19","\u624B\u5E33","\u5199\u771F"].entries()){let p=ot(e,(u-1)*1.16,0,.05);N(p,u===1?7751224:fo,0,0,0,1.07,1.57,.13),u===2&&(N(p,8361364,0,.24,.09,.93,.84,.056),N(p,3496035,0,.046,.13,.93,.47,.067)),ce(p,f,0,-.42,.15,.81,.34),h.push(p),n.action("doc"+u,"\u624B\u306B\u53D6\u3063\u3066\u8ABF\u3079\u308B",p,1.11,1.78,()=>{t["read"+u]=!0,i.fx("page"),n.message(["\u300C\u6BCD\u3055\u3093\u3078\u3002\u65E5\u66DC\u306E\u8239\u3067\u5E30\u308B\u3002\u99C5\u3067\u5F85\u3063\u3066\u3066\u300D","\u88CF\u8868\u7D19\u306B\u4E03\u65E5\u9593\u306E\u8A18\u9332\u304C\u6B8B\u3063\u3066\u3044\u308B\u3002","\u65E5\u4ED8\u304C\u9055\u3046\u306E\u306B\u3001\u540C\u3058\u6D77\u304C\u5199\u3063\u3066\u3044\u308B\u3002"][u],2.6),t.read0&&t.read1&&t.read2&&n.done("\u624B\u7D19\u3068\u5199\u771F\u3092\u53D6\u308A\u51FA\u3057\u305F\u3002\u624B\u5E33\u3092\u958B\u3053\u3046\u3002",1.7)})}return n.action("lid","\u4E0A\u3078\u5F15\u3044\u3066\u84CB\u3092\u958B\u3051\u308B",o,4,4.5,{drag:(u,f)=>{if(!t.key)return n.message("\u7E04\u306E\u4E0B\u306B\u4F55\u304B\u3042\u308B");f-n.sy>.84&&(t.open=!0,i.fx("wood"))}}),n.action("key","\u5C0F\u3055\u306A\u9375\u3092\u62FE\u3046",c,2.15,.82,()=>{t.key=!0,i.fx("click")}),n.action("rope","\u90AA\u9B54\u306A\u7E04\u3092\u53F3\u3078\u79FB\u3059",a,2.55,2.55,{drag:(u,f)=>{a.position.x=kt(u,0,4),u>2.3&&(t.rope=!0)},up:()=>{a.position.x=t.rope?4:0,i.fx("wipe")}}),n.action("crate","\u6728\u7BB1\u3092\u5DE6\u3078\u5F15\u304F",s,4.84,4.6,{drag:(u,f,p)=>{s.position.x=kt(s.position.x+p,-4,0),s.position.x<-2.98&&(t.moved=!0)},up:()=>{s.position.x=t.moved?-3.71:0,i.fx("wood")}}),()=>{if(t.lift&&!n.held){let u=t.moved?a:s;u.position.x=(t.moved?1:-1)*t.offset}s.position.y=t.lift&&!t.moved?.24:0,a.position.y=t.lift&&t.moved?.42:.12,a.visible=!!t.moved&&!t.rope,c.visible=!!t.rope&&!t.key,o.visible=!t.open,h.forEach((u,f)=>{u.visible=!!t.open,u.position.y=t["read"+f]?-1.69:0,u.rotation.z=t["read"+f]?.22:0}),n.help=t.moved?t.rope?t.key?t.open?"\u4E2D\u306E\u4E09\u70B9\u3092\u624B\u306B\u53D6\u308B":"\u84CB\u3092\u4E0A\u306B\u5F15\u3044\u3066\u958B\u3051\u308B":"\u843D\u3061\u3066\u3044\u308B\u9375\u3092\u62FE\u3046":"\u7E04\u3092\u53F3\u3078\u5916\u3059":"\u6728\u7BB1\u3092\u5DE6\u306B\u305A\u3089\u3057\u5965\u3092\u8ABF\u3079\u308B"}}function _m(n){let{data:t,job:e,root:i,sound:s,state:r}=n,o=An.indexOf(e.key),a=[90,270,0][o],l=[[43,0],[-43,0],[0,-44]][o],c=[0,1,2].map(R=>Pe(l[0]+1.32*Math.sin(R*2.094),l[1]+1.32*Math.cos(R*2.094))),h=c.map(R=>Math.round((Math.max(...c)-R)*6)+1),u=An.some(R=>Kt(r,R));t.legs??=h.map((R,I)=>u&&I===0?R:0),t.az??=[40,320,30][o];let f=[],p=[],g=ot(i,-1.4,1.35,.22);N(g,Yi,0,0,0,3.83,1.71,.64),N(g,ci,0,0,.36,3.62,1.49,.15);let x=ot(g,-.91,.03,.51);N(x,12509337,0,0,0,1.53,.53,.08);for(let R of[-.19,.19])N(x,ci,R,0,.06,.031,.54,.02);let d=Dt(x,16644561,0,0,.12,.128,.162,.11),m=Ga(g,.91,0,.58,.57),_=uo(i,4.42,1.94,.71,2.92,.91),v=at(g,ur,0,1,0,.43,.36),M=N(g,Os,0,1.26,0,.16,.15,.78),E=ot(i,-1.4,-.24,1);vi(E,"kit",0,0,0,4.14),Ze(E,"\u8A2D\u7F6E\u4F4D\u7F6E",0,-1.44,2.74,.48),n.action("place","\u30B1\u30FC\u30B9\u3092\u5730\u9762\u3078\u4E0B\u308D\u3059",E,4,3,{drag:(R,I)=>{n.sy-I>.76&&(t.placed=!0,s.fx("metal"))}});let A=()=>h.every((R,I)=>R===t.legs[I]);for(let R=0;R<3;R++){let rt=function(Ct){t.spread&&(t.legs[R]=kt(t.legs[R]+Ct,0,10),s.fx("click"))},I=-1.4+(R-1)*2.25,H=ot(i,I,-2.16+h[R]*.18,.23);N(H,6116423,0,-.35,-.29,2.19,.43,.31);let G=at(i,Fs,I,0,0,.115,1),it=at(i,ci,I,0,0,.083,1),W=zn(i,I,-.5,.54,.22,Yi),tt=uo(i,I,-2.78,.54,1.67,.52);f.push({x:I,foot:H,upper:G,lower:it,bolt:W,display:tt}),n.action("leg"+R,"\u30DB\u30A4\u30FC\u30EB\u4E0A\u3067\u4F38\u3070\u3059\u30FB\u4E0B\u3067\u7E2E\u3081\u308B",W,.95,1.03,{wheel:Ct=>rt(-Ct)})}let y=ot(i,-1.4,-.28,1.07);Ze(y,"\u811A\u3092\u958B\u304F\u3000\u2194",0,0,3,.62),n.action("spread","\u6A2A\u306B\u5F15\u3044\u3066\u4E09\u811A\u3092\u5E83\u3052\u308B",y,3.2,.99,{drag:R=>{Math.abs(R-n.sx)>1&&(t.spread=!0,s.fx("click"))}}),n.action("az","\u30DB\u30A4\u30FC\u30EB\u3067\u30BB\u30F3\u30B5\u30FC\u3092\u56DE\u3059",m,1.36,1.36,{wheel:R=>{t.az=(t.az-10*R+360)%360,s.fx("click")}});let b=ot(i,3.42,-1.66,.78);at(b,Yi,0,.29,0,.113,.34),at(b,ur,0,-.03,0,.204,.49);let L=at(i,ci,0,0,.42,.049,1),C=[];for(let R=0;R<3;R++){let I=3.3+R*1.14,H=zn(i,I,.47,.66,.284,[Os,ur,Yi][R]);n.action("port"+R,"\u7AEF\u5B50",H,.6,.6,{keyboardOnly:!0}),Ze(i,["\u8D64","\u7DD1","\u9EC4"][R],I,-.16,.82,.4),C.push(I)}let D=zn(i,5.53,-1.62,.72,.44,Os);Ze(i,"\u96FB\u6E90",5.53,-2.41,1.39,.46),n.action("lead","\u7DD1\u306E\u30D7\u30E9\u30B0\u3092\u540C\u3058\u8272\u306E\u7AEF\u5B50\u3078",b,.88,1.13,{drag:(R,I)=>{b.position.set(R,I,1)},up:(R,I)=>{t.cable=Math.abs(R-C[1])<.45&&Math.abs(I-.47)<.46,t.cable?(s.fx("click"),b.position.set(C[1],.47,1)):(n.message("\u7DD1\u306E\u7AEF\u5B50\u306B\u63A5\u7D9A\u3059\u308B"),b.position.set(3.42,-1.66,.78))}});let z=()=>t.spread&&A()&&t.az===a&&t.cable;n.action("boot","\u96FB\u6E90\u3092\u5165\u308C\u3066\u6CE2\u9AD8\u3092\u8AAD\u3080",D,1,1,()=>{if(!z())return n.message("\u6C34\u5E73\u30FB\u6307\u5B9A\u65B9\u4F4D\u30FB\u7DD1\u306E\u30B1\u30FC\u30D6\u30EB\u3092\u78BA\u8A8D");t.boot=!0,D.rotation.z=1.57,s.fx("radio"),n.done(o===2?"\u53D7\u4FE1\u3000\uFF0F\u3000\u9707\u6E90\u306F\u5CF6\u306E\u771F\u4E0B\u2026\u2026\uFF1F":"\u53D7\u4FE1\u3000\uFF0F\u3000\u6E2C\u5B9A\u30C7\u30FC\u30BF\u3092\u4FDD\u5B58",1.84)});let q=vi(i,"wrench",-5.38,-.36,1.03,1.73);return()=>{let R=t.legs.map((it,W)=>it-h[W]);E.visible=!t.placed,g.visible=!!t.placed,y.visible=t.placed&&!t.spread,f.forEach(({x:it,foot:W,upper:tt,lower:rt,bolt:Ct,display:Xt},T)=>{let k=t.spread?it:-1.4+(T-1)*.32,V=-2.16+h[T]*.18-R[T]*.155;tt.visible=rt.visible=!!t.placed,Ct.visible=!!t.spread;let Z=(ht,Ot,Bt,Ut,Yt)=>{ht.position.x=(Ot+Ut)/2,ht.position.y=(Bt+Yt)/2,ht.scale.y=Math.hypot(Ut-Ot,Yt-Bt),ht.rotation.z=-Math.atan2(Ut-Ot,Yt-Bt)},J=(k-1.4)*.5;Z(tt,-1.4,.68,J,-.38),Z(rt,J,-.38,k,V),Ct.position.x=J,Ct.rotation.z=t.legs[T]*.52,Xt(t.spread?R[T]===0?"\u6C34\u5E73":R[T]<0?"\u77ED "+-R[T]:"\u9577 "+R[T]:"\u2014")});let I=n.inputKeys.keyboard?n.inputKeys.region():n.hit(n.mx,n.my);q.visible=!!t.spread,q.position.x=I?.id.startsWith("leg")?I.node.position.x-.31:-5.38,d.position.x=kt((R[2]-R[0])*.17,-.6,.6),d.position.y=kt((R[1]-(R[0]+R[2])/2)*.09,-.15,.15),g.rotation.z=(R[2]-R[0])*.048,m.rotation.z=-t.az*Math.PI/180,M.rotation.y=m.rotation.z,t.carry==="lead"?b.position.set(C[Number(n.inputKeys.selected.at(-1))],-.12,1):n.held||b.position.set(...t.cable?[C[1],.47,1]:[3.42,-1.66,.78]);let H=b.position.x-2.56,G=b.position.y+2.43;L.scale.y=Math.hypot(H,G),L.position.set(2.56+H/2,-2.43+G/2,.64),L.rotation.z=-Math.atan2(H,G),_(t.boot?["1.24 m","0.61 m","\u2212134 m"][o]:t.az+"\xB0 / "+a+"\xB0"),n.help=t.placed?t.spread?A()?t.az!==a?"\u53F3\u306E\u30C0\u30A4\u30E4\u30EB\u3067\u65B9\u4F4D\u3092 "+a+"\xB0 \u306B\u5408\u308F\u305B\u308B":t.cable?"\u96FB\u6E90\u3092\u5165\u308C\u3066\u53D7\u4FE1\u3092\u78BA\u8A8D":"\u7DD1\u306E\u30D7\u30E9\u30B0\u3092\u540C\u8272\u306E\u7AEF\u5B50\u306B\u633F\u3059":"\u4E09\u672C\u306E\u811A\u3092\u4F38\u7E2E\u3057\u3066\u6C34\u6E96\u5668\u3092\u4E2D\u592E\u3078":"\u652F\u67F1\u3092\u5DE6\u53F3\u306B\u5E83\u3052\u308B":"\u30B1\u30FC\u30B9\u3092\u5730\u9762\u306B\u4E0B\u308D\u3059"}}function ym(n){let{root:t,state:e,data:i,sound:s}=n,r=e.day===2?2:5;N(t,7819320,0,0,0,13.41,6.8,.26);for(let d of[-6.49,6.49])N(t,5517091,d,0,.18,.18,6.74,.12);let o=[];i.positions??=r===2?[[-3.18,0],[3.18,0]]:[[-4.15,1.52],[0,1.52],[4.15,1.52],[-2.14,-1.36],[2.14,-1.36]],i.marked??=[];let a=[],l=ot(t,5.41,-2.63,7.1);Rt(l,Yi,[0,0,0],[1,.78,0],.064),Rt(l,3353897,[0,0,0],[-.15,-.114,0],.04),Ze(t,"\u925B\u7B46",5.69,-2.96,1.13,.41);let c=rn(256,144,()=>{}),h=c.image.getContext("2d"),u=Se(t,new ti(8.8,4.95),new Ge({map:c,transparent:!0,depthWrite:!1}),0,.2,6.8);function f(d,m){let _=(d/8.8+.5)*256,v=(.5-(m-.2)/4.95)*144,M=a.at(-1);M&&(h.strokeStyle="#a6231e",h.lineWidth=1.9,h.beginPath(),h.moveTo(...M),h.lineTo(_,v),h.stroke(),c.needsUpdate=!0),a.push([_,v]),a.length%5===0&&s.fx("pencil")}function p(d){if(a.length<4)return;let m=a.map(C=>C[0]),_=a.map(C=>C[1]),v=Math.min(...m),M=Math.max(...m),E=Math.min(..._),A=Math.max(..._),y=e.frames?.[d+1]||[.5,d===1?.62:.5];if(!(Math.hypot(m[0]-m.at(-1),_[0]-_.at(-1))<Math.max(20,(M-v)*.52)&&M-v>16&&A-E>9&&M-v<237))return n.message("\u8D64\u925B\u7B46\u3067\u5C0F\u3055\u304F\u4E00\u5468\u3001\u59CB\u70B9\u307E\u3067\u623B\u305D\u3046\u3002");if(d===0)return n.message("\u521D\u65E5\u306F\u305F\u3060\u306E\u6CE2\u3060\u3002\u5225\u306E\u65E5\u306B\u4F55\u304C\u5909\u308F\u3063\u305F\uFF1F");if(y[0]*256<v-11||y[0]*256>M+11||y[1]*144<E-10||y[1]*144>A+10)return n.message(E<40?"\u7A7A\u3058\u3083\u306A\u3044\u3002\u6C34\u9762\u306E\u4E0B\u3092\u898B\u3088\u3046\u3002":"\u4E2D\u592E\u306B\u4F4D\u7F6E\u3092\u5408\u308F\u305B\u3066\u898B\u76F4\u305D\u3046\u3002");i.marked.includes(d)||i.marked.push(d),i["ink"+d]=a.slice(0,360);let L=["","\u4E8C\u65E5\u76EE\u3060\u3051\u3001\u6D77\u306E\u4E2D\u306B\u5E2F\u306E\u3088\u3046\u306A\u5F71\u3002","\u767D\u3044\u50B7\u304C\u3042\u308B\u3002\u5F71\u306E\u4E2D\u5FC3\u3067\u8DF3\u306D\u305F\u3093\u3060\u3002","\u540C\u3058\u6D77\u57DF\u306B\u3001\u4ECA\u306F\u4F55\u3082\u3044\u306A\u3044\u3002","\u3053\u3053\u3060\u3051\u76F4\u7DDA\u3060\u3002\u6CE2\u306B\u89D2\u306A\u3093\u3066\u3067\u304D\u308B\u304B\uFF1F"][d];n.message(L,3.1),i.marked.includes(1)&&(r===2||i.marked.includes(2))&&n.done(L,2.1)}function g(d){if(i.zoom=d,h.clearRect(0,0,256,144),i["ink"+d]){h.strokeStyle="#a6231e",h.lineWidth=2,h.beginPath();for(let m of i["ink"+d])h.lineTo(...m);h.stroke()}c.needsUpdate=!0,s.fx("page")}for(let d=0;d<r;d++){let m=ot(t),_=r===2?5.89:3.92;N(m,fo,0,-.023,0,1.04,.684,.025);let v=new xa().load(e.photos[d]);v.colorSpace=hi,v.magFilter=Oe,Se(m,new ti(1,.5625),new Ge({map:v}),0,0,.018),ce(m,"\u7B2C "+(d+1)+" \u65E5",0,-.322,.021,.32,.072,"#e5dbb8","#29251e"),o.push(m),n.action("photo"+d,"\u30C9\u30E9\u30C3\u30B0\u3067\u79FB\u52D5\u30FB\u30AF\u30EA\u30C3\u30AF\u3067\u62E1\u5927",m,_,_*.68,{drag:(M,E,A,y)=>{i.zoom==null&&(i.positions[d]=[kt(i.positions[d][0]+A,-5.4,5.4),kt(i.positions[d][1]+y,-2.23,2.23)])},up:()=>{n.distance<.15&&g(d)}})}n.zoom=g,n.markAt=(d,m)=>{a=[],h.clearRect(0,0,256,144);for(let _=0;_<=32;_++)f(d+.46*Math.cos(_*Math.PI/16),m+.46*Math.sin(_*Math.PI/16));p(i.zoom)},i.zoom!=null&&g(i.zoom);let x=ot(t,0,.2,7);return n.action("enlarge","\u5DE6\u30C9\u30E9\u30C3\u30B0\u3067\u56F2\u3080\u3000\uFF0F\u3000\u30AF\u30EA\u30C3\u30AF\u3067\u673A\u306B\u623B\u3059",x,13,6.67,{down:(d,m)=>{a=[],h.clearRect(0,0,256,144),c.needsUpdate=!0,f(d,m)},drag:(d,m)=>f(d,m),up:()=>{n.distance<.25?g(null):p(i.zoom)}}),()=>{let d=i.zoom!=null;u.visible=x.visible=d,o.forEach((v,M)=>{let E=i.zoom===M;v.scale.setScalar(E?8.8:r===2?5.89:3.92),v.position.set(...E?[0,.2]:i.positions[M],E?5:.4+M*.19)});let[m,_]=n.inputKeys.keyboard?i.cursor:[n.mx,n.my];l.position.set(d?m+.15:5.41,d?_+.114:-2.54,7.1),n.help=d?"\u7B2C "+(i.zoom+1)+"\u65E5\u3000\u8D64\u925B\u7B46\u3067\u7570\u5909\u306E\u4E2D\u5FC3\u3092\u56F2\u3080":r===2?"\u4E8C\u679A\u306E\u6D77\u3092\u898B\u6BD4\u3079\u3066\u3001\u5F71\u306E\u3042\u308B\u5199\u771F\u3092\u624B\u306B\u53D6\u308B":"\u4E8C\u65E5\u76EE\u306E\u5F71\u3068\u4E09\u65E5\u76EE\u306E\u9BE8\u3092\u305D\u308C\u305E\u308C\u56F2\u3080\u3000\u3000\u78BA\u8A8D "+i.marked.filter(v=>[1,2].includes(v)).length+" / 2"}}var Yi=13080916,Fs=9016716,ci=1648682,Os=10304041,fo=14866098,ur=3627345;function Ze(n,t,e,i,s,r=.46,o=.52){return N(n,ci,e,i,o-.05,s+.06,r+.06,.09),ce(n,t,e,i,o+.005,s,r,"#213637","#ffefc2")}function zn(n,t,e,i,s,r){let o=ot(n,t,e,i);return at(o,r,0,0,0,s,.22,s,12).rotation.x=Math.PI/2,N(o,ci,0,0,.12,s*1.6,s*.23,.035),o}function Ga(n,t,e,i,s=.54){let r=ot(n,t,e,i);at(r,Fs,0,0,0,s*1.14,.13,s*1.14,14).rotation.x=1.57,at(r,ci,0,0,.17,s,.33,s,12).rotation.x=1.57;for(let o=0;o<12;o++){let a=o*Math.PI/6;N(r,4543831,Math.sin(a)*s*.91,Math.cos(a)*s*.91,.27,.074,.095,.18).rotation.z=-a}return N(r,fo,0,s*.54,.35,.056,s*.68,.045),r}function uo(n,t,e,i,s,r){let o=rn(384,Math.round(384*r/s),()=>{}),a=o.image.getContext("2d"),l=Se(n,new ti(s,r),new Ge({map:o}),t,e,i),c="";return(h,u="#b6ffcc")=>{if(c===h+u)return;c=h+u;let f=o.image.height;a.fillStyle="#102426",a.fillRect(0,0,384,f),a.font="bold "+Math.round(f*.66)+"px monospace",a.textAlign="center",a.textBaseline="middle",a.fillStyle=u,a.fillText(h,192,f*.53,368),o.needsUpdate=!0}}var TM={rack:dm,radio:mm,volts:Hf,repair:Hf,trash:Xf,tie:Xf,store:xm,tripod:_m,clean:gm,desk:ym},Va=class{constructor(t,e,i,s,r,o){this.sound=s,this.job=t,this.state=e,this.write=r,this.finish=o,this.data=e.partial[t.key]??={},this.regions=[],this.elapsed=0,this.mx=this.my=0,this.scene=new Mn,this.camera=new bn(-8,8,4.5,-4.5,.05,70),this.camera.position.z=28;let a=new es(16771796,2.55);a.position.set(-4,7,8),this.scene.add(a,new ts(16774874,9346467,1.72)),this.root=ot(this.scene),this.root.position.y=-7,this.ring=Se(this.scene,new pa(.126,.14,24),new Ge({color:11992901,depthTest:!1,transparent:!0}),0,0,18),this.ring.renderOrder=30,this.from=i.cam.position.clone(),this.to=this.from.clone().addScaledVector(i.cam.getWorldDirection(new we),.32),t.work==="trash"&&(this.to.y-=.73),this.world=i.cam,this.inputKeys=new Ch(this),this.update=TM[t.work](this),re("bench"),this.inputKeys.sync(),this.frame(0)}action(t,e,i,s,r,o){let a={id:t,hint:e,node:i,width:s,height:r,...typeof o=="function"?{down:o}:o};return this.regions.push(a),a}center(t){let e=t.node;if(Array.isArray(e))return e;for(let i=e;i;i=i.parent)if(!i.visible)return null;return e.getWorldPosition(new we).toArray()}get targets(){return this.regions.flatMap(t=>{let e=this.center(t);return e?[{id:t.id,x:e[0],y:e[1],w:t.width,h:t.height}]:[]})}hit(t,e){for(let i=this.regions.length-1;i>=0;i--){let s=this.regions[i];if(s.keyboardOnly&&!this.data.carry)continue;let r=this.center(s);if(r&&Math.abs(r[0]-t)<s.width/2&&Math.abs(r[1]-e)<s.height/2)return s}}point(t,e,i,s=0,r=0){if(this.elapsed<.34||this.end)return;let o=e-this.mx,a=i-this.my,l=this.inputKeys.pointer(t,this.hit(e,i),e,i);if(this.mx=e,this.my=i,t==="down"){if(l?.keyboardOnly){this.inputKeys.confirm(),this.update(0),this.inputKeys.sync(),this.write();return}this.held=l,this.button=r,this.sx=e,this.sy=i,this.distance=0,l?.down?.(e,i,r)}else t==="move"?(this.distance+=Math.hypot(o,a),this.held?.drag?.(e,i,o,a,this.button)):t==="up"?(this.held?.up?.(e,i,this.button),this.held=null):s&&(this.inputKeys.keyboard?this.inputKeys.adjust(-s):l?.wheel?.(s,e,i));this.disposed||(this.update(0),this.inputKeys.sync(),t!=="move"&&this.write())}input(t,e){let i=(e.clientX-innerWidth/2)/this.unit,s=(innerHeight/2-e.clientY)/this.unit;this.point(t,i,s,Math.sign(e.deltaY||0),e.button)}message(t,e=2){this.note=t,this.until=this.elapsed+e}done(t="\u4F5C\u696D\u5B8C\u4E86",e=.83){this.end||(this.message(t,e+1),this.end=this.elapsed+e,this.data.finished=!0,this.sound.fx("check"))}frame(t){this.elapsed+=t;let e=1-(1-kt(this.elapsed/.38,0,1))**3;this.root.position.y=-7*(1-e),this.world.position.lerpVectors(this.from,this.to,e),this.unit=Math.min(innerWidth/14.8,innerHeight/9);let i=this.camera;i.right=innerWidth/this.unit/2,i.left=-i.right,i.top=innerHeight/this.unit/2,i.bottom=-i.top,i.updateProjectionMatrix(),this.update(t),this.data.finished&&!this.end&&this.done();let s=this.inputKeys.paint();this.dirty&&(this.elapsed>=(this.nextSave||0)||this.end)&&(this.write(),this.nextSave=this.elapsed+.45,this.dirty=!1);let r=this.held||this.hit(this.mx,this.my),o=this.inputKeys.mouseUsed&&!this.inputKeys.keyboard&&r?.id===this.inputKeys.selected?typeof r.hint=="function"?r.hint():r.hint:"",a=this.elapsed<this.until?this.note:this.help,l=Ft("bench"),c="<strong>"+this.job.label+"</strong><small>"+[s,o].filter(Boolean).join("\u3000\uFF0F\u3000")+"</small><span>"+a+"</span>";this.content!==c&&(this.content=c,l.innerHTML=c),this.end&&this.elapsed>=this.end&&this.finish()}dispose(){this.disposed=!0,this.world.position.copy(this.from),this.scene.traverse(t=>{let e=t.material;e?.map&&!e.flatShading&&(e.map.dispose(),e.dispose()),(t.geometry?.type==="RingGeometry"||t.geometry?.type==="PlaneGeometry"&&t.geometry.parameters.width!==1||t.geometry?.type==="TorusGeometry")&&t.geometry.dispose()}),this.ring.material.dispose(),re("bench",!1)}};var AM=["","\u5317\u306E\u4E09\u811A\u306F\u6E05\u6383\u3068\u624B\u9806\u78BA\u8A8D\u306E\u5F8C\u306B\u4F7F\u7528\u3002","\u897F\u6D5C\u3067\uFF15\u70B9\u3092\u5206\u5225\u3057\u3001\u5009\u5EAB\u524D\u306E\u56DE\u53CE\u7BB1\u3078\u3002","\u505C\u96FB\u306B\u5099\u3048\u3001\u4E88\u5099\u54C1\u306F\u671D\u306E\u3046\u3061\u306B\u643A\u884C\u3002","\u5009\u5EAB\u306E\u8377\u306F\u7C97\u96D1\u306B\u6271\u308F\u306A\u3044\u3053\u3068\u3002","\u4E09\u5730\u70B9\u3092\u597D\u304D\u306A\u9806\u306B\u3002\u6700\u5F8C\u306E\u4E00\u53F0\u3067\u81EA\u52D5\u540C\u671F\u3002","\u64AE\u5F71\u306F\u65E5\u6CA1\u5F8C\u3002\u6DF7\u4FE1\u6642\u306F\u518D\u540C\u8ABF\u3002","\u5317\u5074\u306E\u5730\u9762\u304C\u7DE9\u3093\u3067\u3044\u307E\u3059\u3002\u8DB3\u5143\u306B\u6CE8\u610F\u3002"],ds=0,fr=!1;function Ph(n){return as(n).filter(t=>Mf(n,t))}var Rn=5;function qf(n){return Math.max(1,Math.ceil(Ph(n).length/Rn))}function vm(n){ds=Math.max(0,Ph(n).findIndex(t=>t.key===n.pin)),fr=!1,Mm(n)}function Mm(n){let t=Ph(n),e=Math.floor(ds/Rn),i=[...new Set([...ar(n),...n.bag])],s=e===qf(n),r=s?[]:t.slice(e*Rn,e*Rn+Rn),o=t[ds],a=o?.pre.filter(u=>!Kt(n,u)).map(u=>yf(n,u).label),l=s?"\u91D1\u306E\u5370\u304C\u3042\u308B\u68DA\u306E\u5099\u54C1\u3092\u6301\u3061\u51FA\u3059\u3002\u5C31\u5BDD\u6642\u306B\u81EA\u52D5\u3067\u8FD4\u5374\u3002":fr?(Kt(n,o.key)?"\u5B8C\u4E86":a.length?"\u5148\u306B\u3000"+a.slice(0,2).join("\u3001")+(a.length>2?" \u307B\u304B "+(a.length-2)+" \u4EF6":""):"\u6848\u5185\u4E2D\u3000"+o.label)+"<br>\u5FC5\u8981\u54C1\u3000"+(o.need.map(u=>xi[u]).join("\u3001")||"\u306A\u3057"):"";Ft("paper").classList.toggle("compact",i.length>6),qe(["AD","\u30DA\u30FC\u30B8"],!s&&r.length>1&&["WS","\u696D\u52D9"],!s&&["E",fr?"\u4E00\u89A7":"\u8A73\u7D30"],["Tab","\u3057\u307E\u3046"],["Escape","\u623B\u308B"]);let c=n.day===4&&!Kt(n,"store"),h=n.day===3&&Kt(n,"photo")?"\u505C\u96FB\u767A\u751F\u3000\u4FEE\u7406\u30FB\u706F\u706B\u78BA\u8A8D\u3092\u8FFD\u52A0":n.day===4&&Kt(n,"store")?"\u6B8B\u7559\u54C1\u3092\u7167\u5408\u3059\u308B\u3053\u3068":n.day===7&&Kt(n,"report")?"\u5317\u306E\u6D77\u5E95\u3078\u3002\u8FCE\u3048\u306F\u4E0B\u3067\u5F85\u6A5F\u3002":"";Ft("paper").innerHTML="<article><header>\u51EA\u5F85\u3061\u706F\u53F0\u3000\u696D\u52D9\u6307\u793A\u66F8<em>\u89B3\u6E2C\u90E8<br>\u7BA1\u7406\u5370</em></header><div>\u52E4\u52D9\u65E5\u3000\u3000\u7B2C "+n.day+" \u65E5\u3000\u3000\u3000\u3000\u62C5\u5F53\u3000\u81E8\u6642\u8077\u54E1\u3000\u3000\u3000\u3000\u7121\u7DDA 156.8 MHz</div><section><div><b>\u672C\u65E5\u306E\u696D\u52D9</b>"+r.map(u=>'<p class="'+(t[ds]===u?"pinned ":"")+(Kt(n,u.key)?"checked":"")+'"><i>'+(Kt(n,u.key)?"\u2713":"")+"</i>"+u.label+(n.jobs[u.key]==="progress"?"\u3000\u9014\u4E2D":"")+"</p>").join("")+(s?'<h4>\u5099\u54C1\u8CB8\u51FA\u8A18\u9332</h4><div class="inventory">'+i.map(u=>"<p>"+xi[u]+"\u3000"+(n.spent.includes(u)?"\u4F7F\u7528\u6E08\u307F":n.bag.includes(u)?"\u643A\u884C\u4E2D":or(u)==="westRack"?"\u897F\u5009\u5EAB":"\u5BBF\u820E")+"</p>").join("")+"</div>":"")+(!s&&c?'<p class="unknown"><i>\u2713</i>\u5E30\u308A\u306E\u5207\u7B26\u3092\u9810\u304B\u308B</p>':"")+(l?'<div class="details">'+l+"</div>":"")+"</div><aside><b>\u643A\u884C\u54C1</b>"+["homeRack","westRack"].map((u,f)=>{let p=i.filter(g=>or(g)===u);return p.length?"<h4>"+(f?"\u897F\u5009\u5EAB\u30FB\u5165\u53E3\u8107":"\u5BBF\u820E\u30FB\u7121\u7DDA\u5BA4\u306E\u6A2A")+"</h4>"+p.map(g=>"<p><i>"+(n.bag.includes(g)?"\u2713":n.spent.includes(g)?"\u6E08":"")+"</i>"+xi[g]+"</p>").join(""):""}).join("")+'<h4>\u5CF6\u5185\u7565\u56F3\u3000\u2191 \u5317</h4><div class="map">\u5317\u5CAC<br>\u706F\u53F0<br>\u897F\u5009\u5EAB \u2500 \u767A\u96FB\u5BA4<br>\u5BBF\u820E<br>\u685F\u6A4B</div></aside></section><strong>'+h+"</strong><div>"+AM[n.day]+"</div><footer>\u51EA\u5F85\u3061\u706F\u53F0\u3000\u89B3\u6E2C\u90E8\u3000\u3000\u3000\u3000\u3000"+(e+1)+" \uFF0F "+(qf(n)+1)+"</footer></article>"}function Yf(n,t=0,e=0){let i=Ph(n),s=Math.floor(ds/Rn),r=qf(n);if(e)ds=(s+e+r+1)%(r+1)*Rn,fr=!1;else if(s<r){let a=Math.min(Rn,i.length-s*Rn);t?(ds=s*Rn+(ds%Rn+t+a)%a,fr=!1):fr=!fr}let o=i[ds];o&&rh(n,o)&&(n.pin=o.key),Mm(n)}L0(Ft("cover"));var Ha=Ft("view"),jt=new xh,ms=new URLSearchParams(location.search).has("debug"),ee,Ne,Ye,Ui,po,go,ps,_t,Ae,Q,mt="title",je=!1,pn="",Bi=!1,$i=0,ji=0,he=0,dn,Fi,Fh,Oi=-1,pr=0,Kf=0,dr,xo=-1,Wa,Rm,Ih=0,Lh,bm=!1,mo=0,Mo=!1,mr,Ee,ii,Cm,Sm=0,Oh=()=>mr||bf(Q);function He(){Q.pos=_t.save(),_o()}function Bh(){Ee?.dispose(),Ee=null,mr=null,ee&&(ee.u.photo.value=0,ee.defocus.value=0)}var Qf=new mh(n=>jt.play(n==="\u79C1"?690:n.includes("\u7121\u7DDA")?1040:860,430,.044,.042,"triangle"));function EM(){if(!ee){ee=B0(Ha),Ye=k0(ee.scene),Cm=Z0(Ye),ii=new vh(Ye,jt),go=V0(ee.scene),go.hide(),ps=ot(ee.scene),N(ps,10447424,0,0,0,5,.5,6);for(let n of[-2.4,2.4])N(ps,3819600,n,.5,0,.18,1.2,6),Rt(ps,11712685,[n,1.3,2],[n,1.3,-3],.07);_t=new hh(ee.cam,n=>{(!ms||!window.qa.silentSteps)&&jt.fx(n)}),Ne=new Rh(ee,Ye,jt,He,()=>{Ne.close(),!ms&&!document.pointerLockElement&&bo(),Be("walk"),_t.view(Ae),He()})}}function Be(n){n!=="walk"&&(Ft("toast").textContent=""),bh(),_i.clear(),qe(),mt=n,he=0,oo(),Fi=null;for(let t of["paper","bench","finder","talk","album","hud","cinema","card","instrument"])re(t,!1);re("hud",["walk","aim"].includes(mt)),re("finder",mt==="aim"),Ft("task").hidden=mt==="aim",re("cinema",["intro","gate","reveal","whale","contact","city","cash","outro"].includes(mt)||Oi>=0),Ft("hint").innerText=""}function Si(n,t){if(!n.length){t();return}Be("talk"),Qf.start(n,t)}function mn(n,t){Be(n),dn=t,$i=0}function Dh(n,t,e,i=3.6){mn("card",e),Ih=i,Ft("card").innerHTML="<h2>"+n+"</h2>"+t,Ft("card").style.opacity=1,re("card")}function _o(){ms||!Na(Q)&&!bm&&(di("\u4FDD\u5B58\u3067\u304D\u307E\u305B\u3093\u3002\u30D6\u30E9\u30A6\u30B6\u306E\u7A7A\u304D\u5BB9\u91CF\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002",6e3),bm=!0)}function Pm(){Ft("sound").innerHTML='<svg viewBox="0 0 24 24"><path d="M3 9h4l5-5v16l-5-5H3z '+(jt.muted?"M16 9l6 6m0-6-6 6":"M16 8q4 4 0 8M19 5q7 7 0 14")+'"/></svg>'}Ft("sound").onclick=()=>{jt.init(),jt.muted=!jt.muted,jt.volume(),Pm()};Pm();window.addEventListener("pointerdown",()=>jt.init(),{once:!0});function kh(){Bi&&["walk","leisure"].includes(mt)&&He(),Ne?.close(),Ne?.music.disconnect(),Bh(),Bi=je=!1,pn="",Oi=-1,Be("title"),re("home"),re("modal",!1),re("view",!1),document.exitPointerLock?.(),jt.volume(),Ft("toast").textContent="",Wa=wf(),Ft("load").disabled=!Wa,gh(Ft("menu"))}function yo(){pn="",re("modal",!1),je?Xa():kh()}function Im(){pn="settings",q0(yo,()=>{ee?.resize(),jt.volume(je)})}Ft("config").onclick=Im;Ft("credits").onclick=()=>{pn="credits",cr("\u30AF\u30EC\u30B8\u30C3\u30C8",`\u51EA\u5F85\u3061\u306E\u706F\u53F0
THE STILLWATER LIGHT

\u4F01\u753B\u539F\u6848\u3000\u706F\u53F0\u30D0\u30A4\u30C8
\u811A\u672C\u30FB\u9020\u5F62\u30FB\u30D7\u30ED\u30B0\u30E9\u30E0\u3000Codex
\u4F5C\u66F2\u30FB\u52B9\u679C\u97F3\u3000\u30AA\u30EA\u30B8\u30CA\u30EB\u5408\u6210\u97F3\u6E90
\u30BF\u30A4\u30C8\u30EB\u753B\u3000OpenAI image_gen

3D \u63CF\u753B\u3000Three.js \uFF0F MIT License`,[["\u623B\u308B",yo]])};Ft("new").onclick=()=>{jt.init(),Wa?(pn="confirm",cr("\u306F\u3058\u3081\u304B\u3089","\u6700\u521D\u306E\u4E0A\u9678\u6642\u306B\u4FDD\u5B58\u8A18\u9332\u3092\u4E0A\u66F8\u304D\u3057\u307E\u3059\u3002",[["\u623B\u308B",yo],["\u6700\u521D\u304B\u3089\u59CB\u3081\u308B",()=>Nh()]])):Nh()};Ft("load").onclick=()=>{Wa&&Nh(Wa)};function bo(){if(document.pointerLockElement!==Ha)try{Ha.requestPointerLock?.()?.catch(()=>{Bi&&!je&&di("\u753B\u9762\u3092\u30AF\u30EA\u30C3\u30AF\u3057\u3066\u8996\u70B9\u64CD\u4F5C\u3092\u958B\u59CB\u3000\uFF0F\u3000\u30C9\u30E9\u30C3\u30B0\u3067\u3082\u64CD\u4F5C\u3067\u304D\u307E\u3059")})}catch{}}function Nh(n){jt.init();try{EM()}catch(t){console.error(t),di("3D\u63CF\u753B\u3092\u958B\u59CB\u3067\u304D\u307E\u305B\u3093\u3002WebGL 2 \u3092\u6709\u52B9\u306B\u3057\u3066\u304F\u3060\u3055\u3044\u3002",8e3);return}Bh(),Bi=!0,je=!1,pn="",Oi=-1,dr=null,re("modal",!1),re("home",!1),re("view"),bo(),jt.volume(),Q=n||Sf(),$f(),n?(Be("walk"),di("\u7B2C "+Q.day+" \u65E5\u3000\u8A18\u9332\u304B\u3089\u518D\u958B")):(ps.visible=!0,mn("intro",()=>{ps.visible=!1,_t.spawn(0,62,0,.01),_t.view(Ae),Si(S0,()=>{Be("walk"),_o(),di("\uFF37\uFF21\uFF33\uFF24\u3000\u79FB\u52D5\u3000\u3000Shift\u3000\u30C0\u30C3\u30B7\u30E5\u3000\u3000\u30DE\u30A6\u30B9\u30FB\u65B9\u5411\u30AD\u30FC\u3000\u8996\u70B9\u3000\u3000\uFF25\u3000\u8ABF\u3079\u308B\u3000\u3000Esc\u3000\u4F11\u61A9",6500)})}))}function Xa(){if(!Bi||je&&pn)return;je=!0,Ne.mouseUp(),Ne.music.disconnect(),mt==="leisure"&&He(),bh(),_i.clear(),Ee&&(Ee.held=null,He()),re("controls",!1),oo(),jt.volume(!0),document.exitPointerLock?.();let n=[["\u30B2\u30FC\u30E0\u518D\u958B",Zf],["\u8A2D\u5B9A",Im]];Q.records.some(t=>Ns[t])&&n.push(["\u767A\u898B\u3057\u305F\u8CC7\u6599",()=>{pn="notes",cr("\u767A\u898B\u3057\u305F\u8CC7\u6599","",Q.records.filter(t=>Ns[t]).map(t=>[Ns[t][0].split(">")[0],()=>{cr(Ns[t][0].split(">")[0],Ns[t].map(e=>e.split(">").at(-1)).join("\\n\\n"),[["\u623B\u308B",yo]])}]).concat([["\u623B\u308B",yo]]))}]),mt==="walk"&&n.push(["\u8DB3\u5834\u306B\u623B\u308B",()=>{Jf(),Zf()}]),n.push(["\u30BF\u30A4\u30C8\u30EB\u3078",kh]),cr("\u4E00\u6642\u505C\u6B62","\u7B2C "+Q.day+" \u65E5\u3000"+xf[Q.day]+"\u3000\uFF0F\u3000"+Oh().label+`
\uFF37\uFF21\uFF33\uFF24\u3000\u79FB\u52D5\u3000\u3000Shift\u3000\u30C0\u30C3\u30B7\u30E5
\u30DE\u30A6\u30B9\u3000\u8996\u70B9\u3000\u3000\uFF25\u3000\u6C7A\u5B9A`,n)}function Zf(){je=!1,re("modal",!1),oo(),jt.volume(),mt!=="bench"&&(!Ne.kind||!ms&&["fish","seat"].includes(Ne.kind))&&bo(),re("controls",!!Ft("controls").childElementCount)}function Jf(){ii.ride&&ii.toggle(),Ae.lab?_t.spawn(0,56,0,-.16):_t.top?_t.spawn(2.95,-12.25,.5):Q.day===1&&Q.step===0?_t.spawn(0,62,0,0):_t.spawn(5.6,10.55,1.54,-.08),_t.view(Ae)}function $f(){let n=Q.day,t=Q.step;n===7&&t>=7&&!Ui&&(Ui=G0(ee.scene)),Ae=n===7&&t>=7?Ui:Ye,Ye.root.visible=Ae===Ye,Ye.day=n,Ui&&(Ui.root.visible=Ae===Ui,Ui.cash.visible=!1,Ui.spot.intensity=0),po&&(po.root.visible=!1),ps.visible=!1,go.hide(),ee.u.sw.value=ee.u.shadow.value=0,ee.dome.visible=!Ae.lab,ee.ocean.visible=!Ae.lab&&n!==7,Ye.abyss.visible=n===7,Ye.doors.forEach((e,i)=>{e.visible=n===7,e.position.x=i?2.08:-2.08}),ee.scene.background=new Qt(594971),ii.bind(Q,_t),Q.pos?.length===6&&Q.pos[5]<0?_t.spawn(...Q.pos):Jf(),zh(!0),_t.free(_t.x,_t.z,Ae)||Jf(),_t.y=null,_t.view(Ae),Ne.bind(Q,_t)}function zh(n=!1){let t=Q.day,e=Q.step,i=Q.photos.length===t,s=t===5&&An.every(l=>Kt(Q,l)),r=Ae.lab?5:t===7?4:Kt(Q,"report")||t===6&&Kt(Q,"static")?3:i||t===6&&ro(Q).some(l=>l.key==="static")?2:t>=3?4:Kt(Q,"board")?1:0;xo=r,n&&ee.lighting(r),ee.u.mode.value=s?2:t===6&&Kt(Q,"static")&&!Kt(Q,"retrieve")?3:0,Rm=Ae.lab?"lab":s?"still":t>=4||t===3&&i?"tense":"normal";let o=oh(Q);Ye.beam.visible=!o,Ye.land.traverse(l=>{l.isPointLight&&(l.visible=!o)}),Ui&&Ae.lab&&(Ui.boss.g.visible=e>=12);let a=Ye.pieces;for(let l of Ye.targets)a[l.id]&&!["east","west","north"].includes(l.id)&&(l.show=()=>a[l.id].visible);Ye.targets.find(l=>l.id==="rope").show=()=>a.rope0.visible;for(let[l,c]of Object.entries(a))c.visible=l==="food"?t===1&&!Kt(Q,"food"):sh.includes(l)?t===2&&!Kt(Q,l):l==="crate"||l.startsWith("rope")?t<4||t===4&&!Kt(Q,"store"):An.includes(l)&&(t>5||t===5&&Kt(Q,l));Ye.targets.find(l=>l.id==="board").label=Kt(Q,"board")?"\u6307\u793A\u66F8\u3092\u8AAD\u307F\u8FD4\u3059":Kt(Q,"call")?"\u6307\u793A\u66F8\u3092\u53D6\u308B":"\u63B2\u793A\u677F\u3000\u671D\u306E\u9023\u7D61\u5F8C\u306B\u53D7\u3051\u53D6\u308B",Cm(Q),ii.sync();for(let[l,c]of Ye.mounted){let h=Ye.walls.indexOf(c);a[l].visible&&h===-1&&Ye.walls.push(c),!a[l].visible&&h!==-1&&Ye.walls.splice(h,1)}Ft("task").innerHTML="<small>\u7B2C "+t+" \u65E5\u3000\uFF0F\u3000"+["\u671D","\u663C","\u5915","\u591C","\u66C7\u5929","\u5730\u4E0B"][r]+"</small>"+(Kt(Q,"board")?"Tab\u3000\u696D\u52D9\u6307\u793A\u66F8":Oh().label)}function Lm(){let n=mr;if(E0(Q,n),mr=null,n.fx==="sleep"){Da(Q,Q.day+1),_o(),Dh("\u7B2C "+Q.day+" \u65E5",xf[Q.day],()=>{$f(),Be("walk")});return}if(n.fx==="enter"){Q.pos=null,_o(),Dh("\u6C34\u6DF1\u3000\u2015 \u2015 \u2015","\u5916\u90E8\u89B3\u6E2C\u54E1\u3000008",()=>{$f(),Be("walk")});return}if(n.key==="repair"&&jt.fx("switch"),zh(),He(),Be("walk"),n.work&&!ms&&!document.pointerLockElement&&di("\u753B\u9762\u3092\u30AF\u30EA\u30C3\u30AF\u3057\u3066\u8996\u70B9\u64CD\u4F5C\u306B\u623B\u308B"),n.key==="board"){jt.fx("click"),td();return}Kt(Q,"board")&&jt.fx("pencil"),n.work==="tripod"&&An.every(t=>Kt(Q,t))&&(ee.u.mode.value=1,ee.cam.lookAt(_t.x*2,0,_t.z*2),mn("still",()=>Si(ei[5][5].lines,()=>{ee.u.mode.value=2,ee.cam.lookAt(0,0,-94),mn("still",()=>Si(ei[5][6].lines,()=>Be("walk")))})))}function td(){if(!Kt(Q,"board"))return di("\u671D\u306E\u9023\u7D61\u5F8C\u3001\u5BBF\u820E\u5165\u53E3\u306E\u63B2\u793A\u677F\u3078\u3002");Be("paper"),Q.pin??=bf(Q).key,vm(Q),re("paper"),jt.fx("fold"),Ft("paper").animate([{transform:"translateY(90%) rotate(13deg) scaleY(.16)"},{transform:"translateY(3%) scaleY(.44)"},{transform:"none"}],{duration:385,easing:"ease-out"})}function RM(){jt.fx("fold"),Be("pocket"),re("paper"),Ft("paper").animate([{transform:"none"},{transform:"translateY(78%) rotate(-9deg) scaleY(.13)"}],{duration:245,fill:"none"}),He()}function ed(n,t,e){Be("album");let i=["sort","archive"].includes(t)?0:n.length-1;Fh={images:n,i,type:t,done:e},qe(t==="browse"&&n.length>1&&["AD","\u6BD4\u8F03"],t==="photo"&&["R",Q.day===3?"\u5225\u30AB\u30C3\u30C8":"\u518D\u64AE\u5F71"],["E",t==="photo"?"\u63A1\u7528":t==="archive"?"\u6B21\u3078":"\u9589\u3058\u308B"],["Escape","\u623B\u308B"]),Lf(n,i,t),jt.fx("page")}function CM(n){let t=Fh;if(t.type==="photo"&&n==="KeyR"){if(Q.negative){Om();return}delete Q.pending,He(),Um();return}if(t.type==="browse"&&["KeyA","KeyD"].includes(n))t.i=(t.i+t.images.length+(n==="KeyA"?-1:1))%t.images.length;else if(n==="KeyE"){if(!["archive","sort"].includes(t.type)||++t.i===t.images.length){re("album",!1),t.done();return}}else return;jt.fx("page"),Lf(t.images,t.i,t.type)}function Dm(n){let t=K0(ee,Ye,go);zh(!0),ed(t,"archive",n)}function Nm(n){mr=n,Q.jobs[n.key]="progress";let t=()=>Si(n.lines,Lm);if(jt.fx(n.id),n.work){let e=()=>{Be("bench"),Mo=!1,mo=0,document.exitPointerLock?.(),Ee=new Va(n,Q,ee,jt,He,()=>{Ee.dispose(),Ee=null,t()}),He()};n.key==="repair"&&!Q.partial.repair?Si(ei[3][3].lines,e):e();return}if(n.i===9&&Q.day===7&&(Lh=Y0("7-9",jt,t,Q.partial.control??={}),Lh)){Be("instrument"),qe(["AD","\u9805\u76EE"],["WS","\u65E5\u4ED8"],["E","\u7167\u5408"],["Escape","\u4E2D\u65AD"]),re("instrument");return}if(n.fx==="photo"){Q.pending?id():Q.negative?Om():Um();return}n.fx==="enter"?(_t.spawn(0,-127),_t.view(Ae),mn("gate",t)):n.id==="window"?(_t.spawn(6.5,12,-Math.PI/2,-.12),_t.view(Ae),mn("reveal",t)):n.fx==="archive"?Dm(t):n.fx==="contact"?mn("contact",()=>Si(w0,DM)):t()}function Um(){ee.lighting(xo);let n=Q.partial.photo??={zoom:35,focus:4};_t.yaw=n.yaw??.14,_t.pitch=n.pitch??-.12,ee.cam.position.set(0,29.65,-19.59),Be("aim"),vo="zoom",Ft("guide").innerHTML="",Ft("task").hidden=!0,Ft("finder").querySelector("b").innerHTML='<i id="zoom"></i><i id="focusRead"></i><i id="alignment"></i>',Fm(),dr=null}function Fm(){qe(["WS","\u30BA\u30FC\u30E0"],["AD","\u7126\u70B9"],["arrows","\u5411\u304D"],!Uh()&&["E","\u64AE\u5F71"],["Escape","\u7D42\u4E86"])}function Uh(){let{zoom:n,focus:t}=Q.partial.photo;return Math.abs(n-50)>1?"\u30BA\u30FC\u30E0\u3092 50 mm \u3078":Math.abs(t-8)>.15?"\u7126\u70B9\u3092 \u221E \u306E\u76EE\u76DB 8 \u3078":Math.abs(_t.yaw)>.062?_t.yaw>0?"\u53F3\u3078":"\u5DE6\u3078":Math.abs(_t.pitch+.225)>.045?_t.pitch>-.225?"\u5C11\u3057\u4E0B\u3078":"\u5C11\u3057\u4E0A\u3078":""}function wm(){dr||jt.fx("shutter");let n=Q.day;Q.pending=dr||If(ee,n),Q.frames??={},Q.frames[n]=n===3?[.5,.5]:[.5+_t.yaw*.6,(n===2?.62:.5)+(_t.pitch+.225)],dr=null,ee.u.photo.value=0,He(),id()}function id(){ed([...Q.photos,Q.pending],"photo",()=>{Q.photos.push(Q.pending),delete Q.pending,delete Q.negative;let n=mr.lines;Lm(),Fh=null,Si(n,()=>Be("walk"))})}function Om(){[Q.pending,Q.negative]=[Q.negative,Q.pending],He(),jt.fx("shutter"),id()}function PM(n){let t=()=>Be("walk"),e=i=>Si([i],t);if(Ns[n])Q.records.includes(n)||(Q.records.push(n),_o()),Si(Ns[n],t);else if(n==="album"&&Q.photos.length)ed(Q.photos,"browse",t);else if(n==="case"&&Q.records.includes("4-3"))Si(_f,t);else if(n==="prints"&&Q.records.includes("4-4"))Dm(t);else if(Ae.lab){let i=ei[7].find(s=>s.id===n);ei[7].indexOf(i)<Q.step?Si(i.lines,t):e("\u5F85\u6A5F\u4E2D\u3002\u3072\u3068\u3064\u524D\u306E\u8A18\u9332\u304B\u3089\u9806\u306B\u8A8D\u8A3C\u3059\u308B\u3088\u3046\u3060\u3002")}else e({radio:"\u53D7\u4FE1\u5F85\u6A5F\u4E2D\u3002\u96D1\u97F3\u304C\u3072\u3069\u3044\u3002",camera:Q.photos.length===Q.day?"\u4ECA\u65E5\u306E\u4E00\u679A\u306F\u64AE\u308A\u7D42\u3048\u305F\u3002":"\u64AE\u5F71\u306E\u524D\u306B\u3001\u6E08\u307E\u305B\u308B\u3053\u3068\u304C\u3042\u308B\u3002",bed:"\u307E\u3060\u4ED5\u4E8B\u304C\u6B8B\u3063\u3066\u3044\u308B\u3002",album:"\u307E\u3060\u8A18\u9332\u306F\u306A\u3044\u3002",window:"\u5869\u304C\u3053\u3073\u308A\u3064\u3044\u305F\u7A93\u3002\u98A8\u304C\u5439\u304F\u3068\u5C0F\u3055\u304F\u9CF4\u308B\u3002",motor:"\u8033\u3092\u8FD1\u3065\u3051\u308B\u3068\u3001\u5225\u306E\u97F3\u304C\u91CD\u306A\u3063\u3066\u3044\u308B\u6C17\u304C\u3059\u308B\u3002",gate:"\u6249\u306F\u9589\u307E\u3063\u3066\u3044\u308B\u3002",pantry:"\u7F36\u8A70\u306E\u84CB\u306B\u3001\u4E00\u65E5\u305A\u3064\u65E5\u4ED8\u304C\u632F\u3063\u3066\u3042\u308B\u3002",sink:"\u6C34\u53D7\u3051\u306B\u767D\u3044\u5869\u306E\u7D50\u6676\u304C\u3064\u3044\u3066\u3044\u308B\u3002",ticket:"\u4ED6\u4EBA\u306E\u79C1\u7269\u3060\u3002\u305D\u3063\u3068\u3057\u3066\u304A\u3053\u3046\u3002",pier:"\u6B21\u306E\u8239\u306E\u59FF\u306F\u306A\u3044\u3002",north:"\u6F6E\u4F4D\u8A08\u3002\u6700\u3082\u9AD8\u3044\u76EE\u76DB\u308A\u306F\u8D64\u304F\u5857\u3089\u308C\u3066\u3044\u308B\u3002"}[n]||"\u4ECA\u306F\u89E6\u3089\u305A\u306B\u304A\u3053\u3046\u3002")}function IM(){mn("warp",()=>{Be("walk"),He()}),Ft("card").innerHTML="",Ft("card").style.opacity=0,re("card"),jt.fx("creak");for(let n=0;n<5;n++)jt.play(_t.top?385:560,118,.22,.23,"noise","se",.13+n*.23)}function LM(n){if(!Kt(Q,"board"))return di("\u6307\u793A\u66F8\u3092\u53D7\u3051\u53D6\u3063\u3066\u304B\u3089\u8CB8\u51FA\u68DA\u3078\u3002");let t=n.startsWith("tool-")?n.slice(5):null,e=t?or(t):n;function i(r){if(Q.spent.includes(r))return Ee.message("\u4ECA\u65E5\u306F\u4F7F\u3044\u5207\u3063\u305F\u3002");let o=r==="all",a=(o?ar(Q).filter(c=>hn[e].includes(c)):[r]).filter(c=>!Q.bag.includes(c)&&!Q.spent.includes(c));!o&&Q.bag.includes(r)?(Q.bag=Q.bag.filter(c=>c!==r),Ee.message(xi[r]+" \u3092\u623B\u3057\u305F\u3002",.8)):(Q.bag.push(...a),o||Ee.message(xi[r]+" \u3092\u643A\u884C\u3059\u308B\u3002",.8)),jt.fx("metal"),zh(),He();let l=ro(Q).find(c=>a.some(h=>c.id==="tool-"+h));!o&&!l||(Bh(),Be("walk"),l?Nm(l):di(a.length?"\u643A\u884C\u3000"+a.map(c=>xi[c]).join(" \u30FB "):"\u3053\u306E\u68DA\u306E\u5FC5\u8981\u54C1\u306F\u63C3\u3063\u305F\u3002"))}Be("bench"),Mo=!1,mo=0,document.exitPointerLock?.();let s={id:e,work:"rack",key:e,initial:t||"all",take:i,label:e==="homeRack"?"\u5BBF\u820E\u3000\uFF0F\u3000\u8CB8\u51FA\u68DA":"\u897F\u5009\u5EAB\u3000\uFF0F\u3000\u8CB8\u51FA\u68DA"};Ee=new Va(s,Q,ee,jt,He,()=>{})}function Bm(){if(ii.ride){ii.toggle(),He();return}if(!Fi)return;let n=Fi.id;if(Fi.leisure)return Ne.enter(n,xo,()=>{Be("leisure"),Mo=!1,n==="deck"||n==="journal"?(mo=0,document.exitPointerLock?.()):ms||bo()});if(n==="up"||n==="down")return di("\u968E\u6BB5\u306E\u5165\u53E3\u307E\u3067\u6B69\u3044\u3066\u9032\u3080");if(n==="bike"){if(!Q.bikeNote)return Q.bikeNote=!0,ii.sync(),He(),Si(["\u30CF\u30F3\u30C9\u30EB\u306E\u7D19\u7247>\u304A\u4ED5\u4E8B\u306B\u304A\u4F7F\u3044\u304F\u3060\u3055\u3044\u3002\u30D9\u30EB\u306F\u9CF4\u308A\u307E\u3059\u3002","\u6628\u65E5\u3001\u3053\u3053\u306B\u306F\u4F55\u3082\u306A\u304B\u3063\u305F\u3002\u2026\u2026\u307E\u3060\u30B5\u30C9\u30EB\u304C\u6E29\u304B\u3044\u3002"],()=>Be("walk"));ii.toggle(),He();return}if(n==="board"&&Kt(Q,"board"))return td();if(n==="echo")return Si(["\u300C008\u300D\u3002\u888B\u306E\u5E95\u306B\u5165\u308C\u305F\u306F\u305A\u306A\u306E\u306B\u3002"],()=>Be("walk"));if(hn[n]||n.startsWith("tool-"))return LM(n);let t=ro(Q).find(i=>i.id===n);if(!t)return PM(n);let e=vf(Q,t);if(e.length)return Q.pin=t.key,di(e.map(i=>xi[i]).join("\u30FB")+" \u304C\u8981\u308B\u3002"+(or(e[0])==="homeRack"?"\u5BBF\u820E":"\u897F\u5009\u5EAB")+"\u306E\u68DA\u3078\u3002",4400);Nm(t)}function km(){let n=Oh(),t=vf(Q,n),e=t.length?or(t[0]):n.id,i=["lens","camera"].includes(e),s=i&&!_t.top?"up":!i&&_t.top?"down":e,r=Ae.targets.find(u=>u.id===s),o=Ft("guide");if(o.innerHTML="",Fi=ii.ride?null:_t.interact(Ae,s)||!Ae.lab&&Ne.suggest(),Ft("hint").classList.toggle("outingHint",!!Fi?.leisure),Ft("hint").textContent=ii.ride?"\uFF37 \u6F15\u3050\u3000\uFF33 \u5236\u52D5\u3000\uFF21 \uFF24 \u65CB\u56DE\u3000\uFF22 \u30D9\u30EB\u3000\uFF25 \u964D\u308A\u308B":Fi?["up","down"].includes(Fi.id)?"\u5165\u53E3\u306B\u9032\u3080\u3000\uFF0F\u3000"+Fi.label:"\uFF25\u3000"+(Fi.id===e&&n.fx==="photo"?"\u30AB\u30E1\u30E9\u3092\u69CB\u3048\u308B":Fi.label):"",!r||Fi?.id===s)return;let a=r.v.clone(),l=ee.cam.position.distanceTo(a);if(!Ae.lab&&!_t.top)for(let[u,f,p,g]of[[0,12,8,5],[20,-5,5,4.5],[-20,-5,5,4.5]]){let x=(_,v)=>Math.abs(_-u)<p&&Math.abs(v-f)<g,d=x(_t.x,_t.z),m=x(a.x,a.z);if(d!==m&&(d||_t.z<f+g+.6||Math.abs(_t.x-u)>1.9)){if(!d&&_t.z<f+g+.6){let _=u+(_t.x>u?1:-1)*(p+1.6);Math.abs(_t.x-u)<p+.6&&_t.z<f-g?a.set(_,7.5,f-g-1.25):Math.abs(_t.x-u)>p?a.set(_,7.5,f+g+1.85):a.set(u,7.45,f+g-.49)}else a.set(u,7.45,f+g+(d?1.4:.65));break}}s==="up"&&_t.z<-10&&a.set(_t.x>0?5.6:-5.6,7.5,-8),ee.cam.updateMatrixWorld();let c=a.clone().sub(ee.cam.position),h=ee.cam.getWorldDirection(new we).dot(c)<0;a.project(ee.cam),h&&(a.x=-Math.sign(a.x||1)*2,a.y=0),o.style.left=kt(50+a.x*50,5,95)+"%",o.style.top=kt(50-a.y*50,15,86)+"%",o.innerHTML=(a.x<-.93?"\u25C2":a.x>.93?"\u25B8":"\u25C7")+(l>4?"<br>"+Math.ceil(l)+" m":"")}function DM(){Be("choose"),pr=0,zm()}function zm(){re("talk"),Ft("talk").innerHTML="<strong>\u8FD4\u7B54\u3092\u9078\u3076\u3000\u3000\uFF21\u30FB\uFF24 \uFF0F \uFF25</strong>"+["\u5354\u529B\u3059\u308B","\u6B62\u3081\u308B"].map((n,t)=>'<b class="'+(t===pr?"selected":"")+'">'+(t===pr?"\u25B8 ":"")+n+"</b>").join("")}function NM(){pr?Si(["\u6B62\u3081\u307E\u3059\u3002\u8857\u306E\u4EBA\u305F\u3061\u3060\u3063\u3066\u3001\u307F\u3093\u306A\u304C\u6D77\u3092\u6C5A\u3057\u305F\u308F\u3051\u3058\u3083\u306A\u3044\u3002\u50D5\u306F\u4EBA\u985E\u306E\u5074\u306B\u7ACB\u3061\u307E\u3059\u3002","\u6D77\u306E\u7BA1\u7406\u8005>\u305D\u3046\u304B\u3002\u2026\u2026\u3061\u306A\u307F\u306B\u3001\u3053\u3061\u3089\u304C\u521D\u6708\u306E\u304A\u7D66\u6599\u3002"],()=>mn("cash",()=>Si(["\u2026\u2026\u3002","\u4F55\u6642\u51FA\u52E4\u3067\u3059\u304B\u3002","\u6D77\u306E\u7BA1\u7406\u8005>\u4EBA\u985E\u306F\uFF1F","\u5F15\u304D\u7D99\u304E\u307E\u3059\u3002"],Tm))):Si(["\u5354\u529B\u3057\u307E\u3059\u3002\u3072\u3068\u307E\u305A\u3001\u514D\u8A31\u306F\u666E\u901A\u8ECA\u3067\u3059\u3002","\u6D77\u306E\u7BA1\u7406\u8005>\u5927\u4E08\u592B\u3002\u9BE8\u306F\u30AA\u30FC\u30C8\u30DE\u3060\u3002"],Tm)}function Tm(){jt.fx("gate"),Dh("\u5730\u4E0A\u9032\u51FA\u8A08\u753B","\u4F5C\u6226\u540D\u3000\u3000\u5206\u5225\u53CE\u96C6",()=>{po||(po=H0(ee.scene)),Ui.root.visible=!1,ee.dome.visible=!0,po.root.visible=!0,xo=6,ee.lighting(6),Kf=0,Oi=0,Gm()},2.8)}function Gm(){if(Oi===5){mn("outro",()=>{Q.clear=!0,_o(),Dh("\u51EA\u5F85\u3061\u306E\u706F\u53F0",`THE STILLWATER LIGHT

\u81E8\u6642\u89B3\u6E2C\u54E1\u3000\u6B63\u793E\u54E1\u767B\u7528

\u539F\u6848\u3000\u706F\u53F0\u30D0\u30A4\u30C8\u3000\u3000\u5236\u4F5C\u3000Codex
\u97F3\u697D\u3000\u30AA\u30EA\u30B8\u30CA\u30EB\u5408\u6210\u97F3\u6E90\u3000\u3000\u63CF\u753B\u3000Three.js

\u7D42\u3000\u3000\uFF0F\u3000\u3000\uFF25\u3000\u30BF\u30A4\u30C8\u30EB\u3078`,kh,19)});return}jt.fx(Oi%2?"bot":"call"),mn("city",()=>Si(T0[Oi],()=>{Oi++,Gm()}))}function nd(n){if(pn||!Bi||je){n==="Escape"&&pn?yo():n==="Escape"&&je?Zf():(pn!=="settings"||n==="KeyE")&&X0(n);return}if(!["pocket","warp"].includes(mt)){if(n==="KeyP"&&["aim","bench","instrument","paper","album","leisure"].includes(mt)){Xa();return}if(mt==="leisure")return Ne.key(n);if(mt==="paper"){if(n==="Tab"||n==="Escape")RM();else if(bi[n]||n==="KeyE"){let[t,e]=bi[n]||[0,0];Yf(Q,-e,t),jt.fx(t?"page":"ui")}return}if(mt==="walk"&&Mi[n]){sd(n),us(n,!0);return}if(mt==="walk"){if(n==="Tab")return td();if(n==="KeyB"&&ii.ride)return jt.fx("bell");if(n==="KeyR"&&Fi?.id==="bike"&&Q.bikeNote)return Q.bike.loaded=!Q.bike.loaded&&Q.bag.length>0,ii.sync(),He(),jt.fx("fold"),di(Q.bike.loaded?"\u8377\u53F0\u3068\u304B\u3054\u306B\u8F09\u305B\u305F\u3002":"\u8377\u7269\u306F\u624B\u5143\u306B\u3042\u308B\u3002")}if(n==="Escape"&&["bench","aim","instrument","album"].includes(mt)){if(Ee?.data.carry){let t=Ee.data.carry;Ee.data.carry=null,Ee.inputKeys.select(t),Ee.inputKeys.sync(),jt.fx("click"),He();return}mt==="album"&&(Fh=null),Bh(),He(),Be("walk"),_t.view(Ae),di("\u9014\u4E2D\u7D4C\u904E\u3092\u8A18\u9332\u3057\u307E\u3057\u305F");return}if(n==="Escape"){Xa();return}if(mt==="bench"){Ee.inputKeys.key(n);return}if(mt==="aim"&&n!=="KeyE"){rd(n)&&us(n,!0);return}if(mt==="instrument"){(n==="KeyW"||n==="KeyS")&&us(n),Lh(n),mt==="instrument"&&He();return}if(mt==="album"){CM(n);return}if(mt==="choose"){["KeyA","KeyD","KeyW","KeyS","ArrowLeft","ArrowRight"].includes(n)&&(pr=1-pr,jt.fx("ui"),zm()),n==="KeyE"&&NM();return}if(n==="KeyE"){if(mt==="talk")Qf.advance(),mt==="walk"&&!ms&&bo();else if(mt==="walk")Bm();else if(mt==="intro"&&he>.8||mt==="card"&&he>.65)dn();else if(mt==="aim"){if(Uh())return di(Uh());Q.day===3?mn("whale",wm):wm()}}}}var vo="",Am=-1;function sd(n){let[t,e]=Mi[n];if(mt==="walk"&&ii.ride){ii.mouse(23*t,-23*e);return}let i=mt==="aim"?.014:.062;_t.yaw-=i*t,_t.pitch=kt(_t.pitch+i*e,-1.42,1.42),mt==="aim"&&(_t.yaw=kt(_t.yaw,-.24,.24),_t.pitch=kt(_t.pitch,-.5,.09),Object.assign(Q.partial.photo,{yaw:_t.yaw,pitch:_t.pitch}),vo="alignment")}function rd(n,t=!1){if(Mi[n])return sd(n),!0;if(!bi[n])return!1;let[e,i]=bi[n],s=Q.partial.photo;return e&&(s.focus=kt(s.focus+e*(t?1:.25),0,10),vo="focusRead"),i&&(s.zoom=kt(s.zoom+i*(t?5:1),25,70),vo="zoom"),ji-Am>.077&&(jt.fx("click"),Am=ji),!0}function UM(n){return mt==="leisure"&&Ne.layer&&bi[n]?.[1]?(Ne.layer.volume(bi[n][1]),!0):mt==="walk"&&Mi[n]?(sd(n),!0):mt==="aim"?rd(n):mt==="bench"?Ee.inputKeys.key(n,!0):mt==="instrument"?(Lh(n),!0):!1}document.addEventListener("keydown",n=>{Bi&&(n.code==="Tab"||Mi[n.code])&&!pn&&n.preventDefault(),!n.repeat&&(Bi||jt.init(),Bi&&!je&&j0(n.code),!je&&mt==="walk"&&["KeyW","KeyA","KeyS","KeyD","ShiftLeft","ShiftRight"].includes(n.code)&&_i.add(n.code),nd(n.code))});document.addEventListener("keyup",n=>{_i.delete(n.code),Uf(n.code),!je&&Ee?.dirty&&!Ee.disposed&&(Ee.write(),Ee.dirty=!1)});document.addEventListener("pointerlockchange",()=>{document.pointerLockElement?mo=performance.now():Bi&&!je&&mo&&(mo=0,mt==="paper"||mt==="aim"||mt==="leisure"&&["fish","seat"].includes(Ne.kind)?nd("Escape"):["bench","pocket","warp","leisure"].includes(mt)||Xa())});Ft("journal").onclick=n=>{if(je||Ne?.kind!=="journal")return;let t=n.target.closest("button");t?.dataset.close?Ne.leave():t?.dataset.fish&&Ne.page(+t.dataset.fish)};Ha.oncontextmenu=n=>n.preventDefault();Ha.onmousedown=n=>{if(!(!Bi||je)){if(mt==="leisure")return Ne.pointer(n,"down");if(mt==="walk"&&Fi?.leisure&&n.button===0)return Bm();if(Ee)return Ee.input("down",n);(mt==="walk"||mt==="aim")&&(Mo=!0,bo())}};document.onmouseup=n=>{Mo=!1,Ne?.mouseUp(),je||Ee?.input("up",n)};document.addEventListener("mousemove",n=>{if(!(!Bi||je)){if(mt==="leisure")return Ne.pointer(n,"move");if(Ee)return Ee.input("move",n);(document.pointerLockElement||Mo)&&(mt==="walk"&&ii.ride?ii.mouse(n.movementX,n.movementY):["walk","aim"].includes(mt)&&(_t.look(n.movementX,n.movementY,mt==="aim"),mt==="aim"&&(vo="alignment",Object.assign(Q.partial.photo,{yaw:_t.yaw,pitch:_t.pitch}))))}});document.addEventListener("wheel",n=>{if(!Bi||je)return;n.preventDefault();let t=Math.sign(n.deltaY);if(mt==="leisure")return Ne.pointer(n,"wheel");if(Ee)Ee.input("wheel",n);else if(mt==="paper")Yf(Q,t),jt.fx("ui");else if(mt==="aim"&&t){let e=n.shiftKey||n.buttons&2;rd(e?t>0?"KeyA":"KeyD":t>0?"KeyS":"KeyW",!0)}},{passive:!1});window.addEventListener("pagehide",()=>{Bi&&["walk","bench","paper","aim","leisure"].includes(mt)&&He()});window.addEventListener("blur",()=>{_i.clear(),bh(),Bi&&!je&&!ms&&Xa()});function jf(n){if(je)return;tm(n,UM),he+=n,ji+=n;let{cam:t,u:e}=ee,i=Q.day,s=mt==="aim"||mt==="whale"?2*Math.atan(28.3/Q.partial.photo.zoom)*180/Math.PI:Oi>=0?54:Ve.fov;t.fov!==s&&(t.fov=s,t.updateProjectionMatrix()),e.time.value=ji,ee.lighting(xo,n),Ye.beam.rotation.y=ji*.48,Ye.beam.visible=!oh(Q),e.beacon.value=+Ye.beam.visible,Ae.lab&&Oi<0&&Ui.update(ji),Oi>=0&&mt!=="card"&&(Kf+=n,po.update(Kf,Oi,t));let r=i===6&&Kt(Q,"static")?.033:0;if(mt==="walk")ii.ride?(ii.update(n),ji-Sm>4&&(He(),Sm=ji)):_t.update(n,Ae,r),!ii.ride&&!Ae.lab&&Math.abs(_t.x)<.99&&(_t.top?Math.abs(_t.z+10.7)<.76:_t.z<=-8.96&&_t.z>-10.6)?IM():km();else if(mt==="leisure")Ne.frame(n,ji);else if(mt==="warp")Ft("card").style.opacity=kt(Math.min(he,1.48-he)*2.52,0,1),!$i&&he>=.69&&(_t.top?_t.spawn(0,-7.65,Math.PI,0):_t.spawn(2.95,-12.25,.52,-.06,1),_t.view(Ae),$i++),he>=1.48&&dn();else if(mt==="bench")Ee.frame(n);else if(mt==="pocket")he>.236&&Be("walk");else if(mt==="still")he>2.5&&dn();else if(mt==="aim"){t.rotation.set(_t.pitch,_t.yaw,0,"YXZ");let u=Q.partial.photo;ee.defocus.value=Math.min(4,Math.ceil(Math.abs(u.focus-8))),e.photo.value=i===2?1:0,Fm();let f={zoom:"\xD7"+(u.zoom/35).toFixed(2)+"\u3000"+u.zoom+" mm",focusRead:"\u7126\u70B9 "+u.focus.toFixed(2),alignment:Uh()||"\u5408\u7126"};for(let[p,g]of Object.entries(f)){let x=Ft(p);x.textContent!==g&&(x.textContent=g),x.classList.toggle("lit",p===vo)}}else if(mt==="talk")Qf.update(n);else if(mt==="card")Ft("card").style.opacity=kt((Ih-he)*1.5,0,1),he>Ih&&dn();else if(mt==="intro"){let u=kt(he/14,0,1),f=69+142*(1-u)**1.28;ps.position.set(0,.68+Math.sin(ji*1.7)*.21,f),t.position.set(0,ps.position.y+2.1,f),t.lookAt(0,12,-14),u>=1&&dn()}else if(mt==="gate")Ye.doors.forEach((u,f)=>u.position.x=(f?1:-1)*(2.08+3.68*kt(he*.55,0,1))),t.position.z=-127-he*1.3,he>=3.4&&dn();else if(mt==="reveal")t.position.x=6.5+kt(he*.4,0,1)*1.17,t.rotation.set(-.08-.14*Math.sin(he*.65),-Math.PI/2+.36*Math.sin(he*1.2),0,"YXZ"),he>4.6&&dn();else if(mt==="whale"){go.run(he,ee);let u=kt((he-2.7)/7.7,0,1);t.rotation.set(-.25+Math.sin(u*Math.PI)*.52+Math.sin(ji*67)*(he>9?.059:0)*Ve.bob/100,.18-.36*u,0,"YXZ"),$i===0&&he>=2.8&&(jt.fx("call"),jt.play(270,1180,3,.74,"noise"),$i++),$i===1&&he>=6.4&&(dr=If(ee,3),Q.pending=dr,He(),jt.fx("shutter"),$i++),$i===2&&!Q.negative&&he>=6.94&&(Q.negative=_h(ee),He()),$i===2&&he>=9.2&&(jt.fx("splash"),$i++),he>=14&&(go.hide(),e.shadow.value=0,dn())}else mt==="contact"?(t.position.set(0,3+he*.44,-53-he*.31),t.lookAt(0,4+Math.min(7,he*1.53),-69),Ui.spot.intensity=kt(he-2,0,2)*99,!$i&&he>1.4&&(jt.fx("call"),$i++),he>6&&dn()):mt==="cash"?(t.position.set(0,3.3,-51),t.lookAt(0,2,-62),Ui.cash.visible=!0,Ui.cash.position.y=-9+9*kt((he-.82)*3,0,1),$i===0&&he>1.1&&(jt.fx("cash"),$i++),he>3.4&&dn()):(mt==="city"&&he>(Oi<2?3.9:1.5)||mt==="outro"&&he>8)&&dn();let o=!Ae.lab&&!_t.top&&Math.abs(_t.x)<8&&Math.abs(_t.z-12)<5,a=Oi>=0?"city":mt==="cash"||Ui?.cash.visible&&Ae.lab||mt==="whale"&&he<2.8?"cut":mt==="whale"?"tense":Rm,l=mt==="talk"||mt==="whale"||mt==="card"||Ee?.job.work==="radio"||mr?.id==="radio",c=Ae.lab||Oi>=0||mt==="intro";Ne.ambient(n,ji,o,l,c,mt==="walk"||mt==="leisure",xo),o&&Ne.music.deck.playing&&a!=="cut"&&(a="normal"),jt.update(a,ji,_t,i,!oh(Q),o,Ne.kind==="seat"&&i===5);let h=mt==="walk"&&Fi?.highlight;ee.draw(Ee||Ne.layer||h&&{scene:ee.scene,camera:t,highlight:h,elapsed:ji})}var Em=performance.now();function Vm(n){requestAnimationFrame(Vm);let t=Math.min(.1,(n-Em)/1e3);if(Em=n,!Bi){jt.ctx&&jt.update("title",n/1e3,null,1,!1,!1);return}je||jf(t)}kh();requestAnimationFrame(Vm);ms&&(window.qa={get data(){return{mode:mt,paused:je,day:Q?.day,k:Q?.step,job:Q&&Oh(),pos:_t?.save(),focus:Fi?.id,sceneId:Oi,choice:pr,photos:Q?.photos.length,clock:he,lines:Ft("talk").innerText,draws:ee?.renderer.info.render.calls}},get leisure(){return Ne},get bench(){return Ee},get bike(){return ii},get world(){return Ae},get player(){return _t},get graphics(){return ee},press:nd,step:jf,skip(){he=mt==="card"?Ih:mt==="whale"?13.99:20,jf(.04)},jump(n,t){let e=Sf();e.day=n,e.step=t,e.photos=Array(n-1+ +(t>ei[n].findIndex(i=>i.fx==="photo"))).fill("data:image/jpeg,"),Nh(ah(e))},get state(){return Q},save:()=>Na(Q),restore:wf,days:ei,aim(n,t,e){let i=Ae.targets.find(r=>r.id===e);_t.spawn(n,t,0,0,+(e==="down"||e==="camera"||e==="lens"||e==="tape4")),_t.view(Ae);let s=i.v.clone().sub(ee.cam.position);_t.yaw=Math.atan2(-s.x,-s.z),_t.pitch=Math.atan2(s.y,Math.hypot(s.x,s.z)),_t.view(Ae),km()}});})();
/*! For license information please see game.js.LEGAL.txt */
