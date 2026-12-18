(()=>{var yd=0,$h=1,vd=2;var jh=0,ta=1,Md=2,zr=3,gs=0,Nn=1,Un=2,Gs=0,kr=1,Vs=2,Qh=3,eu=4,bd=5;var Hs=100,Sd=101,wd=102,Td=103,Ad=104,Ed=200,Rd=201,Cd=202,Id=203,tu=204,nu=205,Pd=206,Ld=207,Dd=208,Nd=209,Ud=210,Fd=211,Od=212,Bd=213,zd=214,il=0,sl=1,rl=2,wr=3,ol=4,al=5,ll=6,cl=7,zl=0,kd=1,Gd=2,Ti=0,iu=1,su=2,ru=3,ou=4,au=5,lu=6,cu=7;var hu=300,Ws=301,Gr=302,kl=303,Gl=304,Tr=1e3,Mi=1001,hl=1002,Nt=1003,Vl=1004;var na=1005;var Dn=1006,Hl=1007;var Xi=1008;var Gn=1009,uu=1010,fu=1011,Vr=1012,Wl=1013,pi=1014,ei=1015,mi=1016,Xl=1017,ql=1018,Xs=1020,du=35902,pu=35899,mu=1021,gu=1022,gi=1023,zi=1026,qi=1027,Yl=1028,Kl=1029,xs=1030,Zl=1031;var Jl=1033,ia=33776,sa=33777,ra=33778,oa=33779,$l=35840,jl=35841,Ql=35842,ec=35843,tc=36196,nc=37492,ic=37496,sc=37488,rc=37489,aa=37490,oc=37491,ac=37808,lc=37809,cc=37810,hc=37811,uc=37812,fc=37813,dc=37814,pc=37815,mc=37816,gc=37817,xc=37818,_c=37819,yc=37820,vc=37821,Mc=36492,bc=36494,Sc=36495,wc=36283,Tc=36284,la=36285,Ac=36286;var bo=2300,ul=2301,el=2302,zh=2303,kh=2400,Gh=2401,Vh=2402;var Vd=3200;var Ec=0,Hd=1,Yi="",rn="srgb",So="srgb-linear",wo="linear",Et="srgb";var tl=7680;var Wd=519,Xd=512,qd=513,Yd=514,xu=515,Kd=516,Zd=517,_u=518,yu=519,vu=35044;var Mu="300 es",jn=2e3,Ar=2001;function im(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function sm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Er(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Jd(){let i=Er("canvas");return i.style.display="block",i}var Of={},Rr=null;function To(...i){let e="THREE."+i.shift();Rr?Rr("log",e,...i):console.log(e,...i)}function $d(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Je(...i){i=$d(i);let e="THREE."+i.shift();if(Rr)Rr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function je(...i){i=$d(i);let e="THREE."+i.shift();if(Rr)Rr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function xo(...i){let e=i.join(" ");e in Of||(Of[e]=!0,Je(...i))}function jd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Qd={[il]:il,[rl]:ll,[ol]:ol,[wr]:al,[sl]:sl,[ll]:rl,[cl]:cl,[al]:wr},bi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Bf=1234567,_o=Math.PI/180,Cr=180/Math.PI;function Ki(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(vn[i&255]+vn[i>>8&255]+vn[i>>16&255]+vn[i>>24&255]+"-"+vn[e&255]+vn[e>>8&255]+"-"+vn[e>>16&15|64]+vn[e>>24&255]+"-"+vn[t&63|128]+vn[t>>8&255]+"-"+vn[t>>16&255]+vn[t>>24&255]+vn[n&255]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]).toLowerCase()}function pt(i,e,t){return Math.max(e,Math.min(t,i))}function bu(i,e){return(i%e+e)%e}function rm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function om(i,e,t){return i!==e?(t-i)/(e-i):0}function yo(i,e,t){return(1-t)*i+t*e}function am(i,e,t,n){return yo(i,e,1-Math.exp(-t*n))}function lm(i,e=1){return e-Math.abs(bu(i,e*2)-e)}function cm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function hm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function um(i,e){return i+Math.floor(Math.random()*(e-i+1))}function fm(i,e){return i+Math.random()*(e-i)}function dm(i){return i*(.5-Math.random())}function pm(i){i!==void 0&&(Bf=i);let e=Bf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function mm(i){return i*_o}function gm(i){return i*Cr}function xm(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function _m(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Su(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ym(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,c*u,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*d,a*h,a*l);break;default:Je("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Rc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function wu(i,e){if(e.constructor===Float32Array)return i;let t=Rc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Tu(i,e){if(e.constructor===Float32Array)return i;let t=Rc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Fn={DEG2RAD:_o,RAD2DEG:Cr,generateUUID:Ki,clamp:pt,euclideanModulo:bu,mapLinear:rm,inverseLerp:om,lerp:yo,damp:am,pingpong:lm,smoothstep:cm,smootherstep:hm,randInt:um,randFloat:fm,randFloatSpread:dm,seededRandom:pm,degToRad:mm,radToDeg:gm,isPowerOfTwo:xm,ceilPowerOfTwo:_m,floorPowerOfTwo:Su,setQuaternionFromProperEuler:ym,normalize:Tu,denormalize:wu},pe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Si=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],v=r[o+3];if(u!==v||c!==f||l!==d||h!==g){let p=c*f+l*d+h*g+u*v;p<0&&(f=-f,d=-d,g=-g,v=-v,p=-p);let m=1-a;if(p<.9995){let _=Math.acos(p),M=Math.sin(_);m=Math.sin(m*_)/M,a=Math.sin(a*_)/M,c=c*m+f*a,l=l*m+d*a,h=h*m+g*a,u=u*m+v*a}else{c=c*m+f*a,l=l*m+d*a,h=h*m+g*a,u=u*m+v*a;let _=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=_,l*=_,h*=_,u*=_}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+h*u+c*d-l*f,e[t+1]=c*g+h*f+l*u-a*d,e[t+2]=l*g+h*d+a*f-c*u,e[t+3]=h*g-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:Je("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(zf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(zf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return mh.copy(this).projectOnVector(e),this.sub(mh)}reflect(e){return this.sub(mh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mh=new O,zf=new Si,st=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],v=s[0],p=s[3],m=s[6],_=s[1],M=s[4],y=s[7],E=s[2],A=s[5],x=s[8];return r[0]=o*v+a*_+c*E,r[3]=o*p+a*M+c*A,r[6]=o*m+a*y+c*x,r[1]=l*v+h*_+u*E,r[4]=l*p+h*M+u*A,r[7]=l*m+h*y+u*x,r[2]=f*v+d*_+g*E,r[5]=f*p+d*M+g*A,r[8]=f*m+d*y+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,g=t*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=u*v,e[1]=(s*l-h*n)*v,e[2]=(a*n-s*o)*v,e[3]=f*v,e[4]=(h*t-s*c)*v,e[5]=(s*r-a*t)*v,e[6]=d*v,e[7]=(n*c-l*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return xo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(gh.makeScale(e,t)),this}rotate(e){return xo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(gh.makeRotation(-e)),this}translate(e,t){return xo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(gh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},gh=new st,kf=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gf=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vm(){let i={enabled:!0,workingColorSpace:So,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Et&&(s.r=Bi(s.r),s.g=Bi(s.g),s.b=Bi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Et&&(s.r=Sr(s.r),s.g=Sr(s.g),s.b=Sr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Yi?wo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[So]:{primaries:e,whitePoint:n,transfer:wo,toXYZ:kf,fromXYZ:Gf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:e,whitePoint:n,transfer:Et,toXYZ:kf,fromXYZ:Gf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),i}var yt=vm();function Bi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Sr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var sr,fl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{sr===void 0&&(sr=Er("canvas")),sr.width=e.width,sr.height=e.height;let s=sr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=sr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Er("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Bi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Bi(t[n]/255)*255):t[n]=Bi(t[n]);return{data:t,width:e.width,height:e.height}}else return Je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Mm=0,Ir=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Mm++}),this.uuid=Ki(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(xh(s[o].image)):r.push(xh(s[o]))}else r=xh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function xh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?fl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Je("Texture: Unable to serialize Texture."),{})}var bm=0,_h=new O,Sn=class i extends bi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Mi,s=Mi,r=Dn,o=Xi,a=gi,c=Gn,l=i.DEFAULT_ANISOTROPY,h=Yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bm++}),this.uuid=Ki(),this.name="",this.source=new Ir(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(_h).x}get height(){return this.source.getSize(_h).y}get depth(){return this.source.getSize(_h).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Je(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==hu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Tr:e.x=e.x-Math.floor(e.x);break;case Mi:e.x=e.x<0?0:1;break;case hl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Tr:e.y=e.y-Math.floor(e.y);break;case Mi:e.y=e.y<0?0:1;break;case hl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Sn.DEFAULT_IMAGE=null;Sn.DEFAULT_MAPPING=hu;Sn.DEFAULT_ANISOTROPY=1;var zt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],v=c[2],p=c[6],m=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+p)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,y=(d+1)/2,E=(m+1)/2,A=(h+f)/4,x=(u+v)/4,b=(g+p)/4;return M>y&&M>E?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=A/n,r=x/n):y>E?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=A/s,r=b/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=x/r,s=b/r),this.set(n,s,r,t),this}let _=Math.sqrt((p-g)*(p-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(p-g)/_,this.y=(u-v)/_,this.z=(f-h)/_,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this.w=pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this.w=pt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},dl=class extends bi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new zt(0,0,e,t),this.scissorTest=!1,this.viewport=new zt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Sn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Dn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ir(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},wn=class extends dl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ao=class extends Sn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var pl=class extends Sn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Pt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,c,l,h,u,f,d,g,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,u,f,d,g,v,p)}set(e,t,n,s,r,o,a,c,l,h,u,f,d,g,v,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/rr.setFromMatrixColumn(e,0).length(),r=1/rr.setFromMatrixColumn(e,1).length(),o=1/rr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,g=a*h,v=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+g*l,t[5]=f-v*l,t[9]=-a*c,t[2]=v-f*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,g=l*h,v=l*u;t[0]=f+v*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=v+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,g=l*h,v=l*u;t[0]=f-v*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=v-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,d=o*u,g=a*h,v=a*u;t[0]=c*h,t[4]=g*l-d,t[8]=f*l+v,t[1]=c*u,t[5]=v*l+f,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,g=a*c,v=a*l;t[0]=c*h,t[4]=v-f*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+g,t[10]=f-v*u}else if(e.order==="XZY"){let f=o*c,d=o*l,g=a*c,v=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+v,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Sm,e,wm)}lookAt(e,t,n){let s=this.elements;return Hn.subVectors(e,t),Hn.lengthSq()===0&&(Hn.z=1),Hn.normalize(),rs.crossVectors(n,Hn),rs.lengthSq()===0&&(Math.abs(n.z)===1?Hn.x+=1e-4:Hn.z+=1e-4,Hn.normalize(),rs.crossVectors(n,Hn)),rs.normalize(),Ra.crossVectors(Hn,rs),s[0]=rs.x,s[4]=Ra.x,s[8]=Hn.x,s[1]=rs.y,s[5]=Ra.y,s[9]=Hn.y,s[2]=rs.z,s[6]=Ra.z,s[10]=Hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],v=n[6],p=n[10],m=n[14],_=n[3],M=n[7],y=n[11],E=n[15],A=s[0],x=s[4],b=s[8],P=s[12],I=s[1],D=s[5],G=s[9],Y=s[13],C=s[2],B=s[6],K=s[10],H=s[14],ae=s[3],Z=s[7],ne=s[11],se=s[15];return r[0]=o*A+a*I+c*C+l*ae,r[4]=o*x+a*D+c*B+l*Z,r[8]=o*b+a*G+c*K+l*ne,r[12]=o*P+a*Y+c*H+l*se,r[1]=h*A+u*I+f*C+d*ae,r[5]=h*x+u*D+f*B+d*Z,r[9]=h*b+u*G+f*K+d*ne,r[13]=h*P+u*Y+f*H+d*se,r[2]=g*A+v*I+p*C+m*ae,r[6]=g*x+v*D+p*B+m*Z,r[10]=g*b+v*G+p*K+m*ne,r[14]=g*P+v*Y+p*H+m*se,r[3]=_*A+M*I+y*C+E*ae,r[7]=_*x+M*D+y*B+E*Z,r[11]=_*b+M*G+y*K+E*ne,r[15]=_*P+M*Y+y*H+E*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],v=e[7],p=e[11],m=e[15],_=c*d-l*f,M=a*d-l*u,y=a*f-c*u,E=o*d-l*h,A=o*f-c*h,x=o*u-a*h;return t*(v*_-p*M+m*y)-n*(g*_-p*E+m*A)+s*(g*M-v*E+m*x)-r*(g*y-v*A+p*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],l=e[6],h=e[10];return t*(o*h-a*l)-n*(r*h-a*c)+s*(r*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],v=e[13],p=e[14],m=e[15],_=t*a-n*o,M=t*c-s*o,y=t*l-r*o,E=n*c-s*a,A=n*l-r*a,x=s*l-r*c,b=h*v-u*g,P=h*p-f*g,I=h*m-d*g,D=u*p-f*v,G=u*m-d*v,Y=f*m-d*p,C=_*Y-M*G+y*D+E*I-A*P+x*b;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/C;return e[0]=(a*Y-c*G+l*D)*B,e[1]=(s*G-n*Y-r*D)*B,e[2]=(v*x-p*A+m*E)*B,e[3]=(f*A-u*x-d*E)*B,e[4]=(c*I-o*Y-l*P)*B,e[5]=(t*Y-s*I+r*P)*B,e[6]=(p*y-g*x-m*M)*B,e[7]=(h*x-f*y+d*M)*B,e[8]=(o*G-a*I+l*b)*B,e[9]=(n*I-t*G-r*b)*B,e[10]=(g*A-v*y+m*_)*B,e[11]=(u*y-h*A-d*_)*B,e[12]=(a*P-o*D-c*b)*B,e[13]=(t*D-n*P+s*b)*B,e[14]=(v*M-g*E-p*_)*B,e[15]=(h*E-u*M+f*_)*B,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,g=r*u,v=o*h,p=o*u,m=a*u,_=c*l,M=c*h,y=c*u,E=n.x,A=n.y,x=n.z;return s[0]=(1-(v+m))*E,s[1]=(d+y)*E,s[2]=(g-M)*E,s[3]=0,s[4]=(d-y)*A,s[5]=(1-(f+m))*A,s[6]=(p+_)*A,s[7]=0,s[8]=(g+M)*x,s[9]=(p-_)*x,s[10]=(1-(f+v))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=rr.set(s[0],s[1],s[2]).length(),a=rr.set(s[4],s[5],s[6]).length(),c=rr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),hi.copy(this);let l=1/o,h=1/a,u=1/c;return hi.elements[0]*=l,hi.elements[1]*=l,hi.elements[2]*=l,hi.elements[4]*=h,hi.elements[5]*=h,hi.elements[6]*=h,hi.elements[8]*=u,hi.elements[9]*=u,hi.elements[10]*=u,t.setFromRotationMatrix(hi),n.x=o,n.y=a,n.z=c,this}makePerspective(e,t,n,s,r,o,a=jn,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),g,v;if(c)g=r/(o-r),v=o*r/(o-r);else if(a===jn)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Ar)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=jn,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),g,v;if(c)g=1/(o-r),v=o/(o-r);else if(a===jn)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===Ar)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},rr=new O,hi=new Pt,Sm=new O(0,0,0),wm=new O(1,1,1),rs=new O,Ra=new O,Hn=new O,Vf=new Pt,Hf=new Si,ki=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-pt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(pt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-pt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(pt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Vf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Vf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Hf.setFromEuler(this),this.setFromQuaternion(Hf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ki.DEFAULT_ORDER="XYZ";var Eo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Tm=0,Wf=new O,or=new Si,Pi=new Pt,Ca=new O,oo=new O,Am=new O,Em=new Si,Xf=new O(1,0,0),qf=new O(0,1,0),Yf=new O(0,0,1),Kf={type:"added"},Rm={type:"removed"},ar={type:"childadded",child:null},yh={type:"childremoved",child:null},on=class i extends bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tm++}),this.uuid=Ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new O,t=new ki,n=new Si,s=new O(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Pt},normalMatrix:{value:new st}}),this.matrix=new Pt,this.matrixWorld=new Pt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Eo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return or.setFromAxisAngle(e,t),this.quaternion.multiply(or),this}rotateOnWorldAxis(e,t){return or.setFromAxisAngle(e,t),this.quaternion.premultiply(or),this}rotateX(e){return this.rotateOnAxis(Xf,e)}rotateY(e){return this.rotateOnAxis(qf,e)}rotateZ(e){return this.rotateOnAxis(Yf,e)}translateOnAxis(e,t){return Wf.copy(e).applyQuaternion(this.quaternion),this.position.add(Wf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Xf,e)}translateY(e){return this.translateOnAxis(qf,e)}translateZ(e){return this.translateOnAxis(Yf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ca.copy(e):Ca.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),oo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(oo,Ca,this.up):Pi.lookAt(Ca,oo,this.up),this.quaternion.setFromRotationMatrix(Pi),s&&(Pi.extractRotation(s.matrixWorld),or.setFromRotationMatrix(Pi),this.quaternion.premultiply(or.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Kf),ar.child=e,this.dispatchEvent(ar),ar.child=null):je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Rm),yh.child=e,this.dispatchEvent(yh),yh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Kf),ar.child=e,this.dispatchEvent(ar),ar.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oo,e,Am),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oo,Em,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};on.DEFAULT_UP=new O(0,1,0);on.DEFAULT_MATRIX_AUTO_UPDATE=!0;on.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Oi=class extends on{constructor(){super(),this.isGroup=!0,this.type="Group"}},Cm={type:"move"},Pr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Oi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Oi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Oi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let v of e.hand.values()){let p=t.getJointPose(v,n),m=this._getHandJoint(l,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Cm)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Oi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ep={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},os={h:0,s:0,l:0},Ia={h:0,s:0,l:0};function vh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=yt.workingColorSpace){return this.r=e,this.g=t,this.b=n,yt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=yt.workingColorSpace){if(e=bu(e,1),t=pt(t,0,1),n=pt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=vh(o,r,e+1/3),this.g=vh(o,r,e),this.b=vh(o,r,e-1/3)}return yt.colorSpaceToWorking(this,s),this}setStyle(e,t=rn){function n(r){r!==void 0&&parseFloat(r)<1&&Je("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Je("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=rn){let n=ep[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Bi(e.r),this.g=Bi(e.g),this.b=Bi(e.b),this}copyLinearToSRGB(e){return this.r=Sr(e.r),this.g=Sr(e.g),this.b=Sr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=rn){return yt.workingToColorSpace(Mn.copy(this),e),Math.round(pt(Mn.r*255,0,255))*65536+Math.round(pt(Mn.g*255,0,255))*256+Math.round(pt(Mn.b*255,0,255))}getHexString(e=rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=yt.workingColorSpace){yt.workingToColorSpace(Mn.copy(this),t);let n=Mn.r,s=Mn.g,r=Mn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=yt.workingColorSpace){return yt.workingToColorSpace(Mn.copy(this),t),e.r=Mn.r,e.g=Mn.g,e.b=Mn.b,e}getStyle(e=rn){yt.workingToColorSpace(Mn.copy(this),e);let t=Mn.r,n=Mn.g,s=Mn.b;return e!==rn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(os),this.setHSL(os.h+e,os.s+t,os.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(os),e.getHSL(Ia);let n=yo(os.h,Ia.h,t),s=yo(os.s,Ia.s,t),r=yo(os.l,Ia.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mn=new Qe;Qe.NAMES=ep;var Ro=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Qe(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Gi=class extends on{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ki,this.environmentIntensity=1,this.environmentRotation=new ki,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ui=new O,Li=new O,Mh=new O,Di=new O,lr=new O,cr=new O,Zf=new O,bh=new O,Sh=new O,wh=new O,Th=new zt,Ah=new zt,Eh=new zt,Fi=class i{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ui.subVectors(e,t),s.cross(ui);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ui.subVectors(s,t),Li.subVectors(n,t),Mh.subVectors(e,t);let o=ui.dot(ui),a=ui.dot(Li),c=ui.dot(Mh),l=Li.dot(Li),h=Li.dot(Mh),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Di)===null?!1:Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Di)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Di.x),c.addScaledVector(o,Di.y),c.addScaledVector(a,Di.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Th.setScalar(0),Ah.setScalar(0),Eh.setScalar(0),Th.fromBufferAttribute(e,t),Ah.fromBufferAttribute(e,n),Eh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Th,r.x),o.addScaledVector(Ah,r.y),o.addScaledVector(Eh,r.z),o}static isFrontFacing(e,t,n,s){return ui.subVectors(n,t),Li.subVectors(e,t),ui.cross(Li).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ui.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),ui.cross(Li).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;lr.subVectors(s,n),cr.subVectors(r,n),bh.subVectors(e,n);let c=lr.dot(bh),l=cr.dot(bh);if(c<=0&&l<=0)return t.copy(n);Sh.subVectors(e,s);let h=lr.dot(Sh),u=cr.dot(Sh);if(h>=0&&u<=h)return t.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),t.copy(n).addScaledVector(lr,o);wh.subVectors(e,r);let d=lr.dot(wh),g=cr.dot(wh);if(g>=0&&d<=g)return t.copy(r);let v=d*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(cr,a);let p=h*g-d*u;if(p<=0&&u-h>=0&&d-g>=0)return Zf.subVectors(r,s),a=(u-h)/(u-h+(d-g)),t.copy(s).addScaledVector(Zf,a);let m=1/(p+v+f);return o=v*m,a=f*m,t.copy(n).addScaledVector(lr,o).addScaledVector(cr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},wi=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(fi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(fi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=fi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,fi):fi.fromBufferAttribute(r,o),fi.applyMatrix4(e.matrixWorld),this.expandByPoint(fi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Pa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Pa.copy(n.boundingBox)),Pa.applyMatrix4(e.matrixWorld),this.union(Pa)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,fi),fi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ao),La.subVectors(this.max,ao),hr.subVectors(e.a,ao),ur.subVectors(e.b,ao),fr.subVectors(e.c,ao),as.subVectors(ur,hr),ls.subVectors(fr,ur),Cs.subVectors(hr,fr);let t=[0,-as.z,as.y,0,-ls.z,ls.y,0,-Cs.z,Cs.y,as.z,0,-as.x,ls.z,0,-ls.x,Cs.z,0,-Cs.x,-as.y,as.x,0,-ls.y,ls.x,0,-Cs.y,Cs.x,0];return!Rh(t,hr,ur,fr,La)||(t=[1,0,0,0,1,0,0,0,1],!Rh(t,hr,ur,fr,La))?!1:(Da.crossVectors(as,ls),t=[Da.x,Da.y,Da.z],Rh(t,hr,ur,fr,La))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ni),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ni=[new O,new O,new O,new O,new O,new O,new O,new O],fi=new O,Pa=new wi,hr=new O,ur=new O,fr=new O,as=new O,ls=new O,Cs=new O,ao=new O,La=new O,Da=new O,Is=new O;function Rh(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Is.fromArray(i,r);let a=s.x*Math.abs(Is.x)+s.y*Math.abs(Is.y)+s.z*Math.abs(Is.z),c=e.dot(Is),l=t.dot(Is),h=n.dot(Is);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var tn=new O,Na=new pe,Im=0,Qn=class extends bi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Im++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=vu,this.updateRanges=[],this.gpuType=ei,this.version=0,this._normalizationScale=e!==void 0?Rc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Na.fromBufferAttribute(this,t),Na.applyMatrix3(e),this.setXY(t,Na.x,Na.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix3(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix4(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyNormalMatrix(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.transformDirection(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):wu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Tu(e,this.array)}};var Co=class extends Qn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Io=class extends Qn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var bt=class extends Qn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Pm=new wi,lo=new O,Ch=new O,hs=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Pm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;lo.subVectors(e,this.center);let t=lo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(lo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ch.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(lo.copy(e.center).add(Ch)),this.expandByPoint(lo.copy(e.center).sub(Ch))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Lm=0,$n=new Pt,Ih=new on,dr=new O,Wn=new wi,co=new wi,un=new O,fn=class i extends bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Lm++}),this.uuid=Ki(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(im(e)?Io:Co)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new st().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return $n.makeRotationFromQuaternion(e),this.applyMatrix4($n),this}rotateX(e){return $n.makeRotationX(e),this.applyMatrix4($n),this}rotateY(e){return $n.makeRotationY(e),this.applyMatrix4($n),this}rotateZ(e){return $n.makeRotationZ(e),this.applyMatrix4($n),this}translate(e,t,n){return $n.makeTranslation(e,t,n),this.applyMatrix4($n),this}scale(e,t,n){return $n.makeScale(e,t,n),this.applyMatrix4($n),this}lookAt(e){return Ih.lookAt(e),Ih.updateMatrix(),this.applyMatrix4(Ih.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(dr).negate(),this.translate(dr.x,dr.y,dr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new bt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Wn.setFromBufferAttribute(r),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,Wn.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,Wn.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(Wn.min),this.boundingBox.expandByPoint(Wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(Wn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];co.setFromBufferAttribute(a),this.morphTargetsRelative?(un.addVectors(Wn.min,co.min),Wn.expandByPoint(un),un.addVectors(Wn.max,co.max),Wn.expandByPoint(un)):(Wn.expandByPoint(co.min),Wn.expandByPoint(co.max))}Wn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)un.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(un));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)un.fromBufferAttribute(a,l),c&&(dr.fromBufferAttribute(e,l),un.add(dr)),s=Math.max(s,n.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Qn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let P=0;P<n.count;P++)a[P]=new O,c[P]=new O;let h=new O,u=new O,f=new O,d=new pe,g=new pe,v=new pe,p=new O,m=new O;function _(P,I,D){l[P]=l[I]=l[D]=1,h.fromBufferAttribute(n,P),u.fromBufferAttribute(n,I),f.fromBufferAttribute(n,D),d.fromBufferAttribute(r,P),g.fromBufferAttribute(r,I),v.fromBufferAttribute(r,D),u.sub(h),f.sub(h),g.sub(d),v.sub(d);let G=1/(g.x*v.y-v.x*g.y);isFinite(G)&&(p.copy(u).multiplyScalar(v.y).addScaledVector(f,-g.y).multiplyScalar(G),m.copy(f).multiplyScalar(g.x).addScaledVector(u,-v.x).multiplyScalar(G),a[P].add(p),a[I].add(p),a[D].add(p),c[P].add(m),c[I].add(m),c[D].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let P=0,I=M.length;P<I;++P){let D=M[P],G=D.start,Y=D.count;for(let C=G,B=G+Y;C<B;C+=3)_(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let y=new O,E=new O,A=new O,x=new O;function b(P){A.fromBufferAttribute(s,P),x.copy(A);let I=a[P];y.copy(I),y.sub(A.multiplyScalar(A.dot(I))).normalize(),E.crossVectors(x,I);let G=E.dot(c[P])<0?-1:1;o.setXYZW(P,y.x,y.y,y.z,G)}for(let P=0,I=n.count;P<I;++P)l[P]&&b(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Qn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new O,r=new O,o=new O,a=new O,c=new O,l=new O,h=new O,u=new O;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),v=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,p),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)un.fromBufferAttribute(e,t),un.normalize(),e.setXYZ(t,un.x,un.y,un.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,g=0;for(let v=0,p=c.length;v<p;v++){a.isInterleavedBufferAttribute?d=c[v]*a.data.stride+a.offset:d=c[v]*h;for(let m=0;m<h;m++)f[g++]=l[d++]}return new Qn(f,h,u)}if(this.index===null)return Je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ml=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=vu,this.updateRanges=[],this.version=0,this.uuid=Ki()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Jf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Jf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Jf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ki()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Ln=new O,Po=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Rc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ln.fromBufferAttribute(this,t),Ln.applyMatrix4(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ln.fromBufferAttribute(this,t),Ln.applyNormalMatrix(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ln.fromBufferAttribute(this,t),Ln.transformDirection(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){To("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Qn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){To("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):wu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Tu(e,this.data.array)}},Ph=new O,Dm=new O,Nm=new st,di=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ph.subVectors(n,t).cross(Dm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Ph),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Nm.getNormalMatrix(e),s=this.coplanarPoint(Ph).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Um=0,Vi=class extends bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=Ki(),this.name="",this.type="Material",this.blending=kr,this.side=gs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tu,this.blendDst=nu,this.blendEquation=Hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qe(0,0,0),this.blendAlpha=0,this.depthFunc=wr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=tl,this.stencilZFail=tl,this.stencilZPass=tl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Je(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new di().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new pe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Lr=class extends Vi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Qe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},pr,ho=new O,mr=new O,gr=new O,xr=new pe,uo=new pe,tp=new Pt,Ua=new O,fo=new O,Fa=new O,$f=new pe,Lh=new pe,jf=new pe,Lo=class extends on{constructor(e=new Lr){if(super(),this.isSprite=!0,this.type="Sprite",pr===void 0){pr=new fn;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ml(t,5);pr.setIndex([0,1,2,0,2,3]),pr.setAttribute("position",new Po(n,3,0,!1)),pr.setAttribute("uv",new Po(n,2,3,!1))}this.geometry=pr,this.material=e,this.center=new pe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&je('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),mr.setFromMatrixScale(this.matrixWorld),tp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),gr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&mr.multiplyScalar(-gr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Oa(Ua.set(-.5,-.5,0),gr,o,mr,s,r),Oa(fo.set(.5,-.5,0),gr,o,mr,s,r),Oa(Fa.set(.5,.5,0),gr,o,mr,s,r),$f.set(0,0),Lh.set(1,0),jf.set(1,1);let a=e.ray.intersectTriangle(Ua,fo,Fa,!1,ho);if(a===null&&(Oa(fo.set(-.5,.5,0),gr,o,mr,s,r),Lh.set(0,1),a=e.ray.intersectTriangle(Ua,Fa,fo,!1,ho),a===null))return;let c=e.ray.origin.distanceTo(ho);c<e.near||c>e.far||t.push({distance:c,point:ho.clone(),uv:Fi.getInterpolation(ho,Ua,fo,Fa,$f,Lh,jf,new pe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Oa(i,e,t,n,s,r){xr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(uo.x=r*xr.x-s*xr.y,uo.y=s*xr.x+r*xr.y):uo.copy(xr),i.copy(e),i.x+=uo.x,i.y+=uo.y,i.applyMatrix4(tp)}var Ui=new O,Dh=new O,Ba=new O,za=new O,gl=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ui)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ui.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ui.copy(this.origin).addScaledVector(this.direction,t),Ui.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Dh.copy(e).add(t).multiplyScalar(.5),Ba.copy(t).sub(e).normalize(),za.copy(this.origin).sub(Dh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ba),a=za.dot(this.direction),c=-za.dot(Ba),l=za.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let v=1/h;u*=v,f*=v,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Dh).addScaledVector(Ba,f),d}intersectSphere(e,t){if(e.radius<0)return null;Ui.subVectors(e.center,this.origin);let n=Ui.dot(this.direction),s=Ui.dot(Ui)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ui)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,u=e.x-o.x,f=e.y-o.y,d=e.z-o.z,g=t.x-o.x,v=t.y-o.y,p=t.z-o.z,m=n.x-o.x,_=n.y-o.y,M=n.z-o.z,y=Math.abs(c),E=Math.abs(l),A=Math.abs(h),x,b,P,I,D,G,Y,C,B,K,H,ae;if(y>=E&&y>=A?(P=c,G=u,B=g,ae=m,c>=0?(x=l,b=h,I=f,D=d,Y=v,C=p,K=_,H=M):(x=h,b=l,I=d,D=f,Y=p,C=v,K=M,H=_)):E>=A?(P=l,G=f,B=v,ae=_,l>=0?(x=h,b=c,I=d,D=u,Y=p,C=g,K=M,H=m):(x=c,b=h,I=u,D=d,Y=g,C=p,K=m,H=M)):(P=h,G=d,B=p,ae=M,h>=0?(x=c,b=l,I=u,D=f,Y=g,C=v,K=m,H=_):(x=l,b=c,I=f,D=u,Y=v,C=g,K=_,H=m)),P===0)return null;let Z=x/P,ne=b/P,se=1/P,Ee=I-Z*G,Ge=D-ne*G,T=Y-Z*B,F=C-ne*B,z=K-Z*ae,q=H-ne*ae,J=z*F-q*T,ce=Ee*q-Ge*z,Ne=T*Ge-F*Ee;if(s){if(J<0||ce<0||Ne<0)return null}else if((J<0||ce<0||Ne<0)&&(J>0||ce>0||Ne>0))return null;let Ue=J+ce+Ne;if(Ue===0)return null;let De=se*(J*G+ce*B+Ne*ae);return(Ue>0?De<0:De>0)?null:this.at(De/Ue,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},kt=class extends Vi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ki,this.combine=zl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Qf=new Pt,Ps=new gl,ka=new hs,ed=new O,Ga=new O,Va=new O,Ha=new O,Nh=new O,Wa=new O,td=new O,Xa=new O,Tn=class extends on{constructor(e=new fn,t=new kt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Wa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Nh.fromBufferAttribute(u,e),o?Wa.addScaledVector(Nh,h):Wa.addScaledVector(Nh.sub(t),h))}t.add(Wa)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ka.copy(n.boundingSphere),ka.applyMatrix4(r),Ps.copy(e.ray).recast(e.near),!(ka.containsPoint(Ps.origin)===!1&&(Ps.intersectSphere(ka,ed)===null||Ps.origin.distanceToSquared(ed)>(e.far-e.near)**2))&&(Qf.copy(r).invert(),Ps.copy(e.ray).applyMatrix4(Qf),!(n.boundingBox!==null&&Ps.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ps)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let p=f[g],m=o[p.materialIndex],_=Math.max(p.start,d.start),M=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let y=_,E=M;y<E;y+=3){let A=a.getX(y),x=a.getX(y+1),b=a.getX(y+2);s=qa(this,m,e,n,l,h,u,A,x,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let p=g,m=v;p<m;p+=3){let _=a.getX(p),M=a.getX(p+1),y=a.getX(p+2);s=qa(this,o,e,n,l,h,u,_,M,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let p=f[g],m=o[p.materialIndex],_=Math.max(p.start,d.start),M=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let y=_,E=M;y<E;y+=3){let A=y,x=y+1,b=y+2;s=qa(this,m,e,n,l,h,u,A,x,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let p=g,m=v;p<m;p+=3){let _=p,M=p+1,y=p+2;s=qa(this,o,e,n,l,h,u,_,M,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Fm(i,e,t,n,s,r,o,a){let c;if(e.side===Nn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===gs,a),c===null)return null;Xa.copy(a),Xa.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Xa);return l<t.near||l>t.far?null:{distance:l,point:Xa.clone(),object:i}}function qa(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Ga),i.getVertexPosition(c,Va),i.getVertexPosition(l,Ha);let h=Fm(i,e,t,n,Ga,Va,Ha,td);if(h){let u=new O;Fi.getBarycoord(td,Ga,Va,Ha,u),s&&(h.uv=Fi.getInterpolatedAttribute(s,a,c,l,u,new pe)),r&&(h.uv1=Fi.getInterpolatedAttribute(r,a,c,l,u,new pe)),o&&(h.normal=Fi.getInterpolatedAttribute(o,a,c,l,u,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new O,materialIndex:0};Fi.getNormal(Ga,Va,Ha,f.normal),h.face=f,h.barycoord=u}return h}var Do=class extends Sn{constructor(e=null,t=1,n=1,s,r,o,a,c,l=Nt,h=Nt,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var No=class extends Qn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},_r=new Pt,nd=new Pt,Ya=[],id=new wi,Om=new Pt,po=new Tn,mo=new hs,Ns=class extends Tn{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new No(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Om)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new wi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_r),id.copy(e.boundingBox).applyMatrix4(_r),this.boundingBox.union(id)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new hs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_r),mo.copy(e.boundingSphere).applyMatrix4(_r),this.boundingSphere.union(mo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(po.geometry=this.geometry,po.material=this.material,po.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mo.copy(this.boundingSphere),mo.applyMatrix4(n),e.ray.intersectsSphere(mo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,_r),nd.multiplyMatrices(n,_r),po.matrixWorld=nd,po.raycast(e,Ya);for(let o=0,a=Ya.length;o<a;o++){let c=Ya[o];c.instanceId=r,c.object=this,t.push(c)}Ya.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new No(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Do(new Float32Array(s*this.count),s,this.count,Yl,ei));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ls=new hs,Bm=new pe(.5,.5),Ka=new O,us=class{constructor(e=new di,t=new di,n=new di,s=new di,r=new di,o=new di){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=jn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],v=r[9],p=r[10],m=r[11],_=r[12],M=r[13],y=r[14],E=r[15];if(s[0].setComponents(l-o,d-h,m-g,E-_).normalize(),s[1].setComponents(l+o,d+h,m+g,E+_).normalize(),s[2].setComponents(l+a,d+u,m+v,E+M).normalize(),s[3].setComponents(l-a,d-u,m-v,E-M).normalize(),n)s[4].setComponents(c,f,p,y).normalize(),s[5].setComponents(l-c,d-f,m-p,E-y).normalize();else if(s[4].setComponents(l-c,d-f,m-p,E-y).normalize(),t===jn)s[5].setComponents(l+c,d+f,m+p,E+y).normalize();else if(t===Ar)s[5].setComponents(c,f,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ls.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ls.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ls)}intersectsSprite(e){Ls.center.set(0,0,0);let t=Bm.distanceTo(e.center);return Ls.radius=.7071067811865476+t,Ls.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ls)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ka.x=s.normal.x>0?e.max.x:e.min.x,Ka.y=s.normal.y>0?e.max.y:e.min.y,Ka.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ka)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},sd=new Pt,xl=class i{constructor(){this.coordinateSystem=jn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];sd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new us),n[s].setFromProjectionMatrix(sd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new us),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Uo=class extends Sn{constructor(e=[],t=Ws,n,s,r,o,a,c,l,h){super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Fo=class extends Sn{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Hi=class extends Sn{constructor(e,t,n=pi,s,r,o,a=Nt,c=Nt,l,h=zi,u=1){if(h!==zi&&h!==qi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ir(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Oo=class extends Hi{constructor(e,t=pi,n=Ws,s,r,o=Nt,a=Nt,c,l=zi){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Bo=class extends Sn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},fs=class i extends fn{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new bt(l,3)),this.setAttribute("normal",new bt(h,3)),this.setAttribute("uv",new bt(u,2));function g(v,p,m,_,M,y,E,A,x,b,P){let I=y/x,D=E/b,G=y/2,Y=E/2,C=A/2,B=x+1,K=b+1,H=0,ae=0,Z=new O;for(let ne=0;ne<K;ne++){let se=ne*D-Y;for(let Ee=0;Ee<B;Ee++){let Ge=Ee*I-G;Z[v]=Ge*_,Z[p]=se*M,Z[m]=C,l.push(Z.x,Z.y,Z.z),Z[v]=0,Z[p]=0,Z[m]=A>0?1:-1,h.push(Z.x,Z.y,Z.z),u.push(Ee/x),u.push(1-ne/b),H+=1}}for(let ne=0;ne<b;ne++)for(let se=0;se<x;se++){let Ee=f+se+B*ne,Ge=f+se+B*(ne+1),T=f+(se+1)+B*(ne+1),F=f+(se+1)+B*ne;c.push(Ee,Ge,F),c.push(Ge,T,F),ae+=6}a.addGroup(d,ae,P),d+=ae,f+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var zo=class i extends fn{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,v=[],p=n/2,m=0;_(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new bt(u,3)),this.setAttribute("normal",new bt(f,3)),this.setAttribute("uv",new bt(d,2));function _(){let y=new O,E=new O,A=0,x=(t-e)/n;for(let b=0;b<=r;b++){let P=[],I=b/r,D=I*(t-e)+e;for(let G=0;G<=s;G++){let Y=G/s,C=Y*c+a,B=Math.sin(C),K=Math.cos(C);E.x=D*B,E.y=-I*n+p,E.z=D*K,u.push(E.x,E.y,E.z),y.set(B,x,K).normalize(),f.push(y.x,y.y,y.z),d.push(Y,1-I),P.push(g++)}v.push(P)}for(let b=0;b<s;b++)for(let P=0;P<r;P++){let I=v[P][b],D=v[P+1][b],G=v[P+1][b+1],Y=v[P][b+1];(e>0||P!==0)&&(h.push(I,D,Y),A+=3),(t>0||P!==r-1)&&(h.push(D,G,Y),A+=3)}l.addGroup(m,A,0),m+=A}function M(y){let E=g,A=new pe,x=new O,b=0,P=y===!0?e:t,I=y===!0?1:-1;for(let G=1;G<=s;G++)u.push(0,p*I,0),f.push(0,I,0),d.push(.5,.5),g++;let D=g;for(let G=0;G<=s;G++){let C=G/s*c+a,B=Math.cos(C),K=Math.sin(C);x.x=P*K,x.y=p*I,x.z=P*B,u.push(x.x,x.y,x.z),f.push(0,I,0),A.x=B*.5+.5,A.y=K*.5*I+.5,d.push(A.x,A.y),g++}for(let G=0;G<s;G++){let Y=E+G,C=D+G;y===!0?h.push(C,C+1,Y):h.push(C+1,C,Y),b+=3}l.addGroup(m,b,y===!0?1:2),m+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var _l=class i extends fn{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new bt(r,3)),this.setAttribute("normal",new bt(r.slice(),3)),this.setAttribute("uv",new bt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let M=new O,y=new O,E=new O;for(let A=0;A<t.length;A+=3)d(t[A+0],M),d(t[A+1],y),d(t[A+2],E),c(M,y,E,_)}function c(_,M,y,E){let A=E+1,x=[];for(let b=0;b<=A;b++){x[b]=[];let P=_.clone().lerp(y,b/A),I=M.clone().lerp(y,b/A),D=A-b;for(let G=0;G<=D;G++)G===0&&b===A?x[b][G]=P:x[b][G]=P.clone().lerp(I,G/D)}for(let b=0;b<A;b++)for(let P=0;P<2*(A-b)-1;P++){let I=Math.floor(P/2);P%2===0?(f(x[b][I+1]),f(x[b+1][I]),f(x[b][I])):(f(x[b][I+1]),f(x[b+1][I+1]),f(x[b+1][I]))}}function l(_){let M=new O;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(_),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function h(){let _=new O;for(let M=0;M<r.length;M+=3){_.x=r[M+0],_.y=r[M+1],_.z=r[M+2];let y=p(_)/2/Math.PI+.5,E=m(_)/Math.PI+.5;o.push(y,1-E)}g(),u()}function u(){for(let _=0;_<o.length;_+=6){let M=o[_+0],y=o[_+2],E=o[_+4],A=Math.max(M,y,E),x=Math.min(M,y,E);A>.9&&x<.1&&(M<.2&&(o[_+0]+=1),y<.2&&(o[_+2]+=1),E<.2&&(o[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,M){let y=_*3;M.x=e[y+0],M.y=e[y+1],M.z=e[y+2]}function g(){let _=new O,M=new O,y=new O,E=new O,A=new pe,x=new pe,b=new pe;for(let P=0,I=0;P<r.length;P+=9,I+=6){_.set(r[P+0],r[P+1],r[P+2]),M.set(r[P+3],r[P+4],r[P+5]),y.set(r[P+6],r[P+7],r[P+8]),A.set(o[I+0],o[I+1]),x.set(o[I+2],o[I+3]),b.set(o[I+4],o[I+5]),E.copy(_).add(M).add(y).divideScalar(3);let D=p(E);v(A,I+0,_,D),v(x,I+2,M,D),v(b,I+4,y,D)}}function v(_,M,y,E){E<0&&_.x===1&&(o[M]=_.x-1),y.x===0&&y.z===0&&(o[M]=E/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Je("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new pe:new O);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new O,s=[],r=[],o=[],a=new O,c=new Pt;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new O)}r[0]=new O,o[0]=new O;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(pt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(pt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Dr=class extends Xn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new pe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},yl=class extends Dr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Au(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var rd=new O,od=new O,Uh=new Au,Fh=new Au,Oh=new Au,vl=class extends Xn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new O){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(od.subVectors(s[0],s[1]).add(s[0]),l=od);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(rd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=rd),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),g<1e-4&&(g=v),p<1e-4&&(p=v),Uh.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,v,p),Fh.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,v,p),Oh.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,v,p)}else this.curveType==="catmullrom"&&(Uh.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Fh.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Oh.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(Uh.calc(c),Fh.calc(c),Oh.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new O().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ad(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function zm(i,e){let t=1-i;return t*t*e}function km(i,e){return 2*(1-i)*i*e}function Gm(i,e){return i*i*e}function vo(i,e,t,n){return zm(i,e)+km(i,t)+Gm(i,n)}function Vm(i,e){let t=1-i;return t*t*t*e}function Hm(i,e){let t=1-i;return 3*t*t*i*e}function Wm(i,e){return 3*(1-i)*i*i*e}function Xm(i,e){return i*i*i*e}function Mo(i,e,t,n,s){return Vm(i,e)+Hm(i,t)+Wm(i,n)+Xm(i,s)}var ko=class extends Xn{constructor(e=new pe,t=new pe,n=new pe,s=new pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new pe){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Mo(e,s.x,r.x,o.x,a.x),Mo(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ml=class extends Xn{constructor(e=new O,t=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new O){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Mo(e,s.x,r.x,o.x,a.x),Mo(e,s.y,r.y,o.y,a.y),Mo(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Go=class extends Xn{constructor(e=new pe,t=new pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new pe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bl=class extends Xn{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vo=class extends Xn{constructor(e=new pe,t=new pe,n=new pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new pe){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(vo(e,s.x,r.x,o.x),vo(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sl=class extends Xn{constructor(e=new O,t=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new O){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(vo(e,s.x,r.x,o.x),vo(e,s.y,r.y,o.y),vo(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ho=class extends Xn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new pe){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(ad(a,c.x,l.x,h.x,u.x),ad(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new pe().fromArray(s))}return this}},Hh=Object.freeze({__proto__:null,ArcCurve:yl,CatmullRomCurve3:vl,CubicBezierCurve:ko,CubicBezierCurve3:Ml,EllipseCurve:Dr,LineCurve:Go,LineCurve3:bl,QuadraticBezierCurve:Vo,QuadraticBezierCurve3:Sl,SplineCurve:Ho}),wl=class extends Xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Hh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Hh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Us=class extends wl{constructor(e){super(),this.type="Path",this.currentPoint=new pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Go(this.currentPoint.clone(),new pe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Vo(this.currentPoint.clone(),new pe(e,t),new pe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new ko(this.currentPoint.clone(),new pe(e,t),new pe(n,s),new pe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ho(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new Dr(e,t,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Nr=class extends Us{constructor(e){super(e),this.uuid=Ki(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Us().fromJSON(s))}return this}};function qm(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=np(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=$m(i,e,r,t)),i.length>80*t){a=i[0],c=i[1];let h=a,u=c;for(let f=t;f<s;f+=t){let d=i[f],g=i[f+1];d<a&&(a=d),g<c&&(c=g),d>h&&(h=d),g>u&&(u=g)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Wo(r,o,t,a,c,l,0),o}function np(i,e,t,n,s){let r;if(s===lg(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=ld(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=ld(o/n|0,i[o],i[o+1],r);return r&&Ur(r,r.next)&&(qo(r),r=r.next),r}function Fs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ur(t,t.next)||Wt(t.prev,t,t.next)===0)){if(qo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Wo(i,e,t,n,s,r,o){if(!i)return;!o&&r&&ng(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Km(i,n,s,r):Ym(i)){e.push(c.i,i.i,l.i),qo(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Zm(Fs(i),e),Wo(i,e,t,n,s,r,2)):o===2&&Jm(i,e,t,n,s,r):Wo(Fs(i),e,t,n,s,r,1);break}}}function Ym(i){let e=i.prev,t=i,n=i.next;if(Wt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=Math.min(s,r,o),u=Math.min(a,c,l),f=Math.max(s,r,o),d=Math.max(a,c,l),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&go(s,a,r,c,o,l,g.x,g.y)&&Wt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Km(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Wt(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,c,l),g=Math.min(h,u,f),v=Math.max(a,c,l),p=Math.max(h,u,f),m=Wh(d,g,e,t,n),_=Wh(v,p,e,t,n),M=i.prevZ,y=i.nextZ;for(;M&&M.z>=m&&y&&y.z<=_;){if(M.x>=d&&M.x<=v&&M.y>=g&&M.y<=p&&M!==s&&M!==o&&go(a,h,c,u,l,f,M.x,M.y)&&Wt(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=d&&y.x<=v&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&go(a,h,c,u,l,f,y.x,y.y)&&Wt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=m;){if(M.x>=d&&M.x<=v&&M.y>=g&&M.y<=p&&M!==s&&M!==o&&go(a,h,c,u,l,f,M.x,M.y)&&Wt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=_;){if(y.x>=d&&y.x<=v&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&go(a,h,c,u,l,f,y.x,y.y)&&Wt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Zm(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Ur(n,s)&&sp(n,t,t.next,s)&&Xo(n,s)&&Xo(s,n)&&(e.push(n.i,t.i,s.i),qo(t),qo(t.next),t=i=s),t=t.next}while(t!==i);return Fs(t)}function Jm(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&rg(o,a)){let c=rp(o,a);o=Fs(o,o.next),c=Fs(c,c.next),Wo(o,e,t,n,s,r,0),Wo(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function $m(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=np(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(sg(l))}s.sort(jm);for(let r=0;r<s.length;r++)t=Qm(s[r],t);return t}function jm(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Qm(i,e){let t=eg(i,e);if(!t)return e;let n=rp(t,i);return Fs(n,n.next),Fs(t,t.next)}function eg(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Ur(i,t))return t;do{if(Ur(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&ip(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Xo(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&tg(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function tg(i,e){return Wt(i.prev,i,e.prev)<0&&Wt(e.next,i,i.next)<0}function ng(i,e,t,n){let s=i;do s.z===0&&(s.z=Wh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ig(s)}function ig(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Wh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function sg(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function ip(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function go(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&ip(i,e,t,n,s,r,o,a)}function rg(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!og(i,e)&&(Xo(i,e)&&Xo(e,i)&&ag(i,e)&&(Wt(i.prev,i,e.prev)||Wt(i,e.prev,e))||Ur(i,e)&&Wt(i.prev,i,i.next)>0&&Wt(e.prev,e,e.next)>0)}function Wt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ur(i,e){return i.x===e.x&&i.y===e.y}function sp(i,e,t,n){let s=Ja(Wt(i,e,t)),r=Ja(Wt(i,e,n)),o=Ja(Wt(t,n,i)),a=Ja(Wt(t,n,e));return!!(s!==r&&o!==a||s===0&&Za(i,t,e)||r===0&&Za(i,n,e)||o===0&&Za(t,i,n)||a===0&&Za(t,e,n))}function Za(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ja(i){return i>0?1:i<0?-1:0}function og(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&sp(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Xo(i,e){return Wt(i.prev,i,i.next)<0?Wt(i,e,i.next)>=0&&Wt(i,i.prev,e)>=0:Wt(i,e,i.prev)<0||Wt(i,i.next,e)<0}function ag(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function rp(i,e){let t=Xh(i.i,i.x,i.y),n=Xh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function ld(i,e,t,n){let s=Xh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function qo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Xh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function lg(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var qh=class{static triangulate(e,t,n=2){return qm(e,t,n)}},Ds=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];cd(e),hd(n,e);let o=e.length;t.forEach(cd);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,hd(n,t[c]);let a=qh.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function cd(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function hd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Yo=class i extends fn{constructor(e=new Nr([new pe(.5,.5),new pe(-.5,.5),new pe(-.5,-.5),new pe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new bt(s,3)),this.setAttribute("uv",new bt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:cg,M,y=!1,E,A,x,b;if(m){M=m.getSpacedPoints(h),y=!0,f=!1;let re=m.isCatmullRomCurve3?m.closed:!1;E=m.computeFrenetFrames(h,re),A=new O,x=new O,b=new O}f||(p=0,d=0,g=0,v=0);let P=a.extractPoints(l),I=P.shape,D=P.holes;if(!Ds.isClockWise(I)){I=I.reverse();for(let re=0,me=D.length;re<me;re++){let ge=D[re];Ds.isClockWise(ge)&&(D[re]=ge.reverse())}}function Y(re){let ge=10000000000000001e-36,Le=re[0];for(let Se=1;Se<=re.length;Se++){let rt=Se%re.length,ke=re[rt],mt=ke.x-Le.x,gt=ke.y-Le.y,wt=mt*mt+gt*gt,U=Math.max(Math.abs(ke.x),Math.abs(ke.y),Math.abs(Le.x),Math.abs(Le.y)),Qt=ge*U*U;if(wt<=Qt){re.splice(rt,1),Se--;continue}Le=ke}}Y(I),D.forEach(Y);let C=D.length,B=I;for(let re=0;re<C;re++){let me=D[re];I=I.concat(me)}function K(re,me,ge){return me||je("ExtrudeGeometry: vec does not exist"),re.clone().addScaledVector(me,ge)}let H=I.length;function ae(re,me,ge){let Le,Se,rt,ke=re.x-me.x,mt=re.y-me.y,gt=ge.x-re.x,wt=ge.y-re.y,U=ke*ke+mt*mt,Qt=ke*wt-mt*gt;if(Math.abs(Qt)>Number.EPSILON){let dt=Math.sqrt(U),Lt=Math.sqrt(gt*gt+wt*wt),we=me.x-mt/dt,Yt=me.y+ke/dt,Ze=ge.x-wt/Lt,tt=ge.y+gt/Lt,R=((Ze-we)*wt-(tt-Yt)*gt)/(ke*wt-mt*gt);Le=we+ke*R-re.x,Se=Yt+mt*R-re.y;let S=Le*Le+Se*Se;if(S<=2)return new pe(Le,Se);rt=Math.sqrt(S/2)}else{let dt=!1;ke>Number.EPSILON?gt>Number.EPSILON&&(dt=!0):ke<-Number.EPSILON?gt<-Number.EPSILON&&(dt=!0):Math.sign(mt)===Math.sign(wt)&&(dt=!0),dt?(Le=-mt,Se=ke,rt=Math.sqrt(U)):(Le=ke,Se=mt,rt=Math.sqrt(U/2))}return new pe(Le/rt,Se/rt)}let Z=[];for(let re=0,me=B.length,ge=me-1,Le=re+1;re<me;re++,ge++,Le++)ge===me&&(ge=0),Le===me&&(Le=0),Z[re]=ae(B[re],B[ge],B[Le]);let ne=[],se,Ee=Z.concat();for(let re=0,me=C;re<me;re++){let ge=D[re];se=[];for(let Le=0,Se=ge.length,rt=Se-1,ke=Le+1;Le<Se;Le++,rt++,ke++)rt===Se&&(rt=0),ke===Se&&(ke=0),se[Le]=ae(ge[Le],ge[rt],ge[ke]);ne.push(se),Ee=Ee.concat(se)}let Ge;if(p===0)Ge=Ds.triangulateShape(B,D);else{let re=[],me=[];for(let ge=0;ge<p;ge++){let Le=ge/p,Se=d*Math.cos(Le*Math.PI/2),rt=g*Math.sin(Le*Math.PI/2)+v;for(let ke=0,mt=B.length;ke<mt;ke++){let gt=K(B[ke],Z[ke],rt);ce(gt.x,gt.y,-Se),Le===0&&re.push(gt)}for(let ke=0,mt=C;ke<mt;ke++){let gt=D[ke];se=ne[ke];let wt=[];for(let U=0,Qt=gt.length;U<Qt;U++){let dt=K(gt[U],se[U],rt);ce(dt.x,dt.y,-Se),Le===0&&wt.push(dt)}Le===0&&me.push(wt)}}Ge=Ds.triangulateShape(re,me)}let T=Ge.length,F=g+v;for(let re=0;re<H;re++){let me=f?K(I[re],Ee[re],F):I[re];y?(x.copy(E.normals[0]).multiplyScalar(me.x),A.copy(E.binormals[0]).multiplyScalar(me.y),b.copy(M[0]).add(x).add(A),ce(b.x,b.y,b.z)):ce(me.x,me.y,0)}for(let re=1;re<=h;re++)for(let me=0;me<H;me++){let ge=f?K(I[me],Ee[me],F):I[me];y?(x.copy(E.normals[re]).multiplyScalar(ge.x),A.copy(E.binormals[re]).multiplyScalar(ge.y),b.copy(M[re]).add(x).add(A),ce(b.x,b.y,b.z)):ce(ge.x,ge.y,u/h*re)}for(let re=p-1;re>=0;re--){let me=re/p,ge=d*Math.cos(me*Math.PI/2),Le=g*Math.sin(me*Math.PI/2)+v;for(let Se=0,rt=B.length;Se<rt;Se++){let ke=K(B[Se],Z[Se],Le);ce(ke.x,ke.y,u+ge)}for(let Se=0,rt=D.length;Se<rt;Se++){let ke=D[Se];se=ne[Se];for(let mt=0,gt=ke.length;mt<gt;mt++){let wt=K(ke[mt],se[mt],Le);y?ce(wt.x,wt.y+M[h-1].y,M[h-1].x+ge):ce(wt.x,wt.y,u+ge)}}}z(),q();function z(){let re=s.length/3;if(f){let me=0,ge=H*me;for(let Le=0;Le<T;Le++){let Se=Ge[Le];Ne(Se[2]+ge,Se[1]+ge,Se[0]+ge)}me=h+p*2,ge=H*me;for(let Le=0;Le<T;Le++){let Se=Ge[Le];Ne(Se[0]+ge,Se[1]+ge,Se[2]+ge)}}else{for(let me=0;me<T;me++){let ge=Ge[me];Ne(ge[2],ge[1],ge[0])}for(let me=0;me<T;me++){let ge=Ge[me];Ne(ge[0]+H*h,ge[1]+H*h,ge[2]+H*h)}}n.addGroup(re,s.length/3-re,0)}function q(){let re=s.length/3,me=0;J(B,me),me+=B.length;for(let ge=0,Le=D.length;ge<Le;ge++){let Se=D[ge];J(Se,me),me+=Se.length}n.addGroup(re,s.length/3-re,1)}function J(re,me){let ge=re.length;for(;--ge>=0;){let Le=ge,Se=ge-1;Se<0&&(Se=re.length-1);for(let rt=0,ke=h+p*2;rt<ke;rt++){let mt=H*rt,gt=H*(rt+1),wt=me+Le+mt,U=me+Se+mt,Qt=me+Se+gt,dt=me+Le+gt;Ue(wt,U,Qt,dt)}}}function ce(re,me,ge){c.push(re),c.push(me),c.push(ge)}function Ne(re,me,ge){De(re),De(me),De(ge);let Le=s.length/3,Se=_.generateTopUV(n,s,Le-3,Le-2,Le-1);Xe(Se[0]),Xe(Se[1]),Xe(Se[2])}function Ue(re,me,ge,Le){De(re),De(me),De(Le),De(me),De(ge),De(Le);let Se=s.length/3,rt=_.generateSideWallUV(n,s,Se-6,Se-3,Se-2,Se-1);Xe(rt[0]),Xe(rt[1]),Xe(rt[3]),Xe(rt[1]),Xe(rt[2]),Xe(rt[3])}function De(re){s.push(c[re*3+0]),s.push(c[re*3+1]),s.push(c[re*3+2])}function Xe(re){r.push(re.x),r.push(re.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return hg(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Hh[s.type]().fromJSON(s)),new i(n,e.options)}},cg={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new pe(r,o),new pe(a,c),new pe(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],g=e[s*3+2],v=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new pe(o,1-c),new pe(l,1-u),new pe(f,1-g),new pe(v,1-m)]:[new pe(a,1-c),new pe(h,1-u),new pe(d,1-g),new pe(p,1-m)]}};function hg(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Os=class i extends _l{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Zt=class i extends fn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=e/a,f=t/c,d=[],g=[],v=[],p=[];for(let m=0;m<h;m++){let _=m*f-o;for(let M=0;M<l;M++){let y=M*u-r;g.push(y,-_,0),v.push(0,0,1),p.push(M/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let _=0;_<a;_++){let M=_+l*m,y=_+l*(m+1),E=_+1+l*(m+1),A=_+1+l*m;d.push(M,y,A),d.push(y,E,A)}this.setIndex(d),this.setAttribute("position",new bt(g,3)),this.setAttribute("normal",new bt(v,3)),this.setAttribute("uv",new bt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Ko=class i extends fn{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=e,f=(t-e)/s,d=new O,g=new pe;for(let v=0;v<=s;v++){for(let p=0;p<=n;p++){let m=r+p/n*o;d.x=u*Math.cos(m),d.y=u*Math.sin(m),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,h.push(g.x,g.y)}u+=f}for(let v=0;v<s;v++){let p=v*(n+1);for(let m=0;m<n;m++){let _=m+p,M=_,y=_+n+1,E=_+n+2,A=_+1;a.push(M,y,A),a.push(y,E,A)}}this.setIndex(a),this.setAttribute("position",new bt(c,3)),this.setAttribute("normal",new bt(l,3)),this.setAttribute("uv",new bt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Zo=class i extends fn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new O,f=new O,d=[],g=[],v=[],p=[];for(let m=0;m<=n;m++){let _=[],M=m/n,y=o+M*a,E=e*Math.cos(y),A=Math.sqrt(e*e-E*E),x=0;m===0&&o===0?x=.5/t:m===n&&c===Math.PI&&(x=-.5/t);for(let b=0;b<=t;b++){let P=b/t,I=s+P*r;u.x=-A*Math.cos(I),u.y=E,u.z=A*Math.sin(I),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),p.push(P+x,1-M),_.push(l++)}h.push(_)}for(let m=0;m<n;m++)for(let _=0;_<t;_++){let M=h[m][_+1],y=h[m][_],E=h[m+1][_],A=h[m+1][_+1];(m!==0||o>0)&&d.push(M,y,A),(m!==n-1||c<Math.PI)&&d.push(y,E,A)}this.setIndex(d),this.setAttribute("position",new bt(g,3)),this.setAttribute("normal",new bt(v,3)),this.setAttribute("uv",new bt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var qn=class i extends fn{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],u=[],f=new O,d=new O,g=new O;for(let v=0;v<=n;v++){let p=o+v/n*a;for(let m=0;m<=s;m++){let _=m/s*r;d.x=(e+t*Math.cos(p))*Math.cos(_),d.y=(e+t*Math.cos(p))*Math.sin(_),d.z=t*Math.sin(p),l.push(d.x,d.y,d.z),f.x=e*Math.cos(_),f.y=e*Math.sin(_),g.subVectors(d,f).normalize(),h.push(g.x,g.y,g.z),u.push(m/s),u.push(v/n)}}for(let v=1;v<=n;v++)for(let p=1;p<=s;p++){let m=(s+1)*v+p-1,_=(s+1)*(v-1)+p-1,M=(s+1)*(v-1)+p,y=(s+1)*v+p;c.push(m,_,y),c.push(_,M,y)}this.setIndex(c),this.setAttribute("position",new bt(l,3)),this.setAttribute("normal",new bt(h,3)),this.setAttribute("uv",new bt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function qs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(ud(s))s.isRenderTargetTexture?(Je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(ud(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function An(i){let e={};for(let t=0;t<i.length;t++){let n=qs(i[t]);for(let s in n)e[s]=n[s]}return e}function ud(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function ug(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Eu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:yt.workingColorSpace}var op={clone:qs,merge:An},fg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,kn=class extends Vi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fg,this.fragmentShader=dg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=qs(e.uniforms),this.uniformsGroups=ug(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Qe().setHex(s.value);break;case"v2":this.uniforms[n].value=new pe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new O().fromArray(s.value);break;case"v4":this.uniforms[n].value=new zt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new st().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Pt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Tl=class extends kn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Bs=class extends Vi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ec,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ki,this.combine=zl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Al=class extends Vi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},El=class extends Vi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function yr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function $a(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ds=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Rl=class extends ds{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:kh,endingEnd:kh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Gh:r=e,a=2*t-n;break;case Vh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Gh:o=e,c=2*n-t;break;case Vh:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),v=g*g,p=v*g,m=-f*p+2*f*v-f*g,_=(1+f)*p+(-1.5-2*f)*v+(-.5+f)*g+1,M=(-1-d)*p+(1.5+d)*v+.5*g,y=d*p-d*v;for(let E=0;E!==a;++E)r[E]=m*o[h+E]+_*o[l+E]+M*o[c+E]+y*o[u+E];return r}},Cl=class extends ds{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},Il=class extends ds{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Pl=class extends ds{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-t)/(s-t),v=1-g;for(let p=0;p!==a;++p)r[p]=o[l+p]*v+o[c+p]*g;return r}let f=a*2,d=e-1;for(let g=0;g!==a;++g){let v=o[l+g],p=o[c+g],m=d*f+g*2,_=u[m],M=u[m+1],y=e*f+g*2,E=h[y],A=h[y+1],x=mg(n,t,_,E,s);r[g]=ap(x,v,M,A,p)}return r}};function ap(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function pg(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function mg(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=ap(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let c=pg(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var Yn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=yr(t,this.TimeBufferType),this.values=yr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:yr(e.times,Array),values:yr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),$a(e.settings)&&(n.settings={inTangents:yr(e.settings.inTangents,Array),outTangents:yr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Il(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Cl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Rl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Pl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case bo:t=this.InterpolantFactoryMethodDiscrete;break;case ul:t=this.InterpolantFactoryMethodLinear;break;case el:t=this.InterpolantFactoryMethodSmooth;break;case zh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Je("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return bo;case this.InterpolantFactoryMethodLinear:return ul;case this.InterpolantFactoryMethodSmooth:return el;case this.InterpolantFactoryMethodBezier:return zh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;$a(this.settings)&&(fd(this.settings.inTangents,e),fd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;$a(this.settings)&&(dd(this.settings.inTangents,e),dd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(je("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(je("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){je("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){je("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&sm(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){je("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===el,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let v=t[u+g];if(v!==t[f+g]||v!==t[d+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,$a(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function fd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function dd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Yn.prototype.ValueTypeName="";Yn.prototype.TimeBufferType=Float32Array;Yn.prototype.ValueBufferType=Float32Array;Yn.prototype.DefaultInterpolation=ul;var ps=class extends Yn{constructor(e,t,n){super(e,t,n)}};ps.prototype.ValueTypeName="bool";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=bo;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var Ll=class extends Yn{constructor(e,t,n,s){super(e,t,n,s)}};Ll.prototype.ValueTypeName="color";var Dl=class extends Yn{constructor(e,t,n,s){super(e,t,n,s)}};Dl.prototype.ValueTypeName="number";var Nl=class extends ds{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)Si.slerpFlat(r,0,o,l-a,o,l,c);return r}},Jo=class extends Yn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Nl(this.times,this.values,this.getValueSize(),e)}};Jo.prototype.ValueTypeName="quaternion";Jo.prototype.InterpolantFactoryMethodSmooth=void 0;var ms=class extends Yn{constructor(e,t,n){super(e,t,n)}};ms.prototype.ValueTypeName="string";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=bo;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Ul=class extends Yn{constructor(e,t,n,s){super(e,t,n,s)}};Ul.prototype.ValueTypeName="vector";var nl={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(pd(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!pd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function pd(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Fl=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},lp=new Fl,Fr=class{constructor(e){this.manager=e!==void 0?e:lp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Fr.DEFAULT_MATERIAL_NAME="__DEFAULT";var vr=new WeakMap,Ol=class extends Fr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=nl.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=vr.get(o);u===void 0&&(u=[],vr.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=Er("img");function c(){h(),t&&t(this);let u=vr.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}vr.delete(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),nl.remove(`image:${e}`);let f=vr.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onError&&g.onError(u)}vr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),nl.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var $o=class extends Fr{constructor(e){super(e)}load(e,t,n,s){let r=new Sn,o=new Ol(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Or=class extends on{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Qe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},zs=class extends Or{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Bh=new Pt,md=new O,gd=new O,jo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pe(512,512),this.mapType=Gn,this.map=null,this.mapPass=null,this.matrix=new Pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new us,this._frameExtents=new pe(1,1),this._viewportCount=1,this._viewports=[new zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;md.setFromMatrixPosition(e.matrixWorld),t.position.copy(md),gd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(gd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Bh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Bh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Ar||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(Bh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ja=new O,Qa=new Si,vi=new O,Qo=class extends on{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pt,this.projectionMatrix=new Pt,this.projectionMatrixInverse=new Pt,this.coordinateSystem=jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ja,Qa,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ja,Qa,vi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ja,Qa,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ja,Qa,vi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},cs=new O,xd=new pe,_d=new pe,bn=class extends Qo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Cr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(_o*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Cr*2*Math.atan(Math.tan(_o*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(cs.x,cs.y).multiplyScalar(-e/cs.z),cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(cs.x,cs.y).multiplyScalar(-e/cs.z)}getViewSize(e,t){return this.getViewBounds(e,xd,_d),t.subVectors(_d,xd)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(_o*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Yh=class extends jo{constructor(){super(new bn(90,1,.5,500)),this.isPointLightShadow=!0}},ea=class extends Or{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Yh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Wi=class extends Qo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Kh=class extends jo{constructor(){super(new Wi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ks=class extends Or{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.target=new on,this.shadow=new Kh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Mr=-90,br=1,Br=class extends on{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new bn(Mr,br,e,t);s.layers=this.layers,this.add(s);let r=new bn(Mr,br,e,t);r.layers=this.layers,this.add(r);let o=new bn(Mr,br,e,t);o.layers=this.layers,this.add(o);let a=new bn(Mr,br,e,t);a.layers=this.layers,this.add(a);let c=new bn(Mr,br,e,t);c.layers=this.layers,this.add(c);let l=new bn(Mr,br,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===jn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ar)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Bl=class extends bn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Ru="\\[\\]\\.:\\/",gg=new RegExp("["+Ru+"]","g"),Cu="[^"+Ru+"]",xg="[^"+Ru.replace("\\.","")+"]",_g=/((?:WC+[\/:])*)/.source.replace("WC",Cu),yg=/(WCOD+)?/.source.replace("WCOD",xg),vg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Cu),Mg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Cu),bg=new RegExp("^"+_g+yg+vg+Mg+"$"),Sg=["material","materials","bones","map"],Zh=class{constructor(e,t,n){let s=n||Ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ft=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(gg,"")}static parseTrackName(e){let t=bg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Sg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Je("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;je("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ft.Composite=Zh;Ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ft.prototype.GetterByBindingType=[Ft.prototype._getValue_direct,Ft.prototype._getValue_array,Ft.prototype._getValue_arrayElement,Ft.prototype._getValue_toArray];Ft.prototype.SetterByBindingTypeAndVersioning=[[Ft.prototype._setValue_direct,Ft.prototype._setValue_direct_setNeedsUpdate,Ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_array,Ft.prototype._setValue_array_setNeedsUpdate,Ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_arrayElement,Ft.prototype._setValue_arrayElement_setNeedsUpdate,Ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_fromArray,Ft.prototype._setValue_fromArray_setNeedsUpdate,Ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var F1=new Float32Array(1);var Jh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Iu(i,e,t,n){let s=wg(n);switch(t){case mu:return i*e;case Yl:return i*e/s.components*s.byteLength;case Kl:return i*e/s.components*s.byteLength;case xs:return i*e*2/s.components*s.byteLength;case Zl:return i*e*2/s.components*s.byteLength;case gu:return i*e*3/s.components*s.byteLength;case gi:return i*e*4/s.components*s.byteLength;case Jl:return i*e*4/s.components*s.byteLength;case ia:case sa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ra:case oa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case jl:case ec:return Math.max(i,16)*Math.max(e,8)/4;case $l:case Ql:return Math.max(i,8)*Math.max(e,8)/2;case tc:case nc:case sc:case rc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ic:case aa:case oc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ac:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case lc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case cc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case hc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case uc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case fc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case dc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case pc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case mc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case gc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case xc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case _c:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case yc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case vc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Mc:case bc:case Sc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case wc:case Tc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case la:case Ac:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function wg(i){switch(i){case Gn:case uu:return{byteLength:1,components:1};case Vr:case fu:case mi:return{byteLength:2,components:1};case Xl:case ql:return{byteLength:2,components:4};case pi:case Wl:case ei:return{byteLength:4,components:1};case du:case pu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Ip(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Ag(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],v=u[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let v=u[d];i.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Eg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rg=`#ifdef USE_ALPHAHASH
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
#endif`,Cg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ig=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dg=`#ifdef USE_AOMAP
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
#endif`,Ng=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ug=`#ifdef USE_BATCHING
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
#endif`,Fg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Og=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,kg=`#ifdef USE_IRIDESCENCE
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
#endif`,Gg=`#ifdef USE_BUMPMAP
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
#endif`,Vg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Yg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Kg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Zg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Jg=`#define PI 3.141592653589793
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
} // validated`,$g=`vec3 transformedNormal = objectNormal;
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
#endif`,jg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ex=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nx="gl_FragColor = linearToOutputTexel( gl_FragColor );",ix=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sx=`#ifdef USE_ENVMAP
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
#endif`,rx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ox=`#ifdef USE_ENVMAP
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
#endif`,ax=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lx=`#ifdef USE_ENVMAP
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
#endif`,cx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ux=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dx=`#ifdef USE_GRADIENTMAP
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
}`,px=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,_x=`#ifdef USE_ENVMAP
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
#endif`,yx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sx=`PhysicalMaterial material;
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
#endif`,wx=`uniform sampler2D dfgLUT;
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
}`,Tx=`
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
#endif`,Ax=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ex=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Cx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ix=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Px=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Dx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Nx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ux=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Fx=`#if defined( USE_POINTS_UV )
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
#endif`,Ox=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,kx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Gx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vx=`#ifdef USE_MORPHTARGETS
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
#endif`,Hx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Xx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Zx=`#ifdef USE_NORMALMAP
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
#endif`,Jx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$x=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,e_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,t_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,n_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,i_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,s_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,r_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,o_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,a_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,l_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,c_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,h_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,u_=`float getShadowMask() {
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
}`,f_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,d_=`#ifdef USE_SKINNING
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
#endif`,p_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,m_=`#ifdef USE_SKINNING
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
#endif`,g_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,x_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,__=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,y_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,v_=`#ifdef USE_TRANSMISSION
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
#endif`,M_=`#ifdef USE_TRANSMISSION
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
#endif`,b_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,A_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,E_=`uniform sampler2D t2D;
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
}`,R_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C_=`uniform float backgroundBlurriness;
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
}`,I_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L_=`#include <common>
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
}`,D_=`#if DEPTH_PACKING == 3200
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
}`,N_=`#define DISTANCE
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
}`,U_=`#define DISTANCE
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
}`,F_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,O_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B_=`uniform float scale;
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
}`,z_=`uniform vec3 diffuse;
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
}`,k_=`#include <common>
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
}`,G_=`uniform vec3 diffuse;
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
}`,V_=`#define LAMBERT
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
}`,H_=`#define LAMBERT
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
}`,W_=`#define MATCAP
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
}`,X_=`#define MATCAP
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
}`,q_=`#define NORMAL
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
}`,Y_=`#define NORMAL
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
}`,K_=`#define PHONG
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
}`,Z_=`#define PHONG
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
}`,J_=`#define STANDARD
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
}`,$_=`#define STANDARD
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
}`,j_=`#define TOON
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
}`,Q_=`#define TOON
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
}`,ey=`uniform float size;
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
}`,ty=`uniform vec3 diffuse;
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
}`,ny=`#include <common>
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
}`,iy=`uniform vec3 color;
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
}`,sy=`uniform float rotation;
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
}`,ry=`uniform vec3 diffuse;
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
}`,ut={alphahash_fragment:Eg,alphahash_pars_fragment:Rg,alphamap_fragment:Cg,alphamap_pars_fragment:Ig,alphatest_fragment:Pg,alphatest_pars_fragment:Lg,aomap_fragment:Dg,aomap_pars_fragment:Ng,batching_pars_vertex:Ug,batching_vertex:Fg,begin_vertex:Og,beginnormal_vertex:Bg,bsdfs:zg,iridescence_fragment:kg,bumpmap_pars_fragment:Gg,clipping_planes_fragment:Vg,clipping_planes_pars_fragment:Hg,clipping_planes_pars_vertex:Wg,clipping_planes_vertex:Xg,color_fragment:qg,color_pars_fragment:Yg,color_pars_vertex:Kg,color_vertex:Zg,common:Jg,defaultnormal_vertex:$g,displacementmap_pars_vertex:jg,displacementmap_vertex:Qg,emissivemap_fragment:ex,emissivemap_pars_fragment:tx,colorspace_fragment:nx,colorspace_pars_fragment:ix,envmap_fragment:sx,envmap_common_pars_fragment:rx,envmap_pars_fragment:ox,envmap_pars_vertex:ax,envmap_physical_pars_fragment:_x,envmap_vertex:lx,fog_vertex:cx,fog_pars_vertex:hx,fog_fragment:ux,fog_pars_fragment:fx,gradientmap_pars_fragment:dx,lightmap_pars_fragment:px,lights_lambert_fragment:mx,lights_lambert_pars_fragment:gx,lights_pars_begin:xx,lights_toon_fragment:yx,lights_toon_pars_fragment:vx,lights_phong_fragment:Mx,lights_phong_pars_fragment:bx,lights_physical_fragment:Sx,lights_physical_pars_fragment:wx,lights_fragment_begin:Tx,lights_fragment_maps:Ax,lights_fragment_end:Ex,lightprobes_pars_fragment:Rx,logdepthbuf_fragment:Cx,logdepthbuf_pars_fragment:Ix,logdepthbuf_pars_vertex:Px,logdepthbuf_vertex:Lx,map_fragment:Dx,map_pars_fragment:Nx,map_particle_fragment:Ux,map_particle_pars_fragment:Fx,metalnessmap_fragment:Ox,metalnessmap_pars_fragment:Bx,morphinstance_vertex:zx,morphcolor_vertex:kx,morphnormal_vertex:Gx,morphtarget_pars_vertex:Vx,morphtarget_vertex:Hx,normal_fragment_begin:Wx,normal_fragment_maps:Xx,normal_pars_fragment:qx,normal_pars_vertex:Yx,normal_vertex:Kx,normalmap_pars_fragment:Zx,clearcoat_normal_fragment_begin:Jx,clearcoat_normal_fragment_maps:$x,clearcoat_pars_fragment:jx,iridescence_pars_fragment:Qx,opaque_fragment:e_,packing:t_,premultiplied_alpha_fragment:n_,project_vertex:i_,dithering_fragment:s_,dithering_pars_fragment:r_,roughnessmap_fragment:o_,roughnessmap_pars_fragment:a_,shadowmap_pars_fragment:l_,shadowmap_pars_vertex:c_,shadowmap_vertex:h_,shadowmask_pars_fragment:u_,skinbase_vertex:f_,skinning_pars_vertex:d_,skinning_vertex:p_,skinnormal_vertex:m_,specularmap_fragment:g_,specularmap_pars_fragment:x_,tonemapping_fragment:__,tonemapping_pars_fragment:y_,transmission_fragment:v_,transmission_pars_fragment:M_,uv_pars_fragment:b_,uv_pars_vertex:S_,uv_vertex:w_,worldpos_vertex:T_,background_vert:A_,background_frag:E_,backgroundCube_vert:R_,backgroundCube_frag:C_,cube_vert:I_,cube_frag:P_,depth_vert:L_,depth_frag:D_,distance_vert:N_,distance_frag:U_,equirect_vert:F_,equirect_frag:O_,linedashed_vert:B_,linedashed_frag:z_,meshbasic_vert:k_,meshbasic_frag:G_,meshlambert_vert:V_,meshlambert_frag:H_,meshmatcap_vert:W_,meshmatcap_frag:X_,meshnormal_vert:q_,meshnormal_frag:Y_,meshphong_vert:K_,meshphong_frag:Z_,meshphysical_vert:J_,meshphysical_frag:$_,meshtoon_vert:j_,meshtoon_frag:Q_,points_vert:ey,points_frag:ty,shadow_vert:ny,shadow_frag:iy,sprite_vert:sy,sprite_frag:ry},Ce={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},Ei={basic:{uniforms:An([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:ut.meshbasic_vert,fragmentShader:ut.meshbasic_frag},lambert:{uniforms:An([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Qe(0)},envMapIntensity:{value:1}}]),vertexShader:ut.meshlambert_vert,fragmentShader:ut.meshlambert_frag},phong:{uniforms:An([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ut.meshphong_vert,fragmentShader:ut.meshphong_frag},standard:{uniforms:An([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag},toon:{uniforms:An([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new Qe(0)}}]),vertexShader:ut.meshtoon_vert,fragmentShader:ut.meshtoon_frag},matcap:{uniforms:An([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:ut.meshmatcap_vert,fragmentShader:ut.meshmatcap_frag},points:{uniforms:An([Ce.points,Ce.fog]),vertexShader:ut.points_vert,fragmentShader:ut.points_frag},dashed:{uniforms:An([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ut.linedashed_vert,fragmentShader:ut.linedashed_frag},depth:{uniforms:An([Ce.common,Ce.displacementmap]),vertexShader:ut.depth_vert,fragmentShader:ut.depth_frag},normal:{uniforms:An([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:ut.meshnormal_vert,fragmentShader:ut.meshnormal_frag},sprite:{uniforms:An([Ce.sprite,Ce.fog]),vertexShader:ut.sprite_vert,fragmentShader:ut.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ut.background_vert,fragmentShader:ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:ut.backgroundCube_vert,fragmentShader:ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ut.cube_vert,fragmentShader:ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ut.equirect_vert,fragmentShader:ut.equirect_frag},distance:{uniforms:An([Ce.common,Ce.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ut.distance_vert,fragmentShader:ut.distance_frag},shadow:{uniforms:An([Ce.lights,Ce.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:ut.shadow_vert,fragmentShader:ut.shadow_frag}};Ei.physical={uniforms:An([Ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new st},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag};var Cc={r:0,b:0,g:0},oy=new Pt,Pp=new st;Pp.set(-1,0,0,0,1,0,0,0,1);function ay(i,e,t,n,s,r){let o=new Qe(0),a=s===!0?0:1,c,l,h=null,u=0,f=null;function d(_){let M=_.isScene===!0?_.background:null;if(M&&M.isTexture){let y=_.backgroundBlurriness>0;M=e.get(M,y)}return M}function g(_){let M=!1,y=d(_);y===null?p(o,a):y&&y.isColor&&(p(y,1),M=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(_,M){let y=d(M);y&&y.isCubeTexture?(l===void 0&&(l=new Tn(new fs(1,1,1),new kn({name:"BackgroundCubeMaterial",uniforms:qs(Ei.backgroundCube.uniforms),vertexShader:Ei.backgroundCube.vertexShader,fragmentShader:Ei.backgroundCube.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(E,A,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(oy.makeRotationFromEuler(M.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Pp),l.material.toneMapped=yt.getTransfer(y.colorSpace)!==Et,(h!==y||u!==y.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,f=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Tn(new Zt(2,2),new kn({name:"BackgroundMaterial",uniforms:qs(Ei.background.uniforms),vertexShader:Ei.background.vertexShader,fragmentShader:Ei.background.fragmentShader,side:gs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=yt.getTransfer(y.colorSpace)!==Et,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,f=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,M){_.getRGB(Cc,Eu(i)),t.buffers.color.setClear(Cc.r,Cc.g,Cc.b,M,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,M=1){o.set(_),a=M,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,p(o,a)},render:g,addToRenderList:v,dispose:m}}function ly(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(D,G,Y,C,B){let K=!1,H=u(D,C,Y,G);r!==H&&(r=H,l(r.object)),K=d(D,C,Y,B),K&&g(D,C,Y,B),B!==null&&e.update(B,i.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,y(D,G,Y,C),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function c(){return i.createVertexArray()}function l(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function u(D,G,Y,C){let B=C.wireframe===!0,K=n[G.id];K===void 0&&(K={},n[G.id]=K);let H=D.isInstancedMesh===!0?D.id:0,ae=K[H];ae===void 0&&(ae={},K[H]=ae);let Z=ae[Y.id];Z===void 0&&(Z={},ae[Y.id]=Z);let ne=Z[B];return ne===void 0&&(ne=f(c()),Z[B]=ne),ne}function f(D){let G=[],Y=[],C=[];for(let B=0;B<t;B++)G[B]=0,Y[B]=0,C[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:Y,attributeDivisors:C,object:D,attributes:{},index:null}}function d(D,G,Y,C){let B=r.attributes,K=G.attributes,H=0,ae=Y.getAttributes();for(let Z in ae)if(ae[Z].location>=0){let se=B[Z],Ee=K[Z];if(Ee===void 0&&(Z==="instanceMatrix"&&D.instanceMatrix&&(Ee=D.instanceMatrix),Z==="instanceColor"&&D.instanceColor&&(Ee=D.instanceColor)),se===void 0||se.attribute!==Ee||Ee&&se.data!==Ee.data)return!0;H++}return r.attributesNum!==H||r.index!==C}function g(D,G,Y,C){let B={},K=G.attributes,H=0,ae=Y.getAttributes();for(let Z in ae)if(ae[Z].location>=0){let se=K[Z];se===void 0&&(Z==="instanceMatrix"&&D.instanceMatrix&&(se=D.instanceMatrix),Z==="instanceColor"&&D.instanceColor&&(se=D.instanceColor));let Ee={};Ee.attribute=se,se&&se.data&&(Ee.data=se.data),B[Z]=Ee,H++}r.attributes=B,r.attributesNum=H,r.index=C}function v(){let D=r.newAttributes;for(let G=0,Y=D.length;G<Y;G++)D[G]=0}function p(D){m(D,0)}function m(D,G){let Y=r.newAttributes,C=r.enabledAttributes,B=r.attributeDivisors;Y[D]=1,C[D]===0&&(i.enableVertexAttribArray(D),C[D]=1),B[D]!==G&&(i.vertexAttribDivisor(D,G),B[D]=G)}function _(){let D=r.newAttributes,G=r.enabledAttributes;for(let Y=0,C=G.length;Y<C;Y++)G[Y]!==D[Y]&&(i.disableVertexAttribArray(Y),G[Y]=0)}function M(D,G,Y,C,B,K,H){H===!0?i.vertexAttribIPointer(D,G,Y,B,K):i.vertexAttribPointer(D,G,Y,C,B,K)}function y(D,G,Y,C){v();let B=C.attributes,K=Y.getAttributes(),H=G.defaultAttributeValues;for(let ae in K){let Z=K[ae];if(Z.location>=0){let ne=B[ae];if(ne===void 0&&(ae==="instanceMatrix"&&D.instanceMatrix&&(ne=D.instanceMatrix),ae==="instanceColor"&&D.instanceColor&&(ne=D.instanceColor)),ne!==void 0){let se=ne.normalized,Ee=ne.itemSize,Ge=e.get(ne);if(Ge===void 0)continue;let T=Ge.buffer,F=Ge.type,z=Ge.bytesPerElement,q=F===i.INT||F===i.UNSIGNED_INT||ne.gpuType===Wl;if(ne.isInterleavedBufferAttribute){let J=ne.data,ce=J.isInterleavedBuffer===!0?J.stride:J.itemSize,Ne=ne.offset;if(J.isInstancedInterleavedBuffer||J.isInstancedBufferAttribute){for(let Ue=0;Ue<Z.locationSize;Ue++)m(Z.location+Ue,J.meshPerAttribute);D.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Ue=0;Ue<Z.locationSize;Ue++)p(Z.location+Ue);i.bindBuffer(i.ARRAY_BUFFER,T);for(let Ue=0;Ue<Z.locationSize;Ue++)M(Z.location+Ue,Ee/Z.locationSize,F,se,ce*z,(Ne+Ee/Z.locationSize*Ue)*z,q)}else{if(ne.isInstancedBufferAttribute){for(let J=0;J<Z.locationSize;J++)m(Z.location+J,ne.meshPerAttribute);D.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let J=0;J<Z.locationSize;J++)p(Z.location+J);i.bindBuffer(i.ARRAY_BUFFER,T);for(let J=0;J<Z.locationSize;J++)M(Z.location+J,Ee/Z.locationSize,F,se,Ee*z,Ee/Z.locationSize*J*z,q)}}else if(H!==void 0){let se=H[ae];if(se!==void 0)switch(se.length){case 2:i.vertexAttrib2fv(Z.location,se);break;case 3:i.vertexAttrib3fv(Z.location,se);break;case 4:i.vertexAttrib4fv(Z.location,se);break;default:i.vertexAttrib1fv(Z.location,se)}}}}_()}function E(){P();for(let D in n){let G=n[D];for(let Y in G){let C=G[Y];for(let B in C){let K=C[B];for(let H in K)h(K[H].object),delete K[H];delete C[B]}}delete n[D]}}function A(D){if(n[D.id]===void 0)return;let G=n[D.id];for(let Y in G){let C=G[Y];for(let B in C){let K=C[B];for(let H in K)h(K[H].object),delete K[H];delete C[B]}}delete n[D.id]}function x(D){for(let G in n){let Y=n[G];for(let C in Y){let B=Y[C];if(B[D.id]===void 0)continue;let K=B[D.id];for(let H in K)h(K[H].object),delete K[H];delete B[D.id]}}}function b(D){for(let G in n){let Y=n[G],C=D.isInstancedMesh===!0?D.id:0,B=Y[C];if(B!==void 0){for(let K in B){let H=B[K];for(let ae in H)h(H[ae].object),delete H[ae];delete B[K]}delete Y[C],Object.keys(Y).length===0&&delete n[G]}}}function P(){I(),o=!0,r!==s&&(r=s,l(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:I,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:p,disableUnusedAttributes:_}}function cy(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function o(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function a(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let f=0;for(let d=0;d<h;d++)f+=l[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function hy(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==gi&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let b=x===mi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Gn&&x!==ei&&!b&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(Je("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:y,maxSamples:E,samples:A}}function uy(i){let e=this,t=null,n=0,s=!1,r=!1,o=new di,a=new st,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):l();else{let _=r?0:n,M=_*4,y=m.clippingState||null;c.value=y,y=h(g,f,M,d);for(let E=0;E!==M;++E)y[E]=t[E];m.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){let v=u!==null?u.length:0,p=null;if(v!==0){if(p=c.value,g!==!0||p===null){let m=d+v*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(p===null||p.length<m)&&(p=new Float32Array(m));for(let M=0,y=d;M!==v;++M,y+=4)o.copy(u[M]).applyMatrix4(_,a),o.normal.toArray(p,y),p[y+3]=o.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}var ua=class extends wn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Uo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new fs(5,5,5),r=new kn({name:"CubemapFromEquirect",uniforms:qs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Nn,blending:Gs});r.uniforms.tEquirect.value=t;let o=new Tn(s,r),a=t.minFilter;return t.minFilter===Xi&&(t.minFilter=Dn),new Br(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},cp=256,fy=3,dy=20,Lp=256,Dp=16,py=3,my=new O,gy=new Qe,Pc=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Br(1,10,null),this._boxMesh=new Tn(new fs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=my}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,f=c.autoClearColor,d=c.autoClearDepth,g=c.autoClearStencil,v=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(e.background=c.getClearColor(gy));let p=new Br(n,s,h);return p.position.copy(a),p.update(c,e),c.autoClear=u,c.autoClearColor=f,c.autoClearDepth=d,c.autoClearStencil=g,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=up(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(cp,Su(e))}_fromTexture(e,t){e.mapping===Ws||e.mapping===Gr?this._setSize(e.image.length===0?cp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=hp(e,!1,!1),n=Math.log2(e)-fy;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=hp(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ws||e.mapping===Gr?(this._cubemapMaterial===null&&(this._cubemapMaterial=fp()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=up()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=xy(),this._integrationMaterial=_y());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Dp);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-py)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(Lp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=yy());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function hp(i,e,t){return new ua(i,{minFilter:Xi,generateMipmaps:e,type:mi,colorSpace:So,depthBuffer:t})}function fa(i,e,t){return new kn({name:i,uniforms:e,vertexShader:ut.cube_vert,fragmentShader:t,side:Nn,blending:Gs,depthTest:!1,depthWrite:!1})}function xy(){return fa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Lp}u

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
	`)}function _y(){return fa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Dp}},`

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
	`)}function yy(){return fa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${dy}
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
	`)}function up(){return fa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function fp(){return fa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function vy(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===kl||d===Gl)if(e.has(f)){let g=e.get(f).texture;return a(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let v=new ua(g.height);return v.fromEquirectangularTexture(i,f),e.set(f,v),f.addEventListener("dispose",l),a(v.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,g=d===kl||d===Gl,v=d===Ws||d===Gr;if(g||v){let p=t.get(f),m=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new Pc(i)),p=g?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),p.texture;if(p!==void 0)return p.texture;{let _=f.image;return g&&_&&_.height>0||v&&_&&c(_)?(n===null&&(n=new Pc(i)),p=g?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function a(f,d){return d===kl?f.mapping=Ws:d===Gl&&(f.mapping=Gr),f}function c(f){let d=0,g=6;for(let v=0;v<g;v++)f[v]!==void 0&&d++;return d===g}function l(f){let d=f.target;d.removeEventListener("dispose",l);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function My(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&xo("WebGLRenderer: "+n+" extension not supported."),s}}}function by(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let v=r.get(g);v&&(e.remove(v),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function h(g){let v=g.attributes;for(let p in v)e.update(v[p],i.ARRAY_BUFFER)}function u(g){let v=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let _=v!==null?v.array.length:p.array.length/3-1,M=p.count>=65535?Io:Co,y=new M(Math.ceil(_/3)*6,1),E=y.array;if(v!==null){let x=v.array;m=v.version;for(let b=0,P=0;b<_;b+=3){let I=x[b+0],D=x[b+1],G=x[b+2];E[P++]=I,E[P++]=D,E[P++]=D,E[P++]=G,E[P++]=G,E[P++]=I}}else{m=p.version;for(let x=0,b=0;x<_;x+=3){let P=x+0,I=x+1,D=x+2;E[b++]=P,E[b++]=I,E[b++]=I,E[b++]=D,E[b++]=D,E[b++]=P}}y.version=m;let A=r.get(g);A&&e.remove(A),r.set(g,y)}function f(g){let v=r.get(g);if(v){let p=g.index;p!==null&&v.version<p.version&&u(g)}else u(g);return r.get(g)}function d(){for(let g in s){let v=s[g].deref();v!==void 0&&c(v)}}return{get:l,update:h,getWireframeAttribute:f,dispose:d}}function Sy(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,f){i.drawElements(n,f,r,u*o),t.update(f,n,1)}function l(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*o,d),t.update(f,n,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let v=0;for(let p=0;p<d;p++)v+=f[p];t.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function wy(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:je("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Ty(i,e,t){let n=new WeakMap,s=new zt;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let P=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",P)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],M=0;d===!0&&(M=1),g===!0&&(M=2),v===!0&&(M=3);let y=a.attributes.position.count*M,E=1;y>e.maxTextureSize&&(E=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let A=new Float32Array(y*E*4*u),x=new Ao(A,y,E,u);x.type=ei,x.needsUpdate=!0;let b=M*4;for(let I=0;I<u;I++){let D=p[I],G=m[I],Y=_[I],C=y*E*4*I;for(let B=0;B<D.count;B++){let K=B*b;d===!0&&(s.fromBufferAttribute(D,B),A[C+K+0]=s.x,A[C+K+1]=s.y,A[C+K+2]=s.z,A[C+K+3]=0),g===!0&&(s.fromBufferAttribute(G,B),A[C+K+4]=s.x,A[C+K+5]=s.y,A[C+K+6]=s.z,A[C+K+7]=0),v===!0&&(s.fromBufferAttribute(Y,B),A[C+K+8]=s.x,A[C+K+9]=s.y,A[C+K+10]=s.z,A[C+K+11]=Y.itemSize===4?s.w:1)}}f={count:u,texture:x,size:new pe(y,E)},n.set(a,f),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Ay(i,e,t,n,s){let r=new WeakMap;function o(l){let h=s.render.frame,u=l.geometry,f=e.get(l,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var Ey={[iu]:"LINEAR_TONE_MAPPING",[su]:"REINHARD_TONE_MAPPING",[ru]:"CINEON_TONE_MAPPING",[ou]:"ACES_FILMIC_TONE_MAPPING",[lu]:"AGX_TONE_MAPPING",[cu]:"NEUTRAL_TONE_MAPPING",[au]:"CUSTOM_TONE_MAPPING"};function Ry(i,e,t,n,s,r){let o=new wn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new fn;h.setAttribute("position",new bt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new bt([0,2,0,0,2,0],2));let u=new Tl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Tn(h,u),d=new Wi(-1,1,1,-1,0,1),g=null,v=null,p=!1,m,_=null,M=[],y=!1;this.setSize=function(E,A){o.setSize(E,A),a!==null&&a.setSize(E,A),c!==null&&c.setSize(E,A);for(let x=0;x<M.length;x++){let b=M[x];b.setSize&&b.setSize(E,A)}},this.setEffects=function(E){M=E,y=M.length>0&&M[0].isRenderPass===!0;let A=o.width,x=o.height;M.length>0&&a===null&&(a=new wn(A,x,{type:mi,depthBuffer:!1,stencilBuffer:!1}),c=new wn(A,x,{type:mi,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&M.some(P=>P.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&l===null&&(l=new Hi(A,x),r===!0&&(l.format=qi,l.type=Xs)),o.dispose(),o.depthTexture=b?l:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let P=0;P<M.length;P++){let I=M[P];I.setSize&&I.setSize(A,x),b&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(l)}},this.begin=function(E,A){if(p||E.toneMapping===Ti&&M.length===0)return!1;if(_=A,A!==null){let x=A.width,b=A.height;(o.width!==x||o.height!==b)&&this.setSize(x,b)}return y===!1&&E.setRenderTarget(o),m=E.toneMapping,E.toneMapping=Ti,!0},this.hasRenderPass=function(){return y},this.end=function(E,A){E.toneMapping=m,p=!0;let x=o,b=a;for(let P=0;P<M.length;P++){let I=M[P];I.enabled!==!1&&(I.render(E,b,x,A),I.needsSwap!==!1&&(x=b,b=b===a?c:a))}if(g!==E.outputColorSpace||v!==E.toneMapping){g=E.outputColorSpace,v=E.toneMapping,u.defines={},yt.getTransfer(g)===Et&&(u.defines.SRGB_TRANSFER="");let P=Ey[v];P&&(u.defines[P]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=x.texture,E.setRenderTarget(_),E.render(f,d),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Np=new Sn,Up=new Hi(1,1),Fp=new Oo(1),Op=new Ao,Bp=new pl,zp=new Uo,dp=[],pp=[],mp=new Float32Array(16),gp=new Float32Array(9),xp=new Float32Array(4);function Wr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=dp[s];if(r===void 0&&(r=new Float32Array(s),dp[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function an(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function ln(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Dc(i,e){let t=pp[e];t===void 0&&(t=new Int32Array(e),pp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Cy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Iy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2fv(this.addr,e),ln(t,e)}}function Py(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(an(t,e))return;i.uniform3fv(this.addr,e),ln(t,e)}}function Ly(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4fv(this.addr,e),ln(t,e)}}function Dy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),ln(t,e)}else{if(an(t,n))return;xp.set(n),i.uniformMatrix2fv(this.addr,!1,xp),ln(t,n)}}function Ny(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),ln(t,e)}else{if(an(t,n))return;gp.set(n),i.uniformMatrix3fv(this.addr,!1,gp),ln(t,n)}}function Uy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),ln(t,e)}else{if(an(t,n))return;mp.set(n),i.uniformMatrix4fv(this.addr,!1,mp),ln(t,n)}}function Fy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Oy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2iv(this.addr,e),ln(t,e)}}function By(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;i.uniform3iv(this.addr,e),ln(t,e)}}function zy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4iv(this.addr,e),ln(t,e)}}function ky(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Gy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2uiv(this.addr,e),ln(t,e)}}function Vy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;i.uniform3uiv(this.addr,e),ln(t,e)}}function Hy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4uiv(this.addr,e),ln(t,e)}}function Nc(i){return i.version===0&&(i.compareFunction=yu,i.needsUpdate=!0),i}function Wy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Nc(Up):r=Np,t.setTexture2D(e||r,s)}function Xy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Bp,s)}function qy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Nc(Fp):r=zp,t.setTextureCube(e||r,s)}function Yy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Op,s)}function Ky(i){switch(i){case 5126:return Cy;case 35664:return Iy;case 35665:return Py;case 35666:return Ly;case 35674:return Dy;case 35675:return Ny;case 35676:return Uy;case 5124:case 35670:return Fy;case 35667:case 35671:return Oy;case 35668:case 35672:return By;case 35669:case 35673:return zy;case 5125:return ky;case 36294:return Gy;case 36295:return Vy;case 36296:return Hy;case 35678:case 36198:case 36298:case 36306:case 35682:return Wy;case 35679:case 36299:case 36307:return Xy;case 35680:case 36300:case 36308:case 36293:return qy;case 36289:case 36303:case 36311:case 36292:return Yy}}function Zy(i,e){i.uniform1fv(this.addr,e)}function Jy(i,e){let t=Wr(e,this.size,2);i.uniform2fv(this.addr,t)}function $y(i,e){let t=Wr(e,this.size,3);i.uniform3fv(this.addr,t)}function jy(i,e){let t=Wr(e,this.size,4);i.uniform4fv(this.addr,t)}function Qy(i,e){let t=Wr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function ev(i,e){let t=Wr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function tv(i,e){let t=Wr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function nv(i,e){i.uniform1iv(this.addr,e)}function iv(i,e){i.uniform2iv(this.addr,e)}function sv(i,e){i.uniform3iv(this.addr,e)}function rv(i,e){i.uniform4iv(this.addr,e)}function ov(i,e){i.uniform1uiv(this.addr,e)}function av(i,e){i.uniform2uiv(this.addr,e)}function lv(i,e){i.uniform3uiv(this.addr,e)}function cv(i,e){i.uniform4uiv(this.addr,e)}function hv(i,e,t){let n=this.cache,s=e.length,r=Dc(t,s);an(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Nc(Up):o=Np;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function uv(i,e,t){let n=this.cache,s=e.length,r=Dc(t,s);an(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Bp,r[o])}function fv(i,e,t){let n=this.cache,s=e.length,r=Dc(t,s);an(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Nc(Fp):o=zp;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function dv(i,e,t){let n=this.cache,s=e.length,r=Dc(t,s);an(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Op,r[o])}function pv(i){switch(i){case 5126:return Zy;case 35664:return Jy;case 35665:return $y;case 35666:return jy;case 35674:return Qy;case 35675:return ev;case 35676:return tv;case 5124:case 35670:return nv;case 35667:case 35671:return iv;case 35668:case 35672:return sv;case 35669:case 35673:return rv;case 5125:return ov;case 36294:return av;case 36295:return lv;case 36296:return cv;case 35678:case 36198:case 36298:case 36306:case 35682:return hv;case 35679:case 36299:case 36307:return uv;case 35680:case 36300:case 36308:case 36293:return fv;case 36289:case 36303:case 36311:case 36292:return dv}}var Du=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ky(t.type)}},Nu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=pv(t.type)}},Uu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Pu=/(\w+)(\])?(\[|\.)?/g;function _p(i,e){i.seq.push(e),i.map[e.id]=e}function mv(i,e,t){let n=i.name,s=n.length;for(Pu.lastIndex=0;;){let r=Pu.exec(n),o=Pu.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){_p(t,l===void 0?new Du(a,i,e):new Nu(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Uu(a),_p(t,u)),t=u}}}var Hr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);mv(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function yp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var gv=37297,xv=0;function _v(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var vp=new st;function yv(i){yt._getMatrix(vp,yt.workingColorSpace,i);let e=`mat3( ${vp.elements.map(t=>t.toFixed(4))} )`;switch(yt.getTransfer(i)){case wo:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return Je("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Mp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+_v(i.getShaderSource(e),a)}else return r}function vv(i,e){let t=yv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Mv={[iu]:"Linear",[su]:"Reinhard",[ru]:"Cineon",[ou]:"ACESFilmic",[lu]:"AgX",[cu]:"Neutral",[au]:"Custom"};function bv(i,e){let t=Mv[e];return t===void 0?(Je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ic=new O;function Sv(){yt.getLuminanceCoefficients(Ic);let i=Ic.x.toFixed(4),e=Ic.y.toFixed(4),t=Ic.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ha).join(`
`)}function Tv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Av(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ha(i){return i!==""}function bp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Sp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ev=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fu(i){return i.replace(Ev,Rv)}function Rv(i,e){let t=ut[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Fu(t)}var Cv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wp(i){return i.replace(Cv,Iv)}function Iv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Tp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Pv={[ta]:"SHADOWMAP_TYPE_PCF",[zr]:"SHADOWMAP_TYPE_VSM"};function Lv(i){return Pv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Dv={[Gr]:"ENVMAP_MODE_REFRACTION"};function Nv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Dv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Uv={[zl]:"ENVMAP_BLENDING_MULTIPLY",[kd]:"ENVMAP_BLENDING_MIX",[Gd]:"ENVMAP_BLENDING_ADD"};function Fv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Uv[i.combine]||"ENVMAP_BLENDING_NONE"}function Ov(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Lv(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Nv(t),u=Fv(t),f=wv(t),d=Tv(r),g=s.createProgram(),v,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ha).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ha).join(`
`),p.length>0&&(p+=`
`)):(v=[Tp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ha).join(`
`),p=[Tp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ti?"#define TONE_MAPPING":"",t.toneMapping!==Ti?ut.tonemapping_pars_fragment:"",t.toneMapping!==Ti?bv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ut.colorspace_pars_fragment,vv("linearToOutputTexel",t.outputColorSpace),Sv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ha).join(`
`)),o=Fu(o),o=bp(o,t),o=Sp(o,t),a=Fu(a),a=bp(a,t),a=Sp(a,t),o=wp(o),a=wp(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",t.glslVersion===Mu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Mu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=m+v+o,M=m+p+a,y=yp(s,s.VERTEX_SHADER,_),E=yp(s,s.FRAGMENT_SHADER,M);s.attachShader(g,y),s.attachShader(g,E),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function A(I){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(g)||"",G=s.getShaderInfoLog(y)||"",Y=s.getShaderInfoLog(E)||"",C=D.trim(),B=G.trim(),K=Y.trim(),H=!0,ae=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,y,E);else{let Z=Mp(s,y,"vertex"),ne=Mp(s,E,"fragment");je("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+C+`
`+Z+`
`+ne)}else C!==""?Je("WebGLProgram: Program Info Log:",C):(B===""||K==="")&&(ae=!1);ae&&(I.diagnostics={runnable:H,programLog:C,vertexShader:{log:B,prefix:v},fragmentShader:{log:K,prefix:p}})}s.deleteShader(y),s.deleteShader(E),x=new Hr(s,g),b=Av(s,g)}let x;this.getUniforms=function(){return x===void 0&&A(this),x};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(g,gv)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=xv++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=E,this}var Bv=0,Ou=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Bu(e),t.set(e,n)),n}},Bu=class{constructor(e){this.id=Bv++,this.code=e,this.usedTimes=0}};function zv(i){return i===xs||i===aa||i===la}function kv(i,e,t,n,s,r){let o=new Eo,a=new Ou,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return c.add(x),x===0?"uv":`uv${x}`}function g(x,b,P,I,D,G){let Y=I.fog,C=D.geometry,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?I.environment:null,K=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,H=e.get(x.envMap||B,K),ae=f[x.type],Z=n.precision;x.precision!==null&&(Z=n.getMaxPrecision(x.precision),Z!==x.precision&&Je("WebGLProgram.getParameters:",x.precision,"not supported, using",Z,"instead."));let ne=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,se=ne!==void 0?ne.length:0,Ee=0;C.morphAttributes.position!==void 0&&(Ee=1),C.morphAttributes.normal!==void 0&&(Ee=2),C.morphAttributes.color!==void 0&&(Ee=3);let Ge,T,F,z;if(ae){let Re=Ei[ae];Ge=Re.vertexShader,T=Re.fragmentShader}else{Ge=x.vertexShader,T=x.fragmentShader;let Re=a.getVertexShaderStage(x),It=a.getFragmentShaderStage(x);a.update(x,Re,It),F=Re.id,z=It.id}let q=i.getRenderTarget(),J=i.state.buffers.depth.getReversed(),ce=D.isInstancedMesh===!0,Ne=D.isBatchedMesh===!0,Ue=!!x.map,De=!!x.matcap,Xe=!!H,re=Xe&&H.isPMREMTexture===!0,me=!!x.aoMap,ge=!!x.lightMap,Le=!!x.bumpMap&&x.wireframe===!1,Se=!!x.normalMap,rt=!!x.displacementMap,ke=!!x.emissiveMap,mt=!!x.metalnessMap,gt=!!x.roughnessMap,wt=x.anisotropy>0,U=x.clearcoat>0,Qt=x.diffuseRoughness>0,dt=x.dispersion>0,Lt=x.retroreflectivity>0,we=x.iridescence>0,Yt=x.sheen>0,Ze=x.transmission>0,tt=wt&&!!x.anisotropyMap,R=U&&!!x.clearcoatMap,S=U&&!!x.clearcoatNormalMap,W=U&&!!x.clearcoatRoughnessMap,he=Qt&&!!x.diffuseRoughnessMap,oe=we&&!!x.iridescenceMap,xe=we&&!!x.iridescenceThicknessMap,Te=Yt&&!!x.sheenColorMap,ee=Yt&&!!x.sheenRoughnessMap,te=!!x.specularMap,ye=!!x.specularColorMap,L=!!x.specularIntensityMap,ie=Ze&&!!x.transmissionMap,j=Ze&&!!x.thicknessMap,ve=!!x.gradientMap,de=!!x.alphaMap,_e=x.alphaTest>0,Ve=!!x.alphaHash,ht=!!x.extensions,ue=Ti;x.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(ue=i.toneMapping);let Ye=re?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,ct={shaderID:ae,shaderType:x.type,shaderName:x.name,vertexShader:Ge,fragmentShader:T,defines:x.defines,customVertexShaderID:F,customFragmentShaderID:z,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:Z,batching:Ne,batchingColor:Ne&&D._colorsTexture!==null,instancing:ce,instancingColor:ce&&D.instanceColor!==null,instancingMorph:ce&&D.morphTexture!==null,outputColorSpace:q===null?i.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:yt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ue,matcap:De,envMap:Xe,envMapMode:Xe&&H.mapping,envMapPMREM:re,envMapMaxLod:re?Ye.length-1:null,envMapSize:re?Ye[0].width:null,aoMap:me,lightMap:ge,bumpMap:Le,normalMap:Se,displacementMap:rt,emissiveMap:ke,normalMapObjectSpace:Se&&x.normalMapType===Hd,normalMapTangentSpace:Se&&x.normalMapType===Ec,packedNormalMap:Se&&x.normalMapType===Ec&&zv(x.normalMap.format),metalnessMap:mt,roughnessMap:gt,anisotropy:wt,anisotropyMap:tt,clearcoat:U,clearcoatMap:R,clearcoatNormalMap:S,clearcoatRoughnessMap:W,diffuseRoughness:Qt,diffuseRoughnessMap:he,dispersion:dt,retroreflection:Lt,iridescence:we,iridescenceMap:oe,iridescenceThicknessMap:xe,sheen:Yt,sheenColorMap:Te,sheenRoughnessMap:ee,specularMap:te,specularColorMap:ye,specularIntensityMap:L,transmission:Ze,transmissionMap:ie,thicknessMap:j,gradientMap:ve,opaque:x.transparent===!1&&x.blending===kr&&x.alphaToCoverage===!1,alphaMap:de,alphaTest:_e,alphaHash:Ve,combine:x.combine,mapUv:Ue&&d(x.map.channel),aoMapUv:me&&d(x.aoMap.channel),lightMapUv:ge&&d(x.lightMap.channel),bumpMapUv:Le&&d(x.bumpMap.channel),normalMapUv:Se&&d(x.normalMap.channel),displacementMapUv:rt&&d(x.displacementMap.channel),emissiveMapUv:ke&&d(x.emissiveMap.channel),metalnessMapUv:mt&&d(x.metalnessMap.channel),roughnessMapUv:gt&&d(x.roughnessMap.channel),anisotropyMapUv:tt&&d(x.anisotropyMap.channel),clearcoatMapUv:R&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:S&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:he&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:oe&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:ee&&d(x.sheenRoughnessMap.channel),specularMapUv:te&&d(x.specularMap.channel),specularColorMapUv:ye&&d(x.specularColorMap.channel),specularIntensityMapUv:L&&d(x.specularIntensityMap.channel),transmissionMapUv:ie&&d(x.transmissionMap.channel),thicknessMapUv:j&&d(x.thicknessMap.channel),alphaMapUv:de&&d(x.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(Se||wt),vertexNormals:!!C.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!C.attributes.uv&&(Ue||de),fog:!!Y,useFog:x.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||C.attributes.normal===void 0&&Se===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:J,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:Ee,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:G.filter(Re=>Re.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:ue,decodeVideoTexture:Ue&&x.map.isVideoTexture===!0&&yt.getTransfer(x.map.colorSpace)===Et,decodeVideoTextureEmissive:ke&&x.emissiveMap.isVideoTexture===!0&&yt.getTransfer(x.emissiveMap.colorSpace)===Et,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Un,flipSided:x.side===Nn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ht&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ht&&x.extensions.multiDraw===!0||Ne)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ct.vertexUv1s=c.has(1),ct.vertexUv2s=c.has(2),ct.vertexUv3s=c.has(3),c.clear(),ct}function v(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)b.push(P),b.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(p(b,x),m(b,x),b.push(i.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function p(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function m(x,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function _(x){let b=f[x.type],P;if(b){let I=Ei[b];P=op.clone(I.uniforms)}else P=x.uniforms;return P}function M(x,b){let P=h.get(b);return P!==void 0?++P.usedTimes:(P=new Ov(i,b,x,s),l.push(P),h.set(b,P)),P}function y(x){if(--x.usedTimes===0){let b=l.indexOf(x);l[b]=l[l.length-1],l.pop(),h.delete(x.cacheKey),x.destroy()}}function E(x){a.remove(x)}function A(){a.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:_,acquireProgram:M,releaseProgram:y,releaseShaderCache:E,programs:l,dispose:A}}function Gv(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Vv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Ap(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ep(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,g,v,p,m){let _=i[e];return _===void 0?(_={id:f.id,object:f,geometry:d,material:g,materialVariant:o(f),groupOrder:v,renderOrder:f.renderOrder,z:p,group:m},i[e]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=g,_.materialVariant=o(f),_.groupOrder=v,_.renderOrder=f.renderOrder,_.z=p,_.group=m),e++,_}function c(f,d,g,v,p,m,_){_.reversedDepth===!0&&(p=-p);let M=a(f,d,g,v,p,m);g.transmission>0?n.push(M):g.transparent===!0?s.push(M):t.push(M)}function l(f,d,g,v,p,m){let _=a(f,d,g,v,p,m);g.transmission>0?n.unshift(_):g.transparent===!0?s.unshift(_):t.unshift(_)}function h(f,d){t.length>1&&t.sort(f||Vv),n.length>1&&n.sort(d||Ap),s.length>1&&s.sort(d||Ap)}function u(){for(let f=e,d=i.length;f<d;f++){let g=i[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function Hv(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Ep,i.set(n,[o])):s>=r.length?(o=new Ep,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Wv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new O,color:new Qe};break;case"SpotLight":t={position:new O,direction:new O,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":t={color:new Qe,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function Xv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var qv=0;function Yv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Kv(i){let e=new Wv,t=Xv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new O);let s=new O,r=new Pt,o=new Pt;function a(l){let h=0,u=0,f=0;for(let G=0;G<9;G++)n.probe[G].set(0,0,0);let d=0,g=0,v=0,p=0,m=0,_=0,M=0,y=0,E=0,A=0,x=0,b=0,P=0,I=0;l.sort(Yv);for(let G=0,Y=l.length;G<Y;G++){let C=l[G],B=C.color,K=C.intensity,H=C.distance,ae=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===xs?ae=C.shadow.map.texture:ae=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=B.r*K,u+=B.g*K,f+=B.b*K;else if(C.isLightProbe){for(let Z=0;Z<9;Z++)n.probe[Z].addScaledVector(C.sh.coefficients[Z],K);I++}else if(C.isSunLight){let Z=e.get(C);if(Z.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let ne=C.shadow,se=t.get(C);se.shadowIntensity=ne.intensity,se.shadowBias=ne.bias,se.shadowNormalBias=ne.normalBias,se.shadowRadius=ne.radius,se.shadowMapSize.copy(ne.mapSize).multiply(ne.getFrameExtents()),n.sunShadow[g]=se,n.sunShadowMap[g]=ae;let Ee=ne.getViewportCount();for(let Ge=0;Ge<Ee;Ge++)n.sunShadowMatrix[v+Ge]=ne.getMatrix(Ge),n.sunShadowCascade[v+Ge]=ne._cascadeData[Ge];v+=Ee,g++}n.sun[d]=Z,d++}else if(C.isDirectionalLight){let Z=e.get(C);if(Z.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let ne=C.shadow,se=t.get(C);se.shadowIntensity=ne.intensity,se.shadowBias=ne.bias,se.shadowNormalBias=ne.normalBias,se.shadowRadius=ne.radius,se.shadowMapSize=ne.mapSize,n.directionalShadow[p]=se,n.directionalShadowMap[p]=ae,n.directionalShadowMatrix[p]=C.shadow.matrix,E++}n.directional[p]=Z,p++}else if(C.isSpotLight){let Z=e.get(C);Z.position.setFromMatrixPosition(C.matrixWorld),Z.color.copy(B).multiplyScalar(K),Z.distance=H,Z.coneCos=Math.cos(C.angle),Z.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),Z.decay=C.decay,n.spot[_]=Z;let ne=C.shadow;if(C.map&&(n.spotLightMap[b]=C.map,b++,ne.updateMatrices(C),C.castShadow&&P++),n.spotLightMatrix[_]=ne.matrix,C.castShadow){let se=t.get(C);se.shadowIntensity=ne.intensity,se.shadowBias=ne.bias,se.shadowNormalBias=ne.normalBias,se.shadowRadius=ne.radius,se.shadowMapSize=ne.mapSize,n.spotShadow[_]=se,n.spotShadowMap[_]=ae,x++}_++}else if(C.isRectAreaLight){let Z=e.get(C);Z.color.copy(B).multiplyScalar(K),Z.halfWidth.set(C.width*.5,0,0),Z.halfHeight.set(0,C.height*.5,0),n.rectArea[M]=Z,M++}else if(C.isPointLight){let Z=e.get(C);if(Z.color.copy(C.color).multiplyScalar(C.intensity),Z.distance=C.distance,Z.decay=C.decay,C.castShadow){let ne=C.shadow,se=t.get(C);se.shadowIntensity=ne.intensity,se.shadowBias=ne.bias,se.shadowNormalBias=ne.normalBias,se.shadowRadius=ne.radius,se.shadowMapSize=ne.mapSize,se.shadowCameraNear=ne.camera.near,se.shadowCameraFar=ne.camera.far,n.pointShadow[m]=se,n.pointShadowMap[m]=ae,n.pointShadowMatrix[m]=C.shadow.matrix,A++}n.point[m]=Z,m++}else if(C.isHemisphereLight){let Z=e.get(C);Z.skyColor.copy(C.color).multiplyScalar(K),Z.groundColor.copy(C.groundColor).multiplyScalar(K),n.hemi[y]=Z,y++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ce.LTC_FLOAT_1,n.rectAreaLTC2=Ce.LTC_FLOAT_2):(n.rectAreaLTC1=Ce.LTC_HALF_1,n.rectAreaLTC2=Ce.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let D=n.hash;(D.sunLength!==d||D.directionalLength!==p||D.pointLength!==m||D.spotLength!==_||D.rectAreaLength!==M||D.hemiLength!==y||D.numSunShadows!==g||D.numDirectionalShadows!==E||D.numPointShadows!==A||D.numSpotShadows!==x||D.numSpotMaps!==b||D.numLightProbes!==I)&&(n.sun.length=d,n.directional.length=p,n.spot.length=_,n.rectArea.length=M,n.point.length=m,n.hemi.length=y,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-P,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=I,D.sunLength=d,D.directionalLength=p,D.pointLength=m,D.spotLength=_,D.rectAreaLength=M,D.hemiLength=y,D.numSunShadows=g,D.numDirectionalShadows=E,D.numPointShadows=A,D.numSpotShadows=x,D.numSpotMaps=b,D.numLightProbes=I,n.version=qv++)}function c(l,h){let u=0,f=0,d=0,g=0,v=0,p=0,m=h.matrixWorldInverse;for(let _=0,M=l.length;_<M;_++){let y=l[_];if(y.isSunLight){let E=n.sun[u];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(m),u++}else if(y.isDirectionalLight){let E=n.directional[f];E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),f++}else if(y.isSpotLight){let E=n.spot[g];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),g++}else if(y.isRectAreaLight){let E=n.rectArea[v];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),v++}else if(y.isPointLight){let E=n.point[d];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let E=n.hemi[p];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(m),p++}}}return{setup:a,setupView:c,state:n}}function Rp(i){let e=new Kv(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){n.push(u)}function c(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function l(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function Zv(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Rp(i),e.set(s,[a])):r>=o.length?(a=new Rp(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Jv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$v=`uniform sampler2D shadow_pass;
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
}`,jv=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],Qv=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],Cp=new Pt,ca=new O,Lu=new O;function e1(i,e,t){let n=new us,s=new pe,r=new pe,o=new zt,a=new Al,c=new El,l={},h=t.maxTextureSize,u={[gs]:Nn,[Nn]:gs,[Un]:Un},f=new kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:Jv,fragmentShader:$v}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new fn;g.setAttribute("position",new Qn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Tn(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ta;let m=this.type;this.render=function(A,x,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;this.type===Md&&(Je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ta);let P=i.getRenderTarget(),I=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),G=i.state;G.setBlending(Gs),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let Y=m!==this.type;Y&&x.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(B=>B.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,B=A.length;C<B;C++){let K=A[C],H=K.shadow;if(H===void 0){Je("WebGLShadowMap:",K,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let ae=H.getFrameExtents();s.multiply(ae),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ae.x),s.x=r.x*ae.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ae.y),s.y=r.y*ae.y,H.mapSize.y=r.y));let Z=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=Z,H.map===null||Y===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===zr){if(K.isPointLight){Je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new wn(s.x,s.y,{format:xs,type:mi,minFilter:Dn,magFilter:Dn,generateMipmaps:!1}),H.map.texture.name=K.name+".shadowMap",H.map.depthTexture=new Hi(s.x,s.y,ei),H.map.depthTexture.name=K.name+".shadowMapDepth",H.map.depthTexture.format=zi,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Nt,H.map.depthTexture.magFilter=Nt}else K.isPointLight?(H.map=new ua(s.x),H.map.depthTexture=new Oo(s.x,pi)):(H.map=new wn(s.x,s.y),H.map.depthTexture=new Hi(s.x,s.y,pi)),H.map.depthTexture.name=K.name+".shadowMap",H.map.depthTexture.format=zi,this.type===ta?(H.map.depthTexture.compareFunction=Z?_u:xu,H.map.depthTexture.minFilter=Dn,H.map.depthTexture.magFilter=Dn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Nt,H.map.depthTexture.magFilter=Nt);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let ne=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();K.isPointLight!==!0&&H.updateMatrices(K,b);let se=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:b.layers;for(let Ee=0;Ee<ne;Ee++){let Ge=H.getCamera(Ee);if(K.isPointLight){let T=H.camera,F=H.matrix,z=K.distance||T.far;z!==T.far&&(T.far=z,T.updateProjectionMatrix()),ca.setFromMatrixPosition(K.matrixWorld),T.position.copy(ca),Lu.copy(T.position),Lu.add(jv[Ee]),T.up.copy(Qv[Ee]),T.lookAt(Lu),T.updateMatrixWorld(),F.makeTranslation(-ca.x,-ca.y,-ca.z),Cp.multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Cp,T.coordinateSystem,T.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,Ee),i.clear();else{Ee===0&&(i.setRenderTarget(H.map),i.clear());let T=H.getViewport(Ee);o.set(r.x*T.x,r.y*T.y,r.x*T.z,r.y*T.w),G.viewport(o)}n=H.getFrustum(Ee),y(x,b,Ge,K,se,this.type)}H.isPointLightShadow!==!0&&this.type===zr&&_(H,b),H.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(P,I,D)};function _(A,x){let b=e.update(v);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null?A.mapPass=new wn(s.x,s.y,{format:xs,type:mi}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),f.uniforms.shadow_pass.value=A.map.depthTexture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(x,null,b,f,v,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(x,null,b,d,v,null)}function M(A,x,b,P){let I=null,D=b.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(D!==void 0)I=D;else if(I=b.isPointLight===!0?c:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let G=I.uuid,Y=x.uuid,C=l[G];C===void 0&&(C={},l[G]=C);let B=C[Y];B===void 0&&(B=I.clone(),C[Y]=B,x.addEventListener("dispose",E)),I=B}if(I.visible=x.visible,I.wireframe=x.wireframe,P===zr?I.side=x.shadowSide!==null?x.shadowSide:x.side:I.side=x.shadowSide!==null?x.shadowSide:u[x.side],I.alphaMap=x.alphaMap,I.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,I.map=x.map,I.clipShadows=x.clipShadows,I.clippingPlanes=x.clippingPlanes,I.clipIntersection=x.clipIntersection,I.displacementMap=x.displacementMap,I.displacementScale=x.displacementScale,I.displacementBias=x.displacementBias,I.wireframeLinewidth=x.wireframeLinewidth,I.linewidth=x.linewidth,b.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let G=i.properties.get(I);G.light=b}return I}function y(A,x,b,P,I,D){if(A.visible===!1)return;if(A.layers.test(I)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&D===zr)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,A.matrixWorld);let C=e.update(A),B=A.material;if(Array.isArray(B)){let K=C.groups;for(let H=0,ae=K.length;H<ae;H++){let Z=K[H],ne=B[Z.materialIndex];if(ne&&ne.visible){let se=M(A,ne,P,D);A.onBeforeShadow(i,A,x,b,C,se,Z),i.renderBufferDirect(b,null,C,se,A,Z),A.onAfterShadow(i,A,x,b,C,se,Z)}}}else if(B.visible){let K=M(A,B,P,D);A.onBeforeShadow(i,A,x,b,C,K,null),i.renderBufferDirect(b,null,C,K,A,null),A.onAfterShadow(i,A,x,b,C,K,null)}}let Y=A.children;for(let C=0,B=Y.length;C<B;C++)y(Y[C],x,b,P,I,D)}function E(A){A.target.removeEventListener("dispose",E);for(let b in l){let P=l[b],I=A.target.uuid;I in P&&(P[I].dispose(),delete P[I])}}}function t1(i,e){function t(){let L=!1,ie=new zt,j=null,ve=new zt(0,0,0,0);return{setMask:function(de){j!==de&&!L&&(i.colorMask(de,de,de,de),j=de)},setLocked:function(de){L=de},setClear:function(de,_e,Ve,ht,ue){ue===!0&&(de*=ht,_e*=ht,Ve*=ht),ie.set(de,_e,Ve,ht),ve.equals(ie)===!1&&(i.clearColor(de,_e,Ve,ht),ve.copy(ie))},reset:function(){L=!1,j=null,ve.set(-1,0,0,0)}}}function n(){let L=!1,ie=!1,j=null,ve=null,de=null;return{setReversed:function(_e){if(ie!==_e){let Ve=e.get("EXT_clip_control");_e?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT),ie=_e;let ht=de;de=null,this.setClear(ht)}},getReversed:function(){return ie},setTest:function(_e){_e?J(i.DEPTH_TEST):ce(i.DEPTH_TEST)},setMask:function(_e){j!==_e&&!L&&(i.depthMask(_e),j=_e)},setFunc:function(_e){if(ie&&(_e=Qd[_e]),ve!==_e){switch(_e){case il:i.depthFunc(i.NEVER);break;case sl:i.depthFunc(i.ALWAYS);break;case rl:i.depthFunc(i.LESS);break;case wr:i.depthFunc(i.LEQUAL);break;case ol:i.depthFunc(i.EQUAL);break;case al:i.depthFunc(i.GEQUAL);break;case ll:i.depthFunc(i.GREATER);break;case cl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ve=_e}},setLocked:function(_e){L=_e},setClear:function(_e){de!==_e&&(de=_e,ie&&(_e=1-_e),i.clearDepth(_e))},reset:function(){L=!1,j=null,ve=null,de=null,ie=!1}}}function s(){let L=!1,ie=null,j=null,ve=null,de=null,_e=null,Ve=null,ht=null,ue=null;return{setTest:function(Ye){L||(Ye?J(i.STENCIL_TEST):ce(i.STENCIL_TEST))},setMask:function(Ye){ie!==Ye&&!L&&(i.stencilMask(Ye),ie=Ye)},setFunc:function(Ye,ct,Re){(j!==Ye||ve!==ct||de!==Re)&&(i.stencilFunc(Ye,ct,Re),j=Ye,ve=ct,de=Re)},setOp:function(Ye,ct,Re){(_e!==Ye||Ve!==ct||ht!==Re)&&(i.stencilOp(Ye,ct,Re),_e=Ye,Ve=ct,ht=Re)},setLocked:function(Ye){L=Ye},setClear:function(Ye){ue!==Ye&&(i.clearStencil(Ye),ue=Ye)},reset:function(){L=!1,ie=null,j=null,ve=null,de=null,_e=null,Ve=null,ht=null,ue=null}}}let r=new t,o=new n,a=new s,c={},l=new WeakMap,h={},u={},f={},d=new WeakMap,g=[],v=null,p=!1,m=null,_=null,M=null,y=null,E=null,A=null,x=null,b=new Qe(0,0,0),P=0,I=!1,D=null,G=null,Y=null,C=null,B=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,ae=0,Z=i.getParameter(i.VERSION);Z.indexOf("WebGL")!==-1?(ae=parseFloat(/^WebGL (\d)/.exec(Z)[1]),H=ae>=1):Z.indexOf("OpenGL ES")!==-1&&(ae=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),H=ae>=2);let ne=null,se={},Ee=i.getParameter(i.SCISSOR_BOX),Ge=i.getParameter(i.VIEWPORT),T=new zt().fromArray(Ee),F=new zt().fromArray(Ge);function z(L,ie,j,ve){let de=new Uint8Array(4),_e=i.createTexture();i.bindTexture(L,_e),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ve=0;Ve<j;Ve++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(ie,0,i.RGBA,1,1,ve,0,i.RGBA,i.UNSIGNED_BYTE,de):i.texImage2D(ie+Ve,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,de);return _e}let q={};q[i.TEXTURE_2D]=z(i.TEXTURE_2D,i.TEXTURE_2D,1),q[i.TEXTURE_CUBE_MAP]=z(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[i.TEXTURE_2D_ARRAY]=z(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),q[i.TEXTURE_3D]=z(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(i.DEPTH_TEST),o.setFunc(wr),Le(!1),Se($h),J(i.CULL_FACE),me(Gs);function J(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function ce(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function Ne(L,ie){return f[L]!==ie?(i.bindFramebuffer(L,ie),f[L]=ie,L===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ie),L===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ie),!0):!1}function Ue(L,ie){let j=g,ve=!1;if(L){j=d.get(ie),j===void 0&&(j=[],d.set(ie,j));let de=L.textures;if(j.length!==de.length||j[0]!==i.COLOR_ATTACHMENT0){for(let _e=0,Ve=de.length;_e<Ve;_e++)j[_e]=i.COLOR_ATTACHMENT0+_e;j.length=de.length,ve=!0}}else j[0]!==i.BACK&&(j[0]=i.BACK,ve=!0);ve&&i.drawBuffers(j)}function De(L){return v!==L?(i.useProgram(L),v=L,!0):!1}let Xe={[Hs]:i.FUNC_ADD,[Sd]:i.FUNC_SUBTRACT,[wd]:i.FUNC_REVERSE_SUBTRACT};Xe[Td]=i.MIN,Xe[Ad]=i.MAX;let re={[Ed]:i.ZERO,[Rd]:i.ONE,[Cd]:i.SRC_COLOR,[tu]:i.SRC_ALPHA,[Ud]:i.SRC_ALPHA_SATURATE,[Dd]:i.DST_COLOR,[Pd]:i.DST_ALPHA,[Id]:i.ONE_MINUS_SRC_COLOR,[nu]:i.ONE_MINUS_SRC_ALPHA,[Nd]:i.ONE_MINUS_DST_COLOR,[Ld]:i.ONE_MINUS_DST_ALPHA,[Fd]:i.CONSTANT_COLOR,[Od]:i.ONE_MINUS_CONSTANT_COLOR,[Bd]:i.CONSTANT_ALPHA,[zd]:i.ONE_MINUS_CONSTANT_ALPHA};function me(L,ie,j,ve,de,_e,Ve,ht,ue,Ye){if(L===Gs){p===!0&&(ce(i.BLEND),p=!1);return}if(p===!1&&(J(i.BLEND),p=!0),L!==bd){if(L!==m||Ye!==I){if((_!==Hs||E!==Hs)&&(i.blendEquation(i.FUNC_ADD),_=Hs,E=Hs),Ye)switch(L){case kr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vs:i.blendFunc(i.ONE,i.ONE);break;case Qh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case eu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:je("WebGLState: Invalid blending: ",L);break}else switch(L){case kr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Qh:je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case eu:je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:je("WebGLState: Invalid blending: ",L);break}M=null,y=null,A=null,x=null,b.set(0,0,0),P=0,m=L,I=Ye}return}de=de||ie,_e=_e||j,Ve=Ve||ve,(ie!==_||de!==E)&&(i.blendEquationSeparate(Xe[ie],Xe[de]),_=ie,E=de),(j!==M||ve!==y||_e!==A||Ve!==x)&&(i.blendFuncSeparate(re[j],re[ve],re[_e],re[Ve]),M=j,y=ve,A=_e,x=Ve),(ht.equals(b)===!1||ue!==P)&&(i.blendColor(ht.r,ht.g,ht.b,ue),b.copy(ht),P=ue),m=L,I=!1}function ge(L,ie){L.side===Un?ce(i.CULL_FACE):J(i.CULL_FACE);let j=L.side===Nn;ie&&(j=!j),Le(j),L.blending===kr&&L.transparent===!1?me(Gs):me(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let ve=L.stencilWrite;a.setTest(ve),ve&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ke(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):ce(i.SAMPLE_ALPHA_TO_COVERAGE)}function Le(L){D!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),D=L)}function Se(L){L!==yd?(J(i.CULL_FACE),L!==G&&(L===$h?i.cullFace(i.BACK):L===vd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ce(i.CULL_FACE),G=L}function rt(L){L!==Y&&(H&&i.lineWidth(L),Y=L)}function ke(L,ie,j){L?(J(i.POLYGON_OFFSET_FILL),(C!==ie||B!==j)&&(C=ie,B=j,o.getReversed()&&(ie=-ie,j=-j),i.polygonOffset(ie,j))):ce(i.POLYGON_OFFSET_FILL)}function mt(L){L?J(i.SCISSOR_TEST):ce(i.SCISSOR_TEST)}function gt(L){L===void 0&&(L=i.TEXTURE0+K-1),ne!==L&&(i.activeTexture(L),ne=L)}function wt(L,ie,j){j===void 0&&(ne===null?j=i.TEXTURE0+K-1:j=ne);let ve=se[j];ve===void 0&&(ve={type:void 0,texture:void 0},se[j]=ve),(ve.type!==L||ve.texture!==ie)&&(ne!==j&&(i.activeTexture(j),ne=j),i.bindTexture(L,ie||q[L]),ve.type=L,ve.texture=ie)}function U(){let L=se[ne];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Qt(){try{i.compressedTexImage2D(...arguments)}catch(L){je("WebGLState:",L)}}function dt(){try{i.compressedTexImage3D(...arguments)}catch(L){je("WebGLState:",L)}}function Lt(){try{i.texSubImage2D(...arguments)}catch(L){je("WebGLState:",L)}}function we(){try{i.texSubImage3D(...arguments)}catch(L){je("WebGLState:",L)}}function Yt(){try{i.compressedTexSubImage2D(...arguments)}catch(L){je("WebGLState:",L)}}function Ze(){try{i.compressedTexSubImage3D(...arguments)}catch(L){je("WebGLState:",L)}}function tt(){try{i.texStorage2D(...arguments)}catch(L){je("WebGLState:",L)}}function R(){try{i.texStorage3D(...arguments)}catch(L){je("WebGLState:",L)}}function S(){try{i.texImage2D(...arguments)}catch(L){je("WebGLState:",L)}}function W(){try{i.texImage3D(...arguments)}catch(L){je("WebGLState:",L)}}function he(L){return u[L]!==void 0?u[L]:i.getParameter(L)}function oe(L,ie){u[L]!==ie&&(i.pixelStorei(L,ie),u[L]=ie)}function xe(L){T.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),T.copy(L))}function Te(L){F.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),F.copy(L))}function ee(L,ie){let j=l.get(ie);j===void 0&&(j=new WeakMap,l.set(ie,j));let ve=j.get(L);ve===void 0&&(ve=i.getUniformBlockIndex(ie,L.name),i.uniformBlockBinding(ie,ve,ve),j.set(L,ve))}function te(L,ie,j){let de=l.get(ie).get(L);c[de]!==j&&(i.bindBufferBase(i.UNIFORM_BUFFER,de,j),c[de]=j)}function ye(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},ne=null,se={},f={},c={},d=new WeakMap,g=[],v=null,p=!1,m=null,_=null,M=null,y=null,E=null,A=null,x=null,b=new Qe(0,0,0),P=0,I=!1,D=null,G=null,Y=null,C=null,B=null,T.set(0,0,i.canvas.width,i.canvas.height),F.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:J,disable:ce,bindFramebuffer:Ne,drawBuffers:Ue,useProgram:De,setBlending:me,setMaterial:ge,setFlipSided:Le,setCullFace:Se,setLineWidth:rt,setPolygonOffset:ke,setScissorTest:mt,activeTexture:gt,bindTexture:wt,unbindTexture:U,compressedTexImage2D:Qt,compressedTexImage3D:dt,texImage2D:S,texImage3D:W,pixelStorei:oe,getParameter:he,updateUBOMapping:ee,uniformBlockBinding:te,texStorage2D:tt,texStorage3D:R,texSubImage2D:Lt,texSubImage3D:we,compressedTexSubImage2D:Yt,compressedTexSubImage3D:Ze,scissor:xe,viewport:Te,reset:ye}}function n1(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new pe,h=new WeakMap,u=new Set,f,d=new WeakMap,g=new Set,v=new FinalizationRegistry(R=>g.delete(R)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,S){return p?new OffscreenCanvas(R,S):Er("canvas")}function _(R,S,W){let he=1,oe=tt(R);if((oe.width>W||oe.height>W)&&(he=W/Math.max(oe.width,oe.height)),he<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let xe=Math.floor(he*oe.width),Te=Math.floor(he*oe.height);f===void 0&&(f=m(xe,Te));let ee=S?m(xe,Te):f;return ee.width=xe,ee.height=Te,ee.getContext("2d").drawImage(R,0,0,xe,Te),Je("WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+xe+"x"+Te+")."),ee}else return"data"in R&&Je("WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),R;return R}function M(R){return R.generateMipmaps}function y(R){i.generateMipmap(R)}function E(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(R,S,W,he,oe,xe=!1){if(R!==null){if(i[R]!==void 0)return i[R];Je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Te;he&&(Te=e.get("EXT_texture_norm16"),Te||Je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=S;if(S===i.RED&&(W===i.FLOAT&&(ee=i.R32F),W===i.HALF_FLOAT&&(ee=i.R16F),W===i.UNSIGNED_BYTE&&(ee=i.R8),W===i.UNSIGNED_SHORT&&Te&&(ee=Te.R16_EXT),W===i.SHORT&&Te&&(ee=Te.R16_SNORM_EXT)),S===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(ee=i.R8UI),W===i.UNSIGNED_SHORT&&(ee=i.R16UI),W===i.UNSIGNED_INT&&(ee=i.R32UI),W===i.BYTE&&(ee=i.R8I),W===i.SHORT&&(ee=i.R16I),W===i.INT&&(ee=i.R32I)),S===i.RG&&(W===i.FLOAT&&(ee=i.RG32F),W===i.HALF_FLOAT&&(ee=i.RG16F),W===i.UNSIGNED_BYTE&&(ee=i.RG8),W===i.UNSIGNED_SHORT&&Te&&(ee=Te.RG16_EXT),W===i.SHORT&&Te&&(ee=Te.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(ee=i.RG8UI),W===i.UNSIGNED_SHORT&&(ee=i.RG16UI),W===i.UNSIGNED_INT&&(ee=i.RG32UI),W===i.BYTE&&(ee=i.RG8I),W===i.SHORT&&(ee=i.RG16I),W===i.INT&&(ee=i.RG32I)),S===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(ee=i.RGB8UI),W===i.UNSIGNED_SHORT&&(ee=i.RGB16UI),W===i.UNSIGNED_INT&&(ee=i.RGB32UI),W===i.BYTE&&(ee=i.RGB8I),W===i.SHORT&&(ee=i.RGB16I),W===i.INT&&(ee=i.RGB32I)),S===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(ee=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(ee=i.RGBA16UI),W===i.UNSIGNED_INT&&(ee=i.RGBA32UI),W===i.BYTE&&(ee=i.RGBA8I),W===i.SHORT&&(ee=i.RGBA16I),W===i.INT&&(ee=i.RGBA32I)),S===i.RGB&&(W===i.UNSIGNED_SHORT&&Te&&(ee=Te.RGB16_EXT),W===i.SHORT&&Te&&(ee=Te.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(ee=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(ee=i.R11F_G11F_B10F)),S===i.RGBA){let te=xe?wo:yt.getTransfer(oe);W===i.FLOAT&&(ee=i.RGBA32F),W===i.HALF_FLOAT&&(ee=i.RGBA16F),W===i.UNSIGNED_BYTE&&(ee=te===Et?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&Te&&(ee=Te.RGBA16_EXT),W===i.SHORT&&Te&&(ee=Te.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(ee=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(ee=i.RGB5_A1)}return(ee===i.R16F||ee===i.R32F||ee===i.RG16F||ee===i.RG32F||ee===i.RGBA16F||ee===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function x(R,S){let W;return R?S===null||S===pi||S===Xs?W=i.DEPTH24_STENCIL8:S===ei?W=i.DEPTH32F_STENCIL8:S===Vr&&(W=i.DEPTH24_STENCIL8,Je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===pi||S===Xs?W=i.DEPTH_COMPONENT24:S===ei?W=i.DEPTH_COMPONENT32F:S===Vr&&(W=i.DEPTH_COMPONENT16),W}function b(R,S){return M(R)===!0||R.isFramebufferTexture&&R.minFilter!==Nt&&R.minFilter!==Dn?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function P(R){let S=new WeakRef(R);n.get(R).__ref=S,g.add(S),v.register(R,S,S)}function I(R){let S=n.get(R).__ref;S!==void 0&&(g.delete(S),v.unregister(S))}function D(R){Y(R.target)}function G(R){C(R.target)}function Y(R){R.removeEventListener("dispose",D),I(R),K(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function C(R){R.removeEventListener("dispose",G),I(R),ae(R)}function B(){for(let R of g){let S=R.deref();S!==void 0&&(S.isRenderTarget===!0?C(S):Y(S))}g.clear(),u.clear()}function K(R){let S=n.get(R);if(S.__webglInit===void 0)return;let W=R.source,he=d.get(W);if(he){let oe=he[S.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&H(R),Object.keys(he).length===0&&d.delete(W)}n.remove(R)}function H(R){let S=n.get(R);i.deleteTexture(S.__webglTexture);let W=R.source,he=d.get(W);delete he[S.__cacheKey],o.memory.textures--}function ae(R){let S=n.get(R);S.__depthDisposeCallback&&S.__depthDisposeCallback();let W=R.depthTexture;if(W&&W.renderTarget===R&&Y(W),R.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(S.__webglFramebuffer[oe]))for(let xe=0;xe<S.__webglFramebuffer[oe].length;xe++)i.deleteFramebuffer(S.__webglFramebuffer[oe][xe]);else i.deleteFramebuffer(S.__webglFramebuffer[oe]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[oe])}else{if(Array.isArray(S.__webglFramebuffer))for(let oe=0;oe<S.__webglFramebuffer.length;oe++)i.deleteFramebuffer(S.__webglFramebuffer[oe]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let oe=0;oe<S.__webglColorRenderbuffer.length;oe++)S.__webglColorRenderbuffer[oe]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[oe]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let he=R.textures;for(let oe=0,xe=he.length;oe<xe;oe++){let Te=n.get(he[oe]);Te.__webglTexture&&(i.deleteTexture(Te.__webglTexture),o.memory.textures--),n.remove(he[oe])}n.remove(R)}let Z=0;function ne(){Z=0}function se(){return Z}function Ee(R){Z=R}function Ge(){let R=Z;return R>=s.maxTextures&&Je("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),Z+=1,R}function T(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.mipmapsAutoUpdate),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function F(R,S){let W=n.get(R);if(R.isVideoTexture&&Yt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&W.__version!==R.version){let he=R.image;if(he===null)Je("WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)Je("WebGLRenderer: Texture marked for update but image is incomplete");else{ge(W,R,S);return}}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+S)}function z(R,S){let W=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){ge(W,R,S);return}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+S)}function q(R,S){let W=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){ge(W,R,S);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+S)}function J(R,S){let W=n.get(R);if(R.version>0&&W.__version!==R.version){Le(W,R,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+S)}let ce={[Tr]:i.REPEAT,[Mi]:i.CLAMP_TO_EDGE,[hl]:i.MIRRORED_REPEAT},Ne={[Nt]:i.NEAREST,[Vl]:i.NEAREST_MIPMAP_NEAREST,[na]:i.NEAREST_MIPMAP_LINEAR,[Dn]:i.LINEAR,[Hl]:i.LINEAR_MIPMAP_NEAREST,[Xi]:i.LINEAR_MIPMAP_LINEAR},Ue={[Xd]:i.NEVER,[yu]:i.ALWAYS,[qd]:i.LESS,[xu]:i.LEQUAL,[Yd]:i.EQUAL,[_u]:i.GEQUAL,[Kd]:i.GREATER,[Zd]:i.NOTEQUAL};function De(R,S){if(S.type===ei&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Dn||S.magFilter===Hl||S.magFilter===na||S.magFilter===Xi||S.minFilter===Dn||S.minFilter===Hl||S.minFilter===na||S.minFilter===Xi)&&Je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,ce[S.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,ce[S.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,ce[S.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Ne[S.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Ne[S.minFilter]),S.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Ue[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Nt||S.minFilter!==na&&S.minFilter!==Xi||S.type===ei&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Xe(R,S){let W=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",D),P(S));let he=S.source,oe=d.get(he);oe===void 0&&(oe={},d.set(he,oe));let xe=T(S);if(xe!==R.__cacheKey){oe[xe]===void 0&&(oe[xe]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),oe[xe].usedTimes++;let Te=oe[R.__cacheKey];Te!==void 0&&(oe[R.__cacheKey].usedTimes--,Te.usedTimes===0&&H(S)),R.__cacheKey=xe,R.__webglTexture=oe[xe].texture}return W}function re(R,S,W){return Math.floor(Math.floor(R/W)/S)}function me(R,S,W,he){let xe=R.updateRanges;if(xe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,W,he,S.data);else{xe.sort((L,ie)=>L.start-ie.start);let Te=0;for(let L=1;L<xe.length;L++){let ie=xe[Te],j=xe[L],ve=ie.start+ie.count,de=re(j.start,S.width,4),_e=re(ie.start,S.width,4);j.start<=ve+1&&de===_e&&re(j.start+j.count-1,S.width,4)===de?ie.count=Math.max(ie.count,j.start+j.count-ie.start):(++Te,xe[Te]=j)}xe.length=Te+1;let ee=t.getParameter(i.UNPACK_ROW_LENGTH),te=t.getParameter(i.UNPACK_SKIP_PIXELS),ye=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let L=0,ie=xe.length;L<ie;L++){let j=xe[L],ve=Math.floor(j.start/4),de=Math.ceil(j.count/4),_e=ve%S.width,Ve=Math.floor(ve/S.width),ht=de,ue=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,_e),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ve),t.texSubImage2D(i.TEXTURE_2D,0,_e,Ve,ht,ue,W,he,S.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ee),t.pixelStorei(i.UNPACK_SKIP_PIXELS,te),t.pixelStorei(i.UNPACK_SKIP_ROWS,ye)}}function ge(R,S,W){let he=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(he=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(he=i.TEXTURE_3D);let oe=Xe(R,S),xe=S.source;t.bindTexture(he,R.__webglTexture,i.TEXTURE0+W);let Te=n.get(xe);if(xe.version!==Te.__version||oe===!0){if(t.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let ue=yt.getPrimaries(yt.workingColorSpace),Ye=S.colorSpace===Yi?null:yt.getPrimaries(S.colorSpace),ct=S.colorSpace===Yi||ue===Ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct)}t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let te=_(S.image,!1,s.maxTextureSize);te=Ze(S,te);let ye=r.convert(S.format,S.colorSpace),L=r.convert(S.type),ie=A(S.internalFormat,ye,L,S.normalized,S.colorSpace,S.isVideoTexture);De(he,S);let j,ve=S.mipmaps,de=S.isVideoTexture!==!0,_e=Te.__version===void 0||oe===!0,Ve=xe.dataReady,ht=b(S,te);if(S.isDepthTexture)ie=x(S.format===qi,S.type),_e&&(de?t.texStorage2D(i.TEXTURE_2D,1,ie,te.width,te.height):t.texImage2D(i.TEXTURE_2D,0,ie,te.width,te.height,0,ye,L,null));else if(S.isDataTexture)if(ve.length>0){de&&_e&&t.texStorage2D(i.TEXTURE_2D,ht,ie,ve[0].width,ve[0].height);for(let ue=0,Ye=ve.length;ue<Ye;ue++)j=ve[ue],de?Ve&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,j.width,j.height,ye,L,j.data):t.texImage2D(i.TEXTURE_2D,ue,ie,j.width,j.height,0,ye,L,j.data);S.generateMipmaps=!1}else de?(_e&&t.texStorage2D(i.TEXTURE_2D,ht,ie,te.width,te.height),Ve&&me(S,te,ye,L)):t.texImage2D(i.TEXTURE_2D,0,ie,te.width,te.height,0,ye,L,te.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){de&&_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ht,ie,ve[0].width,ve[0].height,te.depth);for(let ue=0,Ye=ve.length;ue<Ye;ue++)if(j=ve[ue],S.format!==gi)if(ye!==null)if(de){if(Ve)if(S.layerUpdates.size>0){let ct=Iu(j.width,j.height,S.format,S.type);for(let Re of S.layerUpdates){let It=j.data.subarray(Re*ct/j.data.BYTES_PER_ELEMENT,(Re+1)*ct/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,Re,j.width,j.height,1,ye,It)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,j.width,j.height,te.depth,ye,j.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ue,ie,j.width,j.height,te.depth,0,j.data,0,0);else Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else de?Ve&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,j.width,j.height,te.depth,ye,L,j.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ue,ie,j.width,j.height,te.depth,0,ye,L,j.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{de&&_e&&t.texStorage2D(i.TEXTURE_2D,ht,ie,ve[0].width,ve[0].height);for(let ue=0,Ye=ve.length;ue<Ye;ue++)j=ve[ue],S.format!==gi?ye!==null?de?Ve&&t.compressedTexSubImage2D(i.TEXTURE_2D,ue,0,0,j.width,j.height,ye,j.data):t.compressedTexImage2D(i.TEXTURE_2D,ue,ie,j.width,j.height,0,j.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):de?Ve&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,j.width,j.height,ye,L,j.data):t.texImage2D(i.TEXTURE_2D,ue,ie,j.width,j.height,0,ye,L,j.data)}else if(S.isDataArrayTexture)if(de){if(_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ht,ie,te.width,te.height,te.depth),Ve)if(S.layerUpdates.size>0){let ue=Iu(te.width,te.height,S.format,S.type);for(let Ye of S.layerUpdates){let ct=te.data.subarray(Ye*ue/te.data.BYTES_PER_ELEMENT,(Ye+1)*ue/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ye,te.width,te.height,1,ye,L,ct)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,ye,L,te.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ie,te.width,te.height,te.depth,0,ye,L,te.data);else if(S.isData3DTexture)de?(_e&&t.texStorage3D(i.TEXTURE_3D,ht,ie,te.width,te.height,te.depth),Ve&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,ye,L,te.data)):t.texImage3D(i.TEXTURE_3D,0,ie,te.width,te.height,te.depth,0,ye,L,te.data);else if(S.isFramebufferTexture){if(_e)if(de)t.texStorage2D(i.TEXTURE_2D,ht,ie,te.width,te.height);else{let ue=te.width,Ye=te.height;for(let ct=0;ct<ht;ct++)t.texImage2D(i.TEXTURE_2D,ct,ie,ue,Ye,0,ye,L,null),ue>>=1,Ye>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){let ue=i.canvas;if(ue.hasAttribute("layoutsubtree")||ue.setAttribute("layoutsubtree","true"),te.parentNode!==ue){ue.appendChild(te),u.add(S),ue.onpaint=Ye=>{let ct=Ye.changedElements;for(let Re of u)ct.includes(Re.image)&&(Re.needsUpdate=!0)},ue.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,te);else{let ct=i.RGBA,Re=i.RGBA,It=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ct,Re,It,te)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ve.length>0){if(de&&_e){let ue=tt(ve[0]);t.texStorage2D(i.TEXTURE_2D,ht,ie,ue.width,ue.height)}for(let ue=0,Ye=ve.length;ue<Ye;ue++)j=ve[ue],de?Ve&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,ye,L,j):t.texImage2D(i.TEXTURE_2D,ue,ie,ye,L,j);S.generateMipmaps=!1}else if(de){if(_e){let ue=tt(te);t.texStorage2D(i.TEXTURE_2D,ht,ie,ue.width,ue.height)}Ve&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ye,L,te)}else t.texImage2D(i.TEXTURE_2D,0,ie,ye,L,te);M(S)&&S.mipmapsAutoUpdate===!0&&y(he),Te.__version=xe.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function Le(R,S,W){if(S.image.length!==6)return;let he=Xe(R,S),oe=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+W);let xe=n.get(oe);if(oe.version!==xe.__version||he===!0){t.activeTexture(i.TEXTURE0+W);let Te=yt.getPrimaries(yt.workingColorSpace),ee=S.colorSpace===Yi?null:yt.getPrimaries(S.colorSpace),te=S.colorSpace===Yi||Te===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let ye=S.isCompressedTexture||S.image[0].isCompressedTexture,L=S.image[0]&&S.image[0].isDataTexture,ie=[];for(let Re=0;Re<6;Re++)!ye&&!L?ie[Re]=_(S.image[Re],!0,s.maxCubemapSize):ie[Re]=L?S.image[Re].image:S.image[Re],ie[Re]=Ze(S,ie[Re]);let j=ie[0],ve=r.convert(S.format,S.colorSpace),de=r.convert(S.type),_e=A(S.internalFormat,ve,de,S.normalized,S.colorSpace),Ve=S.isVideoTexture!==!0,ht=xe.__version===void 0||he===!0,ue=oe.dataReady,Ye=b(S,j);De(i.TEXTURE_CUBE_MAP,S);let ct;if(S.isDepthTexture){if(_e=x(S.format===qi,S.type),ht)if(Ve)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,_e,j.width,j.height);else for(let Re=0;Re<6;Re++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,_e,j.width,j.height,0,ve,de,null)}else if(ye){Ve&&ht&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ye,_e,j.width,j.height);for(let Re=0;Re<6;Re++){ct=ie[Re].mipmaps;for(let It=0;It<ct.length;It++){let cn=ct[It];S.format!==gi?ve!==null?Ve?ue&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,It,0,0,cn.width,cn.height,ve,cn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,It,_e,cn.width,cn.height,0,cn.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ve?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,It,0,0,cn.width,cn.height,ve,de,cn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,It,_e,cn.width,cn.height,0,ve,de,cn.data)}}}else{if(ct=S.mipmaps,Ve&&ht){ct.length>0&&Ye++;let Re=tt(ie[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ye,_e,Re.width,Re.height)}for(let Re=0;Re<6;Re++)if(L){Ve?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,ie[Re].width,ie[Re].height,ve,de,ie[Re].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,_e,ie[Re].width,ie[Re].height,0,ve,de,ie[Re].data);for(let It=0;It<ct.length;It++){let is=ct[It].image[Re].image;Ve?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,It+1,0,0,is.width,is.height,ve,de,is.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,It+1,_e,is.width,is.height,0,ve,de,is.data)}}else{Ve?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,ve,de,ie[Re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,_e,ve,de,ie[Re]);for(let It=0;It<ct.length;It++){let cn=ct[It];Ve?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,It+1,0,0,ve,de,cn.image[Re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,It+1,_e,ve,de,cn.image[Re])}}}M(S)&&S.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),xe.__version=oe.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function Se(R,S,W,he,oe,xe){let Te=r.convert(W.format,W.colorSpace),ee=r.convert(W.type),te=A(W.internalFormat,Te,ee,W.normalized,W.colorSpace),ye=n.get(S),L=n.get(W);if(L.__renderTarget=S,!ye.__hasExternalTextures){let ie=Math.max(1,S.width>>xe),j=Math.max(1,S.height>>xe);oe===i.TEXTURE_3D||oe===i.TEXTURE_2D_ARRAY?t.texImage3D(oe,xe,te,ie,j,S.depth,0,Te,ee,null):t.texImage2D(oe,xe,te,ie,j,0,Te,ee,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),we(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,oe,L.__webglTexture,0,Lt(S)):(oe===i.TEXTURE_2D||oe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,he,oe,L.__webglTexture,xe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function rt(R,S,W){if(i.bindRenderbuffer(i.RENDERBUFFER,R),S.depthBuffer){let he=S.depthTexture,oe=he&&he.isDepthTexture?he.type:null,xe=x(S.stencilBuffer,oe),Te=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;we(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Lt(S),xe,S.width,S.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt(S),xe,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,xe,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Te,i.RENDERBUFFER,R)}else{let he=S.textures;for(let oe=0;oe<he.length;oe++){let xe=he[oe],Te=r.convert(xe.format,xe.colorSpace),ee=r.convert(xe.type),te=A(xe.internalFormat,Te,ee,xe.normalized,xe.colorSpace);we(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Lt(S),te,S.width,S.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt(S),te,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,te,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ke(R,S,W){let he=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let oe=n.get(S.depthTexture);oe.__renderTarget=S;let xe=he?S.depthTexture.image[0]:S.depthTexture.image;(!oe.__webglTexture||xe.width!==S.width||xe.height!==S.height)&&(xe.width=S.width,xe.height=S.height,S.depthTexture.needsUpdate=!0),he?J(S.depthTexture,0):F(S.depthTexture,0);let Te=oe.__webglTexture,ee=Lt(S),te=he?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,ye=S.depthTexture.format===qi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===zi)we(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,te,Te,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,ye,te,Te,0);else if(S.depthTexture.format===qi)we(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,te,Te,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,ye,te,Te,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function mt(R){let S=n.get(R),W=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let he=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),he){let oe=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,he.removeEventListener("dispose",oe)};he.addEventListener("dispose",oe),S.__depthDisposeCallback=oe}S.__boundDepthTexture=he}if(R.depthTexture&&!S.__autoAllocateDepthBuffer)if(W)for(let he=0;he<6;he++)ke(S.__webglFramebuffer[he],R,he);else R.texture.mipmaps.length>0?ke(S.__webglFramebuffer[0],R,0):ke(S.__webglFramebuffer,R,0);else if(W){S.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[he]),S.__webglDepthbuffer[he]===void 0)S.__webglDepthbuffer[he]=i.createRenderbuffer(),rt(S.__webglDepthbuffer[he],R,!1);else{let oe=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=S.__webglDepthbuffer[he];i.bindRenderbuffer(i.RENDERBUFFER,xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,xe)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),rt(S.__webglDepthbuffer,R,!1);else{let oe=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,xe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function gt(R,S,W){let he=n.get(R);S!==void 0&&Se(he.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&mt(R)}function wt(R){let S=R.texture,W=n.get(R),he=n.get(S);R.addEventListener("dispose",G),P(R);let oe=R.textures,xe=R.isWebGLCubeRenderTarget===!0,Te=oe.length>1;if(Te||(he.__webglTexture===void 0&&(he.__webglTexture=i.createTexture()),he.__version=S.version,o.memory.textures++),xe){W.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(S.mipmaps.length>0){W.__webglFramebuffer[ee]=[];for(let te=0;te<S.mipmaps.length;te++)W.__webglFramebuffer[ee][te]=i.createFramebuffer()}else W.__webglFramebuffer[ee]=i.createFramebuffer()}else{if(S.mipmaps.length>0){W.__webglFramebuffer=[];for(let ee=0;ee<S.mipmaps.length;ee++)W.__webglFramebuffer[ee]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Te)for(let ee=0,te=oe.length;ee<te;ee++){let ye=n.get(oe[ee]);ye.__webglTexture===void 0&&(ye.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&we(R)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ee=0;ee<oe.length;ee++){let te=oe[ee];W.__webglColorRenderbuffer[ee]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[ee]);let ye=r.convert(te.format,te.colorSpace),L=r.convert(te.type),ie=A(te.internalFormat,ye,L,te.normalized,te.colorSpace,R.isXRRenderTarget===!0),j=Lt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,ie,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.RENDERBUFFER,W.__webglColorRenderbuffer[ee])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),rt(W.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(xe){t.bindTexture(i.TEXTURE_CUBE_MAP,he.__webglTexture),De(i.TEXTURE_CUBE_MAP,S);for(let ee=0;ee<6;ee++)if(S.mipmaps.length>0)for(let te=0;te<S.mipmaps.length;te++)Se(W.__webglFramebuffer[ee][te],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,te);else Se(W.__webglFramebuffer[ee],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);M(S)?y(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(Te){for(let ee=0,te=oe.length;ee<te;ee++){let ye=oe[ee],L=n.get(ye),ie=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ie=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ie,L.__webglTexture),De(ie,ye),Se(W.__webglFramebuffer,R,ye,i.COLOR_ATTACHMENT0+ee,ie,0),M(ye)&&y(ie)}t.unbindTexture()}else{let ee=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ee=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ee,he.__webglTexture),De(ee,S),S.mipmaps.length>0)for(let te=0;te<S.mipmaps.length;te++)Se(W.__webglFramebuffer[te],R,S,i.COLOR_ATTACHMENT0,ee,te);else Se(W.__webglFramebuffer,R,S,i.COLOR_ATTACHMENT0,ee,0);M(S)?y(ee):S.mipmaps.length>0&&i.texParameteri(ee,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&mt(R)}function U(R){let S=R.textures;for(let W=0,he=S.length;W<he;W++){let oe=S[W];if(M(oe)&&oe.mipmapsAutoUpdate===!0){let xe=E(R),Te=n.get(oe).__webglTexture;t.bindTexture(xe,Te),y(xe),t.unbindTexture()}}}let Qt=[];function dt(R){if(R.samples>0){if(we(R)===!1){let S=R.textures,W=R.width,he=R.height,oe=i.COLOR_BUFFER_BIT,xe=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=n.get(R),ee=S.length>1;if(ee)for(let ye=0;ye<S.length;ye++)t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let ye=0;ye<S.length;ye++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(oe|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(oe|=i.STENCIL_BUFFER_BIT)),ee){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Te.__webglColorRenderbuffer[ye]);let L=n.get(S[ye]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,L,0)}i.blitFramebuffer(0,0,W,he,0,0,W,he,oe,i.NEAREST),c===!0&&(Qt.length=0,Qt.push(i.COLOR_ATTACHMENT0+ye),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Qt.push(xe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Qt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ee)for(let ye=0;ye<S.length;ye++){t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,Te.__webglColorRenderbuffer[ye]);let L=n.get(S[ye]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,L,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&c){let S=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Lt(R){return Math.min(s.maxSamples,R.samples)}function we(R){let S=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Yt(R){let S=o.render.frame;h.get(R)!==S&&(h.set(R,S),R.update())}function Ze(R,S){let W=R.colorSpace,he=R.format,oe=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||W!==So&&W!==Yi&&(yt.getTransfer(W)===Et?(he!==gi||oe!==Gn)&&Je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):je("WebGLTextures: Unsupported texture color space:",W)),S}function tt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=Ge,this.resetTextureUnits=ne,this.getTextureUnits=se,this.setTextureUnits=Ee,this.setTexture2D=F,this.setTexture2DArray=z,this.setTexture3D=q,this.setTextureCube=J,this.rebindTextures=gt,this.setupRenderTarget=wt,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=dt,this.setupDepthRenderbuffer=mt,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=we,this.dispose=B}function i1(i,e){function t(n,s=Yi){let r,o=yt.getTransfer(s);if(n===Gn)return i.UNSIGNED_BYTE;if(n===Xl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ql)return i.UNSIGNED_SHORT_5_5_5_1;if(n===du)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===pu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===uu)return i.BYTE;if(n===fu)return i.SHORT;if(n===Vr)return i.UNSIGNED_SHORT;if(n===Wl)return i.INT;if(n===pi)return i.UNSIGNED_INT;if(n===ei)return i.FLOAT;if(n===mi)return i.HALF_FLOAT;if(n===mu)return i.ALPHA;if(n===gu)return i.RGB;if(n===gi)return i.RGBA;if(n===zi)return i.DEPTH_COMPONENT;if(n===qi)return i.DEPTH_STENCIL;if(n===Yl)return i.RED;if(n===Kl)return i.RED_INTEGER;if(n===xs)return i.RG;if(n===Zl)return i.RG_INTEGER;if(n===Jl)return i.RGBA_INTEGER;if(n===ia||n===sa||n===ra||n===oa)if(o===Et)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ia)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ia)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ra)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===oa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$l||n===jl||n===Ql||n===ec)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===$l)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===jl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ql)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ec)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===tc||n===nc||n===ic||n===sc||n===rc||n===aa||n===oc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===tc||n===nc)return o===Et?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ic)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===sc)return r.COMPRESSED_R11_EAC;if(n===rc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===aa)return r.COMPRESSED_RG11_EAC;if(n===oc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ac||n===lc||n===cc||n===hc||n===uc||n===fc||n===dc||n===pc||n===mc||n===gc||n===xc||n===_c||n===yc||n===vc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ac)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===lc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===cc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===hc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===uc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===fc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===dc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===pc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===mc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===gc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===xc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===_c)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===yc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===vc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Mc||n===bc||n===Sc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Mc)return o===Et?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===bc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Sc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===wc||n===Tc||n===la||n===Ac)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===wc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Tc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===la)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ac)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Xs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var s1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,r1=`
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

}`,zu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Bo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new kn({vertexShader:s1,fragmentShader:r1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Tn(new Zt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ku=class extends bi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null,v=typeof XRWebGLBinding<"u",p=new zu,m={},_=t.getContextAttributes(),M=null,y=null,E=[],A=[],x=new pe,b=null,P=null,I=new bn;I.viewport=new zt;let D=new bn;D.viewport=new zt;let G=[I,D],Y=new Bl,C=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(T){let F=E[T];return F===void 0&&(F=new Pr,E[T]=F),F.getTargetRaySpace()},this.getControllerGrip=function(T){let F=E[T];return F===void 0&&(F=new Pr,E[T]=F),F.getGripSpace()},this.getHand=function(T){let F=E[T];return F===void 0&&(F=new Pr,E[T]=F),F.getHandSpace()};function K(T){let F=A.indexOf(T.inputSource);if(F===-1)return;let z=E[F];z!==void 0&&(z.update(T.inputSource,T.frame,l||o),z.dispatchEvent({type:T.type,data:T.inputSource}))}function H(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",ae);for(let T=0;T<E.length;T++){let F=A[T];F!==null&&(A[T]=null,E[T].disconnect(F))}C=null,B=null,p.reset();for(let T in m)delete m[T];if(e.setRenderTarget(M),d=null,f=null,u=null,s=null,y=null,Ge.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(x.width,x.height,!1),P!==null){let T=P.camera;T.fov=P.fov,T.zoom=P.zoom,T.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(T){r=T,n.isPresenting===!0&&Je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(T){a=T,n.isPresenting===!0&&Je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(T){l=T},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(T){if(s=T,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",H),s.addEventListener("inputsourceschange",ae),_.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let z=null,q=null,J=null;_.depth&&(J=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,z=_.stencil?qi:zi,q=_.stencil?Xs:pi);let ce={colorFormat:t.RGBA8,depthFormat:J,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(ce),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new wn(f.textureWidth,f.textureHeight,{format:gi,type:Gn,depthTexture:new Hi(f.textureWidth,f.textureHeight,q,void 0,void 0,void 0,void 0,void 0,void 0,z),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let z={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,z),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new wn(d.framebufferWidth,d.framebufferHeight,{format:gi,type:Gn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Ge.setContext(s),Ge.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function ae(T){for(let F=0;F<T.removed.length;F++){let z=T.removed[F],q=A.indexOf(z);q>=0&&(A[q]=null,E[q].disconnect(z))}for(let F=0;F<T.added.length;F++){let z=T.added[F],q=A.indexOf(z);if(q===-1){for(let ce=0;ce<E.length;ce++)if(ce>=A.length){A.push(z),q=ce;break}else if(A[ce]===null){A[ce]=z,q=ce;break}if(q===-1)break}let J=E[q];J&&J.connect(z)}}function Z(T,F){F===null?T.matrixWorld.copy(T.matrix):T.matrixWorld.multiplyMatrices(F.matrixWorld,T.matrix),T.matrixWorldInverse.copy(T.matrixWorld).invert()}this.updateCamera=function(T){if(s===null)return;let F=T.near,z=T.far;p.texture!==null&&(p.depthNear>0&&(F=p.depthNear),p.depthFar>0&&(z=p.depthFar)),Y.near=D.near=I.near=F,Y.far=D.far=I.far=z,(C!==Y.near||B!==Y.far)&&(s.updateRenderState({depthNear:Y.near,depthFar:Y.far}),C=Y.near,B=Y.far),Y.layers.mask=T.layers.mask|6,I.layers.mask=Y.layers.mask&-5,D.layers.mask=Y.layers.mask&-3;let q=T.parent,J=Y.cameras;Z(Y,q);for(let ce=0;ce<J.length;ce++)Z(J[ce],q);Y.projectionMatrix.copy(I.projectionMatrix),Y.projectionMatrixInverse.copy(I.projectionMatrixInverse),P===null&&T.isPerspectiveCamera&&(P={camera:T,fov:T.fov,zoom:T.zoom}),ne(T,Y,q)};function ne(T,F,z){z===null?T.matrix.copy(F.matrixWorld):(T.matrix.copy(z.matrixWorld),T.matrix.invert(),T.matrix.multiply(F.matrixWorld)),T.matrix.decompose(T.position,T.quaternion,T.scale),T.updateMatrixWorld(!0),T.projectionMatrix.copy(F.projectionMatrix),T.projectionMatrixInverse.copy(F.projectionMatrixInverse),T.isPerspectiveCamera&&(T.fov=Cr*2*Math.atan(1/T.projectionMatrix.elements[5]),T.zoom=1)}this.getCamera=function(){return Y},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(T){c=T,f!==null&&(f.fixedFoveation=T),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=T)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(Y)},this.getCameraTexture=function(T){return m[T]};let se=null;function Ee(T,F){if(h=F.getViewerPose(l||o),g=F,h!==null){let z=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let q=!1;z.length!==Y.cameras.length&&(Y.cameras.length=0,q=!0);for(let Ue=0;Ue<z.length;Ue++){let De=z[Ue],Xe=null;if(d!==null)Xe=d.getViewport(De);else{let me=u.getViewSubImage(f,De);Xe=me.viewport,Ue===0&&(e.setRenderTargetTextures(y,me.colorTexture,me.depthStencilTexture),e.setRenderTarget(y))}let re=G[Ue];re===void 0&&(re=new bn,re.layers.enable(Ue),re.viewport=new zt,G[Ue]=re),re.matrix.fromArray(De.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(De.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(Xe.x,Xe.y,Xe.width,Xe.height),Ue===0&&(Y.matrix.copy(re.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale)),q===!0&&Y.cameras.push(re)}let J=s.enabledFeatures;if(J&&J.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let Ue=u.getDepthInformation(z[0]);Ue&&Ue.isValid&&Ue.texture&&p.init(Ue,s.renderState)}if(J&&J.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let Ue=0;Ue<z.length;Ue++){let De=z[Ue].camera;if(De){let Xe=m[De];Xe||(Xe=new Bo,m[De]=Xe);let re=u.getCameraImage(De);Xe.sourceTexture=re}}}}for(let z=0;z<E.length;z++){let q=A[z],J=E[z];q!==null&&J!==void 0&&J.update(q,F,l||o)}se&&se(T,F),F.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:F}),g=null}let Ge=new Ip;Ge.setAnimationLoop(Ee),this.setAnimationLoop=function(T){se=T},this.dispose=function(){}}},o1=new Pt,kp=new st;kp.set(-1,0,0,0,1,0,0,0,1);function a1(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Eu(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,_,M,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,y)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),v(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,_,M):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Nn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Nn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let _=e.get(m),M=_.envMap,y=_.envMapRotation;M&&(p.envMap.value=M,p.envMapRotation.value.setFromMatrix4(o1.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(kp),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,_,M){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*_,p.scale.value=M*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,_){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Nn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){let _=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function l1(i,e,t,n){let s={},r={};function o(_,M){let y=M.program;n.uniformBlockBinding(_,y,s[_.id])}function a(_,M){let y=s[_.id];y===void 0&&(g(_),y=c(_),s[_.id]=y,_.addEventListener("dispose",p));let E=M.program;n.updateUBOMapping(_,E);let A=e.render.frame;r[_.id]!==A&&(l(_),r[_.id]=A)}function c(_){let M=i.createBuffer(),y=_.__size,E=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,y,E),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function l(_){let M=s[_.id],y=_.uniforms,E=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let A=0,x=y.length;A<x;A++){let b=y[A];if(Array.isArray(b))for(let P=0,I=b.length;P<I;P++)h(b[P],A,P,E);else h(b,A,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,M,y,E){if(f(_,M,y,E)===!0){let A=_.__offset,x=_.value;if(Array.isArray(x)){let b=0;for(let P=0;P<x.length;P++){let I=x[P],D=v(I,!0);u(I,_.__data,b),b+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,_.__data)}}function u(_,M,y){typeof _=="number"||typeof _=="boolean"?M[y]=_:_.isMatrix3?(M[y]=_.elements[0],M[y+1]=_.elements[1],M[y+2]=_.elements[2],M[y+3]=0,M[y+4]=_.elements[3],M[y+5]=_.elements[4],M[y+6]=_.elements[5],M[y+7]=0,M[y+8]=_.elements[6],M[y+9]=_.elements[7],M[y+10]=_.elements[8],M[y+11]=0):ArrayBuffer.isView(_)?M.set(_.subarray(0,M.length-y),y):_.toArray(M,y)}function f(_,M,y,E){let A=_.value,x=M+"_"+y;if(Array.isArray(A)){E[x]===void 0&&(E[x]=[]);let b=E[x],P=!1;for(let I=0;I<A.length;I++)d(A[I],b,I)===!0&&(P=!0);return P}return d(A,E,x)}function d(_,M,y){if(M[y]===void 0)return typeof _=="number"||typeof _=="boolean"?M[y]=_:ArrayBuffer.isView(_)?M[y]=_.slice():M[y]=_.clone(),!0;{let E=M[y];if(typeof _=="number"||typeof _=="boolean"){if(E!==_)return M[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(E.equals(_)===!1)return E.copy(_),!0}}return!1}function g(_){let M=_.uniforms,y=0,E=16;for(let x=0,b=M.length;x<b;x++){let P=Array.isArray(M[x])?M[x]:[M[x]];for(let I=0,D=P.length;I<D;I++){let G=P[I],Y=Array.isArray(G.value)?G.value:[G.value],C=Array.isArray(M[x])||Array.isArray(G.value),B=y;for(let H=0,ae=Y.length;H<ae;H++){let Z=Y[H],ne=v(Z,C),se=y%E,Ee=se%ne.boundary,Ge=se+Ee;y+=Ee,Ge!==0&&E-Ge<ne.storage&&(y+=E-Ge),H===0&&(B=y),y+=ne.storage}let K=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new K((y-B)/Float32Array.BYTES_PER_ELEMENT),G.__offset=B}}let A=y%E;return A>0&&(y+=E-A),_.__size=y,_.__cache={},this}function v(_,M){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?Je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):Je("WebGLRenderer: Unsupported uniform value type.",_),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(_){let M=_.target;M.removeEventListener("dispose",p),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:m}}var c1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ai=null;function h1(){return Ai===null&&(Ai=new Do(c1,16,16,xs,mi),Ai.name="DFG_LUT",Ai.minFilter=Dn,Ai.magFilter=Dn,Ai.wrapS=Mi,Ai.wrapT=Mi,Ai.generateMipmaps=!1,Ai.needsUpdate=!0),Ai}var Lc=class{constructor(e={}){let{canvas:t=Jd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Gn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let v=d,p=new Set([Jl,Zl,Kl]),m=new Set([Gn,pi,Vr,Xs,Xl,ql]),_=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},E=null,A=null,x=[],b=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,D=!1,G=null,Y=null,C=null,B=null;this._outputColorSpace=rn;let K=0,H=0,ae=null,Z=-1,ne=null,se=new zt,Ee=new zt,Ge=null,T=new Qe(0),F=0,z=t.width,q=t.height,J=1,ce=null,Ne=null,Ue=new zt(0,0,z,q),De=new zt(0,0,z,q),Xe=!1,re=new us,me=new xl,ge=!1,Le=!1,Se=new Pt,rt=new O,ke=new zt,mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},gt=!1;function wt(){return ae===null?J:1}let U=n;function Qt(w,N){return t.getContext(w,N)}let dt,Lt,we,Yt,Ze,tt,R,S,W,he,oe,xe,Te,ee,te,ye,L,ie,j,ve,de,_e,Ve;try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ye,!1),t.addEventListener("webglcontextrestored",ct,!1),t.addEventListener("webglcontextcreationerror",Re,!1),U===null){let N="webgl2";if(U=Qt(N,w),U===null)throw Qt(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ht()}catch(w){throw t.removeEventListener("webglcontextlost",Ye,!1),t.removeEventListener("webglcontextrestored",ct,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),je("WebGLRenderer: "+w.message),w}function ht(){dt=new My(U),dt.init(),de=new i1(U,dt),Lt=new hy(U,dt,e,de),we=new t1(U,dt),Lt.reversedDepthBuffer&&f&&we.buffers.depth.setReversed(!0),Y=U.createFramebuffer(),C=U.createFramebuffer(),B=U.createFramebuffer(),Yt=new wy(U),Ze=new Gv,tt=new n1(U,dt,we,Ze,Lt,de,Yt),R=new vy(I),S=new Ag(U),_e=new ly(U,S),W=new by(U,S,Yt,_e),he=new Ay(U,W,S,_e,Yt),ie=new Ty(U,Lt,tt),te=new uy(Ze),oe=new kv(I,R,dt,Lt,_e,te),xe=new a1(I,Ze),Te=new Hv,ee=new Zv(dt),L=new ay(I,R,we,he,g,c),ye=new e1(I,he,Lt),Ve=new l1(U,Yt,Lt,we),j=new cy(U,dt,Yt),ve=new Sy(U,dt,Yt),Yt.programs=oe.programs,I.capabilities=Lt,I.extensions=dt,I.properties=Ze,I.renderLists=Te,I.shadowMap=ye,I.state=we,I.info=Yt}v!==Gn&&(P=new Ry(v,t.width,t.height,a,s,r));let ue=new ku(I,U);this.xr=ue,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let w=dt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=dt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(w){w!==void 0&&(J=w,this.setSize(z,q,!1))},this.getSize=function(w){return w.set(z,q)},this.setSize=function(w,N,$=!0){if(ue.isPresenting){Je("WebGLRenderer: Can't change size while VR device is presenting.");return}z=w,q=N,t.width=Math.floor(w*J),t.height=Math.floor(N*J),$===!0&&(t.style.width=w+"px",t.style.height=N+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,w,N)},this.getDrawingBufferSize=function(w){return w.set(z*J,q*J).floor()},this.setDrawingBufferSize=function(w,N,$){z=w,q=N,J=$,t.width=Math.floor(w*$),t.height=Math.floor(N*$),this.setViewport(0,0,w,N)},this.setEffects=function(w){if(v===Gn){je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let N=0;N<w.length;N++)if(w[N].isOutputPass===!0){Je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(se)},this.getViewport=function(w){return w.copy(Ue)},this.setViewport=function(w,N,$,V){w.isVector4?Ue.set(w.x,w.y,w.z,w.w):Ue.set(w,N,$,V),we.viewport(se.copy(Ue).multiplyScalar(wt()).round())},this.getScissor=function(w){return w.copy(De)},this.setScissor=function(w,N,$,V){w.isVector4?De.set(w.x,w.y,w.z,w.w):De.set(w,N,$,V),we.scissor(Ee.copy(De).multiplyScalar(wt()).round())},this.getScissorTest=function(){return Xe},this.setScissorTest=function(w){we.setScissorTest(Xe=w)},this.setOpaqueSort=function(w){ce=w},this.setTransparentSort=function(w){Ne=w},this.getClearColor=function(w){return w.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(w=!0,N=!0,$=!0){let V=0;if(w){let X=!1;if(ae!==null){let Ae=ae.texture.format;X=p.has(Ae)}if(X){let Ae=ae.texture.type,Fe=m.has(Ae),be=L.getClearColor(),Ie=L.getClearAlpha(),ze=be.r,ot=be.g,xt=be.b;Fe?(_[0]=ze,_[1]=ot,_[2]=xt,_[3]=Ie,U.clearBufferuiv(U.COLOR,0,_)):(M[0]=ze,M[1]=ot,M[2]=xt,M[3]=Ie,U.clearBufferiv(U.COLOR,0,M))}else V|=U.COLOR_BUFFER_BIT}N&&(V|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(V|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&U.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),G=w},this.dispose=function(){t.removeEventListener("webglcontextlost",Ye,!1),t.removeEventListener("webglcontextrestored",ct,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),L.dispose(),Te.dispose(),ee.dispose(),tt.dispose(),Ze.dispose(),R.dispose(),he.dispose(),W.dispose(),_e.dispose(),Ve.dispose(),oe.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",Ef),ue.removeEventListener("sessionend",Rf),As.stop()};function Ye(w){w.preventDefault(),To("WebGLRenderer: Context Lost."),D=!0}function ct(){To("WebGLRenderer: Context Restored."),D=!1;let w=Yt.autoReset,N=ye.enabled,$=ye.autoUpdate,V=ye.needsUpdate,X=ye.type;ht(),Yt.autoReset=w,ye.enabled=N,ye.autoUpdate=$,ye.needsUpdate=V,ye.type=X}function Re(w){je("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function It(w){let N=w.target;N.removeEventListener("dispose",It),cn(N)}function cn(w){is(w),Ze.remove(w)}function is(w){let N=Ze.get(w).programs;N!==void 0&&(N.forEach(function($){oe.releaseProgram($)}),w.isShaderMaterial&&oe.releaseShaderCache(w))}this.renderBufferDirect=function(w,N,$,V,X,Ae){N===null&&(N=mt);let Fe=X.isMesh&&X.matrixWorld.determinantAffine()<0,be=em(w,N,$,V,X);we.setMaterial(V,Fe);let Ie=$.index,ze=1;if(V.wireframe===!0){if(Ie=W.getWireframeAttribute($),Ie===void 0)return;ze=2}let ot=$.drawRange,xt=$.attributes.position,Oe=ot.start*ze,_t=(ot.start+ot.count)*ze;Ae!==null&&(Oe=Math.max(Oe,Ae.start*ze),_t=Math.min(_t,(Ae.start+Ae.count)*ze)),Ie!==null?(Oe=Math.max(Oe,0),_t=Math.min(_t,Ie.count)):xt!=null&&(Oe=Math.max(Oe,0),_t=Math.min(_t,xt.count));let en=_t-Oe;if(en<0||en===1/0)return;_e.setup(X,V,be,$,Ie);let Ut,Dt=j;if(Ie!==null&&(Ut=S.get(Ie),Dt=ve,Dt.setIndex(Ut)),X.isMesh)V.wireframe===!0?(we.setLineWidth(V.wireframeLinewidth*wt()),Dt.setMode(U.LINES)):Dt.setMode(U.TRIANGLES);else if(X.isLine){let _n=V.linewidth;_n===void 0&&(_n=1),we.setLineWidth(_n*wt()),X.isLineSegments?Dt.setMode(U.LINES):X.isLineLoop?Dt.setMode(U.LINE_LOOP):Dt.setMode(U.LINE_STRIP)}else X.isPoints?Dt.setMode(U.POINTS):X.isSprite&&Dt.setMode(U.TRIANGLES);if(X.isBatchedMesh)if(dt.get("WEBGL_multi_draw"))Dt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let _n=X._multiDrawStarts,Be=X._multiDrawCounts,Pn=X._multiDrawCount,At=Ie?S.get(Ie).bytesPerElement:1,Es=Ze.get(V).currentProgram.getUniforms();for(let yn=0;yn<Pn;yn++)Es.setValue(U,"_gl_DrawID",yn),Dt.render(_n[yn]/At,Be[yn])}else if(X.isInstancedMesh)Dt.renderInstances(Oe,en,X.count);else if($.isInstancedBufferGeometry){let _n=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Be=Math.min($.instanceCount,_n);Dt.renderInstances(Oe,en,Be)}else Dt.render(Oe,en)};function Af(w,N,$,V){G!==null&&w.isNodeMaterial&&G.setObject(V,w),ge===!0&&te.setState(w,$,!1),w.transparent===!0&&w.side===Un&&w.forceSinglePass===!1?(w.side=Nn,w.needsUpdate=!0,ro(w,N,V),w.side=gs,w.needsUpdate=!0,ro(w,N,V),w.side=Un):ro(w,N,V)}this.compile=function(w,N,$=null){$===null&&($=w),G!==null&&G.renderStart(w,N,$),A=ee.get($),A.init(N),b.push(A),$.traverseVisible(function(X){X.isLight&&X.layers.test(N.layers)&&(A.pushLight(X),X.castShadow&&A.pushShadow(X))}),w!==$&&w.traverseVisible(function(X){X.isLight&&X.layers.test(N.layers)&&(A.pushLight(X),X.castShadow&&A.pushShadow(X))}),A.setupLights(),G!==null&&G.updateLights(A.state.lightsArray),Le=this.localClippingEnabled,ge=te.init(this.clippingPlanes,Le),ge===!0&&te.setGlobalState(this.clippingPlanes,N),G!==null&&ye.render(A.state.shadowsArray,$,N);let V=new Set;return w.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let Ae=X.material;if(Ae)if(Array.isArray(Ae))for(let Fe=0;Fe<Ae.length;Fe++){let be=Ae[Fe];Af(be,$,N,X),V.add(be)}else Af(Ae,$,N,X),V.add(Ae)}),A=b.pop(),G!==null&&G.renderEnd(),V},this.compileAsync=function(w,N,$=null){let V=this.compile(w,N,$);return new Promise(X=>{function Ae(){if(V.forEach(function(Fe){let Ie=Ze.get(Fe).currentProgram;(Ie===void 0||Ie.isReady())&&V.delete(Fe)}),V.size===0){X(w);return}setTimeout(Ae,10)}dt.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let dh=null;function j0(w){dh&&dh(w)}function Ef(){As.stop()}function Rf(){As.start()}let As=new Ip;As.setAnimationLoop(j0),typeof self<"u"&&As.setContext(self),this.setAnimationLoop=function(w){dh=w,ue.setAnimationLoop(w),w===null?As.stop():As.start()},ue.addEventListener("sessionstart",Ef),ue.addEventListener("sessionend",Rf),this.render=function(w,N){if(N!==void 0&&N.isCamera!==!0){je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;G!==null&&G.renderStart(w,N);let $=ue.enabled===!0&&ue.isPresenting===!0,V=P!==null&&(ae===null||$)&&P.begin(I,ae);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(N),N=ue.getCamera()),w.isScene===!0&&w.onBeforeRender(I,w,N,ae),A=ee.get(w,b.length),A.init(N),A.state.textureUnits=tt.getTextureUnits(),b.push(A),Se.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?me.setFromArrayCamera(N):re.setFromProjectionMatrix(Se,jn,N.reversedDepth),Le=this.localClippingEnabled,ge=te.init(this.clippingPlanes,Le),E=Te.get(w,x.length),E.init(),x.push(E),this.info.render.frame++,ue.enabled===!0&&ue.isPresenting===!0){let Fe=I.xr.getDepthSensingMesh();Fe!==null&&ph(Fe,N,-1/0,I.sortObjects)}ph(w,N,0,I.sortObjects),E.finish(),G!==null&&G.updateLights(A.state.lightsArray),I.sortObjects===!0&&E.sort(ce,Ne),gt=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,gt&&L.addToRenderList(E,w),this.info.autoReset===!0&&this.info.reset(),ge===!0&&te.beginShadows();let X=A.state.shadowsArray;if(ye.render(X,w,N),ge===!0&&te.endShadows(),(V&&P.hasRenderPass())===!1){let Fe=E.opaque,be=E.transmissive;if(A.setupLights(),N.isArrayCamera){let Ie=N.cameras;if(be.length>0)for(let ze=0,ot=Ie.length;ze<ot;ze++){let xt=Ie[ze];If(Fe,be,w,xt)}gt&&L.render(w);for(let ze=0,ot=Ie.length;ze<ot;ze++){let xt=Ie[ze];Cf(E,w,xt,xt.viewport)}}else be.length>0&&If(Fe,be,w,N),gt&&L.render(w),Cf(E,w,N)}ae!==null&&H===0&&(tt.updateMultisampleRenderTarget(ae),tt.updateRenderTargetMipmap(ae)),V&&P.end(I),w.isScene===!0&&w.onAfterRender(I,w,N),_e.resetDefaultState(),Z=-1,ne=null,b.pop(),b.length>0?(A=b[b.length-1],tt.setTextureUnits(A.state.textureUnits),ge===!0&&te.setGlobalState(I.clippingPlanes,A.state.camera)):A=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,G!==null&&G.renderEnd()};function ph(w,N,$,V){if(w.visible===!1)return;if(w.layers.test(N.layers)){if(w.isGroup)$=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(N);else if(w.isLight)A.pushLight(w),w.castShadow&&A.pushShadow(w);else if(w.isSprite){let Fe=N.isArrayCamera?me:re;if(!w.frustumCulled||w.intersectsFrustum(Fe)){V&&ke.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Se);let be=he.update(w),Ie=w.material;Ie.visible&&E.push(w,be,Ie,$,ke.z,null,N)}}else if(w.isMesh||w.isLine||w.isPoints){let Fe=N.isArrayCamera?me:re;if(!w.frustumCulled||w.intersectsFrustum(Fe)){let be=he.update(w),Ie=w.material;if(V&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),ke.copy(w.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),ke.copy(be.boundingSphere.center)),ke.applyMatrix4(w.matrixWorld).applyMatrix4(Se)),Array.isArray(Ie)){let ze=be.groups;for(let ot=0,xt=ze.length;ot<xt;ot++){let Oe=ze[ot],_t=Ie[Oe.materialIndex];_t&&_t.visible&&E.push(w,be,_t,$,ke.z,Oe,N)}}else Ie.visible&&E.push(w,be,Ie,$,ke.z,null,N)}}}let Ae=w.children;for(let Fe=0,be=Ae.length;Fe<be;Fe++)ph(Ae[Fe],N,$,V)}function Cf(w,N,$,V){let{opaque:X,transmissive:Ae,transparent:Fe}=w;A.setupLightsView($),ge===!0&&te.setGlobalState(I.clippingPlanes,$),V&&we.viewport(se.copy(V)),X.length>0&&Aa(X,N,$),Ae.length>0&&Aa(Ae,N,$),Fe.length>0&&Aa(Fe,N,$),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function If(w,N,$,V){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[V.id]===void 0){let Oe=dt.has("EXT_color_buffer_half_float")||dt.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[V.id]=new wn(1,1,{generateMipmaps:!0,type:Oe?mi:Gn,minFilter:Xi,samples:Math.max(4,Lt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:yt.workingColorSpace})}let Ae=A.state.transmissionRenderTarget[V.id],Fe=V.viewport||se;Ae.setSize(Fe.z*I.transmissionResolutionScale,Fe.w*I.transmissionResolutionScale);let be=I.getRenderTarget(),Ie=I.getActiveCubeFace(),ze=I.getActiveMipmapLevel();I.setRenderTarget(Ae),I.getClearColor(T),F=I.getClearAlpha(),F<1&&I.setClearColor(16777215,.5),I.clear(),gt&&L.render($);let ot=I.toneMapping;I.toneMapping=Ti;let xt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),A.setupLightsView(V),ge===!0&&te.setGlobalState(I.clippingPlanes,V),Aa(w,$,V),tt.updateMultisampleRenderTarget(Ae),tt.updateRenderTargetMipmap(Ae),dt.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let _t=0,en=N.length;_t<en;_t++){let Ut=N[_t],{object:Dt,geometry:_n,material:Be,group:Pn}=Ut;if(Be.side===Un&&Dt.layers.test(V.layers)){let At=Be.side;Be.side=Nn,Be.needsUpdate=!0,Pf(Dt,$,V,_n,Be,Pn),Be.side=At,Be.needsUpdate=!0,Oe=!0}}Oe===!0&&(tt.updateMultisampleRenderTarget(Ae),tt.updateRenderTargetMipmap(Ae))}I.setRenderTarget(be,Ie,ze),I.setClearColor(T,F),xt!==void 0&&(V.viewport=xt),I.toneMapping=ot}function Aa(w,N,$){let V=N.isScene===!0?N.overrideMaterial:null;for(let X=0,Ae=w.length;X<Ae;X++){let Fe=w[X],{object:be,geometry:Ie,group:ze}=Fe,ot=Fe.material;ot.allowOverride===!0&&V!==null&&(ot=V),be.layers.test($.layers)&&Pf(be,N,$,Ie,ot,ze)}}function Pf(w,N,$,V,X,Ae){G!==null&&X.isNodeMaterial&&G.setObject(w,X),w.onBeforeRender(I,N,$,V,X,Ae),w.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),X.onBeforeRender(I,N,$,V,w,Ae),X.transparent===!0&&X.side===Un&&X.forceSinglePass===!1?(X.side=Nn,X.needsUpdate=!0,I.renderBufferDirect($,N,V,X,w,Ae),X.side=gs,X.needsUpdate=!0,I.renderBufferDirect($,N,V,X,w,Ae),X.side=Un):I.renderBufferDirect($,N,V,X,w,Ae),w.onAfterRender(I,N,$,V,X,Ae)}function Lf(w){let N=0;for(let $ of w)$.texture!==null&&N++;return N}function ro(w,N,$){N.isScene!==!0&&(N=mt);let V=Ze.get(w),X=A.state.lights,Ae=A.state.shadowsArray,Fe=X.state.version,be=oe.getParameters(w,X.state,Ae,N,$,A.state.lightProbeGridArray),Ie=oe.getProgramCacheKey(be),ze=V.programs;V.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?N.environment:null,V.fog=N.fog;let ot=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;V.envMap=R.get(w.envMap||V.environment,ot),V.envMapRotation=V.environment!==null&&w.envMap===null?N.environmentRotation:w.envMapRotation,ze===void 0&&(w.addEventListener("dispose",It),ze=new Map,V.programs=ze,V.programVariants=new Map);let xt=ze.get(Ie);if(xt!==void 0){if(V.currentProgram===xt&&V.lightsStateVersion===Fe)return Nf(w,be),xt}else be.uniforms=oe.getUniforms(w),G!==null&&w.isNodeMaterial&&G.build(w,$,be),w.onBeforeCompile(be,I),xt=oe.acquireProgram(be,Ie),ze.set(Ie,xt),V.uniforms=be.uniforms;let Oe=V.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Oe.clippingPlanes=te.uniform),Nf(w,be),V.needsLights=nm(w),V.lightsStateVersion=Fe,V.needsLights&&(Oe.ambientLightColor.value=X.state.ambient,Oe.lightProbe.value=X.state.probe,Oe.sunLights.value=X.state.sun,Oe.sunLightShadows.value=X.state.sunShadow,Oe.directionalLights.value=X.state.directional,Oe.directionalLightShadows.value=X.state.directionalShadow,Oe.spotLights.value=X.state.spot,Oe.spotLightShadows.value=X.state.spotShadow,Oe.rectAreaLights.value=X.state.rectArea,Oe.ltc_1.value=X.state.rectAreaLTC1,Oe.ltc_2.value=X.state.rectAreaLTC2,Oe.pointLights.value=X.state.point,Oe.pointLightShadows.value=X.state.pointShadow,Oe.hemisphereLights.value=X.state.hemi,Oe.sunShadowMatrix.value=X.state.sunShadowMatrix,Oe.sunShadowCascade.value=X.state.sunShadowCascade,Oe.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Oe.spotLightMatrix.value=X.state.spotLightMatrix,Oe.spotLightMap.value=X.state.spotLightMap,Oe.pointShadowMatrix.value=X.state.pointShadowMatrix),V.numLightProbeGrids=Lf(A.state.lightProbeGridArray),V.currentProgram=xt,V.uniformsList=null,xt}function Q0(w,N,$,V,X){let Ae=Ze.get(w),Fe=Ae.currentProgram.id+","+V+","+X,be=Ae.programVariants.get(Fe);return be===void 0?(be=ro(w,N,$),Ae.programVariants.set(Fe,be)):(Ae.currentProgram=be,Ae.uniformsList=null,Ae.outputColorSpace=V,Ae.toneMapping=X),be}function Df(w){if(w.uniformsList===null){let N=w.currentProgram.getUniforms();w.uniformsList=Hr.seqWithValue(N.seq,w.uniforms)}return w.uniformsList}function Nf(w,N){let $=Ze.get(w);$.outputColorSpace=N.outputColorSpace,$.batching=N.batching,$.batchingColor=N.batchingColor,$.instancing=N.instancing,$.instancingColor=N.instancingColor,$.instancingMorph=N.instancingMorph,$.skinning=N.skinning,$.morphTargets=N.morphTargets,$.morphNormals=N.morphNormals,$.morphColors=N.morphColors,$.morphTargetsCount=N.morphTargetsCount,$.numClippingPlanes=N.numClippingPlanes,$.numIntersection=N.numClipIntersection,$.vertexAlphas=N.vertexAlphas,$.vertexTangents=N.vertexTangents,$.toneMapping=N.toneMapping}function em(w,N,$,V,X){N.isScene!==!0&&(N=mt),tt.resetTextureUnits();let Ae=N.fog,Fe=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?N.environment:null,be=ae===null?I.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:yt.workingColorSpace,Ie=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,ze=R.get(V.envMap||Fe,Ie),ot=V.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,xt=!!$.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Oe=!!$.morphAttributes.position,_t=!!$.morphAttributes.normal,en=!!$.morphAttributes.color,Ut=Ti;V.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(Ut=I.toneMapping);let Dt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,_n=Dt!==void 0?Dt.length:0,Be=Ze.get(V),Pn=A.state.lights;if(ge===!0&&(Le===!0||w!==ne)){let Ht=w===ne&&V.id===Z;te.setState(V,w,Ht)}let At=!1,Es=!1;V.version===Be.__version?Be.needsLights&&Be.lightsStateVersion!==Pn.state.version||X.isBatchedMesh&&Be.batching===!1||!X.isBatchedMesh&&Be.batching===!0||X.isBatchedMesh&&Be.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Be.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Be.instancing===!1||!X.isInstancedMesh&&Be.instancing===!0||X.isSkinnedMesh&&Be.skinning===!1||!X.isSkinnedMesh&&Be.skinning===!0||X.isInstancedMesh&&Be.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Be.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Be.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Be.instancingMorph===!1&&X.morphTexture!==null||Be.envMap!==ze||V.fog===!0&&Be.fog!==Ae||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==te.numPlanes||Be.numIntersection!==te.numIntersection)||Be.vertexAlphas!==ot||Be.vertexTangents!==xt||Be.morphTargets!==Oe||Be.morphNormals!==_t||Be.morphColors!==en||Be.morphTargetsCount!==_n||Be.numLightProbeGrids!==Lf(A.state.lightProbeGridArray)?At=!0:(Be.outputColorSpace!==be||Be.toneMapping!==Ut)&&(Es=!0):(At=!0,Be.__version=V.version);let yn=Be.currentProgram;(At===!0||Es===!0)&&(yn=Es===!0?Q0(V,N,X,be,Ut):ro(V,N,X),G&&V.isNodeMaterial&&G.onUpdateProgram(V,yn,Be));let Ea=!1,ss=!1,Rs=!1,St=yn.getUniforms(),mn=Be.uniforms;if(we.useProgram(yn.program)&&(Ea=!0,ss=!0,Rs=!0),V.id!==Z&&(Z=V.id,ss=!0),Ea||ne!==w){we.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),St.setValue(U,"projectionMatrix",w.projectionMatrix),St.setValue(U,"viewMatrix",w.matrixWorldInverse);let hn=St.map.cameraPosition;hn!==void 0&&hn.setValue(U,rt.setFromMatrixPosition(w.matrixWorld)),Lt.logarithmicDepthBuffer&&St.setValue(U,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&St.setValue(U,"isOrthographic",w.isOrthographicCamera===!0),ne!==w&&(ne=w,ss=!0,Rs=!0)}if(Be.needsLights&&(Pn.state.sunShadowMap.length>0&&St.setValue(U,"sunShadowMap",Pn.state.sunShadowMap,tt),Pn.state.directionalShadowMap.length>0&&St.setValue(U,"directionalShadowMap",Pn.state.directionalShadowMap,tt),Pn.state.spotShadowMap.length>0&&St.setValue(U,"spotShadowMap",Pn.state.spotShadowMap,tt),Pn.state.pointShadowMap.length>0&&St.setValue(U,"pointShadowMap",Pn.state.pointShadowMap,tt)),X.isSkinnedMesh){St.setOptional(U,X,"bindMatrix"),St.setOptional(U,X,"bindMatrixInverse");let Ht=X.skeleton;Ht&&(Ht.boneTexture===null&&Ht.computeBoneTexture(),St.setValue(U,"boneTexture",Ht.boneTexture,tt))}X.isBatchedMesh&&(St.setOptional(U,X,"batchingTexture"),St.setValue(U,"batchingTexture",X._matricesTexture,tt),St.setOptional(U,X,"batchingIdTexture"),St.setValue(U,"batchingIdTexture",X._indirectTexture,tt),St.setOptional(U,X,"batchingColorTexture"),X._colorsTexture!==null&&St.setValue(U,"batchingColorTexture",X._colorsTexture,tt));let ci=$.morphAttributes;if((ci.position!==void 0||ci.normal!==void 0||ci.color!==void 0)&&ie.update(X,$,yn),(ss||Be.receiveShadow!==X.receiveShadow)&&(Be.receiveShadow=X.receiveShadow,St.setValue(U,"receiveShadow",X.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&N.environment!==null&&(mn.envMapIntensity.value=N.environmentIntensity),mn.dfgLUT!==void 0&&(mn.dfgLUT.value=h1()),ss){if(St.setValue(U,"toneMappingExposure",I.toneMappingExposure),Be.needsLights&&tm(mn,Rs),Ae&&V.fog===!0&&xe.refreshFogUniforms(mn,Ae),xe.refreshMaterialUniforms(mn,V,J,q,A.state.transmissionRenderTarget[w.id]),Be.needsLights&&Be.numLightProbeGrids>0){let Ht=y,hn=0;for(let Ii of A.state.lightProbeGridArray)Ii.texture!==null&&(Ht.textures[hn]=Ii.texture,Ht.min[hn]=Ii.boundingBox.min,Ht.max[hn]=Ii.boundingBox.max,Ht.resolution[hn]=Ii.resolution,hn++);for(let Ii in Ht)Ht[Ii].length=hn;mn.probesSH.value=Ht.textures,mn.probesMin.value=Ht.min,mn.probesMax.value=Ht.max,mn.probesResolution.value=Ht.resolution}Hr.upload(U,Df(Be),mn,tt)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Hr.upload(U,Df(Be),mn,tt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&St.setValue(U,"center",X.center),St.setValue(U,"modelViewMatrix",X.modelViewMatrix),St.setValue(U,"normalMatrix",X.normalMatrix),St.setValue(U,"modelMatrix",X.matrixWorld),V.uniformsGroups!==void 0){let Ht=V.uniformsGroups;for(let hn=0,Ii=Ht.length;hn<Ii;hn++){let Ff=Ht[hn];Ve.update(Ff,yn),Ve.bind(Ff,yn)}}return yn}function tm(w,N){w.ambientLightColor.needsUpdate=N,w.lightProbe.needsUpdate=N,w.sunLights.needsUpdate=N,w.sunLightShadows.needsUpdate=N,w.directionalLights.needsUpdate=N,w.directionalLightShadows.needsUpdate=N,w.pointLights.needsUpdate=N,w.pointLightShadows.needsUpdate=N,w.spotLights.needsUpdate=N,w.spotLightShadows.needsUpdate=N,w.rectAreaLights.needsUpdate=N,w.hemisphereLights.needsUpdate=N}function nm(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return ae},this.setRenderTargetTextures=function(w,N,$){let V=Ze.get(w);V.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Ze.get(w.texture).__webglTexture=N,Ze.get(w.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:$,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,N){let $=Ze.get(w);$.__webglFramebuffer=N,$.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(w,N=0,$=0){ae=w,K=N,H=$;let V=null,X=!1,Ae=!1;if(w){let be=Ze.get(w);if(be.__useDefaultFramebuffer!==void 0){we.bindFramebuffer(U.FRAMEBUFFER,be.__webglFramebuffer),se.copy(w.viewport),Ee.copy(w.scissor),Ge=w.scissorTest,we.viewport(se),we.scissor(Ee),we.setScissorTest(Ge),Z=-1;return}else if(be.__webglFramebuffer===void 0)tt.setupRenderTarget(w);else if(be.__hasExternalTextures)tt.rebindTextures(w,Ze.get(w.texture).__webglTexture,Ze.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let ot=w.depthTexture;if(be.__boundDepthTexture!==ot){if(ot!==null&&Ze.has(ot)&&(w.width!==ot.image.width||w.height!==ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");tt.setupDepthRenderbuffer(w)}}let Ie=w.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(Ae=!0);let ze=Ze.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(ze[N])?V=ze[N][$]:V=ze[N],X=!0):w.samples>0&&tt.useMultisampledRTT(w)===!1?V=Ze.get(w).__webglMultisampledFramebuffer:Array.isArray(ze)?V=ze[$]:V=ze,se.copy(w.viewport),Ee.copy(w.scissor),Ge=w.scissorTest}else se.copy(Ue).multiplyScalar(J).floor(),Ee.copy(De).multiplyScalar(J).floor(),Ge=Xe;if($!==0&&(V=Y),we.bindFramebuffer(U.FRAMEBUFFER,V)&&we.drawBuffers(w,V),we.viewport(se),we.scissor(Ee),we.setScissorTest(Ge),X){let be=Ze.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+N,be.__webglTexture,$)}else if(Ae){let be=N;for(let Ie=0;Ie<w.textures.length;Ie++){let ze=Ze.get(w.textures[Ie]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Ie,ze.__webglTexture,$,be)}}else if(w!==null&&$!==0){let be=Ze.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,be.__webglTexture,$)}Z=-1};function Uf(w){let N=Ze.get(w);return(N.__readFormat!==w.format||N.__readType!==w.type)&&(N.__readFormat=w.format,N.__readType=w.type,N.__formatReadable=Lt.textureFormatReadable(w.format),N.__typeReadable=Lt.textureTypeReadable(w.type)),N}this.readRenderTargetPixels=function(w,N,$,V,X,Ae,Fe,be=0){if(!(w&&w.isWebGLRenderTarget)){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=Ze.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Fe!==void 0&&(Ie=Ie[Fe],Array.isArray(Ie)&&(Ie=Ie[0])),Ie){we.bindFramebuffer(U.FRAMEBUFFER,Ie);try{let ze=w.textures[be],ot=ze.format,xt=ze.type;w.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+be);let Oe=Uf(ze);if(Oe.__formatReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Oe.__typeReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=w.width-V&&$>=0&&$<=w.height-X&&U.readPixels(N,$,V,X,de.convert(ot),de.convert(xt),Ae)}finally{let ze=ae!==null?Ze.get(ae).__webglFramebuffer:null;we.bindFramebuffer(U.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(w,N,$,V,X,Ae,Fe,be=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=Ze.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Fe!==void 0&&(Ie=Ie[Fe],Array.isArray(Ie)&&(Ie=Ie[0])),Ie)if(N>=0&&N<=w.width-V&&$>=0&&$<=w.height-X){we.bindFramebuffer(U.FRAMEBUFFER,Ie);let ze=w.textures[be],ot=ze.format,xt=ze.type;w.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+be);let Oe=Uf(ze);if(Oe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Oe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _t=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,_t),U.bufferData(U.PIXEL_PACK_BUFFER,Ae.byteLength,U.STREAM_READ),U.readPixels(N,$,V,X,de.convert(ot),de.convert(xt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let en=ae!==null?Ze.get(ae).__webglFramebuffer:null;we.bindFramebuffer(U.FRAMEBUFFER,en);let Ut=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await jd(U,Ut,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,_t),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Ae),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(_t),U.deleteSync(Ut),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,N=null,$=0){let V=Math.pow(2,-$),X=Math.floor(w.image.width*V),Ae=Math.floor(w.image.height*V),Fe=N!==null?N.x:0,be=N!==null?N.y:0;tt.setTexture2D(w,0),U.copyTexSubImage2D(U.TEXTURE_2D,$,0,0,Fe,be,X,Ae),we.unbindTexture()},this.copyTextureToTexture=function(w,N,$=null,V=null,X=0,Ae=0){let Fe,be,Ie,ze,ot,xt,Oe,_t,en,Ut=w.isCompressedTexture?w.mipmaps[Ae]:w.image;if($!==null)Fe=$.max.x-$.min.x,be=$.max.y-$.min.y,Ie=$.isBox3?$.max.z-$.min.z:1,ze=$.min.x,ot=$.min.y,xt=$.isBox3?$.min.z:0;else{let St=Math.pow(2,-X);Fe=Math.floor(Ut.width*St),be=Math.floor(Ut.height*St),w.isDataArrayTexture?Ie=Ut.depth:w.isData3DTexture?Ie=Math.floor(Ut.depth*St):Ie=1,ze=0,ot=0,xt=0}V!==null?(Oe=V.x,_t=V.y,en=V.z):(Oe=0,_t=0,en=0);let Dt=de.convert(N.format),_n=de.convert(N.type),Be;N.isData3DTexture?(tt.setTexture3D(N,0),Be=U.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(tt.setTexture2DArray(N,0),Be=U.TEXTURE_2D_ARRAY):(tt.setTexture2D(N,0),Be=U.TEXTURE_2D),we.activeTexture(U.TEXTURE0),we.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,N.flipY),we.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),we.pixelStorei(U.UNPACK_ALIGNMENT,N.unpackAlignment);let Pn=we.getParameter(U.UNPACK_ROW_LENGTH),At=we.getParameter(U.UNPACK_IMAGE_HEIGHT),Es=we.getParameter(U.UNPACK_SKIP_PIXELS),yn=we.getParameter(U.UNPACK_SKIP_ROWS),Ea=we.getParameter(U.UNPACK_SKIP_IMAGES);we.pixelStorei(U.UNPACK_ROW_LENGTH,Ut.width),we.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ut.height),we.pixelStorei(U.UNPACK_SKIP_PIXELS,ze),we.pixelStorei(U.UNPACK_SKIP_ROWS,ot),we.pixelStorei(U.UNPACK_SKIP_IMAGES,xt);let ss=w.isDataArrayTexture||w.isData3DTexture,Rs=N.isDataArrayTexture||N.isData3DTexture;if(w.isDepthTexture){let St=Ze.get(w),mn=Ze.get(N),ci=Ze.get(St.__renderTarget),Ht=Ze.get(mn.__renderTarget);we.bindFramebuffer(U.READ_FRAMEBUFFER,ci.__webglFramebuffer),we.bindFramebuffer(U.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer);for(let hn=0;hn<Ie;hn++)ss&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ze.get(w).__webglTexture,X,xt+hn),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ze.get(N).__webglTexture,Ae,en+hn)),U.blitFramebuffer(ze,ot,ze+Fe,ot+be,Oe,_t,Oe+Fe,_t+be,U.DEPTH_BUFFER_BIT,U.NEAREST);we.bindFramebuffer(U.READ_FRAMEBUFFER,null),we.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(X!==0||w.isRenderTargetTexture||Ze.has(w)){let St=Ze.get(w),mn=Ze.get(N);we.bindFramebuffer(U.READ_FRAMEBUFFER,C),we.bindFramebuffer(U.DRAW_FRAMEBUFFER,B);for(let ci=0;ci<Ie;ci++)ss?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,St.__webglTexture,X,xt+ci):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,St.__webglTexture,X),Rs?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,mn.__webglTexture,Ae,en+ci):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,mn.__webglTexture,Ae),X!==0?U.blitFramebuffer(ze,ot,ze+Fe,ot+be,Oe,_t,Oe+Fe,_t+be,U.COLOR_BUFFER_BIT,U.NEAREST):Rs?U.copyTexSubImage3D(Be,Ae,Oe,_t,en+ci,ze,ot,Fe,be):U.copyTexSubImage2D(Be,Ae,Oe,_t,ze,ot,Fe,be);we.bindFramebuffer(U.READ_FRAMEBUFFER,null),we.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Rs?w.isDataTexture||w.isData3DTexture?U.texSubImage3D(Be,Ae,Oe,_t,en,Fe,be,Ie,Dt,_n,Ut.data):N.isCompressedArrayTexture?U.compressedTexSubImage3D(Be,Ae,Oe,_t,en,Fe,be,Ie,Dt,Ut.data):U.texSubImage3D(Be,Ae,Oe,_t,en,Fe,be,Ie,Dt,_n,Ut):w.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Ae,Oe,_t,Fe,be,Dt,_n,Ut.data):w.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Ae,Oe,_t,Ut.width,Ut.height,Dt,Ut.data):U.texSubImage2D(U.TEXTURE_2D,Ae,Oe,_t,Fe,be,Dt,_n,Ut);we.pixelStorei(U.UNPACK_ROW_LENGTH,Pn),we.pixelStorei(U.UNPACK_IMAGE_HEIGHT,At),we.pixelStorei(U.UNPACK_SKIP_PIXELS,Es),we.pixelStorei(U.UNPACK_SKIP_ROWS,yn),we.pixelStorei(U.UNPACK_SKIP_IMAGES,Ea),Ae===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&U.generateMipmap(Be),we.unbindTexture()},this.initRenderTarget=function(w){Ze.get(w).__webglFramebuffer===void 0&&tt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?tt.setTextureCube(w,0):w.isData3DTexture?tt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?tt.setTexture2DArray(w,0):tt.setTexture2D(w,0),we.unbindTexture()},this.resetState=function(){K=0,H=0,ae=null,we.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=yt._getDrawingBufferColorSpace(e),t.unpackColorSpace=yt._getUnpackColorSpace()}};var nt=(i,e,t="",n="")=>({id:i,label:e,lines:t?t.split("|"):[],fx:n}),Zi=(i,e="\u5BBF\u820E\u306E\u7121\u7DDA\u3067\u9023\u7D61\u3092\u53D7\u3051\u308B")=>nt("radio",e,i),Ys=i=>Zi(i,"\u5BBF\u820E\u306E\u7121\u7DDA\u3067\u696D\u52D9\u5831\u544A"),Ks=i=>nt("camera","\u706F\u53F0\u3092\u4E0A\u308A\u3001\u5317\u306E\u6D77\u3092\u64AE\u5F71\u3059\u308B",i,"photo"),Xr=i=>nt("bed","\u5BBF\u820E\u306E\u30D9\u30C3\u30C9\u3067\u4F11\u3080",i,"sleep"),Gu=["","\u7740\u4EFB","\u6F02\u7740\u7269","\u6D6E\u4E0A","\u5FD8\u308C\u7269","\u9759\u6C34","\u5E30\u308A\u652F\u5EA6","\u5E72\u6F6E"],Vu=["\u4E00\u65E5\u76EE\u3002\u8239\u9154\u3044\u304C\u6CBB\u3063\u305F\u3002\u6D77\u3092\u4E00\u679A\u64AE\u308B\u3060\u3051\u3067\u3001\u4E00\u9031\u9593\u3067\u516B\u5341\u4E07\u3002\u5E30\u3063\u305F\u3089\u6BCD\u3055\u3093\u306E\u5E97\u306E\u96E8\u6F0F\u308A\u3092\u76F4\u3057\u3066\u3084\u308D\u3046\u3002\u3053\u3093\u306A\u697D\u306A\u4ED5\u4E8B\u3001\u8AB0\u306B\u3082\u6559\u3048\u305F\u304F\u306A\u3044\u3002","\u4E8C\u65E5\u76EE\u3002\u897F\u306E\u6D5C\u3067\u30B4\u30DF\u62FE\u3044\u3002\u888B\u306B\u65E5\u4ED8\u3092\u66F8\u3051\u3068\u8A00\u308F\u308C\u305F\u3002\u5199\u771F\u306E\u53F3\u4E0B\u306B\u5F71\u3002\u96F2\u304B\u3068\u601D\u3063\u3066\u7A7A\u3092\u898B\u305F\u3089\u3001\u96F2\u306A\u3093\u304B\u3072\u3068\u3064\u3082\u306A\u304B\u3063\u305F\u3002","\u4E09\u65E5\u76EE\u3002\u9BE8\u3002\u3042\u3093\u306A\u5927\u304D\u3055\u3001\u3042\u308A\u5F97\u306A\u3044\u3002\u7121\u7DDA\u306E\u5411\u3053\u3046\u3067\u8AB0\u304B\u304C\u300C\u4E88\u5B9A\u3088\u308A\u516D\u79D2\u65E9\u3044\u300D\u3068\u8A00\u3063\u305F\u3002\u4F55\u306E\u4E88\u5B9A\u3060\u3002\u306A\u305C\u8AB0\u3082\u9A5A\u304B\u306A\u3044\uFF1F","\u56DB\u65E5\u76EE\u3002\u5348\u524D\u4E8C\u6642\u3001\u5E8A\u306E\u4E0B\u3067\u6B6F\u8ECA\u306E\u97F3\u3002\u6795\u3092\u901A\u3057\u3066\u6B6F\u306B\u97FF\u304F\u3002\u5916\u306B\u51FA\u305F\u3002\u6D77\u306E\u5E95\u3067\u767D\u3044\u5149\u304C\u3072\u3068\u3064\u3001\u70B9\u3044\u305F\u308A\u6D88\u3048\u305F\u308A\u3057\u3066\u3044\u305F\u3002","\u4E94\u65E5\u76EE\u3002\u6CE2\u304C\u6B62\u307E\u3063\u305F\u3002\u64AE\u5F71\u6642\u523B\u3074\u3063\u305F\u308A\u3060\u3002\u3053\u308C\u306F\u4F55\u304B\u306E\u5B9F\u9A13\u3058\u3083\u306A\u3044\u306E\u304B\u3002\u6BCE\u671D\u3001\u5FC5\u305A\u5922\u3092\u898B\u305F\u304B\u8A0A\u304B\u308C\u308B\u3002\u88AB\u9A13\u8005\u306F\u6D77\u304B\u3001\u305D\u308C\u3068\u3082\u3001","\u516D\u65E5\u76EE\u3002\u6D77\u4E2D\u306E\u5149\u304C\u5897\u3048\u305F\u3002\u76EE\u3092\u3064\u3076\u3063\u3066\u3082\u683C\u5B50\u304C\u713C\u304D\u4ED8\u3044\u3066\u6D88\u3048\u306A\u3044\u3002\u3042\u3068\u4E00\u65E5\u3002\u660E\u65E5\u3055\u3048\u7D42\u308F\u308C\u3070\u5E30\u308C\u308B\u3002\u65E9\u304F\u5E30\u308A\u305F\u3044\u3002","\u4E03\u65E5\u76EE\u3002\u6D77\u6C34\u304C\u5168\u90E8\u6D88\u3048\u305F\u3002\u5317\u306E\u6D77\u5E95\u306B\u6249\u3002\u7121\u7DDA\u306E\u7537\u304C\u305D\u3053\u307E\u3067\u6B69\u3044\u3066\u6765\u3044\u3068\u8A00\u3046\u3002\u8239\u306F\u3069\u3046\u3057\u305F\u3068\u8A0A\u3044\u305F\u3089\u3001\u8FCE\u3048\u306F\u3082\u3046\u4E0B\u306B\u3044\u308B\u3068\u3002\u3044\u307E\u3001\u6249\u304C\u5185\u5074\u304B\u3089"].map(i=>"\u624B\u5E33\u3000\uFF0F\u3000\u4F50\u4F2F \u6E4A>"+i),Gp=["\u6C42\u4EBA\u7968>\u96E2\u5CF6\u3067\u306E\u5B9A\u70B9\u64AE\u5F71\u3002\u5B9F\u50CD\u4E00\u65E5\u4E00\u679A\u3001\u4E03\u65E5\u9593\u3002\u98DF\u4F4F\u30FB\u5F80\u5FA9\u9001\u8FCE\u4ED8\u304D\u3002\u5831\u916C\u516B\u5341\u4E07\u5186\u3002","\u8239\u9577>\u3042\u308C\u304C\u51EA\u5F85\u3061\u3060\u3002\u4E09\u5341\u5E74\u524D\u306B\u822A\u8DEF\u304C\u5909\u308F\u3063\u3066\u304B\u3089\u3001\u3042\u306E\u706F\u3092\u76EE\u5370\u306B\u3059\u308B\u8239\u306F\u4E00\u96BB\u3082\u306A\u3044\u3002","\u8239\u9577>\u685F\u6A4B\u3092\u307E\u3063\u3059\u3050\u884C\u3063\u305F\u3089\u5BBF\u820E\u3060\u3002\u7121\u7DDA\u3092\u53D6\u3063\u3066\u304F\u308C\u3002\u3042\u3068\u306F\u5148\u65B9\u304C\u6559\u3048\u3066\u304F\u308C\u308B\u3002","\u4E03\u65E5\u9593\u3002\u6D77\u3092\u773A\u3081\u3066\u66AE\u3089\u3059\u306E\u3082\u3001\u60AA\u304F\u306A\u3044\u3002"],Jt=[null,[Zi("\u7121\u7DDA\u3000\u9AD8\u702C>\u3053\u3061\u3089\u89B3\u6E2C\u90E8\u3001\u9AD8\u702C\u3067\u3059\u3002\u51EA\u5F85\u3061\u706F\u53F0\u3001\u5FDC\u7B54\u9858\u3044\u307E\u3059\u3002\u3053\u3061\u3089\u306E\u58F0\u306F\u805E\u3053\u3048\u307E\u3059\u304B\uFF1F|\u805E\u3053\u3048\u307E\u3059\u3002\u4ECA\u65E5\u304B\u3089\u304A\u4E16\u8A71\u306B\u306A\u308A\u307E\u3059\u3002|\u7121\u7DDA\u3000\u9AD8\u702C>\u822A\u6D77\u3001\u304A\u75B2\u308C\u3055\u307E\u3067\u3057\u305F\u3002\u3053\u308C\u304B\u3089\u4E03\u65E5\u9593\u3001\u706F\u53F0\u306E\u5317\u5074\u304B\u3089\u6D77\u306E\u5199\u771F\u3092\u6BCE\u65E5\u4E00\u679A\u3001\u304A\u9858\u3044\u3057\u307E\u3059\u3002|\u7121\u7DDA\u3000\u9AD8\u702C>\u64AE\u5F71\u3068\u5831\u544A\u304C\u6E08\u3081\u3070\u3001\u3042\u3068\u306F\u81EA\u7531\u6642\u9593\u3067\u3059\u3002\u5CF6\u306B\u3044\u308B\u306E\u306F\u3042\u306A\u305F\u3060\u3051\u3067\u3059\u304B\u3089\u3001\u8DB3\u5143\u306B\u306F\u5341\u5206\u304A\u6C17\u3092\u3064\u3051\u3066\u3002|\u7121\u7DDA\u3000\u9AD8\u702C>\u307E\u305A\u306F\u5BDD\u5177\u3068\u53F0\u6240\u306E\u78BA\u8A8D\u3092\u3002\u8239\u9577\u304C\u7F6E\u3044\u305F\u98DF\u6599\u3082\u904B\u3073\u8FBC\u3093\u3067\u304F\u3060\u3055\u3044\u3002"),nt("bed","\u5BBF\u820E\u306E\u30D9\u30C3\u30C9\u3092\u78BA\u8A8D\u3059\u308B","\u30B7\u30FC\u30C4\u304C\u4E7E\u3044\u3066\u3044\u308B\u3002\u6795\u306B\u3001\u6D17\u3044\u305F\u3066\u306E\u77F3\u9E78\u306E\u5302\u3044\u3002|\u68DA\u306E\u9685\u306B\u300C\u671D\u306F\u7121\u7DDA\u3002\u591C\u306F\u6D88\u706F\u300D\u3068\u925B\u7B46\u3067\u66F8\u3044\u3066\u3042\u308B\u3002"),nt("sink","\u53F0\u6240\u306E\u6C34\u9053\u3092\u78BA\u8A8D\u3059\u308B","\u2026\u2026\u3057\u3087\u3063\u3071\u3044\u3002|\u5C11\u3057\u6D41\u3057\u7D9A\u3051\u308B\u3068\u3001\u900F\u660E\u306A\u51B7\u305F\u3044\u6C34\u306B\u5909\u308F\u3063\u305F\u3002"),nt("food","\u685F\u6A4B\u306E\u98DF\u6599\u7BB1\u3092\u904B\u3076","\u4FDD\u5B58\u98DF\u3001\u4E7E\u30D1\u30F3\u3001\u679C\u7269\u3002\u304D\u3063\u3061\u308A\u4E03\u65E5\u5206\u3060\u3002|\u7DCA\u6025\u7528\u306E\u6C34\u3060\u3051\u3001\u3069\u3046\u3044\u3046\u308F\u3051\u304B\u4E8C\u4EBA\u5206\u3042\u308B\u3002"),nt("pantry","\u53F0\u6240\u306E\u68DA\u306B\u98DF\u6599\u3092\u3057\u307E\u3046","\u7F36\u8A70\u306E\u30E9\u30D9\u30EB\u3092\u624B\u524D\u306B\u5411\u3051\u3066\u4E26\u3079\u305F\u3002\u3053\u308C\u3067\u4E00\u9031\u9593\u306F\u56F0\u3089\u306A\u3044\u3002"),nt("album","\u7121\u7DDA\u673A\u306E\u96A3\u3067\u64AE\u5F71\u624B\u9806\u3092\u8AAD\u3080","\u64AE\u5F71\u8981\u9818>\u5317\u5074\u306E\u4E09\u811A\u306B\u5099\u3048\u4ED8\u3051\u306E\u30AB\u30E1\u30E9\u3092\u4F7F\u3046\u3053\u3068\u3002\u6C34\u5E73\u7DDA\u3092\u5165\u308C\u3001\u4E2D\u592E\u306E\u6E2C\u5B9A\u57DF\u304B\u3089\u5916\u308C\u306A\u3044\u3053\u3068\u3002|\u64AE\u5F71\u8981\u9818>\uFF25\u3067\u69CB\u3048\u3001\u30DE\u30A6\u30B9\u304B\u65B9\u5411\u30AD\u30FC\u3067\u5411\u304D\u3092\u8ABF\u6574\u3002\uFF37\uFF33\u3067\u500D\u7387\u3001\uFF21\uFF24\u3067\u30D4\u30F3\u30C8\u3092\u5408\u308F\u305B\u3001\uFF25\u3067\u64AE\u5F71\u3002\u30DB\u30A4\u30FC\u30EB\u3067\u3082\u8ABF\u6574\u3067\u304D\u308B\u3002\u64AE\u5F71\u5F8C\u306F\u3053\u306E\u53F0\u5E33\u3067\u8A18\u9332\u3092\u95B2\u89A7\u3067\u304D\u308B\u3002|\u64AE\u5F71\u8981\u9818>\u706F\u53F0\u306F\u5BBF\u820E\u306E\u88CF\u624B\u3002\u968E\u6BB5\u306F\u5165\u53E3\u306B\u8E0F\u307F\u8FBC\u3080\u3053\u3068\u3002\u5E30\u308A\u306F\u5357\u5074\u306E\u5E8A\u306B\u3042\u308B\u964D\u308A\u53E3\u3078\u3002"),nt("motor","\u6771\u306E\u767A\u96FB\u6A5F\u5C0F\u5C4B\u3067\u96FB\u5727\u3092\u78BA\u8A8D","\u91DD\u306F\u7DD1\u306E\u5E2F\u306E\u4E2D\u3002\u306A\u304B\u306A\u304B\u5927\u304D\u306A\u97F3\u3060\u3002|\u9001\u96FB\u5148\u306F\u5BBF\u820E\u3001\u706F\u53F0\u3001\u5009\u5EAB\u3002\u305D\u308C\u3068\u3001\u8A18\u53F7\u304C\u5857\u308A\u3064\u3076\u3055\u308C\u305F\u592A\u3044\u30B1\u30FC\u30D6\u30EB\u304C\u4E00\u672C\u3002"),Ks("\u4E00\u9762\u306E\u6D77\u3002\u8239\u5F71\u3082\u3001\u98DB\u884C\u6A5F\u96F2\u3082\u306A\u3044\u3002|\u3042\u305D\u3053\u304C\u4E16\u754C\u306E\u7AEF\u3060\u3068\u8A00\u308F\u308C\u305F\u3089\u3001\u4FE1\u3058\u3066\u3057\u307E\u3044\u305D\u3046\u3060\u3002"),Ys("\u64AE\u5F71\u304C\u7D42\u308F\u308A\u307E\u3057\u305F\u3002\u7279\u306B\u5909\u308F\u3063\u305F\u3053\u3068\u306F\u3042\u308A\u307E\u305B\u3093\u3002|\u7121\u7DDA\u3000\u9AD8\u702C>\u78BA\u8A8D\u3057\u307E\u3057\u305F\u3002\u3053\u308C\u3092\u57FA\u6E96\u3068\u3057\u307E\u3059\u3002\u660E\u65E5\u3082\u540C\u3058\u5834\u6240\u304B\u3089\u304A\u9858\u3044\u3057\u307E\u3059\u3002|\u3042\u306E\u3001\u672C\u5F53\u306B\u3053\u308C\u3060\u3051\u3067\u3044\u3044\u3093\u3067\u3059\u304B\u3002|\u7121\u7DDA\u3000\u9AD8\u702C>\u3048\u3048\u3002\u4F55\u3082\u306A\u3044\u3001\u3068\u3044\u3046\u306E\u3082\u5927\u5207\u306A\u8A18\u9332\u3067\u3059\u3002\u6D88\u706F\u306F\u30D9\u30C3\u30C9\u304B\u3089\u3069\u3046\u305E\u3002\u3088\u3044\u591C\u3092\u3002"),Xr("\u98A8\u304C\u7159\u7A81\u3092\u9CF4\u3089\u3057\u3066\u3044\u308B\u3002|\u6CE2\u306E\u6570\u3092\u6570\u3048\u3066\u3044\u305F\u3089\u3001\u3044\u3064\u306E\u307E\u306B\u304B\u7720\u3063\u3066\u3044\u305F\u3002")],[Zi("\u7121\u7DDA\u3000\u9AD8\u702C>\u304A\u306F\u3088\u3046\u3054\u3056\u3044\u307E\u3059\u3002\u3088\u304F\u7720\u308C\u307E\u3057\u305F\u304B\u3002\u5922\u306F\u3054\u89A7\u306B\uFF1F|\u3044\u3048\u3001\u3050\u3063\u3059\u308A\u3067\u3059\u3002|\u7121\u7DDA\u3000\u9AD8\u702C>\u7D50\u69CB\u3067\u3059\u3002\u4ECA\u65E5\u306F\u897F\u306E\u6D5C\u3092\u3072\u3068\u901A\u308A\u6B69\u3044\u3066\u3001\u6F02\u7740\u7269\u3092\u56DE\u53CE\u3057\u3066\u304F\u3060\u3055\u3044\u3002\u5009\u5EAB\u524D\u306B\u56DE\u53CE\u7BB1\u304C\u3042\u308A\u307E\u3059\u3002|\u7121\u7DDA\u3000\u9AD8\u702C>\u3069\u3053\u304B\u3089\u6D41\u308C\u3066\u304D\u305F\u3082\u306E\u3067\u3082\u3001\u5CF6\u306B\u3042\u308B\u3046\u3061\u306F\u79C1\u305F\u3061\u306E\u8CAC\u4EFB\u3067\u3059\u3002"),nt("bottle","\u897F\u306E\u6D5C\u3067\u30D7\u30E9\u30B9\u30C1\u30C3\u30AF\u5BB9\u5668\u3092\u62FE\u3046","\u4E2D\u306B\u7802\u304C\u8A70\u307E\u3063\u3066\u3001\u6301\u3061\u4E0A\u3052\u308B\u3068\u305A\u3063\u3057\u308A\u91CD\u3044\u3002|\u30E9\u30D9\u30EB\u306B\u306F\u3001\u3046\u3061\u306E\u8FD1\u6240\u306E\u30B9\u30FC\u30D1\u30FC\u306E\u540D\u524D\u304C\u3042\u3063\u305F\u3002"),nt("can","\u6D5C\u6CBF\u3044\u3092\u5317\u3078\u9032\u307F\u3001\u7A7A\u304D\u7F36\u3092\u62FE\u3046","\u8C9D\u304C\u3073\u3063\u3057\u308A\u4ED8\u3044\u3066\u3044\u308B\u3002\u98F2\u307F\u53E3\u306B\u3001\u5C0F\u3055\u306A\u87F9\u304C\u631F\u307E\u3063\u3066\u3044\u305F\u3002|\u305D\u3063\u3068\u5916\u3057\u3066\u3001\u6C34\u8FBA\u306B\u9003\u304C\u3057\u305F\u3002"),nt("bag","\u5317\u897F\u306E\u5CA9\u5834\u3067\u888B\u3092\u56DE\u53CE\u3059\u308B","\u6D77\u85FB\u306B\u7D61\u307E\u3063\u305F\u888B\u3092\u5F15\u304D\u5265\u304C\u3057\u305F\u3002|\u6C34\u306E\u4E2D\u3067\u306F\u3001\u307E\u308B\u3067\u751F\u304D\u7269\u307F\u305F\u3044\u306B\u81A8\u3089\u3093\u3067\u3044\u305F\u3002"),nt("bin","\u897F\u5009\u5EAB\u306E\u56DE\u53CE\u7BB1\u306B\u5165\u308C\u308B","\u84CB\u306E\u88CF\u306B\u7D30\u304B\u3044\u6B63\u306E\u5B57\u3002\u6570\u3048\u5207\u308C\u306A\u3044\u3002|\u6700\u5F8C\u306E\u4E00\u753B\u3060\u3051\u3001\u307E\u3060\u30A4\u30F3\u30AF\u304C\u4E7E\u3044\u3066\u3044\u306A\u3044\u3002"),Ks("\u2026\u2026\u3093\uFF1F\u3000\u6D77\u9762\u306E\u4E0B\u3001\u9ED2\u3044\u3068\u3053\u308D\u3002|\u30EC\u30F3\u30BA\u304B\u3089\u76EE\u3092\u96E2\u3059\u3068\u3001\u5F71\u306A\u3093\u3066\u3069\u3053\u306B\u3082\u306A\u3044\u3002"),nt("album","\u53F0\u5E33\u3067\u6628\u65E5\u306E\u6D77\u3068\u898B\u6BD4\u3079\u308B","\u6628\u65E5\u306F\u306A\u3044\u3002\u67D3\u307F\u306A\u3089\u540C\u3058\u3068\u3053\u308D\u306B\u51FA\u308B\u306F\u305A\u3060\u3002|\u7AEF\u304B\u3089\u7AEF\u307E\u3067\u3001\u3069\u308C\u3060\u3051\u306E\u9577\u3055\u304C\u3042\u308B\u3093\u3060\u308D\u3046\u3002","compare"),Ys("\u6D77\u306E\u4E0B\u306B\u3001\u4F55\u304B\u5199\u3063\u3066\u3044\u307E\u3059\u3002\u5927\u304D\u306A\u5F71\u307F\u305F\u3044\u306A\u2026\u2026\u3002|\u7121\u7DDA\u3000\u9AD8\u702C>\u306F\u3044\u3002\u554F\u984C\u3042\u308A\u307E\u305B\u3093\u3002|\u4F55\u304B\u306E\u7FA4\u308C\u3067\u3059\u304B\uFF1F\u3000\u8239\u306A\u3089\u3001\u6D45\u702C\u306B\u8FD1\u3059\u304E\u308B\u3093\u3058\u3083\u3002|\u7121\u7DDA\u3000\u9AD8\u702C>\u5199\u771F\u306B\u306F\u53CE\u307E\u3063\u3066\u3044\u307E\u3059\u306D\u3002\u3067\u3057\u305F\u3089\u3001\u305D\u306E\u307E\u307E\u3067\u3002|\u2026\u2026\u6DF7\u4FE1\u304B\u3002\u5411\u3053\u3046\u304B\u3089\u3082\u3001\u540C\u3058\u6CE2\u306E\u97F3\u304C\u805E\u3053\u3048\u305F\u3002"),Xr("\u7A93\u306E\u5916\u3067\u3001\u7802\u5229\u3092\u8E0F\u3080\u97F3\u304C\u3057\u305F\u3002|\u4E00\u5EA6\u3060\u3051\u3002\u3042\u3068\u306F\u307E\u305F\u6CE2\u306E\u97F3\u3002")],[Zi("\u7121\u7DDA\u3000\u9AD8\u702C>\u672C\u65E5\u306F\u64AE\u5F71\u306E\u524D\u306B\u3001\u5317\u306E\u5CAC\u306E\u6F6E\u4F4D\u8A08\u3092\u8AAD\u3093\u3067\u304F\u3060\u3055\u3044\u3002|\u6628\u65E5\u306E\u5F71\u304C\u6C17\u306B\u306A\u308B\u3093\u3067\u3059\u304C\u2026\u2026\u3002|\u7121\u7DDA\u3000\u9AD8\u702C>\u3053\u3061\u3089\u3067\u3082\u7D4C\u904E\u3092\u898B\u3066\u3044\u307E\u3059\u3002\u4ECA\u65E5\u306F\u7279\u306B\u3001\u64AE\u5F71\u53F0\u304B\u3089\u96E2\u308C\u306A\u3044\u3088\u3046\u306B\u3002"),nt("north","\u5317\u306E\u5CAC\u3067\u6F6E\u4F4D\u8A08\u3092\u8ABF\u3079\u308B","\u76EE\u76DB\u308A\u306F\u5E73\u5E38\u3002\u306A\u306E\u306B\u3001\u6FE1\u308C\u305F\u7DDA\u304C\u982D\u306E\u4E0A\u307E\u3067\u7D9A\u3044\u3066\u3044\u308B\u3002|\u9CE5\u304C\u4E00\u6589\u306B\u9678\u306E\u65B9\u3078\u98DB\u3093\u3067\u3044\u3063\u305F\u3002"),Ks("\u2026\u2026\u606F\u304C\u3001\u3067\u304D\u306A\u3044\u3002|\u3042\u308C\u3060\u3051\u306E\u3082\u306E\u304C\u3001\u305F\u3063\u305F\u4ECA\u3001\u8DB3\u306E\u4E0B\u306B\u623B\u3063\u3066\u3044\u3063\u305F\u3002|\u706F\u53F0\u306E\u56DE\u8EE2\u97F3\u304C\u6B62\u307E\u3063\u305F\u3002\u5BBF\u820E\u306E\u7A93\u3082\u771F\u3063\u6697\u3060\u3002"),nt("motor","\u6771\u306E\u767A\u96FB\u6A5F\u3092\u8ABF\u3079\u308B","\u904E\u8CA0\u8377\u3002\u5B89\u5168\u88C5\u7F6E\u304C\u4F5C\u52D5\u3057\u3066\u3044\u308B\u3002|\u70B9\u691C\u7968>\u8D64\u3044\u4E88\u5099\u30D2\u30E5\u30FC\u30BA\u306F\u897F\u5009\u5EAB\u306E\u5099\u54C1\u68DA\u3002\u4EA4\u63DB\u5F8C\u306B\u4E3B\u96FB\u6E90\u3092\u623B\u3057\u3001\u685F\u6A4B\u306E\u8A98\u5C0E\u706F\u3092\u78BA\u8A8D\u3002"),nt("fuse","\u897F\u5009\u5EAB\u3067\u4E88\u5099\u30D2\u30E5\u30FC\u30BA\u3092\u53D6\u308B","\u6B8B\u308A\u306F\u4E00\u672C\u3002\u7BB1\u306B\u306F\u300C\u4E09\u65E5\u76EE\u7528\u300D\u3068\u66F8\u3044\u3066\u3042\u308B\u3002|\u2026\u2026\u4E09\u65E5\u76EE\uFF1F"),nt("motor","\u767A\u96FB\u6A5F\u306E\u30D2\u30E5\u30FC\u30BA\u3092\u4EA4\u63DB","\u7126\u3052\u305F\u7AEF\u5B50\u3092\u629C\u3044\u3066\u3001\u65B0\u3057\u3044\u30D2\u30E5\u30FC\u30BA\u3092\u5DEE\u3057\u8FBC\u3093\u3060\u3002"),nt("switch","\u96A3\u306E\u914D\u96FB\u76E4\u3067\u4E3B\u96FB\u6E90\u3092\u623B\u3059","\u2026\u2026\u52D5\u3044\u305F\u3002\u5E8A\u304B\u3089\u4F1D\u308F\u308B\u9707\u3048\u304C\u3001\u307E\u3060\u811A\u306B\u6B8B\u3063\u3066\u3044\u308B\u3002"),nt("pier","\u685F\u6A4B\u306E\u8A98\u5C0E\u706F\u3092\u70B9\u691C\u3059\u308B","\u70B9\u706F\u3057\u3066\u3044\u308B\u3002|\u677F\u306B\u6DF1\u3044\u50B7\u3002\u685F\u6A4B\u306E\u5148\u7AEF\u304C\u3001\u5CF6\u306B\u5411\u304B\u3063\u3066\u6298\u308C\u66F2\u304C\u3063\u3066\u3044\u308B\u3002"),Ys("\u30AF\u30B8\u30E9\u3067\u3059\uFF01\u3000\u706F\u53F0\u3088\u308A\u3001\u5CF6\u3088\u308A\u5927\u304D\u306A\u2026\u2026\u3002\u6D77\u304C\u4E38\u3054\u3068\u8D77\u304D\u4E0A\u304C\u3063\u3066\u3001\u305D\u308C\u3067\u3001|\u7121\u7DDA\u3000\u9AD8\u702C>\u5199\u771F\u306F\u64AE\u308C\u307E\u3057\u305F\u304B\u3002|\u2026\u2026\u805E\u3044\u3066\u307E\u3059\uFF1F\u3000\u767A\u96FB\u6A5F\u307E\u3067\u6B62\u307E\u3063\u305F\u3093\u3067\u3059\u3088\u3002|\u7121\u7DDA\u3000\u9AD8\u702C>\u306F\u3044\u3002\u3067\u3059\u304B\u3089\u3001\u505C\u96FB\u306E\u524D\u306B\u5199\u771F\u304C\u64AE\u308C\u305F\u304B\u3069\u3046\u304B\u3092\u4F3A\u3063\u3066\u3044\u307E\u3059\u3002|\u2026\u2026\u64AE\u308C\u307E\u3057\u305F\u3002|\u7121\u7DDA\u3000\u9AD8\u702C>\u52A9\u304B\u308A\u307E\u3059\u3002\u660E\u65E5\u306F\u5009\u5EAB\u306E\u6574\u7406\u3092\u304A\u9858\u3044\u3057\u307E\u3059\u3002"),Xr("\u76EE\u3092\u3064\u3076\u308B\u305F\u3073\u3001\u3042\u306E\u76EE\u304C\u6D6E\u304B\u3093\u3060\u3002|\u3053\u3063\u3061\u3092\u898B\u3066\u3059\u3089\u3044\u306A\u304B\u3063\u305F\u3002")],[Zi("\u7121\u7DDA\u3000\u9AD8\u702C>\u897F\u5009\u5EAB\u306E\u901A\u8DEF\u3092\u7A7A\u3051\u3066\u304F\u3060\u3055\u3044\u3002\u6628\u65E5\u306E\u63FA\u308C\u3067\u8377\u5D29\u308C\u3057\u3066\u3044\u308B\u304B\u3082\u3057\u308C\u307E\u305B\u3093\u3002|\u6628\u65E5\u306E\u3053\u3068\u3001\u8AB0\u304B\u8ABF\u3079\u306B\u6765\u308B\u3093\u3067\u3059\u3088\u306D\uFF1F|\u7121\u7DDA\u3000\u9AD8\u702C>\u73FE\u5834\u306B\u306F\u3042\u306A\u305F\u304C\u3044\u3089\u3063\u3057\u3083\u3044\u307E\u3059\u3002\u8A18\u9332\u3092\u7D9A\u3051\u3066\u304F\u3060\u3055\u3044\u3002"),nt("crate","\u897F\u5009\u5EAB\u306E\u6728\u7BB1\u3092\u52D5\u304B\u3059","\u5E8A\u306B\u5F15\u304D\u305A\u3063\u305F\u8DE1\u304C\u3042\u308B\u3002\u68DA\u306E\u5965\u304B\u3089\u3001\u3053\u3053\u307E\u3067\u3002"),nt("rope","\u5009\u5EAB\u306E\u30ED\u30FC\u30D7\u3092\u5DFB\u304D\u53D6\u308B","\u7E04\u306E\u4E0B\u304B\u3089\u3001\u5C0F\u3055\u306A\u9375\u304C\u843D\u3061\u305F\u3002\u30BF\u30B0\u306B\u300C\u4F50\u4F2F\u300D\u3068\u3042\u308B\u3002"),nt("case","\u5965\u306E\u53E4\u3044\u7BB1\u3092\u958B\u3051\u308B",["\u9375\u304C\u5408\u3063\u305F\u3002\u6CB9\u7D19\u306B\u5305\u307E\u308C\u305F\u624B\u5E33\u3068\u3001\u5199\u771F\u306E\u675F\u3002","\u898B\u8FD4\u3057\u306B\u300C\u51EA\u5F85\u3061\u706F\u53F0\u3000\u81E8\u6642\u89B3\u6E2C\u54E1\u3000\u4F50\u4F2F \u6E4A\u300D\u3002\u76F4\u8FD1\u306E\u52E4\u52D9\u306F\u3001\u5148\u9031\u3060\u3002",...Vu,"\u2026\u2026\u6700\u5F8C\u306E\u30DA\u30FC\u30B8\u3060\u3051\u3001\u5F37\u3044\u529B\u3067\u30DA\u30F3\u3092\u5F15\u304D\u305A\u3063\u305F\u8DE1\u304C\u3042\u308B\u3002"].join("|")),nt("prints","\u7BB1\u306E\u6A2A\u306B\u3042\u308B\u5199\u771F\u3092\u9806\u306B\u898B\u308B","\u3042\u306E\u30AF\u30B8\u30E9\u3060\u3002\u80F8\u3073\u308C\u306E\u767D\u3044\u50B7\u307E\u3067\u540C\u3058\u3060\u3002|\u6700\u5F8C\u306E\u4E00\u679A\u306B\u3001\u64AE\u5F71\u8005\u306E\u5F71\u304C\u4F38\u3073\u3066\u3044\u308B\u3002\u96A3\u306B\u3082\u3046\u3072\u3068\u3064\u3001\u80CC\u306E\u9AD8\u3044\u5F71\u3002","archive"),nt("ticket","\u5009\u5EAB\u306E\u65C5\u884C\u9784\u3092\u8ABF\u3079\u308B","\u6298\u308A\u7573\u307E\u308C\u305F\u30B7\u30E3\u30C4\u3001\u8CA1\u5E03\u3001\u9375\u675F\u3002\u30DD\u30B1\u30C3\u30C8\u306B\u3001\u5E30\u308A\u306E\u8239\u306E\u4E57\u8239\u5238\u3002|\u4E57\u8239\u65E5\u3001\u5148\u9031\u306E\u65E5\u66DC\u65E5\u3002\u534A\u5238\u304C\u3001\u305D\u306E\u307E\u307E\u4ED8\u3044\u3066\u3044\u308B\u3002|\u4F50\u4F2F\u3055\u3093\u306F\u3001\u3069\u3046\u3084\u3063\u3066\u5E30\u3063\u305F\u3093\u3060\uFF1F"),Ks("\u4F55\u3082\u3044\u306A\u3044\u3002\u6628\u65E5\u306E\u3053\u3068\u304C\u5618\u307F\u305F\u3044\u3060\u3002|\u624B\u5E33\u3069\u304A\u308A\u306A\u3089\u3001\u4ECA\u591C\u306F\u2026\u2026\u3002"),Ys("\u4F50\u4F2F\u3055\u3093\u3068\u3044\u3046\u4EBA\u3092\u77E5\u3063\u3066\u3044\u307E\u3059\u304B\u3002\u8377\u7269\u304C\u5168\u90E8\u6B8B\u3063\u3066\u307E\u3059\u3002|\u7121\u7DDA\u3000\u9AD8\u702C>\u2026\u2026\u3069\u3061\u3089\u3067\u3001\u305D\u306E\u540D\u524D\u3092\uFF1F|\u5009\u5EAB\u3067\u3059\u3002\u3042\u306E\u4EBA\u306F\u5E30\u308C\u305F\u3093\u3067\u3059\u304B\u3002|\u7121\u7DDA\u3000\u9AD8\u702C>\u524D\u4EFB\u306E\u65B9\u306B\u3064\u3044\u3066\u306F\u3001\u3059\u3067\u306B\u3053\u3061\u3089\u3067\u5BFE\u5FDC\u6E08\u307F\u3067\u3059\u3002\u3042\u306A\u305F\u304C\u6C17\u306B\u3059\u308B\u5FC5\u8981\u306F\u3042\u308A\u307E\u305B\u3093\u3002|\u3060\u3063\u305F\u3089\u672C\u4EBA\u3068\u8A71\u3092\u3055\u305B\u3066\u304F\u3060\u3055\u3044\u3002|\u7121\u7DDA\u3000\u9AD8\u702C>\u660E\u65E5\u306F\u65E9\u3044\u3067\u3059\u3088\u3002\u304A\u4F11\u307F\u304F\u3060\u3055\u3044\u3002"),nt("sink","\u5E8A\u4E0B\u306E\u97F3\u3092\u53F0\u6240\u3067\u78BA\u304B\u3081\u308B","\u2026\u2026\u30B4\u30A6\u30F3\u3002\u2026\u2026\u30B4\u30A6\u30F3\u3002|\u86C7\u53E3\u306E\u5148\u306B\u6E9C\u307E\u3063\u305F\u6EF4\u304C\u3001\u4E00\u62CD\u3054\u3068\u306B\u9707\u3048\u308B\u3002\u767A\u96FB\u6A5F\u3068\u306F\u5168\u304F\u9055\u3046\u5468\u671F\u3060\u3002"),Xr("\u5348\u524D\u4E8C\u6642\u3002|\u5E8A\u306E\u3059\u3050\u4E0B\u3067\u3001\u5927\u304D\u306A\u3082\u306E\u304C\u304B\u307F\u5408\u3046\u97F3\u304C\u3057\u305F\u3002")],[Zi("\u7121\u7DDA\u3000\u9AD8\u702C>\u5009\u5EAB\u306B\u89B3\u6E2C\u5668\u304C\u5C4A\u3044\u3066\u3044\u307E\u3059\u3002\u6771\u3001\u897F\u3001\u5317\u306E\u4E09\u5730\u70B9\u3067\u6E2C\u5B9A\u3092\u3002\u9806\u756A\u306F\u304A\u4EFB\u305B\u3057\u307E\u3059\u3002|\u5C4A\u3044\u305F\u3063\u3066\u3001\u8239\u304C\u6765\u305F\u3093\u3067\u3059\u304B\uFF1F|\u7121\u7DDA\u3000\u9AD8\u702C>\u8A2D\u7F6E\u304C\u7D42\u308F\u308C\u3070\u3001\u81EA\u52D5\u3067\u540C\u671F\u304C\u59CB\u307E\u308A\u307E\u3059\u3002\u6C34\u9762\u3092\u3088\u304F\u898B\u3066\u304A\u3044\u3066\u304F\u3060\u3055\u3044\u3002"),nt("kit","\u897F\u5009\u5EAB\u304B\u3089\u89B3\u6E2C\u5668\u3092\u6301\u3061\u51FA\u3059","\u4E09\u811A\u304C\u4E09\u672C\u3002\u68B1\u5305\u6750\u306E\u5185\u5074\u3060\u3051\u3001\u6D77\u6C34\u3067\u6FE1\u308C\u3066\u3044\u308B\u3002|\u53D7\u9818\u66F8\u306B\u3001\u3059\u3067\u306B\u81EA\u5206\u306E\u7F72\u540D\u304C\u3042\u3063\u305F\u3002"),nt("east","\u6771\u5CB8\u306B\u7B2C\u4E00\u89B3\u6E2C\u5668\u3092\u8A2D\u7F6E","\u89B3\u6E2C\u5668 \uFF21>\u6CE2\u9AD8 1.24 m\u3000\u5468\u671F 8.2 \u79D2\u3000\uFF0F\u3000\u5F85\u6A5F|\u76EE\u306E\u524D\u3067\u3046\u306D\u3063\u305F\u6CE2\u304C\u3001\u5CA9\u306B\u767D\u304F\u7815\u3051\u305F\u3002"),nt("west","\u897F\u5CB8\u306B\u7B2C\u4E8C\u89B3\u6E2C\u5668\u3092\u8A2D\u7F6E","\u89B3\u6E2C\u5668 \uFF22>\u6CE2\u9AD8 0.61 m\u3000\u5468\u671F 8.2 \u79D2\u3000\uFF0F\u3000\u5F85\u6A5F|\u6628\u65E5\u307E\u3067\u3042\u308C\u3060\u3051\u3042\u3063\u305F\u6F02\u7740\u7269\u304C\u3001\u3072\u3068\u3064\u3082\u306A\u3044\u3002"),nt("north","\u5317\u306E\u5CAC\u306B\u7B2C\u4E09\u89B3\u6E2C\u5668\u3092\u63A5\u7D9A","\u89B3\u6E2C\u5668 \uFF23>\u5317\u5074\u306E\u4FE1\u53F7\u3092\u6355\u6349\u3002\u767A\u4FE1\u6E90\u306F\u771F\u4E0B\u3001\u6DF1\u5EA6\u4E0D\u660E\u3002"),nt("north","\u6F6E\u4F4D\u8A08\u306E\u5024\u3092\u3082\u3046\u4E00\u5EA6\u78BA\u8A8D","\u89B3\u6E2C\u5668 \uFF23>\u6CE2\u9AD8 0.000 m\u3000\u5468\u671F \u2015\u2015\u3000\uFF0F\u3000\u56FA\u5B9A\u5B8C\u4E86|\u98A8\u306F\u5439\u3044\u3066\u3044\u308B\u3002\u306A\u306E\u306B\u3001\u6CE2\u304C\u4E00\u3064\u3082\u7ACB\u305F\u306A\u3044\u3002|\u6D77\u306B\u6620\u3063\u305F\u96F2\u3060\u3051\u304C\u3001\u3086\u3063\u304F\u308A\u6D41\u308C\u3066\u3044\u308B\u3002"),nt("east","\u6771\u5CB8\u3067\u540C\u671F\u72B6\u614B\u3092\u78BA\u8A8D\u3059\u308B","\u89B3\u6E2C\u5668 \uFF21>\u533A\u753B 04 \u304B\u3089 09\u3001\u6607\u964D\u8A66\u9A13\u306B\u79FB\u884C\u3002|\u6D77\u306B\u3001\u7D99\u304E\u76EE\u304C\u3042\u308B\u3002\u307E\u308B\u3067\u5E8A\u677F\u3060\u3002"),Ks("\u4E0A\u304C\u3063\u3066\u3001\u6B62\u307E\u3063\u3066\u3001\u4E0B\u304C\u308B\u3002\u79D2\u91DD\u3068\u3074\u3063\u305F\u308A\u5408\u3063\u3066\u3044\u308B\u3002|\u3053\u306E\u5CF6\u5168\u4F53\u304C\u3001\u4F55\u304B\u306E\u6A5F\u68B0\u306E\u4E0A\u306B\u3042\u308B\u3002"),Ys("\u7121\u7DDA\u3000\u9AD8\u702C>\u4ECA\u671D\u306E\u5922\u306E\u3053\u3068\u3092\u4F3A\u3046\u306E\u3092\u5FD8\u308C\u3066\u3044\u307E\u3057\u305F\u3002|\u2026\u2026\u6D77\u3092\u52D5\u304B\u3057\u3066\u308B\u306E\u306F\u3001\u3042\u306A\u305F\u3067\u3059\u304B\uFF1F|\u7121\u7DDA\u3000\u9AD8\u702C>\u79C1\u306B\u3001\u305D\u3093\u306A\u6A29\u9650\u306F\u3042\u308A\u307E\u305B\u3093\u3002|\u6A29\u9650\u3002\u3067\u304D\u306A\u3044\u3001\u3068\u306F\u8A00\u308F\u306A\u304B\u3063\u305F\u3002"),Xr("\u6CE2\u306E\u306A\u3044\u591C\u304C\u3001\u3053\u308C\u307B\u3069\u9759\u304B\u3060\u3068\u306F\u601D\u308F\u306A\u304B\u3063\u305F\u3002|\u6A5F\u68B0\u306E\u97F3\u3092\u805E\u304B\u306A\u3044\u3088\u3046\u306B\u3001\u8033\u306B\u30BF\u30AA\u30EB\u3092\u62BC\u3057\u5F53\u3066\u305F\u3002")],[Zi("\u7121\u7DDA\u3000\u9AD8\u702C>\u660E\u65E5\u306E\u9000\u52E4\u306B\u5099\u3048\u3066\u3001\u8A18\u9332\u306E\u6574\u7406\u3092\u304A\u9858\u3044\u3057\u307E\u3059\u3002\u672C\u65E5\u306F\u706F\u53F0\u306E\u70B9\u706F\u5F8C\u306B\u64AE\u5F71\u3092\u3002|\u8FCE\u3048\u306F\u4F55\u6642\u3067\u3059\u304B\uFF1F|\u7121\u7DDA\u3000\u9AD8\u702C>\u6700\u5F8C\u306E\u4E00\u679A\u3092\u53D7\u3051\u53D6\u308A\u6B21\u7B2C\u3001\u3053\u3061\u3089\u304B\u3089\u2026\u2026\u30B6\u30C3\u2026\u2026\u3054\u6848\u5185\u3092\u3002"),nt("album","\u53F0\u5E33\u3067\u4E94\u65E5\u5206\u306E\u5199\u771F\u3092\u6574\u7406","\u6C34\u5E73\u7DDA\u3092\u5408\u308F\u305B\u3066\u91CD\u306D\u308B\u3002\u3069\u306E\u5199\u771F\u3067\u3082\u3001\u5F71\u306E\u4E2D\u5FC3\u306F\u540C\u3058\u3060\u3002|\u30AB\u30E1\u30E9\u304C\u5411\u3044\u3066\u3044\u308B\u306E\u306F\u3001\u6D77\u5E95\u306E\u4E00\u70B9\u3060\u3002","sort"),nt("pack","\u30D9\u30C3\u30C9\u8107\u306E\u9784\u306B\u8377\u7269\u3092\u307E\u3068\u3081\u308B","\u7740\u66FF\u3048\u3002\u5145\u96FB\u5668\u3002\u8CA1\u5E03\u3002\u5E30\u308A\u306E\u5207\u7B26\u3002|\u4F50\u4F2F\u3055\u3093\u306E\u9784\u3068\u3001\u540C\u3058\u8A70\u3081\u65B9\u3060\u3002"),nt("pier","\u685F\u6A4B\u3067\u8FCE\u3048\u306E\u6642\u523B\u8868\u3092\u78BA\u8A8D","\u904B\u822A\u8868>\u51EA\u5F85\u3061\u822A\u8DEF\u3000\u5FA9\u8DEF\u904B\u4F11\u3000\u6B21\u56DE\u5165\u6E2F\u672A\u5B9A|\u7D19\u306E\u88CF\u306F\u771F\u3063\u767D\u3060\u3063\u305F\u3002\u96FB\u8A71\u3082\u901A\u3058\u306A\u3044\u3002"),nt("motor","\u767A\u96FB\u6A5F\u306E\u5730\u4E0B\u9001\u96FB\u3092\u78BA\u8A8D\u3059\u308B","\u9001\u96FB\u91CF\u304C\u30BC\u30ED\u3060\u3002\u306A\u306E\u306B\u3001\u5730\u9762\u304C\u9CF4\u3063\u3066\u3044\u308B\u3002|\u2026\u2026\u9055\u3046\u3002\u91DD\u304C\u9006\u306B\u632F\u308A\u5207\u308C\u3066\u3044\u308B\u3002\u4E0B\u304B\u3089\u3001\u96FB\u6C17\u304C\u6765\u3066\u3044\u308B\u3002"),Zi("\u5FDC\u7B54\u3057\u3066\u304F\u3060\u3055\u3044\u3002\u685F\u6A4B\u306B\u904B\u4F11\u3063\u3066\u2026\u2026\u3002|\u7121\u7DDA\u3000\u9AD8\u702C>\u2026\u2026\u70B9\u706F\u3001\u78BA\u8A8D\u3002\u305D\u3061\u3089\u304B\u3089\u2026\u2026\u4F55\u5217\u3001\u898B\u3048\u2026\u2026\u307E\u3059\u304B\u3002|\u4F55\u306E\u8A71\u3067\u3059\u304B\uFF1F|\u7121\u7DDA\u3000\u9AD8\u702C>\u5317\u2026\u2026\u6C34\u5E73\u7DDA\u2026\u2026\u7D76\u5BFE\u306B\u3001\u5149\u306E\u4E2D\u2026\u2026\u30B6\u30B6\u30C3\u2026\u2026\u3002","\u7121\u7DDA\u306E\u5468\u6CE2\u6570\u3092\u5408\u308F\u305B\u308B"),Ks("\u6D77\u306E\u4E0B\u304B\u3089\u3001\u3053\u3063\u3061\u3092\u898B\u4E0A\u3052\u3066\u3044\u308B\u3002|\u4E00\u3064\u305A\u3064\u6D88\u3048\u3066\u3044\u304F\u3002\u7AEF\u304B\u3089\u9806\u756A\u306B\u3002\u5CF6\u306B\u5411\u304B\u3063\u3066\u3002"),nt("north","\u5317\u306E\u89B3\u6E2C\u5668\u304B\u3089\u6700\u5F8C\u306E\u8A18\u9332\u3092\u56DE\u53CE","\u89B3\u6E2C\u5668 \uFF23>\u925B\u76F4\u5909\u4F4D\u3000\u8A08\u6E2C\u9650\u754C\u3002\u6392\u51FA\u958B\u59CB\u307E\u3067 06:00:00|\u91D1\u5C5E\u306E\u811A\u304C\u3001\u71B1\u304F\u3066\u89E6\u308C\u306A\u3044\u3002\u5730\u9762\u306E\u5965\u3067\u8B66\u7B1B\u304C\u9CF4\u3063\u3066\u3044\u308B\u3002"),Ys("\u9AD8\u702C\u3055\u3093\u3002\u304A\u9858\u3044\u3067\u3059\u3001\u4ECA\u3059\u3050\u8FCE\u3048\u3092\u3002|\u7121\u7DDA\u3000\u9AD8\u702C>\u2026\u2026\u671D\u2026\u2026\u5916\u3078\u3002\u8DB3\u5143\u2026\u2026\u3054\u6CE8\u610F\u2026\u2026\u3002|\u7121\u7DDA>\u30B6\u30C3\u2026\u2026\u30B6\u30C3\u2026\u2026\u3002|\u3082\u3046\u8AB0\u3082\u51FA\u306A\u3044\u3002\u660E\u65E5\u3001\u3042\u306E\u624B\u5E33\u306E\u6700\u5F8C\u306E\u30DA\u30FC\u30B8\u306B\u306A\u308B\u3002"),Xr("\u9784\u3092\u62B1\u3044\u3066\u6A2A\u306B\u306A\u3063\u305F\u3002|\u591C\u660E\u3051\u524D\u3002\u5CF6\u3054\u3068\u5927\u304D\u304F\u50BE\u304F\u5922\u3092\u898B\u305F\u3002|\u5922\u306E\u4E2D\u3067\u3001\u8AB0\u304B\u304C\u5E95\u306E\u6813\u3092\u629C\u3044\u305F\u3002")],[nt("window","\u7A93\u304B\u3089\u5916\u3092\u78BA\u304B\u3081\u308B","\u2026\u2026\u6CE2\u306E\u97F3\u304C\u3057\u306A\u3044\u3002|\u6D77\u304C\u3001\u306A\u3044\u3002"),Zi("\u7121\u7DDA\u3000\u9AD8\u702C>\u304A\u306F\u3088\u3046\u3054\u3056\u3044\u307E\u3059\u3002\u6700\u5F8C\u306E\u64AE\u5F71\u3092\u304A\u9858\u3044\u3057\u307E\u3059\u3002|\u6D77\u304C\u306A\u3044\u3093\u3067\u3059\u3088\u3002\u4F55\u3092\u64AE\u308C\u3070\u3044\u3044\u3093\u3067\u3059\u304B\u3002|\u7121\u7DDA\u3000\u9AD8\u702C>\u3044\u3064\u3082\u3068\u540C\u3058\u5834\u6240\u3092\u3002\u30EC\u30F3\u30BA\u306E\u4E2D\u5FC3\u306B\u3042\u308B\u3082\u306E\u3092\u3001\u3088\u304F\u899A\u3048\u3066\u304A\u3044\u3066\u304F\u3060\u3055\u3044\u3002"),Ks("\u56DB\u89D2\u3044\u3001\u91D1\u5C5E\u306E\u2026\u2026\u6249\u3060\u3002|\u4F50\u4F2F\u3055\u3093\u306E\u5199\u771F\u3068\u540C\u3058\u3002\u7E01\u306E\u767D\u3044\u5149\u304C\u3001\u3053\u3061\u3089\u304B\u3089\u3067\u3082\u898B\u3048\u308B\u3002"),Ys("\u7121\u7DDA\u3000\u9AD8\u702C>\u4E03\u679A\u3001\u78BA\u304B\u306B\u53D7\u9818\u3057\u307E\u3057\u305F\u3002\u6700\u5F8C\u306E\u696D\u52D9\u3067\u3059\u3002\u5317\u306E\u5CAC\u304B\u3089\u6D77\u5E95\u306B\u964D\u308A\u3066\u3001\u6249\u307E\u3067\u304A\u8D8A\u3057\u304F\u3060\u3055\u3044\u3002|\u50D5\u3082\u3001\u5BFE\u5FDC\u6E08\u307F\u306B\u3059\u308B\u3093\u3067\u3059\u304B\u3002|\u7121\u7DDA\u3000\u9AD8\u702C>\u2026\u2026\u76F4\u63A5\u304A\u8A71\u3057\u3057\u307E\u3057\u3087\u3046\u3002\u5411\u3053\u3046\u5074\u3067\u3001\u304A\u5F85\u3061\u3057\u3066\u3044\u307E\u3059\u3002"),nt("north","\u5317\u306E\u5CAC\u304B\u3089\u6D77\u5E95\u3078\u306E\u9053\u3092\u63A2\u3059","\u6FE1\u308C\u305F\u5CA9\u808C\u306B\u3001\u767D\u3044\u8A98\u5C0E\u706F\u304C\u7D9A\u3044\u3066\u3044\u308B\u3002|\u9060\u304F\u3067\u4F55\u304B\u304C\u9CF4\u3044\u305F\u3002\u3082\u3046\u6CF3\u3052\u308B\u5834\u6240\u306A\u3093\u3066\u3001\u3069\u3053\u306B\u3082\u306A\u3044\u306E\u306B\u3002"),nt("wreck","\u767D\u3044\u706F\u3092\u305F\u3069\u308A\u6C88\u6CA1\u8239\u3092\u8ABF\u3079\u308B","\u8239\u4F53\u306E\u540D\u524D\u304C\u8AAD\u3081\u308B\u3002\u521D\u65E5\u306B\u4E57\u3063\u3066\u304D\u305F\u8239\u3060\u3002|\u5857\u88C5\u306E\u4E0B\u304B\u3089\u9306\u304C\u6D6E\u304D\u51FA\u3066\u3044\u308B\u3002\u4F55\u5E74\u3082\u524D\u304B\u3089\u6C88\u3093\u3067\u3044\u305F\u307F\u305F\u3044\u306B\u3002"),nt("gate","\u5317\u306E\u6D77\u5E95\u306B\u3042\u308B\u6249\u3092\u958B\u304F","\u9375\u304C\u3001\u5185\u5074\u304B\u3089\u5916\u308C\u305F\u3002|\u51B7\u305F\u3044\u7A7A\u6C17\u304C\u8DB3\u5143\u3078\u6D41\u308C\u3066\u304F\u308B\u3002\u968E\u6BB5\u306E\u5965\u306B\u3001\u9752\u3044\u5149\u3002","enter"),nt("scan","\u968E\u6BB5\u3092\u4E0B\u308A\u3001\u5165\u57DF\u7AEF\u672B\u3092\u8ABF\u3079\u308B","\u5165\u57DF\u7AEF\u672B>\u5916\u90E8\u89B3\u6E2C\u54E1 008\u3000\u7167\u5408\u5B8C\u4E86\u3002\u547C\u5438\u74B0\u5883\u3092\u8ABF\u6574\u6E08\u307F\u3002|\u5165\u57DF\u7AEF\u672B>\u89B3\u6E2C\u5C64\u306E\u6C34\u91CF\u306F\u73FE\u5728 0 \uFF05\u3002\u5E30\u9084\u6642\u306E\u518D\u5145\u586B\u306B\u3054\u6CE8\u610F\u304F\u3060\u3055\u3044\u3002|\u6570\u5B57\u306E\u6A2A\u306B\u4E26\u3076\u6587\u5B57\u304C\u3001\u898B\u3066\u3044\u308B\u3046\u3061\u306B\u65E5\u672C\u8A9E\u306B\u5909\u308F\u3063\u3066\u3044\u304F\u3002"),nt("tank","\u5DE6\u306E\u53CE\u5BB9\u69FD\u3067\u751F\u4F53\u8A18\u9332\u3092\u8AAD\u3080","\u751F\u4F53\u8A18\u9332>\u6CBF\u5CB8\u7A2E\u3000\u9069\u5FDC\u8A66\u9A13 41\u3002\u9C13\u306B\u4EE3\u308F\u308B\u6FFE\u904E\u5668\u3092\u88C5\u7740\u3002\u5927\u6C17\u4E2D\u3067\u306E\u6D3B\u52D5\u6642\u9593\u3092\u5EF6\u9577\u3002|\u30AC\u30E9\u30B9\u306E\u5411\u3053\u3046\u306E\u89E6\u624B\u304C\u3001\u6307\u306E\u52D5\u304D\u306B\u5408\u308F\u305B\u3066\u4F38\u3073\u305F\u3002|\u751F\u4F53\u8A18\u9332>\u9678\u4E0A\u3067\u306E\u79FB\u52D5\u306B\u6210\u529F\u3002\u6B21\u6BB5\u968E\u306F\u5E02\u8857\u5730\u74B0\u5883\u3078\u306E\u9806\u5FDC\u3002"),nt("control","\u53F3\u5074\u306E\u6D77\u6D0B\u5236\u5FA1\u5353\u3092\u8ABF\u3079\u308B","\u5236\u5FA1\u5C65\u6B74>\u7B2C\uFF15\u65E5\u3000\u8868\u5C64\u306E\u56FA\u5B9A\u3002\u533A\u753B\u5358\u4F4D\u306E\u6607\u964D\u3002\u5916\u90E8\u753B\u50CF\u3068\u540C\u671F\u3002|\u5236\u5FA1\u5C65\u6B74>\u7B2C\uFF16\u65E5\u3000\u8A98\u5C0E\u683C\u5B50\u70B9\u706F\u3002\u7B2C\uFF17\u65E5\u3000\u5168\u6C34\u91CF\u3092\u4E0B\u5C64\u306B\u8EE2\u9001\u3002|\u3042\u306E\u5149\u306F\u3001\u6D77\u306E\u5E95\u306B\u8D70\u308B\u914D\u7BA1\u306E\u4F4D\u7F6E\u3060\u3063\u305F\u3002\u5CF6\u306E\u4E0B\u306B\u3001\u3082\u3046\u4E00\u3064\u6D77\u304C\u3042\u308B\u3002"),nt("whalelog","\u5DE8\u5927\u53CE\u5BB9\u533A\u753B\u306E\u89B3\u6E2C\u7A93\u3078\u9032\u3080","\u2026\u2026\u3044\u305F\u3002\u3042\u306E\u50B7\u3060\u3002|\u653E\u6D41\u8A18\u9332>\u642C\u9001\u4F53 01\u3002\u4E09\u65E5\u76EE\u3001\u5916\u6D0B\u3078\u4E00\u6642\u653E\u6D41\u3002\u8DF3\u8E8D\u5F8C\u306B\u56DE\u53CE\u3002\u89B3\u6E2C\u5854\u3068\u306E\u63A5\u89E6\u306A\u3057\u3002|\u653E\u6D41\u8A18\u9332>\u5916\u90E8\u5199\u771F\u306B\u3088\u308A\u59FF\u52E2\u3092\u88DC\u6B63\u3002\u80CC\u90E8\u64CD\u7E26\u5E2D\u306E\u53D6\u4ED8\u3092\u8A31\u53EF\u3002|\u64CD\u7E26\u5E2D\u2026\u2026\uFF1F\u3000\u8AB0\u3092\u4E57\u305B\u308B\u3064\u3082\u308A\u3060\u3002"),nt("office","\u901A\u4FE1\u5353\u3067\u97F3\u58F0\u8A18\u9332\u3092\u5FA9\u5143\u3059\u308B","\u901A\u4FE1\u8A18\u9332\u3000\u9AD8\u702C>\u3053\u3061\u3089\u5730\u4E0A\u9023\u7D61\u54E1\u3001\u9AD8\u702C\u3002\u4E03\u65E5\u5206\u306E\u5916\u90E8\u753B\u50CF\u3092\u8EE2\u9001\u3057\u307E\u3059\u3002\u89B3\u6E2C\u54E1\u306F\u3053\u308C\u304B\u3089\u4E0B\u3078\u3002|\u901A\u4FE1\u8A18\u9332\u3000\u9AD8\u702C>\u306F\u3044\u3001\u4EBA\u9593\u3067\u3059\u3002\u79C1\u3068\u540C\u3058\u3002\u2026\u2026\u3048\u3048\u3001\u6761\u4EF6\u306F\u79C1\u306E\u65B9\u304B\u3089\u8AAC\u660E\u3057\u3066\u3042\u308A\u307E\u3059\u3002|\u901A\u4FE1\u8A18\u9332\u3000\u9AD8\u702C>\u3044\u3048\u3002\u305D\u3053\u307E\u3067\u306F\u3001\u307E\u3060\u3002|\u5F8C\u308D\u3067\u3001\u4F55\u304B\u304C\u6C34\u304B\u3089\u9019\u3044\u51FA\u3057\u305F\u3002"),nt("mind","\u6700\u6DF1\u90E8\u306E\u5149\u306B\u8FD1\u3065\u304F","","contact")]],Vp=["\uFF1F\uFF1F\uFF1F>\u2026\u2026\u3002","\u2026\u2026\u3002","\uFF1F\uFF1F\uFF1F>\u805E\u3053\u3048\u308B\u304B\u3002","\u306F\u3044\u3002","\uFF1F\uFF1F\uFF1F>\u3088\u304B\u3063\u305F\u3002\u3053\u308C\u3001\u53E3\u304C\u3069\u3053\u304B\u5206\u304B\u308A\u3065\u3089\u3044\u307F\u305F\u3044\u3067\u306D\u3002\u305F\u3044\u3066\u3044\u7686\u3001\u305D\u3063\u3061\u306E\u52A0\u6E7F\u5668\u306B\u8FD4\u4E8B\u3059\u308B\u3093\u3060\u3002","\u6D77\u306E\u7BA1\u7406\u8005>\u6D77\u306E\u7BA1\u7406\u3092\u3057\u3066\u3044\u308B\u3002\u307E\u305A\u306F\u4E03\u65E5\u9593\u3001\u3054\u82E6\u52B4\u3060\u3063\u305F\u3002\u541B\u306E\u5199\u771F\u3001\u52A9\u304B\u3063\u305F\u3088\u3002","\u3042\u306E\u5B9F\u9A13\u306E\u305F\u3081\u306B\u3001\u50D5\u3092\uFF1F","\u6D77\u306E\u7BA1\u7406\u8005>\u4E0B\u304B\u3089\u3060\u3068\u6C34\u9762\u306E\u88CF\u3057\u304B\u898B\u3048\u306A\u3044\u3060\u308D\u3046\u3002\u9BE8\u304C\u3069\u308C\u3060\u3051\u51FA\u305F\u304B\u3001\u6D77\u304C\u304D\u3061\u3093\u3068\u6B62\u307E\u3063\u305F\u304B\u3002\u5916\u304B\u3089\u306E\u4E00\u679A\u304C\u8981\u308B\u3002","\u6D77\u306E\u7BA1\u7406\u8005>\u9AD8\u702C\u541B\u3082\u541B\u3068\u540C\u3058\u4EBA\u9593\u3060\u3002\u4E8B\u60C5\u3092\u8A71\u3057\u305F\u3089\u3001\u5730\u4E0A\u3067\u306E\u63A1\u7528\u3068\u9023\u7D61\u3092\u5F15\u304D\u53D7\u3051\u3066\u304F\u308C\u3066\u306D\u3002","\u4F55\u3092\u3059\u308B\u3064\u3082\u308A\u3067\u3059\u304B\u3002","\u6D77\u306E\u7BA1\u7406\u8005>\u541B\u304C\u4E8C\u65E5\u76EE\u306B\u62FE\u3063\u305F\u888B\u3002\u3042\u308C\u3092\u4ECA\u671D\u3001\u3046\u3061\u306E\u30A6\u30DF\u30AC\u30E1\u304C\u307E\u305F\u98DF\u3079\u304B\u3051\u305F\u3002\u4ECA\u6708\u3067\u4F55\u5EA6\u76EE\u3060\u3068\u601D\u3046\uFF1F","\u6D77\u306E\u7BA1\u7406\u8005>\u7A7A\u304D\u7F36\u306B\u982D\u304C\u306F\u307E\u3063\u305F\u30BF\u30B3\u3002\u7DB2\u304C\u53D6\u308C\u306A\u3044\u9BE8\u3002\u7247\u4ED8\u3051\u3066\u3082\u3001\u6B21\u306E\u6F6E\u3067\u307E\u305F\u6765\u308B\u3002\u4F55\u5341\u5E74\u3082\u3060\u3002","\u6D77\u306E\u7BA1\u7406\u8005>\u4E00\u5EA6\u3001\u5730\u4E0A\u306E\u9023\u4E2D\u306B\u3082\u75DB\u3044\u76EE\u3092\u898B\u3066\u3082\u3089\u3046\u3002\u3053\u3063\u3061\u304B\u3089\u51FA\u5411\u3044\u3066\u3001\u5168\u90E8\u3001\u6301\u3061\u4E3B\u306E\u7384\u95A2\u306B\u8FD4\u3059\u3002","\u3042\u306E\u5927\u304D\u3055\u306E\u30AF\u30B8\u30E9\u3067\uFF1F","\u6D77\u306E\u7BA1\u7406\u8005>\u5206\u5225\u306F\u3053\u3063\u3061\u3067\u6E08\u307E\u305B\u305F\u3002\u305D\u3053\u306F\u3061\u3083\u3093\u3068\u3059\u308B\u3002","\u6D77\u306E\u7BA1\u7406\u8005>\u554F\u984C\u304C\u4E00\u3064\u3042\u308B\u3002\u5730\u4E0A\u306E\u4EA4\u5DEE\u70B9\u3001\u53F3\u6298\u306E\u30BF\u30A4\u30DF\u30F3\u30B0\u304C\u3088\u304F\u5206\u304B\u3089\u306A\u3044\u3002","\u6D77\u306E\u7BA1\u7406\u8005>\u541B\u3001\u904B\u8EE2\u3067\u304D\u308B\uFF1F"],Hp=[["\u64CD\u7E26\u5E2D>\u642C\u9001\u4F53 01\u3001\u5730\u4E0A\u3078\u3002\u53F3\u6298\u3057\u307E\u3059\u3002","\u30A6\u30A4\u30F3\u30AB\u30FC\u3001\u3069\u3053\u3060\u3053\u308C\uFF01\uFF1F"],["\u6D77\u306E\u7BA1\u7406\u8005>\u96A3\u306E\u30A4\u30EB\u30AB\u306B\u3064\u3044\u3066\u3044\u3063\u3066\u3002\u5148\u9031\u5165\u3063\u305F\u4EBA\u3001\u3082\u3046\u9053\u3092\u899A\u3048\u3066\u308B\u304B\u3089\u3002"],["\u30A4\u30EB\u30AB\u306E\u64CD\u7E26\u58EB>\u3042\u3001\u4ECA\u9031\u306E\u4EBA\uFF1F\u3000\u3069\u3046\u3082\u3002\u4F50\u4F2F\u3067\u3059\u3002","\u4F50\u4F2F\u2026\u2026\u6E4A\uFF1F\u3000\u3042\u306E\u624B\u5E33\u306E\u2026\u2026","\u304A\u524D\u3001\u751F\u304D\u3066\u305F\u3093\u304B\u30FC\u3044\uFF01"],["\u4F50\u4F2F>\u3046\u3093\u3002\u624B\u5E33\u66F8\u3044\u3066\u305F\u3089\u3001\u5185\u5074\u304B\u3089\u30C9\u30A2\u958B\u3044\u3066\u3055\u3002\u8AAC\u660E\u805E\u3044\u3066\u3001\u305D\u306E\u5834\u3067\u5165\u793E\u3002","\u5E30\u308A\u306E\u5207\u7B26\u3082\u8CA1\u5E03\u3082\u7F6E\u3044\u305F\u307E\u307E\u3067\uFF01\uFF1F","\u4F50\u4F2F>\u3060\u3063\u3066\u7D66\u6599\u3001\u6841\u304C\u4E8C\u3064\u9055\u3046\u3093\u3060\u3088\u3002\u5B9F\u5BB6\u306E\u5C4B\u6839\u3069\u3053\u308D\u304B\u5546\u5E97\u8857\u3054\u3068\u76F4\u305B\u308B\u3088\u3002","\u2026\u2026\u308F\u304B\u308B\u3002"],["\u7121\u7DDA\u3000\u9AD8\u702C>\u304A\u4E8C\u4EBA\u3068\u3082\u3001\u4ECA\u65E5\u306E\u696D\u52D9\u3067\u3059\u3002\u5730\u4E0A\u306E\u5199\u771F\u3092\u4E00\u679A\u304A\u9858\u3044\u3057\u307E\u3059\u3002","\u4F50\u4F2F>\u3058\u3083\u3001\u7B11\u3063\u3066\u30FC\uFF01","\u305D\u3063\u3061\u304C\u64AE\u308B\u3093\u304B\u30FC\u3044\uFF01"]];var dn={gloves:"\u8ECD\u624B",sacks:"\u5206\u5225\u888B",brush:"\u30D6\u30E9\u30B7",cloth:"\u96D1\u5DFE",torch:"\u61D0\u4E2D\u96FB\u706F",tester:"\u30C6\u30B9\u30BF\u30FC",box:"\u5DE5\u5177\u7BB1",driver:"\u30C9\u30E9\u30A4\u30D0\u30FC",wrench:"\u30EC\u30F3\u30C1",fuse:"\u4E88\u5099\u30D2\u30E5\u30FC\u30BA",kit:"\u89B3\u6E2C\u5668 \xD73",cells:"\u4E88\u5099\u96FB\u6C60"},ni={homeRack:Object.keys(dn).slice(0,6),westRack:Object.keys(dn).slice(6)},Zs=i=>ni.homeRack.includes(i)?"homeRack":"westRack";var xi=["east","west","north"],Uc=["bottle","can","bag","glass","seal"],Wp=[];for(let i=1;i<=7;i++){let e=Wp[i]=[],t=(o,a,c="board",l="",h="",u="",f="",d=[])=>{let g=Jt[i][a],v={...g,key:o,i:a,pre:c?c.split(" "):[],need:l?l.split(" "):[],work:h,label:u||g.label,id:f||g.id,extra:d};return a<0&&Object.assign(v,{lines:[],fx:""}),e.push(v),v};i===7&&t("window",0,""),t("call",i===7?1:0,i===7?"window":"","","radio"),t("board",-1,"call","","","\u5BBF\u820E\u5165\u53E3\u306E\u63B2\u793A\u677F\u3067\u6307\u793A\u66F8\u3092\u53D6\u308B","board");let n=(o,a="board")=>t("photo",o,a),s=()=>t("lens",-1,"board","cloth brush","clean","\u706F\u53F0\u4E0A\u968E\u306E\u30EC\u30F3\u30BA\u3092\u4E21\u9762\u6E05\u6383","lens"),r=o=>t("report",o,e.map(a=>a.key).join(" "),"","radio");if(i===1&&(t("bedcheck",1),t("water",2),t("food",3),t("stock",4,"food"),t("manual",5),t("inspect",6,"board","tester","volts"),s(),n(7,"manual lens"),r(8)),i===2){for(let[o,a]of Uc.entries())t(a,o<3?o+1:-1,"board","gloves sacks","trash",["\u897F\u6D5C\u5357\u7AEF\u3000\u5BB9\u5668","\u897F\u6D5C\u4E2D\u592E\u3000\u7A7A\u304D\u7F36","\u5317\u897F\u306E\u5CA9\u5834\u3000\u888B","\u897F\u6D5C\u5357\u5BC4\u308A\u3000\u30AC\u30E9\u30B9\u74F6","\u897F\u6D5C\u5317\u5BC4\u308A\u3000\u6F02\u7740\u7269"][o],a);t("collect",4,Uc.join(" "),"sacks","tie","\u897F\u5009\u5EAB\u524D\u3067\u888B\u3092\u9589\u3058\u3066\u56DE\u53CE\u7BB1\u3078"),n(5),t("compare",6,"photo","","desk"),r(7)}if(i===3&&(t("tide",1),t("spares",4,"board","","","\u897F\u5009\u5EAB\u3067\u4E88\u5099\u54C1\u3092\u78BA\u4FDD\u3059\u308B","tool-fuse"),n(2,"tide"),t("repair",3,"photo spares","box driver fuse tester","repair","\u6771\u306E\u767A\u96FB\u6A5F\u3092\u4FEE\u7406\u30FB\u518D\u59CB\u52D5","motor",[5,6]).lines=Jt[i][5].lines.concat(Jt[i][6].lines),t("pier",7,"repair"),r(8)),i===4&&(s(),t("store",1,"board","gloves","store","\u897F\u5009\u5EAB\u306E\u8377\u3092\u52D5\u304B\u3057\u4E2D\u3092\u8ABF\u3079\u308B","crate",[2,3]).lines=[...Jt[i][1].lines,...Jt[i][2].lines,...Jt[i][3].lines],t("prints",4,"store"),t("ticket",5,"store"),n(6,"ticket prints lens"),r(7),t("knock",8,"report")),i===5&&(t("instruments",1,"board","","","\u897F\u5009\u5EAB\u3067\u89B3\u6E2C\u5668\u3092\u53D7\u3051\u53D6\u308B","tool-kit"),xi.forEach((o,a)=>t(o,a+2,"instruments","kit wrench cells","tripod",["\u6771\u5CB8 \uFF21\u3000\u65B9\u4F4D 090\xB0","\u897F\u5CB8 \uFF22\u3000\u65B9\u4F4D 270\xB0","\u5317\u5CAC \uFF23\u3000\u65B9\u4F4D 000\xB0"][a])),n(7,xi.join(" ")),r(8)),i===6&&(t("sort",1,"board","","desk"),t("pack",2),t("pier",3),t("supply",4,"board","tester","volts"),t("static",5,"sort pack pier supply","","radio"),n(6,"static"),t("retrieve",7,"photo","torch"),r(8)),i===7){n(2),r(3);let o="report";for(let a=4;a<Jt[7].length;a++){let c=Jt[7][a].id;t(c,a,o,c==="gate"?"torch":""),o=c}}else t("sleep",Jt[i].length-1,i===4?"knock":"report")}var Ji=i=>Wp[i.day],Hu=(i,e)=>Ji(i).find(t=>t.key===e),qe=(i,e)=>i.jobs[e]==="done",Fc=(i,e)=>!qe(i,e.key)&&e.pre.every(t=>qe(i,t)),qr=i=>Ji(i).filter(e=>Fc(i,e)),Wu=(i,e)=>e.need.filter(t=>!i.bag.includes(t)),Oc=i=>i.day===3&&qe(i,"photo")&&!qe(i,"repair");function Xu(i,e){return["call","board","window","sleep"].includes(e.key)?!1:i.day===3&&["repair","pier"].includes(e.key)?qe(i,"photo"):i.day===4&&["ticket","prints","knock"].includes(e.key)?e.key==="knock"?qe(i,"report"):qe(i,"store"):i.day===7&&e.i>=4?qe(i,"report")&&(e.i<=6||qe(i,"gate")&&e.i<=i.step):!0}function qu(i){let e=qr(i);return e.find(t=>t.key===i.pin)||e[0]||Ji(i).at(-1)}function da(i){for(let e of Ji(i))!i.jobs[e.key]&&(Fc(i,e)||qe(i,"board")&&Xu(i,e))&&(i.jobs[e.key]="accepted");i.step=Math.max(0,(qr(i)[0]||Ji(i).at(-1)).i),i.pin&&qe(i,i.pin)&&(i.pin=null)}function Xp(i,e){i.jobs[e.key]="done";for(let t of[e.i,...e.extra])t>=0&&!i.records.includes(i.day+"-"+t)&&i.records.push(i.day+"-"+t);e.key==="collect"&&_s(i,"sacks"),e.key==="repair"&&_s(i,"fuse"),i.day===5&&xi.every(t=>qe(i,t))&&(_s(i,"kit"),_s(i,"cells")),da(i)}function _s(i,e){i.bag=i.bag.filter(t=>t!==e),i.spent.includes(e)||i.spent.push(e)}var Js=i=>[...new Set(Ji(i).flatMap(e=>e.need))];function pa(i,e){return Object.assign(i,{version:2,day:e,step:0,pos:null,jobs:{},partial:{},pin:null,bag:[],spent:[],bike:{x:3.8,z:19.7,yaw:-Math.PI/2,ride:!1,loaded:!1},radio:i.radio||{power:!1,mhz:154,fine:2,trim:1}}),da(i),i}function Bc(i){let e=i.day,t=i.step,n=i.pos,s=pa({...i},e);s.pos=n;for(let r of Ji(s))r.i>=0&&Math.max(r.i,...r.extra)<t&&(s.jobs[r.key]="done");return qe(s,"call")&&(s.jobs.board="done",s.radio={power:!0,mhz:156,fine:8,trim:3},s.bag=Js(s),e===3&&(s.jobs.spares="done"),e===5&&(s.jobs.instruments="done"),e===2&&t>=4&&(s.jobs.glass="done",s.jobs.seal="done"),s.photos.length===e&&Hu(s,"lens")&&(s.jobs.lens="done"),e===4&&t>1&&t<4&&(s.partial.store={moved:!0,rope:t>=3}),e===3&&t>5&&(s.partial.repair={off:!0,bolts:[1,1,1,1],open:!0,found:!0,removed:!0,fitted:!0}),qe(s,"repair")&&_s(s,"fuse"),qe(s,"collect")&&_s(s,"sacks"),e===5&&xi.every(r=>qe(s,r))&&(_s(s,"cells"),_s(s,"kit"))),da(s),s}var zc="nagi.1",Yu=()=>pa({version:1,day:1,step:0,photos:[],records:[],pos:null,clear:!1},1),qp={master:65,music:54,env:65,se:64,mouse:45,fov:72,speed:50,bob:35,quality:1};function Yp(i){try{return JSON.parse(localStorage.getItem(i))}catch{return null}}var Gt={...qp},u1=Yp(zc+".cfg");for(let i in qp){let e=u1?.[i];Number.isInteger(e)&&e>=(i==="fov"?55:0)&&e<=(i==="quality"?2:100)&&(Gt[i]=e)}function ma(i){try{return i?localStorage.setItem(zc,JSON.stringify(i)):localStorage.setItem(zc+".cfg",JSON.stringify(Gt)),!0}catch{return!1}}function Ku(){let i=Yp(zc);if(![1,2].includes(i?.version)||!Jt[i.day]?.[i.step]||!Array.isArray(i.records)||!Array.isArray(i.photos)||i.version===2&&(!i.jobs||!i.partial||!i.bike||!i.radio||!Array.isArray(i.bag)||!Array.isArray(i.spent)))return null;let e=i.day-1+Number(i.version===1?i.step>Jt[i.day].findIndex(t=>t.fx==="photo"):qe(i,"photo"));return i.photos.length!==e||i.photos.some(t=>!t?.startsWith("data:image/jpeg"))?null:((!Array.isArray(i.pos)||i.pos.length!==6||!i.pos.every(Number.isFinite)||Math.hypot(i.pos[0],i.pos[1])>171||i.pos[5]!==-1)&&(i.pos=null),i.version===1?Bc(i):(da(i),i))}function Kp(i,e,t){let n=[270,360,450][t],s=Math.min(n/e,3*n/i);return[Math.max(1,Math.round(i*s)),Math.max(1,Math.round(e*s))]}function Zp(i){let e=new wn(1,1,{minFilter:Nt,magFilter:Nt,generateMipmaps:!1,samples:0,colorSpace:rn}),t=new wn(1,1,{depthBuffer:!1,minFilter:Nt,magFilter:Nt}),n=new kt({color:16777215,side:Un}),s=new Gi,r=new Wi(-1,1,1,-1,0,1),o=new kn({uniforms:{silhouette:{value:t.texture},pulse:{value:0},defocus:{value:0},source:{value:e.texture}},depthTest:!1,depthWrite:!1,vertexShader:"void main(){ gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`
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
      }`}),a=new Tn(new Zt(2,2),o);return a.frustumCulled=!1,s.add(a),i.info.autoReset=!1,{resize(c,l){e.width===c&&e.height===l||(e.setSize(c,l),t.setSize(c,l),i.setSize(c,l,!1))},defocus:o.uniforms.defocus,render(c,l,h){if(i.info.reset(),i.setRenderTarget(e),i.render(c,l),h&&(i.autoClear=!1,i.clearDepth(),i.render(h.scene,h.camera),i.autoClear=!0),o.uniforms.pulse.value=0,h?.highlight){let{scene:u,camera:f,highlight:d}=h,g=f.layers.mask,v=i.getClearColor(new Qe),p=i.getClearAlpha();d.traverse(m=>m.layers.enable(2)),f.layers.set(2),u.overrideMaterial=n,i.setClearColor(0,0),i.setRenderTarget(t),i.render(u,f),i.setClearColor(v,p),u.overrideMaterial=null,f.layers.mask=g,d.traverse(m=>m.layers.disable(2)),o.uniforms.pulse.value=.92+.12*Math.sin(h.elapsed*2.6)}i.setRenderTarget(null),i.render(s,r)}}}function Jp(i){let e=new Image;e.onload=()=>{let t=i.getContext("2d");t.imageSmoothingEnabled=!1,t.drawImage(e,0,0,i.width,i.height)},e.src="title.png"}var f1=new Map([["wood",[7819320,8543042,9003593,9003078,11765848,10253129,5847340,5456689]],["plaster",[11642250,8681825,6321781,14274218,9581610]],["metal",[2569783,4409418,3491923,4080710,4080704,4744539,1450797]],["stone",[4802121,3619644,5657684,7103321,5327942]],["cloth",[4279891,8275254,6846328]]]),$p=new Map;for(let[i,e]of f1)for(let t of e)$p.set(t,i);function jp(i){return $p.get(i)}function Qp(i,e,t,n){let s=347;function r(a){return s=Math.imul(16807,s)>>>0,Math.floor(s*a/4294967296)}function o(a,c,l,h,u){e.fillStyle="rgb("+u+","+u+","+u+")",e.fillRect(a,c,l,h)}if(o(0,0,t,n,243),i==="wood")for(let a=0;a<n;a+=16){o(0,a,t,16,225+r(28)),o(0,a,t,1,162),o(0,a+1,t,1,253);let c=8+r(t-16);for(let l=0;l<27;l++){let h=r(t),u=a+2+r(14);o(h,u,3+r(16),1,192+r(61))}for(let l=-2;l<=2;l++){let h=7-Math.abs(l)*3;o(c-h,a+8+l,h*2+1,1,197)}o(c-2,a+8,5,1,155)}else if(i==="metal"){for(let a=0;a<86;a++){let c=r(t),l=r(n);o(c,l,r(6)+1,1,212+r(38))}for(let a of[0,t-1])o(a,0,1,n,179),o(0,a,t,1,179);for(let a of[3,t-5])for(let c of[3,n-5])o(a,c,2,2,135),o(a,c,2,1,254)}else if(i==="cloth"){for(let a=0;a<n;a++)for(let c=a%2;c<t;c+=2)o(c,a,1,1,209);for(let a of[1,n-2])o(0,a,t,1,182)}else{let a=i==="stone";for(let c=0;c<(a?116:44);c++){let l=r(t),h=r(n),u=(a?168:200)+r(50);for(let f=0;f<4;f++)o(l,h,1+r(5),1+r(3),u),l+=r(5)-2,h+=r(4)-1}if(!a)for(let c=0;c<25;c++){let l=r(t),h=r(21);o(l,0,1+r(3),h,212+r(36)),o(l,n-r(11),1+r(5),11,192+r(32))}for(let c=0;c<230;c++)o(r(t),r(n),1,1,180+r(76))}}var $t=O,Kn=2*Math.PI,Zu=75871;function at(){return Zu=Math.imul(Zu,1664525)+1013904223>>>0,Zu/4294967296}function fe(i,e=0,t=0,n=0){let s=new Oi;return i.add(s),s.position.set(e,t,n),s}var Ju=new Map,$u=new Map;function kc(i,e){return $u.has(i)||$u.set(i,e()),$u.get(i)}var ju=new Map;function d1(i){if(!i)return null;if(ju.has(i))return ju.get(i);let e=Zn(64,64,(t,n,s)=>Qp(i,t,n,s));return ju.set(i,e),e}function p1(i){return typeof i=="object"?i:(Ju.has(i)||Ju.set(i,typeof i=="string"&&i[0]==="!"?new kt({color:i.slice(1)}):new Bs({color:i,map:d1(jp(i)),flatShading:!0,side:Un})),Ju.get(i))}function Rt(i,e,t,n,s,r,o=1,a=1,c=1){let l=new Tn(e,p1(t));return l.position.set(n,s,r),l.scale.set(o,a,c),l.castShadow=l.receiveShadow=!l.material.isMeshBasicMaterial&&!l.material.transparent,i.add(l),l}var k=(i,e,t,n,s,r,o,a)=>Rt(i,kc("box",()=>new fs),e,t,n,s,r,o,a),He=(i,e,t,n,s,r,o,a,c=1)=>Rt(i,kc("ball"+c,()=>new Os(1,Math.min(1,c))),e,t,n,s,r,o,a),le=(i,e,t,n,s,r,o,a=r,c=8)=>Rt(i,kc("c"+a/r+"n"+c,()=>new zo(a/r,1,1,c)),e,t,n,s,r,o,r);function We(i,e,t,n,s,r=5){let o=new $t(...t),a=new $t(...n),c=le(i,e,...o.clone().lerp(a,.5).toArray(),s,o.distanceTo(a),s,r);return c.quaternion.setFromUnitVectors(new $t(0,1,0),a.sub(o).normalize()),c}function Zn(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new Fo(n);return s.colorSpace=rn,s.magFilter=Nt,s.minFilter=Vl,s}function vt(i,e,t,n,s,r,o,a="#22373a",c="#ffeec6",l=0){let h=Zn(192,Math.round(192*o/r),(f,d,g)=>{f.fillStyle=a,f.fillRect(0,0,d,g),f.strokeStyle=c,f.lineWidth=1,f.strokeRect(2.5,2.5,d-5,g-5),f.fillStyle=c,f.textAlign="center",f.textBaseline="middle",f.font="bold "+Math.round(g*.58)+'px "Yu Gothic",sans-serif',f.fillText(e,d/2,g*.53,d*.9)}),u=Rt(i,kc("plane",()=>new Zt),new kt({map:h}),t,n,s,r,o,1);return u.rotation.y=l,u}function ys(i,e,t,n,s,r,o){let a=new ea(e,r,o,1.55);return a.position.set(t,n,s),i.add(a),a}var e0;function Jn(i,e,t,n,s,r){e0??=Zn(32,32,a=>{let c=a.createRadialGradient(16,16,1,16,16,16);c.addColorStop(0,"white"),c.addColorStop(.23,"#ffffff66"),c.addColorStop(1,"#ffffff00"),a.fillStyle=c,a.fillRect(0,0,32,32)});let o=new Lo(new Lr({map:e0,color:e,transparent:!0,blending:Vs,depthWrite:!1}));return o.position.set(t,n,s),o.scale.set(r,r,1),i.add(o),o}function ii(i){i.updateWorldMatrix(!0,!0);let e=i.matrixWorld.clone().invert(),t=new Map;i.traverse(n=>{if(!n.isMesh||n.material.transparent||n.isInstancedMesh)return;let s=n.geometry.id+"_"+n.material.id;t.has(s)||t.set(s,[]),t.get(s).push(n)});for(let n of t.values()){if(n.length<3)continue;let s=n[0],r=new Ns(s.geometry,s.material,n.length);r.castShadow=s.castShadow,r.receiveShadow=s.receiveShadow,n.forEach((o,a)=>{r.setMatrixAt(a,e.clone().multiply(o.matrixWorld)),o.removeFromParent()}),i.add(r)}}var t0=`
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
`,m1=`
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
}`,g1=`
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
}`;function n0(i){let e=new Lc({canvas:i,antialias:!1,powerPreference:"high-performance"}),t=Zp(e);e.shadowMap.type=jh,e.shadowMap.autoUpdate=!1;let n=new Gi,s=new bn(72,1,.055,1e3),r=new zs(13230067,8417382,1.6),o=new ks(16772557,2);n.add(r,o),Object.assign(o.shadow.camera,{left:-38,right:38,bottom:-38,top:38,near:.1,far:160}),o.castShadow=!0,o.shadow.mapSize.set(1024,1024),o.shadow.normalBias=.028,o.shadow.bias=-25e-5,n.fog=new Ro(9613756,.005);let a={};for(let M of["time","mode","sw","shadow","dark","photo"])a[M]={value:0};for(let M of["top","horizon","sun"])a[M]={value:new $t};function c(M,y){return new kn({uniforms:a,side:Un,vertexShader:t0+`
 void main(){world=(modelMatrix*vec4(position,1.)).xyz;`+(y?"world.y=wave(world.xz);":"")+`
 gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);}`,fragmentShader:t0+M})}let l=Rt(n,new Zo(750,20,12),c(m1,!1),0,0,0),h=new Zt(1300,1300,224,224);h.rotateX(-Math.PI/2);let u=h.attributes.position;for(let M=0;M<u.count;M++)for(let y of["X","Z"]){let E=u["get"+y](M)/650;u["set"+y](M,E*145+E**5*505)}let f=Rt(n,h,c(g1,!0),0,0,0);l.castShadow=f.castShadow=!1;function d(){t.resize(...Kp(innerWidth,innerHeight,Gt.quality)),s.aspect=innerWidth/innerHeight,s.updateProjectionMatrix(),e.shadowMap.enabled=Gt.quality>0,e.shadowMap.needsUpdate=!0}d(),window.addEventListener("resize",d);let g=[[4086644,15980207,16763280,1.64,2,.24],[2708856,12375251,16773069,1.75,2.12,.55],[3290712,15701097,16752481,.89,2.05,.11],[396572,3230563,8564198,.43,.63,.32],[2702150,11844525,15196874,1.2,1.02,.21],[1055526,2243398,8441564,.64,.31,.5],[2456519,16771796,16770479,2,2.3,.65]];function v(M,y){let[E,A,x,b,P,I]=g[M],D=y?1-Math.exp(-y*.7):1,G=(Y,C)=>Y.lerp(new $t().fromArray(new Qe(C).convertLinearToSRGB().toArray()),D);G(a.top.value,E),G(a.horizon.value,A),a.dark.value=Fn.lerp(a.dark.value,M===3?1:0,D),a.sun.value.lerp(new $t(.51,I,-1).normalize(),D).normalize(),o.position.copy(a.sun.value).multiplyScalar(85),o.color.lerp(new Qe(x),D),r.intensity=Fn.lerp(r.intensity,b,D),o.intensity=Fn.lerp(o.intensity,P,D),n.fog.color.lerp(new Qe(A),D),n.fog.density=M===5?.009:M===6?.003:.0049}let p=-1,m=-1;function _(M){(Math.abs(o.position.y-m)>.12||a.time.value-p>.65||a.shadow.value>0)&&(e.shadowMap.needsUpdate=!0,p=a.time.value,m=o.position.y),l.position.copy(s.position),t.render(n,s,M)}return{defocus:t.defocus,renderer:e,scene:n,cam:s,u:a,dome:l,ocean:f,light:o,hemi:r,resize:d,lighting:v,draw:_}}var et=Fn.clamp,pn=new Set;function Yr(){for(let i of["KeyW","KeyA","KeyS","KeyD"])pn.delete(i)}var Qu=-14,Vc=28;function Ot(i,e){let t=Math.hypot(i,e);if(t<32)return 6;let n=Math.atan2(i,e),s=53+2*Math.sin(n*5)+Math.sin(n*8);return t<s?6-(t-32)/(s-32)*6+.35*Math.sin(i*.5)*Math.sin(e*.4)*Math.sin((t-32)/(s-32)*Math.PI):-Math.min(13,(t-s)*.49)+Math.max(0,Math.min(1,(t-78)/10))*(.54*Math.sin(i*.18)+.35*Math.cos(e*.27))}function i0(i,e,t,n){return t?Math.max(0,Math.min(6,(e-42)*.4)):n?Vc:Math.abs(i)<2.25&&e>=47&&e<=68?Math.max(1.68,Ot(i,e)):Ot(i,e)}var Gc=class{constructor(e,t){this.cam=e,this.step=t,this.walk=0}spawn(e,t,n=0,s=0,r=0,o=-1){Object.assign(this,{x:e,z:t,yaw:n,pitch:s,top:r,stair:o}),this.walk=0,this.velocity=0,this.sprint=0,this.bob=0,this.y=null}save(){return[this.x,this.z,this.yaw,this.pitch,+this.top,this.stair]}look(e,t,n){let s=(55e-5+Gt.mouse*36e-6)*(n?.43:1);this.yaw-=e*s,this.pitch=et(this.pitch-t*s,-1.42,1.42),n&&(this.yaw=et(this.yaw,-.24,.24),this.pitch=et(this.pitch,-.5,.09))}free(e,t,n){if(this.top)return Math.hypot(e,t+18.78)>.51&&Math.hypot(e,t-Qu)<5.48&&Math.hypot(e,t-Qu)>2.15;if(n.lab){if(t>57.4||t<-76||Math.abs(e)>(t>40?3.35:15.4))return!1}else if(Math.hypot(e,t-Qu)<4.45||Math.hypot(e,t)>171||n.day!==7&&i0(e,t,!1,!1)<.42||Math.abs(e)<2.55&&t>50&&t<68.3&&Math.abs(this.x)>2.25&&t>53||Math.abs(this.x)<=2.25&&this.z>50&&(Math.abs(e)>2.25||t>68))return!1;return!n.walls.some(([s,r,o,a])=>e>s&&e<r&&t>o&&t<a)}update(e,t,n=0){let s=+pn.has("KeyW")-pn.has("KeyS"),r=+pn.has("KeyD")-pn.has("KeyA"),o=s||r,a=o&&(pn.has("ShiftLeft")||pn.has("ShiftRight"));this.sprint=Fn.damp(this.sprint,a?1:0,12,e);let c=1+.7*this.sprint;this.velocity=Fn.damp(this.velocity,o?1:0,15,e);let l=0;if(o){let h=e*(this.top?2.2:t.lab?2.55:2.85)*this.velocity*c,u=Math.max(1,Math.ceil(h/.125)),f=h/(u*Math.hypot(s,r)),d=(r*Math.cos(this.yaw)-s*Math.sin(this.yaw))*f,g=(-s*Math.cos(this.yaw)-r*Math.sin(this.yaw))*f,{x:v,z:p}=this;for(let m=0;m<u;m++)this.free(this.x+d,this.z,t)&&(this.x+=d),this.free(this.x,this.z+g,t)&&(this.z+=g);l=Math.hypot(this.x-v,this.z-p)}if(this.bob=Fn.damp(this.bob,l>1e-5?this.velocity*(1+.15*this.sprint):0,20,e),l>0){let h=this.walk;this.walk+=l*4.6/(1+.16*this.sprint),Math.floor(h/Math.PI)!==Math.floor(this.walk/Math.PI)&&this.step(this.top||t.lab?"metal":this.z>47&&Math.abs(this.x)<2.4||Math.abs(this.x)<8&&Math.abs(this.z-12)<5?"wood":"sand")}this.view(t,n,e)}view(e,t=0,n=.1){let s=i0(this.x,this.z,e.lab,this.top);this.y=this.y==null?s:Fn.damp(this.y,s,22,n);let r=Gt.bob/100;this.cam.position.set(this.x,this.y+1.66+r*(Math.sin(this.walk)*.062*this.bob+t*Math.sin(performance.now()*.071)),this.z),this.cam.rotation.set(this.pitch,this.yaw,t*r*.25*Math.cos(performance.now()*.04),"YXZ")}interact(e,t){let n=this.cam.getWorldDirection(new O),s=this.cam.position,r=null,o=-1;for(let a of e.targets){if(a.show&&!a.show())continue;let c=a.v.clone().sub(s),l=c.length(),h=n.dot(c.normalize());if(l>a.range||h<.66||l*Math.sqrt(Math.max(0,1-h*h))>a.size+.045*l||e.barriers.some(([f,d,g,v])=>{for(let p=.16;p<l-.38;p+=.12){let m=s.x+c.x*p,_=s.z+c.z*p;if(m>f&&m<d&&_>g&&_<v)return!0}return!1}))continue;let u=h-l*.008+(a.id===t?.075:0);u>o&&(o=u,r=a)}return r}};var nn=7819320,ft=2569783,On=14274218,vs=9581610,Ms="!#ffda88";function s0(i){let e=fe(i),t=fe(e),n=fe(e),s=fe(e),r=fe(t),o=[],a=[],c=[],l=(T,F,z,q,J=!1)=>{a.push([T-z/2-.29,T+z/2+.29,F-q/2-.29,F+q/2+.29]),J&&c.push([T-z/2,T+z/2,F-q/2,F+q/2])},h=(T,F,z,q,J="\u8ABF\u3079\u308B",ce=.59,Ne=3.25,Ue)=>o.push({id:T,v:new $t(F,z,q),label:J,size:ce,range:Ne,show:Ue}),u={},f=[],d=(T,F,z,q,J)=>{l(F,z,q,J),f.push([T,a.at(-1)])};function g(T,F,z,q){return u[T]=fe(n,F,z,q)}let v=new Zt(430,430,336,336);v.rotateX(-Math.PI*.5);let p=v.attributes.position,m=[];for(let T=0;T<p.count;T++){let F=p.getX(T)+at()*.62,z=p.getZ(T)+at()*.62,q=Ot(F,z);p.setXYZ(T,F,q-.075,z);let J=Math.abs(F)<1.65&&z>=-14||Math.abs(z+1)<1.48&&Math.abs(F)<24||Math.abs(F-11)<1.38&&z>-2&&z<20||Math.abs(z-20)<1.46&&F>=0&&F<11,ce=new Qe(q<-.2?7956819:q<2?12033138:J?10192998:6448707).multiplyScalar(.69+at()*.4);m.push(ce.r,ce.g,ce.b)}v.setAttribute("color",new bt(m,3)),v.computeVertexNormals();let _=Zn(64,64,T=>{T.fillStyle="#f9f9f9",T.fillRect(0,0,64,64);for(let F=0;F<34e3;F++){let z=at(),q=Math.floor(at()*64),J=Math.floor(at()*64);F>=1350||(T.fillStyle=["#a4a4a4","#cbcbcb","#e3e3e3","#f4f4f4"][Math.floor(z*4)],T.fillRect(q,J,1+F%3,1),F%13===0&&T.fillRect(q+1,J+1,2,1))}});_.wrapS=_.wrapT=Tr,_.repeat.set(69,69);let M=Rt(t,v,new Bs({flatShading:!0,vertexColors:!0,map:_}),0,0,0);M.castShadow=!1;let y=v.index.array,E=new Uint32Array(y.length),A=0,x=y.length;for(let T=0;T<y.length;T+=3){let F=y[T],z=y[T+1],q=y[T+2],J=Math.max(p.getY(F),p.getY(z),p.getY(q))<-3,ce=J?x-=3:A;E[ce]=F,E[ce+1]=z,E[ce+2]=q,J||(A+=3)}y.set(E),M.onBeforeRender=()=>v.setDrawRange(0,s.visible?y.length:A),le(t,8418912,0,-16,0,615,3);for(let T=0;T<850;T++){let F=at()*Kn,z=32+at()*29,q=z*Math.sin(F),J=z*Math.cos(F),ce=Ot(q,J),Ne=.23+at()**4*4;if(Math.abs(q)<5||Math.abs(J)<5||q<-25&&z>43&&z<53||Math.abs(J+42)<4)continue;ce>0&&Ne>.66&&l(q,J,Ne*1.43,Ne*1.4),He(r,[4802121,3619644,5657684,7103321][T%4],q,ce-Ne*.15,J,Ne,Ne*(.55+at()),Ne*.85,0).rotation.set(at(),F,at()*.35)}for(let T=0;T<1800;T++){let F=at()*86-43,z=at()*86-43,q=Ot(F,z);if(!(q<2||Math.abs(F)<2||Math.abs(z+1)<2||Math.abs(F)<9&&Math.abs(z-12)<6||Math.abs(F)<5&&z<0||Math.abs(Math.abs(F)-20)<6&&Math.abs(z+5)<6))for(let J=0;J<3;J++)le(r,[9405257,4738345,10655578][J],F+J*.09,q+.12,z,.075,.24+at()*.46,0,3).rotation.z=at()-.5}for(let T=0;T<700;T++){let F=at()*Kn,z=62+at()*136,q=z*Math.cos(F),J=z*Math.sin(F),ce=Ot(q,J);if(!(Math.abs(q)<9&&J<0))if(T%4===0)for(let Ne=0;Ne<4;Ne++)He(s,3751206,q+.15*Ne,ce+.45,J,.2,.5+at(),.06,0).rotation.z=at()-.5;else{let Ne=at()**4*6+.22;He(s,5327942,q,ce,J,Ne,Ne*.8,Ne,0),Ne>1&&l(q,J,Ne*1.55,Ne*1.55)}}for(let T=0;T<43;T++)k(r,T%3?nn:9003078,0,1.55,47+T*.5,4.6,.25,.477);for(let T=0;T<6;T++)for(let F of[-2.3,2.3])le(r,nn,F,-1,48+T*3.8,.18,7),le(r,ft,F,2.28,48+T*3.8,.197,.13);for(let T of[-1.8,1.8])le(r,ft,T,3,65,.068,3),le(r,Ms,T,4.5,65,.19,.4),Jn(t,16759143,T,4.5,65,2);h("pier",1.8,3.8,65,"\u70B9\u691C\u3059\u308B",.94);let b=(T,F,z,q,J=1)=>{k(T,nn,F,z,q,J,J,J);for(let ce of[-1,1])k(T,11765848,F+ce*.39*J,z,q,J*.11,J*1.05,J*1.04),k(T,10253129,F,z+ce*J*.41,q,1.03*J,.1*J,1.06*J);k(T,12888955,F,z,q+.54*J,.55*J,.25*J,.01)};d("food",-1,56,1,1),b(g("food",-1,2.21,56),0,0,0),h("food",-1,2.25,56,"\u6301\u3061\u4E0A\u3052\u308B");function P(T,F,z,q,J,ce){let Ne=fe(r,T,6,F);function Ue(De,Xe,re,me,ge,Le,Se=ce,rt=!0){k(Ne,Se,De,Xe,re,me,ge,Le),rt&&l(T+De,F+re,me,Le,!0)}for(let De=0;De<q*2;De++)k(Ne,De%2?8543042:9003593,0,.002,De*.5-q/2+.25,z,.044,.488);for(let De of[-1,1]){Ue(De*z/2,.52,0,.22,1.05,q),Ue(De*z/2,2.98,0,.22,.84,q,ce,!1);for(let Xe of[-1,1])Ue(De*z/2,1.82,Xe*(q/4+.79),.22,1.54,q/2-1.58,ce,!1);Ue(De*z/2,1.82,0,.22,1.54,.075,ft,!1);for(let Xe of[1,2.57])Ue(De*z/2,Xe,0,.36,.1,3.4,nn,!1);Ue(De*(z/4+.58),1.7,q/2,z/2-1.16,3.4,.23);for(let Xe of[-1,1])k(Ne,nn,De*z/2,1.7,Xe*q/2,.38,3.5,.38);k(Ne,nn,De*1.15,1.5,q/2,.2,3,.43),k(Ne,4080704,De*z/4,3.9,0,z*.55,.17,q+1).rotation.z=-De*Math.atan(2/z);for(let Xe=0;Xe<8;Xe++)k(Ne,5456689,De*(z/4+.59),.22+Xe*.4,q/2+.13,z/2-1.19,.022,.025)}Ue(0,1.7,-q/2,z,3.4,.23),k(Ne,nn,0,3,q/2,2.5,.83,.36),vt(Ne,J,0,3.08,q/2+.19,2.15,.54),k(Ne,4405552,0,3.45,0,z,.18,q);for(let De=0;De<6;De++)for(let Xe of[-1,1])k(Ne,ce,0,3.5+De*.155,Xe*q/2,z*(1-De/6),.16,.14);k(Ne,ft,0,4.45,0,.22,.19,q+1);for(let De of[-1,1])k(Ne,nn,De*(z/2-.25),2.71,0,.15,.16,q);le(Ne,ft,0,3.16,0,.05,.5),le(Ne,1848886,0,2.91,0,.44,.25,.14),He(Ne,Ms,0,2.76,0,.14,.14,.14),ys(t,16758632,T,8.5,F,z>10?11:7,z*.83),Jn(t,16760430,T,8.75,F,1.15)}P(0,12,16,10,"\u89B3 \u6E2C \u5BBF \u820E",11642250),P(-20,-5,10,9,"\u897F \u5009 \u5EAB",8681825),P(20,-5,10,9,"\u767A \u96FB \u5BA4",6321781);for(let T of[-6,-3,3,6])k(r,nn,T,9.32,12,.25,.3,10);for(let[T,F]of[[0,17],[-20,-.5],[20,-.5]]){k(r,ft,T,9.61,F+.5,4.1,.14,1.45).rotation.x=.11;for(let z of[-1,1])k(r,nn,T+z*1.88,7.76,F+.94,.16,3.58,.16),We(r,nn,[T+z*1.88,8.86,F+.95],[T+z*1.32,9.51,F+.95],.08);k(r,ft,T+1.51,8.37,F+.25,.32,.62,.27),k(r,Ms,T+1.51,8.37,F+.32,.24,.38,.32),Jn(t,16760434,T+1.51,8.37,F+.52,1.47)}k(r,nn,-2.35,7.37,8.75,.2,2.8,3.5),l(-2.35,8.75,.2,3.5,!0),vt(r,"\u7121 \u7DDA \u5BA4",-4.9,8.69,7.13,1.85,.46);function I(T,F,z,q){k(r,nn,T,6.87,F,z,.14,q),l(T,F,z,q);for(let J of[-1,1])for(let ce of[-1,1])k(r,ft,T+J*(z/2-.12),6.41,F+ce*(q/2-.1),.1,.84,.1)}I(-5,8.17,4.6,1.45),k(r,ft,-5,7.32,8.2,1.6,.78,.9);for(let T=0;T<8;T++)k(r,527114,-5.48,7.08+T*.064,8.66,.5,.035,.04);k(r,Ms,-4.68,7.5,8.67,.73,.21,.04);for(let T=0;T<4;T++)le(r,6910060,-4.97+T*.2,7.15,8.71,.076,.11).rotation.x=1.57;We(r,ft,[-5.62,7.6,8.2],[-5.93,8.55,8.2],.02),ys(t,16758888,-5,7.95,8.95,3,5),h("radio",-5,7.36,8.55,"\u7121\u7DDA\u3092\u4F7F\u3046",.85);for(let T=0;T<5;T++)k(r,T===4?7024421:On,-3.45,6.96+T*.042,8.48,.86,.04,.67).rotation.y=.14;vt(r,"\u89B3\u6E2C\u53F0\u5E33",-3.44,7.05,8.86,.82,.24),h("album",-3.46,7.1,8.55,"\u8A18\u9332\u3092\u898B\u308B");for(let T=0;T<3;T++)k(r,nn,-7.7,6.45+T*.5,14.73,.48,.075,2.6);for(let T=0;T<20;T++)le(r,[11822393,10065271,9190706][T%3],-7.64,6.62+Math.floor(T/7)*.5,13.66+T%7*.36,.134,.29);h("pantry",-7.62,7.15,14.75,"\u68DA\u3092\u8ABF\u3079\u308B",1),k(r,9210228,-5.01,6.52,16.28,3.7,1.04,1.22),l(-5,16.28,3.7,1.22),k(r,ft,-5.4,7.05,16.24,1.38,.05,.82),le(r,ft,-5.4,7.32,16.59,.04,.54),k(r,ft,-5.4,7.56,16.38,.08,.09,.42);for(let T=0;T<4;T++)le(r,T%2?On:7878437,-4.4+T*.3,7.18,16.33,.1,.29);h("sink",-5.42,7.2,16.22,"\u86C7\u53E3\u3092\u8ABF\u3079\u308B",.91),k(r,nn,5.86,6.32,8.34,3.46,.58,1.76),l(5.86,8.34,3.46,1.76),k(r,On,5.86,6.7,8.34,3.42,.25,1.72),k(r,4279891,5.36,6.87,8.34,2.42,.22,1.77),He(r,On,7,6.91,8.3,.44,.18,.69);for(let T=0;T<4;T++)k(r,6846328,4.4+T*.12,6.99,8.34,.045,.025,1.78);h("bed",5.83,6.92,8.72,"\u30D9\u30C3\u30C9\u3092\u8ABF\u3079\u308B",1.25);function D(T,F,z){k(T,5847340,F,6.39,z,1.17,.78,.55);for(let q of[-1,1])k(T,11902313,F+.39*q,6.39,z,.08,.81,.58);k(T,ft,F,6.83,z,.36,.12,.1)}D(r,3.14,8.2),l(3.14,8.2,1.16,.56),h("pack",3.14,6.53,8.2,"\u9784\u3092\u8ABF\u3079\u308B"),h("window",7.94,7.8,12,"\u5916\u3092\u898B\u308B",1.35),I(5.13,15.57,3.2,1.35);for(let T=0;T<9;T++)k(r,[On,10574133,4678747][T%3],4+T*.18,7.25,15.72,.16,.6+at()*.18,.43);vt(r,"12\u3000\uFF0F\u3000\u51EA\u5F85\u3061",3.4,8.1,7.15,1.45,.52),k(r,8275254,1.56,6.046,12,4.55,.02,3.3);for(let T of[-1,1])k(r,13805685,1.56,6.062,12+T*1.48,4.45,.01,.04);let G=(T,F,z,q,J,ce=0)=>{vt(r,F,z,q,J,1.38,.58,"#c3ad83","#392e20",ce),h(T,z,q,J,"\u8AAD\u3080",.73)};G("route","\u65E7 \u822A \u8DEF \u56F3",-1.14,7.61,7.13),G("shifts","\u5F53 \u76F4 \u8868",1.12,7.61,7.13),G("water","\u98F2 \u7528 \u6C34",-23,7.98,-9.34),G("meter","\u9001 \u96FB \u53F0 \u5E33",22.4,7.45,-.64,Math.PI);for(let T=0;T<4;T++){k(r,12956815,-6+T*.68,7.85,16.855,.56,.75,.015).rotation.z=at()*.17;for(let F=0;F<6;F++)k(r,7956812,-6+T*.68,7.62+.091*F,16.839,at()*.28+.16,.012,.008)}let Y=(T,F)=>{k(r,nn,T,6.46,F,.67,.1,.67),k(r,nn,T,6.98,F+.31,.66,.37,.11);for(let z of[-1,1])for(let q of[-1,1])k(r,nn,T+z*.27,q>0?6.55:6.24,F+q*.28,.06,q>0?1.1:.48,.06);l(T,F,.62,.62)};Y(-6.57,9.56),Y(5.63,14.1),le(r,On,-6.24,7.1,8.55,.128,.31),Rt(r,new qn(.089,.025,4,8),On,-6.11,7.12,8.55);for(let T=0;T<5;T++)k(r,[12029274,On,6375987][T%3],6.19,7+T*.085,15.6,.7,.076,.67).rotation.y=at()*.27;k(r,nn,6.93,6.43,15.44,1.14,.82,1.08),l(6.93,15.44,1.14,1.08),le(r,ft,6.93,7.27,15.44,.04,.94),le(r,11233846,6.93,7.74,15.44,.42,.49,.24),Jn(t,16756058,6.93,7.52,15.44,1.46),I(-20,-8.45,7.8,1.42),d("crate",-20,-4,1.6,1.6),b(g("crate",-20,6.81,-4),0,0,0,1.6),h("crate",-20,6.9,-4,"\u6728\u7BB1\u3092\u8ABF\u3079\u308B",1.05);for(let T=0;T<6;T++)b(r,-24,6.7+T%2*1.36,-3-Math.floor(T/2)*1.55,1.33);l(-24,-4.5,1.4,4.7);for(let T=0;T<5;T++)Rt(g("rope"+T,-22,6.1+T*.112,-5.5),new qn(.53,.068,4,12),12225620,0,0,0).rotation.x=1.57;h("rope",-22,6.42,-5.5,"\u8ABF\u3079\u308B",.86),b(r,-21,7.4,-8.46,.88),h("case",-21,7.45,-8.16,"\u53E4\u3044\u7BB1\u3092\u8ABF\u3079\u308B");for(let T=0;T<5;T++)k(r,On,-19.6,6.97+T*.018,-8.06,.83,.017,.56).rotation.y=at();h("prints",-19.6,7.08,-8.09,"\u5199\u771F\u3092\u8ABF\u3079\u308B"),D(r,-16.1,-6.2),l(-16.1,-6.2,1.17,.55),vt(r,"\u5FA9\u8DEF\u3000\u4F50\u4F2F \u6E4A",-16.1,6.52,-5.912,.71,.28,"#edd9a4","#63261c"),h("ticket",-16.1,6.6,-6.2,"\u9784\u3092\u8ABF\u3079\u308B"),l(-17,1,1.38,1.38),le(r,4023902,-17,6.68,1,.72,1.36),le(r,ft,-17,7.38,1,.77,.11),h("bin",-17,7.22,1,"\u56DE\u53CE\u7BB1\u3092\u8ABF\u3079\u308B"),k(r,ft,19,6.52,-5.5,4.2,1,2.2),l(19,-5.5,4.2,2.2),le(r,4744539,19,7.68,-5.5,.81,3.72).rotation.z=1.57;for(let T=0;T<12;T++)le(r,ft,17.5+T*.2,7.68,-5.5,.85,.085).rotation.z=1.57;k(r,vs,19,7.4,-4.58,1.27,.82,.3),vt(r,"\u4E3B\u767A\u96FB\u6A5F",19,7.58,-4.42,1,.27),h("motor",19,7.36,-4.43,"\u767A\u96FB\u6A5F\u3092\u8ABF\u3079\u308B",1.33),k(r,ft,23,7.48,-7,1.32,2.95,.74),k(r,vs,23,7.48,-6.57,.26,.68,.35),h("switch",23,7.48,-6.6,"\u914D\u96FB\u76E4\u3092\u8ABF\u3079\u308B");for(let T=0;T<3;T++)le(r,ft,17+T*.54,7.66,-8.6,.18,3.32),le(r,vs,17+T*.54,7.2,-8.6,.21,.21);for(let[T,F,z]of[["bottle",-42,22],["can",-48,5],["bag",-42,-19]]){let q=Ot(F,z)+.16,J=g(T,F,q,z);T==="bag"?(He(J,On,0,0,0,.6,.21,.47,0),He(J,On,.47,.09,0,.23,.07,.19,0)):(le(J,T==="can"?vs:8899275,0,0,0,.17,.46).rotation.z=1.48,le(J,On,.25,.02,0,.14,.095).rotation.z=1.48),h(T,F,q,z,"\u62FE\u3046",.49,3.6)}for(let[T,F,z]of[["east",43,0],["west",-43,0],["north",0,-44]]){let q=Ot(F,z),J=g(T,F,q,z);le(r,ft,F,q+.94,z,.09,1.88),le(r,Ms,F,q+1.97,z,.13,.24);for(let ce=0;ce<6;ce++)le(r,vs,F,q+.33*ce,z,.099,.11);for(let ce=0;ce<3;ce++)We(J,ft,[Math.sin(ce*2.094)*.72,0,Math.cos(ce*2.094)*.72],[0,1.33,0],.038);k(J,15050311,0,1.43,0,.76,.43,.42),h(T,F,q+1.41,z,"\u6E2C\u5B9A\u70B9\u3092\u8ABF\u3079\u308B",.82)}for(let T of[-10,10])for(let F of[-24,2,21])if(le(r,nn,T,8.13,F,.093,4.33),k(r,ft,T,10.31,F,1.55,.12,.12),le(r,Ms,T,10.07,F,.21,.28),Jn(t,16758868,T,10,F,2),F<20)for(let z=0;z<8;z++){let q=J=>[T,10.42-Math.sin(J/8*Math.PI)*1.3,F+J/8*(F<0?26:19)];We(r,ft,q(z),q(z+1),.018)}let C=fe(t,0,0,-14),B=fe(C);for(let T=0;T<24;T++){let F=T*Kn/24,z=fe(B,Math.sin(F)*4,6,Math.cos(F)*4);z.rotation.y=F,T>1&&T<23&&k(z,On,0,1.55,0,1.11,3.1,.31);for(let q=0;q<6;q++){let J=T%6===0&&q%2===1;k(z,q===3?vs:On,0,4.675+q*3.15,0,1.11,J?1.2:3.16,.31)}k(z,ft,0,22.56,1.65,.055,1.13,.055),k(z,ft,0,23.12,1.65,1.51,.07,.07),k(z,ft,0,22.59,1.65,1.51,.038,.038)}le(B,ft,0,17,0,.47,22);for(let T=0;T<126;T++){let F=T*Kn/42,z=fe(B,0,6+T*22/126,0);z.rotation.y=F,k(z,4409418,0,-.1,2.82,.61,.17,2.22),k(z,11772026,-.23,.001,2.8,.05,.015,2.21),T%2===0&&le(z,ft,0,.49,1.78,.028,1),We(z,ft,[0,1,1.78],[.27,1.175,1.76],.038),T%14===6&&(k(z,Ms,0,1.76,3.79,.35,.54,.16),Jn(C,16761719,0,1.76,0,.1).position.set(Math.sin(F)*3.59,1.76+T*22/126+6,Math.cos(F)*3.59))}vt(B,"\u706F\u3000\u53F0",0,9.52,4.19,2.1,.58),h("up",0,7.55,-10,"\u87BA\u65CB\u968E\u6BB5\u3092\u4E0A\u308B",1.55,4);let K=new Nr;K.absarc(0,0,5.85,0,Kn,!1);let H=new Us;H.moveTo(-3.85,-3.92),H.lineTo(-3.85,.6),H.lineTo(.6,.6),H.lineTo(.6,-3.92),H.closePath(),K.holes.push(H),Rt(B,new Yo(K,{depth:.24,bevelEnabled:!1}),4080710,0,Vc-.24,0).rotation.x=-Math.PI/2;let ae=k(C,4080710,-1.625,Vc-.12,1.66,4.46,.24,4.53);le(B,On,0,29,0,1.99,2),le(B,Ms,0,31.22,0,1.45,2.46);for(let T=0;T<12;T++)le(B,ft,Math.sin(T*Kn/12)*1.76,31.25,Math.cos(T*Kn/12)*1.76,.07,2.7);le(B,ft,0,32.61,0,2.44,.26),le(B,vs,0,33.62,0,2.44,1.87,.15),le(B,ft,0,35,0,.067,2.1),k(ae,ft,.36,.66,.35,.45,.13,.36),vt(ae,"\u25BC\u3000\u968E\u6BB5",.36,.73,.35,.375,.14).rotation.x=-1.57,h("down",0,28.15,-10.7,"\u968E\u6BB5\u3092\u4E0B\u308A\u308B",1.38,3.9);for(let T=0;T<3;T++)We(B,ft,[Math.sin(T*2.094)*.6,28,-4.78+Math.cos(T*2.094)*.6],[0,29.36,-4.78],.05);k(B,ft,0,29.54,-4.78,.77,.49,.4),le(B,1054231,0,29.55,-5.1,.19,.42).rotation.x=1.57,h("camera",0,29.5,-18.78,"\u30AB\u30E1\u30E9\u3092\u8ABF\u3079\u308B",.72);let Z=fe(C,0,31,0),ne=le(Z,new kt({color:16767624,transparent:!0,opacity:.069,depthWrite:!1,blending:Vs}),0,0,-94,18,.01,1);ne.scale.y=188,ne.rotation.x=1.57,Jn(C,16764520,0,31,0,13);for(let T of[-.24,.24])le(B,12097905,T,29.76,-4.54,.072,.12).rotation.x=Math.PI*.5;k(B,1383712,0,29.54,-4.56,.3,.18,.1),k(B,8693423,0,29.54,-4.49,.21,.115,.02);for(let T=0;T<9;T++){let F=-54-T*9,z=T%2?2.8:-2.8,q=Ot(z,F);le(s,ft,z,q+1,F,.12,2),He(s,"!#c0fffd",z,q+2,F,.15,.25,.15),Jn(s,11403263,z,q+2,F,2)}let se=fe(s,9,-13,-96);se.rotation.z=-.26,se.rotation.y=.28;for(let T=0;T<8;T++)k(se,T>5?vs:4995376,0,T*.43,0,3+.43*T,.41,14+T*.59);k(se,12102795,0,4,-2,4,3,6),le(se,ft,0,6,0,.12,13);for(let T=0;T<4;T++)k(se,ft,-2.03,4.6,-4+T*1.3,.12,.9,1);vt(se,"\u306A\u304E\u4E38",0,2.85,9,3.8,1),l(9,-96,8,18),h("wreck",5,-11,-90,"\u8239\u4F53\u3092\u8ABF\u3079\u308B",2.7,5,()=>s.visible);let Ee=Ot(0,-134),Ge=[];k(s,396044,0,Ee+3,-134,10,8,.44);for(let T of[-1,1]){let F=fe(n,T*2.08,Ee+3,-133.36);Ge.push(F),k(F,ft,0,0,0,4.11,7,.38);for(let z=-2;z<3;z++)k(F,4609627,0,z*1.2,0,4.1,1.1,.46);k(F,"!#b9ffff",-T*1.85,0,.3,.07,6,.12)}for(let T of[-3,3])k(s,"!#9dfff6",T,Ee+2.6,-132.6,.11,5,.2);return l(0,-133.5,10,2),h("gate",0,Ee+2,-132,"\u6249\u3092\u8ABF\u3079\u308B",3.1,5,()=>s.visible),ii(r),ii(B),ii(s),{root:e,targets:o,walls:a,barriers:c,mounted:f,doors:Ge,hatch:ae,beam:Z,abyss:s,pieces:u,land:t,tower:C,props:n,lab:!1}}function r0(i,e,t,n=12){let s=[],r=[];t.forEach(([a,c,l,h],u)=>{for(let f=0;f<n;f++){let d=Kn*f/n;s.push(a,c+Math.cos(d)*l,Math.sin(d)*h);let g=u*n+f,v=u*n+(f+1)%n;u&&r.push(g-n,v-n,g,v-n,v,g)}});let o=new fn;return o.setAttribute("position",new bt(s,3)),o.setIndex(r),o.computeVertexNormals(),Rt(i,o,e,0,0,0)}function ga(i,e=!1){let t=fe(i),n=fe(t),s=fe(t,-59,1,0),r=e?5212065:2306881,o=e?14280679:8689305,a=e?"!#39ffff":1384747,c=[[-62,1,1,2],[-50,0,4,5],[-36,0,8,8],[-18,0,13.4,12],[3,0,16,14],[23,0,16,14],[38,1,14,13],[50,1,11,11],[59,0,8,8],[65,-1,4,4],[67,-2,.1,.1]];e&&c.splice(7,4,[47,2,9,9],[51,0,5,7],[55,-2,3,6],[72,-3,2,3],[74,-3,.3,.4]),r0(n,r,c),r0(n,o,c.map(([l,h,u,f])=>[l,h-u*.59,u*.48,f*.84]));for(let l of[-1,1]){let h=He(n,r,0,-8,l*19,23,2.3,5);h.rotation.y=l*.58,h.rotation.z=.23,He(s,r,-7,0,l*10,8,1.55,14).rotation.y=l*-.57,He(n,a,39,0,l*12.72,2.2,1.28,.66),He(n,e?"!#89fcff":527375,39,.06,l*13.21,1.32,.88,.54),He(n,"!#e9faff",39.45,.26,l*13.71,.19,.16,.11);for(let u=6;u<c.length-1;u++){let[f,d,g,v]=c[u],[p,m,_,M]=c[u+1];We(n,a,[f,d-g*.32,l*v*.965],[p,m-_*.32,l*M*.965],.32)}if(e){for(let u of[-25,-13,0,12,24,34]){let f=u<-14?11:u>30?14.8:16.27;le(n,2439248,u,0,0,f,.93,f,10).rotation.z=1.57,le(n,a,u+.52,0,0,f,.36,f,10).rotation.z=1.57}le(n,2110273,19,0,l*14,5,2).rotation.x=1.57,le(n,a,19,0,l*15.1,3,.5).rotation.x=1.57}else{for(let u=0;u<45;u++){let f=at()*47-14,d=at()*10-3;He(n,u%3?3360079:5465193,f,d,l*(13.94-d*d*.029-Math.max(0,-f)*.135),at()*1.8,.32,.17,0)}for(let u=0;u<3;u++)We(n,11974308,[15+u*2,7,l*12.6],[21+u*2,-2,l*14.2],.27)}}return le(n,r,-21,12,0,6,e?18:9,.24,6).rotation.z=.5,ii(n),{g:t,tail:s,move(l){s.rotation.z=Math.sin(l*2)*.33,s.rotation.x=Math.sin(l)*.14}}}function Hc(i,e,t,n,s,r=!1){let o=fe(i,e,t,n);o.scale.setScalar(s);let a=fe(o),c=[];He(a,r?1452084:4357004,0,1,0,2.2,2.35,1.94,2);for(let l=0;l<13;l++){let h=Kn*l/13,u=Math.sin(h),f=Math.cos(h);He(a,r?2705748:6532284,u*1.64,.57,f*1.45,.55,1.63,.56),He(a,"!#67dfdf",u*2.11,.35,f*1.95,.065,.64,.07);let d=fe(o,u*1.45,-.42,f*1.36);c.push(d);for(let g=0;g<7;g++){let v=p=>[u*p*p*.042,-p*.68,f*p*p*.042+Math.sin(p*.87)*.42];We(d,2441296,v(g),v(g+1),.31-g*.038),g%2===0&&He(d,"!#44c3c1",...v(g),.15,.16,.16)}}for(let l=-2;l<=2;l++){let h=l*.65,u=.53+Math.abs(l)*.32,f=2.05-l*l*.082,d=l?.236:.48;He(a,463897,h,u,f,d*1.32,d*1.43,d),He(a,"!#ffcf79",h,u,f+d*.65,d,d,.6*d),He(a,726038,h,u,f+d*1.19,.23*d,.85*d,.19*d)}return ii(a),c.forEach(ii),{g:o,move(l){o.position.y=t+Math.sin(l*.76)*s*.33,c.forEach((h,u)=>{h.rotation.z=.31*Math.sin(l+u),h.rotation.x=.23*Math.cos(u+l)})}}}function Wc(i,e,t,n,s){let r=fe(i,e,t,n),o=[];r.scale.setScalar(s),He(r,3163484,0,0,0,1.12,.46,1.68),He(r,10666942,0,-.21,0,1,.28,1.58);for(let a of[-1,1]){let c=fe(r,a*.69,0,0),l=new fn,h=[[0,.3,1.29],[1.56,.11,.7],[3.45,.42,-.69],[1.82,0,-.61],[0,-.08,-1.23],[.4,.24,0]];l.setAttribute("position",new bt(h.flatMap(([u,f,d])=>[u*a,f,d]),3)),l.setIndex([0,1,5,1,2,5,2,3,5,3,4,5]),l.computeVertexNormals(),Rt(c,l,5270151,0,0,0),He(r,1515564,a*.69,0,1.1,.21,.17,.26),He(r,"!#9effff",a*.7,0,1.31,.12,.065,.11),We(r,7771030,[a*.49,0,1],[a*.59,.18,2.03],.16);for(let u=0;u<5;u++)He(c,"!#64d7f9",a*(.41+u*.39),.282,.36-u*.096,.07,.042,.09);o.push(c)}return We(r,2504520,[0,.07,-1],[0,.02,-5.78],.055),{g:r,move(a){r.position.y=t+Math.sin(a+e)*s*.38,o.forEach((c,l)=>c.rotation.z=Math.sin(a*1.9+e)*(l?1:-1)*.42)}}}function ef(i,e){let t=fe(i,18,16.36,0);t.rotation.y=Math.PI/2;let n=e?15300903:3376276,s=e?13734760:15775882,r=2366490,o=2636874;le(t,o,0,0,0,2,.3),k(t,o,0,.55,-.22,.63,.86,.18),k(t,o,0,.45,0,.63,.15,.5),k(t,o,0,.79,.65,1.3,.27,.45);for(let l=0;l<7;l++)k(t,l%2?"!#f7aa24":"!#b5ffff",-.43+l*.14,.94,.6,.091,.025,.14);for(let l of[-1,1])We(t,o,[l*.74,0,-.5],[l*.74,1.2,-.5],.045),We(t,o,[l*.74,1.2,-.5],[l*.74,.9,.91],.045),We(t,2503234,[l*.14,.58,0],[l*.14,.62,.41],.114),We(t,2503234,[l*.14,.62,.41],[l*.14,.22,.47],.087),He(t,r,l*.14,.2,.52,.1,.08,.17),We(t,n,[l*.228,1.05,0],[l*.29,.82,.14],.087),We(t,n,[l*.29,.82,.14],[l*.234,1,.4],.076),He(t,s,l*.23,1,.43,.06,.079,.087),We(t,o,[l*.23,.78,.43],[l*.23,1.09,.43],.031);le(t,n,0,.84,0,.188,.59,.253,9).scale.z=.158;for(let l of[-1,1])We(t,16178864,[l*.1,.6,.123],[l*.16,1.12,.126],.028);le(t,s,0,1.15,0,.073,.17);let a=fe(t,0,1.318,0);He(a,s,0,0,0,.116,.157,.128,2),He(a,s,0,-.064,.049,.098,.09,.084),He(a,r,0,.064,-.024,.133,.125,.145),He(a,s,0,-.03,.13,.019,.033,.026);for(let l of[-1,1])He(a,s,l*.111,-.014,0,.026,.042,.023),He(a,r,l*.052,.001,.117,.019,.009,.009),k(a,r,l*.051,.027,.119,.058,.008,.012).rotation.z=l*.1,e&&He(a,3159610,l*.052,0,.122,.049,.031,.014);e&&(k(a,r,0,.006,.133,.09,.008,.008),le(a,2241874,0,.142,0,.146,.099,.112),He(a,1516597,0,.105,.105,.124,.013,.12));let c=He(a,7421490,0,-.084,.128,.038,.006,.009);return vt(t,e?"\u4F50 \u4F2F":"\u89B3 \u6E2C \u54E1",0,.89,.17,.18,.065,"#efe7cf","#111111"),l=>{a.rotation.y=(e?1:-1)*(.38+.22*Math.sin(l*2)),a.rotation.x=.09*Math.sin(l*3),c.scale.y=.009+.008*Math.sin(l*18)}}function o0(i){let e=fe(i),t=fe(e),n=[],s=[],r=[],o=1450797,a=3491923,c="!#90fcff",l="!#ffbb66",h=new kt({color:4250330,transparent:!0,opacity:.13,depthWrite:!1});for(let p=0;p<30;p++)k(t,a,0,(29-p)*.2,57-p*.5,7.4,.36,.52);for(let p of[-1,1]){k(t,o,p*3.85,5,49,.6,14,18),k(t,c,p*3.49,5.2,49,.1,.14,17).rotation.x=-.38,k(t,o,p*34,19,40,60,50,1),k(t,o,p*51,20,-18,2,56,120),k(t,a,p*16,0,-18,.32,1.9,118);for(let m=0;m<5;m++)le(t,a,p*(18+m*2),-1,-20,.79,120).rotation.x=1.57;for(let m=-74;m<40;m+=10){le(t,o,p*18,17,m,1.36,56,1.36,8),le(t,c,p*18,4,m,1.4,.3,1.4,8),k(t,a,p*18,35,m,35,2,2),k(t,c,p*9,33.9,m,12,.1,.32);for(let _=0;_<3;_++)le(t,a,p*(31+_*4),20,m,1.75,59),le(t,c,p*(31+_*4),7+_*2,m,1.8,.2)}}k(t,o,0,6,58,8,9,1),k(t,o,0,10,-79,110,95,1),k(t,o,0,46,-18,102,1,118);for(let p=0;p<30;p++){let m=40-p*4;for(let _=-3;_<=3;_++)k(t,_%2===0?a:o,_*4.6,-.32,m,4.56,.61,3.96);for(let _ of[-4,4])k(t,c,_,0,m,.07,.03,3.81)}ys(e,8191999,0,5,26,61,34),ys(e,7797503,0,6,-44,69,35);for(let p of[-1,1])for(let m of[23,5]){le(t,o,p*11,1,m,4.37,2),le(t,h,p*11,8,m,4,12,4,12);for(let _ of[2,14])le(t,c,p*11,_,m,4.2,.13),le(t,a,p*11,_+.26,m,4.3,.32);r.push((p*m>12||p*m<-12?Hc:Wc)(e,p*11,8,m,m>10?1.11:.92)),Jn(e,1625064,p*11,7,m,15),s.push([p*11-4.3,p*11+4.3,m-4.3,m+4.3])}k(t,h,-16,18,-36,.25,53,75);let u=ga(e);u.g.position.set(-32,18,-35),u.g.rotation.y=-Math.PI*.5,u.g.scale.setScalar(.63),ys(e,6802909,-18,18,-12,310,52);for(let p of[-1,1])for(let m of[-20,-38,-56])k(t,c,15.75*p,6,m,.13,13,.25),Jn(e,8186618,15.75*p,5,m,4);function f(p,m,_,M){k(t,a,_,.74,M,2.1,1.47,.88),k(t,o,_,1.63,M,2.45,.86,.46),vt(t,m,_,1.66,M+.237,2.32,.67,"#06282f","#88fff4"),s.push([_-1.35,_+1.35,M-.79,M+.79]),n.push({id:p,label:"\u7AEF\u672B\u3092\u8AAD\u3080",v:new $t(_,1.5,M+.34),range:4,size:1.42})}f("scan","01\u3000\u5165\u57DF\u7167\u5408",0,35),f("tank","02\u3000\u9069\u5FDC\u8A66\u9A13",-9,29),f("control","03\u3000\u6D77\u6D0B\u5236\u5FA1",9,11),f("whalelog","04\u3000\u653E\u6D41\u8A18\u9332",-13,-15),f("office","05\u3000\u901A\u4FE1\u8A18\u9332",5,-39);let d=Hc(e,0,10,-69,2.45,!0);for(let p=0;p<3;p++)Rt(t,new qn(9+p*2,.12,4,24),p===1?l:c,0,11,-76);Jn(e,16031325,0,12,-75,39);let g=ys(e,7460351,1,13,-57,0,38);n.push({id:"mind",v:new $t(0,3,-61),range:6,size:4,label:"\u547C\u3073\u304B\u3051\u308B"});let v=fe(e,0,-10,-59);for(let p=-11;p<=11;p++)for(let m=0;m<5;m++){let _=Math.floor(at()*8+6);for(let M=0;M<_;M++){let y=fe(v,p*.81,M*.22,-m*.49);y.rotation.y=at()*.35-.17,k(y,14930848,0,0,0,.76,.214,.41),k(y,16775402,0,0,0,.147,.224,.42),m===0&&M%2===0&&vt(y,"\xA5 10000",0,0,.214,.65,.183,"#e4d8ae","#594736")}}return ii(v),ii(t),{lab:!0,root:e,walls:s,targets:n,barriers:[],cash:v,spot:g,boss:d,update(p){r.forEach(m=>m.move(p)),d.move(p),u.move(p),u.g.position.y=17+Math.sin(p*.42)*2}}}function a0(i){let e=ga(i),t=fe(i),n=new Ns(new Os(1,0),new kt({color:13954282,transparent:!0,opacity:.62}),1150);t.add(n),n.frustumCulled=!1;let s=Array.from({length:n.count},()=>[at()*Kn,at(),at(),at()]),r=new on;function o(a,c){let l=et((a-2.7)/7.7,0,1);e.g.position.set((l-.5)*96,-31+78*Math.sin(Math.PI*l),-106),e.g.rotation.z=1.04-l*2,e.g.rotation.x=-.25,e.g.scale.setScalar(1.44),e.g.visible=a>2.55&&a<12.3,a>10.4&&(e.g.position.y-=(a-10.4)*53),e.move(a),c.u.sw.value=et((a-1.7)*.61,0,1)*et((5-a)*.62,0,1),c.u.shadow.value=Math.sin(l*Math.PI),t.visible=a>=3&&a<14,t.visible&&(s.forEach(([h,u,f,d],g)=>{let v=a-(g<490?3:8.9)-d*1.55,p=u*42+v*(4+11*u),m=v*(13+f*36)-11*v*v;r.position.set(Math.sin(h)*p*1.4+(g<490?-19:19),m,-105+Math.cos(h)*p*.66),r.scale.setScalar(v<0||m<0?.001:1.8*(1.22-d)),r.scale.y*=1.95,r.updateMatrix(),n.setMatrixAt(g,r.matrix)}),n.instanceMatrix.needsUpdate=!0)}return{run:o,hide(){t.visible=e.g.visible=!1}}}function l0(i){let e=fe(i),t=fe(e),n=fe(e);k(t,4937571,0,-1,0,990,2,900);for(let h=-15;h<=15;h++)for(let u=-7;u<=7;u++){let f=h*26,d=u*26;if(!u||!(h%6))continue;let g=6+at()**2*29,v=[12745815,10927556,15062972,7968683,15519137][Math.floor(at()*5)];k(t,v,f,g*.5,d,20,g,19),k(t,5464680,f,g+1,d,8,2,6);for(let p=3;p<g;p+=4)for(let m of[-1,1])k(t,3757161,f,p,d+9.55*m,17,1.7,.2)}for(let h=-50;h<51;h++)k(t,16777215,h*8,.04,0,4,.05,.52);ii(t);let s=ga(n),r=ga(n,!0);s.g.position.set(0,63,0),r.g.position.set(25,60,-66),r.g.scale.setScalar(.83);let o=ef(s.g,!1),a=ef(r.g,!0),c=[];for(let h=0;h<12;h++){let u=(h%2?Hc:Wc)(n,-42-at()*135,55+at()*47,at()*190-95,2+at()*2);h%2===0&&(u.g.rotation.y=Math.PI/2),c.push(u)}for(let h=0;h<5;h++){let u=Wc(n,55-h*30,41+h*3,37+h*10,2.3);u.g.rotation.y=Math.PI/2,c.push(u)}function l(h,u,f){n.position.x=-190+h*7%380,s.g.position.y=65+Math.sin(h)*1.6,r.g.position.y=61+Math.cos(h)*2,s.move(h),r.move(h+1),o(h),a(h),c.forEach(g=>g.move(h));let d=n.position.x;if(u===2||u===3){let g=u===2?r.g:s.g,v=g.scale.x,p=g.position.y+v*17.65;f.position.set(d+g.position.x+19.24*v,p+.19*v,g.position.z+.59*v),f.lookAt(d+g.position.x+18*v,p-.08*v,g.position.z)}else{let g=[[127,94,113,0,60,0],[87,85,-91,0,55,-45],[0],[0],[136,111,135,0,53,-19],[104,127,232,-38,55,-22]],[v,p,m,_,M,y]=g[u]||g[5];f.position.set(d+v,p+Math.sin(h*.35)*7,m+Math.sin(h*.25)*18),f.lookAt(d+_,M,y)}}return{root:e,update:l}}var bs={route:["\u65E7\u822A\u8DEF\u56F3>\u662D\u548C\u4E94\u5341\u4E00\u5E74\u3001\u5341\u6708\u6539\u8A02\u3002\u706F\u53F0\u3092\u4E2D\u5FC3\u306B\u3001\u8D64\u925B\u7B46\u3067\u4E09\u3064\u306E\u5186\u304C\u63CF\u304B\u308C\u3066\u3044\u308B\u3002\u5185\u5074\u304B\u3089\u4E94\u6D77\u91CC\u3001\u5341\u4E94\u6D77\u91CC\u3001\u4E09\u5341\u6D77\u91CC\u3002","\u65E7\u822A\u8DEF\u56F3>\u4F59\u767D\u306B\u5C0F\u3055\u306A\u5B57\u3067\u300C\u5341\u4E00\u6708\u4E09\u65E5\u3001\u6C7D\u7B1B\u3092\u805E\u304F\u3002\u6771\u5357\u6771\u3002\u8996\u754C\u826F\u597D\u3001\u8239\u5F71\u306A\u3057\u300D\u3002\u305D\u306E\u4E0B\u306B\u306F\u3001\u540C\u3058\u7B46\u8DE1\u3067\u3073\u3063\u3057\u308A\u3068\u65E5\u4ED8\u304C\u7D9A\u3044\u3066\u3044\u308B\u3002","\u65E7\u822A\u8DEF\u56F3>\u6700\u5F8C\u306E\u66F8\u304D\u8FBC\u307F\u306F\u3001\u5341\u4E8C\u6708\u4E8C\u5341\u4E8C\u65E5\u3002\u300C\u672C\u65E5\u3001\u6C7D\u7B1B\u306B\u5FDC\u7B54\u3002\u660E\u304B\u308A\u3092\u4E8C\u5EA6\u906E\u308B\u3002\u76F4\u4E0B\u3088\u308A\u540C\u3058\u9593\u9694\u3067\u4E8C\u5EA6\u3001\u5149\u304C\u8FD4\u3063\u305F\u300D\u3002","\u65E7\u822A\u8DEF\u56F3>\u6D88\u3057\u30B4\u30E0\u306E\u8DE1\u3092\u659C\u3081\u304B\u3089\u898B\u308B\u3002\u5186\u306E\u4E2D\u5FC3\u306B\u3042\u3063\u305F\u306E\u306F\u706F\u53F0\u306E\u8A18\u53F7\u3067\u306F\u306A\u3044\u3002\u6DF1\u3055\u3092\u793A\u3059\u6570\u5B57\u3060\u3002"],shifts:["\u5F53\u76F4\u8868>\u65E5\u66DC\u65E5\u304B\u3089\u571F\u66DC\u65E5\u307E\u3067\u3001\u4E03\u3064\u306E\u6B04\u3002\u3069\u306E\u9031\u306B\u3082\u4E00\u4EBA\u306E\u540D\u524D\u3057\u304B\u306A\u3044\u3002\u4E8C\u304B\u6708\u524D\u304B\u3089\u3001\u3059\u3079\u3066\u306E\u7F72\u540D\u304C\u540C\u3058\u4EBA\u306E\u4EE3\u7B46\u306B\u5909\u308F\u3063\u3066\u3044\u308B\u3002","\u5F53\u76F4\u8868>\u6B04\u5916\u306E\u7533\u3057\u9001\u308A\u3002\u4E00\u3001\u7121\u7DDA\u306E\u6642\u5831\u304C\u4E8C\u91CD\u306B\u805E\u3053\u3048\u308B\u5834\u5408\u3001\u5F8C\u304B\u3089\u805E\u3053\u3048\u305F\u65B9\u306B\u6642\u8A08\u3092\u5408\u308F\u305B\u308B\u3053\u3068\u3002","\u5F53\u76F4\u8868>\u4E8C\u3001\u5C31\u5BDD\u5F8C\u306B\u6765\u8A2A\u8005\u304C\u3042\u3063\u3066\u3082\u5FDC\u7B54\u3057\u306A\u3044\u3002\u591C\u9593\u306E\u9023\u7D61\u54E1\u306F\u3001\u6238\u53E3\u3092\u4F7F\u7528\u3057\u306A\u3044\u3002","\u5F53\u76F4\u8868>\u4E09\u3001\u4E03\u65E5\u76EE\u3092\u8FCE\u3048\u308B\u8005\u306B\u7FCC\u9031\u306E\u5F53\u76F4\u8005\u306E\u6C0F\u540D\u3092\u77E5\u3089\u305B\u306A\u3044\u3002\u7B46\u5727\u304C\u5F37\u3059\u304E\u3066\u3001\u7D19\u304C\u7834\u308C\u304B\u3051\u3066\u3044\u308B\u3002"],water:["\u98F2\u7528\u6C34\u306E\u899A\u66F8>\u8CAF\u6C34\u69FD\u306E\u6383\u9664\u306F\u6708\u306B\u4E8C\u5EA6\u3002\u53D6\u6C34\u5F01\u3092\u9589\u3058\u3066\u304B\u3089\u3001\u6D77\u5074\u306E\u6392\u6C34\u53E3\u3092\u78BA\u304B\u3081\u308B\u3053\u3068\u3002","\u98F2\u7528\u6C34\u306E\u899A\u66F8>\u4E8C\u6708\u516B\u65E5\u3002\u8CAF\u6C34\u69FD\u306B\u9B5A\u304C\u3044\u308B\u3002\u3053\u3053\u306F\u96E8\u6C34\u3057\u304B\u5165\u3089\u306A\u3044\u306F\u305A\u3002\u307E\u3060\u900F\u660E\u3067\u3001\u76EE\u3060\u3051\u304C\u5999\u306B\u9752\u3044\u3002","\u98F2\u7528\u6C34\u306E\u899A\u66F8>\u4E8C\u6708\u4E5D\u65E5\u3002\u7DB2\u3092\u6301\u3063\u3066\u898B\u306B\u884C\u304F\u3068\u4F55\u3082\u3044\u306A\u3044\u3002\u68AF\u5B50\u3092\u4E0B\u308A\u3066\u307F\u308B\u3002\u69FD\u306E\u5E95\u306B\u3001\u624B\u306E\u3072\u3089\u307B\u3069\u306E\u84CB\u3002\u8033\u3092\u5F53\u3066\u308B\u3068\u547C\u5438\u97F3\u304C\u3057\u305F\u3002","\u98F2\u7528\u6C34\u306E\u899A\u66F8>\u4E8C\u6708\u5341\u65E5\u3002\u6C34\u8CEA\u691C\u67FB\u3001\u7570\u5E38\u306A\u3057\u3002\u4E0B\u306E\u968E\u304B\u3089\u3001\u3082\u3046\u958B\u3051\u306A\u3044\u3067\u307B\u3057\u3044\u3068\u9023\u7D61\u304C\u3042\u3063\u305F\u3002"],meter:["\u9001\u96FB\u53F0\u5E33>\u5BBF\u820E\u3001\u706F\u53F0\u3001\u5009\u5EAB\u3002\u4E09\u672C\u306E\u6298\u308C\u7DDA\u306F\u3044\u3064\u3082\u540C\u3058\u6642\u523B\u306B\u4E0A\u4E0B\u3057\u3066\u3044\u308B\u3002\u56DB\u672C\u76EE\u3060\u3051\u76EE\u76DB\u308A\u304C\u9055\u3046\u3002\u5358\u4F4D\u306E\u524D\u306B\u3001\u624B\u66F8\u304D\u306E\uFF2D\u3002","\u9001\u96FB\u53F0\u5E33>\u62C5\u5F53\u8005\u6240\u898B\u3002\u5317\u5074\u306E\u56DE\u7DDA\u304B\u3089\u3001\u767A\u96FB\u6A5F\u306E\u6700\u5927\u51FA\u529B\u3092\u5927\u5E45\u306B\u4E0A\u56DE\u308B\u9006\u6F6E\u6D41\u3092\u78BA\u8A8D\u3002\u63A5\u7D9A\u5148\u3092\u78BA\u8A8D\u3059\u308B\u305F\u3081\u3001\u6577\u8A2D\u56F3\u3092\u8ACB\u6C42\u3057\u305F\u3002","\u9001\u96FB\u53F0\u5E33>\u56DE\u7B54\u66F8\u3002\u8A72\u5F53\u306E\u30B1\u30FC\u30D6\u30EB\u306F\u4E0A\u9678\u4EE5\u524D\u304B\u3089\u6577\u8A2D\u3055\u308C\u3066\u304A\u308A\u3001\u5F53\u65B9\u306B\u7BA1\u7406\u6A29\u306F\u3042\u308A\u307E\u305B\u3093\u3002\u5CF6\u5074\u3067\u5207\u308A\u96E2\u3057\u3001\u5148\u7AEF\u3092\u6D77\u306B\u623B\u3057\u3066\u304F\u3060\u3055\u3044\u3002","\u9001\u96FB\u53F0\u5E33>\u8FFD\u8A18\u3002\u6628\u591C\u5207\u65AD\u3057\u305F\u5148\u7AEF\u304C\u3001\u4ECA\u671D\u306B\u306F\u5143\u901A\u308A\u306B\u306A\u3063\u3066\u3044\u305F\u3002\u4F5C\u696D\u8005\u4E8C\u540D\u304C\u78BA\u8A8D\u3002\u63A5\u5408\u90E8\u306F\u898B\u5F53\u305F\u3089\u305A\u3002"]};var Ke=i=>document.getElementById(i);function Mt(i,e=!0){Ke(i).hidden=!e}var c0;function En(i,e=2900){Ke("toast").textContent=i,clearTimeout(c0),c0=setTimeout(()=>Ke("toast").textContent="",e)}var Xc,$s;function Yc(i){$s=[...i.querySelectorAll("button:enabled")];function e(t){Xc?.classList.remove("selected"),Xc=t,t?.classList.add("selected")}$s.forEach(t=>t.onmouseenter=()=>e(t)),e($s[0])}function h0(i){["KeyW","KeyS","ArrowUp","ArrowDown"].includes(i)?$s[($s.indexOf(Xc)+$s.length+(["KeyW","ArrowUp"].includes(i)?-1:1))%$s.length]?.onmouseenter():(i==="KeyE"||i==="Enter")&&Xc?.click()}function js(i,e,t){Mt("modal"),Ke("modal").innerHTML='<section class="panel"><h2>'+i+"</h2><p>"+e+"</p><nav></nav></section>";let n=Ke("modal").querySelector("nav");for(let[s,r]of t){let o=document.createElement("button");o.innerText=s,o.onclick=r,n.append(o)}Yc(n)}function u0(i,e){js("\u8A2D\u5B9A","",[]);let t=Ke("modal").querySelector("p"),n=["\u30DE\u30B9\u30BF\u30FC\u97F3\u91CF","BGM \u97F3\u91CF","\u74B0\u5883\u97F3\u97F3\u91CF","\u52B9\u679C\u97F3\u97F3\u91CF","\u30DE\u30A6\u30B9\u611F\u5EA6","\u8996\u91CE\u89D2","\u6587\u5B57\u9001\u308A\u901F\u5EA6","\u30AB\u30E1\u30E9\u306E\u63FA\u308C","\u63CF\u753B\u54C1\u8CEA"];Object.keys(Gt).forEach((r,o)=>{let a=document.createElement("label");a.innerHTML=n[o]+(r==="quality"?'<select><option value="0">\u8EFD\u91CF</option><option value="1">\u6A19\u6E96</option><option value="2">\u9AD8\u7CBE\u7D30</option></select>':'<input type="range" min="'+(r==="fov"?55:0)+'" max="100"><output></output>'),t.append(a);let c=a.firstElementChild;c.value=Gt[r];function l(){c.nextSibling&&(c.nextSibling.innerText=Gt[r])}c.oninput=()=>{Gt[r]=Number(c.value),l(),ma(),e()},l()}),t.insertAdjacentHTML("beforeend",'<label>\u30D5\u30EB\u30B9\u30AF\u30EA\u30FC\u30F3<input type="checkbox"></label><button id="back">\u623B\u308B</button>');let s=t.querySelector("[type=checkbox]");s.checked=!!document.fullscreenElement,s.onchange=async()=>{try{await(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen())}catch{En("\u5168\u753B\u9762\u306B\u5909\u66F4\u3067\u304D\u307E\u305B\u3093")}s.checked=!!document.fullscreenElement},Ke("back").onclick=i,Yc(t)}var qc=class{constructor(e){this.tick=e}start(e,t){this.lines=[...e],this.done=t,this.next()}next(){if(!this.lines.length){Mt("talk",!1),this.done();return}let e=this.lines.shift().split(">");this.name=e.length===2?e[0]:"\u79C1",this.line=e.at(-1),this.progress=0,this.draw(),Mt("talk")}draw(){Ke("talk").innerHTML="<strong>"+this.name+"</strong>"+this.line.slice(0,this.progress)+"<small>\uFF25 "+(this.progress>=this.line.length?"\u25BE":"\u2026")+"</small>"}update(e){if(this.progress>=this.line.length)return;let t=Math.floor(this.progress);this.progress+=e*(10+Gt.speed*.45),t!==Math.floor(this.progress)&&(this.draw(),t%2===0&&this.tick(this.name))}advance(){this.progress<this.line.length?(this.progress=this.line.length,this.draw()):this.next()}};var x1={"7-9":{title:"\u6B8B\u7559\u6CE2\u5F62\u306E\u5FA9\u5143",tag:"ARCHIVE  /  03",labels:["\u56FA\u5B9A","\u70B9\u706F","\u8EE2\u9001"],units:[" \u65E5"," \u65E5"," \u65E5"],start:[0,0,0],values:Array(3).fill([1,2,3,4,5,6,7]),correct:[4,5,6],text:"\u89B3\u6E2C\u7AEF\u672B\u3000\uFF5C\u3000\u6D77\u9762\u304C\u505C\u6B62\u3057\u305F\u65E5\u3001\u683C\u5B50\u72B6\u306E\u5149\u304C\u73FE\u308C\u305F\u65E5\u3001\u6D77\u6C34\u304C\u6D88\u3048\u305F\u65E5\u3092\u7167\u5408\u3057\u3066\u304F\u3060\u3055\u3044\u3002",hint:"\u624B\u5E33\u3068\u81EA\u5206\u306E\u8A18\u9332\u306F\u4E00\u81F4\u3057\u3066\u3044\u308B\u3002\uFF15\u65E5\u76EE\u3001\uFF16\u65E5\u76EE\u3001\uFF17\u65E5\u76EE\u3002"}};function f0(i,e,t,n){let s=x1[i];if(!s)return null;let r=n.values??=[...s.start],o=n.row??0,a=0,c="",l=Ke("instrument"),h=()=>r.every((f,d)=>f===s.correct[d]);function u(){let f=r.reduce((g,v,p)=>g+Math.abs(v-s.correct[p]),0),d=Math.max(3,100-f*11);l.innerHTML="<article><small>"+s.tag+"</small><h2>"+s.title+'</h2><section><div class="needle" style="left:'+d+'%"></div></section><p>'+s.text+"</p>"+s.labels.map((g,v)=>'<div class="dial '+(v===o?"selected":"")+'">'+g+"<span> \u25C2\u3000"+s.values[v][r[v]]+s.units[v]+"\u3000\u25B8 </span></div>").join("")+'<p class="msg">'+(a>=2?s.hint:c)+"</p>",l.querySelector("section").classList.toggle("green",h())}return Mt("instrument"),u(),f=>{let d=s.labels.length;if(f==="KeyE"){if(h()){e.fx("switch"),Mt("instrument",!1),t();return}a++,c="\u7167\u5408\u3067\u304D\u307E\u305B\u3093\u3002\u8A2D\u5B9A\u5024\u3092\u518D\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002",e.play(132,76,.33,.17,"triangle")}else{if(c="",f==="KeyA"||f==="KeyD")n.row=o=(o+d+(f==="KeyA"?-1:1))%d;else if(f==="KeyW"||f==="KeyS")r[o]=Math.max(0,Math.min(s.values[o].length-1,r[o]+(f==="KeyW"?1:-1)));else return;e.fx("ui")}u()}}var Kc=class{init(){if(this.ctx){this.ctx.resume();return}let e=this.ctx=new AudioContext,t=e.createDynamicsCompressor();t.threshold.value=-16,t.ratio.value=7,t.connect(e.destination),this.master=e.createGain(),this.master.connect(t);for(let r of["music","se","env"])this[r]=e.createGain(),this[r].connect(this.master);let n=e.createBuffer(1,e.sampleRate*4,e.sampleRate),s=n.getChannelData(0);for(let r=0;r<s.length;r++)s[r]=Math.random()*2-1;this.buffer=n,this.layers=[];for(let r of[520,1700,82,46,104,32]){let o;if(r>150){o=e.createBufferSource(),o.buffer=n,o.loop=!0;let l=e.createBiquadFilter();l.frequency.value=r,o.connect(l),o.start(),o=l}else o=e.createOscillator(),o.type=r===104?"triangle":"sine",o.frequency.value=r,o.start();let a=e.createGain(),c=e.createStereoPanner();a.gain.value=0,o.connect(a),a.connect(c),c.connect(this.env),this.layers.push({gain:a,pan:c})}this.beat=0,this.next=0,this.bird=0,this.volume()}volume(e=!1){if(this.ctx)for(let t of["master","se","env","music"])this[t].gain.setTargetAtTime(t==="master"&&(this.muted||e)?0:(Gt[t]/100)**1.3,this.ctx.currentTime,.04)}play(e,t,n,s,r="sine",o="se",a=0,c=0){let l=this.ctx;if(!l)return;let h,u,f=l.currentTime+a;r==="noise"?(h=l.createBufferSource(),h.buffer=this.buffer,h.loop=!0,u=l.createBiquadFilter(),h.connect(u)):(h=u=l.createOscillator(),u.type=r),u.frequency.setValueAtTime(e,f),u.frequency.exponentialRampToValueAtTime(t,f+n);let d=l.createGain();d.gain.setValueAtTime(1e-4,f),d.gain.exponentialRampToValueAtTime(s,f+Math.min(.08,n*.16)),d.gain.exponentialRampToValueAtTime(1e-4,f+n);let g=l.createStereoPanner();g.pan.value=c,u.connect(d),d.connect(g),g.connect(this[o]),h.start(f),h.stop(f+n+.03),h.onended=()=>{h.disconnect(),u.disconnect(),d.disconnect(),g.disconnect()}}fx(e){let t=(...n)=>this.play(...n);switch(e){case"check":case"pencil":t(3700,1950,.14,.12,"noise"),t(2300,4600,.19,.11,"noise","se",.093);break;case"fold":t(1800,4200,.28,.24,"noise"),t(3100,530,.29,.21,"noise","se",.13);break;case"wipe":t(1230,565,.23,.13,"noise");break;case"chain":t(3600,2450,.096,.093,"noise"),t(1990,830,.081,.07,"noise","se",.073);break;case"click":t(1280,270,.065,.118,"triangle"),t(2500,460,.056,.13,"noise");break;case"creak":t(440,160,1.16,.087,"triangle"),t(1720,190,.86,.22,"noise");break;case"brake":t(1380,840,.38,.059,"triangle"),t(1180,100,.5,.15,"noise");break;case"bell":for(let n of[0,.14])for(let s of[1140,1750,2870])t(s,s-7,.86,.072,"sine","se",n);break;case"shutter":t(3600,110,.13,.65,"noise"),t(760,185,.11,.21,"square"),t(5100,150,.19,.44,"noise","se",.125);break;case"radio":t(2300,390,.8,.25,"noise"),t(1120,1120,.16,.07);break;case"wood":case"metal":case"sand":t(e==="sand"?1800:750,90,.26,.25,"noise"),e!=="sand"&&t(e==="wood"?111:470,75,.22,.09,"triangle");break;case"cash":for(let n=0;n<12;n++)t(510+100*n,710+n*160,.38,.1,"triangle","se",n*.049),t(4400,3200,.08,.25,"noise","se",n*.049);break;case"gate":case"switch":t(510,54,1.7,.45,"noise"),t(115,36,1.55,.33,"triangle"),t(71,26,.45,.48,"sine","se",1.04);break;case"call":t(78,340,4.5,.31),t(171,71,5,.19,"triangle"),t(42,31,6,.47);break;case"splash":t(55,23,5,.76),t(1780,75,6,.94,"noise"),t(83,24,2.8,.36,"triangle");break;case"bot":t(140,1060,.67,.14,"triangle"),t(120,550,.46,.16,"triangle","se",.3);break;case"page":t(3600,460,.26,.22,"noise");break;default:t(670,1080,.115,.09,"triangle"),t(3100,410,.13,.07,"noise")}}update(e,t,n,s,r,o){if(!this.ctx)return;let a=this.ctx.currentTime;e!==this.track&&(this.track=e,this.beat=0,this.next=a,this.music.gain.setTargetAtTime(e==="cut"?0:(Gt.music/100)**1.3,a,.025));let c=e==="cut",l=e==="lab",h=!o&&s!==7&&!l&&!c&&e!=="city"&&e!=="still",u=n?.x||0,f=n?.z||0,d=Math.hypot(u-19,f+5),g=Math.atan2(19-u,f+5)+(n?.yaw||0),v=[h?.35+.19*Math.sin(t*1.17):0,l?.03:.045,s>3?.044:0,l?.18:.023,r?.26/(1+d*.22):0,s>=6?.11:0];if(o&&(v=[s===7||e==="still"?0:.05,.01,.02,.035,0,s>=5?.09:0]),this.layers.forEach(({gain:_,pan:M},y)=>{_.gain.setTargetAtTime(c||e==="city"?0:v[y],a,c?.026:.34),M.pan.setTargetAtTime(y===4?Math.sin(g):y===0?.38*Math.sin(t*.46):0,a,.2)}),a>this.bird&&h&&s<4&&(this.bird=a+8+Math.random()*15,this.play(1240,615,.94,.049,"sine","env",0,.61),this.play(1420,720,.63,.035,"sine","env",.36,.62)),a<this.next||c||e==="normal")return;let p=this.beat++,m=(_,M,y,E="sine",A=_)=>this.play(_,A,M,y,E,"music");if(e==="city"){this.next=a+.171;let M=130.81*2**([0,5,7,0,9,5,7,7][Math.floor(p/8)%8]/12),y=[0,4,7,12,14,12,7,4,7,9,12,16,14,7,4,2][p%16];if(m(M*2**(y/12)*2,.35,.19,"triangle"),p%2===0&&(m(M/2,.38,.23,"triangle"),m(165,.24,.28,"sine",41)),p%4===2&&m(5e3,.18,.19,"noise",840),p%8===0)for(let E of[0,4,7])m(M*2**(E/12),1.17,.046,"sawtooth")}else{this.next=a+(l?1.29:2.6);let _=(e==="title"?[146.83,220,293.66,164.81,130.81,220,196,110]:l?[49,50,73,98,103,51]:[55,56,82,41,39])[p%(e==="title"?8:l?6:5)];m(_,6,.14),m(_*.501,6,.18),m(_*2.01,3,.046,"triangle"),s===7&&p%7===4&&this.play(235,64,5,.084,"sine","env",0,-.65)}}};function Zc(i){i.draw();let e=i.renderer.domElement,t=document.createElement("canvas");t.width=Math.min(936,e.width),t.height=Math.round(t.width*e.height/e.width);let n=t.getContext("2d");return n.imageSmoothingEnabled=!1,n.drawImage(e,0,0,t.width,t.height),t.toDataURL("image/jpeg",.89)}function tf(i,e){i.u.photo.value=e===2?1:0;let t=Zc(i);return i.u.photo.value=0,Ke("flash").animate([{opacity:.94},{opacity:0}],{duration:390}),t}function d0(i,e,t){let n=[],s=i.cam,r=s.clone(),o=[i.u.mode.value,i.ocean.visible,e.abyss.visible];s.position.set(0,29.73,-19.45),s.rotation.set(-.23,0,0,"YXZ");for(let a of[1,3,6,7,8])i.lighting(a===6?3:a>=7?4:1),i.u.mode.value=a===6?3:0,i.ocean.visible=a<7,e.abyss.visible=a>=7,e.doors.forEach(c=>c.visible=a>=7),a===3&&t.run(6.1,i),a===8&&(s.position.set(0,-9,-117),s.lookAt(0,-10,-134)),n.push(Zc(i)),t.hide(),i.u.shadow.value=i.u.sw.value=0;return e.doors.forEach(a=>a.visible=o[2]),s.copy(r),[i.u.mode.value,i.ocean.visible,e.abyss.visible]=o,n}function nf(i,e,t){Mt("album");let n=t==="compare"||t==="browse"&&i.length>1,s=n?[(e+i.length-1)%i.length,e]:[e],r=Ke("album");r.className=n?"pair":"";let o=t==="archive"?"\u4F50\u4F2F\u306E\u5199\u771F\u3000"+(e+1)+" / 5":s.map(a=>"\u7B2C "+(a+1)+" \u65E5").join("\u3000\u3000\u3000\uFF0F\u3000\u3000\u3000");r.innerHTML=s.map(a=>'<img alt="\u89B3\u6E2C\u5199\u771F" src="'+i[a]+'">').join("")+"<div>"+o+"\u3000\u3000"+(t==="browse"?"\uFF21\u30FB\uFF24\u3000\u6BD4\u8F03\u3000\u3000\uFF25\u3000\u9589\u3058\u308B":t==="photo"?e===2?"\uFF25\u3000\u63A1\u7528\u3000\u3000\uFF32\u3000\u9023\u5199\u306E\u5225\u30AB\u30C3\u30C8":"\uFF25\u3000\u63A1\u7528\u3000\u3000\uFF32\u3000\u64AE\u308A\u76F4\u3059":"\uFF25\u3000\u6B21\u3078")+"</div>"}var $i=2240562,Ss=9846573,ji=11974057,xa=7753267,sf=14195771;function gn(i,e,t=0,n=0,s=0,r=1){let o=fe(i,t,n,s);o.scale.setScalar(r);let a=(...l)=>k(o,...l),c=(...l)=>le(o,...l);if(e==="box"||e==="kit"){a(e==="kit"?sf:Ss,0,0,0,.86,.42,.45),a($i,0,.09,0,.88,.038,.46),a($i,0,.32,0,.33,.055,.07);for(let l of[-1,1])if(a($i,.15*l,.26,0,.045,.13,.07),a(ji,l*.28,.068,.238,.067,.145,.03),e==="kit")for(let h=0;h<3;h++)We(o,ji,[-.43,.12+h*.06,-.22],[.43,.12+h*.06,-.22],.025)}else if(e==="fuse"||e==="cells")for(let l of e==="cells"?[-.16,.16]:[0]){c(e==="fuse"?Ss:3895897,l,0,0,.12,.46);for(let h of[-1,1])c(ji,l,h*.22,0,.128,.115);c(sf,l,.105,0,.123,.05),e==="cells"&&c(ji,l,.29,0,.06,.045)}else if(e==="driver"||e==="wrench"||e==="torch"){let l=fe(o);if(l.rotation.z=-.98,le(l,e==="driver"?Ss:$i,0,-.18,0,.09,.51),le(l,ji,0,.14,0,.038,.48),e==="torch"&&(le(l,$i,0,.13,0,.11,.46,.185),le(l,"!#ffdc8b",0,.365,0,.16,.02)),e==="wrench")for(let h of[-1,1])We(l,ji,[0,.27,0],[h*.14,.42,0],.062)}else if(e==="tester"){a(sf,0,0,0,.47,.67,.22),a($i,0,0,.12,.38,.57,.03),a(12636589,0,.16,.15,.32,.16,.03),c(ji,0,-.088,.17,.11,.095).rotation.x=1.57;for(let l of[-1,1])We(o,l===1?Ss:$i,[l*.1,-.2,.18],[l*.31,-.3,.2],.021),We(o,l===1?Ss:$i,[l*.31,-.3,.2],[l*.31,.12,.2],.033),We(o,ji,[l*.31,.12,.2],[l*.31,.26,.2],.015)}else if(e==="gloves")for(let l of[-1,1]){let h=fe(o,l*.18,0,0);h.rotation.z=l*.16,k(h,14012080,0,0,0,.27,.31,.13),k(h,3562085,0,-.17,0,.26,.09,.14);for(let u=0;u<4;u++)le(h,14012080,u*.068-.1,.165,0,.034,.205-Math.abs(u-1)*.028);He(h,13617062,-l*.135,.024,0,.055,.11,.06).rotation.z=l*.48}else if(e==="cloth")for(let l=0;l<3;l++)a(l===1?9479579:14735031,0,l*.088-.04,0,.61,.085,.39).rotation.y=l*.09;else if(e==="sacks")for(let l=0;l<3;l++)c([3632997,4677763,9134403][l],(l-1)*.245,0,0,.122,.49),c(15655616,(l-1)*.245,.012,0,.126,.13);else if(e==="brush"){a(xa,0,.04,0,.72,.14,.24),a(xa,.18,.16,0,.32,.14,.18);for(let l=-5;l<=5;l++)a(l%2?11440977:13349747,l*.06,-.11,0,.049,.17,.22)}return o}function Jc(i,e){let t=fe(i);if(e==="bag"){He(t,13617320,0,-.065,0,.39,.3,.21,0);for(let s of[-1,1])We(t,13617320,[s*.18,.07,0],[s*.21,.38,0],.05),We(t,13617320,[s*.21,.38,0],[0,.29,0],.047)}else if(e==="seal")le(t,3764084,0,0,0,.32,.13,.32,10).rotation.x=1.57,vt(t,"008",0,0,.072,.46,.19,"#194445","#f2c782"),vt(t,"\u2212134",0,0,-.072,.46,.19,"#194445","#f2c782",Math.PI);else if(e==="can"){le(t,Ss,0,0,0,.21,.52);for(let n of[-.266,.266])le(t,ji,0,n,0,.219,.04);le(t,15322004,0,.025,0,.215,.155),He(t,$i,0,.291,.075,.048,.016,.087)}else{let n=e==="glass"?2642244:8632260;le(t,n,0,-.07,0,.19,.46),le(t,n,0,.205,0,.19,.11,.075),le(t,n,0,.317,0,.075,.14),le(t,e==="glass"?n:3241118,0,.405,0,.095,.056),le(t,15325619,0,-.038,0,.196,.189),vt(t,e==="glass"?"\u785D\u5B50":"PET",0,-.04,.199,.206,.096,"#e6d9b4","#263c36")}return t}function _1(i){let e=fe(i,2.91,7.63,16.76);e.rotation.y=Math.PI,k(e,xa,0,0,0,3.15,1.91,.16),k(e,9856573,0,0,.09,2.99,1.75,.045);for(let s=0;s<3;s++)for(let r of[-1,1]){let o=fe(e,r*(.89+s*.049),-.45+s*.44,.134+s*.003);o.rotation.z=r*(s*.088-.12),k(o,[13020274,12366745,14995360][s],0,0,0,.79,.67,.01);for(let a=0;a<4;a++)k(o,9074527,0,-.18+a*.087,.008,.57-a*.048,.013,.009);He(o,Ss,0,.26,.024,.032,.032,.026)}vt(e,"\u5341\u4E8C\u6708\u3000 7",-1,.56,.169,.76,.21,"#903e2c"),vt(e,"\u591C\u306F\u6238\u7DE0\u308A",.99,-.36,.168,.78,.23,"#c4af81","#392d23",0).rotation.z=-.1;let t=Zn(96,80,s=>{s.fillStyle="#657f7d",s.fillRect(0,0,96,80),s.fillStyle="#b5ae73",s.beginPath(),s.ellipse(48,40,33,34,.3,0,7),s.fill(),s.fillStyle="#ded3aa",s.fillRect(46,15,4,65),s.fillRect(24,33,49,4),s.fillStyle="#572e27";for(let[r,o]of[[48,20],[48,50],[23,34],[73,34]])s.fillRect(r-5,o-4,10,8)});Rt(e,new Zt(.81,.67),new kt({map:t}),.99,.34,.19);let n=fe(e,0,0,.22);k(n,14931373,0,0,0,1.03,1.42,.021),vt(n,"\u696D\u52D9\u6307\u793A\u66F8",0,.43,.023,.87,.24,"#e4d8b5","#29231b");for(let s=0;s<7;s++)k(n,8549468,-.04,.214-s*.104,.02,.78-s%3*.05,.013,.005);return k(n,12166260,.415,-.605,.023,.14,.14,.016).rotation.z=.78,He(n,Ss,0,.65,.057,.046,.046,.05),n}function p0(i){let e=fe(i.root),t=_1(e),n={},s=(h,u,f,d,g,v=.42,p=2.8,m)=>i.targets.push({id:h,v:new $t(u,f,d),label:g,size:v,range:p,show:m});s("board",2.91,7.7,16.51,"\u6307\u793A\u66F8\u3092\u53D6\u308B",1.02,3.2);for(let[h,u,f,d]of[["homeRack",-1.97,8.9,Math.PI/2],["westRack",-22.54,-1.02,Math.PI]]){let g=fe(e,u,6,f);g.rotation.y=d,k(g,5653301,0,1,0,2.89,2.13,.09);for(let M of[.54,1.19,1.94])k(g,xa,0,M,.27,2.96,.1,.59);for(let M of[-1.435,1.435])k(g,xa,M,1,.255,.096,2,.6);vt(g,"\u8CB8 \u51FA \u5099 \u54C1\u3000\uFF0F\u3000\u4E00\u62EC",0,2.154,.31,2.22,.36);let v=(M,y,E)=>g.localToWorld(new $t(M,y,E));s(h,...v(0,2.15,.33).toArray(),"\u8CB8\u51FA\u68DA\u3092\u958B\u304F\u3000\uFF0F\u3000\u4E00\u62EC\u53D6\u5F97",.41,3.1);let p=v(0,0,.26),m=d===Math.PI?1.7:.49,_=d===Math.PI?.49:1.7;i.walls.push([p.x-m,p.x+m,p.z-_,p.z+_]),ni[h].forEach((M,y)=>{let E=(y%3-1)*.89,A=y<3?1.56:.9;n[M]=gn(g,M,E,A,.32,.89),s("tool-"+M,...v(E,A,.43).toArray(),"\u8CB8\u51FA\u68DA\u3000"+dn[M],.336,2.82,()=>n[M].visible)})}for(let[h,u,f]of[["glass",-46,14],["seal",-47,-7]]){let d=Jc(e,h);d.position.set(u,Ot(u,f)+.12,f),d.rotation.z=1.34,i.pieces[h]=d,s(h,...d.position.toArray(),"\u3057\u3083\u304C\u3093\u3067\u8ABF\u3079\u308B",.65,3.6,()=>d.visible)}let r=Jc(e,"seal");r.position.set(-46,Ot(-46,-10)+.15,-10),s("echo",...r.position.toArray(),"\u3082\u3046\u4E00\u5EA6\u8ABF\u3079\u308B",.65,3.5,()=>r.visible);let o=fe(i.tower,0,29.28,-2.05);le(o,10057290,0,0,0,.62,.19).rotation.x=1.57;let a=le(o,7572618,0,0,-.112,.54,.055);a.rotation.x=1.57;let c=le(o,"!#ffdf98",0,0,-.12,.54,.06);c.rotation.x=1.57,s("lens",0,29.28,-16.22,"\u96C6\u5149\u30EC\u30F3\u30BA\u3092\u6E05\u6383",.56,2.2);let l=k(e,"!#85eb95",19,7.24,-4.39,.48,.08,.04);return h=>{t.visible=!qe(h,"board");for(let[u,f]of Object.entries(n))f.visible=!h.bag.includes(u)&&!h.spent.includes(u);r.visible=h.day===2&&qe(h,"seal"),c.visible=qe(h,"lens")||![1,4].includes(h.day),i.beam.children[0].material.opacity=c.visible?.085:.034,l.visible=!(h.day===3&&qe(h,"photo")&&!qe(h,"repair"))}}var Rn=11118745,Kr=3493445,rf=9721143,_a=1513752;function y1(i){let e=fe(i),t=fe(e,0,.95,-.56);for(let c of[-1,1]){let l=fe(e,0,.355,c*.565);for(let[h,u,f]of[[.346,.036,_a],[.31,.017,Rn],[.26,.007,7830129]])Rt(l,new qn(h,u,5,24),f,0,0,0).rotation.y=Math.PI/2;for(let h=0;h<12;h++){let u=h*Math.PI/6;We(l,Rn,[.035*Math.sign(Math.cos(u)),0,0],[0,.31*Math.sin(u),.31*Math.cos(u)],.005)}We(l,Rn,[-.1,0,0],[.1,0,0],.035);for(let h=-5;h<5;h++){let u=f=>[0,.395*Math.cos(f*.29),.395*Math.sin(f*.29)];We(l,h===3?rf:Kr,u(h),u(h+1),.047)}for(let h of[-1,1])We(e,Kr,[h*.073,.36,c*.565],[h*.05,.93,c*.39],.022);We(e,Kr,[0,.31,.06],[0,.92,c*.39],.028),We(e,Kr,[0,.31,.06],[0,.355,c*.565],.021),We(t,Rn,[0,.12,.1],[c*.34,.13,.22],.021),We(t,_a,[c*.34,.13,.22],[c*.39,.124,.397],.039),We(t,Rn,[c*.28,.134,.2],[c*.41,.165,.305],.012),We(t,_a,[c*.26,.129,.18],[c*.16,-.14,-.01],.007);for(let h=0;h<=8;h++)We(t,Rn,[c*.246,-.11,-.13+h*.045],[c*.279,.184,-.13+h*.045],.006),We(t,Rn,[-.24+h*.06,-.11,-.13],[(-.24+h*.06)*1.15,.184,-.164],.006)}for(let c=0;c<4;c++){let l=-.11+c*.1,h=.49+c*.024;for(let u of[-1,1])We(t,c===3?rf:Rn,[-h/2,l,.02+.171*u],[h/2,l,.02+.171*u],.008),We(t,Rn,[u*h/2,l,-.15],[u*h/2,l,.19],.008)}k(t,Kr,0,-.118,.02,.49,.018,.35),le(t,Rn,-.27,.18,.236,.054,.047),He(t,11965782,-.27,.212,.236,.055,.037,.055),We(t,_a,[-.27,.193,.23],[-.278,.2,.309],.014),We(e,Rn,[0,.65,-.44],[0,1.08,-.46],.034),We(e,rf,[0,.57,-.18],[0,.62,-.22],.031),He(e,4467747,0,.955,.31,.17,.07,.226),k(e,Kr,0,.816,.685,.305,.052,.49);for(let c of[-1,1])We(e,Rn,[c*.127,.82,.88],[c*.075,.36,.565],.015),We(e,Rn,[.054,.31+.093*c,.06],[.054,.355+.044*c,.565],.013),We(e,Rn,[0,.31,.06],[c*.12,.31+c*.15,.06],.017),k(e,_a,c*.15,.31+c*.15,.06,.116,.032,.089);le(e,Rn,.053,.31,.06,.112,.032).rotation.z=1.57;let n=We(e,Rn,[0,.38,.28],[-.198,0,.57],.02),s=vt(e,"\u81EA\u7531\u306B\u3069\u3046\u305E",-.287,1.01,-.523,.375,.175,"#e7d6a9","#382c1c",-Math.PI/2),r=fe(t,0,.004,.03),o=fe(e,0,.97,.717),a={};for(let c of["brush","cloth","gloves","torch","tester","driver","fuse","cells","wrench","kit","box","sacks"]){let l=["box","kit","sacks"].includes(c);a[c]=gn(l?o:r,c,0,0,0,l?.55:.4)}return{g:e,handle:t,stand:n,note:s,cargo:r,rear:o,items:a}}function v1(i,e){return Ot(i,e)<2?"\u7802\u6D5C":Math.abs(i)<2||Math.abs(e+1)<2||Math.abs(i-11)<1.8&&e>=-2&&e<21||Math.abs(e-20)<2&&i>=0&&i<13?"\u5C0F\u9053":"\u8349\u5730"}var $c=class{constructor(e,t){this.w=e,this.audio=t,this.model=y1(e.root),this.target={id:"bike",label:"\u81EA\u8EE2\u8ECA\u306B\u4E57\u308B",v:new $t,range:3.1,size:1.02,show:()=>this.model.g.visible&&!this.ride},e.targets.push(this.target)}bind(e,t){this.s=e,this.p=t,this.b=e.bike,this.speed=this.look=this.steer=this.travel=this.lastBell=0,this.pitch=-.33,(e.day===1||t.top||!this.safe(this.b.x,this.b.z,this.b.yaw)&&this.b.ride)&&(this.b.ride=!1),this.sync()}get ride(){return this.b.ride}sync(){let{g:e,stand:t,note:n,cargo:s,rear:r}=this.model,o=this.b;e.visible=this.s.day>=2,e.position.set(o.x,Ot(o.x,o.z),o.z),e.rotation.y=o.yaw,this.target.v.copy(e.position),this.target.v.y+=.84,t.visible=!o.ride,n.visible=!this.s.bikeNote&&!o.ride,s.visible=o.loaded&&this.s.bag.length>0,r.visible=o.loaded;let a=0,c=0;for(let[l,h]of Object.entries(this.model.items))h.visible=this.s.bag.includes(l),h.visible&&(h.parent===r?h.position.set(0,.25*c++,0):(h.position.set(a%2?.118:-.118,.03+.06*Math.floor(a/2),.06*(a%3-1)),a++));this.target.label=n.visible?"\u81EA\u8EE2\u8ECA\u306E\u30E1\u30E2\u3092\u8AAD\u3080":"\u4E57\u308B\u3000\uFF0F\u3000\uFF32\u3000\u8377\u7269\u306E\u7A4D\u307F\u964D\u308D\u3057"}safe(e,t,n){for(let s of[-.82,0,.82]){let r=e+Math.sin(n)*s,o=t+Math.cos(n)*s;if(Ot(r,o)<.76||Math.hypot(r,o-0)>52||Math.abs(r)<2.65&&o>46.7||!this.p.free(r,o,this.w)||Math.abs(r)<8.4&&o>6.6&&o<17.45||Math.abs(Math.abs(r)-20)<5.4&&o>-9.9&&o<-.06||Math.hypot(r,o+14)<5.1||Math.abs(Math.abs(r)-10)<.46&&[-24,2,21].some(a=>Math.abs(o-a)<.46))return!1}return!0}toggle(){let e=this.b,t=this.p;if(e.ride){for(let n of[e.yaw,e.yaw+Math.PI,e.yaw+1.57,e.yaw-1.57]){let s=e.x+.9*Math.cos(n),r=e.z-.9*Math.sin(n);if(t.free(s,r,this.w)&&Ot(s,r)>.53){t.spawn(s,r,e.yaw,-.1);break}}e.loaded=!1}else t.spawn(e.x,e.z,e.yaw),e.loaded=this.s.bag.length>0;e.ride=!e.ride,this.speed=this.look=this.steer=0,this.pitch=-.33,this.sync(),Yr(),this.audio.fx("chain")}mouse(e,t){let n=55e-5+Gt.mouse*36e-6;this.look=et(this.look-e*n,-1.52,1.52),this.pitch=et(this.pitch-t*n,-1.05,.56)}update(e){let t=this.b,n=this.p,s=this.audio,r=v1(t.x,t.z),o=r==="\u5C0F\u9053"?0:r==="\u8349\u5730"?1:2,a=pn.has("KeyS"),c=pn.has("KeyW")&&!a;a&&!this.braking&&this.speed>1&&s.fx("brake"),this.braking=a,this.speed=Fn.damp(this.speed,c?[10.25,6.3,4.35][o]:0,a?5:c?1.55:.58+o*.5,e),this.speed<.045&&(this.speed=0),this.steer=Fn.damp(this.steer,+pn.has("KeyA")-pn.has("KeyD"),10,e);let l=this.steer*e*(2.12-this.speed*.064);this.safe(t.x,t.z,t.yaw+l)&&(t.yaw+=l);let h=this.speed*e,u=Math.ceil(h/.105);for(let v=0;v<u;v++){let p=t.x-Math.sin(t.yaw)*h/u,m=t.z-Math.cos(t.yaw)*h/u;if(!this.safe(p,m,t.yaw)){this.speed=0;break}t.x=p,t.z=m}let f=this.travel;this.travel+=this.speed*e,Math.floor(f/1.28)!==Math.floor(this.travel/1.28)&&(s.play([750,1800,970][o],155,.37,.08+o*.034,"noise","env"),c&&s.fx("chain"),c&&Math.floor(this.travel/1.28)%3===0&&s.play(150,76,.18,.063,"triangle")),this.sync();let d=(Ot(t.x-Math.sin(t.yaw)*.6,t.z-Math.cos(t.yaw)*.6)-Ot(t.x+Math.sin(t.yaw)*.6,t.z+Math.cos(t.yaw)*.6))/1.2,g=this.model;return g.g.rotation.order="YXZ",g.g.rotation.x=d,g.handle.rotation.y=this.steer*.21,n.x=t.x,n.z=t.z,n.yaw=t.yaw,n.y=n.y==null?Ot(n.x,n.z):Fn.damp(n.y,Ot(n.x,n.z),28,e),n.cam.position.set(n.x+.46*Math.sin(t.yaw),n.y+1.58+.002*Gt.bob*(.007+o*.013)*this.speed*Math.sin(this.travel*6),n.z+.46*Math.cos(t.yaw)),n.cam.rotation.set(this.pitch+d*.55,n.yaw+this.look,-this.steer*this.speed*65e-6*Gt.bob,"YXZ"),r}};var Qi=new Map,m0={ArrowUp:"\u2191",ArrowDown:"\u2193",ArrowLeft:"\u2190",ArrowRight:"\u2192",Escape:"Esc",Tab:"Tab"},x0=i=>Qi.has(i);function _0(i){return Qi.has(i)?!1:(Qi.set(i,{age:0,next:1/0}),y0(i,!0),!0)}function of(i){Qi.delete(i),y0(i,!1)}function jc(){for(let i of Qi.keys())of(i)}function y0(i,e){for(let t of Ke("controls").querySelectorAll("kbd"))t.dataset.key===i&&t.classList.toggle("down",e)}function Qs(i,e=!1){let t=Qi.get(i);t&&(t.next=e?.135:.32,t.fast=e)}function v0(i,e){for(let[t,n]of Qi)for(n.age+=i;Qi.has(t)&&n.age>=n.next;)n.next+=n.fast?n.age>.7?.025:.04:n.age>1.1?.069:.128,e(t)||(n.next=1/0)}var g0="";function si(...i){let e=i.filter(Boolean),t=e.flat().join("|");g0!==t&&(g0=t,Mt("controls",!!e.length),Ke("controls").innerHTML=e.map(([n,s])=>"<span>"+(n==="arrows"?["ArrowLeft","ArrowUp","ArrowDown","ArrowRight"]:m0[n]?[n]:[...n].map(o=>"Key"+o)).map(o=>'<kbd data-key="'+o+'" class="'+(Qi.has(o)?"down":"")+'">'+(m0[o]||o.slice(3))+"</kbd>").join("")+s+"</span>").join(""))}var Ri={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,1],ArrowDown:[0,-1]},es={KeyA:[-1,0],KeyD:[1,0],KeyW:[0,1],KeyS:[0,-1]};var af=["Escape","\u4E2D\u65AD"],M1={power:"\u96FB\u6E90",mhz:"\u4E3B\u540C\u8ABF",fine:"\u5FAE\u8ABF\u6574",trim:"\u96D1\u97F3\u6291\u5236",tx:"\u901A\u4FE1",lever:"\u4E3B\u96FB\u6E90",panel:"\u4FDD\u8B77\u30AB\u30D0\u30FC",cover:"\u4FDD\u8B77\u30AB\u30D0\u30FC",burnt:"\u713C\u3051\u305F\u30D2\u30E5\u30FC\u30BA",spare:"\u4E88\u5099\u30D2\u30E5\u30FC\u30BA",probe:"\u691C\u67FB\u68D2",place:"\u6A5F\u6750\u30B1\u30FC\u30B9",spread:"\u4E09\u811A",az:"\u65B9\u4F4D",lead:"\u30B1\u30FC\u30D6\u30EB",boot:"\u96FB\u6E90",brush:"\u5869\u7528\u30D6\u30E9\u30B7",cloth:"\u6C34\u6EF4\u7528\u306E\u96D1\u5DFE",turn:"\u30EC\u30F3\u30BA",debris:"\u6F02\u7740\u7269",crate:"\u6728\u7BB1",rope:"\u7E04",lid:"\u84CB",key:"\u9375",all:"\u5FC5\u8981\u54C1\u3092\u4E00\u62EC"},b1=["0","1","2"],Zr=i=>b1.map(e=>i+e),M0=(i,e)=>Array.from({length:e},(t,n)=>i+n),lf=(i,e,t)=>i[(i.indexOf(e)+t+i.length)%i.length];function b0(i){let e=Number(i.at(-1));return i.startsWith("port")?["\u8D64\u7AEF\u5B50","\u7DD1\u7AEF\u5B50","\u9EC4\u7AEF\u5B50"][e]:i.startsWith("slot")?["\uFF21 \u706F\u53F0","\uFF22 \u5BBF\u820E","\uFF23 \u5730\u4E0B"][e]:i.startsWith("sack")?["\u30D7\u30E9\u30B9\u30C1\u30C3\u30AF","\u91D1\u5C5E","\u30AC\u30E9\u30B9"][e]:i.startsWith("doc")?["\u624B\u7D19","\u624B\u5E33","\u5199\u771F"][e]:i.startsWith("leg")?["\u5DE6\u811A","\u4E2D\u592E\u811A","\u53F3\u811A"][e]:i.startsWith("screw")?["\u5DE6\u4E0A","\u53F3\u4E0A","\u5DE6\u4E0B","\u53F3\u4E0B"][e]+"\u306E\u30CD\u30B8":i.startsWith("photo")?"\u7B2C "+(e+1)+" \u65E5":M1[i]||dn[i]||""}var Qc=class{constructor(e){this.a=e,this.d=e.data,this.kind=e.job.work,this.selected=e.job.initial,this.keyboard=!1,this.d.cursor??=this.kind==="clean"?[-.82,0]:[-2.6,1.36]}region(e=this.selected){return this.a.regions.find(t=>t.id===e)}choices(){let{a:e,d:t,kind:n}=this;if(t.carry==="lead")return Zr("port");if(t.carry==="probe"||t.carry==="spare")return Zr("slot");switch(n){case"rack":return["all",...ni[e.job.id]];case"radio":return e.state.radio.power?["power","mhz","fine","trim","tx"]:["power"];case"volts":return["probe"];case"repair":return!t.off||t.closed?["lever"]:t.open?t.found?t.removed?t.fitted?["cover"]:["spare"]:["burnt","probe"]:["probe"]:t.bolts.every(s=>s===1)?["panel"]:M0("screw",4).filter((s,r)=>t.bolts[r]<1);case"tripod":return t.placed?t.spread?[...Zr("leg"),"az","lead","boot"]:["spread"]:["place"];case"trash":return["debris",...Zr("sack")];case"tie":return Zr("sack").filter((s,r)=>!t.tied[r]);case"desk":return t.zoom==null?M0("photo",t.positions.length):["enlarge"];case"store":return t.moved?t.rope?t.key?t.open?Zr("doc"):["lid"]:["key"]:["rope"]:["crate"];case"clean":return["lens","brush","cloth","turn"]}}select(e,t=!0){!e||this.selected===e||(this.selected=e,t&&this.a.sound.fx("ui"))}sync(){let e=this.choices();return e.includes(this.selected)||this.select(e[0],!1),e}pointer(e,t,n,s){let{a:r,d:o}=this;if(e==="wheel"&&this.keyboard)return this.region();if(e==="move"&&n===r.mx&&s===r.my)return;if(e==="up")return t;e==="down"&&(t?.keyboardOnly||(o.carry=null),(t?.id==="rope"||t?.id==="crate")&&(o.lift=!1,o.offset=0)),this.mouseUsed=!0,this.keyboard=!1;let a=r.held||t;return a&&this.choices().includes(a.id)&&(this.select(a.id,!1),a.id==="lens"&&(o.cursor=[et(n,-3.58,1.94),et(s,-2.74,2.74)]),a.id==="enlarge"&&(o.cursor=[et(n,-3.97,3.97),et(s,-1.9,2.3)])),t}pull(e,t,n){let s=this.a,r=this.region(e),[o,a]=s.center(r);s.sx=o,s.sy=a,s.distance=Math.hypot(t-o,n-a),r.down?.(o,a,0),r.drag?.(t,n,t-o,n-a,0),r.up?.(t,n,0)}adjust(e){let{d:t,a:n,selected:s}=this;if(s==="crate"||s==="rope"){if(!t.lift)return!1;let r=this.region(),o=s==="crate"?-1:1;t.offset=et((t.offset||0)+e*.44,0,3.8),r.node.position.x=o*t.offset,n.sound.fx("wipe")}else if(this.kind==="rack"){let r=ni[n.job.id],o=r.indexOf(s);this.select(o<0?r[e>0?3:0]:o<3?e>0?"all":r[o+3]:e>0?r[o-3]:"all")}else if(this.kind==="desk")if(e>0&&t.zoom==null)n.zoom(Number(s.at(-1)));else if(e<0&&t.zoom!=null){let r=t.zoom;n.zoom(null),this.select("photo"+r)}else return!1;else if(this.kind==="trash")this.region("debris").wheel(-e);else if(this.region()?.wheel)this.region().wheel(-e);else return!1;return!0}confirm(){let{a:e,d:t,selected:n}=this,s=Number(n.at(-1));if(n==="probe"||n==="lead"||n==="spare")t.carry=n,this.select(n==="lead"?"port0":"slot0");else if(t.carry){let r=t.carry;t.carry=null;let[o,a]=e.center(this.region());this.pull(r,o,r==="spare"?.23:a),r==="lead"&&this.select(t.cable?"boot":"lead")}else if(n==="burnt")this.pull(n,-3.6,1.27);else if(n==="debris")t.picked=!0,this.select("sack0"),e.sound.fx("fold");else if(n.startsWith("sack")){let r=(s-1)*3.64;this.kind==="tie"||!e.state.partial.open[s]?this.pull(n,r+1,-1.2):t.picked?this.pull("debris",r,-1.37):(e.message("\u5148\u306B\u6F02\u7740\u7269\u3092\u624B\u306B\u53D6\u308B"),this.select("debris"))}else if(n==="place")this.pull(n,-1.4,-2.3);else if(n==="spread")this.pull(n,1.2,0);else if(n==="lid")this.pull(n,0,2.5);else if(n==="crate"||n==="rope")if(!t.lift)t.lift=!0,t.offset=0,e.sound.fx("wood");else{let r=this.region(),o=r.node.position.x;r.node.position.x=0,this.pull(n,o,0),t.lift=!1,t.offset=0,this.choices()[0]===n&&e.message("\u3082\u3063\u3068\u7AEF\u307E\u3067\u52D5\u304B\u3057\u3066\u304B\u3089\u7F6E\u3053\u3046")}else n==="enlarge"?e.markAt(...t.cursor):n.startsWith("photo")?e.zoom(s):n==="lens"?this.region().down(...t.cursor):n==="all"||this.kind==="rack"?this.region().down():this.region().wheel?(this.kind==="tripod"||this.kind==="radio")&&this.select(lf(this.choices(),n,1)):(this.region().down?.(),this.kind==="clean"&&this.select("lens",!1))}key(e,t=!1){let{a:n,d:s,kind:r}=this;if(n.end||n.elapsed<.34||n.held)return!1;let o=this.sync(),a=this.selected;if(!es[e]&&!Ri[e]&&!["KeyE","KeyQ"].includes(e))return!1;this.keyboard=!0;let[c,l]=es[e]||[0,0],h=a==="lens",u=a==="enlarge";if(t&&(this.repeating!==a||this.repeatKey!==e&&!h&&!u))return!1;if(h&&es[e]||u&&Ri[e]){let[f,d]=h?[c,l]:Ri[e],[g,v]=s.cursor,p=et(g+f*.16,h?-3.58:-3.97,h?1.94:3.97),m=et(v+d*.16,h?-2.74:-1.9,h?2.74:2.3);s.cursor=[p,m],h&&x0("KeyE")&&this.region().drag(p,m,p-g,m-v),t||Qs(e,!0)}else if(r==="clean"&&e==="KeyQ")this.select(h?s.tool:"lens");else if(c)if(u)n.zoom((s.zoom+c+s.positions.length)%s.positions.length);else if(r==="rack"&&a!=="all"){let f=ni[n.job.id],d=Math.floor(f.indexOf(a)/3)*3;this.select(lf(f.slice(d,d+3),a,c))}else this.select(lf(o,a,c));else if(l){if(!this.adjust(l))return!1;!t&&!["rack","desk"].includes(r)&&Qs(e)}else if(e==="KeyE")this.confirm();else return!1;return this.repeating=a,this.repeatKey=e,n.disposed?!1:(n.update(0),this.sync(),n.dirty=!0,!0)}paint(){let{a:e,d:t,kind:n}=this;if(e.end)return e.highlight=null,e.ring.visible=!1,si(),"";let s=this.sync(),r=this.selected,o=this.region();e.highlight=o?.model||o?.node;let a=r==="lens"||r==="enlarge";if(e.ring.visible=a,a){let[u,f]=t.cursor;e.ring.position.set(u,f,18),e.ring.scale.setScalar(r==="lens"?3.55:3.25),e.highlight=e.ring}let c={probe:"\u691C\u67FB\u68D2\u3092\u6301\u3064",spare:"\u4E88\u5099\u3092\u6301\u3064",burnt:"\u5F15\u304D\u629C\u304F",lead:"\u30D7\u30E9\u30B0\u3092\u6301\u3064",place:"\u4E0B\u308D\u3059",spread:"\u811A\u3092\u958B\u304F",lid:"\u958B\u3051\u308B",debris:"\u62FE\u3046",tx:"\u901A\u4FE1",key:"\u62FE\u3046",cover:"\u9589\u3058\u308B",panel:"\u5916\u3059",boot:"\u8D77\u52D5",lever:t.off?"\u518D\u59CB\u52D5":"\u5207\u308B",power:"\u96FB\u6E90",turn:"\u88CF\u8FD4\u3059",brush:"\u6301\u3064",cloth:"\u6301\u3064"}[r],l=o?.wheel?"\u8ABF\u6574":"",h=s.length>1&&["AD","\u9078\u629E"];return t.carry&&(c=t.carry==="probe"?"\u6E2C\u5B9A":t.carry==="lead"?"\u63A5\u7D9A":"\u306F\u3081\u308B"),r.startsWith("screw")&&(l="\u7DE9\u3081\u308B\u30FB\u7DE0\u3081\u308B"),r.startsWith("doc")&&(c="\u8ABF\u3079\u308B"),r.startsWith("leg")&&(l="\u4F38\u7E2E"),r==="az"&&(l="\u65B9\u4F4D"),o?.wheel&&["tripod","radio"].includes(n)&&(c="\u6B21\u3078"),r.startsWith("sack")&&(c=n==="tie"?"\u7D50\u3076":e.state.partial.open[r.at(-1)]?t.picked?"\u5165\u308C\u308B":"\u54C1\u7269\u3078":"\u888B\u3092\u958B\u304F"),n==="trash"&&(l="\u54C1\u7269\u3092\u56DE\u3059"),n==="rack"&&(l="\u6BB5",h=["AD","\u9078\u629E"],c=r==="all"?"\u4E00\u62EC\u53D6\u5F97":e.state.spent.includes(r)?"":e.state.bag.includes(r)?"\u8FD4\u5374":"\u53D6\u5F97"),(r==="crate"||r==="rope")&&(c=t.lift?"\u7F6E\u304F":"\u6301\u3064",l=t.lift?"\u62BC\u3059\u30FB\u5F15\u304F":""),n==="desk"?si(["AD","\u5199\u771F"],[a?"S":"W",a?"\u7E2E\u5C0F":"\u62E1\u5927"],a&&["arrows","\u4F4D\u7F6E"],["E",a?"\u56F2\u3080":"\u8ABF\u67FB"],af):r==="lens"?si(["WASD","\u79FB\u52D5"],["E","\u9577\u62BC\u3057\u3067\u62ED\u304F"],["Q","\u7528\u5177\u30FB\u88CF\u8FD4\u3057"],af):si(h,l&&["WS",l],c&&["E",c],t.carry?["Escape","\u53D6\u6D88"]:af),r==="lens"?b0(t.tool):r==="enlarge"?"\u7B2C "+(t.zoom+1)+" \u65E5":b0(r)}};function S0(i){let{state:e,root:t,job:n}=i,s=Js(e);k(t,6309684,0,0,-.62,10.8,6.14,.18);for(let a of[-3,-.55,1.85,3])k(t,9593153,0,a,-.14,10.88,.18,1.25);for(let a of[-5.33,5.33])k(t,8278584,a,0,0,.19,6.2,1.13);let r=fe(t,0,2.42,.59);Vt(r,"\u5FC5\u8981\u54C1\u3092\u307E\u3068\u3081\u3066\u501F\u308A\u308B",0,0,5.09,.63),i.action("all","\u5FC5\u8981\u54C1\u3092\u4E00\u62EC\u53D6\u5F97",r,5.2,.79,()=>n.take("all"));let o=ni[n.id].map((a,c)=>{let l=fe(t,(c%3-1)*3.42,c<3?.71:-1.72,0),h=gn(l,a,0,.25,.32,2.04),u=fe(l,0,-.76,.75);Vt(u,dn[a],0,0,2.86,.53),s.includes(a)&&k(u,Bn,-1.56,0,.56,.13,.52,.05);let f=i.action(a,"\u8CB8\u51FA\u30FB\u8FD4\u5374",l,3.22,2.25,()=>n.take(a));return{tool:h,tag:u,region:f,id:a}});return()=>{for(let{tool:c,region:l,tag:h,id:u}of o)c.visible=!e.bag.includes(u)&&!e.spent.includes(u),l.model=c.visible?c:h;let a=i.inputKeys.selected;i.help=a==="all"?"\u91D1\u306E\u5370\u306F\u4ECA\u65E5\u306E\u5FC5\u8981\u54C1\u3000\uFF0F\u3000\u4E0B\u306E\u68DA\u3067\u500B\u5225\u306B\u8CB8\u51FA\u30FB\u8FD4\u5374":dn[a]+"\u3000"+(e.spent.includes(a)?"\u4F7F\u7528\u6E08\u307F":e.bag.includes(a)?"\u643A\u884C\u4E2D":s.includes(a)?"\u4ECA\u65E5\u306E\u5FC5\u8981\u54C1":"\u8CB8\u51FA\u53EF")}}function w0(i,e){k(i,sn,0,0,-.39,11.43,5.81,.75),k(i,e,0,.03,0,11.17,5.62,.36);for(let t of[-1,1])for(let n of[-1,1])Ci(i,5.32*t,2.53*n,.22,.114,ws)}function T0(i){let{root:e,sound:t,state:n}=i,s=n.radio;w0(e,5264197),Vt(e,"\u6C96\u5408\u89B3\u6E2C\u90E8\u3000\u53D7\u4FE1\u6A5F\u3000NR-16",-2.73,2.24,4.49,.5);for(let g=0;g<14;g++)k(e,sn,-3.3,-.79+g*.189,.24,3,.091,.1);for(let g=0;g<3;g++)for(let v=0;v<5;v++)k(e,9080440,-4.61+v*.62,-.74+g*1.13,.28,.036,1,.02);let r=Jr(e,1.98,1.62,.31,5.52,1.06),o=fe(e,-4.24,-1.84,.4);k(o,sn,0,0,0,.86,1.11,.32);let a=k(o,Ts,0,0,.18,.67,.62,.18);Vt(e,"\u96FB\u6E90",-3,-1.82,1.12),i.action("power","\u96FB\u6E90\u3092\u5207\u308A\u66FF\u3048\u308B",o,.95,1.23,()=>{s.power=!s.power,t.fx("click")});let c=[["mhz","\u4E3B\u540C\u8ABF",0,153,159],["fine","\u5FAE\u8ABF\u6574",2,0,9],["trim","\u96D1\u97F3\u6291\u5236",4,0,5]],l=[];for(let[g,v,p,m,_]of c){let E=function(A){if(!s.power)return i.message("\u5DE6\u306E\u8D64\u3044\u30B9\u30A4\u30C3\u30C1\u3067\u96FB\u6E90\u3092\u5165\u308C\u308B");s[g]=et(s[g]+A,m,_),t.fx("click")},M=ya(e,p,-.32,.4,.7);l.push(M),Vt(e,v,p,-1.53,1.68,.41);let y=0;i.action(g,"\u4E0A\u4E0B\u306B\u30C9\u30E9\u30C3\u30B0\u30FB\u30DB\u30A4\u30FC\u30EB\u3067\u8ABF\u6574",M,1.79,1.63,{down:()=>y=0,drag:(A,x,b,P)=>{y+=P+b,Math.abs(y)>.31&&(E(Math.sign(y)),y=0)},wheel:A=>E(-A)})}let h=fe(e,2,-2.25,.36);k(h,sn,0,0,0,3.51,.55,.31),vt(h,"\u901A\u3000\u4FE1",0,0,.17,3.28,.43,"#734537");let u=()=>s.power&&s.mhz===156&&s.fine===8&&s.trim===3,f=He(e,"!#90ffab",4.74,-2.25,.33,.14,.14,.12);i.action("tx","\u901A\u4FE1\u30DC\u30BF\u30F3",h,3.51,.7,()=>{if(t.fx("radio"),!s.power)return i.message("\u96FB\u6E90\u304C\u5165\u3063\u3066\u3044\u306A\u3044");if(u()){i.done("\u89B3\u6E2C\u90E8\u3000\uFF0F\u3000\u56DE\u7DDA\u63A5\u7D9A");return}if(s.mhz===155&&s.fine===4)return i.message(n.day<3?"\u2026\u2026\u56DB\u79D2\u304A\u304D\u306E\u77ED\u3044\u4FE1\u53F7\u3060\u3002":"\u53D7\u4FE1\u8A18\u9332\u300C\u50D5\u3082\u3001\u5BFE\u5FDC\u6E08\u307F\u306B\u3059\u308B\u3093\u3067\u3059\u304B\u300D\u2026\u2026\u4ECA\u306E\u306F\u3001\u50D5\u306E\u58F0\u3060\u3002",5);i.message("\u96D1\u97F3\u3067\u805E\u304D\u53D6\u308C\u306A\u3044\u3002\u53D7\u4FE1\u5F37\u5EA6\u3092\u4E0A\u3052\u3088\u3046")}),i.job.key==="static"&&!i.data.lost&&(s.mhz=155,s.fine=4,s.trim=1,i.data.lost=!0);let d=0;return g=>{let v=Math.min(1,Math.abs(s.mhz-156)*.46+Math.abs(s.fine-8)*.13+Math.abs(s.trim-3)*.16);a.position.y=s.power?.18:-.18,f.visible=u(),c.forEach(([p,m,_,M,y],E)=>l[E].rotation.z=2.14-4.28*(s[p]-M)/(y-M)),r(s.power?s.mhz+"."+s.fine+" MHz  "+Math.round((1-v)*100)+"%":"OFF"),s.power&&(d-=g)<=0&&!i.end&&(d=.17,v&&t.play(2300,570,.33,v*.175,"noise","env"),s.mhz===155&&s.fine===4?t.play(635,580,.115,.08,"triangle","env"):u()&&t.play(412,423,.26,.015,"sine","env")),i.help=s.power?u()?"\u53D7\u4FE1\u826F\u597D\u3002\u901A\u4FE1\u30DC\u30BF\u30F3\u3067\u547C\u3073\u51FA\u3059":"\u6307\u5B9A\u5C40 156.8 MHz\u3000\uFF0F\u3000\u96D1\u97F3\u6291\u5236\u3092\u56DE\u3057\u3066\u53D7\u4FE1\u5F37\u5EA6\u3092\u6700\u5927\u306B\u3059\u308B":"\u96FB\u6E90\u3092\u5165\u308C\u3001\u5C40\u306E\u5468\u6CE2\u6570\u306B\u540C\u8ABF\u3059\u308B"}}function cf(i){let{root:e,data:t,sound:n,job:s,state:r}=i,o=s.work==="repair";w0(e,4085075),Vt(e,"DG\u201341\u3000\u4E3B\u767A\u96FB\u6A5F",-3.94,2.15,2.52,.44);let a=fe(e,-4.27,1,.3);k(a,sn,0,0,0,.87,1.54,.16);let c=k(a,Ts,0,0,.23,.72,.64,.35);vt(a,"\u5165",.8,.43,.18,.45,.4),vt(a,"\u5207",.8,-.43,.18,.45,.4);let l=fe(e,.35,.08,.27);k(l,sn,0,0,0,5.42,4.29,.21);let h=gn(e,"tester",4.14,-.32,.42,3.12),u=Jr(e,4.14,.19,.94,1.16,.55),f=fe(e,3.26,-1.54,.95);le(f,Ts,0,-.23,0,.113,.77),le(f,ws,0,.31,0,.039,.37),Vt(e,"\u691C\u67FB\u68D2",3.45,-2.17,1.51);let d=-1;function g(){t.carry==="probe"?f.position.x=.35+(Number(i.inputKeys.selected.at(-1))-1)*1.54:i.held||(f.position.x=3.26)}let v=()=>{if(o&&!t.open)return i.message("\u30AB\u30D0\u30FC\u306E\u4E0B\u306B\u7AEF\u5B50\u304C\u3042\u308B");if(d<0)return i.message("\u8D64\u3044\u691C\u67FB\u68D2\u306E\u5148\u3092\u4E38\u3044\u7AEF\u5B50\u3078");t.measured=d,n.fx("click"),o&&d===1&&!t.fitted?(t.found=!0,i.message("\uFF22\u3060\u3051\u5C0E\u901A\u304C\u306A\u3044\u3002\u9ED2\u304F\u713C\u3051\u3066\u3044\u308B\u3002")):!o&&d===(r.day===1?1:2)?i.done(r.day===1?"\u5BBF\u820E\u56DE\u8DEF\u3000100 V \uFF0F \u6B63\u5E38":"\u5730\u4E0B\u56DE\u7DDA\u3000\u2212240 V \uFF0F \u9006\u6D41"):o?i.message("\u3053\u306E\u56DE\u8DEF\u306B\u306F\u5C0E\u901A\u304C\u3042\u308B"):i.message("\u5225\u306E\u56DE\u8DEF\u306E\u7AEF\u5B50\u3082\u8ABF\u3079\u3088\u3046")};i.action("probe","\u8D64\u3044\u691C\u67FB\u68D2\u3092\u7AEF\u5B50\u307E\u3067\u30C9\u30E9\u30C3\u30B0",f,.85,1.24,{drag:(x,b)=>{f.position.set(x,b-.42,1.37),d=Math.round((x-.35)/1.54)+1,(d<0||d>2||Math.abs(b+1.12)>.56||Math.abs(x-.35-(d-1)*1.54)>.52)&&(d=-1)},up:()=>{v(),f.position.set(3.26,-1.54,.95),d=-1}});let p;for(let x=0;x<3;x++){let b=(x-1)*1.54;k(l,er,b,.28,.165,1.18,3.4,.096);for(let I of[-.48,.79])k(l,Bn,b,I,.33,.67,.27,.33);Vt(l,["\uFF21\u3000\u706F","\uFF22\u3000\u5BBF","\uFF23\u3000\u4E0B"][x],b,1.46,1.25,.43);let P=Ci(l,b,-1.2,.36,.254,ws);i.action("slot"+x,"\u7AEF\u5B50",P,.55,.55,{keyboardOnly:!0}),x===1&&o?(p=gn(l,"fuse",b,.15,.48,2.12),k(p,2695451,0,.02,.12,.21,.18,.06),i.action("burnt","\u9ED2\u3044\u30D2\u30E5\u30FC\u30BA\u3092\u3064\u307E\u3093\u3067\u5F15\u304D\u51FA\u3059",p,.88,1.5,{drag:(I,D)=>{t.found&&!t.removed&&(p.position.x=I-.35,p.position.y=D-.08)},up:()=>{if(!t.found)return i.message("\u5148\u306B\u30C6\u30B9\u30BF\u30FC\u3067\u5C0E\u901A\u3092\u8ABF\u3079\u308B");i.distance>.82?(t.removed=!0,n.fx("click")):(p.position.set(0,.15,.48),i.message("\u5916\u5074\u307E\u3067\u5F15\u304D\u629C\u304F"))}})):gn(l,"fuse",b,.15,.48,2.12)}if(!o)return a.visible=!1,()=>{g(),u(t.measured===void 0?"V \u2014":["200","100","\u2212240"][t.measured]),i.help="\u691C\u67FB\u68D2\u3092"+(r.day===1?"\u5BBF\u820E\uFF08\u5BBF\uFF09":"\u5730\u4E0B\uFF08\u4E0B\uFF09")+"\u306E\u4E38\u3044\u7AEF\u5B50\u306B\u5F53\u3066\u308B"};let m=fe(e,.35,.08,1.02);k(m,9321519,0,0,0,5.55,4.47,.24);for(let x=0;x<6;x++)k(m,sn,0,-1.2+x*.178,.15,2.52,.067,.06);Vt(m,"\u96FB\u6E90\u3092\u5207\u3063\u3066\u304B\u3089\u958B\u653E",0,.73,3.81,.55);let _=[];t.bolts??=[0,0,0,0];let M=gn(e,"driver",-4.18,-1.25,1.35,1.95);M.rotation.z=Math.PI;let y=gn(e,"fuse",-2.99,-1.45,.54,1.85);i.action("spare","\u4E88\u5099\u3092\uFF22\u306E\u53D7\u3051\u91D1\u5177\u3078\u30C9\u30E9\u30C3\u30B0",y,.75,1.32,{drag:(x,b)=>{t.removed&&y.position.set(x,b,1.24)},up:(x,b)=>{t.removed&&Math.abs(x-.35)<.57&&Math.abs(b-.23)<.83?(t.fitted=!0,n.fx("click")):(y.position.set(-2.99,-1.45,.54),i.message("\u53E4\u3044\u90E8\u54C1\u3092\u629C\u3044\u3066\u540C\u3058\u4F4D\u7F6E\u3078"))}}),i.action("lever","\u4E3B\u96FB\u6E90\u3092\u4E0A\u4E0B\u306B\u64CD\u4F5C",a,1.12,1.73,()=>{t.off?t.closed?(t.started=!0,n.fx("switch"),n.play(42,115,1.72,.24,"triangle"),i.done("\u4E3B\u96FB\u6E90\u5FA9\u5E30\u3000\uFF0F\u3000\u5B9A\u683C\u904B\u8EE2",1.4)):i.message("\u4EA4\u63DB\u3057\u3066\u30AB\u30D0\u30FC\u3092\u9589\u3058\u308B\u307E\u3067\u901A\u96FB\u3067\u304D\u306A\u3044"):(t.off=!0,n.fx("switch"))});let E=[];for(let x=0;x<4;x++)E.push(He(e,"!#75b0bd",-.81+x*.73,1,.93,.045,.124,.045));let A=fe(e,.35,2.44,.44);Vt(A,"\u30AB\u30D0\u30FC\u3092\u9589\u3058\u308B",0,0,3.64,.47),i.action("cover","\u30AB\u30D0\u30FC\u3092\u623B\u3059",A,3.74,.53,()=>{t.closed=!0,t.open=!1,n.fx("metal")}),i.action("panel","\u30AB\u30D0\u30FC\u3092\u5916\u3059",m,5.4,4.35,()=>{t.bolts.every(x=>x===1)&&!t.closed&&(t.open=!0,t.wet=i.elapsed,n.fx("metal"),i.message("\u2026\u2026\u5185\u5074\u304B\u3089\u6D77\u6C34\u304C\u6EF4\u3063\u3066\u3044\u308B\u3002",2.6))});for(let x=0;x<4;x++){let P=function(I){if(!t.off)return i.message("\u307E\u305A\u5DE6\u306E\u4E3B\u96FB\u6E90\u3092\u5207\u308B");t.closed||(t.bolts[x]=et(t.bolts[x]+I,0,1),n.fx("click"))},b=Ci(m,(x%2?1:-1)*2.29,(x<2?1:-1)*1.77,.26,.214,ws);_.push(b),i.action("screw"+x,"\u53CD\u6642\u8A08\u56DE\u308A\u306B\u56DE\u3059\u30FB\u30DB\u30A4\u30FC\u30EB\u4E0A",b,.85,.8,{wheel:I=>P(-I*.5),drag:(I,D,G,Y)=>{let C=I-b.position.x-.35,B=D-b.position.y-.08;P((C*Y-B*G)/Math.max(.06,C*C+B*B)/5)}})}return()=>{for(let x=0;x<4;x++){_[x].rotation.z=t.bolts[x]*5,_[x].visible=t.closed||t.bolts[x]<1;let b=i.inputKeys.keyboard?i.inputKeys.region():i.hit(i.mx,i.my),[P,I]=i.inputKeys.keyboard&&b?i.center(b)||[0,0]:[i.mx,i.my];b?.id==="screw"+x&&t.off&&!t.closed?M.position.set(P+.72,I+.55,1.69):b?.id.startsWith("screw")||M.position.set(-4.18,-1.25,1.35)}E.forEach((x,b)=>{x.visible=!!t.open&&i.elapsed-t.wet<3.3,x.position.y=1.6-((i.elapsed+b*.27)%1)**2*3.77}),c.position.y=t.off&&!t.started?-.41:.41,m.visible=!t.open,A.visible=!!(t.fitted&&t.open),l.visible=!!t.open,p.visible=!t.removed,y.visible=!t.closed,g(),t.carry==="spare"?y.position.set(.35+(Number(i.inputKeys.selected.at(-1))-1)*1.54,.24,1.2):t.fitted?y.position.set(.35,.23,.72):i.held||y.position.set(-2.99,-1.45,.54),u(t.measured===void 0?"\u03A9 \u2014":t.measured===1&&!t.fitted?"OL":"0.3"),i.help=t.off?t.closed?"\u4E3B\u96FB\u6E90\u3092\u5165\u308C\u308B":t.open?t.found?t.removed?t.fitted?"\u30AB\u30D0\u30FC\u3092\u9589\u3058\u3066\u518D\u8D77\u52D5":"\u5DE6\u306E\u4E88\u5099\u3092\u7A7A\u3044\u305F\u91D1\u5177\u306B\u5DEE\u3057\u8FBC\u3080":"\u713C\u3051\u305F\u90E8\u54C1\u3092\u5F15\u304D\u629C\u304F":"\u691C\u67FB\u68D2\u3092\u5404\u7AEF\u5B50\u3078\u3002OL \u306F\u65AD\u7DDA":t.bolts.every(x=>x===1)?"\u30AB\u30D0\u30FC\u3092\u5916\u3059":"\u56DB\u9685\u306E\u30CD\u30B8\u3092\u53CD\u6642\u8A08\u56DE\u308A\u306B\u7DE9\u3081\u308B":"\u4E3B\u96FB\u6E90\u3092\u5207\u308B"}}var S1=["\u30D7\u30E9","\u91D1\u5C5E","\u30AC\u30E9\u30B9"],hf=[4487019,4349308,9791299];function uf(i){let{root:e,data:t,job:n,sound:s}=i,r=n.work==="tie",o=[],a=[],c={can:1,bottle:0,bag:0,glass:2,seal:1}[n.id],l=i.state.partial.open??=[!1,!1,!1];t.tied??=[!1,!1,!1];for(let f=0;f<3;f++){let d=(f-1)*3.64,g=fe(e,d,-1.88,0);He(g,hf[f],0,0,0,1.46,1.12,.94,1);let v=fe(g,0,.69,.36);He(v,sn,0,0,.25,1.28,.37,.52);for(let m of[-1,1])k(v,hf[f],m*1.18,.08,.49,.19,.51,.19).rotation.z=-m*.38;Vt(g,S1[f],0,-.19,1.7,.57,1.03);let p=fe(g,0,.97,.54);for(let m of[-1,1])He(p,hf[f],m*.19,.1,0,.36,.17,.13,0).rotation.z=m*.54;k(p,$r,0,-.06,0,.19,.22,.13),a.push(v),o.push(p),i.action("sack"+f,r?"\u888B\u306E\u53E3\u3092\u6A2A\u306B\u7D5E\u3063\u3066\u7D50\u3076":"\u53E3\u3092\u6A2A\u306B\u5F15\u3044\u3066\u958B\u304F",v,2.86,1.15,{drag:(m,_)=>{Math.abs(m-i.sx)>.63&&(r?t.tied[f]=!0:l[f]=!0,t.sound||(t.sound=!0,s.fx("fold")))},down:()=>t.sound=!1,up:()=>{r&&t.tied.every(Boolean)&&i.done("\u4E09\u3064\u306E\u888B\u3092\u56DE\u53CE\u7BB1\u3078")}})}if(r)return gn(e,"gloves",0,1.4,.22,3.5),()=>{i.help="\u305D\u308C\u305E\u308C\u306E\u888B\u306E\u53E3\u3092\u6A2A\u306B\u7D5E\u308A\u3001\u7D50\u3076",o.forEach((f,d)=>{f.visible=t.tied[d],a[d].scale.x=f.visible?.22:1})};let h=Jc(e,n.id);h.scale.setScalar(3.18),h.position.set(0,1.37,1.3);let u=gn(e,"gloves",-2.61,1.35,1,1.69);return t.yaw??=0,i.action("debris","\u30C9\u30E9\u30C3\u30B0\u3067\u62FE\u3046\u3000\uFF0F\u3000\u30DB\u30A4\u30FC\u30EB\u3067\u56DE\u8EE2",h,2.72,2.65,{wheel:f=>{t.yaw+=f*.52},drag:(f,d,g,v,p)=>{p===2?(t.yaw+=g,h.rotation.x-=v):h.position.set(f,d,1.38)},up:(f,d,g)=>{if(g===2)return;let v=1+Math.round(f/3.64);d<-.57&&d>-3.37&&v>=0&&v<=2&&(v!==c?i.message(n.id==="seal"?"\u7DD1\u9752\u3060\u3002\u91D1\u5C5E\u306E\u672D\u3089\u3057\u3044\u3002":"\u6750\u8CEA\u304C\u9055\u3046\u3002\u56DE\u3057\u3066\u78BA\u304B\u3081\u3088\u3046"):l[v]?(t.put=!0,s.fx("fold"),i.done(n.id==="seal"?"\u300C008\u300D\u2026\u2026\u81EA\u5206\u306E\u8077\u54E1\u756A\u53F7\u3060\u3002":"\u5206\u5225\u3057\u3066\u888B\u306B\u5165\u308C\u305F",n.id==="seal"?2.8:.82)):i.message("\u5148\u306B\u888B\u306E\u53E3\u3092\u6A2A\u306B\u5F15\u3044\u3066\u5E83\u3052\u3088\u3046")),h.position.set(0,1.37,1.3)}}),()=>{h.visible=!t.put,!i.held&&t.picked&&h.position.set(0,1.55,1.38),u.position.x=t.picked?-1.37:-2.61,h.rotation.y=t.yaw,u.rotation.z=.25,a.forEach((f,d)=>{f.scale.x=l[d]?1:.39,f.scale.y=l[d]?1:.37,o[d].visible=!1}),i.help=t.put?"\u56DE\u53CE\u6E08\u307F":"\u6750\u8CEA\u3092\u78BA\u8A8D\u3057\u3001\u888B\u306E\u53E3\u3092\u5E83\u3052\u3066\u5206\u5225\u3059\u308B"}}function A0(i){let{root:e,data:t,sound:n,state:s}=i;t.face??=0,t.tool??="brush";let r=fe(e,-.82,0,0);for(let[m,_,M]of[[3.22,0,6045997],[3.08,.18,Bn],[2.91,.31,er],[2.78,.38,3430752]])le(r,M,0,0,_,m,.28,m,24).rotation.x=Math.PI/2;for(let m=0;m<8;m++)Ci(r,Math.cos(m*.785)*3.07,Math.sin(m*.785)*3.07,.4,.091,sn);let o=96;t.grids||(t.grids=[0,1].map(m=>{let _=Array(o*o).fill("0");for(let M=0;M<(s.day===4?18:27);M++){let y=M*2.4+m,E=48+Math.cos(y)*(7+M*13%34),A=48+Math.sin(y)*(7+M*13%34);for(let x=0;x<_.length;x++){let b=x%o,P=Math.floor(x/o);(b-E)**2+(P-A)**2<(M%2?14:30+10*Math.sin(b*P))&&(b-48)**2+(P-48)**2<45**2&&(_[x]=M%2?"2":"1")}}return _.join("")}));let a=Zn(o,o,()=>{}),c=a.image.getContext("2d"),l=Rt(r,new Zt(5.63,5.63),new kt({map:a,transparent:!0,depthWrite:!1}),0,0,.58),h=[];for(let[m,_,M]of[["brush","\u30D6\u30E9\u30B7\u3000\u5869",1.95],["cloth","\u96D1\u5DFE\u3000\u6C34\u6EF4",.15]]){let y=gn(e,m,4.42,M,.7,1.98);h.push(y),Vt(e,_,4.42,M-.58,2.34,.42);let E=i.action(m,"\u6E05\u6383\u7528\u5177\u3092\u6301\u3064",[4.42,M-.2],2.58,1.53,()=>{t.tool=m,n.fx("page")});E.model=y}let u=ya(e,4.42,-1.85,.3,.58);Vt(e,"\u88CF\u8FD4\u3059",4.42,-2.78,1.82,.43);let f=0,d=0,g=-1,v=!0;i.action("turn","\u30EC\u30F3\u30BA\u3092\u88CF\u8FD4\u3059",u,1.6,1.58,()=>{t.face=1-t.face,f=.49,v=!0,n.fx("metal")});function p(m,_){if(f>0)return;let M=t.grids[t.face].split(""),y=Math.round((m+.82)/5.63*o+48),E=Math.round(48-_/5.63*o),A=t.tool==="brush"?"1":"2";for(let P=-9;P<=9;P++)for(let I=-9;I<=9;I++){let D=(E+I)*o+y+P;y+P>=0&&y+P<o&&M[D]===A&&P*P+I*I<=81&&(M[D]="0")}i.elapsed-g>.13&&(g=i.elapsed,n.fx("wipe"));let x=M.join(""),b=x.split(A).length-1;t.grids[t.face]=b<=10?x.replaceAll(A,"0"):x,v=!0,s.day===4&&!t.seen&&t.face===1&&(t.seen=!0,d=.72),t.grids.every(P=>!/[12]/.test(P))&&i.done("\u5149\u306E\u8F2A\u90ED\u304C\u623B\u3063\u305F")}return i.action("lens","\u5DE6\u30DC\u30BF\u30F3\u3092\u62BC\u3057\u3066\u62ED\u304F",r,5.8,5.8,{down:p,drag:(m,_,M,y)=>{let E=Math.ceil(Math.hypot(M,y)/.24);for(let A=1;A<=E;A++)p(m-M+A*M/E,_-y+A*y/E)}}),m=>{if(f=Math.max(0,f-m),r.scale.x=Math.max(.03,Math.abs(Math.cos(f*6.41))),d>0&&(v=!0,d-=m),v){v=!1,c.clearRect(0,0,o,o),d>0&&(c.fillStyle="#061418d4",c.beginPath(),c.ellipse(55,36,6,9,0,0,7),c.fill(),c.fillRect(45,45,20,29));for(let y=0;y<96;y+=4)c.strokeStyle="#7cc5bf51",c.beginPath(),c.arc(48,48,y/2,0,7),c.stroke();let M=t.grids[t.face];for(let y=0;y<M.length;y++)M[y]!=="0"&&(c.fillStyle=M[y]==="1"?y%3?"#ecdfc1":"#cbb395":y%7?"#66b7df":"#cff6ff",c.fillRect(y%o,Math.floor(y/o),1,1));a.needsUpdate=!0}h.forEach((M,y)=>{let E=y===0==(t.tool==="brush"),A=E&&(i.held?.id==="lens"||i.inputKeys.keyboard&&i.inputKeys.selected==="lens"),[x,b]=i.inputKeys.keyboard?t.cursor:[i.mx,i.my];M.position.set(A?x+.32:4.42,A?b+.29:1.95-1.8*y,A?1.55:.7),M.rotation.z=E?.21:0});let _=M=>/[12]/.test(t.grids[M])?"\u672A\u6E05\u6383":"\u6E08";i.help=(t.face?"\u88CF\u9762":"\u8868\u9762")+"\u3000\uFF0F\u3000"+(t.tool==="brush"?"\u30D6\u30E9\u30B7\u3067\u767D\u3044\u5869\u3092\u843D\u3068\u3059":"\u96D1\u5DFE\u3067\u9752\u3044\u6C34\u6EF4\u3092\u62ED\u3046")+"\u3000\u3000\u8868 "+_(0)+" \u30FB \u88CF "+_(1)}}function E0(i){let{data:e,root:t,sound:n}=i,s=fe(t),r=fe(t),o=fe(r,0,.68,.18),a=fe(t,0,.12,1.32);k(t,5256997,0,0,-1.52,11.5,5.88,.41);for(let u=-4;u<=4;u++)k(t,8740932,u*1.24,0,-1.28,1.19,5.66,.16);function c(u,f,d,g,v,p){k(u,7684905,f,d,g,v,p,.64);for(let m of[-1,1]){k(u,10909772,f+m*v*.41,d,g+.35,.23,p+.04,.12),k(u,10054718,f,d+m*p*.41,g+.36,v+.04,.22,.12);for(let _ of[-1,1])Ci(u,f+m*v*.41,d+_*p*.41,g+.44,.075,sn)}}c(s,0,0,1.72,4.78,4.55),Vt(s,"\u89B3\u6E2C\u6A5F\u6750\u3000\uFF0F\u3000\u53D6\u6271\u6CE8\u610F",0,0,3.35,.58,2.34),s.position.x=e.moved?-3.71:0,k(r,sn,0,0,-.82,3.97,3.64,.7),c(o,0,-.63,-.56,3.88,3.47),Vt(o,"\u4F50\u3000\u4F2F",0,-.68,1.46,.52,.01);for(let u=0;u<8;u++)Rt(a,new qn(1.15-u*.094,.082,5,16),12358752,0,0,u*.04);let l=fe(t,.22,-.28,.36);Rt(l,new qn(.22,.066,5,12),Bn,0,0,0),k(l,Bn,.59,0,0,.81,.113,.105),k(l,Bn,.91,-.085,0,.17,.24,.1);let h=[];for(let[u,f]of["\u624B\u7D19","\u624B\u5E33","\u5199\u771F"].entries()){let d=fe(t,(u-1)*1.16,0,.05);k(d,u===1?7751224:$r,0,0,0,1.07,1.57,.13),u===2&&(k(d,8361364,0,.24,.09,.93,.84,.056),k(d,3496035,0,.046,.13,.93,.47,.067)),vt(d,f,0,-.42,.15,.81,.34),h.push(d),i.action("doc"+u,"\u624B\u306B\u53D6\u3063\u3066\u8ABF\u3079\u308B",d,1.11,1.78,()=>{e["read"+u]=!0,n.fx("page"),i.message(["\u300C\u6BCD\u3055\u3093\u3078\u3002\u65E5\u66DC\u306E\u8239\u3067\u5E30\u308B\u3002\u99C5\u3067\u5F85\u3063\u3066\u3066\u300D","\u88CF\u8868\u7D19\u306B\u4E03\u65E5\u9593\u306E\u8A18\u9332\u304C\u6B8B\u3063\u3066\u3044\u308B\u3002","\u65E5\u4ED8\u304C\u9055\u3046\u306E\u306B\u3001\u540C\u3058\u6D77\u304C\u5199\u3063\u3066\u3044\u308B\u3002"][u],2.6),e.read0&&e.read1&&e.read2&&i.done("\u624B\u7D19\u3068\u5199\u771F\u3092\u53D6\u308A\u51FA\u3057\u305F\u3002\u624B\u5E33\u3092\u958B\u3053\u3046\u3002",1.7)})}return i.action("lid","\u4E0A\u3078\u5F15\u3044\u3066\u84CB\u3092\u958B\u3051\u308B",o,4,4.5,{drag:(u,f)=>{if(!e.key)return i.message("\u7E04\u306E\u4E0B\u306B\u4F55\u304B\u3042\u308B");f-i.sy>.84&&(e.open=!0,n.fx("wood"))}}),i.action("key","\u5C0F\u3055\u306A\u9375\u3092\u62FE\u3046",l,2.15,.82,()=>{e.key=!0,n.fx("click")}),i.action("rope","\u90AA\u9B54\u306A\u7E04\u3092\u53F3\u3078\u79FB\u3059",a,2.55,2.55,{drag:(u,f)=>{a.position.x=et(u,0,4),u>2.3&&(e.rope=!0)},up:()=>{a.position.x=e.rope?4:0,n.fx("wipe")}}),i.action("crate","\u6728\u7BB1\u3092\u5DE6\u3078\u5F15\u304F",s,4.84,4.6,{drag:(u,f,d)=>{s.position.x=et(s.position.x+d,-4,0),s.position.x<-2.98&&(e.moved=!0)},up:()=>{s.position.x=e.moved?-3.71:0,n.fx("wood")}}),()=>{if(e.lift&&!i.held){let u=e.moved?a:s;u.position.x=(e.moved?1:-1)*e.offset}s.position.y=e.lift&&!e.moved?.24:0,a.position.y=e.lift&&e.moved?.42:.12,a.visible=!!e.moved&&!e.rope,l.visible=!!e.rope&&!e.key,o.visible=!e.open,h.forEach((u,f)=>{u.visible=!!e.open,u.position.y=e["read"+f]?-1.69:0,u.rotation.z=e["read"+f]?.22:0}),i.help=e.moved?e.rope?e.key?e.open?"\u4E2D\u306E\u4E09\u70B9\u3092\u624B\u306B\u53D6\u308B":"\u84CB\u3092\u4E0A\u306B\u5F15\u3044\u3066\u958B\u3051\u308B":"\u843D\u3061\u3066\u3044\u308B\u9375\u3092\u62FE\u3046":"\u7E04\u3092\u53F3\u3078\u5916\u3059":"\u6728\u7BB1\u3092\u5DE6\u306B\u305A\u3089\u3057\u5965\u3092\u8ABF\u3079\u308B"}}function R0(i){let{data:e,job:t,root:n,sound:s,state:r}=i,o=xi.indexOf(t.key),a=[90,270,0][o],c=[[43,0],[-43,0],[0,-44]][o],l=[0,1,2].map(C=>Ot(c[0]+1.32*Math.sin(C*2.094),c[1]+1.32*Math.cos(C*2.094))),h=l.map(C=>Math.round((Math.max(...l)-C)*6)+1),u=xi.some(C=>qe(r,C));e.legs??=h.map((C,B)=>u&&B===0?C:0),e.az??=[40,320,30][o];let f=[],d=[],g=fe(n,-1.4,1.35,.22);k(g,Bn,0,0,0,3.83,1.71,.64),k(g,sn,0,0,.36,3.62,1.49,.15);let v=fe(g,-.91,.03,.51);k(v,12509337,0,0,0,1.53,.53,.08);for(let C of[-.19,.19])k(v,sn,C,0,.06,.031,.54,.02);let p=He(v,16644561,0,0,.12,.128,.162,.11),m=ya(g,.91,0,.58,.57),_=Jr(n,4.42,1.94,.71,2.92,.91),M=le(g,er,0,1,0,.43,.36),y=k(g,Ts,0,1.26,0,.16,.15,.78),E=fe(n,-1.4,-.24,1);gn(E,"kit",0,0,0,4.14),Vt(E,"\u8A2D\u7F6E\u4F4D\u7F6E",0,-1.44,2.74,.48),i.action("place","\u30B1\u30FC\u30B9\u3092\u5730\u9762\u3078\u4E0B\u308D\u3059",E,4,3,{drag:(C,B)=>{i.sy-B>.76&&(e.placed=!0,s.fx("metal"))}});let A=()=>h.every((C,B)=>C===e.legs[B]);for(let C=0;C<3;C++){let se=function(Ee){e.spread&&(e.legs[C]=et(e.legs[C]+Ee,0,10),s.fx("click"))},B=-1.4+(C-1)*2.25,K=fe(n,B,-2.16+h[C]*.18,.23);k(K,6116423,0,-.35,-.29,2.19,.43,.31);let H=le(n,ws,B,0,0,.115,1),ae=le(n,sn,B,0,0,.083,1),Z=Ci(n,B,-.5,.54,.22,Bn),ne=Jr(n,B,-2.78,.54,1.67,.52);f.push({x:B,foot:K,upper:H,lower:ae,bolt:Z,display:ne}),i.action("leg"+C,"\u30DB\u30A4\u30FC\u30EB\u4E0A\u3067\u4F38\u3070\u3059\u30FB\u4E0B\u3067\u7E2E\u3081\u308B",Z,.95,1.03,{wheel:Ee=>se(-Ee)})}let x=fe(n,-1.4,-.28,1.07);Vt(x,"\u811A\u3092\u958B\u304F\u3000\u2194",0,0,3,.62),i.action("spread","\u6A2A\u306B\u5F15\u3044\u3066\u4E09\u811A\u3092\u5E83\u3052\u308B",x,3.2,.99,{drag:C=>{Math.abs(C-i.sx)>1&&(e.spread=!0,s.fx("click"))}}),i.action("az","\u30DB\u30A4\u30FC\u30EB\u3067\u30BB\u30F3\u30B5\u30FC\u3092\u56DE\u3059",m,1.36,1.36,{wheel:C=>{e.az=(e.az-10*C+360)%360,s.fx("click")}});let b=fe(n,3.42,-1.66,.78);le(b,Bn,0,.29,0,.113,.34),le(b,er,0,-.03,0,.204,.49);let P=le(n,sn,0,0,.42,.049,1),I=[];for(let C=0;C<3;C++){let B=3.3+C*1.14,K=Ci(n,B,.47,.66,.284,[Ts,er,Bn][C]);i.action("port"+C,"\u7AEF\u5B50",K,.6,.6,{keyboardOnly:!0}),Vt(n,["\u8D64","\u7DD1","\u9EC4"][C],B,-.16,.82,.4),I.push(B)}let D=Ci(n,5.53,-1.62,.72,.44,Ts);Vt(n,"\u96FB\u6E90",5.53,-2.41,1.39,.46),i.action("lead","\u7DD1\u306E\u30D7\u30E9\u30B0\u3092\u540C\u3058\u8272\u306E\u7AEF\u5B50\u3078",b,.88,1.13,{drag:(C,B)=>{b.position.set(C,B,1)},up:(C,B)=>{e.cable=Math.abs(C-I[1])<.45&&Math.abs(B-.47)<.46,e.cable?(s.fx("click"),b.position.set(I[1],.47,1)):(i.message("\u7DD1\u306E\u7AEF\u5B50\u306B\u63A5\u7D9A\u3059\u308B"),b.position.set(3.42,-1.66,.78))}});let G=()=>e.spread&&A()&&e.az===a&&e.cable;i.action("boot","\u96FB\u6E90\u3092\u5165\u308C\u3066\u6CE2\u9AD8\u3092\u8AAD\u3080",D,1,1,()=>{if(!G())return i.message("\u6C34\u5E73\u30FB\u6307\u5B9A\u65B9\u4F4D\u30FB\u7DD1\u306E\u30B1\u30FC\u30D6\u30EB\u3092\u78BA\u8A8D");e.boot=!0,D.rotation.z=1.57,s.fx("radio"),i.done(o===2?"\u53D7\u4FE1\u3000\uFF0F\u3000\u9707\u6E90\u306F\u5CF6\u306E\u771F\u4E0B\u2026\u2026\uFF1F":"\u53D7\u4FE1\u3000\uFF0F\u3000\u6E2C\u5B9A\u30C7\u30FC\u30BF\u3092\u4FDD\u5B58",1.84)});let Y=gn(n,"wrench",-5.38,-.36,1.03,1.73);return()=>{let C=e.legs.map((ae,Z)=>ae-h[Z]);E.visible=!e.placed,g.visible=!!e.placed,x.visible=e.placed&&!e.spread,f.forEach(({x:ae,foot:Z,upper:ne,lower:se,bolt:Ee,display:Ge},T)=>{let F=e.spread?ae:-1.4+(T-1)*.32,z=-2.16+h[T]*.18-C[T]*.155;ne.visible=se.visible=!!e.placed,Ee.visible=!!e.spread;let q=(ce,Ne,Ue,De,Xe)=>{ce.position.x=(Ne+De)/2,ce.position.y=(Ue+Xe)/2,ce.scale.y=Math.hypot(De-Ne,Xe-Ue),ce.rotation.z=-Math.atan2(De-Ne,Xe-Ue)},J=(F-1.4)*.5;q(ne,-1.4,.68,J,-.38),q(se,J,-.38,F,z),Ee.position.x=J,Ee.rotation.z=e.legs[T]*.52,Ge(e.spread?C[T]===0?"\u6C34\u5E73":C[T]<0?"\u77ED "+-C[T]:"\u9577 "+C[T]:"\u2014")});let B=i.inputKeys.keyboard?i.inputKeys.region():i.hit(i.mx,i.my);Y.visible=!!e.spread,Y.position.x=B?.id.startsWith("leg")?B.node.position.x-.31:-5.38,p.position.x=et((C[2]-C[0])*.17,-.6,.6),p.position.y=et((C[1]-(C[0]+C[2])/2)*.09,-.15,.15),g.rotation.z=(C[2]-C[0])*.048,m.rotation.z=-e.az*Math.PI/180,y.rotation.y=m.rotation.z,e.carry==="lead"?b.position.set(I[Number(i.inputKeys.selected.at(-1))],-.12,1):i.held||b.position.set(...e.cable?[I[1],.47,1]:[3.42,-1.66,.78]);let K=b.position.x-2.56,H=b.position.y+2.43;P.scale.y=Math.hypot(K,H),P.position.set(2.56+K/2,-2.43+H/2,.64),P.rotation.z=-Math.atan2(K,H),_(e.boot?["1.24 m","0.61 m","\u2212134 m"][o]:e.az+"\xB0 / "+a+"\xB0"),i.help=e.placed?e.spread?A()?e.az!==a?"\u53F3\u306E\u30C0\u30A4\u30E4\u30EB\u3067\u65B9\u4F4D\u3092 "+a+"\xB0 \u306B\u5408\u308F\u305B\u308B":e.cable?"\u96FB\u6E90\u3092\u5165\u308C\u3066\u53D7\u4FE1\u3092\u78BA\u8A8D":"\u7DD1\u306E\u30D7\u30E9\u30B0\u3092\u540C\u8272\u306E\u7AEF\u5B50\u306B\u633F\u3059":"\u4E09\u672C\u306E\u811A\u3092\u4F38\u7E2E\u3057\u3066\u6C34\u6E96\u5668\u3092\u4E2D\u592E\u3078":"\u652F\u67F1\u3092\u5DE6\u53F3\u306B\u5E83\u3052\u308B":"\u30B1\u30FC\u30B9\u3092\u5730\u9762\u306B\u4E0B\u308D\u3059"}}function C0(i){let{root:e,state:t,data:n,sound:s}=i,r=t.day===2?2:5;k(e,7819320,0,0,0,13.41,6.8,.26);for(let p of[-6.49,6.49])k(e,5517091,p,0,.18,.18,6.74,.12);let o=[];n.positions??=r===2?[[-3.18,0],[3.18,0]]:[[-4.15,1.52],[0,1.52],[4.15,1.52],[-2.14,-1.36],[2.14,-1.36]],n.marked??=[];let a=[],c=fe(e,5.41,-2.63,7.1);We(c,Bn,[0,0,0],[1,.78,0],.064),We(c,3353897,[0,0,0],[-.15,-.114,0],.04),Vt(e,"\u925B\u7B46",5.69,-2.96,1.13,.41);let l=Zn(256,144,()=>{}),h=l.image.getContext("2d"),u=Rt(e,new Zt(8.8,4.95),new kt({map:l,transparent:!0,depthWrite:!1}),0,.2,6.8);function f(p,m){let _=(p/8.8+.5)*256,M=(.5-(m-.2)/4.95)*144,y=a.at(-1);y&&(h.strokeStyle="#a6231e",h.lineWidth=1.9,h.beginPath(),h.moveTo(...y),h.lineTo(_,M),h.stroke(),l.needsUpdate=!0),a.push([_,M]),a.length%5===0&&s.fx("pencil")}function d(p){if(a.length<4)return;let m=a.map(I=>I[0]),_=a.map(I=>I[1]),M=Math.min(...m),y=Math.max(...m),E=Math.min(..._),A=Math.max(..._),x=t.frames?.[p+1]||[.5,p===1?.62:.5];if(!(Math.hypot(m[0]-m.at(-1),_[0]-_.at(-1))<Math.max(20,(y-M)*.52)&&y-M>16&&A-E>9&&y-M<237))return i.message("\u8D64\u925B\u7B46\u3067\u5C0F\u3055\u304F\u4E00\u5468\u3001\u59CB\u70B9\u307E\u3067\u623B\u305D\u3046\u3002");if(p===0)return i.message("\u521D\u65E5\u306F\u305F\u3060\u306E\u6CE2\u3060\u3002\u5225\u306E\u65E5\u306B\u4F55\u304C\u5909\u308F\u3063\u305F\uFF1F");if(x[0]*256<M-11||x[0]*256>y+11||x[1]*144<E-10||x[1]*144>A+10)return i.message(E<40?"\u7A7A\u3058\u3083\u306A\u3044\u3002\u6C34\u9762\u306E\u4E0B\u3092\u898B\u3088\u3046\u3002":"\u4E2D\u592E\u306B\u4F4D\u7F6E\u3092\u5408\u308F\u305B\u3066\u898B\u76F4\u305D\u3046\u3002");n.marked.includes(p)||n.marked.push(p),n["ink"+p]=a.slice(0,360);let P=["","\u4E8C\u65E5\u76EE\u3060\u3051\u3001\u6D77\u306E\u4E2D\u306B\u5E2F\u306E\u3088\u3046\u306A\u5F71\u3002","\u767D\u3044\u50B7\u304C\u3042\u308B\u3002\u5F71\u306E\u4E2D\u5FC3\u3067\u8DF3\u306D\u305F\u3093\u3060\u3002","\u540C\u3058\u6D77\u57DF\u306B\u3001\u4ECA\u306F\u4F55\u3082\u3044\u306A\u3044\u3002","\u3053\u3053\u3060\u3051\u76F4\u7DDA\u3060\u3002\u6CE2\u306B\u89D2\u306A\u3093\u3066\u3067\u304D\u308B\u304B\uFF1F"][p];i.message(P,3.1),n.marked.includes(1)&&(r===2||n.marked.includes(2))&&i.done(P,2.1)}function g(p){if(n.zoom=p,h.clearRect(0,0,256,144),n["ink"+p]){h.strokeStyle="#a6231e",h.lineWidth=2,h.beginPath();for(let m of n["ink"+p])h.lineTo(...m);h.stroke()}l.needsUpdate=!0,s.fx("page")}for(let p=0;p<r;p++){let m=fe(e),_=r===2?5.89:3.92;k(m,$r,0,-.023,0,1.04,.684,.025);let M=new $o().load(t.photos[p]);M.colorSpace=rn,M.magFilter=Nt,Rt(m,new Zt(1,.5625),new kt({map:M}),0,0,.018),vt(m,"\u7B2C "+(p+1)+" \u65E5",0,-.322,.021,.32,.072,"#e5dbb8","#29251e"),o.push(m),i.action("photo"+p,"\u30C9\u30E9\u30C3\u30B0\u3067\u79FB\u52D5\u30FB\u30AF\u30EA\u30C3\u30AF\u3067\u62E1\u5927",m,_,_*.68,{drag:(y,E,A,x)=>{n.zoom==null&&(n.positions[p]=[et(n.positions[p][0]+A,-5.4,5.4),et(n.positions[p][1]+x,-2.23,2.23)])},up:()=>{i.distance<.15&&g(p)}})}i.zoom=g,i.markAt=(p,m)=>{a=[],h.clearRect(0,0,256,144);for(let _=0;_<=32;_++)f(p+.46*Math.cos(_*Math.PI/16),m+.46*Math.sin(_*Math.PI/16));d(n.zoom)},n.zoom!=null&&g(n.zoom);let v=fe(e,0,.2,7);return i.action("enlarge","\u5DE6\u30C9\u30E9\u30C3\u30B0\u3067\u56F2\u3080\u3000\uFF0F\u3000\u30AF\u30EA\u30C3\u30AF\u3067\u673A\u306B\u623B\u3059",v,13,6.67,{down:(p,m)=>{a=[],h.clearRect(0,0,256,144),l.needsUpdate=!0,f(p,m)},drag:(p,m)=>f(p,m),up:()=>{i.distance<.25?g(null):d(n.zoom)}}),()=>{let p=n.zoom!=null;u.visible=v.visible=p,o.forEach((M,y)=>{let E=n.zoom===y;M.scale.setScalar(E?8.8:r===2?5.89:3.92),M.position.set(...E?[0,.2]:n.positions[y],E?5:.4+y*.19)});let[m,_]=i.inputKeys.keyboard?n.cursor:[i.mx,i.my];c.position.set(p?m+.15:5.41,p?_+.114:-2.54,7.1),i.help=p?"\u7B2C "+(n.zoom+1)+"\u65E5\u3000\u8D64\u925B\u7B46\u3067\u7570\u5909\u306E\u4E2D\u5FC3\u3092\u56F2\u3080":r===2?"\u4E8C\u679A\u306E\u6D77\u3092\u898B\u6BD4\u3079\u3066\u3001\u5F71\u306E\u3042\u308B\u5199\u771F\u3092\u624B\u306B\u53D6\u308B":"\u4E8C\u65E5\u76EE\u306E\u5F71\u3068\u4E09\u65E5\u76EE\u306E\u9BE8\u3092\u305D\u308C\u305E\u308C\u56F2\u3080\u3000\u3000\u78BA\u8A8D "+n.marked.filter(M=>[1,2].includes(M)).length+" / 2"}}var Bn=13080916,ws=9016716,sn=1648682,Ts=10304041,$r=14866098,er=3627345;function Vt(i,e,t,n,s,r=.46,o=.52){return k(i,sn,t,n,o-.05,s+.06,r+.06,.09),vt(i,e,t,n,o+.005,s,r,"#213637","#ffefc2")}function Ci(i,e,t,n,s,r){let o=fe(i,e,t,n);return le(o,r,0,0,0,s,.22,s,12).rotation.x=Math.PI/2,k(o,sn,0,0,.12,s*1.6,s*.23,.035),o}function ya(i,e,t,n,s=.54){let r=fe(i,e,t,n);le(r,ws,0,0,0,s*1.14,.13,s*1.14,14).rotation.x=1.57,le(r,sn,0,0,.17,s,.33,s,12).rotation.x=1.57;for(let o=0;o<12;o++){let a=o*Math.PI/6;k(r,4543831,Math.sin(a)*s*.91,Math.cos(a)*s*.91,.27,.074,.095,.18).rotation.z=-a}return k(r,$r,0,s*.54,.35,.056,s*.68,.045),r}function Jr(i,e,t,n,s,r){let o=Zn(384,Math.round(384*r/s),()=>{}),a=o.image.getContext("2d"),c=Rt(i,new Zt(s,r),new kt({map:o}),e,t,n),l="";return(h,u="#b6ffcc")=>{if(l===h+u)return;l=h+u;let f=o.image.height;a.fillStyle="#102426",a.fillRect(0,0,384,f),a.font="bold "+Math.round(f*.66)+"px monospace",a.textAlign="center",a.textBaseline="middle",a.fillStyle=u,a.fillText(h,192,f*.53,368),o.needsUpdate=!0}}var w1={rack:S0,radio:T0,volts:cf,repair:cf,trash:uf,tie:uf,store:E0,tripod:R0,clean:A0,desk:C0},va=class{constructor(e,t,n,s,r,o){this.sound=s,this.job=e,this.state=t,this.write=r,this.finish=o,this.data=t.partial[e.key]??={},this.regions=[],this.elapsed=0,this.mx=this.my=0,this.scene=new Gi,this.camera=new Wi(-8,8,4.5,-4.5,.05,70),this.camera.position.z=28;let a=new ks(16771796,2.55);a.position.set(-4,7,8),this.scene.add(a,new zs(16774874,9346467,1.72)),this.root=fe(this.scene),this.root.position.y=-7,this.ring=Rt(this.scene,new Ko(.126,.14,24),new kt({color:11992901,depthTest:!1,transparent:!0}),0,0,18),this.ring.renderOrder=30,this.from=n.cam.position.clone(),this.to=this.from.clone().addScaledVector(n.cam.getWorldDirection(new $t),.32),e.work==="trash"&&(this.to.y-=.73),this.world=n.cam,this.inputKeys=new Qc(this),this.update=w1[e.work](this),Mt("bench"),this.inputKeys.sync(),this.frame(0)}action(e,t,n,s,r,o){let a={id:e,hint:t,node:n,width:s,height:r,...typeof o=="function"?{down:o}:o};return this.regions.push(a),a}center(e){let t=e.node;if(Array.isArray(t))return t;for(let n=t;n;n=n.parent)if(!n.visible)return null;return t.getWorldPosition(new $t).toArray()}get targets(){return this.regions.flatMap(e=>{let t=this.center(e);return t?[{id:e.id,x:t[0],y:t[1],w:e.width,h:e.height}]:[]})}hit(e,t){for(let n=this.regions.length-1;n>=0;n--){let s=this.regions[n];if(s.keyboardOnly&&!this.data.carry)continue;let r=this.center(s);if(r&&Math.abs(r[0]-e)<s.width/2&&Math.abs(r[1]-t)<s.height/2)return s}}point(e,t,n,s=0,r=0){if(this.elapsed<.34||this.end)return;let o=t-this.mx,a=n-this.my,c=this.inputKeys.pointer(e,this.hit(t,n),t,n);if(this.mx=t,this.my=n,e==="down"){if(c?.keyboardOnly){this.inputKeys.confirm(),this.update(0),this.inputKeys.sync(),this.write();return}this.held=c,this.button=r,this.sx=t,this.sy=n,this.distance=0,c?.down?.(t,n,r)}else e==="move"?(this.distance+=Math.hypot(o,a),this.held?.drag?.(t,n,o,a,this.button)):e==="up"?(this.held?.up?.(t,n,this.button),this.held=null):s&&(this.inputKeys.keyboard?this.inputKeys.adjust(-s):c?.wheel?.(s,t,n));this.disposed||(this.update(0),this.inputKeys.sync(),e!=="move"&&this.write())}input(e,t){let n=(t.clientX-innerWidth/2)/this.unit,s=(innerHeight/2-t.clientY)/this.unit;this.point(e,n,s,Math.sign(t.deltaY||0),t.button)}message(e,t=2){this.note=e,this.until=this.elapsed+t}done(e="\u4F5C\u696D\u5B8C\u4E86",t=.83){this.end||(this.message(e,t+1),this.end=this.elapsed+t,this.data.finished=!0,this.sound.fx("check"))}frame(e){this.elapsed+=e;let t=1-(1-et(this.elapsed/.38,0,1))**3;this.root.position.y=-7*(1-t),this.world.position.lerpVectors(this.from,this.to,t),this.unit=Math.min(innerWidth/14.8,innerHeight/9);let n=this.camera;n.right=innerWidth/this.unit/2,n.left=-n.right,n.top=innerHeight/this.unit/2,n.bottom=-n.top,n.updateProjectionMatrix(),this.update(e),this.data.finished&&!this.end&&this.done();let s=this.inputKeys.paint();this.dirty&&(this.elapsed>=(this.nextSave||0)||this.end)&&(this.write(),this.nextSave=this.elapsed+.45,this.dirty=!1);let r=this.held||this.hit(this.mx,this.my),o=this.inputKeys.mouseUsed&&!this.inputKeys.keyboard&&r?.id===this.inputKeys.selected?typeof r.hint=="function"?r.hint():r.hint:"",a=this.elapsed<this.until?this.note:this.help,c=Ke("bench"),l="<strong>"+this.job.label+"</strong><small>"+[s,o].filter(Boolean).join("\u3000\uFF0F\u3000")+"</small><span>"+a+"</span>";this.content!==l&&(this.content=l,c.innerHTML=l),this.end&&this.elapsed>=this.end&&this.finish()}dispose(){this.disposed=!0,this.world.position.copy(this.from),this.scene.traverse(e=>{let t=e.material;t?.map&&!t.flatShading&&(t.map.dispose(),t.dispose()),(e.geometry?.type==="RingGeometry"||e.geometry?.type==="PlaneGeometry"&&e.geometry.parameters.width!==1||e.geometry?.type==="TorusGeometry")&&e.geometry.dispose()}),this.ring.material.dispose(),Mt("bench",!1)}};var T1=["","\u5317\u306E\u4E09\u811A\u306F\u6E05\u6383\u3068\u624B\u9806\u78BA\u8A8D\u306E\u5F8C\u306B\u4F7F\u7528\u3002","\u897F\u6D5C\u3067\uFF15\u70B9\u3092\u5206\u5225\u3057\u3001\u5009\u5EAB\u524D\u306E\u56DE\u53CE\u7BB1\u3078\u3002","\u505C\u96FB\u306B\u5099\u3048\u3001\u4E88\u5099\u54C1\u306F\u671D\u306E\u3046\u3061\u306B\u643A\u884C\u3002","\u5009\u5EAB\u306E\u8377\u306F\u7C97\u96D1\u306B\u6271\u308F\u306A\u3044\u3053\u3068\u3002","\u4E09\u5730\u70B9\u3092\u597D\u304D\u306A\u9806\u306B\u3002\u6700\u5F8C\u306E\u4E00\u53F0\u3067\u81EA\u52D5\u540C\u671F\u3002","\u64AE\u5F71\u306F\u65E5\u6CA1\u5F8C\u3002\u6DF7\u4FE1\u6642\u306F\u518D\u540C\u8ABF\u3002","\u5317\u5074\u306E\u5730\u9762\u304C\u7DE9\u3093\u3067\u3044\u307E\u3059\u3002\u8DB3\u5143\u306B\u6CE8\u610F\u3002"],ts=0,tr=!1;function eh(i){return Ji(i).filter(e=>Xu(i,e))}var _i=5;function ff(i){return Math.max(1,Math.ceil(eh(i).length/_i))}function I0(i){ts=Math.max(0,eh(i).findIndex(e=>e.key===i.pin)),tr=!1,P0(i)}function P0(i){let e=eh(i),t=Math.floor(ts/_i),n=[...new Set([...Js(i),...i.bag])],s=t===ff(i),r=s?[]:e.slice(t*_i,t*_i+_i),o=e[ts],a=o?.pre.filter(u=>!qe(i,u)).map(u=>Hu(i,u).label),c=s?"\u91D1\u306E\u5370\u304C\u3042\u308B\u68DA\u306E\u5099\u54C1\u3092\u6301\u3061\u51FA\u3059\u3002\u5C31\u5BDD\u6642\u306B\u81EA\u52D5\u3067\u8FD4\u5374\u3002":tr?(qe(i,o.key)?"\u5B8C\u4E86":a.length?"\u5148\u306B\u3000"+a.slice(0,2).join("\u3001")+(a.length>2?" \u307B\u304B "+(a.length-2)+" \u4EF6":""):"\u6848\u5185\u4E2D\u3000"+o.label)+"<br>\u5FC5\u8981\u54C1\u3000"+(o.need.map(u=>dn[u]).join("\u3001")||"\u306A\u3057"):"";Ke("paper").classList.toggle("compact",n.length>6),si(["AD","\u30DA\u30FC\u30B8"],!s&&r.length>1&&["WS","\u696D\u52D9"],!s&&["E",tr?"\u4E00\u89A7":"\u8A73\u7D30"],["Tab","\u3057\u307E\u3046"],["Escape","\u623B\u308B"]);let l=i.day===4&&!qe(i,"store"),h=i.day===3&&qe(i,"photo")?"\u505C\u96FB\u767A\u751F\u3000\u4FEE\u7406\u30FB\u706F\u706B\u78BA\u8A8D\u3092\u8FFD\u52A0":i.day===4&&qe(i,"store")?"\u6B8B\u7559\u54C1\u3092\u7167\u5408\u3059\u308B\u3053\u3068":i.day===7&&qe(i,"report")?"\u5317\u306E\u6D77\u5E95\u3078\u3002\u8FCE\u3048\u306F\u4E0B\u3067\u5F85\u6A5F\u3002":"";Ke("paper").innerHTML="<article><header>\u51EA\u5F85\u3061\u706F\u53F0\u3000\u696D\u52D9\u6307\u793A\u66F8<em>\u89B3\u6E2C\u90E8<br>\u7BA1\u7406\u5370</em></header><div>\u52E4\u52D9\u65E5\u3000\u3000\u7B2C "+i.day+" \u65E5\u3000\u3000\u3000\u3000\u62C5\u5F53\u3000\u81E8\u6642\u8077\u54E1\u3000\u3000\u3000\u3000\u7121\u7DDA 156.8 MHz</div><section><div><b>\u672C\u65E5\u306E\u696D\u52D9</b>"+r.map(u=>'<p class="'+(e[ts]===u?"pinned ":"")+(qe(i,u.key)?"checked":"")+'"><i>'+(qe(i,u.key)?"\u2713":"")+"</i>"+u.label+(i.jobs[u.key]==="progress"?"\u3000\u9014\u4E2D":"")+"</p>").join("")+(s?'<h4>\u5099\u54C1\u8CB8\u51FA\u8A18\u9332</h4><div class="inventory">'+n.map(u=>"<p>"+dn[u]+"\u3000"+(i.spent.includes(u)?"\u4F7F\u7528\u6E08\u307F":i.bag.includes(u)?"\u643A\u884C\u4E2D":Zs(u)==="westRack"?"\u897F\u5009\u5EAB":"\u5BBF\u820E")+"</p>").join("")+"</div>":"")+(!s&&l?'<p class="unknown"><i>\u2713</i>\u5E30\u308A\u306E\u5207\u7B26\u3092\u9810\u304B\u308B</p>':"")+(c?'<div class="details">'+c+"</div>":"")+"</div><aside><b>\u643A\u884C\u54C1</b>"+["homeRack","westRack"].map((u,f)=>{let d=n.filter(g=>Zs(g)===u);return d.length?"<h4>"+(f?"\u897F\u5009\u5EAB\u30FB\u5165\u53E3\u8107":"\u5BBF\u820E\u30FB\u7121\u7DDA\u5BA4\u306E\u6A2A")+"</h4>"+d.map(g=>"<p><i>"+(i.bag.includes(g)?"\u2713":i.spent.includes(g)?"\u6E08":"")+"</i>"+dn[g]+"</p>").join(""):""}).join("")+'<h4>\u5CF6\u5185\u7565\u56F3\u3000\u2191 \u5317</h4><div class="map">\u5317\u5CAC<br>\u706F\u53F0<br>\u897F\u5009\u5EAB \u2500 \u767A\u96FB\u5BA4<br>\u5BBF\u820E<br>\u685F\u6A4B</div></aside></section><strong>'+h+"</strong><div>"+T1[i.day]+"</div><footer>\u51EA\u5F85\u3061\u706F\u53F0\u3000\u89B3\u6E2C\u90E8\u3000\u3000\u3000\u3000\u3000"+(t+1)+" \uFF0F "+(ff(i)+1)+"</footer></article>"}function df(i,e=0,t=0){let n=eh(i),s=Math.floor(ts/_i),r=ff(i);if(t)ts=(s+t+r+1)%(r+1)*_i,tr=!1;else if(s<r){let a=Math.min(_i,n.length-s*_i);e?(ts=s*_i+(ts%_i+e+a)%a,tr=!1):tr=!tr}let o=n[ts];o&&Fc(i,o)&&(i.pin=o.key),P0(i)}Jp(Ke("cover"));var ba=Ke("view"),$e=new Kc,so=new URLSearchParams(location.search).has("debug"),it,Xt,Cn,jr,Qr,ns,Me,Ct,Q,Pe="title",Kt=!1,ai="",In=!1,Vn=0,yi=0,lt=0,ri,oi,oh,zn=-1,ir=0,pf=0,nr,ah=-1,Sa,B0,th=0,nh,L0=!1,Ma=0,Ta=!1,eo,Tt,jt,z0,D0=0,lh=()=>eo||qu(Q);function qt(){Q.pos=Me.save(),to()}function ch(){Tt?.dispose(),Tt=null,eo=null,it&&(it.u.photo.value=0,it.defocus.value=0)}var yf=new qc(i=>$e.play(i==="\u79C1"?690:i.includes("\u7121\u7DDA")?1040:860,430,.044,.042,"triangle"));function A1(){if(!it){it=n0(ba),Xt=s0(it.scene),z0=p0(Xt),jt=new $c(Xt,$e),Qr=a0(it.scene),Qr.hide(),ns=fe(it.scene),k(ns,10447424,0,0,0,5,.5,6);for(let i of[-2.4,2.4])k(ns,3819600,i,.5,0,.18,1.2,6),We(ns,11712685,[i,1.3,2],[i,1.3,-3],.07);Me=new Gc(it.cam,i=>{(!so||!window.qa.silentSteps)&&$e.fx(i)})}}function Bt(i){i!=="walk"&&(Ke("toast").textContent=""),jc(),pn.clear(),si(),Pe=i,lt=0,Yr(),oi=null;for(let e of["paper","bench","finder","talk","album","hud","cinema","card","instrument"])Mt(e,!1);Mt("hud",["walk","aim"].includes(Pe)),Mt("finder",Pe==="aim"),Ke("task").hidden=Pe==="aim",Mt("cinema",["intro","gate","reveal","whale","contact","city","cash","outro"].includes(Pe)||zn>=0),Ke("hint").innerText=""}function xn(i,e){if(!i.length){e();return}Bt("talk"),yf.start(i,e)}function li(i,e){Bt(i),ri=e,Vn=0}function ih(i,e,t,n=3.6){li("card",t),th=n,Ke("card").innerHTML="<h2>"+i+"</h2>"+e,Ke("card").style.opacity=1,Mt("card")}function to(){so||!ma(Q)&&!L0&&(En("\u4FDD\u5B58\u3067\u304D\u307E\u305B\u3093\u3002\u30D6\u30E9\u30A6\u30B6\u306E\u7A7A\u304D\u5BB9\u91CF\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002",6e3),L0=!0)}function k0(){Ke("sound").innerHTML='<svg viewBox="0 0 24 24"><path d="M3 9h4l5-5v16l-5-5H3z '+($e.muted?"M16 9l6 6m0-6-6 6":"M16 8q4 4 0 8M19 5q7 7 0 14")+'"/></svg>'}Ke("sound").onclick=()=>{$e.init(),$e.muted=!$e.muted,$e.volume(),k0()};k0();window.addEventListener("pointerdown",()=>$e.init(),{once:!0});function hh(){In&&Pe==="walk"&&qt(),ch(),In=Kt=!1,ai="",zn=-1,Bt("title"),Mt("home"),Mt("modal",!1),Mt("view",!1),document.exitPointerLock?.(),$e.volume(),Ke("toast").textContent="",Sa=Ku(),Ke("load").disabled=!Sa,Yc(Ke("menu"))}function no(){ai="",Mt("modal",!1),Kt?wa():hh()}function G0(){ai="settings",u0(no,()=>{it?.resize(),$e.volume(Kt)})}Ke("config").onclick=G0;Ke("credits").onclick=()=>{ai="credits",js("\u30AF\u30EC\u30B8\u30C3\u30C8",`\u51EA\u5F85\u3061\u306E\u706F\u53F0
THE STILLWATER LIGHT

\u4F01\u753B\u539F\u6848\u3000\u706F\u53F0\u30D0\u30A4\u30C8
\u811A\u672C\u30FB\u9020\u5F62\u30FB\u30D7\u30ED\u30B0\u30E9\u30E0\u3000Codex
\u4F5C\u66F2\u30FB\u52B9\u679C\u97F3\u3000\u30AA\u30EA\u30B8\u30CA\u30EB\u5408\u6210\u97F3\u6E90
\u30BF\u30A4\u30C8\u30EB\u753B\u3000OpenAI image_gen

3D \u63CF\u753B\u3000Three.js \uFF0F MIT License`,[["\u623B\u308B",no]])};Ke("new").onclick=()=>{$e.init(),Sa?(ai="confirm",js("\u306F\u3058\u3081\u304B\u3089","\u6700\u521D\u306E\u4E0A\u9678\u6642\u306B\u4FDD\u5B58\u8A18\u9332\u3092\u4E0A\u66F8\u304D\u3057\u307E\u3059\u3002",[["\u623B\u308B",no],["\u6700\u521D\u304B\u3089\u59CB\u3081\u308B",()=>sh()]])):sh()};Ke("load").onclick=()=>{Sa&&sh(Sa)};function uh(){if(document.pointerLockElement!==ba)try{ba.requestPointerLock?.()?.catch(()=>{In&&!Kt&&En("\u753B\u9762\u3092\u30AF\u30EA\u30C3\u30AF\u3057\u3066\u8996\u70B9\u64CD\u4F5C\u3092\u958B\u59CB\u3000\uFF0F\u3000\u30C9\u30E9\u30C3\u30B0\u3067\u3082\u64CD\u4F5C\u3067\u304D\u307E\u3059")})}catch{}}function sh(i){$e.init();try{A1()}catch(e){console.error(e),En("3D\u63CF\u753B\u3092\u958B\u59CB\u3067\u304D\u307E\u305B\u3093\u3002WebGL 2 \u3092\u6709\u52B9\u306B\u3057\u3066\u304F\u3060\u3055\u3044\u3002",8e3);return}ch(),In=!0,Kt=!1,ai="",zn=-1,nr=null,Mt("modal",!1),Mt("home",!1),Mt("view"),uh(),$e.volume(),Q=i||Yu(),xf(),i?(Bt("walk"),En("\u7B2C "+Q.day+" \u65E5\u3000\u8A18\u9332\u304B\u3089\u518D\u958B")):(ns.visible=!0,li("intro",()=>{ns.visible=!1,Me.spawn(0,62,0,.01),Me.view(Ct),xn(Gp,()=>{Bt("walk"),to(),En("\uFF37\uFF21\uFF33\uFF24\u3000\u79FB\u52D5\u3000\u3000Shift\u3000\u30C0\u30C3\u30B7\u30E5\u3000\u3000\u30DE\u30A6\u30B9\u30FB\u65B9\u5411\u30AD\u30FC\u3000\u8996\u70B9\u3000\u3000\uFF25\u3000\u8ABF\u3079\u308B\u3000\u3000Esc\u3000\u4F11\u61A9",6500)})}))}function wa(){if(!In||Kt&&ai)return;Kt=!0,jc(),pn.clear(),Tt&&(Tt.held=null,qt()),Mt("controls",!1),Yr(),$e.volume(!0),document.exitPointerLock?.();let i=[["\u30B2\u30FC\u30E0\u518D\u958B",mf],["\u8A2D\u5B9A",G0]];Q.records.some(e=>bs[e])&&i.push(["\u767A\u898B\u3057\u305F\u8CC7\u6599",()=>{ai="notes",js("\u767A\u898B\u3057\u305F\u8CC7\u6599","",Q.records.filter(e=>bs[e]).map(e=>[bs[e][0].split(">")[0],()=>{js(bs[e][0].split(">")[0],bs[e].map(t=>t.split(">").at(-1)).join("\\n\\n"),[["\u623B\u308B",no]])}]).concat([["\u623B\u308B",no]]))}]),Pe==="walk"&&i.push(["\u8DB3\u5834\u306B\u623B\u308B",()=>{gf(),mf()}]),i.push(["\u30BF\u30A4\u30C8\u30EB\u3078",hh]),js("\u4E00\u6642\u505C\u6B62","\u7B2C "+Q.day+" \u65E5\u3000"+Gu[Q.day]+"\u3000\uFF0F\u3000"+lh().label+`
\uFF37\uFF21\uFF33\uFF24\u3000\u79FB\u52D5\u3000\u3000Shift\u3000\u30C0\u30C3\u30B7\u30E5
\u30DE\u30A6\u30B9\u3000\u8996\u70B9\u3000\u3000\uFF25\u3000\u6C7A\u5B9A`,i)}function mf(){Kt=!1,Mt("modal",!1),Yr(),$e.volume(),Pe!=="bench"&&uh(),Mt("controls",!!Ke("controls").childElementCount)}function gf(){jt.ride&&jt.toggle(),Ct.lab?Me.spawn(0,56,0,-.16):Me.top?Me.spawn(2.95,-12.25,.5):Q.day===1&&Q.step===0?Me.spawn(0,62,0,0):Me.spawn(5.6,10.55,1.54,-.08),Me.view(Ct)}function xf(){let i=Q.day,e=Q.step;i===7&&e>=7&&!Cn&&(Cn=o0(it.scene)),Ct=i===7&&e>=7?Cn:Xt,Xt.root.visible=Ct===Xt,Xt.day=i,Cn&&(Cn.root.visible=Ct===Cn,Cn.cash.visible=!1,Cn.spot.intensity=0),jr&&(jr.root.visible=!1),ns.visible=!1,Qr.hide(),it.u.sw.value=it.u.shadow.value=0,it.dome.visible=!Ct.lab,it.ocean.visible=!Ct.lab&&i!==7,Xt.abyss.visible=i===7,Xt.doors.forEach((t,n)=>{t.visible=i===7,t.position.x=n?2.08:-2.08}),it.scene.background=new Qe(594971),jt.bind(Q,Me),Q.pos?.length===6&&Q.pos[5]<0?Me.spawn(...Q.pos):gf(),fh(!0),Me.free(Me.x,Me.z,Ct)||gf(),Me.y=null,Me.view(Ct)}function fh(i=!1){let e=Q.day,t=Q.step,n=Q.photos.length===e,s=e===5&&xi.every(c=>qe(Q,c)),r=Ct.lab?5:e===7?4:qe(Q,"report")||e===6&&qe(Q,"static")?3:n||e===6&&qr(Q).some(c=>c.key==="static")?2:e>=3?4:qe(Q,"board")?1:0;ah=r,i&&it.lighting(r),it.u.mode.value=s?2:e===6&&qe(Q,"static")&&!qe(Q,"retrieve")?3:0,B0=Ct.lab?"lab":s?"still":e>=4||e===3&&n?"tense":"normal";let o=Oc(Q);Xt.beam.visible=!o,Xt.land.traverse(c=>{c.isPointLight&&(c.visible=!o)}),Cn&&Ct.lab&&(Cn.boss.g.visible=t>=12);let a=Xt.pieces;for(let c of Xt.targets)a[c.id]&&!["east","west","north"].includes(c.id)&&(c.show=()=>a[c.id].visible);Xt.targets.find(c=>c.id==="rope").show=()=>a.rope0.visible;for(let[c,l]of Object.entries(a))l.visible=c==="food"?e===1&&!qe(Q,"food"):Uc.includes(c)?e===2&&!qe(Q,c):c==="crate"||c.startsWith("rope")?e<4||e===4&&!qe(Q,"store"):xi.includes(c)&&(e>5||e===5&&qe(Q,c));Xt.targets.find(c=>c.id==="board").label=qe(Q,"board")?"\u6307\u793A\u66F8\u3092\u8AAD\u307F\u8FD4\u3059":qe(Q,"call")?"\u6307\u793A\u66F8\u3092\u53D6\u308B":"\u63B2\u793A\u677F\u3000\u671D\u306E\u9023\u7D61\u5F8C\u306B\u53D7\u3051\u53D6\u308B",z0(Q),jt.sync();for(let[c,l]of Xt.mounted){let h=Xt.walls.indexOf(l);a[c].visible&&h===-1&&Xt.walls.push(l),!a[c].visible&&h!==-1&&Xt.walls.splice(h,1)}Ke("task").innerHTML="<small>\u7B2C "+e+" \u65E5\u3000\uFF0F\u3000"+["\u671D","\u663C","\u5915","\u591C","\u66C7\u5929","\u5730\u4E0B"][r]+"</small>"+(qe(Q,"board")?"Tab\u3000\u696D\u52D9\u6307\u793A\u66F8":lh().label)}function V0(){let i=eo;if(Xp(Q,i),eo=null,i.fx==="sleep"){pa(Q,Q.day+1),to(),ih("\u7B2C "+Q.day+" \u65E5",Gu[Q.day],()=>{xf(),Bt("walk")});return}if(i.fx==="enter"){Q.pos=null,to(),ih("\u6C34\u6DF1\u3000\u2015 \u2015 \u2015","\u5916\u90E8\u89B3\u6E2C\u54E1\u3000008",()=>{xf(),Bt("walk")});return}if(i.key==="repair"&&$e.fx("switch"),fh(),qt(),Bt("walk"),i.work&&!so&&!document.pointerLockElement&&En("\u753B\u9762\u3092\u30AF\u30EA\u30C3\u30AF\u3057\u3066\u8996\u70B9\u64CD\u4F5C\u306B\u623B\u308B"),i.key==="board"){$e.fx("click"),vf();return}qe(Q,"board")&&$e.fx("pencil"),i.work==="tripod"&&xi.every(e=>qe(Q,e))&&(it.u.mode.value=1,it.cam.lookAt(Me.x*2,0,Me.z*2),li("still",()=>xn(Jt[5][5].lines,()=>{it.u.mode.value=2,it.cam.lookAt(0,0,-94),li("still",()=>xn(Jt[5][6].lines,()=>Bt("walk")))})))}function vf(){if(!qe(Q,"board"))return En("\u671D\u306E\u9023\u7D61\u5F8C\u3001\u5BBF\u820E\u5165\u53E3\u306E\u63B2\u793A\u677F\u3078\u3002");Bt("paper"),Q.pin??=qu(Q).key,I0(Q),Mt("paper"),$e.fx("fold"),Ke("paper").animate([{transform:"translateY(90%) rotate(13deg) scaleY(.16)"},{transform:"translateY(3%) scaleY(.44)"},{transform:"none"}],{duration:385,easing:"ease-out"})}function E1(){$e.fx("fold"),Bt("pocket"),Mt("paper"),Ke("paper").animate([{transform:"none"},{transform:"translateY(78%) rotate(-9deg) scaleY(.13)"}],{duration:245,fill:"none"}),qt()}function Mf(i,e,t){Bt("album");let n=["sort","archive"].includes(e)?0:i.length-1;oh={images:i,i:n,type:e,done:t},si(e==="browse"&&i.length>1&&["AD","\u6BD4\u8F03"],e==="photo"&&["R",Q.day===3?"\u5225\u30AB\u30C3\u30C8":"\u518D\u64AE\u5F71"],["E",e==="photo"?"\u63A1\u7528":e==="archive"?"\u6B21\u3078":"\u9589\u3058\u308B"],["Escape","\u623B\u308B"]),nf(i,n,e),$e.fx("page")}function R1(i){let e=oh;if(e.type==="photo"&&i==="KeyR"){if(Q.negative){Y0();return}delete Q.pending,qt(),X0();return}if(e.type==="browse"&&["KeyA","KeyD"].includes(i))e.i=(e.i+e.images.length+(i==="KeyA"?-1:1))%e.images.length;else if(i==="KeyE"){if(!["archive","sort"].includes(e.type)||++e.i===e.images.length){Mt("album",!1),e.done();return}}else return;$e.fx("page"),nf(e.images,e.i,e.type)}function H0(i){let e=d0(it,Xt,Qr);fh(!0),Mf(e,"archive",i)}function W0(i){eo=i,Q.jobs[i.key]="progress";let e=()=>xn(i.lines,V0);if($e.fx(i.id),i.work){let t=()=>{Bt("bench"),Ta=!1,Ma=0,document.exitPointerLock?.(),Tt=new va(i,Q,it,$e,qt,()=>{Tt.dispose(),Tt=null,e()}),qt()};i.key==="repair"&&!Q.partial.repair?xn(Jt[3][3].lines,t):t();return}if(i.i===9&&Q.day===7&&(nh=f0("7-9",$e,e,Q.partial.control??={}),nh)){Bt("instrument"),si(["AD","\u9805\u76EE"],["WS","\u65E5\u4ED8"],["E","\u7167\u5408"],["Escape","\u4E2D\u65AD"]),Mt("instrument");return}if(i.fx==="photo"){Q.pending?bf():Q.negative?Y0():X0();return}i.fx==="enter"?(Me.spawn(0,-127),Me.view(Ct),li("gate",e)):i.id==="window"?(Me.spawn(6.5,12,-Math.PI/2,-.12),Me.view(Ct),li("reveal",e)):i.fx==="archive"?H0(e):i.fx==="contact"?li("contact",()=>xn(Vp,D1)):e()}function X0(){it.lighting(ah);let i=Q.partial.photo??={zoom:35,focus:4};Me.yaw=i.yaw??.14,Me.pitch=i.pitch??-.12,it.cam.position.set(0,29.65,-19.59),Bt("aim"),io="zoom",Ke("guide").innerHTML="",Ke("task").hidden=!0,Ke("finder").querySelector("b").innerHTML='<i id="zoom"></i><i id="focusRead"></i><i id="alignment"></i>',q0(),nr=null}function q0(){si(["WS","\u30BA\u30FC\u30E0"],["AD","\u7126\u70B9"],["arrows","\u5411\u304D"],!rh()&&["E","\u64AE\u5F71"],["Escape","\u7D42\u4E86"])}function rh(){let{zoom:i,focus:e}=Q.partial.photo;return Math.abs(i-50)>1?"\u30BA\u30FC\u30E0\u3092 50 mm \u3078":Math.abs(e-8)>.15?"\u7126\u70B9\u3092 \u221E \u306E\u76EE\u76DB 8 \u3078":Math.abs(Me.yaw)>.062?Me.yaw>0?"\u53F3\u3078":"\u5DE6\u3078":Math.abs(Me.pitch+.225)>.045?Me.pitch>-.225?"\u5C11\u3057\u4E0B\u3078":"\u5C11\u3057\u4E0A\u3078":""}function N0(){nr||$e.fx("shutter");let i=Q.day;Q.pending=nr||tf(it,i),Q.frames??={},Q.frames[i]=i===3?[.5,.5]:[.5+Me.yaw*.6,(i===2?.62:.5)+(Me.pitch+.225)],nr=null,it.u.photo.value=0,qt(),bf()}function bf(){Mf([...Q.photos,Q.pending],"photo",()=>{Q.photos.push(Q.pending),delete Q.pending,delete Q.negative;let i=eo.lines;V0(),oh=null,xn(i,()=>Bt("walk"))})}function Y0(){[Q.pending,Q.negative]=[Q.negative,Q.pending],qt(),$e.fx("shutter"),bf()}function C1(i){let e=()=>Bt("walk"),t=n=>xn([n],e);if(bs[i])Q.records.includes(i)||(Q.records.push(i),to()),xn(bs[i],e);else if(i==="album"&&Q.photos.length)Mf(Q.photos,"browse",e);else if(i==="case"&&Q.records.includes("4-3"))xn(Vu,e);else if(i==="prints"&&Q.records.includes("4-4"))H0(e);else if(Ct.lab){let n=Jt[7].find(s=>s.id===i);Jt[7].indexOf(n)<Q.step?xn(n.lines,e):t("\u5F85\u6A5F\u4E2D\u3002\u3072\u3068\u3064\u524D\u306E\u8A18\u9332\u304B\u3089\u9806\u306B\u8A8D\u8A3C\u3059\u308B\u3088\u3046\u3060\u3002")}else t({radio:"\u53D7\u4FE1\u5F85\u6A5F\u4E2D\u3002\u96D1\u97F3\u304C\u3072\u3069\u3044\u3002",camera:Q.photos.length===Q.day?"\u4ECA\u65E5\u306E\u4E00\u679A\u306F\u64AE\u308A\u7D42\u3048\u305F\u3002":"\u64AE\u5F71\u306E\u524D\u306B\u3001\u6E08\u307E\u305B\u308B\u3053\u3068\u304C\u3042\u308B\u3002",bed:"\u307E\u3060\u4ED5\u4E8B\u304C\u6B8B\u3063\u3066\u3044\u308B\u3002",album:"\u307E\u3060\u8A18\u9332\u306F\u306A\u3044\u3002",window:"\u5869\u304C\u3053\u3073\u308A\u3064\u3044\u305F\u7A93\u3002\u98A8\u304C\u5439\u304F\u3068\u5C0F\u3055\u304F\u9CF4\u308B\u3002",motor:"\u8033\u3092\u8FD1\u3065\u3051\u308B\u3068\u3001\u5225\u306E\u97F3\u304C\u91CD\u306A\u3063\u3066\u3044\u308B\u6C17\u304C\u3059\u308B\u3002",gate:"\u6249\u306F\u9589\u307E\u3063\u3066\u3044\u308B\u3002",pantry:"\u7F36\u8A70\u306E\u84CB\u306B\u3001\u4E00\u65E5\u305A\u3064\u65E5\u4ED8\u304C\u632F\u3063\u3066\u3042\u308B\u3002",sink:"\u6C34\u53D7\u3051\u306B\u767D\u3044\u5869\u306E\u7D50\u6676\u304C\u3064\u3044\u3066\u3044\u308B\u3002",ticket:"\u4ED6\u4EBA\u306E\u79C1\u7269\u3060\u3002\u305D\u3063\u3068\u3057\u3066\u304A\u3053\u3046\u3002",pier:"\u6B21\u306E\u8239\u306E\u59FF\u306F\u306A\u3044\u3002",north:"\u6F6E\u4F4D\u8A08\u3002\u6700\u3082\u9AD8\u3044\u76EE\u76DB\u308A\u306F\u8D64\u304F\u5857\u3089\u308C\u3066\u3044\u308B\u3002"}[i]||"\u4ECA\u306F\u89E6\u3089\u305A\u306B\u304A\u3053\u3046\u3002")}function I1(){li("warp",()=>{Bt("walk"),qt()}),Ke("card").innerHTML="",Ke("card").style.opacity=0,Mt("card"),$e.fx("creak");for(let i=0;i<5;i++)$e.play(Me.top?385:560,118,.22,.23,"noise","se",.13+i*.23)}function P1(i){if(!qe(Q,"board"))return En("\u6307\u793A\u66F8\u3092\u53D7\u3051\u53D6\u3063\u3066\u304B\u3089\u8CB8\u51FA\u68DA\u3078\u3002");let e=i.startsWith("tool-")?i.slice(5):null,t=e?Zs(e):i;function n(r){if(Q.spent.includes(r))return Tt.message("\u4ECA\u65E5\u306F\u4F7F\u3044\u5207\u3063\u305F\u3002");let o=r==="all",a=(o?Js(Q).filter(l=>ni[t].includes(l)):[r]).filter(l=>!Q.bag.includes(l)&&!Q.spent.includes(l));!o&&Q.bag.includes(r)?(Q.bag=Q.bag.filter(l=>l!==r),Tt.message(dn[r]+" \u3092\u623B\u3057\u305F\u3002",.8)):(Q.bag.push(...a),o||Tt.message(dn[r]+" \u3092\u643A\u884C\u3059\u308B\u3002",.8)),$e.fx("metal"),fh(),qt();let c=qr(Q).find(l=>a.some(h=>l.id==="tool-"+h));!o&&!c||(ch(),Bt("walk"),c?W0(c):En(a.length?"\u643A\u884C\u3000"+a.map(l=>dn[l]).join(" \u30FB "):"\u3053\u306E\u68DA\u306E\u5FC5\u8981\u54C1\u306F\u63C3\u3063\u305F\u3002"))}Bt("bench"),Ta=!1,Ma=0,document.exitPointerLock?.();let s={id:t,work:"rack",key:t,initial:e||"all",take:n,label:t==="homeRack"?"\u5BBF\u820E\u3000\uFF0F\u3000\u8CB8\u51FA\u68DA":"\u897F\u5009\u5EAB\u3000\uFF0F\u3000\u8CB8\u51FA\u68DA"};Tt=new va(s,Q,it,$e,qt,()=>{})}function L1(){if(jt.ride){jt.toggle(),qt();return}if(!oi)return;let i=oi.id;if(i==="up"||i==="down")return En("\u968E\u6BB5\u306E\u5165\u53E3\u307E\u3067\u6B69\u3044\u3066\u9032\u3080");if(i==="bike"){if(!Q.bikeNote)return Q.bikeNote=!0,jt.sync(),qt(),xn(["\u30CF\u30F3\u30C9\u30EB\u306E\u7D19\u7247>\u304A\u4ED5\u4E8B\u306B\u304A\u4F7F\u3044\u304F\u3060\u3055\u3044\u3002\u30D9\u30EB\u306F\u9CF4\u308A\u307E\u3059\u3002","\u6628\u65E5\u3001\u3053\u3053\u306B\u306F\u4F55\u3082\u306A\u304B\u3063\u305F\u3002\u2026\u2026\u307E\u3060\u30B5\u30C9\u30EB\u304C\u6E29\u304B\u3044\u3002"],()=>Bt("walk"));jt.toggle(),qt();return}if(i==="board"&&qe(Q,"board"))return vf();if(i==="echo")return xn(["\u300C008\u300D\u3002\u888B\u306E\u5E95\u306B\u5165\u308C\u305F\u306F\u305A\u306A\u306E\u306B\u3002"],()=>Bt("walk"));if(ni[i]||i.startsWith("tool-"))return P1(i);let e=qr(Q).find(n=>n.id===i);if(!e)return C1(i);let t=Wu(Q,e);if(t.length)return Q.pin=e.key,En(t.map(n=>dn[n]).join("\u30FB")+" \u304C\u8981\u308B\u3002"+(Zs(t[0])==="homeRack"?"\u5BBF\u820E":"\u897F\u5009\u5EAB")+"\u306E\u68DA\u3078\u3002",4400);W0(e)}function K0(){let i=lh(),e=Wu(Q,i),t=e.length?Zs(e[0]):i.id,n=["lens","camera"].includes(t),s=n&&!Me.top?"up":!n&&Me.top?"down":t,r=Ct.targets.find(u=>u.id===s),o=Ke("guide");if(o.innerHTML="",oi=jt.ride?null:Me.interact(Ct,s),Ke("hint").textContent=jt.ride?"\uFF37 \u6F15\u3050\u3000\uFF33 \u5236\u52D5\u3000\uFF21 \uFF24 \u65CB\u56DE\u3000\uFF22 \u30D9\u30EB\u3000\uFF25 \u964D\u308A\u308B":oi?["up","down"].includes(oi.id)?"\u5165\u53E3\u306B\u9032\u3080\u3000\uFF0F\u3000"+oi.label:"\uFF25\u3000"+(oi.id===t&&i.fx==="photo"?"\u30AB\u30E1\u30E9\u3092\u69CB\u3048\u308B":oi.label):"",!r||oi?.id===s)return;let a=r.v.clone(),c=it.cam.position.distanceTo(a);if(!Ct.lab&&!Me.top)for(let[u,f,d,g]of[[0,12,8,5],[20,-5,5,4.5],[-20,-5,5,4.5]]){let v=(_,M)=>Math.abs(_-u)<d&&Math.abs(M-f)<g,p=v(Me.x,Me.z),m=v(a.x,a.z);if(p!==m&&(p||Me.z<f+g+.6||Math.abs(Me.x-u)>1.9)){if(!p&&Me.z<f+g+.6){let _=u+(Me.x>u?1:-1)*(d+1.6);Math.abs(Me.x-u)<d+.6&&Me.z<f-g?a.set(_,7.5,f-g-1.25):Math.abs(Me.x-u)>d?a.set(_,7.5,f+g+1.85):a.set(u,7.45,f+g-.49)}else a.set(u,7.45,f+g+(p?1.4:.65));break}}s==="up"&&Me.z<-10&&a.set(Me.x>0?5.6:-5.6,7.5,-8),it.cam.updateMatrixWorld();let l=a.clone().sub(it.cam.position),h=it.cam.getWorldDirection(new $t).dot(l)<0;a.project(it.cam),h&&(a.x=-Math.sign(a.x||1)*2,a.y=0),o.style.left=et(50+a.x*50,5,95)+"%",o.style.top=et(50-a.y*50,15,86)+"%",o.innerHTML=(a.x<-.93?"\u25C2":a.x>.93?"\u25B8":"\u25C7")+(c>4?"<br>"+Math.ceil(c)+" m":"")}function D1(){Bt("choose"),ir=0,Z0()}function Z0(){Mt("talk"),Ke("talk").innerHTML="<strong>\u8FD4\u7B54\u3092\u9078\u3076\u3000\u3000\uFF21\u30FB\uFF24 \uFF0F \uFF25</strong>"+["\u5354\u529B\u3059\u308B","\u6B62\u3081\u308B"].map((i,e)=>'<b class="'+(e===ir?"selected":"")+'">'+(e===ir?"\u25B8 ":"")+i+"</b>").join("")}function N1(){ir?xn(["\u6B62\u3081\u307E\u3059\u3002\u8857\u306E\u4EBA\u305F\u3061\u3060\u3063\u3066\u3001\u307F\u3093\u306A\u304C\u6D77\u3092\u6C5A\u3057\u305F\u308F\u3051\u3058\u3083\u306A\u3044\u3002\u50D5\u306F\u4EBA\u985E\u306E\u5074\u306B\u7ACB\u3061\u307E\u3059\u3002","\u6D77\u306E\u7BA1\u7406\u8005>\u305D\u3046\u304B\u3002\u2026\u2026\u3061\u306A\u307F\u306B\u3001\u3053\u3061\u3089\u304C\u521D\u6708\u306E\u304A\u7D66\u6599\u3002"],()=>li("cash",()=>xn(["\u2026\u2026\u3002","\u4F55\u6642\u51FA\u52E4\u3067\u3059\u304B\u3002","\u6D77\u306E\u7BA1\u7406\u8005>\u4EBA\u985E\u306F\uFF1F","\u5F15\u304D\u7D99\u304E\u307E\u3059\u3002"],U0))):xn(["\u5354\u529B\u3057\u307E\u3059\u3002\u3072\u3068\u307E\u305A\u3001\u514D\u8A31\u306F\u666E\u901A\u8ECA\u3067\u3059\u3002","\u6D77\u306E\u7BA1\u7406\u8005>\u5927\u4E08\u592B\u3002\u9BE8\u306F\u30AA\u30FC\u30C8\u30DE\u3060\u3002"],U0)}function U0(){$e.fx("gate"),ih("\u5730\u4E0A\u9032\u51FA\u8A08\u753B","\u4F5C\u6226\u540D\u3000\u3000\u5206\u5225\u53CE\u96C6",()=>{jr||(jr=l0(it.scene)),Cn.root.visible=!1,it.dome.visible=!0,jr.root.visible=!0,ah=6,it.lighting(6),pf=0,zn=0,J0()},2.8)}function J0(){if(zn===5){li("outro",()=>{Q.clear=!0,to(),ih("\u51EA\u5F85\u3061\u306E\u706F\u53F0",`THE STILLWATER LIGHT

\u81E8\u6642\u89B3\u6E2C\u54E1\u3000\u6B63\u793E\u54E1\u767B\u7528

\u539F\u6848\u3000\u706F\u53F0\u30D0\u30A4\u30C8\u3000\u3000\u5236\u4F5C\u3000Codex
\u97F3\u697D\u3000\u30AA\u30EA\u30B8\u30CA\u30EB\u5408\u6210\u97F3\u6E90\u3000\u3000\u63CF\u753B\u3000Three.js

\u7D42\u3000\u3000\uFF0F\u3000\u3000\uFF25\u3000\u30BF\u30A4\u30C8\u30EB\u3078`,hh,19)});return}$e.fx(zn%2?"bot":"call"),li("city",()=>xn(Hp[zn],()=>{zn++,J0()}))}function Sf(i){if(ai||!In||Kt){i==="Escape"&&ai?no():i==="Escape"&&Kt?mf():(ai!=="settings"||i==="KeyE")&&h0(i);return}if(!["pocket","warp"].includes(Pe)){if(i==="KeyP"&&["aim","bench","instrument","paper","album"].includes(Pe)){wa();return}if(Pe==="paper"){if(i==="Tab"||i==="Escape")E1();else if(es[i]||i==="KeyE"){let[e,t]=es[i]||[0,0];df(Q,-t,e),$e.fx(e?"page":"ui")}return}if(Pe==="walk"&&Ri[i]){wf(i),Qs(i,!0);return}if(Pe==="walk"){if(i==="Tab")return vf();if(i==="KeyB"&&jt.ride)return $e.fx("bell");if(i==="KeyR"&&oi?.id==="bike"&&Q.bikeNote)return Q.bike.loaded=!Q.bike.loaded&&Q.bag.length>0,jt.sync(),qt(),$e.fx("fold"),En(Q.bike.loaded?"\u8377\u53F0\u3068\u304B\u3054\u306B\u8F09\u305B\u305F\u3002":"\u8377\u7269\u306F\u624B\u5143\u306B\u3042\u308B\u3002")}if(i==="Escape"&&["bench","aim","instrument","album"].includes(Pe)){if(Tt?.data.carry){let e=Tt.data.carry;Tt.data.carry=null,Tt.inputKeys.select(e),Tt.inputKeys.sync(),$e.fx("click"),qt();return}Pe==="album"&&(oh=null),ch(),qt(),Bt("walk"),Me.view(Ct),En("\u9014\u4E2D\u7D4C\u904E\u3092\u8A18\u9332\u3057\u307E\u3057\u305F");return}if(i==="Escape"){wa();return}if(Pe==="bench"){Tt.inputKeys.key(i);return}if(Pe==="aim"&&i!=="KeyE"){Tf(i)&&Qs(i,!0);return}if(Pe==="instrument"){(i==="KeyW"||i==="KeyS")&&Qs(i),nh(i),Pe==="instrument"&&qt();return}if(Pe==="album"){R1(i);return}if(Pe==="choose"){["KeyA","KeyD","KeyW","KeyS","ArrowLeft","ArrowRight"].includes(i)&&(ir=1-ir,$e.fx("ui"),Z0()),i==="KeyE"&&N1();return}if(i==="KeyE"){if(Pe==="talk")yf.advance(),Pe==="walk"&&!so&&uh();else if(Pe==="walk")L1();else if(Pe==="intro"&&lt>.8||Pe==="card"&&lt>.65)ri();else if(Pe==="aim"){if(rh())return En(rh());Q.day===3?li("whale",N0):N0()}}}}var io="",F0=-1;function wf(i){let[e,t]=Ri[i];if(Pe==="walk"&&jt.ride){jt.mouse(23*e,-23*t);return}let n=Pe==="aim"?.014:.062;Me.yaw-=n*e,Me.pitch=et(Me.pitch+n*t,-1.42,1.42),Pe==="aim"&&(Me.yaw=et(Me.yaw,-.24,.24),Me.pitch=et(Me.pitch,-.5,.09),Object.assign(Q.partial.photo,{yaw:Me.yaw,pitch:Me.pitch}),io="alignment")}function Tf(i,e=!1){if(Ri[i])return wf(i),!0;if(!es[i])return!1;let[t,n]=es[i],s=Q.partial.photo;return t&&(s.focus=et(s.focus+t*(e?1:.25),0,10),io="focusRead"),n&&(s.zoom=et(s.zoom+n*(e?5:1),25,70),io="zoom"),yi-F0>.077&&($e.fx("click"),F0=yi),!0}function U1(i){return Pe==="walk"&&Ri[i]?(wf(i),!0):Pe==="aim"?Tf(i):Pe==="bench"?Tt.inputKeys.key(i,!0):Pe==="instrument"?(nh(i),!0):!1}document.addEventListener("keydown",i=>{In&&(i.code==="Tab"||Ri[i.code])&&!ai&&i.preventDefault(),!i.repeat&&(In||$e.init(),In&&!Kt&&_0(i.code),!Kt&&Pe==="walk"&&["KeyW","KeyA","KeyS","KeyD","ShiftLeft","ShiftRight"].includes(i.code)&&pn.add(i.code),Sf(i.code))});document.addEventListener("keyup",i=>{pn.delete(i.code),of(i.code),!Kt&&Tt?.dirty&&!Tt.disposed&&(Tt.write(),Tt.dirty=!1)});document.addEventListener("pointerlockchange",()=>{document.pointerLockElement?Ma=performance.now():In&&!Kt&&Ma&&(Ma=0,Pe==="paper"||Pe==="aim"?Sf("Escape"):["bench","pocket","warp"].includes(Pe)||wa())});ba.oncontextmenu=i=>i.preventDefault();ba.onmousedown=i=>{if(!(!In||Kt)){if(Tt)return Tt.input("down",i);(Pe==="walk"||Pe==="aim")&&(Ta=!0,uh())}};document.onmouseup=i=>{Ta=!1,Kt||Tt?.input("up",i)};document.addEventListener("mousemove",i=>{if(!(!In||Kt)){if(Tt)return Tt.input("move",i);(document.pointerLockElement||Ta)&&(Pe==="walk"&&jt.ride?jt.mouse(i.movementX,i.movementY):["walk","aim"].includes(Pe)&&(Me.look(i.movementX,i.movementY,Pe==="aim"),Pe==="aim"&&(io="alignment",Object.assign(Q.partial.photo,{yaw:Me.yaw,pitch:Me.pitch}))))}});document.addEventListener("wheel",i=>{if(!In||Kt)return;i.preventDefault();let e=Math.sign(i.deltaY);if(Tt)Tt.input("wheel",i);else if(Pe==="paper")df(Q,e),$e.fx("ui");else if(Pe==="aim"&&e){let t=i.shiftKey||i.buttons&2;Tf(t?e>0?"KeyA":"KeyD":e>0?"KeyS":"KeyW",!0)}},{passive:!1});window.addEventListener("pagehide",()=>{In&&["walk","bench","paper","aim"].includes(Pe)&&qt()});window.addEventListener("blur",()=>{pn.clear(),jc(),In&&!Kt&&!so&&wa()});function _f(i){if(Kt)return;v0(i,U1),lt+=i,yi+=i;let{cam:e,u:t}=it,n=Q.day,s=Pe==="aim"||Pe==="whale"?2*Math.atan(28.3/Q.partial.photo.zoom)*180/Math.PI:zn>=0?54:Gt.fov;e.fov!==s&&(e.fov=s,e.updateProjectionMatrix()),t.time.value=yi,it.lighting(ah,i),Xt.beam.rotation.y=yi*.48,Xt.beam.visible=!Oc(Q),Ct.lab&&zn<0&&Cn.update(yi),zn>=0&&Pe!=="card"&&(pf+=i,jr.update(pf,zn,e));let r=n===6&&qe(Q,"static")?.033:0;if(Pe==="walk")jt.ride?(jt.update(i),yi-D0>4&&(qt(),D0=yi)):Me.update(i,Ct,r),!jt.ride&&!Ct.lab&&Math.abs(Me.x)<.99&&(Me.top?Math.abs(Me.z+10.7)<.76:Me.z<=-8.96&&Me.z>-10.6)?I1():K0();else if(Pe==="warp")Ke("card").style.opacity=et(Math.min(lt,1.48-lt)*2.52,0,1),!Vn&&lt>=.69&&(Me.top?Me.spawn(0,-7.65,Math.PI,0):Me.spawn(2.95,-12.25,.52,-.06,1),Me.view(Ct),Vn++),lt>=1.48&&ri();else if(Pe==="bench")Tt.frame(i);else if(Pe==="pocket")lt>.236&&Bt("walk");else if(Pe==="still")lt>2.5&&ri();else if(Pe==="aim"){e.rotation.set(Me.pitch,Me.yaw,0,"YXZ");let c=Q.partial.photo;it.defocus.value=Math.min(4,Math.ceil(Math.abs(c.focus-8))),t.photo.value=n===2?1:0,q0();let l={zoom:"\xD7"+(c.zoom/35).toFixed(2)+"\u3000"+c.zoom+" mm",focusRead:"\u7126\u70B9 "+c.focus.toFixed(2),alignment:rh()||"\u5408\u7126"};for(let[h,u]of Object.entries(l)){let f=Ke(h);f.textContent!==u&&(f.textContent=u),f.classList.toggle("lit",h===io)}}else if(Pe==="talk")yf.update(i);else if(Pe==="card")Ke("card").style.opacity=et((th-lt)*1.5,0,1),lt>th&&ri();else if(Pe==="intro"){let c=et(lt/14,0,1),l=69+142*(1-c)**1.28;ns.position.set(0,.68+Math.sin(yi*1.7)*.21,l),e.position.set(0,ns.position.y+2.1,l),e.lookAt(0,12,-14),c>=1&&ri()}else if(Pe==="gate")Xt.doors.forEach((c,l)=>c.position.x=(l?1:-1)*(2.08+3.68*et(lt*.55,0,1))),e.position.z=-127-lt*1.3,lt>=3.4&&ri();else if(Pe==="reveal")e.position.x=6.5+et(lt*.4,0,1)*1.17,e.rotation.set(-.08-.14*Math.sin(lt*.65),-Math.PI/2+.36*Math.sin(lt*1.2),0,"YXZ"),lt>4.6&&ri();else if(Pe==="whale"){Qr.run(lt,it);let c=et((lt-2.7)/7.7,0,1);e.rotation.set(-.25+Math.sin(c*Math.PI)*.52+Math.sin(yi*67)*(lt>9?.059:0)*Gt.bob/100,.18-.36*c,0,"YXZ"),Vn===0&&lt>=2.8&&($e.fx("call"),$e.play(270,1180,3,.74,"noise"),Vn++),Vn===1&&lt>=6.4&&(nr=tf(it,3),Q.pending=nr,qt(),$e.fx("shutter"),Vn++),Vn===2&&!Q.negative&&lt>=6.94&&(Q.negative=Zc(it),qt()),Vn===2&&lt>=9.2&&($e.fx("splash"),Vn++),lt>=14&&(Qr.hide(),t.shadow.value=0,ri())}else Pe==="contact"?(e.position.set(0,3+lt*.44,-53-lt*.31),e.lookAt(0,4+Math.min(7,lt*1.53),-69),Cn.spot.intensity=et(lt-2,0,2)*99,!Vn&&lt>1.4&&($e.fx("call"),Vn++),lt>6&&ri()):Pe==="cash"?(e.position.set(0,3.3,-51),e.lookAt(0,2,-62),Cn.cash.visible=!0,Cn.cash.position.y=-9+9*et((lt-.82)*3,0,1),Vn===0&&lt>1.1&&($e.fx("cash"),Vn++),lt>3.4&&ri()):(Pe==="city"&&lt>(zn<2?3.9:1.5)||Pe==="outro"&&lt>8)&&ri();let o=!Ct.lab&&!Me.top&&Math.abs(Me.x)<8&&Math.abs(Me.z-12)<5,a=zn>=0?"city":Pe==="cash"||Cn?.cash.visible&&Ct.lab||Pe==="whale"&&lt<2.8?"cut":Pe==="whale"?"tense":B0;$e.update(a,yi,Me,n,!Oc(Q),o),it.draw(Tt)}var O0=performance.now();function $0(i){requestAnimationFrame($0);let e=Math.min(.1,(i-O0)/1e3);if(O0=i,!In){$e.ctx&&$e.update("title",i/1e3,null,1,!1,!1);return}Kt||_f(e)}hh();requestAnimationFrame($0);so&&(window.qa={get data(){return{mode:Pe,paused:Kt,day:Q?.day,k:Q?.step,job:Q&&lh(),pos:Me?.save(),focus:oi?.id,sceneId:zn,choice:ir,photos:Q?.photos.length,clock:lt,lines:Ke("talk").innerText,draws:it?.renderer.info.render.calls}},get bench(){return Tt},get bike(){return jt},get world(){return Ct},get player(){return Me},get graphics(){return it},press:Sf,step:_f,skip(){lt=Pe==="card"?th:Pe==="whale"?13.99:20,_f(.04)},jump(i,e){let t=Yu();t.day=i,t.step=e,t.photos=Array(i-1+ +(e>Jt[i].findIndex(n=>n.fx==="photo"))).fill("data:image/jpeg,"),sh(Bc(t))},get state(){return Q},save:()=>ma(Q),restore:Ku,days:Jt,aim(i,e,t){let n=Ct.targets.find(r=>r.id===t);Me.spawn(i,e,0,0,+(t==="down"||t==="camera"||t==="lens")),Me.view(Ct);let s=n.v.clone().sub(it.cam.position);Me.yaw=Math.atan2(-s.x,-s.z),Me.pitch=Math.atan2(s.y,Math.hypot(s.x,s.z)),Me.view(Ct),K0()}});})();
/*! For license information please see game.js.LEGAL.txt */
