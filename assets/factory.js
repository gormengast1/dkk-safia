(()=>{var im=0,Tf=1,sm=2;var Er=1,rm=2,Ta=3,$s=0,Tn=1,mi=2,Ss=0,Ea=1,Ef=2,wf=3,Af=4,am=5;var wr=100,om=101,lm=102,cm=103,hm=104,um=200,fm=201,dm=202,pm=203,Rf=204,Cf=205,mm=206,gm=207,_m=208,xm=209,vm=210,ym=211,Mm=212,Sm=213,bm=214,vc=0,yc=1,Mc=2,fa=3,Sc=4,bc=5,Tc=6,Ec=7,jc=0,Tm=1,Em=2,es=0,Yo=1,Zo=2,Jo=3,Ar=4,$o=5,Ko=6,Qo=7;var Pf=300,Rr=301,wa=302,th=303,eh=304,wc=1e3,Ji=1001,Ac=1002,xn=1003,wm=1004;var jo=1005;var Vn=1006,nh=1007;var bs=1008;var ni=1009,If=1010,Df=1011,Aa=1012,ih=1013,ki=1014,wi=1015,gi=1016,sh=1017,rh=1018,Cr=1020,Lf=35902,Nf=35899,Uf=1021,Of=1022,Gi=1023,vs=1026,Ts=1027,ah=1028,oh=1029,Ks=1030,lh=1031;var ch=1033,tl=33776,el=33777,nl=33778,il=33779,hh=35840,uh=35841,fh=35842,dh=35843,ph=36196,mh=37492,gh=37496,_h=37488,xh=37489,sl=37490,vh=37491,yh=37808,Mh=37809,Sh=37810,bh=37811,Th=37812,Eh=37813,wh=37814,Ah=37815,Rh=37816,Ch=37817,Ph=37818,Ih=37819,Dh=37820,Lh=37821,Nh=36492,Uh=36494,Oh=36495,Fh=36283,Bh=36284,rl=36285,zh=36286;var po=2300,Rc=2301,_c=2302,ff=2303,df=2400,pf=2401,mf=2402;var Am=3200;var al=0,Rm=1,Es="",Hn="srgb",mo="srgb-linear",go="linear",Re="srgb";var xc=7680;var Cm=519,Pm=512,Im=513,Dm=514,Ff=515,Lm=516,Nm=517,Bf=518,zf=519,Um=35044;var kf="300 es",Ei=2e3,da=2001;function S0(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function b0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function _o(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Om(){let s=_o("canvas");return s.style.display="block",s}var Tp={},pa=null;function Gf(...s){let t="THREE."+s.shift();pa?pa("log",t,...s):console.log(t,...s)}function Fm(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function re(...s){s=Fm(s);let t="THREE."+s.shift();if(pa)pa("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function ae(...s){s=Fm(s);let t="THREE."+s.shift();if(pa)pa("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function ho(...s){let t=s.join(" ");t in Tp||(Tp[t]=!0,re(...s))}function Bm(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var zm={[vc]:vc,[Mc]:Tc,[Sc]:Sc,[fa]:bc,[yc]:yc,[Tc]:Mc,[Ec]:Ec,[bc]:fa},$i=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ku=Math.PI/180,Cc=180/Math.PI;function Ra(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Cn[s&255]+Cn[s>>8&255]+Cn[s>>16&255]+Cn[s>>24&255]+"-"+Cn[t&255]+Cn[t>>8&255]+"-"+Cn[t>>16&15|64]+Cn[t>>24&255]+"-"+Cn[e&63|128]+Cn[e>>8&255]+"-"+Cn[e>>16&255]+Cn[e>>24&255]+Cn[n&255]+Cn[n>>8&255]+Cn[n>>16&255]+Cn[n>>24&255]).toLowerCase()}function be(s,t,e){return Math.max(t,Math.min(e,s))}function T0(s,t){return(s%t+t)%t}function Gu(s,t,e){return(1-e)*s+e*t}function km(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Hf(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function E0(s,t){if(t.constructor===Float32Array)return s;let e=Hf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function w0(s,t){if(t.constructor===Float32Array)return s;let e=Hf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Zf=class Zf{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=be(this.x,t.x,e.x),this.y=be(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=be(this.x,t,e),this.y=be(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(be(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Zf.prototype.isVector2=!0;var Dt=Zf,Ki=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3],f=r[a+0],u=r[a+1],g=r[a+2],p=r[a+3];if(d!==p||l!==f||c!==u||h!==g){let m=l*f+c*u+h*g+d*p;m<0&&(f=-f,u=-u,g=-g,p=-p,m=-m);let x=1-o;if(m<.9995){let y=Math.acos(m),S=Math.sin(y);x=Math.sin(x*y)/S,o=Math.sin(o*y)/S,l=l*x+f*o,c=c*x+u*o,h=h*x+g*o,d=d*x+p*o}else{l=l*x+f*o,c=c*x+u*o,h=h*x+g*o,d=d*x+p*o;let y=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=y,c*=y,h*=y,d*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=r[a],f=r[a+1],u=r[a+2],g=r[a+3];return t[e]=o*g+h*d+l*u-c*f,t[e+1]=l*g+h*f+c*d-o*u,t[e+2]=c*g+h*u+o*f-l*d,t[e+3]=h*g-o*d-l*f-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),d=o(r/2),f=l(n/2),u=l(i/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*d+c*u*g,this._y=c*u*d-f*h*g,this._z=c*h*g+f*u*d,this._w=c*h*d-f*u*g;break;case"YXZ":this._x=f*h*d+c*u*g,this._y=c*u*d-f*h*g,this._z=c*h*g-f*u*d,this._w=c*h*d+f*u*g;break;case"ZXY":this._x=f*h*d-c*u*g,this._y=c*u*d+f*h*g,this._z=c*h*g+f*u*d,this._w=c*h*d-f*u*g;break;case"ZYX":this._x=f*h*d-c*u*g,this._y=c*u*d+f*h*g,this._z=c*h*g-f*u*d,this._w=c*h*d+f*u*g;break;case"YZX":this._x=f*h*d+c*u*g,this._y=c*u*d+f*h*g,this._z=c*h*g-f*u*d,this._w=c*h*d-f*u*g;break;case"XZY":this._x=f*h*d-c*u*g,this._y=c*u*d-f*h*g,this._z=c*h*g+f*u*d,this._w=c*h*d+f*u*g;break;default:re("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],f=n+o+d;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-i)*u}else if(n>o&&n>d){let u=2*Math.sqrt(1+n-o-d);this._w=(h-l)/u,this._x=.25*u,this._y=(i+a)/u,this._z=(r+c)/u}else if(o>d){let u=2*Math.sqrt(1+o-n-d);this._w=(r-c)/u,this._x=(i+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+d-n-o);this._w=(a-i)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(be(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Jf=class Jf{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ep.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ep.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=i+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=be(this.x,t.x,e.x),this.y=be(this.y,t.y,e.y),this.z=be(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=be(this.x,t,e),this.y=be(this.y,t,e),this.z=be(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(be(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Hu.copy(this).projectOnVector(t),this.sub(Hu)}reflect(t){return this.sub(Hu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Jf.prototype.isVector3=!0;var k=Jf,Hu=new k,Ep=new Ki,$f=class $f{constructor(t,e,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],u=n[5],g=n[8],p=i[0],m=i[3],x=i[6],y=i[1],S=i[4],v=i[7],T=i[2],w=i[5],_=i[8];return r[0]=a*p+o*y+l*T,r[3]=a*m+o*S+l*w,r[6]=a*x+o*v+l*_,r[1]=c*p+h*y+d*T,r[4]=c*m+h*S+d*w,r[7]=c*x+h*v+d*_,r[2]=f*p+u*y+g*T,r[5]=f*m+u*S+g*w,r[8]=f*x+u*v+g*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,f=o*l-h*r,u=c*r-a*l,g=e*d+n*f+i*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let p=1/g;return t[0]=d*p,t[1]=(i*c-h*n)*p,t[2]=(o*n-i*a)*p,t[3]=f*p,t[4]=(h*e-i*l)*p,t[5]=(i*r-o*e)*p,t[6]=u*p,t[7]=(n*l-c*e)*p,t[8]=(a*e-n*r)*p,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ho("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Vu.makeScale(t,e)),this}rotate(t){return ho("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Vu.makeRotation(-t)),this}translate(t,e){return ho("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Vu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};$f.prototype.isMatrix3=!0;var ce=$f,Vu=new ce,wp=new ce().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ap=new ce().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function A0(){let s={enabled:!0,workingColorSpace:mo,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Re&&(i.r=xs(i.r),i.g=xs(i.g),i.b=xs(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Re&&(i.r=ua(i.r),i.g=ua(i.g),i.b=ua(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Es?go:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[mo]:{primaries:t,whitePoint:n,transfer:go,toXYZ:wp,fromXYZ:Ap,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Hn},outputColorSpaceConfig:{drawingBufferColorSpace:Hn}},[Hn]:{primaries:t,whitePoint:n,transfer:Re,toXYZ:wp,fromXYZ:Ap,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Hn}}}),s}var Se=A0();function xs(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ua(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Kr,Pc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Kr===void 0&&(Kr=_o("canvas")),Kr.width=t.width,Kr.height=t.height;let i=Kr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Kr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=_o("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=xs(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(xs(e[n]/255)*255):e[n]=xs(e[n]);return{data:e,width:t.width,height:t.height}}else return re("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},R0=0,ma=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:R0++}),this.uuid=Ra(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Wu(i[a].image)):r.push(Wu(i[a]))}else r=Wu(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Wu(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Pc.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(re("Texture: Unable to serialize Texture."),{})}var C0=0,Xu=new k,Wn=class s extends $i{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Ji,i=Ji,r=Vn,a=bs,o=Gi,l=ni,c=s.DEFAULT_ANISOTROPY,h=Es){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:C0++}),this.uuid=Ra(),this.name="",this.source=new ma(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Dt(0,0),this.repeat=new Dt(1,1),this.center=new Dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ce,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Xu).x}get height(){return this.source.getSize(Xu).y}get depth(){return this.source.getSize(Xu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){re(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){re(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Pf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case wc:t.x=t.x-Math.floor(t.x);break;case Ji:t.x=t.x<0?0:1;break;case Ac:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case wc:t.y=t.y-Math.floor(t.y);break;case Ji:t.y=t.y<0?0:1;break;case Ac:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Wn.DEFAULT_IMAGE=null;Wn.DEFAULT_MAPPING=Pf;Wn.DEFAULT_ANISOTROPY=1;var Kf=class Kf{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],u=l[5],g=l[9],p=l[2],m=l[6],x=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-p)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+p)<.1&&Math.abs(g+m)<.1&&Math.abs(c+u+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,v=(u+1)/2,T=(x+1)/2,w=(h+f)/4,_=(d+p)/4,M=(g+m)/4;return S>v&&S>T?S<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(S),i=w/n,r=_/n):v>T?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=w/i,r=M/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=_/r,i=M/r),this.set(n,i,r,e),this}let y=Math.sqrt((m-g)*(m-g)+(d-p)*(d-p)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(d-p)/y,this.z=(f-h)/y,this.w=Math.acos((c+u+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=be(this.x,t.x,e.x),this.y=be(this.y,t.y,e.y),this.z=be(this.z,t.z,e.z),this.w=be(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=be(this.x,t,e),this.y=be(this.y,t,e),this.z=be(this.z,t,e),this.w=be(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(be(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Kf.prototype.isVector4=!0;var Xe=Kf,Ic=class extends $i{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Xe(0,0,t,e),this.scissorTest=!1,this.viewport=new Xe(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Wn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Vn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new ma(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xn=class extends Ic{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},xo=class extends Wn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=xn,this.minFilter=xn,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Dc=class extends Wn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=xn,this.minFilter=xn,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Qc=class Qc{constructor(t,e,n,i,r,a,o,l,c,h,d,f,u,g,p,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,d,f,u,g,p,m)}set(t,e,n,i,r,a,o,l,c,h,d,f,u,g,p,m){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=i,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=h,x[10]=d,x[14]=f,x[3]=u,x[7]=g,x[11]=p,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Qc().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Qr.setFromMatrixColumn(t,0).length(),r=1/Qr.setFromMatrixColumn(t,1).length(),a=1/Qr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=a*h,u=a*d,g=o*h,p=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=u+g*c,e[5]=f-p*c,e[9]=-o*l,e[2]=p-f*c,e[6]=g+u*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,u=l*d,g=c*h,p=c*d;e[0]=f+p*o,e[4]=g*o-u,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=u*o-g,e[6]=p+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,u=l*d,g=c*h,p=c*d;e[0]=f-p*o,e[4]=-a*d,e[8]=g+u*o,e[1]=u+g*o,e[5]=a*h,e[9]=p-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,u=a*d,g=o*h,p=o*d;e[0]=l*h,e[4]=g*c-u,e[8]=f*c+p,e[1]=l*d,e[5]=p*c+f,e[9]=u*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,u=a*c,g=o*l,p=o*c;e[0]=l*h,e[4]=p-f*d,e[8]=g*d+u,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=u*d+g,e[10]=f-p*d}else if(t.order==="XZY"){let f=a*l,u=a*c,g=o*l,p=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=f*d+p,e[5]=a*h,e[9]=u*d-g,e[2]=g*d-u,e[6]=o*h,e[10]=p*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(P0,t,I0)}lookAt(t,e,n){let i=this.elements;return hi.subVectors(t,e),hi.lengthSq()===0&&(hi.z=1),hi.normalize(),Fs.crossVectors(n,hi),Fs.lengthSq()===0&&(Math.abs(n.z)===1?hi.x+=1e-4:hi.z+=1e-4,hi.normalize(),Fs.crossVectors(n,hi)),Fs.normalize(),Zl.crossVectors(hi,Fs),i[0]=Fs.x,i[4]=Zl.x,i[8]=hi.x,i[1]=Fs.y,i[5]=Zl.y,i[9]=hi.y,i[2]=Fs.z,i[6]=Zl.z,i[10]=hi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],u=n[13],g=n[2],p=n[6],m=n[10],x=n[14],y=n[3],S=n[7],v=n[11],T=n[15],w=i[0],_=i[4],M=i[8],I=i[12],R=i[1],N=i[5],U=i[9],X=i[13],D=i[2],V=i[6],H=i[10],z=i[14],ot=i[3],J=i[7],P=i[11],Q=i[15];return r[0]=a*w+o*R+l*D+c*ot,r[4]=a*_+o*N+l*V+c*J,r[8]=a*M+o*U+l*H+c*P,r[12]=a*I+o*X+l*z+c*Q,r[1]=h*w+d*R+f*D+u*ot,r[5]=h*_+d*N+f*V+u*J,r[9]=h*M+d*U+f*H+u*P,r[13]=h*I+d*X+f*z+u*Q,r[2]=g*w+p*R+m*D+x*ot,r[6]=g*_+p*N+m*V+x*J,r[10]=g*M+p*U+m*H+x*P,r[14]=g*I+p*X+m*z+x*Q,r[3]=y*w+S*R+v*D+T*ot,r[7]=y*_+S*N+v*V+T*J,r[11]=y*M+S*U+v*H+T*P,r[15]=y*I+S*X+v*z+T*Q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],u=t[14],g=t[3],p=t[7],m=t[11],x=t[15],y=l*u-c*f,S=o*u-c*d,v=o*f-l*d,T=a*u-c*h,w=a*f-l*h,_=a*d-o*h;return e*(p*y-m*S+x*v)-n*(g*y-m*T+x*w)+i*(g*S-p*T+x*_)-r*(g*v-p*w+m*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+i*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],u=t[11],g=t[12],p=t[13],m=t[14],x=t[15],y=e*o-n*a,S=e*l-i*a,v=e*c-r*a,T=n*l-i*o,w=n*c-r*o,_=i*c-r*l,M=h*p-d*g,I=h*m-f*g,R=h*x-u*g,N=d*m-f*p,U=d*x-u*p,X=f*x-u*m,D=y*X-S*U+v*N+T*R-w*I+_*M;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/D;return t[0]=(o*X-l*U+c*N)*V,t[1]=(i*U-n*X-r*N)*V,t[2]=(p*_-m*w+x*T)*V,t[3]=(f*w-d*_-u*T)*V,t[4]=(l*R-a*X-c*I)*V,t[5]=(e*X-i*R+r*I)*V,t[6]=(m*v-g*_-x*S)*V,t[7]=(h*_-f*v+u*S)*V,t[8]=(a*U-o*R+c*M)*V,t[9]=(n*R-e*U-r*M)*V,t[10]=(g*w-p*v+x*y)*V,t[11]=(d*v-h*w-u*y)*V,t[12]=(o*I-a*N-l*M)*V,t[13]=(e*N-n*I+i*M)*V,t[14]=(p*S-g*T-m*y)*V,t[15]=(h*T-d*S+f*y)*V,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,f=r*c,u=r*h,g=r*d,p=a*h,m=a*d,x=o*d,y=l*c,S=l*h,v=l*d,T=n.x,w=n.y,_=n.z;return i[0]=(1-(p+x))*T,i[1]=(u+v)*T,i[2]=(g-S)*T,i[3]=0,i[4]=(u-v)*w,i[5]=(1-(f+x))*w,i[6]=(m+y)*w,i[7]=0,i[8]=(g+S)*_,i[9]=(m-y)*_,i[10]=(1-(f+p))*_,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Qr.set(i[0],i[1],i[2]).length(),o=Qr.set(i[4],i[5],i[6]).length(),l=Qr.set(i[8],i[9],i[10]).length();r<0&&(a=-a),Ui.copy(this);let c=1/a,h=1/o,d=1/l;return Ui.elements[0]*=c,Ui.elements[1]*=c,Ui.elements[2]*=c,Ui.elements[4]*=h,Ui.elements[5]*=h,Ui.elements[6]*=h,Ui.elements[8]*=d,Ui.elements[9]*=d,Ui.elements[10]*=d,e.setFromRotationMatrix(Ui),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,r,a,o=Ei,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-i),f=(e+t)/(e-t),u=(n+i)/(n-i),g,p;if(l)g=r/(a-r),p=a*r/(a-r);else if(o===Ei)g=-(a+r)/(a-r),p=-2*a*r/(a-r);else if(o===da)g=-a/(a-r),p=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=Ei,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-i),f=-(e+t)/(e-t),u=-(n+i)/(n-i),g,p;if(l)g=1/(a-r),p=a/(a-r);else if(o===Ei)g=-2/(a-r),p=-(a+r)/(a-r);else if(o===da)g=-1/(a-r),p=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=g,c[14]=p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Qc.prototype.isMatrix4=!0;var Pe=Qc,Qr=new k,Ui=new Pe,P0=new k(0,0,0),I0=new k(1,1,1),Fs=new k,Zl=new k,hi=new k,Rp=new Pe,Cp=new Ki,Qi=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],d=i[2],f=i[6],u=i[10];switch(e){case"XYZ":this._y=Math.asin(be(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-be(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(be(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-be(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(be(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-be(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:re("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Rp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Rp,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Cp.setFromEuler(this),this.setFromQuaternion(Cp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qi.DEFAULT_ORDER="XYZ";var ga=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},D0=0,Pp=new k,jr=new Ki,ds=new Pe,Jl=new k,io=new k,L0=new k,N0=new Ki,Ip=new k(1,0,0),Dp=new k(0,1,0),Lp=new k(0,0,1),Np={type:"added"},U0={type:"removed"},ta={type:"childadded",child:null},qu={type:"childremoved",child:null},vn=class s extends $i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:D0++}),this.uuid=Ra(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new k,e=new Qi,n=new Ki,i=new k(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Pe},normalMatrix:{value:new ce}}),this.matrix=new Pe,this.matrixWorld=new Pe,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ga,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return jr.setFromAxisAngle(t,e),this.quaternion.multiply(jr),this}rotateOnWorldAxis(t,e){return jr.setFromAxisAngle(t,e),this.quaternion.premultiply(jr),this}rotateX(t){return this.rotateOnAxis(Ip,t)}rotateY(t){return this.rotateOnAxis(Dp,t)}rotateZ(t){return this.rotateOnAxis(Lp,t)}translateOnAxis(t,e){return Pp.copy(t).applyQuaternion(this.quaternion),this.position.add(Pp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ip,t)}translateY(t){return this.translateOnAxis(Dp,t)}translateZ(t){return this.translateOnAxis(Lp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ds.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Jl.copy(t):Jl.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),io.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ds.lookAt(io,Jl,this.up):ds.lookAt(Jl,io,this.up),this.quaternion.setFromRotationMatrix(ds),i&&(ds.extractRotation(i.matrixWorld),jr.setFromRotationMatrix(ds),this.quaternion.premultiply(jr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ae("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Np),ta.child=t,this.dispatchEvent(ta),ta.child=null):ae("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(U0),qu.child=t,this.dispatchEvent(qu),qu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ds.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ds.multiply(t.parent.matrixWorld)),t.applyMatrix4(ds),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Np),ta.child=t,this.dispatchEvent(ta),ta.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(io,t,L0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(io,N0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),f=a(t.skeletons),u=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};vn.DEFAULT_UP=new k(0,1,0);vn.DEFAULT_MATRIX_AUTO_UPDATE=!0;vn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ve=class extends vn{constructor(){super(),this.isGroup=!0,this.type="Group"}},O0={type:"move"},_a=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let p of t.hand.values()){let m=e.getJointPose(p,n),x=this._getHandJoint(c,p);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,g=.005;c.inputState.pinching&&f>u+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=u-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(O0)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ve;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Gm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bs={h:0,s:0,l:0},$l={h:0,s:0,l:0};function Yu(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var ie=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Hn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Se.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Se.workingColorSpace){return this.r=t,this.g=e,this.b=n,Se.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Se.workingColorSpace){if(t=T0(t,1),e=be(e,0,1),n=be(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Yu(a,r,t+1/3),this.g=Yu(a,r,t),this.b=Yu(a,r,t-1/3)}return Se.colorSpaceToWorking(this,i),this}setStyle(t,e=Hn){function n(r){r!==void 0&&parseFloat(r)<1&&re("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:re("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);re("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Hn){let n=Gm[t.toLowerCase()];return n!==void 0?this.setHex(n,e):re("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=xs(t.r),this.g=xs(t.g),this.b=xs(t.b),this}copyLinearToSRGB(t){return this.r=ua(t.r),this.g=ua(t.g),this.b=ua(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Hn){return Se.workingToColorSpace(Pn.copy(this),t),Math.round(be(Pn.r*255,0,255))*65536+Math.round(be(Pn.g*255,0,255))*256+Math.round(be(Pn.b*255,0,255))}getHexString(t=Hn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Se.workingColorSpace){Se.workingToColorSpace(Pn.copy(this),e);let n=Pn.r,i=Pn.g,r=Pn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Se.workingColorSpace){return Se.workingToColorSpace(Pn.copy(this),e),t.r=Pn.r,t.g=Pn.g,t.b=Pn.b,t}getStyle(t=Hn){Se.workingToColorSpace(Pn.copy(this),t);let e=Pn.r,n=Pn.g,i=Pn.b;return t!==Hn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Bs),this.setHSL(Bs.h+t,Bs.s+e,Bs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Bs),t.getHSL($l);let n=Gu(Bs.h,$l.h,e),i=Gu(Bs.s,$l.s,e),r=Gu(Bs.l,$l.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pn=new ie;ie.NAMES=Gm;var gr=class extends vn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qi,this.environmentIntensity=1,this.environmentRotation=new Qi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Oi=new k,ps=new k,Zu=new k,ms=new k,ea=new k,na=new k,Up=new k,Ju=new k,$u=new k,Ku=new k,Qu=new Xe,ju=new Xe,tf=new Xe,Hs=class s{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Oi.subVectors(t,e),i.cross(Oi);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Oi.subVectors(i,e),ps.subVectors(n,e),Zu.subVectors(t,e);let a=Oi.dot(Oi),o=Oi.dot(ps),l=Oi.dot(Zu),c=ps.dot(ps),h=ps.dot(Zu),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let f=1/d,u=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-u-g,g,u)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,ms)===null?!1:ms.x>=0&&ms.y>=0&&ms.x+ms.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,ms)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ms.x),l.addScaledVector(a,ms.y),l.addScaledVector(o,ms.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return Qu.setScalar(0),ju.setScalar(0),tf.setScalar(0),Qu.fromBufferAttribute(t,e),ju.fromBufferAttribute(t,n),tf.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Qu,r.x),a.addScaledVector(ju,r.y),a.addScaledVector(tf,r.z),a}static isFrontFacing(t,e,n,i){return Oi.subVectors(n,e),ps.subVectors(t,e),Oi.cross(ps).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Oi.subVectors(this.c,this.b),ps.subVectors(this.a,this.b),Oi.cross(ps).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;ea.subVectors(i,n),na.subVectors(r,n),Ju.subVectors(t,n);let l=ea.dot(Ju),c=na.dot(Ju);if(l<=0&&c<=0)return e.copy(n);$u.subVectors(t,i);let h=ea.dot($u),d=na.dot($u);if(h>=0&&d<=h)return e.copy(i);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(ea,a);Ku.subVectors(t,r);let u=ea.dot(Ku),g=na.dot(Ku);if(g>=0&&u<=g)return e.copy(r);let p=u*c-l*g;if(p<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(na,o);let m=h*g-u*d;if(m<=0&&d-h>=0&&u-g>=0)return Up.subVectors(r,i),o=(d-h)/(d-h+(u-g)),e.copy(i).addScaledVector(Up,o);let x=1/(m+p+f);return a=p*x,o=f*x,e.copy(n).addScaledVector(ea,a).addScaledVector(na,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ji=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Fi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Fi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Fi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Fi):Fi.fromBufferAttribute(r,a),Fi.applyMatrix4(t.matrixWorld),this.expandByPoint(Fi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Kl.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Kl.copy(n.boundingBox)),Kl.applyMatrix4(t.matrixWorld),this.union(Kl)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Fi),Fi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(so),Ql.subVectors(this.max,so),ia.subVectors(t.a,so),sa.subVectors(t.b,so),ra.subVectors(t.c,so),zs.subVectors(sa,ia),ks.subVectors(ra,sa),ur.subVectors(ia,ra);let e=[0,-zs.z,zs.y,0,-ks.z,ks.y,0,-ur.z,ur.y,zs.z,0,-zs.x,ks.z,0,-ks.x,ur.z,0,-ur.x,-zs.y,zs.x,0,-ks.y,ks.x,0,-ur.y,ur.x,0];return!ef(e,ia,sa,ra,Ql)||(e=[1,0,0,0,1,0,0,0,1],!ef(e,ia,sa,ra,Ql))?!1:(jl.crossVectors(zs,ks),e=[jl.x,jl.y,jl.z],ef(e,ia,sa,ra,Ql))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Fi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Fi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(gs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),gs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),gs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),gs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),gs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),gs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),gs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),gs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(gs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},gs=[new k,new k,new k,new k,new k,new k,new k,new k],Fi=new k,Kl=new ji,ia=new k,sa=new k,ra=new k,zs=new k,ks=new k,ur=new k,so=new k,Ql=new k,jl=new k,fr=new k;function ef(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){fr.fromArray(s,r);let o=i.x*Math.abs(fr.x)+i.y*Math.abs(fr.y)+i.z*Math.abs(fr.z),l=t.dot(fr),c=e.dot(fr),h=n.dot(fr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var on=new k,tc=new Dt,F0=0,zi=class extends $i{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:F0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Um,this.updateRanges=[],this.gpuType=wi,this.version=0,this._normalizationScale=t!==void 0?Hf(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)tc.fromBufferAttribute(this,e),tc.applyMatrix3(t),this.setXY(e,tc.x,tc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyMatrix3(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyMatrix4(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyNormalMatrix(t),this.setXYZ(e,on.x,on.y,on.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.transformDirection(t),this.setXYZ(e,on.x,on.y,on.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):E0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):w0(t,this.array)}};var vo=class extends zi{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var yo=class extends zi{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ce=class extends zi{constructor(t,e,n){super(new Float32Array(t),e,n)}},B0=new ji,ro=new k,nf=new k,Vs=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):B0.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ro.subVectors(t,this.center);let e=ro.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ro,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(nf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ro.copy(t.center).add(nf)),this.expandByPoint(ro.copy(t.center).sub(nf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},z0=0,Ti=new Pe,sf=new vn,aa=new k,ui=new ji,ao=new ji,_n=new k,Dn=class s extends $i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:z0++}),this.uuid=Ra(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(S0(t)?yo:vo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ce().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ti.makeRotationFromQuaternion(t),this.applyMatrix4(Ti),this}rotateX(t){return Ti.makeRotationX(t),this.applyMatrix4(Ti),this}rotateY(t){return Ti.makeRotationY(t),this.applyMatrix4(Ti),this}rotateZ(t){return Ti.makeRotationZ(t),this.applyMatrix4(Ti),this}translate(t,e,n){return Ti.makeTranslation(t,e,n),this.applyMatrix4(Ti),this}scale(t,e,n){return Ti.makeScale(t,e,n),this.applyMatrix4(Ti),this}lookAt(t){return sf.lookAt(t),sf.updateMatrix(),this.applyMatrix4(sf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(aa).negate(),this.translate(aa.x,aa.y,aa.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ce(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&re("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ji);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ae("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];ui.setFromBufferAttribute(r),this.morphTargetsRelative?(_n.addVectors(this.boundingBox.min,ui.min),this.boundingBox.expandByPoint(_n),_n.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(_n)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ae('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ae("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let n=this.boundingSphere.center;if(ui.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ao.setFromBufferAttribute(o),this.morphTargetsRelative?(_n.addVectors(ui.min,ao.min),ui.expandByPoint(_n),_n.addVectors(ui.max,ao.max),ui.expandByPoint(_n)):(ui.expandByPoint(ao.min),ui.expandByPoint(ao.max))}ui.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)_n.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(_n));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)_n.fromBufferAttribute(o,c),l&&(aa.fromBufferAttribute(t,c),_n.add(aa)),i=Math.max(i,n.distanceToSquared(_n))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&ae('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ae("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new zi(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new k,l[I]=new k;let h=new k,d=new k,f=new k,u=new Dt,g=new Dt,p=new Dt,m=new k,x=new k;function y(I,R,N){c[I]=c[R]=c[N]=1,h.fromBufferAttribute(n,I),d.fromBufferAttribute(n,R),f.fromBufferAttribute(n,N),u.fromBufferAttribute(r,I),g.fromBufferAttribute(r,R),p.fromBufferAttribute(r,N),d.sub(h),f.sub(h),g.sub(u),p.sub(u);let U=1/(g.x*p.y-p.x*g.y);isFinite(U)&&(m.copy(d).multiplyScalar(p.y).addScaledVector(f,-g.y).multiplyScalar(U),x.copy(f).multiplyScalar(g.x).addScaledVector(d,-p.x).multiplyScalar(U),o[I].add(m),o[R].add(m),o[N].add(m),l[I].add(x),l[R].add(x),l[N].add(x))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let I=0,R=S.length;I<R;++I){let N=S[I],U=N.start,X=N.count;for(let D=U,V=U+X;D<V;D+=3)y(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let v=new k,T=new k,w=new k,_=new k;function M(I){w.fromBufferAttribute(i,I),_.copy(w);let R=o[I];v.copy(R),v.sub(w.multiplyScalar(w.dot(R))).normalize(),T.crossVectors(_,R);let U=T.dot(l[I])<0?-1:1;a.setXYZW(I,v.x,v.y,v.z,U)}for(let I=0,R=n.count;I<R;++I)c[I]&&M(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new zi(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);let i=new k,r=new k,a=new k,o=new k,l=new k,c=new k,h=new k,d=new k;if(t)for(let f=0,u=t.count;f<u;f+=3){let g=t.getX(f+0),p=t.getX(f+1),m=t.getX(f+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,p),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(p,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,u=e.count;f<u;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)_n.fromBufferAttribute(t,e),_n.normalize(),t.setXYZ(e,_n.x,_n.y,_n.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,f=new c.constructor(l.length*h),u=0,g=0;for(let p=0,m=l.length;p<m;p++){o.isInterleavedBufferAttribute?u=l[p]*o.data.stride+o.offset:u=l[p]*h;for(let x=0;x<h;x++)f[g++]=c[u++]}return new zi(f,h,d)}if(this.index===null)return re("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let f=c[h],u=t(f,n);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let u=c[d];h.push(u.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var rf=new k,k0=new k,G0=new ce,Bi=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=rf.subVectors(n,e).cross(k0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(rf),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||G0.getNormalMatrix(t),i=this.coplanarPoint(rf).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},H0=0,ys=class extends $i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=Ra(),this.name="",this.type="Material",this.blending=Ea,this.side=$s,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rf,this.blendDst=Cf,this.blendEquation=wr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ie(0,0,0),this.blendAlpha=0,this.depthFunc=fa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xc,this.stencilZFail=xc,this.stencilZPass=xc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){re(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){re(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ie().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Bi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Dt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Dt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var _s=new k,af=new k,ec=new k,nc=new k,Mo=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,_s)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=_s.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(_s.copy(this.origin).addScaledVector(this.direction,e),_s.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){af.copy(t).add(e).multiplyScalar(.5),ec.copy(e).sub(t).normalize(),nc.copy(this.origin).sub(af);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ec),o=nc.dot(this.direction),l=-nc.dot(ec),c=nc.lengthSq(),h=Math.abs(1-a*a),d,f,u,g;if(h>0)if(d=a*l-o,f=a*o-l,g=r*h,d>=0)if(f>=-g)if(f<=g){let p=1/h;d*=p,f*=p,u=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;else f<=-g?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c):f<=g?(d=0,f=Math.min(Math.max(-r,-l),r),u=f*(f+2*l)+c):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(af).addScaledVector(ec,f),u}intersectSphere(t,e){if(t.radius<0)return null;_s.subVectors(t.center,this.origin);let n=_s.dot(this.direction),i=_s.dot(_s)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),d>=0?(o=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,_s)!==null}intersectTriangle(t,e,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,f=t.y-a.y,u=t.z-a.z,g=e.x-a.x,p=e.y-a.y,m=e.z-a.z,x=n.x-a.x,y=n.y-a.y,S=n.z-a.z,v=Math.abs(l),T=Math.abs(c),w=Math.abs(h),_,M,I,R,N,U,X,D,V,H,z,ot;if(v>=T&&v>=w?(I=l,U=d,V=g,ot=x,l>=0?(_=c,M=h,R=f,N=u,X=p,D=m,H=y,z=S):(_=h,M=c,R=u,N=f,X=m,D=p,H=S,z=y)):T>=w?(I=c,U=f,V=p,ot=y,c>=0?(_=h,M=l,R=u,N=d,X=m,D=g,H=S,z=x):(_=l,M=h,R=d,N=u,X=g,D=m,H=x,z=S)):(I=h,U=u,V=m,ot=S,h>=0?(_=l,M=c,R=d,N=f,X=g,D=p,H=x,z=y):(_=c,M=l,R=f,N=d,X=p,D=g,H=y,z=x)),I===0)return null;let J=_/I,P=M/I,Q=1/I,Nt=R-J*U,Gt=N-P*U,j=X-J*V,Mt=D-P*V,Lt=H-J*ot,Ot=z-P*ot,gt=Lt*Mt-Ot*j,Ht=Nt*Ot-Gt*Lt,fe=j*Gt-Mt*Nt;if(i){if(gt<0||Ht<0||fe<0)return null}else if((gt<0||Ht<0||fe<0)&&(gt>0||Ht>0||fe>0))return null;let Vt=gt+Ht+fe;if(Vt===0)return null;let $t=Q*(gt*U+Ht*V+fe*ot);return(Vt>0?$t<0:$t>0)?null:this.at($t/Vt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ln=class extends ys{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qi,this.combine=jc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Op=new Pe,dr=new Mo,ic=new Vs,Fp=new k,sc=new k,rc=new k,ac=new k,of=new k,oc=new k,Bp=new k,lc=new k,ue=class extends vn{constructor(t=new Dn,e=new Ln){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(r&&o){oc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&(of.fromBufferAttribute(d,t),a?oc.addScaledVector(of,h):oc.addScaledVector(of.sub(e),h))}e.add(oc)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ic.copy(n.boundingSphere),ic.applyMatrix4(r),dr.copy(t.ray).recast(t.near),!(ic.containsPoint(dr.origin)===!1&&(dr.intersectSphere(ic,Fp)===null||dr.origin.distanceToSquared(Fp)>(t.far-t.near)**2))&&(Op.copy(r).invert(),dr.copy(t.ray).applyMatrix4(Op),!(n.boundingBox!==null&&dr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,dr)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,p=f.length;g<p;g++){let m=f[g],x=a[m.materialIndex],y=Math.max(m.start,u.start),S=Math.min(o.count,Math.min(m.start+m.count,u.start+u.count));for(let v=y,T=S;v<T;v+=3){let w=o.getX(v),_=o.getX(v+1),M=o.getX(v+2);i=cc(this,x,t,n,c,h,d,w,_,M),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,u.start),p=Math.min(o.count,u.start+u.count);for(let m=g,x=p;m<x;m+=3){let y=o.getX(m),S=o.getX(m+1),v=o.getX(m+2);i=cc(this,a,t,n,c,h,d,y,S,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,p=f.length;g<p;g++){let m=f[g],x=a[m.materialIndex],y=Math.max(m.start,u.start),S=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let v=y,T=S;v<T;v+=3){let w=v,_=v+1,M=v+2;i=cc(this,x,t,n,c,h,d,w,_,M),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,u.start),p=Math.min(l.count,u.start+u.count);for(let m=g,x=p;m<x;m+=3){let y=m,S=m+1,v=m+2;i=cc(this,a,t,n,c,h,d,y,S,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function V0(s,t,e,n,i,r,a,o){let l;if(t.side===Tn?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===$s,o),l===null)return null;lc.copy(o),lc.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(lc);return c<e.near||c>e.far?null:{distance:c,point:lc.clone(),object:s}}function cc(s,t,e,n,i,r,a,o,l,c){s.getVertexPosition(o,sc),s.getVertexPosition(l,rc),s.getVertexPosition(c,ac);let h=V0(s,t,e,n,sc,rc,ac,Bp);if(h){let d=new k;Hs.getBarycoord(Bp,sc,rc,ac,d),i&&(h.uv=Hs.getInterpolatedAttribute(i,o,l,c,d,new Dt)),r&&(h.uv1=Hs.getInterpolatedAttribute(r,o,l,c,d,new Dt)),a&&(h.normal=Hs.getInterpolatedAttribute(a,o,l,c,d,new k),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new k,materialIndex:0};Hs.getNormal(sc,rc,ac,f.normal),h.face=f,h.barycoord=d}return h}var So=class extends Wn{constructor(t=null,e=1,n=1,i,r,a,o,l,c=xn,h=xn,d,f){super(null,a,o,l,c,h,i,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var bo=class extends zi{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},oa=new Pe,zp=new Pe,hc=[],kp=new ji,W0=new Pe,oo=new ue,lo=new Vs,_r=class extends ue{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new bo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,W0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ji),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,oa),kp.copy(t.boundingBox).applyMatrix4(oa),this.boundingBox.union(kp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,oa),lo.copy(t.boundingSphere).applyMatrix4(oa),this.boundingSphere.union(lo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(oo.geometry=this.geometry,oo.material=this.material,oo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),lo.copy(this.boundingSphere),lo.applyMatrix4(n),t.ray.intersectsSphere(lo)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,oa),zp.multiplyMatrices(n,oa),oo.matrixWorld=zp,oo.raycast(t,hc);for(let a=0,o=hc.length;a<o;a++){let l=hc[a];l.instanceId=r,l.object=this,e.push(l)}hc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new bo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new So(new Float32Array(i*this.count),i,this.count,ah,wi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},pr=new Vs,X0=new Dt(.5,.5),uc=new k,Ws=class{constructor(t=new Bi,e=new Bi,n=new Bi,i=new Bi,r=new Bi,a=new Bi){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ei,n=!1){let i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],f=r[6],u=r[7],g=r[8],p=r[9],m=r[10],x=r[11],y=r[12],S=r[13],v=r[14],T=r[15];if(i[0].setComponents(c-a,u-h,x-g,T-y).normalize(),i[1].setComponents(c+a,u+h,x+g,T+y).normalize(),i[2].setComponents(c+o,u+d,x+p,T+S).normalize(),i[3].setComponents(c-o,u-d,x-p,T-S).normalize(),n)i[4].setComponents(l,f,m,v).normalize(),i[5].setComponents(c-l,u-f,x-m,T-v).normalize();else if(i[4].setComponents(c-l,u-f,x-m,T-v).normalize(),e===Ei)i[5].setComponents(c+l,u+f,x+m,T+v).normalize();else if(e===da)i[5].setComponents(l,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),pr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),pr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(pr)}intersectsSprite(t){pr.center.set(0,0,0);let e=X0.distanceTo(t.center);return pr.radius=.7071067811865476+e,pr.applyMatrix4(t.matrixWorld),this.intersectsSphere(pr)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(uc.x=i.normal.x>0?t.max.x:t.min.x,uc.y=i.normal.y>0?t.max.y:t.min.y,uc.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(uc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Gp=new Pe,Lc=class s{constructor(){this.coordinateSystem=Ei,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];Gp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Ws),n[i].setFromProjectionMatrix(Gp,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new Ws),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var To=class extends Wn{constructor(t=[],e=Rr,n,i,r,a,o,l,c,h){super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Eo=class extends Wn{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ms=class extends Wn{constructor(t,e,n=ki,i,r,a,o=xn,l=xn,c,h=vs,d=1){if(h!==vs&&h!==Ts)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:d};super(f,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ma(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},wo=class extends Ms{constructor(t,e=ki,n=Rr,i,r,a=xn,o=xn,l,c=vs){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,i,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ao=class extends Wn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ts=class s extends Dn{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],f=0,u=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,i,a,2),g("x","z","y",1,-1,t,n,-e,i,a,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Ce(c,3)),this.setAttribute("normal",new Ce(h,3)),this.setAttribute("uv",new Ce(d,2));function g(p,m,x,y,S,v,T,w,_,M,I){let R=v/_,N=T/M,U=v/2,X=T/2,D=w/2,V=_+1,H=M+1,z=0,ot=0,J=new k;for(let P=0;P<H;P++){let Q=P*N-X;for(let Nt=0;Nt<V;Nt++){let Gt=Nt*R-U;J[p]=Gt*y,J[m]=Q*S,J[x]=D,c.push(J.x,J.y,J.z),J[p]=0,J[m]=0,J[x]=w>0?1:-1,h.push(J.x,J.y,J.z),d.push(Nt/_),d.push(1-P/M),z+=1}}for(let P=0;P<M;P++)for(let Q=0;Q<_;Q++){let Nt=f+Q+V*P,Gt=f+Q+V*(P+1),j=f+(Q+1)+V*(P+1),Mt=f+(Q+1)+V*P;l.push(Nt,Gt,Mt),l.push(Gt,j,Mt),ot+=6}o.addGroup(u,ot,I),u+=ot,f+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ro=class s extends Dn{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new k,h=new Dt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){let u=n+d/e*i;c.x=t*Math.cos(u),c.y=t*Math.sin(u),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Ce(a,3)),this.setAttribute("normal",new Ce(o,3)),this.setAttribute("uv",new Ce(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},xr=class s extends Dn{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],d=[],f=[],u=[],g=0,p=[],m=n/2,x=0;y(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Ce(d,3)),this.setAttribute("normal",new Ce(f,3)),this.setAttribute("uv",new Ce(u,2));function y(){let v=new k,T=new k,w=0,_=(e-t)/n;for(let M=0;M<=r;M++){let I=[],R=M/r,N=R*(e-t)+t;for(let U=0;U<=i;U++){let X=U/i,D=X*l+o,V=Math.sin(D),H=Math.cos(D);T.x=N*V,T.y=-R*n+m,T.z=N*H,d.push(T.x,T.y,T.z),v.set(V,_,H).normalize(),f.push(v.x,v.y,v.z),u.push(X,1-R),I.push(g++)}p.push(I)}for(let M=0;M<i;M++)for(let I=0;I<r;I++){let R=p[I][M],N=p[I+1][M],U=p[I+1][M+1],X=p[I][M+1];(t>0||I!==0)&&(h.push(R,N,X),w+=3),(e>0||I!==r-1)&&(h.push(N,U,X),w+=3)}c.addGroup(x,w,0),x+=w}function S(v){let T=g,w=new Dt,_=new k,M=0,I=v===!0?t:e,R=v===!0?1:-1;for(let U=1;U<=i;U++)d.push(0,m*R,0),f.push(0,R,0),u.push(.5,.5),g++;let N=g;for(let U=0;U<=i;U++){let D=U/i*l+o,V=Math.cos(D),H=Math.sin(D);_.x=I*H,_.y=m*R,_.z=I*V,d.push(_.x,_.y,_.z),f.push(0,R,0),w.x=V*.5+.5,w.y=H*.5*R+.5,u.push(w.x,w.y),g++}for(let U=0;U<i;U++){let X=T+U,D=N+U;v===!0?h.push(D,D+1,X):h.push(D+1,D,X),M+=3}c.addGroup(x,M,v===!0?1:2),x+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Co=class s extends xr{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var fi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){re("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let h=n[i],f=n[i+1]-h,u=(a-h)/f;return(i+u)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new Dt:new k);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new k,i=[],r=[],a=[],o=new k,l=new Pe;for(let u=0;u<=t;u++){let g=u/t;i[u]=this.getTangentAt(g,new k)}r[0]=new k,a[0]=new k;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),d=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(i[u-1],i[u]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(be(i[u-1].dot(i[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,g))}a[u].crossVectors(i[u],r[u])}if(e===!0){let u=Math.acos(be(r[0].dot(r[t]),-1,1));u/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],u*g)),a[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},xa=class extends fi{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Dt){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,u=c-this.aY;l=f*h-u*d+this.aX,c=f*d+u*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Nc=class extends xa{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Vf(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+d)+(l-o)/d;f*=h,u*=h,i(a,o,f,u)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+n*o}}}var Hp=new k,Vp=new k,lf=new Vf,cf=new Vf,hf=new Vf,Xs=class extends fi{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new k){let n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(Vp.subVectors(i[0],i[1]).add(i[0]),c=Vp);let d=i[o%r],f=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(Hp.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Hp),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),u),p=Math.pow(d.distanceToSquared(f),u),m=Math.pow(f.distanceToSquared(h),u);p<1e-4&&(p=1),g<1e-4&&(g=p),m<1e-4&&(m=p),lf.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,g,p,m),cf.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,g,p,m),hf.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,g,p,m)}else this.curveType==="catmullrom"&&(lf.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),cf.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),hf.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return n.set(lf.calc(l),cf.calc(l),hf.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new k().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Wp(s,t,e,n,i){let r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function q0(s,t){let e=1-s;return e*e*t}function Y0(s,t){return 2*(1-s)*s*t}function Z0(s,t){return s*s*t}function uo(s,t,e,n){return q0(s,t)+Y0(s,e)+Z0(s,n)}function J0(s,t){let e=1-s;return e*e*e*t}function $0(s,t){let e=1-s;return 3*e*e*s*t}function K0(s,t){return 3*(1-s)*s*s*t}function Q0(s,t){return s*s*s*t}function fo(s,t,e,n,i){return J0(s,t)+$0(s,e)+K0(s,n)+Q0(s,i)}var Po=class extends fi{constructor(t=new Dt,e=new Dt,n=new Dt,i=new Dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Dt){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(fo(t,i.x,r.x,a.x,o.x),fo(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Uc=class extends fi{constructor(t=new k,e=new k,n=new k,i=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new k){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(fo(t,i.x,r.x,a.x,o.x),fo(t,i.y,r.y,a.y,o.y),fo(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Io=class extends fi{constructor(t=new Dt,e=new Dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Dt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Oc=class extends fi{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Do=class extends fi{constructor(t=new Dt,e=new Dt,n=new Dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Dt){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(uo(t,i.x,r.x,a.x),uo(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Lo=class extends fi{constructor(t=new k,e=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new k){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(uo(t,i.x,r.x,a.x),uo(t,i.y,r.y,a.y),uo(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},No=class extends fi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Dt){let n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],d=i[a>i.length-3?i.length-1:a+2];return n.set(Wp(o,l.x,c.x,h.x,d.x),Wp(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new Dt().fromArray(i))}return this}},Fc=Object.freeze({__proto__:null,ArcCurve:Nc,CatmullRomCurve3:Xs,CubicBezierCurve:Po,CubicBezierCurve3:Uc,EllipseCurve:xa,LineCurve:Io,LineCurve3:Oc,QuadraticBezierCurve:Do,QuadraticBezierCurve3:Lo,SplineCurve:No}),Bc=class extends fi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Fc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Fc[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},Uo=class extends Bc{constructor(t){super(),this.type="Path",this.currentPoint=new Dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Io(this.currentPoint.clone(),new Dt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new Do(this.currentPoint.clone(),new Dt(t,e),new Dt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){let o=new Po(this.currentPoint.clone(),new Dt(t,e),new Dt(n,i),new Dt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new No(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,a,o,l),this}absellipse(t,e,n,i,r,a,o,l){let c=new xa(t,e,n,i,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},vr=class extends Uo{constructor(t){super(t),this.uuid=Ra(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Uo().fromJSON(i))}return this}};function j0(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=Hm(s,0,i,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=sx(s,t,r,e)),s.length>80*e){o=s[0],l=s[1];let h=o,d=l;for(let f=e;f<i;f+=e){let u=s[f],g=s[f+1];u<o&&(o=u),g<l&&(l=g),u>h&&(h=u),g>d&&(d=g)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return Oo(r,a,e,o,l,c,0),a}function Hm(s,t,e,n,i){let r;if(i===mx(s,t,e,n)>0)for(let a=t;a<e;a+=n)r=Xp(a/n|0,s[a],s[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Xp(a/n|0,s[a],s[a+1],r);return r&&va(r,r.next)&&(Bo(r),r=r.next),r}function yr(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(va(e,e.next)||$e(e.prev,e,e.next)===0)){if(Bo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Oo(s,t,e,n,i,r,a){if(!s)return;!a&&r&&cx(s,n,i,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?ex(s,n,i,r):tx(s)){t.push(l.i,s.i,c.i),Bo(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=nx(yr(s),t),Oo(s,t,e,n,i,r,2)):a===2&&ix(s,t,e,n,i,r):Oo(yr(s),t,e,n,i,r,1);break}}}function tx(s){let t=s.prev,e=s,n=s.next;if($e(t,e,n)>=0)return!1;let i=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(i,r,a),d=Math.min(o,l,c),f=Math.max(i,r,a),u=Math.max(o,l,c),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=d&&g.y<=u&&co(i,o,r,l,a,c,g.x,g.y)&&$e(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function ex(s,t,e,n){let i=s.prev,r=s,a=s.next;if($e(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,h=i.y,d=r.y,f=a.y,u=Math.min(o,l,c),g=Math.min(h,d,f),p=Math.max(o,l,c),m=Math.max(h,d,f),x=gf(u,g,t,e,n),y=gf(p,m,t,e,n),S=s.prevZ,v=s.nextZ;for(;S&&S.z>=x&&v&&v.z<=y;){if(S.x>=u&&S.x<=p&&S.y>=g&&S.y<=m&&S!==i&&S!==a&&co(o,h,l,d,c,f,S.x,S.y)&&$e(S.prev,S,S.next)>=0||(S=S.prevZ,v.x>=u&&v.x<=p&&v.y>=g&&v.y<=m&&v!==i&&v!==a&&co(o,h,l,d,c,f,v.x,v.y)&&$e(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;S&&S.z>=x;){if(S.x>=u&&S.x<=p&&S.y>=g&&S.y<=m&&S!==i&&S!==a&&co(o,h,l,d,c,f,S.x,S.y)&&$e(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;v&&v.z<=y;){if(v.x>=u&&v.x<=p&&v.y>=g&&v.y<=m&&v!==i&&v!==a&&co(o,h,l,d,c,f,v.x,v.y)&&$e(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function nx(s,t){let e=s;do{let n=e.prev,i=e.next.next;!va(n,i)&&Wm(n,e,e.next,i)&&Fo(n,i)&&Fo(i,n)&&(t.push(n.i,e.i,i.i),Bo(e),Bo(e.next),e=s=i),e=e.next}while(e!==s);return yr(e)}function ix(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&fx(a,o)){let l=Xm(a,o);a=yr(a,a.next),l=yr(l,l.next),Oo(a,t,e,n,i,r,0),Oo(l,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function sx(s,t,e,n){let i=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:s.length,c=Hm(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(ux(c))}i.sort(rx);for(let r=0;r<i.length;r++)e=ax(i[r],e);return e}function rx(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function ax(s,t){let e=ox(s,t);if(!e)return t;let n=Xm(e,s);return yr(n,n.next),yr(e,e.next)}function ox(s,t){let e=t,n=s.x,i=s.y,r=-1/0,a;if(va(s,e))return e;do{if(va(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let d=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Vm(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let d=Math.abs(i-e.y)/(n-e.x);Fo(e,s)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&lx(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function lx(s,t){return $e(s.prev,s,t.prev)<0&&$e(t.next,s,s.next)<0}function cx(s,t,e,n){let i=s;do i.z===0&&(i.z=gf(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,hx(i)}function hx(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,e*=2}while(t>1);return s}function gf(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function ux(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Vm(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function co(s,t,e,n,i,r,a,o){return!(s===a&&t===o)&&Vm(s,t,e,n,i,r,a,o)}function fx(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!dx(s,t)&&(Fo(s,t)&&Fo(t,s)&&px(s,t)&&($e(s.prev,s,t.prev)||$e(s,t.prev,t))||va(s,t)&&$e(s.prev,s,s.next)>0&&$e(t.prev,t,t.next)>0)}function $e(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function va(s,t){return s.x===t.x&&s.y===t.y}function Wm(s,t,e,n){let i=dc($e(s,t,e)),r=dc($e(s,t,n)),a=dc($e(e,n,s)),o=dc($e(e,n,t));return!!(i!==r&&a!==o||i===0&&fc(s,e,t)||r===0&&fc(s,n,t)||a===0&&fc(e,s,n)||o===0&&fc(e,t,n))}function fc(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function dc(s){return s>0?1:s<0?-1:0}function dx(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Wm(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Fo(s,t){return $e(s.prev,s,s.next)<0?$e(s,t,s.next)>=0&&$e(s,s.prev,t)>=0:$e(s,t,s.prev)<0||$e(s,s.next,t)<0}function px(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Xm(s,t){let e=_f(s.i,s.x,s.y),n=_f(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Xp(s,t,e,n){let i=_f(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Bo(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function _f(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function mx(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var xf=class{static triangulate(t,e,n=2){return j0(t,e,n)}},mr=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];qp(t),Yp(n,t);let a=t.length;e.forEach(qp);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,Yp(n,e[l]);let o=xf.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function qp(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Yp(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var ya=class s extends Dn{constructor(t=new vr([new Dt(.5,.5),new Dt(-.5,.5),new Dt(-.5,-.5),new Dt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Ce(i,3)),this.setAttribute("uv",new Ce(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:u-.1,p=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:gx,S,v=!1,T,w,_,M;if(x){S=x.getSpacedPoints(h),v=!0,f=!1;let st=x.isCatmullRomCurve3?x.closed:!1;T=x.computeFrenetFrames(h,st),w=new k,_=new k,M=new k}f||(m=0,u=0,g=0,p=0);let I=o.extractPoints(c),R=I.shape,N=I.holes;if(!mr.isClockWise(R)){R=R.reverse();for(let st=0,mt=N.length;st<mt;st++){let vt=N[st];mr.isClockWise(vt)&&(N[st]=vt.reverse())}}function X(st){let vt=10000000000000001e-36,B=st[0];for(let Tt=1;Tt<=st.length;Tt++){let jt=Tt%st.length,Xt=st[jt],Kt=Xt.x-B.x,te=Xt.y-B.y,Qt=Kt*Kt+te*te,F=Math.max(Math.abs(Xt.x),Math.abs(Xt.y),Math.abs(B.x),Math.abs(B.y)),he=vt*F*F;if(Qt<=he){st.splice(jt,1),Tt--;continue}B=Xt}}X(R),N.forEach(X);let D=N.length,V=R;for(let st=0;st<D;st++){let mt=N[st];R=R.concat(mt)}function H(st,mt,vt){return mt||ae("ExtrudeGeometry: vec does not exist"),st.clone().addScaledVector(mt,vt)}let z=R.length;function ot(st,mt,vt){let B,Tt,jt,Xt=st.x-mt.x,Kt=st.y-mt.y,te=vt.x-st.x,Qt=vt.y-st.y,F=Xt*Xt+Kt*Kt,he=Xt*Qt-Kt*te;if(Math.abs(he)>Number.EPSILON){let se=Math.sqrt(F),ee=Math.sqrt(te*te+Qt*Qt),bt=mt.x-Kt/se,_e=mt.y+Xt/se,Yt=vt.x-Qt/ee,ne=vt.y+te/ee,C=((Yt-bt)*Qt-(ne-_e)*te)/(Xt*Qt-Kt*te);B=bt+Xt*C-st.x,Tt=_e+Kt*C-st.y;let b=B*B+Tt*Tt;if(b<=2)return new Dt(B,Tt);jt=Math.sqrt(b/2)}else{let se=!1;Xt>Number.EPSILON?te>Number.EPSILON&&(se=!0):Xt<-Number.EPSILON?te<-Number.EPSILON&&(se=!0):Math.sign(Kt)===Math.sign(Qt)&&(se=!0),se?(B=-Kt,Tt=Xt,jt=Math.sqrt(F)):(B=Xt,Tt=Kt,jt=Math.sqrt(F/2))}return new Dt(B/jt,Tt/jt)}let J=[];for(let st=0,mt=V.length,vt=mt-1,B=st+1;st<mt;st++,vt++,B++)vt===mt&&(vt=0),B===mt&&(B=0),J[st]=ot(V[st],V[vt],V[B]);let P=[],Q,Nt=J.concat();for(let st=0,mt=D;st<mt;st++){let vt=N[st];Q=[];for(let B=0,Tt=vt.length,jt=Tt-1,Xt=B+1;B<Tt;B++,jt++,Xt++)jt===Tt&&(jt=0),Xt===Tt&&(Xt=0),Q[B]=ot(vt[B],vt[jt],vt[Xt]);P.push(Q),Nt=Nt.concat(Q)}let Gt;if(m===0)Gt=mr.triangulateShape(V,N);else{let st=[],mt=[];for(let vt=0;vt<m;vt++){let B=vt/m,Tt=u*Math.cos(B*Math.PI/2),jt=g*Math.sin(B*Math.PI/2)+p;for(let Xt=0,Kt=V.length;Xt<Kt;Xt++){let te=H(V[Xt],J[Xt],jt);Ht(te.x,te.y,-Tt),B===0&&st.push(te)}for(let Xt=0,Kt=D;Xt<Kt;Xt++){let te=N[Xt];Q=P[Xt];let Qt=[];for(let F=0,he=te.length;F<he;F++){let se=H(te[F],Q[F],jt);Ht(se.x,se.y,-Tt),B===0&&Qt.push(se)}B===0&&mt.push(Qt)}}Gt=mr.triangulateShape(st,mt)}let j=Gt.length,Mt=g+p;for(let st=0;st<z;st++){let mt=f?H(R[st],Nt[st],Mt):R[st];v?(_.copy(T.normals[0]).multiplyScalar(mt.x),w.copy(T.binormals[0]).multiplyScalar(mt.y),M.copy(S[0]).add(_).add(w),Ht(M.x,M.y,M.z)):Ht(mt.x,mt.y,0)}for(let st=1;st<=h;st++)for(let mt=0;mt<z;mt++){let vt=f?H(R[mt],Nt[mt],Mt):R[mt];v?(_.copy(T.normals[st]).multiplyScalar(vt.x),w.copy(T.binormals[st]).multiplyScalar(vt.y),M.copy(S[st]).add(_).add(w),Ht(M.x,M.y,M.z)):Ht(vt.x,vt.y,d/h*st)}for(let st=m-1;st>=0;st--){let mt=st/m,vt=u*Math.cos(mt*Math.PI/2),B=g*Math.sin(mt*Math.PI/2)+p;for(let Tt=0,jt=V.length;Tt<jt;Tt++){let Xt=H(V[Tt],J[Tt],B);Ht(Xt.x,Xt.y,d+vt)}for(let Tt=0,jt=N.length;Tt<jt;Tt++){let Xt=N[Tt];Q=P[Tt];for(let Kt=0,te=Xt.length;Kt<te;Kt++){let Qt=H(Xt[Kt],Q[Kt],B);v?Ht(Qt.x,Qt.y+S[h-1].y,S[h-1].x+vt):Ht(Qt.x,Qt.y,d+vt)}}}Lt(),Ot();function Lt(){let st=i.length/3;if(f){let mt=0,vt=z*mt;for(let B=0;B<j;B++){let Tt=Gt[B];fe(Tt[2]+vt,Tt[1]+vt,Tt[0]+vt)}mt=h+m*2,vt=z*mt;for(let B=0;B<j;B++){let Tt=Gt[B];fe(Tt[0]+vt,Tt[1]+vt,Tt[2]+vt)}}else{for(let mt=0;mt<j;mt++){let vt=Gt[mt];fe(vt[2],vt[1],vt[0])}for(let mt=0;mt<j;mt++){let vt=Gt[mt];fe(vt[0]+z*h,vt[1]+z*h,vt[2]+z*h)}}n.addGroup(st,i.length/3-st,0)}function Ot(){let st=i.length/3,mt=0;gt(V,mt),mt+=V.length;for(let vt=0,B=N.length;vt<B;vt++){let Tt=N[vt];gt(Tt,mt),mt+=Tt.length}n.addGroup(st,i.length/3-st,1)}function gt(st,mt){let vt=st.length;for(;--vt>=0;){let B=vt,Tt=vt-1;Tt<0&&(Tt=st.length-1);for(let jt=0,Xt=h+m*2;jt<Xt;jt++){let Kt=z*jt,te=z*(jt+1),Qt=mt+B+Kt,F=mt+Tt+Kt,he=mt+Tt+te,se=mt+B+te;Vt(Qt,F,he,se)}}}function Ht(st,mt,vt){l.push(st),l.push(mt),l.push(vt)}function fe(st,mt,vt){$t(st),$t(mt),$t(vt);let B=i.length/3,Tt=y.generateTopUV(n,i,B-3,B-2,B-1);Bt(Tt[0]),Bt(Tt[1]),Bt(Tt[2])}function Vt(st,mt,vt,B){$t(st),$t(mt),$t(B),$t(mt),$t(vt),$t(B);let Tt=i.length/3,jt=y.generateSideWallUV(n,i,Tt-6,Tt-3,Tt-2,Tt-1);Bt(jt[0]),Bt(jt[1]),Bt(jt[3]),Bt(jt[1]),Bt(jt[2]),Bt(jt[3])}function $t(st){i.push(l[st*3+0]),i.push(l[st*3+1]),i.push(l[st*3+2])}function Bt(st){r.push(st.x),r.push(st.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return _x(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Fc[i.type]().fromJSON(i)),new s(n,t.options)}},gx={generateTopUV:function(s,t,e,n,i){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new Dt(r,a),new Dt(o,l),new Dt(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],f=t[i*3],u=t[i*3+1],g=t[i*3+2],p=t[r*3],m=t[r*3+1],x=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Dt(a,1-l),new Dt(c,1-d),new Dt(f,1-g),new Dt(p,1-x)]:[new Dt(o,1-l),new Dt(h,1-d),new Dt(u,1-g),new Dt(m,1-x)]}};function _x(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var qn=class s extends Dn{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,d=t/o,f=e/l,u=[],g=[],p=[],m=[];for(let x=0;x<h;x++){let y=x*f-a;for(let S=0;S<c;S++){let v=S*d-r;g.push(v,-y,0),p.push(0,0,1),m.push(S/o),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let y=0;y<o;y++){let S=y+c*x,v=y+c*(x+1),T=y+1+c*(x+1),w=y+1+c*x;u.push(S,v,w),u.push(v,T,w)}this.setIndex(u),this.setAttribute("position",new Ce(g,3)),this.setAttribute("normal",new Ce(p,3)),this.setAttribute("uv",new Ce(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},zo=class s extends Dn{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],h=[],d=t,f=(e-t)/i,u=new k,g=new Dt;for(let p=0;p<=i;p++){for(let m=0;m<=n;m++){let x=r+m/n*a;u.x=d*Math.cos(x),u.y=d*Math.sin(x),l.push(u.x,u.y,u.z),c.push(0,0,1),g.x=(u.x/e+1)/2,g.y=(u.y/e+1)/2,h.push(g.x,g.y)}d+=f}for(let p=0;p<i;p++){let m=p*(n+1);for(let x=0;x<n;x++){let y=x+m,S=y,v=y+n+1,T=y+n+2,w=y+1;o.push(S,v,w),o.push(v,T,w)}}this.setIndex(o),this.setAttribute("position",new Ce(l,3)),this.setAttribute("normal",new Ce(c,3)),this.setAttribute("uv",new Ce(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Mr=class s extends Dn{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new k,f=new k,u=[],g=[],p=[],m=[];for(let x=0;x<=n;x++){let y=[],S=x/n,v=a+S*o,T=t*Math.cos(v),w=Math.sqrt(t*t-T*T),_=0;x===0&&a===0?_=.5/e:x===n&&l===Math.PI&&(_=-.5/e);for(let M=0;M<=e;M++){let I=M/e,R=i+I*r;d.x=-w*Math.cos(R),d.y=T,d.z=w*Math.sin(R),g.push(d.x,d.y,d.z),f.copy(d).normalize(),p.push(f.x,f.y,f.z),m.push(I+_,1-S),y.push(c++)}h.push(y)}for(let x=0;x<n;x++)for(let y=0;y<e;y++){let S=h[x][y+1],v=h[x][y],T=h[x+1][y],w=h[x+1][y+1];(x!==0||a>0)&&u.push(S,v,w),(x!==n-1||l<Math.PI)&&u.push(v,T,w)}this.setIndex(u),this.setAttribute("position",new Ce(g,3)),this.setAttribute("normal",new Ce(p,3)),this.setAttribute("uv",new Ce(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ko=class s extends Dn{constructor(t=new Lo(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new k,l=new k,c=new Dt,h=new k,d=[],f=[],u=[],g=[];p(),this.setIndex(g),this.setAttribute("position",new Ce(d,3)),this.setAttribute("normal",new Ce(f,3)),this.setAttribute("uv",new Ce(u,2));function p(){for(let S=0;S<e;S++)m(S);m(r===!1?e:0),y(),x()}function m(S){h=t.getPointAt(S/e,h);let v=a.normals[S],T=a.binormals[S];for(let w=0;w<=i;w++){let _=w/i*Math.PI*2,M=Math.sin(_),I=-Math.cos(_);l.x=I*v.x+M*T.x,l.y=I*v.y+M*T.y,l.z=I*v.z+M*T.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,d.push(o.x,o.y,o.z)}}function x(){for(let S=1;S<=e;S++)for(let v=1;v<=i;v++){let T=(i+1)*(S-1)+(v-1),w=(i+1)*S+(v-1),_=(i+1)*S+v,M=(i+1)*(S-1)+v;g.push(T,w,M),g.push(w,_,M)}}function y(){for(let S=0;S<=e;S++)for(let v=0;v<=i;v++)c.x=S/e,c.y=v/i,u.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new Fc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Pr(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(Zp(i))i.isRenderTargetTexture?(re("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Zp(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function Nn(s){let t={};for(let e=0;e<s.length;e++){let n=Pr(s[e]);for(let i in n)t[i]=n[i]}return t}function Zp(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function xx(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Wf(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Se.workingColorSpace}var Ca={clone:Pr,merge:Nn},vx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,di=class extends ys{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vx,this.fragmentShader=yx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Pr(t.uniforms),this.uniformsGroups=xx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new ie().setHex(i.value);break;case"v2":this.uniforms[n].value=new Dt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new k().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Xe().fromArray(i.value);break;case"m3":this.uniforms[n].value=new ce().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Pe().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ma=class extends di{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},qs=class extends ys{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=al,this.normalScale=new Dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ei=class extends ys{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=al,this.normalScale=new Dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qi,this.combine=jc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},zc=class extends ys{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Am,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},kc=class extends ys{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function la(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function pc(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Ys=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Gc=class extends Ys{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:df,endingEnd:df}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case pf:r=t,o=2*e-n;break;case mf:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case pf:a=t,l=2*n-e;break;case mf:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,u=this._weightNext,g=(n-e)/(i-e),p=g*g,m=p*g,x=-f*m+2*f*p-f*g,y=(1+f)*m+(-1.5-2*f)*p+(-.5+f)*g+1,S=(-1-u)*m+(1.5+u)*p+.5*g,v=u*m-u*p;for(let T=0;T!==o;++T)r[T]=x*a[h+T]+y*a[c+T]+S*a[l+T]+v*a[d+T];return r}},Hc=class extends Ys{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),d=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*d+a[l+f]*h;return r}},Vc=class extends Ys{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Wc=class extends Ys{interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(n-e)/(i-e),p=1-g;for(let m=0;m!==o;++m)r[m]=a[c+m]*p+a[l+m]*g;return r}let f=o*2,u=t-1;for(let g=0;g!==o;++g){let p=a[c+g],m=a[l+g],x=u*f+g*2,y=d[x],S=d[x+1],v=t*f+g*2,T=h[v],w=h[v+1],_=Sx(n,e,y,T,i);r[g]=qm(_,p,S,w,m)}return r}};function qm(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function Mx(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function Sx(s,t,e,n,i){let r=(s-t)/(i-t);for(let a=0;a<8;a++){let o=qm(r,t,e,n,i)-s;if(Math.abs(o)<1e-10)break;let l=Mx(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var pi=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=la(e,this.TimeBufferType),this.values=la(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:la(t.times,Array),values:la(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),pc(t.settings)&&(n.settings={inTangents:la(t.settings.inTangents,Array),outTangents:la(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Vc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Hc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Gc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Wc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case po:e=this.InterpolantFactoryMethodDiscrete;break;case Rc:e=this.InterpolantFactoryMethodLinear;break;case _c:e=this.InterpolantFactoryMethodSmooth;break;case ff:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return re("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return po;case this.InterpolantFactoryMethodLinear:return Rc;case this.InterpolantFactoryMethodSmooth:return _c;case this.InterpolantFactoryMethodBezier:return ff}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;pc(this.settings)&&(Jp(this.settings.inTangents,t),Jp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;pc(this.settings)&&($p(this.settings.inTangents,t),$p(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ae("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(ae("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ae("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){ae("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&b0(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){ae("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===_c,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{let d=o*n,f=d-n,u=d+n;for(let g=0;g!==n;++g){let p=e[d+g];if(p!==e[f+g]||p!==e[u+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,f=a*n;for(let u=0;u!==n;++u)e[f+u]=e[d+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,pc(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Jp(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function $p(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}pi.prototype.ValueTypeName="";pi.prototype.TimeBufferType=Float32Array;pi.prototype.ValueBufferType=Float32Array;pi.prototype.DefaultInterpolation=Rc;var Zs=class extends pi{constructor(t,e,n){super(t,e,n)}};Zs.prototype.ValueTypeName="bool";Zs.prototype.ValueBufferType=Array;Zs.prototype.DefaultInterpolation=po;Zs.prototype.InterpolantFactoryMethodLinear=void 0;Zs.prototype.InterpolantFactoryMethodSmooth=void 0;var Xc=class extends pi{constructor(t,e,n,i){super(t,e,n,i)}};Xc.prototype.ValueTypeName="color";var qc=class extends pi{constructor(t,e,n,i){super(t,e,n,i)}};qc.prototype.ValueTypeName="number";var Yc=class extends Ys{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)Ki.slerpFlat(r,0,a,c-o,a,c,l);return r}},Go=class extends pi{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Yc(this.times,this.values,this.getValueSize(),t)}};Go.prototype.ValueTypeName="quaternion";Go.prototype.InterpolantFactoryMethodSmooth=void 0;var Js=class extends pi{constructor(t,e,n){super(t,e,n)}};Js.prototype.ValueTypeName="string";Js.prototype.ValueBufferType=Array;Js.prototype.DefaultInterpolation=po;Js.prototype.InterpolantFactoryMethodLinear=void 0;Js.prototype.InterpolantFactoryMethodSmooth=void 0;var Zc=class extends pi{constructor(t,e,n,i){super(t,e,n,i)}};Zc.prototype.ValueTypeName="vector";var Jc=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let u=c[d],g=c[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ym=new Jc,$c=class{constructor(t){this.manager=t!==void 0?t:Ym,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};$c.DEFAULT_MATERIAL_NAME="__DEFAULT";var Sa=class extends vn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ie(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ho=class extends Sa{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ie(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},uf=new Pe,Kp=new k,Qp=new k,Vo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Dt(512,512),this.mapType=ni,this.map=null,this.mapPass=null,this.matrix=new Pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ws,this._frameExtents=new Dt(1,1),this._viewportCount=1,this._viewports=[new Xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Kp.setFromMatrixPosition(t.matrixWorld),e.position.copy(Kp),Qp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Qp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){uf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(uf,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===da||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(uf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},mc=new k,gc=new Ki,Zi=new k,Wo=class extends vn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pe,this.projectionMatrix=new Pe,this.projectionMatrixInverse=new Pe,this.coordinateSystem=Ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(mc,gc,Zi),Zi.x===1&&Zi.y===1&&Zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mc,gc,Zi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(mc,gc,Zi),Zi.x===1&&Zi.y===1&&Zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mc,gc,Zi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Gs=new k,jp=new Dt,tm=new Dt,In=class extends Wo{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Cc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ku*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Cc*2*Math.atan(Math.tan(ku*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Gs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Gs.x,Gs.y).multiplyScalar(-t/Gs.z),Gs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gs.x,Gs.y).multiplyScalar(-t/Gs.z)}getViewSize(t,e){return this.getViewBounds(t,jp,tm),e.subVectors(tm,jp)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ku*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var vf=class extends Vo{constructor(){super(new In(90,1,.5,500)),this.isPointLightShadow=!0}},Sr=class extends Sa{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new vf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},br=class extends Wo{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},yf=class extends Vo{constructor(){super(new br(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xo=class extends Sa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.target=new vn,this.shadow=new yf}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ca=-90,ha=1,ba=class extends vn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new In(ca,ha,t,e);i.layers=this.layers,this.add(i);let r=new In(ca,ha,t,e);r.layers=this.layers,this.add(r);let a=new In(ca,ha,t,e);a.layers=this.layers,this.add(a);let o=new In(ca,ha,t,e);o.layers=this.layers,this.add(o);let l=new In(ca,ha,t,e);l.layers=this.layers,this.add(l);let c=new In(ca,ha,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Ei)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===da)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let p=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=p,t.setRenderTarget(n,5,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,f,u),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Kc=class extends In{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Tr=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=bx.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function bx(){this._document.hidden===!1&&this.reset()}var Xf="\\[\\]\\.:\\/",Tx=new RegExp("["+Xf+"]","g"),qf="[^"+Xf+"]",Ex="[^"+Xf.replace("\\.","")+"]",wx=/((?:WC+[\/:])*)/.source.replace("WC",qf),Ax=/(WCOD+)?/.source.replace("WCOD",Ex),Rx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qf),Cx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qf),Px=new RegExp("^"+wx+Ax+Rx+Cx+"$"),Ix=["material","materials","bones","map"],Mf=class{constructor(t,e,n){let i=n||He.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},He=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Tx,"")}static parseTrackName(t){let e=Px.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Ix.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){re("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ae("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ae("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ae("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ae("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ae("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ae("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ae("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;ae("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){ae("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ae("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};He.Composite=Mf;He.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};He.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};He.prototype.GetterByBindingType=[He.prototype._getValue_direct,He.prototype._getValue_array,He.prototype._getValue_arrayElement,He.prototype._getValue_toArray];He.prototype.SetterByBindingTypeAndVersioning=[[He.prototype._setValue_direct,He.prototype._setValue_direct_setNeedsUpdate,He.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[He.prototype._setValue_array,He.prototype._setValue_array_setNeedsUpdate,He.prototype._setValue_array_setMatrixWorldNeedsUpdate],[He.prototype._setValue_arrayElement,He.prototype._setValue_arrayElement_setNeedsUpdate,He.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[He.prototype._setValue_fromArray,He.prototype._setValue_fromArray_setNeedsUpdate,He.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var PT=new Float32Array(1);var em=new Pe,qo=class{constructor(t,e,n=0,i=1/0){this.ray=new Mo(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new ga,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ae("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return em.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(em),this}intersectObject(t,e=!0,n=[]){return Sf(t,this,n,e),n.sort(nm),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)Sf(t[i],this,n,e);return n.sort(nm),n}};function nm(s,t){return s.distance-t.distance}function Sf(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)Sf(r[a],t,e,!0)}}var Qf=class Qf{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};Qf.prototype.isMatrix2=!0;var bf=Qf;function Yf(s,t,e,n){let i=Dx(n);switch(e){case Uf:return s*t;case ah:return s*t/i.components*i.byteLength;case oh:return s*t/i.components*i.byteLength;case Ks:return s*t*2/i.components*i.byteLength;case lh:return s*t*2/i.components*i.byteLength;case Of:return s*t*3/i.components*i.byteLength;case Gi:return s*t*4/i.components*i.byteLength;case ch:return s*t*4/i.components*i.byteLength;case tl:case el:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case nl:case il:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case uh:case dh:return Math.max(s,16)*Math.max(t,8)/4;case hh:case fh:return Math.max(s,8)*Math.max(t,8)/2;case ph:case mh:case _h:case xh:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case gh:case sl:case vh:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case yh:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Mh:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Sh:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case bh:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Th:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Eh:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case wh:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Ah:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Rh:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Ch:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Ph:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Ih:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Dh:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Lh:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Nh:case Uh:case Oh:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Fh:case Bh:return Math.ceil(s/4)*Math.ceil(t/4)*8;case rl:case zh:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Dx(s){switch(s){case ni:case If:return{byteLength:1,components:1};case Aa:case Df:case gi:return{byteLength:2,components:1};case sh:case rh:return{byteLength:2,components:4};case ki:case ih:case wi:return{byteLength:4,components:1};case Lf:case Nf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?re("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function mg(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Nx(s){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,d=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),o.onUploadCallback();let u;if(c instanceof Float32Array)u=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=s.HALF_FLOAT:u=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=s.SHORT;else if(c instanceof Uint32Array)u=s.UNSIGNED_INT;else if(c instanceof Int32Array)u=s.INT;else if(c instanceof Int8Array)u=s.BYTE;else if(c instanceof Uint8Array)u=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let h=l.array,d=l.updateRanges;if(s.bindBuffer(c,o),d.length===0)s.bufferSubData(c,0,h);else{d.sort((u,g)=>u.start-g.start);let f=0;for(let u=1;u<d.length;u++){let g=d[f],p=d[u];p.start<=g.start+g.count+1?g.count=Math.max(g.count,p.start+p.count-g.start):(++f,d[f]=p)}d.length=f+1;for(let u=0,g=d.length;u<g;u++){let p=d[u];s.bufferSubData(c,p.start*h.BYTES_PER_ELEMENT,h,p.start,p.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var Ux=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ox=`#ifdef USE_ALPHAHASH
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
#endif`,Fx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,kx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gx=`#ifdef USE_AOMAP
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
#endif`,Hx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vx=`#ifdef USE_BATCHING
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
#endif`,Wx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zx=`#ifdef USE_IRIDESCENCE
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
#endif`,Jx=`#ifdef USE_BUMPMAP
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
#endif`,$x=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Kx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ev=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,nv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,iv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,sv=`#define PI 3.141592653589793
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
} // validated`,rv=`vec3 transformedNormal = objectNormal;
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
#endif`,av=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ov=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hv="gl_FragColor = linearToOutputTexel( gl_FragColor );",uv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fv=`#ifdef USE_ENVMAP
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
#endif`,dv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,pv=`#ifdef USE_ENVMAP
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
#endif`,mv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gv=`#ifdef USE_ENVMAP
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
#endif`,_v=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mv=`#ifdef USE_GRADIENTMAP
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
}`,Sv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ev=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,wv=`#ifdef USE_ENVMAP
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
#endif`,Av=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Rv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Iv=`PhysicalMaterial material;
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
#endif`,Dv=`uniform sampler2D dfgLUT;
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
}`,Lv=`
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
#endif`,Nv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Uv=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ov=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Fv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wv=`#if defined( USE_POINTS_UV )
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
#endif`,Xv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zv=`#if defined( USE_MORPHCOLORS )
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
#endif`,Jv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$v=`#ifdef USE_MORPHTARGETS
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
#endif`,Kv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,jv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ty=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ey=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ny=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,iy=`#ifdef USE_NORMALMAP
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
#endif`,sy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ry=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ay=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,oy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ly=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,hy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,uy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,py=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,my=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_y=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vy=`float getShadowMask() {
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
}`,yy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,My=`#ifdef USE_SKINNING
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
#endif`,Sy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,by=`#ifdef USE_SKINNING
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
#endif`,Ty=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ey=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ay=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ry=`#ifdef USE_TRANSMISSION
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
#endif`,Cy=`#ifdef USE_TRANSMISSION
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
#endif`,Py=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Iy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ly=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ny=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Uy=`uniform sampler2D t2D;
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
}`,Oy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fy=`uniform float backgroundBlurriness;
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
}`,By=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ky=`#include <common>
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
}`,Gy=`#if DEPTH_PACKING == 3200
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
}`,Hy=`#define DISTANCE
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
}`,Vy=`#define DISTANCE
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
}`,Wy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qy=`uniform float scale;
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
}`,Yy=`uniform vec3 diffuse;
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
}`,Zy=`#include <common>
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
}`,Jy=`uniform vec3 diffuse;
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
}`,$y=`#define LAMBERT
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
}`,Ky=`#define LAMBERT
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
}`,Qy=`#define MATCAP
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
}`,jy=`#define MATCAP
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
}`,tM=`#define NORMAL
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
}`,eM=`#define NORMAL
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
}`,nM=`#define PHONG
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
}`,iM=`#define PHONG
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
}`,sM=`#define STANDARD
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
}`,rM=`#define STANDARD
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
}`,aM=`#define TOON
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
}`,oM=`#define TOON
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
}`,lM=`uniform float size;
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
}`,cM=`uniform vec3 diffuse;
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
}`,hM=`#include <common>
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
}`,uM=`uniform vec3 color;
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
}`,fM=`uniform float rotation;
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
}`,dM=`uniform vec3 diffuse;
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
}`,pe={alphahash_fragment:Ux,alphahash_pars_fragment:Ox,alphamap_fragment:Fx,alphamap_pars_fragment:Bx,alphatest_fragment:zx,alphatest_pars_fragment:kx,aomap_fragment:Gx,aomap_pars_fragment:Hx,batching_pars_vertex:Vx,batching_vertex:Wx,begin_vertex:Xx,beginnormal_vertex:qx,bsdfs:Yx,iridescence_fragment:Zx,bumpmap_pars_fragment:Jx,clipping_planes_fragment:$x,clipping_planes_pars_fragment:Kx,clipping_planes_pars_vertex:Qx,clipping_planes_vertex:jx,color_fragment:tv,color_pars_fragment:ev,color_pars_vertex:nv,color_vertex:iv,common:sv,defaultnormal_vertex:rv,displacementmap_pars_vertex:av,displacementmap_vertex:ov,emissivemap_fragment:lv,emissivemap_pars_fragment:cv,colorspace_fragment:hv,colorspace_pars_fragment:uv,envmap_fragment:fv,envmap_common_pars_fragment:dv,envmap_pars_fragment:pv,envmap_pars_vertex:mv,envmap_physical_pars_fragment:wv,envmap_vertex:gv,fog_vertex:_v,fog_pars_vertex:xv,fog_fragment:vv,fog_pars_fragment:yv,gradientmap_pars_fragment:Mv,lightmap_pars_fragment:Sv,lights_lambert_fragment:bv,lights_lambert_pars_fragment:Tv,lights_pars_begin:Ev,lights_toon_fragment:Av,lights_toon_pars_fragment:Rv,lights_phong_fragment:Cv,lights_phong_pars_fragment:Pv,lights_physical_fragment:Iv,lights_physical_pars_fragment:Dv,lights_fragment_begin:Lv,lights_fragment_maps:Nv,lights_fragment_end:Uv,lightprobes_pars_fragment:Ov,logdepthbuf_fragment:Fv,logdepthbuf_pars_fragment:Bv,logdepthbuf_pars_vertex:zv,logdepthbuf_vertex:kv,map_fragment:Gv,map_pars_fragment:Hv,map_particle_fragment:Vv,map_particle_pars_fragment:Wv,metalnessmap_fragment:Xv,metalnessmap_pars_fragment:qv,morphinstance_vertex:Yv,morphcolor_vertex:Zv,morphnormal_vertex:Jv,morphtarget_pars_vertex:$v,morphtarget_vertex:Kv,normal_fragment_begin:Qv,normal_fragment_maps:jv,normal_pars_fragment:ty,normal_pars_vertex:ey,normal_vertex:ny,normalmap_pars_fragment:iy,clearcoat_normal_fragment_begin:sy,clearcoat_normal_fragment_maps:ry,clearcoat_pars_fragment:ay,iridescence_pars_fragment:oy,opaque_fragment:ly,packing:cy,premultiplied_alpha_fragment:hy,project_vertex:uy,dithering_fragment:fy,dithering_pars_fragment:dy,roughnessmap_fragment:py,roughnessmap_pars_fragment:my,shadowmap_pars_fragment:gy,shadowmap_pars_vertex:_y,shadowmap_vertex:xy,shadowmask_pars_fragment:vy,skinbase_vertex:yy,skinning_pars_vertex:My,skinning_vertex:Sy,skinnormal_vertex:by,specularmap_fragment:Ty,specularmap_pars_fragment:Ey,tonemapping_fragment:wy,tonemapping_pars_fragment:Ay,transmission_fragment:Ry,transmission_pars_fragment:Cy,uv_pars_fragment:Py,uv_pars_vertex:Iy,uv_vertex:Dy,worldpos_vertex:Ly,background_vert:Ny,background_frag:Uy,backgroundCube_vert:Oy,backgroundCube_frag:Fy,cube_vert:By,cube_frag:zy,depth_vert:ky,depth_frag:Gy,distance_vert:Hy,distance_frag:Vy,equirect_vert:Wy,equirect_frag:Xy,linedashed_vert:qy,linedashed_frag:Yy,meshbasic_vert:Zy,meshbasic_frag:Jy,meshlambert_vert:$y,meshlambert_frag:Ky,meshmatcap_vert:Qy,meshmatcap_frag:jy,meshnormal_vert:tM,meshnormal_frag:eM,meshphong_vert:nM,meshphong_frag:iM,meshphysical_vert:sM,meshphysical_frag:rM,meshtoon_vert:aM,meshtoon_frag:oM,points_vert:lM,points_frag:cM,shadow_vert:hM,shadow_frag:uM,sprite_vert:fM,sprite_frag:dM},kt={common:{diffuse:{value:new ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ce}},envmap:{envMap:{value:null},envMapRotation:{value:new ce},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ce},normalScale:{value:new Dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0},uvTransform:{value:new ce}},sprite:{diffuse:{value:new ie(16777215)},opacity:{value:1},center:{value:new Dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}}},is={basic:{uniforms:Nn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.fog]),vertexShader:pe.meshbasic_vert,fragmentShader:pe.meshbasic_frag},lambert:{uniforms:Nn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new ie(0)},envMapIntensity:{value:1}}]),vertexShader:pe.meshlambert_vert,fragmentShader:pe.meshlambert_frag},phong:{uniforms:Nn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new ie(0)},specular:{value:new ie(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pe.meshphong_vert,fragmentShader:pe.meshphong_frag},standard:{uniforms:Nn([kt.common,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.roughnessmap,kt.metalnessmap,kt.fog,kt.lights,{emissive:{value:new ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag},toon:{uniforms:Nn([kt.common,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.gradientmap,kt.fog,kt.lights,{emissive:{value:new ie(0)}}]),vertexShader:pe.meshtoon_vert,fragmentShader:pe.meshtoon_frag},matcap:{uniforms:Nn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,{matcap:{value:null}}]),vertexShader:pe.meshmatcap_vert,fragmentShader:pe.meshmatcap_frag},points:{uniforms:Nn([kt.points,kt.fog]),vertexShader:pe.points_vert,fragmentShader:pe.points_frag},dashed:{uniforms:Nn([kt.common,kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pe.linedashed_vert,fragmentShader:pe.linedashed_frag},depth:{uniforms:Nn([kt.common,kt.displacementmap]),vertexShader:pe.depth_vert,fragmentShader:pe.depth_frag},normal:{uniforms:Nn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,{opacity:{value:1}}]),vertexShader:pe.meshnormal_vert,fragmentShader:pe.meshnormal_frag},sprite:{uniforms:Nn([kt.sprite,kt.fog]),vertexShader:pe.sprite_vert,fragmentShader:pe.sprite_frag},background:{uniforms:{uvTransform:{value:new ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pe.background_vert,fragmentShader:pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ce}},vertexShader:pe.backgroundCube_vert,fragmentShader:pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pe.cube_vert,fragmentShader:pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pe.equirect_vert,fragmentShader:pe.equirect_frag},distance:{uniforms:Nn([kt.common,kt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pe.distance_vert,fragmentShader:pe.distance_frag},shadow:{uniforms:Nn([kt.lights,kt.fog,{color:{value:new ie(0)},opacity:{value:1}}]),vertexShader:pe.shadow_vert,fragmentShader:pe.shadow_frag}};is.physical={uniforms:Nn([is.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ce},clearcoatNormalScale:{value:new Dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ce},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ce},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ce},sheen:{value:0},sheenColor:{value:new ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ce},transmissionSamplerSize:{value:new Dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ce},attenuationDistance:{value:0},attenuationColor:{value:new ie(0)},specularColor:{value:new ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ce},anisotropyVector:{value:new Dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ce}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag};var kh={r:0,b:0,g:0},pM=new Pe,gg=new ce;gg.set(-1,0,0,0,1,0,0,0,1);function mM(s,t,e,n,i,r){let a=new ie(0),o=i===!0?0:1,l,c,h=null,d=0,f=null;function u(y){let S=y.isScene===!0?y.background:null;if(S&&S.isTexture){let v=y.backgroundBlurriness>0;S=t.get(S,v)}return S}function g(y){let S=!1,v=u(y);v===null?m(a,o):v&&v.isColor&&(m(v,1),S=!0);let T=s.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function p(y,S){let v=u(S);v&&v.isCubeTexture?(c===void 0&&(c=new ue(new ts(1,1,1),new di({name:"BackgroundCubeMaterial",uniforms:Pr(is.backgroundCube.uniforms),vertexShader:is.backgroundCube.vertexShader,fragmentShader:is.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,w,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(pM.makeRotationFromEuler(S.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(gg),c.material.toneMapped=Se.getTransfer(v.colorSpace)!==Re,(h!==v||d!==v.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=v,d=v.version,f=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new ue(new qn(2,2),new di({name:"BackgroundMaterial",uniforms:Pr(is.background.uniforms),vertexShader:is.background.vertexShader,fragmentShader:is.background.fragmentShader,side:$s,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Se.getTransfer(v.colorSpace)!==Re,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,h=v,d=v.version,f=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,S){y.getRGB(kh,Wf(s)),e.buffers.color.setClear(kh.r,kh.g,kh.b,S,r)}function x(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,S=1){a.set(y),o=S,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,m(a,o)},render:g,addToRenderList:p,dispose:x}}function gM(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,a=!1;function o(N,U,X,D,V){let H=!1,z=d(N,D,X,U);r!==z&&(r=z,c(r.object)),H=u(N,D,X,V),H&&g(N,D,X,V),V!==null&&t.update(V,s.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,v(N,U,X,D),V!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return s.createVertexArray()}function c(N){return s.bindVertexArray(N)}function h(N){return s.deleteVertexArray(N)}function d(N,U,X,D){let V=D.wireframe===!0,H=n[U.id];H===void 0&&(H={},n[U.id]=H);let z=N.isInstancedMesh===!0?N.id:0,ot=H[z];ot===void 0&&(ot={},H[z]=ot);let J=ot[X.id];J===void 0&&(J={},ot[X.id]=J);let P=J[V];return P===void 0&&(P=f(l()),J[V]=P),P}function f(N){let U=[],X=[],D=[];for(let V=0;V<e;V++)U[V]=0,X[V]=0,D[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:X,attributeDivisors:D,object:N,attributes:{},index:null}}function u(N,U,X,D){let V=r.attributes,H=U.attributes,z=0,ot=X.getAttributes();for(let J in ot)if(ot[J].location>=0){let Q=V[J],Nt=H[J];if(Nt===void 0&&(J==="instanceMatrix"&&N.instanceMatrix&&(Nt=N.instanceMatrix),J==="instanceColor"&&N.instanceColor&&(Nt=N.instanceColor)),Q===void 0||Q.attribute!==Nt||Nt&&Q.data!==Nt.data)return!0;z++}return r.attributesNum!==z||r.index!==D}function g(N,U,X,D){let V={},H=U.attributes,z=0,ot=X.getAttributes();for(let J in ot)if(ot[J].location>=0){let Q=H[J];Q===void 0&&(J==="instanceMatrix"&&N.instanceMatrix&&(Q=N.instanceMatrix),J==="instanceColor"&&N.instanceColor&&(Q=N.instanceColor));let Nt={};Nt.attribute=Q,Q&&Q.data&&(Nt.data=Q.data),V[J]=Nt,z++}r.attributes=V,r.attributesNum=z,r.index=D}function p(){let N=r.newAttributes;for(let U=0,X=N.length;U<X;U++)N[U]=0}function m(N){x(N,0)}function x(N,U){let X=r.newAttributes,D=r.enabledAttributes,V=r.attributeDivisors;X[N]=1,D[N]===0&&(s.enableVertexAttribArray(N),D[N]=1),V[N]!==U&&(s.vertexAttribDivisor(N,U),V[N]=U)}function y(){let N=r.newAttributes,U=r.enabledAttributes;for(let X=0,D=U.length;X<D;X++)U[X]!==N[X]&&(s.disableVertexAttribArray(X),U[X]=0)}function S(N,U,X,D,V,H,z){z===!0?s.vertexAttribIPointer(N,U,X,V,H):s.vertexAttribPointer(N,U,X,D,V,H)}function v(N,U,X,D){p();let V=D.attributes,H=X.getAttributes(),z=U.defaultAttributeValues;for(let ot in H){let J=H[ot];if(J.location>=0){let P=V[ot];if(P===void 0&&(ot==="instanceMatrix"&&N.instanceMatrix&&(P=N.instanceMatrix),ot==="instanceColor"&&N.instanceColor&&(P=N.instanceColor)),P!==void 0){let Q=P.normalized,Nt=P.itemSize,Gt=t.get(P);if(Gt===void 0)continue;let j=Gt.buffer,Mt=Gt.type,Lt=Gt.bytesPerElement,Ot=Mt===s.INT||Mt===s.UNSIGNED_INT||P.gpuType===ih;if(P.isInterleavedBufferAttribute){let gt=P.data,Ht=gt.isInterleavedBuffer===!0?gt.stride:gt.itemSize,fe=P.offset;if(gt.isInstancedInterleavedBuffer||gt.isInstancedBufferAttribute){for(let Vt=0;Vt<J.locationSize;Vt++)x(J.location+Vt,gt.meshPerAttribute);N.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let Vt=0;Vt<J.locationSize;Vt++)m(J.location+Vt);s.bindBuffer(s.ARRAY_BUFFER,j);for(let Vt=0;Vt<J.locationSize;Vt++)S(J.location+Vt,Nt/J.locationSize,Mt,Q,Ht*Lt,(fe+Nt/J.locationSize*Vt)*Lt,Ot)}else{if(P.isInstancedBufferAttribute){for(let gt=0;gt<J.locationSize;gt++)x(J.location+gt,P.meshPerAttribute);N.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=P.meshPerAttribute*P.count)}else for(let gt=0;gt<J.locationSize;gt++)m(J.location+gt);s.bindBuffer(s.ARRAY_BUFFER,j);for(let gt=0;gt<J.locationSize;gt++)S(J.location+gt,Nt/J.locationSize,Mt,Q,Nt*Lt,Nt/J.locationSize*gt*Lt,Ot)}}else if(z!==void 0){let Q=z[ot];if(Q!==void 0)switch(Q.length){case 2:s.vertexAttrib2fv(J.location,Q);break;case 3:s.vertexAttrib3fv(J.location,Q);break;case 4:s.vertexAttrib4fv(J.location,Q);break;default:s.vertexAttrib1fv(J.location,Q)}}}}y()}function T(){I();for(let N in n){let U=n[N];for(let X in U){let D=U[X];for(let V in D){let H=D[V];for(let z in H)h(H[z].object),delete H[z];delete D[V]}}delete n[N]}}function w(N){if(n[N.id]===void 0)return;let U=n[N.id];for(let X in U){let D=U[X];for(let V in D){let H=D[V];for(let z in H)h(H[z].object),delete H[z];delete D[V]}}delete n[N.id]}function _(N){for(let U in n){let X=n[U];for(let D in X){let V=X[D];if(V[N.id]===void 0)continue;let H=V[N.id];for(let z in H)h(H[z].object),delete H[z];delete V[N.id]}}}function M(N){for(let U in n){let X=n[U],D=N.isInstancedMesh===!0?N.id:0,V=X[D];if(V!==void 0){for(let H in V){let z=V[H];for(let ot in z)h(z[ot].object),delete z[ot];delete V[H]}delete X[D],Object.keys(X).length===0&&delete n[U]}}}function I(){R(),a=!0,r!==i&&(r=i,c(r.object))}function R(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:I,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:M,releaseStatesOfProgram:_,initAttributes:p,enableAttribute:m,disableUnusedAttributes:y}}function _M(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let u=0;u<h;u++)f+=c[u];e.update(f,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function xM(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(_){return!(_!==Gi&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let M=_===gi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==ni&&_!==wi&&!M&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(re("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&re("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&re("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),x=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=s.getParameter(s.MAX_SAMPLES),w=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:g,maxTextureSize:p,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:v,maxSamples:T,samples:w}}function vM(s){let t=this,e=null,n=0,i=!1,r=!1,a=new Bi,o=new ce,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let u=d.length!==0||f||n!==0||i;return i=f,n=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,u){let g=d.clippingPlanes,p=d.clipIntersection,m=d.clipShadows,x=s.get(d);if(!i||g===null||g.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,S=y*4,v=x.clippingState||null;l.value=v,v=h(g,f,S,u);for(let T=0;T!==S;++T)v[T]=e[T];x.clippingState=v,this.numIntersection=p?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,f,u,g){let p=d!==null?d.length:0,m=null;if(p!==0){if(m=l.value,g!==!0||m===null){let x=u+p*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<x)&&(m=new Float32Array(x));for(let S=0,v=u;S!==p;++S,v+=4)a.copy(d[S]).applyMatrix4(y,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=p,t.numIntersection=0,m}}var cl=class extends Xn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new To(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ts(5,5,5),r=new di({name:"CubemapFromEquirect",uniforms:Pr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Tn,blending:Ss});r.uniforms.tEquirect.value=e;let a=new ue(i,r),o=e.minFilter;return e.minFilter===bs&&(e.minFilter=Vn),new ba(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},Zm=256,yM=3,MM=20,_g=256,xg=16,SM=3,bM=new k,TM=new ie,Ia=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ba(1,10,null),this._boxMesh=new ue(new ts(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:a=256,position:o=bM}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,f=l.autoClearColor,u=l.autoClearDepth,g=l.autoClearStencil,p=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,p===null&&(t.background=l.getClearColor(TM));let m=new ba(n,i,h);return m.position.copy(o),m.update(l,t),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=u,l.autoClearStencil=g,t.background=p,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Km(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$m(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Zm,km(t))}_fromTexture(t,e){t.mapping===Rr||t.mapping===wa?this._setSize(t.image.length===0?Zm:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Jm(t,!1,!1),n=Math.log2(t)-yM;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Jm(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Rr||t.mapping===wa?(this._cubemapMaterial===null&&(this._cubemapMaterial=Km()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=$m()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=EM(),this._integrationMaterial=wM());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/xg);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-SM)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(_g*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=AM());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(t,0,n),i.envMap.value=t.texture,this._renderCube(r,0,n)}};function Jm(s,t,e){return new cl(s,{minFilter:bs,generateMipmaps:t,type:gi,colorSpace:mo,depthBuffer:e})}function hl(s,t,e){return new di({name:s,uniforms:t,vertexShader:pe.cube_vert,fragmentShader:e,side:Tn,blending:Ss,depthTest:!1,depthWrite:!1})}function EM(){return hl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${_g}u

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
	`)}function wM(){return hl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:xg}},`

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
	`)}function AM(){return hl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${MM}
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
	`)}function $m(){return hl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Km(){return hl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function RM(s){let t=new WeakMap,e=new WeakMap,n=null;function i(f,u=!1){return f==null?null:u?a(f):r(f)}function r(f){if(f&&f.isTexture){let u=f.mapping;if(u===th||u===eh)if(t.has(f)){let g=t.get(f).texture;return o(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let p=new cl(g.height);return p.fromEquirectangularTexture(s,f),t.set(f,p),f.addEventListener("dispose",c),o(p.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let u=f.mapping,g=u===th||u===eh,p=u===Rr||u===wa;if(g||p){let m=e.get(f),x=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==x)return n===null&&(n=new Ia(s)),m=g?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let y=f.image;return g&&y&&y.height>0||p&&y&&l(y)?(n===null&&(n=new Ia(s)),m=g?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,u){return u===th?f.mapping=Rr:u===eh&&(f.mapping=wa),f}function l(f){let u=0,g=6;for(let p=0;p<g;p++)f[p]!==void 0&&u++;return u===g}function c(f){let u=f.target;u.removeEventListener("dispose",c);let g=t.get(u);g!==void 0&&(t.delete(u),g.dispose())}function h(f){let u=f.target;u.removeEventListener("dispose",h);let g=e.get(u);g!==void 0&&(e.delete(u),g.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function CM(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&ho("WebGLRenderer: "+n+" extension not supported."),i}}}function PM(s,t,e,n){let i={},r=new WeakMap,a=new FinalizationRegistry(g=>delete i[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete i[g.id],a.unregister(g);let p=r.get(g);p&&(t.remove(p),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,p){return i[p.id]!==void 0||(p.addEventListener("dispose",o),i[p.id]=new WeakRef(p),a.register(p,p.id,p),e.memory.geometries++),p}function h(g){let p=g.attributes;for(let m in p)t.update(p[m],s.ARRAY_BUFFER)}function d(g){let p=g.index,m=g.attributes.position,x=0;if(m===void 0)return;let y=p!==null?p.array.length:m.array.length/3-1,S=m.count>=65535?yo:vo,v=new S(Math.ceil(y/3)*6,1),T=v.array;if(p!==null){let _=p.array;x=p.version;for(let M=0,I=0;M<y;M+=3){let R=_[M+0],N=_[M+1],U=_[M+2];T[I++]=R,T[I++]=N,T[I++]=N,T[I++]=U,T[I++]=U,T[I++]=R}}else{x=m.version;for(let _=0,M=0;_<y;_+=3){let I=_+0,R=_+1,N=_+2;T[M++]=I,T[M++]=R,T[M++]=R,T[M++]=N,T[M++]=N,T[M++]=I}}v.version=x;let w=r.get(g);w&&t.remove(w),r.set(g,v)}function f(g){let p=r.get(g);if(p){let m=g.index;m!==null&&p.version<m.version&&d(g)}else d(g);return r.get(g)}function u(){for(let g in i){let p=i[g].deref();p!==void 0&&l(p)}}return{get:c,update:h,getWireframeAttribute:f,dispose:u}}function IM(s,t,e){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){s.drawElements(n,f,r,d*a),e.update(f,n,1)}function c(d,f,u){u!==0&&(s.drawElementsInstanced(n,f,r,d*a,u),e.update(f,n,u))}function h(d,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,u);let p=0;for(let m=0;m<u;m++)p+=f[m];e.update(p,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function DM(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:ae("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function LM(s,t,e){let n=new WeakMap,i=new Xe;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==d){let I=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",I)};f!==void 0&&f.texture.dispose();let u=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],S=0;u===!0&&(S=1),g===!0&&(S=2),p===!0&&(S=3);let v=o.attributes.position.count*S,T=1;v>t.maxTextureSize&&(T=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let w=new Float32Array(v*T*4*d),_=new xo(w,v,T,d);_.type=wi,_.needsUpdate=!0;let M=S*4;for(let R=0;R<d;R++){let N=m[R],U=x[R],X=y[R],D=v*T*4*R;for(let V=0;V<N.count;V++){let H=V*M;u===!0&&(i.fromBufferAttribute(N,V),w[D+H+0]=i.x,w[D+H+1]=i.y,w[D+H+2]=i.z,w[D+H+3]=0),g===!0&&(i.fromBufferAttribute(U,V),w[D+H+4]=i.x,w[D+H+5]=i.y,w[D+H+6]=i.z,w[D+H+7]=0),p===!0&&(i.fromBufferAttribute(X,V),w[D+H+8]=i.x,w[D+H+9]=i.y,w[D+H+10]=i.z,w[D+H+11]=X.itemSize===4?i.w:1)}}f={count:d,texture:_,size:new Dt(v,T)},n.set(o,f),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let u=0;for(let p=0;p<c.length;p++)u+=c[p];let g=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function NM(s,t,e,n,i){let r=new WeakMap;function a(c){let h=i.render.frame,d=c.geometry,f=t.get(c,d);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var UM={[Yo]:"LINEAR_TONE_MAPPING",[Zo]:"REINHARD_TONE_MAPPING",[Jo]:"CINEON_TONE_MAPPING",[Ar]:"ACES_FILMIC_TONE_MAPPING",[Ko]:"AGX_TONE_MAPPING",[Qo]:"NEUTRAL_TONE_MAPPING",[$o]:"CUSTOM_TONE_MAPPING"};function OM(s,t,e,n,i,r){let a=new Xn(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Dn;h.setAttribute("position",new Ce([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ce([0,2,0,0,2,0],2));let d=new Ma({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ue(h,d),u=new br(-1,1,1,-1,0,1),g=null,p=null,m=!1,x,y=null,S=[],v=!1;this.setSize=function(T,w){a.setSize(T,w),o!==null&&o.setSize(T,w),l!==null&&l.setSize(T,w);for(let _=0;_<S.length;_++){let M=S[_];M.setSize&&M.setSize(T,w)}},this.setEffects=function(T){S=T,v=S.length>0&&S[0].isRenderPass===!0;let w=a.width,_=a.height;S.length>0&&o===null&&(o=new Xn(w,_,{type:gi,depthBuffer:!1,stencilBuffer:!1}),l=new Xn(w,_,{type:gi,depthBuffer:!1,stencilBuffer:!1}));let M=i===!0&&S.some(I=>I.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&c===null&&(c=new Ms(w,_),r===!0&&(c.format=Ts,c.type=Cr)),a.dispose(),a.depthTexture=M?c:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let I=0;I<S.length;I++){let R=S[I];R.setSize&&R.setSize(w,_),M&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(T,w){if(m||T.toneMapping===es&&S.length===0)return!1;if(y=w,w!==null){let _=w.width,M=w.height;(a.width!==_||a.height!==M)&&this.setSize(_,M)}return v===!1&&T.setRenderTarget(a),x=T.toneMapping,T.toneMapping=es,!0},this.hasRenderPass=function(){return v},this.end=function(T,w){T.toneMapping=x,m=!0;let _=a,M=o;for(let I=0;I<S.length;I++){let R=S[I];R.enabled!==!1&&(R.render(T,M,_,w),R.needsSwap!==!1&&(_=M,M=M===o?l:o))}if(g!==T.outputColorSpace||p!==T.toneMapping){g=T.outputColorSpace,p=T.toneMapping,d.defines={},Se.getTransfer(g)===Re&&(d.defines.SRGB_TRANSFER="");let I=UM[p];I&&(d.defines[I]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=_.texture,T.setRenderTarget(y),T.render(f,u),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var vg=new Wn,yg=new Ms(1,1),Mg=new wo(1),Sg=new xo,bg=new Dc,Tg=new To,Qm=[],jm=[],tg=new Float32Array(16),eg=new Float32Array(9),ng=new Float32Array(4);function Da(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Qm[i];if(r===void 0&&(r=new Float32Array(i),Qm[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function un(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function fn(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Vh(s,t){let e=jm[t];e===void 0&&(e=new Int32Array(t),jm[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function FM(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function BM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;s.uniform2fv(this.addr,t),fn(e,t)}}function zM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(un(e,t))return;s.uniform3fv(this.addr,t),fn(e,t)}}function kM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;s.uniform4fv(this.addr,t),fn(e,t)}}function GM(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(un(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),fn(e,t)}else{if(un(e,n))return;ng.set(n),s.uniformMatrix2fv(this.addr,!1,ng),fn(e,n)}}function HM(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(un(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),fn(e,t)}else{if(un(e,n))return;eg.set(n),s.uniformMatrix3fv(this.addr,!1,eg),fn(e,n)}}function VM(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(un(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),fn(e,t)}else{if(un(e,n))return;tg.set(n),s.uniformMatrix4fv(this.addr,!1,tg),fn(e,n)}}function WM(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function XM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;s.uniform2iv(this.addr,t),fn(e,t)}}function qM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(un(e,t))return;s.uniform3iv(this.addr,t),fn(e,t)}}function YM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;s.uniform4iv(this.addr,t),fn(e,t)}}function ZM(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function JM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;s.uniform2uiv(this.addr,t),fn(e,t)}}function $M(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(un(e,t))return;s.uniform3uiv(this.addr,t),fn(e,t)}}function KM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;s.uniform4uiv(this.addr,t),fn(e,t)}}function Wh(s){return s.version===0&&(s.compareFunction=zf,s.needsUpdate=!0),s}function QM(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=Wh(yg):r=vg,e.setTexture2D(t||r,i)}function jM(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||bg,i)}function tS(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Wh(Mg):r=Tg,e.setTextureCube(t||r,i)}function eS(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Sg,i)}function nS(s){switch(s){case 5126:return FM;case 35664:return BM;case 35665:return zM;case 35666:return kM;case 35674:return GM;case 35675:return HM;case 35676:return VM;case 5124:case 35670:return WM;case 35667:case 35671:return XM;case 35668:case 35672:return qM;case 35669:case 35673:return YM;case 5125:return ZM;case 36294:return JM;case 36295:return $M;case 36296:return KM;case 35678:case 36198:case 36298:case 36306:case 35682:return QM;case 35679:case 36299:case 36307:return jM;case 35680:case 36300:case 36308:case 36293:return tS;case 36289:case 36303:case 36311:case 36292:return eS}}function iS(s,t){s.uniform1fv(this.addr,t)}function sS(s,t){let e=Da(t,this.size,2);s.uniform2fv(this.addr,e)}function rS(s,t){let e=Da(t,this.size,3);s.uniform3fv(this.addr,e)}function aS(s,t){let e=Da(t,this.size,4);s.uniform4fv(this.addr,e)}function oS(s,t){let e=Da(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function lS(s,t){let e=Da(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function cS(s,t){let e=Da(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function hS(s,t){s.uniform1iv(this.addr,t)}function uS(s,t){s.uniform2iv(this.addr,t)}function fS(s,t){s.uniform3iv(this.addr,t)}function dS(s,t){s.uniform4iv(this.addr,t)}function pS(s,t){s.uniform1uiv(this.addr,t)}function mS(s,t){s.uniform2uiv(this.addr,t)}function gS(s,t){s.uniform3uiv(this.addr,t)}function _S(s,t){s.uniform4uiv(this.addr,t)}function xS(s,t,e){let n=this.cache,i=t.length,r=Vh(e,i);un(n,r)||(s.uniform1iv(this.addr,r),fn(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Wh(yg):a=vg;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,r[o])}function vS(s,t,e){let n=this.cache,i=t.length,r=Vh(e,i);un(n,r)||(s.uniform1iv(this.addr,r),fn(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||bg,r[a])}function yS(s,t,e){let n=this.cache,i=t.length,r=Vh(e,i);un(n,r)||(s.uniform1iv(this.addr,r),fn(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Wh(Mg):a=Tg;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,r[o])}function MS(s,t,e){let n=this.cache,i=t.length,r=Vh(e,i);un(n,r)||(s.uniform1iv(this.addr,r),fn(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Sg,r[a])}function SS(s){switch(s){case 5126:return iS;case 35664:return sS;case 35665:return rS;case 35666:return aS;case 35674:return oS;case 35675:return lS;case 35676:return cS;case 5124:case 35670:return hS;case 35667:case 35671:return uS;case 35668:case 35672:return fS;case 35669:case 35673:return dS;case 5125:return pS;case 36294:return mS;case 36295:return gS;case 36296:return _S;case 35678:case 36198:case 36298:case 36306:case 35682:return xS;case 35679:case 36299:case 36307:return vS;case 35680:case 36300:case 36308:case 36293:return yS;case 36289:case 36303:case 36311:case 36292:return MS}}var ed=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=nS(e.type)}},nd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=SS(e.type)}},id=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},jf=/(\w+)(\])?(\[|\.)?/g;function ig(s,t){s.seq.push(t),s.map[t.id]=t}function bS(s,t,e){let n=s.name,i=n.length;for(jf.lastIndex=0;;){let r=jf.exec(n),a=jf.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){ig(e,c===void 0?new ed(o,s,t):new nd(o,s,t));break}else{let d=e.map[o];d===void 0&&(d=new id(o),ig(e,d)),e=d}}}var Pa=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);bS(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function sg(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var TS=37297,ES=0;function wS(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var rg=new ce;function AS(s){Se._getMatrix(rg,Se.workingColorSpace,s);let t=`mat3( ${rg.elements.map(e=>e.toFixed(4))} )`;switch(Se.getTransfer(s)){case go:return[t,"LinearTransferOETF"];case Re:return[t,"sRGBTransferOETF"];default:return re("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function ag(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+wS(s.getShaderSource(t),o)}else return r}function RS(s,t){let e=AS(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var CS={[Yo]:"Linear",[Zo]:"Reinhard",[Jo]:"Cineon",[Ar]:"ACESFilmic",[Ko]:"AgX",[Qo]:"Neutral",[$o]:"Custom"};function PS(s,t){let e=CS[t];return e===void 0?(re("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Gh=new k;function IS(){Se.getLuminanceCoefficients(Gh);let s=Gh.x.toFixed(4),t=Gh.y.toFixed(4),e=Gh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function DS(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ll).join(`
`)}function LS(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function NS(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function ll(s){return s!==""}function og(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function lg(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var US=/^[ \t]*#include +<([\w\d./]+)>/gm;function sd(s){return s.replace(US,OS)}function OS(s,t){let e=pe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return sd(e)}var FS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cg(s){return s.replace(FS,BS)}function BS(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function hg(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var zS={[Er]:"SHADOWMAP_TYPE_PCF",[Ta]:"SHADOWMAP_TYPE_VSM"};function kS(s){return zS[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var GS={[wa]:"ENVMAP_MODE_REFRACTION"};function HS(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":GS[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var VS={[jc]:"ENVMAP_BLENDING_MULTIPLY",[Tm]:"ENVMAP_BLENDING_MIX",[Em]:"ENVMAP_BLENDING_ADD"};function WS(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":VS[s.combine]||"ENVMAP_BLENDING_NONE"}function XS(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=kS(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=HS(e),d=WS(e),f=DS(e),u=LS(r),g=i.createProgram(),p,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(ll).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(ll).join(`
`),m.length>0&&(m+=`
`)):(p=[hg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ll).join(`
`),m=[hg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==es?"#define TONE_MAPPING":"",e.toneMapping!==es?pe.tonemapping_pars_fragment:"",e.toneMapping!==es?PS("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",pe.colorspace_pars_fragment,RS("linearToOutputTexel",e.outputColorSpace),IS(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ll).join(`
`)),a=sd(a),a=og(a,e),a=lg(a,e),o=sd(o),o=og(o,e),o=lg(o,e),a=cg(a),o=cg(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===kf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===kf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=x+p+a,S=x+m+o,v=sg(i,i.VERTEX_SHADER,y),T=sg(i,i.FRAGMENT_SHADER,S);i.attachShader(g,v),i.attachShader(g,T),e.index0AttributeName!==void 0?i.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function w(R){if(s.debug.checkShaderErrors){let N=i.getProgramInfoLog(g)||"",U=i.getShaderInfoLog(v)||"",X=i.getShaderInfoLog(T)||"",D=N.trim(),V=U.trim(),H=X.trim(),z=!0,ot=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,v,T);else{let J=ag(i,v,"vertex"),P=ag(i,T,"fragment");ae("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+J+`
`+P)}else D!==""?re("WebGLProgram: Program Info Log:",D):(V===""||H==="")&&(ot=!1);ot&&(R.diagnostics={runnable:z,programLog:D,vertexShader:{log:V,prefix:p},fragmentShader:{log:H,prefix:m}})}i.deleteShader(v),i.deleteShader(T),_=new Pa(i,g),M=NS(i,g)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=i.getProgramParameter(g,TS)),I},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ES++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=v,this.fragmentShader=T,this}var qS=0,rd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ad(t),e.set(t,n)),n}},ad=class{constructor(t){this.id=qS++,this.code=t,this.usedTimes=0}};function YS(s){return s===Ks||s===sl||s===rl}function ZS(s,t,e,n,i,r){let a=new ga,o=new rd,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,M,I,R,N,U){let X=R.fog,D=N.geometry,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,H=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,z=t.get(_.envMap||V,H),ot=f[_.type],J=n.precision;_.precision!==null&&(J=n.getMaxPrecision(_.precision),J!==_.precision&&re("WebGLProgram.getParameters:",_.precision,"not supported, using",J,"instead."));let P=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,Q=P!==void 0?P.length:0,Nt=0;D.morphAttributes.position!==void 0&&(Nt=1),D.morphAttributes.normal!==void 0&&(Nt=2),D.morphAttributes.color!==void 0&&(Nt=3);let Gt,j,Mt,Lt;if(ot){let lt=is[ot];Gt=lt.vertexShader,j=lt.fragmentShader}else{Gt=_.vertexShader,j=_.fragmentShader;let lt=o.getVertexShaderStage(_),Ft=o.getFragmentShaderStage(_);o.update(_,lt,Ft),Mt=lt.id,Lt=Ft.id}let Ot=s.getRenderTarget(),gt=s.state.buffers.depth.getReversed(),Ht=N.isInstancedMesh===!0,fe=N.isBatchedMesh===!0,Vt=!!_.map,$t=!!_.matcap,Bt=!!z,st=Bt&&z.isPMREMTexture===!0,mt=!!_.aoMap,vt=!!_.lightMap,B=!!_.bumpMap&&_.wireframe===!1,Tt=!!_.normalMap,jt=!!_.displacementMap,Xt=!!_.emissiveMap,Kt=!!_.metalnessMap,te=!!_.roughnessMap,Qt=_.anisotropy>0,F=_.clearcoat>0,he=_.diffuseRoughness>0,se=_.dispersion>0,ee=_.retroreflectivity>0,bt=_.iridescence>0,_e=_.sheen>0,Yt=_.transmission>0,ne=Qt&&!!_.anisotropyMap,C=F&&!!_.clearcoatMap,b=F&&!!_.clearcoatNormalMap,Y=F&&!!_.clearcoatRoughnessMap,pt=he&&!!_.diffuseRoughnessMap,ht=bt&&!!_.iridescenceMap,wt=bt&&!!_.iridescenceThicknessMap,Rt=_e&&!!_.sheenColorMap,$=_e&&!!_.sheenRoughnessMap,at=!!_.specularMap,St=!!_.specularColorMap,L=!!_.specularIntensityMap,rt=Yt&&!!_.transmissionMap,et=Yt&&!!_.thicknessMap,Ct=!!_.gradientMap,xt=!!_.alphaMap,Pt=_.alphaTest>0,_t=!!_.alphaHash,Et=!!_.extensions,ut=es;_.toneMapped&&(Ot===null||Ot.isXRRenderTarget===!0)&&(ut=s.toneMapping);let ct=st?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,It={shaderID:ot,shaderType:_.type,shaderName:_.name,vertexShader:Gt,fragmentShader:j,defines:_.defines,customVertexShaderID:Mt,customFragmentShaderID:Lt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:J,batching:fe,batchingColor:fe&&N._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&N.instanceColor!==null,instancingMorph:Ht&&N.morphTexture!==null,outputColorSpace:Ot===null?s.outputColorSpace:Ot.isXRRenderTarget===!0?Ot.texture.colorSpace:Se.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Vt,matcap:$t,envMap:Bt,envMapMode:Bt&&z.mapping,envMapPMREM:st,envMapMaxLod:st?ct.length-1:null,envMapSize:st?ct[0].width:null,aoMap:mt,lightMap:vt,bumpMap:B,normalMap:Tt,displacementMap:jt,emissiveMap:Xt,normalMapObjectSpace:Tt&&_.normalMapType===Rm,normalMapTangentSpace:Tt&&_.normalMapType===al,packedNormalMap:Tt&&_.normalMapType===al&&YS(_.normalMap.format),metalnessMap:Kt,roughnessMap:te,anisotropy:Qt,anisotropyMap:ne,clearcoat:F,clearcoatMap:C,clearcoatNormalMap:b,clearcoatRoughnessMap:Y,diffuseRoughness:he,diffuseRoughnessMap:pt,dispersion:se,retroreflection:ee,iridescence:bt,iridescenceMap:ht,iridescenceThicknessMap:wt,sheen:_e,sheenColorMap:Rt,sheenRoughnessMap:$,specularMap:at,specularColorMap:St,specularIntensityMap:L,transmission:Yt,transmissionMap:rt,thicknessMap:et,gradientMap:Ct,opaque:_.transparent===!1&&_.blending===Ea&&_.alphaToCoverage===!1,alphaMap:xt,alphaTest:Pt,alphaHash:_t,combine:_.combine,mapUv:Vt&&u(_.map.channel),aoMapUv:mt&&u(_.aoMap.channel),lightMapUv:vt&&u(_.lightMap.channel),bumpMapUv:B&&u(_.bumpMap.channel),normalMapUv:Tt&&u(_.normalMap.channel),displacementMapUv:jt&&u(_.displacementMap.channel),emissiveMapUv:Xt&&u(_.emissiveMap.channel),metalnessMapUv:Kt&&u(_.metalnessMap.channel),roughnessMapUv:te&&u(_.roughnessMap.channel),anisotropyMapUv:ne&&u(_.anisotropyMap.channel),clearcoatMapUv:C&&u(_.clearcoatMap.channel),clearcoatNormalMapUv:b&&u(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&u(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pt&&u(_.diffuseRoughnessMap.channel),iridescenceMapUv:ht&&u(_.iridescenceMap.channel),iridescenceThicknessMapUv:wt&&u(_.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&u(_.sheenColorMap.channel),sheenRoughnessMapUv:$&&u(_.sheenRoughnessMap.channel),specularMapUv:at&&u(_.specularMap.channel),specularColorMapUv:St&&u(_.specularColorMap.channel),specularIntensityMapUv:L&&u(_.specularIntensityMap.channel),transmissionMapUv:rt&&u(_.transmissionMap.channel),thicknessMapUv:et&&u(_.thicknessMap.channel),alphaMapUv:xt&&u(_.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Tt||Qt),vertexNormals:!!D.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!D.attributes.uv&&(Vt||xt),fog:!!X,useFog:_.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||D.attributes.normal===void 0&&Tt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:gt,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:Nt,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:U.filter(lt=>lt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:ut,decodeVideoTexture:Vt&&_.map.isVideoTexture===!0&&Se.getTransfer(_.map.colorSpace)===Re,decodeVideoTextureEmissive:Xt&&_.emissiveMap.isVideoTexture===!0&&Se.getTransfer(_.emissiveMap.colorSpace)===Re,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===mi,flipSided:_.side===Tn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Et&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Et&&_.extensions.multiDraw===!0||fe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return It.vertexUv1s=l.has(1),It.vertexUv2s=l.has(2),It.vertexUv3s=l.has(3),l.clear(),It}function p(_){let M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(let I in _.defines)M.push(I),M.push(_.defines[I]);return _.isRawShaderMaterial===!1&&(m(M,_),x(M,_),M.push(s.outputColorSpace)),M.push(_.customProgramCacheKey),M.join()}function m(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapPMREM),_.push(M.envMapMaxLod),_.push(M.envMapSize),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.diffuseRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.numSunLights),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numSunLightShadows),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbes),_.push(M.numLightProbeGrids),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function x(_,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function y(_){let M=f[_.type],I;if(M){let R=is[M];I=Ca.clone(R.uniforms)}else I=_.uniforms;return I}function S(_,M){let I=h.get(M);return I!==void 0?++I.usedTimes:(I=new XS(s,M,_,i),c.push(I),h.set(M,I)),I}function v(_){if(--_.usedTimes===0){let M=c.indexOf(_);c[M]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function T(_){o.remove(_)}function w(){o.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:S,releaseProgram:v,releaseShaderCache:T,programs:c,dispose:w}}function JS(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function $S(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function ug(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function fg(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function o(f,u,g,p,m,x){let y=s[t];return y===void 0?(y={id:f.id,object:f,geometry:u,material:g,materialVariant:a(f),groupOrder:p,renderOrder:f.renderOrder,z:m,group:x},s[t]=y):(y.id=f.id,y.object=f,y.geometry=u,y.material=g,y.materialVariant=a(f),y.groupOrder=p,y.renderOrder=f.renderOrder,y.z=m,y.group=x),t++,y}function l(f,u,g,p,m,x,y){y.reversedDepth===!0&&(m=-m);let S=o(f,u,g,p,m,x);g.transmission>0?n.push(S):g.transparent===!0?i.push(S):e.push(S)}function c(f,u,g,p,m,x){let y=o(f,u,g,p,m,x);g.transmission>0?n.unshift(y):g.transparent===!0?i.unshift(y):e.unshift(y)}function h(f,u){e.length>1&&e.sort(f||$S),n.length>1&&n.sort(u||ug),i.length>1&&i.sort(u||ug)}function d(){for(let f=t,u=s.length;f<u;f++){let g=s[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:d,sort:h}}function KS(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new fg,s.set(n,[a])):i>=r.length?(a=new fg,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function QS(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new k,color:new ie};break;case"SpotLight":e={position:new k,direction:new k,color:new ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new ie,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new ie,groundColor:new ie};break;case"RectAreaLight":e={color:new ie,position:new k,halfWidth:new k,halfHeight:new k};break}return s[t.id]=e,e}}}function jS(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var tb=0;function eb(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function nb(s){let t=new QS,e=jS(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new k);let i=new k,r=new Pe,a=new Pe;function o(c){let h=0,d=0,f=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let u=0,g=0,p=0,m=0,x=0,y=0,S=0,v=0,T=0,w=0,_=0,M=0,I=0,R=0;c.sort(eb);for(let U=0,X=c.length;U<X;U++){let D=c[U],V=D.color,H=D.intensity,z=D.distance,ot=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Ks?ot=D.shadow.map.texture:ot=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=V.r*H,d+=V.g*H,f+=V.b*H;else if(D.isLightProbe){for(let J=0;J<9;J++)n.probe[J].addScaledVector(D.sh.coefficients[J],H);R++}else if(D.isSunLight){let J=t.get(D);if(J.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let P=D.shadow,Q=e.get(D);Q.shadowIntensity=P.intensity,Q.shadowBias=P.bias,Q.shadowNormalBias=P.normalBias,Q.shadowRadius=P.radius,Q.shadowMapSize.copy(P.mapSize).multiply(P.getFrameExtents()),n.sunShadow[g]=Q,n.sunShadowMap[g]=ot;let Nt=P.getViewportCount();for(let Gt=0;Gt<Nt;Gt++)n.sunShadowMatrix[p+Gt]=P.getMatrix(Gt),n.sunShadowCascade[p+Gt]=P._cascadeData[Gt];p+=Nt,g++}n.sun[u]=J,u++}else if(D.isDirectionalLight){let J=t.get(D);if(J.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let P=D.shadow,Q=e.get(D);Q.shadowIntensity=P.intensity,Q.shadowBias=P.bias,Q.shadowNormalBias=P.normalBias,Q.shadowRadius=P.radius,Q.shadowMapSize=P.mapSize,n.directionalShadow[m]=Q,n.directionalShadowMap[m]=ot,n.directionalShadowMatrix[m]=D.shadow.matrix,T++}n.directional[m]=J,m++}else if(D.isSpotLight){let J=t.get(D);J.position.setFromMatrixPosition(D.matrixWorld),J.color.copy(V).multiplyScalar(H),J.distance=z,J.coneCos=Math.cos(D.angle),J.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),J.decay=D.decay,n.spot[y]=J;let P=D.shadow;if(D.map&&(n.spotLightMap[M]=D.map,M++,P.updateMatrices(D),D.castShadow&&I++),n.spotLightMatrix[y]=P.matrix,D.castShadow){let Q=e.get(D);Q.shadowIntensity=P.intensity,Q.shadowBias=P.bias,Q.shadowNormalBias=P.normalBias,Q.shadowRadius=P.radius,Q.shadowMapSize=P.mapSize,n.spotShadow[y]=Q,n.spotShadowMap[y]=ot,_++}y++}else if(D.isRectAreaLight){let J=t.get(D);J.color.copy(V).multiplyScalar(H),J.halfWidth.set(D.width*.5,0,0),J.halfHeight.set(0,D.height*.5,0),n.rectArea[S]=J,S++}else if(D.isPointLight){let J=t.get(D);if(J.color.copy(D.color).multiplyScalar(D.intensity),J.distance=D.distance,J.decay=D.decay,D.castShadow){let P=D.shadow,Q=e.get(D);Q.shadowIntensity=P.intensity,Q.shadowBias=P.bias,Q.shadowNormalBias=P.normalBias,Q.shadowRadius=P.radius,Q.shadowMapSize=P.mapSize,Q.shadowCameraNear=P.camera.near,Q.shadowCameraFar=P.camera.far,n.pointShadow[x]=Q,n.pointShadowMap[x]=ot,n.pointShadowMatrix[x]=D.shadow.matrix,w++}n.point[x]=J,x++}else if(D.isHemisphereLight){let J=t.get(D);J.skyColor.copy(D.color).multiplyScalar(H),J.groundColor.copy(D.groundColor).multiplyScalar(H),n.hemi[v]=J,v++}}S>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=kt.LTC_FLOAT_1,n.rectAreaLTC2=kt.LTC_FLOAT_2):(n.rectAreaLTC1=kt.LTC_HALF_1,n.rectAreaLTC2=kt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;let N=n.hash;(N.sunLength!==u||N.directionalLength!==m||N.pointLength!==x||N.spotLength!==y||N.rectAreaLength!==S||N.hemiLength!==v||N.numSunShadows!==g||N.numDirectionalShadows!==T||N.numPointShadows!==w||N.numSpotShadows!==_||N.numSpotMaps!==M||N.numLightProbes!==R)&&(n.sun.length=u,n.directional.length=m,n.spot.length=y,n.rectArea.length=S,n.point.length=x,n.hemi.length=v,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=p,n.sunShadowCascade.length=p,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+M-I,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=R,N.sunLength=u,N.directionalLength=m,N.pointLength=x,N.spotLength=y,N.rectAreaLength=S,N.hemiLength=v,N.numSunShadows=g,N.numDirectionalShadows=T,N.numPointShadows=w,N.numSpotShadows=_,N.numSpotMaps=M,N.numLightProbes=R,n.version=tb++)}function l(c,h){let d=0,f=0,u=0,g=0,p=0,m=0,x=h.matrixWorldInverse;for(let y=0,S=c.length;y<S;y++){let v=c[y];if(v.isSunLight){let T=n.sun[d];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(x),d++}else if(v.isDirectionalLight){let T=n.directional[f];T.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(x),f++}else if(v.isSpotLight){let T=n.spot[g];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(x),T.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(x),g++}else if(v.isRectAreaLight){let T=n.rectArea[p];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(x),a.identity(),r.copy(v.matrixWorld),r.premultiply(x),a.extractRotation(r),T.halfWidth.set(v.width*.5,0,0),T.halfHeight.set(0,v.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),p++}else if(v.isPointLight){let T=n.point[u];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(x),u++}else if(v.isHemisphereLight){let T=n.hemi[m];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(x),m++}}}return{setup:o,setupView:l,state:n}}function dg(s){let t=new nb(s),e=[],n=[],i=[];function r(d){h.camera=d,e.length=0,n.length=0,i.length=0}function a(d){d.isLightProbeGrid?i.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),i.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function ib(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new dg(s),t.set(i,[o])):r>=a.length?(o=new dg(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var sb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rb=`uniform sampler2D shadow_pass;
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
}`,ab=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],ob=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],pg=new Pe,ol=new k,td=new k;function lb(s,t,e){let n=new Ws,i=new Dt,r=new Dt,a=new Xe,o=new zc,l=new kc,c={},h=e.maxTextureSize,d={[$s]:Tn,[Tn]:$s,[mi]:mi},f=new di({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Dt},radius:{value:4}},vertexShader:sb,fragmentShader:rb}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let g=new Dn;g.setAttribute("position",new zi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let p=new ue(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Er;let x=this.type;this.render=function(w,_,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===rm&&(re("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Er);let I=s.getRenderTarget(),R=s.getActiveCubeFace(),N=s.getActiveMipmapLevel(),U=s.state;U.setBlending(Ss),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let X=x!==this.type;X&&_.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(V=>V.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,V=w.length;D<V;D++){let H=w[D],z=H.shadow;if(z===void 0){re("WebGLShadowMap:",H,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;i.copy(z.mapSize);let ot=z.getFrameExtents();i.multiply(ot),r.copy(z.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/ot.x),i.x=r.x*ot.x,z.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/ot.y),i.y=r.y*ot.y,z.mapSize.y=r.y));let J=s.state.buffers.depth.getReversed();if(z.camera._reversedDepth=J,z.map===null||X===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Ta){if(H.isPointLight){re("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Xn(i.x,i.y,{format:Ks,type:gi,minFilter:Vn,magFilter:Vn,generateMipmaps:!1}),z.map.texture.name=H.name+".shadowMap",z.map.depthTexture=new Ms(i.x,i.y,wi),z.map.depthTexture.name=H.name+".shadowMapDepth",z.map.depthTexture.format=vs,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=xn,z.map.depthTexture.magFilter=xn}else H.isPointLight?(z.map=new cl(i.x),z.map.depthTexture=new wo(i.x,ki)):(z.map=new Xn(i.x,i.y),z.map.depthTexture=new Ms(i.x,i.y,ki)),z.map.depthTexture.name=H.name+".shadowMap",z.map.depthTexture.format=vs,this.type===Er?(z.map.depthTexture.compareFunction=J?Bf:Ff,z.map.depthTexture.minFilter=Vn,z.map.depthTexture.magFilter=Vn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=xn,z.map.depthTexture.magFilter=xn);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==i.x||z.map.height!==i.y)&&z.map.setSize(i.x,i.y);let P=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();H.isPointLight!==!0&&z.updateMatrices(H,M);let Q=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:M.layers;for(let Nt=0;Nt<P;Nt++){let Gt=z.getCamera(Nt);if(H.isPointLight){let j=z.camera,Mt=z.matrix,Lt=H.distance||j.far;Lt!==j.far&&(j.far=Lt,j.updateProjectionMatrix()),ol.setFromMatrixPosition(H.matrixWorld),j.position.copy(ol),td.copy(j.position),td.add(ab[Nt]),j.up.copy(ob[Nt]),j.lookAt(td),j.updateMatrixWorld(),Mt.makeTranslation(-ol.x,-ol.y,-ol.z),pg.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),z._frustum.setFromProjectionMatrix(pg,j.coordinateSystem,j.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)s.setRenderTarget(z.map,Nt),s.clear();else{Nt===0&&(s.setRenderTarget(z.map),s.clear());let j=z.getViewport(Nt);a.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),U.viewport(a)}n=z.getFrustum(Nt),v(_,M,Gt,H,Q,this.type)}z.isPointLightShadow!==!0&&this.type===Ta&&y(z,M),z.needsUpdate=!1}x=this.type,m.needsUpdate=!1,s.setRenderTarget(I,R,N)};function y(w,_){let M=t.update(p);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,u.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),w.mapPass===null?w.mapPass=new Xn(i.x,i.y,{format:Ks,type:gi}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(_,null,M,f,p,null),u.uniforms.shadow_pass.value=w.mapPass.texture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(_,null,M,u,p,null)}function S(w,_,M,I){let R=null,N=M.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(N!==void 0)R=N;else if(R=M.isPointLight===!0?l:o,s.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let U=R.uuid,X=_.uuid,D=c[U];D===void 0&&(D={},c[U]=D);let V=D[X];V===void 0&&(V=R.clone(),D[X]=V,_.addEventListener("dispose",T)),R=V}if(R.visible=_.visible,R.wireframe=_.wireframe,I===Ta?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:d[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,M.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let U=s.properties.get(R);U.light=M}return R}function v(w,_,M,I,R,N){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&N===Ta)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,w.matrixWorld);let D=t.update(w),V=w.material;if(Array.isArray(V)){let H=D.groups;for(let z=0,ot=H.length;z<ot;z++){let J=H[z],P=V[J.materialIndex];if(P&&P.visible){let Q=S(w,P,I,N);w.onBeforeShadow(s,w,_,M,D,Q,J),s.renderBufferDirect(M,null,D,Q,w,J),w.onAfterShadow(s,w,_,M,D,Q,J)}}}else if(V.visible){let H=S(w,V,I,N);w.onBeforeShadow(s,w,_,M,D,H,null),s.renderBufferDirect(M,null,D,H,w,null),w.onAfterShadow(s,w,_,M,D,H,null)}}let X=w.children;for(let D=0,V=X.length;D<V;D++)v(X[D],_,M,I,R,N)}function T(w){w.target.removeEventListener("dispose",T);for(let M in c){let I=c[M],R=w.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function cb(s,t){function e(){let L=!1,rt=new Xe,et=null,Ct=new Xe(0,0,0,0);return{setMask:function(xt){et!==xt&&!L&&(s.colorMask(xt,xt,xt,xt),et=xt)},setLocked:function(xt){L=xt},setClear:function(xt,Pt,_t,Et,ut){ut===!0&&(xt*=Et,Pt*=Et,_t*=Et),rt.set(xt,Pt,_t,Et),Ct.equals(rt)===!1&&(s.clearColor(xt,Pt,_t,Et),Ct.copy(rt))},reset:function(){L=!1,et=null,Ct.set(-1,0,0,0)}}}function n(){let L=!1,rt=!1,et=null,Ct=null,xt=null;return{setReversed:function(Pt){if(rt!==Pt){let _t=t.get("EXT_clip_control");Pt?_t.clipControlEXT(_t.LOWER_LEFT_EXT,_t.ZERO_TO_ONE_EXT):_t.clipControlEXT(_t.LOWER_LEFT_EXT,_t.NEGATIVE_ONE_TO_ONE_EXT),rt=Pt;let Et=xt;xt=null,this.setClear(Et)}},getReversed:function(){return rt},setTest:function(Pt){Pt?gt(s.DEPTH_TEST):Ht(s.DEPTH_TEST)},setMask:function(Pt){et!==Pt&&!L&&(s.depthMask(Pt),et=Pt)},setFunc:function(Pt){if(rt&&(Pt=zm[Pt]),Ct!==Pt){switch(Pt){case vc:s.depthFunc(s.NEVER);break;case yc:s.depthFunc(s.ALWAYS);break;case Mc:s.depthFunc(s.LESS);break;case fa:s.depthFunc(s.LEQUAL);break;case Sc:s.depthFunc(s.EQUAL);break;case bc:s.depthFunc(s.GEQUAL);break;case Tc:s.depthFunc(s.GREATER);break;case Ec:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ct=Pt}},setLocked:function(Pt){L=Pt},setClear:function(Pt){xt!==Pt&&(xt=Pt,rt&&(Pt=1-Pt),s.clearDepth(Pt))},reset:function(){L=!1,et=null,Ct=null,xt=null,rt=!1}}}function i(){let L=!1,rt=null,et=null,Ct=null,xt=null,Pt=null,_t=null,Et=null,ut=null;return{setTest:function(ct){L||(ct?gt(s.STENCIL_TEST):Ht(s.STENCIL_TEST))},setMask:function(ct){rt!==ct&&!L&&(s.stencilMask(ct),rt=ct)},setFunc:function(ct,It,lt){(et!==ct||Ct!==It||xt!==lt)&&(s.stencilFunc(ct,It,lt),et=ct,Ct=It,xt=lt)},setOp:function(ct,It,lt){(Pt!==ct||_t!==It||Et!==lt)&&(s.stencilOp(ct,It,lt),Pt=ct,_t=It,Et=lt)},setLocked:function(ct){L=ct},setClear:function(ct){ut!==ct&&(s.clearStencil(ct),ut=ct)},reset:function(){L=!1,rt=null,et=null,Ct=null,xt=null,Pt=null,_t=null,Et=null,ut=null}}}let r=new e,a=new n,o=new i,l={},c=new WeakMap,h={},d={},f={},u=new WeakMap,g=[],p=null,m=!1,x=null,y=null,S=null,v=null,T=null,w=null,_=null,M=new ie(0,0,0),I=0,R=!1,N=null,U=null,X=null,D=null,V=null,H=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,ot=0,J=s.getParameter(s.VERSION);J.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(J)[1]),z=ot>=1):J.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),z=ot>=2);let P=null,Q={},Nt=s.getParameter(s.SCISSOR_BOX),Gt=s.getParameter(s.VIEWPORT),j=new Xe().fromArray(Nt),Mt=new Xe().fromArray(Gt);function Lt(L,rt,et,Ct){let xt=new Uint8Array(4),Pt=s.createTexture();s.bindTexture(L,Pt),s.texParameteri(L,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(L,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let _t=0;_t<et;_t++)L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY?s.texImage3D(rt,0,s.RGBA,1,1,Ct,0,s.RGBA,s.UNSIGNED_BYTE,xt):s.texImage2D(rt+_t,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,xt);return Pt}let Ot={};Ot[s.TEXTURE_2D]=Lt(s.TEXTURE_2D,s.TEXTURE_2D,1),Ot[s.TEXTURE_CUBE_MAP]=Lt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ot[s.TEXTURE_2D_ARRAY]=Lt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ot[s.TEXTURE_3D]=Lt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),gt(s.DEPTH_TEST),a.setFunc(fa),B(!1),Tt(Tf),gt(s.CULL_FACE),mt(Ss);function gt(L){h[L]!==!0&&(s.enable(L),h[L]=!0)}function Ht(L){h[L]!==!1&&(s.disable(L),h[L]=!1)}function fe(L,rt){return f[L]!==rt?(s.bindFramebuffer(L,rt),f[L]=rt,L===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=rt),L===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=rt),!0):!1}function Vt(L,rt){let et=g,Ct=!1;if(L){et=u.get(rt),et===void 0&&(et=[],u.set(rt,et));let xt=L.textures;if(et.length!==xt.length||et[0]!==s.COLOR_ATTACHMENT0){for(let Pt=0,_t=xt.length;Pt<_t;Pt++)et[Pt]=s.COLOR_ATTACHMENT0+Pt;et.length=xt.length,Ct=!0}}else et[0]!==s.BACK&&(et[0]=s.BACK,Ct=!0);Ct&&s.drawBuffers(et)}function $t(L){return p!==L?(s.useProgram(L),p=L,!0):!1}let Bt={[wr]:s.FUNC_ADD,[om]:s.FUNC_SUBTRACT,[lm]:s.FUNC_REVERSE_SUBTRACT};Bt[cm]=s.MIN,Bt[hm]=s.MAX;let st={[um]:s.ZERO,[fm]:s.ONE,[dm]:s.SRC_COLOR,[Rf]:s.SRC_ALPHA,[vm]:s.SRC_ALPHA_SATURATE,[_m]:s.DST_COLOR,[mm]:s.DST_ALPHA,[pm]:s.ONE_MINUS_SRC_COLOR,[Cf]:s.ONE_MINUS_SRC_ALPHA,[xm]:s.ONE_MINUS_DST_COLOR,[gm]:s.ONE_MINUS_DST_ALPHA,[ym]:s.CONSTANT_COLOR,[Mm]:s.ONE_MINUS_CONSTANT_COLOR,[Sm]:s.CONSTANT_ALPHA,[bm]:s.ONE_MINUS_CONSTANT_ALPHA};function mt(L,rt,et,Ct,xt,Pt,_t,Et,ut,ct){if(L===Ss){m===!0&&(Ht(s.BLEND),m=!1);return}if(m===!1&&(gt(s.BLEND),m=!0),L!==am){if(L!==x||ct!==R){if((y!==wr||T!==wr)&&(s.blendEquation(s.FUNC_ADD),y=wr,T=wr),ct)switch(L){case Ea:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ef:s.blendFunc(s.ONE,s.ONE);break;case wf:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Af:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:ae("WebGLState: Invalid blending: ",L);break}else switch(L){case Ea:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ef:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case wf:ae("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Af:ae("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ae("WebGLState: Invalid blending: ",L);break}S=null,v=null,w=null,_=null,M.set(0,0,0),I=0,x=L,R=ct}return}xt=xt||rt,Pt=Pt||et,_t=_t||Ct,(rt!==y||xt!==T)&&(s.blendEquationSeparate(Bt[rt],Bt[xt]),y=rt,T=xt),(et!==S||Ct!==v||Pt!==w||_t!==_)&&(s.blendFuncSeparate(st[et],st[Ct],st[Pt],st[_t]),S=et,v=Ct,w=Pt,_=_t),(Et.equals(M)===!1||ut!==I)&&(s.blendColor(Et.r,Et.g,Et.b,ut),M.copy(Et),I=ut),x=L,R=!1}function vt(L,rt){L.side===mi?Ht(s.CULL_FACE):gt(s.CULL_FACE);let et=L.side===Tn;rt&&(et=!et),B(et),L.blending===Ea&&L.transparent===!1?mt(Ss):mt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let Ct=L.stencilWrite;o.setTest(Ct),Ct&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Xt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?gt(s.SAMPLE_ALPHA_TO_COVERAGE):Ht(s.SAMPLE_ALPHA_TO_COVERAGE)}function B(L){N!==L&&(L?s.frontFace(s.CW):s.frontFace(s.CCW),N=L)}function Tt(L){L!==im?(gt(s.CULL_FACE),L!==U&&(L===Tf?s.cullFace(s.BACK):L===sm?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ht(s.CULL_FACE),U=L}function jt(L){L!==X&&(z&&s.lineWidth(L),X=L)}function Xt(L,rt,et){L?(gt(s.POLYGON_OFFSET_FILL),(D!==rt||V!==et)&&(D=rt,V=et,a.getReversed()&&(rt=-rt,et=-et),s.polygonOffset(rt,et))):Ht(s.POLYGON_OFFSET_FILL)}function Kt(L){L?gt(s.SCISSOR_TEST):Ht(s.SCISSOR_TEST)}function te(L){L===void 0&&(L=s.TEXTURE0+H-1),P!==L&&(s.activeTexture(L),P=L)}function Qt(L,rt,et){et===void 0&&(P===null?et=s.TEXTURE0+H-1:et=P);let Ct=Q[et];Ct===void 0&&(Ct={type:void 0,texture:void 0},Q[et]=Ct),(Ct.type!==L||Ct.texture!==rt)&&(P!==et&&(s.activeTexture(et),P=et),s.bindTexture(L,rt||Ot[L]),Ct.type=L,Ct.texture=rt)}function F(){let L=Q[P];L!==void 0&&L.type!==void 0&&(s.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function he(){try{s.compressedTexImage2D(...arguments)}catch(L){ae("WebGLState:",L)}}function se(){try{s.compressedTexImage3D(...arguments)}catch(L){ae("WebGLState:",L)}}function ee(){try{s.texSubImage2D(...arguments)}catch(L){ae("WebGLState:",L)}}function bt(){try{s.texSubImage3D(...arguments)}catch(L){ae("WebGLState:",L)}}function _e(){try{s.compressedTexSubImage2D(...arguments)}catch(L){ae("WebGLState:",L)}}function Yt(){try{s.compressedTexSubImage3D(...arguments)}catch(L){ae("WebGLState:",L)}}function ne(){try{s.texStorage2D(...arguments)}catch(L){ae("WebGLState:",L)}}function C(){try{s.texStorage3D(...arguments)}catch(L){ae("WebGLState:",L)}}function b(){try{s.texImage2D(...arguments)}catch(L){ae("WebGLState:",L)}}function Y(){try{s.texImage3D(...arguments)}catch(L){ae("WebGLState:",L)}}function pt(L){return d[L]!==void 0?d[L]:s.getParameter(L)}function ht(L,rt){d[L]!==rt&&(s.pixelStorei(L,rt),d[L]=rt)}function wt(L){j.equals(L)===!1&&(s.scissor(L.x,L.y,L.z,L.w),j.copy(L))}function Rt(L){Mt.equals(L)===!1&&(s.viewport(L.x,L.y,L.z,L.w),Mt.copy(L))}function $(L,rt){let et=c.get(rt);et===void 0&&(et=new WeakMap,c.set(rt,et));let Ct=et.get(L);Ct===void 0&&(Ct=s.getUniformBlockIndex(rt,L.name),s.uniformBlockBinding(rt,Ct,Ct),et.set(L,Ct))}function at(L,rt,et){let xt=c.get(rt).get(L);l[xt]!==et&&(s.bindBufferBase(s.UNIFORM_BUFFER,xt,et),l[xt]=et)}function St(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},d={},P=null,Q={},f={},l={},u=new WeakMap,g=[],p=null,m=!1,x=null,y=null,S=null,v=null,T=null,w=null,_=null,M=new ie(0,0,0),I=0,R=!1,N=null,U=null,X=null,D=null,V=null,j.set(0,0,s.canvas.width,s.canvas.height),Mt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:gt,disable:Ht,bindFramebuffer:fe,drawBuffers:Vt,useProgram:$t,setBlending:mt,setMaterial:vt,setFlipSided:B,setCullFace:Tt,setLineWidth:jt,setPolygonOffset:Xt,setScissorTest:Kt,activeTexture:te,bindTexture:Qt,unbindTexture:F,compressedTexImage2D:he,compressedTexImage3D:se,texImage2D:b,texImage3D:Y,pixelStorei:ht,getParameter:pt,updateUBOMapping:$,uniformBlockBinding:at,texStorage2D:ne,texStorage3D:C,texSubImage2D:ee,texSubImage3D:bt,compressedTexSubImage2D:_e,compressedTexSubImage3D:Yt,scissor:wt,viewport:Rt,reset:St}}function hb(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Dt,h=new WeakMap,d=new Set,f,u=new WeakMap,g=new Set,p=new FinalizationRegistry(C=>g.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(C,b){return m?new OffscreenCanvas(C,b):_o("canvas")}function y(C,b,Y){let pt=1,ht=ne(C);if((ht.width>Y||ht.height>Y)&&(pt=Y/Math.max(ht.width,ht.height)),pt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let wt=Math.floor(pt*ht.width),Rt=Math.floor(pt*ht.height);f===void 0&&(f=x(wt,Rt));let $=b?x(wt,Rt):f;return $.width=wt,$.height=Rt,$.getContext("2d").drawImage(C,0,0,wt,Rt),re("WebGLRenderer: Texture has been resized from ("+ht.width+"x"+ht.height+") to ("+wt+"x"+Rt+")."),$}else return"data"in C&&re("WebGLRenderer: Image in DataTexture is too big ("+ht.width+"x"+ht.height+")."),C;return C}function S(C){return C.generateMipmaps}function v(C){s.generateMipmap(C)}function T(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function w(C,b,Y,pt,ht,wt=!1){if(C!==null){if(s[C]!==void 0)return s[C];re("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Rt;pt&&(Rt=t.get("EXT_texture_norm16"),Rt||re("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=b;if(b===s.RED&&(Y===s.FLOAT&&($=s.R32F),Y===s.HALF_FLOAT&&($=s.R16F),Y===s.UNSIGNED_BYTE&&($=s.R8),Y===s.UNSIGNED_SHORT&&Rt&&($=Rt.R16_EXT),Y===s.SHORT&&Rt&&($=Rt.R16_SNORM_EXT)),b===s.RED_INTEGER&&(Y===s.UNSIGNED_BYTE&&($=s.R8UI),Y===s.UNSIGNED_SHORT&&($=s.R16UI),Y===s.UNSIGNED_INT&&($=s.R32UI),Y===s.BYTE&&($=s.R8I),Y===s.SHORT&&($=s.R16I),Y===s.INT&&($=s.R32I)),b===s.RG&&(Y===s.FLOAT&&($=s.RG32F),Y===s.HALF_FLOAT&&($=s.RG16F),Y===s.UNSIGNED_BYTE&&($=s.RG8),Y===s.UNSIGNED_SHORT&&Rt&&($=Rt.RG16_EXT),Y===s.SHORT&&Rt&&($=Rt.RG16_SNORM_EXT)),b===s.RG_INTEGER&&(Y===s.UNSIGNED_BYTE&&($=s.RG8UI),Y===s.UNSIGNED_SHORT&&($=s.RG16UI),Y===s.UNSIGNED_INT&&($=s.RG32UI),Y===s.BYTE&&($=s.RG8I),Y===s.SHORT&&($=s.RG16I),Y===s.INT&&($=s.RG32I)),b===s.RGB_INTEGER&&(Y===s.UNSIGNED_BYTE&&($=s.RGB8UI),Y===s.UNSIGNED_SHORT&&($=s.RGB16UI),Y===s.UNSIGNED_INT&&($=s.RGB32UI),Y===s.BYTE&&($=s.RGB8I),Y===s.SHORT&&($=s.RGB16I),Y===s.INT&&($=s.RGB32I)),b===s.RGBA_INTEGER&&(Y===s.UNSIGNED_BYTE&&($=s.RGBA8UI),Y===s.UNSIGNED_SHORT&&($=s.RGBA16UI),Y===s.UNSIGNED_INT&&($=s.RGBA32UI),Y===s.BYTE&&($=s.RGBA8I),Y===s.SHORT&&($=s.RGBA16I),Y===s.INT&&($=s.RGBA32I)),b===s.RGB&&(Y===s.UNSIGNED_SHORT&&Rt&&($=Rt.RGB16_EXT),Y===s.SHORT&&Rt&&($=Rt.RGB16_SNORM_EXT),Y===s.UNSIGNED_INT_5_9_9_9_REV&&($=s.RGB9_E5),Y===s.UNSIGNED_INT_10F_11F_11F_REV&&($=s.R11F_G11F_B10F)),b===s.RGBA){let at=wt?go:Se.getTransfer(ht);Y===s.FLOAT&&($=s.RGBA32F),Y===s.HALF_FLOAT&&($=s.RGBA16F),Y===s.UNSIGNED_BYTE&&($=at===Re?s.SRGB8_ALPHA8:s.RGBA8),Y===s.UNSIGNED_SHORT&&Rt&&($=Rt.RGBA16_EXT),Y===s.SHORT&&Rt&&($=Rt.RGBA16_SNORM_EXT),Y===s.UNSIGNED_SHORT_4_4_4_4&&($=s.RGBA4),Y===s.UNSIGNED_SHORT_5_5_5_1&&($=s.RGB5_A1)}return($===s.R16F||$===s.R32F||$===s.RG16F||$===s.RG32F||$===s.RGBA16F||$===s.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function _(C,b){let Y;return C?b===null||b===ki||b===Cr?Y=s.DEPTH24_STENCIL8:b===wi?Y=s.DEPTH32F_STENCIL8:b===Aa&&(Y=s.DEPTH24_STENCIL8,re("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ki||b===Cr?Y=s.DEPTH_COMPONENT24:b===wi?Y=s.DEPTH_COMPONENT32F:b===Aa&&(Y=s.DEPTH_COMPONENT16),Y}function M(C,b){return S(C)===!0||C.isFramebufferTexture&&C.minFilter!==xn&&C.minFilter!==Vn?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function I(C){let b=new WeakRef(C);n.get(C).__ref=b,g.add(b),p.register(C,b,b)}function R(C){let b=n.get(C).__ref;b!==void 0&&(g.delete(b),p.unregister(b))}function N(C){X(C.target)}function U(C){D(C.target)}function X(C){C.removeEventListener("dispose",N),R(C),H(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&d.delete(C)}function D(C){C.removeEventListener("dispose",U),R(C),ot(C)}function V(){for(let C of g){let b=C.deref();b!==void 0&&(b.isRenderTarget===!0?D(b):X(b))}g.clear(),d.clear()}function H(C){let b=n.get(C);if(b.__webglInit===void 0)return;let Y=C.source,pt=u.get(Y);if(pt){let ht=pt[b.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&z(C),Object.keys(pt).length===0&&u.delete(Y)}n.remove(C)}function z(C){let b=n.get(C);s.deleteTexture(b.__webglTexture);let Y=C.source,pt=u.get(Y);delete pt[b.__cacheKey],a.memory.textures--}function ot(C){let b=n.get(C);b.__depthDisposeCallback&&b.__depthDisposeCallback();let Y=C.depthTexture;if(Y&&Y.renderTarget===C&&X(Y),C.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(b.__webglFramebuffer[ht]))for(let wt=0;wt<b.__webglFramebuffer[ht].length;wt++)s.deleteFramebuffer(b.__webglFramebuffer[ht][wt]);else s.deleteFramebuffer(b.__webglFramebuffer[ht]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[ht])}else{if(Array.isArray(b.__webglFramebuffer))for(let ht=0;ht<b.__webglFramebuffer.length;ht++)s.deleteFramebuffer(b.__webglFramebuffer[ht]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ht=0;ht<b.__webglColorRenderbuffer.length;ht++)b.__webglColorRenderbuffer[ht]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[ht]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let pt=C.textures;for(let ht=0,wt=pt.length;ht<wt;ht++){let Rt=n.get(pt[ht]);Rt.__webglTexture&&(s.deleteTexture(Rt.__webglTexture),a.memory.textures--),n.remove(pt[ht])}n.remove(C)}let J=0;function P(){J=0}function Q(){return J}function Nt(C){J=C}function Gt(){let C=J;return C>=i.maxTextures&&re("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+i.maxTextures),J+=1,C}function j(C){let b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.mipmapsAutoUpdate),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function Mt(C,b){let Y=n.get(C);if(C.isVideoTexture&&_e(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&Y.__version!==C.version){let pt=C.image;if(pt===null)re("WebGLRenderer: Texture marked for update but no image data found.");else if(pt.complete===!1)re("WebGLRenderer: Texture marked for update but image is incomplete");else{vt(Y,C,b);return}}else C.isExternalTexture&&(Y.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,Y.__webglTexture,s.TEXTURE0+b)}function Lt(C,b){let Y=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&Y.__version!==C.version){vt(Y,C,b);return}else C.isExternalTexture&&(Y.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,Y.__webglTexture,s.TEXTURE0+b)}function Ot(C,b){let Y=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&Y.__version!==C.version){vt(Y,C,b);return}e.bindTexture(s.TEXTURE_3D,Y.__webglTexture,s.TEXTURE0+b)}function gt(C,b){let Y=n.get(C);if(C.version>0&&Y.__version!==C.version){B(Y,C,b);return}e.bindTexture(s.TEXTURE_CUBE_MAP,Y.__webglTexture,s.TEXTURE0+b)}let Ht={[wc]:s.REPEAT,[Ji]:s.CLAMP_TO_EDGE,[Ac]:s.MIRRORED_REPEAT},fe={[xn]:s.NEAREST,[wm]:s.NEAREST_MIPMAP_NEAREST,[jo]:s.NEAREST_MIPMAP_LINEAR,[Vn]:s.LINEAR,[nh]:s.LINEAR_MIPMAP_NEAREST,[bs]:s.LINEAR_MIPMAP_LINEAR},Vt={[Pm]:s.NEVER,[zf]:s.ALWAYS,[Im]:s.LESS,[Ff]:s.LEQUAL,[Dm]:s.EQUAL,[Bf]:s.GEQUAL,[Lm]:s.GREATER,[Nm]:s.NOTEQUAL};function $t(C,b){if(b.type===wi&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Vn||b.magFilter===nh||b.magFilter===jo||b.magFilter===bs||b.minFilter===Vn||b.minFilter===nh||b.minFilter===jo||b.minFilter===bs)&&re("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(C,s.TEXTURE_WRAP_S,Ht[b.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,Ht[b.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,Ht[b.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,fe[b.magFilter]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,fe[b.minFilter]),b.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,Vt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===xn||b.minFilter!==jo&&b.minFilter!==bs||b.type===wi&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");s.texParameterf(C,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Bt(C,b){let Y=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",N),I(b));let pt=b.source,ht=u.get(pt);ht===void 0&&(ht={},u.set(pt,ht));let wt=j(b);if(wt!==C.__cacheKey){ht[wt]===void 0&&(ht[wt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),ht[wt].usedTimes++;let Rt=ht[C.__cacheKey];Rt!==void 0&&(ht[C.__cacheKey].usedTimes--,Rt.usedTimes===0&&z(b)),C.__cacheKey=wt,C.__webglTexture=ht[wt].texture}return Y}function st(C,b,Y){return Math.floor(Math.floor(C/Y)/b)}function mt(C,b,Y,pt){let wt=C.updateRanges;if(wt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,b.width,b.height,Y,pt,b.data);else{wt.sort((L,rt)=>L.start-rt.start);let Rt=0;for(let L=1;L<wt.length;L++){let rt=wt[Rt],et=wt[L],Ct=rt.start+rt.count,xt=st(et.start,b.width,4),Pt=st(rt.start,b.width,4);et.start<=Ct+1&&xt===Pt&&st(et.start+et.count-1,b.width,4)===xt?rt.count=Math.max(rt.count,et.start+et.count-rt.start):(++Rt,wt[Rt]=et)}wt.length=Rt+1;let $=e.getParameter(s.UNPACK_ROW_LENGTH),at=e.getParameter(s.UNPACK_SKIP_PIXELS),St=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,b.width);for(let L=0,rt=wt.length;L<rt;L++){let et=wt[L],Ct=Math.floor(et.start/4),xt=Math.ceil(et.count/4),Pt=Ct%b.width,_t=Math.floor(Ct/b.width),Et=xt,ut=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,Pt),e.pixelStorei(s.UNPACK_SKIP_ROWS,_t),e.texSubImage2D(s.TEXTURE_2D,0,Pt,_t,Et,ut,Y,pt,b.data)}C.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,$),e.pixelStorei(s.UNPACK_SKIP_PIXELS,at),e.pixelStorei(s.UNPACK_SKIP_ROWS,St)}}function vt(C,b,Y){let pt=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(pt=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(pt=s.TEXTURE_3D);let ht=Bt(C,b),wt=b.source;e.bindTexture(pt,C.__webglTexture,s.TEXTURE0+Y);let Rt=n.get(wt);if(wt.version!==Rt.__version||ht===!0){if(e.activeTexture(s.TEXTURE0+Y),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let ut=Se.getPrimaries(Se.workingColorSpace),ct=b.colorSpace===Es?null:Se.getPrimaries(b.colorSpace),It=b.colorSpace===Es||ut===ct?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,It)}e.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment);let at=y(b.image,!1,i.maxTextureSize);at=Yt(b,at);let St=r.convert(b.format,b.colorSpace),L=r.convert(b.type),rt=w(b.internalFormat,St,L,b.normalized,b.colorSpace,b.isVideoTexture);$t(pt,b);let et,Ct=b.mipmaps,xt=b.isVideoTexture!==!0,Pt=Rt.__version===void 0||ht===!0,_t=wt.dataReady,Et=M(b,at);if(b.isDepthTexture)rt=_(b.format===Ts,b.type),Pt&&(xt?e.texStorage2D(s.TEXTURE_2D,1,rt,at.width,at.height):e.texImage2D(s.TEXTURE_2D,0,rt,at.width,at.height,0,St,L,null));else if(b.isDataTexture)if(Ct.length>0){xt&&Pt&&e.texStorage2D(s.TEXTURE_2D,Et,rt,Ct[0].width,Ct[0].height);for(let ut=0,ct=Ct.length;ut<ct;ut++)et=Ct[ut],xt?_t&&e.texSubImage2D(s.TEXTURE_2D,ut,0,0,et.width,et.height,St,L,et.data):e.texImage2D(s.TEXTURE_2D,ut,rt,et.width,et.height,0,St,L,et.data);b.generateMipmaps=!1}else xt?(Pt&&e.texStorage2D(s.TEXTURE_2D,Et,rt,at.width,at.height),_t&&mt(b,at,St,L)):e.texImage2D(s.TEXTURE_2D,0,rt,at.width,at.height,0,St,L,at.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){xt&&Pt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Et,rt,Ct[0].width,Ct[0].height,at.depth);for(let ut=0,ct=Ct.length;ut<ct;ut++)if(et=Ct[ut],b.format!==Gi)if(St!==null)if(xt){if(_t)if(b.layerUpdates.size>0){let It=Yf(et.width,et.height,b.format,b.type);for(let lt of b.layerUpdates){let Ft=et.data.subarray(lt*It/et.data.BYTES_PER_ELEMENT,(lt+1)*It/et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ut,0,0,lt,et.width,et.height,1,St,Ft)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ut,0,0,0,et.width,et.height,at.depth,St,et.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ut,rt,et.width,et.height,at.depth,0,et.data,0,0);else re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xt?_t&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,ut,0,0,0,et.width,et.height,at.depth,St,L,et.data):e.texImage3D(s.TEXTURE_2D_ARRAY,ut,rt,et.width,et.height,at.depth,0,St,L,et.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{xt&&Pt&&e.texStorage2D(s.TEXTURE_2D,Et,rt,Ct[0].width,Ct[0].height);for(let ut=0,ct=Ct.length;ut<ct;ut++)et=Ct[ut],b.format!==Gi?St!==null?xt?_t&&e.compressedTexSubImage2D(s.TEXTURE_2D,ut,0,0,et.width,et.height,St,et.data):e.compressedTexImage2D(s.TEXTURE_2D,ut,rt,et.width,et.height,0,et.data):re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xt?_t&&e.texSubImage2D(s.TEXTURE_2D,ut,0,0,et.width,et.height,St,L,et.data):e.texImage2D(s.TEXTURE_2D,ut,rt,et.width,et.height,0,St,L,et.data)}else if(b.isDataArrayTexture)if(xt){if(Pt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Et,rt,at.width,at.height,at.depth),_t)if(b.layerUpdates.size>0){let ut=Yf(at.width,at.height,b.format,b.type);for(let ct of b.layerUpdates){let It=at.data.subarray(ct*ut/at.data.BYTES_PER_ELEMENT,(ct+1)*ut/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ct,at.width,at.height,1,St,L,It)}b.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,St,L,at.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,rt,at.width,at.height,at.depth,0,St,L,at.data);else if(b.isData3DTexture)xt?(Pt&&e.texStorage3D(s.TEXTURE_3D,Et,rt,at.width,at.height,at.depth),_t&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,St,L,at.data)):e.texImage3D(s.TEXTURE_3D,0,rt,at.width,at.height,at.depth,0,St,L,at.data);else if(b.isFramebufferTexture){if(Pt)if(xt)e.texStorage2D(s.TEXTURE_2D,Et,rt,at.width,at.height);else{let ut=at.width,ct=at.height;for(let It=0;It<Et;It++)e.texImage2D(s.TEXTURE_2D,It,rt,ut,ct,0,St,L,null),ut>>=1,ct>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in s){let ut=s.canvas;if(ut.hasAttribute("layoutsubtree")||ut.setAttribute("layoutsubtree","true"),at.parentNode!==ut){ut.appendChild(at),d.add(b),ut.onpaint=ct=>{let It=ct.changedElements;for(let lt of d)It.includes(lt.image)&&(lt.needsUpdate=!0)},ut.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,at);else{let It=s.RGBA,lt=s.RGBA,Ft=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,It,lt,Ft,at)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(Ct.length>0){if(xt&&Pt){let ut=ne(Ct[0]);e.texStorage2D(s.TEXTURE_2D,Et,rt,ut.width,ut.height)}for(let ut=0,ct=Ct.length;ut<ct;ut++)et=Ct[ut],xt?_t&&e.texSubImage2D(s.TEXTURE_2D,ut,0,0,St,L,et):e.texImage2D(s.TEXTURE_2D,ut,rt,St,L,et);b.generateMipmaps=!1}else if(xt){if(Pt){let ut=ne(at);e.texStorage2D(s.TEXTURE_2D,Et,rt,ut.width,ut.height)}_t&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,St,L,at)}else e.texImage2D(s.TEXTURE_2D,0,rt,St,L,at);S(b)&&b.mipmapsAutoUpdate===!0&&v(pt),Rt.__version=wt.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function B(C,b,Y){if(b.image.length!==6)return;let pt=Bt(C,b),ht=b.source;e.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+Y);let wt=n.get(ht);if(ht.version!==wt.__version||pt===!0){e.activeTexture(s.TEXTURE0+Y);let Rt=Se.getPrimaries(Se.workingColorSpace),$=b.colorSpace===Es?null:Se.getPrimaries(b.colorSpace),at=b.colorSpace===Es||Rt===$?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let St=b.isCompressedTexture||b.image[0].isCompressedTexture,L=b.image[0]&&b.image[0].isDataTexture,rt=[];for(let lt=0;lt<6;lt++)!St&&!L?rt[lt]=y(b.image[lt],!0,i.maxCubemapSize):rt[lt]=L?b.image[lt].image:b.image[lt],rt[lt]=Yt(b,rt[lt]);let et=rt[0],Ct=r.convert(b.format,b.colorSpace),xt=r.convert(b.type),Pt=w(b.internalFormat,Ct,xt,b.normalized,b.colorSpace),_t=b.isVideoTexture!==!0,Et=wt.__version===void 0||pt===!0,ut=ht.dataReady,ct=M(b,et);$t(s.TEXTURE_CUBE_MAP,b);let It;if(b.isDepthTexture){if(Pt=_(b.format===Ts,b.type),Et)if(_t)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,Pt,et.width,et.height);else for(let lt=0;lt<6;lt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,Pt,et.width,et.height,0,Ct,xt,null)}else if(St){_t&&Et&&e.texStorage2D(s.TEXTURE_CUBE_MAP,ct,Pt,et.width,et.height);for(let lt=0;lt<6;lt++){It=rt[lt].mipmaps;for(let Ft=0;Ft<It.length;Ft++){let de=It[Ft];b.format!==Gi?Ct!==null?_t?ut&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ft,0,0,de.width,de.height,Ct,de.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ft,Pt,de.width,de.height,0,de.data):re("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_t?ut&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ft,0,0,de.width,de.height,Ct,xt,de.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ft,Pt,de.width,de.height,0,Ct,xt,de.data)}}}else{if(It=b.mipmaps,_t&&Et){It.length>0&&ct++;let lt=ne(rt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,ct,Pt,lt.width,lt.height)}for(let lt=0;lt<6;lt++)if(L){_t?ut&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,rt[lt].width,rt[lt].height,Ct,xt,rt[lt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,Pt,rt[lt].width,rt[lt].height,0,Ct,xt,rt[lt].data);for(let Ft=0;Ft<It.length;Ft++){let oe=It[Ft].image[lt].image;_t?ut&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ft+1,0,0,oe.width,oe.height,Ct,xt,oe.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ft+1,Pt,oe.width,oe.height,0,Ct,xt,oe.data)}}else{_t?ut&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,Ct,xt,rt[lt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,Pt,Ct,xt,rt[lt]);for(let Ft=0;Ft<It.length;Ft++){let de=It[Ft];_t?ut&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ft+1,0,0,Ct,xt,de.image[lt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ft+1,Pt,Ct,xt,de.image[lt])}}}S(b)&&b.mipmapsAutoUpdate===!0&&v(s.TEXTURE_CUBE_MAP),wt.__version=ht.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function Tt(C,b,Y,pt,ht,wt){let Rt=r.convert(Y.format,Y.colorSpace),$=r.convert(Y.type),at=w(Y.internalFormat,Rt,$,Y.normalized,Y.colorSpace),St=n.get(b),L=n.get(Y);if(L.__renderTarget=b,!St.__hasExternalTextures){let rt=Math.max(1,b.width>>wt),et=Math.max(1,b.height>>wt);ht===s.TEXTURE_3D||ht===s.TEXTURE_2D_ARRAY?e.texImage3D(ht,wt,at,rt,et,b.depth,0,Rt,$,null):e.texImage2D(ht,wt,at,rt,et,0,Rt,$,null)}e.bindFramebuffer(s.FRAMEBUFFER,C),bt(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,pt,ht,L.__webglTexture,0,ee(b)):(ht===s.TEXTURE_2D||ht>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,pt,ht,L.__webglTexture,wt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function jt(C,b,Y){if(s.bindRenderbuffer(s.RENDERBUFFER,C),b.depthBuffer){let pt=b.depthTexture,ht=pt&&pt.isDepthTexture?pt.type:null,wt=_(b.stencilBuffer,ht),Rt=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;bt(b)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ee(b),wt,b.width,b.height):Y?s.renderbufferStorageMultisample(s.RENDERBUFFER,ee(b),wt,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,wt,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Rt,s.RENDERBUFFER,C)}else{let pt=b.textures;for(let ht=0;ht<pt.length;ht++){let wt=pt[ht],Rt=r.convert(wt.format,wt.colorSpace),$=r.convert(wt.type),at=w(wt.internalFormat,Rt,$,wt.normalized,wt.colorSpace);bt(b)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ee(b),at,b.width,b.height):Y?s.renderbufferStorageMultisample(s.RENDERBUFFER,ee(b),at,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,at,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Xt(C,b,Y){let pt=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ht=n.get(b.depthTexture);ht.__renderTarget=b;let wt=pt?b.depthTexture.image[0]:b.depthTexture.image;(!ht.__webglTexture||wt.width!==b.width||wt.height!==b.height)&&(wt.width=b.width,wt.height=b.height,b.depthTexture.needsUpdate=!0),pt?gt(b.depthTexture,0):Mt(b.depthTexture,0);let Rt=ht.__webglTexture,$=ee(b),at=pt?s.TEXTURE_CUBE_MAP_POSITIVE_X+Y:s.TEXTURE_2D,St=b.depthTexture.format===Ts?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(b.depthTexture.format===vs)bt(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,St,at,Rt,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,St,at,Rt,0);else if(b.depthTexture.format===Ts)bt(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,St,at,Rt,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,St,at,Rt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Kt(C){let b=n.get(C),Y=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){let pt=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),pt){let ht=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,pt.removeEventListener("dispose",ht)};pt.addEventListener("dispose",ht),b.__depthDisposeCallback=ht}b.__boundDepthTexture=pt}if(C.depthTexture&&!b.__autoAllocateDepthBuffer)if(Y)for(let pt=0;pt<6;pt++)Xt(b.__webglFramebuffer[pt],C,pt);else C.texture.mipmaps.length>0?Xt(b.__webglFramebuffer[0],C,0):Xt(b.__webglFramebuffer,C,0);else if(Y){b.__webglDepthbuffer=[];for(let pt=0;pt<6;pt++)if(e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[pt]),b.__webglDepthbuffer[pt]===void 0)b.__webglDepthbuffer[pt]=s.createRenderbuffer(),jt(b.__webglDepthbuffer[pt],C,!1);else{let ht=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,wt=b.__webglDepthbuffer[pt];s.bindRenderbuffer(s.RENDERBUFFER,wt),s.framebufferRenderbuffer(s.FRAMEBUFFER,ht,s.RENDERBUFFER,wt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),jt(b.__webglDepthbuffer,C,!1);else{let ht=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,wt=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,wt),s.framebufferRenderbuffer(s.FRAMEBUFFER,ht,s.RENDERBUFFER,wt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function te(C,b,Y){let pt=n.get(C);b!==void 0&&Tt(pt.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Y!==void 0&&Kt(C)}function Qt(C){let b=C.texture,Y=n.get(C),pt=n.get(b);C.addEventListener("dispose",U),I(C);let ht=C.textures,wt=C.isWebGLCubeRenderTarget===!0,Rt=ht.length>1;if(Rt||(pt.__webglTexture===void 0&&(pt.__webglTexture=s.createTexture()),pt.__version=b.version,a.memory.textures++),wt){Y.__webglFramebuffer=[];for(let $=0;$<6;$++)if(b.mipmaps.length>0){Y.__webglFramebuffer[$]=[];for(let at=0;at<b.mipmaps.length;at++)Y.__webglFramebuffer[$][at]=s.createFramebuffer()}else Y.__webglFramebuffer[$]=s.createFramebuffer()}else{if(b.mipmaps.length>0){Y.__webglFramebuffer=[];for(let $=0;$<b.mipmaps.length;$++)Y.__webglFramebuffer[$]=s.createFramebuffer()}else Y.__webglFramebuffer=s.createFramebuffer();if(Rt)for(let $=0,at=ht.length;$<at;$++){let St=n.get(ht[$]);St.__webglTexture===void 0&&(St.__webglTexture=s.createTexture(),a.memory.textures++)}if(C.samples>0&&bt(C)===!1){Y.__webglMultisampledFramebuffer=s.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let $=0;$<ht.length;$++){let at=ht[$];Y.__webglColorRenderbuffer[$]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Y.__webglColorRenderbuffer[$]);let St=r.convert(at.format,at.colorSpace),L=r.convert(at.type),rt=w(at.internalFormat,St,L,at.normalized,at.colorSpace,C.isXRRenderTarget===!0),et=ee(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,et,rt,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+$,s.RENDERBUFFER,Y.__webglColorRenderbuffer[$])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(Y.__webglDepthRenderbuffer=s.createRenderbuffer(),jt(Y.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(wt){e.bindTexture(s.TEXTURE_CUBE_MAP,pt.__webglTexture),$t(s.TEXTURE_CUBE_MAP,b);for(let $=0;$<6;$++)if(b.mipmaps.length>0)for(let at=0;at<b.mipmaps.length;at++)Tt(Y.__webglFramebuffer[$][at],C,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+$,at);else Tt(Y.__webglFramebuffer[$],C,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);S(b)?v(s.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(Rt){for(let $=0,at=ht.length;$<at;$++){let St=ht[$],L=n.get(St),rt=s.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(rt=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(rt,L.__webglTexture),$t(rt,St),Tt(Y.__webglFramebuffer,C,St,s.COLOR_ATTACHMENT0+$,rt,0),S(St)&&v(rt)}e.unbindTexture()}else{let $=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&($=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture($,pt.__webglTexture),$t($,b),b.mipmaps.length>0)for(let at=0;at<b.mipmaps.length;at++)Tt(Y.__webglFramebuffer[at],C,b,s.COLOR_ATTACHMENT0,$,at);else Tt(Y.__webglFramebuffer,C,b,s.COLOR_ATTACHMENT0,$,0);S(b)?v($):b.mipmaps.length>0&&s.texParameteri($,s.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&Kt(C)}function F(C){let b=C.textures;for(let Y=0,pt=b.length;Y<pt;Y++){let ht=b[Y];if(S(ht)&&ht.mipmapsAutoUpdate===!0){let wt=T(C),Rt=n.get(ht).__webglTexture;e.bindTexture(wt,Rt),v(wt),e.unbindTexture()}}}let he=[];function se(C){if(C.samples>0){if(bt(C)===!1){let b=C.textures,Y=C.width,pt=C.height,ht=s.COLOR_BUFFER_BIT,wt=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Rt=n.get(C),$=b.length>1;if($)for(let St=0;St<b.length;St++)e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+St,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+St,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let St=0;St<b.length;St++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ht|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ht|=s.STENCIL_BUFFER_BIT)),$){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Rt.__webglColorRenderbuffer[St]);let L=n.get(b[St]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,L,0)}s.blitFramebuffer(0,0,Y,pt,0,0,Y,pt,ht,s.NEAREST),l===!0&&(he.length=0,he.push(s.COLOR_ATTACHMENT0+St),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&he.push(wt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,he))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),$)for(let St=0;St<b.length;St++){e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+St,s.RENDERBUFFER,Rt.__webglColorRenderbuffer[St]);let L=n.get(b[St]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+St,s.TEXTURE_2D,L,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let b=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function ee(C){return Math.min(i.maxSamples,C.samples)}function bt(C){let b=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function _e(C){let b=a.render.frame;h.get(C)!==b&&(h.set(C,b),C.update())}function Yt(C,b){let Y=C.colorSpace,pt=C.format,ht=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||Y!==mo&&Y!==Es&&(Se.getTransfer(Y)===Re?(pt!==Gi||ht!==ni)&&re("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ae("WebGLTextures: Unsupported texture color space:",Y)),b}function ne(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Gt,this.resetTextureUnits=P,this.getTextureUnits=Q,this.setTextureUnits=Nt,this.setTexture2D=Mt,this.setTexture2DArray=Lt,this.setTexture3D=Ot,this.setTextureCube=gt,this.rebindTextures=te,this.setupRenderTarget=Qt,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=Kt,this.setupFrameBufferTexture=Tt,this.useMultisampledRTT=bt,this.dispose=V}function ub(s,t){function e(n,i=Es){let r,a=Se.getTransfer(i);if(n===ni)return s.UNSIGNED_BYTE;if(n===sh)return s.UNSIGNED_SHORT_4_4_4_4;if(n===rh)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Lf)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Nf)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===If)return s.BYTE;if(n===Df)return s.SHORT;if(n===Aa)return s.UNSIGNED_SHORT;if(n===ih)return s.INT;if(n===ki)return s.UNSIGNED_INT;if(n===wi)return s.FLOAT;if(n===gi)return s.HALF_FLOAT;if(n===Uf)return s.ALPHA;if(n===Of)return s.RGB;if(n===Gi)return s.RGBA;if(n===vs)return s.DEPTH_COMPONENT;if(n===Ts)return s.DEPTH_STENCIL;if(n===ah)return s.RED;if(n===oh)return s.RED_INTEGER;if(n===Ks)return s.RG;if(n===lh)return s.RG_INTEGER;if(n===ch)return s.RGBA_INTEGER;if(n===tl||n===el||n===nl||n===il)if(a===Re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===tl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===el)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===nl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===il)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===tl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===el)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===nl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===il)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===hh||n===uh||n===fh||n===dh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===hh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===uh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===fh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===dh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ph||n===mh||n===gh||n===_h||n===xh||n===sl||n===vh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ph||n===mh)return a===Re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===gh)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===_h)return r.COMPRESSED_R11_EAC;if(n===xh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===sl)return r.COMPRESSED_RG11_EAC;if(n===vh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===yh||n===Mh||n===Sh||n===bh||n===Th||n===Eh||n===wh||n===Ah||n===Rh||n===Ch||n===Ph||n===Ih||n===Dh||n===Lh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===yh)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Mh)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Sh)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===bh)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Th)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Eh)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===wh)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ah)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Rh)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ch)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ph)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ih)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Dh)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Lh)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Nh||n===Uh||n===Oh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Nh)return a===Re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Uh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Oh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fh||n===Bh||n===rl||n===zh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Fh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Bh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===rl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===zh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Cr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var fb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,db=`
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

}`,od=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ao(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new di({vertexShader:fb,fragmentShader:db,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ue(new qn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ld=class extends $i{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,f=null,u=null,g=null,p=typeof XRWebGLBinding<"u",m=new od,x={},y=e.getContextAttributes(),S=null,v=null,T=[],w=[],_=new Dt,M=null,I=null,R=new In;R.viewport=new Xe;let N=new In;N.viewport=new Xe;let U=[R,N],X=new Kc,D=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let Mt=T[j];return Mt===void 0&&(Mt=new _a,T[j]=Mt),Mt.getTargetRaySpace()},this.getControllerGrip=function(j){let Mt=T[j];return Mt===void 0&&(Mt=new _a,T[j]=Mt),Mt.getGripSpace()},this.getHand=function(j){let Mt=T[j];return Mt===void 0&&(Mt=new _a,T[j]=Mt),Mt.getHandSpace()};function H(j){let Mt=w.indexOf(j.inputSource);if(Mt===-1)return;let Lt=T[Mt];Lt!==void 0&&(Lt.update(j.inputSource,j.frame,c||a),Lt.dispatchEvent({type:j.type,data:j.inputSource}))}function z(){i.removeEventListener("select",H),i.removeEventListener("selectstart",H),i.removeEventListener("selectend",H),i.removeEventListener("squeeze",H),i.removeEventListener("squeezestart",H),i.removeEventListener("squeezeend",H),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",ot);for(let j=0;j<T.length;j++){let Mt=w[j];Mt!==null&&(w[j]=null,T[j].disconnect(Mt))}D=null,V=null,m.reset();for(let j in x)delete x[j];if(t.setRenderTarget(S),u=null,f=null,d=null,i=null,v=null,Gt.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(_.width,_.height,!1),I!==null){let j=I.camera;j.fov=I.fov,j.zoom=I.zoom,j.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&re("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&re("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d===null&&p&&(d=new XRWebGLBinding(i,e)),d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(j){if(i=j,i!==null){if(S=t.getRenderTarget(),i.addEventListener("select",H),i.addEventListener("selectstart",H),i.addEventListener("selectend",H),i.addEventListener("squeeze",H),i.addEventListener("squeezestart",H),i.addEventListener("squeezeend",H),i.addEventListener("end",z),i.addEventListener("inputsourceschange",ot),y.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(_),p&&"createProjectionLayer"in XRWebGLBinding.prototype){let Lt=null,Ot=null,gt=null;y.depth&&(gt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Lt=y.stencil?Ts:vs,Ot=y.stencil?Cr:ki);let Ht={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(Ht),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new Xn(f.textureWidth,f.textureHeight,{format:Gi,type:ni,depthTexture:new Ms(f.textureWidth,f.textureHeight,Ot,void 0,void 0,void 0,void 0,void 0,void 0,Lt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Lt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(i,e,Lt),i.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),v=new Xn(u.framebufferWidth,u.framebufferHeight,{format:Gi,type:ni,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Gt.setContext(i),Gt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ot(j){for(let Mt=0;Mt<j.removed.length;Mt++){let Lt=j.removed[Mt],Ot=w.indexOf(Lt);Ot>=0&&(w[Ot]=null,T[Ot].disconnect(Lt))}for(let Mt=0;Mt<j.added.length;Mt++){let Lt=j.added[Mt],Ot=w.indexOf(Lt);if(Ot===-1){for(let Ht=0;Ht<T.length;Ht++)if(Ht>=w.length){w.push(Lt),Ot=Ht;break}else if(w[Ht]===null){w[Ht]=Lt,Ot=Ht;break}if(Ot===-1)break}let gt=T[Ot];gt&&gt.connect(Lt)}}function J(j,Mt){Mt===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(Mt.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(i===null)return;let Mt=j.near,Lt=j.far;m.texture!==null&&(m.depthNear>0&&(Mt=m.depthNear),m.depthFar>0&&(Lt=m.depthFar)),X.near=N.near=R.near=Mt,X.far=N.far=R.far=Lt,(D!==X.near||V!==X.far)&&(i.updateRenderState({depthNear:X.near,depthFar:X.far}),D=X.near,V=X.far),X.layers.mask=j.layers.mask|6,R.layers.mask=X.layers.mask&-5,N.layers.mask=X.layers.mask&-3;let Ot=j.parent,gt=X.cameras;J(X,Ot);for(let Ht=0;Ht<gt.length;Ht++)J(gt[Ht],Ot);X.projectionMatrix.copy(R.projectionMatrix),X.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&j.isPerspectiveCamera&&(I={camera:j,fov:j.fov,zoom:j.zoom}),P(j,X,Ot)};function P(j,Mt,Lt){Lt===null?j.matrix.copy(Mt.matrixWorld):(j.matrix.copy(Lt.matrixWorld),j.matrix.invert(),j.matrix.multiply(Mt.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(Mt.projectionMatrix),j.projectionMatrixInverse.copy(Mt.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Cc*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(j){l=j,f!==null&&(f.fixedFoveation=j),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(X)},this.getCameraTexture=function(j){return x[j]};let Q=null;function Nt(j,Mt){if(h=Mt.getViewerPose(c||a),g=Mt,h!==null){let Lt=h.views;u!==null&&(t.setRenderTargetFramebuffer(v,u.framebuffer),t.setRenderTarget(v));let Ot=!1;Lt.length!==X.cameras.length&&(X.cameras.length=0,Ot=!0);for(let Vt=0;Vt<Lt.length;Vt++){let $t=Lt[Vt],Bt=null;if(u!==null)Bt=u.getViewport($t);else{let mt=d.getViewSubImage(f,$t);Bt=mt.viewport,Vt===0&&(t.setRenderTargetTextures(v,mt.colorTexture,mt.depthStencilTexture),t.setRenderTarget(v))}let st=U[Vt];st===void 0&&(st=new In,st.layers.enable(Vt),st.viewport=new Xe,U[Vt]=st),st.matrix.fromArray($t.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray($t.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(Bt.x,Bt.y,Bt.width,Bt.height),Vt===0&&(X.matrix.copy(st.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),Ot===!0&&X.cameras.push(st)}let gt=i.enabledFeatures;if(gt&&gt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&p){d=n.getBinding();let Vt=d.getDepthInformation(Lt[0]);Vt&&Vt.isValid&&Vt.texture&&m.init(Vt,i.renderState)}if(gt&&gt.includes("camera-access")&&p){t.state.unbindTexture(),d=n.getBinding();for(let Vt=0;Vt<Lt.length;Vt++){let $t=Lt[Vt].camera;if($t){let Bt=x[$t];Bt||(Bt=new Ao,x[$t]=Bt);let st=d.getCameraImage($t);Bt.sourceTexture=st}}}}for(let Lt=0;Lt<T.length;Lt++){let Ot=w[Lt],gt=T[Lt];Ot!==null&&gt!==void 0&&gt.update(Ot,Mt,c||a)}Q&&Q(j,Mt),Mt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Mt}),g=null}let Gt=new mg;Gt.setAnimationLoop(Nt),this.setAnimationLoop=function(j){Q=j},this.dispose=function(){}}},pb=new Pe,Eg=new ce;Eg.set(-1,0,0,0,1,0,0,0,1);function mb(s,t){function e(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function n(m,x){x.color.getRGB(m.fogColor.value,Wf(s)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function i(m,x,y,S,v){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(m,x):x.isMeshLambertMaterial?(r(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(m,x),d(m,x)):x.isMeshPhongMaterial?(r(m,x),h(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(m,x),f(m,x),x.isMeshPhysicalMaterial&&u(m,x,v)):x.isMeshMatcapMaterial?(r(m,x),g(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),p(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(a(m,x),x.isLineDashedMaterial&&o(m,x)):x.isPointsMaterial?l(m,x,y,S):x.isSpriteMaterial?c(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,e(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===Tn&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,e(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===Tn&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,e(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,e(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let y=t.get(x),S=y.envMap,v=y.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(pb.makeRotationFromEuler(v)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Eg),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,m.aoMapTransform))}function a(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform))}function o(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function l(m,x,y,S){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*y,m.scale.value=S*.5,x.map&&(m.map.value=x.map,e(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function c(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function h(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function d(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function f(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function u(m,x,y){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Tn&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,x){x.matcap&&(m.matcap.value=x.matcap)}function p(m,x){let y=t.get(x).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function gb(s,t,e,n){let i={},r={};function a(y,S){let v=S.program;n.uniformBlockBinding(y,v,i[y.id])}function o(y,S){let v=i[y.id];v===void 0&&(g(y),v=l(y),i[y.id]=v,y.addEventListener("dispose",m));let T=S.program;n.updateUBOMapping(y,T);let w=t.render.frame;r[y.id]!==w&&(c(y),r[y.id]=w)}function l(y){let S=s.createBuffer(),v=y.__size,T=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,S),s.bufferData(s.UNIFORM_BUFFER,v,T),s.bindBuffer(s.UNIFORM_BUFFER,null),S}function c(y){let S=i[y.id],v=y.uniforms,T=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let w=0,_=v.length;w<_;w++){let M=v[w];if(Array.isArray(M))for(let I=0,R=M.length;I<R;I++)h(M[I],w,I,T);else h(M,w,0,T)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(y,S,v,T){if(f(y,S,v,T)===!0){let w=y.__offset,_=y.value;if(Array.isArray(_)){let M=0;for(let I=0;I<_.length;I++){let R=_[I],N=p(R,!0);d(R,y.__data,M),M+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,w,y.__data)}}function d(y,S,v){typeof y=="number"||typeof y=="boolean"?S[v]=y:y.isMatrix3?(S[v]=y.elements[0],S[v+1]=y.elements[1],S[v+2]=y.elements[2],S[v+3]=0,S[v+4]=y.elements[3],S[v+5]=y.elements[4],S[v+6]=y.elements[5],S[v+7]=0,S[v+8]=y.elements[6],S[v+9]=y.elements[7],S[v+10]=y.elements[8],S[v+11]=0):ArrayBuffer.isView(y)?S.set(y.subarray(0,S.length-v),v):y.toArray(S,v)}function f(y,S,v,T){let w=y.value,_=S+"_"+v;if(Array.isArray(w)){T[_]===void 0&&(T[_]=[]);let M=T[_],I=!1;for(let R=0;R<w.length;R++)u(w[R],M,R)===!0&&(I=!0);return I}return u(w,T,_)}function u(y,S,v){if(S[v]===void 0)return typeof y=="number"||typeof y=="boolean"?S[v]=y:ArrayBuffer.isView(y)?S[v]=y.slice():S[v]=y.clone(),!0;{let T=S[v];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return S[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(T.equals(y)===!1)return T.copy(y),!0}}return!1}function g(y){let S=y.uniforms,v=0,T=16;for(let _=0,M=S.length;_<M;_++){let I=Array.isArray(S[_])?S[_]:[S[_]];for(let R=0,N=I.length;R<N;R++){let U=I[R],X=Array.isArray(U.value)?U.value:[U.value],D=Array.isArray(S[_])||Array.isArray(U.value),V=v;for(let z=0,ot=X.length;z<ot;z++){let J=X[z],P=p(J,D),Q=v%T,Nt=Q%P.boundary,Gt=Q+Nt;v+=Nt,Gt!==0&&T-Gt<P.storage&&(v+=T-Gt),z===0&&(V=v),v+=P.storage}let H=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new H((v-V)/Float32Array.BYTES_PER_ELEMENT),U.__offset=V}}let w=v%T;return w>0&&(v+=T-w),y.__size=v,y.__cache={},this}function p(y,S){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?re("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):re("WebGLRenderer: Unsupported uniform value type.",y),S===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(y){let S=y.target;S.removeEventListener("dispose",m),s.deleteBuffer(i[S.id]),delete i[S.id],delete r[S.id]}function x(){for(let y in i)s.deleteBuffer(i[y]);i={},r={}}return{bind:a,update:o,dispose:x}}var _b=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ns=null;function xb(){return ns===null&&(ns=new So(_b,16,16,Ks,gi),ns.name="DFG_LUT",ns.minFilter=Vn,ns.magFilter=Vn,ns.wrapS=Ji,ns.wrapT=Ji,ns.generateMipmaps=!1,ns.needsUpdate=!0),ns}var Hh=class{constructor(t={}){let{canvas:e=Om(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:u=ni}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let p=u,m=new Set([ch,lh,oh]),x=new Set([ni,ki,Aa,Cr,sh,rh]),y=new Uint32Array(4),S=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},T=null,w=null,_=[],M=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=es,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,U=null,X=null,D=null,V=null;this._outputColorSpace=Hn;let H=0,z=0,ot=null,J=-1,P=null,Q=new Xe,Nt=new Xe,Gt=null,j=new ie(0),Mt=0,Lt=e.width,Ot=e.height,gt=1,Ht=null,fe=null,Vt=new Xe(0,0,Lt,Ot),$t=new Xe(0,0,Lt,Ot),Bt=!1,st=new Ws,mt=new Lc,vt=!1,B=!1,Tt=new Pe,jt=new k,Xt=new Xe,Kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},te=!1;function Qt(){return ot===null?gt:1}let F=n;function he(E,O){return e.getContext(E,O)}let se,ee,bt,_e,Yt,ne,C,b,Y,pt,ht,wt,Rt,$,at,St,L,rt,et,Ct,xt,Pt,_t;try{let E={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",ct,!1),e.addEventListener("webglcontextrestored",It,!1),e.addEventListener("webglcontextcreationerror",lt,!1),F===null){let O="webgl2";if(F=he(O,E),F===null)throw he(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Et()}catch(E){throw e.removeEventListener("webglcontextlost",ct,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",lt,!1),ae("WebGLRenderer: "+E.message),E}function Et(){se=new CM(F),se.init(),xt=new ub(F,se),ee=new xM(F,se,t,xt),bt=new cb(F,se),ee.reversedDepthBuffer&&f&&bt.buffers.depth.setReversed(!0),X=F.createFramebuffer(),D=F.createFramebuffer(),V=F.createFramebuffer(),_e=new DM(F),Yt=new JS,ne=new hb(F,se,bt,Yt,ee,xt,_e),C=new RM(R),b=new Nx(F),Pt=new gM(F,b),Y=new PM(F,b,_e,Pt),pt=new NM(F,Y,b,Pt,_e),rt=new LM(F,ee,ne),at=new vM(Yt),ht=new ZS(R,C,se,ee,Pt,at),wt=new mb(R,Yt),Rt=new KS,$=new ib(se),L=new mM(R,C,bt,pt,g,l),St=new lb(R,pt,ee),_t=new gb(F,_e,ee,bt),et=new _M(F,se,_e),Ct=new IM(F,se,_e),_e.programs=ht.programs,R.capabilities=ee,R.extensions=se,R.properties=Yt,R.renderLists=Rt,R.shadowMap=St,R.state=bt,R.info=_e}p!==ni&&(I=new OM(p,e.width,e.height,o,i,r));let ut=new ld(R,F);this.xr=ut,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let E=se.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=se.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return gt},this.setPixelRatio=function(E){E!==void 0&&(gt=E,this.setSize(Lt,Ot,!1))},this.getSize=function(E){return E.set(Lt,Ot)},this.setSize=function(E,O,tt=!0){if(ut.isPresenting){re("WebGLRenderer: Can't change size while VR device is presenting.");return}Lt=E,Ot=O,e.width=Math.floor(E*gt),e.height=Math.floor(O*gt),tt===!0&&(e.style.width=E+"px",e.style.height=O+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,E,O)},this.getDrawingBufferSize=function(E){return E.set(Lt*gt,Ot*gt).floor()},this.setDrawingBufferSize=function(E,O,tt){Lt=E,Ot=O,gt=tt,e.width=Math.floor(E*tt),e.height=Math.floor(O*tt),this.setViewport(0,0,E,O)},this.setEffects=function(E){if(p===ni){ae("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let O=0;O<E.length;O++)if(E[O].isOutputPass===!0){re("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(Q)},this.getViewport=function(E){return E.copy(Vt)},this.setViewport=function(E,O,tt,q){E.isVector4?Vt.set(E.x,E.y,E.z,E.w):Vt.set(E,O,tt,q),bt.viewport(Q.copy(Vt).multiplyScalar(Qt()).round())},this.getScissor=function(E){return E.copy($t)},this.setScissor=function(E,O,tt,q){E.isVector4?$t.set(E.x,E.y,E.z,E.w):$t.set(E,O,tt,q),bt.scissor(Nt.copy($t).multiplyScalar(Qt()).round())},this.getScissorTest=function(){return Bt},this.setScissorTest=function(E){bt.setScissorTest(Bt=E)},this.setOpaqueSort=function(E){Ht=E},this.setTransparentSort=function(E){fe=E},this.getClearColor=function(E){return E.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(E=!0,O=!0,tt=!0){let q=0;if(E){let K=!1;if(ot!==null){let Ut=ot.texture.format;K=m.has(Ut)}if(K){let Ut=ot.texture.type,Zt=x.has(Ut),At=L.getClearColor(),zt=L.getClearAlpha(),Wt=At.r,le=At.g,xe=At.b;Zt?(y[0]=Wt,y[1]=le,y[2]=xe,y[3]=zt,F.clearBufferuiv(F.COLOR,0,y)):(S[0]=Wt,S[1]=le,S[2]=xe,S[3]=zt,F.clearBufferiv(F.COLOR,0,S))}else q|=F.COLOR_BUFFER_BIT}O&&(q|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),tt&&(q|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&F.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),U=E},this.dispose=function(){e.removeEventListener("webglcontextlost",ct,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",lt,!1),L.dispose(),Rt.dispose(),$.dispose(),ne.dispose(),Yt.dispose(),C.dispose(),pt.dispose(),Y.dispose(),Pt.dispose(),_t.dispose(),ht.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",Ie),ut.removeEventListener("sessionend",we),rn.stop()};function ct(E){E.preventDefault(),Gf("WebGLRenderer: Context Lost."),N=!0}function It(){Gf("WebGLRenderer: Context Restored."),N=!1;let E=_e.autoReset,O=St.enabled,tt=St.autoUpdate,q=St.needsUpdate,K=St.type;Et(),_e.autoReset=E,St.enabled=O,St.autoUpdate=tt,St.needsUpdate=q,St.type=K}function lt(E){ae("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ft(E){let O=E.target;O.removeEventListener("dispose",Ft),de(O)}function de(E){oe(E),Yt.remove(E)}function oe(E){let O=Yt.get(E).programs;O!==void 0&&(O.forEach(function(tt){ht.releaseProgram(tt)}),E.isShaderMaterial&&ht.releaseShaderCache(E))}this.renderBufferDirect=function(E,O,tt,q,K,Ut){O===null&&(O=Kt);let Zt=K.isMesh&&K.matrixWorld.determinantAffine()<0,At=mn(E,O,tt,q,K);bt.setMaterial(q,Zt);let zt=tt.index,Wt=1;if(q.wireframe===!0){if(zt=Y.getWireframeAttribute(tt),zt===void 0)return;Wt=2}let le=tt.drawRange,xe=tt.attributes.position,A=le.start*Wt,G=(le.start+le.count)*Wt;Ut!==null&&(A=Math.max(A,Ut.start*Wt),G=Math.min(G,(Ut.start+Ut.count)*Wt)),zt!==null?(A=Math.max(A,0),G=Math.min(G,zt.count)):xe!=null&&(A=Math.max(A,0),G=Math.min(G,xe.count));let W=G-A;if(W<0||W===1/0)return;Pt.setup(K,q,At,tt,zt);let nt,it=et;if(zt!==null&&(nt=b.get(zt),it=Ct,it.setIndex(nt)),K.isMesh)q.wireframe===!0?(bt.setLineWidth(q.wireframeLinewidth*Qt()),it.setMode(F.LINES)):it.setMode(F.TRIANGLES);else if(K.isLine){let dt=q.linewidth;dt===void 0&&(dt=1),bt.setLineWidth(dt*Qt()),K.isLineSegments?it.setMode(F.LINES):K.isLineLoop?it.setMode(F.LINE_LOOP):it.setMode(F.LINE_STRIP)}else K.isPoints?it.setMode(F.POINTS):K.isSprite&&it.setMode(F.TRIANGLES);if(K.isBatchedMesh)if(se.get("WEBGL_multi_draw"))it.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let dt=K._multiDrawStarts,Z=K._multiDrawCounts,ft=K._multiDrawCount,yt=zt?b.get(zt).bytesPerElement:1,qt=Yt.get(q).currentProgram.getUniforms();for(let Me=0;Me<ft;Me++)qt.setValue(F,"_gl_DrawID",Me),it.render(dt[Me]/yt,Z[Me])}else if(K.isInstancedMesh)it.renderInstances(A,W,K.count);else if(tt.isInstancedBufferGeometry){let dt=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,Z=Math.min(tt.instanceCount,dt);it.renderInstances(A,W,Z)}else it.render(A,W)};function Ue(E,O,tt,q){U!==null&&E.isNodeMaterial&&U.setObject(q,E),vt===!0&&at.setState(E,tt,!1),E.transparent===!0&&E.side===mi&&E.forceSinglePass===!1?(E.side=Tn,E.needsUpdate=!0,Rn(E,O,q),E.side=$s,E.needsUpdate=!0,Rn(E,O,q),E.side=mi):Rn(E,O,q)}this.compile=function(E,O,tt=null){tt===null&&(tt=E),U!==null&&U.renderStart(E,O,tt),w=$.get(tt),w.init(O),M.push(w),tt.traverseVisible(function(K){K.isLight&&K.layers.test(O.layers)&&(w.pushLight(K),K.castShadow&&w.pushShadow(K))}),E!==tt&&E.traverseVisible(function(K){K.isLight&&K.layers.test(O.layers)&&(w.pushLight(K),K.castShadow&&w.pushShadow(K))}),w.setupLights(),U!==null&&U.updateLights(w.state.lightsArray),B=this.localClippingEnabled,vt=at.init(this.clippingPlanes,B),vt===!0&&at.setGlobalState(this.clippingPlanes,O),U!==null&&St.render(w.state.shadowsArray,tt,O);let q=new Set;return E.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Ut=K.material;if(Ut)if(Array.isArray(Ut))for(let Zt=0;Zt<Ut.length;Zt++){let At=Ut[Zt];Ue(At,tt,O,K),q.add(At)}else Ue(Ut,tt,O,K),q.add(Ut)}),w=M.pop(),U!==null&&U.renderEnd(),q},this.compileAsync=function(E,O,tt=null){let q=this.compile(E,O,tt);return new Promise(K=>{function Ut(){if(q.forEach(function(Zt){let zt=Yt.get(Zt).currentProgram;(zt===void 0||zt.isReady())&&q.delete(Zt)}),q.size===0){K(E);return}setTimeout(Ut,10)}se.get("KHR_parallel_shader_compile")!==null?Ut():setTimeout(Ut,10)})};let Ye=null;function Be(E){Ye&&Ye(E)}function Ie(){rn.stop()}function we(){rn.start()}let rn=new mg;rn.setAnimationLoop(Be),typeof self<"u"&&rn.setContext(self),this.setAnimationLoop=function(E){Ye=E,ut.setAnimationLoop(E),E===null?rn.stop():rn.start()},ut.addEventListener("sessionstart",Ie),ut.addEventListener("sessionend",we),this.render=function(E,O){if(O!==void 0&&O.isCamera!==!0){ae("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;U!==null&&U.renderStart(E,O);let tt=ut.enabled===!0&&ut.isPresenting===!0,q=I!==null&&(ot===null||tt)&&I.begin(R,ot);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(O),O=ut.getCamera()),E.isScene===!0&&E.onBeforeRender(R,E,O,ot),w=$.get(E,M.length),w.init(O),w.state.textureUnits=ne.getTextureUnits(),M.push(w),Tt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?mt.setFromArrayCamera(O):st.setFromProjectionMatrix(Tt,Ei,O.reversedDepth),B=this.localClippingEnabled,vt=at.init(this.clippingPlanes,B),T=Rt.get(E,_.length),T.init(),_.push(T),this.info.render.frame++,ut.enabled===!0&&ut.isPresenting===!0){let Zt=R.xr.getDepthSensingMesh();Zt!==null&&Le(Zt,O,-1/0,R.sortObjects)}Le(E,O,0,R.sortObjects),T.finish(),U!==null&&U.updateLights(w.state.lightsArray),R.sortObjects===!0&&T.sort(Ht,fe),te=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,te&&L.addToRenderList(T,E),this.info.autoReset===!0&&this.info.reset(),vt===!0&&at.beginShadows();let K=w.state.shadowsArray;if(St.render(K,E,O),vt===!0&&at.endShadows(),(q&&I.hasRenderPass())===!1){let Zt=T.opaque,At=T.transmissive;if(w.setupLights(),O.isArrayCamera){let zt=O.cameras;if(At.length>0)for(let Wt=0,le=zt.length;Wt<le;Wt++){let xe=zt[Wt];Sn(Zt,At,E,xe)}te&&L.render(E);for(let Wt=0,le=zt.length;Wt<le;Wt++){let xe=zt[Wt];hn(T,E,xe,xe.viewport)}}else At.length>0&&Sn(Zt,At,E,O),te&&L.render(E),hn(T,E,O)}ot!==null&&z===0&&(ne.updateMultisampleRenderTarget(ot),ne.updateRenderTargetMipmap(ot)),q&&I.end(R),E.isScene===!0&&E.onAfterRender(R,E,O),Pt.resetDefaultState(),J=-1,P=null,M.pop(),M.length>0?(w=M[M.length-1],ne.setTextureUnits(w.state.textureUnits),vt===!0&&at.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?T=_[_.length-1]:T=null,U!==null&&U.renderEnd()};function Le(E,O,tt,q){if(E.visible===!1)return;if(E.layers.test(O.layers)){if(E.isGroup)tt=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(O);else if(E.isLight)w.pushLight(E),E.castShadow&&w.pushShadow(E);else if(E.isSprite){let Zt=O.isArrayCamera?mt:st;if(!E.frustumCulled||E.intersectsFrustum(Zt)){q&&Xt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Tt);let At=pt.update(E),zt=E.material;zt.visible&&T.push(E,At,zt,tt,Xt.z,null,O)}}else if(E.isMesh||E.isLine||E.isPoints){let Zt=O.isArrayCamera?mt:st;if(!E.frustumCulled||E.intersectsFrustum(Zt)){let At=pt.update(E),zt=E.material;if(q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Xt.copy(E.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),Xt.copy(At.boundingSphere.center)),Xt.applyMatrix4(E.matrixWorld).applyMatrix4(Tt)),Array.isArray(zt)){let Wt=At.groups;for(let le=0,xe=Wt.length;le<xe;le++){let A=Wt[le],G=zt[A.materialIndex];G&&G.visible&&T.push(E,At,G,tt,Xt.z,A,O)}}else zt.visible&&T.push(E,At,zt,tt,Xt.z,null,O)}}}let Ut=E.children;for(let Zt=0,At=Ut.length;Zt<At;Zt++)Le(Ut[Zt],O,tt,q)}function hn(E,O,tt,q){let{opaque:K,transmissive:Ut,transparent:Zt}=E;w.setupLightsView(tt),vt===!0&&at.setGlobalState(R.clippingPlanes,tt),q&&bt.viewport(Q.copy(q)),K.length>0&&Ge(K,O,tt),Ut.length>0&&Ge(Ut,O,tt),Zt.length>0&&Ge(Zt,O,tt),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function Sn(E,O,tt,q){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[q.id]===void 0){let A=se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[q.id]=new Xn(1,1,{generateMipmaps:!0,type:A?gi:ni,minFilter:bs,samples:Math.max(4,ee.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Se.workingColorSpace})}let Ut=w.state.transmissionRenderTarget[q.id],Zt=q.viewport||Q;Ut.setSize(Zt.z*R.transmissionResolutionScale,Zt.w*R.transmissionResolutionScale);let At=R.getRenderTarget(),zt=R.getActiveCubeFace(),Wt=R.getActiveMipmapLevel();R.setRenderTarget(Ut),R.getClearColor(j),Mt=R.getClearAlpha(),Mt<1&&R.setClearColor(16777215,.5),R.clear(),te&&L.render(tt);let le=R.toneMapping;R.toneMapping=es;let xe=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),w.setupLightsView(q),vt===!0&&at.setGlobalState(R.clippingPlanes,q),Ge(E,tt,q),ne.updateMultisampleRenderTarget(Ut),ne.updateRenderTargetMipmap(Ut),se.has("WEBGL_multisampled_render_to_texture")===!1){let A=!1;for(let G=0,W=O.length;G<W;G++){let nt=O[G],{object:it,geometry:dt,material:Z,group:ft}=nt;if(Z.side===mi&&it.layers.test(q.layers)){let yt=Z.side;Z.side=Tn,Z.needsUpdate=!0,Ze(it,tt,q,dt,Z,ft),Z.side=yt,Z.needsUpdate=!0,A=!0}}A===!0&&(ne.updateMultisampleRenderTarget(Ut),ne.updateRenderTargetMipmap(Ut))}R.setRenderTarget(At,zt,Wt),R.setClearColor(j,Mt),xe!==void 0&&(q.viewport=xe),R.toneMapping=le}function Ge(E,O,tt){let q=O.isScene===!0?O.overrideMaterial:null;for(let K=0,Ut=E.length;K<Ut;K++){let Zt=E[K],{object:At,geometry:zt,group:Wt}=Zt,le=Zt.material;le.allowOverride===!0&&q!==null&&(le=q),At.layers.test(tt.layers)&&Ze(At,O,tt,zt,le,Wt)}}function Ze(E,O,tt,q,K,Ut){U!==null&&K.isNodeMaterial&&U.setObject(E,K),E.onBeforeRender(R,O,tt,q,K,Ut),E.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),K.onBeforeRender(R,O,tt,q,E,Ut),K.transparent===!0&&K.side===mi&&K.forceSinglePass===!1?(K.side=Tn,K.needsUpdate=!0,R.renderBufferDirect(tt,O,q,K,E,Ut),K.side=$s,K.needsUpdate=!0,R.renderBufferDirect(tt,O,q,K,E,Ut),K.side=mi):R.renderBufferDirect(tt,O,q,K,E,Ut),E.onAfterRender(R,O,tt,q,K,Ut)}function tn(E){let O=0;for(let tt of E)tt.texture!==null&&O++;return O}function Rn(E,O,tt){O.isScene!==!0&&(O=Kt);let q=Yt.get(E),K=w.state.lights,Ut=w.state.shadowsArray,Zt=K.state.version,At=ht.getParameters(E,K.state,Ut,O,tt,w.state.lightProbeGridArray),zt=ht.getProgramCacheKey(At),Wt=q.programs;q.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?O.environment:null,q.fog=O.fog;let le=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;q.envMap=C.get(E.envMap||q.environment,le),q.envMapRotation=q.environment!==null&&E.envMap===null?O.environmentRotation:E.envMapRotation,Wt===void 0&&(E.addEventListener("dispose",Ft),Wt=new Map,q.programs=Wt,q.programVariants=new Map);let xe=Wt.get(zt);if(xe!==void 0){if(q.currentProgram===xe&&q.lightsStateVersion===Zt)return ze(E,At),xe}else At.uniforms=ht.getUniforms(E),U!==null&&E.isNodeMaterial&&U.build(E,tt,At),E.onBeforeCompile(At,R),xe=ht.acquireProgram(At,zt),Wt.set(zt,xe),q.uniforms=At.uniforms;let A=q.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(A.clippingPlanes=at.uniform),ze(E,At),q.needsLights=Os(E),q.lightsStateVersion=Zt,q.needsLights&&(A.ambientLightColor.value=K.state.ambient,A.lightProbe.value=K.state.probe,A.sunLights.value=K.state.sun,A.sunLightShadows.value=K.state.sunShadow,A.directionalLights.value=K.state.directional,A.directionalLightShadows.value=K.state.directionalShadow,A.spotLights.value=K.state.spot,A.spotLightShadows.value=K.state.spotShadow,A.rectAreaLights.value=K.state.rectArea,A.ltc_1.value=K.state.rectAreaLTC1,A.ltc_2.value=K.state.rectAreaLTC2,A.pointLights.value=K.state.point,A.pointLightShadows.value=K.state.pointShadow,A.hemisphereLights.value=K.state.hemi,A.sunShadowMatrix.value=K.state.sunShadowMatrix,A.sunShadowCascade.value=K.state.sunShadowCascade,A.directionalShadowMatrix.value=K.state.directionalShadowMatrix,A.spotLightMatrix.value=K.state.spotLightMatrix,A.spotLightMap.value=K.state.spotLightMap,A.pointShadowMatrix.value=K.state.pointShadowMatrix),q.numLightProbeGrids=tn(w.state.lightProbeGridArray),q.currentProgram=xe,q.uniformsList=null,xe}function us(E,O,tt,q,K){let Ut=Yt.get(E),Zt=Ut.currentProgram.id+","+q+","+K,At=Ut.programVariants.get(Zt);return At===void 0?(At=Rn(E,O,tt),Ut.programVariants.set(Zt,At)):(Ut.currentProgram=At,Ut.uniformsList=null,Ut.outputColorSpace=q,Ut.toneMapping=K),At}function Ae(E){if(E.uniformsList===null){let O=E.currentProgram.getUniforms();E.uniformsList=Pa.seqWithValue(O.seq,E.uniforms)}return E.uniformsList}function ze(E,O){let tt=Yt.get(E);tt.outputColorSpace=O.outputColorSpace,tt.batching=O.batching,tt.batchingColor=O.batchingColor,tt.instancing=O.instancing,tt.instancingColor=O.instancingColor,tt.instancingMorph=O.instancingMorph,tt.skinning=O.skinning,tt.morphTargets=O.morphTargets,tt.morphNormals=O.morphNormals,tt.morphColors=O.morphColors,tt.morphTargetsCount=O.morphTargetsCount,tt.numClippingPlanes=O.numClippingPlanes,tt.numIntersection=O.numClipIntersection,tt.vertexAlphas=O.vertexAlphas,tt.vertexTangents=O.vertexTangents,tt.toneMapping=O.toneMapping}function mn(E,O,tt,q,K){O.isScene!==!0&&(O=Kt),ne.resetTextureUnits();let Ut=O.fog,Zt=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?O.environment:null,At=ot===null?R.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:Se.workingColorSpace,zt=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Wt=C.get(q.envMap||Zt,zt),le=q.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,xe=!!tt.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),A=!!tt.morphAttributes.position,G=!!tt.morphAttributes.normal,W=!!tt.morphAttributes.color,nt=es;q.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(nt=R.toneMapping);let it=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,dt=it!==void 0?it.length:0,Z=Yt.get(q),ft=w.state.lights;if(vt===!0&&(B===!0||E!==P)){let Je=E===P&&q.id===J;at.setState(q,E,Je)}let yt=!1,qt=!1;q.version===Z.__version?Z.needsLights&&Z.lightsStateVersion!==ft.state.version||K.isBatchedMesh&&Z.batching===!1||!K.isBatchedMesh&&Z.batching===!0||K.isBatchedMesh&&Z.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Z.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Z.instancing===!1||!K.isInstancedMesh&&Z.instancing===!0||K.isSkinnedMesh&&Z.skinning===!1||!K.isSkinnedMesh&&Z.skinning===!0||K.isInstancedMesh&&Z.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Z.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Z.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Z.instancingMorph===!1&&K.morphTexture!==null||Z.envMap!==Wt||q.fog===!0&&Z.fog!==Ut||Z.numClippingPlanes!==void 0&&(Z.numClippingPlanes!==at.numPlanes||Z.numIntersection!==at.numIntersection)||Z.vertexAlphas!==le||Z.vertexTangents!==xe||Z.morphTargets!==A||Z.morphNormals!==G||Z.morphColors!==W||Z.morphTargetsCount!==dt||Z.numLightProbeGrids!==tn(w.state.lightProbeGridArray)?yt=!0:(Z.outputColorSpace!==At||Z.toneMapping!==nt)&&(qt=!0):(yt=!0,Z.__version=q.version);let Me=Z.currentProgram;(yt===!0||qt===!0)&&(Me=qt===!0?us(q,O,K,At,nt):Rn(q,O,K),U&&q.isNodeMaterial&&U.onUpdateProgram(q,Me,Z));let Oe=!1,We=!1,Yi=!1,Te=Me.getUniforms(),bn=Z.uniforms;if(bt.useProgram(Me.program)&&(Oe=!0,We=!0,Yi=!0),q.id!==J&&(J=q.id,We=!0),Oe||P!==E){bt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Te.setValue(F,"projectionMatrix",E.projectionMatrix),Te.setValue(F,"viewMatrix",E.matrixWorldInverse);let gn=Te.map.cameraPosition;gn!==void 0&&gn.setValue(F,jt.setFromMatrixPosition(E.matrixWorld)),ee.logarithmicDepthBuffer&&Te.setValue(F,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Te.setValue(F,"isOrthographic",E.isOrthographicCamera===!0),P!==E&&(P=E,We=!0,Yi=!0)}if(Z.needsLights&&(ft.state.sunShadowMap.length>0&&Te.setValue(F,"sunShadowMap",ft.state.sunShadowMap,ne),ft.state.directionalShadowMap.length>0&&Te.setValue(F,"directionalShadowMap",ft.state.directionalShadowMap,ne),ft.state.spotShadowMap.length>0&&Te.setValue(F,"spotShadowMap",ft.state.spotShadowMap,ne),ft.state.pointShadowMap.length>0&&Te.setValue(F,"pointShadowMap",ft.state.pointShadowMap,ne)),K.isSkinnedMesh){Te.setOptional(F,K,"bindMatrix"),Te.setOptional(F,K,"bindMatrixInverse");let Je=K.skeleton;Je&&(Je.boneTexture===null&&Je.computeBoneTexture(),Te.setValue(F,"boneTexture",Je.boneTexture,ne))}K.isBatchedMesh&&(Te.setOptional(F,K,"batchingTexture"),Te.setValue(F,"batchingTexture",K._matricesTexture,ne),Te.setOptional(F,K,"batchingIdTexture"),Te.setValue(F,"batchingIdTexture",K._indirectTexture,ne),Te.setOptional(F,K,"batchingColorTexture"),K._colorsTexture!==null&&Te.setValue(F,"batchingColorTexture",K._colorsTexture,ne));let Ni=tt.morphAttributes;if((Ni.position!==void 0||Ni.normal!==void 0||Ni.color!==void 0)&&rt.update(K,tt,Me),(We||Z.receiveShadow!==K.receiveShadow)&&(Z.receiveShadow=K.receiveShadow,Te.setValue(F,"receiveShadow",K.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&O.environment!==null&&(bn.envMapIntensity.value=O.environmentIntensity),bn.dfgLUT!==void 0&&(bn.dfgLUT.value=xb()),We){if(Te.setValue(F,"toneMappingExposure",R.toneMappingExposure),Z.needsLights&&qi(bn,Yi),Ut&&q.fog===!0&&wt.refreshFogUniforms(bn,Ut),wt.refreshMaterialUniforms(bn,q,gt,Ot,w.state.transmissionRenderTarget[E.id]),Z.needsLights&&Z.numLightProbeGrids>0){let Je=v,gn=0;for(let fs of w.state.lightProbeGridArray)fs.texture!==null&&(Je.textures[gn]=fs.texture,Je.min[gn]=fs.boundingBox.min,Je.max[gn]=fs.boundingBox.max,Je.resolution[gn]=fs.resolution,gn++);for(let fs in Je)Je[fs].length=gn;bn.probesSH.value=Je.textures,bn.probesMin.value=Je.min,bn.probesMax.value=Je.max,bn.probesResolution.value=Je.resolution}Pa.upload(F,Ae(Z),bn,ne)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Pa.upload(F,Ae(Z),bn,ne),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Te.setValue(F,"center",K.center),Te.setValue(F,"modelViewMatrix",K.modelViewMatrix),Te.setValue(F,"normalMatrix",K.normalMatrix),Te.setValue(F,"modelMatrix",K.matrixWorld),q.uniformsGroups!==void 0){let Je=q.uniformsGroups;for(let gn=0,fs=Je.length;gn<fs;gn++){let bp=Je[gn];_t.update(bp,Me),_t.bind(bp,Me)}}return Me}function qi(E,O){E.ambientLightColor.needsUpdate=O,E.lightProbe.needsUpdate=O,E.sunLights.needsUpdate=O,E.sunLightShadows.needsUpdate=O,E.directionalLights.needsUpdate=O,E.directionalLightShadows.needsUpdate=O,E.pointLights.needsUpdate=O,E.pointLightShadows.needsUpdate=O,E.spotLights.needsUpdate=O,E.spotLightShadows.needsUpdate=O,E.rectAreaLights.needsUpdate=O,E.hemisphereLights.needsUpdate=O}function Os(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return ot},this.setRenderTargetTextures=function(E,O,tt){let q=Yt.get(E);q.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Yt.get(E.texture).__webglTexture=O,Yt.get(E.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:tt,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,O){let tt=Yt.get(E);tt.__webglFramebuffer=O,tt.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(E,O=0,tt=0){ot=E,H=O,z=tt;let q=null,K=!1,Ut=!1;if(E){let At=Yt.get(E);if(At.__useDefaultFramebuffer!==void 0){bt.bindFramebuffer(F.FRAMEBUFFER,At.__webglFramebuffer),Q.copy(E.viewport),Nt.copy(E.scissor),Gt=E.scissorTest,bt.viewport(Q),bt.scissor(Nt),bt.setScissorTest(Gt),J=-1;return}else if(At.__webglFramebuffer===void 0)ne.setupRenderTarget(E);else if(At.__hasExternalTextures)ne.rebindTextures(E,Yt.get(E.texture).__webglTexture,Yt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let le=E.depthTexture;if(At.__boundDepthTexture!==le){if(le!==null&&Yt.has(le)&&(E.width!==le.image.width||E.height!==le.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ne.setupDepthRenderbuffer(E)}}let zt=E.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(Ut=!0);let Wt=Yt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Wt[O])?q=Wt[O][tt]:q=Wt[O],K=!0):E.samples>0&&ne.useMultisampledRTT(E)===!1?q=Yt.get(E).__webglMultisampledFramebuffer:Array.isArray(Wt)?q=Wt[tt]:q=Wt,Q.copy(E.viewport),Nt.copy(E.scissor),Gt=E.scissorTest}else Q.copy(Vt).multiplyScalar(gt).floor(),Nt.copy($t).multiplyScalar(gt).floor(),Gt=Bt;if(tt!==0&&(q=X),bt.bindFramebuffer(F.FRAMEBUFFER,q)&&bt.drawBuffers(E,q),bt.viewport(Q),bt.scissor(Nt),bt.setScissorTest(Gt),K){let At=Yt.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+O,At.__webglTexture,tt)}else if(Ut){let At=O;for(let zt=0;zt<E.textures.length;zt++){let Wt=Yt.get(E.textures[zt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+zt,Wt.__webglTexture,tt,At)}}else if(E!==null&&tt!==0){let At=Yt.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,At.__webglTexture,tt)}J=-1};function ci(E){let O=Yt.get(E);return(O.__readFormat!==E.format||O.__readType!==E.type)&&(O.__readFormat=E.format,O.__readType=E.type,O.__formatReadable=ee.textureFormatReadable(E.format),O.__typeReadable=ee.textureTypeReadable(E.type)),O}this.readRenderTargetPixels=function(E,O,tt,q,K,Ut,Zt,At=0){if(!(E&&E.isWebGLRenderTarget)){ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=Yt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Zt!==void 0&&(zt=zt[Zt],Array.isArray(zt)&&(zt=zt[0])),zt){bt.bindFramebuffer(F.FRAMEBUFFER,zt);try{let Wt=E.textures[At],le=Wt.format,xe=Wt.type;E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+At);let A=ci(Wt);if(A.__formatReadable===!1){ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(A.__typeReadable===!1){ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=E.width-q&&tt>=0&&tt<=E.height-K&&F.readPixels(O,tt,q,K,xt.convert(le),xt.convert(xe),Ut)}finally{let Wt=ot!==null?Yt.get(ot).__webglFramebuffer:null;bt.bindFramebuffer(F.FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(E,O,tt,q,K,Ut,Zt,At=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=Yt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Zt!==void 0&&(zt=zt[Zt],Array.isArray(zt)&&(zt=zt[0])),zt)if(O>=0&&O<=E.width-q&&tt>=0&&tt<=E.height-K){bt.bindFramebuffer(F.FRAMEBUFFER,zt);let Wt=E.textures[At],le=Wt.format,xe=Wt.type;E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+At);let A=ci(Wt);if(A.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(A.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let G=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,G),F.bufferData(F.PIXEL_PACK_BUFFER,Ut.byteLength,F.STREAM_READ),F.readPixels(O,tt,q,K,xt.convert(le),xt.convert(xe),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let W=ot!==null?Yt.get(ot).__webglFramebuffer:null;bt.bindFramebuffer(F.FRAMEBUFFER,W);let nt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Bm(F,nt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,G),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Ut),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(G),F.deleteSync(nt),Ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,O=null,tt=0){let q=Math.pow(2,-tt),K=Math.floor(E.image.width*q),Ut=Math.floor(E.image.height*q),Zt=O!==null?O.x:0,At=O!==null?O.y:0;ne.setTexture2D(E,0),F.copyTexSubImage2D(F.TEXTURE_2D,tt,0,0,Zt,At,K,Ut),bt.unbindTexture()},this.copyTextureToTexture=function(E,O,tt=null,q=null,K=0,Ut=0){let Zt,At,zt,Wt,le,xe,A,G,W,nt=E.isCompressedTexture?E.mipmaps[Ut]:E.image;if(tt!==null)Zt=tt.max.x-tt.min.x,At=tt.max.y-tt.min.y,zt=tt.isBox3?tt.max.z-tt.min.z:1,Wt=tt.min.x,le=tt.min.y,xe=tt.isBox3?tt.min.z:0;else{let Te=Math.pow(2,-K);Zt=Math.floor(nt.width*Te),At=Math.floor(nt.height*Te),E.isDataArrayTexture?zt=nt.depth:E.isData3DTexture?zt=Math.floor(nt.depth*Te):zt=1,Wt=0,le=0,xe=0}q!==null?(A=q.x,G=q.y,W=q.z):(A=0,G=0,W=0);let it=xt.convert(O.format),dt=xt.convert(O.type),Z;O.isData3DTexture?(ne.setTexture3D(O,0),Z=F.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(ne.setTexture2DArray(O,0),Z=F.TEXTURE_2D_ARRAY):(ne.setTexture2D(O,0),Z=F.TEXTURE_2D),bt.activeTexture(F.TEXTURE0),bt.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,O.flipY),bt.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),bt.pixelStorei(F.UNPACK_ALIGNMENT,O.unpackAlignment);let ft=bt.getParameter(F.UNPACK_ROW_LENGTH),yt=bt.getParameter(F.UNPACK_IMAGE_HEIGHT),qt=bt.getParameter(F.UNPACK_SKIP_PIXELS),Me=bt.getParameter(F.UNPACK_SKIP_ROWS),Oe=bt.getParameter(F.UNPACK_SKIP_IMAGES);bt.pixelStorei(F.UNPACK_ROW_LENGTH,nt.width),bt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,nt.height),bt.pixelStorei(F.UNPACK_SKIP_PIXELS,Wt),bt.pixelStorei(F.UNPACK_SKIP_ROWS,le),bt.pixelStorei(F.UNPACK_SKIP_IMAGES,xe);let We=E.isDataArrayTexture||E.isData3DTexture,Yi=O.isDataArrayTexture||O.isData3DTexture;if(E.isDepthTexture){let Te=Yt.get(E),bn=Yt.get(O),Ni=Yt.get(Te.__renderTarget),Je=Yt.get(bn.__renderTarget);bt.bindFramebuffer(F.READ_FRAMEBUFFER,Ni.__webglFramebuffer),bt.bindFramebuffer(F.DRAW_FRAMEBUFFER,Je.__webglFramebuffer);for(let gn=0;gn<zt;gn++)We&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Yt.get(E).__webglTexture,K,xe+gn),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Yt.get(O).__webglTexture,Ut,W+gn)),F.blitFramebuffer(Wt,le,Wt+Zt,le+At,A,G,A+Zt,G+At,F.DEPTH_BUFFER_BIT,F.NEAREST);bt.bindFramebuffer(F.READ_FRAMEBUFFER,null),bt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(K!==0||E.isRenderTargetTexture||Yt.has(E)){let Te=Yt.get(E),bn=Yt.get(O);bt.bindFramebuffer(F.READ_FRAMEBUFFER,D),bt.bindFramebuffer(F.DRAW_FRAMEBUFFER,V);for(let Ni=0;Ni<zt;Ni++)We?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Te.__webglTexture,K,xe+Ni):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Te.__webglTexture,K),Yi?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,bn.__webglTexture,Ut,W+Ni):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,bn.__webglTexture,Ut),K!==0?F.blitFramebuffer(Wt,le,Wt+Zt,le+At,A,G,A+Zt,G+At,F.COLOR_BUFFER_BIT,F.NEAREST):Yi?F.copyTexSubImage3D(Z,Ut,A,G,W+Ni,Wt,le,Zt,At):F.copyTexSubImage2D(Z,Ut,A,G,Wt,le,Zt,At);bt.bindFramebuffer(F.READ_FRAMEBUFFER,null),bt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Yi?E.isDataTexture||E.isData3DTexture?F.texSubImage3D(Z,Ut,A,G,W,Zt,At,zt,it,dt,nt.data):O.isCompressedArrayTexture?F.compressedTexSubImage3D(Z,Ut,A,G,W,Zt,At,zt,it,nt.data):F.texSubImage3D(Z,Ut,A,G,W,Zt,At,zt,it,dt,nt):E.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Ut,A,G,Zt,At,it,dt,nt.data):E.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Ut,A,G,nt.width,nt.height,it,nt.data):F.texSubImage2D(F.TEXTURE_2D,Ut,A,G,Zt,At,it,dt,nt);bt.pixelStorei(F.UNPACK_ROW_LENGTH,ft),bt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,yt),bt.pixelStorei(F.UNPACK_SKIP_PIXELS,qt),bt.pixelStorei(F.UNPACK_SKIP_ROWS,Me),bt.pixelStorei(F.UNPACK_SKIP_IMAGES,Oe),Ut===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&F.generateMipmap(Z),bt.unbindTexture()},this.initRenderTarget=function(E){Yt.get(E).__webglFramebuffer===void 0&&ne.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?ne.setTextureCube(E,0):E.isData3DTexture?ne.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?ne.setTexture2DArray(E,0):ne.setTexture2D(E,0),bt.unbindTexture()},this.resetState=function(){H=0,z=0,ot=null,bt.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Se._getDrawingBufferColorSpace(t),e.unpackColorSpace=Se._getUnpackColorSpace()}};var ul=new k;function Ai(s,t,e,n,i,r){let a=2*Math.PI*i/4,o=Math.max(r-2*i,0),l=Math.PI/4;ul.copy(t),ul[n]=0,ul.normalize();let c=.5*a/(a+o),h=1-ul.angleTo(s)/l;return Math.sign(ul[e])===1?h*c:o/(a+o)+c+c*(1-h)}var Xh=class s extends ts{constructor(t=1,e=1,n=1,i=2,r=.1){let a=i*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new k,c=new k,h=new k(t,e,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,g=d.length/6,p=new k,m=.5/a;for(let x=0,y=0;x<d.length;x+=3,y+=2)switch(l.fromArray(d,x),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),d[x+0]=h.x*Math.sign(l.x)+c.x*r,d[x+1]=h.y*Math.sign(l.y)+c.y*r,d[x+2]=h.z*Math.sign(l.z)+c.z*r,f[x+0]=c.x,f[x+1]=c.y,f[x+2]=c.z,Math.floor(x/g)){case 0:p.set(1,0,0),u[y+0]=Ai(p,c,"z","y",r,n),u[y+1]=1-Ai(p,c,"y","z",r,e);break;case 1:p.set(-1,0,0),u[y+0]=1-Ai(p,c,"z","y",r,n),u[y+1]=1-Ai(p,c,"y","z",r,e);break;case 2:p.set(0,1,0),u[y+0]=1-Ai(p,c,"x","z",r,t),u[y+1]=Ai(p,c,"z","x",r,n);break;case 3:p.set(0,-1,0),u[y+0]=1-Ai(p,c,"x","z",r,t),u[y+1]=1-Ai(p,c,"z","x",r,n);break;case 4:p.set(0,0,1),u[y+0]=1-Ai(p,c,"x","y",r,t),u[y+1]=1-Ai(p,c,"y","x",r,e);break;case 5:p.set(0,0,-1),u[y+0]=Ai(p,c,"x","y",r,t),u[y+1]=1-Ai(p,c,"y","x",r,e);break}}static fromJSON(t){return new s(t.width,t.height,t.depth,t.segments,t.radius)}};var qh=class extends gr{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new ts;t.deleteAttribute("uv");let e=new qs({side:Tn}),n=new qs,i=new Sr(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let r=new ue(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new _r(t,n,6),o=new vn;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new ue(t,La(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new ue(t,La(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new ue(t,La(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let d=new ue(t,La(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let f=new ue(t,La(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let u=new ue(t,La(100));u.position.set(0,20,0),u.scale.set(1,.1,1),this.add(u)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function La(s){return new ei({color:0,emissive:16777215,emissiveIntensity:s})}var wg={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Hi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},yb=new br(-1,1,1,-1,0,1),cd=class extends Dn{constructor(){super(),this.setAttribute("position",new Ce([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ce([0,2,0,0,2,0],2))}},Mb=new cd,Na=class{constructor(t){this._mesh=new ue(Mb,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,yb)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Ir=class extends Hi{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof di?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Ca.clone(t.uniforms),this.material=new di({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Na(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var fl=class extends Hi{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let i=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}},Yh=class extends Hi{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Zh=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new Dt);this._width=n.width,this._height=n.height,e=new Xn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:gi}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ir(wg),this.copyPass.material.blending=Ss,this.timer=new Tr}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let i=0,r=this.passes.length;i<r;i++){let a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}fl!==void 0&&(a instanceof fl?n=!0:a instanceof Yh&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Dt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Jh=class extends Hi{constructor(t,e,n=null,i=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new ie}render(t,e,n){let i=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=i}};var dl={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var $h=class extends Hi{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ca.clone(dl.uniforms),this.material=new Ma({name:dl.name,uniforms:this.uniforms,vertexShader:dl.vertexShader,fragmentShader:dl.fragmentShader}),this._fsQuad=new Na(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Se.getTransfer(this._outputColorSpace)===Re&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Yo?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Zo?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Jo?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ar?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ko?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Qo?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===$o&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};function ws(s){if(s===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return s}function Ug(s,t){s.prototype=Object.create(t.prototype),s.prototype.constructor=s,s.__proto__=t}var ai={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},vl={duration:.5,overwrite:!1,delay:0},Ed,En,qe,Ci=1e8,Fe=1/Ci,_d=Math.PI*2,Sb=_d/4,bb=0,Og=Math.sqrt,Tb=Math.cos,Eb=Math.sin,dn=function(t){return typeof t=="string"},en=function(t){return typeof t=="function"},Rs=function(t){return typeof t=="number"},lu=function(t){return typeof t>"u"},as=function(t){return typeof t=="object"},ri=function(t){return t!==!1},wd=function(){return typeof window<"u"},Kh=function(t){return en(t)||dn(t)},Fg=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},On=Array.isArray,wb=/random\([^)]+\)/g,Ab=/,\s*/g,Ag=/(?:-?\.?\d|\.)+/gi,Ad=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Ur=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,hd=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Rd=/[+-]=-?[.\d]+/,Rb=/[^,'"\[\]\s]+/gi,Cb=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Qe,ss,xd,Cd,xi={},eu={},Bg,zg=function(t){return(eu=Oa(t,xi))&&Fn},cu=function(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")},yl=function(t,e){return!e&&console.warn(t)},kg=function(t,e){return t&&(xi[t]=e)&&eu&&(eu[t]=e)||xi},Ml=function(){return 0},Pb={suppressEvents:!0,isStart:!0,kill:!1},Qh={suppressEvents:!0,kill:!1},Ib={suppressEvents:!0},Pd={},js=[],vd={},Gg,ii={},ud={},Rg=30,jh=[],Id="",Dd=function(t){var e=t[0],n,i;if(as(e)||en(e)||(t=[t]),!(n=(e._gsap||{}).harness)){for(i=jh.length;i--&&!jh[i].targetTest(e););n=jh[i]}for(i=t.length;i--;)t[i]&&(t[i]._gsap||(t[i]._gsap=new Od(t[i],n)))||t.splice(i,1);return t},tr=function(t){return t._gsap||Dd(Pi(t))[0]._gsap},Ld=function(t,e,n){return(n=t[e])&&en(n)?t[e]():lu(n)&&t.getAttribute&&t.getAttribute(e)||n},Yn=function(t,e){return(t=t.split(",")).forEach(e)||t},nn=function(t){return Math.round(t*1e5)/1e5||0},Ke=function(t){return Math.round(t*1e7)/1e7||0},Or=function(t,e){var n=e.charAt(0),i=parseFloat(e.substr(2));return t=parseFloat(t),n==="+"?t+i:n==="-"?t-i:n==="*"?t*i:t/i},Db=function(t,e){for(var n=e.length,i=0;t.indexOf(e[i])<0&&++i<n;);return i<n},nu=function(){var t=js.length,e=js.slice(0),n,i;for(vd={},js.length=0,n=0;n<t;n++)i=e[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},Nd=function(t){return!!(t._initted||t._startAt||t.add)},Hg=function(t,e,n,i){js.length&&!En&&nu(),t.render(e,n,i||!!(En&&e<0&&Nd(t))),js.length&&!En&&nu()},Vg=function(t){var e=parseFloat(t);return(e||e===0)&&(t+"").match(Rb).length<2?e:dn(t)?t.trim():t},Wg=function(t){return t},vi=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},Lb=function(t){return function(e,n){for(var i in n)i in e||i==="duration"&&t||i==="ease"||(e[i]=n[i])}},Oa=function(t,e){for(var n in e)t[n]=e[n];return t},Cg=function s(t,e){for(var n in e)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(t[n]=as(e[n])?s(t[n]||(t[n]={}),e[n]):e[n]);return t},iu=function(t,e){var n={},i;for(i in t)i in e||(n[i]=t[i]);return n},gl=function(t){var e=t.parent||Qe,n=t.keyframes?Lb(On(t.keyframes)):vi;if(ri(t.inherit))for(;e;)n(t,e.vars.defaults),e=e.parent||e._dp;return t},Nb=function(t,e){for(var n=t.length,i=n===e.length;i&&n--&&t[n]===e[n];);return n<0},Xg=function(t,e,n,i,r){n===void 0&&(n="_first"),i===void 0&&(i="_last");var a=t[i],o;if(r)for(o=e[r];a&&a[r]>o;)a=a._prev;return a?(e._next=a._next,a._next=e):(e._next=t[n],t[n]=e),e._next?e._next._prev=e:t[i]=e,e._prev=a,e.parent=e._dp=t,e},hu=function(t,e,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var r=e._prev,a=e._next;r?r._next=a:t[n]===e&&(t[n]=a),a?a._prev=r:t[i]===e&&(t[i]=r),e._next=e._prev=e.parent=null},er=function(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},Dr=function(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var n=t;n;)n._dirty=1,n=n.parent;return t},Ub=function(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t},yd=function(t,e,n,i){return t._startAt&&(En?t._startAt.revert(Qh):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,i))},Ob=function s(t){return!t||t._ts&&s(t.parent)},Pg=function(t){return t._repeat?Fa(t._tTime,t=t.duration()+t._rDelay)*t:0},Fa=function(t,e){var n=Math.floor(t=Ke(t/e));return t&&n===t?n-1:n},su=function(t,e){return(t-e._start)*e._ts+(e._ts>=0?0:e._dirty?e.totalDuration():e._tDur)},uu=function(t){return t._end=Ke(t._start+(t._tDur/Math.abs(t._ts||t._rts||Fe)||0))},fu=function(t,e){var n=t._dp;return n&&n.smoothChildTiming&&t._ts&&(t._start=Ke(n._time-(t._ts>0?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),uu(t),n._dirty||Dr(n,t)),t},qg=function(t,e){var n;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(n=su(t.rawTime(),e),(!e._dur||El(0,e.totalDuration(),n)-e._tTime>Fe)&&e.render(n,!0)),Dr(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(n=t;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;t._zTime=-Fe}},rs=function(t,e,n,i){return e.parent&&er(e),e._start=Ke((Rs(n)?n:!n&&ru(e)&&(!t._last||t._last._start>=t._time)?t._last?t._last._start:t._time:n||t!==Qe?Ri(t,n,e):t._time)+e._delay),e._end=Ke(e._start+(e.totalDuration()/Math.abs(e.timeScale())||0)),Xg(t,e,"_first","_last",t._sort?"_start":0),ru(e)||(t._recent=e),i||qg(t,e),t._ts<0&&fu(t,t._tTime),t},Yg=function(t,e){return(xi.ScrollTrigger||cu("scrollTrigger",e))&&xi.ScrollTrigger.create(e,t)},Zg=function(t,e,n,i,r){if(zd(t,e,r),!t._initted)return 1;if(!n&&t._pt&&!En&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&Gg!==si.frame)return js.push(t),t._lazy=[r,i],1},Fb=function s(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||s(e))},ru=function(t){var e=t.data;return e==="isFromStart"||e==="isStart"},Bb=function(t,e,n,i){var r=t.ratio,a=e<0||!e&&(!t._start&&Fb(t)&&!(!t._initted&&ru(t))||(t._ts<0||t._dp._ts<0)&&!ru(t))?0:1,o=t._rDelay,l=0,c,h,d;if(o&&t._repeat&&(l=El(0,t._tDur,e),h=Fa(l,o),t._yoyo&&h&1&&(a=1-a),h!==Fa(t._tTime,o)&&(r=1-a,t.vars.repeatRefresh&&t._initted&&t.invalidate())),a!==r||En||i||t._zTime===Fe||!e&&t._zTime){if(!t._initted&&Zg(t,e,i,n,l))return;for(d=t._zTime,t._zTime=e||(n?Fe:0),n||(n=e&&!d),t.ratio=a,t._from&&(a=1-a),t._time=0,t._tTime=l,c=t._pt;c;)c.r(a,c.d),c=c._next;e<0&&yd(t,e,n,!0),t._onUpdate&&!n&&_i(t,"onUpdate"),l&&t._repeat&&!n&&t.parent&&_i(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===a&&(a&&er(t,1),!n&&!En&&(_i(t,a?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)},zb=function(t,e,n){var i;if(n>e)for(i=t._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>e)return i;i=i._next}else for(i=t._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<e)return i;i=i._prev}},Ba=function(t,e,n,i){var r=t._repeat,a=Ke(e)||0,o=t._tTime/t._tDur;return o&&!i&&(t._time*=a/t._dur),t._dur=a,t._tDur=r?r<0?1e10:Ke(a*(r+1)+t._rDelay*r):a,o>0&&!i&&fu(t,t._tTime=t._tDur*o),t.parent&&uu(t),n||Dr(t.parent,t),t},Ig=function(t){return t instanceof Un?Dr(t):Ba(t,t._dur)},kb={_start:0,endTime:Ml,totalDuration:Ml},Ri=function s(t,e,n){var i=t.labels,r=t._recent||kb,a=t.duration()>=Ci?r.endTime(!1):t._dur,o,l,c;return dn(e)&&(isNaN(e)||e in i)?(l=e.charAt(0),c=e.substr(-1)==="%",o=e.indexOf("="),l==="<"||l===">"?(o>=0&&(e=e.replace(/=/,"")),(l==="<"?r._start:r.endTime(r._repeat>=0))+(parseFloat(e.substr(1))||0)*(c?(o<0?r:n).totalDuration()/100:1)):o<0?(e in i||(i[e]=a),i[e]):(l=parseFloat(e.charAt(o-1)+e.substr(o+1)),c&&n&&(l=l/100*(On(n)?n[0]:n).totalDuration()),o>1?s(t,e.substr(0,o-1),n)+l:a+l)):e==null?a:+e},_l=function(t,e,n){var i=Rs(e[1]),r=(i?2:1)+(t<2?0:1),a=e[r],o,l;if(i&&(a.duration=e[1]),a.parent=n,t){for(o=a,l=n;l&&!("immediateRender"in o);)o=l.vars.defaults||{},l=ri(l.vars.inherit)&&l.parent;a.immediateRender=ri(o.immediateRender),t<2?a.runBackwards=1:a.startAt=e[r-1]}return new an(e[0],a,e[r+1])},nr=function(t,e){return t||t===0?e(t):e},El=function(t,e,n){return n<t?t:n>e?e:n},wn=function(t,e){return!dn(t)||!(e=Cb.exec(t))?"":e[1]},Gb=function(t,e,n){return nr(n,function(i){return El(t,e,i)})},Md=[].slice,Jg=function(t,e){return t&&as(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&as(t[0]))&&!t.nodeType&&t!==ss},Hb=function(t,e,n){return n===void 0&&(n=[]),t.forEach(function(i){var r;return dn(i)&&!e||Jg(i,1)?(r=n).push.apply(r,Pi(i)):n.push(i)})||n},Pi=function(t,e,n){return qe&&!e&&qe.selector?qe.selector(t):dn(t)&&!n&&(xd||!za())?Md.call((e||Cd).querySelectorAll(t),0):On(t)?Hb(t,n):Jg(t)?Md.call(t,0):t?[t]:[]},Sd=function(t){return t=Pi(t)[0]||yl("Invalid scope")||{},function(e){var n=t.current||t.nativeElement||t;return Pi(e,n.querySelectorAll?n:n===t?yl("Invalid scope")||Cd.createElement("div"):t)}},$g=function(t){return t.sort(function(){return .5-Math.random()})},Kg=function(t){if(en(t))return t;var e=as(t)?t:{each:t},n=Lr(e.ease),i=e.from||0,r=parseFloat(e.base)||0,a={},o=i>0&&i<1,l=isNaN(i)||o,c=e.axis,h=i,d=i;return dn(i)?h=d={center:.5,edges:.5,end:1}[i]||0:!o&&l&&(h=i[0],d=i[1]),function(f,u,g){var p=(g||e).length,m=a[p],x,y,S,v,T,w,_,M,I;if(!m){if(I=e.grid==="auto"?0:(e.grid||[1,Ci])[1],!I){for(_=-Ci;_<(_=g[I++].getBoundingClientRect().left)&&I<p;);I<p&&I--}for(m=a[p]=[],x=l?Math.min(I,p)*h-.5:i%I,y=I===Ci?0:l?p*d/I-.5:i/I|0,_=0,M=Ci,w=0;w<p;w++)S=w%I-x,v=y-(w/I|0),m[w]=T=c?Math.abs(c==="y"?v:S):Og(S*S+v*v),T>_&&(_=T),T<M&&(M=T);i==="random"&&$g(m),m.max=_-M,m.min=M,m.v=p=(parseFloat(e.amount)||parseFloat(e.each)*(I>p?p-1:c?c==="y"?p/I:I:Math.max(I,p/I))||0)*(i==="edges"?-1:1),m.b=p<0?r-p:r,m.u=wn(e.amount||e.each)||0,n=n&&p<0?e1(n):n}return p=(m[f]-m.min)/m.max||0,Ke(m.b+(n?n(p):p)*m.v)+m.u}},bd=function(t){var e=Math.pow(10,((t+"").split(".")[1]||"").length);return function(n){var i=Ke(Math.round(parseFloat(n)/t)*t*e);return(i-i%1)/e+(Rs(n)?0:wn(n))}},Qg=function(t,e){var n=On(t),i,r;return!n&&as(t)&&(i=n=t.radius||Ci,t.values?(t=Pi(t.values),(r=!Rs(t[0]))&&(i*=i)):t=bd(t.increment)),nr(e,n?en(t)?function(a){return r=t(a),Math.abs(r-a)<=i?r:a}:function(a){for(var o=parseFloat(r?a.x:a),l=parseFloat(r?a.y:0),c=Ci,h=0,d=t.length,f,u;d--;)r?(f=t[d].x-o,u=t[d].y-l,f=f*f+u*u):f=Math.abs(t[d]-o),f<c&&(c=f,h=d);return h=!i||c<=i?t[h]:a,r||h===a||Rs(a)?h:h+wn(a)}:bd(t))},jg=function(t,e,n,i){return nr(On(t)?!e:n===!0?!!(n=0):!i,function(){return On(t)?t[~~(Math.random()*t.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((t-n/2+Math.random()*(e-t+n*.99))/n)*n*i)/i})},Vb=function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];return function(i){return e.reduce(function(r,a){return a(r)},i)}},Wb=function(t,e){return function(n){return t(parseFloat(n))+(e||wn(n))}},Xb=function(t,e,n){return e_(t,e,0,1,n)},t_=function(t,e,n){return nr(n,function(i){return t[~~e(i)]})},qb=function s(t,e,n){var i=e-t;return On(t)?t_(t,s(0,t.length),e):nr(n,function(r){return(i+(r-t)%i)%i+t})},Yb=function s(t,e,n){var i=e-t,r=i*2;return On(t)?t_(t,s(0,t.length-1),e):nr(n,function(a){return a=(r+(a-t)%r)%r||0,t+(a>i?r-a:a)})},ka=function(t){return t.replace(wb,function(e){var n=e.indexOf("[")+1,i=e.substring(n||7,n?e.indexOf("]"):e.length-1).split(Ab);return jg(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},e_=function(t,e,n,i,r){var a=e-t,o=i-n;return nr(r,function(l){return n+((l-t)/a*o||0)})},Zb=function s(t,e,n,i){var r=isNaN(t+e)?0:function(u){return(1-u)*t+u*e};if(!r){var a=dn(t),o={},l,c,h,d,f;if(n===!0&&(i=1)&&(n=null),a)t={p:t},e={p:e};else if(On(t)&&!On(e)){for(h=[],d=t.length,f=d-2,c=1;c<d;c++)h.push(s(t[c-1],t[c]));d--,r=function(g){g*=d;var p=Math.min(f,~~g);return h[p](g-p)},n=e}else i||(t=Oa(On(t)?[]:{},t));if(!h){for(l in e)Fd.call(o,t,l,"get",e[l]);r=function(g){return Hd(g,o)||(a?t.p:t)}}}return nr(n,r)},Dg=function(t,e,n){var i=t.labels,r=Ci,a,o,l;for(a in i)o=i[a]-e,o<0==!!n&&o&&r>(o=Math.abs(o))&&(l=a,r=o);return l},_i=function(t,e,n){var i=t.vars,r=i[e],a=qe,o=t._ctx,l,c,h;if(r)return l=i[e+"Params"],c=i.callbackScope||t,n&&js.length&&nu(),o&&(qe=o),h=l?r.apply(c,l):r.call(c),qe=a,h},pl=function(t){return er(t),t.scrollTrigger&&t.scrollTrigger.kill(!!En),t.progress()<1&&_i(t,"onInterrupt"),t},Ua,n_=[],i_=function(t){if(t)if(t=!t.name&&t.default||t,wd()||t.headless){var e=t.name,n=en(t),i=e&&!n&&t.init?function(){this._props=[]}:t,r={init:Ml,render:Hd,add:Fd,kill:u1,modifier:h1,rawVars:0},a={targetTest:0,get:0,getSetter:du,aliases:{},register:0};if(za(),t!==i){if(ii[e])return;vi(i,vi(iu(t,r),a)),Oa(i.prototype,Oa(r,iu(t,a))),ii[i.prop=e]=i,t.targetTest&&(jh.push(i),Pd[e]=1),e=(e==="css"?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}kg(e,i),t.register&&t.register(Fn,i,Zn)}else n_.push(t)},ke=255,ml={aqua:[0,ke,ke],lime:[0,ke,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,ke],navy:[0,0,128],white:[ke,ke,ke],olive:[128,128,0],yellow:[ke,ke,0],orange:[ke,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[ke,0,0],pink:[ke,192,203],cyan:[0,ke,ke],transparent:[ke,ke,ke,0]},fd=function(t,e,n){return t+=t<0?1:t>1?-1:0,(t*6<1?e+(n-e)*t*6:t<.5?n:t*3<2?e+(n-e)*(2/3-t)*6:e)*ke+.5|0},s_=function(t,e,n){var i=t?Rs(t)?[t>>16,t>>8&ke,t&ke]:0:ml.black,r,a,o,l,c,h,d,f,u,g;if(!i){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),ml[t])i=ml[t];else if(t.charAt(0)==="#"){if(t.length<6&&(r=t.charAt(1),a=t.charAt(2),o=t.charAt(3),t="#"+r+r+a+a+o+o+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return i=parseInt(t.substr(1,6),16),[i>>16,i>>8&ke,i&ke,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),i=[t>>16,t>>8&ke,t&ke]}else if(t.substr(0,3)==="hsl"){if(i=g=t.match(Ag),!e)l=+i[0]%360/360,c=+i[1]/100,h=+i[2]/100,a=h<=.5?h*(c+1):h+c-h*c,r=h*2-a,i.length>3&&(i[3]*=1),i[0]=fd(l+1/3,r,a),i[1]=fd(l,r,a),i[2]=fd(l-1/3,r,a);else if(~t.indexOf("="))return i=t.match(Ad),n&&i.length<4&&(i[3]=1),i}else i=t.match(Ag)||ml.transparent;i=i.map(Number)}return e&&!g&&(r=i[0]/ke,a=i[1]/ke,o=i[2]/ke,d=Math.max(r,a,o),f=Math.min(r,a,o),h=(d+f)/2,d===f?l=c=0:(u=d-f,c=h>.5?u/(2-d-f):u/(d+f),l=d===r?(a-o)/u+(a<o?6:0):d===a?(o-r)/u+2:(r-a)/u+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(h*100+.5)),n&&i.length<4&&(i[3]=1),i},r_=function(t){var e=[],n=[],i=-1;return t.split(As).forEach(function(r){var a=r.match(Ur)||[];e.push.apply(e,a),n.push(i+=a.length+1)}),e.c=n,e},Lg=function(t,e,n){var i="",r=(t+i).match(As),a=e?"hsla(":"rgba(",o=0,l,c,h,d;if(!r)return t;if(r=r.map(function(f){return(f=s_(f,e,1))&&a+(e?f[0]+","+f[1]+"%,"+f[2]+"%,"+f[3]:f.join(","))+")"}),n&&(h=r_(t),l=n.c,l.join(i)!==h.c.join(i)))for(c=t.replace(As,"1").split(Ur),d=c.length-1;o<d;o++)i+=c[o]+(~l.indexOf(o)?r.shift()||a+"0,0,0,0)":(h.length?h:r.length?r:n).shift());if(!c)for(c=t.split(As),d=c.length-1;o<d;o++)i+=c[o]+r[o];return i+c[d]},As=(function(){var s="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in ml)s+="|"+t+"\\b";return new RegExp(s+")","gi")})(),Jb=/hsl[a]?\(/,Ud=function(t){var e=t.join(" "),n;if(As.lastIndex=0,As.test(e))return n=Jb.test(e),t[1]=Lg(t[1],n),t[0]=Lg(t[0],n,r_(t[1])),!0},Sl,si=(function(){var s=Date.now,t=500,e=33,n=s(),i=n,r=1e3/240,a=r,o=[],l,c,h,d,f,u,g=function p(m){var x=s()-i,y=m===!0,S,v,T,w;if((x>t||x<0)&&(n+=x-e),i+=x,T=i-n,S=T-a,(S>0||y)&&(w=++d.frame,f=T-d.time*1e3,d.time=T=T/1e3,a+=S+(S>=r?0:r-S),v=1),y||(l=c(p)),v)for(u=0;u<o.length;u++)o[u](T,f,w,m)};return d={time:0,frame:0,tick:function(){g(!0)},deltaRatio:function(m){return f/(1e3/(m||60))},wake:function(){Bg&&(!xd&&wd()&&(ss=xd=window,Cd=ss.document||{},xi.gsap=Fn,(ss.gsapVersions||(ss.gsapVersions=[])).push(Fn.version),zg(eu||ss.GreenSockGlobals||!ss.gsap&&ss||{}),n_.forEach(i_)),h=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&d.sleep(),c=h||function(m){return setTimeout(m,a-d.time*1e3+1|0)},Sl=1,g(2))},sleep:function(){(h?cancelAnimationFrame:clearTimeout)(l),Sl=0,c=Ml},lagSmoothing:function(m,x){t=m||1/0,e=Math.min(x||33,t)},fps:function(m){r=1e3/(m||240),a=d.time*1e3+r},add:function(m,x,y){var S=x?function(v,T,w,_){m(v,T,w,_),d.remove(S)}:m;return d.remove(m),o[y?"unshift":"push"](S),za(),S},remove:function(m,x){~(x=o.indexOf(m))&&o.splice(x,1)&&u>=x&&u--},_listeners:o},d})(),za=function(){return!Sl&&si.wake()},Ee={},$b=/^[\d.\-M][\d.\-,\s]/,Kb=/["']/g,Qb=function(t){for(var e={},n=t.substr(1,t.length-3).split(":"),i=n[0],r=1,a=n.length,o,l,c;r<a;r++)l=n[r],o=r!==a-1?l.lastIndexOf(","):l.length,c=l.substr(0,o),e[i]=isNaN(c)?c.replace(Kb,"").trim():+c,i=l.substr(o+1).trim();return e},jb=function(t){var e=t.indexOf("(")+1,n=t.indexOf(")"),i=t.indexOf("(",e);return t.substring(e,~i&&i<n?t.indexOf(")",n+1):n)},t1=function(t){var e=(t+"").split("("),n=Ee[e[0]];return n&&e.length>1&&n.config?n.config.apply(null,~t.indexOf("{")?[Qb(e[1])]:jb(t).split(",").map(Vg)):Ee._CE&&$b.test(t)?Ee._CE("",t):n},e1=function(t){return function(e){return 1-t(1-e)}},Lr=function(t,e){return t&&(en(t)?t:Ee[t]||t1(t))||e},Fr=function(t,e,n,i){n===void 0&&(n=function(l){return 1-e(1-l)}),i===void 0&&(i=function(l){return l<.5?e(l*2)/2:1-e((1-l)*2)/2});var r={easeIn:e,easeOut:n,easeInOut:i},a;return Yn(t,function(o){Ee[o]=xi[o]=r,Ee[a=o.toLowerCase()]=n;for(var l in r)Ee[a+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=Ee[o+"."+l]=r[l]}),r},a_=function(t){return function(e){return e<.5?(1-t(1-e*2))/2:.5+t((e-.5)*2)/2}},dd=function s(t,e,n){var i=e>=1?e:1,r=(n||(t?.3:.45))/(e<1?e:1),a=r/_d*(Math.asin(1/i)||0),o=function(h){return h===1?1:i*Math.pow(2,-10*h)*Eb((h-a)*r)+1},l=t==="out"?o:t==="in"?function(c){return 1-o(1-c)}:a_(o);return r=_d/r,l.config=function(c,h){return s(t,c,h)},l},pd=function s(t,e){e===void 0&&(e=1.70158);var n=function(a){return a?--a*a*((e+1)*a+e)+1:0},i=t==="out"?n:t==="in"?function(r){return 1-n(1-r)}:a_(n);return i.config=function(r){return s(t,r)},i};Yn("Linear,Quad,Cubic,Quart,Quint,Strong",function(s,t){var e=t<5?t+1:t;Fr(s+",Power"+(e-1),t?function(n){return Math.pow(n,e)}:function(n){return n},function(n){return 1-Math.pow(1-n,e)},function(n){return n<.5?Math.pow(n*2,e)/2:1-Math.pow((1-n)*2,e)/2})});Ee.Linear.easeNone=Ee.none=Ee.Linear.easeIn;Fr("Elastic",dd("in"),dd("out"),dd());(function(s,t){var e=1/t,n=2*e,i=2.5*e,r=function(o){return o<e?s*o*o:o<n?s*Math.pow(o-1.5/t,2)+.75:o<i?s*(o-=2.25/t)*o+.9375:s*Math.pow(o-2.625/t,2)+.984375};Fr("Bounce",function(a){return 1-r(1-a)},r)})(7.5625,2.75);Fr("Expo",function(s){return Math.pow(2,10*(s-1))*s+s*s*s*s*s*s*(1-s)});Fr("Circ",function(s){return-(Og(1-s*s)-1)});Fr("Sine",function(s){return s===1?1:-Tb(s*Sb)+1});Fr("Back",pd("in"),pd("out"),pd());Ee.SteppedEase=Ee.steps=xi.SteppedEase={config:function(t,e){t===void 0&&(t=1);var n=1/t,i=t+(e?0:1),r=e?1:0,a=1-Fe;return function(o){return((i*El(0,a,o)|0)+r)*n}}};vl.ease=Ee["quad.out"];Yn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(s){return Id+=s+","+s+"Params,"});var Od=function(t,e){this.id=bb++,t._gsap=this,this.target=t,this.harness=e,this.get=e?e.get:Ld,this.set=e?e.getSetter:du},bl=(function(){function s(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,Ba(this,+e.duration,1,1),this.data=e.data,qe&&(this._ctx=qe,qe.data.push(this)),Sl||si.wake()}var t=s.prototype;return t.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},t.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},t.totalDuration=function(n){return arguments.length?(this._dirty=0,Ba(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(n,i){if(za(),!arguments.length)return this._tTime;var r=this._dp;if(r&&r.smoothChildTiming&&this._ts){for(fu(this,n),!r._dp||r.parent||qg(r,this);r&&r.parent;)r.parent._time!==r._start+(r._ts>=0?r._tTime/r._ts:(r.totalDuration()-r._tTime)/-r._ts)&&r.totalTime(r._tTime,!0),r=r.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&rs(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===Fe||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),Hg(this,n,i)),this},t.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+Pg(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},t.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+Pg(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(n,i){var r=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*r,i):this._repeat?Fa(this._tTime,r)+1:1},t.timeScale=function(n,i){if(!arguments.length)return this._rts===-Fe?0:this._rts;if(this._rts===n)return this;var r=this.parent&&this._ts?su(this.parent._time,this):this._tTime,a=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-Fe?0:this._rts;var o=this.totalDuration();return(a!==this._rts<0||r>0&&r<o)&&this.totalTime(El(-Math.abs(this._delay),o,r),i!==!1),uu(this),Ub(this)},t.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{za(),this._ts=this._rts;var i=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,r=this.progress()===1&&Math.abs(this._zTime)!==Fe,a;if(r)for(this._tTime-=Fe,a=this._first;a;){if(!a._dur&&a._zTime<0&&a._ts&&a._start<=i+Fe){r=!1;break}a=a._next}this.totalTime(i,r)}return this},t.startTime=function(n){if(arguments.length){this._start=Ke(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&rs(i,this,this._start-this._delay),this}return this._start},t.endTime=function(n){return this._start+(ri(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?su(i.rawTime(n),this):this._tTime:this._tTime},t.revert=function(n){n===void 0&&(n=Ib);var i=En;return En=n,Nd(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),En=i,this},t.globalTime=function(n){for(var i=this,r=arguments.length?n:i.rawTime();i;)r=i._start+r/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):r},t.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,Ig(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,Ig(this),i?this.time(i):this}return this._rDelay},t.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},t.seek=function(n,i){return this.totalTime(Ri(this,n),ri(i))},t.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,ri(i)),this._dur||(this._zTime=-Fe),this},t.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},t.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},t.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-Fe:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-Fe,this},t.isActive=function(){var n=this.parent||this._dp,i=this._start,r;return!!(!n||this._ts&&this._initted&&n.isActive()&&(r=n.rawTime(!0))>=i&&r<this.endTime(!0)-Fe)},t.eventCallback=function(n,i,r){var a=this.vars;return arguments.length>1?(i?(a[n]=i,r&&(a[n+"Params"]=r),n==="onUpdate"&&(this._onUpdate=i)):delete a[n],this):a[n]},t.then=function(n){var i=this,r=i._prom;return new Promise(function(a){var o=en(n)?n:Wg,l=function(){var h=i.then;i.then=null,r&&r(),en(o)&&(o=o(i))&&(o.then||o===i)&&(i.then=h),a(o),i.then=h};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?l():i._prom=l})},t.kill=function(){pl(this)},s})();vi(bl.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Fe,_prom:0,_ps:!1,_rts:1});var Un=(function(s){Ug(t,s);function t(n,i){var r;return n===void 0&&(n={}),r=s.call(this,n)||this,r.labels={},r.smoothChildTiming=!!n.smoothChildTiming,r.autoRemoveChildren=!!n.autoRemoveChildren,r._sort=ri(n.sortChildren),Qe&&rs(n.parent||Qe,ws(r),i),n.reversed&&r.reverse(),n.paused&&r.paused(!0),n.scrollTrigger&&Yg(ws(r),n.scrollTrigger),r}var e=t.prototype;return e.to=function(i,r,a){return _l(0,arguments,this),this},e.from=function(i,r,a){return _l(1,arguments,this),this},e.fromTo=function(i,r,a,o){return _l(2,arguments,this),this},e.set=function(i,r,a){return r.duration=0,r.parent=this,gl(r).repeatDelay||(r.repeat=0),r.immediateRender=!!r.immediateRender,new an(i,r,Ri(this,a),1),this},e.call=function(i,r,a){return rs(this,an.delayedCall(0,i,r),a)},e.staggerTo=function(i,r,a,o,l,c,h){return a.duration=r,a.stagger=a.stagger||o,a.onComplete=c,a.onCompleteParams=h,a.parent=this,new an(i,a,Ri(this,l)),this},e.staggerFrom=function(i,r,a,o,l,c,h){return a.runBackwards=1,gl(a).immediateRender=ri(a.immediateRender),this.staggerTo(i,r,a,o,l,c,h)},e.staggerFromTo=function(i,r,a,o,l,c,h,d){return o.startAt=a,gl(o).immediateRender=ri(o.immediateRender),this.staggerTo(i,r,o,l,c,h,d)},e.render=function(i,r,a){var o=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,h=i<=0?0:Ke(i),d=this._zTime<0!=i<0&&(this._initted||!c),f,u,g,p,m,x,y,S,v,T,w,_;if(this!==Qe&&h>l&&i>=0&&(h=l),h!==this._tTime||a||d){if(o!==this._time&&c&&(h+=this._time-o,i+=this._time-o),f=h,v=this._start,S=this._ts,x=!S,d&&(c||(o=this._zTime),(i||!r)&&(this._zTime=i)),this._repeat){if(w=this._yoyo,m=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(m*100+i,r,a);if(f=Ke(h%m),h===l?(p=this._repeat,f=c):(T=Ke(h/m),p=~~T,p&&p===T&&(f=c,p--),f>c&&(f=c)),T=Fa(this._tTime,m),!o&&this._tTime&&T!==p&&this._tTime-T*m-this._dur<=0&&(T=p),w&&p&1&&(f=c-f,_=1),p!==T&&!this._lock){var M=w&&T&1,I=M===(w&&p&1);if(p<T&&(M=!M),o=M?0:h%c?c:h,this._lock=1,this.render(o||(_?0:Ke(p*m)),r,!c)._lock=0,this._tTime=h,!r&&this.parent&&_i(this,"onRepeat"),this.vars.repeatRefresh&&!_&&(this.invalidate()._lock=1,T=p),o&&o!==this._time||x!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,I&&(this._lock=2,o=M?c:-1e-4,this.render(o,!0),this.vars.repeatRefresh&&!_&&this.invalidate()),this._lock=0,!this._ts&&!x)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(y=zb(this,Ke(o),Ke(f)),y&&(h-=f-(f=y._start))),this._tTime=h,this._time=f,this._act=!!S,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,o=0),!o&&h&&c&&!r&&!T&&(_i(this,"onStart"),this._tTime!==h))return this;if(f>=o&&i>=0)for(u=this._first;u;){if(g=u._next,(u._act||f>=u._start)&&u._ts&&y!==u){if(u.parent!==this)return this.render(i,r,a);if(u.render(u._ts>0?(f-u._start)*u._ts:(u._dirty?u.totalDuration():u._tDur)+(f-u._start)*u._ts,r,a),f!==this._time||!this._ts&&!x){y=0,g&&(h+=this._zTime=-Fe);break}}u=g}else{u=this._last;for(var R=i<0?i:f;u;){if(g=u._prev,(u._act||R<=u._end)&&u._ts&&y!==u){if(u.parent!==this)return this.render(i,r,a);if(u.render(u._ts>0?(R-u._start)*u._ts:(u._dirty?u.totalDuration():u._tDur)+(R-u._start)*u._ts,r,a||En&&Nd(u)),f!==this._time||!this._ts&&!x){y=0,g&&(h+=this._zTime=R?-Fe:Fe);break}}u=g}}if(y&&!r&&(this.pause(),y.render(f>=o?0:-Fe)._zTime=f>=o?1:-1,this._ts))return this._start=v,uu(this),this.render(i,r,a);this._onUpdate&&!r&&_i(this,"onUpdate",!0),(h===l&&this._tTime>=this.totalDuration()||!h&&o)&&(v===this._start||Math.abs(S)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(h===l&&this._ts>0||!h&&this._ts<0)&&er(this,1),!r&&!(i<0&&!o)&&(h||o||!l)&&(_i(this,h===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom())))}return this},e.add=function(i,r){var a=this;if(Rs(r)||(r=Ri(this,r,i)),!(i instanceof bl)){if(On(i))return i.forEach(function(o){return a.add(o,r)}),this;if(dn(i))return this.addLabel(i,r);if(en(i))i=an.delayedCall(0,i);else return this}return this!==i?rs(this,i,r):this},e.getChildren=function(i,r,a,o){i===void 0&&(i=!0),r===void 0&&(r=!0),a===void 0&&(a=!0),o===void 0&&(o=-Ci);for(var l=[],c=this._first;c;)c._start>=o&&(c instanceof an?r&&l.push(c):(a&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,r,a)))),c=c._next;return l},e.getById=function(i){for(var r=this.getChildren(1,1,1),a=r.length;a--;)if(r[a].vars.id===i)return r[a]},e.remove=function(i){return dn(i)?this.removeLabel(i):en(i)?this.killTweensOf(i):(i.parent===this&&hu(this,i),i===this._recent&&(this._recent=this._last),Dr(this))},e.totalTime=function(i,r){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Ke(si.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),s.prototype.totalTime.call(this,i,r),this._forcing=0,this):this._tTime},e.addLabel=function(i,r){return this.labels[i]=Ri(this,r),this},e.removeLabel=function(i){return delete this.labels[i],this},e.addPause=function(i,r,a){var o=an.delayedCall(0,r||Ml,a);return o.data="isPause",this._hasPause=1,rs(this,o,Ri(this,i))},e.removePause=function(i){var r=this._first;for(i=Ri(this,i);r;)r._start===i&&r.data==="isPause"&&er(r),r=r._next},e.killTweensOf=function(i,r,a){for(var o=this.getTweensOf(i,a),l=o.length;l--;)Qs!==o[l]&&o[l].kill(i,r);return this},e.getTweensOf=function(i,r){for(var a=[],o=Pi(i),l=this._first,c=Rs(r),h;l;)l instanceof an?Db(l._targets,o)&&(c?(!Qs||l._initted&&l._ts)&&l.globalTime(0)<=r&&l.globalTime(l.totalDuration())>r:!r||l.isActive())&&a.push(l):(h=l.getTweensOf(o,r)).length&&a.push.apply(a,h),l=l._next;return a},e.tweenTo=function(i,r){r=r||{};var a=this,o=Ri(a,i),l=r,c=l.startAt,h=l.onStart,d=l.onStartParams,f=l.immediateRender,u,g=an.to(a,vi({ease:r.ease||"none",lazy:!1,immediateRender:!1,time:o,overwrite:"auto",duration:r.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale())||Fe,onStart:function(){if(a.pause(),!u){var m=r.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale());g._dur!==m&&Ba(g,m,0,1).render(g._time,!0,!0),u=1}h&&h.apply(g,d||[])}},r));return f?g.render(0):g},e.tweenFromTo=function(i,r,a){return this.tweenTo(r,vi({startAt:{time:Ri(this,i)}},a))},e.recent=function(){return this._recent},e.nextLabel=function(i){return i===void 0&&(i=this._time),Dg(this,Ri(this,i))},e.previousLabel=function(i){return i===void 0&&(i=this._time),Dg(this,Ri(this,i),1)},e.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+Fe)},e.shiftChildren=function(i,r,a){a===void 0&&(a=0);var o=this._first,l=this.labels,c;for(i=Ke(i);o;)o._start>=a&&(o._start+=i,o._end+=i),o=o._next;if(r)for(c in l)l[c]>=a&&(l[c]+=i);return Dr(this)},e.invalidate=function(i){var r=this._first;for(this._lock=0;r;)r.invalidate(i),r=r._next;return s.prototype.invalidate.call(this,i)},e.clear=function(i){i===void 0&&(i=!0);for(var r=this._first,a;r;)a=r._next,this.remove(r),r=a;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),Dr(this)},e.totalDuration=function(i){var r=0,a=this,o=a._last,l=Ci,c,h,d;if(arguments.length)return a.timeScale((a._repeat<0?a.duration():a.totalDuration())/(a.reversed()?-i:i));if(a._dirty){for(d=a.parent;o;)c=o._prev,o._dirty&&o.totalDuration(),h=o._start,h>l&&a._sort&&o._ts&&!a._lock?(a._lock=1,rs(a,o,h-o._delay,1)._lock=0):l=h,h<0&&o._ts&&(r-=h,(!d&&!a._dp||d&&d.smoothChildTiming)&&(a._start+=Ke(h/a._ts),a._time-=h,a._tTime-=h),a.shiftChildren(-h,!1,-1/0),l=0),o._end>r&&o._ts&&(r=o._end),o=c;Ba(a,a===Qe&&a._time>r?a._time:r,1,1),a._dirty=0}return a._tDur},t.updateRoot=function(i){if(Qe._ts&&(Hg(Qe,su(i,Qe)),Gg=si.frame),si.frame>=Rg){Rg+=ai.autoSleep||120;var r=Qe._first;if((!r||!r._ts)&&ai.autoSleep&&si._listeners.length<2){for(;r&&!r._ts;)r=r._next;r||si.sleep()}}},t})(bl);vi(Un.prototype,{_lock:0,_hasPause:0,_forcing:0});var n1=function(t,e,n,i,r,a,o){var l=new Zn(this._pt,t,e,0,1,Gd,null,r),c=0,h=0,d,f,u,g,p,m,x,y;for(l.b=n,l.e=i,n+="",i+="",(x=~i.indexOf("random("))&&(i=ka(i)),a&&(y=[n,i],a(y,t,e),n=y[0],i=y[1]),f=n.match(hd)||[];d=hd.exec(i);)g=d[0],p=i.substring(c,d.index),u?u=(u+1)%5:p.substr(-5)==="rgba("&&(u=1),g!==f[h++]&&(m=parseFloat(f[h-1])||0,l._pt={_next:l._pt,p:p||h===1?p:",",s:m,c:g.charAt(1)==="="?Or(m,g)-m:parseFloat(g)-m,m:u&&u<4?Math.round:0},c=hd.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=o,(Rd.test(i)||x)&&(l.e=0),this._pt=l,l},Fd=function(t,e,n,i,r,a,o,l,c,h){en(i)&&(i=i(r||0,t,a));var d=t[e],f=n!=="get"?n:en(d)?c?t[e.indexOf("set")||!en(t["get"+e.substr(3)])?e:"get"+e.substr(3)](c):t[e]():d,u=en(d)?c?o1:l_:kd,g;if(dn(i)&&(~i.indexOf("random(")&&(i=ka(i)),i.charAt(1)==="="&&(g=Or(f,i)+(wn(f)||0),(g||g===0)&&(i=g))),!h||f!==i||Td)return!isNaN(f*i)&&i!==""?(g=new Zn(this._pt,t,e,+f||0,i-(f||0),typeof d=="boolean"?c1:c_,0,u),c&&(g.fp=c),o&&g.modifier(o,this,t),this._pt=g):(!d&&!(e in t)&&cu(e,i),n1.call(this,t,e,f,i,u,l||ai.stringFilter,c))},i1=function(t,e,n,i,r){if(en(t)&&(t=xl(t,r,e,n,i)),!as(t)||t.style&&t.nodeType||On(t)||Fg(t))return dn(t)?xl(t,r,e,n,i):t;var a={},o;for(o in t)a[o]=xl(t[o],r,e,n,i);return a},Bd=function(t,e,n,i,r,a){var o,l,c,h;if(ii[t]&&(o=new ii[t]).init(r,o.rawVars?e[t]:i1(e[t],i,r,a,n),n,i,a)!==!1&&(n._pt=l=new Zn(n._pt,r,t,0,1,o.render,o,0,o.priority),n!==Ua))for(c=n._ptLookup[n._targets.indexOf(r)],h=o._props.length;h--;)c[o._props[h]]=l;return o},Qs,Td,zd=function s(t,e,n){var i=t.vars,r=i.ease,a=i.startAt,o=i.immediateRender,l=i.lazy,c=i.onUpdate,h=i.runBackwards,d=i.yoyoEase,f=i.keyframes,u=i.autoRevert,g=t._dur,p=t._startAt,m=t._targets,x=t.parent,y=x&&x.data==="nested"?x.vars.targets:m,S=t._overwrite==="auto"&&!Ed,v=t.timeline,T=i.easeReverse||d,w,_,M,I,R,N,U,X,D,V,H,z,ot;if(v&&(!f||!r)&&(r="none"),t._ease=Lr(r,vl.ease),t._rEase=T&&(Lr(T)||t._ease),t._from=!v&&!!i.runBackwards,t._from&&(t.ratio=1),!v||f&&!i.stagger){if(X=m[0]?tr(m[0]).harness:0,z=X&&i[X.prop],w=iu(i,Pd),p&&(p._zTime<0&&p.progress(1),e<0&&h&&o&&!u?p.render(-1,!0):p.revert(h&&g?Qh:Pb),p._lazy=0),a){if(er(t._startAt=an.set(m,vi({data:"isStart",overwrite:!1,parent:x,immediateRender:!0,lazy:!p&&ri(l),startAt:null,delay:0,onUpdate:c&&function(){return _i(t,"onUpdate")},stagger:0},a))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(En||!o&&!u)&&t._startAt.revert(Qh),o&&g&&e<=0&&n<=0){e&&(t._zTime=e);return}}else if(h&&g&&!p){if(e&&(o=!1),M=vi({overwrite:!1,data:"isFromStart",lazy:o&&!p&&ri(l),immediateRender:o,stagger:0,parent:x},w),z&&(M[X.prop]=z),er(t._startAt=an.set(m,M)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(En?t._startAt.revert(Qh):t._startAt.render(-1,!0)),t._zTime=e,!o)s(t._startAt,Fe,Fe);else if(!e)return}for(t._pt=t._ptCache=0,l=g&&ri(l)||l&&!g,_=0;_<m.length;_++){if(R=m[_],U=R._gsap||Dd(m)[_]._gsap,t._ptLookup[_]=V={},vd[U.id]&&js.length&&nu(),H=y===m?_:y.indexOf(R),X&&(D=new X).init(R,z||w,t,H,y)!==!1&&(t._pt=I=new Zn(t._pt,R,D.name,0,1,D.render,D,0,D.priority),D._props.forEach(function(J){V[J]=I}),D.priority&&(N=1)),!X||z)for(M in w)ii[M]&&(D=Bd(M,w,t,H,R,y))?D.priority&&(N=1):V[M]=I=Fd.call(t,R,M,"get",w[M],H,y,0,i.stringFilter);t._op&&t._op[_]&&t.kill(R,t._op[_]),S&&t._pt&&(Qs=t,Qe.killTweensOf(R,V,t.globalTime(e)),ot=!t.parent,Qs=0),t._pt&&l&&(vd[U.id]=1)}N&&Vd(t),t._onInit&&t._onInit(t)}t._onUpdate=c,t._initted=(!t._op||t._pt)&&!ot,f&&e<=0&&v.render(Ci,!0,!0)},s1=function(t,e,n,i,r,a,o,l){var c=(t._pt&&t._ptCache||(t._ptCache={}))[e],h,d,f,u;if(!c)for(c=t._ptCache[e]=[],f=t._ptLookup,u=t._targets.length;u--;){if(h=f[u][e],h&&h.d&&h.d._pt)for(h=h.d._pt;h&&h.p!==e&&h.fp!==e;)h=h._next;if(!h)return Td=1,t.vars[e]="+=0",zd(t,o),Td=0,l?yl(e+" not eligible for reset. Try splitting into individual properties"):1;c.push(h)}for(u=c.length;u--;)d=c[u],h=d._pt||d,h.s=(i||i===0)&&!r?i:h.s+(i||0)+a*h.c,h.c=n-h.s,d.e&&(d.e=nn(n)+wn(d.e)),d.b&&(d.b=h.s+wn(d.b))},r1=function(t,e){var n=t[0]?tr(t[0]).harness:0,i=n&&n.aliases,r,a,o,l;if(!i)return e;r=Oa({},e);for(a in i)if(a in r)for(l=i[a].split(","),o=l.length;o--;)r[l[o]]=r[a];return r},a1=function(t,e,n,i){var r=e.ease||i||"power1.inOut",a,o;if(On(e))o=n[t]||(n[t]=[]),e.forEach(function(l,c){return o.push({t:c/(e.length-1)*100,v:l,e:r})});else for(a in e)o=n[a]||(n[a]=[]),a==="ease"||o.push({t:parseFloat(t),v:e[a],e:r})},xl=function(t,e,n,i,r){return en(t)?t.call(e,n,i,r):dn(t)&&~t.indexOf("random(")?ka(t):t},au=Id+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",o_={};Yn(au+",id,stagger,delay,duration,paused,scrollTrigger",function(s){return o_[s]=1});au=au.split(",");var an=(function(s){Ug(t,s);function t(n,i,r,a){var o;typeof i=="number"&&(r.duration=i,i=r,r=null),o=s.call(this,a?i:gl(i))||this;var l=o.vars,c=l.duration,h=l.delay,d=l.immediateRender,f=l.stagger,u=l.overwrite,g=l.keyframes,p=l.defaults,m=l.scrollTrigger,x=i.parent||Qe,y=(On(n)||Fg(n)?Rs(n[0]):"length"in i)?[n]:Pi(n),S,v,T,w,_,M,I,R;if(o._targets=y.length?Dd(y):yl("GSAP target "+n+" not found. https://gsap.com",!ai.nullTargetWarn)||[],o._ptLookup=[],o._overwrite=u,g||f||Kh(c)||Kh(h)){i=o.vars;var N=i.easeReverse||i.yoyoEase;if(S=o.timeline=new Un({data:"nested",defaults:p||{},targets:x&&x.data==="nested"?x.vars.targets:y}),S.kill(),S.parent=S._dp=ws(o),S._start=0,f||Kh(c)||Kh(h)){if(w=y.length,I=f&&Kg(f),as(f))for(_ in f)~au.indexOf(_)&&(R||(R={}),R[_]=f[_]);for(v=0;v<w;v++)T=iu(i,o_),T.stagger=0,N&&(T.easeReverse=N),R&&Oa(T,R),M=y[v],T.duration=+xl(c,ws(o),v,M,y),T.delay=(+xl(h,ws(o),v,M,y)||0)-o._delay,!f&&w===1&&T.delay&&(o._delay=h=T.delay,o._start+=h,T.delay=0),S.to(M,T,I?I(v,M,y):0),S._ease=Ee.none;S.duration()?c=h=0:o.timeline=0}else if(g){gl(vi(S.vars.defaults,{ease:"none"})),S._ease=Lr(g.ease||i.ease||"none");var U=0,X,D,V;if(On(g))g.forEach(function(H){return S.to(y,H,">")}),S.duration();else{T={};for(_ in g)_==="ease"||_==="easeEach"||a1(_,g[_],T,g.easeEach);for(_ in T)for(X=T[_].sort(function(H,z){return H.t-z.t}),U=0,v=0;v<X.length;v++)D=X[v],V={ease:D.e,duration:(D.t-(v?X[v-1].t:0))/100*c},V[_]=D.v,S.to(y,V,U),U+=V.duration;S.duration()<c&&S.to({},{duration:c-S.duration()})}}c||o.duration(c=S.duration())}else o.timeline=0;return u===!0&&!Ed&&(Qs=ws(o),Qe.killTweensOf(y),Qs=0),rs(x,ws(o),r),i.reversed&&o.reverse(),i.paused&&o.paused(!0),(d||!c&&!g&&o._start===Ke(x._time)&&ri(d)&&Ob(ws(o))&&x.data!=="nested")&&(o._tTime=-Fe,o.render(Math.max(0,-h)||0)),m&&Yg(ws(o),m),o}var e=t.prototype;return e.render=function(i,r,a){var o=this._time,l=this._tDur,c=this._dur,h=i<0,d=i>l-Fe&&!h?l:i<Fe?0:i,f,u,g,p,m,x,y,S;if(!c)Bb(this,i,r,a);else if(d!==this._tTime||!i||a||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==h||this._lazy){if(f=d,S=this.timeline,this._repeat){if(p=c+this._rDelay,this._repeat<-1&&h)return this.totalTime(p*100+i,r,a);if(f=Ke(d%p),d===l?(g=this._repeat,f=c):(m=Ke(d/p),g=~~m,g&&g===m?(f=c,g--):f>c&&(f=c)),x=this._yoyo&&g&1,x&&(f=c-f),m=Fa(this._tTime,p),f===o&&!a&&this._initted&&g===m)return this._tTime=d,this;g!==m&&this.vars.repeatRefresh&&!x&&!this._lock&&f!==p&&this._initted&&(this._lock=a=1,this.render(Ke(p*g),!0).invalidate()._lock=0)}if(!this._initted){if(Zg(this,h?i:f,a,r,d))return this._tTime=0,this;if(o!==this._time&&!(a&&this.vars.repeatRefresh&&g!==m))return this;if(c!==this._dur)return this.render(i,r,a)}if(this._rEase){var v=f<o;if(v!==this._inv){var T=v?o:c-o;this._inv=v,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=o,this._invRecip=T?(v?-1:1)/T:0,this._invScale=v?-this.ratio:1-this.ratio,this._invEase=v?this._rEase:this._ease}this.ratio=y=this._invRatio+this._invScale*this._invEase((f-this._invTime)*this._invRecip)}else this.ratio=y=this._ease(f/c);if(this._from&&(this.ratio=y=1-y),this._tTime=d,this._time=f,!this._act&&this._ts&&(this._act=1,this._lazy=0),!o&&d&&!r&&!m&&(_i(this,"onStart"),this._tTime!==d))return this;for(u=this._pt;u;)u.r(y,u.d),u=u._next;S&&S.render(i<0?i:S._dur*S._ease(f/this._dur),r,a)||this._startAt&&(this._zTime=i),this._onUpdate&&!r&&(h&&yd(this,i,r,a),_i(this,"onUpdate")),this._repeat&&g!==m&&this.vars.onRepeat&&!r&&this.parent&&_i(this,"onRepeat"),(d===this._tDur||!d)&&this._tTime===d&&(h&&!this._onUpdate&&yd(this,i,!0,!0),(i||!c)&&(d===this._tDur&&this._ts>0||!d&&this._ts<0)&&er(this,1),!r&&!(h&&!o)&&(d||o||x)&&(_i(this,d===l?"onComplete":"onReverseComplete",!0),this._prom&&!(d<l&&this.timeScale()>0)&&this._prom()))}return this},e.targets=function(){return this._targets},e.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),s.prototype.invalidate.call(this,i)},e.resetTo=function(i,r,a,o,l){Sl||si.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),h;return this._initted||zd(this,c),h=this._ease(c/this._dur),s1(this,i,r,a,o,h,c,l)?this.resetTo(i,r,a,o,1):(fu(this,0),this.parent||Xg(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function(i,r){if(r===void 0&&(r="all"),!i&&(!r||r==="all"))return this._lazy=this._pt=0,this.parent?pl(this):this.scrollTrigger&&this.scrollTrigger.kill(!!En),this;if(this.timeline){var a=this.timeline.totalDuration();return this.timeline.killTweensOf(i,r,Qs&&Qs.vars.overwrite!==!0)._first||pl(this),this.parent&&a!==this.timeline.totalDuration()&&Ba(this,this._dur*this.timeline._tDur/a,0,1),this}var o=this._targets,l=i?Pi(i):o,c=this._ptLookup,h=this._pt,d,f,u,g,p,m,x;if((!r||r==="all")&&Nb(o,l))return r==="all"&&(this._pt=0),pl(this);for(d=this._op=this._op||[],r!=="all"&&(dn(r)&&(p={},Yn(r,function(y){return p[y]=1}),r=p),r=r1(o,r)),x=o.length;x--;)if(~l.indexOf(o[x])){f=c[x],r==="all"?(d[x]=r,g=f,u={}):(u=d[x]=d[x]||{},g=r);for(p in g)m=f&&f[p],m&&((!("kill"in m.d)||m.d.kill(p)===!0)&&hu(this,m,"_pt"),delete f[p]),u!=="all"&&(u[p]=1)}return this._initted&&!this._pt&&h&&pl(this),this},t.to=function(i,r){return new t(i,r,arguments[2])},t.from=function(i,r){return _l(1,arguments)},t.delayedCall=function(i,r,a,o){return new t(r,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:r,onReverseComplete:r,onCompleteParams:a,onReverseCompleteParams:a,callbackScope:o})},t.fromTo=function(i,r,a){return _l(2,arguments)},t.set=function(i,r){return r.duration=0,r.repeatDelay||(r.repeat=0),new t(i,r)},t.killTweensOf=function(i,r,a){return Qe.killTweensOf(i,r,a)},t})(bl);vi(an.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Yn("staggerTo,staggerFrom,staggerFromTo",function(s){an[s]=function(){var t=new Un,e=Md.call(arguments,0);return e.splice(s==="staggerFromTo"?5:4,0,0),t[s].apply(t,e)}});var kd=function(t,e,n){return t[e]=n},l_=function(t,e,n){return t[e](n)},o1=function(t,e,n,i){return t[e](i.fp,n)},l1=function(t,e,n){return t.setAttribute(e,n)},du=function(t,e){return en(t[e])?l_:lu(t[e])&&t.setAttribute?l1:kd},c_=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e6)/1e6,e)},c1=function(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},Gd=function(t,e){var n=e._pt,i="";if(!t&&e.b)i=e.b;else if(t===1&&e.e)i=e.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*t):Math.round((n.s+n.c*t)*1e4)/1e4)+i,n=n._next;i+=e.c}e.set(e.t,e.p,i,e)},Hd=function(t,e){for(var n=e._pt;n;)n.r(t,n.d),n=n._next},h1=function(t,e,n,i){for(var r=this._pt,a;r;)a=r._next,r.p===i&&r.modifier(t,e,n),r=a},u1=function(t){for(var e=this._pt,n,i;e;)i=e._next,e.p===t&&!e.op||e.op===t?hu(this,e,"_pt"):e.dep||(n=1),e=i;return!n},f1=function(t,e,n,i){i.mSet(t,e,i.m.call(i.tween,n,i.mt),i)},Vd=function(t){for(var e=t._pt,n,i,r,a;e;){for(n=e._next,i=r;i&&i.pr>e.pr;)i=i._next;(e._prev=i?i._prev:a)?e._prev._next=e:r=e,(e._next=i)?i._prev=e:a=e,e=n}t._pt=r},Zn=(function(){function s(e,n,i,r,a,o,l,c,h){this.t=n,this.s=r,this.c=a,this.p=i,this.r=o||c_,this.d=l||this,this.set=c||kd,this.pr=h||0,this._next=e,e&&(e._prev=this)}var t=s.prototype;return t.modifier=function(n,i,r){this.mSet=this.mSet||this.set,this.set=f1,this.m=n,this.mt=r,this.tween=i},s})();Yn(Id+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(s){return Pd[s]=1});xi.TweenMax=xi.TweenLite=an;xi.TimelineLite=xi.TimelineMax=Un;Qe=new Un({sortChildren:!1,defaults:vl,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});ai.stringFilter=Ud;var Nr=[],tu={},d1=[],Ng=0,p1=0,md=function(t){return(tu[t]||d1).map(function(e){return e()})},Tl=function(){var t=Date.now(),e=[];t-Ng>2&&(md("matchMediaInit"),Nr.forEach(function(n){var i=n.queries,r=n.conditions,a,o,l,c;for(o in i)a=ss.matchMedia(i[o]).matches,a&&(l=1),a!==r[o]&&(r[o]=a,c=1);c&&(n.revert(),l&&e.push(n))}),md("matchMediaRevert"),e.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),Ng=t,md("matchMedia"))},h_=(function(){function s(e,n){this.selector=n&&Sd(n),this.data=[],this._r=[],this.isReverted=!1,this.id=p1++,e&&this.add(e)}var t=s.prototype;return t.add=function(n,i,r){en(n)&&(r=i,i=n,n=en);var a=this,o=function(){var c=qe,h=a.selector,d;return c&&c!==a&&c.data.push(a),r&&(a.selector=Sd(r)),qe=a,d=i.apply(a,arguments),en(d)&&a._r.push(d),qe=c,a.selector=h,a.isReverted=!1,d};return a.last=o,n===en?o(a,function(l){return a.add(null,l)}):n?a[n]=o:o},t.ignore=function(n){var i=qe;qe=null,n(this),qe=i},t.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof s?n.push.apply(n,i.getTweens()):i instanceof an&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(n,i){var r=this;if(n?(function(){for(var o=r.getTweens(),l=r.data.length,c;l--;)c=r.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(h){return o.splice(o.indexOf(h),1)}));for(o.map(function(h){return{g:h._dur||h._delay||h._sat&&!h._sat.vars.immediateRender?h.globalTime(0):-1/0,t:h}}).sort(function(h,d){return d.g-h.g||-1/0}).forEach(function(h){return h.t.revert(n)}),l=r.data.length;l--;)c=r.data[l],c instanceof Un?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof an)&&c.revert&&c.revert(n);r._r.forEach(function(h){return h(n,r)}),r.isReverted=!0})():this.data.forEach(function(o){return o.kill&&o.kill()}),this.clear(),i){for(var a=Nr.length;a--;)Nr[a].id===this.id&&Nr.splice(a,1);this._mqs&&this._mqs.forEach(function(o){return o.removeListener?o.removeListener(Tl):o.removeEventListener("change",Tl)}),this._mqs=null}},t.revert=function(n){this.kill(n||{})},s})(),m1=(function(){function s(e){this.contexts=[],this.scope=e,qe&&qe.data.push(this)}var t=s.prototype;return t.add=function(n,i,r){as(n)||(n={matches:n});var a=new h_(0,r||this.scope),o=a.conditions={},l,c,h;qe&&!a.selector&&(a.selector=qe.selector),this.contexts.push(a),i=a.add("onMatch",i),a.queries=n;for(c in n)c==="all"?h=1:(l=ss.matchMedia(n[c]),l&&(Nr.indexOf(a)<0&&Nr.push(a),(o[c]=l.matches)&&(h=1),l.addListener?l.addListener(Tl):l.addEventListener("change",Tl),(a._mqs||(a._mqs=[])).push(l)));return h&&i(a,function(d){return a.add(null,d)}),this},t.revert=function(n){this.kill(n||{})},t.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},s})(),ou={registerPlugin:function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];e.forEach(function(i){return i_(i)})},timeline:function(t){return new Un(t)},getTweensOf:function(t,e){return Qe.getTweensOf(t,e)},getProperty:function(t,e,n,i){dn(t)&&(t=Pi(t)[0]);var r=tr(t||{}).get,a=n?Wg:Vg;return n==="native"&&(n=""),t&&(e?a((ii[e]&&ii[e].get||r)(t,e,n,i)):function(o,l,c){return a((ii[o]&&ii[o].get||r)(t,o,l,c))})},quickSetter:function(t,e,n){if(t=Pi(t),t.length>1){var i=t.map(function(h){return Fn.quickSetter(h,e,n)}),r=i.length;return function(h){for(var d=r;d--;)i[d](h)}}t=t[0]||{};var a=ii[e],o=tr(t),l=o.harness&&(o.harness.aliases||{})[e]||e,c=a?function(h){var d=new a;Ua._pt=0,d.init(t,n?h+n:h,Ua,0,[t]),d.render(1,d),Ua._pt&&Hd(1,Ua)}:o.set(t,l);return a?c:function(h){return c(t,l,n?h+n:h,o,1)}},quickTo:function(t,e,n){var i,r=Fn.to(t,vi((i={},i[e]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),a=function(l,c,h){return r.resetTo(e,l,c,h)};return a.tween=r,a},isTweening:function(t){return Qe.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=Lr(t.ease,vl.ease)),Cg(vl,t||{})},config:function(t){return Cg(ai,t||{})},registerEffect:function(t){var e=t.name,n=t.effect,i=t.plugins,r=t.defaults,a=t.extendTimeline;(i||"").split(",").forEach(function(o){return o&&!ii[o]&&!xi[o]&&yl(e+" effect requires "+o+" plugin.")}),ud[e]=function(o,l,c){return n(Pi(o),vi(l||{},r),c)},a&&(Un.prototype[e]=function(o,l,c){return this.add(ud[e](o,as(l)?l:(c=l)&&{},this),c)})},registerEase:function(t,e){Ee[t]=Lr(e)},parseEase:function(t,e){return arguments.length?Lr(t,e):Ee},getById:function(t){return Qe.getById(t)},exportRoot:function(t,e){t===void 0&&(t={});var n=new Un(t),i,r;for(n.smoothChildTiming=ri(t.smoothChildTiming),Qe.remove(n),n._dp=0,n._time=n._tTime=Qe._time,i=Qe._first;i;)r=i._next,(e||!(!i._dur&&i instanceof an&&i.vars.onComplete===i._targets[0]))&&rs(n,i,i._start-i._delay),i=r;return rs(Qe,n,0),n},context:function(t,e){return t?new h_(t,e):qe},matchMedia:function(t){return new m1(t)},matchMediaRefresh:function(){return Nr.forEach(function(t){var e=t.conditions,n,i;for(i in e)e[i]&&(e[i]=!1,n=1);n&&t.revert()})||Tl()},addEventListener:function(t,e){var n=tu[t]||(tu[t]=[]);~n.indexOf(e)||n.push(e)},removeEventListener:function(t,e){var n=tu[t],i=n&&n.indexOf(e);i>=0&&n.splice(i,1)},utils:{wrap:qb,wrapYoyo:Yb,distribute:Kg,random:jg,snap:Qg,normalize:Xb,getUnit:wn,clamp:Gb,splitColor:s_,toArray:Pi,selector:Sd,mapRange:e_,pipe:Vb,unitize:Wb,interpolate:Zb,shuffle:$g},install:zg,effects:ud,ticker:si,updateRoot:Un.updateRoot,plugins:ii,globalTimeline:Qe,core:{PropTween:Zn,globals:kg,Tween:an,Timeline:Un,Animation:bl,getCache:tr,_removeLinkedListItem:hu,reverting:function(){return En},context:function(t){return t&&qe&&(qe.data.push(t),t._ctx=qe),qe},suppressOverwrites:function(t){return Ed=t}}};Yn("to,from,fromTo,delayedCall,set,killTweensOf",function(s){return ou[s]=an[s]});si.add(Un.updateRoot);Ua=ou.to({},{duration:0});var g1=function(t,e){for(var n=t._pt;n&&n.p!==e&&n.op!==e&&n.fp!==e;)n=n._next;return n},_1=function(t,e){var n=t._targets,i,r,a;for(i in e)for(r=n.length;r--;)a=t._ptLookup[r][i],a&&(a=a.d)&&(a._pt&&(a=g1(a,i)),a&&a.modifier&&a.modifier(e[i],t,n[r],i))},gd=function(t,e){return{name:t,headless:1,rawVars:1,init:function(i,r,a){a._onInit=function(o){var l,c;if(dn(r)&&(l={},Yn(r,function(h){return l[h]=1}),r=l),e){l={};for(c in r)l[c]=e(r[c]);r=l}_1(o,r)}}}},Fn=ou.registerPlugin({name:"attr",init:function(t,e,n,i,r){var a,o,l;this.tween=n;for(a in e)l=t.getAttribute(a)||"",o=this.add(t,"setAttribute",(l||0)+"",e[a],i,r,0,0,a),o.op=a,o.b=l,this._props.push(a)},render:function(t,e){for(var n=e._pt;n;)En?n.set(n.t,n.p,n.b,n):n.r(t,n.d),n=n._next}},{name:"endArray",headless:1,init:function(t,e){for(var n=e.length;n--;)this.add(t,n,t[n]||0,e[n],0,0,0,0,0,1)}},gd("roundProps",bd),gd("modifiers"),gd("snap",Qg))||ou;an.version=Un.version=Fn.version="3.15.1";Bg=1;wd()&&za();var x1=Ee.Power0,v1=Ee.Power1,y1=Ee.Power2,M1=Ee.Power3,S1=Ee.Power4,b1=Ee.Linear,T1=Ee.Quad,E1=Ee.Cubic,w1=Ee.Quart,A1=Ee.Quint,R1=Ee.Strong,C1=Ee.Elastic,P1=Ee.Back,I1=Ee.SteppedEase,D1=Ee.Bounce,L1=Ee.Sine,N1=Ee.Expo,U1=Ee.Circ;var u_,ir,Ha,Jd,Gr,O1,f_,$d,F1=function(){return typeof window<"u"},Ps={},kr=180/Math.PI,Va=Math.PI/180,Ga=Math.atan2,d_=1e8,Kd=/([A-Z])/g,B1=/(left|right|width|margin|padding|x)/i,z1=/[\s,\(]\S/,os={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Xd=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},k1=function(t,e){return e.set(e.t,e.p,t===1?e.e:Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},G1=function(t,e){return e.set(e.t,e.p,t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},H1=function(t,e){return e.set(e.t,e.p,t===1?e.e:t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},V1=function(t,e){var n=e.s+e.c*t;e.set(e.t,e.p,~~(n+(n<0?-.5:.5))+e.u,e)},M_=function(t,e){return e.set(e.t,e.p,t?e.e:e.b,e)},S_=function(t,e){return e.set(e.t,e.p,t!==1?e.b:e.e,e)},W1=function(t,e,n){return t.style[e]=n},X1=function(t,e,n){return t.style.setProperty(e,n)},q1=function(t,e,n){return t._gsap[e]=n},Y1=function(t,e,n){return t._gsap.scaleX=t._gsap.scaleY=n},Z1=function(t,e,n,i,r){var a=t._gsap;a.scaleX=a.scaleY=n,a.renderTransform(r,a)},J1=function(t,e,n,i,r){var a=t._gsap;a[e]=n,a.renderTransform(r,a)},je="transform",oi=je+"Origin",$1=function s(t,e){var n=this,i=this.target,r=i.style,a=i._gsap;if(t in Ps&&r){if(this.tfm=this.tfm||{},t!=="transform")t=os[t]||t,~t.indexOf(",")?t.split(",").forEach(function(o){return n.tfm[o]=Cs(i,o)}):this.tfm[t]=a.x?a[t]:Cs(i,t),t===oi&&(this.tfm.zOrigin=a.zOrigin);else return os.transform.split(",").forEach(function(o){return s.call(n,o,e)});if(this.props.indexOf(je)>=0)return;a.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(oi,e,"")),t=je}(r||e)&&this.props.push(t,e,r[t])},b_=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},K1=function(){var t=this.props,e=this.target,n=e.style,i=e._gsap,r,a;for(r=0;r<t.length;r+=3)t[r+1]?t[r+1]===2?e[t[r]](t[r+2]):e[t[r]]=t[r+2]:t[r+2]?n[t[r]]=t[r+2]:n.removeProperty(t[r].substr(0,2)==="--"?t[r]:t[r].replace(Kd,"-$1").toLowerCase());if(this.tfm){for(a in this.tfm)i[a]=this.tfm[a];i.svg&&(i.renderTransform(),e.setAttribute("data-svg-origin",this.svgo||"")),r=$d(),(!r||!r.isStart)&&!n[je]&&(b_(n),i.zOrigin&&n[oi]&&(n[oi]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},T_=function(t,e){var n={target:t,props:[],revert:K1,save:$1};return t._gsap||Fn.core.getCache(t),e&&t.style&&t.nodeType&&e.split(",").forEach(function(i){return n.save(i)}),n},E_,qd=function(t,e){var n=ir.createElementNS?ir.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):ir.createElement(t);return n&&n.style?n:ir.createElement(t)},yi=function s(t,e,n){var i=getComputedStyle(t);return i[e]||i.getPropertyValue(e.replace(Kd,"-$1").toLowerCase())||i.getPropertyValue(e)||!n&&s(t,Wa(e)||e,1)||""},p_="O,Moz,ms,Ms,Webkit".split(","),Wa=function(t,e,n){var i=e||Gr,r=i.style,a=5;if(t in r&&!n)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);a--&&!(p_[a]+t in r););return a<0?null:(a===3?"ms":a>=0?p_[a]:"")+t},Yd=function(){F1()&&window.document&&(u_=window,ir=u_.document,Ha=ir.documentElement,Gr=qd("div")||{style:{}},O1=qd("div"),je=Wa(je),oi=je+"Origin",Gr.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",E_=!!Wa("perspective"),$d=Fn.core.reverting,Jd=1)},m_=function(t){var e=t.ownerSVGElement,n=qd("svg",e&&e.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=t.cloneNode(!0),r;i.style.display="block",n.appendChild(i),Ha.appendChild(n);try{r=i.getBBox()}catch{}return n.removeChild(i),Ha.removeChild(n),r},g_=function(t,e){for(var n=e.length;n--;)if(t.hasAttribute(e[n]))return t.getAttribute(e[n])},w_=function(t){var e,n;try{e=t.getBBox()}catch{e=m_(t),n=1}return e&&(e.width||e.height)||n||(e=m_(t)),e&&!e.width&&!e.x&&!e.y?{x:+g_(t,["x","cx","x1"])||0,y:+g_(t,["y","cy","y1"])||0,width:0,height:0}:e},A_=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&w_(t))},rr=function(t,e){if(e){var n=t.style,i;e in Ps&&e!==oi&&(e=je),n.removeProperty?(i=e.substr(0,2),(i==="ms"||e.substr(0,6)==="webkit")&&(e="-"+e),n.removeProperty(i==="--"?e:e.replace(Kd,"-$1").toLowerCase())):n.removeAttribute(e)}},sr=function(t,e,n,i,r,a){var o=new Zn(t._pt,e,n,0,1,a?S_:M_);return t._pt=o,o.b=i,o.e=r,t._props.push(n),o},__={deg:1,rad:1,turn:1},Q1={grid:1,flex:1},ar=function s(t,e,n,i){var r=parseFloat(n)||0,a=(n+"").trim().substr((r+"").length)||"px",o=Gr.style,l=B1.test(e),c=t.tagName.toLowerCase()==="svg",h=(c?"client":"offset")+(l?"Width":"Height"),d=100,f=i==="px",u=i==="%",g,p,m,x;if(i===a||!r||__[i]||__[a])return r;if(a!=="px"&&!f&&(r=s(t,e,n,"px")),x=t.getCTM&&A_(t),(u||a==="%")&&(Ps[e]||~e.indexOf("adius")))return g=x?t.getBBox()[l?"width":"height"]:t[h],nn(u?r/g*d:r/100*g);if(o[l?"width":"height"]=d+(f?a:i),p=i!=="rem"&&~e.indexOf("adius")||i==="em"&&t.appendChild&&!c?t:t.parentNode,x&&(p=(t.ownerSVGElement||{}).parentNode),(!p||p===ir||!p.appendChild)&&(p=ir.body),m=p._gsap,m&&u&&m.width&&l&&m.time===si.time&&!m.uncache)return nn(r/m.width*d);if(u&&(e==="height"||e==="width")){var y=t.style[e];t.style[e]=d+i,g=t[h],y?t.style[e]=y:rr(t,e)}else(u||a==="%")&&!Q1[yi(p,"display")]&&(o.position=yi(t,"position")),p===t&&(o.position="static"),p.appendChild(Gr),g=Gr[h],p.removeChild(Gr),o.position="absolute";return l&&u&&(m=tr(p),m.time=si.time,m.width=p[h]),nn(f?g*r/d:g&&r?d/g*r:0)},Cs=function(t,e,n,i){var r;return Jd||Yd(),e in os&&e!=="transform"&&(e=os[e],~e.indexOf(",")&&(e=e.split(",")[0])),Ps[e]&&e!=="transform"?(r=Rl(t,i),r=e!=="transformOrigin"?r[e]:r.svg?r.origin:mu(yi(t,oi))+" "+r.zOrigin+"px"):(r=t.style[e],(!r||r==="auto"||i||~(r+"").indexOf("calc("))&&(r=pu[e]&&pu[e](t,e,n)||yi(t,e)||Ld(t,e)||(e==="opacity"?1:0))),n&&!~(r+"").trim().indexOf(" ")?ar(t,e,r,n)+n:r},j1=function(t,e,n,i){if(!n||n==="none"){var r=Wa(e,t,1),a=r&&yi(t,r,1);a&&a!==n?(e=r,n=a):e==="borderColor"&&(n=yi(t,"borderTopColor"))}var o=new Zn(this._pt,t.style,e,0,1,Gd),l=0,c=0,h,d,f,u,g,p,m,x,y,S,v,T;if(o.b=n,o.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=yi(t,i.substring(4,i.indexOf(")")))),i==="auto"&&(p=t.style[e],t.style[e]=i,i=yi(t,e)||i,p?t.style[e]=p:rr(t,e)),h=[n,i],Ud(h),n=h[0],i=h[1],f=n.match(Ur)||[],T=i.match(Ur)||[],T.length){for(;d=Ur.exec(i);)m=d[0],y=i.substring(l,d.index),g?g=(g+1)%5:(y.substr(-5)==="rgba("||y.substr(-5)==="hsla(")&&(g=1),m!==(p=f[c++]||"")&&(u=parseFloat(p)||0,v=p.substr((u+"").length),m.charAt(1)==="="&&(m=Or(u,m)+v),x=parseFloat(m),S=m.substr((x+"").length),l=Ur.lastIndex-S.length,S||(S=S||ai.units[e]||v,l===i.length&&(i+=S,o.e+=S)),v!==S&&(u=ar(t,e,p,S)||0),o._pt={_next:o._pt,p:y||c===1?y:",",s:u,c:x-u,m:g&&g<4||e==="zIndex"?Math.round:0});o.c=l<i.length?i.substring(l,i.length):""}else o.r=e==="display"&&i==="none"?S_:M_;return Rd.test(i)&&(o.e=0),this._pt=o,o},x_={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},tT=function(t){var e=t.split(" "),n=e[0],i=e[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(t=n,n=i,i=t),e[0]=x_[n]||n,e[1]=x_[i]||i,e.join(" ")},eT=function(t,e){if(e.tween&&e.tween._time===e.tween._dur){var n=e.t,i=n.style,r=e.u,a=n._gsap,o,l,c;if(r==="all"||r===!0)i.cssText="",l=1;else for(r=r.split(","),c=r.length;--c>-1;)o=r[c],Ps[o]&&(l=1,o=o==="transformOrigin"?oi:je),rr(n,o);l&&(rr(n,je),a&&(a.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",Rl(n,1),a.uncache=1,b_(i)))}},pu={clearProps:function(t,e,n,i,r){if(r.data!=="isFromStart"){var a=t._pt=new Zn(t._pt,e,n,0,0,eT);return a.u=i,a.pr=-10,a.tween=r,t._props.push(n),1}}},Al=[1,0,0,1,0,0],R_={},C_=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},v_=function(t){var e=yi(t,je);return C_(e)?Al:e.substr(7).match(Ad).map(nn)},Qd=function(t,e){var n=t._gsap||tr(t),i=t.style,r=v_(t),a,o,l,c;return n.svg&&t.getAttribute("transform")?(l=t.transform.baseVal.consolidate().matrix,r=[l.a,l.b,l.c,l.d,l.e,l.f],r.join(",")==="1,0,0,1,0,0"?Al:r):(r===Al&&!t.offsetParent&&t!==Ha&&!n.svg&&(l=i.display,i.display="block",a=t.parentNode,(!a||!t.offsetParent&&!t.getBoundingClientRect().width)&&(c=1,o=t.nextElementSibling,Ha.appendChild(t)),r=v_(t),l?i.display=l:rr(t,"display"),c&&(o?a.insertBefore(t,o):a?a.appendChild(t):Ha.removeChild(t))),e&&r.length>6?[r[0],r[1],r[4],r[5],r[12],r[13]]:r)},Zd=function(t,e,n,i,r,a){var o=t._gsap,l=r||Qd(t,!0),c=o.xOrigin||0,h=o.yOrigin||0,d=o.xOffset||0,f=o.yOffset||0,u=l[0],g=l[1],p=l[2],m=l[3],x=l[4],y=l[5],S=e.split(" "),v=parseFloat(S[0])||0,T=parseFloat(S[1])||0,w,_,M,I;n?l!==Al&&(_=u*m-g*p)&&(M=v*(m/_)+T*(-p/_)+(p*y-m*x)/_,I=v*(-g/_)+T*(u/_)-(u*y-g*x)/_,v=M,T=I):(w=w_(t),v=w.x+(~S[0].indexOf("%")?v/100*w.width:v),T=w.y+(~(S[1]||S[0]).indexOf("%")?T/100*w.height:T)),i||i!==!1&&o.smooth?(x=v-c,y=T-h,o.xOffset=d+(x*u+y*p)-x,o.yOffset=f+(x*g+y*m)-y):o.xOffset=o.yOffset=0,o.xOrigin=v,o.yOrigin=T,o.smooth=!!i,o.origin=e,o.originIsAbsolute=!!n,t.style[oi]="0px 0px",a&&(sr(a,o,"xOrigin",c,v),sr(a,o,"yOrigin",h,T),sr(a,o,"xOffset",d,o.xOffset),sr(a,o,"yOffset",f,o.yOffset)),t.setAttribute("data-svg-origin",v+" "+T)},Rl=function(t,e){var n=t._gsap||new Od(t);if("x"in n&&!e&&!n.uncache)return n;var i=t.style,r=n.scaleX<0,a="px",o="deg",l=getComputedStyle(t),c=yi(t,oi)||"0",h,d,f,u,g,p,m,x,y,S,v,T,w,_,M,I,R,N,U,X,D,V,H,z,ot,J,P,Q,Nt,Gt,j,Mt;return h=d=f=p=m=x=y=S=v=0,u=g=1,n.svg=!!(t.getCTM&&A_(t)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[je]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[je]!=="none"?l[je]:"")),i.scale=i.rotate=i.translate="none"),_=Qd(t,n.svg),n.svg&&(n.uncache?(ot=t.getBBox(),c=n.xOrigin-ot.x+"px "+(n.yOrigin-ot.y)+"px",z=""):z=!e&&t.getAttribute("data-svg-origin"),Zd(t,z||c,!!z||n.originIsAbsolute,n.smooth!==!1,_)),T=n.xOrigin||0,w=n.yOrigin||0,_!==Al&&(N=_[0],U=_[1],X=_[2],D=_[3],h=V=_[4],d=H=_[5],_.length===6?(u=Math.sqrt(N*N+U*U),g=Math.sqrt(D*D+X*X),p=N||U?Ga(U,N)*kr:0,y=X||D?Ga(X,D)*kr+p:0,y&&(g*=Math.abs(Math.cos(y*Va))),n.svg&&(h-=T-(T*N+w*X),d-=w-(T*U+w*D))):(Mt=_[6],Gt=_[7],P=_[8],Q=_[9],Nt=_[10],j=_[11],h=_[12],d=_[13],f=_[14],M=Ga(Mt,Nt),m=M*kr,M&&(I=Math.cos(-M),R=Math.sin(-M),z=V*I+P*R,ot=H*I+Q*R,J=Mt*I+Nt*R,P=V*-R+P*I,Q=H*-R+Q*I,Nt=Mt*-R+Nt*I,j=Gt*-R+j*I,V=z,H=ot,Mt=J),M=Ga(-X,Nt),x=M*kr,M&&(I=Math.cos(-M),R=Math.sin(-M),z=N*I-P*R,ot=U*I-Q*R,J=X*I-Nt*R,j=D*R+j*I,N=z,U=ot,X=J),M=Ga(U,N),p=M*kr,M&&(I=Math.cos(M),R=Math.sin(M),z=N*I+U*R,ot=V*I+H*R,U=U*I-N*R,H=H*I-V*R,N=z,V=ot),m&&Math.abs(m)+Math.abs(p)>359.9&&(m=p=0,x=180-x),u=nn(Math.sqrt(N*N+U*U+X*X)),g=nn(Math.sqrt(H*H+Mt*Mt)),M=Ga(V,H),y=Math.abs(M)>2e-4?M*kr:0,v=j?1/(j<0?-j:j):0),n.svg&&(z=t.getAttribute("transform"),n.forceCSS=t.setAttribute("transform","")||!C_(yi(t,je)),z&&t.setAttribute("transform",z))),Math.abs(y)>90&&Math.abs(y)<270&&(r?(u*=-1,y+=p<=0?180:-180,p+=p<=0?180:-180):(g*=-1,y+=y<=0?180:-180)),e=e||n.uncache,n.x=h-((n.xPercent=h&&(!e&&n.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-h)?-50:0)))?t.offsetWidth*n.xPercent/100:0)+a,n.y=d-((n.yPercent=d&&(!e&&n.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-d)?-50:0)))?t.offsetHeight*n.yPercent/100:0)+a,n.z=f+a,n.scaleX=nn(u),n.scaleY=nn(g),n.rotation=nn(p)+o,n.rotationX=nn(m)+o,n.rotationY=nn(x)+o,n.skewX=y+o,n.skewY=S+o,n.transformPerspective=v+a,(n.zOrigin=parseFloat(c.split(" ")[2])||!e&&n.zOrigin||0)&&(i[oi]=mu(c)),n.xOffset=n.yOffset=0,n.force3D=ai.force3D,n.renderTransform=n.svg?iT:E_?P_:nT,n.uncache=0,n},mu=function(t){return(t=t.split(" "))[0]+" "+t[1]},Wd=function(t,e,n){var i=wn(e);return nn(parseFloat(e)+parseFloat(ar(t,"x",n+"px",i)))+i},nT=function(t,e){e.z="0px",e.rotationY=e.rotationX="0deg",e.force3D=0,P_(t,e)},Br="0deg",wl="0px",zr=") ",P_=function(t,e){var n=e||this,i=n.xPercent,r=n.yPercent,a=n.x,o=n.y,l=n.z,c=n.rotation,h=n.rotationY,d=n.rotationX,f=n.skewX,u=n.skewY,g=n.scaleX,p=n.scaleY,m=n.transformPerspective,x=n.force3D,y=n.target,S=n.zOrigin,v="",T=x==="auto"&&t&&t!==1||x===!0;if(S&&(d!==Br||h!==Br)){var w=parseFloat(h)*Va,_=Math.sin(w),M=Math.cos(w),I;w=parseFloat(d)*Va,I=Math.cos(w),a=Wd(y,a,_*I*-S),o=Wd(y,o,-Math.sin(w)*-S),l=Wd(y,l,M*I*-S+S)}m!==wl&&(v+="perspective("+m+zr),(i||r)&&(v+="translate("+i+"%, "+r+"%) "),(T||a!==wl||o!==wl||l!==wl)&&(v+=l!==wl||T?"translate3d("+a+", "+o+", "+l+") ":"translate("+a+", "+o+zr),c!==Br&&(v+="rotate("+c+zr),h!==Br&&(v+="rotateY("+h+zr),d!==Br&&(v+="rotateX("+d+zr),(f!==Br||u!==Br)&&(v+="skew("+f+", "+u+zr),(g!==1||p!==1)&&(v+="scale("+g+", "+p+zr),y.style[je]=v||"translate(0, 0)"},iT=function(t,e){var n=e||this,i=n.xPercent,r=n.yPercent,a=n.x,o=n.y,l=n.rotation,c=n.skewX,h=n.skewY,d=n.scaleX,f=n.scaleY,u=n.target,g=n.xOrigin,p=n.yOrigin,m=n.xOffset,x=n.yOffset,y=n.forceCSS,S=parseFloat(a),v=parseFloat(o),T,w,_,M,I;l=parseFloat(l),c=parseFloat(c),h=parseFloat(h),h&&(h=parseFloat(h),c+=h,l+=h),l||c?(l*=Va,c*=Va,T=Math.cos(l)*d,w=Math.sin(l)*d,_=Math.sin(l-c)*-f,M=Math.cos(l-c)*f,c&&(h*=Va,I=Math.tan(c-h),I=Math.sqrt(1+I*I),_*=I,M*=I,h&&(I=Math.tan(h),I=Math.sqrt(1+I*I),T*=I,w*=I)),T=nn(T),w=nn(w),_=nn(_),M=nn(M)):(T=d,M=f,w=_=0),(S&&!~(a+"").indexOf("px")||v&&!~(o+"").indexOf("px"))&&(S=ar(u,"x",a,"px"),v=ar(u,"y",o,"px")),(g||p||m||x)&&(S=nn(S+g-(g*T+p*_)+m),v=nn(v+p-(g*w+p*M)+x)),(i||r)&&(I=u.getBBox(),S=nn(S+i/100*I.width),v=nn(v+r/100*I.height)),I="matrix("+T+","+w+","+_+","+M+","+S+","+v+")",u.setAttribute("transform",I),y&&(u.style[je]=I)},sT=function(t,e,n,i,r){var a=360,o=dn(r),l=parseFloat(r)*(o&&~r.indexOf("rad")?kr:1),c=l-i,h=i+c+"deg",d,f;return o&&(d=r.split("_")[1],d==="short"&&(c%=a,c!==c%(a/2)&&(c+=c<0?a:-a)),d==="cw"&&c<0?c=(c+a*d_)%a-~~(c/a)*a:d==="ccw"&&c>0&&(c=(c-a*d_)%a-~~(c/a)*a)),t._pt=f=new Zn(t._pt,e,n,i,c,k1),f.e=h,f.u="deg",t._props.push(n),f},y_=function(t,e){for(var n in e)t[n]=e[n];return t},rT=function(t,e,n){var i=y_({},n._gsap),r="perspective,force3D,transformOrigin,svgOrigin",a=n.style,o,l,c,h,d,f,u,g;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),a[je]=e,o=Rl(n,1),rr(n,je),n.setAttribute("transform",c)):(c=getComputedStyle(n)[je],a[je]=e,o=Rl(n,1),a[je]=c);for(l in Ps)c=i[l],h=o[l],c!==h&&r.indexOf(l)<0&&(u=wn(c),g=wn(h),d=u!==g?ar(n,l,c,g):parseFloat(c),f=parseFloat(h),t._pt=new Zn(t._pt,o,l,d,f-d,Xd),t._pt.u=g||0,t._props.push(l));y_(o,i)};Yn("padding,margin,Width,Radius",function(s,t){var e="Top",n="Right",i="Bottom",r="Left",a=(t<3?[e,n,i,r]:[e+r,e+n,i+n,i+r]).map(function(o){return t<2?s+o:"border"+o+s});pu[t>1?"border"+s:s]=function(o,l,c,h,d){var f,u;if(arguments.length<4)return f=a.map(function(g){return Cs(o,g,c)}),u=f.join(" "),u.split(f[0]).length===5?f[0]:u;f=(h+"").split(" "),u={},a.forEach(function(g,p){return u[g]=f[p]=f[p]||f[(p-1)/2|0]}),o.init(l,u,d)}});var jd={name:"css",register:Yd,targetTest:function(t){return t.style&&t.nodeType},init:function(t,e,n,i,r){var a=this._props,o=t.style,l=n.vars.startAt,c,h,d,f,u,g,p,m,x,y,S,v,T,w,_,M,I;Jd||Yd(),this.styles=this.styles||T_(t),M=this.styles.props,this.tween=n;for(p in e)if(p!=="autoRound"&&(h=e[p],!(ii[p]&&Bd(p,e,n,i,t,r)))){if(u=typeof h,g=pu[p],u==="function"&&(h=h.call(n,i,t,r),u=typeof h),u==="string"&&~h.indexOf("random(")&&(h=ka(h)),g)g(this,t,p,h,n)&&(_=1);else if(p.substr(0,2)==="--")c=(getComputedStyle(t).getPropertyValue(p)+"").trim(),h+="",As.lastIndex=0,As.test(c)||(m=wn(c),x=wn(h),x?m!==x&&(c=ar(t,p,c,x)+x):m&&(h+=m)),this.add(o,"setProperty",c,h,i,r,0,0,p),a.push(p),M.push(p,0,o[p]);else if(u!=="undefined"){if(l&&p in l?(c=typeof l[p]=="function"?l[p].call(n,i,t,r):l[p],dn(c)&&~c.indexOf("random(")&&(c=ka(c)),wn(c+"")||c==="auto"||(c+=ai.units[p]||wn(Cs(t,p))||""),(c+"").charAt(1)==="="&&(c=Cs(t,p))):c=Cs(t,p),f=parseFloat(c),y=u==="string"&&h.charAt(1)==="="&&h.substr(0,2),y&&(h=h.substr(2)),d=parseFloat(h),p in os&&(p==="autoAlpha"&&(f===1&&Cs(t,"visibility")==="hidden"&&d&&(f=0),M.push("visibility",0,o.visibility),sr(this,o,"visibility",f?"inherit":"hidden",d?"inherit":"hidden",!d)),p!=="scale"&&p!=="transform"&&(p=os[p],~p.indexOf(",")&&(p=p.split(",")[0]))),S=p in Ps,S){if(this.styles.save(p),I=h,u==="string"&&h.substring(0,6)==="var(--"){if(h=yi(t,h.substring(4,h.indexOf(")"))),h.substring(0,5)==="calc("){var R=t.style.perspective;t.style.perspective=h,h=yi(t,"perspective"),R?t.style.perspective=R:rr(t,"perspective")}d=parseFloat(h)}if(v||(T=t._gsap,T.renderTransform&&!e.parseTransform||Rl(t,e.parseTransform),w=e.smoothOrigin!==!1&&T.smooth,v=this._pt=new Zn(this._pt,o,je,0,1,T.renderTransform,T,0,-1),v.dep=1),p==="scale")this._pt=new Zn(this._pt,T,"scaleY",T.scaleY,(y?Or(T.scaleY,y+d):d)-T.scaleY||0,Xd),this._pt.u=0,a.push("scaleY",p),p+="X";else if(p==="transformOrigin"){M.push(oi,0,o[oi]),h=tT(h),T.svg?Zd(t,h,0,w,0,this):(x=parseFloat(h.split(" ")[2])||0,x!==T.zOrigin&&sr(this,T,"zOrigin",T.zOrigin,x),sr(this,o,p,mu(c),mu(h)));continue}else if(p==="svgOrigin"){Zd(t,h,1,w,0,this);continue}else if(p in R_){sT(this,T,p,f,y?Or(f,y+h):h);continue}else if(p==="smoothOrigin"){sr(this,T,"smooth",T.smooth,h);continue}else if(p==="force3D"){T[p]=h;continue}else if(p==="transform"){rT(this,h,t);continue}}else p in o||(p=Wa(p)||p);if(S||(d||d===0)&&(f||f===0)&&!z1.test(h)&&p in o)m=(c+"").substr((f+"").length),d||(d=0),x=wn(h)||(p in ai.units?ai.units[p]:m),m!==x&&(f=ar(t,p,c,x)),this._pt=new Zn(this._pt,S?T:o,p,f,(y?Or(f,y+d):d)-f,!S&&(x==="px"||p==="zIndex")&&e.autoRound!==!1?V1:Xd),this._pt.u=x||0,S&&I!==h?(this._pt.b=c,this._pt.e=I,this._pt.r=H1):m!==x&&x!=="%"&&(this._pt.b=c,this._pt.r=G1);else if(p in o)j1.call(this,t,p,c,y?y+h:h);else if(p in t)this.add(t,p,c||t[p],y?y+h:h,i,r);else if(p!=="parseTransform"){cu(p,h);continue}S||(p in o?M.push(p,0,o[p]):typeof t[p]=="function"?M.push(p,2,t[p]()):M.push(p,1,c||t[p])),a.push(p)}}_&&Vd(this)},render:function(t,e){if(e.tween._time||!$d())for(var n=e._pt;n;)n.r(t,n.d),n=n._next;else e.styles.revert()},get:Cs,aliases:os,getSetter:function(t,e,n){var i=os[e];return i&&i.indexOf(",")<0&&(e=i),e in Ps&&e!==oi&&(t._gsap.x||Cs(t,"x"))?n&&f_===n?e==="scale"?Y1:q1:(f_=n||{})&&(e==="scale"?Z1:J1):t.style&&!lu(t.style[e])?W1:~e.indexOf("-")?X1:du(t,e)},core:{_removeProperty:rr,_getMatrix:Qd}};Fn.utils.checkPrefix=Wa;Fn.core.getStyleSaver=T_;(function(s,t,e,n){var i=Yn(s+","+t+","+e,function(r){Ps[r]=1});Yn(t,function(r){ai.units[r]="deg",R_[r]=1}),os[i[13]]=s+","+t,Yn(n,function(r){var a=r.split(":");os[a[1]]=i[a[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Yn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(s){ai.units[s]="px"});Fn.registerPlugin(jd);var Cl=Fn.registerPlugin(jd)||Fn,xR=Cl.core.Tween;function I_(s,t){for(var e=0;e<t.length;e++){var n=t[e];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(s,n.key,n)}}function aT(s,t,e){return t&&I_(s.prototype,t),e&&I_(s,e),s}var An,xu,oT,li,or,lr,qa,L_,Hr,Ya,N_,Is,Vi,U_,O_=function(){return An||typeof window<"u"&&(An=window.gsap)&&An.registerPlugin&&An},F_=1,Xa=[],me=[],Wi=[],Il=Date.now,tp=function(t,e){return e},lT=function(){var t=Ya.core,e=t.bridge||{},n=t._scrollers,i=t._proxies;n.push.apply(n,me),i.push.apply(i,Wi),me=n,Wi=i,tp=function(a,o){return e[a](o)}},Ls=function(t,e){return~Wi.indexOf(t)&&Wi[Wi.indexOf(t)+1][e]},Dl=function(t){return!!~N_.indexOf(t)},$n=function(t,e,n,i,r){return t.addEventListener(e,n,{passive:i!==!1,capture:!!r})},Jn=function(t,e,n,i){return t.removeEventListener(e,n,!!i)},gu="scrollLeft",_u="scrollTop",ep=function(){return Is&&Is.isPressed||me.cache++},vu=function(t,e){var n=function i(r){if(r||r===0){F_&&li.history.scrollRestoration!=="manual"&&(li.history.scrollRestoration="manual");var a=Is&&Is.isPressed;r=i.v=Math.round(r)||(Is&&Is.iOS?1:0),t(r),i.cacheID=me.cache,a&&tp("ss",r)}else(e||me.cache!==i.cacheID||tp("ref"))&&(i.cacheID=me.cache,i.v=t());return i.v+i.offset};return n.offset=0,t&&n},Bn={s:gu,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:vu(function(s){return arguments.length?li.scrollTo(s,ln.sc()):li.pageXOffset||or[gu]||lr[gu]||qa[gu]||0})},ln={s:_u,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:Bn,sc:vu(function(s){return arguments.length?li.scrollTo(Bn.sc(),s):li.pageYOffset||or[_u]||lr[_u]||qa[_u]||0})},Kn=function(t,e){return(e&&e._ctx&&e._ctx.selector||An.utils.toArray)(t)[0]||(typeof t=="string"&&An.config().nullTargetWarn!==!1?console.warn("Element not found:",t):null)},cT=function(t,e){for(var n=e.length;n--;)if(e[n]===t||e[n].contains(t))return!0;return!1},Ds=function(t,e){var n=e.s,i=e.sc;Dl(t)&&(t=or.scrollingElement||lr);var r=me.indexOf(t),a=i===ln.sc?1:2;!~r&&(r=me.push(t)-1),me[r+a]||$n(t,"scroll",ep);var o=me[r+a],l=o||(me[r+a]=vu(Ls(t,n),!0)||(Dl(t)?i:vu(function(c){return arguments.length?t[n]=c:t[n]})));return l.target=t,o||(l.smooth=An.getProperty(t,"scrollBehavior")==="smooth"),l},yu=function(t,e,n){var i=t,r=t,a=Il(),o=a,l=e||50,c=Math.max(500,l*3),h=function(g,p){var m=Il();p||m-a>l?(r=i,i=g,o=a,a=m):n?i+=g:i=r+(g-r)/(m-o)*(a-o)},d=function(){r=i=n?0:i,o=a=0},f=function(g){var p=o,m=r,x=Il();return(g||g===0)&&g!==i&&h(g),a===o||x-o>c?0:(i+(n?m:-m))/((n?x:a)-p)*1e3};return{update:h,reset:d,getVelocity:f}},Pl=function(t,e){return e&&!t._gsapAllow&&t.cancelable!==!1&&t.preventDefault(),t.changedTouches?t.changedTouches[0]:t},D_=function(t){var e=Math.max.apply(Math,t),n=Math.min.apply(Math,t);return Math.abs(e)>=Math.abs(n)?e:n},B_=function(){Ya=An.core.globals().ScrollTrigger,Ya&&Ya.core&&lT()},z_=function(t){return An=t||O_(),!xu&&An&&typeof document<"u"&&document.body&&(li=window,or=document,lr=or.documentElement,qa=or.body,N_=[li,or,lr,qa],oT=An.utils.clamp,U_=An.core.context||function(){},Hr="onpointerenter"in qa?"pointer":"mouse",L_=sn.isTouch=li.matchMedia&&li.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in li||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Vi=sn.eventTypes=("ontouchstart"in lr?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in lr?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return F_=0},500),xu=1),Ya||B_(),xu};Bn.op=ln;me.cache=0;var sn=(function(){function s(e){this.init(e)}var t=s.prototype;return t.init=function(n){xu||z_(An)||console.warn("Please gsap.registerPlugin(Observer)"),Ya||B_();var i=n.tolerance,r=n.dragMinimum,a=n.type,o=n.target,l=n.lineHeight,c=n.debounce,h=n.preventDefault,d=n.onStop,f=n.onStopDelay,u=n.ignore,g=n.wheelSpeed,p=n.event,m=n.onDragStart,x=n.onDragEnd,y=n.onDrag,S=n.onPress,v=n.onRelease,T=n.onRight,w=n.onLeft,_=n.onUp,M=n.onDown,I=n.onChangeX,R=n.onChangeY,N=n.onChange,U=n.onToggleX,X=n.onToggleY,D=n.onHover,V=n.onHoverEnd,H=n.onMove,z=n.ignoreCheck,ot=n.isNormalizer,J=n.onGestureStart,P=n.onGestureEnd,Q=n.onWheel,Nt=n.onEnable,Gt=n.onDisable,j=n.onClick,Mt=n.scrollSpeed,Lt=n.capture,Ot=n.allowClicks,gt=n.lockAxis,Ht=n.onLockAxis;this.target=o=Kn(o)||lr,this.vars=n,u&&(u=An.utils.toArray(u)),i=i||1e-9,r=r||0,g=g||1,Mt=Mt||1,a=a||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(li.getComputedStyle(qa).lineHeight)||22);var fe,Vt,$t,Bt,st,mt,vt,B=this,Tt=0,jt=0,Xt=n.passive||!h&&n.passive!==!1,Kt=Ds(o,Bn),te=Ds(o,ln),Qt=Kt(),F=te(),he=~a.indexOf("touch")&&!~a.indexOf("pointer")&&Vi[0]==="pointerdown",se=Dl(o),ee=o.ownerDocument||or,bt=[0,0,0],_e=[0,0,0],Yt=0,ne=function(){return Yt=Il()},C=function(Et,ut){return(B.event=Et)&&u&&cT(Et.target,u)||ut&&he&&Et.pointerType!=="touch"||z&&z(Et,ut)},b=function(){B._vx.reset(),B._vy.reset(),Vt.pause(),d&&d(B)},Y=function(){var Et=B.deltaX=D_(bt),ut=B.deltaY=D_(_e),ct=Math.abs(Et)>=i,It=Math.abs(ut)>=i;N&&(ct||It)&&N(B,Et,ut,bt,_e),ct&&(T&&B.deltaX>0&&T(B),w&&B.deltaX<0&&w(B),I&&I(B),U&&B.deltaX<0!=Tt<0&&U(B),Tt=B.deltaX,bt[0]=bt[1]=bt[2]=0),It&&(M&&B.deltaY>0&&M(B),_&&B.deltaY<0&&_(B),R&&R(B),X&&B.deltaY<0!=jt<0&&X(B),jt=B.deltaY,_e[0]=_e[1]=_e[2]=0),(Bt||$t)&&(H&&H(B),$t&&(m&&$t===1&&m(B),y&&y(B),$t=0),Bt=!1),mt&&!(mt=!1)&&Ht&&Ht(B),st&&(Q(B),st=!1),fe=0},pt=function(Et,ut,ct){bt[ct]+=Et,_e[ct]+=ut,B._vx.update(Et),B._vy.update(ut),c?fe||(fe=requestAnimationFrame(Y)):Y()},ht=function(Et,ut){gt&&!vt&&(B.axis=vt=Math.abs(Et)>Math.abs(ut)?"x":"y",mt=!0),vt!=="y"&&(bt[2]+=Et,B._vx.update(Et,!0)),vt!=="x"&&(_e[2]+=ut,B._vy.update(ut,!0)),c?fe||(fe=requestAnimationFrame(Y)):Y()},wt=function(Et){if(!C(Et,1)){Et=Pl(Et,h);var ut=Et.clientX,ct=Et.clientY,It=ut-B.x,lt=ct-B.y,Ft=B.isDragging;B.x=ut,B.y=ct,(Ft||(It||lt)&&(Math.abs(B.startX-ut)>=r||Math.abs(B.startY-ct)>=r))&&($t||($t=Ft?2:1),Ft||(B.isDragging=!0),ht(It,lt))}},Rt=B.onPress=function(_t){C(_t,1)||_t&&_t.button||(B.axis=vt=null,Vt.pause(),B.isPressed=!0,_t=Pl(_t),Tt=jt=0,B.startX=B.x=_t.clientX,B.startY=B.y=_t.clientY,B._vx.reset(),B._vy.reset(),$n(ot?o:ee,Vi[1],wt,Xt,!0),B.deltaX=B.deltaY=0,S&&S(B))},$=B.onRelease=function(_t){if(!C(_t,1)){Jn(ot?o:ee,Vi[1],wt,!0);var Et=!isNaN(B.y-B.startY),ut=B.isDragging,ct=ut&&(Math.abs(B.x-B.startX)>3||Math.abs(B.y-B.startY)>3),It=Pl(_t);!ct&&Et&&(B._vx.reset(),B._vy.reset(),h&&Ot&&An.delayedCall(.08,function(){if(Il()-Yt>300&&!_t.defaultPrevented){if(_t.target.click)_t.target.click();else if(ee.createEvent){var lt=ee.createEvent("MouseEvents");lt.initMouseEvent("click",!0,!0,li,1,It.screenX,It.screenY,It.clientX,It.clientY,!1,!1,!1,!1,0,null),_t.target.dispatchEvent(lt)}}})),B.isDragging=B.isGesturing=B.isPressed=!1,d&&ut&&!ot&&Vt.restart(!0),$t&&Y(),x&&ut&&x(B),v&&v(B,ct)}},at=function(Et){return Et.touches&&Et.touches.length>1&&(B.isGesturing=!0)&&J(Et,B.isDragging)},St=function(){return(B.isGesturing=!1)||P(B)},L=function(Et){if(!C(Et)){var ut=Kt(),ct=te();pt((ut-Qt)*Mt,(ct-F)*Mt,1),Qt=ut,F=ct,d&&Vt.restart(!0)}},rt=function(Et){if(!C(Et)){Et=Pl(Et,h),Q&&(st=!0);var ut=(Et.deltaMode===1?l:Et.deltaMode===2?li.innerHeight:1)*g;pt(Et.deltaX*ut,Et.deltaY*ut,0),d&&!ot&&Vt.restart(!0)}},et=function(Et){if(!C(Et)){var ut=Et.clientX,ct=Et.clientY,It=ut-B.x,lt=ct-B.y;B.x=ut,B.y=ct,Bt=!0,d&&Vt.restart(!0),(It||lt)&&ht(It,lt)}},Ct=function(Et){B.event=Et,D(B)},xt=function(Et){B.event=Et,V(B)},Pt=function(Et){return C(Et)||Pl(Et,h)&&j(B)};Vt=B._dc=An.delayedCall(f||.25,b).pause(),B.deltaX=B.deltaY=0,B._vx=yu(0,50,!0),B._vy=yu(0,50,!0),B.scrollX=Kt,B.scrollY=te,B.isDragging=B.isGesturing=B.isPressed=!1,U_(this),B.enable=function(_t){return B.isEnabled||($n(se?ee:o,"scroll",ep),a.indexOf("scroll")>=0&&$n(se?ee:o,"scroll",L,Xt,Lt),a.indexOf("wheel")>=0&&$n(o,"wheel",rt,Xt,Lt),(a.indexOf("touch")>=0&&L_||a.indexOf("pointer")>=0)&&($n(o,Vi[0],Rt,Xt,Lt),$n(ee,Vi[2],$),$n(ee,Vi[3],$),Ot&&$n(o,"click",ne,!0,!0),j&&$n(o,"click",Pt),J&&$n(ee,"gesturestart",at),P&&$n(ee,"gestureend",St),D&&$n(o,Hr+"enter",Ct),V&&$n(o,Hr+"leave",xt),H&&$n(o,Hr+"move",et)),B.isEnabled=!0,B.isDragging=B.isGesturing=B.isPressed=Bt=$t=!1,B._vx.reset(),B._vy.reset(),Qt=Kt(),F=te(),_t&&_t.type&&Rt(_t),Nt&&Nt(B)),B},B.disable=function(){B.isEnabled&&(Xa.filter(function(_t){return _t!==B&&Dl(_t.target)}).length||Jn(se?ee:o,"scroll",ep),B.isPressed&&(B._vx.reset(),B._vy.reset(),Jn(ot?o:ee,Vi[1],wt,!0)),Jn(se?ee:o,"scroll",L,Lt),Jn(o,"wheel",rt,Lt),Jn(o,Vi[0],Rt,Lt),Jn(ee,Vi[2],$),Jn(ee,Vi[3],$),Jn(o,"click",ne,!0),Jn(o,"click",Pt),Jn(ee,"gesturestart",at),Jn(ee,"gestureend",St),Jn(o,Hr+"enter",Ct),Jn(o,Hr+"leave",xt),Jn(o,Hr+"move",et),B.isEnabled=B.isPressed=B.isDragging=!1,Gt&&Gt(B))},B.kill=B.revert=function(){B.disable();var _t=Xa.indexOf(B);_t>=0&&Xa.splice(_t,1),Is===B&&(Is=0)},Xa.push(B),ot&&Dl(o)&&(Is=B),B.enable(p)},aT(s,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),s})();sn.version="3.15.1";sn.create=function(s){return new sn(s)};sn.register=z_;sn.getAll=function(){return Xa.slice()};sn.getById=function(s){return Xa.filter(function(t){return t.vars.id===s})[0]};O_()&&An.registerPlugin(sn);var Jt,Ka,ye,Ne,bi,De,mp,Ou,Xl,zl,Nl,Mu,zn,zu,lp,jn,k_,G_,Qa,i0,np,s0,Qn,cp,r0,a0,cr,hp,gp,ja,_p,hr,up,ip,Su=1,kn=Date.now,sp=kn(),Li=0,Ul=0,H_=function(t,e,n){var i=Si(t)&&(t.substr(0,6)==="clamp("||t.indexOf("max")>-1);return n["_"+e+"Clamp"]=i,i?t.substr(6,t.length-7):t},V_=function(t,e){return e&&(!Si(t)||t.substr(0,6)!=="clamp(")?"clamp("+t+")":t},hT=function s(){return Ul&&requestAnimationFrame(s)},W_=function(){return zu=1},X_=function(){return zu=0},ls=function(t){return t},Ol=function(t){return Math.round(t*1e5)/1e5||0},o0=function(){return typeof window<"u"},l0=function(){return Jt||o0()&&(Jt=window.gsap)&&Jt.registerPlugin&&Jt},Zr=function(t){return!!~mp.indexOf(t)},c0=function(t){return(t==="Height"?_p:ye["inner"+t])||bi["client"+t]||De["client"+t]},h0=function(t){return Ls(t,"getBoundingClientRect")||(Zr(t)?function(){return Uu.width=ye.innerWidth,Uu.height=_p,Uu}:function(){return Ns(t)})},uT=function(t,e,n){var i=n.d,r=n.d2,a=n.a;return(a=Ls(t,"getBoundingClientRect"))?function(){return a()[i]}:function(){return(e?c0(r):t["client"+r])||0}},fT=function(t,e){return!e||~Wi.indexOf(t)?h0(t):function(){return Uu}},cs=function(t,e){var n=e.s,i=e.d2,r=e.d,a=e.a;return Math.max(0,(n="scroll"+i)&&(a=Ls(t,n))?a()-h0(t)()[r]:Zr(t)?(bi[n]||De[n])-c0(i):t[n]-t["offset"+i])},bu=function(t,e){for(var n=0;n<Qa.length;n+=3)(!e||~e.indexOf(Qa[n+1]))&&t(Qa[n],Qa[n+1],Qa[n+2])},Si=function(t){return typeof t=="string"},Gn=function(t){return typeof t=="function"},Fl=function(t){return typeof t=="number"},Vr=function(t){return typeof t=="object"},Ll=function(t,e,n){return t&&t.progress(e?0:1)&&n&&t.pause()},Za=function(t,e,n){if(t.enabled){var i=t._ctx?t._ctx.add(function(){return e(t,n)}):e(t,n);i&&i.totalTime&&(t.callbackAnimation=i)}},Ja=Math.abs,u0="left",f0="top",xp="right",vp="bottom",Xr="width",qr="height",kl="Right",Gl="Left",Hl="Top",Vl="Bottom",cn="padding",Ii="margin",eo="Width",yp="Height",pn="px",Di=function(t){return ye.getComputedStyle(t.nodeType===Node.DOCUMENT_NODE?t.scrollingElement:t)},dT=function(t){var e=Di(t).position;t.style.position=e==="absolute"||e==="fixed"?e:"relative"},q_=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},Ns=function(t,e){var n=e&&Di(t)[lp]!=="matrix(1, 0, 0, 1, 0, 0)"&&Jt.to(t,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),i=t.getBoundingClientRect?t.getBoundingClientRect():t.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),i},Fu=function(t,e){var n=e.d2;return t["offset"+n]||t["client"+n]||0},d0=function(t){var e=[],n=t.labels,i=t.duration(),r;for(r in n)e.push(n[r]/i);return e},pT=function(t){return function(e){return Jt.utils.snap(d0(t),e)}},Mp=function(t){var e=Jt.utils.snap(t),n=Array.isArray(t)&&t.slice(0).sort(function(i,r){return i-r});return n?function(i,r,a){a===void 0&&(a=.001);var o;if(!r)return e(i);if(r>0){for(i-=a,o=0;o<n.length;o++)if(n[o]>=i)return n[o];return n[o-1]}else for(o=n.length,i+=a;o--;)if(n[o]<=i)return n[o];return n[0]}:function(i,r,a){a===void 0&&(a=.001);var o=e(i);return!r||Math.abs(o-i)<a||o-i<0==r<0?o:e(r<0?i-t:i+t)}},mT=function(t){return function(e,n){return Mp(d0(t))(e,n.direction)}},Tu=function(t,e,n,i){return n.split(",").forEach(function(r){return t(e,r,i)})},Mn=function(t,e,n,i,r){return t.addEventListener(e,n,{passive:!i,capture:!!r})},yn=function(t,e,n,i){return t.removeEventListener(e,n,!!i)},Eu=function(t,e,n){n=n&&n.wheelHandler,n&&(t(e,"wheel",n),t(e,"touchmove",n))},Y_={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},wu={toggleActions:"play",anticipatePin:0},Bu={top:0,left:0,center:.5,bottom:1,right:1},Iu=function(t,e){if(Si(t)){var n=t.indexOf("="),i=~n?+(t.charAt(n-1)+1)*parseFloat(t.substr(n+1)):0;~n&&(t.indexOf("%")>n&&(i*=e/100),t=t.substr(0,n-1)),t=i+(t in Bu?Bu[t]*e:~t.indexOf("%")?parseFloat(t)*e/100:parseFloat(t)||0)}return t},Au=function(t,e,n,i,r,a,o,l){var c=r.startColor,h=r.endColor,d=r.fontSize,f=r.indent,u=r.fontWeight,g=Ne.createElement("div"),p=Zr(n)||Ls(n,"pinType")==="fixed",m=t.indexOf("scroller")!==-1,x=p?De:n.tagName==="IFRAME"?n.contentDocument.body:n,y=t.indexOf("start")!==-1,S=y?c:h,v="border-color:"+S+";font-size:"+d+";color:"+S+";font-weight:"+u+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return v+="position:"+((m||l)&&p?"fixed;":"absolute;"),(m||l||!p)&&(v+=(i===ln?xp:vp)+":"+(a+parseFloat(f))+"px;"),o&&(v+="box-sizing:border-box;text-align:left;width:"+o.offsetWidth+"px;"),g._isStart=y,g.setAttribute("class","gsap-marker-"+t+(e?" marker-"+e:"")),g.style.cssText=v,g.innerText=e||e===0?t+"-"+e:t,x.children[0]?x.insertBefore(g,x.children[0]):x.appendChild(g),g._offset=g["offset"+i.op.d2],Du(g,0,i,y),g},Du=function(t,e,n,i){var r={display:"block"},a=n[i?"os2":"p2"],o=n[i?"p2":"os2"];t._isFlipped=i,r[n.a+"Percent"]=i?-100:0,r[n.a]=i?"1px":0,r["border"+a+eo]=1,r["border"+o+eo]=0,r[n.p]=e+"px",Jt.set(t,r)},ve=[],fp={},ql,Z_=function(){return kn()-Li>34&&(ql||(ql=requestAnimationFrame(Us)))},$a=function(){(!Qn||!Qn.isPressed||Qn.startX>De.clientWidth)&&(me.cache++,Qn?ql||(ql=requestAnimationFrame(Us)):Us(),Li||$r("scrollStart"),Li=kn())},rp=function(){a0=ye.innerWidth,r0=ye.innerHeight},Bl=function(t){me.cache++,(t===!0||!zn&&!s0&&!Ne.fullscreenElement&&!Ne.webkitFullscreenElement&&(!cp||a0!==ye.innerWidth||Math.abs(ye.innerHeight-r0)>ye.innerHeight*.25))&&Ou.restart(!0)},Jr={},gT=[],p0=function s(){return yn(ge,"scrollEnd",s)||Wr(!0)},$r=function(t){return Jr[t]&&Jr[t].map(function(e){return e()})||gT},Mi=[],m0=function(t){for(var e=0;e<Mi.length;e+=5)(!t||Mi[e+4]&&Mi[e+4].query===t)&&(Mi[e].style.cssText=Mi[e+1],Mi[e].getBBox&&Mi[e].setAttribute("transform",Mi[e+2]||""),Mi[e+3].uncache=1)},g0=function(){me.cache++,me.forEach(function(t){return Gn(t)&&(t.rec=t())})},Sp=function(t,e){var n;for(jn=0;jn<ve.length;jn++)n=ve[jn],n&&(!e||n._ctx===e)&&(t?n.kill(1):n.revert(!0,!0));hr=!0,e&&m0(e),e||$r("revert")},_0=function(t,e){me.cache++,(e||!ti)&&me.forEach(function(n){return Gn(n)&&n.cacheID++&&(n.rec=0)}),Si(t)&&(gp=t,ye.history.scrollRestoration!==t&&(ye.history.scrollRestoration=t))},ti,Yr=0,J_,_T=function(){if(J_!==Yr){var t=J_=Yr;requestAnimationFrame(function(){return t===Yr&&Wr(!0)})}},x0=function(){De.appendChild(ja),_p=!Qn&&ja.offsetHeight||ye.innerHeight,De.removeChild(ja)},$_=function(t){return Xl(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(e){return e.style.display=t?"none":"block"})},Wr=function(t,e){if(bi=Ne.documentElement,De=Ne.body,mp=[ye,Ne,bi,De],Li&&!t&&!hr){Mn(ge,"scrollEnd",p0);return}x0(),ti=ge.isRefreshing=!0,hr||g0();var n=$r("refreshInit");i0&&ge.sort(),e||Sp(),me.forEach(function(i){Gn(i)&&(i.smooth&&(i.target.style.scrollBehavior="auto"),i(0))}),ve.slice(0).forEach(function(i){return i.refresh()}),hr=!1,ve.forEach(function(i){if(i._subPinOffset&&i.pin){var r=i.vars.horizontal?"offsetWidth":"offsetHeight",a=i.pin[r];i.revert(!0,1),i.adjustPinSpacing(i.pin[r]-a),i.refresh()}}),up=1,$_(!0),ve.forEach(function(i){var r=cs(i.scroller,i._dir),a=i.vars.end==="max"||i._endClamp&&i.end>r,o=i._startClamp&&i.start>=r;(a||o)&&i.setPositions(o?r-1:i.start,a?Math.max(o?r:i.start+1,r):i.end,!0)}),$_(!1),up=0,n.forEach(function(i){return i&&i.render&&i.render(-1)}),me.forEach(function(i){Gn(i)&&(i.smooth&&requestAnimationFrame(function(){return i.target.style.scrollBehavior="smooth"}),i.rec&&i(i.rec))}),_0(gp,1),Ou.pause(),Yr++,ti=2,Us(2),ve.forEach(function(i){return Gn(i.vars.onRefresh)&&i.vars.onRefresh(i)}),ti=ge.isRefreshing=!1,$r("refresh")},dp=0,Lu=1,Wl,Us=function(t){if(t===2||!ti&&!hr){ge.isUpdating=!0,Wl&&Wl.update(0);var e=ve.length,n=kn(),i=n-sp>=50,r=e&&ve[0].scroll();if(Lu=dp>r?-1:1,ti||(dp=r),i&&(Li&&!zu&&n-Li>200&&(Li=0,$r("scrollEnd")),Nl=sp,sp=n),Lu<0){for(jn=e;jn-- >0;)ve[jn]&&ve[jn].update(0,i);Lu=1}else for(jn=0;jn<e;jn++)ve[jn]&&ve[jn].update(0,i);ge.isUpdating=!1}ql=0},pp=[u0,f0,vp,xp,Ii+Vl,Ii+kl,Ii+Hl,Ii+Gl,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],Nu=pp.concat([Xr,qr,"boxSizing","max"+eo,"max"+yp,"position",Ii,cn,cn+Hl,cn+kl,cn+Vl,cn+Gl]),xT=function(t,e,n){to(n);var i=t._gsap;if(i.spacerIsNative)to(i.spacerState);else if(t._gsap.swappedIn){var r=e.parentNode;r&&(r.insertBefore(t,e),r.removeChild(e))}t._gsap.swappedIn=!1},ap=function(t,e,n,i){if(!t._gsap.swappedIn){for(var r=pp.length,a=e.style,o=t.style,l;r--;)l=pp[r],a[l]=n[l];a.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(a.display="inline-block"),o[vp]=o[xp]="auto",a.flexBasis=n.flexBasis||"auto",a.overflow="visible",a.boxSizing="border-box",a[Xr]=Fu(t,Bn)+pn,a[qr]=Fu(t,ln)+pn,a[cn]=o[Ii]=o[f0]=o[u0]="0",to(i),o[Xr]=o["max"+eo]=n[Xr],o[qr]=o["max"+yp]=n[qr],o[cn]=n[cn],t.parentNode!==e&&(t.parentNode.insertBefore(e,t),e.appendChild(t)),t._gsap.swappedIn=!0}},vT=/([A-Z])/g,to=function(t){if(t){var e=t.t.style,n=t.length,i=0,r,a;for((t.t._gsap||Jt.core.getCache(t.t)).uncache=1;i<n;i+=2)a=t[i+1],r=t[i],a?e[r]=a:e[r]&&e.removeProperty(r.replace(vT,"-$1").toLowerCase())}},Ru=function(t){for(var e=Nu.length,n=t.style,i=[],r=0;r<e;r++)i.push(Nu[r],n[Nu[r]]);return i.t=t,i},yT=function(t,e,n){for(var i=[],r=t.length,a=n?8:0,o;a<r;a+=2)o=t[a],i.push(o,o in e?e[o]:t[a+1]);return i.t=t.t,i},Uu={left:0,top:0},K_=function(t,e,n,i,r,a,o,l,c,h,d,f,u,g){Gn(t)&&(t=t(l)),Si(t)&&t.substr(0,3)==="max"&&(t=f+(t.charAt(4)==="="?Iu("0"+t.substr(3),n):0));var p=u?u.time():0,m,x,y;if(u&&u.seek(0),isNaN(t)||(t=+t),Fl(t))u&&(t=Jt.utils.mapRange(u.scrollTrigger.start,u.scrollTrigger.end,0,f,t)),o&&Du(o,n,i,!0);else{Gn(e)&&(e=e(l));var S=(t||"0").split(" "),v,T,w,_;y=Kn(e,l)||De,v=Ns(y)||{},(!v||!v.left&&!v.top)&&Di(y).display==="none"&&(_=y.style.display,y.style.display="block",v=Ns(y),_?y.style.display=_:y.style.removeProperty("display")),T=Iu(S[0],v[i.d]),w=Iu(S[1]||"0",n),t=v[i.p]-c[i.p]-h+T+r-w,o&&Du(o,w,i,n-w<20||o._isStart&&w>20),n-=n-w}if(g&&(l[g]=t||-.001,t<0&&(t=0)),a){var M=t+n,I=a._isStart;m="scroll"+i.d2,Du(a,M,i,I&&M>20||!I&&(d?Math.max(De[m],bi[m]):a.parentNode[m])<=M+1),d&&(c=Ns(o),d&&(a.style[i.op.p]=c[i.op.p]-i.op.m-a._offset+pn))}return u&&y&&(m=Ns(y),u.seek(f),x=Ns(y),u._caScrollDist=m[i.p]-x[i.p],t=t/u._caScrollDist*f),u&&u.seek(p),u?t:Math.round(t)},MT=/(webkit|moz|length|cssText|inset)/i,Q_=function(t,e,n,i){if(t.parentNode!==e){var r=t.style,a,o;if(e===De){t._stOrig=r.cssText,o=Di(t);for(a in o)!+a&&!MT.test(a)&&o[a]&&typeof r[a]=="string"&&a!=="0"&&(r[a]=o[a]);r.top=n,r.left=i}else r.cssText=t._stOrig;Jt.core.getCache(t).uncache=1,e.appendChild(t)}},v0=function(t,e,n){var i=e,r=i;return function(a){var o=Math.round(t());return o!==i&&o!==r&&Math.abs(o-i)>3&&Math.abs(o-r)>3&&(a=o,n&&n()),r=i,i=Math.round(a),i}},Cu=function(t,e,n){var i={};i[e.p]="+="+n,Jt.set(t,i)},j_=function(t,e){var n=Ds(t,e),i="_scroll"+e.p2,r=function a(o,l,c,h,d){var f=a.tween,u=l.onComplete,g={};c=c||n();var p=v0(n,c,function(){f.kill(),a.tween=0});return d=h&&d||0,h=h||o-c,f&&f.kill(),l[i]=o,l.inherit=!1,l.modifiers=g,g[i]=function(){return p(c+h*f.ratio+d*f.ratio*f.ratio)},l.onUpdate=function(){me.cache++,a.tween&&Us()},l.onComplete=function(){a.tween=0,u&&u.call(f)},f=a.tween=Jt.to(t,l),f};return t[i]=n,n.wheelHandler=function(){return r.tween&&r.tween.kill()&&(r.tween=0)},Mn(t,"wheel",n.wheelHandler),ge.isTouch&&Mn(t,"touchmove",n.wheelHandler),r},ge=(function(){function s(e,n){Ka||s.register(Jt)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),hp(this),this.init(e,n)}var t=s.prototype;return t.init=function(n,i){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!Ul){this.update=this.refresh=this.kill=ls;return}n=q_(Si(n)||Fl(n)||n.nodeType?{trigger:n}:n,wu);var r=n,a=r.onUpdate,o=r.toggleClass,l=r.id,c=r.onToggle,h=r.onRefresh,d=r.scrub,f=r.trigger,u=r.pin,g=r.pinSpacing,p=r.invalidateOnRefresh,m=r.anticipatePin,x=r.onScrubComplete,y=r.onSnapComplete,S=r.once,v=r.snap,T=r.pinReparent,w=r.pinSpacer,_=r.containerAnimation,M=r.fastScrollEnd,I=r.preventOverlaps,R=n.horizontal||n.containerAnimation&&n.horizontal!==!1?Bn:ln,N=!d&&d!==0,U=Kn(n.scroller||ye),X=Jt.core.getCache(U),D=Zr(U),V=("pinType"in n?n.pinType:Ls(U,"pinType")||D&&"fixed")==="fixed",H=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],z=N&&n.toggleActions.split(" "),ot="markers"in n?n.markers:wu.markers,J=D?0:parseFloat(Di(U)["border"+R.p2+eo])||0,P=this,Q=n.onRefreshInit&&function(){return n.onRefreshInit(P)},Nt=uT(U,D,R),Gt=fT(U,D),j=0,Mt=0,Lt=0,Ot=Ds(U,R),gt,Ht,fe,Vt,$t,Bt,st,mt,vt,B,Tt,jt,Xt,Kt,te,Qt,F,he,se,ee,bt,_e,Yt,ne,C,b,Y,pt,ht,wt,Rt,$,at,St,L,rt,et,Ct,xt;if(P._startClamp=P._endClamp=!1,P._dir=R,m*=45,P.scroller=U,P.scroll=_?_.time.bind(_):Ot,Vt=Ot(),hr&&Ot.rec==null&&(Ot.rec=Vt),P.vars=n,i=i||n.animation,"refreshPriority"in n&&(i0=1,n.refreshPriority===-9999&&(Wl=P)),X.tweenScroll=X.tweenScroll||{top:j_(U,ln),left:j_(U,Bn)},P.tweenTo=gt=X.tweenScroll[R.p],P.scrubDuration=function(ct){at=Fl(ct)&&ct,at?$?$.duration(ct):$=Jt.to(i,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:at,paused:!0,onComplete:function(){return x&&x(P)}}):($&&$.progress(1).kill(),$=0)},i&&(i.vars.lazy=!1,i._initted&&!P.isReverted||i.vars.immediateRender!==!1&&n.immediateRender!==!1&&i.duration()&&i.render(0,!0,!0),P.animation=i.pause(),i.scrollTrigger=P,P.scrubDuration(d),wt=0,l||(l=i.vars.id)),v&&((!Vr(v)||v.push)&&(v={snapTo:v}),"scrollBehavior"in De.style&&Jt.set(D?[De,bi]:U,{scrollBehavior:"auto"}),me.forEach(function(ct){return Gn(ct)&&ct.target===(D?Ne.scrollingElement||bi:U)&&(ct.smooth=!1)}),fe=Gn(v.snapTo)?v.snapTo:v.snapTo==="labels"?pT(i):v.snapTo==="labelsDirectional"?mT(i):v.directional!==!1?function(ct,It){return Mp(v.snapTo)(ct,kn()-Mt<500?0:It.direction)}:Jt.utils.snap(v.snapTo),St=v.duration||{min:.1,max:2},St=Vr(St)?zl(St.min,St.max):zl(St,St),L=Jt.delayedCall(v.delay||at/2||.1,function(){var ct=Ot(),It=kn()-Mt<500,lt=gt.tween;if((It||Math.abs(P.getVelocity())<10)&&!lt&&!zu&&j!==ct){var Ft=(ct-Bt)/Kt,de=i&&!N?i.totalProgress():Ft,oe=It?0:(de-Rt)/(kn()-Nl)*1e3||0,Ue=Jt.utils.clamp(-Ft,1-Ft,Ja(oe/2)*oe/.185),Ye=Ft+(v.inertia===!1?0:Ue),Be,Ie,we=v,rn=we.onStart,Le=we.onInterrupt,hn=we.onComplete;if(Be=fe(Ye,P),Fl(Be)||(Be=Ye),Ie=Math.max(0,Math.round(Bt+Be*Kt)),ct<=st&&ct>=Bt&&Ie!==ct){if(lt&&!lt._initted&&lt.data<=Ja(Ie-ct))return;v.inertia===!1&&(Ue=Be-Ft),gt(Ie,{duration:St(Ja(Math.max(Ja(Ye-de),Ja(Be-de))*.185/oe/.05||0)),ease:v.ease||"power3",data:Ja(Ie-ct),onInterrupt:function(){return L.restart(!0)&&Le&&Za(P,Le)},onComplete:function(){P.update(),j=Ot(),i&&!N&&($?$.resetTo("totalProgress",Be,i._tTime/i._tDur):i.progress(Be)),wt=Rt=i&&!N?i.totalProgress():P.progress,y&&y(P),hn&&Za(P,hn)}},ct,Ue*Kt,Ie-ct-Ue*Kt),rn&&Za(P,rn,gt.tween)}}else P.isActive&&j!==ct&&L.restart(!0)}).pause()),l&&(fp[l]=P),f=P.trigger=Kn(f||u!==!0&&u),xt=f&&f._gsap&&f._gsap.stRevert,xt&&(xt=xt(P)),u=u===!0?f:Kn(u),Si(o)&&(o={targets:f,className:o}),u&&(g===!1||g===Ii||(g=!g&&u.parentNode&&u.parentNode.style&&Di(u.parentNode).display==="flex"?!1:cn),P.pin=u,Ht=Jt.core.getCache(u),Ht.spacer?te=Ht.pinState:(w&&(w=Kn(w),w&&!w.nodeType&&(w=w.current||w.nativeElement),Ht.spacerIsNative=!!w,w&&(Ht.spacerState=Ru(w))),Ht.spacer=he=w||Ne.createElement("div"),he.classList.add("pin-spacer"),l&&he.classList.add("pin-spacer-"+l),Ht.pinState=te=Ru(u)),n.force3D!==!1&&Jt.set(u,{force3D:!0}),P.spacer=he=Ht.spacer,ht=Di(u),ne=ht[g+R.os2],ee=Jt.getProperty(u),bt=Jt.quickSetter(u,R.a,pn),ap(u,he,ht),F=Ru(u)),ot){jt=Vr(ot)?q_(ot,Y_):Y_,B=Au("scroller-start",l,U,R,jt,0),Tt=Au("scroller-end",l,U,R,jt,0,B),se=B["offset"+R.op.d2];var Pt=Kn(Ls(U,"content")||U);mt=this.markerStart=Au("start",l,Pt,R,jt,se,0,_),vt=this.markerEnd=Au("end",l,Pt,R,jt,se,0,_),_&&(Ct=Jt.quickSetter([mt,vt],R.a,pn)),!V&&!(Wi.length&&Ls(U,"fixedMarkers")===!0)&&(dT(D?De:U),Jt.set([B,Tt],{force3D:!0}),b=Jt.quickSetter(B,R.a,pn),pt=Jt.quickSetter(Tt,R.a,pn))}if(_){var _t=_.vars.onUpdate,Et=_.vars.onUpdateParams;_.eventCallback("onUpdate",function(){P.update(0,0,1),_t&&_t.apply(_,Et||[])})}if(P.previous=function(){return ve[ve.indexOf(P)-1]},P.next=function(){return ve[ve.indexOf(P)+1]},P.revert=function(ct,It){if(!It)return P.kill(!0);var lt=ct!==!1||!P.enabled,Ft=zn;lt!==P.isReverted&&(lt&&(rt=Math.max(Ot(),P.scroll.rec||0),Lt=P.progress,et=i&&i.progress()),mt&&[mt,vt,B,Tt].forEach(function(de){return de.style.display=lt?"none":"block"}),lt&&(zn=P,P.update(lt)),u&&(!T||!P.isActive)&&(lt?xT(u,he,te):ap(u,he,Di(u),C)),lt||P.update(lt),zn=Ft,P.isReverted=lt)},P.refresh=function(ct,It,lt,Ft){if(!((zn||!P.enabled)&&!It)){if(u&&ct&&Li){Mn(s,"scrollEnd",p0);return}!ti&&Q&&Q(P),zn=P,gt.tween&&!lt&&(gt.tween.kill(),gt.tween=0),$&&$.pause(),p&&i&&(i.revert({kill:!1}).invalidate(),i.getChildren?i.getChildren(!0,!0,!1).forEach(function(q){return q.vars.immediateRender&&q.render(0,!0,!0)}):i.vars.immediateRender&&i.render(0,!0,!0)),P.isReverted||P.revert(!0,!0),P._subPinOffset=!1;var de=Nt(),oe=Gt(),Ue=_?_.duration():cs(U,R),Ye=Kt<=.01||!Kt,Be=0,Ie=Ft||0,we=Vr(lt)?lt.end:n.end,rn=n.endTrigger||f,Le=Vr(lt)?lt.start:n.start||(n.start===0||!f?0:u?"0 0":"0 100%"),hn=P.pinnedContainer=n.pinnedContainer&&Kn(n.pinnedContainer,P),Sn=f&&Math.max(0,ve.indexOf(P))||0,Ge=Sn,Ze,tn,Rn,us,Ae,ze,mn,qi,Os,ci,E,O,tt;for(ot&&Vr(lt)&&(O=Jt.getProperty(B,R.p),tt=Jt.getProperty(Tt,R.p));Ge-- >0;)ze=ve[Ge],ze.end||ze.refresh(0,1)||(zn=P),mn=ze.pin,mn&&(mn===f||mn===u||mn===hn)&&!ze.isReverted&&(ci||(ci=[]),ci.unshift(ze),ze.revert(!0,!0)),ze!==ve[Ge]&&(Sn--,Ge--);for(Gn(Le)&&(Le=Le(P)),Le=H_(Le,"start",P),Bt=K_(Le,f,de,R,Ot(),mt,B,P,oe,J,V,Ue,_,P._startClamp&&"_startClamp")||(u?-.001:0),Gn(we)&&(we=we(P)),Si(we)&&!we.indexOf("+=")&&(~we.indexOf(" ")?we=(Si(Le)?Le.split(" ")[0]:"")+we:(Be=Iu(we.substr(2),de),we=Si(Le)?Le:(_?Jt.utils.mapRange(0,_.duration(),_.scrollTrigger.start,_.scrollTrigger.end,Bt):Bt)+Be,rn=f)),we=H_(we,"end",P),st=Math.max(Bt,K_(we||(rn?"100% 0":Ue),rn,de,R,Ot()+Be,vt,Tt,P,oe,J,V,Ue,_,P._endClamp&&"_endClamp"))||-.001,Be=0,Ge=Sn;Ge--;)ze=ve[Ge]||{},mn=ze.pin,mn&&ze.start-ze._pinPush<=Bt&&!_&&ze.end>0&&(Ze=ze.end-(P._startClamp?Math.max(0,ze.start):ze.start),(mn===f&&ze.start-ze._pinPush<Bt||mn===hn)&&isNaN(Le)&&(Be+=Ze*(1-ze.progress)),mn===u&&(Ie+=Ze));if(Bt+=Be,st+=Be,P._startClamp&&(P._startClamp+=Be),P._endClamp&&!ti&&(P._endClamp=st||-.001,st=Math.min(st,cs(U,R))),Kt=st-Bt||(Bt-=.01)&&.001,Ye&&(Lt=Jt.utils.clamp(0,1,Jt.utils.normalize(Bt,st,rt))),P._pinPush=Ie,mt&&Be&&(Ze={},Ze[R.a]="+="+Be,hn&&(Ze[R.p]="-="+Ot()),Jt.set([mt,vt],Ze)),u&&!(up&&P.end>=cs(U,R)))Ze=Di(u),us=R===ln,Rn=Ot(),_e=parseFloat(ee(R.a))+Ie,!Ue&&st>1&&(E=(D?Ne.scrollingElement||bi:U).style,E={style:E,value:E["overflow"+R.a.toUpperCase()]},D&&Di(De)["overflow"+R.a.toUpperCase()]!=="scroll"&&(E.style["overflow"+R.a.toUpperCase()]="scroll")),ap(u,he,Ze),F=Ru(u),tn=Ns(u,!0),qi=V&&Ds(U,us?Bn:ln)(),g?(C=[g+R.os2,Kt+Ie+pn],C.t=he,Ge=g===cn?Fu(u,R)+Kt+Ie:0,Ge&&(C.push(R.d,Ge+pn),he.style.flexBasis!=="auto"&&(he.style.flexBasis=Ge+pn)),to(C),hn&&ve.forEach(function(q){q.pin===hn&&q.vars.pinSpacing!==!1&&(q._subPinOffset=!0)}),V&&Ot(rt)):(Ge=Fu(u,R),Ge&&he.style.flexBasis!=="auto"&&(he.style.flexBasis=Ge+pn)),V&&(Ae={top:tn.top+(us?Rn-Bt:qi)+pn,left:tn.left+(us?qi:Rn-Bt)+pn,boxSizing:"border-box",position:"fixed"},Ae[Xr]=Ae["max"+eo]=Math.ceil(tn.width)+pn,Ae[qr]=Ae["max"+yp]=Math.ceil(tn.height)+pn,Ae[Ii]=Ae[Ii+Hl]=Ae[Ii+kl]=Ae[Ii+Vl]=Ae[Ii+Gl]="0",Ae[cn]=Ze[cn],Ae[cn+Hl]=Ze[cn+Hl],Ae[cn+kl]=Ze[cn+kl],Ae[cn+Vl]=Ze[cn+Vl],Ae[cn+Gl]=Ze[cn+Gl],Qt=yT(te,Ae,T),ti&&Ot(0)),i?(Os=i._initted,np(1),i.render(i.duration(),!0,!0),Yt=ee(R.a)-_e+Kt+Ie,Y=Math.abs(Kt-Yt)>1,V&&Y&&Qt.splice(Qt.length-2,2),i.render(0,!0,!0),Os||i.invalidate(!0),i.parent||i.totalTime(i.totalTime()),np(0)):Yt=Kt,E&&(E.value?E.style["overflow"+R.a.toUpperCase()]=E.value:E.style.removeProperty("overflow-"+R.a));else if(f&&Ot()&&!_)for(tn=f.parentNode;tn&&tn!==De;)tn._pinOffset&&(Bt-=tn._pinOffset,st-=tn._pinOffset),tn=tn.parentNode;ci&&ci.forEach(function(q){return q.revert(!1,!0)}),P.start=Bt,P.end=st,Vt=$t=ti?rt:Ot(),!_&&!ti&&!hr&&(Vt<rt&&Ot(rt),P.scroll.rec=0),P.revert(!1,!0),Mt=kn(),L&&(j=-1,L.restart(!0)),zn=0,i&&N&&(i._initted||et)&&i.progress()!==et&&i.progress(et||0,!0).render(i.time(),!0,!0),(Ye||Lt!==P.progress||_||p||i&&!i._initted)&&(i&&!N&&(i._initted||Lt||i.vars.immediateRender!==!1)&&i.totalProgress(_&&Bt<-.001&&!Lt?Jt.utils.normalize(Bt,st,0):Lt,!0),P.progress=Ye||(Vt-Bt)/Kt===Lt?0:Lt),u&&g&&(he._pinOffset=Math.round(P.progress*Yt)),$&&$.invalidate(),isNaN(O)||(O-=Jt.getProperty(B,R.p),tt-=Jt.getProperty(Tt,R.p),Cu(B,R,O),Cu(mt,R,O-(Ft||0)),Cu(Tt,R,tt),Cu(vt,R,tt-(Ft||0))),Ye&&!ti&&P.update(),h&&!ti&&!Xt&&(Xt=!0,h(P),Xt=!1)}},P.getVelocity=function(){return(Ot()-$t)/(kn()-Nl)*1e3||0},P.endAnimation=function(){Ll(P.callbackAnimation),i&&($?$.progress(1):i.paused()?N||Ll(i,P.direction<0,1):Ll(i,i.reversed()))},P.labelToScroll=function(ct){return i&&i.labels&&(Bt||P.refresh()||Bt)+i.labels[ct]/i.duration()*Kt||0},P.getTrailing=function(ct){var It=ve.indexOf(P),lt=P.direction>0?ve.slice(0,It).reverse():ve.slice(It+1);return(Si(ct)?lt.filter(function(Ft){return Ft.vars.preventOverlaps===ct}):lt).filter(function(Ft){return P.direction>0?Ft.end<=Bt:Ft.start>=st})},P.update=function(ct,It,lt){if(!(_&&!lt&&!ct)){var Ft=ti===!0?rt:P.scroll(),de=ct?0:(Ft-Bt)/Kt,oe=de<0?0:de>1?1:de||0,Ue=P.progress,Ye,Be,Ie,we,rn,Le,hn,Sn;if(It&&($t=Vt,Vt=_?Ot():Ft,v&&(Rt=wt,wt=i&&!N?i.totalProgress():oe)),m&&u&&!zn&&!Su&&Li&&(!oe&&Bt<Ft+(Ft-$t)/(kn()-Nl)*m?oe=1e-4:oe===1&&st>Ft+(Ft-$t)/(kn()-Nl)*m&&(oe=.9999)),oe!==Ue&&P.enabled){if(Ye=P.isActive=!!oe&&oe<1,Be=!!Ue&&Ue<1,Le=Ye!==Be,rn=Le||!!oe!=!!Ue,P.direction=oe>Ue?1:-1,P.progress=oe,rn&&!zn&&(Ie=oe&&!Ue?0:oe===1?1:Ue===1?2:3,N&&(we=!Le&&z[Ie+1]!=="none"&&z[Ie+1]||z[Ie],Sn=i&&(we==="complete"||we==="reset"||we in i))),I&&(Le||Sn)&&(Sn||d||!i)&&(Gn(I)?I(P):P.getTrailing(I).forEach(function(Rn){return Rn.endAnimation()})),N||($&&!zn&&!Su?($._dp._time-$._start!==$._time&&$.render($._dp._time-$._start),$.resetTo?$.resetTo("totalProgress",oe,i._tTime/i._tDur):($.vars.totalProgress=oe,$.invalidate().restart())):i&&i.totalProgress(oe,!!(zn&&(Mt||ct)))),u){if(ct&&g&&(he.style[g+R.os2]=ne),!V)bt(Ol(_e+Yt*oe));else if(rn){if(hn=!ct&&oe>Ue&&st+1>Ft&&Ft+1>=cs(U,R),T)if(!ct&&(Ye||hn)){var Ge=Ns(u,!0),Ze=Ft-Bt;Q_(u,De,Ge.top+(R===ln?Ze:0)+pn,Ge.left+(R===ln?0:Ze)+pn)}else Q_(u,he);to(Ye||hn?Qt:F),Y&&oe<1&&Ye||bt(_e+(oe===1&&!hn?Yt:0))}}v&&!gt.tween&&!zn&&!Su&&L.restart(!0),o&&(Le||S&&oe&&(oe<1||!ip))&&Xl(o.targets).forEach(function(Rn){return Rn.classList[Ye||S?"add":"remove"](o.className)}),a&&!N&&!ct&&a(P),rn&&!zn?(N&&(Sn&&(we==="complete"?i.pause().totalProgress(1):we==="reset"?i.restart(!0).pause():we==="restart"?i.restart(!0):i[we]()),a&&a(P)),(Le||!ip)&&(c&&Le&&Za(P,c),H[Ie]&&Za(P,H[Ie]),S&&(oe===1?P.kill(!1,1):H[Ie]=0),Le||(Ie=oe===1?1:3,H[Ie]&&Za(P,H[Ie]))),M&&!Ye&&Math.abs(P.getVelocity())>(Fl(M)?M:2500)&&(Ll(P.callbackAnimation),$?$.progress(1):Ll(i,we==="reverse"?1:!oe,1))):N&&a&&!zn&&a(P)}if(pt){var tn=_?Ft/_.duration()*(_._caScrollDist||0):Ft;b(tn+(B._isFlipped?1:0)),pt(tn)}Ct&&Ct(-Ft/_.duration()*(_._caScrollDist||0))}},P.enable=function(ct,It){P.enabled||(P.enabled=!0,Mn(U,"resize",Bl),D||Mn(U,"scroll",$a),Q&&Mn(s,"refreshInit",Q),ct!==!1&&(P.progress=Lt=0,Vt=$t=j=Ot()),It!==!1&&P.refresh())},P.getTween=function(ct){return ct&&gt?gt.tween:$},P.setPositions=function(ct,It,lt,Ft){if(_){var de=_.scrollTrigger,oe=_.duration(),Ue=de.end-de.start;ct=de.start+Ue*ct/oe,It=de.start+Ue*It/oe}P.refresh(!1,!1,{start:V_(ct,lt&&!!P._startClamp),end:V_(It,lt&&!!P._endClamp)},Ft),P.update()},P.adjustPinSpacing=function(ct){if(C&&ct){var It=C.indexOf(R.d)+1;C[It]=parseFloat(C[It])+ct+pn,C[1]=parseFloat(C[1])+ct+pn,to(C)}},P.disable=function(ct,It){if(ct!==!1&&P.revert(!0,!0),P.enabled&&(P.enabled=P.isActive=!1,It||$&&$.pause(),rt=0,Ht&&(Ht.uncache=1),Q&&yn(s,"refreshInit",Q),L&&(L.pause(),gt.tween&&gt.tween.kill()&&(gt.tween=0)),!D)){for(var lt=ve.length;lt--;)if(ve[lt].scroller===U&&ve[lt]!==P)return;yn(U,"resize",Bl),D||yn(U,"scroll",$a)}},P.kill=function(ct,It){P.disable(ct,It),$&&!It&&$.kill(),l&&delete fp[l];var lt=ve.indexOf(P);lt>=0&&ve.splice(lt,1),lt===jn&&Lu>0&&jn--,lt=0,ve.forEach(function(Ft){return Ft.scroller===P.scroller&&(lt=1)}),lt||ti||hr||(P.scroll.rec=0),i&&(i.scrollTrigger=null,ct&&i.revert({kill:!1}),It||i.kill()),mt&&[mt,vt,B,Tt].forEach(function(Ft){return Ft.parentNode&&Ft.parentNode.removeChild(Ft)}),Wl===P&&(Wl=0),u&&(Ht&&(Ht.uncache=1),lt=0,ve.forEach(function(Ft){return Ft.pin===u&&lt++}),lt||(Ht.spacer=0)),n.onKill&&n.onKill(P)},ve.push(P),P.enable(!1,!1),xt&&xt(P),i&&i.add&&!Kt){var ut=P.update;P.update=function(){P.update=ut,me.cache++,Bt||st||P.refresh()},Jt.delayedCall(.01,P.update),Kt=.01,Bt=st=0}else P.refresh();u&&_T()},s.register=function(n){return Ka||(Jt=n||l0(),o0()&&window.document&&s.enable(),Ka=Ul),Ka},s.defaults=function(n){if(n)for(var i in n)wu[i]=n[i];return wu},s.disable=function(n,i){Ul=0,ve.forEach(function(a){return a[i?"kill":"disable"](n)}),yn(ye,"wheel",$a),yn(Ne,"scroll",$a),clearInterval(Mu),yn(Ne,"touchcancel",ls),yn(De,"touchstart",ls),Tu(yn,Ne,"pointerdown,touchstart,mousedown",W_),Tu(yn,Ne,"pointerup,touchend,mouseup",X_),Ou.kill(),bu(yn);for(var r=0;r<me.length;r+=3)Eu(yn,me[r],me[r+1]),Eu(yn,me[r],me[r+2])},s.enable=function(){if(ye=window,Ne=document,bi=Ne.documentElement,De=Ne.body,Jt){if(Xl=Jt.utils.toArray,zl=Jt.utils.clamp,hp=Jt.core.context||ls,np=Jt.core.suppressOverwrites||ls,gp=ye.history.scrollRestoration||"auto",dp=ye.pageYOffset||0,Jt.core.globals("ScrollTrigger",s),De){Ul=1,ja=document.createElement("div"),ja.style.height="100vh",ja.style.position="absolute",x0(),hT(),sn.register(Jt),s.isTouch=sn.isTouch,cr=sn.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),cp=sn.isTouch===1,Mn(ye,"wheel",$a),mp=[ye,Ne,bi,De],Jt.matchMedia?(s.matchMedia=function(h){var d=Jt.matchMedia(),f;for(f in h)d.add(f,h[f]);return d},Jt.addEventListener("matchMediaInit",function(){g0(),Sp()}),Jt.addEventListener("matchMediaRevert",function(){return m0()}),Jt.addEventListener("matchMedia",function(){Wr(0,1),$r("matchMedia")}),Jt.matchMedia().add("(orientation: portrait)",function(){return rp(),rp})):console.warn("Requires GSAP 3.11.0 or later"),rp(),Mn(Ne,"scroll",$a);var n=De.hasAttribute("style"),i=De.style,r=i.borderTopStyle,a=Jt.core.Animation.prototype,o,l;for(a.revert||Object.defineProperty(a,"revert",{value:function(){return this.time(-.01,!0)}}),i.borderTopStyle="solid",o=Ns(De),ln.m=Math.round(o.top+ln.sc())||0,Bn.m=Math.round(o.left+Bn.sc())||0,r?i.borderTopStyle=r:i.removeProperty("border-top-style"),n||(De.setAttribute("style",""),De.removeAttribute("style")),Mu=setInterval(Z_,250),Jt.delayedCall(.5,function(){return Su=0}),Mn(Ne,"touchcancel",ls),Mn(De,"touchstart",ls),Tu(Mn,Ne,"pointerdown,touchstart,mousedown",W_),Tu(Mn,Ne,"pointerup,touchend,mouseup",X_),lp=Jt.utils.checkPrefix("transform"),Nu.push(lp),Ka=kn(),Ou=Jt.delayedCall(.2,Wr).pause(),Qa=[Ne,"visibilitychange",function(){var h=ye.innerWidth,d=ye.innerHeight;Ne.hidden?(k_=h,G_=d):(k_!==h||G_!==d)&&Bl()},Ne,"DOMContentLoaded",Wr,ye,"load",Wr,ye,"resize",Bl],bu(Mn),ve.forEach(function(h){return h.enable(0,1)}),l=0;l<me.length;l+=3)Eu(yn,me[l],me[l+1]),Eu(yn,me[l],me[l+2])}else if(Ne){var c=function h(){s.enable(),Ne.removeEventListener("DOMContentLoaded",h)};Ne.addEventListener("DOMContentLoaded",c)}}},s.config=function(n){"limitCallbacks"in n&&(ip=!!n.limitCallbacks);var i=n.syncInterval;i&&clearInterval(Mu)||(Mu=i)&&setInterval(Z_,i),"ignoreMobileResize"in n&&(cp=s.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(bu(yn)||bu(Mn,n.autoRefreshEvents||"none"),s0=(n.autoRefreshEvents+"").indexOf("resize")===-1)},s.scrollerProxy=function(n,i){var r=Kn(n),a=me.indexOf(r),o=Zr(r);~a&&me.splice(a,o?6:2),i&&(o?Wi.unshift(ye,i,De,i,bi,i):Wi.unshift(r,i))},s.clearMatchMedia=function(n){ve.forEach(function(i){return i._ctx&&i._ctx.query===n&&i._ctx.kill(!0,!0)})},s.isInViewport=function(n,i,r){var a=(Si(n)?Kn(n):n).getBoundingClientRect(),o=a[r?Xr:qr]*i||0;return r?a.right-o>0&&a.left+o<ye.innerWidth:a.bottom-o>0&&a.top+o<ye.innerHeight},s.positionInViewport=function(n,i,r){Si(n)&&(n=Kn(n));var a=n.getBoundingClientRect(),o=a[r?Xr:qr],l=i==null?o/2:i in Bu?Bu[i]*o:~i.indexOf("%")?parseFloat(i)*o/100:parseFloat(i)||0;return r?(a.left+l)/ye.innerWidth:(a.top+l)/ye.innerHeight},s.killAll=function(n){if(ve.slice(0).forEach(function(r){return r.vars.id!=="ScrollSmoother"&&r.kill()}),n!==!0){var i=Jr.killAll||[];Jr={},i.forEach(function(r){return r()})}},s})();ge.version="3.15.1";ge.saveStyles=function(s){return s?Xl(s).forEach(function(t){if(t&&t.style){var e=Mi.indexOf(t);e>=0&&Mi.splice(e,5),Mi.push(t,t.style.cssText,t.getBBox&&t.getAttribute("transform"),Jt.core.getCache(t),hp())}}):Mi};ge.revert=function(s,t){return Sp(!s,t)};ge.create=function(s,t){return new ge(s,t)};ge.refresh=function(s){return s?Bl(!0):(Ka||ge.register())&&Wr(!0)};ge.update=function(s){return++me.cache&&Us(s===!0?2:0)};ge.clearScrollMemory=_0;ge.maxScroll=function(s,t){return cs(s,t?Bn:ln)};ge.getScrollFunc=function(s,t){return Ds(Kn(s),t?Bn:ln)};ge.getById=function(s){return fp[s]};ge.getAll=function(){return ve.filter(function(s){return s.vars.id!=="ScrollSmoother"})};ge.isScrolling=function(){return!!Li};ge.snapDirectional=Mp;ge.addEventListener=function(s,t){var e=Jr[s]||(Jr[s]=[]);~e.indexOf(t)||e.push(t)};ge.removeEventListener=function(s,t){var e=Jr[s],n=e&&e.indexOf(t);n>=0&&e.splice(n,1)};ge.batch=function(s,t){var e=[],n={},i=t.interval||.016,r=t.batchMax||1e9,a=function(c,h){var d=[],f=[],u=Jt.delayedCall(i,function(){h(d,f),d=[],f=[]}).pause();return function(g){d.length||u.restart(!0),d.push(g.trigger),f.push(g),r<=d.length&&u.progress(1)}},o;for(o in t)n[o]=o.substr(0,2)==="on"&&Gn(t[o])&&o!=="onRefreshInit"?a(o,t[o]):t[o];return Gn(r)&&(r=r(),Mn(ge,"refresh",function(){return r=t.batchMax()})),Xl(s).forEach(function(l){var c={};for(o in n)c[o]=n[o];c.trigger=l,e.push(ge.create(c))}),e};var t0=function(t,e,n,i){return e>i?t(i):e<0&&t(0),n>i?(i-e)/(n-e):n<0?e/(e-n):1},op=function s(t,e){e===!0?t.style.removeProperty("touch-action"):t.style.touchAction=e===!0?"auto":e?"pan-"+e+(sn.isTouch?" pinch-zoom":""):"none",t===bi&&s(De,e)},Pu={auto:1,scroll:1},ST=function(t){var e=t.event,n=t.target,i=t.axis,r=(e.changedTouches?e.changedTouches[0]:e).target,a=r._gsap||Jt.core.getCache(r),o=kn(),l;if(!a._isScrollT||o-a._isScrollT>2e3){for(;r&&r!==De&&(r.scrollHeight<=r.clientHeight&&r.scrollWidth<=r.clientWidth||!(Pu[(l=Di(r)).overflowY]||Pu[l.overflowX]));)r=r.parentNode;a._isScroll=r&&r!==n&&!Zr(r)&&(Pu[(l=Di(r)).overflowY]||Pu[l.overflowX]),a._isScrollT=o}(a._isScroll||i==="x")&&(e.stopPropagation(),e._gsapAllow=!0)},y0=function(t,e,n,i){return sn.create({target:t,capture:!0,debounce:!1,lockAxis:!0,type:e,onWheel:i=i&&ST,onPress:i,onDrag:i,onScroll:i,onEnable:function(){return n&&Mn(Ne,sn.eventTypes[0],n0,!1,!0)},onDisable:function(){return yn(Ne,sn.eventTypes[0],n0,!0)}})},bT=/(input|label|select|textarea)/i,e0,n0=function(t){var e=bT.test(t.target.tagName);(e||e0)&&(t._gsapAllow=!0,e0=e)},TT=function(t){Vr(t)||(t={}),t.preventDefault=t.isNormalizer=t.allowClicks=!0,t.type||(t.type="wheel,touch"),t.debounce=!!t.debounce,t.id=t.id||"normalizer";var e=t,n=e.normalizeScrollX,i=e.momentum,r=e.allowNestedScroll,a=e.onRelease,o,l,c=Kn(t.target)||bi,h=Jt.core.globals().ScrollSmoother,d=h&&h.get(),f=cr&&(t.content&&Kn(t.content)||d&&t.content!==!1&&!d.smooth()&&d.content()),u=Ds(c,ln),g=Ds(c,Bn),p=1,m=(sn.isTouch&&ye.visualViewport?ye.visualViewport.scale*ye.visualViewport.width:ye.outerWidth)/ye.innerWidth,x=0,y=Gn(i)?function(){return i(o)}:function(){return i||2.8},S,v,T=y0(c,t.type,!0,r),w=function(){return v=!1},_=ls,M=ls,I=function(){l=cs(c,ln),M=zl(cr?1:0,l),n&&(_=zl(0,cs(c,Bn))),S=Yr},R=function(){f._gsap.y=Ol(parseFloat(f._gsap.y)+u.offset)+"px",f.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(f._gsap.y)+", 0, 1)",u.offset=u.cacheID=0},N=function(){if(v){requestAnimationFrame(w);var ot=Ol(o.deltaY/2),J=M(u.v-ot);if(f&&J!==u.v+u.offset){u.offset=J-u.v;var P=Ol((parseFloat(f&&f._gsap.y)||0)-u.offset);f.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+P+", 0, 1)",f._gsap.y=P+"px",u.cacheID=me.cache,Us()}return!0}u.offset&&R(),v=!0},U,X,D,V,H=function(){I(),U.isActive()&&U.vars.scrollY>l&&(u()>l?U.progress(1)&&u(l):U.resetTo("scrollY",l))};return f&&Jt.set(f,{y:"+=0"}),t.ignoreCheck=function(z){return cr&&z.type==="touchmove"&&N(z)||p>1.05&&z.type!=="touchstart"||o.isGesturing||z.touches&&z.touches.length>1},t.onPress=function(){v=!1;var z=p;p=Ol((ye.visualViewport&&ye.visualViewport.scale||1)/m),U.pause(),z!==p&&op(c,p>1.01?!0:n?!1:"x"),X=g(),D=u(),I(),S=Yr},t.onRelease=t.onGestureStart=function(z,ot){if(u.offset&&R(),!ot)V.restart(!0);else{me.cache++;var J=y(),P,Q;n&&(P=g(),Q=P+J*.05*-z.velocityX/.227,J*=t0(g,P,Q,cs(c,Bn)),U.vars.scrollX=_(Q)),P=u(),Q=P+J*.05*-z.velocityY/.227,J*=t0(u,P,Q,cs(c,ln)),U.vars.scrollY=M(Q),U.invalidate().duration(J).play(.01),(cr&&U.vars.scrollY>=l||P>=l-1)&&Jt.to({},{onUpdate:H,duration:J})}a&&a(z)},t.onWheel=function(){U._ts&&U.pause(),kn()-x>1e3&&(S=0,x=kn())},t.onChange=function(z,ot,J,P,Q){if(Yr!==S&&I(),ot&&n&&g(_(P[2]===ot?X+(z.startX-z.x):g()+ot-P[1])),J){u.offset&&R();var Nt=Q[2]===J,Gt=Nt?D+z.startY-z.y:u()+J-Q[1],j=M(Gt);Nt&&Gt!==j&&(D+=j-Gt),u(j)}(J||ot)&&Us()},t.onEnable=function(){op(c,n?!1:"x"),ge.addEventListener("refresh",H),Mn(ye,"resize",H),u.smooth&&(u.target.style.scrollBehavior="auto",u.smooth=g.smooth=!1),T.enable()},t.onDisable=function(){op(c,!0),yn(ye,"resize",H),ge.removeEventListener("refresh",H),T.kill()},t.lockAxis=t.lockAxis!==!1,o=new sn(t),o.iOS=cr,cr&&!u()&&u(1),cr&&Jt.ticker.add(ls),V=o._dc,U=Jt.to(o,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:v0(u,u(),function(){return U.pause()})},onUpdate:Us,onComplete:V.vars.onComplete}),o};ge.sort=function(s){if(Gn(s))return ve.sort(s);var t=ye.pageYOffset||0;return ge.getAll().forEach(function(e){return e._sortY=e.trigger?t+e.trigger.getBoundingClientRect().top:e.start+ye.innerHeight}),ve.sort(s||function(e,n){return(e.vars.refreshPriority||0)*-1e6+(e.vars.containerAnimation?1e6:e._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};ge.observe=function(s){return new sn(s)};ge.normalizeScroll=function(s){if(typeof s>"u")return Qn;if(s===!0&&Qn)return Qn.enable();if(s===!1){Qn&&Qn.kill(),Qn=s;return}var t=s instanceof sn?s:TT(s);return Qn&&Qn.target===t.target&&Qn.kill(),Zr(t.target)&&(Qn=t),t};ge.core={_getVelocityProp:yu,_inputObserver:y0,_scrollers:me,_proxies:Wi,bridge:{ss:function(){Li||$r("scrollStart"),Li=kn()},ref:function(){return zn}}};l0()&&Jt.registerPlugin(ge);var M0={uniforms:{tDiffuse:{value:null},dir:{value:new Dt(1,0)},focus:{value:.5},band:{value:.14},amount:{value:0},vignette:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform vec2 dir; uniform float focus, band, amount, vignette; varying vec2 vUv;
    void main(){
      float d = max(0.0, abs(vUv.y - focus) - band);
      vec2 o = dir * smoothstep(0.0, 0.42, d) * amount;
      vec4 c = texture2D(tDiffuse, vUv) * 0.1633;
      c += (texture2D(tDiffuse, vUv + o) + texture2D(tDiffuse, vUv - o)) * 0.1531;
      c += (texture2D(tDiffuse, vUv + 2.0 * o) + texture2D(tDiffuse, vUv - 2.0 * o)) * 0.12245;
      c += (texture2D(tDiffuse, vUv + 3.0 * o) + texture2D(tDiffuse, vUv - 3.0 * o)) * 0.0918;
      c += (texture2D(tDiffuse, vUv + 4.0 * o) + texture2D(tDiffuse, vUv - 4.0 * o)) * 0.051;
      if (vignette > 0.0) { vec2 q = vUv - 0.5; c.rgb *= 1.0 - vignette * dot(q, q) * 1.4; }
      gl_FragColor = c;
    }`};Cl.registerPlugin(ge);var Yl=window.DKK,no=document.getElementById("factory"),hs=document.getElementById("stage"),ET=document.getElementById("labels"),Xi=matchMedia("(prefers-reduced-motion: reduce)").matches,wT=matchMedia("(pointer: coarse)").matches,AT=navigator.connection?.saveData;function RT(){try{let s=document.createElement("canvas");return!!(s.getContext("webgl2")||s.getContext("webgl"))}catch{return!1}}!RT()||AT?(document.documentElement.classList.add("no-3d"),no.remove()):CT();function CT(){let s=!0,t=0,e=0,n=()=>innerWidth<760,i=wT||innerWidth<900?"low":"high",r=new Hh({canvas:no,antialias:i==="high",alpha:!0,powerPreference:"high-performance"}),a=/[?&]hq=1/.test(location.search);r.setPixelRatio(Math.min(devicePixelRatio,i==="high"?1.75:1.5)),r.toneMapping=Ar,r.toneMappingExposure=1.08,r.shadowMap.enabled=i==="high",r.shadowMap.type=Er;let o=new gr,l=new In(30,1,.5,400),c=i==="high";if(c){let A=new Ia(r);o.environment=A.fromScene(new qh,.04).texture,o.environmentIntensity=.5,A.dispose()}let h=new Ho(16774886,13218959,1.7);o.add(h);let d=new Xo(16773334,2.6);d.position.set(14,26,12),o.add(d),d.castShadow=r.shadowMap.enabled,d.shadow.mapSize.set(2048,2048),d.shadow.radius=3,d.shadow.bias=-6e-4,Object.assign(d.shadow.camera,{left:-24,right:24,top:20,bottom:-20,near:1,far:70});let f=[],u={},g=(A,G={})=>{var W;return u[W=A+JSON.stringify(G)]||(u[W]=c?new qs({color:A,roughness:.82,metalness:0,...G}):new ei({color:A,...G}))},p={dough:"#dcc7a0",ground:"#f2ead9",path:"#fffaf0",cream:"#fbf6ec",wall:"#f7f0e2",green:"#1f5f38",green2:"#2f7d4f",leaf:"#5f9a4e",leaf2:"#7fb35f",black:"#2a2a2a",wood:"#c98b2b",berry:"#d9423a",skin:"#e3b48f",glass:"#bfe3ea",steel:"#b9bfbd",road:"#cdbd9c",blue:"#6c8fc7"},m=new ei({color:"#3d4b45",emissive:"#ffcf7a",emissiveIntensity:0}),x=new ei({color:"#fff3d0",emissive:"#ffcf7a",emissiveIntensity:0}),y={},S=(A,G)=>y[A]||(y[A]=G());function v(A,G,W,nt,it=.12,dt){let Z=S(`rb${A},${G},${W},${it}`,()=>new Xh(A,G,W,2,Math.min(it,A/2,G/2,W/2))),ft=new ue(Z,dt||g(nt));return ft.castShadow=ft.receiveShadow=!0,ft}function T(A,G,W,nt,it=16,dt){let Z=S(`cy${A},${G},${W},${it}`,()=>new xr(A,G,W,it)),ft=new ue(Z,dt||g(nt));return ft.castShadow=ft.receiveShadow=!0,ft}function w(A,G,W,nt=16){let it=S(`sp${A},${nt}`,()=>new Mr(A,nt,Math.round(nt*.75))),dt=new ue(it,W||g(G));return dt.castShadow=!0,dt}function _(A,G,W,nt,it=0){return A.position.set(G,W,nt),A.rotation.y=it,A}function M(A,G,W,nt){let it=new vr;it.moveTo(-A/2,0),it.lineTo(A/2,0),it.lineTo(0,G),it.closePath();let dt=S(`pr${A},${G},${W}`,()=>{let ft=new ya(it,{depth:W,bevelEnabled:!0,bevelSize:.06,bevelThickness:.06,bevelSegments:1});return ft.translate(0,0,-W/2),ft}),Z=new ue(dt,g(nt));return Z.castShadow=Z.receiveShadow=!0,Z}function I(A,G,W,nt,it,dt,Z,ft=0,yt=.25){let qt=(G-yt*(it+1))/it;for(let Me=0;Me<nt;Me++)for(let Oe=0;Oe<it;Oe++){let We=v(qt,W,.08,null,.03,m);We.castShadow=!1,_(We,ft-G/2+yt+qt/2+Oe*(qt+yt),Z+Me*(W+.35),dt),A.add(We)}}function R(A,G,W,nt=512,it=128,dt="700 72px Unbounded, Arial"){let Z=document.createElement("canvas");Z.width=nt,Z.height=it;let ft=Z.getContext("2d");ft.fillStyle=G,ft.fillRect(0,0,nt,it),ft.fillStyle=W,ft.font=dt,ft.textAlign="center",ft.textBaseline="middle",ft.fillText(A,nt/2,it/2+4);let yt=new Eo(Z);return yt.colorSpace=Hn,yt.anisotropy=4,yt}function N(A=p.green,G=0,W=0,nt=0){let it=new Ve,dt=T(.13,.15,.42,p.black,8);dt.position.y=.21,it.add(dt);let Z=T(.16,.2,.5,A,10);Z.position.y=.66,it.add(Z);let ft=T(.205,.205,.08,p.black,10);ft.position.y=.58,it.add(ft);let yt=w(.15,p.skin,null,12);yt.position.y=1.04,it.add(yt);let qt=w(.16,A,null,12);return qt.scale.set(1,.6,1),qt.position.y=1.12,it.add(qt),it.scale.setScalar(1.05),_(it,G,0,W,nt),it.userData.bob=Math.random()*6,it}function U(A,G,W=1,nt=0){let it=new Ve,dt=T(.1,.14,.7,"#8a5a2b",6);if(dt.position.y=.35,it.add(dt),nt){let Z=new ue(S("cone",()=>new Co(.55,1.4,7)),g(p.leaf));Z.position.y=1.3,Z.castShadow=!0,it.add(Z)}else{let Z=w(.55,p.leaf2,null,8);Z.position.y=1.15;let ft=w(.38,p.leaf,null,8);ft.position.set(.3,1.45,.1),it.add(Z,ft)}return it.scale.setScalar(W),_(it,A,0,G,Math.random()*6)}function X(A=p.wood,G=.5){return v(G,G*.8,G,A,.05)}function D(A=1){let G=new Ve,W=T(.32,.32,.16,"#f6e9d6",18);W.position.y=.08;let nt=T(.32,.32,.05,"#e98a9b",18);nt.position.y=.185;let it=T(.26,.26,.14,"#fff8ee",18);it.position.y=.28;let dt=w(.07,p.berry,null,8);return dt.position.y=.38,G.add(W,nt,it,dt),G.scale.setScalar(A),G}function V(A,G){let W=new Ve,nt=T(.05,.06,1.8,p.black,6);nt.position.y=.9;let it=w(.14,null,x,10);it.position.y=1.85,W.add(nt,it);let dt=new Sr(16762992,0,6,1.6);return dt.position.y=1.7,W.add(dt),f.push(dt),_(W,A,0,G)}let H=new Ve;o.add(H);let z=v(38,1.4,28,p.dough,.6);z.position.y=-.72,H.add(z);let ot=v(37,.2,27,p.ground,.5);ot.position.y=-.08,ot.castShadow=!1,H.add(ot);let J=v(3,.06,13,p.road,.1);_(J,-18.5,.02,-3),J.castShadow=!1;let P=v(26,.06,1.6,p.road,.1);_(P,-3,.03,-11.2),P.castShadow=!1,H.add(P);let Q={},Nt=[],Gt=(A,G,W)=>{let nt=new Ve;return nt.position.set(G,0,W),nt.userData.station=A,H.add(nt),Q[A]={group:nt,pos:new k(G,0,W),top:3},Nt.push(nt),nt};{let A=Gt("supplier",-14,-6.5),G=v(3.2,2,2.6,p.wall);G.position.y=1,A.add(G);let W=M(3.6,1.2,2.9,"#a2552f");W.position.y=2,A.add(W);let nt=v(1,1.3,.08,"#7a3e20",.04);_(nt,0,.65,1.32),A.add(nt);let it=T(.6,.6,2.8,p.steel,14);_(it,2.3,1.4,-.4);let dt=w(.6,p.steel);dt.scale.y=.6,_(dt,2.3,2.8,-.4),A.add(it,dt);for(let Z=0;Z<3;Z++)for(let ft=0;ft<6;ft++){let yt=w(.26,p.leaf,null,8);if(_(yt,-2.6+ft*.55,.2,2.4+Z*.7),A.add(yt),(Z+ft)%2){let qt=w(.07,p.berry,null,6);_(qt,-2.5+ft*.55,.36,2.55+Z*.7),A.add(qt)}}for(let Z=0;Z<4;Z++){let ft=X();_(ft,2.2+Z%2*.55,.2+Math.floor(Z/2)*.41,1.5),A.add(ft)}Q.supplier.top=3.6}{let A=Gt("intake",-7.5,-3.2),G=v(6,2.6,4.2,p.wall);G.position.y=1.3,A.add(G);let W=M(6.5,1.3,4.6,p.green);W.rotation.y=Math.PI/2,W.position.y=2.6,W.scale.set(.68,1,1.45),A.add(W);let nt=v(6.05,.3,4.25,p.black,.05);nt.position.y=.15,A.add(nt);let it=v(2.2,1.7,.1,"#4a4f4c",.04);_(it,-1.2,.95,2.11),A.add(it),I(A,2.4,.5,1,3,2.12,1.6,1.6);let dt=new ue(new qn(2.6,.55),new Ln({map:R("\u0412\u0425\u041E\u0414\u041D\u041E\u0419 \u041A\u041E\u041D\u0422\u0420\u041E\u041B\u042C","#1f5f38","#fff",1024,200,"700 70px Unbounded, Arial")}));_(dt,0,2.25,2.13),A.add(dt);for(let qt=0;qt<3;qt++){let Me=v(1.1,.14,1.1,p.wood,.03);_(Me,-2+qt*1.3,.07,3.1),A.add(Me);for(let Oe=0;Oe<3;Oe++){let We=v(.45,.3,.8,"#fffdf7",.14);_(We,-2.25+qt*1.3+Oe%2*.5,.3+Math.floor(Oe/2)*.3,3.1),A.add(We)}}let Z=new Ve,ft=w(.32,null,new ei({color:p.glass,transparent:!0,opacity:.75})),yt=T(.09,.09,.4,p.glass);yt.position.y=.4,Z.add(ft,yt),_(Z,2.2,3.15,.8),A.add(Z),A.userData.spin=Z,A.add(N(p.green,1.2,2.8,-.4)),Q.intake.top=3.9}{let A=Gt("gate",-3.2,4.2),G=v(2.4,2.1,2,p.wall);G.position.y=1.05,A.add(G);let W=v(2.8,.25,2.4,"#7a4fa0",.08);W.position.y=2.2,A.add(W),I(A,1.6,.6,1,2,1.01,1.2,0);let nt=new Ve,it=v(.2,2.2,.2,p.black,.05);_(it,-1,1.1,0);let dt=it.clone();dt.position.x=1;let Z=v(2.2,.35,.22,"#7a4fa0",.06);Z.position.y=2.25,nt.add(it,dt,Z);let ft=new ue(new qn(1.9,.3),new Ln({map:R("\u0421\u0410\u041D\u041F\u0420\u041E\u041F\u0423\u0421\u041A\u041D\u0418\u041A","#7a4fa0","#fff",1024,160,"700 74px Unbounded, Arial")}));_(ft,0,2.25,.12),nt.add(ft),_(nt,2.4,0,.6),A.add(nt);let yt=v(.12,.9,1,p.steel,.04);_(yt,2.4,.45,.6),A.add(yt);let qt=[];for(let Oe=0;Oe<4;Oe++){let We=N(Oe%2?p.green:"#245a44",2.6,1.8+Oe*.7,Math.PI);qt.push(We),A.add(We)}let Me=N("#7a4fa0",1.5,.9,.8);A.add(Me),A.userData.queue=qt,Q.gate.top=3.2}{let A=Gt("shop",3,-3.6),G=v(10,3.2,6.2,p.wall,.18);G.position.y=1.6,A.add(G);let W=v(10.05,.45,6.25,p.black,.08);W.position.y=.22,A.add(W);for(let yt=0;yt<5;yt++){let qt=new ue(S("saw",()=>{let Oe=new vr;Oe.moveTo(0,0),Oe.lineTo(2,0),Oe.lineTo(0,1.1),Oe.closePath();let We=new ya(Oe,{depth:6.2,bevelEnabled:!1});return We.translate(-1,0,-3.1),We}),g(p.green));qt.castShadow=!0,_(qt,-4+yt*2,3.2,0),A.add(qt);let Me=v(.06,1,6,null,.02,m);_(Me,-5+yt*2+.02,3.7,0),Me.rotation.z=0,A.add(Me)}I(A,9,.7,2,7,3.12,1.05);let nt=T(.35,.45,2.4,"#b9a585",12);_(nt,3.6,4.4,-1.8),A.add(nt);let it=[];for(let yt=0;yt<4;yt++){let qt=w(.32,null,new ei({color:"#ffffff",transparent:!0,opacity:.8}),10);qt.castShadow=!1,_(qt,3.6,5.8+yt*.6,-1.8),it.push(qt),A.add(qt)}A.userData.steam=it;let dt=v(9,.35,.9,"#333",.08);_(dt,0,.55,4),A.add(dt);for(let yt=0;yt<6;yt++){let qt=T(.05,.05,.5,p.steel,6);_(qt,-4+yt*1.6,.2,4),A.add(qt)}let Z=[];for(let yt=0;yt<7;yt++){let qt=D(.9);qt.position.set(-4.3+yt*1.3,.73,4),Z.push(qt),A.add(qt)}A.userData.cakes=Z;let ft=new ue(new qn(3.4,.6),new Ln({map:R("\u041F\u0420\u041E\u0418\u0417\u0412\u041E\u0414\u0421\u0422\u0412\u041E","#1f5f38","#fff",1024,180,"700 78px Unbounded, Arial")}));_(ft,-2.4,2.75,3.13),A.add(ft),A.add(N(p.green,-3.2,4.9,0),N("#c98b2b",1.4,4.9,.3),N(p.green,3.8,4.8,-.2)),Q.shop.top=5.2}{let A=Gt("labs",11,-7),G=v(4.4,2.4,3.2,"#ffffff");G.position.y=1.2,A.add(G);let W=v(4.45,.35,3.25,"#3f8f7a",.05);W.position.y=1.9,A.add(W),I(A,4,.6,1,4,1.62,.9);let nt=new Ve,it=new ei({color:"#cfeff3",transparent:!0,opacity:.7}),dt=w(.9,null,it,20);dt.position.y=.9;let Z=T(.28,.32,.9,null,14,it);Z.position.y=2;let ft=w(.7,"#7fd1a6",null,16);ft.scale.y=.55,ft.position.y=.6,nt.add(ft,dt,Z),_(nt,0,2.4,0),A.add(nt),A.userData.bubble=ft,A.add(N("#ffffff",-1.5,2.2,.4)),Q.labs.top=5.6}{let A=Gt("store",13,.4),G=v(4,2.6,3.6,"#eef3f4");G.position.y=1.3,A.add(G);let W=v(4.3,.25,3.9,"#9fb7c6",.08);W.position.y=2.7,A.add(W);let nt=v(1.6,1.9,.08,"#c9d6dc",.04);_(nt,-.6,.95,1.82),A.add(nt);let it=new ue(new qn(.8,.8),new Ln({map:R("\u2744","#eef3f4","#6c8fc7",128,128,"96px Arial")}));_(it,1.1,1.6,1.82),A.add(it);for(let dt=0;dt<5;dt++){let Z=X("#d9b47a",.55);_(Z,-1.2+dt%3*.6,.22+Math.floor(dt/3)*.45,2.7),A.add(Z)}Q.store.top=3.6}{let A=Gt("retail",12.5,8),G=v(4.6,2.4,3.4,p.cream);G.position.y=1.2,A.add(G);let W=v(4.9,.3,3.7,p.green,.1);W.position.y=2.5,A.add(W);let nt=new ue(new qn(2.4,.6),new Ln({map:R("Safia","#1f5f38","#ffffff",512,128,"italic 700 84px Georgia, serif"),transparent:!0}));_(nt,0,2.95,.4),A.add(nt);let it=v(3.6,1.2,.08,null,.03,m);_(it,0,1.15,1.72),A.add(it);for(let dt=0;dt<8;dt++){let Z=v(.56,.06,1,dt%2?"#ffffff":p.green,.02);Z.rotation.x=.45,_(Z,-1.96+dt*.56,1.95,2.1),A.add(Z)}for(let dt=0;dt<2;dt++){let Z=new Ve,ft=T(.04,.04,.6,p.black,6);ft.position.y=.3;let yt=T(.35,.35,.05,"#fff",14);yt.position.y=.62;let qt=D(.45);qt.position.y=.64,Z.add(ft,yt,qt),_(Z,-1.2+dt*2.4,0,3.3),A.add(Z)}A.add(N("#e98a9b",-.2,3.4,Math.PI*.9),N("#6c8fc7",.6,3.6,Math.PI*1.1)),Q.retail.top=3.6}{let A=Gt("returns",4,7.6),G=v(5.8,2.4,3,p.wall);_(G,0,1.2,-1.2),A.add(G);let W=S("hangar",()=>new xr(1.62,1.62,6.1,20,1,!1,0,Math.PI)),nt=new ue(W,g("#2f7d4f"));nt.rotation.z=Math.PI/2,nt.rotation.y=Math.PI/2,nt.rotation.order="YZX",nt.rotation.set(0,0,0),nt.rotateZ(Math.PI/2),nt.rotateX(Math.PI/2),nt.scale.set(1,1,.55),_(nt,0,2.4,-1.2),nt.castShadow=nt.receiveShadow=!0,A.add(nt);let it=v(2.6,1.7,.08,"#3d4643",.04);_(it,-.9,.85,.32),A.add(it);let dt=new ue(new qn(3.6,.5),new Ln({map:R("\u041F\u0420\u0418\u0401\u041C\u041A\u0410 \u0412\u041E\u0417\u0412\u0420\u0410\u0422\u041E\u0412","#2f7d4f","#fff",1024,140,"700 64px Unbounded, Arial")}));_(dt,.4,2.05,.33),A.add(dt);let Z=v(5.2,.22,.7,"#3a3a3a",.06);_(Z,.2,.5,1.05),A.add(Z);for(let yt=0;yt<7;yt++){let qt=T(.04,.04,.4,p.steel,6);_(qt,-2.2+yt*.75,.2,1.05),A.add(qt)}let ft=[];for(let yt=0;yt<4;yt++){let qt=X("#f1e2c4",.5);_(qt,2.6-yt*1.4,.82,1.05),ft.push(qt),A.add(qt)}A.userData.crates=ft,[["#4a4f4c","\u0423\u0422\u0418\u041B\u0418\u0417\u0410\u0426\u0418\u042F"],[p.wood,"\u0421\u0422\u041E\u041B\u041E\u0412\u0410\u042F"],[p.green,"\u041F\u0415\u0420\u0421\u041E\u041D\u0410\u041B\u0423"],[p.blue,"\u0420\u0415\u0421\u0422\u0410\u0412\u0420\u0410\u0426\u0418\u042F"]].forEach(([yt,qt],Me)=>{let Oe=-2.25+Me*1.5,We=v(1.1,.9,.9,yt,.1);_(We,Oe,.45,2.35),A.add(We);let Yi=v(1.14,.08,.94,"#ffffff",.03);_(Yi,Oe,.92,2.35),A.add(Yi);let Te=new ue(new qn(1,.24),new Ln({map:R(qt,"#ffffff","#15211b",512,120,"700 52px Unbounded, Arial")}));_(Te,Oe,.55,2.81),A.add(Te)}),A.add(N(p.green,-1.5,1.75,Math.PI),N(p.green,0,1.75,Math.PI),N("#245a44",1.5,1.75,Math.PI)),Q.returns.top=3.9}{let A=Gt("office",-10.5,7),G=v(5,3.8,3.6,p.wall);G.position.y=1.9,A.add(G);let W=v(5.3,.3,3.9,p.green,.1);W.position.y=3.9,A.add(W),I(A,4.6,.7,2,5,1.82,1.1);let nt=T(.05,.05,2.4,p.steel,6);_(nt,2,5.2,-1.2),A.add(nt);let it=v(1,.6,.04,p.green2,.02);_(it,2.52,6,-1.2),A.add(it),A.userData.flag=it;for(let Z=0;Z<5;Z++){let ft=v(.6,.06,.8,Z%2?"#ffffff":"#f3efe6",.02);_(ft,3.2,.06+Z*.07,1.4,Z*.1),A.add(ft)}let dt=new ue(new qn(2.4,.5),new Ln({map:R("\u041E\u0424\u0418\u0421 \u0414\u041A\u041A","#2a2a2a","#fff",1024,210,"700 96px Unbounded, Arial")}));_(dt,0,3.35,1.82),A.add(dt),A.add(N(p.green,1.2,2.5,.3)),Q.office.top=6.6}let j=[];[[-17,-11,1.2,1],[-16.5,10.5,1,0],[-12,-11.5,.9,0],[-1,11.5,1.1,1],[8,12,.9,0],[17,-11,1.2,1],[17.2,4,1,0],[6.5,-11.6,.8,1],[-17.2,1,1.1,0],[16.5,11.5,.9,1],[-6,11.6,.8,0],[-3.5,-7.8,.8,1]].forEach(([A,G,W,nt])=>{let it=U(A,G,W,nt);j.push(it),H.add(it)}),[[-5,1.2],[1,6.6],[8.5,3.6],[-14,3],[9,-10]].forEach(([A,G])=>{let W=V(A,G);j.push(W),H.add(W)});function Mt(A){let G=new Ve,W=v(.9,.9,1,"#ffffff",.12);_(W,.9,.6,0);let nt=v(1.8,1.2,1.1,A,.1);_(nt,-.5,.75,0);let it=new ue(new qn(1.3,.4),new Ln({map:R("Safia",A,"#ffffff",256,80,"italic 700 52px Georgia, serif")}));_(it,-.5,.8,.56),G.add(it);let dt=T(.2,.2,1.15,"#222",10);dt.rotation.x=Math.PI/2;let Z=dt.clone();return _(dt,-.9,.2,0),_(Z,.8,.2,0),dt.rotation.x=Z.rotation.x=Math.PI/2,G.add(W,nt,dt,Z),G}let Lt=Mt(p.green);H.add(Lt);let Ot=Mt("#c98b2b");Ot.scale.setScalar(.85),H.add(Ot);let gt=Yl.route.map(A=>A.id),Ht={supplier:[-13.6,-2.4],intake:[-7.5,.6],gate:[-3.2,6.6],shop:[3,1.6],labs:[9.2,-3.4],store:[12.4,3.4],retail:[9.6,11],returns:[4,11.6],office:[-6,10.6]},fe=gt.map(A=>new k(Ht[A][0],.12,Ht[A][1]));fe.push(new k(-15.6,.12,4.5));let Vt=new Xs(fe,!0,"centripetal",.5),$t=new ue(new ko(Vt,400,.16,6,!0),new ei({color:"#ffffff"}));$t.scale.y=.25,$t.receiveShadow=!0,H.add($t);let Bt=70,st=new Mr(.17,10,8),mt=new _r(st,new ei({color:"#ffffff"}),Bt);mt.castShadow=!1,H.add(mt);let vt=gt.map((A,G)=>G/fe.length),B={},Tt=A=>B[A]||(B[A]=new ie(Yl.teams[Yl.route.find(G=>G.id===A).team].color)),jt=new ie("#ffffff"),Xt=new Pe,Kt=new ie;gt.forEach((A,G)=>{let W=new ue(new zo(.45,.75,28),new Ln({color:Tt(A),side:mi}));W.rotation.x=-Math.PI/2,W.position.copy(fe[G]).setY(.16),H.add(W),Q[A].ring=W,Q[A].pad=fe[G]});let te=new Ve;H.add(te);let Qt=[],F=(A,G,W,nt)=>{let it=v(.16,.2,.03,A,.02);return it.position.set(G,W,nt),it};{let A=new Ve,G=v(.46,.56,.34,"#fffaf0",.16);G.position.y=.28;let W=T(.07,.1,.1,"#c9b48f",8);W.position.y=.6;let nt=v(.47,.1,.35,"#a2552f",.03);nt.position.y=.3,A.add(G,W,nt),Qt.push(A)}{let A=Qt[0].clone();A.add(F("#2f9a55",.24,.38,.12)),Qt.push(A)}{let A=new Ve,G=new ue(new Mr(.34,18,10,0,Math.PI*2,Math.PI/2,Math.PI/2),g(p.steel,{side:mi}));G.position.y=.34;let W=w(.27,"#f1dcb2",null,14);W.scale.y=.55,W.position.y=.3,A.add(G,W),Qt.push(A)}{let A=D(1);Qt.push(A)}{let A=D(1),G=T(.05,.05,.36,"#cfeff3",10);G.position.set(.36,.18,.1);let W=T(.045,.045,.14,"#7fd1a6",10);W.position.set(.36,.08,.1),A.add(G,W),Qt.push(A)}{let A=new Ve,G=v(.62,.4,.62,"#ffffff",.05);G.position.y=.2;let W=v(.64,.41,.09,p.green,.02);W.position.y=.2;let nt=v(.09,.41,.64,p.green,.02);nt.position.y=.2;let it=w(.08,p.green,null,8);it.position.y=.43,A.add(G,W,nt,it),Qt.push(A)}{let A=new Ve,G=T(.42,.36,.04,"#ffffff",22);G.position.y=.02;let W=D(.9);W.position.y=.04,A.add(G,W),Qt.push(A)}{let A=Qt[5].clone();A.add(F(p.berry,.33,.3,.2)),Qt.push(A)}{let A=new Ve,G=v(.5,.04,.64,"#3a3a3a",.03);G.position.y=.03;let W=v(.42,.02,.54,"#ffffff",.01);W.position.y=.06;for(let it=0;it<4;it++){let dt=v(.3,.005,.025,"#9aa5a0",.002);dt.position.set(-.03,.072,-.16+it*.1),A.add(dt)}let nt=v(.18,.05,.08,p.steel,.02);nt.position.set(0,.08,-.3),A.add(G,W,nt),Qt.push(A)}Qt.forEach((A,G)=>{A.visible=G===0,A.traverse(W=>{W.isMesh&&(W.castShadow=!0)}),te.add(A)});let he=new ue(new Ro(.42,24),new Ln({color:"#1b2a20",transparent:!0,opacity:.2,depthWrite:!1}));he.rotation.x=-Math.PI/2,H.add(he);let se=1.8;te.scale.setScalar(se);let ee=new k,bt=new k,_e=0,Yt=1;function ne(A,G,W){let nt=Math.max(0,A-1),it=Math.min(pt-1,Math.floor(nt)),dt=A<=1?0:_t(nt-it),Z=(it+(it===pt-1?0:dt))/fe.length;Vt.getPoint(Z,ee),Vt.getTangent(Z,bt);let ft=it<pt-1?Math.sin(dt*Math.PI):0;te.position.set(ee.x,.2+ft*1.15,ee.z),te.rotation.y=Math.atan2(bt.x,bt.z),te.rotation.x=ft*.18*(dt<.5?1:-1);let yt=Math.min(pt-1,Math.round(it+dt));yt!==_e&&(Qt[_e].visible=!1,Qt[yt].visible=!0,_e=yt);let qt=1-.35*Math.exp(-Math.pow((dt-.5)/.09,2))*(it<pt-1?1:0);te.scale.setScalar(se*qt*Yt),he.position.set(ee.x,.19,ee.z),he.scale.setScalar((1-ft*.45)*Yt),he.material.opacity=.22-ft*.12}let C={};Yl.route.forEach(A=>{let G=Yl.teams[A.team],W=document.createElement("button");W.type="button",W.className="label",W.innerHTML=`<i style="background:${G.color}">${A.n}</i><span>${A.title}</span>`,W.setAttribute("aria-label",`\u0428\u0430\u0433 ${A.n}: ${A.title}`),W.addEventListener("click",()=>oe(A.id)),W.addEventListener("mouseenter",()=>de(A.id)),W.addEventListener("mouseleave",()=>de(null)),ET.append(W),C[A.id]=W});let b=C.shop.querySelector("span"),Y=[...document.querySelectorAll("#steps .step")],pt=gt.length;function ht(){let A=l.aspect,G=A<.8?1.5:A<1.2?1.3:1,W=A>=1.2,nt=W?Math.min(20,14+(A-1.2)*8):0;return{p:new k(W?-nt*.5:0,(W?47:36)*G,(W?55:43)*G),t:new k(-nt,0,W?2:-13)}}function wt(A){let G=Q[A],W=l.aspect,nt=W<.8?1.65:W<1.2?1.25:1,it=G.pos.clone();it.y=1.4,W>=1.2?it.x-=5.6:(it.z+=7,it.y-=1.6);let dt=G.pos.clone().add(new k(4,13,18.5).multiplyScalar(nt));return A==="shop"&&dt.add(new k(1,6,8)),{p:dt,t:it}}let Rt=[],$,at,St=()=>{Rt=[ht(),...gt.map(wt)],$=new Xs(Rt.map(A=>A.p),!1,"centripetal",.5),at=new Xs(Rt.map(A=>A.t),!1,"centripetal",.5)},L={prog:0},rt=0,et=new k,Ct=new k,xt=new Dt,Pt=new Dt,_t=A=>A*A*A*(A*(A*6-15)+10),Et=0;function ut(A,G){Et=Xi?L.prog:Et+(L.prog-Et)*(1-Math.exp(-G*7)),Math.abs(L.prog-Et)>5e-4&&At();let W=Math.max(0,Math.min(pt,Et)),nt=Math.min(pt-1,Math.floor(W)),it=_t(W-nt),dt=(nt+it)/pt;$.getPoint(dt,et),at.getPoint(dt,Ct),et.y+=Math.sin(it*Math.PI)*2.2,ne(W,nt,it);let Z=Xi?0:(1-Math.min(1,W))*Math.sin(A*12e-5)*3;xt.lerp(Pt,.06),l.position.set(et.x+Z+xt.x*1.6,et.y+xt.y*.8,et.z),l.lookAt(Ct)}let ct=[...document.querySelectorAll("#progress button")];ct.forEach((A,G)=>A.addEventListener("click",()=>G===0?window.scrollTo({top:document.getElementById("tour").offsetTop,behavior:Xi?"auto":"smooth"}):oe(gt[G-1])));let It=null,lt=null;function Ft(A){A!==rt&&(rt=A,It=A>0?gt[A-1]:null,ct.forEach((G,W)=>{G.classList.toggle("on",W===A),G.setAttribute("aria-current",W===A?"step":"false")}),Object.entries(C).forEach(([G,W])=>{W.classList.toggle("on",G===It),W.classList.toggle("dim",!!It&&G!==It)}),At())}function de(A){lt=A,no.style.cursor=A?"pointer":"",Object.entries(C).forEach(([G,W])=>W.classList.toggle("on",G===A||G===It)),At()}function oe(A){let G=document.getElementById("step-"+A);if(!G)return;let W=G.getBoundingClientRect().top+scrollY;window.scrollTo({top:W,behavior:Xi?"auto":"smooth"})}let Ue={v:0},Ye=document.querySelector("[data-shift=day]"),Be=document.querySelector("[data-shift=night]"),Ie=[new ie(16774886),new ie(13218959)],we=[new ie(5201810),new ie(1778230)],rn=new ie(16773334),Le=new ie(10466559);function hn(){let A=Ue.v;h.color.copy(Ie[0]).lerp(we[0],A),h.groundColor.copy(Ie[1]).lerp(we[1],A),h.intensity=(c?1.1:1.7)-A*(c?.75:1.05),c&&(o.environmentIntensity=.5*(1-A*.8)),d.color.copy(rn).lerp(Le,A),d.intensity=2.6-A*2.05,m.emissiveIntensity=A*1.6,x.emissiveIntensity=A*2.2,f.forEach(G=>G.intensity=A*6),At()}function Sn(A,G=!0){document.documentElement.classList.toggle("night",A),Ye.setAttribute("aria-pressed",!A),Be.setAttribute("aria-pressed",A),b.textContent=A?"\u0426\u0435\u0445 \xB7 \u043D\u043E\u0447\u044C\u044E \u0414\u041A\u041A-4":"\u0426\u0435\u0445 \xB7 \u0434\u043D\u0451\u043C \u0414\u041A\u041A-3";try{sessionStorage.setItem("dkk-shift",A?"night":"day")}catch{}G&&!Xi?Cl.to(Ue,{v:A?1:0,duration:1.4,ease:"power2.inOut",onUpdate:hn}):(Ue.v=A?1:0,hn())}Ye.addEventListener("click",()=>Sn(!1)),Be.addEventListener("click",()=>Sn(!0));let Ge=null;try{Ge=sessionStorage.getItem("dkk-shift")}catch{}let Ze=window.DKKSite?.tashkentHour?.()??new Date().getHours();Sn(Ge?Ge==="night":Ze>=20||Ze<8,!1);let tn=new qo,Rn=new Dt;function us(A){let G=no.getBoundingClientRect();Rn.set((A.clientX-G.left)/G.width*2-1,-((A.clientY-G.top)/G.height)*2+1),tn.setFromCamera(Rn,l);let nt=tn.intersectObjects(Nt,!0)[0]?.object;for(;nt&&!nt.userData.station;)nt=nt.parent;return nt?.userData.station||null}hs.addEventListener("pointermove",A=>{if(A.pointerType==="mouse"&&(Pt.set(A.clientX/innerWidth-.5,-(A.clientY/innerHeight-.5)),At()),A.target!==no)return;let G=us(A);G!==lt&&de(G)}),no.addEventListener("click",A=>{let G=us(A);G&&oe(G)}),ge.create({trigger:"#steps",start:"top top",end:"bottom bottom",scrub:Xi?!0:.9,onUpdate:A=>{L.prog=A.progress*pt,hs.style.setProperty("--hero",Math.max(0,1-L.prog*1.6).toFixed(3)),Ft(Math.round(L.prog)),At()}});let Ae=null,ze=null,mn=null,qi=new k,Os=.5;c&&!Xi&&(Ae=new Zh(r),Ae.addPass(new Jh(o,l)),ze=new Ir(M0),mn=new Ir(M0),Ae.addPass(ze),Ae.addPass(mn),Ae.addPass(new $h),mn.uniforms.vignette.value=.5);let ci=0,E=0,O=0;function tt(A){a||Xi||A<=0||A>.25||(E++,ci=ci*.9+(A>.028?1:0)*.1,E>40&&ci>.6&&(E=0,ci=0,O++,Ae?(Ae.dispose?.(),Ae=null):O>1&&r.getPixelRatio()>1&&(r.setPixelRatio(1),r.shadowMap.enabled=!1,K())))}function q(A){if(tt(A),!Ae){r.render(o,l);return}let G=It||lt;qi.copy(G?Q[G].pad:te.position),qi.y=.5,qi.project(l);let W=Math.min(.85,Math.max(.15,(qi.y+1)/2));Os+=(W-Os)*Math.min(1,A*4);let nt=hs.clientWidth,it=hs.clientHeight,dt=r.getPixelRatio(),Z=L.prog<.5?1.4:2.1;ze.uniforms.dir.value.set(1/(nt*dt),0),mn.uniforms.dir.value.set(0,1/(it*dt));for(let ft of[ze,mn])ft.uniforms.focus.value=Os,ft.uniforms.amount.value=Z*dt,ft.uniforms.band.value=L.prog<.5?.22:.13;Ae.render(A)}function K(){let A=hs.clientWidth,G=hs.clientHeight;r.setSize(A,G,!1),Ae?.setPixelRatio(r.getPixelRatio()),Ae?.setSize(A,G),l.aspect=A/G,l.fov=l.aspect<.8?38:30,l.updateProjectionMatrix(),St(),At()}new ResizeObserver(K).observe(hs),K();let Ut=new Tr;Ut.connect?.(document);let Zt=new k;function At(){e=performance.now()+1200,!t&&s&&!document.hidden&&(t=requestAnimationFrame(xe))}function zt(A,G){if(Xi)return;let W=A*.001;for(let ft=0;ft<Bt;ft++){let yt=(ft/Bt+W*.012)%1;Vt.getPointAt(yt,Zt),Xt.makeTranslation(Zt.x,.2,Zt.z),mt.setMatrixAt(ft,Xt);let qt=0;for(let Me=0;Me<vt.length;Me++)yt>=vt[Me]&&(qt=Me);mt.setColorAt(ft,Kt.copy(Tt(gt[qt])).lerp(jt,.15))}mt.instanceMatrix.needsUpdate=!0,mt.instanceColor&&(mt.instanceColor.needsUpdate=!0),Q.shop.group.userData.cakes.forEach((ft,yt)=>{ft.position.x=-4.3+(yt*1.3+W*.7)%9.1,ft.visible=ft.position.x<4.4}),Q.shop.group.userData.steam.forEach((ft,yt)=>{let qt=(W*.25+yt/4)%1;ft.position.y=5.7+qt*2.6,ft.scale.setScalar(.6+qt*1.1),ft.material.opacity=.85*(1-qt)}),Q.returns.group.userData.crates.forEach((ft,yt)=>{let qt=2.6-(yt*1.4+W*.45)%5.4;ft.position.x=qt,ft.visible=qt>-2.6}),Q.labs.group.userData.bubble.scale.y=.55+Math.sin(W*2)*.04,Q.intake.group.userData.spin.rotation.y=W*.8,Q.office.group.userData.flag.rotation.y=Math.sin(W*2.2)*.25,Q.gate.group.userData.queue.forEach((ft,yt)=>{ft.position.y=Math.abs(Math.sin(W*3+yt))*.05}),H.traverse(ft=>{ft.userData.bob!==void 0&&ft.parent!==Q.gate.group&&(ft.position.y=Math.abs(Math.sin(W*2+ft.userData.bob))*.03)});let nt=W*.07%1,it=nt<.5?nt*2:2-nt*2;Lt.position.set(-16+it*9.5,0,-11.2),Lt.rotation.y=nt<.5?0:Math.PI;let dt=(W*.06+.3)%1,Z=dt<.5?dt*2:2-dt*2;Ot.position.set(8.2+Z*0,0,2+Z*6.5),Ot.rotation.y=dt<.5?-Math.PI/2:Math.PI/2,Nt.forEach(ft=>{let yt=ft.userData.station,qt=yt===It||yt===lt,Me=qt?.22:0;ft.position.y+=(Me-ft.position.y)*Math.min(1,G*8),Q[yt].ring.scale.setScalar(1+(qt?.35+Math.sin(W*4)*.1:0))})}let Wt=new k;function le(){let A=hs.clientWidth,G=hs.clientHeight;for(let W of gt){let nt=C[W];Wt.copy(Q[W].pos),Wt.y=Q[W].top+.4,Wt.applyMatrix4(H.matrixWorld).project(l);let it=Wt.z>1||Wt.x<-1.1||Wt.x>1.1||Wt.y<-1.1||Wt.y>1.1,dt=(Wt.x+1)/2,Z=(1-Wt.y)/2,ft=l.aspect>=1.2?dt>.56:Z>.58;nt.classList.toggle("hidden",it||L.prog<.55&&W!==lt&&!ft),nt.style.transform=`translate(${((Wt.x+1)/2*A).toFixed(1)}px,${((1-Wt.y)/2*G).toFixed(1)}px) translate(-50%,-100%)`}}function xe(A){t=0,Ut.update(A);let G=Math.min(.05,Ut.getDelta());zt(A,G),ut(A,G),q(G),le(),!t&&s&&!document.hidden&&(!Xi||A<e)&&(t=requestAnimationFrame(xe))}if(new IntersectionObserver(([A])=>{s=A.isIntersecting,s&&At()},{rootMargin:"100px"}).observe(hs),document.addEventListener("visibilitychange",()=>{document.hidden||At()}),St(),Ft(0),rt=-1,Ft(0),At(),!Xi&&scrollY<innerHeight*.5){let A=Cl.timeline({onUpdate:At,delay:.15}),G=gt.map(Z=>Q[Z].group);G.forEach(Z=>{Z.scale.y=.001}),j.forEach(Z=>{Z.userData.s0=Z.scale.x,Z.scale.setScalar(.001)});let W=[Lt,Ot,mt,...gt.map(Z=>Q[Z].ring)];W.forEach(Z=>{Z.visible=!1});let nt=$t.geometry.index.count;$t.geometry.setDrawRange(0,0),Yt=0,G.forEach((Z,ft)=>A.to(Z.scale,{y:1,duration:.7,ease:"back.out(1.4)"},ft*.1));let it={n:0};A.to(it,{n:nt,duration:1.4,ease:"power1.inOut",onUpdate:()=>$t.geometry.setDrawRange(0,Math.floor(it.n/3)*3)},.25),j.forEach((Z,ft)=>A.to(Z.scale,{x:Z.userData.s0,y:Z.userData.s0,z:Z.userData.s0,duration:.45,ease:"back.out(2)"},.5+ft%6*.07)),A.call(()=>W.forEach(Z=>{Z.visible=!0}),null,1.55);let dt={v:0};A.to(dt,{v:1,duration:.55,ease:"back.out(2.4)",onUpdate:()=>{Yt=dt.v}},1.6)}window.addEventListener("load",()=>ge.refresh())}})();
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
/*!
 * GSAP 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/
/*!
 * CSSPlugin 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/
/*!
 * Observer 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/
/*!
 * ScrollTrigger 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/
