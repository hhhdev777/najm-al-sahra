/*! three.js r188, only the parts used by view3d.js (built by tools/build-three.js)
The MIT License

Copyright © 2010-2026 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
*/
var THREE=(()=>{var Ya=Object.defineProperty;var Gh=Object.getOwnPropertyDescriptor;var Hh=Object.getOwnPropertyNames;var Wh=Object.prototype.hasOwnProperty;var Xh=(i,t)=>{for(var e in t)Ya(i,e,{get:t[e],enumerable:!0})},qh=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Hh(t))!Wh.call(i,s)&&s!==e&&Ya(i,s,{get:()=>t[s],enumerable:!(n=Gh(t,s))||n.enumerable});return i};var Yh=i=>qh(Ya({},"__esModule",{value:!0}),i);var Vg={};Xh(Vg,{BackSide:()=>Me,BoxGeometry:()=>Vn,BufferAttribute:()=>Be,BufferGeometry:()=>ke,CanvasTexture:()=>us,Color:()=>Ot,CylinderGeometry:()=>ps,DirectionalLight:()=>Es,DoubleSide:()=>Ke,DynamicDrawUsage:()=>tl,Euler:()=>on,Fog:()=>ts,Group:()=>Rn,HemisphereLight:()=>bs,InstancedMesh:()=>ls,Matrix4:()=>Jt,Mesh:()=>De,MeshBasicMaterial:()=>Pi,MeshLambertMaterial:()=>ys,PCFShadowMap:()=>si,PerspectiveCamera:()=>Ce,PlaneGeometry:()=>ii,Points:()=>cs,Quaternion:()=>Je,RepeatWrapping:()=>Ei,SRGBColorSpace:()=>Re,Scene:()=>es,ShaderMaterial:()=>$e,ShapeUtils:()=>xs,SphereGeometry:()=>vs,Vector2:()=>Ft,Vector3:()=>k,WebGLRenderer:()=>Ga});var pc=0,Io=1,mc=2;var si=1,gc=2,Ni=3,Xn=0,Me=1,Ke=2,ri=0,Ui=1,Po=2,Lo=3,Do=4,_c=5;var ai=100,xc=101,vc=102,yc=103,Mc=104,Sc=200,bc=201,Tc=202,Ac=203,No=204,Uo=205,Ec=206,wc=207,Rc=208,Cc=209,Ic=210,Pc=211,Lc=212,Dc=213,Nc=214,vr=0,yr=1,Mr=2,Ai=3,Sr=4,br=5,Tr=6,Ar=7,$r=0,Uc=1,Fc=2,vn=0,Fo=1,Oo=2,Bo=3,zo=4,ko=5,Vo=6,Go=7;var Ho=300,Dn=301,qn=302,ws=303,Rs=304,Ei=1e3,pn=1001,Er=1002,oe=1003,Kr=1004;var Wo=1005;var Ie=1006,Oc=1007;var oi=1008;var Ne=1009,Xo=1010,qo=1011,Fi=1012,Qr=1013,ln=1014,Ge=1015,cn=1016,jr=1017,ta=1018,li=1020,Yo=35902,Zo=35899,Jo=1021,$o=1022,hn=1023,gn=1026,yn=1027,ea=1028,na=1029,Yn=1030,ia=1031;var sa=1033,Cs=33776,Is=33777,Ps=33778,Ls=33779,ra=35840,aa=35841,oa=35842,la=35843,ca=36196,ha=37492,ua=37496,da=37488,fa=37489,Ds=37490,pa=37491,ma=37808,ga=37809,_a=37810,xa=37811,va=37812,ya=37813,Ma=37814,Sa=37815,ba=37816,Ta=37817,Aa=37818,Ea=37819,wa=37820,Ra=37821,Ca=36492,Ia=36494,Pa=36495,La=36283,Da=36284,Ns=36285,Na=36286;var Zi=2300,wr=2301,_r=2302,vo=2303,yo=2400,Mo=2401,So=2402;var Bc=3200;var Ua=0,zc=1,Nn="",Re="srgb",Ji="srgb-linear",$i="linear",Zt="srgb";var xr=7680;var kc=519,Vc=512,Gc=513,Hc=514,Ko=515,Wc=516,Xc=517,Qo=518,jo=519,qc=35044,tl=35048;var el="300 es",Ze=2e3,wi=2001;function Zh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Jh={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Jh.Float16Array=Float16Array);function $h(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ki(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Yc(){let i=Ki("canvas");return i.style.display="block",i}var Ul={},Ri=null;function nl(...i){let t="THREE."+i.shift();Ri?Ri("log",t,...i):console.log(t,...i)}function Zc(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Pt(...i){i=Zc(i);let t="THREE."+i.shift();if(Ri)Ri("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ct(...i){i=Zc(i);let t="THREE."+i.shift();if(Ri)Ri("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function mn(...i){let t=i.join(" ");t in Ul||(Ul[t]=!0,Pt(...i))}function Jc(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var $c={[vr]:vr,[Mr]:Tr,[Sr]:Sr,[Ai]:br,[yr]:yr,[Tr]:Mr,[Ar]:Ar,[br]:Ai},_n=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Te=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Za=Math.PI/180,Rr=180/Math.PI;function Us(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Te[i&255]+Te[i>>8&255]+Te[i>>16&255]+Te[i>>24&255]+"-"+Te[t&255]+Te[t>>8&255]+"-"+Te[t>>16&15|64]+Te[t>>24&255]+"-"+Te[e&63|128]+Te[e>>8&255]+"-"+Te[e>>16&255]+Te[e>>24&255]+Te[n&255]+Te[n>>8&255]+Te[n>>16&255]+Te[n>>24&255]).toLowerCase()}function Xt(i,t,e){return Math.max(t,Math.min(e,i))}function Kh(i,t){return(i%t+t)%t}function Ja(i,t,e){return(1-e)*i+e*t}function Fa(i){return Math.pow(2,Math.floor(Math.log2(i)))}function il(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Qh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=il(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function jh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=il(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var ll=class ll{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Xt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ll.prototype.isVector2=!0;var Ft=ll,Je=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],g=r[a+1],_=r[a+2],M=r[a+3];if(f!==M||l!==u||c!==g||h!==_){let m=l*u+c*g+h*_+f*M;m<0&&(u=-u,g=-g,_=-_,M=-M,m=-m);let p=1-o;if(m<.9995){let A=Math.acos(m),E=Math.sin(A);p=Math.sin(p*A)/E,o=Math.sin(o*A)/E,l=l*p+u*o,c=c*p+g*o,h=h*p+_*o,f=f*p+M*o}else{l=l*p+u*o,c=c*p+g*o,h=h*p+_*o,f=f*p+M*o;let A=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=A,c*=A,h*=A,f*=A}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],g=r[a+2],_=r[a+3];return t[e]=o*_+h*f+l*g-c*u,t[e+1]=l*_+h*u+c*f-o*g,t[e+2]=c*_+h*g+o*u-l*f,t[e+3]=h*_-o*f-l*u-c*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),g=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*g*_,this._y=c*g*f-u*h*_,this._z=c*h*_+u*g*f,this._w=c*h*f-u*g*_;break;case"YXZ":this._x=u*h*f+c*g*_,this._y=c*g*f-u*h*_,this._z=c*h*_-u*g*f,this._w=c*h*f+u*g*_;break;case"ZXY":this._x=u*h*f-c*g*_,this._y=c*g*f+u*h*_,this._z=c*h*_+u*g*f,this._w=c*h*f-u*g*_;break;case"ZYX":this._x=u*h*f-c*g*_,this._y=c*g*f+u*h*_,this._z=c*h*_-u*g*f,this._w=c*h*f+u*g*_;break;case"YZX":this._x=u*h*f+c*g*_,this._y=c*g*f+u*h*_,this._z=c*h*_-u*g*f,this._w=c*h*f-u*g*_;break;case"XZY":this._x=u*h*f-c*g*_,this._y=c*g*f-u*h*_,this._z=c*h*_+u*g*f,this._w=c*h*f+u*g*_;break;default:Pt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){let g=.5/Math.sqrt(u+1);this._w=.25/g,this._x=(h-l)*g,this._y=(r-c)*g,this._z=(a-s)*g}else if(n>o&&n>f){let g=2*Math.sqrt(1+n-o-f);this._w=(h-l)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+c)/g}else if(o>f){let g=2*Math.sqrt(1+o-n-f);this._w=(r-c)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(l+h)/g}else{let g=2*Math.sqrt(1+f-n-o);this._w=(a-s)/g,this._x=(r+c)/g,this._y=(l+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Xt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},cl=class cl{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Fl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Fl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return $a.copy(this).projectOnVector(t),this.sub($a)}reflect(t){return this.sub($a.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Xt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};cl.prototype.isVector3=!0;var k=cl,$a=new k,Fl=new Je,hl=class hl{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],g=n[5],_=n[8],M=s[0],m=s[3],p=s[6],A=s[1],E=s[4],S=s[7],w=s[2],b=s[5],d=s[8];return r[0]=a*M+o*A+l*w,r[3]=a*m+o*E+l*b,r[6]=a*p+o*S+l*d,r[1]=c*M+h*A+f*w,r[4]=c*m+h*E+f*b,r[7]=c*p+h*S+f*d,r[2]=u*M+g*A+_*w,r[5]=u*m+g*E+_*b,r[8]=u*p+g*S+_*d,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,g=c*r-a*l,_=e*f+n*u+s*g;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/_;return t[0]=f*M,t[1]=(s*c-h*n)*M,t[2]=(o*n-s*a)*M,t[3]=u*M,t[4]=(h*e-s*l)*M,t[5]=(s*r-o*e)*M,t[6]=g*M,t[7]=(n*l-c*e)*M,t[8]=(a*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return mn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ka.makeScale(t,e)),this}rotate(t){return mn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ka.makeRotation(-t)),this}translate(t,e){return mn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ka.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};hl.prototype.isMatrix3=!0;var Lt=hl,Ka=new Lt,Ol=new Lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bl=new Lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function tu(){let i={enabled:!0,workingColorSpace:Ji,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Zt&&(s.r=Cn(s.r),s.g=Cn(s.g),s.b=Cn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Zt&&(s.r=Ti(s.r),s.g=Ti(s.g),s.b=Ti(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Nn?$i:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ji]:{primaries:t,whitePoint:n,transfer:$i,toXYZ:Ol,fromXYZ:Bl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Re},outputColorSpaceConfig:{drawingBufferColorSpace:Re}},[Re]:{primaries:t,whitePoint:n,transfer:Zt,toXYZ:Ol,fromXYZ:Bl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Re}}}),i}var Wt=tu();function Cn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ti(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var hi,Cr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{hi===void 0&&(hi=Ki("canvas")),hi.width=t.width,hi.height=t.height;let s=hi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=hi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ki("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Cn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Cn(e[n]/255)*255):e[n]=Cn(e[n]);return{data:e,width:t.width,height:t.height}}else return Pt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},eu=0,Ci=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:eu++}),this.uuid=Us(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Qa(s[a].image)):r.push(Qa(s[a]))}else r=Qa(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Qa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Cr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Pt("Texture: Unable to serialize Texture."),{})}var nu=0,ja=new k,Pe=class i extends _n{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=pn,s=pn,r=Ie,a=oi,o=hn,l=Ne,c=i.DEFAULT_ANISOTROPY,h=Nn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nu++}),this.uuid=Us(),this.name="",this.source=new Ci(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ft(0,0),this.repeat=new Ft(1,1),this.center=new Ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Lt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ja).x}get height(){return this.source.getSize(ja).y}get depth(){return this.source.getSize(ja).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Pt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Pt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ho)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ei:t.x=t.x-Math.floor(t.x);break;case pn:t.x=t.x<0?0:1;break;case Er:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ei:t.y=t.y-Math.floor(t.y);break;case pn:t.y=t.y<0?0:1;break;case Er:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Pe.DEFAULT_IMAGE=null;Pe.DEFAULT_MAPPING=Ho;Pe.DEFAULT_ANISOTROPY=1;var ul=class ul{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Xt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],g=l[5],_=l[9],M=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-M)<.01&&Math.abs(_-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+M)<.1&&Math.abs(_+m)<.1&&Math.abs(c+g+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,S=(g+1)/2,w=(p+1)/2,b=(h+u)/4,d=(f+M)/4,y=(_+m)/4;return E>S&&E>w?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=b/n,r=d/n):S>w?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=b/s,r=y/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=d/r,s=y/r),this.set(n,s,r,e),this}let A=Math.sqrt((m-_)*(m-_)+(f-M)*(f-M)+(u-h)*(u-h));return Math.abs(A)<.001&&(A=1),this.x=(m-_)/A,this.y=(f-M)/A,this.z=(u-h)/A,this.w=Math.acos((c+g+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this.w=Xt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this.w=Xt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ul.prototype.isVector4=!0;var jt=ul,Ir=class extends _n{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ie,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new jt(0,0,t,e),this.scissorTest=!1,this.viewport=new jt(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Pe({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ie,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ci(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ze=class extends Ir{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Qi=class extends Pe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=oe,this.minFilter=oe,this.wrapR=pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Pr=class extends Pe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=oe,this.minFilter=oe,this.wrapR=pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Jr=class Jr{constructor(t,e,n,s,r,a,o,l,c,h,f,u,g,_,M,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,u,g,_,M,m)}set(t,e,n,s,r,a,o,l,c,h,f,u,g,_,M,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=g,p[7]=_,p[11]=M,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Jr().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ui.setFromMatrixColumn(t,0).length(),r=1/ui.setFromMatrixColumn(t,1).length(),a=1/ui.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,g=a*f,_=o*h,M=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=g+_*c,e[5]=u-M*c,e[9]=-o*l,e[2]=M-u*c,e[6]=_+g*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,g=l*f,_=c*h,M=c*f;e[0]=u+M*o,e[4]=_*o-g,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=g*o-_,e[6]=M+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,g=l*f,_=c*h,M=c*f;e[0]=u-M*o,e[4]=-a*f,e[8]=_+g*o,e[1]=g+_*o,e[5]=a*h,e[9]=M-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,g=a*f,_=o*h,M=o*f;e[0]=l*h,e[4]=_*c-g,e[8]=u*c+M,e[1]=l*f,e[5]=M*c+u,e[9]=g*c-_,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,g=a*c,_=o*l,M=o*c;e[0]=l*h,e[4]=M-u*f,e[8]=_*f+g,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=g*f+_,e[10]=u-M*f}else if(t.order==="XZY"){let u=a*l,g=a*c,_=o*l,M=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+M,e[5]=a*h,e[9]=g*f-_,e[2]=_*f-g,e[6]=o*h,e[10]=M*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(iu,t,su)}lookAt(t,e,n){let s=this.elements;return Fe.subVectors(t,e),Fe.lengthSq()===0&&(Fe.z=1),Fe.normalize(),Fn.crossVectors(n,Fe),Fn.lengthSq()===0&&(Math.abs(n.z)===1?Fe.x+=1e-4:Fe.z+=1e-4,Fe.normalize(),Fn.crossVectors(n,Fe)),Fn.normalize(),Vs.crossVectors(Fe,Fn),s[0]=Fn.x,s[4]=Vs.x,s[8]=Fe.x,s[1]=Fn.y,s[5]=Vs.y,s[9]=Fe.y,s[2]=Fn.z,s[6]=Vs.z,s[10]=Fe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],g=n[13],_=n[2],M=n[6],m=n[10],p=n[14],A=n[3],E=n[7],S=n[11],w=n[15],b=s[0],d=s[4],y=s[8],D=s[12],C=s[1],N=s[5],O=s[9],P=s[13],B=s[2],H=s[6],J=s[10],G=s[14],K=s[3],W=s[7],Q=s[11],gt=s[15];return r[0]=a*b+o*C+l*B+c*K,r[4]=a*d+o*N+l*H+c*W,r[8]=a*y+o*O+l*J+c*Q,r[12]=a*D+o*P+l*G+c*gt,r[1]=h*b+f*C+u*B+g*K,r[5]=h*d+f*N+u*H+g*W,r[9]=h*y+f*O+u*J+g*Q,r[13]=h*D+f*P+u*G+g*gt,r[2]=_*b+M*C+m*B+p*K,r[6]=_*d+M*N+m*H+p*W,r[10]=_*y+M*O+m*J+p*Q,r[14]=_*D+M*P+m*G+p*gt,r[3]=A*b+E*C+S*B+w*K,r[7]=A*d+E*N+S*H+w*W,r[11]=A*y+E*O+S*J+w*Q,r[15]=A*D+E*P+S*G+w*gt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],g=t[14],_=t[3],M=t[7],m=t[11],p=t[15],A=l*g-c*u,E=o*g-c*f,S=o*u-l*f,w=a*g-c*h,b=a*u-l*h,d=a*f-o*h;return e*(M*A-m*E+p*S)-n*(_*A-m*w+p*b)+s*(_*E-M*w+p*d)-r*(_*S-M*b+m*d)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],g=t[11],_=t[12],M=t[13],m=t[14],p=t[15],A=e*o-n*a,E=e*l-s*a,S=e*c-r*a,w=n*l-s*o,b=n*c-r*o,d=s*c-r*l,y=h*M-f*_,D=h*m-u*_,C=h*p-g*_,N=f*m-u*M,O=f*p-g*M,P=u*p-g*m,B=A*P-E*O+S*N+w*C-b*D+d*y;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/B;return t[0]=(o*P-l*O+c*N)*H,t[1]=(s*O-n*P-r*N)*H,t[2]=(M*d-m*b+p*w)*H,t[3]=(u*b-f*d-g*w)*H,t[4]=(l*C-a*P-c*D)*H,t[5]=(e*P-s*C+r*D)*H,t[6]=(m*S-_*d-p*E)*H,t[7]=(h*d-u*S+g*E)*H,t[8]=(a*O-o*C+c*y)*H,t[9]=(n*C-e*O-r*y)*H,t[10]=(_*b-M*S+p*A)*H,t[11]=(f*S-h*b-g*A)*H,t[12]=(o*D-a*N-l*y)*H,t[13]=(e*N-n*D+s*y)*H,t[14]=(M*E-_*w-m*A)*H,t[15]=(h*w-f*E+u*A)*H,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,g=r*h,_=r*f,M=a*h,m=a*f,p=o*f,A=l*c,E=l*h,S=l*f,w=n.x,b=n.y,d=n.z;return s[0]=(1-(M+p))*w,s[1]=(g+S)*w,s[2]=(_-E)*w,s[3]=0,s[4]=(g-S)*b,s[5]=(1-(u+p))*b,s[6]=(m+A)*b,s[7]=0,s[8]=(_+E)*d,s[9]=(m-A)*d,s[10]=(1-(u+M))*d,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=ui.set(s[0],s[1],s[2]).length(),o=ui.set(s[4],s[5],s[6]).length(),l=ui.set(s[8],s[9],s[10]).length();r<0&&(a=-a),en.copy(this);let c=1/a,h=1/o,f=1/l;return en.elements[0]*=c,en.elements[1]*=c,en.elements[2]*=c,en.elements[4]*=h,en.elements[5]*=h,en.elements[6]*=h,en.elements[8]*=f,en.elements[9]*=f,en.elements[10]*=f,e.setFromRotationMatrix(en),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Ze,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),g=(n+s)/(n-s),_,M;if(l)_=r/(a-r),M=a*r/(a-r);else if(o===Ze)_=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===wi)_=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Ze,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),g=-(n+s)/(n-s),_,M;if(l)_=1/(a-r),M=a/(a-r);else if(o===Ze)_=-2/(a-r),M=-(a+r)/(a-r);else if(o===wi)_=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=_,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Jr.prototype.isMatrix4=!0;var Jt=Jr,ui=new k,en=new Jt,iu=new k(0,0,0),su=new k(1,1,1),Fn=new k,Vs=new k,Fe=new k,zl=new Jt,kl=new Je,on=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(Xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,g),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Xt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-Xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,g),this._y=0);break;default:Pt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return zl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(zl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return kl.setFromEuler(this),this.setFromQuaternion(kl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};on.DEFAULT_ORDER="XYZ";var ji=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ru=0,Vl=new k,di=new Je,bn=new Jt,Gs=new k,Vi=new k,au=new k,ou=new Je,Gl=new k(1,0,0),Hl=new k(0,1,0),Wl=new k(0,0,1),Xl={type:"added"},lu={type:"removed"},fi={type:"childadded",child:null},to={type:"childremoved",child:null},eo=!0,no=!0,Le=class i extends _n{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ru++}),this.uuid=Us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new k,e=new on,n=new Je,s=new k(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Jt},normalMatrix:{value:new Lt}}),this.matrix=new Jt,this.matrixWorld=new Jt,this.matrixAutoUpdate=eo,this.matrixWorldAutoUpdate=no,this.matrixWorldNeedsUpdate=!1,this.layers=new ji,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return di.setFromAxisAngle(t,e),this.quaternion.multiply(di),this}rotateOnWorldAxis(t,e){return di.setFromAxisAngle(t,e),this.quaternion.premultiply(di),this}rotateX(t){return this.rotateOnAxis(Gl,t)}rotateY(t){return this.rotateOnAxis(Hl,t)}rotateZ(t){return this.rotateOnAxis(Wl,t)}translateOnAxis(t,e){return Vl.copy(t).applyQuaternion(this.quaternion),this.position.add(Vl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Gl,t)}translateY(t){return this.translateOnAxis(Hl,t)}translateZ(t){return this.translateOnAxis(Wl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(bn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Gs.copy(t):Gs.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Vi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bn.lookAt(Vi,Gs,this.up):bn.lookAt(Gs,Vi,this.up),this.quaternion.setFromRotationMatrix(bn),s&&(bn.extractRotation(s.matrixWorld),di.setFromRotationMatrix(bn),this.quaternion.premultiply(di.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ct("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Xl),fi.child=t,this.dispatchEvent(fi),fi.child=null):Ct("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(lu),to.child=t,this.dispatchEvent(to),to.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),bn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),bn.multiply(t.parent.matrixWorld)),t.applyMatrix4(bn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Xl),fi.child=t,this.dispatchEvent(fi),fi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vi,t,au),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vi,ou,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),g=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),g.length>0&&(n.animations=g),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return mn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),eo}static set DEFAULT_MATRIX_AUTO_UPDATE(t){mn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),eo=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return mn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),no}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){mn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),no=t}};Le.DEFAULT_UP=new k(0,1,0);var Rn=class extends Le{constructor(){super(),this.isGroup=!0,this.type="Group"}},cu={type:"move"},Ii=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let M of t.hand.values()){let m=e.getJointPose(M,n),p=this._getHandJoint(c,M);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),g=.02,_=.005;c.inputState.pinching&&u>g+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=g-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(cu)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Rn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Kc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},nn={h:0,s:0,l:0},Kn={h:0,s:0,l:0};function io(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ot=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Re){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Wt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Wt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Wt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Wt.workingColorSpace){if(t=Kh(t,1),e=Xt(e,0,1),n=Xt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=io(a,r,t+1/3),this.g=io(a,r,t),this.b=io(a,r,t-1/3)}return Wt.colorSpaceToWorking(this,s),this}setStyle(t,e=Re){function n(r){r!==void 0&&parseFloat(r)<1&&Pt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Pt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Pt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Re){let n=Kc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Pt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Cn(t.r),this.g=Cn(t.g),this.b=Cn(t.b),this}copyLinearToSRGB(t){return this.r=Ti(t.r),this.g=Ti(t.g),this.b=Ti(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Re){return Wt.workingToColorSpace(Ae.copy(this),t),Math.round(Xt(Ae.r*255,0,255))*65536+Math.round(Xt(Ae.g*255,0,255))*256+Math.round(Xt(Ae.b*255,0,255))}getHexString(t=Re){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Wt.workingColorSpace){Wt.workingToColorSpace(Ae.copy(this),e);let n=Ae.r,s=Ae.g,r=Ae.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Wt.workingColorSpace){return Wt.workingToColorSpace(Ae.copy(this),e),t.r=Ae.r,t.g=Ae.g,t.b=Ae.b,t}getStyle(t=Re){Wt.workingToColorSpace(Ae.copy(this),t);let e=Ae.r,n=Ae.g,s=Ae.b;return t!==Re?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(nn),this.setHSL(nn.h+t,nn.s+e,nn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(nn),t.getHSL(Kn),nn.s===0&&(nn.h=Kn.h),Kn.s===0&&(Kn.h=nn.h);let n=Ja(nn.h,Kn.h,e),s=Ja(nn.s,Kn.s,e),r=Ja(nn.l,Kn.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ae=new Ot;Ot.NAMES=Kc;var ts=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ot(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},es=class extends Le{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new on,this.environmentIntensity=1,this.environmentRotation=new on,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},sn=new k,Tn=new k,so=new k,An=new k,pi=new k,mi=new k,ql=new k,ro=new k,ao=new k,oo=new k,lo=new jt,co=new jt,ho=new jt,ns=class i{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),sn.subVectors(t,e),s.cross(sn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){sn.subVectors(s,e),Tn.subVectors(n,e),so.subVectors(t,e);let a=sn.dot(sn),o=sn.dot(Tn),l=sn.dot(so),c=Tn.dot(Tn),h=Tn.dot(so),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,g=(c*l-o*h)*u,_=(a*h-o*l)*u;return r.set(1-g-_,_,g)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,An)===null?!1:An.x>=0&&An.y>=0&&An.x+An.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,An)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,An.x),l.addScaledVector(a,An.y),l.addScaledVector(o,An.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return lo.setScalar(0),co.setScalar(0),ho.setScalar(0),lo.fromBufferAttribute(t,e),co.fromBufferAttribute(t,n),ho.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(lo,r.x),a.addScaledVector(co,r.y),a.addScaledVector(ho,r.z),a}static isFrontFacing(t,e,n,s){return sn.subVectors(n,e),Tn.subVectors(t,e),sn.cross(Tn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return sn.subVectors(this.c,this.b),Tn.subVectors(this.a,this.b),sn.cross(Tn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;pi.subVectors(s,n),mi.subVectors(r,n),ro.subVectors(t,n);let l=pi.dot(ro),c=mi.dot(ro);if(l<=0&&c<=0)return e.copy(n);ao.subVectors(t,s);let h=pi.dot(ao),f=mi.dot(ao);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(pi,a);oo.subVectors(t,r);let g=pi.dot(oo),_=mi.dot(oo);if(_>=0&&g<=_)return e.copy(r);let M=g*c-l*_;if(M<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(n).addScaledVector(mi,o);let m=h*_-g*f;if(m<=0&&f-h>=0&&g-_>=0)return ql.subVectors(r,s),o=(f-h)/(f-h+(g-_)),e.copy(s).addScaledVector(ql,o);let p=1/(m+M+u);return a=M*p,o=u*p,e.copy(n).addScaledVector(pi,a).addScaledVector(mi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},xn=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(rn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(rn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=rn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,rn):rn.fromBufferAttribute(r,a),rn.applyMatrix4(t.matrixWorld),this.expandByPoint(rn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Hs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Hs.copy(n.boundingBox)),Hs.applyMatrix4(t.matrixWorld),this.union(Hs)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,rn),rn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Gi),Ws.subVectors(this.max,Gi),gi.subVectors(t.a,Gi),_i.subVectors(t.b,Gi),xi.subVectors(t.c,Gi),!uo(hu,gi,_i,xi,Ws)))return!1;On.subVectors(_i,gi),Bn.subVectors(xi,_i),Qn.subVectors(gi,xi);let e=[0,-On.z,On.y,0,-Bn.z,Bn.y,0,-Qn.z,Qn.y,On.z,0,-On.x,Bn.z,0,-Bn.x,Qn.z,0,-Qn.x,-On.y,On.x,0,-Bn.y,Bn.x,0,-Qn.y,Qn.x,0];return uo(e,gi,_i,xi,Ws)?(Xs.crossVectors(On,Bn),e=[Xs.x,Xs.y,Xs.z],uo(e,gi,_i,xi,Ws)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,rn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(rn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(En[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),En[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),En[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),En[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),En[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),En[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),En[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),En[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(En),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},En=[new k,new k,new k,new k,new k,new k,new k,new k],rn=new k,Hs=new xn,gi=new k,_i=new k,xi=new k,On=new k,Bn=new k,Qn=new k,Gi=new k,Ws=new k,Xs=new k,jn=new k,hu=[1,0,0,0,1,0,0,0,1];function uo(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){jn.fromArray(i,r);let o=s.x*Math.abs(jn.x)+s.y*Math.abs(jn.y)+s.z*Math.abs(jn.z),l=t.dot(jn),c=e.dot(jn),h=n.dot(jn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var de=new k,qs=new Ft,uu=0,Be=class extends _n{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:uu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=qc,this.updateRanges=[],this.gpuType=Ge,this.version=0,this._normalizationScale=t!==void 0?il(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)qs.fromBufferAttribute(this,e),qs.applyMatrix3(t),this.setXY(e,qs.x,qs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)de.fromBufferAttribute(this,e),de.applyMatrix3(t),this.setXYZ(e,de.x,de.y,de.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)de.fromBufferAttribute(this,e),de.applyMatrix4(t),this.setXYZ(e,de.x,de.y,de.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)de.fromBufferAttribute(this,e),de.applyNormalMatrix(t),this.setXYZ(e,de.x,de.y,de.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)de.fromBufferAttribute(this,e),de.transformDirection(t),this.setXYZ(e,de.x,de.y,de.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Qh(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):jh(t,this.array)}};var is=class extends Be{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ss=class extends Be{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var xe=class extends Be{constructor(t,e,n){super(new Float32Array(t),e,n)}},du=new xn,Hi=new k,fo=new k,In=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):du.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Hi.subVectors(t,this.center);let e=Hi.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Hi,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(fo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Hi.copy(t.center).add(fo)),this.expandByPoint(Hi.copy(t.center).sub(fo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},fu=0,Ye=new Jt,po=new Le,vi=new k,Oe=new xn,Wi=new xn,dn=new k,Ys=new k,Zs=new k,ke=class i extends _n{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fu++}),this.uuid=Us(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Zh(t)?ss:is)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Lt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ye.makeRotationFromQuaternion(t),this.applyMatrix4(Ye),this}rotateX(t){return Ye.makeRotationX(t),this.applyMatrix4(Ye),this}rotateY(t){return Ye.makeRotationY(t),this.applyMatrix4(Ye),this}rotateZ(t){return Ye.makeRotationZ(t),this.applyMatrix4(Ye),this}translate(t,e,n){return Ye.makeTranslation(t,e,n),this.applyMatrix4(Ye),this}scale(t,e,n){return Ye.makeScale(t,e,n),this.applyMatrix4(Ye),this}lookAt(t){return po.lookAt(t),po.updateMatrix(),this.applyMatrix4(po.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vi).negate(),this.translate(vi.x,vi.y,vi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new xe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Pt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ct("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Oe.setFromBufferAttribute(r),this.morphTargetsRelative?(Ys.addVectors(this.boundingBox.min,Oe.min),Zs.addVectors(this.boundingBox.max,Oe.max),this.boundingBox.expandByPoint(Ys),this.boundingBox.expandByPoint(Zs)):(this.boundingBox.expandByPoint(Oe.min),this.boundingBox.expandByPoint(Oe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ct('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new In);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ct("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let n=this.boundingSphere.center;if(Oe.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Wi.setFromBufferAttribute(o),this.morphTargetsRelative?(Ys.addVectors(Oe.min,Wi.min),Zs.addVectors(Oe.max,Wi.max),Oe.expandByPoint(Ys),Oe.expandByPoint(Zs)):(Oe.expandByPoint(Wi.min),Oe.expandByPoint(Wi.max))}Oe.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)dn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(dn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)dn.fromBufferAttribute(o,c),l&&(vi.fromBufferAttribute(t,c),dn.add(vi)),s=Math.max(s,n.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ct('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ct("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Be(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)o[D]=new k,l[D]=new k;let h=new k,f=new k,u=new k,g=new Ft,_=new Ft,M=new Ft,m=new k,p=new k;function A(D,C,N){c[D]=c[C]=c[N]=1,h.fromBufferAttribute(n,D),f.fromBufferAttribute(n,C),u.fromBufferAttribute(n,N),g.fromBufferAttribute(r,D),_.fromBufferAttribute(r,C),M.fromBufferAttribute(r,N),f.sub(h),u.sub(h),_.sub(g),M.sub(g);let O=1/(_.x*M.y-M.x*_.y);isFinite(O)&&(m.copy(f).multiplyScalar(M.y).addScaledVector(u,-_.y).multiplyScalar(O),p.copy(u).multiplyScalar(_.x).addScaledVector(f,-M.x).multiplyScalar(O),o[D].add(m),o[C].add(m),o[N].add(m),l[D].add(p),l[C].add(p),l[N].add(p))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let D=0,C=E.length;D<C;++D){let N=E[D],O=N.start,P=N.count;for(let B=O,H=Math.min(t.count,O+P);B<H;B+=3)A(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let S=new k,w=new k,b=new k,d=new k;function y(D){b.fromBufferAttribute(s,D),d.copy(b);let C=o[D];S.copy(C),S.sub(b.multiplyScalar(b.dot(C))).normalize(),S.lengthSq()===0&&(Math.abs(d.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(d,S).normalize()),w.crossVectors(d,C);let O=w.dot(l[D])<0?-1:1;a.setXYZW(D,S.x,S.y,S.z,O)}for(let D=0,C=n.count;D<C;++D)c[D]&&y(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Be(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,g=n.count;u<g;u++)n.setXYZ(u,0,0,0);let s=new k,r=new k,a=new k,o=new k,l=new k,c=new k,h=new k,f=new k;if(t)for(let u=0,g=t.count;u<g;u+=3){let _=t.getX(u+0),M=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,M),a.fromBufferAttribute(e,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,g=e.count;u<g;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)dn.fromBufferAttribute(t,e),dn.normalize(),t.setXYZ(e,dn.x,dn.y,dn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),g=0,_=0;for(let M=0,m=l.length;M<m;M++){o.isInterleavedBufferAttribute?g=l[M]*o.data.stride+o.offset:g=l[M]*h;for(let p=0;p<h;p++)u[_++]=c[g++]}return new Be(u,h,f)}if(this.index===null)return Pt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],g=t(u,n);l.push(g)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let g=c[f];h.push(g.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,g=f.length;u<g;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var mo=new k,pu=new k,mu=new Lt,an=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=mo.subVectors(n,e).cross(pu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(mo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||mu.getNormalMatrix(t),s=this.coplanarPoint(mo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},gu=0,Pn=class extends _n{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gu++}),this.uuid=Us(),this.name="",this.type="Material",this.blending=Ui,this.side=Xn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=No,this.blendDst=Uo,this.blendEquation=ai,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=Ai,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xr,this.stencilZFail=xr,this.stencilZPass=xr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Pt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Pt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ot().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new an().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ft().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ft().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var wn=new k,go=new k,Js=new k,$s=new k,rs=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,wn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=wn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(wn.copy(this.origin).addScaledVector(this.direction,e),wn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){go.copy(t).add(e).multiplyScalar(.5),Js.copy(e).sub(t).normalize(),$s.copy(this.origin).sub(go);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Js),o=$s.dot(this.direction),l=-$s.dot(Js),c=$s.lengthSq(),h=Math.abs(1-a*a),f,u,g,_;if(h>0)if(f=a*l-o,u=a*o-l,_=r*h,f>=0)if(u>=-_)if(u<=_){let M=1/h;f*=M,u*=M,g=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),g=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),g=-f*f+u*(u+2*l)+c;else u<=-_?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),g=-f*f+u*(u+2*l)+c):u<=_?(f=0,u=Math.min(Math.max(-r,-l),r),g=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),g=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),g=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(go).addScaledVector(Js,u),g}intersectSphere(t,e){if(t.radius<0)return null;wn.subVectors(t.center,this.origin);let n=wn.dot(this.direction),s=wn.dot(wn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,wn)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,g=t.z-a.z,_=e.x-a.x,M=e.y-a.y,m=e.z-a.z,p=n.x-a.x,A=n.y-a.y,E=n.z-a.z,S=Math.abs(l),w=Math.abs(c),b=Math.abs(h),d,y,D,C,N,O,P,B,H,J,G,K;if(S>=w&&S>=b?(D=l,O=f,H=_,K=p,l>=0?(d=c,y=h,C=u,N=g,P=M,B=m,J=A,G=E):(d=h,y=c,C=g,N=u,P=m,B=M,J=E,G=A)):w>=b?(D=c,O=u,H=M,K=A,c>=0?(d=h,y=l,C=g,N=f,P=m,B=_,J=E,G=p):(d=l,y=h,C=f,N=g,P=_,B=m,J=p,G=E)):(D=h,O=g,H=m,K=E,h>=0?(d=l,y=c,C=f,N=u,P=_,B=M,J=p,G=A):(d=c,y=l,C=u,N=f,P=M,B=_,J=A,G=p)),D===0)return null;let W=d/D,Q=y/D,gt=1/D,_t=C-W*O,Vt=N-Q*O,Z=P-W*H,ft=B-Q*H,vt=J-W*K,At=G-Q*K,pt=vt*ft-At*Z,Nt=_t*At-Vt*vt,he=Z*Vt-ft*_t;if(s){if(pt<0||Nt<0||he<0)return null}else if((pt<0||Nt<0||he<0)&&(pt>0||Nt>0||he>0))return null;let Et=pt+Nt+he;if(Et===0)return null;let $t=gt*(pt*O+Nt*H+he*K);return(Et>0?$t<0:$t>0)?null:this.at($t/Et,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pi=class extends Pn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=$r,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Yl=new Jt,ti=new rs,Ks=new In,Zl=new k,Qs=new k,js=new k,tr=new k,Jl=new k,$l=new k,Kl=new k,er=new Ft,nr=new Ft,ir=new Ft,_o=new jt,sr=new jt,Ql=new k,rr=new k,De=class extends Le{constructor(t=new ke,e=new Pi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){sr.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(_o.fromBufferAttribute(a[c],e),o?sr.addScaledVector(_o,f):sr.addScaledVector(_o.sub(n),f))}n.add(sr)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ks.copy(n.boundingSphere),Ks.applyMatrix4(r),ti.copy(t.ray).recast(t.near),!(Ks.containsPoint(ti.origin)===!1&&(ti.intersectSphere(Ks,Zl)===null||ti.origin.distanceToSquared(Zl)>(t.far-t.near)**2))&&(Yl.copy(r).invert(),ti.copy(t.ray).applyMatrix4(Yl),!(n.boundingBox!==null&&ti.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ti)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,g=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,M=u.length;_<M;_++){let m=u[_],p=a[m.materialIndex],A=Math.max(m.start,g.start),E=Math.min(o.count,Math.min(m.start+m.count,g.start+g.count));for(let S=A,w=E;S<w;S+=3){let b=o.getX(S),d=o.getX(S+1),y=o.getX(S+2);s=ar(this,p,t,n,c,h,f,b,d,y),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,g.start),M=Math.min(o.count,g.start+g.count);for(let m=_,p=M;m<p;m+=3){let A=o.getX(m),E=o.getX(m+1),S=o.getX(m+2);s=ar(this,a,t,n,c,h,f,A,E,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,M=u.length;_<M;_++){let m=u[_],p=a[m.materialIndex],A=Math.max(m.start,g.start),E=Math.min(l.count,Math.min(m.start+m.count,g.start+g.count));for(let S=A,w=E;S<w;S+=3){let b=S,d=S+1,y=S+2;s=ar(this,p,t,n,c,h,f,b,d,y),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,g.start),M=Math.min(l.count,g.start+g.count);for(let m=_,p=M;m<p;m+=3){let A=m,E=m+1,S=m+2;s=ar(this,a,t,n,c,h,f,A,E,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function _u(i,t,e,n,s,r,a,o){let l;if(t.side===Me?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Xn,o),l===null)return null;rr.copy(o),rr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(rr);return c<e.near||c>e.far?null:{distance:c,point:rr.clone(),object:i}}function ar(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Qs),i.getVertexAttribute("position",l,js),i.getVertexAttribute("position",c,tr);let h=_u(i,t,e,n,Qs,js,tr,Ql);if(h){let f=new k;ns.getBarycoord(Ql,Qs,js,tr,f),s&&(i.getVertexAttribute("uv",o,er),i.getVertexAttribute("uv",l,nr),i.getVertexAttribute("uv",c,ir),h.uv=new Ft().addScaledVector(er,f.x).addScaledVector(nr,f.y).addScaledVector(ir,f.z)),r&&(i.getVertexAttribute("uv1",o,er),i.getVertexAttribute("uv1",l,nr),i.getVertexAttribute("uv1",c,ir),h.uv1=new Ft().addScaledVector(er,f.x).addScaledVector(nr,f.y).addScaledVector(ir,f.z)),a&&(i.getVertexAttribute("normal",o,Jl),i.getVertexAttribute("normal",l,$l),i.getVertexAttribute("normal",c,Kl),h.normal=new k().addScaledVector(Jl,f.x).addScaledVector($l,f.y).addScaledVector(Kl,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new k,materialIndex:0};ns.getNormal(Qs,js,tr,u.normal),h.face=u,h.barycoord=f}return h}var as=class extends Pe{constructor(t=null,e=1,n=1,s,r,a,o,l,c=oe,h=oe,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var os=class extends Be{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},yi=new Jt,jl=new Jt,or=[],tc=new xn,xu=new Jt,Xi=new De,qi=new In,ls=class extends De{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new os(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,xu)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new xn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,yi),tc.copy(t.boundingBox).applyMatrix4(yi),this.boundingBox.union(tc)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new In),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,yi),qi.copy(t.boundingSphere).applyMatrix4(yi),this.boundingSphere.union(qi)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Xi.geometry=this.geometry,Xi.material=this.material,Xi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qi.copy(this.boundingSphere),qi.applyMatrix4(n),t.ray.intersectsSphere(qi)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,yi),jl.multiplyMatrices(n,yi),Xi.matrixWorld=jl,Xi.raycast(t,or);for(let a=0,o=or.length;a<o;a++){let l=or[a];l.instanceId=r,l.object=this,e.push(l)}or.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new os(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new as(new Float32Array(s*this.count),s,this.count,ea,Ge));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ei=new In,vu=new Ft(.5,.5),lr=new k,kn=class{constructor(t=new an,e=new an,n=new an,s=new an,r=new an,a=new an){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ze,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],g=r[7],_=r[8],M=r[9],m=r[10],p=r[11],A=r[12],E=r[13],S=r[14],w=r[15];if(s[0].setComponents(c-a,g-h,p-_,w-A).normalize(),s[1].setComponents(c+a,g+h,p+_,w+A).normalize(),s[2].setComponents(c+o,g+f,p+M,w+E).normalize(),s[3].setComponents(c-o,g-f,p-M,w-E).normalize(),n)s[4].setComponents(l,u,m,S).normalize(),s[5].setComponents(c-l,g-u,p-m,w-S).normalize();else if(s[4].setComponents(c-l,g-u,p-m,w-S).normalize(),e===Ze)s[5].setComponents(c+l,g+u,p+m,w+S).normalize();else if(e===wi)s[5].setComponents(l,u,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ei.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ei.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ei)}intersectsSprite(t){ei.center.set(0,0,0);let e=vu.distanceTo(t.center);return ei.radius=.7071067811865476+e,ei.applyMatrix4(t.matrixWorld),this.intersectsSphere(ei)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(lr.x=s.normal.x>0?t.max.x:t.min.x,lr.y=s.normal.y>0?t.max.y:t.min.y,lr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(lr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ec=new Jt,Lr=class i{constructor(){this.coordinateSystem=Ze,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];ec.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new kn),n[s].setFromProjectionMatrix(ec,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new kn),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Dr=class extends Pn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ot(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},nc=new Jt,bo=new rs,cr=new In,hr=new k,cs=class extends Le{constructor(t=new ke,e=new Dr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),cr.copy(n.boundingSphere),cr.applyMatrix4(s),cr.radius+=r,t.ray.intersectsSphere(cr)===!1)return;nc.copy(s).invert(),bo.copy(t.ray).applyMatrix4(nc);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),g=Math.min(c.count,a.start+a.count);for(let _=u,M=g;_<M;_++){let m=c.getX(_);hr.fromBufferAttribute(f,m),ic(hr,m,l,s,t,e,this)}}else{let u=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let _=u,M=g;_<M;_++)hr.fromBufferAttribute(f,_),ic(hr,_,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ic(i,t,e,n,s,r,a){let o=bo.distanceSqToPoint(i);if(o<e){let l=new k;bo.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var hs=class extends Pe{constructor(t=[],e=Dn,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},us=class extends Pe{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ln=class extends Pe{constructor(t,e,n=ln,s,r,a,o=oe,l=oe,c,h=gn,f=1){if(h!==gn&&h!==yn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ci(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ds=class extends Ln{constructor(t,e=ln,n=Dn,s,r,a=oe,o=oe,l,c=gn){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},fs=class extends Pe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Vn=class i extends ke{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,g=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new xe(c,3)),this.setAttribute("normal",new xe(h,3)),this.setAttribute("uv",new xe(f,2));function _(M,m,p,A,E,S,w,b,d,y,D){let C=S/d,N=w/y,O=S/2,P=w/2,B=b/2,H=d+1,J=y+1,G=0,K=0,W=new k;for(let Q=0;Q<J;Q++){let gt=Q*N-P;for(let _t=0;_t<H;_t++){let Vt=_t*C-O;W[M]=Vt*A,W[m]=gt*E,W[p]=B,c.push(W.x,W.y,W.z),W[M]=0,W[m]=0,W[p]=b>0?1:-1,h.push(W.x,W.y,W.z),f.push(_t/d),f.push(1-Q/y),G+=1}}for(let Q=0;Q<y;Q++)for(let gt=0;gt<d;gt++){let _t=u+gt+H*Q,Vt=u+gt+H*(Q+1),Z=u+(gt+1)+H*(Q+1),ft=u+(gt+1)+H*Q;l.push(_t,Vt,ft),l.push(Vt,Z,ft),K+=6}o.addGroup(g,K,D),g+=K,u+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ps=class i extends ke{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],g=[],_=0,M=[],m=n/2,p=0;A(),a===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new xe(f,3)),this.setAttribute("normal",new xe(u,3)),this.setAttribute("uv",new xe(g,2));function A(){let S=new k,w=new k,b=0,d=(e-t)/n;for(let y=0;y<=r;y++){let D=[],C=y/r,N=C*(e-t)+t;for(let O=0;O<=s;O++){let P=O/s,B=P*l+o,H=Math.sin(B),J=Math.cos(B);w.x=N*H,w.y=-C*n+m,w.z=N*J,f.push(w.x,w.y,w.z),S.set(H,d,J).normalize(),u.push(S.x,S.y,S.z),g.push(P,1-C),D.push(_++)}M.push(D)}for(let y=0;y<s;y++)for(let D=0;D<r;D++){let C=M[D][y],N=M[D+1][y],O=M[D+1][y+1],P=M[D][y+1];(t>0||D!==0)&&(h.push(C,N,P),b+=3),(e>0||D!==r-1)&&(h.push(N,O,P),b+=3)}c.addGroup(p,b,0),p+=b}function E(S){let w=_,b=new Ft,d=new k,y=0,D=S===!0?t:e,C=S===!0?1:-1;for(let O=1;O<=s;O++)f.push(0,m*C,0),u.push(0,C,0),g.push(.5,.5),_++;let N=_;for(let O=0;O<=s;O++){let B=O/s*l+o,H=Math.cos(B),J=Math.sin(B);d.x=D*J,d.y=m*C,d.z=D*H,f.push(d.x,d.y,d.z),u.push(0,C,0),b.x=H*.5+.5,b.y=J*.5*C+.5,g.push(b.x,b.y),_++}for(let O=0;O<s;O++){let P=w+O,B=N+O;S===!0?h.push(B,B+1,P):h.push(B+1,B,P),y+=3}c.addGroup(p,y,S===!0?1:2),p+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};function yu(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Qc(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Au(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,f=l;for(let u=e;u<s;u+=e){let g=i[u],_=i[u+1];g<o&&(o=g),_<l&&(l=_),g>h&&(h=g),_>f&&(f=_)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return ms(r,a,e,o,l,c,0),a}function Qc(i,t,e,n,s){let r;if(s===Fu(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=sc(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=sc(a/n|0,i[a],i[a+1],r);return r&&Li(r,r.next)&&(_s(r),r=r.next),r}function ni(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Li(e,e.next)||ae(e.prev,e,e.next)===0)){if(_s(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ms(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Iu(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Su(i,n,s,r):Mu(i)){t.push(l.i,i.i,c.i),_s(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=bu(ni(i),t),ms(i,t,e,n,s,r,2)):a===2&&Tu(i,t,e,n,s,r):ms(ni(i),t,e,n,s,r,1);break}}}function Mu(i){let t=i.prev,e=i,n=i.next;if(ae(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),f=Math.min(o,l,c),u=Math.max(s,r,a),g=Math.max(o,l,c),_=n.next;for(;_!==t;){if(_.x>=h&&_.x<=u&&_.y>=f&&_.y<=g&&Yi(s,o,r,l,a,c,_.x,_.y)&&ae(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function Su(i,t,e,n){let s=i.prev,r=i,a=i.next;if(ae(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,u=a.y,g=Math.min(o,l,c),_=Math.min(h,f,u),M=Math.max(o,l,c),m=Math.max(h,f,u),p=To(g,_,t,e,n),A=To(M,m,t,e,n),E=i.prevZ,S=i.nextZ;for(;E&&E.z>=p&&S&&S.z<=A;){if(E.x>=g&&E.x<=M&&E.y>=_&&E.y<=m&&E!==s&&E!==a&&Yi(o,h,l,f,c,u,E.x,E.y)&&ae(E.prev,E,E.next)>=0||(E=E.prevZ,S.x>=g&&S.x<=M&&S.y>=_&&S.y<=m&&S!==s&&S!==a&&Yi(o,h,l,f,c,u,S.x,S.y)&&ae(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;E&&E.z>=p;){if(E.x>=g&&E.x<=M&&E.y>=_&&E.y<=m&&E!==s&&E!==a&&Yi(o,h,l,f,c,u,E.x,E.y)&&ae(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;S&&S.z<=A;){if(S.x>=g&&S.x<=M&&S.y>=_&&S.y<=m&&S!==s&&S!==a&&Yi(o,h,l,f,c,u,S.x,S.y)&&ae(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function bu(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Li(n,s)&&th(n,e,e.next,s)&&gs(n,s)&&gs(s,n)&&(t.push(n.i,e.i,s.i),_s(e),_s(e.next),e=i=s),e=e.next}while(e!==i);return ni(e)}function Tu(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Du(a,o)){let l=eh(a,o);a=ni(a,a.next),l=ni(l,l.next),ms(a,t,e,n,s,r,0),ms(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Au(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Qc(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Lu(c))}s.sort(Eu);for(let r=0;r<s.length;r++)e=wu(s[r],e);return e}function Eu(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function wu(i,t){let e=Ru(i,t);if(!e)return t;let n=eh(e,i);return ni(n,n.next),ni(e,e.next)}function Ru(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Li(i,e))return e;do{if(Li(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&jc(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);gs(e,i)&&(f<h||f===h&&(e.x>a.x||e.x===a.x&&Cu(a,e)))&&(a=e,h=f)}e=e.next}while(e!==o);return a}function Cu(i,t){return ae(i.prev,i,t.prev)<0&&ae(t.next,i,i.next)<0}function Iu(i,t,e,n){let s=i;do s.z===0&&(s.z=To(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Pu(s)}function Pu(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function To(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Lu(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function jc(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Yi(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&jc(i,t,e,n,s,r,a,o)}function Du(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Nu(i,t)&&(gs(i,t)&&gs(t,i)&&Uu(i,t)&&(ae(i.prev,i,t.prev)||ae(i,t.prev,t))||Li(i,t)&&ae(i.prev,i,i.next)>0&&ae(t.prev,t,t.next)>0)}function ae(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Li(i,t){return i.x===t.x&&i.y===t.y}function th(i,t,e,n){let s=dr(ae(i,t,e)),r=dr(ae(i,t,n)),a=dr(ae(e,n,i)),o=dr(ae(e,n,t));return!!(s!==r&&a!==o||s===0&&ur(i,e,t)||r===0&&ur(i,n,t)||a===0&&ur(e,i,n)||o===0&&ur(e,t,n))}function ur(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function dr(i){return i>0?1:i<0?-1:0}function Nu(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&th(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function gs(i,t){return ae(i.prev,i,i.next)<0?ae(i,t,i.next)>=0&&ae(i,i.prev,t)>=0:ae(i,t,i.prev)<0||ae(i,i.next,t)<0}function Uu(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function eh(i,t){let e=Ao(i.i,i.x,i.y),n=Ao(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function sc(i,t,e,n){let s=Ao(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function _s(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ao(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Fu(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Eo=class{static triangulate(t,e,n=2){return yu(t,e,n)}},xs=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];rc(t),ac(n,t);let a=t.length;e.forEach(rc);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,ac(n,e[l]);let o=Eo.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function rc(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function ac(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ii=class i extends ke{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,u=e/l,g=[],_=[],M=[],m=[];for(let p=0;p<h;p++){let A=p*u-a;for(let E=0;E<c;E++){let S=E*f-r;_.push(S,-A,0),M.push(0,0,1),m.push(E/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let A=0;A<o;A++){let E=A+c*p,S=A+c*(p+1),w=A+1+c*(p+1),b=A+1+c*p;g.push(E,S,b),g.push(S,w,b)}this.setIndex(g),this.setAttribute("position",new xe(_,3)),this.setAttribute("normal",new xe(M,3)),this.setAttribute("uv",new xe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var vs=class i extends ke{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new k,u=new k,g=[],_=[],M=[],m=[];for(let p=0;p<=n;p++){let A=[],E=p/n,S=a+E*o,w=t*Math.cos(S),b=Math.sqrt(t*t-w*w),d=0;p===0&&a===0?d=.5/e:p===n&&l===Math.PI&&(d=-.5/e);for(let y=0;y<=e;y++){let D=y/e,C=s+D*r;f.x=-b*Math.cos(C),f.y=w,f.z=b*Math.sin(C),_.push(f.x,f.y,f.z),u.copy(f).normalize(),M.push(u.x,u.y,u.z),m.push(D+d,1-E),A.push(c++)}h.push(A)}for(let p=0;p<n;p++)for(let A=0;A<e;A++){let E=h[p][A+1],S=h[p][A],w=h[p+1][A],b=h[p+1][A+1];(p!==0||a>0)&&g.push(E,S,b),(p!==n-1||l<Math.PI)&&g.push(S,w,b)}this.setIndex(g),this.setAttribute("position",new xe(_,3)),this.setAttribute("normal",new xe(M,3)),this.setAttribute("uv",new xe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function ci(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(oc(s))s.isRenderTargetTexture?(Pt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(oc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Ee(i){let t={};for(let e=0;e<i.length;e++){let n=ci(i[e]);for(let s in n)t[s]=n[s]}return t}function oc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ou(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function sl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Wt.workingColorSpace}var nh={clone:ci,merge:Ee},Bu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$e=class extends Pn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bu,this.fragmentShader=zu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ci(t.uniforms),this.uniformsGroups=Ou(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ot().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ft().fromArray(s.value);break;case"v3":this.uniforms[n].value=new k().fromArray(s.value);break;case"v4":this.uniforms[n].value=new jt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Lt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Jt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Nr=class extends $e{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ys=class extends Pn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ua,this.normalScale=new Ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=$r,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ur=class extends Pn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Fr=class extends Pn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Mi(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function fr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Gn=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Or=class extends Gn{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yo,endingEnd:yo}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Mo:r=t,o=2*e-n;break;case So:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Mo:a=t,l=2*n-e;break;case So:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,g=this._weightNext,_=(n-e)/(s-e),M=_*_,m=M*_,p=-u*m+2*u*M-u*_,A=(1+u)*m+(-1.5-2*u)*M+(-.5+u)*_+1,E=(-1-g)*m+(1.5+g)*M+.5*_,S=g*m-g*M;for(let w=0;w!==o;++w)r[w]=p*a[h+w]+A*a[c+w]+E*a[l+w]+S*a[f+w];return r}},Br=class extends Gn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},zr=class extends Gn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},kr=class extends Gn{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let _=(n-e)/(s-e),M=1-_;for(let m=0;m!==o;++m)r[m]=a[c+m]*M+a[l+m]*_;return r}let u=o*2,g=t-1;for(let _=0;_!==o;++_){let M=a[c+_],m=a[l+_],p=g*u+_*2,A=f[p],E=f[p+1],S=t*u+_*2,w=h[S],b=h[S+1],d=Vu(n,e,A,w,s);r[_]=ih(d,M,E,b,m)}return r}};function ih(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function ku(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Vu(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=ih(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=ku(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Ve=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Mi(e,this.TimeBufferType),this.values=Mi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Mi(t.times,Array),values:Mi(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),fr(t.settings)&&(n.settings={inTangents:Mi(t.settings.inTangents,Array),outTangents:Mi(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new zr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Br(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Or(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new kr(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Zi:e=this.InterpolantFactoryMethodDiscrete;break;case wr:e=this.InterpolantFactoryMethodLinear;break;case _r:e=this.InterpolantFactoryMethodSmooth;break;case vo:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Pt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zi;case this.InterpolantFactoryMethodLinear:return wr;case this.InterpolantFactoryMethodSmooth:return _r;case this.InterpolantFactoryMethodBezier:return vo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;fr(this.settings)&&(lc(this.settings.inTangents,t),lc(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;fr(this.settings)&&(cc(this.settings.inTangents,t),cc(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ct("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ct("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ct("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ct("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&$h(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ct("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===_r,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,u=f-n,g=f+n;for(let _=0;_!==n;++_){let M=e[f+_];if(M!==e[u+_]||M!==e[g+_]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,u=a*n;for(let g=0;g!==n;++g)e[u+g]=e[f+g]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,fr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function lc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function cc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Ve.prototype.ValueTypeName="";Ve.prototype.TimeBufferType=Float32Array;Ve.prototype.ValueBufferType=Float32Array;Ve.prototype.DefaultInterpolation=wr;var Hn=class extends Ve{constructor(t,e,n){super(t,e,n)}};Hn.prototype.ValueTypeName="bool";Hn.prototype.ValueBufferType=Array;Hn.prototype.DefaultInterpolation=Zi;Hn.prototype.InterpolantFactoryMethodLinear=void 0;Hn.prototype.InterpolantFactoryMethodSmooth=void 0;var Vr=class extends Ve{constructor(t,e,n,s){super(t,e,n,s)}};Vr.prototype.ValueTypeName="color";var Gr=class extends Ve{constructor(t,e,n,s){super(t,e,n,s)}};Gr.prototype.ValueTypeName="number";var Hr=class extends Gn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Je.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ms=class extends Ve{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Hr(this.times,this.values,this.getValueSize(),t)}};Ms.prototype.ValueTypeName="quaternion";Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Wn=class extends Ve{constructor(t,e,n){super(t,e,n)}};Wn.prototype.ValueTypeName="string";Wn.prototype.ValueBufferType=Array;Wn.prototype.DefaultInterpolation=Zi;Wn.prototype.InterpolantFactoryMethodLinear=void 0;Wn.prototype.InterpolantFactoryMethodSmooth=void 0;var Wr=class extends Ve{constructor(t,e,n,s){super(t,e,n,s)}};Wr.prototype.ValueTypeName="vector";var Xr=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let g=c[f],_=c[f+1];if(g.global&&(g.lastIndex=0),g.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},sh=new Xr,qr=class{constructor(t){this.manager=t!==void 0?t:sh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};qr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ss=class extends Le{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ot(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},bs=class extends Ss{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ot(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},xo=new Jt,hc=new k,uc=new k,Yr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ft(512,512),this.mapType=Ne,this.map=null,this.mapPass=null,this.matrix=new Jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new kn,this._frameExtents=new Ft(1,1),this._viewportCount=1,this._viewports=[new jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;hc.setFromMatrixPosition(t.matrixWorld),e.position.copy(hc),uc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(uc),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){xo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(xo,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===wi||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(xo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},pr=new k,mr=new Je,fn=new k,Ts=class extends Le{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Jt,this.projectionMatrix=new Jt,this.projectionMatrixInverse=new Jt,this.coordinateSystem=Ze,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(pr,mr,fn),fn.x===1&&fn.y===1&&fn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pr,mr,fn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(pr,mr,fn),fn.x===1&&fn.y===1&&fn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pr,mr,fn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},zn=new k,dc=new Ft,fc=new Ft,Ce=class extends Ts{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Rr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Za*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Rr*2*Math.atan(Math.tan(Za*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){zn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(zn.x,zn.y).multiplyScalar(-t/zn.z),zn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zn.x,zn.y).multiplyScalar(-t/zn.z)}getViewSize(t,e){return this.getViewBounds(t,dc,fc),e.subVectors(fc,dc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Za*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var As=class extends Ts{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},wo=class extends Yr{constructor(){super(new As(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Es=class extends Ss{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.target=new Le,this.shadow=new wo}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Si=-90,bi=1,Di=class extends Le{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ce(Si,bi,t,e);s.layers=this.layers,this.add(s);let r=new Ce(Si,bi,t,e);r.layers=this.layers,this.add(r);let a=new Ce(Si,bi,t,e);a.layers=this.layers,this.add(a);let o=new Ce(Si,bi,t,e);o.layers=this.layers,this.add(o);let l=new Ce(Si,bi,t,e);l.layers=this.layers,this.add(l);let c=new Ce(Si,bi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Ze)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===wi)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=M,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,g),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Zr=class extends Ce{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var rl="\\[\\]\\.:\\/",Gu=new RegExp("["+rl+"]","g"),al="[^"+rl+"]",Hu="[^"+rl.replace("\\.","")+"]",Wu=/((?:WC+[\/:])*)/.source.replace("WC",al),Xu=/(WCOD+)?/.source.replace("WCOD",Hu),qu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",al),Yu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",al),Zu=new RegExp("^"+Wu+Xu+qu+Yu+"$"),Ju=["material","materials","bones","map"],gr=["__proto__","constructor","prototype"],Ro=class{constructor(t,e,n){let s=n||ee.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ee=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Gu,"")}static parseTrackName(t){let e=Zu.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ju.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Pt("PropertyBinding: No target node found for track: "+this.path+".");return}if(gr.includes(n)||gr.includes(e.objectIndex)||gr.includes(s)||gr.includes(r)){Ct("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ct("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ct("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ct("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ct("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ct("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Ct("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Ct("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ee.Composite=Ro;ee.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ee.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ee.prototype.GetterByBindingType=[ee.prototype._getValue_direct,ee.prototype._getValue_array,ee.prototype._getValue_arrayElement,ee.prototype._getValue_toArray];ee.prototype.SetterByBindingTypeAndVersioning=[[ee.prototype._setValue_direct,ee.prototype._setValue_direct_setNeedsUpdate,ee.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ee.prototype._setValue_array,ee.prototype._setValue_array_setNeedsUpdate,ee.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ee.prototype._setValue_arrayElement,ee.prototype._setValue_arrayElement_setNeedsUpdate,ee.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ee.prototype._setValue_fromArray,ee.prototype._setValue_fromArray_setNeedsUpdate,ee.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Hg=new Float32Array(1);var dl=class dl{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};dl.prototype.isMatrix2=!0;var Co=dl;function ol(i,t,e,n){let s=$u(n);switch(e){case Jo:return i*t;case ea:return i*t/s.components*s.byteLength;case na:return i*t/s.components*s.byteLength;case Yn:return i*t*2/s.components*s.byteLength;case ia:return i*t*2/s.components*s.byteLength;case $o:return i*t*3/s.components*s.byteLength;case hn:return i*t*4/s.components*s.byteLength;case sa:return i*t*4/s.components*s.byteLength;case Cs:case Is:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ps:case Ls:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case aa:case la:return Math.max(i,16)*Math.max(t,8)/4;case ra:case oa:return Math.max(i,8)*Math.max(t,8)/2;case ca:case ha:case da:case fa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ua:case Ds:case pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ga:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case _a:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case xa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case va:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ya:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ma:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Sa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ba:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ta:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Aa:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ea:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case wa:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ra:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ca:case Ia:case Pa:return Math.ceil(i/4)*Math.ceil(t/4)*16;case La:case Da:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ns:case Na:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function $u(i){switch(i){case Ne:case Xo:return{byteLength:1,components:1};case Fi:case qo:case cn:return{byteLength:2,components:1};case jr:case ta:return{byteLength:2,components:4};case ln:case Qr:case Ge:return{byteLength:4,components:1};case Yo:case Zo:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Pt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Eh(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Qu(i){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,g=i.createBuffer();i.bindBuffer(c,g),i.bufferData(c,h,f),l.onUploadCallback();let _;if(h instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=i.HALF_FLOAT;else if(h instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=i.SHORT;else if(h instanceof Uint32Array)_=i.UNSIGNED_INT;else if(h instanceof Int32Array)_=i.INT;else if(h instanceof Int8Array)_=i.BYTE;else if(h instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let g=0;for(let _=1;_<u.length;_++){let M=u[g],m=u[_];m.start<=M.start+M.count+1?M.count=Math.max(M.count,m.start+m.count-M.start):(++g,u[g]=m)}u.length=g+1;for(let _=0,M=u.length;_<M;_++){let m=u[_];i.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var ju=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,td=`#ifdef USE_ALPHAHASH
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
#endif`,ed=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,id=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rd=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,ad=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,od=`#ifdef USE_BATCHING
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
#endif`,ld=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ud=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,dd=`#ifdef USE_IRIDESCENCE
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
#endif`,fd=`#ifdef USE_BUMPMAP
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
#endif`,pd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,md=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_d=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,vd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,yd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Md=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Sd=`#define PI 3.141592653589793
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
} // validated`,bd=`vec3 transformedNormal = objectNormal;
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
#endif`,Td=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ad=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ed=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Rd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Id=`#ifdef USE_ENVMAP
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
#endif`,Pd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ld=`#ifdef USE_ENVMAP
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
#endif`,Dd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Nd=`#ifdef USE_ENVMAP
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
#endif`,Ud=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Od=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zd=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,kd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hd=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Wd=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Xd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Yd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jd=`PhysicalMaterial material;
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
#endif`,$d=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Kd=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Qd=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,jd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tf=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,ef=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,nf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,af=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,of=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,cf=`#if defined( USE_POINTS_UV )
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
#endif`,hf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,uf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,df=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ff=`#if defined( USE_MORPHCOLORS )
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
#endif`,pf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mf=`#ifdef USE_MORPHTARGETS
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
#endif`,gf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_f=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,xf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,vf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Sf=`#ifdef USE_NORMALMAP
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
#endif`,bf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Af=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ef=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Cf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,If=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Pf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Lf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Df=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Nf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Uf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Ff=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Of=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Bf=`float getShadowMask() {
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
}`,zf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,kf=`#ifdef USE_SKINNING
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
#endif`,Vf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gf=`#ifdef USE_SKINNING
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
#endif`,Hf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Yf=`#ifdef USE_TRANSMISSION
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
#endif`,Zf=`#ifdef USE_TRANSMISSION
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
#endif`,Jf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$f=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,jf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tp=`uniform sampler2D t2D;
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
}`,ep=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,np=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ip=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rp=`#include <common>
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
}`,ap=`#if DEPTH_PACKING == 3200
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
}`,op=`#define DISTANCE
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
}`,lp=`#define DISTANCE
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
}`,cp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,up=`uniform float scale;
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
}`,dp=`uniform vec3 diffuse;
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
}`,fp=`#include <common>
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
}`,pp=`uniform vec3 diffuse;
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
}`,mp=`#define LAMBERT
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
}`,gp=`#define LAMBERT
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
}`,_p=`#define MATCAP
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
}`,xp=`#define MATCAP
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
}`,vp=`#define NORMAL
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
}`,yp=`#define NORMAL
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
}`,Mp=`#define PHONG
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
}`,Sp=`#define PHONG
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
}`,bp=`#define STANDARD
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
}`,Tp=`#define STANDARD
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
}`,Ap=`#define TOON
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
}`,Ep=`#define TOON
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
}`,wp=`uniform float size;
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
}`,Rp=`uniform vec3 diffuse;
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
}`,Cp=`#include <common>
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
}`,Ip=`uniform vec3 color;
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
}`,Pp=`uniform float rotation;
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
}`,Lp=`uniform vec3 diffuse;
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
}`,zt={alphahash_fragment:ju,alphahash_pars_fragment:td,alphamap_fragment:ed,alphamap_pars_fragment:nd,alphatest_fragment:id,alphatest_pars_fragment:sd,aomap_fragment:rd,aomap_pars_fragment:ad,batching_pars_vertex:od,batching_vertex:ld,begin_vertex:cd,beginnormal_vertex:hd,bsdfs:ud,iridescence_fragment:dd,bumpmap_pars_fragment:fd,clipping_planes_fragment:pd,clipping_planes_pars_fragment:md,clipping_planes_pars_vertex:gd,clipping_planes_vertex:_d,color_fragment:xd,color_pars_fragment:vd,color_pars_vertex:yd,color_vertex:Md,common:Sd,defaultnormal_vertex:bd,displacementmap_pars_vertex:Td,displacementmap_vertex:Ad,emissivemap_fragment:Ed,emissivemap_pars_fragment:wd,colorspace_fragment:Rd,colorspace_pars_fragment:Cd,envmap_fragment:Id,envmap_common_pars_fragment:Pd,envmap_pars_fragment:Ld,envmap_pars_vertex:Dd,envmap_physical_pars_fragment:Wd,envmap_vertex:Nd,fog_vertex:Ud,fog_pars_vertex:Fd,fog_fragment:Od,fog_pars_fragment:Bd,gradientmap_pars_fragment:zd,lightmap_pars_fragment:kd,lights_lambert_fragment:Vd,lights_lambert_pars_fragment:Gd,lights_pars_begin:Hd,lights_toon_fragment:Xd,lights_toon_pars_fragment:qd,lights_phong_fragment:Yd,lights_phong_pars_fragment:Zd,lights_physical_fragment:Jd,lights_physical_pars_fragment:$d,lights_fragment_begin:Kd,lights_fragment_maps:Qd,lights_fragment_end:jd,lightprobes_pars_fragment:tf,logdepthbuf_fragment:ef,logdepthbuf_pars_fragment:nf,logdepthbuf_pars_vertex:sf,logdepthbuf_vertex:rf,map_fragment:af,map_pars_fragment:of,map_particle_fragment:lf,map_particle_pars_fragment:cf,metalnessmap_fragment:hf,metalnessmap_pars_fragment:uf,morphinstance_vertex:df,morphcolor_vertex:ff,morphnormal_vertex:pf,morphtarget_pars_vertex:mf,morphtarget_vertex:gf,normal_fragment_begin:_f,normal_fragment_maps:xf,normal_pars_fragment:vf,normal_pars_vertex:yf,normal_vertex:Mf,normalmap_pars_fragment:Sf,clearcoat_normal_fragment_begin:bf,clearcoat_normal_fragment_maps:Tf,clearcoat_pars_fragment:Af,iridescence_pars_fragment:Ef,opaque_fragment:wf,packing:Rf,premultiplied_alpha_fragment:Cf,project_vertex:If,dithering_fragment:Pf,dithering_pars_fragment:Lf,roughnessmap_fragment:Df,roughnessmap_pars_fragment:Nf,shadowmap_pars_fragment:Uf,shadowmap_pars_vertex:Ff,shadowmap_vertex:Of,shadowmask_pars_fragment:Bf,skinbase_vertex:zf,skinning_pars_vertex:kf,skinning_vertex:Vf,skinnormal_vertex:Gf,specularmap_fragment:Hf,specularmap_pars_fragment:Wf,tonemapping_fragment:Xf,tonemapping_pars_fragment:qf,transmission_fragment:Yf,transmission_pars_fragment:Zf,uv_pars_fragment:Jf,uv_pars_vertex:$f,uv_vertex:Kf,worldpos_vertex:Qf,background_vert:jf,background_frag:tp,backgroundCube_vert:ep,backgroundCube_frag:np,cube_vert:ip,cube_frag:sp,depth_vert:rp,depth_frag:ap,distance_vert:op,distance_frag:lp,equirect_vert:cp,equirect_frag:hp,linedashed_vert:up,linedashed_frag:dp,meshbasic_vert:fp,meshbasic_frag:pp,meshlambert_vert:mp,meshlambert_frag:gp,meshmatcap_vert:_p,meshmatcap_frag:xp,meshnormal_vert:vp,meshnormal_frag:yp,meshphong_vert:Mp,meshphong_frag:Sp,meshphysical_vert:bp,meshphysical_frag:Tp,meshtoon_vert:Ap,meshtoon_frag:Ep,points_vert:wp,points_frag:Rp,shadow_vert:Cp,shadow_frag:Ip,sprite_vert:Pp,sprite_frag:Lp},Bs=class extends ze{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new hs(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Vn(5,5,5),r=new $e({name:"CubemapFromEquirect",uniforms:ci(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Me,blending:ri});r.uniforms.tEquirect.value=e;let a=new De(s,r),o=e.minFilter;return e.minFilter===oi&&(e.minFilter=Ie),new Di(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},za=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Di(1,10,null),this._boxMesh=new De(new Vn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Dn||t.mapping===qn?(this._cubemapMaterial===null&&(this._cubemapMaterial=ah(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=rh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ah(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ka(i,t,e){return new Bs(i,{minFilter:oi,generateMipmaps:t,type:cn,colorSpace:Ji,depthBuffer:e})}function Bi(i,t,e){return new $e({name:i,uniforms:t,vertexShader:zt.cube_vert,fragmentShader:e,side:Me,blending:ri,depthTest:!1,depthWrite:!1})}function rh(i){return Bi(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ah(i){return Bi(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Dp=256,oh=256,Np=512,ml=class{constructor(t){this._cubeMapGenerator=new za(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Fa(6/r),16),Dp),o=Math.min(2*a,oh),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ka(a,!1,!1),n.texture.minFilter=Ie);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Up());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Dn||t.mapping===qn?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Fa(s),oh),Np);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ka(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Up(){return Bi("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var dt={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Lt},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Lt}},envmap:{envMap:{value:null},envMapRotation:{value:new Lt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Lt},normalScale:{value:new Ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0},uvTransform:{value:new Lt}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new Ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Lt},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0}}},Sn={basic:{uniforms:Ee([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:zt.meshbasic_vert,fragmentShader:zt.meshbasic_frag},lambert:{uniforms:Ee([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Ot(0)},envMapIntensity:{value:1}}]),vertexShader:zt.meshlambert_vert,fragmentShader:zt.meshlambert_frag},phong:{uniforms:Ee([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:zt.meshphong_vert,fragmentShader:zt.meshphong_frag},standard:{uniforms:Ee([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag},toon:{uniforms:Ee([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new Ot(0)}}]),vertexShader:zt.meshtoon_vert,fragmentShader:zt.meshtoon_frag},matcap:{uniforms:Ee([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:zt.meshmatcap_vert,fragmentShader:zt.meshmatcap_frag},points:{uniforms:Ee([dt.points,dt.fog]),vertexShader:zt.points_vert,fragmentShader:zt.points_frag},dashed:{uniforms:Ee([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:zt.linedashed_vert,fragmentShader:zt.linedashed_frag},depth:{uniforms:Ee([dt.common,dt.displacementmap]),vertexShader:zt.depth_vert,fragmentShader:zt.depth_frag},normal:{uniforms:Ee([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:zt.meshnormal_vert,fragmentShader:zt.meshnormal_frag},sprite:{uniforms:Ee([dt.sprite,dt.fog]),vertexShader:zt.sprite_vert,fragmentShader:zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:zt.background_vert,fragmentShader:zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Lt}},vertexShader:zt.backgroundCube_vert,fragmentShader:zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:zt.cube_vert,fragmentShader:zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:zt.equirect_vert,fragmentShader:zt.equirect_frag},distance:{uniforms:Ee([dt.common,dt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:zt.distance_vert,fragmentShader:zt.distance_frag},shadow:{uniforms:Ee([dt.lights,dt.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:zt.shadow_vert,fragmentShader:zt.shadow_frag}};Sn.physical={uniforms:Ee([Sn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Lt},clearcoatNormalScale:{value:new Ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Lt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Lt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Lt},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Lt},transmissionSamplerSize:{value:new Ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Lt},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Lt},anisotropyVector:{value:new Ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Lt}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag};var Oa={r:0,b:0,g:0},Fp=new Jt,wh=new Lt;wh.set(-1,0,0,0,1,0,0,0,1);function Op(i,t,e,n,s,r){let a=new Ot(0),o=s===!0?0:1,l,c,h=null,f=0,u=null,g=new WeakMap,_=null;function M(w){let b=w.isScene===!0?w.background:null;if(b&&b.isTexture){let d=b.mapping;(d===Dn||d===qn||d===ws||d===Rs)&&w.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(w):b=t.get(b)}return b}function m(w){let b=w.background,d=g.get(w);d===void 0&&(d={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){d.texture.removeEventListener("dispose",d.onTextureDispose),d.texture=null,d.renderTarget.dispose(),d.renderTarget=null}},g.set(w,d));let y=w.backgroundBlurriness;if(d.texture!==b||d.version!==b.pmremVersion||d.blurriness!==y){let D=b.image;if(!(D&&(b.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;_===null&&(_=new ml(i)),d.renderTarget=_.fromTexture(b,y,d.renderTarget),d.texture!==b&&(d.texture!==null&&d.texture.removeEventListener("dispose",d.onTextureDispose),b.addEventListener("dispose",d.onTextureDispose),d.texture=b),d.version=b.pmremVersion,d.blurriness=y}return d.renderTarget.texture}function p(w){let b=!1,d=M(w);d===null?E(a,o):d&&d.isColor&&(E(d,1),b=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function A(w,b){let d=M(b);d&&d.isCubeTexture?(c===void 0&&(c=new De(new Vn(1,1,1),new $e({name:"BackgroundCubeMaterial",uniforms:ci(Sn.backgroundCube.uniforms),vertexShader:Sn.backgroundCube.vertexShader,fragmentShader:Sn.backgroundCube.fragmentShader,side:Me,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,D,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=d,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Fp.makeRotationFromEuler(b.backgroundRotation)).transpose(),d.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(wh),c.material.toneMapped=Wt.getTransfer(d.colorSpace)!==Zt,(h!==d||f!==d.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=d,f=d.version,u=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):d&&d.isTexture&&(l===void 0&&(l=new De(new ii(2,2),new $e({name:"BackgroundMaterial",uniforms:ci(Sn.background.uniforms),vertexShader:Sn.background.vertexShader,fragmentShader:Sn.background.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=d,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Wt.getTransfer(d.colorSpace)!==Zt,d.matrixAutoUpdate===!0&&d.updateMatrix(),l.material.uniforms.uvTransform.value.copy(d.matrix),(h!==d||f!==d.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=d,f=d.version,u=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function E(w,b){w.getRGB(Oa,sl(i)),e.buffers.color.setClear(Oa.r,Oa.g,Oa.b,b,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),g=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(w,b=1){a.set(w),o=b,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,E(a,o)},render:p,addToRenderList:A,dispose:S}}function Bp(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(N,O,P,B,H){let J=!1,G=f(N,B,P,O);r!==G&&(r=G,c(r.object)),J=g(N,B,P,H),J&&_(N,B,P,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,S(N,O,P,B),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function f(N,O,P,B){let H=B.wireframe===!0,J=n[O.id];J===void 0&&(J={},n[O.id]=J);let G=N.isInstancedMesh===!0?N.id:0,K=J[G];K===void 0&&(K={},J[G]=K);let W=K[P.id];W===void 0&&(W={},K[P.id]=W);let Q=W[H];return Q===void 0&&(Q=u(l()),W[H]=Q),Q}function u(N){let O=[],P=[],B=[];for(let H=0;H<e;H++)O[H]=0,P[H]=0,B[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:P,attributeDivisors:B,object:N,attributes:{},index:null}}function g(N,O,P,B){let H=r.attributes,J=O.attributes,G=0,K=P.getAttributes();for(let W in K)if(K[W].location>=0){let gt=H[W],_t=J[W];if(_t===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(_t=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(_t=N.instanceColor)),gt===void 0||gt.attribute!==_t||_t&&gt.data!==_t.data)return!0;G++}return r.attributesNum!==G||r.index!==B}function _(N,O,P,B){let H={},J=O.attributes,G=0,K=P.getAttributes();for(let W in K)if(K[W].location>=0){let gt=J[W];gt===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(gt=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(gt=N.instanceColor));let _t={};_t.attribute=gt,gt&&gt.data&&(_t.data=gt.data),H[W]=_t,G++}r.attributes=H,r.attributesNum=G,r.index=B}function M(){let N=r.newAttributes;for(let O=0,P=N.length;O<P;O++)N[O]=0}function m(N){p(N,0)}function p(N,O){let P=r.newAttributes,B=r.enabledAttributes,H=r.attributeDivisors;P[N]=1,B[N]===0&&(i.enableVertexAttribArray(N),B[N]=1),H[N]!==O&&(i.vertexAttribDivisor(N,O),H[N]=O)}function A(){let N=r.newAttributes,O=r.enabledAttributes;for(let P=0,B=O.length;P<B;P++)O[P]!==N[P]&&(i.disableVertexAttribArray(P),O[P]=0)}function E(N,O,P,B,H,J,G){G===!0?i.vertexAttribIPointer(N,O,P,H,J):i.vertexAttribPointer(N,O,P,B,H,J)}function S(N,O,P,B){M();let H=B.attributes,J=P.getAttributes(),G=O.defaultAttributeValues;for(let K in J){let W=J[K];if(W.location>=0){let Q=H[K];if(Q===void 0&&(K==="instanceMatrix"&&N.instanceMatrix&&(Q=N.instanceMatrix),K==="instanceColor"&&N.instanceColor&&(Q=N.instanceColor)),Q!==void 0){let gt=Q.normalized,_t=Q.itemSize,Vt=t.get(Q);if(Vt===void 0)continue;let Z=Vt.buffer,ft=Vt.type,vt=Vt.bytesPerElement,At=ft===i.INT||ft===i.UNSIGNED_INT||Q.gpuType===Qr;if(Q.isInterleavedBufferAttribute){let pt=Q.data,Nt=pt.isInterleavedBuffer===!0?pt.stride:pt.itemSize,he=Q.offset;if(pt.isInstancedInterleavedBuffer||pt.isInstancedBufferAttribute){for(let Et=0;Et<W.locationSize;Et++)p(W.location+Et,pt.meshPerAttribute);N.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let Et=0;Et<W.locationSize;Et++)m(W.location+Et);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Et=0;Et<W.locationSize;Et++)E(W.location+Et,_t/W.locationSize,ft,gt,Nt*vt,(he+_t/W.locationSize*Et)*vt,At)}else{if(Q.isInstancedBufferAttribute){for(let pt=0;pt<W.locationSize;pt++)p(W.location+pt,Q.meshPerAttribute);N.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let pt=0;pt<W.locationSize;pt++)m(W.location+pt);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let pt=0;pt<W.locationSize;pt++)E(W.location+pt,_t/W.locationSize,ft,gt,_t*vt,_t/W.locationSize*pt*vt,At)}}else if(G!==void 0){let gt=G[K];if(gt!==void 0)switch(gt.length){case 2:i.vertexAttrib2fv(W.location,gt);break;case 3:i.vertexAttrib3fv(W.location,gt);break;case 4:i.vertexAttrib4fv(W.location,gt);break;default:i.vertexAttrib1fv(W.location,gt)}}}}A()}function w(){D();for(let N in n){let O=n[N];for(let P in O){let B=O[P];for(let H in B){let J=B[H];for(let G in J)h(J[G].object),delete J[G];delete B[H]}}delete n[N]}}function b(N){if(n[N.id]===void 0)return;let O=n[N.id];for(let P in O){let B=O[P];for(let H in B){let J=B[H];for(let G in J)h(J[G].object),delete J[G];delete B[H]}}delete n[N.id]}function d(N){for(let O in n){let P=n[O];for(let B in P){let H=P[B];if(H[N.id]===void 0)continue;let J=H[N.id];for(let G in J)h(J[G].object),delete J[G];delete H[N.id]}}}function y(N){for(let O in n){let P=n[O],B=N.isInstancedMesh===!0?N.id:0,H=P[B];if(H!==void 0){for(let J in H){let G=H[J];for(let K in G)h(G[K].object),delete G[K];delete H[J]}delete P[B],Object.keys(P).length===0&&delete n[O]}}}function D(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:C,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:y,releaseStatesOfProgram:d,initAttributes:M,enableAttribute:m,disableUnusedAttributes:A}}function zp(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let g=0;g<h;g++)u+=c[g];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function kp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let d=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(d){return!(d!==hn&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(d){let y=d===cn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(d!==Ne&&d!==Ge&&!y&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(d){if(d==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Pt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Pt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Pt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),A=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:g,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:A,maxVaryings:E,maxFragmentUniforms:S,maxSamples:w,samples:b}}function Vp(i){let t=this,e=null,n=0,s=!1,r=!1,a=new an,o=new Lt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let g=f.length!==0||u||n!==0||s;return s=u,n=f.length,g},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,g){let _=f.clippingPlanes,M=f.clipIntersection,m=f.clipShadows,p=i.get(f);if(!s||_===null||_.length===0||r&&!m)r?h(null):c();else{let A=r?0:n,E=A*4,S=p.clippingState||null;l.value=S,S=h(_,u,E,g);for(let w=0;w!==E;++w)S[w]=e[w];p.clippingState=S,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=A}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,g,_){let M=f!==null?f.length:0,m=null;if(M!==0){if(m=l.value,_!==!0||m===null){let p=g+M*4,A=u.matrixWorldInverse;o.getNormalMatrix(A),(m===null||m.length<p)&&(m=new Float32Array(p));for(let E=0,S=g;E!==M;++E,S+=4)a.copy(f[E]).applyMatrix4(A,o),a.normal.toArray(m,S),m[S+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,m}}var lh=256,Gp=3,Hp=20,Rh=256,Ch=16,Wp=3,Xp=new k,qp=new Ot,Va=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new za(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Xp}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,g=l.autoClearDepth,_=l.autoClearStencil,M=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(t.background=l.getClearColor(qp));let m=new Di(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=g,l.autoClearStencil=_,t.background=M,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(lh,Fa(t))}_fromTexture(t,e){t.mapping===Dn||t.mapping===qn?this._setSize(t.image.length===0?lh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=ka(t,!1,!1),n=Math.log2(t)-Gp;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ka(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Yp(),this._integrationMaterial=Zp());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Ch);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Wp)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Rh*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Jp());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Yp(){return Bi("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Rh}u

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
	`)}function Zp(){return Bi("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ch}},`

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
	`)}function Jp(){return Bi("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Hp}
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
	`)}function $p(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,g=!1){return u==null?null:g?a(u):r(u)}function r(u){if(u&&u.isTexture){let g=u.mapping;if(g===ws||g===Rs)if(t.has(u)){let _=t.get(u).texture;return o(_,u.mapping)}else{let _=u.image;if(_&&_.height>0){let M=new Bs(_.height);return M.fromEquirectangularTexture(i,u),t.set(u,M),u.addEventListener("dispose",c),o(M.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let g=u.mapping,_=g===ws||g===Rs,M=g===Dn||g===qn;if(_||M){let m=e.get(u),p=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new Va(i)),m=_?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let A=u.image;return _&&A&&A.height>0||M&&A&&l(A)?(n===null&&(n=new Va(i)),m=_?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,g){return g===ws?u.mapping=Dn:g===Rs&&(u.mapping=qn),u}function l(u){let g=0,_=6;for(let M=0;M<_;M++)u[M]!==void 0&&g++;return g===_}function c(u){let g=u.target;g.removeEventListener("dispose",c);let _=t.get(g);_!==void 0&&(t.delete(g),_.dispose())}function h(u){let g=u.target;g.removeEventListener("dispose",h);let _=e.get(g);_!==void 0&&(e.delete(g),_.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Kp(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&mn("WebGLRenderer: "+n+" extension not supported."),s}}}function Qp(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(let m in _.attributes)t.remove(_.attributes[m]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let M=r.get(_);M&&(t.remove(M),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function c(_,M){return s[M.id]!==void 0||(M.addEventListener("dispose",o),s[M.id]=new WeakRef(M),a.register(M,M.id,M),e.memory.geometries++),M}function h(_){let M=_.attributes;for(let m in M)t.update(M[m],i.ARRAY_BUFFER)}function f(_){let M=_.index,m=_.attributes.position,p=0;if(m===void 0)return;let A=M!==null?M.count:m.count-1,E=m.count>=65535?ss:is,S=new E(Math.ceil(A/3)*6,1),w=S.array;if(M!==null){let d=M.array;p=M.version;for(let y=0,D=0;y<A;y+=3){let C=d[y+0],N=d[y+1],O=d[y+2];w[D++]=C,w[D++]=N,w[D++]=N,w[D++]=O,w[D++]=O,w[D++]=C}}else{p=m.version;for(let d=0,y=0;d<A;d+=3){let D=d+0,C=d+1,N=d+2;w[y++]=D,w[y++]=C,w[y++]=C,w[y++]=N,w[y++]=N,w[y++]=D}}S.version=p;let b=r.get(_);b&&t.remove(b),r.set(_,S)}function u(_){let M=r.get(_);if(M){let m=_.index;m!==null&&M.version<m.version&&f(_)}else f(_);return r.get(_)}function g(){for(let _ in s){let M=s[_].deref();M!==void 0&&l(M)}}return{get:c,update:h,getWireframeAttribute:u,dispose:g}}function jp(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*a),e.update(u,n,1)}function c(f,u,g){g!==0&&(i.drawElementsInstanced(n,u,r,f*a,g),e.update(u,n,g))}function h(f,u,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,g);let M=0;for(let m=0;m<g;m++)M+=u[m];e.update(M,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function tm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Ct("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function em(i,t,e){let n=new WeakMap,s=new jt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let D=function(){d.dispose(),n.delete(o),o.removeEventListener("dispose",D)};u!==void 0&&u.texture.dispose();let g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],A=o.morphAttributes.color||[],E=0;g===!0&&(E=1),_===!0&&(E=2),M===!0&&(E=3);let S=o.attributes.position.count*E,w=1;S>t.maxTextureSize&&(w=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let b=new Float32Array(S*w*4*f),d=new Qi(b,S,w,f);d.type=Ge,d.needsUpdate=!0;let y=E*4;for(let C=0;C<f;C++){let N=m[C],O=p[C],P=A[C],B=S*w*4*C;for(let H=0;H<N.count;H++){let J=H*y;g===!0&&(s.fromBufferAttribute(N,H),b[B+J+0]=s.x,b[B+J+1]=s.y,b[B+J+2]=s.z,b[B+J+3]=0),_===!0&&(s.fromBufferAttribute(O,H),b[B+J+4]=s.x,b[B+J+5]=s.y,b[B+J+6]=s.z,b[B+J+7]=0),M===!0&&(s.fromBufferAttribute(P,H),b[B+J+8]=s.x,b[B+J+9]=s.y,b[B+J+10]=s.z,b[B+J+11]=P.itemSize===4?s.w:1)}}u={count:f,texture:d,size:new Ft(S,w)},n.set(o,u),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let M=0;M<c.length;M++)g+=c[M];let _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function nm(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let g=c.skeleton;r.get(g)!==h&&(g.update(),r.set(g,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var im={[Fo]:"LINEAR_TONE_MAPPING",[Oo]:"REINHARD_TONE_MAPPING",[Bo]:"CINEON_TONE_MAPPING",[zo]:"ACES_FILMIC_TONE_MAPPING",[Vo]:"AGX_TONE_MAPPING",[Go]:"NEUTRAL_TONE_MAPPING",[ko]:"CUSTOM_TONE_MAPPING"};function sm(i,t,e,n,s,r){let a=new ze(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ke;h.setAttribute("position",new xe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new xe([0,2,0,0,2,0],2));let f=new Nr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new De(h,f),g=new As(-1,1,1,-1,0,1),_=null,M=null,m=!1,p,A=null,E=[],S=!1,w=performance.now();this.setSize=function(b,d){a.setSize(b,d),o!==null&&o.setSize(b,d),l!==null&&l.setSize(b,d);for(let y=0;y<E.length;y++){let D=E[y];D.setSize&&D.setSize(b,d)}},this.setEffects=function(b){E=b,S=E.length>0&&E[0].isRenderPass===!0;let d=a.width,y=a.height;E.length>0&&o===null&&(o=new ze(d,y,{type:cn,depthBuffer:!1,stencilBuffer:!1}),l=new ze(d,y,{type:cn,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&E.some(C=>C.needsDepthTexture===!0);D!==(a.depthTexture!==null)&&(D===!0&&c===null&&(c=new Ln(d,y),r===!0&&(c.format=yn,c.type=li)),a.dispose(),a.depthTexture=D?c:null,a.resolveDepthBuffer=D,a.storeMultisampledDepthBuffer=D);for(let C=0;C<E.length;C++){let N=E[C];N.setSize&&N.setSize(d,y),D&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(b,d){if(m||b.toneMapping===vn&&E.length===0)return!1;if(A=d,d!==null){let y=d.width,D=d.height;(a.width!==y||a.height!==D)&&this.setSize(y,D)}return S===!1&&b.setRenderTarget(a),p=b.toneMapping,b.toneMapping=vn,!0},this.hasRenderPass=function(){return S},this.end=function(b){b.toneMapping=p,m=!0;let d=performance.now(),y=(d-w)/1e3;w=d;let D=a,C=o;for(let N=0;N<E.length;N++){let O=E[N];O.enabled!==!1&&(O.render(b,C,D,y),O.needsSwap!==!1&&(D=C,C=C===o?l:o))}if(_!==b.outputColorSpace||M!==b.toneMapping){_=b.outputColorSpace,M=b.toneMapping,f.defines={},Wt.getTransfer(_)===Zt&&(f.defines.SRGB_TRANSFER="");let N=im[M];N&&(f.defines[N]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=D.texture,b.setRenderTarget(A),b.render(u,g),A=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var Ih=new Pe,Ph=new Ln(1,1),Lh=new ds(1),Dh=new Qi,Nh=new Pr,Uh=new hs,ch=[],hh=[],uh=new Float32Array(16),dh=new Float32Array(9),fh=new Float32Array(4);function zi(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=ch[s];if(r===void 0&&(r=new Float32Array(s),ch[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function me(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ge(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ha(i,t){let e=hh[t];e===void 0&&(e=new Int32Array(t),hh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function rm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function am(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(me(e,t))return;i.uniform2fv(this.addr,t),ge(e,t)}}function om(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(me(e,t))return;i.uniform3fv(this.addr,t),ge(e,t)}}function lm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(me(e,t))return;i.uniform4fv(this.addr,t),ge(e,t)}}function cm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(me(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ge(e,t)}else{if(me(e,n))return;fh.set(n),i.uniformMatrix2fv(this.addr,!1,fh),ge(e,n)}}function hm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(me(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ge(e,t)}else{if(me(e,n))return;dh.set(n),i.uniformMatrix3fv(this.addr,!1,dh),ge(e,n)}}function um(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(me(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ge(e,t)}else{if(me(e,n))return;uh.set(n),i.uniformMatrix4fv(this.addr,!1,uh),ge(e,n)}}function dm(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function fm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(me(e,t))return;i.uniform2iv(this.addr,t),ge(e,t)}}function pm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(me(e,t))return;i.uniform3iv(this.addr,t),ge(e,t)}}function mm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(me(e,t))return;i.uniform4iv(this.addr,t),ge(e,t)}}function gm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function _m(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(me(e,t))return;i.uniform2uiv(this.addr,t),ge(e,t)}}function xm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(me(e,t))return;i.uniform3uiv(this.addr,t),ge(e,t)}}function vm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(me(e,t))return;i.uniform4uiv(this.addr,t),ge(e,t)}}function Wa(i){return i.version===0&&(i.compareFunction=jo,i.needsUpdate=!0),i}function ym(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Wa(Ph):r=Ih,e.setTexture2D(t||r,s)}function Mm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Nh,s)}function Sm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Wa(Lh):r=Uh,e.setTextureCube(t||r,s)}function bm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Dh,s)}function Tm(i){switch(i){case 5126:return rm;case 35664:return am;case 35665:return om;case 35666:return lm;case 35674:return cm;case 35675:return hm;case 35676:return um;case 5124:case 35670:return dm;case 35667:case 35671:return fm;case 35668:case 35672:return pm;case 35669:case 35673:return mm;case 5125:return gm;case 36294:return _m;case 36295:return xm;case 36296:return vm;case 35678:case 36198:case 36298:case 36306:case 35682:return ym;case 35679:case 36299:case 36307:return Mm;case 35680:case 36300:case 36308:case 36293:return Sm;case 36289:case 36303:case 36311:case 36292:return bm}}function Am(i,t){i.uniform1fv(this.addr,t)}function Em(i,t){let e=zi(t,this.size,2);i.uniform2fv(this.addr,e)}function wm(i,t){let e=zi(t,this.size,3);i.uniform3fv(this.addr,e)}function Rm(i,t){let e=zi(t,this.size,4);i.uniform4fv(this.addr,e)}function Cm(i,t){let e=zi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Im(i,t){let e=zi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Pm(i,t){let e=zi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Lm(i,t){i.uniform1iv(this.addr,t)}function Dm(i,t){i.uniform2iv(this.addr,t)}function Nm(i,t){i.uniform3iv(this.addr,t)}function Um(i,t){i.uniform4iv(this.addr,t)}function Fm(i,t){i.uniform1uiv(this.addr,t)}function Om(i,t){i.uniform2uiv(this.addr,t)}function Bm(i,t){i.uniform3uiv(this.addr,t)}function zm(i,t){i.uniform4uiv(this.addr,t)}function km(i,t,e){let n=this.cache,s=t.length,r=Ha(e,s);me(n,r)||(i.uniform1iv(this.addr,r),ge(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Wa(Ph):a=Ih;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Vm(i,t,e){let n=this.cache,s=t.length,r=Ha(e,s);me(n,r)||(i.uniform1iv(this.addr,r),ge(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Nh,r[a])}function Gm(i,t,e){let n=this.cache,s=t.length,r=Ha(e,s);me(n,r)||(i.uniform1iv(this.addr,r),ge(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Wa(Lh):a=Uh;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Hm(i,t,e){let n=this.cache,s=t.length,r=Ha(e,s);me(n,r)||(i.uniform1iv(this.addr,r),ge(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Dh,r[a])}function Wm(i){switch(i){case 5126:return Am;case 35664:return Em;case 35665:return wm;case 35666:return Rm;case 35674:return Cm;case 35675:return Im;case 35676:return Pm;case 5124:case 35670:return Lm;case 35667:case 35671:return Dm;case 35668:case 35672:return Nm;case 35669:case 35673:return Um;case 5125:return Fm;case 36294:return Om;case 36295:return Bm;case 36296:return zm;case 35678:case 36198:case 36298:case 36306:case 35682:return km;case 35679:case 36299:case 36307:return Vm;case 35680:case 36300:case 36308:case 36293:return Gm;case 36289:case 36303:case 36311:case 36292:return Hm}}var gl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Tm(e.type)}},_l=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Wm(e.type)}},xl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},fl=/(\w+)(\])?(\[|\.)?/g;function ph(i,t){i.seq.push(t),i.map[t.id]=t}function Xm(i,t,e){let n=i.name,s=n.length;for(fl.lastIndex=0;;){let r=fl.exec(n),a=fl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){ph(e,c===void 0?new gl(o,i,t):new _l(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new xl(o),ph(e,f)),e=f}}}var Oi=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Xm(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function mh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var qm=37297,Ym=0;function Zm(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var gh=new Lt;function Jm(i){Wt._getMatrix(gh,Wt.workingColorSpace,i);let t=`mat3( ${gh.elements.map(e=>e.toFixed(4))} )`;switch(Wt.getTransfer(i)){case $i:return[t,"LinearTransferOETF"];case Zt:return[t,"sRGBTransferOETF"];default:return Pt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function _h(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Zm(i.getShaderSource(t),o)}else return r}function $m(i,t){let e=Jm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Km={[Fo]:"Linear",[Oo]:"Reinhard",[Bo]:"Cineon",[zo]:"ACESFilmic",[Vo]:"AgX",[Go]:"Neutral",[ko]:"Custom"};function Qm(i,t){let e=Km[t];return e===void 0?(Pt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ba=new k;function jm(){Wt.getLuminanceCoefficients(Ba);let i=Ba.x.toFixed(4),t=Ba.y.toFixed(4),e=Ba.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function tg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Os).join(`
`)}function eg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ng(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Os(i){return i!==""}function xh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function vh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ig=/^[ \t]*#include +<([\w\d./]+)>/gm;function vl(i){return i.replace(ig,sg)}function sg(i,t){let e=zt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return vl(e)}var rg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yh(i){return i.replace(rg,ag)}function ag(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Mh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var og={[si]:"SHADOWMAP_TYPE_PCF",[Ni]:"SHADOWMAP_TYPE_VSM"};function lg(i){return og[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var cg={[qn]:"ENVMAP_MODE_REFRACTION"};function hg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":cg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ug={[$r]:"ENVMAP_BLENDING_MULTIPLY",[Uc]:"ENVMAP_BLENDING_MIX",[Fc]:"ENVMAP_BLENDING_ADD"};function dg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":ug[i.combine]||"ENVMAP_BLENDING_NONE"}function fg(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=lg(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=hg(e),f=dg(e),u=tg(e),g=eg(r),_=s.createProgram(),M,m,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Os).join(`
`),M.length>0&&(M+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Os).join(`
`),m.length>0&&(m+=`
`)):(M=[Mh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Os).join(`
`),m=[Mh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==vn?"#define TONE_MAPPING":"",e.toneMapping!==vn?zt.tonemapping_pars_fragment:"",e.toneMapping!==vn?Qm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",zt.colorspace_pars_fragment,$m("linearToOutputTexel",e.outputColorSpace),jm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Os).join(`
`)),a=vl(a),a=xh(a,e),a=vh(a,e),o=vl(o),o=xh(o,e),o=vh(o,e),a=yh(a),o=yh(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,M=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,m=["#define varying in",e.glslVersion===el?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===el?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let A=p+M+a,E=p+m+o,S=mh(s,s.VERTEX_SHADER,A),w=mh(s,s.FRAGMENT_SHADER,E);s.attachShader(_,S),s.attachShader(_,w),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function b(C){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(_)||"",O=s.getShaderInfoLog(S)||"",P=s.getShaderInfoLog(w)||"",B=N.trim(),H=O.trim(),J=P.trim(),G=!0,K=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,S,w);else{let W=_h(s,S,"vertex"),Q=_h(s,w,"fragment");Ct("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+B+`
`+W+`
`+Q)}else B!==""?Pt("WebGLProgram: Program Info Log:",B):(H===""||J==="")&&(K=!1);K&&(C.diagnostics={runnable:G,programLog:B,vertexShader:{log:H,prefix:M},fragmentShader:{log:J,prefix:m}})}s.deleteShader(S),s.deleteShader(w),d=new Oi(s,_),y=ng(s,_)}let d;this.getUniforms=function(){return d===void 0&&b(this),d};let y;this.getAttributes=function(){return y===void 0&&b(this),y};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(_,qm)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ym++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=S,this.fragmentShader=w,this}var pg=0,yl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ml(t),e.set(t,n)),n}},Ml=class{constructor(t){this.id=pg++,this.code=t,this.usedTimes=0}};function mg(i){return i===Yn||i===Ds||i===Ns}function gg(i,t,e,n,s,r){let a=new ji,o=new yl,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(d){return l.add(d),d===0?"uv":`uv${d}`}function _(d,y,D,C,N,O){let P=C.fog,B=N.geometry,H=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?C.environment:null,J=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,G=t.get(d.envMap||H,J),K=u[d.type],W=n.precision;d.precision!==null&&(W=n.getMaxPrecision(d.precision),W!==d.precision&&Pt("WebGLProgram.getParameters:",d.precision,"not supported, using",W,"instead."));let Q=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,gt=Q!==void 0?Q.length:0,_t=0;B.morphAttributes.position!==void 0&&(_t=1),B.morphAttributes.normal!==void 0&&(_t=2),B.morphAttributes.color!==void 0&&(_t=3);let Vt,Z,ft,vt;if(K){let ut=Sn[K];Vt=ut.vertexShader,Z=ut.fragmentShader}else{Vt=d.vertexShader,Z=d.fragmentShader;let ut=o.getVertexShaderStage(d),Bt=o.getFragmentShaderStage(d);o.update(d,ut,Bt),ft=ut.id,vt=Bt.id}let At=i.getRenderTarget(),pt=i.state.buffers.depth.getReversed(),Nt=N.isInstancedMesh===!0,he=N.isBatchedMesh===!0,Et=!!d.map,$t=!!d.matcap,ne=!!G,Gt=ne&&G.isPMREMTexture===!0,ve=!!d.aoMap,le=!!d.lightMap,He=!!d.bumpMap&&d.wireframe===!1,ie=!!d.normalMap,Qe=!!d.displacementMap,ye=!!d.emissiveMap,Ue=!!d.metalnessMap,We=!!d.roughnessMap,Xe=d.anisotropy>0,L=d.clearcoat>0,qe=d.diffuseRoughness>0,se=d.dispersion>0,re=d.retroreflectivity>0,rt=d.iridescence>0,fe=d.sheen>0,wt=d.transmission>0,Dt=Xe&&!!d.anisotropyMap,T=L&&!!d.clearcoatMap,x=L&&!!d.clearcoatNormalMap,U=L&&!!d.clearcoatRoughnessMap,j=qe&&!!d.diffuseRoughnessMap,$=rt&&!!d.iridescenceMap,it=rt&&!!d.iridescenceThicknessMap,at=fe&&!!d.sheenColorMap,q=fe&&!!d.sheenRoughnessMap,Y=!!d.specularMap,st=!!d.specularColorMap,xt=!!d.specularIntensityMap,R=wt&&!!d.transmissionMap,X=wt&&!!d.thicknessMap,tt=!!d.gradientMap,nt=!!d.alphaMap,ct=d.alphaTest>0,ht=!!d.alphaHash,Rt=!!d.extensions,et=vn;d.toneMapped&&(At===null||At.isXRRenderTarget===!0)&&(et=i.toneMapping);let Ut=Gt?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,bt={shaderID:K,shaderType:d.type,shaderName:d.name,vertexShader:Vt,fragmentShader:Z,defines:d.defines,customVertexShaderID:ft,customFragmentShaderID:vt,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:W,batching:he,batchingColor:he&&N._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&N.instanceColor!==null,instancingMorph:Nt&&N.morphTexture!==null,outputColorSpace:At===null?i.outputColorSpace:At.isXRRenderTarget===!0?At.texture.colorSpace:Wt.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:Et,matcap:$t,envMap:ne,envMapMode:ne&&G.mapping,envMapPMREM:Gt,envMapMaxLod:Gt?Ut.length-1:null,envMapSize:Gt?Ut[0].width:null,aoMap:ve,lightMap:le,bumpMap:He,normalMap:ie,displacementMap:Qe,emissiveMap:ye,normalMapObjectSpace:ie&&d.normalMapType===zc,normalMapTangentSpace:ie&&d.normalMapType===Ua,packedNormalMap:ie&&d.normalMapType===Ua&&mg(d.normalMap.format),metalnessMap:Ue,roughnessMap:We,anisotropy:Xe,anisotropyMap:Dt,clearcoat:L,clearcoatMap:T,clearcoatNormalMap:x,clearcoatRoughnessMap:U,diffuseRoughness:qe,diffuseRoughnessMap:j,dispersion:se,retroreflection:re,iridescence:rt,iridescenceMap:$,iridescenceThicknessMap:it,sheen:fe,sheenColorMap:at,sheenRoughnessMap:q,specularMap:Y,specularColorMap:st,specularIntensityMap:xt,transmission:wt,transmissionMap:R,thicknessMap:X,gradientMap:tt,opaque:d.transparent===!1&&d.blending===Ui&&d.alphaToCoverage===!1,alphaMap:nt,alphaTest:ct,alphaHash:ht,combine:d.combine,mapUv:Et&&g(d.map.channel),aoMapUv:ve&&g(d.aoMap.channel),lightMapUv:le&&g(d.lightMap.channel),bumpMapUv:He&&g(d.bumpMap.channel),normalMapUv:ie&&g(d.normalMap.channel),displacementMapUv:Qe&&g(d.displacementMap.channel),emissiveMapUv:ye&&g(d.emissiveMap.channel),metalnessMapUv:Ue&&g(d.metalnessMap.channel),roughnessMapUv:We&&g(d.roughnessMap.channel),anisotropyMapUv:Dt&&g(d.anisotropyMap.channel),clearcoatMapUv:T&&g(d.clearcoatMap.channel),clearcoatNormalMapUv:x&&g(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:U&&g(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:j&&g(d.diffuseRoughnessMap.channel),iridescenceMapUv:$&&g(d.iridescenceMap.channel),iridescenceThicknessMapUv:it&&g(d.iridescenceThicknessMap.channel),sheenColorMapUv:at&&g(d.sheenColorMap.channel),sheenRoughnessMapUv:q&&g(d.sheenRoughnessMap.channel),specularMapUv:Y&&g(d.specularMap.channel),specularColorMapUv:st&&g(d.specularColorMap.channel),specularIntensityMapUv:xt&&g(d.specularIntensityMap.channel),transmissionMapUv:R&&g(d.transmissionMap.channel),thicknessMapUv:X&&g(d.thicknessMap.channel),alphaMapUv:nt&&g(d.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(ie||Xe),vertexNormals:!!B.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!B.attributes.uv&&(Et||nt),fog:!!P,useFog:d.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||B.attributes.normal===void 0&&ie===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:pt,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:_t,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(ut=>ut.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:et,decodeVideoTexture:Et&&d.map.isVideoTexture===!0&&Wt.getTransfer(d.map.colorSpace)===Zt,decodeVideoTextureEmissive:ye&&d.emissiveMap.isVideoTexture===!0&&Wt.getTransfer(d.emissiveMap.colorSpace)===Zt,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===Ke,flipSided:d.side===Me,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:Rt&&d.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Rt&&d.extensions.multiDraw===!0||he)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return bt.vertexUv1s=l.has(1),bt.vertexUv2s=l.has(2),bt.vertexUv3s=l.has(3),l.clear(),bt}function M(d){let y=[];if(d.shaderID?y.push(d.shaderID):(y.push(d.customVertexShaderID),y.push(d.customFragmentShaderID)),d.defines!==void 0)for(let D in d.defines)y.push(D),y.push(d.defines[D]);return d.isRawShaderMaterial===!1&&(m(y,d),p(y,d)),y.push(d.customProgramCacheKey),y.join()}function m(d,y){d.push(y.precision),d.push(y.outputColorSpace),d.push(y.envMapMode),d.push(y.envMapPMREM),d.push(y.envMapMaxLod),d.push(y.envMapSize),d.push(y.mapUv),d.push(y.alphaMapUv),d.push(y.lightMapUv),d.push(y.aoMapUv),d.push(y.bumpMapUv),d.push(y.normalMapUv),d.push(y.displacementMapUv),d.push(y.emissiveMapUv),d.push(y.metalnessMapUv),d.push(y.roughnessMapUv),d.push(y.anisotropyMapUv),d.push(y.clearcoatMapUv),d.push(y.clearcoatNormalMapUv),d.push(y.clearcoatRoughnessMapUv),d.push(y.diffuseRoughnessMapUv),d.push(y.iridescenceMapUv),d.push(y.iridescenceThicknessMapUv),d.push(y.sheenColorMapUv),d.push(y.sheenRoughnessMapUv),d.push(y.specularMapUv),d.push(y.specularColorMapUv),d.push(y.specularIntensityMapUv),d.push(y.transmissionMapUv),d.push(y.thicknessMapUv),d.push(y.combine),d.push(y.fogExp2),d.push(y.sizeAttenuation),d.push(y.morphTargetsCount),d.push(y.numSunLights),d.push(y.numDirLights),d.push(y.numPointLights),d.push(y.numSpotLights),d.push(y.numSpotLightMaps),d.push(y.numHemiLights),d.push(y.numRectAreaLights),d.push(y.numSunLightShadows),d.push(y.numDirLightShadows),d.push(y.numPointLightShadows),d.push(y.numSpotLightShadows),d.push(y.numSpotLightShadowsWithMaps),d.push(y.numLightProbeGrids),d.push(y.shadowMapType),d.push(y.toneMapping),d.push(y.numClippingPlanes),d.push(y.numClipIntersection),d.push(y.depthPacking)}function p(d,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),d.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),d.push(a.mask)}function A(d){let y=u[d.type],D;if(y){let C=Sn[y];D=nh.clone(C.uniforms)}else D=d.uniforms;return D}function E(d,y){let D=h.get(y);return D!==void 0?++D.usedTimes:(D=new fg(i,y,d,s),c.push(D),h.set(y,D)),D}function S(d){if(--d.usedTimes===0){let y=c.indexOf(d);c[y]=c[c.length-1],c.pop(),h.delete(d.cacheKey),d.destroy()}}function w(d){o.remove(d)}function b(){o.dispose()}return{getParameters:_,getProgramCacheKey:M,getUniforms:A,acquireProgram:E,releaseProgram:S,releaseShaderCache:w,programs:c,dispose:b}}function _g(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function xg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Sh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function bh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let g=0;return u.isInstancedMesh&&(g+=2),u.isSkinnedMesh&&(g+=1),g}function o(u,g,_,M,m,p){let A=i[t];return A===void 0?(A={id:u.id,object:u,geometry:g,material:_,materialVariant:a(u),groupOrder:M,renderOrder:u.renderOrder,z:m,group:p},i[t]=A):(A.id=u.id,A.object=u,A.geometry=g,A.material=_,A.materialVariant=a(u),A.groupOrder=M,A.renderOrder=u.renderOrder,A.z=m,A.group=p),t++,A}function l(u,g,_,M,m,p,A){A.reversedDepth===!0&&(m=-m);let E=o(u,g,_,M,m,p);_.transmission>0?n.push(E):_.transparent===!0?s.push(E):e.push(E)}function c(u,g,_,M,m,p){let A=o(u,g,_,M,m,p);_.transmission>0?n.unshift(A):_.transparent===!0?s.unshift(A):e.unshift(A)}function h(u,g){e.length>1&&e.sort(u||xg),n.length>1&&n.sort(g||Sh),s.length>1&&s.sort(g||Sh)}function f(){for(let u=t,g=i.length;u<g;u++){let _=i[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function vg(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new bh,i.set(n,[a])):s>=r.length?(a=new bh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function yg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new k,color:new Ot};break;case"SpotLight":e={position:new k,direction:new k,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":e={color:new Ot,position:new k,halfWidth:new k,halfHeight:new k};break}return i[t.id]=e,e}}}function Mg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Sg=0;function bg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Tg(i){let t=new yg,e=Mg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new k,r=new Jt,a=new Jt;function o(c){let h=0,f=0,u=0,g=0,_=0,M=0,m=0,p=0,A=0,E=0,S=0,w=0,b=0,d=0,y=0,D=0;c.sort(bg);for(let N=0,O=c.length;N<O;N++){let P=c[N],B=P.color,H=P.intensity,J=P.distance,G=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Yn?G=P.shadow.map.texture:G=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=B.r*H,f+=B.g*H,u+=B.b*H;else if(P.isSunLight){let K=t.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let W=P.shadow,Q=e.get(P);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[_]=Q,n.sunShadowMap[_]=G;let gt=W.getViewportCount();for(let _t=0;_t<gt;_t++)n.sunShadowMatrix[M+_t]=W.getMatrix(_t),n.sunShadowCascade[M+_t]=W._cascadeData[_t];M+=gt,_++}n.sun[g]=K,g++}else if(P.isDirectionalLight){let K=t.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let W=P.shadow,Q=e.get(P);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,n.directionalShadow[m]=Q,n.directionalShadowMap[m]=G,n.directionalShadowMatrix[m]=P.shadow.matrix,w++}n.directional[m]=K,m++}else if(P.isSpotLight){let K=t.get(P);K.position.setFromMatrixPosition(P.matrixWorld),K.color.copy(B).multiplyScalar(H),K.distance=J,K.coneCos=Math.cos(P.angle),K.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),K.decay=P.decay,n.spot[A]=K;let W=P.shadow;if(P.map&&(n.spotLightMap[y]=P.map,y++,W.updateMatrices(P),P.castShadow&&D++),n.spotLightMatrix[A]=W.matrix,P.castShadow){let Q=e.get(P);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,n.spotShadow[A]=Q,n.spotShadowMap[A]=G,d++}A++}else if(P.isRectAreaLight){let K=t.get(P);K.color.copy(B).multiplyScalar(H),K.halfWidth.set(P.width*.5,0,0),K.halfHeight.set(0,P.height*.5,0),n.rectArea[E]=K,E++}else if(P.isPointLight){let K=t.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity),K.distance=P.distance,K.decay=P.decay,P.castShadow){let W=P.shadow,Q=e.get(P);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,Q.shadowCameraNear=W.camera.near,Q.shadowCameraFar=W.camera.far,n.pointShadow[p]=Q,n.pointShadowMap[p]=G,n.pointShadowMatrix[p]=P.shadow.matrix,b++}n.point[p]=K,p++}else if(P.isHemisphereLight){let K=t.get(P);K.skyColor.copy(P.color).multiplyScalar(H),K.groundColor.copy(P.groundColor).multiplyScalar(H),n.hemi[S]=K,S++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=dt.LTC_FLOAT_1,n.rectAreaLTC2=dt.LTC_FLOAT_2):(n.rectAreaLTC1=dt.LTC_HALF_1,n.rectAreaLTC2=dt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let C=n.hash;(C.sunLength!==g||C.directionalLength!==m||C.pointLength!==p||C.spotLength!==A||C.rectAreaLength!==E||C.hemiLength!==S||C.numSunShadows!==_||C.numDirectionalShadows!==w||C.numPointShadows!==b||C.numSpotShadows!==d||C.numSpotMaps!==y)&&(n.sun.length=g,n.directional.length=m,n.spot.length=A,n.rectArea.length=E,n.point.length=p,n.hemi.length=S,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=d,n.spotShadowMap.length=d,n.spotLightMatrix.length=d+y-D,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=D,C.sunLength=g,C.directionalLength=m,C.pointLength=p,C.spotLength=A,C.rectAreaLength=E,C.hemiLength=S,C.numSunShadows=_,C.numDirectionalShadows=w,C.numPointShadows=b,C.numSpotShadows=d,C.numSpotMaps=y,n.version=Sg++)}function l(c,h){let f=0,u=0,g=0,_=0,M=0,m=0,p=h.matrixWorldInverse;for(let A=0,E=c.length;A<E;A++){let S=c[A];if(S.isSunLight){let w=n.sun[f];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(p),f++}else if(S.isDirectionalLight){let w=n.directional[u];w.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),u++}else if(S.isSpotLight){let w=n.spot[_];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),_++}else if(S.isRectAreaLight){let w=n.rectArea[M];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(p),a.identity(),r.copy(S.matrixWorld),r.premultiply(p),a.extractRotation(r),w.halfWidth.set(S.width*.5,0,0),w.halfHeight.set(0,S.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),M++}else if(S.isPointLight){let w=n.point[g];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(p),g++}else if(S.isHemisphereLight){let w=n.hemi[m];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:n}}function Th(i){let t=new Tg(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Ag(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Th(i),t.set(s,[o])):r>=a.length?(o=new Th(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Eg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wg=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Rg=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],Cg=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],Ah=new Jt,Fs=new k,pl=new k;function Ig(i,t,e){let n=new kn,s=new Ft,r=new Ft,a=new jt,o=new Ur,l=new Fr,c={},h=e.maxTextureSize,f={[Xn]:Me,[Me]:Xn,[Ke]:Ke},u=new $e({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ft},radius:{value:4}},vertexShader:Eg,fragmentShader:wg}),g=u.clone();g.defines.HORIZONTAL_PASS=1;let _=new ke;_.setAttribute("position",new Be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new De(_,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=si;let p=this.type;this.render=function(b,d,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===gc&&(Pt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=si);let D=i.getRenderTarget(),C=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),O=i.state;O.setBlending(ri),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let P=p!==this.type;P&&d.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(H=>H.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,H=b.length;B<H;B++){let J=b[B],G=J.shadow;if(G===void 0){Pt("WebGLShadowMap:",J,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let K=G.getFrameExtents();s.multiply(K),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,G.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=W,G.map===null||P===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Ni){if(J.isPointLight){Pt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new ze(s.x,s.y,{format:Yn,type:cn,minFilter:Ie,magFilter:Ie,generateMipmaps:!1}),G.map.texture.name=J.name+".shadowMap",G.map.depthTexture=new Ln(s.x,s.y,Ge),G.map.depthTexture.name=J.name+".shadowMapDepth",G.map.depthTexture.format=gn,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=oe,G.map.depthTexture.magFilter=oe}else J.isPointLight?(G.map=new Bs(s.x),G.map.depthTexture=new ds(s.x,ln)):(G.map=new ze(s.x,s.y),G.map.depthTexture=new Ln(s.x,s.y,ln)),G.map.depthTexture.name=J.name+".shadowMap",G.map.depthTexture.format=gn,this.type===si?(G.map.depthTexture.compareFunction=W?Qo:Ko,G.map.depthTexture.minFilter=Ie,G.map.depthTexture.magFilter=Ie):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=oe,G.map.depthTexture.magFilter=oe);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let Q=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();J.isPointLight!==!0&&G.updateMatrices(J,y);let gt=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:y.layers;for(let _t=0;_t<Q;_t++){let Vt=G.getCamera(_t);if(J.isPointLight){let Z=G.camera,ft=G.matrix,vt=J.distance||Z.far;vt!==Z.far&&(Z.far=vt,Z.updateProjectionMatrix()),Fs.setFromMatrixPosition(J.matrixWorld),Z.position.copy(Fs),pl.copy(Z.position),pl.add(Rg[_t]),Z.up.copy(Cg[_t]),Z.lookAt(pl),Z.updateMatrixWorld(),ft.makeTranslation(-Fs.x,-Fs.y,-Fs.z),Ah.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Ah,Z.coordinateSystem,Z.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,_t),i.clear();else{_t===0&&(i.setRenderTarget(G.map),i.clear());let Z=G.getViewport(_t);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),O.viewport(a)}n=G.getFrustum(_t),S(d,y,Vt,J,gt,this.type)}G.isPointLightShadow!==!0&&this.type===Ni&&A(G,y),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(D,C,N)};function A(b,d){let y=t.update(M);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,g.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,g.needsUpdate=!0),b.mapPass===null?b.mapPass=new ze(s.x,s.y,{format:Yn,type:cn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(d,null,y,u,M,null),g.uniforms.shadow_pass.value=b.mapPass.texture,g.uniforms.resolution.value.set(b.map.width,b.map.height),g.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(d,null,y,g,M,null)}function E(b,d,y,D){let C=null,N=y.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(N!==void 0)C=N;else if(C=y.isPointLight===!0?l:o,i.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let O=C.uuid,P=d.uuid,B=c[O];B===void 0&&(B={},c[O]=B);let H=B[P];H===void 0&&(H=C.clone(),B[P]=H,d.addEventListener("dispose",w)),C=H}if(C.visible=d.visible,C.wireframe=d.wireframe,D===Ni?C.side=d.shadowSide!==null?d.shadowSide:d.side:C.side=d.shadowSide!==null?d.shadowSide:f[d.side],C.alphaMap=d.alphaMap,C.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,C.map=d.map,C.clipShadows=d.clipShadows,C.clippingPlanes=d.clippingPlanes,C.clipIntersection=d.clipIntersection,C.displacementMap=d.displacementMap,C.displacementScale=d.displacementScale,C.displacementBias=d.displacementBias,C.wireframeLinewidth=d.wireframeLinewidth,C.linewidth=d.linewidth,y.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let O=i.properties.get(C);O.light=y}return C}function S(b,d,y,D,C,N){if(b.visible===!1)return;if(b.layers.test(C)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&N===Ni)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,b.matrixWorld);let B=t.update(b),H=b.material;if(Array.isArray(H)){let J=B.groups;for(let G=0,K=J.length;G<K;G++){let W=J[G],Q=H[W.materialIndex];if(Q&&Q.visible){let gt=E(b,Q,D,N);b.onBeforeShadow(i,b,d,y,B,gt,W),i.renderBufferDirect(y,null,B,gt,b,W),b.onAfterShadow(i,b,d,y,B,gt,W)}}}else if(H.visible){let J=E(b,H,D,N);b.onBeforeShadow(i,b,d,y,B,J,null),i.renderBufferDirect(y,null,B,J,b,null),b.onAfterShadow(i,b,d,y,B,J,null)}}let P=b.children;for(let B=0,H=P.length;B<H;B++)S(P[B],d,y,D,C,N)}function w(b){b.target.removeEventListener("dispose",w);for(let y in c){let D=c[y],C=b.target.uuid;C in D&&(D[C].dispose(),delete D[C])}}}function Pg(i,t){function e(){let R=!1,X=new jt,tt=null,nt=new jt(0,0,0,0);return{setMask:function(ct){tt!==ct&&!R&&(i.colorMask(ct,ct,ct,ct),tt=ct)},setLocked:function(ct){R=ct},setClear:function(ct,ht,Rt,et,Ut){Ut===!0&&(ct*=et,ht*=et,Rt*=et),X.set(ct,ht,Rt,et),nt.equals(X)===!1&&(i.clearColor(ct,ht,Rt,et),nt.copy(X))},reset:function(){R=!1,tt=null,nt.set(-1,0,0,0)}}}function n(){let R=!1,X=!1,tt=null,nt=null,ct=null;return{setReversed:function(ht){if(X!==ht){let Rt=t.get("EXT_clip_control");ht?Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.ZERO_TO_ONE_EXT):Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.NEGATIVE_ONE_TO_ONE_EXT),X=ht;let et=ct;ct=null,this.setClear(et)}},getReversed:function(){return X},setTest:function(ht){ht?pt(i.DEPTH_TEST):Nt(i.DEPTH_TEST)},setMask:function(ht){tt!==ht&&!R&&(i.depthMask(ht),tt=ht)},setFunc:function(ht){if(X&&(ht=$c[ht]),nt!==ht){switch(ht){case vr:i.depthFunc(i.NEVER);break;case yr:i.depthFunc(i.ALWAYS);break;case Mr:i.depthFunc(i.LESS);break;case Ai:i.depthFunc(i.LEQUAL);break;case Sr:i.depthFunc(i.EQUAL);break;case br:i.depthFunc(i.GEQUAL);break;case Tr:i.depthFunc(i.GREATER);break;case Ar:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}nt=ht}},setLocked:function(ht){R=ht},setClear:function(ht){ct!==ht&&(ct=ht,X&&(ht=1-ht),i.clearDepth(ht))},reset:function(){R=!1,tt=null,nt=null,ct=null,X=!1}}}function s(){let R=!1,X=null,tt=null,nt=null,ct=null,ht=null,Rt=null,et=null,Ut=null;return{setTest:function(bt){R||(bt?pt(i.STENCIL_TEST):Nt(i.STENCIL_TEST))},setMask:function(bt){X!==bt&&!R&&(i.stencilMask(bt),X=bt)},setFunc:function(bt,ut,Bt){(tt!==bt||nt!==ut||ct!==Bt)&&(i.stencilFunc(bt,ut,Bt),tt=bt,nt=ut,ct=Bt)},setOp:function(bt,ut,Bt){(ht!==bt||Rt!==ut||et!==Bt)&&(i.stencilOp(bt,ut,Bt),ht=bt,Rt=ut,et=Bt)},setLocked:function(bt){R=bt},setClear:function(bt){Ut!==bt&&(i.clearStencil(bt),Ut=bt)},reset:function(){R=!1,X=null,tt=null,nt=null,ct=null,ht=null,Rt=null,et=null,Ut=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},f={},u={},g=new WeakMap,_=[],M=null,m=!1,p=null,A=null,E=null,S=null,w=null,b=null,d=null,y=new Ot(0,0,0),D=0,C=!1,N=null,O=null,P=null,B=null,H=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,K=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(W)[1]),G=K>=1):W.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),G=K>=2);let Q=null,gt={},_t=i.getParameter(i.SCISSOR_BOX),Vt=i.getParameter(i.VIEWPORT),Z=new jt().fromArray(_t),ft=new jt().fromArray(Vt);function vt(R,X,tt,nt){let ct=new Uint8Array(4),ht=i.createTexture();i.bindTexture(R,ht),i.texParameteri(R,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(R,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Rt=0;Rt<tt;Rt++)R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY?i.texImage3D(X,0,i.RGBA,1,1,nt,0,i.RGBA,i.UNSIGNED_BYTE,ct):i.texImage2D(X+Rt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ct);return ht}let At={};At[i.TEXTURE_2D]=vt(i.TEXTURE_2D,i.TEXTURE_2D,1),At[i.TEXTURE_CUBE_MAP]=vt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),At[i.TEXTURE_2D_ARRAY]=vt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),At[i.TEXTURE_3D]=vt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),pt(i.DEPTH_TEST),a.setFunc(Ai),ie(!1),Qe(Io),pt(i.CULL_FACE),le(ri);function pt(R){h[R]!==!0&&(i.enable(R),h[R]=!0)}function Nt(R){h[R]!==!1&&(i.disable(R),h[R]=!1)}function he(R,X){return R===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===X&&u[i.READ_FRAMEBUFFER]===X?!1:(i.bindFramebuffer(i.FRAMEBUFFER,X),u[i.DRAW_FRAMEBUFFER]=X,u[i.READ_FRAMEBUFFER]=X,!0):u[R]===X?!1:(i.bindFramebuffer(R,X),u[R]=X,!0)}function Et(R){return R===i.FRAMEBUFFER&&(R=i.DRAW_FRAMEBUFFER),u[R]||null}function $t(R,X){let tt=_,nt=!1;if(R){tt=g.get(X),tt===void 0&&(tt=[],g.set(X,tt));let ct=R.textures;if(tt.length!==ct.length||tt[0]!==i.COLOR_ATTACHMENT0){for(let ht=0,Rt=ct.length;ht<Rt;ht++)tt[ht]=i.COLOR_ATTACHMENT0+ht;tt.length=ct.length,nt=!0}}else tt[0]!==i.BACK&&(tt[0]=i.BACK,nt=!0);nt&&i.drawBuffers(tt)}function ne(R){return M!==R?(i.useProgram(R),M=R,!0):!1}let Gt={[ai]:i.FUNC_ADD,[xc]:i.FUNC_SUBTRACT,[vc]:i.FUNC_REVERSE_SUBTRACT};Gt[yc]=i.MIN,Gt[Mc]=i.MAX;let ve={[Sc]:i.ZERO,[bc]:i.ONE,[Tc]:i.SRC_COLOR,[No]:i.SRC_ALPHA,[Ic]:i.SRC_ALPHA_SATURATE,[Rc]:i.DST_COLOR,[Ec]:i.DST_ALPHA,[Ac]:i.ONE_MINUS_SRC_COLOR,[Uo]:i.ONE_MINUS_SRC_ALPHA,[Cc]:i.ONE_MINUS_DST_COLOR,[wc]:i.ONE_MINUS_DST_ALPHA,[Pc]:i.CONSTANT_COLOR,[Lc]:i.ONE_MINUS_CONSTANT_COLOR,[Dc]:i.CONSTANT_ALPHA,[Nc]:i.ONE_MINUS_CONSTANT_ALPHA};function le(R,X,tt,nt,ct,ht,Rt,et,Ut,bt){if(R===ri){m===!0&&(Nt(i.BLEND),m=!1);return}if(m===!1&&(pt(i.BLEND),m=!0),R!==_c){if(R!==p||bt!==C){if((A!==ai||w!==ai)&&(i.blendEquation(i.FUNC_ADD),A=ai,w=ai),bt)switch(R){case Ui:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Po:i.blendFunc(i.ONE,i.ONE);break;case Lo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Do:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ct("WebGLState: Invalid blending: ",R);break}else switch(R){case Ui:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Po:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Lo:Ct("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Do:Ct("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ct("WebGLState: Invalid blending: ",R);break}E=null,S=null,b=null,d=null,y.set(0,0,0),D=0,p=R,C=bt}return}ct=ct||X,ht=ht||tt,Rt=Rt||nt,(X!==A||ct!==w)&&(i.blendEquationSeparate(Gt[X],Gt[ct]),A=X,w=ct),(tt!==E||nt!==S||ht!==b||Rt!==d)&&(i.blendFuncSeparate(ve[tt],ve[nt],ve[ht],ve[Rt]),E=tt,S=nt,b=ht,d=Rt),(et.equals(y)===!1||Ut!==D)&&(i.blendColor(et.r,et.g,et.b,Ut),y.copy(et),D=Ut),p=R,C=!1}function He(R,X){R.side===Ke?Nt(i.CULL_FACE):pt(i.CULL_FACE);let tt=R.side===Me;X&&(tt=!tt),ie(tt),R.blending===Ui&&R.transparent===!1?le(ri):le(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),a.setFunc(R.depthFunc),a.setTest(R.depthTest),a.setMask(R.depthWrite),r.setMask(R.colorWrite);let nt=R.stencilWrite;o.setTest(nt),nt&&(o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),Ue(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?pt(i.SAMPLE_ALPHA_TO_COVERAGE):Nt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ie(R){N!==R&&(R?i.frontFace(i.CW):i.frontFace(i.CCW),N=R)}function Qe(R){R!==pc?(pt(i.CULL_FACE),R!==O&&(R===Io?i.cullFace(i.BACK):R===mc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Nt(i.CULL_FACE),O=R}function ye(R){R!==P&&(G&&i.lineWidth(R),P=R)}function Ue(R,X,tt){R?(pt(i.POLYGON_OFFSET_FILL),(B!==X||H!==tt)&&(B=X,H=tt,a.getReversed()&&(X=-X,tt=-tt),i.polygonOffset(X,tt))):Nt(i.POLYGON_OFFSET_FILL)}function We(R){R?pt(i.SCISSOR_TEST):Nt(i.SCISSOR_TEST)}function Xe(R){R===void 0&&(R=i.TEXTURE0+J-1),Q!==R&&(i.activeTexture(R),Q=R)}function L(R,X,tt){tt===void 0&&(Q===null?tt=i.TEXTURE0+J-1:tt=Q);let nt=gt[tt];nt===void 0&&(nt={type:void 0,texture:void 0},gt[tt]=nt),(nt.type!==R||nt.texture!==X)&&(Q!==tt&&(i.activeTexture(tt),Q=tt),i.bindTexture(R,X||At[R]),nt.type=R,nt.texture=X)}function qe(){let R=gt[Q];R!==void 0&&R.type!==void 0&&(i.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function se(){try{i.compressedTexImage2D(...arguments)}catch(R){Ct("WebGLState:",R)}}function re(){try{i.compressedTexImage3D(...arguments)}catch(R){Ct("WebGLState:",R)}}function rt(){try{i.texSubImage2D(...arguments)}catch(R){Ct("WebGLState:",R)}}function fe(){try{i.texSubImage3D(...arguments)}catch(R){Ct("WebGLState:",R)}}function wt(){try{i.compressedTexSubImage2D(...arguments)}catch(R){Ct("WebGLState:",R)}}function Dt(){try{i.compressedTexSubImage3D(...arguments)}catch(R){Ct("WebGLState:",R)}}function T(){try{i.texStorage2D(...arguments)}catch(R){Ct("WebGLState:",R)}}function x(){try{i.texStorage3D(...arguments)}catch(R){Ct("WebGLState:",R)}}function U(){try{i.texImage2D(...arguments)}catch(R){Ct("WebGLState:",R)}}function j(){try{i.texImage3D(...arguments)}catch(R){Ct("WebGLState:",R)}}function $(R){return f[R]!==void 0?f[R]:i.getParameter(R)}function it(R,X){f[R]!==X&&(i.pixelStorei(R,X),f[R]=X)}function at(R){Z.equals(R)===!1&&(i.scissor(R.x,R.y,R.z,R.w),Z.copy(R))}function q(R){ft.equals(R)===!1&&(i.viewport(R.x,R.y,R.z,R.w),ft.copy(R))}function Y(R,X){let tt=c.get(X);tt===void 0&&(tt=new WeakMap,c.set(X,tt));let nt=tt.get(R);nt===void 0&&(nt=i.getUniformBlockIndex(X,R.name),i.uniformBlockBinding(X,nt,nt),tt.set(R,nt))}function st(R,X,tt){let ct=c.get(X).get(R);l[ct]!==tt&&(i.bindBufferBase(i.UNIFORM_BUFFER,ct,tt),l[ct]=tt)}function xt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},Q=null,gt={},u={},l={},g=new WeakMap,_=[],M=null,m=!1,p=null,A=null,E=null,S=null,w=null,b=null,d=null,y=new Ot(0,0,0),D=0,C=!1,N=null,O=null,P=null,B=null,H=null,Z.set(0,0,i.canvas.width,i.canvas.height),ft.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:pt,disable:Nt,bindFramebuffer:he,getBoundFramebuffer:Et,drawBuffers:$t,useProgram:ne,setBlending:le,setMaterial:He,setFlipSided:ie,setCullFace:Qe,setLineWidth:ye,setPolygonOffset:Ue,setScissorTest:We,activeTexture:Xe,bindTexture:L,unbindTexture:qe,compressedTexImage2D:se,compressedTexImage3D:re,texImage2D:U,texImage3D:j,pixelStorei:it,getParameter:$,updateUBOMapping:Y,uniformBlockBinding:st,texStorage2D:T,texStorage3D:x,texSubImage2D:rt,texSubImage3D:fe,compressedTexSubImage2D:wt,compressedTexSubImage3D:Dt,scissor:at,viewport:q,reset:xt}}function Lg(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ft,h=new WeakMap,f=new Set,u,g=new WeakMap,_=new Set,M=new FinalizationRegistry(T=>_.delete(T)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(T,x){return m?new OffscreenCanvas(T,x):Ki("canvas")}function A(T,x,U){let j=1,$=Dt(T);if(($.width>U||$.height>U)&&(j=U/Math.max($.width,$.height)),j<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let it=Math.floor(j*$.width),at=Math.floor(j*$.height);u===void 0&&(u=p(it,at));let q=x?p(it,at):u;return q.width=it,q.height=at,q.getContext("2d").drawImage(T,0,0,it,at),Pt("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+it+"x"+at+")."),q}else return"data"in T&&Pt("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),T;return T}function E(T){return T.type===Ge&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:T.generateMipmaps}function S(T){i.generateMipmap(T)}function w(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(T,x,U,j,$,it=!1){if(T!==null){if(i[T]!==void 0)return i[T];Pt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let at;j&&(at=t.get("EXT_texture_norm16"),at||Pt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=x;if(x===i.RED&&(U===i.FLOAT&&(q=i.R32F),U===i.HALF_FLOAT&&(q=i.R16F),U===i.UNSIGNED_BYTE&&(q=i.R8),U===i.UNSIGNED_SHORT&&at&&(q=at.R16_EXT),U===i.SHORT&&at&&(q=at.R16_SNORM_EXT)),x===i.RED_INTEGER&&(U===i.UNSIGNED_BYTE&&(q=i.R8UI),U===i.UNSIGNED_SHORT&&(q=i.R16UI),U===i.UNSIGNED_INT&&(q=i.R32UI),U===i.BYTE&&(q=i.R8I),U===i.SHORT&&(q=i.R16I),U===i.INT&&(q=i.R32I)),x===i.RG&&(U===i.FLOAT&&(q=i.RG32F),U===i.HALF_FLOAT&&(q=i.RG16F),U===i.UNSIGNED_BYTE&&(q=i.RG8),U===i.UNSIGNED_SHORT&&at&&(q=at.RG16_EXT),U===i.SHORT&&at&&(q=at.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(U===i.UNSIGNED_BYTE&&(q=i.RG8UI),U===i.UNSIGNED_SHORT&&(q=i.RG16UI),U===i.UNSIGNED_INT&&(q=i.RG32UI),U===i.BYTE&&(q=i.RG8I),U===i.SHORT&&(q=i.RG16I),U===i.INT&&(q=i.RG32I)),x===i.RGB_INTEGER&&(U===i.UNSIGNED_BYTE&&(q=i.RGB8UI),U===i.UNSIGNED_SHORT&&(q=i.RGB16UI),U===i.UNSIGNED_INT&&(q=i.RGB32UI),U===i.BYTE&&(q=i.RGB8I),U===i.SHORT&&(q=i.RGB16I),U===i.INT&&(q=i.RGB32I)),x===i.RGBA_INTEGER&&(U===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),U===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),U===i.UNSIGNED_INT&&(q=i.RGBA32UI),U===i.BYTE&&(q=i.RGBA8I),U===i.SHORT&&(q=i.RGBA16I),U===i.INT&&(q=i.RGBA32I)),x===i.RGB&&(U===i.UNSIGNED_SHORT&&at&&(q=at.RGB16_EXT),U===i.SHORT&&at&&(q=at.RGB16_SNORM_EXT),U===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),U===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),x===i.RGBA){let Y=it?$i:Wt.getTransfer($);U===i.FLOAT&&(q=i.RGBA32F),U===i.HALF_FLOAT&&(q=i.RGBA16F),U===i.UNSIGNED_BYTE&&(q=Y===Zt?i.SRGB8_ALPHA8:i.RGBA8),U===i.UNSIGNED_SHORT&&at&&(q=at.RGBA16_EXT),U===i.SHORT&&at&&(q=at.RGBA16_SNORM_EXT),U===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),U===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function d(T,x){let U;return T?x===null||x===ln||x===li?U=i.DEPTH24_STENCIL8:x===Ge?U=i.DEPTH32F_STENCIL8:x===Fi&&(U=i.DEPTH24_STENCIL8,Pt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===ln||x===li?U=i.DEPTH_COMPONENT24:x===Ge?U=i.DEPTH_COMPONENT32F:x===Fi&&(U=i.DEPTH_COMPONENT16),U}function y(T,x){return E(T)===!0||T.isFramebufferTexture&&T.minFilter!==oe&&T.minFilter!==Ie?Math.log2(Math.max(x.width,x.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?x.mipmaps.length:1}function D(T){let x=new WeakRef(T);n.get(T).__ref=x,_.add(x),M.register(T,x,x)}function C(T){let x=n.get(T).__ref;x!==void 0&&(_.delete(x),M.unregister(x))}function N(T){P(T.target)}function O(T){B(T.target)}function P(T){T.removeEventListener("dispose",N),C(T),J(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&f.delete(T)}function B(T){T.removeEventListener("dispose",O),C(T),K(T)}function H(){for(let T of _){let x=T.deref();x!==void 0&&(x.isRenderTarget===!0?B(x):P(x))}_.clear(),f.clear()}function J(T){let x=n.get(T);if(x.__webglInit===void 0)return;let U=T.source,j=g.get(U);if(j){let $=j[x.__cacheKey];$.usedTimes--,$.usedTimes===0&&G(T),Object.keys(j).length===0&&g.delete(U)}n.remove(T)}function G(T){let x=n.get(T);i.deleteTexture(x.__webglTexture);let U=T.source,j=g.get(U);delete j[x.__cacheKey],a.memory.textures--}function K(T){let x=n.get(T);x.__depthDisposeCallback&&x.__depthDisposeCallback();let U=T.depthTexture;if(U&&U.renderTarget===T&&P(U),T.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(x.__webglFramebuffer[$]))for(let it=0;it<x.__webglFramebuffer[$].length;it++)i.deleteFramebuffer(x.__webglFramebuffer[$][it]);else i.deleteFramebuffer(x.__webglFramebuffer[$]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[$])}else{if(Array.isArray(x.__webglFramebuffer))for(let $=0;$<x.__webglFramebuffer.length;$++)i.deleteFramebuffer(x.__webglFramebuffer[$]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let $=0;$<x.__webglColorRenderbuffer.length;$++)x.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[$]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let j=T.textures;for(let $=0,it=j.length;$<it;$++){let at=n.get(j[$]);at.__webglTexture&&(i.deleteTexture(at.__webglTexture),a.memory.textures--),n.remove(j[$])}n.remove(T)}let W=0;function Q(){W=0}function gt(){return W}function _t(T){W=T}function Vt(){let T=W;return T>=s.maxTextures&&Pt("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,T}function Z(T){let x=[];return x.push(T.wrapS),x.push(T.wrapT),x.push(T.wrapR||0),x.push(T.magFilter),x.push(T.minFilter),x.push(T.anisotropy),x.push(T.internalFormat),x.push(T.format),x.push(T.type),x.push(T.generateMipmaps),x.push(T.mipmapsAutoUpdate),x.push(T.premultiplyAlpha),x.push(T.flipY),x.push(T.unpackAlignment),x.push(T.colorSpace),x.join()}function ft(T,x){let U=n.get(T);if(T.isVideoTexture&&fe(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&U.__version!==T.version){let j=T.image;if(j===null)Pt("WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)Pt("WebGLRenderer: Texture marked for update but image is incomplete");else{le(U,T,x);return}}else T.isExternalTexture&&(U.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,U.__webglTexture,i.TEXTURE0+x)}function vt(T,x){let U=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&U.__version!==T.version){le(U,T,x);return}else T.isExternalTexture&&(U.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,U.__webglTexture,i.TEXTURE0+x)}function At(T,x){let U=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&U.__version!==T.version){le(U,T,x);return}e.bindTexture(i.TEXTURE_3D,U.__webglTexture,i.TEXTURE0+x)}function pt(T,x){let U=n.get(T);if(T.version>0&&U.__version!==T.version){He(U,T,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+x)}let Nt={[Ei]:i.REPEAT,[pn]:i.CLAMP_TO_EDGE,[Er]:i.MIRRORED_REPEAT},he={[oe]:i.NEAREST,[Kr]:i.NEAREST_MIPMAP_NEAREST,[Wo]:i.NEAREST_MIPMAP_LINEAR,[Ie]:i.LINEAR,[Oc]:i.LINEAR_MIPMAP_NEAREST,[oi]:i.LINEAR_MIPMAP_LINEAR},Et={[Vc]:i.NEVER,[jo]:i.ALWAYS,[Gc]:i.LESS,[Ko]:i.LEQUAL,[Hc]:i.EQUAL,[Qo]:i.GEQUAL,[Wc]:i.GREATER,[Xc]:i.NOTEQUAL};function $t(T,x){let U=x.magFilter,j=x.minFilter;if(x.type===Ge&&x.format!==gn&&x.format!==yn&&t.has("OES_texture_float_linear")===!1&&((U!==oe||j!==oe&&j!==Kr)&&mn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),U=oe,j=j!==oe&&j!==Ie&&x.mipmaps.length>0?Kr:oe),i.texParameteri(T,i.TEXTURE_WRAP_S,Nt[x.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,Nt[x.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,Nt[x.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,he[U]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,he[j]),x.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,Et[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===oe||x.minFilter!==Wo&&x.minFilter!==oi||x.type===Ge&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let $=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function ne(T,x){let U=!1;T.__webglInit===void 0&&(T.__webglInit=!0,x.addEventListener("dispose",N),D(x));let j=x.source,$=g.get(j);$===void 0&&($={},g.set(j,$));let it=Z(x);if(it!==T.__cacheKey){$[it]===void 0&&($[it]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,U=!0),$[it].usedTimes++;let at=$[T.__cacheKey];at!==void 0&&($[T.__cacheKey].usedTimes--,at.usedTimes===0&&G(x)),T.__cacheKey=it,T.__webglTexture=$[it].texture}return U}function Gt(T,x,U){return Math.floor(Math.floor(T/U)/x)}function ve(T,x,U,j){let it=T.updateRanges;if(it.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,U,j,x.data);else{it.sort((xt,R)=>xt.start-R.start);let at=0;for(let xt=1;xt<it.length;xt++){let R=it[at],X=it[xt],tt=R.start+R.count,nt=Gt(X.start,x.width,4),ct=Gt(R.start,x.width,4);X.start<=tt+1&&nt===ct&&Gt(X.start+X.count-1,x.width,4)===nt?R.count=Math.max(R.count,X.start+X.count-R.start):(++at,it[at]=X)}it.length=at+1;let q=e.getParameter(i.UNPACK_ROW_LENGTH),Y=e.getParameter(i.UNPACK_SKIP_PIXELS),st=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let xt=0,R=it.length;xt<R;xt++){let X=it[xt],tt=Math.floor(X.start/4),nt=Math.ceil(X.count/4),ct=tt%x.width,ht=Math.floor(tt/x.width),Rt=nt,et=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ct),e.pixelStorei(i.UNPACK_SKIP_ROWS,ht),e.texSubImage2D(i.TEXTURE_2D,0,ct,ht,Rt,et,U,j,x.data)}T.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,q),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Y),e.pixelStorei(i.UNPACK_SKIP_ROWS,st)}}function le(T,x,U){let j=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(j=i.TEXTURE_3D);let $=ne(T,x),it=x.source;e.bindTexture(j,T.__webglTexture,i.TEXTURE0+U);let at=n.get(it);if(it.version!==at.__version||$===!0){if(e.activeTexture(i.TEXTURE0+U),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let et=Wt.getPrimaries(Wt.workingColorSpace),Ut=x.colorSpace===Nn?null:Wt.getPrimaries(x.colorSpace),bt=x.colorSpace===Nn||et===Ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt)}e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let Y=A(x.image,!1,s.maxTextureSize);Y=wt(x,Y);let st=r.convert(x.format,x.colorSpace),xt=r.convert(x.type),R=b(x.internalFormat,st,xt,x.normalized,x.colorSpace,x.isVideoTexture);$t(j,x);let X,tt=x.mipmaps,nt=x.isVideoTexture!==!0,ct=at.__version===void 0||$===!0,ht=it.dataReady,Rt=y(x,Y);if(x.isDepthTexture)R=d(x.format===yn,x.type),ct&&(nt?e.texStorage2D(i.TEXTURE_2D,1,R,Y.width,Y.height):e.texImage2D(i.TEXTURE_2D,0,R,Y.width,Y.height,0,st,xt,null));else if(x.isDataTexture)if(tt.length>0){nt&&ct&&e.texStorage2D(i.TEXTURE_2D,Rt,R,tt[0].width,tt[0].height);for(let et=0,Ut=tt.length;et<Ut;et++)X=tt[et],nt?ht&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,X.width,X.height,st,xt,X.data):e.texImage2D(i.TEXTURE_2D,et,R,X.width,X.height,0,st,xt,X.data);x.generateMipmaps=!1}else nt?(ct&&e.texStorage2D(i.TEXTURE_2D,Rt,R,Y.width,Y.height),ht&&ve(x,Y,st,xt)):e.texImage2D(i.TEXTURE_2D,0,R,Y.width,Y.height,0,st,xt,Y.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){nt&&ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Rt,R,tt[0].width,tt[0].height,Y.depth);for(let et=0,Ut=tt.length;et<Ut;et++)if(X=tt[et],x.format!==hn)if(st!==null)if(nt){if(ht)if(x.layerUpdates.size>0){let bt=ol(X.width,X.height,x.format,x.type);for(let ut of x.layerUpdates){let Bt=X.data.subarray(ut*bt/X.data.BYTES_PER_ELEMENT,(ut+1)*bt/X.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,ut,X.width,X.height,1,st,Bt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,X.width,X.height,Y.depth,st,X.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,et,R,X.width,X.height,Y.depth,0,X.data,0,0);else Pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else nt?ht&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,X.width,X.height,Y.depth,st,xt,X.data):e.texImage3D(i.TEXTURE_2D_ARRAY,et,R,X.width,X.height,Y.depth,0,st,xt,X.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{nt&&ct&&e.texStorage2D(i.TEXTURE_2D,Rt,R,tt[0].width,tt[0].height);for(let et=0,Ut=tt.length;et<Ut;et++)X=tt[et],x.format!==hn?st!==null?nt?ht&&e.compressedTexSubImage2D(i.TEXTURE_2D,et,0,0,X.width,X.height,st,X.data):e.compressedTexImage2D(i.TEXTURE_2D,et,R,X.width,X.height,0,X.data):Pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):nt?ht&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,X.width,X.height,st,xt,X.data):e.texImage2D(i.TEXTURE_2D,et,R,X.width,X.height,0,st,xt,X.data)}else if(x.isDataArrayTexture)if(nt){if(ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Rt,R,Y.width,Y.height,Y.depth),ht)if(x.layerUpdates.size>0){let et=ol(Y.width,Y.height,x.format,x.type);for(let Ut of x.layerUpdates){let bt=Y.data.subarray(Ut*et/Y.data.BYTES_PER_ELEMENT,(Ut+1)*et/Y.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ut,Y.width,Y.height,1,st,xt,bt)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,st,xt,Y.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,R,Y.width,Y.height,Y.depth,0,st,xt,Y.data);else if(x.isData3DTexture)nt?(ct&&e.texStorage3D(i.TEXTURE_3D,Rt,R,Y.width,Y.height,Y.depth),ht&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,st,xt,Y.data)):e.texImage3D(i.TEXTURE_3D,0,R,Y.width,Y.height,Y.depth,0,st,xt,Y.data);else if(x.isFramebufferTexture){if(ct)if(nt)e.texStorage2D(i.TEXTURE_2D,Rt,R,Y.width,Y.height);else{let et=Y.width,Ut=Y.height;for(let bt=0;bt<Rt;bt++)e.texImage2D(i.TEXTURE_2D,bt,R,et,Ut,0,st,xt,null),et>>=1,Ut>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let et=i.canvas;if(et.getAttribute("content")!=="drawable"&&et.setAttribute("content","drawable"),Y.hasAttribute("drawable")||Y.setAttribute("drawable",""),Y.parentNode!==et){et.appendChild(Y),f.add(x),et.onpaint=Bt=>{let ue=Bt.changedElements;for(let je of f)ue.includes(je.image)&&(je.needsUpdate=!0)},et.requestPaint();return}let Ut;try{Ut=et.getElementImageDefaultSize(Y)}catch(Bt){if(Bt.name!=="InvalidStateError")throw Bt;et.requestPaint();return}let bt=Math.ceil(Ut.width),ut=Math.ceil(Ut.height);if(bt===0||ut===0)return;(ct||T.__width!==bt||T.__height!==ut)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,bt,ut,0,i.RGBA,i.UNSIGNED_BYTE,null),T.__width=bt,T.__height=ut),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Y,{width:bt,height:ut}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(tt.length>0){if(nt&&ct){let et=Dt(tt[0]);e.texStorage2D(i.TEXTURE_2D,Rt,R,et.width,et.height)}for(let et=0,Ut=tt.length;et<Ut;et++)X=tt[et],nt?ht&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,st,xt,X):e.texImage2D(i.TEXTURE_2D,et,R,st,xt,X);x.generateMipmaps=!1}else if(nt){if(ct){let et=Dt(Y);e.texStorage2D(i.TEXTURE_2D,Rt,R,et.width,et.height)}ht&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,st,xt,Y)}else e.texImage2D(i.TEXTURE_2D,0,R,st,xt,Y);E(x)&&x.mipmapsAutoUpdate===!0&&S(j),at.__version=it.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function He(T,x,U){if(x.image.length!==6)return;let j=ne(T,x),$=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+U);let it=n.get($);if($.version!==it.__version||j===!0){e.activeTexture(i.TEXTURE0+U);let at=Wt.getPrimaries(Wt.workingColorSpace),q=x.colorSpace===Nn?null:Wt.getPrimaries(x.colorSpace),Y=x.colorSpace===Nn||at===q?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let st=x.isCompressedTexture||x.image[0].isCompressedTexture,xt=x.image[0]&&x.image[0].isDataTexture,R=[];for(let ut=0;ut<6;ut++)!st&&!xt?R[ut]=A(x.image[ut],!0,s.maxCubemapSize):R[ut]=xt?x.image[ut].image:x.image[ut],R[ut]=wt(x,R[ut]);let X=R[0],tt=r.convert(x.format,x.colorSpace),nt=r.convert(x.type),ct=b(x.internalFormat,tt,nt,x.normalized,x.colorSpace),ht=x.isVideoTexture!==!0,Rt=it.__version===void 0||j===!0,et=$.dataReady,Ut=y(x,X);$t(i.TEXTURE_CUBE_MAP,x);let bt;if(x.isDepthTexture){if(ct=d(x.format===yn,x.type),Rt)if(ht)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ct,X.width,X.height);else for(let ut=0;ut<6;ut++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,ct,X.width,X.height,0,tt,nt,null)}else if(st){ht&&Rt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ut,ct,X.width,X.height);for(let ut=0;ut<6;ut++){bt=R[ut].mipmaps;for(let Bt=0;Bt<bt.length;Bt++){let ue=bt[Bt];x.format!==hn?tt!==null?ht?et&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Bt,0,0,ue.width,ue.height,tt,ue.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Bt,ct,ue.width,ue.height,0,ue.data):Pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ht?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Bt,0,0,ue.width,ue.height,tt,nt,ue.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Bt,ct,ue.width,ue.height,0,tt,nt,ue.data)}}}else{if(bt=x.mipmaps,ht&&Rt){bt.length>0&&Ut++;let ut=Dt(R[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ut,ct,ut.width,ut.height)}for(let ut=0;ut<6;ut++)if(xt){ht?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,R[ut].width,R[ut].height,tt,nt,R[ut].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,ct,R[ut].width,R[ut].height,0,tt,nt,R[ut].data);for(let Bt=0;Bt<bt.length;Bt++){let je=bt[Bt].image[ut].image;ht?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Bt+1,0,0,je.width,je.height,tt,nt,je.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Bt+1,ct,je.width,je.height,0,tt,nt,je.data)}}else{ht?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,tt,nt,R[ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,ct,tt,nt,R[ut]);for(let Bt=0;Bt<bt.length;Bt++){let ue=bt[Bt];ht?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Bt+1,0,0,tt,nt,ue.image[ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Bt+1,ct,tt,nt,ue.image[ut])}}}E(x)&&x.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),it.__version=$.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function ie(T,x,U,j,$,it){let at=r.convert(U.format,U.colorSpace),q=r.convert(U.type),Y=b(U.internalFormat,at,q,U.normalized,U.colorSpace),st=n.get(x),xt=n.get(U);if(xt.__renderTarget=x,!st.__hasExternalTextures){let R=Math.max(1,x.width>>it),X=Math.max(1,x.height>>it);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?e.texImage3D($,it,Y,R,X,x.depth,0,at,q,null):e.texImage2D($,it,Y,R,X,0,at,q,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),rt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,$,xt.__webglTexture,0,re(x)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,$,xt.__webglTexture,it),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Qe(T,x,U){if(i.bindRenderbuffer(i.RENDERBUFFER,T),x.depthBuffer){let j=x.depthTexture,$=j&&j.isDepthTexture?j.type:null,it=d(x.stencilBuffer,$),at=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;rt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re(x),it,x.width,x.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,re(x),it,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,it,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,T)}else{let j=x.textures;for(let $=0;$<j.length;$++){let it=j[$],at=r.convert(it.format,it.colorSpace),q=r.convert(it.type),Y=b(it.internalFormat,at,q,it.normalized,it.colorSpace);rt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re(x),Y,x.width,x.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,re(x),Y,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Y,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ye(T,x,U){let j=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let $=n.get(x.depthTexture);$.__renderTarget=x;let it=j?x.depthTexture.image[0]:x.depthTexture.image;(!$.__webglTexture||it.width!==x.width||it.height!==x.height)&&(it.width=x.width,it.height=x.height,x.depthTexture.needsUpdate=!0),j?pt(x.depthTexture,0):ft(x.depthTexture,0);let at=$.__webglTexture,q=re(x),Y=j?i.TEXTURE_CUBE_MAP_POSITIVE_X+U:i.TEXTURE_2D,st=x.depthTexture.format===yn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===gn)rt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,Y,at,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,st,Y,at,0);else if(x.depthTexture.format===yn)rt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,Y,at,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,st,Y,at,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ue(T){let x=n.get(T),U=T.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==T.depthTexture){let j=T.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),j){let $=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,j.removeEventListener("dispose",$)};j.addEventListener("dispose",$),x.__depthDisposeCallback=$}x.__boundDepthTexture=j}if(T.depthTexture&&!x.__autoAllocateDepthBuffer)if(U)for(let j=0;j<6;j++)ye(x.__webglFramebuffer[j],T,j);else T.texture.mipmaps.length>0?ye(x.__webglFramebuffer[0],T,0):ye(x.__webglFramebuffer,T,0);else if(U){x.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[j]),x.__webglDepthbuffer[j]===void 0)x.__webglDepthbuffer[j]=i.createRenderbuffer(),Qe(x.__webglDepthbuffer[j],T,!1);else{let $=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=x.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,it)}}else if(T.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Qe(x.__webglDepthbuffer,T,!1);else{let $=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,it)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function We(T,x,U){let j=n.get(T);x!==void 0&&ie(j.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),U!==void 0&&Ue(T)}function Xe(T){let x=T.texture,U=n.get(T),j=n.get(x);T.addEventListener("dispose",O),D(T);let $=T.textures,it=T.isWebGLCubeRenderTarget===!0,at=$.length>1;if(at||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=x.version,a.memory.textures++),it){U.__webglFramebuffer=[];for(let q=0;q<6;q++)if(x.mipmaps.length>0){U.__webglFramebuffer[q]=[];for(let Y=0;Y<x.mipmaps.length;Y++)U.__webglFramebuffer[q][Y]=i.createFramebuffer()}else U.__webglFramebuffer[q]=i.createFramebuffer()}else{if(x.mipmaps.length>0){U.__webglFramebuffer=[];for(let q=0;q<x.mipmaps.length;q++)U.__webglFramebuffer[q]=i.createFramebuffer()}else U.__webglFramebuffer=i.createFramebuffer();if(at)for(let q=0,Y=$.length;q<Y;q++){let st=n.get($[q]);st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&rt(T)===!1){U.__webglMultisampledFramebuffer=i.createFramebuffer(),U.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let q=0;q<$.length;q++){let Y=$[q];U.__webglColorRenderbuffer[q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,U.__webglColorRenderbuffer[q]);let st=r.convert(Y.format,Y.colorSpace),xt=r.convert(Y.type),R=b(Y.internalFormat,st,xt,Y.normalized,Y.colorSpace,T.isXRRenderTarget===!0),X=re(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,X,R,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.RENDERBUFFER,U.__webglColorRenderbuffer[q])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(U.__webglDepthRenderbuffer=i.createRenderbuffer(),Qe(U.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(it){e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),$t(i.TEXTURE_CUBE_MAP,x);for(let q=0;q<6;q++)if(x.mipmaps.length>0)for(let Y=0;Y<x.mipmaps.length;Y++)ie(U.__webglFramebuffer[q][Y],T,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,Y);else ie(U.__webglFramebuffer[q],T,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);E(x)?S(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}else if(at){for(let q=0,Y=$.length;q<Y;q++){let st=$[q],xt=n.get(st),R=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(R=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(R,xt.__webglTexture),$t(R,st),ie(U.__webglFramebuffer,T,st,i.COLOR_ATTACHMENT0+q,R,0),E(st)&&S(R)}e.unbindTexture()}else{let q=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(q=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(q,j.__webglTexture),$t(q,x),x.mipmaps.length>0)for(let Y=0;Y<x.mipmaps.length;Y++)ie(U.__webglFramebuffer[Y],T,x,i.COLOR_ATTACHMENT0,q,Y);else ie(U.__webglFramebuffer,T,x,i.COLOR_ATTACHMENT0,q,0);E(x)?S(q):x.mipmaps.length>0&&i.texParameteri(q,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}T.depthBuffer&&Ue(T)}function L(T){let x=T.textures;for(let U=0,j=x.length;U<j;U++){let $=x[U];if(E($)&&$.mipmapsAutoUpdate===!0){let it=w(T),at=n.get($).__webglTexture;e.bindTexture(it,at),S(it),e.unbindTexture()}}}let qe=[];function se(T){if(T.samples>0){if(rt(T)===!1){let x=T.textures,U=T.width,j=T.height,$=i.COLOR_BUFFER_BIT,it=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=n.get(T),q=x.length>1;if(q)for(let st=0;st<x.length;st++)e.bindFramebuffer(i.FRAMEBUFFER,at.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,at.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,at.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,at.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,at.__webglFramebuffer);for(let st=0;st<x.length;st++){if(T.resolveDepthBuffer&&(T.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,at.__webglColorRenderbuffer[st]);let xt=n.get(x[st]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,xt,0)}i.blitFramebuffer(0,0,U,j,0,0,U,j,$,i.NEAREST),l===!0&&(qe.length=0,qe.push(i.COLOR_ATTACHMENT0+st),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&qe.push(it),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,qe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),q)for(let st=0;st<x.length;st++){e.bindFramebuffer(i.FRAMEBUFFER,at.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,at.__webglColorRenderbuffer[st]);let xt=n.get(x[st]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,at.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.TEXTURE_2D,xt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,at.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let x=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function re(T){return Math.min(s.maxSamples,T.samples)}function rt(T){let x=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function fe(T){let x=a.render.frame;h.get(T)!==x&&(h.set(T,x),T.update())}function wt(T,x){let U=T.colorSpace,j=T.format,$=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||U!==Ji&&U!==Nn&&(Wt.getTransfer(U)===Zt?(j!==hn||$!==Ne)&&Pt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ct("WebGLTextures: Unsupported texture color space:",U)),x}function Dt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=Vt,this.resetTextureUnits=Q,this.getTextureUnits=gt,this.setTextureUnits=_t,this.setTexture2D=ft,this.setTexture2DArray=vt,this.setTexture3D=At,this.setTextureCube=pt,this.rebindTextures=We,this.setupRenderTarget=Xe,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=Ue,this.setupFrameBufferTexture=ie,this.useMultisampledRTT=rt,this.dispose=H}function Dg(i,t){function e(n,s=Nn){let r,a=Wt.getTransfer(s);if(n===Ne)return i.UNSIGNED_BYTE;if(n===jr)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ta)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Yo)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Zo)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Xo)return i.BYTE;if(n===qo)return i.SHORT;if(n===Fi)return i.UNSIGNED_SHORT;if(n===Qr)return i.INT;if(n===ln)return i.UNSIGNED_INT;if(n===Ge)return i.FLOAT;if(n===cn)return i.HALF_FLOAT;if(n===Jo)return i.ALPHA;if(n===$o)return i.RGB;if(n===hn)return i.RGBA;if(n===gn)return i.DEPTH_COMPONENT;if(n===yn)return i.DEPTH_STENCIL;if(n===ea)return i.RED;if(n===na)return i.RED_INTEGER;if(n===Yn)return i.RG;if(n===ia)return i.RG_INTEGER;if(n===sa)return i.RGBA_INTEGER;if(n===Cs||n===Is||n===Ps||n===Ls)if(a===Zt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Cs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Is)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ps)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ls)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Cs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Is)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ps)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ls)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ra||n===aa||n===oa||n===la)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ra)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===aa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===oa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===la)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ca||n===ha||n===ua||n===da||n===fa||n===Ds||n===pa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ca||n===ha)return a===Zt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ua)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===da)return r.COMPRESSED_R11_EAC;if(n===fa)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ds)return r.COMPRESSED_RG11_EAC;if(n===pa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ma||n===ga||n===_a||n===xa||n===va||n===ya||n===Ma||n===Sa||n===ba||n===Ta||n===Aa||n===Ea||n===wa||n===Ra)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ma)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ga)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_a)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===xa)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===va)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ya)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ma)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Sa)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ba)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ta)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Aa)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ea)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wa)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ra)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ca||n===Ia||n===Pa)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ca)return a===Zt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ia)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Pa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===La||n===Da||n===Ns||n===Na)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===La)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Da)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ns)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Na)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===li?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Ng=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ug=`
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

}`,Sl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new fs(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new $e({vertexShader:Ng,fragmentShader:Ug,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new De(new ii(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bl=class extends _n{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,g=null,_=null,M=typeof XRWebGLBinding<"u",m=new Sl,p={},A=e.getContextAttributes(),E=null,S=null,w=[],b=[],d=new Ft,y=null,D=null,C=new Ce;C.viewport=new jt;let N=new Ce;N.viewport=new jt;let O=[C,N],P=new Zr,B=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ft=w[Z];return ft===void 0&&(ft=new Ii,w[Z]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function(Z){let ft=w[Z];return ft===void 0&&(ft=new Ii,w[Z]=ft),ft.getGripSpace()},this.getHand=function(Z){let ft=w[Z];return ft===void 0&&(ft=new Ii,w[Z]=ft),ft.getHandSpace()};function J(Z){let ft=b.indexOf(Z.inputSource);if(ft===-1)return;let vt=w[ft];vt!==void 0&&(vt.update(Z.inputSource,Z.frame,c||a),vt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function G(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",K);for(let Z=0;Z<w.length;Z++){let ft=b[Z];ft!==null&&(b[Z]=null,w[Z].disconnect(ft))}B=null,H=null,m.reset();for(let Z in p)delete p[Z];if(t.setRenderTarget(E),g=null,u=null,f=null,s=null,S=null,Vt.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(d.width,d.height,!1),D!==null){let Z=D.camera;Z.fov=D.fov,Z.zoom=D.zoom,Z.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&Pt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&Pt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:g},this.getBinding=function(){return f===null&&M&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",G),s.addEventListener("inputsourceschange",K),A.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(d),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,At=null,pt=null;A.depth&&(pt=A.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=A.stencil?yn:gn,At=A.stencil?li:ln);let Nt={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Nt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),S=new ze(u.textureWidth,u.textureHeight,{format:hn,type:Ne,depthTexture:new Ln(u.textureWidth,u.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:A.stencil,colorSpace:t.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let vt={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,vt),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),S=new ze(g.framebufferWidth,g.framebufferHeight,{format:hn,type:Ne,colorSpace:t.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Vt.setContext(s),Vt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function K(Z){for(let ft=0;ft<Z.removed.length;ft++){let vt=Z.removed[ft],At=b.indexOf(vt);At>=0&&(b[At]=null,w[At].disconnect(vt))}for(let ft=0;ft<Z.added.length;ft++){let vt=Z.added[ft],At=b.indexOf(vt);if(At===-1){for(let Nt=0;Nt<w.length;Nt++)if(Nt>=b.length){b.push(vt),At=Nt;break}else if(b[Nt]===null){b[Nt]=vt,At=Nt;break}if(At===-1)break}let pt=w[At];pt&&pt.connect(vt)}}function W(Z,ft){ft===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ft.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let ft=Z.near,vt=Z.far;m.texture!==null&&(m.depthNear>0&&(ft=m.depthNear),m.depthFar>0&&(vt=m.depthFar)),P.near=N.near=C.near=ft,P.far=N.far=C.far=vt,(B!==P.near||H!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),B=P.near,H=P.far),P.layers.mask=Z.layers.mask|6,C.layers.mask=P.layers.mask&-5,N.layers.mask=P.layers.mask&-3;let At=Z.parent,pt=P.cameras;W(P,At);for(let Nt=0;Nt<pt.length;Nt++)W(pt[Nt],At);P.projectionMatrix.copy(C.projectionMatrix),P.projectionMatrixInverse.copy(C.projectionMatrixInverse),D===null&&Z.isPerspectiveCamera&&(D={camera:Z,fov:Z.fov,zoom:Z.zoom}),Q(Z,P,At)};function Q(Z,ft,vt){vt===null?Z.matrix.copy(ft.matrixWorld):(Z.matrix.copy(vt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ft.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ft.projectionMatrix),Z.projectionMatrixInverse.copy(ft.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Rr*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(u===null&&g===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(Z){return p[Z]};let gt=null;function _t(Z,ft){if(h=ft.getViewerPose(c||a),_=ft,h!==null){let vt=h.views;g!==null&&(t.setRenderTargetFramebuffer(S,g.framebuffer),t.setRenderTarget(S));let At=!1;vt.length!==P.cameras.length&&(P.cameras.length=0,At=!0);for(let Et=0;Et<vt.length;Et++){let $t=vt[Et],ne=null;if(g!==null)ne=g.getViewport($t);else{let ve=f.getViewSubImage(u,$t);ne=ve.viewport,Et===0&&(t.setRenderTargetTextures(S,ve.colorTexture,ve.depthStencilTexture),t.setRenderTarget(S))}let Gt=O[Et];Gt===void 0&&(Gt=new Ce,Gt.layers.enable(Et),Gt.viewport=new jt,O[Et]=Gt),Gt.matrix.fromArray($t.transform.matrix),Gt.matrix.decompose(Gt.position,Gt.quaternion,Gt.scale),Gt.projectionMatrix.fromArray($t.projectionMatrix),Gt.projectionMatrixInverse.copy(Gt.projectionMatrix).invert(),Gt.viewport.set(ne.x,ne.y,ne.width,ne.height),Et===0&&(P.matrix.copy(Gt.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),At===!0&&P.cameras.push(Gt)}let pt=s.enabledFeatures;if(pt&&pt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){f=n.getBinding();let Et=f.getDepthInformation(vt[0]);Et&&Et.isValid&&Et.texture&&m.init(Et,s.renderState)}if(pt&&pt.includes("camera-access")&&M){t.state.unbindTexture(),f=n.getBinding();for(let Et=0;Et<vt.length;Et++){let $t=vt[Et].camera;if($t){let ne=p[$t];ne||(ne=new fs,p[$t]=ne);let Gt=f.getCameraImage($t);ne.sourceTexture=Gt}}}}for(let vt=0;vt<w.length;vt++){let At=b[vt],pt=w[vt];At!==null&&pt!==void 0&&pt.update(At,ft,c||a)}gt&&gt(Z,ft),ft.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ft}),_=null}let Vt=new Eh;Vt.setAnimationLoop(_t),this.setAnimationLoop=function(Z){gt=Z},this.dispose=function(){}}},Fg=new Jt,Fh=new Lt;Fh.set(-1,0,0,0,1,0,0,0,1);function Og(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,sl(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,A,E,S){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&g(m,p,S)):p.isMeshMatcapMaterial?(r(m,p),_(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),M(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,A,E):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Me&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Me&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let A=t.get(p),E=A.envMap,S=A.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(Fg.makeRotationFromEuler(S)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Fh),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,A,E){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*A,m.scale.value=E*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function g(m,p,A){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Me&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=A.texture,m.transmissionSamplerSize.value.set(A.width,A.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,p){p.matcap&&(m.matcap.value=p.matcap)}function M(m,p){let A=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(A.matrixWorld),m.nearDistance.value=A.shadow.camera.near,m.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Bg(i,t,e,n){let s={},r={};function a(A,E){let S=E.program;n.uniformBlockBinding(A,S,s[A.id])}function o(A,E){let S=s[A.id];S===void 0&&(_(A),S=l(A),s[A.id]=S,A.addEventListener("dispose",m));let w=E.program;n.updateUBOMapping(A,w);let b=t.render.frame;r[A.id]!==b&&(c(A),r[A.id]=b)}function l(A){let E=i.createBuffer(),S=A.__size,w=A.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,S,w),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(A){let E=s[A.id],S=A.uniforms,w=A.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let b=0,d=S.length;b<d;b++){let y=S[b];if(Array.isArray(y))for(let D=0,C=y.length;D<C;D++)h(y[D],b,D,w);else h(y,b,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(A,E,S,w){if(u(A,E,S,w)===!0){let b=A.__offset,d=A.value;if(Array.isArray(d)){let y=0;for(let D=0;D<d.length;D++){let C=d[D],N=M(C,!0);f(C,A.__data,y),y+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else f(d,A.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,A.__data)}}function f(A,E,S){typeof A=="number"||typeof A=="boolean"?E[S]=A:A.isMatrix3?(E[S]=A.elements[0],E[S+1]=A.elements[1],E[S+2]=A.elements[2],E[S+3]=0,E[S+4]=A.elements[3],E[S+5]=A.elements[4],E[S+6]=A.elements[5],E[S+7]=0,E[S+8]=A.elements[6],E[S+9]=A.elements[7],E[S+10]=A.elements[8],E[S+11]=0):ArrayBuffer.isView(A)?E.set(A.subarray(0,E.length-S),S):A.toArray(E,S)}function u(A,E,S,w){let b=A.value,d=E+"_"+S;if(Array.isArray(b)){w[d]===void 0&&(w[d]=[]);let y=w[d],D=!1;for(let C=0;C<b.length;C++)g(b[C],y,C)===!0&&(D=!0);return D}return g(b,w,d)}function g(A,E,S){if(E[S]===void 0)return typeof A=="number"||typeof A=="boolean"?E[S]=A:ArrayBuffer.isView(A)?E[S]=A.slice():E[S]=A.clone(),!0;{let w=E[S];if(typeof A=="number"||typeof A=="boolean"){if(w!==A)return E[S]=A,!0}else{if(ArrayBuffer.isView(A))return!0;if(w.equals(A)===!1)return w.copy(A),!0}}return!1}function _(A){let E=A.uniforms,S=0,w=16;for(let d=0,y=E.length;d<y;d++){let D=Array.isArray(E[d])?E[d]:[E[d]];for(let C=0,N=D.length;C<N;C++){let O=D[C],P=Array.isArray(O.value)?O.value:[O.value],B=Array.isArray(E[d])||Array.isArray(O.value),H=S;for(let G=0,K=P.length;G<K;G++){let W=P[G],Q=M(W,B),gt=S%w,_t=gt%Q.boundary,Vt=gt+_t;S+=_t,Vt!==0&&w-Vt<Q.storage&&(S+=w-Vt),G===0&&(H=S),S+=Q.storage}let J=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new J((S-H)/Float32Array.BYTES_PER_ELEMENT),O.__offset=H}}let b=S%w;return b>0&&(S+=w-b),A.__size=S,A.__cache={},this}function M(A,E){let S={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(S.boundary=4,S.storage=4):A.isVector2?(S.boundary=8,S.storage=8):A.isVector3||A.isColor?(S.boundary=16,S.storage=12):A.isVector4?(S.boundary=16,S.storage=16):A.isMatrix3?(S.boundary=16,S.storage=48):A.isMatrix4?(S.boundary=16,S.storage=64):A.isTexture?Pt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(A)?(S.boundary=16,S.storage=A.byteLength):Pt("WebGLRenderer: Unsupported uniform value type.",A),E===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(A){let E=A.target;E.removeEventListener("dispose",m),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function p(){for(let A in s)i.deleteBuffer(s[A]);s={},r={}}return{bind:a,update:o,dispose:p}}var zg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Mn=null;function kg(){return Mn===null&&(Mn=new as(zg,16,16,Yn,cn),Mn.name="DFG_LUT",Mn.minFilter=Ie,Mn.magFilter=Ie,Mn.wrapS=pn,Mn.wrapT=pn,Mn.generateMipmaps=!1,Mn.needsUpdate=!0),Mn}var Ga=class{constructor(t={}){let{canvas:e=Yc(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:g=Ne}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let M=g,m=new Set([sa,ia,na]),p=new Set([Ne,ln,Fi,li,jr,ta]),A=new Uint32Array(4),E=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,b=null,d=[],y=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,N=!1,O=null,P=null,B=null,H=null;this._outputColorSpace=Re;let J=0,G=0,K=null,W=-1,Q=null,gt=new jt,_t=new jt,Vt=null,Z=new Ot(0),ft=0,vt=e.width,At=e.height,pt=1,Nt=null,he=null,Et=new jt(0,0,vt,At),$t=new jt(0,0,vt,At),ne=!1,Gt=new kn,ve=new Lr,le=!1,He=!1,ie=new Jt,Qe=new k,ye=new jt,Ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},We=!1;function Xe(){return K===null?pt:1}let L=n;function qe(v,I){return e.getContext(v,I)}let se,re,rt,fe,wt,Dt,T,x,U,j,$,it,at,q,Y,st,xt,R,X,tt,nt,ct,ht;try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Ut,!1),e.addEventListener("webglcontextrestored",bt,!1),e.addEventListener("webglcontextcreationerror",ut,!1),L===null){let I="webgl2";if(L=qe(I,v),L===null)throw qe(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Rt()}catch(v){throw e.removeEventListener("webglcontextlost",Ut,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),Ct("WebGLRenderer: "+v.message),v}function Rt(){se=new Kp(L),se.init(),nt=new Dg(L,se),re=new kp(L,se,t,nt),rt=new Pg(L,se),re.reversedDepthBuffer&&u&&rt.buffers.depth.setReversed(!0),P=L.createFramebuffer(),B=L.createFramebuffer(),H=L.createFramebuffer(),fe=new tm(L),wt=new _g,Dt=new Lg(L,se,rt,wt,re,nt,fe),T=new $p(C),x=new Qu(L),ct=new Bp(L,x),U=new Qp(L,x,fe,ct),j=new nm(L,U,x,ct,fe),R=new em(L,re,Dt),Y=new Vp(wt),$=new gg(C,T,se,re,ct,Y),it=new Og(C,wt),at=new vg,q=new Ag(se),xt=new Op(C,T,rt,j,_,l),st=new Ig(C,j,re),ht=new Bg(L,fe,re,rt),X=new zp(L,se,fe),tt=new jp(L,se,fe),fe.programs=$.programs,C.capabilities=re,C.extensions=se,C.properties=wt,C.renderLists=at,C.shadowMap=st,C.state=rt,C.info=fe}M!==Ne&&(D=new sm(M,e.width,e.height,o,s,r));let et=new bl(C,L);this.xr=et,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let v=se.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=se.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return pt},this.setPixelRatio=function(v){v===void 0||v===pt||(pt=v,this.setSize(vt,At,!1))},this.getSize=function(v){return v.set(vt,At)},this.setSize=function(v,I,V=!0){if(et.isPresenting){Pt("WebGLRenderer: Can't change size while VR device is presenting.");return}vt=v,At=I,e.width=Math.floor(v*pt),e.height=Math.floor(I*pt),V===!0&&(e.style.width=v+"px",e.style.height=I+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,v,I)},this.getDrawingBufferSize=function(v){return v.set(vt*pt,At*pt).floor()},this.setDrawingBufferSize=function(v,I,V){vt=v,At=I,pt=V,e.width=Math.floor(v*V),e.height=Math.floor(I*V),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,v,I)},this.setEffects=function(v){if(M===Ne){Ct("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let I=0;I<v.length;I++)if(v[I].isOutputPass===!0){Pt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(gt)},this.getViewport=function(v){return v.copy(Et)},this.setViewport=function(v,I,V,F){v.isVector4?Et.set(v.x,v.y,v.z,v.w):Et.set(v,I,V,F),rt.viewport(gt.copy(Et).multiplyScalar(Xe()).round())},this.getScissor=function(v){return v.copy($t)},this.setScissor=function(v,I,V,F){v.isVector4?$t.set(v.x,v.y,v.z,v.w):$t.set(v,I,V,F),rt.scissor(_t.copy($t).multiplyScalar(Xe()).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(v){rt.setScissorTest(ne=v)},this.setOpaqueSort=function(v){Nt=v},this.setTransparentSort=function(v){he=v},this.getClearColor=function(v){return v.copy(xt.getClearColor())},this.setClearColor=function(){xt.setClearColor(...arguments)},this.getClearAlpha=function(){return xt.getClearAlpha()},this.setClearAlpha=function(){xt.setClearAlpha(...arguments)},this.clear=function(v=!0,I=!0,V=!0){let F=0;if(v){let z=!1;if(K!==null){let ot=K.texture.format;z=m.has(ot)}if(z){let ot=K.texture.type,yt=p.has(ot),lt=xt.getClearColor(),mt=xt.getClearAlpha(),Tt=lt.r,It=lt.g,Ht=lt.b;yt?(A[0]=Tt,A[1]=It,A[2]=Ht,A[3]=mt,L.clearBufferuiv(L.COLOR,0,A)):(E[0]=Tt,E[1]=It,E[2]=Ht,E[3]=mt,L.clearBufferiv(L.COLOR,0,E))}else F|=L.COLOR_BUFFER_BIT}I&&(F|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(F|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F!==0&&L.clear(F)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),O=v},this.dispose=function(){e.removeEventListener("webglcontextlost",Ut,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),D!==null&&D.dispose(),xt.dispose(),at.dispose(),q.dispose(),Dt.dispose(),wt.dispose(),T.dispose(),j.dispose(),U.dispose(),ct.dispose(),ht.dispose(),$.dispose(),et.dispose(),et.removeEventListener("sessionstart",Al),et.removeEventListener("sessionend",El),Zn.stop()};function Ut(v){v.preventDefault(),nl("WebGLRenderer: Context Lost."),N=!0}function bt(){nl("WebGLRenderer: Context Restored."),N=!1;let v=fe.autoReset,I=st.enabled,V=st.autoUpdate,F=st.needsUpdate,z=st.type;Rt(),fe.autoReset=v,st.enabled=I,st.autoUpdate=V,st.needsUpdate=F,st.type=z}function ut(v){Ct("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Bt(v){let I=v.target;I.removeEventListener("dispose",Bt),ue(I)}function ue(v){je(v),wt.remove(v)}function je(v){let I=wt.get(v).programs;I!==void 0&&(I.forEach(function(V){$.releaseProgram(V)}),(v.isShaderMaterial||v.isNodeMaterial)&&$.releaseShaderCache(v))}this.renderBufferDirect=function(v,I,V,F,z,ot){I===null&&(I=Ue);let yt=z.isMesh&&z.matrixWorld.determinantAffine()<0,lt=zh(v,I,V,F,z);rt.setMaterial(F,yt);let mt=V.index,Tt=1;if(F.wireframe===!0){if(mt=U.getWireframeAttribute(V),mt===void 0)return;Tt=2}let It=V.drawRange,Ht=V.attributes.position,St=It.start*Tt,kt=(It.start+It.count)*Tt;ot!==null&&(St=Math.max(St,ot.start*Tt),kt=Math.min(kt,(ot.start+ot.count)*Tt)),mt!==null?(St=Math.max(St,0),kt=Math.min(kt,mt.count)):Ht!=null&&(St=Math.max(St,0),kt=Math.min(kt,Ht.count));let ce=kt-St;if(ce<0||ce===1/0)return;ct.setup(z,F,lt,V,mt);let Qt,Kt=X;if(mt!==null&&(Qt=x.get(mt),Kt=tt,Kt.setIndex(Qt)),z.isMesh)F.wireframe===!0?(rt.setLineWidth(F.wireframeLinewidth*Xe()),Kt.setMode(L.LINES)):Kt.setMode(L.TRIANGLES);else if(z.isLine){let Se=F.linewidth;Se===void 0&&(Se=1),rt.setLineWidth(Se*Xe()),z.isLineSegments?Kt.setMode(L.LINES):z.isLineLoop?Kt.setMode(L.LINE_LOOP):Kt.setMode(L.LINE_STRIP)}else z.isPoints?Kt.setMode(L.POINTS):z.isSprite&&Kt.setMode(L.TRIANGLES);if(z.isBatchedMesh)if(se.get("WEBGL_multi_draw"))Kt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Se=z._multiDrawStarts,Mt=z._multiDrawCounts,we=z._multiDrawCount,Yt=mt?x.get(mt).bytesPerElement:1,Jn=wt.get(F).currentProgram.getUniforms();for(let be=0;be<we;be++)Jn.setValue(L,"_gl_DrawID",be),Kt.render(Se[be]/Yt,Mt[be])}else if(z.isInstancedMesh)Kt.renderInstances(St,ce,z.count);else if(V.isInstancedBufferGeometry){let Se=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Mt=Math.min(V.instanceCount,Se);Kt.renderInstances(St,ce,Mt)}else Kt.render(St,ce)};function Tl(v,I,V,F){O!==null&&v.isNodeMaterial&&O.setObject(F,v),le===!0&&Y.setState(v,V,!1),v.transparent===!0&&v.side===Ke&&v.forceSinglePass===!1?(v.side=Me,v.needsUpdate=!0,ki(v,I,F),v.side=Xn,v.needsUpdate=!0,ki(v,I,F),v.side=Ke):ki(v,I,F)}this.compile=function(v,I,V=null){V===null&&(V=v),O!==null&&O.renderStart(v,I,V),b=q.get(V),b.init(I),y.push(b),V.traverseVisible(function(z){z.isLight&&z.layers.test(I.layers)&&(b.pushLight(z),z.castShadow&&b.pushShadow(z))}),v!==V&&v.traverseVisible(function(z){z.isLight&&z.layers.test(I.layers)&&(b.pushLight(z),z.castShadow&&b.pushShadow(z))}),b.setupLights(),O!==null&&O.updateLights(b.state.lightsArray),He=this.localClippingEnabled,le=Y.init(this.clippingPlanes,He),le===!0&&Y.setGlobalState(this.clippingPlanes,I),O!==null&&st.render(b.state.shadowsArray,V,I);let F=new Set;return v.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let ot=z.material;if(ot)if(Array.isArray(ot))for(let yt=0;yt<ot.length;yt++){let lt=ot[yt];Tl(lt,V,I,z),F.add(lt)}else Tl(ot,V,I,z),F.add(ot)}),b=y.pop(),O!==null&&O.renderEnd(),F},this.compileAsync=function(v,I,V=null){let F=this.compile(v,I,V);return new Promise(z=>{function ot(){if(F.forEach(function(yt){let mt=wt.get(yt).currentProgram;(mt===void 0||mt.isReady())&&F.delete(yt)}),F.size===0){z(v);return}setTimeout(ot,10)}se.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let Xa=null;function Oh(v){Xa&&Xa(v)}function Al(){Zn.stop()}function El(){Zn.start()}let Zn=new Eh;Zn.setAnimationLoop(Oh),typeof self<"u"&&Zn.setContext(self),this.setAnimationLoop=function(v){Xa=v,et.setAnimationLoop(v),v===null?Zn.stop():Zn.start()},et.addEventListener("sessionstart",Al),et.addEventListener("sessionend",El),this.render=function(v,I){if(I!==void 0&&I.isCamera!==!0){Ct("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;O!==null&&O.renderStart(v,I);let V=et.enabled===!0&&et.isPresenting===!0,F=D!==null&&(K===null||V)&&D.begin(C,K);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(et.cameraAutoUpdate===!0&&et.updateCamera(I),I=et.getCamera()),v.isScene===!0&&v.onBeforeRender(C,v,I,K),b=q.get(v,y.length),b.init(I),b.state.textureUnits=Dt.getTextureUnits(),y.push(b),ie.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?ve.setFromArrayCamera(I):Gt.setFromProjectionMatrix(ie,Ze,I.reversedDepth),He=this.localClippingEnabled,le=Y.init(this.clippingPlanes,He),w=at.get(v,d.length),w.init(),d.push(w),this.info.render.frame++,et.enabled===!0&&et.isPresenting===!0){let yt=C.xr.getDepthSensingMesh();yt!==null&&qa(yt,I,-1/0,C.sortObjects)}qa(v,I,0,C.sortObjects),w.finish(),O!==null&&O.updateLights(b.state.lightsArray),C.sortObjects===!0&&w.sort(Nt,he),We=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,We&&xt.addToRenderList(w,v),this.info.autoReset===!0&&this.info.reset(),le===!0&&Y.beginShadows();let z=b.state.shadowsArray;if(st.render(z,v,I),le===!0&&Y.endShadows(),(F&&D.hasRenderPass())===!1){let yt=w.opaque,lt=w.transmissive;if(b.setupLights(),I.isArrayCamera){let mt=I.cameras;if(lt.length>0)for(let Tt=0,It=mt.length;Tt<It;Tt++){let Ht=mt[Tt];Rl(yt,lt,v,Ht)}We&&xt.render(v);for(let Tt=0,It=mt.length;Tt<It;Tt++){let Ht=mt[Tt];wl(w,v,Ht,Ht.viewport)}}else lt.length>0&&Rl(yt,lt,v,I),We&&xt.render(v),wl(w,v,I)}K!==null&&G===0&&(Dt.updateMultisampleRenderTarget(K),Dt.updateRenderTargetMipmap(K)),F&&D.end(C),v.isScene===!0&&v.onAfterRender(C,v,I),ct.resetDefaultState(),W=-1,Q=null,y.pop(),y.length>0?(b=y[y.length-1],Dt.setTextureUnits(b.state.textureUnits),le===!0&&Y.setGlobalState(C.clippingPlanes,b.state.camera)):b=null,d.pop(),d.length>0?w=d[d.length-1]:w=null,O!==null&&O.renderEnd()};function qa(v,I,V,F){if(v.visible===!1)return;if(v.layers.test(I.layers)){if(v.isGroup)V=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(I);else if(v.isLight)b.pushLight(v),v.castShadow&&b.pushShadow(v);else if(v.isSprite){let yt=I.isArrayCamera?ve:Gt;if(!v.frustumCulled||v.intersectsFrustum(yt)){F&&ye.setFromMatrixPosition(v.matrixWorld).applyMatrix4(ie);let lt=j.update(v),mt=v.material;mt.visible&&w.push(v,lt,mt,V,ye.z,null,I)}}else if(v.isMesh||v.isLine||v.isPoints){let yt=I.isArrayCamera?ve:Gt;if(!v.frustumCulled||v.intersectsFrustum(yt)){let lt=j.update(v),mt=v.material;if(F&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),ye.copy(v.boundingSphere.center)):(lt.boundingSphere===null&&lt.computeBoundingSphere(),ye.copy(lt.boundingSphere.center)),ye.applyMatrix4(v.matrixWorld).applyMatrix4(ie)),Array.isArray(mt)){let Tt=lt.groups;for(let It=0,Ht=Tt.length;It<Ht;It++){let St=Tt[It],kt=mt[St.materialIndex];kt&&kt.visible&&w.push(v,lt,kt,V,ye.z,St,I)}}else mt.visible&&w.push(v,lt,mt,V,ye.z,null,I)}}}let ot=v.children;for(let yt=0,lt=ot.length;yt<lt;yt++)qa(ot[yt],I,V,F)}function wl(v,I,V,F){let{opaque:z,transmissive:ot,transparent:yt}=v;b.setupLightsView(V),le===!0&&Y.setGlobalState(C.clippingPlanes,V),F&&rt.viewport(gt.copy(F)),z.length>0&&zs(z,I,V),ot.length>0&&zs(ot,I,V),yt.length>0&&zs(yt,I,V),rt.buffers.depth.setTest(!0),rt.buffers.depth.setMask(!0),rt.buffers.color.setMask(!0),rt.setPolygonOffset(!1)}function Rl(v,I,V,F){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[F.id]===void 0){let St=se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[F.id]=new ze(1,1,{generateMipmaps:!0,type:St?cn:Ne,minFilter:oi,samples:Math.max(4,re.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Wt.workingColorSpace})}let ot=b.state.transmissionRenderTarget[F.id],yt=F.viewport||gt;ot.setSize(yt.z*C.transmissionResolutionScale,yt.w*C.transmissionResolutionScale);let lt=C.getRenderTarget(),mt=C.getActiveCubeFace(),Tt=C.getActiveMipmapLevel();C.setRenderTarget(ot),C.getClearColor(Z),ft=C.getClearAlpha(),ft<1&&C.setClearColor(16777215,.5),C.clear(),We&&xt.render(V);let It=C.toneMapping;C.toneMapping=vn;let Ht=F.viewport;if(F.viewport!==void 0&&(F.viewport=void 0),b.setupLightsView(F),le===!0&&Y.setGlobalState(C.clippingPlanes,F),zs(v,V,F),Dt.updateMultisampleRenderTarget(ot),Dt.updateRenderTargetMipmap(ot),se.has("WEBGL_multisampled_render_to_texture")===!1){let St=!1;for(let kt=0,ce=I.length;kt<ce;kt++){let Qt=I[kt],{object:Kt,geometry:Se,material:Mt,group:we}=Qt;if(Mt.side===Ke&&Kt.layers.test(F.layers)){let Yt=Mt.side;Mt.side=Me,Mt.needsUpdate=!0,Cl(Kt,V,F,Se,Mt,we),Mt.side=Yt,Mt.needsUpdate=!0,St=!0}}St===!0&&(Dt.updateMultisampleRenderTarget(ot),Dt.updateRenderTargetMipmap(ot))}C.setRenderTarget(lt,mt,Tt),C.setClearColor(Z,ft),Ht!==void 0&&(F.viewport=Ht),C.toneMapping=It}function zs(v,I,V){let F=I.isScene===!0?I.overrideMaterial:null;for(let z=0,ot=v.length;z<ot;z++){let yt=v[z],{object:lt,geometry:mt,group:Tt}=yt,It=yt.material;It.allowOverride===!0&&F!==null&&(It=F),lt.layers.test(V.layers)&&Cl(lt,I,V,mt,It,Tt)}}function Cl(v,I,V,F,z,ot){O!==null&&z.isNodeMaterial&&O.setObject(v,z),v.onBeforeRender(C,I,V,F,z,ot),v.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),z.onBeforeRender(C,I,V,F,v,ot),z.transparent===!0&&z.side===Ke&&z.forceSinglePass===!1?(z.side=Me,z.needsUpdate=!0,C.renderBufferDirect(V,I,F,z,v,ot),z.side=Xn,z.needsUpdate=!0,C.renderBufferDirect(V,I,F,z,v,ot),z.side=Ke):C.renderBufferDirect(V,I,F,z,v,ot),v.onAfterRender(C,I,V,F,z,ot)}function Il(v){let I=0;for(let V of v)V.texture!==null&&I++;return I}function ki(v,I,V){I.isScene!==!0&&(I=Ue);let F=wt.get(v),z=b.state.lights,ot=b.state.shadowsArray,yt=z.state.version,lt=$.getParameters(v,z.state,ot,I,V,b.state.lightProbeGridArray),mt=$.getProgramCacheKey(lt),Tt=F.programs;F.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?I.environment:null,F.fog=I.fog;let It=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;F.envMap=T.get(v.envMap||F.environment,It),F.envMapRotation=F.environment!==null&&v.envMap===null?I.environmentRotation:v.envMapRotation,Tt===void 0&&(v.addEventListener("dispose",Bt),Tt=new Map,F.programs=Tt,F.programVariants=new Map);let Ht=Tt.get(mt);if(Ht!==void 0){if(F.currentProgram===Ht&&F.lightsStateVersion===yt)return Ll(v,lt),Ht}else lt.uniforms=$.getUniforms(v),O!==null&&v.isNodeMaterial&&O.build(v,V,lt),v.onBeforeCompile(lt,C),Ht=$.acquireProgram(lt,mt),Tt.set(mt,Ht),F.uniforms=lt.uniforms;let St=F.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(St.clippingPlanes=Y.uniform),Ll(v,lt),F.needsLights=Vh(v),F.lightsStateVersion=yt,F.needsLights&&(St.ambientLightColor.value=z.state.ambient,St.sunLights.value=z.state.sun,St.sunLightShadows.value=z.state.sunShadow,St.directionalLights.value=z.state.directional,St.directionalLightShadows.value=z.state.directionalShadow,St.spotLights.value=z.state.spot,St.spotLightShadows.value=z.state.spotShadow,St.rectAreaLights.value=z.state.rectArea,St.ltc_1.value=z.state.rectAreaLTC1,St.ltc_2.value=z.state.rectAreaLTC2,St.pointLights.value=z.state.point,St.pointLightShadows.value=z.state.pointShadow,St.hemisphereLights.value=z.state.hemi,St.sunShadowMatrix.value=z.state.sunShadowMatrix,St.sunShadowCascade.value=z.state.sunShadowCascade,St.directionalShadowMatrix.value=z.state.directionalShadowMatrix,St.spotLightMatrix.value=z.state.spotLightMatrix,St.spotLightMap.value=z.state.spotLightMap,St.pointShadowMatrix.value=z.state.pointShadowMatrix),F.numLightProbeGrids=Il(b.state.lightProbeGridArray),F.currentProgram=Ht,F.uniformsList=null,Ht}function Bh(v,I,V,F,z){let ot=wt.get(v),yt=ot.currentProgram.id+","+F+","+z,lt=ot.programVariants.get(yt);return lt===void 0?(lt=ki(v,I,V),ot.programVariants.set(yt,lt)):(ot.currentProgram=lt,ot.uniformsList=null,ot.outputColorSpace=F,ot.toneMapping=z),lt}function Pl(v){if(v.uniformsList===null){let I=v.currentProgram.getUniforms();v.uniformsList=Oi.seqWithValue(I.seq,v.uniforms)}return v.uniformsList}function Ll(v,I){let V=wt.get(v);V.outputColorSpace=I.outputColorSpace,V.batching=I.batching,V.batchingColor=I.batchingColor,V.instancing=I.instancing,V.instancingColor=I.instancingColor,V.instancingMorph=I.instancingMorph,V.skinning=I.skinning,V.morphTargets=I.morphTargets,V.morphNormals=I.morphNormals,V.morphColors=I.morphColors,V.morphTargetsCount=I.morphTargetsCount,V.numClippingPlanes=I.numClippingPlanes,V.numIntersection=I.numClipIntersection,V.vertexAlphas=I.vertexAlphas,V.vertexTangents=I.vertexTangents,V.toneMapping=I.toneMapping}function zh(v,I,V,F,z){I.isScene!==!0&&(I=Ue),Dt.resetTextureUnits();let ot=I.fog,yt=F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial?I.environment:null,lt=K===null?C.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Wt.workingColorSpace,mt=F.isMeshStandardMaterial||F.isMeshLambertMaterial&&!F.envMap||F.isMeshPhongMaterial&&!F.envMap,Tt=T.get(F.envMap||yt,mt),It=F.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Ht=!!V.attributes.tangent&&(!!F.normalMap||F.anisotropy>0),St=!!V.morphAttributes.position,kt=!!V.morphAttributes.normal,ce=!!V.morphAttributes.color,Qt=vn;F.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Qt=C.toneMapping);let Kt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Se=Kt!==void 0?Kt.length:0,Mt=wt.get(F),we=b.state.lights;if(le===!0&&(He===!0||v!==Q)){let te=v===Q&&F.id===W;Y.setState(F,v,te)}let Yt=!1,Jn=!1;F.version===Mt.__version?Mt.needsLights&&Mt.lightsStateVersion!==we.state.version||z.isBatchedMesh&&Mt.batching===!1||!z.isBatchedMesh&&Mt.batching===!0||z.isBatchedMesh&&Mt.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&Mt.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&Mt.instancing===!1||!z.isInstancedMesh&&Mt.instancing===!0||z.isSkinnedMesh&&Mt.skinning===!1||!z.isSkinnedMesh&&Mt.skinning===!0||z.isInstancedMesh&&Mt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Mt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Mt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Mt.instancingMorph===!1&&z.morphTexture!==null||Mt.envMap!==Tt||F.fog===!0&&Mt.fog!==ot||Mt.numClippingPlanes!==void 0&&(Mt.numClippingPlanes!==Y.numPlanes||Mt.numIntersection!==Y.numIntersection)||Mt.vertexAlphas!==It||Mt.vertexTangents!==Ht||Mt.morphTargets!==St||Mt.morphNormals!==kt||Mt.morphColors!==ce||Mt.morphTargetsCount!==Se||Mt.numLightProbeGrids!==Il(b.state.lightProbeGridArray)?Yt=!0:(Mt.outputColorSpace!==lt||Mt.toneMapping!==Qt)&&(Jn=!0):(Yt=!0,Mt.__version=F.version);let be=Mt.currentProgram;(Yt===!0||Jn===!0)&&(be=Jn===!0?Bh(F,I,z,lt,Qt):ki(F,I,z),O&&F.isNodeMaterial&&O.onUpdateProgram(F,be,Mt));let ks=!1,Un=!1,$n=!1,qt=be.getUniforms(),_e=Mt.uniforms;if(rt.useProgram(be.program)&&(ks=!0,Un=!0,$n=!0),F.id!==W&&(W=F.id,Un=!0),ks||Q!==v){rt.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),qt.setValue(L,"projectionMatrix",v.projectionMatrix),qt.setValue(L,"viewMatrix",v.matrixWorldInverse);let pe=qt.map.cameraPosition;pe!==void 0&&pe.setValue(L,Qe.setFromMatrixPosition(v.matrixWorld)),re.logarithmicDepthBuffer&&qt.setValue(L,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(F.isMeshPhongMaterial||F.isMeshToonMaterial||F.isMeshLambertMaterial||F.isMeshBasicMaterial||F.isMeshStandardMaterial||F.isShaderMaterial)&&qt.setValue(L,"isOrthographic",v.isOrthographicCamera===!0),Q!==v&&(Q=v,Un=!0,$n=!0)}if(Mt.needsLights&&(we.state.sunShadowMap.length>0&&qt.setValue(L,"sunShadowMap",we.state.sunShadowMap,Dt),we.state.directionalShadowMap.length>0&&qt.setValue(L,"directionalShadowMap",we.state.directionalShadowMap,Dt),we.state.spotShadowMap.length>0&&qt.setValue(L,"spotShadowMap",we.state.spotShadowMap,Dt),we.state.pointShadowMap.length>0&&qt.setValue(L,"pointShadowMap",we.state.pointShadowMap,Dt)),z.isSkinnedMesh){qt.setOptional(L,z,"bindMatrix"),qt.setOptional(L,z,"bindMatrixInverse");let te=z.skeleton;te&&(te.boneTexture===null&&te.computeBoneTexture(),qt.setValue(L,"boneTexture",te.boneTexture,Dt))}z.isBatchedMesh&&(qt.setOptional(L,z,"batchingTexture"),qt.setValue(L,"batchingTexture",z._matricesTexture,Dt),qt.setOptional(L,z,"batchingIdTexture"),qt.setValue(L,"batchingIdTexture",z._indirectTexture,Dt),qt.setOptional(L,z,"batchingColorTexture"),z._colorsTexture!==null&&qt.setValue(L,"batchingColorTexture",z._colorsTexture,Dt));let tn=V.morphAttributes;if((tn.position!==void 0||tn.normal!==void 0||tn.color!==void 0)&&R.update(z,V,be),(Un||Mt.receiveShadow!==z.receiveShadow)&&(Mt.receiveShadow=z.receiveShadow,qt.setValue(L,"receiveShadow",z.receiveShadow)),(F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial)&&F.envMap===null&&I.environment!==null&&(_e.envMapIntensity.value=I.environmentIntensity),_e.dfgLUT!==void 0&&(_e.dfgLUT.value=kg()),Un){if(qt.setValue(L,"toneMappingExposure",C.toneMappingExposure),Mt.needsLights&&kh(_e,$n),ot&&F.fog===!0&&it.refreshFogUniforms(_e,ot),it.refreshMaterialUniforms(_e,F,pt,At,b.state.transmissionRenderTarget[v.id]),Mt.needsLights&&Mt.numLightProbeGrids>0){let te=S,pe=0;for(let un of b.state.lightProbeGridArray)un.texture!==null&&(te.textures[pe]=un.texture,te.min[pe]=un.boundingBox.min,te.max[pe]=un.boundingBox.max,te.resolution[pe]=un.resolution,te.intensity[pe]=un.intensity,pe++);for(let un in te)te[un].length=pe;_e.probesSH.value=te.textures,_e.probesMin.value=te.min,_e.probesMax.value=te.max,_e.probesResolution.value=te.resolution,_e.probesIntensity.value=te.intensity}Oi.upload(L,Pl(Mt),_e,Dt)}if(F.isShaderMaterial&&F.uniformsNeedUpdate===!0&&(Oi.upload(L,Pl(Mt),_e,Dt),F.uniformsNeedUpdate=!1),F.isSpriteMaterial&&qt.setValue(L,"center",z.center),qt.setValue(L,"modelViewMatrix",z.modelViewMatrix),qt.setValue(L,"normalMatrix",z.normalMatrix),qt.setValue(L,"modelMatrix",z.matrixWorld),F.uniformsGroups!==void 0){let te=F.uniformsGroups;for(let pe=0,un=te.length;pe<un;pe++){let Nl=te[pe];ht.update(Nl,be),ht.bind(Nl,be)}}return be}function kh(v,I){v.ambientLightColor.needsUpdate=I,v.sunLights.needsUpdate=I,v.sunLightShadows.needsUpdate=I,v.directionalLights.needsUpdate=I,v.directionalLightShadows.needsUpdate=I,v.pointLights.needsUpdate=I,v.pointLightShadows.needsUpdate=I,v.spotLights.needsUpdate=I,v.spotLightShadows.needsUpdate=I,v.rectAreaLights.needsUpdate=I,v.hemisphereLights.needsUpdate=I}function Vh(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(v,I,V){let F=wt.get(v);F.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,F.__autoAllocateDepthBuffer===!1&&(F.__useRenderToTexture=!1),wt.get(v.texture).__webglTexture=I,wt.get(v.depthTexture).__webglTexture=F.__autoAllocateDepthBuffer?void 0:V,F.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,I){let V=wt.get(v);V.__webglFramebuffer=I,V.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(v,I=0,V=0){K=v,J=I,G=V;let F=null,z=!1,ot=!1;if(v){let lt=wt.get(v);if(lt.__useDefaultFramebuffer!==void 0){rt.bindFramebuffer(L.FRAMEBUFFER,lt.__webglFramebuffer),gt.copy(v.viewport),_t.copy(v.scissor),Vt=v.scissorTest,rt.viewport(gt),rt.scissor(_t),rt.setScissorTest(Vt),W=-1;return}else if(lt.__webglFramebuffer===void 0)Dt.setupRenderTarget(v);else if(lt.__hasExternalTextures)Dt.rebindTextures(v,wt.get(v.texture).__webglTexture,wt.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let It=v.depthTexture;if(lt.__boundDepthTexture!==It){if(It!==null&&wt.has(It)&&(v.width!==It.image.width||v.height!==It.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Dt.setupDepthRenderbuffer(v)}}let mt=v.texture;(mt.isData3DTexture||mt.isDataArrayTexture||mt.isCompressedArrayTexture)&&(ot=!0);let Tt=wt.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Tt[I])?F=Tt[I][V]:F=Tt[I],z=!0):v.samples>0&&Dt.useMultisampledRTT(v)===!1?F=wt.get(v).__webglMultisampledFramebuffer:Array.isArray(Tt)?F=Tt[V]:F=Tt,gt.copy(v.viewport),_t.copy(v.scissor),Vt=v.scissorTest}else gt.copy(Et).multiplyScalar(pt).round(),_t.copy($t).multiplyScalar(pt).round(),Vt=ne;if(V!==0&&(F=P),rt.bindFramebuffer(L.FRAMEBUFFER,F)&&rt.drawBuffers(v,F),rt.viewport(gt),rt.scissor(_t),rt.setScissorTest(Vt),z){let lt=wt.get(v.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+I,lt.__webglTexture,V)}else if(ot){let lt=I;for(let mt=0;mt<v.textures.length;mt++){let Tt=wt.get(v.textures[mt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+mt,Tt.__webglTexture,V,lt)}}else if(v!==null&&V!==0){let lt=wt.get(v.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,lt.__webglTexture,V)}W=-1};function Dl(v){let I=wt.get(v);return(I.__readFormat!==v.format||I.__readType!==v.type)&&(I.__readFormat=v.format,I.__readType=v.type,I.__formatReadable=re.textureFormatReadable(v.format),I.__typeReadable=re.textureTypeReadable(v.type)),I}this.readRenderTargetPixels=function(v,I,V,F,z,ot,yt,lt=0){if(!(v&&v.isWebGLRenderTarget)){Ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let mt=wt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&yt!==void 0&&(mt=mt[yt]),Array.isArray(mt)&&(mt=mt[0]),mt){let Tt=rt.getBoundFramebuffer(L.READ_FRAMEBUFFER);rt.bindFramebuffer(L.READ_FRAMEBUFFER,mt);try{let It=v.textures[lt],Ht=It.format,St=It.type;v.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+lt);let kt=Dl(It);if(kt.__formatReadable===!1){Ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(kt.__typeReadable===!1){Ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=v.width-F&&V>=0&&V<=v.height-z&&L.readPixels(I,V,F,z,nt.convert(Ht),nt.convert(St),ot)}finally{rt.bindFramebuffer(L.READ_FRAMEBUFFER,Tt)}}},this.readRenderTargetPixelsAsync=async function(v,I,V,F,z,ot,yt,lt=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let mt=wt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&yt!==void 0&&(mt=mt[yt]),Array.isArray(mt)&&(mt=mt[0]),mt)if(I>=0&&I<=v.width-F&&V>=0&&V<=v.height-z){let Tt=rt.getBoundFramebuffer(L.READ_FRAMEBUFFER);rt.bindFramebuffer(L.READ_FRAMEBUFFER,mt);let It=v.textures[lt],Ht=It.format,St=It.type;v.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+lt);let kt=Dl(It);if(kt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(kt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ce=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,ce),L.bufferData(L.PIXEL_PACK_BUFFER,ot.byteLength,L.STREAM_READ),L.readPixels(I,V,F,z,nt.convert(Ht),nt.convert(St),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),rt.bindFramebuffer(L.READ_FRAMEBUFFER,Tt);let Qt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Jc(L,Qt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,ce),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ot),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(ce),L.deleteSync(Qt),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,I=null,V=0){let F=Math.pow(2,-V),z=Math.floor(v.image.width*F),ot=Math.floor(v.image.height*F),yt=I!==null?I.x:0,lt=I!==null?I.y:0;Dt.setTexture2D(v,0),rt.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,V,0,0,yt,lt,z,ot),rt.unbindTexture()},this.copyTextureToTexture=function(v,I,V=null,F=null,z=0,ot=0){let yt,lt,mt,Tt,It,Ht,St,kt,ce,Qt=v.isCompressedTexture?v.mipmaps[ot]:v.image;if(V!==null)yt=V.max.x-V.min.x,lt=V.max.y-V.min.y,mt=V.isBox3?V.max.z-V.min.z:1,Tt=V.min.x,It=V.min.y,Ht=V.isBox3?V.min.z:0;else{let qt=Math.pow(2,-z);yt=Math.floor(v.width*qt),lt=Math.floor(v.height*qt),v.isDataArrayTexture?mt=Qt.depth:v.isData3DTexture?mt=Math.floor(Qt.depth*qt):mt=1,Tt=0,It=0,Ht=0}F!==null?(St=F.x,kt=F.y,ce=F.z):(St=0,kt=0,ce=0);let Kt=nt.convert(I.format),Se=nt.convert(I.type),Mt;I.isData3DTexture?(Dt.setTexture3D(I,0),Mt=L.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(Dt.setTexture2DArray(I,0),Mt=L.TEXTURE_2D_ARRAY):(Dt.setTexture2D(I,0),Mt=L.TEXTURE_2D),rt.activeTexture(L.TEXTURE0),rt.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,I.flipY),rt.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),rt.pixelStorei(L.UNPACK_ALIGNMENT,I.unpackAlignment);let we=rt.getParameter(L.UNPACK_ROW_LENGTH),Yt=rt.getParameter(L.UNPACK_IMAGE_HEIGHT),Jn=rt.getParameter(L.UNPACK_SKIP_PIXELS),be=rt.getParameter(L.UNPACK_SKIP_ROWS),ks=rt.getParameter(L.UNPACK_SKIP_IMAGES);rt.pixelStorei(L.UNPACK_ROW_LENGTH,Qt.width),rt.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Qt.height),rt.pixelStorei(L.UNPACK_SKIP_PIXELS,Tt),rt.pixelStorei(L.UNPACK_SKIP_ROWS,It),rt.pixelStorei(L.UNPACK_SKIP_IMAGES,Ht);let Un=v.isDataArrayTexture||v.isData3DTexture,$n=I.isDataArrayTexture||I.isData3DTexture;if(v.isDepthTexture){let qt=wt.get(v),_e=wt.get(I),tn=wt.get(qt.__renderTarget),te=wt.get(_e.__renderTarget);rt.bindFramebuffer(L.READ_FRAMEBUFFER,tn.__webglFramebuffer),rt.bindFramebuffer(L.DRAW_FRAMEBUFFER,te.__webglFramebuffer);for(let pe=0;pe<mt;pe++)Un&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,wt.get(v).__webglTexture,z,Ht+pe),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,wt.get(I).__webglTexture,ot,ce+pe)),L.blitFramebuffer(Tt,It,Tt+yt,It+lt,St,kt,St+yt,kt+lt,L.DEPTH_BUFFER_BIT,L.NEAREST);rt.bindFramebuffer(L.READ_FRAMEBUFFER,null),rt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(z!==0||v.isRenderTargetTexture||wt.has(v)){let qt=wt.get(v),_e=wt.get(I);rt.bindFramebuffer(L.READ_FRAMEBUFFER,B),rt.bindFramebuffer(L.DRAW_FRAMEBUFFER,H);for(let tn=0;tn<mt;tn++)Un?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,qt.__webglTexture,z,Ht+tn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,qt.__webglTexture,z),$n?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,_e.__webglTexture,ot,ce+tn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,_e.__webglTexture,ot),z!==0?L.blitFramebuffer(Tt,It,Tt+yt,It+lt,St,kt,St+yt,kt+lt,L.COLOR_BUFFER_BIT,L.NEAREST):$n?L.copyTexSubImage3D(Mt,ot,St,kt,ce+tn,Tt,It,yt,lt):L.copyTexSubImage2D(Mt,ot,St,kt,Tt,It,yt,lt);rt.bindFramebuffer(L.READ_FRAMEBUFFER,null),rt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else $n?v.isDataTexture||v.isData3DTexture?L.texSubImage3D(Mt,ot,St,kt,ce,yt,lt,mt,Kt,Se,Qt.data):I.isCompressedArrayTexture?L.compressedTexSubImage3D(Mt,ot,St,kt,ce,Qt.width,Qt.height,mt,Kt,Qt.data):L.texSubImage3D(Mt,ot,St,kt,ce,yt,lt,mt,Kt,Se,Qt):v.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ot,St,kt,yt,lt,Kt,Se,Qt.data):v.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ot,St,kt,Qt.width,Qt.height,Kt,Qt.data):L.texSubImage2D(L.TEXTURE_2D,ot,St,kt,yt,lt,Kt,Se,Qt);rt.pixelStorei(L.UNPACK_ROW_LENGTH,we),rt.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Yt),rt.pixelStorei(L.UNPACK_SKIP_PIXELS,Jn),rt.pixelStorei(L.UNPACK_SKIP_ROWS,be),rt.pixelStorei(L.UNPACK_SKIP_IMAGES,ks),ot===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&L.generateMipmap(Mt),rt.unbindTexture()},this.initRenderTarget=function(v){wt.get(v).__webglFramebuffer===void 0&&Dt.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?Dt.setTextureCube(v,0):v.isData3DTexture?Dt.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?Dt.setTexture2DArray(v,0):Dt.setTexture2D(v,0),rt.unbindTexture()},this.resetState=function(){J=0,G=0,K=null,rt.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ze}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Wt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Wt._getUnpackColorSpace()}};return Yh(Vg);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

{
const $=i=>document.getElementById(i);
const cv=$('cv'),g=cv.getContext('2d'),mm=$('mm'),mg=mm.getContext('2d');
const TAU=Math.PI*2,clamp=(v,a,b)=>v<a?a:v>b?b:v;
let seed=11;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
const rint=(a,b)=>a+Math.floor(rnd()*(b-a+1));
const angDiff=(t,a)=>{let d=(t-a)%TAU;if(d>Math.PI)d-=TAU;if(d<-Math.PI)d+=TAU;return d};

/* ---------- text ---------- */
const TX={
en:{subtitle:'A camel racing adventure',ageTitle:'How old are you?',ageLbl:'My age',ageNote:'We use this to keep the game safe for you.',day:'Day',month:'Month',year:'Year',continue:'Continue',
ageErrFull:'Please choose your age.',ageErrBad:'That date does not exist. Please check it.',
blkTitle:'Almost ready!',blkBody:'Najm Al Sahra is for players aged 7 and up. Come back on your 7th birthday. Your camel will be waiting for you!',testReset:'Prototype testing only: start over',
race:'Race',raceSub:'Against the computer · 8 camels',explore:'Explore',exploreSub:'Ride and collect cards',shop:'Upgrades',shopSub:'Make your camel faster',online:'Online',team:'Team race',soon:'Coming soon',settings:'Settings',
proto:'Prototype: online play and recorded voices are not in this version yet. Progress is saved on this device.',teamSub:'4 against 4',teamHow:'Two teams of four camels. Every place earns team points: 10, 8, 6, 5, 4, 3, 2, 1. The team with more points wins, so help each other!',teamTip:'Tip: ride close behind a teammate and your Yalla! meter fills twice as fast.',teamPick:'Choose your team',tm0:'Team Falcon',tm1:'Team Oryx',teamSolo:'Play with the computer',teamSoloSub:'Computer camels fill both teams',teamNoNet:'Playing with friends is not available in this version of the game.',teamYou:'Your team won! Mabrook!',teamLose:'{t} won this time. Good race!',teamRes:'You finished {p}',thTeam:'Team points',bonusFmt:'+{n} for the team win',mate:'Teammate ahead: Yalla! fills faster',waitOthers:'Finished! Waiting for the others…',hurry:'First camel home! 30 seconds left',toRoom:'Back to the team room',
ptsFmt:'{n} points',cardsFmt:'{a}/{b} cards',back:'Back',yalla:'Yalla!',go:'Yalla!',greatStart:'Great start!',
posFmt:'{p} / {n}',lapFmt:'Lap {a} of {b}',you:'You',
up_speed:'Top speed',ud_speed:'Runs faster',up_start:'Quick start',ud_start:'Speeds up faster',up_stamina:'Stamina',ud_stamina:'Bigger Yalla! meter',up_recovery:'Recovery',ud_recovery:'Meter refills faster',
up_turning:'Turning',ud_turning:'Takes corners more sharply',up_sand:'Sand grip',ud_sand:'Less slowdown in deep sand',up_draft:'Draft bonus',ud_draft:'Extra push right behind other camels',up_yalla:'Yalla! boost',ud_yalla:'Stronger, longer boost',
lvlFmt:'Level {n} of 10',buyFmt:'Upgrade · {c}',maxed:'Maxed',
viewQ:'Choose your view',v2:'2D',v2s:'From above',v3:'3D',v3s:'Behind the camel',viewSw2:'2D view',viewSw3:'3D view',no3d:'3D does not work on this device. Playing in 2D.',look3d:'Move the mouse to look around · Esc frees the mouse',language:'Language',difficulty:'Difficulty',easy:'Easy',normal:'Normal',pro:'Pro',chat:'Chat',chatKid:'Age {a}: friendly phrases only. Typed messages from other players are hidden.',chatFree:'Age {a}: free chat is on.',
controls:'Controls',kb:'Keyboard',kbKeys:'W run · S slow down · A and D steer · Space Yalla! · E talk · V 2D or 3D · Esc pause · in 3D, click and move the mouse to look around',pad:'Controller',padKeys:'RT or A run · LT or B slow down · stick steers · X Yalla! · Y talk · Back 2D or 3D · right stick looks around in 3D · Start pause',touchName:'Touch',touchKeys:'Drag the round pad to ride · tap Yalla! to boost · in 3D, drag the picture to look around',
reset:'Reset progress',resetQ:'Delete all points, upgrades and cards?',resetYes:'Yes, delete',cancel:'Cancel',
resWin:'Najm Al Sahra! You won!',resFmt:'You finished {p}!',earnFmt:'+{n} upgrade points',thPlace:'Place',thCamel:'Camel',thPts:'Points',
sayTitle:'Say something',send:'Send',freePh:'Type a message',again:'Race again',menu:'Menu',paused:'Paused',resume:'Resume',quit:'Quit to menu',
factCard:'Fact card',collectFmt:'Collect card · +20',collected:'Card collected',close:'Close',raceNow:'Start a race',promptFmt:'{p} · press E',cardsHud:'Cards {a} of {b}',exploreHud:'Explore',
padOn:'Controller connected',setupTitle:'Race setup',lapsLbl:'Laps',l1:'1 lap',l2:'2 laps',l3:'3 laps',timeLbl:'Time of day',dayTime:'Daytime',sunset:'Sunset',startRace:'Start race',trackLbl:'Track',tr_oval:'Desert Oval',tr_wadi:'Wadi Bends',tr_fort:'Fort Hairpin',tr_dunes:'Dune Twister',td_oval:'Easy: two long straights and wide curves.',td_wadi:'Medium: snaking S-bends between the rocks.',td_fort:'Hard: a tight hairpin that loops around the fort.',td_dunes:'Hard: the longest track, with sharp twists through the dunes.',sharpTurn:'Sharp turn ahead!',lapPtsFmt:'1st place wins {n} points',lapBonus:'Bonus points for 3 laps!',dates:'Dates!',lead:'{n} is in the lead!',youLead:'You are in the lead!',finalLap:'Final lap!',posUp:'Up to {p}!',wins:'The win goes to {n}!',youWin:'You win! Mabrook!',wrong:'Wrong way!',kmh:'{n} km/h'},
ar:{subtitle:'مغامرة سباق الهجن',ageTitle:'كم عمرك؟',ageLbl:'عمري',ageNote:'نستخدم هذا لنجعل اللعبة آمنة لك.',day:'اليوم',month:'الشهر',year:'السنة',continue:'متابعة',
ageErrFull:'اختر عمرك.',ageErrBad:'هذا التاريخ غير صحيح، تأكد منه.',
blkTitle:'اقتربت كثيرًا!',blkBody:'لعبة نجم الصحراء للاعبين من عمر ٧ سنوات فما فوق. عُد في عيد ميلادك السابع، وسيكون جملك بانتظارك!',testReset:'للتجربة فقط: البدء من جديد',
race:'سباق',raceSub:'ضد الكمبيوتر – ٨ هجن',explore:'استكشاف',exploreSub:'تجوّل واجمع البطاقات',shop:'التطويرات',shopSub:'اجعل جملك أسرع',online:'عبر الإنترنت',team:'سباق الفرق',soon:'قريبًا',settings:'الإعدادات',
proto:'نموذج أولي: اللعب عبر الإنترنت والأصوات المسجّلة غير متوفرة في هذه النسخة بعد. يُحفظ تقدّمك على هذا الجهاز.',teamSub:'٤ ضد ٤',teamHow:'فريقان، في كل فريق أربعة هجن. كل مركز يعطي نقاطًا للفريق: ١٠، ٨، ٦، ٥، ٤، ٣، ٢، ١. يفوز الفريق صاحب النقاط الأكثر، فتعاونوا!',teamTip:'نصيحة: اركض خلف زميلك مباشرة ليمتلئ عدّاد «يلا!» بضعف السرعة.',teamPick:'اختر فريقك',tm0:'فريق الصقر',tm1:'فريق المها',teamSolo:'العب مع الكمبيوتر',teamSoloSub:'هجن الكمبيوتر تكمل الفريقين',teamNoNet:'اللعب مع الأصدقاء غير متوفر في هذه النسخة من اللعبة.',teamYou:'فاز فريقك! مبروك!',teamLose:'فاز {t} هذه المرة. سباق رائع!',teamRes:'أنهيت في المركز {p}',thTeam:'نقاط الفريق',bonusFmt:'+{n} لفوز الفريق',mate:'زميلك أمامك: يمتلئ عدّاد «يلا!» أسرع',waitOthers:'وصلت! ننتظر البقية…',hurry:'وصل أول جمل! بقيت ٣٠ ثانية',toRoom:'العودة إلى غرفة الفريق',
ptsFmt:'{n} نقطة',cardsFmt:'{a} من {b} بطاقات',back:'رجوع',yalla:'يلا!',go:'يلا!',greatStart:'انطلاقة رائعة!',
posFmt:'المركز {p} من {n}',lapFmt:'اللفة {a} من {b}',you:'أنت',
up_speed:'السرعة القصوى',ud_speed:'يركض أسرع',up_start:'انطلاقة سريعة',ud_start:'يتسارع بسرعة أكبر',up_stamina:'التحمّل',ud_stamina:'عدّاد «يلا!» أكبر',up_recovery:'استعادة الطاقة',ud_recovery:'يمتلئ العدّاد أسرع',
up_turning:'الانعطاف',ud_turning:'ينعطف في المنحنيات بسهولة',up_sand:'الثبات على الرمل',ud_sand:'يتباطأ أقل في الرمل العميق',up_draft:'الركض خلف المنافس',ud_draft:'دفعة إضافية خلف الهجن الأخرى',up_yalla:'دفعة «يلا!»',ud_yalla:'دفعة أقوى وأطول',
lvlFmt:'المستوى {n} من ١٠',buyFmt:'طوّر – {c}',maxed:'مكتمل',
viewQ:'اختر طريقة العرض',v2:'2D',v2s:'من الأعلى',v3:'3D',v3s:'من خلف الجمل',viewSw2:'عرض 2D',viewSw3:'عرض 3D',no3d:'العرض ثلاثي الأبعاد لا يعمل على هذا الجهاز. نلعب بعرض 2D.',look3d:'حرّك الفأرة لتنظر حولك – Esc لتحرير الفأرة',language:'اللغة',difficulty:'الصعوبة',easy:'سهل',normal:'عادي',pro:'محترف',chat:'الدردشة',chatKid:'العمر {a}: عبارات ودّية فقط. رسائل اللاعبين المكتوبة مخفية.',chatFree:'العمر {a}: الدردشة الحرة مفعّلة.',
controls:'التحكم',kb:'لوحة المفاتيح',kbKeys:'W للركض – S للإبطاء – A و D للتوجيه – المسافة لـ«يلا!» – E للتفاعل – V للتبديل بين 2D و3D – Esc للإيقاف – في 3D انقر وحرّك الفأرة لتنظر حولك',pad:'وحدة التحكم',padKeys:'RT أو A للركض – LT أو B للإبطاء – العصا للتوجيه – X لـ«يلا!» – Y للتفاعل – Back للتبديل بين 2D و3D – العصا اليمنى للنظر حولك في 3D – Start للإيقاف',touchName:'اللمس',touchKeys:'اسحب الدائرة للتحرك – اضغط «يلا!» للدفعة – في 3D اسحب الصورة لتنظر حولك',
reset:'مسح التقدّم',resetQ:'هل تريد حذف كل النقاط والتطويرات والبطاقات؟',resetYes:'نعم، احذف',cancel:'إلغاء',
resWin:'نجم الصحراء! لقد فزت!',resFmt:'أنهيت في المركز {p}!',earnFmt:'+{n} نقطة تطوير',thPlace:'المركز',thCamel:'الجمل',thPts:'النقاط',
sayTitle:'قل شيئًا',send:'إرسال',freePh:'اكتب رسالة',again:'سباق جديد',menu:'القائمة',paused:'إيقاف مؤقت',resume:'متابعة',quit:'العودة للقائمة',
factCard:'بطاقة معلومة',collectFmt:'اجمع البطاقة – +٢٠',collected:'تم جمع البطاقة',close:'إغلاق',raceNow:'ابدأ سباقًا',promptFmt:'{p} – اضغط E',cardsHud:'البطاقات {a} من {b}',exploreHud:'استكشاف',
padOn:'تم توصيل وحدة التحكم',setupTitle:'إعداد السباق',lapsLbl:'عدد اللفات',l1:'لفة واحدة',l2:'لفتان',l3:'٣ لفات',timeLbl:'وقت السباق',dayTime:'نهار',sunset:'غروب',startRace:'ابدأ السباق',trackLbl:'المضمار',tr_oval:'المضمار البيضاوي',tr_wadi:'منعطفات الوادي',tr_fort:'منعطف الحصن',tr_dunes:'دوّامة الكثبان',td_oval:'سهل: خطّان مستقيمان طويلان ومنحنيات واسعة.',td_wadi:'متوسط: منعطفات متعرجة بين الصخور.',td_fort:'صعب: منعطف حاد يلتف حول الحصن.',td_dunes:'صعب: أطول مضمار بمنعطفات حادة بين الكثبان.',sharpTurn:'منعطف حاد أمامك!',lapPtsFmt:'المركز الأول يربح {n} نقطة',lapBonus:'نقاط إضافية لسباق ٣ لفات!',dates:'تمر!',lead:'{n} في المقدمة!',youLead:'أنت في المقدمة!',finalLap:'اللفة الأخيرة!',posUp:'تقدّمت إلى المركز {p}!',wins:'الفوز لـ{n}!',youWin:'فزت! مبروك!',wrong:'الاتجاه خاطئ!',kmh:'{n} كم/س'}};
const ORD={en:['1st','2nd','3rd','4th','5th','6th','7th','8th'],ar:['الأول','الثاني','الثالث','الرابع','الخامس','السادس','السابع','الثامن']};
const MONTHS={en:['January','February','March','April','May','June','July','August','September','October','November','December'],ar:['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر']};
const NAMES={en:['Barq','Reeh','Sahm','Najma','Ghazal','Shaheen','Sarab','Shams'],ar:['برق','ريح','سهم','نجمة','غزال','شاهين','سراب','شمس']};
const PHRASES={en:['Yalla!','Mabrook!','Good race!','Again?'],ar:['يلا!','مبروك!','سباق رائع!','مرة ثانية؟']};
const RACEFACTS={en:['Racing camels are called hajeen in Arabic.','A racing camel can run at about 40 km/h for a long time, and even faster in a short sprint.','In real races, small robot jockeys ride the camels. Owners steer them by remote control while driving beside the track, just like the white cars in this race.','Camel racing was added to UNESCO\u2019s cultural heritage list in 2020, nominated by Oman and the UAE together.','When the star Suhail rises in late August, people in the Gulf know the hottest days of summer are ending.','Everyone says \u201cMabrook!\u201d to the winner. It means \u201cCongratulations!\u201d'],
ar:['تُسمّى جمال السباق «الهجن».','يستطيع جمل السباق الركض بسرعة نحو ٤٠ كم في الساعة لمسافة طويلة، وأسرع من ذلك في الانطلاقات القصيرة.','في السباقات الحقيقية يركب الهجنَ راكبون آليون صغار، ويتحكم بهم المُلّاك عن بُعد وهم يقودون سياراتهم بجانب المضمار، مثل السيارات البيضاء في هذا السباق.','سُجّل سباق الهجن في قائمة اليونسكو للتراث الثقافي عام ٢٠٢٠ بترشيح مشترك من عُمان والإمارات.','عندما يطلع نجم سهيل في أواخر أغسطس، يعرف أهل الخليج أن أشد أيام الصيف حرارة بدأت تنتهي.','يقول الجميع «مبروك!» للفائز.']};
const PLACES=[{id:'track',x:2700,y:2050,r:210},{id:'oasis',x:1300,y:1060,r:230},{id:'falaj',x:1560,y:640,r:170},{id:'fort',x:2200,y:700,r:250},{id:'souq',x:2300,y:1420,r:220},{id:'majlis',x:1700,y:1650,r:190},{id:'falcon',x:900,y:1650,r:170},{id:'farm',x:650,y:720,r:240},{id:'dunes',x:600,y:2030,r:230},{id:'dhow',x:3540,y:900,r:220},{id:'turtles',x:3540,y:2400,r:230},{id:'frank',x:330,y:1260,r:220},{id:'camp',x:1520,y:2620,r:240},{id:'roses',x:830,y:400,r:200},{id:'pottery',x:1850,y:1200,r:170},{id:'wadi',x:2860,y:690,r:190},{id:'silver',x:3150,y:1500,r:180}];
const PT={en:{
track:['Racetrack','Camel racing was added to UNESCO\u2019s cultural heritage list in 2020, nominated by Oman and the UAE together. Today small robot jockeys ride the racing camels.'],
oasis:['Oasis','In an oasis, water from under the ground lets date palms grow in the middle of the desert. Dates are a favourite food in Oman, and camels love them too.'],
falaj:['Falaj','A falaj is a channel that carries water to villages and farms. Some in Oman are more than 1,000 years old, and five of them are UNESCO World Heritage sites.'],
fort:['Fort','Oman has hundreds of forts and castles. Bahla Fort was the first place in Oman added to UNESCO\u2019s World Heritage list, in 1987.'],
souq:['Souq','A souq is a traditional market. In Omani souqs you can find frankincense, silver, spices and sweet Omani halwa.'],
majlis:['Majlis','A majlis is where family and guests sit together to talk. Guests are welcomed with Omani coffee, called kahwa, and dates.'],
falcon:['Falcons','Falcons have amazing eyesight. People in Arabia have trained falcons for thousands of years, and falconry is on UNESCO\u2019s cultural heritage list.'],
farm:['Camel farm','Racing camels train every morning. A camel\u2019s hump stores fat, not water. The fat gives it energy when food is hard to find.'],
dunes:['Dunes','Camels are made for the desert: wide feet that do not sink in sand, two rows of eyelashes, and nostrils they can close in a sandstorm.'],
dhow:['Dhow harbour','Omani sailors built wooden ships called dhows and sailed them as far as East Africa, India and China. The town of Sur is famous for building them.'],
turtles:['Turtle beach','Green turtles come to the beaches of Ras al Jinz in Oman to lay their eggs in the sand. When the babies hatch, they race to the sea.'],
frank:['Frankincense trees','Frankincense is a sweet-smelling resin from trees that grow in Dhofar, in southern Oman. The Land of Frankincense is a UNESCO World Heritage site.'],
camp:['Bedouin camp','The Bedouin are desert people who have travelled with their camels for hundreds of years. In the Sharqiya Sands, families still welcome visitors to their camps.'],
roses:['Rose terraces','On Jebel Akhdar, the Green Mountain, farmers grow roses on terraces cut into the mountainside. The petals are made into rose water.'],
pottery:['Pottery workshop','Bahla is famous for its pottery. Potters shape clay on a spinning wheel to make jars that keep water cool.'],
wadi:['Wadi','A wadi is a valley that is dry most of the year. After rain, water rushes through it, and some wadis have green pools all year round.'],
silver:['Silversmith','The khanjar is a curved silver dagger that Omani men wear on special occasions. It appears on Oman\u2019s flag and national emblem.']},
ar:{
track:['ميدان السباق','سُجّل سباق الهجن في قائمة اليونسكو للتراث الثقافي عام ٢٠٢٠ بترشيح مشترك من عُمان والإمارات. واليوم يركب هجن السباق راكبون آليون صغار.'],
oasis:['الواحة','في الواحة يسمح الماء الموجود تحت الأرض بنمو النخيل وسط الصحراء. التمر من أحب الأطعمة في عُمان، والجمال تحبه أيضًا.'],
falaj:['الفلج','الفلج قناة تنقل الماء إلى القرى والمزارع. بعض الأفلاج في عُمان عمرها أكثر من ١٠٠٠ سنة، وخمسة منها مسجلة في قائمة اليونسكو للتراث العالمي.'],
fort:['الحصن','في عُمان مئات الحصون والقلاع. كان حصن بهلاء أول موقع عُماني يُسجَّل في قائمة اليونسكو للتراث العالمي عام ١٩٨٧.'],
souq:['السوق','السوق مكان تقليدي للبيع والشراء. في أسواق عُمان تجد اللبان والفضة والبهارات والحلوى العُمانية.'],
majlis:['المجلس','المجلس مكان يجلس فيه الأهل والضيوف للحديث. يُستقبَل الضيوف بالقهوة العُمانية والتمر.'],
falcon:['الصقور','للصقر بصر حاد جدًا. درّب الناس في الجزيرة العربية الصقور منذ آلاف السنين، والصقارة مسجلة في قائمة اليونسكو للتراث الثقافي.'],
farm:['عزبة الهجن','تتدرّب هجن السباق كل صباح. سنام الجمل يخزّن الدهون وليس الماء، وتمنحه هذه الدهون الطاقة عندما يصعب العثور على الطعام.'],
dunes:['الكثبان','الجمل مخلوق للصحراء: أقدام عريضة لا تغوص في الرمل، وصفّان من الرموش، وأنف يستطيع إغلاقه في العواصف الرملية.'],
dhow:['ميناء السفن','بنى البحّارة العُمانيون سفنًا خشبية، وأبحروا بها إلى شرق أفريقيا والهند والصين. ومدينة صور مشهورة بصناعة هذه السفن.'],
turtles:['شاطئ السلاحف','تأتي السلاحف الخضراء إلى شواطئ رأس الجنز في عُمان لتضع بيضها في الرمل، وعندما تفقس الصغار تسابق نحو البحر.'],
frank:['أشجار اللبان','اللبان مادة عطرية تُستخرج من أشجار تنمو في ظفار جنوب عُمان. و«أرض اللبان» مسجلة في قائمة اليونسكو للتراث العالمي.'],
camp:['مخيم البدو','البدو أهل الصحراء، تنقّلوا مع جمالهم منذ مئات السنين. وفي رمال الشرقية ما زالت العائلات ترحّب بالزوار في مخيماتها.'],
roses:['مدرجات الورد','في الجبل الأخضر يزرع المزارعون الورد في مدرجات منحوتة في الجبل، ويصنعون من بتلاته ماء الورد.'],
pottery:['ورشة الفخار','تشتهر بهلاء بصناعة الفخار. يشكّل الفخّاري الطين على عجلة دوّارة ليصنع جِرارًا تحفظ الماء باردًا.'],
wadi:['الوادي','الوادي مجرى يكون جافًا معظم أيام السنة، وبعد المطر يندفع فيه الماء. وفي بعض الأودية برك خضراء طوال العام.'],
silver:['صائغ الفضة','الخنجر العُماني خنجر فضي منحني يلبسه الرجال في المناسبات. ويظهر على علم عُمان وشعارها الوطني.']}};
const UPS=['speed','start','stamina','recovery','turning','sand','draft','yalla'];
const POINTS=[100,75,50,25,10,10,10,10],POINTS3=[150,110,75,40,15,15,15,15];
const ptsFor=i=>(LAPS===3?POINTS3:POINTS)[i];
const COLORS=['#d4202c','#0e7f86','#f2a516','#6a3fb5','#1f8a3b','#e5508a','#2b5fd9','#ff7a1a','#7a4a2a'];
const DIFF={easy:.86,normal:.97,pro:1.05};
const upCost=lv=>40+30*lv;
/* Team race: two teams of four. The place points add up to 39, so two teams can never draw. */
const TEAMPTS=[10,8,6,5,4,3,2,1],TEAMBONUS=50,TEAMGRID=[0,1,0,1,1,0,1,0],TEAMC=['#d4202c','#0e7f86'],TEAMMARK=['\u2605','\u25C6'];
const TCOL=[['#d4202c','#ff7a1a','#e5508a','#f2a516'],['#0e7f86','#2b5fd9','#6a3fb5','#1f8a3b']];

/* ---------- save ---------- */
const DEF={lang:null,dob:null,ageSet:null,points:0,up:{},cards:[],diff:'normal',laps:2,sunset:false,track:'oval',view:'2d',team:0,rev:0};
let S;
/* Progress: IU Arena storage when the game runs on Arena (key progress.v1),
   otherwise the original browser save (localStorage key najm-v1), then memory. */
const iu=globalThis.IUArena,memory=new Map(),KEY=iu?'progress.v1':'najm-v1';
function rawRead(k){if(iu)return iu.storage.getItem(k);try{const v=localStorage.getItem(k);if(v!=null)return v}catch(e){}return memory.get(k)}
let saveWait=[],lastRev=null;
if(iu&&typeof iu.on==='function')iu.on('saved',e=>{lastRev=e&&e.rev;const w=saveWait;saveWait=[];w.forEach(f=>f('saved:'+lastRev))});
const isInt=(v,a,b)=>Number.isInteger(v)&&v>=a&&v<=b;
function fresh(){const c=Object.assign({},DEF,{up:{},cards:[]});UPS.forEach(k=>c.up[k]=0);return c}
function sanitize(o){const c=fresh();if(!o||typeof o!=='object'||Array.isArray(o))return c;
  if(o.v!==undefined&&o.v!==1)return c;
  if(o.lang==='en'||o.lang==='ar')c.lang=o.lang;
  if(o.ageSet&&isInt(o.ageSet.a,1,99)&&typeof o.ageSet.t==='number'&&o.ageSet.t>0&&o.ageSet.t<=Date.now()+864e5)c.ageSet={a:o.ageSet.a,t:o.ageSet.t};
  if(o.dob&&isInt(o.dob.d,1,31)&&isInt(o.dob.m,1,12)&&isInt(o.dob.y,1900,new Date().getFullYear()))c.dob={d:o.dob.d,m:o.dob.m,y:o.dob.y};
  if(isInt(o.points,0,1e7))c.points=o.points;
  if(o.up&&typeof o.up==='object')UPS.forEach(k=>{if(isInt(o.up[k],0,10))c.up[k]=o.up[k]});
  if(Array.isArray(o.cards))c.cards=[...new Set(o.cards.filter(id=>typeof id==='string'&&PLACES.some(p=>p.id===id)))];
  if(['easy','normal','pro'].includes(o.diff))c.diff=o.diff;
  if(isInt(o.laps,1,3))c.laps=o.laps;
  c.sunset=o.sunset===true;if(TRACK_IDS.includes(o.track))c.track=o.track;if(o.view==='3d')c.view='3d';if(isInt(o.team,0,1))c.team=o.team;if(isInt(o.rev,0,1e9))c.rev=o.rev;return c}
async function load(d){let o=null;
  if(d&&d.save)o=d.save;
  else{try{const r=await rawRead(KEY);o=typeof r==='string'?JSON.parse(r):null}catch(e){o=null}}
  S=sanitize(o);base=copyState(S)}
/* Another window or device may have saved newer progress since this one loaded ("stale tab").
   Instead of overwriting it, keep its progress and add only what changed here since then. */
let base=null;const copyState=o=>JSON.parse(JSON.stringify(o));
function readStored(){try{const r=rawRead(KEY);if(typeof r!=='string')return null;return sanitize(JSON.parse(r))}catch(e){return null}}
function merged(st){const m=copyState(st),b=base||fresh();
  for(const k of['lang','ageSet','dob','diff','laps','sunset','track','view','team'])if(JSON.stringify(S[k])!==JSON.stringify(b[k]))m[k]=copyState(S[k]);
  const added=S.cards.filter(c=>!b.cards.includes(c)),removed=b.cards.filter(c=>!S.cards.includes(c));
  const twice=added.filter(c=>st.cards.includes(c)).length; // a card collected in both windows pays only once
  m.cards=[...new Set([...st.cards,...added])].filter(c=>!removed.includes(c));
  m.points=clamp(st.points+(S.points-b.points)-20*twice,0,1e7);
  UPS.forEach(k=>m.up[k]=clamp(st.up[k]+(S.up[k]-b.up[k]),0,10));return m}
function save(){const st=readStored();
  if(st&&base&&st.rev>base.rev){const m=merged(st);for(const k of Object.keys(S))delete S[k];Object.assign(S,m)}
  S.rev=Math.max(S.rev,st?st.rev:0,base?base.rev:0)+1;base=copyState(S);
  const data=JSON.stringify(Object.assign({v:1},S));
  if(iu)return new Promise(res=>{saveWait.push(res);try{Promise.resolve(iu.storage.setItem(KEY,data)).catch(()=>res('error'))}catch(e){res('error')}setTimeout(()=>res('pending'),5000)});
  try{localStorage.setItem(KEY,data);return Promise.resolve('local')}catch(e){memory.set(KEY,data);return Promise.resolve('memory')}}
const L_=()=>S.lang||'en';
const num=n=>L_()==='ar'?Number(n).toLocaleString('ar-OM'):String(n);
function t(k,v){let s=(TX[L_()][k]??TX.en[k]??k);if(v)for(const x in v)s=s.replace('{'+x+'}',v[x]);return s}
function age(){if(S.ageSet)return S.ageSet.a+Math.floor((Date.now()-S.ageSet.t)/(365.25*864e5));if(!S.dob)return 0;const n=new Date();let a=n.getFullYear()-S.dob.y;const m=n.getMonth()+1;if(m<S.dob.m||(m===S.dob.m&&n.getDate()<S.dob.d))a--;return a}

/* ---------- track geometry ---------- */
const L=1400,R=430,W=230;let LAPS=2,P=1,S0=0,T=null,DATES=[],SAND=[];
// The classic oval (straights joined by half circles), used to sample the oval track.
function ovalPt(s){let x,y;
  if(s<L){x=s-L/2;y=R}
  else if(s<L+Math.PI*R){const th=Math.PI/2-(s-L)/R;x=L/2+Math.cos(th)*R;y=Math.sin(th)*R}
  else if(s<2*L+Math.PI*R){x=L/2-(s-L-Math.PI*R);y=-R}
  else{const th=-Math.PI/2-(s-2*L-Math.PI*R)/R;x=-L/2+Math.cos(th)*R;y=Math.sin(th)*R}
  return[x,y]}
// Track shapes: control points of a smooth closed curve, all run the same way round.
const TRACKS={
  oval:{theme:'oval'},
  wadi:{theme:'wadi',start:1,pts:[[-1400,500],[-900,680],[-400,460],[100,680],[600,460],[1100,680],[1550,420],[1700,-80],[1350,-480],[850,-300],[350,-560],[-150,-340],[-650,-580],[-1150,-380],[-1650,-80]]},
  fort:{theme:'fort',start:1,fort:[-900,10],pts:[[-1300,620],[0,660],[900,620],[1450,380],[1550,-120],[1250,-580],[750,-700],[400,-520],[330,-150],[60,40],[-220,-150],[-300,-520],[-650,-700],[-1100,-640],[-1550,-300],[-1700,220]]},
  dunes:{theme:'dunes',start:1,pts:[[-1500,350],[-800,720],[0,520],[700,820],[1450,600],[1800,100],[1500,-350],[1050,-230],[560,-330],[300,-660],[380,-1000],[60,-1240],[-500,-1050],[-1100,-1180],[-1700,-720]]}};
const TRACK_IDS=Object.keys(TRACKS);
const crPt=(p0,p1,p2,p3,t)=>{const t2=t*t,t3=t2*t;return[0,1].map(k=>.5*((2*p1[k])+(-p0[k]+p2[k])*t+(2*p0[k]-5*p1[k]+4*p2[k]-p3[k])*t2+(-p0[k]+3*p1[k]-3*p2[k]+p3[k])*t3))};
const trkCache={};
function buildTrack(id){if(trkCache[id])return trkCache[id];
  const d=TRACKS[id]||TRACKS.oval,dense=[];
  if(!d.pts){for(let s=0;s<2*L+2*Math.PI*R;s+=4)dense.push(ovalPt(s))}
  else{const p=d.pts,m=p.length;for(let i=0;i<m;i++)for(let k=0;k<40;k++)dense.push(crPt(p[(i-1+m)%m],p[i],p[(i+1)%m],p[(i+2)%m],k/40))}
  const cum=[0];for(let i=1;i<=dense.length;i++){const a=dense[i-1],b=dense[i%dense.length];cum.push(cum[i-1]+Math.hypot(b[0]-a[0],b[1]-a[1]))}
  const len=cum[dense.length],n=Math.round(len/12),ds=len/n,xs=[],ys=[];let j=0;
  for(let k=0;k<n;k++){const s=k*ds;while(cum[j+1]<s)j++;const u=(s-cum[j])/((cum[j+1]-cum[j])||1),a=dense[j],b=dense[(j+1)%dense.length];xs.push(a[0]+(b[0]-a[0])*u);ys.push(a[1]+(b[1]-a[1])*u)}
  const as=xs.map((_,i)=>Math.atan2(ys[(i+1)%n]-ys[(i-1+n)%n],xs[(i+1)%n]-xs[(i-1+n)%n]));
  const mk=o=>{const p=new Path2D();for(let i=0;i<n;i++){const x=xs[i]-Math.sin(as[i])*o,y=ys[i]+Math.cos(as[i])*o;i?p.lineTo(x,y):p.moveTo(x,y)}p.closePath();return p};
  const t={id,theme:d.theme,fort:d.fort,n,ds,xs,ys,as,P:len,S0:d.pts?cum[d.start*40]:L/2,
    x0:Math.min(...xs),x1:Math.max(...xs),y0:Math.min(...ys),y1:Math.max(...ys),
    paths:{c:mk(0),road:mk(W/2+72),rO:mk(W/2+3),rI:mk(-W/2-3),inner:mk(-W/2-10),gro:[-90,-60,-30,30,60,90].map(mk)},corners:[],deco:[]};
  // warning boards on the outside of sharp corners
  for(let i=0;i<n;i+=7){const turn=angDiff(as[(i+16)%n],as[i]);if(Math.abs(turn)>.8){const o=(turn<0?1:-1)*(W/2+20);t.corners.push({x:xs[i]-Math.sin(as[i])*o,y:ys[i]+Math.cos(as[i])*o,a:as[i],dir:Math.sign(turn)})}}
  trkCache[id]=t;
  // scenery away from the track (seeded, so it is the same every time)
  const sv=seed;seed=97+id.length*13;const nearD=(x,y)=>{let b=1e18;for(let i=0;i<n;i+=2){const dx=x-xs[i],dy=y-ys[i],q=dx*dx+dy*dy;if(q<b)b=q}return Math.sqrt(b)};
  const g0=ptAt(t.S0,W/2+190,t);
  const want={oval:[['palm',0]],wadi:[['rock',34],['palm',10]],fort:[['palm',22],['rock',8]],dunes:[['dune',22],['palm',8]]}[d.theme];
  for(const[k,cnt]of want)for(let tries=0,got=0;got<cnt&&tries<cnt*30;tries++){const x=t.x0-500+rnd()*(t.x1-t.x0+1000),y=t.y0-500+rnd()*(t.y1-t.y0+1000);
    if(nearD(x,y)<W/2+(k==='dune'?230:170)||Math.hypot(x-g0.x,y-g0.y)<650||(d.fort&&Math.hypot(x-d.fort[0],y-d.fort[1])<280))continue;t.deco.push({k,x,y,s:.7+rnd()*.5,r:rnd()*6});got++}
  seed=sv;return t}
function setTrack(id){T=buildTrack(TRACKS[id]?id:'oval');P=T.P;S0=T.S0;
  SAND=[.14,.39,.63,.87].map((f,i)=>{const p=ptAt(S0+f*P,[-40,45,-35,40][i]);return{rx:125,ry:58,x:p.x,y:p.y,a:p.a}});
  DATES=[.08,.17,.3,.4,.53,.63,.78,.9].map((f,i)=>{const p=ptAt(S0+f*P,[-55,0,55][i%3]);return{x:p.x,y:p.y,on:true,t:0}})}
// nearest point on the track: s along the track and the sideways offset (positive = outer side)
function near(x,y,h,t=T){const n=t.n,X=t.xs,Y=t.ys;let bi=0,bd=1e18;
  if(h!=null&&h>=0)for(let k=-50;k<=50;k++){const i=(h+k+n)%n,dx=x-X[i],dy=y-Y[i],q=dx*dx+dy*dy;if(q<bd){bd=q;bi=i}}
  if(h==null||h<0||bd>62500)for(let i=0;i<n;i++){const dx=x-X[i],dy=y-Y[i],q=dx*dx+dy*dy;if(q<bd){bd=q;bi=i}}
  const a=t.as[bi],ca=Math.cos(a),sa=Math.sin(a),dx=x-X[bi],dy=y-Y[bi];
  return{i:bi,s:(((bi*t.ds+dx*ca+dy*sa)%t.P)+t.P)%t.P,off:-dx*sa+dy*ca}}
function sOfC(c){const r=near(c.x,c.y,c.ti);c.ti=r.i;return r.s}
function ptAt(s,off=0,t=T){s=((s%t.P)+t.P)%t.P;const f=s/t.ds,i=Math.floor(f)%t.n,j=(i+1)%t.n,u=f-Math.floor(f);
  const a=t.as[i]+angDiff(t.as[j],t.as[i])*u,x=t.xs[i]+(t.xs[j]-t.xs[i])*u,y=t.ys[i]+(t.ys[j]-t.ys[i])*u;
  return{x:x-Math.sin(a)*off,y:y+Math.cos(a)*off,a}}
function inSand(c){for(const o of SAND){const dx=c.x-o.x,dy=c.y-o.y,ca=Math.cos(o.a),sa=Math.sin(o.a),lx=dx*ca+dy*sa,ly=-dx*sa+dy*ca;if((lx/o.rx)**2+(ly/o.ry)**2<1)return true}return false}
const turnAhead=(s,a0,a1)=>Math.abs(angDiff(ptAt(s+a1).a,ptAt(s+a0).a));

/* ---------- scenery (seeded) ---------- */
seed=5;
const RIP=[];for(let i=0;i<520;i++)RIP.push({x:rnd()*5600-2800,y:rnd()*3600-1900,l:40+rnd()*80});
const EW=4000,EH=3000,SEA=3700;
const ERIP=[];for(let i=0;i<380;i++)ERIP.push({x:rnd()*EW,y:300+rnd()*(EH-300),l:40+rnd()*80});
const TPALMS=[[-500,0,1],[-380,-90,.8],[-300,60,.9],[420,-40,1],[520,70,.85],[300,90,.7],[-1150,620,1],[1150,640,1],[-1500,-200,.9],[1500,-150,.95],[0,-820,1],[-260,-860,.8],[260,-860,.85]];
const CROWD=[];for(let i=0;i<180;i++)CROWD.push({x:-480+rnd()*960,y:20+rnd()*60,c:['#fff','#fff','#fff','#d4202c','#1f8a3b','#2b2b2b','#f2a516'][rint(0,6)]});
const MOUNT=[];for(let x=-100;x<=EW+100;x+=140)MOUNT.push([x,170+rnd()*110]);
const WADI=[[2950,300],[2820,560],[2900,820],[2700,1080],[2780,1320],[2600,1560]];
const FALAJ=[[1700,300],[1650,480],[1560,640],[1480,820],[1380,960]];
const EPALMS=[];for(let i=0;i<12;i++){const a=i/12*TAU;EPALMS.push([1300+Math.cos(a)*190,1060+Math.sin(a)*130,.8+rnd()*.35])}
for(let r=0;r<3;r++)for(let c=0;c<4;c++)EPALMS.push([900+c*80,960+r*90,.75]);
EPALMS.push([2500,1900,1],[2900,1900,.9],[400,1500,.9],[1100,1400,.8],[2000,1100,.85],[1900,2100,1]);
const DUNES=[];for(let i=0;i<9;i++)DUNES.push([250+rnd()*800,1820+rnd()*500,70+rnd()*80,rnd()*.6-.3]);
const OBST=[{x:1300,y:1060,r:125},{x:1700,y:1640,r:95},{x:900,y:1650,r:30},{x:1420,y:2560,r:70},{x:1620,y:2640,r:60},{x:1905,y:1165,r:32},
  // solid buildings (the same in 2D and 3D): fort towers, walls, stalls, workshop, farm fence, gate posts
  {x:2050,y:550,r:50},{x:2350,y:550,r:50},{x:2050,y:850,r:50},{x:2350,y:850,r:50},{x:2620,y:1990,r:12},{x:2780,y:1990,r:12}];
const WALLS=[[2050,550,300,300],[2145,1305,340,275],[1760,1150,180,110],[3080,1440,140,96],[476,586,348,8],[476,586,8,268],[816,586,8,268]];
const RED=[];for(let i=0;i<14;i++)RED.push([1000+rnd()*1300,2480+rnd()*480,70+rnd()*90,rnd()*.6-.3]);
const FRANK=[[230,1180,1],[380,1150,.8],[300,1320,.9],[450,1290,1.1],[180,1350,.85],[420,1420,.9]];
// tree trunks are solid too, but only push the camel aside
for(const[x,y]of EPALMS)OBST.push({x,y,r:9,soft:true});for(const[x,y]of FRANK)OBST.push({x,y,r:12,soft:true});
const BABY=[0,1,2,3,4].map(i=>({y:2330+i*35,o:i*.21}));

/* ---------- camels ---------- */
function stats(lv){return{top:300*(1+.035*lv.speed),acc:150*(1+.1*lv.start),turn:2.3*(1+.06*lv.turning),smax:100+12*lv.stamina,regen:9*(1+.12*lv.recovery),bm:1.3+.02*lv.yalla,bd:1.2+.1*lv.yalla,sand:Math.min(.9,.58+.03*lv.sand),draft:.05+.012*lv.draft}}
function makeCamel(o){const c=Object.assign({x:0,y:0,a:0,v:0,prog:0,lastS:0,boostT:0,ph:Math.random()*6,amp:0,bub:null,wallCd:0,fin:null,mult:1,lane:0},o);c.st=stats(c.lv);c.stam=c.st.smax;return c}
const cname=c=>c.isP?t('you'):c.name||NAMES[L_()][c.nameI];
// name label: text and colour (team races show the team's mark and colour)
const tag=c=>c.team!=null?[TEAMMARK[c.team]+' '+cname(c),TEAMC[c.team]]:[cname(c),c.isP?'#d4202c':'rgba(58,20,16,.75)'];
const teamScore=ord=>{const r=[0,0];ord.forEach((c,i)=>r[c.team]+=TEAMPTS[i]);return r};

let mode='attract',camels=[],player=null,race={},cars=[],farm=[],cam={x:0,y:0},paused=false,cur='';
/* Hooks for the optional online module of the website version. Unused when it is not loaded.
   A camel with c.remote set is moved by another player's game: c.net holds its last position (see team.js). */
const net={others:[],onFrame:null,onMenu:null,onLang:null,again:null,say:null};
/* The optional 3D view (view3d.js) registers itself here. It only draws: rules, input and saves stay in this file. */
const gfx={v3:null,register(v3){gfx.v3=v3;bootP.then(()=>{if(S.view==='3d')failed3d=!v3.start();applyView()})}};let failed3d=false;
const in3d=()=>S.view==='3d'&&!!gfx.v3&&!failed3d;
function setView(v){S.view=v;failed3d=false;if(v==='3d'&&!(gfx.v3&&gfx.v3.start())){failed3d=true;S.view='2d';toast(t('no3d'))}save();applyView()}
function toggleView(){setView(S.view==='3d'?'2d':'3d')}
function applyView(){const on=in3d();$('cv3').hidden=!on;if(!on&&gfx.v3)gfx.v3.stop();document.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',(b.dataset.view==='3d')===on));
  const b=$('bView');b.innerHTML=`<svg viewBox="0 0 96 60" aria-hidden="true"><use href="#ico${on?'2d':'3d'}"/></svg><span>${t(on?'viewSw2':'viewSw3')}</span>`}
const COST=40;

let teamRace=false;
const sunNow=()=>race.net?race.sun:S.sunset;
// tm: a team race; tm.net: an online one, where the room decides the grid and every camel is equally strong
function setupRace(attract,tm){
  setTrack(tm&&tm.net?tm.track:S.track);camels=[];player=null;seed=(Date.now()%99991)+1;
  const avg=UPS.reduce((s,k)=>s+S.up[k],0)/UPS.length;
  const grid=tm?tm.grid||TEAMGRID.map(team=>({team})):null,used=[0,0],pSlot=attract?-1:tm?(tm.net?tm.me:S.team?4:5):5;let ni=0;
  for(let i=0;i<8;i++){const row=i>>2,lane=[-78,-26,26,78][i&3];const p=ptAt(S0-70-row*80,lane);let c;
    const gd=grid&&grid[i],even=()=>Object.fromEntries(UPS.map(k=>[k,4]));
    if(tm&&tm.net){const isP=i===pSlot;c=makeCamel({isP,lv:even(),nameI:gd.nameI,slot:gd.slot,rider:gd.slot>=0?'human':'robot',skill:.97+rnd()*.06,lane:(rnd()-.5)*120});if(isP)player=c}
    else if(i===pSlot){c=makeCamel({isP:true,lv:{...S.up},color:COLORS[0],rider:'human'});player=c}
    else{const base=attract?rint(0,5):clamp(Math.round(avg)+rint(-1,1),0,10);const lv={};UPS.forEach(k=>lv[k]=clamp(base+rint(-1,1),0,10));
      c=makeCamel({lv,color:COLORS[ni+1],nameI:ni,rider:'robot',skill:.97+rnd()*.06,lane:(rnd()-.5)*120});ni++}
    if(gd){c.team=gd.team;c.color=TCOL[gd.team][used[gd.team]++]}
    c.x=p.x;c.y=p.y;c.a=p.a;c.ti=-1;c.lastS=sOfC(c);c.prog=((c.lastS-S0+P/2)%P+P)%P-P/2;camels.push(c)}
  cars=[0,1,2].map(k=>({s:S0-260-k*90,k}));
  race={state:attract?'run':'cd',t:0,cd:3.6,fin:0,shown:false,early:-9,lastCd:'',leader:null,lastLead:-9,pp:null,lastUp:0,fl:false,won:false,ww:0,lastWW:-9,team:!!tm,net:tm&&tm.net||null,sun:!!(tm&&tm.sun),hold:false,order:null};DATES.forEach(d=>{d.on=true;d.t=0});parts=[];
}
function setupExplore(){
  camels=[];player=makeCamel({isP:true,lv:{...S.up},color:COLORS[0],rider:'human',explore:true});player.x=1500;player.y=1330;player.a=-Math.PI/2;camels.push(player);
  farm=[[590,680,.4,2],[720,770,2.6,4],[560,800,-1.2,6],[1500,2720,-.3,8],[1700,2540,2.2,3]].map(([x,y,a,ci])=>makeCamel({x,y,a,color:COLORS[ci],rider:null,lv:S.up}));
}

/* ---------- input ---------- */
const keys=new Set();let edge={boost:0,act:0};const joy={x:0,y:0,m:0,id:null};
const gpPrev={};let gpIdx=null,earlyPress=false;
addEventListener('keydown',e=>{
  if(e.target.tagName==='INPUT')return;
  if(e.repeat&&!['KeyW','KeyA','KeyS','KeyD'].includes(e.code))return;
  keys.add(e.code);
  const playing=(mode==='race'||mode==='explore')&&!cur;
  if(playing&&['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code))e.preventDefault();
  if(e.code==='Space')edge.boost=1;
  if(e.code==='KeyE'||e.code==='Enter'&&playing)edge.act=1;
  if(e.code==='KeyV'&&playing)toggleView();
  if(e.code==='Escape'||e.code==='KeyP'){if(playing)pauseGame();else if(cur==='pause')resumeGame();else backBtn()}
});
addEventListener('keyup',e=>keys.delete(e.code));
addEventListener('blur',()=>keys.clear());
const pad=$('pad'),knob=$('knob');
function padMove(e){const r=pad.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;let dx=e.clientX-cx,dy=e.clientY-cy;const m=Math.hypot(dx,dy),mx=r.width/2;if(m>mx){dx*=mx/m;dy*=mx/m}
  joy.x=dx/mx;joy.y=dy/mx;joy.m=Math.min(1,m/mx);knob.style.transform=`translate(${dx}px,${dy}px)`}
pad.addEventListener('pointerdown',e=>{joy.id=e.pointerId;pad.setPointerCapture(e.pointerId);padMove(e)});
pad.addEventListener('pointermove',e=>{if(e.pointerId===joy.id)padMove(e)});
const padEnd=e=>{if(e.pointerId===joy.id){joy.id=null;joy.m=0;knob.style.transform=''}};
pad.addEventListener('pointerup',padEnd);pad.addEventListener('pointercancel',padEnd);
$('tBoost').addEventListener('pointerdown',e=>{e.preventDefault();edge.boost=1;tBoostHeld=true});
let tBoostHeld=false;$('tBoost').addEventListener('pointerup',()=>tBoostHeld=false);
$('tAct').addEventListener('pointerdown',e=>{e.preventDefault();edge.act=1});
const isTouch=matchMedia('(pointer:coarse)').matches||'ontouchstart' in window;
if(isTouch)document.body.classList.add('has-touch');
addEventListener('gamepadconnected',e=>{gpIdx=e.gamepad.index;toast(t('padOn'))});
addEventListener('gamepaddisconnected',()=>{gpIdx=null});
let gp={thr:0,brk:false,steer:0,rx:0,ry:0};
function pollPad(){
  gp={thr:0,brk:false,steer:0,rx:0,ry:0};let pads=[];try{pads=navigator.getGamepads?navigator.getGamepads()||[]:[]}catch(e){pads=[]}let p=null;
  for(const x of pads)if(x){p=x;break}
  if(!p)return;
  const b=i=>p.buttons[i]?p.buttons[i].value>.3||p.buttons[i].pressed:false;
  const ax=Math.abs(p.axes[0])>.2?p.axes[0]:0,ay=Math.abs(p.axes[1])>.5?p.axes[1]:0;
  gp.thr=Math.max(p.buttons[7]?p.buttons[7].value:0,b(0)?1:0);gp.brk=b(6)||b(1);gp.steer=ax+(b(15)?1:0)-(b(14)?1:0);
  const dz=v=>Math.abs(v||0)>.18?v:0;gp.rx=dz(p.axes[2]);gp.ry=dz(p.axes[3]);
  const press=i=>{const now=b(i),was=gpPrev[i];gpPrev[i]=now;return now&&!was};
  const up=press(12)||(ay<0&&!gpPrev.ay),down=press(13)||(ay>0&&!gpPrev.ay);gpPrev.ay=ay!==0;
  const A=press(0),B=press(1),X=press(2),Y=press(3),St=press(9),Bk=press(8);
  if(cur){ // menu navigation
    const btns=[...document.querySelectorAll('.screen.on button:not(:disabled)')];
    if(up||down){let i=btns.indexOf(document.activeElement);i=i<0?0:(i+(down?1:-1)+btns.length)%btns.length;btns[i]&&btns[i].focus()}
    if(A&&document.activeElement&&btns.includes(document.activeElement))document.activeElement.click();
    if(B)backBtn();if(St&&cur==='pause')resumeGame();
  }else{if(X)edge.boost=1;if(Y)edge.act=1;if(St)pauseGame();if(Bk)toggleView()}
}
function readInput(){
  let thr=0,brk=false,steer=0,target=null;
  if(keys.has('KeyW')||keys.has('ArrowUp'))thr=1;
  if(keys.has('KeyS')||keys.has('ArrowDown'))brk=true;
  if(keys.has('KeyA')||keys.has('ArrowLeft'))steer-=1;
  if(keys.has('KeyD')||keys.has('ArrowRight'))steer+=1;
  thr=Math.max(thr,gp.thr);brk=brk||gp.brk;steer=clamp(steer+gp.steer,-1,1);
  if(joy.m>.15){target=in3d()?gfx.v3.yaw+Math.atan2(joy.x,-joy.y):Math.atan2(joy.y,joy.x);thr=Math.max(thr,Math.min(1,joy.m*1.35))}
  const r={thr,brk,steer,target,boost:!!edge.boost,act:!!edge.act};edge.boost=edge.act=0;return r}

/* ---------- audio ---------- */
let ac=null;
function beep(f,d){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();const o=ac.createOscillator(),v=ac.createGain();o.frequency.value=f;o.type='triangle';v.gain.setValueAtTime(.12,ac.currentTime);v.gain.exponentialRampToValueAtTime(.001,ac.currentTime+d);o.connect(v).connect(ac.destination);o.start();o.stop(ac.currentTime+d)}catch(e){}}

/* ---------- simulation ---------- */
function bubble(c,txt){c.bub={txt,t:1.6}}
function drafting(c){for(const o of camels){if(o===c)continue;const dx=o.x-c.x,dy=o.y-c.y,d=Math.hypot(dx,dy);if(d>22&&d<100&&Math.abs(angDiff(Math.atan2(dy,dx),c.a))<.35)return o}return null}
function rails(c){const r=near(c.x,c.y,c.ti),lim=W/2-14;c.ti=r.i;
  if(Math.abs(r.off)>lim){const p=ptAt(r.s,Math.sign(r.off)*lim);c.x=p.x;c.y=p.y;if(c.wallCd<=0){c.v*=.82;c.wallCd=.4}c.a+=angDiff(p.a,c.a)*.25}}
function step(c,k,dt,track){
  const st=c.st,dr=track?drafting(c):null;
  if(k.target!=null)c.a+=clamp(angDiff(k.target,c.a),-st.turn*dt,st.turn*dt);
  if(k.steer)c.a+=k.steer*st.turn*dt;
  if(track&&c.isP&&S.diff==='easy'&&!k.steer&&k.target==null){const p=ptAt(sOfC(c)+150,0);c.a+=clamp(angDiff(Math.atan2(p.y-c.y,p.x-c.x),c.a),-1*dt,1*dt)}
  if(k.boost&&c.stam>=COST&&c.boostT<=0){c.stam-=COST;c.boostT=st.bd;bubble(c,PHRASES[L_()][0])}
  c.boostT-=dt;if(c.boostT<=0){const mate=dr&&c.team!=null&&dr.team===c.team;c.stam=Math.min(st.smax,c.stam+st.regen*(mate?2:1)*dt);if(mate&&c.isP&&!race.mateTip&&race.t>4){race.mateTip=true;toast(t('mate'))}}
  let top=st.top*c.mult*(c.explore?.85:1);
  if(c.boostT>0)top*=st.bm;
  if(track&&inSand(c))top*=st.sand;
  if(dr)top*=1+st.draft;
  const tg=top*k.thr;
  if(k.brk)c.v=Math.max(0,c.v-330*dt);else if(c.v<tg)c.v=Math.min(tg,c.v+st.acc*dt*(c.boostT>0?2.2:1));else c.v=Math.max(tg,c.v-150*dt);
  c.x+=Math.cos(c.a)*c.v*dt;c.y+=Math.sin(c.a)*c.v*dt;
  c.amp=Math.min(1,c.v/140);c.ph+=c.v*dt*.055;
  if(track)rails(c);
  c.wallCd-=dt;if(c.bub){c.bub.t-=dt;if(c.bub.t<=0)c.bub=null}
}
// a camel moved by another player's game: follow its last reported position
function follow(c,dt){const n=c.net;if(!n)return;n.x+=Math.cos(n.a)*n.v*dt;n.y+=Math.sin(n.a)*n.v*dt;
  const dx=n.x-c.x,dy=n.y-c.y,k=Math.hypot(dx,dy)>350?1:Math.min(1,dt*9);c.x+=dx*k;c.y+=dy*k;c.a+=angDiff(n.a,c.a)*k;c.v=n.v;
  c.amp=Math.min(1,c.v/140);c.ph+=c.v*dt*.055;c.boostT-=dt;if(c.bub){c.bub.t-=dt;if(c.bub.t<=0)c.bub=null}}
function ai(c){
  const s=sOfC(c),p=ptAt(s+170,c.lane*(.6+.4*Math.sin(race.t*.3+c.ph)));
  let rub=1;
  if(player&&!race.net&&!c.fin&&race.state!=='cd'){const d=c.prog-player.prog;if(d<-380)rub=1.07;else if(d>520)rub=S.diff==='easy'?.9:S.diff==='normal'?.96:1}
  c.mult=(c.skill||1)*(race.net?DIFF.normal:player?DIFF[S.diff]:1)*rub;
  const da=turnAhead(s,60,320),straight=da<.25,thr=da>.7?Math.max(.6,1-(da-.7)*.45):1;
  return{thr,brk:false,steer:0,target:Math.atan2(p.y-c.y,p.x-c.x),boost:straight&&c.stam>=c.st.smax*.95&&Math.random()<.012}
}
function separate(){for(let i=0;i<camels.length;i++)for(let j=i+1;j<camels.length;j++){const a=camels[i],b=camels[j],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy);if(d>0&&d<32){const p=a.remote===b.remote?(32-d)/2:32-d,nx=dx/d,ny=dy/d;if(!a.remote){a.x-=nx*p;a.y-=ny*p}if(!b.remote){b.x+=nx*p;b.y+=ny*p}}}}
function updRace(dt,inp){
  if(race.state==='cd'){
    race.cd-=dt;const n=Math.ceil(race.cd-.6);const txt=n>0?num(n):'';
    if(txt!==race.lastCd){race.lastCd=txt;$('cd').textContent=txt;if(txt)beep(440,.18)}
    if(inp.thr>0&&race.cd<.95)earlyPress=true;else if(inp.thr===0)earlyPress=false;
    if(race.cd<=.6){race.state='run';$('cd').textContent=t('go');beep(880,.35);setTimeout(()=>{if(race.state!=='cd')$('cd').textContent=''},800);
      if(earlyPress&&player){player.boostT=.9;toast(t('greatStart'))}}
    for(const c of camels){c.amp=0}
    return}
  race.t+=dt;
  for(const c of camels){
    let k;if(c.remote){follow(c,dt);continue}
    if(c.isP&&!c.fin)k=inp;
    else if(c.isP){const p=ptAt(sOfC(c)+150,0);k={thr:.45,brk:false,steer:0,target:Math.atan2(p.y-c.y,p.x-c.x),boost:false}}
    else k=ai(c);
    step(c,k,dt,true)}
  separate();
  for(const c of camels){const s=sOfC(c);let ds=s-c.lastS;if(ds<-P/2)ds+=P;if(ds>P/2)ds-=P;c.prog+=ds;c.lastS=s;c.ds=ds;
    if(mode!=='race'||c.fin)continue;
    // a finish reported by another player counts only when this game also saw that camel come round
    if(c.remote){const f=c.net&&c.net.f;if(f&&c.prog>=LAPS*P-400&&f>=LAPS*P/650&&f<=race.t+5)c.fin=f}
    else if(c.prog>=LAPS*P)c.fin=race.t}
  for(const d of DATES){if(!d.on){d.t-=dt;if(d.t<=0)d.on=true;continue}
    for(const c of camels)if(Math.hypot(c.x-d.x,c.y-d.y)<30){d.on=false;d.t=7;c.stam=Math.min(c.st.smax,c.stam+c.st.smax*.4);if(c.isP){bubble(c,t('dates'));beep(990,.1)}break}}
  if(mode==='race')commentary(dt);
  // cars follow the leaders on the outer road
  const ord=[...camels].sort((a,b)=>b.prog-a.prog);
  cars.forEach(car=>{const tgt=ord[car.k]?ord[car.k].lastS-30*car.k:car.s;let d=tgt-car.s;if(d<-P/2)d+=P;if(d>P/2)d-=P;car.s+=d*Math.min(1,dt*2)});
  if(mode==='race'&&race.net&&race.state==='run'){ // online: the race ends for everyone together
    if(player.fin&&!race.waitMsg){race.waitMsg=true;com(t('waitOthers'))}
    else if(!player.fin&&!race.hurry&&camels.some(c=>c.fin)){race.hurry=true;com(t('hurry'))}}
  if(mode==='race'&&race.state==='run'&&(race.net?race.order:player.fin)){race.state='done';race.fin=0}
  if(race.state==='done'){race.fin+=dt;if(race.fin>(race.net?.7:1.6)&&!race.shown){race.shown=true;showResults()}}
}
function commentary(dt){
  if(T.theme!=='oval'&&!player.fin&&race.t-(race.lastTurn||-9)>6&&turnAhead(player.lastS,250,520)>1.2){race.lastTurn=race.t;com(t('sharpTurn'))}
  const ord=standings(),lead=ord[0],p=ord.indexOf(player);
  if(!race.won){const f=ord[0].fin!=null?ord[0]:null;if(f){race.won=true;com(f.isP?t('youWin'):t('wins',{n:cname(f)}));cheer()}}
  if(!race.won&&race.t>3&&lead!==race.leader&&race.t-race.lastLead>3){race.lastLead=race.t;race.leader=lead;com(lead.isP?t('youLead'):t('lead',{n:cname(lead)}))}
  if(LAPS>1&&!race.fl&&player.prog>=(LAPS-1)*P&&!player.fin){race.fl=true;com(t('finalLap'));beep(660,.25)}
  if(race.pp!=null&&p<race.pp&&race.t>4&&!player.fin&&race.t-race.lastUp>1.2){race.lastUp=race.t;toast(t('posUp',{p:ORD[L_()][p]}))}
  race.pp=p;
  if(!player.fin&&player.v>40&&player.ds<0)race.ww+=dt;else race.ww=0;
  if(race.ww>.8&&race.t-race.lastWW>2.5){race.lastWW=race.t;com(t('wrong'))}
}
let comT=0;function com(m){const e=$('com');e.textContent=m;e.classList.add('on');clearTimeout(comT);comT=setTimeout(()=>e.classList.remove('on'),2200)}
function cheer(){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();const n=Math.floor(ac.sampleRate*1.6),b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.sin(Math.PI*i/n);
  const src=ac.createBufferSource(),f=ac.createBiquadFilter(),v=ac.createGain();f.type='bandpass';f.frequency.value=1100;f.Q.value=.5;v.gain.value=.3;src.buffer=b;src.connect(f).connect(v).connect(ac.destination);src.start()}catch(e){}}
let parts=[];const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
function dust(dt){if(!calm)for(const c of camels){if(c.v>110&&parts.length<360&&Math.random()<c.v/300*dt*38)parts.push({x:c.x-Math.cos(c.a)*26+(Math.random()-.5)*14,y:c.y-Math.sin(c.a)*26+(Math.random()-.5)*14,vx:-Math.cos(c.a)*30+(Math.random()-.5)*30,vy:-Math.sin(c.a)*30+(Math.random()-.5)*30,l:0,m:.6+Math.random()*.5,r:5+Math.random()*6})}
  for(const p of parts){p.l+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.r+=dt*14}parts=parts.filter(p=>p.l<p.m)}
function drawDust(){for(const p of parts){g.fillStyle=`rgba(214,168,104,${((1-p.l/p.m)*.5).toFixed(3)})`;g.beginPath();g.arc(p.x,p.y,p.r,0,TAU);g.fill()}}
function drawDates(){const now=performance.now()/1000;for(const d of DATES){if(!d.on)continue;const k=1+Math.sin(now*4+d.x)*.08;g.save();g.translate(d.x,d.y);g.scale(k,k);
  g.fillStyle='rgba(90,50,20,.25)';g.beginPath();g.ellipse(4,6,18,9,0,0,TAU);g.fill();g.fillStyle='#3fa34a';g.beginPath();g.ellipse(0,0,20,8,.5,0,TAU);g.fill();
  for(const[x,y]of[[-6,-2],[4,-5],[2,5]]){g.fillStyle='#6b2f14';g.beginPath();g.ellipse(x,y,6,8.5,.3,0,TAU);g.fill();g.fillStyle='rgba(255,220,180,.6)';g.beginPath();g.ellipse(x-2,y-3,1.8,3,.3,0,TAU);g.fill()}g.restore()}}
let nearPlace=null;
function updExplore(dt,inp){
  step(player,inp,dt,false);
  player.x=clamp(player.x,60,SEA-70);player.y=clamp(player.y,330,EH-60);
  for(const o of OBST){const dx=player.x-o.x,dy=player.y-o.y,d=Math.hypot(dx,dy);if(d<o.r+18){const k=(o.r+18)/(d||1);player.x=o.x+dx*k;player.y=o.y+dy*k;if(!o.soft)player.v*=.9}}
  for(const[wx,wy,ww,wh]of WALLS){const qx=clamp(player.x,wx,wx+ww),qy=clamp(player.y,wy,wy+wh),dx=player.x-qx,dy=player.y-qy,d=Math.hypot(dx,dy);if(d>=18)continue;player.v*=.9;
    if(d>0){player.x=qx+dx*18/d;player.y=qy+dy*18/d}
    else{const l=player.x-wx,r=wx+ww-player.x,u=player.y-wy,b=wy+wh-player.y,m=Math.min(l,r,u,b);if(m===l)player.x=wx-18;else if(m===r)player.x=wx+ww+18;else if(m===u)player.y=wy-18;else player.y=wy+wh+18}}
  for(const f of farm){f.ph+=dt*.4}
  let best=null,bd=1e9;for(const p of PLACES){const d=Math.hypot(player.x-p.x,player.y-p.y);if(d<p.r&&d<bd){bd=d;best=p}}
  if(best!==nearPlace){nearPlace=best;const pr=$('prompt');pr.hidden=!best;if(best)$('bPrompt').textContent=t('promptFmt',{p:PT[L_()][best.id][0]})}
  if(inp.act&&nearPlace)openCard(nearPlace);
}

/* ---------- drawing ---------- */
let dpr=1,VW=0,VH=0;
function resize(){dpr=Math.min(2,devicePixelRatio||1);VW=cv.clientWidth;VH=cv.clientHeight;cv.width=Math.round(VW*dpr);cv.height=Math.round(VH*dpr)}
addEventListener('resize',resize);
function stadium(rad){g.beginPath();g.moveTo(-L/2,rad);g.lineTo(L/2,rad);g.arc(L/2,0,rad,Math.PI/2,-Math.PI/2,true);g.lineTo(-L/2,-rad);g.arc(-L/2,0,rad,-Math.PI/2,Math.PI/2,true);g.closePath()}
function ripples(list,vb){g.lineWidth=3;g.lineCap='round';
  g.beginPath();for(const r of list){if(r.x<vb.x0-100||r.x>vb.x1||r.y<vb.y0-20||r.y>vb.y1+20)continue;g.moveTo(r.x,r.y+3);g.quadraticCurveTo(r.x+r.l/2,r.y-4,r.x+r.l,r.y+3)}g.strokeStyle='rgba(176,112,48,.22)';g.stroke();
  g.beginPath();for(const r of list){if(r.x<vb.x0-100||r.x>vb.x1||r.y<vb.y0-20||r.y>vb.y1+20)continue;g.moveTo(r.x,r.y);g.quadraticCurveTo(r.x+r.l/2,r.y-7,r.x+r.l,r.y)}g.strokeStyle='rgba(255,236,190,.55)';g.stroke()}
function palm(x,y,s){g.save();g.translate(x,y);g.scale(s,s);
  g.fillStyle='rgba(90,50,20,.22)';g.beginPath();g.ellipse(14,16,46,30,0,0,TAU);g.fill();
  for(let i=0;i<9;i++){g.save();g.rotate(i/9*TAU+.3);g.fillStyle=i%2?'#2f8a3a':'#3fa34a';g.beginPath();g.ellipse(24,0,26,8,0,0,TAU);g.fill();g.strokeStyle='#1f6a2a';g.lineWidth=1.5;g.beginPath();g.moveTo(2,0);g.lineTo(48,0);g.stroke();g.restore()}
  g.fillStyle='#8a5a2e';g.beginPath();g.arc(0,0,7,0,TAU);g.fill();g.fillStyle='#e0a030';for(let i=0;i<5;i++){g.beginPath();g.arc(Math.cos(i*1.3)*9,Math.sin(i*1.3)*9,3,0,TAU);g.fill()}
  g.restore()}
function flag(x,y,s=1){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='rgba(60,30,10,.25)';g.fillRect(4,4,46,28);
  g.fillStyle='#fff';g.fillRect(0,0,46,9);g.fillStyle='#d4202c';g.fillRect(0,9,46,10);g.fillStyle='#1f8a3b';g.fillRect(0,19,46,9);g.fillStyle='#d4202c';g.fillRect(0,0,13,28);
  g.fillStyle='#fff';g.beginPath();g.arc(6.5,5,2.4,0,TAU);g.fill();g.fillStyle='#5a3a20';g.fillRect(-4,-2,4,34);g.restore()}
function star8(x,y,r,fill){g.save();g.translate(x,y);g.fillStyle=fill;for(let k=0;k<2;k++){g.save();g.rotate(k*Math.PI/4);g.fillRect(-r*.7,-r*.7,r*1.4,r*1.4);g.restore()}g.restore()}
function car(x,y,a){g.save();g.translate(x,y);g.rotate(a);g.fillStyle='rgba(40,30,20,.3)';g.fillRect(-20,-9,46,24);g.fillStyle='#fdfdfb';g.beginPath();g.roundRect(-24,-12,48,24,7);g.fill();g.fillStyle='#38424a';g.beginPath();g.roundRect(4,-10,11,20,3);g.fill();g.beginPath();g.roundRect(-18,-9,9,18,3);g.fill();g.fillStyle='#d4202c';g.fillRect(-6,-12,4,24);g.restore()}
function rock(x,y,sc,r){g.save();g.translate(x,y);g.rotate(r);g.scale(sc,sc);g.fillStyle='rgba(70,45,25,.25)';g.beginPath();g.ellipse(10,10,46,30,0,0,TAU);g.fill();
  g.fillStyle='#9c8370';g.beginPath();g.moveTo(-40,-6);g.quadraticCurveTo(-30,-34,2,-32);g.quadraticCurveTo(38,-28,42,2);g.quadraticCurveTo(30,30,-4,28);g.quadraticCurveTo(-38,24,-40,-6);g.fill();
  g.fillStyle='#b9a18b';g.beginPath();g.moveTo(-28,-8);g.quadraticCurveTo(-20,-26,4,-24);g.quadraticCurveTo(22,-20,24,-4);g.quadraticCurveTo(0,-2,-28,-8);g.fill();g.restore()}
function dune(x,y,sc,r){g.save();g.translate(x,y);g.rotate(r);g.scale(sc,sc);g.fillStyle='#e2a95a';g.beginPath();g.ellipse(0,0,150,95,0,0,TAU);g.fill();g.fillStyle='#f6d28e';g.beginPath();g.ellipse(-36,-22,118,68,0,0,TAU);g.fill();g.restore()}
function chevron(o){g.save();g.translate(o.x,o.y);g.rotate(o.a);g.fillStyle='rgba(60,30,10,.3)';g.fillRect(-15,-5,34,14);g.fillStyle='#d4202c';g.fillRect(-18,-8,36,14);
  g.strokeStyle='#fff';g.lineWidth=3;g.lineJoin='round';for(const dx of[-8,4]){g.beginPath();g.moveTo(dx,-6);g.lineTo(dx+6,-1);g.lineTo(dx,4);g.stroke()}g.restore()}
function drawFort(x,y){g.save();g.translate(x,y);g.fillStyle='rgba(90,50,20,.25)';g.fillRect(-140,-130,300,300);
  g.fillStyle='#c89a6a';g.fillRect(-150,-150,300,300);g.fillStyle='#e8c99c';g.fillRect(-118,-118,236,236);
  g.fillStyle='#b5875a';for(let i=-150;i<150;i+=24){g.fillRect(i,-150,12,10);g.fillRect(i,140,12,10);g.fillRect(-150,i,10,12);g.fillRect(140,i,10,12)}
  for(const[x,y]of[[-150,-150],[150,-150],[-150,150],[150,150]]){g.fillStyle='#b5875a';g.beginPath();g.arc(x,y,50,0,TAU);g.fill();g.fillStyle='#d9b083';g.beginPath();g.arc(x,y,36,0,TAU);g.fill()}
  g.fillStyle='#5a3420';g.beginPath();g.roundRect(-26,130,52,24,8);g.fill();flag(130,-210,1.1);g.restore();}
function drawTrack(vb){
  const th=T.theme;
  g.fillStyle=th==='wadi'?'#e6bd80':th==='dunes'?'#f0b866':'#efc172';g.fillRect(vb.x0,vb.y0,vb.x1-vb.x0,vb.y1-vb.y0);
  ripples(RIP,vb);
  const vis=o=>o.x>vb.x0-260&&o.x<vb.x1+260&&o.y>vb.y0-260&&o.y<vb.y1+260;
  for(const o of T.deco)if(o.k==='dune'&&vis(o))dune(o.x,o.y,o.s,o.r);
  // road for the owners' cars, then the track
  g.strokeStyle='#a39484';g.lineWidth=74;g.lineJoin='round';g.stroke(T.paths.road);g.setLineDash([26,22]);g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=3;g.stroke(T.paths.road);g.setLineDash([]);
  g.fillStyle=th==='oval'?'#ebb965':th==='wadi'?'#dcb27a':th==='dunes'?'#eeb060':'#e9be72';g.fill(T.paths.inner);
  g.strokeStyle='#c98f4a';g.lineWidth=W+22;g.stroke(T.paths.c);g.strokeStyle='#f7dba6';g.lineWidth=W;g.stroke(T.paths.c);
  g.strokeStyle='rgba(205,150,85,.3)';g.lineWidth=2;for(const p of T.paths.gro)g.stroke(p);
  for(const o of SAND){g.save();g.translate(o.x,o.y);g.rotate(o.a);g.fillStyle='#dca45a';g.beginPath();g.ellipse(0,0,o.rx,o.ry,0,0,TAU);g.fill();g.strokeStyle='rgba(150,90,35,.35)';g.lineWidth=3;for(let k=-2;k<=2;k++){g.beginPath();g.moveTo(-o.rx*.6,k*16);g.quadraticCurveTo(0,k*16-8,o.rx*.6,k*16);g.stroke()}g.restore()}
  // start / finish line
  {const p=ptAt(S0,0);g.save();g.translate(p.x,p.y);g.rotate(p.a);for(let yy=-W/2,i=0;yy<W/2;yy+=14,i++){g.fillStyle=i%2?'#222':'#fff';g.fillRect(-7,yy,7,14);g.fillStyle=i%2?'#fff':'#222';g.fillRect(0,yy,7,14)}g.restore()}
  // rails
  for(const rp of[T.paths.rO,T.paths.rI]){g.save();g.translate(3,4);g.strokeStyle='rgba(90,50,20,.25)';g.lineWidth=6;g.stroke(rp);g.restore();g.strokeStyle='#fff';g.lineWidth=6;g.stroke(rp);g.setLineDash([4,46]);g.strokeStyle='#8a5a2e';g.lineWidth=12;g.stroke(rp);g.setLineDash([])}
  for(const o of T.corners)if(vis(o))chevron(o);
  if(th==='oval'){star8(0,0,170,'rgba(255,224,150,.6)');star8(0,0,110,'rgba(212,32,44,.16)');for(const[x,y,sc]of TPALMS)palm(x,y,sc)}
  if(T.fort)drawFort(T.fort[0],T.fort[1]);
  for(const o of T.deco){if(!vis(o))continue;if(o.k==='palm')palm(o.x,o.y,o.s);else if(o.k==='rock')rock(o.x,o.y,o.s,o.r)}
  // grandstand beside the start line
  {const p=ptAt(S0,W/2+125);g.save();g.translate(p.x,p.y);g.rotate(p.a);g.fillStyle='rgba(90,50,20,.25)';g.fillRect(-492,8,1000,110);
   g.fillStyle='#e9e2d4';g.fillRect(-500,0,1000,110);for(const c of CROWD){g.fillStyle=c.c;g.beginPath();g.arc(c.x,c.y,5,0,TAU);g.fill()}
   for(let i=0;i<20;i++){g.fillStyle=i%2?'#d4202c':'#fff';g.fillRect(-500+i*50,80,50,30)}
   flag(-540,-10);flag(500,-10);flag(-40,-40,1.3);g.restore()}
  for(const c of cars){const p=ptAt(c.s,W/2+50+(c.k%2)*30);car(p.x,p.y,p.a)}
}
function drawExplore(vb){
  g.fillStyle='#efc172';g.fillRect(vb.x0,vb.y0,vb.x1-vb.x0,vb.y1-vb.y0);
  ripples(ERIP,vb);
  // mountains
  g.beginPath();g.moveTo(-200,-400);for(const[x,y]of MOUNT)g.lineTo(x,y);g.lineTo(EW+200,-400);g.closePath();
  const mgd=g.createLinearGradient(0,-100,0,280);mgd.addColorStop(0,'#8c6f57');mgd.addColorStop(1,'#b8977a');g.fillStyle=mgd;g.fill();
  g.strokeStyle='#7a5d47';g.lineWidth=4;for(let i=1;i<MOUNT.length-1;i+=2){const[x,y]=MOUNT[i];g.beginPath();g.moveTo(x,y);g.lineTo(x-30,y-140);g.stroke()}
  // wadi
  g.lineCap='round';g.lineJoin='round';g.beginPath();WADI.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.strokeStyle='#d8b07a';g.lineWidth=96;g.stroke();g.strokeStyle='#cfa36a';g.lineWidth=60;g.stroke();
  g.fillStyle='#a99a8a';for(let i=0;i<60;i++){const k=i/60*(WADI.length-1),a=WADI[Math.floor(k)],b=WADI[Math.min(WADI.length-1,Math.floor(k)+1)],f=k%1;g.beginPath();g.arc(a[0]+(b[0]-a[0])*f+Math.sin(i*7)*30,a[1]+(b[1]-a[1])*f+Math.cos(i*5)*14,5,0,TAU);g.fill()}
  // falaj
  g.beginPath();FALAJ.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.strokeStyle='#b9a48a';g.lineWidth=28;g.stroke();g.strokeStyle='#3fb6d0';g.lineWidth=14;g.stroke();g.setLineDash([10,26]);g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=3;g.lineDashOffset=-performance.now()/40;g.stroke();g.setLineDash([]);
  // oasis
  g.fillStyle='#8cc764';g.beginPath();g.ellipse(1300,1060,170,120,0,0,TAU);g.fill();
  const og=g.createRadialGradient(1280,1040,10,1300,1060,130);og.addColorStop(0,'#5fd0e6');og.addColorStop(1,'#1d84aa');g.fillStyle=og;g.beginPath();g.ellipse(1300,1060,125,85,0,0,TAU);g.fill();
  drawFort(2200,700);
  // souq
  const aw=[['#d4202c','#fff'],['#0e7f86','#fff'],['#f2a516','#fff']];
  for(let r=0;r<3;r++)for(let c=0;c<3;c++){const x=2150+c*120,y=1310+r*95;g.fillStyle='rgba(90,50,20,.22)';g.fillRect(x+6,y+6,90,62);
    const[c1,c2]=aw[(r+c)%3];for(let k=0;k<6;k++){g.fillStyle=k%2?c2:c1;g.fillRect(x+k*15,y,15,62)}
    g.fillStyle=['#e0a030','#8a5a2e','#c0c0c0'][(r*3+c)%3];for(let k=0;k<3;k++){g.beginPath();g.arc(x+18+k*27,y+76,8,0,TAU);g.fill()}}
  // majlis tent
  g.save();g.translate(1700,1640);g.fillStyle='rgba(30,20,15,.3)';g.fillRect(-104,-56,220,124);
  g.fillStyle='#2b211d';g.fillRect(-110,-64,220,96);for(let k=0;k<11;k++){g.fillStyle=k%2?'#d4202c':'#fff';g.fillRect(-110+k*20,22,20,10)}
  g.fillStyle='#b4232c';g.fillRect(-90,32,180,60);g.strokeStyle='#f2a516';g.lineWidth=4;g.strokeRect(-80,40,160,44);
  g.fillStyle='#0e7f86';g.fillRect(-90,32,180,10);g.fillStyle='#e0b050';g.beginPath();g.ellipse(0,62,10,12,0,0,TAU);g.fill();g.fillStyle='#c99a30';g.beginPath();g.moveTo(8,56);g.lineTo(22,50);g.lineTo(10,62);g.fill();
  g.fillStyle='#fff';for(const cx of[-30,30]){g.beginPath();g.arc(cx,64,5,0,TAU);g.fill()}g.restore();
  // falcon perch
  g.save();g.translate(900,1650);g.fillStyle='rgba(90,50,20,.25)';g.beginPath();g.ellipse(10,12,60,26,0,0,TAU);g.fill();
  g.fillStyle='#8a5a2e';g.beginPath();g.arc(0,0,16,0,TAU);g.fill();g.fillStyle='#d9a066';g.beginPath();g.arc(0,0,10,0,TAU);g.fill();
  const fl=Math.sin(performance.now()/300)*.12;g.fillStyle='#7b5230';for(const s of[-1,1]){g.save();g.scale(s,1);g.rotate(fl);g.beginPath();g.moveTo(4,-4);g.quadraticCurveTo(40,-30,62,-6);g.quadraticCurveTo(40,-8,6,6);g.fill();g.restore()}
  g.fillStyle='#6a4426';g.beginPath();g.ellipse(0,0,9,16,0,0,TAU);g.fill();g.fillStyle='#f3e3c3';g.beginPath();g.arc(0,-12,6,0,TAU);g.fill();g.fillStyle='#f2b632';g.beginPath();g.moveTo(-3,-17);g.lineTo(3,-17);g.lineTo(0,-23);g.fill();g.restore();
  // camel farm
  g.strokeStyle='#8a5a2e';g.lineWidth=6;g.setLineDash([14,10]);g.strokeRect(480,590,340,260);g.setLineDash([]);
  g.fillStyle='#9a9a9a';g.fillRect(740,620,60,22);g.fillStyle='#3fb6d0';g.fillRect(745,624,50,14);
  // red Sharqiya-style sands
  for(const[x,y,r,a]of RED){g.save();g.translate(x,y);g.rotate(a);g.fillStyle='#d9824a';g.beginPath();g.ellipse(0,0,r*1.3,r,0,0,TAU);g.fill();g.fillStyle='#efa266';g.beginPath();g.ellipse(-r*.25,-r*.2,r*1.05,r*.75,0,0,TAU);g.fill();g.restore()}
  drawNew();
  // track gate
  g.save();g.translate(2700,2050);g.strokeStyle='#f7dba6';g.lineWidth=40;g.beginPath();g.ellipse(0,40,170,80,0,0,TAU);g.stroke();g.strokeStyle='#fff';g.lineWidth=4;g.beginPath();g.ellipse(0,40,192,102,0,0,TAU);g.stroke();
  g.fillStyle='#d4202c';g.fillRect(-90,-90,20,60);g.fillRect(70,-90,20,60);g.fillStyle='#fff';g.fillRect(-100,-100,200,22);flag(-20,-150);g.restore();
  // dunes
  for(const[x,y,r,a]of DUNES){g.save();g.translate(x,y);g.rotate(a);g.fillStyle='#e2a95a';g.beginPath();g.ellipse(0,0,r*1.3,r,0,0,TAU);g.fill();g.fillStyle='#f6d28e';g.beginPath();g.ellipse(-r*.25,-r*.2,r*1.05,r*.75,0,0,TAU);g.fill();g.restore()}
  for(const[x,y,s]of EPALMS)palm(x,y,s);
}
function tent(x,y,w,h){g.fillStyle='rgba(30,20,15,.3)';g.fillRect(x-w/2+8,y-h/2+8,w,h);g.fillStyle='#2b211d';g.fillRect(x-w/2,y-h/2,w,h);
  for(let k=0;k*16<w;k++){g.fillStyle=k%2?'#d4202c':'#fff';g.fillRect(x-w/2+k*16,y+h/2-9,Math.min(16,w-k*16),9)}g.strokeStyle='rgba(255,255,255,.18)';g.lineWidth=2;for(let k=1;k<4;k++){g.beginPath();g.moveTo(x-w/2,y-h/2+k*h/4);g.lineTo(x+w/2,y-h/2+k*h/4);g.stroke()}}
function drawNew(){
  const now=performance.now()/1000;
  // rose terraces on the mountain
  for(let i=0;i<5;i++){const y=150+i*44;g.fillStyle=i%2?'#6a9c43':'#7cae4f';g.beginPath();g.roundRect(600+i*12,y,460-i*24,34,14);g.fill();g.fillStyle='#a88866';g.fillRect(604+i*12,y+30,452-i*24,5);
    g.fillStyle='#ff6fa3';for(let k=0;k<12;k++){g.beginPath();g.arc(625+i*12+k*(410-i*24)/11,y+16+Math.sin(k*3+i)*6,5,0,TAU);g.fill()}}
  // wadi pool
  g.fillStyle='#2bb3a0';g.beginPath();g.ellipse(2865,690,70,40,.3,0,TAU);g.fill();g.fillStyle='#6fd6c4';g.beginPath();g.ellipse(2850,680,40,18,.3,0,TAU);g.fill();
  g.strokeStyle='#3f8a3a';g.lineWidth=4;for(let k=0;k<7;k++){const a=k/7*TAU;g.beginPath();g.moveTo(2865+Math.cos(a)*74,690+Math.sin(a)*44);g.lineTo(2865+Math.cos(a)*90,690+Math.sin(a)*54-8);g.stroke()}
  // frankincense trees
  for(const[x,y,s]of FRANK){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='rgba(90,50,20,.2)';g.beginPath();g.ellipse(10,12,44,24,0,0,TAU);g.fill();
    g.strokeStyle='#9c8f82';g.lineWidth=6;g.lineCap='round';for(let k=0;k<5;k++){const a=k*1.3;g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(Math.cos(a)*18,Math.sin(a)*18-10,Math.cos(a)*34,Math.sin(a)*30);g.stroke()}
    g.fillStyle='#5f9a3c';for(let k=0;k<5;k++){const a=k*1.3;for(let j=0;j<3;j++){g.beginPath();g.arc(Math.cos(a)*34+Math.cos(j*2)*7,Math.sin(a)*30+Math.sin(j*2)*7,6,0,TAU);g.fill()}}
    g.fillStyle='#f3e6c4';g.beginPath();g.arc(-3,2,3,0,TAU);g.arc(4,-3,2.5,0,TAU);g.fill();g.restore()}
  // pottery workshop
  g.fillStyle='#c98f4a';g.beginPath();g.roundRect(1760,1150,180,110,14);g.fill();
  g.fillStyle='#8a5a2e';g.beginPath();g.arc(1905,1165,30,0,TAU);g.fill();g.fillStyle='#5a3420';g.beginPath();g.arc(1905,1165,12,0,TAU);g.fill();
  g.save();g.translate(1800,1200);g.rotate(now*3);g.fillStyle='#7a6a5a';g.beginPath();g.arc(0,0,18,0,TAU);g.fill();g.fillStyle='#b5653a';g.beginPath();g.arc(0,0,10,0,TAU);g.fill();g.fillStyle='#fff';g.fillRect(12,-2,5,4);g.restore();
  for(const[x,y,r]of[[1850,1235,14],[1880,1240,10],[1830,1170,12],[1940,1230,16]]){g.fillStyle='#b5653a';g.beginPath();g.arc(x,y,r,0,TAU);g.fill();g.fillStyle='#7a3a1e';g.beginPath();g.arc(x,y,r*.45,0,TAU);g.fill()}
  // silversmith
  g.fillStyle='rgba(90,50,20,.22)';g.fillRect(3088,1448,140,96);g.fillStyle='#e9e2d4';g.fillRect(3080,1440,140,96);for(let k=0;k<7;k++){g.fillStyle=k%2?'#0e7f86':'#fff';g.fillRect(3080+k*20,1440,20,30)}
  g.fillStyle='#5a3420';g.fillRect(3095,1485,110,40);
  for(const x of[3115,3150,3185]){g.strokeStyle='#e6e9ec';g.lineWidth=6;g.lineCap='round';g.beginPath();g.moveTo(x,1492);g.lineTo(x,1508);g.quadraticCurveTo(x,1520,x+10,1516);g.stroke();g.fillStyle='#f2b632';g.beginPath();g.arc(x,1490,4,0,TAU);g.fill()}
  // Bedouin camp
  tent(1420,2560,150,90);tent(1620,2640,120,74);
  g.fillStyle='#b4232c';g.fillRect(1440,2640,110,60);g.strokeStyle='#f2a516';g.lineWidth=3;g.strokeRect(1448,2648,94,44);
  g.fillStyle='#6b5a4a';g.beginPath();g.arc(1560,2560,22,0,TAU);g.fill();const fl=1+Math.sin(now*12)*.15;g.fillStyle='#ff8a1f';g.beginPath();g.arc(1560,2560,13*fl,0,TAU);g.fill();g.fillStyle='#ffd25a';g.beginPath();g.arc(1560,2560,7*fl,0,TAU);g.fill();
  // beach and sea
  const bg=g.createLinearGradient(SEA-260,0,SEA,0);bg.addColorStop(0,'rgba(247,224,168,0)');bg.addColorStop(1,'#f7e3ae');g.fillStyle=bg;g.fillRect(SEA-260,-400,260,EH+800);
  g.beginPath();g.moveTo(SEA,-400);for(let y=-400;y<=EH+400;y+=40)g.lineTo(SEA+Math.sin(y/90+now)*10,y);g.lineTo(EW+800,EH+400);g.lineTo(EW+800,-400);g.closePath();
  const sg=g.createLinearGradient(SEA,0,EW+400,0);sg.addColorStop(0,'#49c1d6');sg.addColorStop(1,'#16618c');g.fillStyle=sg;g.fill();
  g.strokeStyle='rgba(255,255,255,.75)';g.lineWidth=4;g.beginPath();for(let y=-400;y<=EH+400;y+=40){const x=SEA+14+Math.sin(y/90+now)*10;y===-400?g.moveTo(x,y):g.lineTo(x,y)}g.stroke();
  g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=3;for(let i=0;i<40;i++){const x=SEA+80+(i*137)%600,y=(i*311)%EH+Math.sin(now+i)*8;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+15,y-6,x+30,y);g.stroke()}
  // dhow harbour
  g.fillStyle='rgba(30,40,50,.2)';g.fillRect(3530,894,420,34);g.fillStyle='#9a6a3a';g.fillRect(3520,880,420,30);g.strokeStyle='#7a4f28';g.lineWidth=2;for(let x=3520;x<3940;x+=18){g.beginPath();g.moveTo(x,880);g.lineTo(x,910);g.stroke()}
  for(const[x,y,a]of[[3830,815,.1],[3870,995,-.08],[4010,900,.05]]){g.save();g.translate(x,y+Math.sin(now*1.5+x)*3);g.rotate(a);
    g.fillStyle='rgba(10,40,60,.25)';g.beginPath();g.ellipse(6,8,82,24,0,0,TAU);g.fill();
    g.fillStyle='#8a5328';g.beginPath();g.moveTo(-80,-16);g.quadraticCurveTo(10,-30,86,0);g.quadraticCurveTo(10,30,-80,16);g.closePath();g.fill();
    g.fillStyle='#c48a52';g.beginPath();g.moveTo(-70,-10);g.quadraticCurveTo(10,-20,70,0);g.quadraticCurveTo(10,20,-70,10);g.closePath();g.fill();
    g.fillStyle='#fdf8ec';g.beginPath();g.moveTo(-30,-6);g.quadraticCurveTo(10,-46,50,-8);g.closePath();g.fill();g.fillStyle='#5a3420';g.beginPath();g.arc(8,0,5,0,TAU);g.fill();g.restore()}
  // turtle beach
  const turtle=(x,y,s,a)=>{g.save();g.translate(x,y);g.rotate(a);g.scale(s,s);g.fillStyle='#4f7a3a';for(const[fx,fy]of[[10,-14],[10,14],[-12,-10],[-12,10]]){g.beginPath();g.ellipse(fx,fy,8,4,fx>0?(fy<0?-.6:.6):(fy<0?.6:-.6),0,TAU);g.fill()}
    g.beginPath();g.arc(20,0,6,0,TAU);g.fill();g.fillStyle='#6b5a2e';g.beginPath();g.ellipse(0,0,18,14,0,0,TAU);g.fill();g.strokeStyle='#a7914f';g.lineWidth=1.6;g.beginPath();g.moveTo(-10,0);g.lineTo(10,0);g.moveTo(0,-11);g.lineTo(0,11);g.stroke();g.restore()};
  for(const[x,y]of[[3450,2330],[3420,2470],[3500,2560]]){g.fillStyle='#e8cd92';g.beginPath();g.arc(x,y,22,0,TAU);g.fill();g.fillStyle='#fffbe8';for(let k=0;k<4;k++){g.beginPath();g.arc(x-6+(k%2)*12,y-5+(k>>1)*10,4,0,TAU);g.fill()}}
  turtle(3600,2280,2,-.2);turtle(3560,2520,2,.3);
  for(const b of BABY){const f=(now*.08+b.o)%1;turtle(3480+f*300,b.y+Math.sin(now*4+b.o*9)*3,.8,0)}
}
function drawCamel(c){
  const sw=Math.sin(c.ph),cw=Math.cos(c.ph),bob=sw*1.5*c.amp;
  g.save();g.translate(c.x,c.y);
  g.save();g.translate(7,9);g.rotate(c.a);g.fillStyle='rgba(90,50,20,.28)';g.beginPath();g.ellipse(4,0,34,13,0,0,TAU);g.fill();g.restore();
  g.rotate(c.a);
  g.strokeStyle='#8a5a2e';g.lineWidth=5;g.lineCap='round';
  for(const[lx,ly,k]of[[13,8,sw],[13,-8,-sw],[-14,8,-sw],[-14,-8,sw]]){g.beginPath();g.moveTo(lx,ly*.8);g.lineTo(lx+k*9*c.amp,ly*1.65);g.stroke()}
  g.lineWidth=3;g.beginPath();g.moveTo(-22,0);g.quadraticCurveTo(-30,cw*3,-34,cw*5*c.amp);g.stroke();
  const bg=g.createLinearGradient(0,-12,0,12);bg.addColorStop(0,'#e3b87e');bg.addColorStop(1,'#b07c45');g.fillStyle=bg;g.beginPath();g.ellipse(0,0,24,12,0,0,TAU);g.fill();
  g.strokeStyle='#c9955a';g.lineWidth=8;g.beginPath();g.moveTo(18,0);g.quadraticCurveTo(28,bob,36,bob);g.stroke();
  g.fillStyle='#6b4423';g.beginPath();g.ellipse(37,bob-5,2.5,1.6,0,0,TAU);g.ellipse(37,bob+5,2.5,1.6,0,0,TAU);g.fill();
  g.fillStyle='#c48f55';g.beginPath();g.ellipse(41,bob,8,5.5,0,0,TAU);g.fill();g.fillStyle='#8f5f33';g.beginPath();g.ellipse(47.5,bob,3,3.6,0,0,TAU);g.fill();
  const hg=g.createRadialGradient(-5,-4,1,-3,0,13);hg.addColorStop(0,'#f6d6a0');hg.addColorStop(1,'#c9955a');g.fillStyle=hg;g.beginPath();g.ellipse(-3,0,12,9,0,0,TAU);g.fill();
  if(c.rider!==undefined&&c.color){g.fillStyle=c.color;g.beginPath();g.roundRect(-13,-11.5,15,23,4);g.fill();g.fillStyle='rgba(255,255,255,.85)';g.fillRect(-13,-3,15,2);g.fillRect(-13,1,15,2);
    g.fillStyle='#fff';for(const yy of[-11,11])for(const xx of[-11,-6,-1]){g.beginPath();g.arc(xx,yy,1.6,0,TAU);g.fill()}}
  if(c.rider==='human'){g.fillStyle='#fdfaf2';g.beginPath();g.ellipse(-9,0,6,9.5,0,0,TAU);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(-7,0,5,0,TAU);g.fill();g.fillStyle='#d4202c';for(let i=0;i<6;i++){g.beginPath();g.arc(-7+Math.cos(i)*3.2,Math.sin(i)*3.2,1,0,TAU);g.fill()}}
  else if(c.rider==='robot'){g.fillStyle='#596570';g.beginPath();g.roundRect(-12,-6,9,12,2);g.fill();g.fillStyle=c.color;g.fillRect(-11,-4,7,8);g.strokeStyle='#596570';g.lineWidth=1.5;g.beginPath();g.moveTo(-7,-6);g.lineTo(-4,-13);g.stroke();g.fillStyle='#ffd25a';g.beginPath();g.arc(-4,-13,1.8,0,TAU);g.fill()}
  g.restore()}
function pill(x,y,txt,bg,fg,size=14){g.font=`700 ${size}px 'Baloo Bhaijaan 2',system-ui,sans-serif`;const w=g.measureText(txt).width+16;g.fillStyle=bg;g.beginPath();g.roundRect(x-w/2,y-size*.85,w,size*1.6,size*.8);g.fill();g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';g.fillText(txt,x,y);return w}
function render(){
  if(cv.width!==Math.round(cv.clientWidth*dpr))resize();
  g.setTransform(dpr,0,0,dpr,0,0);
  if(in3d()){g.clearRect(0,0,VW,VH);if(gfx.v3.draw(frameDt)){drawMini();return}failed3d=true;applyView();toast(t('no3d'))}
  const base=clamp(Math.min(VW,VH)/720,.55,1.35);const z=base*(mode==='attract'?.8:mode==='explore'?.95:1)*(mode==='race'&&player?1-.14*clamp(player.v/420,0,1):1);
  const vb={x0:cam.x-VW/2/z,x1:cam.x+VW/2/z,y0:cam.y-VH/2/z,y1:cam.y+VH/2/z};
  g.save();g.translate(VW/2,VH/2);g.scale(z,z);g.translate(-cam.x,-cam.y);
  if(mode==='explore'){drawExplore(vb);for(const f of farm)drawCamel(f)}else{drawTrack(vb);drawDates()}
  drawDust();
  [...camels,...net.others].sort((a,b)=>a.y-b.y).forEach(drawCamel);
  g.restore();
  if(mode==='race'&&sunNow()){g.fillStyle='rgba(255,100,40,.2)';g.fillRect(0,0,VW,VH);const vg=g.createRadialGradient(VW/2,VH/2,Math.min(VW,VH)*.35,VW/2,VH/2,Math.max(VW,VH)*.75);vg.addColorStop(0,'rgba(80,10,40,0)');vg.addColorStop(1,'rgba(80,10,40,.38)');g.fillStyle=vg;g.fillRect(0,0,VW,VH)}
  const scr=(x,y)=>[(x-cam.x)*z+VW/2,(y-cam.y)*z+VH/2];
  if(mode==='explore'){for(const p of PLACES){const[sx,sy]=scr(p.x,p.y-p.r*.55);if(sx<-80||sx>VW+80||sy<-40||sy>VH+40)continue;const got=S.cards.includes(p.id);pill(sx,sy,(got?'\u2605 ':'')+PT[L_()][p.id][0],got?'rgba(14,127,134,.92)':'rgba(58,20,16,.85)','#fff',15)}}
  const used=[];
  if(mode!=='attract')for(const c of [...camels].sort((a,b)=>(b.isP?1:0)-(a.isP?1:0))){const[sx,sy]=scr(c.x,c.y);
    if(mode==='race'&&!used.some(([ux,uy])=>Math.abs(ux-sx)<70&&Math.abs(uy-sy)<26)){used.push([sx,sy]);const[tx,bg]=tag(c);pill(sx,sy-40*z,tx,bg,'#fff',c.isP?15:13)}
    if(c.isP&&mode==='race'){g.fillStyle='#d4202c';g.beginPath();g.moveTo(sx-7,sy-40*z+13);g.lineTo(sx+7,sy-40*z+13);g.lineTo(sx,sy-40*z+21);g.fill()}
    if(c.bub){const by=sy-70*z;pill(sx,by,c.bub.txt,'#fff','#d4202c',18)}}
  if(mode==='explore')for(const c of net.others){const[sx,sy]=scr(c.x,c.y);pill(sx,sy-40*z,c.name,c.color,'#fff',14);if(c.bub)pill(sx,sy-70*z,c.bub.txt,'#fff','#d4202c',18)}
  drawMini();
}
function drawMini(){
  if(mode==='attract'||$('hud').hidden)return;const w=mm.width,h=mm.height;mg.setTransform(1,0,0,1,0,0);mg.clearRect(0,0,w,h);
  if(mode==='race'){const s=Math.min((w-28)/(T.x1-T.x0+W),(h-24)/(T.y1-T.y0+W));mg.setTransform(s,0,0,s,w/2-(T.x0+T.x1)/2*s,h/2-(T.y0+T.y1)/2*s);mg.lineJoin='round';mg.strokeStyle='#f7dba6';mg.lineWidth=W*.8;mg.stroke(T.paths.c);
    for(const c of camels){mg.fillStyle=c.team!=null?TEAMC[c.team]:c.isP?'#d4202c':'#fff';mg.beginPath();mg.arc(c.x,c.y,c.isP?95:65,0,TAU);mg.fill();if(c.isP){mg.strokeStyle='#fff';mg.lineWidth=30;mg.stroke()}}}
  else{const s=Math.min((w-16)/EW,(h-16)/EH);mg.setTransform(s,0,0,s,(w-EW*s)/2,(h-EH*s)/2);mg.fillStyle='#efc172';mg.fillRect(0,0,EW,EH);mg.fillStyle='#a5876a';mg.fillRect(0,0,EW,260);mg.fillStyle='#2f9cc4';mg.fillRect(SEA,0,EW-SEA,EH);
    for(const p of PLACES){mg.fillStyle=S.cards.includes(p.id)?'#0e7f86':'#3a1410';mg.beginPath();mg.arc(p.x,p.y,70,0,TAU);mg.fill()}
    for(const c of net.others){mg.fillStyle=c.color;mg.beginPath();mg.arc(c.x,c.y,75,0,TAU);mg.fill()}
    mg.fillStyle='#d4202c';mg.beginPath();mg.arc(player.x,player.y,90,0,TAU);mg.fill();mg.strokeStyle='#fff';mg.lineWidth=30;mg.stroke()}
}
function updHud(){
  $('hTeam').hidden=!(mode==='race'&&race.team);
  if(mode==='race'){const ord=standings();const p=ord.indexOf(player);$('hPos').textContent=t('posFmt',{p:ORD[L_()][p],n:num(8)});$('hLap').textContent=t('lapFmt',{a:num(clamp(Math.floor(player.prog/P)+1,1,LAPS)),b:num(LAPS)});
    if(race.team){const s=teamScore(ord);$('hTeam').innerHTML=[0,1].map(i=>`<span class="tm${i}">${TEAMMARK[i]} ${num(s[i])}</span>`).join('')}}
  else if(mode==='explore'){$('hPos').textContent=t('exploreHud');$('hLap').textContent=t('cardsHud',{a:num(S.cards.length),b:num(PLACES.length)})}
  if(player){$('spd').textContent=t('kmh',{n:num(Math.round(player.v*40/300))});const f=$('mFill');f.style.width=(player.stam/player.st.smax*100)+'%';f.classList.toggle('boost',player.boostT>0)}
}
function standings(){return race.order?race.order.map(i=>camels[i]):[...camels].sort((a,b)=>(a.fin!=null&&b.fin!=null)?a.fin-b.fin:(a.fin!=null?-1:b.fin!=null?1:b.prog-a.prog))}

/* ---------- loop ---------- */
let last=performance.now(),frameDt=0;
function loop(now){
  const dt=Math.min(.05,(now-last)/1000);last=now;frameDt=dt;pollPad();
  const inp=readInput();
  // an online race goes on for the others while this player looks at the pause screen; it stops only without a connection
  const online=mode==='race'&&race.net;
  if(online?!race.hold:!paused){
    if(mode==='race'||mode==='attract')updRace(dt,online&&paused?{thr:0,brk:true,steer:0,target:null,boost:false,act:false}:inp);else if(mode==='explore')updExplore(dt,inp);
    dust(dt);
    let tx,ty;
    if(mode==='attract'){const lead=camels.reduce((a,b)=>b.prog>a.prog?b:a);tx=lead.x;ty=lead.y}
    else{tx=player.x+Math.cos(player.a)*player.v*.35;ty=player.y+Math.sin(player.a)*player.v*.35}
    const k=Math.min(1,dt*4);cam.x+=(tx-cam.x)*k;cam.y+=(ty-cam.y)*k;
    updHud()}
  if(net.onFrame)net.onFrame(dt);
  render();requestAnimationFrame(loop)}

/* ---------- UI ---------- */
const screens=['lang','age','blocked','menu','setup','team','shop','set','confirm','res','pause','card'];
let prevScreen='menu';
const START={lang:'[data-lang="en"]',age:'#bAge',menu:'#bRace',setup:'#bGo',team:'#tSolo',res:'#bAgain',pause:'#bResume',card:'#bCardClose',shop:'[data-back]',set:'[data-back]',confirm:'#bResetNo'};
function show(name){cur=name||'';screens.forEach(s=>$('s-'+s).classList.toggle('on',s===name));
  const playing=(mode==='race'||mode==='explore');
  document.documentElement.dataset.iuPlaying=playing&&!name?'true':'false'; // active play time for IU Arena
  $('shade').classList.toggle('off',!name||(playing&&!name));
  $('hud').hidden=!playing||['menu','shop','set','confirm','res'].includes(name);
  $('touch').hidden=!(playing&&!name&&isTouch);$('tAct').style.display=mode==='explore'?'':'none';
  if(name!=='')$('prompt').hidden=true;else if(mode==='explore'&&nearPlace)$('prompt').hidden=false;
  if(name==='menu')renderMenu();if(name==='setup')renderSetup();if(name==='team')renderTeam();if(name==='shop')renderShop();if(name==='set')renderSet();
  document.querySelectorAll('[data-iu-start]').forEach(e=>e.removeAttribute('data-iu-start'));
  const sc=name&&START[name]&&$('s-'+name).querySelector(START[name]);if(sc)sc.setAttribute('data-iu-start','');
  if(name){const b=document.querySelector('.screen.on button:not(:disabled)');const ua=navigator.userActivation;if(b&&!isTouch&&(!ua||ua.isActive))setTimeout(()=>b.focus({preventScroll:true}),30)}}
function applyLang(){const l=L_();document.documentElement.lang=l;document.documentElement.dir=l==='ar'?'rtl':'ltr';
  document.querySelectorAll('[data-t]').forEach(e=>e.textContent=t(e.dataset.t));$('freeIn').placeholder=t('freePh');buildAge();applyView();
  if(cur==='menu')renderMenu();if(cur==='shop')renderShop();if(cur==='set')renderSet();
  if(nearPlace)$('bPrompt').textContent=t('promptFmt',{p:PT[l][nearPlace.id][0]});if(net.onLang)net.onLang()}
function buildAge(){const v=$('dA').value;$('dA').innerHTML='<option value="">\u2014</option>'+Array.from({length:99},(_,i)=>`<option value="${i+1}"${v===String(i+1)?' selected':''}>${num(i+1)}</option>`).join('')}
function renderMenu(){$('cPts').innerHTML='';const b=document.createElement('b');b.textContent=t('ptsFmt',{n:num(S.points)});$('cPts').append(b);$('cCards').textContent=t('cardsFmt',{a:num(S.cards.length),b:num(PLACES.length)})}
function renderShop(){$('shopPts').textContent=t('ptsFmt',{n:num(S.points)});
  $('shopGrid').innerHTML=UPS.map(k=>{const lv=S.up[k],c=upCost(lv),mx=lv>=10;return`<div class="up"><h3>${t('up_'+k)}</h3><p>${t('ud_'+k)}</p><div class="pips">${Array.from({length:10},(_,i)=>`<i class="${i<lv?'on':''}"></i>`).join('')}</div><p>${t('lvlFmt',{n:num(lv)})}</p><button class="btn" data-up="${k}" ${mx||S.points<c?'disabled':''}>${mx?t('maxed'):t('buyFmt',{c:num(c)})}</button></div>`}).join('')}
function renderSet(){document.querySelectorAll('[data-setlang]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.setlang===L_()));document.querySelectorAll('[data-diff]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.diff===S.diff));
  const a=age();$('chatInfo').textContent=a>=10?t('chatFree',{a:num(a)}):t('chatKid',{a:num(a)})}
let toastT=0;function toast(m){const e=$('toast');e.textContent=m;e.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>e.classList.remove('on'),1500)}
function drawPreview(id){const cv2=$('trkPrev'),c2=cv2.getContext('2d'),t2=buildTrack(id),w=cv2.width,h=cv2.height;c2.setTransform(1,0,0,1,0,0);c2.clearRect(0,0,w,h);
  const sc=Math.min((w-40)/(t2.x1-t2.x0+W),(h-30)/(t2.y1-t2.y0+W));c2.setTransform(sc,0,0,sc,w/2-(t2.x0+t2.x1)/2*sc,h/2-(t2.y0+t2.y1)/2*sc);c2.lineJoin='round';
  c2.strokeStyle='#c98f4a';c2.lineWidth=W+60;c2.stroke(t2.paths.c);c2.strokeStyle='#fff6e3';c2.lineWidth=W;c2.stroke(t2.paths.c);
  const p=ptAt(t2.S0,0,t2);c2.fillStyle='#d4202c';c2.beginPath();c2.arc(p.x,p.y,90,0,TAU);c2.fill()}
function renderTeam(){document.querySelectorAll('[data-team]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.team===S.team))}
function renderSetup(){$('setupT').textContent=t(teamRace?'team':'setupTitle');$('trkSeg').innerHTML=TRACK_IDS.map(id=>`<button class="btn" data-track="${id}" aria-pressed="${id===S.track}">${t('tr_'+id)}</button>`).join('');$('trkDesc').textContent=t('td_'+S.track);drawPreview(S.track);$('lapPts').textContent=t('lapPtsFmt',{n:num(S.laps===3?POINTS3[0]:POINTS[0])})+(S.laps===3?(L_()==='ar'?' – ':' · ')+t('lapBonus'):'');document.querySelectorAll('[data-laps]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.laps===S.laps));document.querySelectorAll('[data-sun]').forEach(b=>b.setAttribute('aria-pressed',(b.dataset.sun==='1')===!!S.sunset))}
function backBtn(){if(cur==='setup')show(teamRace?'team':'menu');else if(cur==='team')show('menu');else if(cur==='shop'||cur==='set')show(prevScreen==='res'?'res':'menu');else if(cur==='confirm')show('set');else if(cur==='card')closeCard();else if(cur==='online')show('menu')}

function startRace(){LAPS=clamp(S.laps|0,1,3);$('com').classList.remove('on');mode='race';setupRace(false,teamRace?{}:null);paused=false;$('cd').textContent='';earlyPress=false;show('');cam.x=player.x;cam.y=player.y;beep(1,.01)}
// an online team race (team.js): the room gives the track, laps, time of day and both teams
function startNetRace(o){LAPS=clamp(o.laps|0,1,3);$('com').classList.remove('on');mode='race';setupRace(false,o);paused=false;$('cd').textContent='';earlyPress=false;show('');cam.x=player.x;cam.y=player.y;beep(1,.01)}
function backdrop(name){$('com').classList.remove('on');mode='attract';setupRace(true);paused=false;$('cd').textContent='';nearPlace=null;$('prompt').hidden=true;show(name)}
function startExplore(){mode='explore';setupExplore();paused=false;nearPlace=null;show('');cam.x=player.x;cam.y=player.y}
function toMenu(){if(net.onMenu)net.onMenu();backdrop('menu')}
function pauseGame(){paused=true;show('pause')}
function resumeGame(){paused=false;show('')}
function showResults(){
  const ord=standings(),place=ord.indexOf(player),score=race.team?teamScore(ord):null,won=score&&score[player.team]>score[1-player.team],earned=ptsFor(place)+(won?TEAMBONUS:0);S.points+=earned;save();
  $('resTitle').textContent=score?(won?t('teamYou'):t('teamLose',{t:t('tm'+(1-player.team))})):place===0?t('resWin'):t('resFmt',{p:ORD[L_()][place]});
  $('resEarn').textContent=(score?t('teamRes',{p:ORD[L_()][place]})+': ':'')+t('earnFmt',{n:num(ptsFor(place))})+(won?' '+t('bonusFmt',{n:num(TEAMBONUS)}):'');
  $('resTeams').hidden=!score;if(score)$('resTeams').innerHTML=[0,1].map(i=>`<div class="tm${i}"><b>${TEAMMARK[i]} ${t('tm'+i)}</b><strong>${num(score[i])}</strong></div>`).join('');
  $('thP').textContent=t(score?'thTeam':'thPts');$('bAgain').textContent=t(race.net?'toRoom':'again');
  const tb=$('resBody');tb.innerHTML='';ord.forEach((c,i)=>{const tr=document.createElement('tr');if(c.isP)tr.className='me';[ORD[L_()][i],score?tag(c)[0]:cname(c),num(score?TEAMPTS[i]:ptsFor(i))].forEach(v=>{const td=document.createElement('td');td.textContent=v;tr.append(td)});if(score)tr.children[1].style.color=TEAMC[c.team];tb.append(tr)});
  const fs=RACEFACTS[L_()];$('resFact').textContent=fs[Math.floor(Math.random()*fs.length)];
  $('chatLog').innerHTML='';$('phr').innerHTML=PHRASES[L_()].map((p,i)=>`<button class="btn ghost" data-ph="${i}">${p}</button>`).join('');
  $('freeRow').style.display=age()>=10&&!race.net?'flex':'none'; // rooms: friendly phrases only
  prevScreen='res';show('res');
  if(!race.net)setTimeout(()=>{const w=ord[0];if(!w.isP)chatMsg(cname(w),PHRASES[L_()][2],false);else chatMsg(cname(ord[1]),PHRASES[L_()][1],false)},700);
}
function chatMsg(who,txt,mine){const d=document.createElement('div');if(mine)d.className='mine';const b=document.createElement('b');b.textContent=who+': ';d.append(b,document.createTextNode(txt));$('chatLog').append(d);$('chatLog').scrollTop=1e6}
function cpuReply(){const others=camels.filter(c=>!c.isP);const c=others[Math.floor(Math.random()*others.length)];const ph=PHRASES[L_()];setTimeout(()=>chatMsg(cname(c),ph[Math.floor(Math.random()*ph.length)],false),800)}
let cardPlace=null;
function openCard(p){cardPlace=p;paused=true;const[n,f]=PT[L_()][p.id];$('cardName').textContent=n;$('cardFact').textContent=f;const got=S.cards.includes(p.id);const b=$('bCollect');b.textContent=got?t('collected'):t('collectFmt');b.disabled=got;$('bRaceNow').style.display=p.id==='track'?'':'none';show('card')}
function closeCard(){paused=false;show('')}

document.querySelectorAll('[data-lang]').forEach(b=>b.onclick=()=>{S.lang=b.dataset.lang;save();applyLang();show('age')});
document.querySelectorAll('[data-setlang]').forEach(b=>b.onclick=()=>{S.lang=b.dataset.setlang;save();applyLang()});
document.querySelectorAll('[data-diff]').forEach(b=>b.onclick=()=>{S.diff=b.dataset.diff;save();renderSet()});
document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>setView(b.dataset.view));$('bView').onclick=()=>{toggleView();$('bView').blur()};
document.querySelectorAll('[data-back]').forEach(b=>b.onclick=backBtn);
$('bAge').onclick=()=>{const a=+$('dA').value;const e=$('ageErr');
  if(!a){e.textContent=t('ageErrFull');return}
  e.textContent='';S.ageSet={a,t:Date.now()};S.dob=null;save();route()};
$('bRace').onclick=()=>{teamRace=false;show('setup')};$('bTeam').onclick=()=>show('team');$('tSolo').onclick=()=>{teamRace=true;show('setup')};
document.querySelectorAll('[data-team]').forEach(b=>b.onclick=()=>{S.team=+b.dataset.team;save();renderTeam()});
$('bGo').onclick=startRace;
$('trkSeg').onclick=e=>{const b=e.target.closest('[data-track]');if(!b)return;S.track=b.dataset.track;save();renderSetup();const nb=document.querySelector(`[data-track="${S.track}"]`);if(nb&&!isTouch)nb.focus()};
document.querySelectorAll('[data-laps]').forEach(b=>b.onclick=()=>{S.laps=+b.dataset.laps;save();renderSetup()});
document.querySelectorAll('[data-sun]').forEach(b=>b.onclick=()=>{S.sunset=b.dataset.sun==='1';save();renderSetup()});$('bExplore').onclick=startExplore;
$('bShop').onclick=()=>{prevScreen='menu';show('shop')};$('bSet').onclick=()=>{prevScreen='menu';show('set')};
$('bShop2').onclick=()=>{prevScreen='res';show('shop')};
$('shopGrid').onclick=e=>{const b=e.target.closest('[data-up]');if(!b)return;const k=b.dataset.up,c=upCost(S.up[k]);if(S.points>=c&&S.up[k]<10){S.points-=c;S.up[k]++;save();renderShop();beep(660,.12);const nb=document.querySelector(`[data-up="${k}"]`);if(nb&&!nb.disabled&&!isTouch)nb.focus()}};
$('bReset').onclick=()=>show('confirm');$('bResetNo').onclick=()=>show('set');
$('bResetYes').onclick=()=>{S.points=0;S.cards=[];UPS.forEach(k=>S.up[k]=0);save();show('set')};
$('bAgain').onclick=()=>race.net&&net.again?net.again():startRace();$('bMenu2').onclick=toMenu;
$('bPause').onclick=pauseGame;$('bResume').onclick=resumeGame;$('bQuit').onclick=toMenu;
$('phr').onclick=e=>{const b=e.target.closest('[data-ph]');if(!b)return;if(race.net){if(!net.say||!net.say(+b.dataset.ph))return}else cpuReply();chatMsg(t('you'),PHRASES[L_()][+b.dataset.ph],true)};
const sendFree=()=>{const v=$('freeIn').value.trim();if(!v||age()<10)return;chatMsg(t('you'),v,true);$('freeIn').value='';cpuReply()};
$('bSend').onclick=sendFree;$('freeIn').addEventListener('keydown',e=>{if(e.key==='Enter')sendFree()});
$('bPrompt').onclick=()=>{if(nearPlace)openCard(nearPlace)};
$('bCollect').onclick=()=>{if(cardPlace&&!S.cards.includes(cardPlace.id)){S.cards.push(cardPlace.id);S.points+=20;save();beep(880,.15);toast('+'+num(20));openCard(cardPlace)}};
$('bCardClose').onclick=closeCard;$('bRaceNow').onclick=()=>{teamRace=false;startRace()};

function route(){applyLang();if(!S.lang)return show('lang');if(!S.dob&&!S.ageSet)return show('age');if(age()<7)return show('blocked');toMenu()}

let bootDone;const bootP=new Promise(r=>bootDone=r);
async function boot(d){await load(d);window.claude?.hot?.snapshot?.(()=>({save:S}));resize();setupRace(true);const l=camels[0];cam.x=l.x;cam.y=l.y;route();bootDone();requestAnimationFrame(t=>{last=t;loop(t)})}
globalThis.NajmGame={net,t,L_,num,age,toast,show,screens,startExplore,toMenu,makeCamel,COLORS,beep,isTouch,bootP,get player(){return player},get mode(){return mode},get cur(){return cur},
  // for view3d.js: read-only access to what the game draws
  startNetRace,backdrop,chatMsg,renderSetup,tag,sunNow,near,TRACK_IDS,PHRASES,TEAMGRID,TEAMC,TEAMMARK,bubble,
  gfx,cname,ptAt,calm,pill,g,PLACES,PT,W,EW,EH,SEA,WADI,FALAJ,EPALMS,DUNES,RED,FRANK,BABY,TPALMS,CROWD,OBST,WALLS,buildTrack,
  get S(){return S},get T(){return T},get S0(){return S0},get SAND(){return SAND},get DATES(){return DATES},get camels(){return camels},get farm(){return farm},get cars(){return cars},get parts(){return parts},get race(){return race},get gp(){return gp},get size(){return[VW,VH,dpr]}};
/* Test hooks used by IU Arena's automatic checks. They only observe the real game. */
globalThis.IUArenaTest={
  async state(){await bootP;let s='screen:'+(cur||'play')+';mode:'+mode;if(in3d())s+=';view:3d';if(mode==='race')s+=';race:'+race.state+';track:'+T.id+(race.team?';team':'');if(cur==='age'&&$('ageErr').textContent)s+=';ageError';return s},
  async save(){await bootP;return await save()},
  async progress(){await bootP;return JSON.stringify({lang:S.lang,age:S.ageSet?S.ageSet.a:null,points:S.points,up:UPS.map(k=>S.up[k]).join('.'),cards:S.cards.slice().sort().join('.'),diff:S.diff,laps:S.laps,sunset:S.sunset,track:S.track,view:S.view,team:S.team})}
};
const H=window.claude?.hot;H&&H.ready?H.ready(boot):boot(window.claude?.hot?.data??{});
}

/* Najm Al Sahra: the optional 3D view, with the camera behind the camel.
   It only draws. The rules, speeds, points, saves and online rooms are those of game.js, so 2D and 3D are the same game.
   Game x,y become 3D x,z; y is height. About 25 units are 1 metre. Uses vendor/three.min.js (three.js, MIT). */
{
const G = globalThis.NajmGame, X = globalThis.THREE
if (G && X) {
const TAU = Math.PI * 2, clamp = (v, a, b) => v < a ? a : v > b ? b : v
const angDiff = (t, a) => { let d = (t - a) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; return d }
const $ = i => document.getElementById(i), cv = $('cv'), cv3 = $('cv3')
const { W, SEA, EH } = G
let sd = 7; const rnd = () => (sd = sd * 16807 % 2147483647) / 2147483647

/* ---------- building shapes: everything still is merged into a few coloured meshes ---------- */
const BOX = new X.BoxGeometry(1, 1, 1).toNonIndexed(), SPH = new X.SphereGeometry(1, 14, 10).toNonIndexed(), SPHMID = new X.SphereGeometry(1, 9, 6).toNonIndexed(), SPHLOW = new X.SphereGeometry(1, 7, 5).toNonIndexed()
const col = new X.Color(), v3 = new X.Vector3(), UV = 260
class Mold {
  constructor() { this.p = []; this.n = []; this.c = []; this.u = []; this.m = new X.Matrix4(); this.st = [] }
  // everything built inside fn is placed at x,y,z and turned by ry
  at(x, y, z, ry, fn, s = 1) { this.st.push(this.m.clone()); this.m.multiply(new X.Matrix4().compose(new X.Vector3(x, y, z), new X.Quaternion().setFromEuler(new X.Euler(0, ry, 0)), new X.Vector3(s, s, s))); fn(); this.m = this.st.pop() }
  geo(geo, hex, x, y, z, sx, sy, sz, rx = 0, ry = 0, rz = 0) {
    const m = this.m.clone().multiply(new X.Matrix4().compose(new X.Vector3(x, y, z), new X.Quaternion().setFromEuler(new X.Euler(rx, ry, rz)), new X.Vector3(sx, sy, sz)))
    const nm = m.clone().invert().transpose(), P = geo.attributes.position, N = geo.attributes.normal; col.set(hex)
    for (let i = 0; i < P.count; i++) {
      v3.fromBufferAttribute(P, i).applyMatrix4(m); this.p.push(v3.x, v3.y, v3.z); this.u.push(v3.x / UV, v3.z / UV)
      v3.fromBufferAttribute(N, i).transformDirection(nm); this.n.push(v3.x, v3.y, v3.z); this.c.push(col.r, col.g, col.b)
    }
    return this
  }
  box(x, y, z, w, h, d, hex, ry = 0, rz = 0, rx = 0) { return this.geo(BOX, hex, x, y, z, w, h, d, rx, ry, rz) }     // x,y,z = centre
  ell(x, y, z, rx, ry, rz, hex, tz = 0, ty = 0) { return this.geo(Math.max(rx, ry, rz) < 3 ? SPHLOW : Math.max(rx, ry, rz) < 10 ? SPHMID : SPH, hex, x, y, z, rx, ry, rz, 0, ty, tz) }
  cyl(x, y, z, rt, rb, h, hex, rx = 0, rz = 0, seg = 10, open = false) { return this.geo(new X.CylinderGeometry(rt, rb, h, seg, 1, open).toNonIndexed(), hex, x, y, z, 1, 1, 1, rx, 0, rz) }
  // a limb between two points
  bar(a, b, ra, rb, hex, seg = 8) {
    const A = new X.Vector3(...a), B = new X.Vector3(...b), d = B.clone().sub(A), len = d.length() || 1, q = new X.Quaternion().setFromUnitVectors(new X.Vector3(0, 1, 0), d.normalize()), e = new X.Euler().setFromQuaternion(q), c = A.add(B).multiplyScalar(.5)
    return this.geo(new X.CylinderGeometry(rb, ra, len, seg).toNonIndexed(), hex, c.x, c.y, c.z, 1, 1, 1, e.x, e.y, e.z)
  }
  tri(a, b, c, hex, up = false) {
    const A = new X.Vector3(...a).applyMatrix4(this.m), B = new X.Vector3(...b).applyMatrix4(this.m), D = new X.Vector3(...c).applyMatrix4(this.m)
    const n = B.clone().sub(A).cross(D.clone().sub(A)).normalize(); let L = [A, B, D]; if (up && n.y < 0) { n.negate(); L = [A, D, B] }
    col.set(hex); for (const q of L) { this.p.push(q.x, q.y, q.z); this.n.push(n.x, n.y, n.z); this.c.push(col.r, col.g, col.b); this.u.push(q.x / UV, q.z / UV) }
  }
  quad(a, b, c, d, hex, up = false) { this.tri(a, b, c, hex, up); this.tri(a, c, d, hex, up) }
  disc(x, y, z, rx, rz, hex, a = 0, seg = 28) { const ca = Math.cos(a), sa = Math.sin(a), pt = i => { const t = i / seg * TAU, px = Math.cos(t) * rx, pz = Math.sin(t) * rz; return [x + px * ca - pz * sa, y, z + px * sa + pz * ca] }; for (let i = 0; i < seg; i++) this.tri([x, y, z], pt(i), pt(i + 1), hex, true) }
  geometry() { const g = new X.BufferGeometry(); for (const [k, a, n] of [['position', this.p, 3], ['normal', this.n, 3], ['color', this.c, 3], ['uv', this.u, 2]]) g.setAttribute(k, new X.BufferAttribute(new Float32Array(a), n)); return g }
  mesh(mat, cast = true, receive = true) { const m = new X.Mesh(this.geometry(), mat); m.castShadow = cast; m.receiveShadow = receive; m.matrixAutoUpdate = true; return m }
}

/* ---------- materials and drawn textures (no image files) ---------- */
let M = null
function texture(w, h, paint, rep) { const c = document.createElement('canvas'); c.width = w; c.height = h; paint(c.getContext('2d'), w, h); const t = new X.CanvasTexture(c); t.colorSpace = X.SRGBColorSpace; if (rep) t.wrapS = t.wrapT = X.RepeatWrapping; t.anisotropy = 4; return t }
function materials() {
  const sand = texture(256, 256, (c, w, h) => {
    c.fillStyle = '#f4f4f4'; c.fillRect(0, 0, w, h)
    for (let i = 0; i < 2600; i++) { c.fillStyle = rnd() < .5 ? 'rgba(255,255,255,.5)' : 'rgba(150,120,90,.16)'; c.fillRect(rnd() * w, rnd() * h, 1.6, 1.6) }
    for (let k = 0; k < 8; k++) for (const [dy, s] of [[0, 'rgba(150,100,50,.20)'], [3, 'rgba(255,255,255,.5)']]) { c.strokeStyle = s; c.lineWidth = 2.5; c.beginPath(); for (let x = 0; x <= w; x += 8) { const y = k * 32 + 12 + dy + Math.sin(x / w * TAU * 2 + k * 1.7) * 6; x ? c.lineTo(x, y) : c.moveTo(x, y) } c.stroke() }
  }, true)
  const water = texture(256, 256, (c, w, h) => { c.fillStyle = '#fff'; c.fillRect(0, 0, w, h); for (let i = 0; i < 40; i++) { c.fillStyle = i % 2 ? 'rgba(20,90,130,.16)' : 'rgba(255,255,255,.9)'; c.beginPath(); c.ellipse(20 + rnd() * (w - 60), rnd() * h, 10 + rnd() * 20, 2 + rnd() * 2, 0, 0, TAU); c.fill() } for (let i = 0; i < 26; i++) { c.fillStyle = 'rgba(30,110,150,.2)'; c.beginPath(); c.ellipse(20 + rnd() * (w - 40), rnd() * h, 14, 5, 0, 0, TAU); c.fill() } }, true)
  const L = o => new X.MeshLambertMaterial(Object.assign({ vertexColors: true }, o))
  M = { solid: L({}), leaf: L({ side: X.DoubleSide }), rock: L({ flatShading: true }), sand: L({ map: sand }), sea: L({ map: water }), inst: new X.MeshLambertMaterial({}), glow: new X.MeshBasicMaterial({ vertexColors: true }) }
}

/* ---------- things found in both worlds ---------- */
let palmGeo = null
function palms(list, hAt = () => 0) {
  if (!palmGeo) {
    const m = new Mold(); let y = 0, x = 0
    for (let i = 0; i < 8; i++) { const nx = x + 1 + i * .55; m.bar([x, y, 0], [nx, y + 22, 0], 8 - i * .4, 6.6 - i * .35, i % 2 ? '#8a5a2e' : '#9b6a3a', 7); x = nx; y += 21 }
    for (let k = 0; k < 11; k++) {
      const a = k / 11 * TAU + .2, ca = Math.cos(a), sa = Math.sin(a), hex = k % 2 ? '#2f8a3a' : '#43a94e', up = k % 2 ? 26 : 14
      const P = [0, .25, .5, .75, 1].map(t => [t * 82, y + up * Math.sin(t * 2.2) - t * t * 44, 13 * Math.sin(Math.min(1, t * 1.25 + .12) * Math.PI) + .6])
      const at = (r, h, o) => [x + ca * r - sa * o, h, sa * r + ca * o]
      for (let j = 0; j < 4; j++) { const [r0, h0, w0] = P[j], [r1, h1, w1] = P[j + 1]; for (const s of [-1, 1]) m.quad(at(r0, h0, 0), at(r1, h1, 0), at(r1, h1 - w1 * .45, s * w1), at(r0, h0 - w0 * .45, s * w0), hex, true) }
    }
    for (let k = 0; k < 6; k++) m.ell(x + Math.cos(k * 1.05) * 9, y - 7, Math.sin(k * 1.05) * 9, 4, 6.5, 4, k % 2 ? '#b5561e' : '#e0a030')
    palmGeo = m.geometry()
  }
  const im = new X.InstancedMesh(palmGeo, M.leaf, list.length), q = new X.Quaternion()
  list.forEach(([px, py, s], i) => im.setMatrixAt(i, new X.Matrix4().compose(new X.Vector3(px, hAt(px, py) - 2, py), q.setFromEuler(new X.Euler(0, i * 2.4, 0)), new X.Vector3(s, s * (.92 + (i % 5) * .04), s))))
  im.castShadow = true; im.receiveShadow = true; return im
}
function flag(m, x, y, z, s = 1, h = 95) {            // Omani flag colours, as in the 2D view
  m.cyl(x, y + h / 2, z, 1.6 * s, 2 * s, h, '#6b4a2c'); const w = 46 * s, t = y + h
  m.box(x + w / 2, t - 4.5 * s, z, w, 9 * s, 1.4, '#ffffff'); m.box(x + w / 2, t - 14 * s, z, w, 10 * s, 1.4, '#d4202c'); m.box(x + w / 2, t - 23.5 * s, z, w, 9 * s, 1.4, '#1f8a3b')
  m.box(x + 6.5 * s, t - 14 * s, z, 13 * s, 28 * s, 2, '#d4202c'); m.ell(x + 6.5 * s, t - 5 * s, z, 2.6 * s, 2.6 * s, 1.6, '#ffffff')
}
// an Omani in a dishdasha and kumma cap (1.75 m)
function person(m, x, y, z, ry, robe = '#fdfaf2', sit = false, cap = '#ffffff', band = '#d4202c') {
  m.at(x, y, z, ry, () => {
    const b = sit ? 6 : 0
    if (sit) { m.ell(3, 5, 0, 11, 5, 10, robe); m.cyl(0, 16, 0, 5, 7.5, 18, robe) } else m.cyl(0, 17, 0, 5, 7.5, 34, robe)
    const t = sit ? 25 : 34; m.bar([0, t - 1, -5], [5, t - 14, -7.5], 2.4, 2, robe, 6); m.bar([0, t - 1, 5], [5, t - 14, 7.5], 2.4, 2, robe, 6)
    m.ell(.4, t + 5 + b * .1, 0, 4.4, 5, 4.2, '#a9713f'); m.cyl(0, t + 9.4, 0, 4.1, 4.5, 4.4, cap); m.cyl(0, t + 8.2, 0, 4.7, 4.7, 1.2, band)
  })
}
function fort(m, x, z) {
  m.at(x, 0, z, 0, () => {
    m.box(0, .6, 0, 300, 1.2, 300, '#e8c99c')
    for (const [px, pz, w, d] of [[0, -140, 300, 22], [-140, 0, 22, 300], [140, 0, 22, 300], [-92, 140, 116, 22], [92, 140, 116, 22]]) m.box(px, 42, pz, w, 84, d, '#cfa274')
    m.box(0, 74, 140, 70, 26, 26, '#c4966a'); m.box(0, 31, 143, 62, 62, 8, '#5a3420'); for (const k of [-18, 0, 18]) m.box(k, 31, 148, 2.4, 58, 2, '#8a5a2e'); for (const k of [14, 30, 46]) m.box(0, k, 148, 58, 2.4, 2, '#d9a441')
    for (let i = -132; i <= 132; i += 24) for (const [px, pz] of [[i, -140], [i, 140], [-140, i], [140, i]]) m.box(px, 90, pz, 12, 14, 12, '#cfa274')
    for (const [px, pz] of [[-150, -150], [150, -150], [-150, 150], [150, 150]]) {
      m.cyl(px, 62, pz, 42, 50, 124, '#c08f60', 0, 0, 18); m.cyl(px, 125, pz, 47, 43, 10, '#d9b083', 0, 0, 18)
      for (let k = 0; k < 10; k++) { const a = k / 10 * TAU; m.box(px + Math.cos(a) * 42, 136, pz + Math.sin(a) * 42, 11, 14, 11, '#d9b083', -a) }
      for (let k = 0; k < 6; k++) { const a = k / 6 * TAU + .3; m.box(px + Math.cos(a) * 45.5, 78, pz + Math.sin(a) * 45.5, 4, 16, 6, '#5a3420', -a) }
    }
    m.box(-20, 74, -20, 130, 148, 120, '#d9b083'); m.box(-20, 151, -20, 138, 8, 128, '#c4966a'); for (let i = -72; i <= 40; i += 28) { m.box(i, 100, 41, 12, 24, 3, '#5a3420'); m.box(i, 62, 41, 10, 18, 3, '#5a3420') }
    flag(m, -20, 150, -20, 1.5, 110)
  })
}
function rockAt(m, x, z, s, r, tone = ['#a58d79', '#97806c']) {
  for (const [ox, oz, k, h] of [[0, 0, 1, 1], [26, 14, .55, .7], [-24, 18, .5, .6]]) { const g = SPHLOW.clone(), P = g.attributes.position; for (let i = 0; i < P.count; i++) { const a = P.getX(i), b = P.getY(i), c = P.getZ(i), j = 1 + .2 * Math.sin(a * 7 + b * 5 + r) * Math.cos(c * 6 + r); P.setXYZ(i, a * j, b * j, c * j) } m.geo(g, tone[k === 1 ? 0 : 1], x + ox * s, 6 * s * h, z + oz * s, 40 * s * k, 38 * s * h, 32 * s * k, 0, r + ox, 0) }
}
function horizon(cx, cz, rad, hexes, skipSea) {        // far-away dunes and mountains
  const m = new Mold(), n = 120
  for (let L = 0; L < hexes.length; L++) {
    const R = rad + L * 900, H = i => (130 + L * 170) * (1 + .55 * Math.sin(i / n * TAU * 7 + L * 2) + .4 * Math.sin(i / n * TAU * 17 + L) + .25 * Math.sin(i / n * TAU * 31))
    for (let i = 0; i < n; i++) { const P = k => { const a = k / n * TAU; return [cx + Math.cos(a) * R, cz + Math.sin(a) * R] }, [ax, az] = P(i), [bx, bz] = P(i + 1); if (skipSea && Math.max(ax, bx) > SEA) continue; m.quad([ax, -40, az], [bx, -40, bz], [bx, Math.max(20, H((i + 1) % n)), bz], [ax, Math.max(20, H(i)), az], hexes[L]) }
  }
  const h = m.mesh(M.leaf, false, false); return h
}
function bannerTex() {
  return texture(1024, 160, (c, w, h) => { const p = () => { c.fillStyle = '#d4202c'; c.fillRect(0, 0, w, h); c.fillStyle = '#fff'; c.fillRect(0, 0, w, 12); c.fillStyle = '#1f8a3b'; c.fillRect(0, h - 12, w, 12); c.fillStyle = '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = "800 70px 'Baloo Bhaijaan 2',system-ui,sans-serif"; c.fillText('نجم الصحراء', w * .25, h / 2 + 4); c.fillText('Najm Al Sahra', w * .74, h / 2 + 4) }; p(); c.canvas._again = p })
}

/* ---------- the race world ---------- */
function buildRace(T) {
  const g = new X.Group(), S0 = G.S0, m = new Mold(), s = new Mold(), rk = new Mold(), solids = [], n = T.n
  const base = { oval: '#efc172', wadi: '#e6bd80', dunes: '#f0b866', fort: '#efc172' }[T.theme], infield = { oval: '#ebb965', wadi: '#dcb27a', dunes: '#eeb060', fort: '#e9be72' }[T.theme]
  const cx = (T.x0 + T.x1) / 2, cz = (T.y0 + T.y1) / 2
  s.quad([cx - 7000, 0, cz - 7000], [cx + 7000, 0, cz - 7000], [cx + 7000, 0, cz + 7000], [cx - 7000, 0, cz + 7000], base, true)
  const at = (i, o, y) => { i = (i + n) % n; return [T.xs[i] - Math.sin(T.as[i]) * o, y, T.ys[i] + Math.cos(T.as[i]) * o] }
  const band = (mm, o0, o1, y, hex, from = 0, to = n, step = 2) => { for (let i = from; i < to; i += step) { const j = Math.min(i + step, to); mm.quad(at(i, o0, y), at(j, o0, y), at(j, o1, y), at(i, o1, y), hex, true) } }
  // infield
  { const pts = []; for (let i = 0; i < n; i += 3) { const p = at(i, -W / 2 - 10, 0); pts.push(new X.Vector2(p[0], p[2])) } for (const [a, b, c] of X.ShapeUtils.triangulateShape(pts, [])) s.tri([pts[a].x, .5, pts[a].y], [pts[b].x, .5, pts[b].y], [pts[c].x, .5, pts[c].y], infield, true) }
  band(m, W / 2 + 35, W / 2 + 109, .7, '#a39484'); for (let i = 0; i < n; i += 5) band(m, W / 2 + 70.5, W / 2 + 73.5, 1.3, '#f3efe8', i, Math.min(n, i + 2), 1)
  band(s, -W / 2 - 13, W / 2 + 13, 1.1, '#c98f4a'); band(s, -W / 2, W / 2, 1.8, '#f7dba6'); for (const o of [-90, -60, -30, 30, 60, 90]) band(s, o - 1.2, o + 1.2, 2.3, '#e8c386')
  for (const o of G.SAND) { s.disc(o.x, 2.7, o.y, o.rx, o.ry, '#dca45a', o.a); s.disc(o.x, 3.2, o.y, o.rx * .72, o.ry * .66, '#e6b26c', o.a) }
  // rails: posts and two bars on both sides
  for (const o of [W / 2 + 4, -W / 2 - 4]) {
    for (let i = 0; i < n; i += 2) { const j = i + 2; for (const [y0, y1] of [[13, 16.5], [24, 28.5]]) { m.quad(at(i, o - 1.4, y0), at(j, o - 1.4, y0), at(j, o - 1.4, y1), at(i, o - 1.4, y1), '#ffffff'); m.quad(at(j, o + 1.4, y0), at(i, o + 1.4, y0), at(i, o + 1.4, y1), at(j, o + 1.4, y1), '#ffffff'); m.quad(at(i, o - 1.4, y1), at(j, o - 1.4, y1), at(j, o + 1.4, y1), at(i, o + 1.4, y1), '#ffffff', true) } }
    for (let i = 0; i < n; i += 4) { const p = at(i, o, 0); m.box(p[0], 15, p[2], 4, 30, 4, '#8a5a2e', -T.as[i]) }
  }
  // start and finish: chequered line and an arch
  { const p = G.ptAt(S0, 0); m.at(p.x, 0, p.y, -p.a, () => {
    for (let z = -W / 2, i = 0; z < W / 2; z += 14, i++) { m.quad([-8, 2.9, z], [0, 2.9, z], [0, 2.9, z + 14], [-8, 2.9, z + 14], i % 2 ? '#222222' : '#ffffff', true); m.quad([0, 2.9, z], [8, 2.9, z], [8, 2.9, z + 14], [0, 2.9, z + 14], i % 2 ? '#ffffff' : '#222222', true) }
    for (const k of [-1, 1]) { m.box(0, 82, k * (W / 2 + 20), 12, 164, 12, '#d4202c'); m.box(0, 5, k * (W / 2 + 20), 24, 10, 24, '#ffffff'); m.ell(0, 168, k * (W / 2 + 20), 8, 8, 8, '#f2a516') } })
    const tx = bannerTex(), bm = new X.MeshLambertMaterial({ map: tx, side: X.DoubleSide }), hold = new X.Group(); hold.position.set(p.x, 0, p.y); hold.rotation.y = -p.a
    for (const k of [-1, 1]) { const b = new X.Mesh(new X.PlaneGeometry(W + 40, 40), bm); b.position.set(k * 1.5, 140, 0); b.rotation.y = k * Math.PI / 2; b.castShadow = true; hold.add(b) } g.add(hold); g.userData.banner = tx }
  // grandstand with a crowd
  { const p = G.ptAt(S0, W / 2 + 125), st = new Mold()
    for (let k = 0; k < 6; k++) st.box(0, 6 + k * 5.5, 14 + k * 12, 1000, 12 + k * 11, 12.4, k % 2 ? '#e2d9c8' : '#efe8da')
    st.box(0, 48, 88, 1000, 96, 6, '#d8ccb6'); for (let i = 0; i < 20; i++) st.box(-475 + i * 50, 116, 48, 50, 4, 100, i % 2 ? '#d4202c' : '#ffffff', 0, 0, .1); for (let i = 0; i <= 5; i++) st.box(-496 + i * 198.4, 56, 6, 5, 112, 5, '#8a5a2e')
    flag(st, -540, 0, 0, 1.4, 150); flag(st, 516, 0, 0, 1.4, 150)
    const sm = st.mesh(M.solid); sm.position.set(p.x, 0, p.y); sm.rotation.y = -p.a; g.add(sm)
    const bm = new Mold(); bm.cyl(0, 9, 0, 4.6, 6.4, 20, '#ffffff'); const hm = new Mold(); hm.ell(0, 24, 0, 4, 4.8, 4, '#a9713f'); hm.cyl(0, 28.4, 0, 3.8, 4.2, 4, '#ffffff')
    const N = G.CROWD.length, body = new X.InstancedMesh(bm.geometry(), M.solid, N), head = new X.InstancedMesh(hm.geometry(), M.solid, N), mt = new X.Matrix4()
    G.CROWD.forEach((c, i) => { const k = clamp(Math.floor((c.y - 20) / 11), 0, 5); mt.makeTranslation(c.x, 11 + k * 11, 14 + k * 12); body.setMatrixAt(i, mt); head.setMatrixAt(i, mt); body.setColorAt(i, col.set(c.c)) })
    const crowd = new X.Group(); crowd.add(body, head); crowd.position.copy(sm.position); crowd.rotation.y = -p.a; g.add(crowd); g.userData.crowd = crowd
    solids.push({ x: p.x, z: p.y, a: p.a, x0: -505, x1: 505, z0: 0, z1: 100, h: 125 }) }
  // warning boards on sharp corners
  for (const o of T.corners) m.at(o.x, 0, o.y, -o.a, () => { m.box(0, 26, 0, 38, 20, 3, '#d4202c'); m.box(-14, 9, 0, 3, 18, 3, '#6b4a2c'); m.box(14, 9, 0, 3, 18, 3, '#6b4a2c'); for (const k of [-10, 6]) for (const f of [-1, 1]) { m.box(k + 3, 29.5, f * 2, 9, 3.4, 1, '#ffffff', 0, -.75); m.box(k + 3, 23.5, f * 2, 9, 3.4, 1, '#ffffff', 0, .75) } })
  const pl = []
  if (T.theme === 'oval') { for (const [r, h, y] of [[170, '#f8d68e', 1], [110, '#e9a184', 1.6]]) for (let k = 0; k < 2; k++) m.box(0, y - .4 + k * .1, 0, r * 1.4, 1, r * 1.4, h, k * Math.PI / 4); pl.push(...G.TPALMS) }
  if (T.fort) { fort(m, T.fort[0], T.fort[1]); solids.push({ x: T.fort[0], z: T.fort[1], a: 0, x0: -200, x1: 200, z0: -200, z1: 200, h: 140 }) }
  for (const o of T.deco) { if (o.k === 'palm') pl.push([o.x, o.y, o.s]); else if (o.k === 'rock') { rockAt(rk, o.x, o.y, o.s * 1.7, o.r); solids.push({ x: o.x, z: o.y, r: 60 * o.s, h: 70 * o.s }) } else { s.geo(SPH, '#f0c27a', o.x, -4, o.y, 150 * o.s, 58 * o.s, 95 * o.s, 0, -o.r, 0); solids.push({ x: o.x, z: o.y, r: 95 * o.s, h: 50 * o.s }) } }
  if (pl.length) g.add(palms(pl))
  g.add(s.mesh(M.sand, false), m.mesh(M.solid)); if (rk.p.length) g.add(rk.mesh(M.rock))
  g.add(horizon(cx, cz, 4600, T.theme === 'wadi' ? ['#c9a27c', '#b08a72'] : ['#e8bd7c', '#cfa184']))
  // the owners' cars, and dates on the track
  const c = new Mold(); c.box(0, 13, 0, 50, 13, 24, '#fdfdfb'); c.box(-4, 24, 0, 32, 11, 21, '#fdfdfb'); c.box(12.5, 23.5, 0, 1.5, 9, 18, '#38424a'); c.box(-20.4, 23.5, 0, 1.5, 9, 18, '#38424a'); for (const z of [-10.7, 10.7]) { c.box(-4, 24, z, 26, 7, .8, '#38424a'); c.box(0, 13, z * 1.13, 48, 3, .8, '#d4202c') } for (const x of [-15, 15]) for (const z of [-11, 11]) c.cyl(x, 6.5, z, 6.5, 6.5, 5, '#2b2b2b', Math.PI / 2, 0, 14); for (const z of [-8, 8]) c.box(25, 15, z, 1.4, 4, 5, '#ffe9a8')
  const cg = c.geometry(); g.userData.cars = [0, 1, 2].map(() => { const k = new X.Mesh(cg, M.solid); k.castShadow = true; g.add(k); return k })
  const d = new Mold(); for (let k = 0; k < 7; k++) d.ell(Math.cos(k * .9) * 6, 2 + (k % 3) * 6, Math.sin(k * .9) * 6, 4.4, 6.4, 4.4, k % 2 ? '#7a3516' : '#9b4a1e'); d.cyl(0, 21, 0, 1.2, 1.6, 14, '#3fa34a'); for (const a of [0, 2.1, 4.2]) d.geo(SPH, '#3fa34a', Math.cos(a) * 9, 26, Math.sin(a) * 9, 10, 1.6, 4, 0, -a, 0)
  const dg = d.geometry(); g.userData.dates = G.DATES.map(o => { const k = new X.Mesh(dg, M.solid); k.castShadow = true; k.position.set(o.x, 14, o.y); g.add(k); return k })
  g.userData.solids = solids; g.userData.hAt = () => 1.8; return g
}

/* ---------- the explore world: ground height first ---------- */
const segD = (px, py, L) => { let b = 1e9; for (let i = 1; i < L.length; i++) { const [ax, ay] = L[i - 1], [bx, by] = L[i], dx = bx - ax, dy = by - ay, t = clamp(((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy), 0, 1); b = Math.min(b, Math.hypot(px - ax - dx * t, py - ay - dy * t)) } return b }
const bump = (x, y, [cx, cy, r, a]) => { const dx = x - cx, dy = y - cy, ca = Math.cos(a), sa = Math.sin(a), u = (dx * ca + dy * sa) / (r * 1.35), v = (-dx * sa + dy * ca) / (r * 1.05), q = u * u + v * v; return q < 1 ? r * .34 * (1 - q) * (1 - q) : 0 }
const GX0 = -500, GY0 = -1100, GS = 25, GNX = 172, GNY = 172; let HG = null
function rawH(x, y) {
  let h = 0; for (const d of G.DUNES) h = Math.max(h, bump(x, y, d)); for (const d of G.RED) h = Math.max(h, bump(x, y, d))
  const w = segD(x, y, G.WADI); if (w < 70 && y > 290) h -= 12 * (1 - (w / 70) ** 2)
  if (x > SEA - 80) h -= (x - SEA + 80) * .16
  const e = 235 + 35 * Math.sin(x / 210) + 20 * Math.sin(x / 83); if (y < e) { const t = e - y; h += t * .5 + Math.min(1, t / 160) * (90 * Math.abs(Math.sin(x / 170 + y / 260)) + 70 * Math.abs(Math.sin(x / 97 - y / 130)) + 40 * Math.abs(Math.sin(x / 41 + y / 59))) * Math.min(3, 1 + t / 400) }
  return x > SEA + 40 && y < e ? h * Math.max(0, 1 - (x - SEA - 40) / 250) - 20 : h
}
function ground(x, y) {
  const fx = clamp((x - GX0) / GS, 0, GNX - 1.001), fy = clamp((y - GY0) / GS, 0, GNY - 1.001), i = Math.floor(fx), j = Math.floor(fy), u = fx - i, v = fy - j, k = j * GNX + i, a = HG[k], b = HG[k + 1], c = HG[k + GNX], d = HG[k + GNX + 1]
  return u + v < 1 ? a + (b - a) * u + (c - a) * v : d + (c - d) * (1 - u) + (b - d) * (1 - v)          // same two triangles as the mesh
}
function khanjar(m, x, y, z, s) { m.at(x, y, z, 0, () => { m.box(0, 7, 0, 5, 7, 2.4, '#e6e9ec'); m.box(0, 11, 0, 8, 2.4, 3, '#f2b632'); m.box(0, 2.6, 0, 8, 2.2, 3, '#f2b632'); m.bar([0, 2, 0], [1, -6, 0], 2.6, 2.4, '#e6e9ec', 6); m.bar([1, -6, 0], [6, -11, 0], 2.4, 1.6, '#dfe3e7', 6); m.bar([6, -11, 0], [12, -11, 0], 1.6, .8, '#f2b632', 6) }, s) }
function awning(m, x, z, w, d, h, c1, c2, n = 6) { for (let k = 0; k < n; k++) { const x0 = x + k * w / n, x1 = x0 + w / n, hx = k % 2 ? c2 : c1; m.quad([x0, h + 12, z], [x1, h + 12, z], [x1, h, z + d], [x0, h, z + d], hx, true); m.quad([x0, h, z + d], [x1, h, z + d], [x1, h - 8, z + d], [x0, h - 8, z + d], hx) } for (const [a, b, t] of [[0, 0, 12], [w, 0, 12], [0, d, 0], [w, d, 0]]) m.box(x + a, (h + t) / 2, z + b, 3, h + t, 3, '#6b4a2c') }
function blackTent(m, x, z, w, d, h) {
  const x0 = x - w / 2, x1 = x + w / 2, z0 = z - d / 2, z1 = z + d / 2, n = Math.round(w / 16)
  m.quad([x0, h * .62, z0], [x1, h * .62, z0], [x1, h, z], [x0, h, z], '#2b211d', true); m.quad([x0, h, z], [x1, h, z], [x1, h * .78, z1], [x0, h * .78, z1], '#352923', true)
  m.quad([x0, 0, z0 - 6], [x1, 0, z0 - 6], [x1, h * .62, z0], [x0, h * .62, z0], '#241b17'); for (const xx of [x0, x1]) { m.quad([xx, 0, z0 - 6], [xx, 0, z], [xx, h, z], [xx, h * .62, z0], '#2b211d') }
  for (let k = 0; k < n; k++) m.quad([x0 + k * w / n, h * .78, z1 + .5], [x0 + (k + 1) * w / n, h * .78, z1 + .5], [x0 + (k + 1) * w / n, h * .78 - 9, z1 + .5], [x0 + k * w / n, h * .78 - 9, z1 + .5], k % 2 ? '#d4202c' : '#ffffff')
  for (const xx of [x0 + 3, x, x1 - 3]) { m.box(xx, h * .39, z1 - 1, 3, h * .78, 3, '#8a5a2e'); m.bar([xx, h * .78, z1], [xx, 0, z1 + 26], .7, .7, '#8a5a2e', 5) }
}
const dallah = (m, x, y, z) => { m.cyl(x, y + 4, z, 3, 5, 8, '#e0b050'); m.cyl(x, y + 10, z, 3.6, 2.4, 5, '#e0b050'); m.cyl(x, y + 15, z, .4, 3.4, 6, '#c99a30'); m.bar([x + 3, y + 7, z], [x + 10, y + 12, z], 1.4, .8, '#c99a30', 6) }
function dhow() {
  const m = new Mold(), S = [-84, -60, -20, 25, 62, 92], wd = [15, 22, 25, 22, 13, 1], tp = [34, 24, 19, 19, 25, 40], n = S.length
  for (let i = 0; i < n - 1; i++) for (const k of [-1, 1]) { m.quad([S[i], tp[i], k * wd[i]], [S[i + 1], tp[i + 1], k * wd[i + 1]], [S[i + 1], -8, k * wd[i + 1] * .35], [S[i], -8, k * wd[i] * .35], '#8a5328'); m.quad([S[i], tp[i] + .4, k * wd[i] * 1.03], [S[i + 1], tp[i + 1] + .4, k * wd[i + 1] * 1.03], [S[i + 1], tp[i + 1] - 5, k * wd[i + 1] * 1.05], [S[i], tp[i] - 5, k * wd[i] * 1.05], '#e8dcc0') }
  for (let i = 0; i < n - 1; i++) m.quad([S[i], tp[i] - 6, -wd[i]], [S[i + 1], tp[i + 1] - 6, -wd[i + 1]], [S[i + 1], tp[i + 1] - 6, wd[i + 1]], [S[i], tp[i] - 6, wd[i]], '#c48a52', true)
  m.quad([-84, 34, -15], [-84, 34, 15], [-84, -8, 5], [-84, -8, -5], '#6f4220'); m.cyl(8, 82, 0, 2.4, 3.4, 140, '#6b4a2c')
  m.bar([72, 62, 0], [-46, 168, 0], 1.8, 1.4, '#6b4a2c', 6); for (let i = 0; i < 8; i++) { const P = t => [72 - 118 * t, 62 + 106 * t], [ax, ay] = P(i / 8), [bx, by] = P((i + 1) / 8), f = t => Math.sin(t * Math.PI) * 14, E = [-52, 40]; m.tri([ax, ay, f(i / 8)], [bx, by, f((i + 1) / 8)], [E[0], E[1], 6], '#fdf8ec') }
  return m.geometry()
}
function turtleGeo(s) { const m = new Mold(); m.ell(0, 6, 0, 18, 9, 14, '#6b5a2e'); m.ell(0, 9, 0, 13, 8, 10, '#8a7740'); m.ell(22, 6, 0, 6.5, 5, 5, '#4f7a3a'); for (const [x, z, a] of [[12, 15, -.7], [12, -15, .7], [-13, 11, .7], [-13, -11, -.7]]) m.ell(x, 3, z, 10, 1.8, 4.6, '#4f7a3a', 0, a); for (const z of [-3.4, 3.4]) m.ell(25, 8, z, 1.1, 1.1, 1.1, '#1c1c1c'); const g = m.geometry(); g.scale(s, s, s); return g }
function buildExplore() {
  HG = new Float32Array(GNX * GNY); for (let j = 0; j < GNY; j++) for (let i = 0; i < GNX; i++) HG[j * GNX + i] = rawH(GX0 + i * GS, GY0 + j * GS)
  const g = new X.Group(), s = new Mold(), m = new Mold(), h = ground, solids = []
  // ground mesh, coloured by place
  { const pos = new Float32Array(GNX * GNY * 3), cl = new Float32Array(GNX * GNY * 3), uv = new Float32Array(GNX * GNY * 2), ix = [], A = new X.Color(), B = new X.Color()
    for (let j = 0; j < GNY; j++) for (let i = 0; i < GNX; i++) {
      const k = j * GNX + i, x = GX0 + i * GS, y = GY0 + j * GS, H = HG[k]; pos.set([x, H, y], k * 3); uv.set([x / UV, y / UV], k * 2); A.set('#efc172')
      let d = 0; for (const q of G.DUNES) d = Math.max(d, bump(x, y, q) / (q[2] * .34)); if (d > 0) A.lerp(B.set('#f8d999'), d); d = 0; for (const q of G.RED) d = Math.max(d, Math.sqrt(bump(x, y, q) / (q[2] * .34))); if (d > 0) A.lerp(B.set('#e0874c'), Math.min(1, d * 1.2))
      const w = segD(x, y, G.WADI); if (w < 60 && y > 290) A.lerp(B.set('#cfa36a'), 1 - w / 60)
      const o = Math.hypot((x - 1300) / 175, (y - 1060) / 125); if (o < 1.15) A.lerp(B.set('#8cc764'), clamp((1.15 - o) * 5, 0, 1)); if (x > SEA - 260) A.lerp(B.set('#f9e8bb'), clamp((x - SEA + 260) / 200, 0, 1))
      if (H > 18 && y < 300) A.lerp(B.set((i * 7 + j * 13) % 5 < 2 ? '#94765c' : '#a98a6d'), clamp((H - 18) / 40, 0, 1)); cl.set([A.r, A.g, A.b], k * 3)
      if (i < GNX - 1 && j < GNY - 1) ix.push(k, k + GNX, k + 1, k + 1, k + GNX, k + GNX + 1)
    }
    const q = new X.BufferGeometry(); q.setAttribute('position', new X.BufferAttribute(pos, 3)); q.setAttribute('color', new X.BufferAttribute(cl, 3)); q.setAttribute('uv', new X.BufferAttribute(uv, 2)); q.setIndex(new X.BufferAttribute(new Uint32Array(ix), 1)); q.computeVertexNormals()
    const e = new X.Mesh(q, M.sand); e.receiveShadow = true; g.add(e) }
  const X0 = GX0 + 12, X1 = GX0 + (GNX - 1) * GS, Y1 = GY0 + (GNY - 1) * GS; for (const [a, b, c, d] of [[-9000, -9000, X0, 12000], [X0, Y1 - 12, SEA, 12000]]) s.quad([a, -.6, b], [c, -.6, b], [c, -.6, d], [a, -.6, d], '#efc172', true)
  // sea
  const sea = new Mold(); sea.quad([SEA - 60, -7, -9000], [SEA + 9000, -7, -9000], [SEA + 9000, -7, 12000], [SEA - 60, -7, 12000], '#3fb0cf', true); const seaM = sea.mesh(M.sea, false); g.add(seaM)
  // ribbons on the ground: falaj channel
  const ribbon = (mm, L, w, dy, hex) => { const P = []; for (let i = 1; i < L.length; i++) { const [ax, ay] = L[i - 1], [bx, by] = L[i], c = Math.ceil(Math.hypot(bx - ax, by - ay) / 20); for (let k = 0; k < c + (i === L.length - 1 ? 1 : 0); k++) P.push([ax + (bx - ax) * k / c, ay + (by - ay) * k / c]) } for (let i = 0; i < P.length - 1; i++) { const N = k => { const a = P[Math.max(0, k - 1)], b = P[Math.min(P.length - 1, k + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l] }, n0 = N(i), n1 = N(i + 1), pt = (p, n, o) => { const x = p[0] + n[0] * o, y = p[1] + n[1] * o; return [x, h(p[0], p[1]) + dy, y] }, o0 = w[0], o1 = w[1]; mm.quad(pt(P[i], n0, o0), pt(P[i + 1], n1, o0), pt(P[i + 1], n1, o1), pt(P[i], n0, o1), hex, true) } }
  ribbon(m, G.FALAJ, [-15, -7], 5, '#cdb99d'); ribbon(m, G.FALAJ, [7, 15], 5, '#cdb99d'); ribbon(m, G.FALAJ, [-19, -15], 2.4, '#a8937a'); ribbon(m, G.FALAJ, [15, 19], 2.4, '#a8937a')
  const fw = new Mold(); ribbon(fw, G.FALAJ, [-7, 7], 2.2, '#46c3dc')
  // oasis pool, wadi pool, stones and reeds
  fw.disc(1300, 1.6, 1060, 125, 85, '#38b3d2', 0, 40); m.disc(1300, .9, 1060, 133, 92, '#b9a48a', 0, 40)
  { const y = h(2865, 690) + 4; fw.disc(2865, y, 690, 62, 36, '#2bb3a0', .3); for (let k = 0; k < 16; k++) { const a = k / 16 * TAU, x = 2865 + Math.cos(a) * 66, z = 690 + Math.sin(a) * 42; for (const o of [-3, 0, 3]) m.bar([x + o, h(x, z), z], [x + o * 2.4, h(x, z) + 24 + o * 2, z + o], 1, .3, '#3f8a3a', 4) } }
  const rk = new Mold(); for (let i = 0; i < 60; i++) { const k = i / 60 * (G.WADI.length - 1), a = G.WADI[Math.floor(k)], b = G.WADI[Math.min(G.WADI.length - 1, Math.floor(k) + 1)], f = k % 1, x = a[0] + (b[0] - a[0]) * f + Math.sin(i * 7) * 34, z = a[1] + (b[1] - a[1]) * f + Math.cos(i * 5) * 16, r = 4 + (i % 4) * 2; rk.geo(SPHLOW, i % 3 ? '#a99a8a' : '#94867a', x, h(x, z) + r * .3, z, r * 1.3, r * .8, r, 0, i, 0) }
  for (const [x, z, k] of [[2720, 420, .8], [3010, 520, .7], [2560, 1180, .6], [3020, 980, .6]]) rockAt(rk, x, z, k, x)
  const wm = fw.mesh(M.sea, false); g.add(wm)
  fort(m, 2200, 700); solids.push({ x: 2200, z: 700, a: 0, x0: -200, x1: 200, z0: -200, z1: 200, h: 140 })
  // souq
  const aw = [['#d4202c', '#ffffff'], ['#0e7f86', '#ffffff'], ['#f2a516', '#ffffff']], goods = ['#e0a030', '#8a5a2e', '#c0c0c0']
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) { const x = 2150 + c * 120, z = 1310 + r * 95, [c1, c2] = aw[(r + c) % 3]; awning(m, x, z, 90, 62, 66, c1, c2); m.box(x + 45, 11, z + 52, 84, 22, 20, '#9b6a3a'); m.box(x + 45, 22.8, z + 52, 88, 2, 24, '#c48a52'); m.box(x + 45, 30, z + 4, 88, 60, 3, '#e9d2ab'); for (let k = 0; k < 6; k++) { const gx = x + 10 + k * 14, hx = goods[(r * 3 + c + (k >> 1)) % 3]; if (k % 2) m.cyl(gx, 29, z + 52, 4, 5.4, 11, hx); else m.ell(gx, 27, z + 52, 6.4, 5, 6.4, hx) } person(m, x + 30 + c * 12, 0, z + 28, -Math.PI / 2, ['#fdfaf2', '#d9e6ea', '#f0e2c6'][(r + c) % 3]) }
  solids.push({ x: 0, z: 0, a: 0, x0: 2145, x1: 2485, z0: 1305, z1: 1580, h: 80 })
  // majlis, with coffee
  blackTent(m, 1700, 1610, 220, 100, 78); m.box(1700, 1, 1650, 190, 2, 96, '#b4232c'); m.box(1700, 1.6, 1650, 172, 2, 80, '#c9393f'); m.box(1700, 6, 1590, 190, 12, 22, '#0e7f86'); for (const k of [-70, -25, 25, 70]) m.box(1700 + k, 14, 1582, 30, 14, 8, k % 50 ? '#f2a516' : '#d4202c')
  m.cyl(1700, 4, 1652, 16, 16, 4, '#d9a441'); dallah(m, 1700, 6, 1652); for (const k of [-9, 9]) m.cyl(1700 + k, 8, 1660, 2.4, 1.6, 4, '#ffffff'); person(m, 1660, 2, 1650, 0, '#fdfaf2', true); person(m, 1742, 2, 1648, Math.PI, '#e3edf0', true, '#fdf6e0', '#0e7f86'); person(m, 1704, 2, 1622, -Math.PI / 2, '#f3e7cf', true); solids.push({ x: 1700, z: 1610, a: 0, x0: -112, x1: 112, z0: -60, z1: 55, h: 84 })
  // falcon perch and falconer
  m.cyl(900, 18, 1650, 4, 6, 36, '#8a5a2e'); m.cyl(900, 38, 1650, 11, 7, 6, '#d9a066'); m.disc(900, .8, 1650, 40, 40, '#d9b27c'); person(m, 858, 0, 1628, -.4)
  // camel farm: fence open to the south, shade and water
  for (const [x, z, w, d] of [[650, 590, 340, 4], [480, 720, 4, 260], [820, 720, 4, 260]]) { for (const y of [16, 30]) m.box(x, y, z, w, 4, d, '#a87443'); const L = Math.max(w, d), k = Math.round(L / 34); for (let i = 0; i <= k; i++) m.box(x + (w > d ? -w / 2 + i * w / k : 0), 18, z + (d > w ? -d / 2 + i * d / k : 0), 6, 36, 6, '#8a5a2e') }
  m.box(770, 8, 631, 62, 16, 24, '#9a9a9a'); fw.quad; m.box(770, 16.4, 631, 54, 1, 16, '#46c3dc'); awning(m, 500, 604, 120, 60, 74, '#e9d2ab', '#d9b98a', 4); for (const k of [0, 1, 2]) m.box(520 + k * 26, 9, 620, 22, 18, 16, '#d9b24a'); person(m, 700, 0, 640, .6, '#dfe9ec')
  // racetrack gate
  for (let i = 0; i < 40; i++) { const P = (k, r, q) => { const a = k / 40 * TAU; return [2700 + Math.cos(a) * r, .8, 2090 + Math.sin(a) * q] }; m.quad(P(i, 190, 100), P(i + 1, 190, 100), P(i + 1, 150, 60), P(i, 150, 60), '#f7dba6', true); const A = P(i, 194, 104), B = P(i + 1, 194, 104); m.bar([A[0], 14, A[2]], [B[0], 14, B[2]], 1.4, 1.4, '#ffffff', 5); m.box(A[0], 7, A[2], 2.4, 14, 2.4, '#8a5a2e') }
  for (const x of [2620, 2780]) { m.box(x, 66, 1990, 16, 132, 16, '#d4202c'); m.box(x, 5, 1990, 28, 10, 28, '#ffffff') } m.box(2700, 124, 1990, 210, 4, 12, '#ffffff'); flag(m, 2700, 146, 1990, 1.1, 50)
  { const tx = bannerTex(), bm = new X.MeshLambertMaterial({ map: tx }); for (const k of [0, 1]) { const b = new X.Mesh(new X.PlaneGeometry(196, 30), bm); b.position.set(2700, 138, 1990 + (k ? -1 : 1) * 3); b.rotation.y = k * Math.PI; g.add(b) } m.box(2700, 138, 1990, 200, 32, 4, '#d4202c'); g.userData.banner = tx }
  // rose terraces on the mountainside
  for (let i = 0; i < 5; i++) { const z = 296 - i * 40, x0 = 600 + i * 12, w = 460 - i * 24, y = 8 + i * 26; m.box(x0 + w / 2, y / 2 + 1, z - 10, w, y + 2, 44, '#a88866'); m.box(x0 + w / 2, y + 3, z - 10, w - 6, 3, 38, i % 2 ? '#6a9c43' : '#7cae4f'); for (let k = 0; k < 14; k++) { const x = x0 + 18 + k * (w - 36) / 13, q = z - 10 + Math.sin(k * 3 + i) * 9; m.ell(x, y + 9, q, 9, 8, 8, '#4f8f3a'); for (const [a, b, e] of [[-4, 4, 4], [4, 6, -2], [0, 8, 3]]) m.ell(x + a, y + 9 + b, q + e, 2.8, 2.6, 2.8, k % 3 ? '#ff6fa3' : '#ff9cc0') } }
  person(m, 1000, 0, 345, 2.4, '#f0e2c6')
  // frankincense trees
  for (const [x, z, k] of G.FRANK) m.at(x, h(x, z), z, x, () => { for (let i = 0; i < 5; i++) { const a = i * 1.3, q = [Math.cos(a) * 14, 34, Math.sin(a) * 14], e = [Math.cos(a) * 36, 58 + (i % 3) * 9, Math.sin(a) * 36]; m.bar([Math.cos(a) * 3, 0, Math.sin(a) * 3], q, 5, 3.6, '#b5a89a', 7); m.bar(q, e, 3.6, 1.6, '#a99b8d', 6); for (let j = 0; j < 4; j++) m.ell(e[0] + Math.cos(j * 1.7) * 9, e[1] + 4 + (j % 2) * 5, e[2] + Math.sin(j * 1.7) * 9, 11, 6, 11, j % 2 ? '#5f9a3c' : '#74ad4c') } m.ell(4, 20, 4, 2, 3, 2, '#fff2cf'); m.ell(-6, 27, 4, 1.8, 2.6, 1.8, '#fff2cf') }, k * 1.35)
  // pottery workshop
  m.box(1850, 2, 1205, 180, 4, 110, '#c98f4a'); awning(m, 1764, 1156, 110, 80, 72, '#e9d2ab', '#d9b98a', 4); m.ell(1905, 6, 1165, 32, 40, 32, '#8a5a2e'); m.cyl(1905, 46, 1165, 7, 11, 16, '#6f4522'); m.box(1905, 12, 1196, 18, 22, 8, '#3a1f12'); person(m, 1782, 4, 1200, 0, '#e8dcc4', true)
  const pot = (x, y, z, r) => { m.ell(x, y + r, z, r, r * 1.05, r, '#b5653a'); m.cyl(x, y + r * 2.1, z, r * .55, r * .42, r * .5, '#c97a4c'); m.cyl(x, y + r * 2.36, z, r * .5, r * .5, .6, '#5a2a14') }; for (const [x, z, r] of [[1850, 1235, 12], [1878, 1240, 9], [1832, 1172, 11], [1928, 1232, 14], [1900, 1226, 10], [1814, 1240, 9]]) pot(x, 4, z, r); solids.push({ x: 1905, z: 1165, r: 34, h: 50 })
  // silversmith
  awning(m, 3080, 1440, 140, 70, 74, '#0e7f86', '#ffffff', 7); m.box(3150, 13, 1505, 124, 26, 24, '#5a3420'); m.box(3150, 34, 1444, 138, 68, 3, '#e9e2d4'); for (const x of [3110, 3150, 3190]) khanjar(m, x, 40, 1506, 1.2); for (const x of [3130, 3170]) m.cyl(x, 29, 1506, 5, 6, 5, '#cfd5da'); person(m, 3150, 0, 1470, -Math.PI / 2, '#fdfaf2'); solids.push({ x: 3150, z: 1480, a: 0, x0: -72, x1: 72, z0: -42, z1: 40, h: 88 })
  // Bedouin camp
  blackTent(m, 1420, 2560, 150, 90, 66); blackTent(m, 1620, 2640, 120, 74, 58); m.box(1495, 1, 2670, 110, 2, 60, '#b4232c'); m.box(1495, 1.6, 2670, 94, 2, 44, '#d98a2b'); m.box(1495, 2.2, 2670, 80, 2, 32, '#b4232c')
  for (let k = 0; k < 9; k++) { const a = k / 9 * TAU; rk.geo(SPHLOW, '#7d6f62', 1560 + Math.cos(a) * 18, 3, 2560 + Math.sin(a) * 18, 6, 5, 6, 0, k, 0) } for (const a of [0, 1.05, 2.1]) m.bar([1560 - Math.cos(a) * 12, 3, 2560 - Math.sin(a) * 12], [1560 + Math.cos(a) * 12, 6, 2560 + Math.sin(a) * 12], 2.4, 2.4, '#5a3420', 6); person(m, 1524, 0, 2540, .4, '#e3d3b4', true); person(m, 1592, 0, 2578, 3.6, '#fdfaf2', true); person(m, 1560, 0, 2604, 1.57, '#d9e6ea', true); dallah(m, 1582, 0, 2546)
  // harbour and turtle nests
  m.box(3730, 2, 895, 420, 4, 30, '#9a6a3a'); for (let x = 3524; x < 3940; x += 14) m.box(x, 4.2, 895, 11, 1, 30, x % 28 ? '#a87443' : '#9a6a3a'); for (let x = 3640; x < 3940; x += 60) for (const z of [880, 910]) m.cyl(x, 4, z, 3.4, 3.4, 34, '#6b4a2c'); person(m, 3560, 3, 860, .5, '#d9e6ea'); for (const [x, z] of [[3500, 940], [3520, 950], [3508, 958]]) m.box(x, 8, z, 16, 16, 14, '#b98449')
  for (const [x, z] of [[3450, 2330], [3420, 2470], [3500, 2560]]) { m.disc(x, h(x, z) + .8, z, 24, 24, '#e2c485'); for (let k = 0; k < 4; k++) m.ell(x - 6 + (k % 2) * 12, h(x, z) + 3, z - 5 + (k >> 1) * 10, 4, 4.4, 4, '#fffbe8') }
  const big = turtleGeo(2); for (const [x, z, a] of [[3600, 2280, -.2], [3560, 2520, .3]]) { const q = new X.Mesh(big, M.solid); q.position.set(x, h(x, z), z); q.rotation.y = -a; q.castShadow = true; g.add(q) }
  const sg = turtleGeo(.8), baby = G.BABY.map(() => { const q = new X.Mesh(sg, M.solid); q.castShadow = true; g.add(q); return q })
  const dg = dhow(), ships = [[3830, 805, .1], [3890, 1005, -.08], [4030, 900, .05]].map(([x, z, a]) => { const q = new X.Mesh(dg, M.leaf); q.position.set(x, -6, z); q.rotation.y = -a; q.castShadow = true; g.add(q); return q })
  // moving parts: falcon, camp fire, potter's wheel
  const fb = new Mold(); fb.ell(0, 12, 0, 6, 11, 6, '#6a4426', -.25); fb.ell(3, 11, 0, 4.6, 9, 4.6, '#f3e3c3', -.25); fb.ell(3, 25, 0, 5, 5, 5, '#6a4426'); fb.bar([7, 25, 0], [11, 23, 0], 1.8, .4, '#f2b632', 6); for (const z of [-3, 3]) fb.ell(6, 26.5, z, 1.2, 1.4, 1.2, '#24150c'); fb.bar([-3, 4, 0], [-12, -6, 0], 4, 2.6, '#5a3820', 6)
  const falcon = new X.Group(), wg = new Mold(); wg.quad([5, 18, 0], [-7, 17, 0], [-12, 15, 26], [2, 19, 22], '#7b5230'); wg.quad([2, 19, 22], [-12, 15, 26], [-16, 10, 46], [-6, 14, 42], '#5a3820'); const w1 = new X.Mesh(wg.geometry(), M.leaf), w2 = new X.Mesh(w1.geometry, M.leaf); w2.scale.z = -1; falcon.add(new X.Mesh(fb.geometry(), M.solid), w1, w2); falcon.children[0].castShadow = true; falcon.position.set(900, 41, 1650); falcon.rotation.y = .6; g.add(falcon)
  const fl = new Mold(); fl.cyl(0, 15, 0, .5, 9, 30, '#ff8a1f', 0, 0, 7); fl.cyl(2, 11, 1, .4, 6, 22, '#ffd25a', 0, 0, 7); const fire = new X.Mesh(fl.geometry(), M.glow); fire.position.set(1560, 4, 2560); g.add(fire)
  const pw = new Mold(); pw.cyl(0, 12, 0, 15, 15, 4, '#7a6a5a', 0, 0, 16); pw.cyl(0, 5, 0, 3, 3, 12, '#5a4a3a'); pw.ell(2, 21, 0, 7, 8, 7, '#c06a3c'); const wheel = new X.Mesh(pw.geometry(), M.solid); wheel.position.set(1808, 4, 1200); wheel.castShadow = true; g.add(wheel)
  g.add(palms(G.EPALMS, h), s.mesh(M.sand, false), m.mesh(M.leaf), rk.mesh(M.rock), horizon(1700, 1500, 5200, ['#e6ba7a', '#c79c80'], true))
  g.userData.solids = solids; g.userData.hAt = h
  g.userData.tick = now => {
    M.sea.map.offset.set(now * .012, now * .03); ships.forEach((q, i) => { q.position.y = -6 + Math.sin(now * 1.4 + i * 2) * 2.2; q.rotation.x = Math.sin(now * 1.1 + i) * .03 })
    G.BABY.forEach((b, i) => { const f = (now * .08 + b.o) % 1, x = 3480 + f * 300, z = b.y + Math.sin(now * 4 + b.o * 9) * 3; baby[i].position.set(x, Math.max(h(x, z), -9), z); baby[i].rotation.y = Math.sin(now * 9 + i) * .16 })
    w1.rotation.x = -.25 + Math.sin(now * 3.4) * .35; w2.rotation.x = -w1.rotation.x; fire.scale.set(1, 1 + Math.sin(now * 13) * .16 + Math.sin(now * 7.3) * .1, 1); fire.rotation.y = now * 2; wheel.rotation.y = now * 3
  }
  return g
}

/* ---------- camels ---------- */
const partGeo = {}
const COATS = [['#cf9f63', '#b9854c'], ['#d9b27c', '#c2965c'], ['#b98449', '#a06f38'], ['#e3c393', '#c9a26c']]
function camelParts(color, rider, coat) {
  const key = color + '|' + rider + '|' + coat; if (partGeo[key]) return partGeo[key]
  const [c1, c2] = COATS[coat], b = new Mold()
  b.ell(0, 44, 0, 25, 12.5, 10.5, c1); b.ell(13, 43, 0, 12, 13.5, 10, c1); b.ell(-14, 45, 0, 12, 12, 10, c1); b.ell(-3, 56, 0, 13, 11, 8, c1); b.ell(-2, 65, 0, 5.5, 5, 4.4, c2); b.ell(2, 38, 0, 18, 8, 8.6, '#dcb988')
  if (color) {
    b.box(-8, 50, 0, 24, 16, 22.4, color); b.box(-8, 59, 0, 21, 5, 17.6, color); for (const x of [-13, -3]) b.box(x, 50, 0, 2.6, 16.2, 22.9, '#ffffff'); for (const z of [-11.5, 11.5]) for (let x = -19; x <= 3; x += 4.4) b.ell(x, 41, z, 1.7, 2.6, 1.5, '#ffd25a')
    b.box(14, 43, 0, 3, 24, 21.6, '#ffffff'); b.box(14, 43, 0, 1.6, 24.4, 22, color)
  }
  if (rider === 'human') {
    b.at(-9, 60, 0, 0, () => {
      const w = '#fdfaf2'; b.cyl(0, 11, 0, 5, 7.6, 22, w); b.ell(0, 2, 0, 9, 5, 9, w); for (const z of [-1, 1]) { b.bar([1, 3, z * 6], [13, -5, z * 10.5], 4.4, 3.4, w); b.bar([13, -5, z * 10.5], [10, -20, z * 12], 3, 2.2, '#a9713f'); b.ell(13, -21, z * 12, 4.4, 2, 2.4, '#5a3420'); b.bar([0, 20, z * 5.4], [8, 12, z * 8], 2.6, 2.2, w); b.bar([8, 12, z * 8], [17, 14, z * 2.4], 2, 1.6, '#a9713f') }
      b.ell(1, 28, 0, 5, 5.8, 4.8, '#a9713f'); b.cyl(.4, 33, 0, 4.6, 5.1, 5, '#ffffff'); b.cyl(.4, 31.4, 0, 5.3, 5.3, 1.5, color); for (const z of [-1.7, 1.7]) b.ell(5.4, 28.6, z, .7, .9, .7, '#24150c')
      b.box(5.4, 6, 0, 1.6, 3.2, 12, '#8a5a2e'); b.box(-.2, 6, 0, 12.6, 2.4, 12.6, '#8a5a2e')
    })
  } else if (rider === 'robot') {
    b.at(-9, 60, 0, 0, () => { b.box(0, 4, 0, 13, 8, 12, '#596570'); b.box(0, 14, 0, 10, 13, 12, color); b.box(5.2, 15, 0, 1, 6, 7, '#ffd25a'); b.box(0, 25, 0, 8, 8, 8, '#596570'); b.box(4.2, 26, 0, .8, 3.4, 6, '#7ff0ff'); b.cyl(-1, 34, 2, .5, .6, 11, '#3a444c'); b.ell(-1, 40, 2, 1.8, 1.8, 1.8, '#ffd25a'); b.bar([2, 17, 6], [13, 11, 5], 1.8, 1.4, '#3a444c', 6); b.bar([2, 17, -6], [13, 11, -5], 1.8, 1.4, '#3a444c', 6) })
  }
  const N = new Mold(), P = [[16, 45], [24, 40], [33, 42], [40, 51], [44, 62], [46, 68]], R = [8.4, 6.8, 5.6, 4.8, 4.3, 4.2]   // origin at the neck base (16,45)
  for (let i = 0; i < 5; i++) { N.bar([P[i][0] - 16, P[i][1] - 45, 0], [P[i + 1][0] - 16, P[i + 1][1] - 45, 0], R[i], R[i + 1], c1, 10); N.ell(P[i + 1][0] - 16, P[i + 1][1] - 45, 0, R[i + 1], R[i + 1], R[i + 1], c1) }
  N.ell(35, 25.5, 0, 8.6, 5, 4.4, c1, -.18); N.ell(42.5, 23, 0, 5.4, 3.8, 3.7, c2, -.18); N.ell(45.6, 22, 0, 2.6, 2.4, 2.8, '#8f5f33'); for (const z of [-1, 1]) { N.ell(36, 28.2, z * 4, 1.3, 1.5, .9, '#24150c'); N.ell(36.4, 29.6, z * 4, 2, .7, 1.1, '#8f5f33'); N.ell(29.5, 31, z * 3.4, 1.6, 3, 1, c2, .4); N.ell(46.8, 23.4, z * 1.2, .5, .7, .5, '#4a2b16') }
  if (color) { N.cyl(39, 24.4, 0, 4.9, 4.9, 1.6, color, 0, 1.4, 12); N.cyl(29.5, 25.5, 0, 5.2, 5.2, 1.6, color, 0, 1.4, 12); for (const z of [-1, 1]) N.bar([38, 23, z * 4.6], [7, 24, z * 3], .5, .5, '#5a3420', 5); for (let k = 0; k < 5; k++) N.ell(6 + k * 4, -8 - Math.sin(k * .8) * 2.4, 0, 1.6, 2.4, 1.6, k % 2 ? '#ffd25a' : color) }
  const U = new Mold(); U.bar([0, 2, 0], [0, -17, 0], 5.4, 2.9, c1); U.ell(0, -17, 0, 3.4, 3.2, 3, c2)
  const L = new Mold(); L.bar([0, 0, 0], [0, -17, 0], 2.7, 1.9, c2); L.ell(1.6, -18.4, 0, 4.6, 2, 3.7, '#8f5f33')
  const Q = new Mold(); Q.bar([0, 0, 0], [-6, -13, 0], 1.9, 1, c1, 6); Q.ell(-7, -16, 0, 1.8, 4, 1.8, '#6b4423')
  return partGeo[key] = [b, N, U, L, Q].map(m => m.geometry())
}
function makeCamel(c) {
  const coat = c.isP ? 0 : (c.nameI ?? (Math.abs(Math.round(c.x)) || 0)) % COATS.length, [b, N, U, L, Q] = camelParts(c.color, c.rider || '', coat)
  const mesh = g => { const k = new X.Mesh(g, M.solid); k.castShadow = true; return k }, root = new X.Group(), body = new X.Group(); root.rotation.order = 'YZX'; root.add(body); body.add(mesh(b))
  const neck = mesh(N); neck.position.set(16, 45, 0); const tail = mesh(Q); tail.position.set(-25, 47, 0); body.add(neck, tail)
  const legs = [[14, 7, 0], [14, -7, Math.PI], [-15, 7, .5], [-15, -7, Math.PI + .5]].map(([x, z, p]) => { const up = mesh(U), lo = mesh(L); up.position.set(x, 37, z); lo.position.y = -17; up.add(lo); root.add(up); return { up, lo, p } })
  return { root, body, neck, tail, legs, color: c.color, rider: c.rider, a: c.a, lean: 0, y: null, pitch: 0 }
}

/* ---------- renderer, light and sky ---------- */
let R = null, scene, cam, sun, hemi, sky, dustP, world = null, worldKey = '', explore = null, lost = false
const actors = new Map(), DUST = 360
function start() {
  if (R) return !lost
  try {
    const gl = cv3.getContext('webgl2', { antialias: true, alpha: false, powerPreference: 'high-performance' }); if (!gl) return false
    R = new X.WebGLRenderer({ canvas: cv3, context: gl, antialias: true }); R.shadowMap.enabled = true; R.shadowMap.type = X.PCFShadowMap
    cv3.addEventListener('webglcontextlost', e => { e.preventDefault(); lost = true }); cv3.addEventListener('webglcontextrestored', () => { lost = false })
    materials(); scene = new X.Scene(); cam = new X.PerspectiveCamera(60, 1, 5, 16000)
    hemi = new X.HemisphereLight('#cfe8ff', '#d9a566', 1.7); sun = new X.DirectionalLight('#fff3dc', 2.6); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048)
    const s = sun.shadow.camera; s.left = s.bottom = -620; s.right = s.top = 620; s.near = 100; s.far = 2600; sun.shadow.bias = -.0006; sun.shadow.normalBias = 1.2; scene.add(hemi, sun, sun.target)
    sky = new X.Mesh(new X.SphereGeometry(1, 32, 20), new X.ShaderMaterial({ side: X.BackSide, depthWrite: false, depthTest: false, fog: false, uniforms: { top: { value: new X.Color() }, low: { value: new X.Color() }, sd: { value: new X.Vector3() }, sc: { value: new X.Color() } },
      vertexShader: 'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: 'varying vec3 d;uniform vec3 top,low,sc,sd;void main(){vec3 n=normalize(d);float h=pow(clamp(n.y,0.,1.),.5);float s=max(dot(n,normalize(sd)),0.);vec3 c=mix(low,top,h)+sc*(pow(s,18.)*.28+smoothstep(.9972,.9985,s)*.9);gl_FragColor=vec4(c,1.);\n#include <colorspace_fragment>\n}' }))
    sky.scale.setScalar(9000); sky.renderOrder = -10; sky.frustumCulled = false; scene.add(sky); scene.fog = new X.Fog('#f3dcb0', 1800, 8200)
    const dg = new X.BufferGeometry(); dg.setAttribute('position', new X.BufferAttribute(new Float32Array(DUST * 3), 3).setUsage(X.DynamicDrawUsage)); dg.setAttribute('sa', new X.BufferAttribute(new Float32Array(DUST * 2), 2).setUsage(X.DynamicDrawUsage))
    dustP = new X.Points(dg, new X.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { k: { value: 1 }, col: { value: new X.Color('#d9ab6c') } }, vertexShader: 'attribute vec2 sa;varying float a;uniform float k;void main(){a=sa.y;vec4 p=modelViewMatrix*vec4(position,1.);gl_PointSize=min(160.,sa.x*k/max(1.,-p.z));gl_Position=projectionMatrix*p;}', fragmentShader: 'varying float a;uniform vec3 col;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(col,a*smoothstep(1.,.15,d));\n#include <colorspace_fragment>\n}' })); dustP.frustumCulled = false; scene.add(dustP)
    document.fonts?.load?.("800 70px 'Baloo Bhaijaan 2'", 'نجم Najm').then(() => { for (const w of [world, explore]) redrawBanner(w) }).catch(() => {})
    return true
  } catch (e) { console.warn('3D view could not start: ' + e.message); R = null; return false }
}
function redrawBanner(w) { const t = w && w.userData.banner; if (t && t.image._again) { t.image._again(); t.needsUpdate = true } }
function light(sunset) {
  const u = sky.material.uniforms
  if (sunset) { u.top.value.set('#5b4a86'); u.low.value.set('#ff9e5e'); u.sc.value.set('#ffb066'); u.sd.value.set(-.8, .16, -.5); sun.color.set('#ffb277'); sun.intensity = 2.5; hemi.color.set('#d9a0b0'); hemi.groundColor.set('#b9744e'); hemi.intensity = 1.35; scene.fog.color.set('#f0a070') }
  else { u.top.value.set('#1f86dc'); u.low.value.set('#dcebea'); u.sc.value.set('#fff2c8'); u.sd.value.set(-.5, .8, -.45); sun.color.set('#fff3dc'); sun.intensity = 2.6; hemi.color.set('#cfe8ff'); hemi.groundColor.set('#d9a566'); hemi.intensity = 1.7; scene.fog.color.set('#ecdfc0') }
  sunDir.copy(u.sd.value).normalize(); if (sunset) sunDir.y = .42; sunDir.normalize()
}
const sunDir = new X.Vector3(0, 1, 0); let lightKey = null
const keep = new Set()
function dropWorld(w) { scene.remove(w); w.traverse(o => { if (o.geometry && o.geometry !== palmGeo) o.geometry.dispose(); if (o.isInstancedMesh) o.dispose(); if (o.material && o.material.map && o.material.map === w.userData.banner) { o.material.map.dispose(); o.material.dispose() } }) }
function useWorld() {
  const ex = G.mode === 'explore', key = ex ? 'explore' : G.T.id
  if (key !== worldKey) {
    if (world) { if (world === explore) scene.remove(world); else dropWorld(world) }
    if (ex) world = explore = explore || buildExplore(); else world = buildRace(G.T)
    scene.add(world); worldKey = key; view.fresh = true; redrawBanner(world)
  }
  const lk = G.mode === 'race' && G.sunNow(); if (lk !== lightKey) { light(lk); lightKey = lk }
}

/* ---------- picture quality follows the speed of the device (the same rule everywhere) ---------- */
const Q = { lvl: 0, t: 0, n: 0, last: 0, steps: [2, 1.4, 1, .75] }
function quality(now) {
  const d = now - Q.last; Q.last = now; if (d > 0 && d < 400) { Q.t += d; Q.n++ }
  if (Q.n >= 50) { if (Q.t / Q.n > 31 && Q.lvl < 3) { Q.lvl++; view.w = 0 } Q.t = Q.n = 0 }
  const s = Q.lvl < 3; if (sun.castShadow !== s) sun.castShadow = s
}

/* ---------- camera: behind the camel, with looking around ---------- */
const view = { yaw: 0, ox: 0, oy: 0, idle: 9, d: 1, fresh: true, w: 0, h: 0, fov: 60, spin: 0 }
const playing = () => (G.mode === 'race' || G.mode === 'explore') && !G.cur
const active = () => !cv3.hidden
function look(dx, dy) { view.ox = view.ox + dx; view.oy = clamp(view.oy + dy, -.34, .75); view.idle = 0 }
let drag = null, told = false
cv.addEventListener('pointerdown', e => {
  if (!active() || !playing()) return
  drag = { id: e.pointerId, x: e.clientX, y: e.clientY }
  if (e.pointerType === 'mouse' && document.pointerLockElement !== cv && cv.requestPointerLock) { try { const r = cv.requestPointerLock(); if (r && r.catch) r.catch(() => {}) } catch (err) {} }   // refused: dragging still works
})
addEventListener('pointermove', e => {
  if (!active() || !playing()) return
  const ok = (x, y) => Math.abs(x) < 240 && Math.abs(y) < 240        // browsers can report a sudden jump when the mouse is captured
  if (document.pointerLockElement === cv) { if (ok(e.movementX, e.movementY)) look(e.movementX * .0028, e.movementY * .0022); return }
  if (drag && drag.id === e.pointerId) { const x = e.clientX - drag.x, y = e.clientY - drag.y; if (ok(x, y)) look(x * .0062, y * .0045); drag.x = e.clientX; drag.y = e.clientY }
})
for (const t of ['pointerup', 'pointercancel']) addEventListener(t, e => { if (drag && drag.id === e.pointerId) drag = null })
document.addEventListener('pointerlockchange', () => { if (document.pointerLockElement === cv && !told) { told = true; G.toast(G.t('look3d')) } })
function unlock() { if (document.pointerLockElement === cv) document.exitPointerLock() }
function inside(s, x, z, y) { if (y > s.h) return false; const dx = x - s.x, dz = z - s.z; if (s.r) return dx * dx + dz * dz < s.r * s.r; const c = Math.cos(s.a), n = Math.sin(s.a), u = dx * c + dz * n, v = -dx * n + dz * c; return u > s.x0 - 8 && u < s.x1 + 8 && v > s.z0 - 8 && v < s.z1 + 8 }
function moveCamera(dt, now) {
  const p = G.player, hAt = world.userData.hAt, portrait = cam.aspect < 1; let tx, tz, ty, h, pitch, D
  if (G.mode === 'attract' || !p) {                       // menu: circle around the leader
    const l = G.camels.reduce((a, b) => b.prog > a.prog ? b : a); tx = l.x; tz = l.y; ty = 40; view.spin += G.calm ? 0 : dt * .16; h = view.spin + .6; pitch = .34; D = 330; view.yaw = l.a
  } else {
    const spd = Math.min(1, p.v / 420); if (view.fresh) { view.yaw = p.a; view.ox = view.oy = 0; view.fresh = false; view.d = 1 }
    view.yaw += angDiff(p.a, view.yaw) * (1 - Math.exp(-dt * (p.v > 20 ? 4.2 : 2.4)))
    if (G.gp.rx || G.gp.ry) look(G.gp.rx * dt * 2.6, G.gp.ry * dt * 1.6)
    view.idle += dt; if (view.idle > 1.4 && p.v > 40 && !drag) { const k = Math.exp(-dt * 2.6); view.ox = angDiff(view.ox, 0) * k; view.oy *= k }
    let extra = 0; if (!G.calm && G.mode === 'race') { if (G.race.state === 'cd') extra = Math.max(0, (G.race.cd - 1.5) / 2.1) ** 2 * 2.7; else if (p.fin != null) extra = Math.min(2.6, G.race.fin * .9) }
    h = view.yaw + view.ox + extra; pitch = .4 + view.oy; D = (portrait ? 190 : 160) + (G.calm ? 0 : spd * 26); tx = p.x; tz = p.y; ty = actors.get(p)?.y ?? hAt(p.x, p.y)
    const f = 60 + (G.calm ? 0 : spd * 7 + (p.boostT > 0 ? 6 : 0)); view.fov += (f - view.fov) * Math.min(1, dt * 4)
  }
  const ca = Math.cos(h), sa = Math.sin(h), cp = Math.cos(pitch), sp = Math.sin(pitch), at = t => [tx - ca * cp * D * t, ty + 56 + sp * D * t, tz - sa * cp * D * t]
  let far = 1; for (let t = .15; t <= 1.001; t += .05) { const [x, y, z] = at(t); if (world.userData.solids.some(s => inside(s, x, z, y))) { far = Math.max(.2, t - .1); break } }
  view.d = far < view.d ? far : view.d + (far - view.d) * Math.min(1, dt * 3)
  const [x, y, z] = at(view.d); cam.position.set(x, Math.max(y, hAt(x, z) + 16), z); cam.lookAt(tx + ca * 46, ty + 58, tz + sa * 46)
  const fov = G.mode === 'attract' ? 52 : view.fov, vf = portrait ? clamp(2 * Math.atan(Math.tan(fov / 2 * Math.PI / 180) * .62 / cam.aspect) * 180 / Math.PI, fov, 84) : fov; if (Math.abs(cam.fov - vf) > .05) { cam.fov = vf; cam.updateProjectionMatrix() }
  api.yaw = view.yaw + view.ox
  sun.target.position.set(tx + ca * 230, ty, tz + sa * 230); sun.position.copy(sun.target.position).addScaledVector(sunDir, 1200); sky.position.copy(cam.position)
}

/* ---------- each frame ---------- */
function drawCamels(dt, now) {
  const hAt = world.userData.hAt, list = [...G.camels, ...G.net.others]; if (G.mode === 'explore') list.push(...G.farm); const seen = new Set(list)
  for (const [c, a] of actors) if (!seen.has(c) || a.color !== c.color || a.rider !== c.rider) { scene.remove(a.root); actors.delete(c) }
  for (const c of list) {
    let a = actors.get(c); if (!a) { a = makeCamel(c); actors.set(c, a); scene.add(a.root) }
    const y = hAt(c.x, c.y), ca = Math.cos(c.a), sa = Math.sin(c.a), pit = Math.atan2(hAt(c.x + ca * 18, c.y + sa * 18) - hAt(c.x - ca * 18, c.y - sa * 18), 36), k = Math.min(1, dt * 12)
    a.y = a.y == null || Math.abs(a.y - y) > 60 ? y : a.y + (y - a.y) * k; a.pitch += (pit - a.pitch) * k; const turn = dt > 0 ? clamp(angDiff(c.a, a.a) / dt, -3, 3) : 0; a.a = c.a; a.lean += (turn * Math.min(1, c.v / 300) * .09 - a.lean) * Math.min(1, dt * 6)
    const amp = c.rider ? c.amp : 0, ph = c.ph, s2 = Math.sin(ph * 2)
    a.root.position.set(c.x, a.y + (amp ? (s2 + 1) * 1.6 * amp : 0), c.y); a.root.rotation.set(a.lean, -c.a, a.pitch)
    a.body.rotation.z = Math.sin(ph * 2 + .8) * .035 * amp; a.neck.rotation.z = (amp ? -Math.sin(ph * 2 + .4) * .09 * amp - .1 * amp : Math.sin(now * .9 + c.x) * .05); a.neck.rotation.y = amp ? 0 : Math.sin(now * .5 + c.y) * .22; a.tail.rotation.z = -.5 * amp + Math.sin(now * 3 + c.x) * .12; a.tail.rotation.x = Math.sin(now * 2.2 + c.y) * .3
    for (const l of a.legs) { const q = ph + l.p; l.up.rotation.z = Math.sin(q) * .62 * amp; l.lo.rotation.z = -Math.max(0, Math.cos(q)) * 1.05 * amp - .04 }
  }
}
function drawDust() {
  const P = G.parts, g = dustP.geometry, pos = g.attributes.position, sa = g.attributes.sa, n = Math.min(DUST, P.length), hAt = world.userData.hAt
  for (let i = 0; i < n; i++) { const p = P[i], t = p.l / p.m; pos.setXYZ(i, p.x, hAt(p.x, p.y) + 5 + t * 16, p.y); sa.setXY(i, p.r * 2.6, (1 - t) * .42) }
  g.setDrawRange(0, n); pos.needsUpdate = sa.needsUpdate = true; dustP.material.uniforms.k.value = R.domElement.height / 2 / Math.tan(cam.fov * Math.PI / 360)
}
const pv = new X.Vector3()
function project(x, h, z) { pv.set(x, h, z).applyMatrix4(cam.matrixWorldInverse); const d = -pv.z; if (d < 20) return null; pv.applyMatrix4(cam.projectionMatrix); const [VW, VH] = G.size, sx = (pv.x + 1) / 2 * VW, sy = (1 - pv.y) / 2 * VH; return sx < -60 || sx > VW + 60 || sy < -30 || sy > VH + 30 ? null : [sx, sy, d] }
function labels() {
  const g = G.g, hAt = world.userData.hAt, used = [], free = (x, y) => { const edge = document.documentElement.dir === 'rtl' ? x : G.size[0] - x; if (y < 150 && edge < 290 || y < 215 && edge < 170   // keep clear of the map and the view button
    || used.some(([a, b]) => Math.abs(a - x) < 84 && Math.abs(b - y) < 27)) return false; used.push([x, y]); return true }
  if (G.mode === 'attract') return
  const all = G.mode === 'race' ? G.camels : G.net.others
  const L = all.filter(c => !c.isP).map(c => [c, project(c.x, (actors.get(c)?.y ?? 0) + 116, c.y)]).filter(q => q[1]).sort((a, b) => a[1][2] - b[1][2])
  for (const [c, [x, y, d]] of L) { if (d < (G.mode === 'race' ? 900 : 2600) && free(x, y)) { const [tx, bg] = G.mode === 'race' ? G.tag(c) : [c.name, c.color]; G.pill(x, y, tx, bg, '#fff', 13) }; if (c.bub && d < 1200) G.pill(x, y - 28, c.bub.txt, '#fff', '#d4202c', 17) }
  const p = G.player; if (p && p.bub) { const q = project(p.x, (actors.get(p)?.y ?? 0) + 122, p.y); if (q) G.pill(q[0], q[1], p.bub.txt, '#fff', '#d4202c', 19) }
  if (G.mode === 'explore') { const PL = G.PLACES.map(o => [o, project(o.x, hAt(o.x, o.y) + 150, o.y)]).filter(q => q[1] && q[1][2] < 1900).sort((a, b) => a[1][2] - b[1][2]); for (const [o, [x, y, d]] of PL) { if (!free(x, y)) continue; const got = G.S.cards.includes(o.id); g.globalAlpha = clamp((1900 - d) / 500, .15, 1); G.pill(x, y, (got ? '\u2605 ' : '') + G.PT[G.L_()][o.id][0], got ? 'rgba(14,127,134,.92)' : 'rgba(58,20,16,.85)', '#fff', 15); g.globalAlpha = 1 } }
}
function draw(dt) {
  if (!R || lost) return false
  const ms = performance.now(), now = ms / 1000, [VW, VH, dpr] = G.size; quality(ms)
  if (view.w !== VW || view.h !== VH) { view.w = VW; view.h = VH; R.setPixelRatio(Math.min(dpr, Q.steps[Q.lvl])); R.setSize(VW, VH, false); cam.aspect = VW / Math.max(1, VH); cam.updateProjectionMatrix() }
  if (G.cur) unlock()
  useWorld(); if (G.player !== view.who) { view.who = G.player; view.fresh = true }
  const still = G.cur === 'pause' || G.cur === 'card', step = still ? 0 : dt
  drawCamels(step, now); moveCamera(step, now); drawDust()
  const u = world.userData; if (u.tick) u.tick(G.calm ? 0 : now)
  if (u.cars) { G.cars.forEach((c, i) => { const p = G.ptAt(c.s, W / 2 + 50 + (c.k % 2) * 30); u.cars[i].position.set(p.x, .8, p.y); u.cars[i].rotation.y = -p.a }); G.DATES.forEach((d, i) => { const k = u.dates[i]; if (!k) return; k.visible = d.on; k.position.set(d.x, 12 + Math.sin(now * 3 + d.x) * 2.5, d.y); k.rotation.y = now * 1.6 }); u.crowd.position.y = G.calm ? 0 : Math.abs(Math.sin(now * (G.race.won ? 9 : 3))) * (G.race.won ? 5 : 1.2) }
  cam.updateMatrixWorld(); R.render(scene, cam); labels(); return true
}
const api = { start, draw, stop: unlock, yaw: 0, get info() { return { calls: R?.info.render.calls, triangles: R?.info.render.triangles, quality: Q.lvl, camels: actors.size, ox: view.ox, oy: view.oy, camera: cam && cam.position.toArray(), locked: document.pointerLockElement === cv } } }
G.gfx.register(api)
}
}

/* Najm Al Sahra – connection through IU Arena rooms (IU Arena build).
   Same game messages as the website's server; only the transport differs.
   online.js uses globalThis.NajmNet; the website version uses net-ws.js instead. */
{
const iu = globalThis.IUArena
if (iu && typeof iu.join === 'function' && typeof iu.on === 'function') {
  const LIMIT = 8
  // game messages from other players that online.js (explore) and team.js (team race) understand
  const GAME = new Set(['pos', 'phrase', 'lobby', 'pick', 'start', 'rp', 'cpu', 'end', 'here', 'away', 'sync'])
  let mode = 'explore', host = null, h = null, code = '', active = false, joined = false, everJoined = false, self = null, mySlot = -1, wantSlot = -1, waitT = 0
  let roster = []                      // ids in the IU room
  const slots = new Map()              // id -> slot, learned from each player's "hi"
  const okId = v => typeof v === 'string' || Number.isInteger(v)
  const free = () => { const used = new Set(slots.values()); if (wantSlot >= 0 && !used.has(wantSlot)) return wantSlot; let s = 0; while (used.has(s)) s++; return s }

  // Each player picks the lowest free slot (colour and preset name) and tells the others with "hi".
  function finishJoin() {
    clearTimeout(waitT); if (!active || joined) return
    mySlot = free(); wantSlot = mySlot; joined = true
    iu.send({ t: 'hi', slot: mySlot })
    h.joined({ code, self, slot: mySlot, players: [...slots].map(([id, slot]) => ({ id, slot })), again: everJoined, host })
    everJoined = true
  }
  iu.on('room', r => {
    if (!active || !r || !Array.isArray(r.players)) return
    self = r.self
    const newHost = okId(r.host) ? r.host : null, hostMoved = newHost !== host; host = newHost
    const now = r.players.map(p => p && p.id).filter(okId)
    for (const id of roster) if (!now.includes(id) && slots.has(id)) { slots.delete(id); if (joined) h.left(id) }
    roster = now
    if (joined && hostMoved && h.host) h.host(host)
    if (!joined) {                     // ask the players already here which slots they use
      iu.send({ t: 'hello' })
      clearTimeout(waitT)
      if (roster.filter(id => id !== self).every(id => slots.has(id))) finishJoin()
      else waitT = setTimeout(finishJoin, 1500)
    }
  })
  iu.on('message', e => {
    if (!active || !e || !okId(e.from) || e.from === self || !roster.includes(e.from)) return
    const d = e.data; if (!d || typeof d !== 'object' || typeof d.t !== 'string') return
    if (d.t === 'hello') { if (joined && typeof iu.sendTo === 'function') iu.sendTo(e.from, { t: 'hi', slot: mySlot }); return }
    if (d.t === 'hi') {
      if (!Number.isInteger(d.slot) || d.slot < 0 || d.slot > 7) return
      const had = slots.get(e.from); slots.set(e.from, d.slot)
      if (!joined) { if (roster.filter(id => id !== self).every(id => slots.has(id))) finishJoin(); return }
      if (had === undefined) h.player({ id: e.from, slot: d.slot })
      else if (had !== d.slot) { h.left(e.from); h.player({ id: e.from, slot: d.slot }) }
      if (d.slot === mySlot && String(e.from) < String(self)) {   // two players picked the same slot at once
        mySlot = free(); wantSlot = mySlot; iu.send({ t: 'hi', slot: mySlot }); h.reslot(mySlot)
      }
      return
    }
    if (GAME.has(d.t) && slots.has(e.from)) h.msg(e.from, d)
  })
  iu.on('offline', () => { if (!active || !joined) return; joined = false; slots.clear(); h.lost() })   // IU reconnects by itself
  iu.on('roomError', e => {
    if (!active) return
    const fatal = everJoined; active = false; joined = false
    const r = e && (e.reason || e.code)
    h.error(r === 'full' ? 'full' : fatal ? 'failed' : 'noroom', fatal)
  })

  globalThis.NajmNet = {
    ready: () => '',
    pool: true,                        // can join the public pool of this game's rooms
    codeLen: 12,
    clean: v => String(v).toLowerCase().replace(/[^0-9a-f]/g, '').slice(0, 12),
    show: c => c ? String(c).replace(/(.{4})(?=.)/g, '$1 ') : '—',
    open(action, handlers) {           // action: {t:'create'}, {t:'join', code} or {t:'quick'} for the public pool; kind: 'explore' (default) or 'team'
      h = handlers; active = true; joined = false; everJoined = false; slots.clear(); roster = []; wantSlot = -1
      mode = action.kind === 'team' ? 'team' : 'explore'; host = null
      code = action.t === 'create' ? iu.roomCode() : action.code || ''
      try { iu.join(code ? { mode, limit: LIMIT, code } : { mode, limit: LIMIT }) }
      catch (e) { active = false; h.error('failed', false) }
    },
    send(data) { if (active && joined) iu.send(data) },
    close() { if (!active) return; active = false; joined = false; slots.clear(); roster = []; clearTimeout(waitT); try { iu.leave() } catch (e) {} }
  }
}
}

/* Najm Al Sahra – online "explore with friends". Shared by both versions:
   the website connects through net-ws.js (the game's own server), the IU Arena build through net-iu.js (IU rooms).
   Players only see preset names and preset phrases; there is no free chat or voice in rooms. */
{
const G = globalThis.NajmGame, NET = globalThis.NajmNet
if (G && NET) {
const $ = i => document.getElementById(i)
const TAU = Math.PI * 2
const angDiff = (t, a) => { let d = (t - a) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; return d }

/* ---------- text ---------- */
const OT = {
  en: {
    onlineSub: 'Explore with friends', title: 'Play with friends', back: 'Back',
    intro: 'Make a room and give its code to your friends, or type a friend\'s code. Then explore the desert together.',
    create: 'Make a room', joinT: 'Join a friend', codePh: 'Room code', join: 'Join',
    connecting: 'Connecting…', noServer: 'Online play needs the game server, and this website doesn\'t have one yet.',
    failed: 'Couldn\'t reach the game server. Try again later.', noroom: 'There is no room with that code.', full: 'That room is full (8 players).',
    badCode: 'A room code has {n} letters and numbers.', wait: 'Too many wrong codes. Wait a minute and try again.', lost: 'Connection lost. Trying again…',
    chatNote: 'In rooms, everyone talks with friendly phrases.',
    room: 'Room', share: 'Give this code to your friends.', you: 'You', leave: 'Leave room',
    joined: '{n} joined', left: '{n} left', say: 'Say:', inRoom: 'You are in a room with your friends',
    proto: 'Prototype: online races are team races only, and recorded voices are not built yet. Progress is saved on this device.'
  },
  ar: {
    onlineSub: 'استكشف مع أصدقائك', title: 'العب مع أصدقائك', back: 'رجوع',
    intro: 'أنشئ غرفة وأعطِ رمزها لأصدقائك، أو اكتب رمز غرفة صديقك. ثم استكشفوا الصحراء معًا.',
    create: 'أنشئ غرفة', joinT: 'انضم إلى صديق', codePh: 'رمز الغرفة', join: 'انضمام',
    connecting: 'جارٍ الاتصال…', noServer: 'اللعب عبر الإنترنت يحتاج إلى خادم اللعبة، وهذا الموقع ليس فيه خادم بعد.',
    failed: 'تعذّر الوصول إلى خادم اللعبة. حاول لاحقًا.', noroom: 'لا توجد غرفة بهذا الرمز.', full: 'هذه الغرفة ممتلئة (٨ لاعبين).',
    badCode: 'رمز الغرفة {n} حروف وأرقام.', wait: 'رموز خاطئة كثيرة. انتظر دقيقة ثم حاول مرة أخرى.', lost: 'انقطع الاتصال. نحاول مرة أخرى…',
    chatNote: 'في الغرف يتحدث الجميع بعبارات ودّية.',
    room: 'غرفة', share: 'أعطِ هذا الرمز لأصدقائك.', you: 'أنت', leave: 'مغادرة الغرفة',
    joined: 'انضم {n}', left: 'غادر {n}', say: 'قل:', inRoom: 'أنت في غرفة مع أصدقائك',
    proto: 'نموذج أولي: السباق عبر الإنترنت للفرق فقط، والأصوات المسجّلة لم تُبنَ بعد. يُحفظ تقدّمك على هذا الجهاز.'
  }
}
const tt = (k, v) => { let s = (OT[G.L_()] || OT.en)[k] ?? OT.en[k]; if (v) for (const x in v) s = s.replace('{' + x + '}', v[x]); return s }
// Riders get preset names, so nobody shares a real name.
const NAMES = { en: ['Falcon', 'Oryx', 'Gazelle', 'Sail', 'Palm', 'Star', 'Dune', 'Pearl'], ar: ['صقر', 'مها', 'غزال', 'شراع', 'نخلة', 'نجمة', 'كثيب', 'لؤلؤة'] }
const PH = { en: ['Hala! (Hi!)', 'Follow me!', 'Yalla!', 'Wait for me!', 'Look here!', 'Mabrook!'], ar: ['هلا!', 'اتبعني!', 'يلا!', 'انتظرني!', 'شوف هنا!', 'مبروك!'] }
const nm = slot => NAMES[G.L_()][slot % 8]

/* ---------- interface ---------- */
const st = document.createElement('style')
st.textContent = `
#oCodeRow{display:flex;gap:8px}#oCode{flex:1;min-width:0;min-height:52px;border-radius:14px;border:3px solid #d8b88a;padding:4px 14px;font:800 22px/1 'Baloo Bhaijaan 2',system-ui,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:var(--deep);background:#fff;direction:ltr}
#oCode:focus{outline:3px solid var(--teal)}
#room{position:absolute;top:calc(max(12px,env(safe-area-inset-top)) + 84px);inset-inline-start:14px;z-index:5;max-width:min(320px,calc(100vw - 28px))}
#room[hidden],#roomPanel[hidden]{display:none}
.has-touch #room{top:calc(max(12px,env(safe-area-inset-top)) + 150px)}
#roomChip{border:0;border-radius:999px;background:rgba(58,20,16,.88);color:#fff;font:800 16px 'Baloo Bhaijaan 2',system-ui,sans-serif;padding:6px 14px;cursor:pointer;min-height:40px}
#roomPanel{margin-top:8px;background:var(--paper);color:var(--ink);border-radius:18px;padding:12px 14px;max-height:min(62vh,520px);overflow:auto;box-shadow:0 8px 24px rgba(0,0,0,.25)}
#roomPanel h3{margin:4px 0 6px;font-size:16px}
#roomCodeBig{font-size:24px;font-weight:800;letter-spacing:.1em;color:var(--red);direction:ltr;display:inline-block;text-transform:uppercase}
#roster{list-style:none;margin:6px 0 10px;padding:0}
#roster li{display:flex;align-items:center;gap:8px;padding:4px 0;font-weight:700}
#roster li i{width:14px;height:14px;border-radius:50%;flex:none}
#roomPanel .btn{font-size:17px;min-height:46px;padding:6px 14px}
#oPhr{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0 12px}#oPhr .btn{flex:1 1 40%;min-height:40px;font-size:15px}`
document.head.append(st)

const app = $('app')
const scr = document.createElement('section')
scr.className = 'screen'; scr.id = 's-online'
scr.innerHTML = `<div class="panel"><div class="hdr"><h2 data-ot="title"></h2><button class="btn ghost" id="oBack" data-ot="back"></button></div>
<p id="oInfo"></p>
<div class="set-sec"><button class="btn" id="oCreate" style="width:100%" data-ot="create"></button></div>
<div class="set-sec"><h3 data-ot="joinT"></h3><div id="oCodeRow"><input id="oCode" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-label=""><button class="btn alt" id="oJoin" data-ot="join"></button></div></div>
<p class="err" id="oErr" role="status"></p><p class="note" data-ot="chatNote"></p></div>`
app.append(scr)
G.screens.push('online')

const roomEl = document.createElement('div')
roomEl.id = 'room'; roomEl.hidden = true
roomEl.innerHTML = `<button id="roomChip" aria-expanded="false" aria-controls="roomPanel"></button>
<div id="roomPanel" hidden><div><span data-ot="codePh"></span><br><b id="roomCodeBig"></b><p id="roomShare" data-ot="share" style="font-size:14px;margin:2px 0 0"></p></div>
<ul id="roster"></ul><h3 data-ot="say"></h3><div id="oPhr"></div><button class="btn ghost" id="leaveBtn" style="width:100%" data-ot="leave"></button></div>`
app.append(roomEl)

// The menu note no longer says online play is missing.
const protoNote = document.querySelector('#s-menu [data-t="proto"]')
if (protoNote) { protoNote.removeAttribute('data-t'); protoNote.dataset.ot = 'proto' }
// The menu's "Online" button was "Coming soon"; it now opens this screen.
const menuBtn = document.querySelector('#s-menu [data-t="online"]')?.closest('button')
if (menuBtn) {
  menuBtn.disabled = false; menuBtn.id = 'bOnline'
  const sm = menuBtn.querySelector('small'); if (sm) { sm.removeAttribute('data-t'); sm.dataset.ot = 'onlineSub' }
  menuBtn.onclick = openScreen
}

/* ---------- state ---------- */
let room = null, busy = false, self = null, slot = 0, sendT = 0, heard = 0, seq = 0   // seq numbers our messages so repeats are ignored
const others = new Map()      // id -> {id, slot, camel, tx, ty, ta, tv, seen}
const syncOthers = () => { G.net.others.length = 0; for (const o of others.values()) G.net.others.push(o.camel) }

function applyTexts() {
  document.querySelectorAll('[data-ot]').forEach(e => { e.textContent = tt(e.dataset.ot) })
  $('oCode').placeholder = tt('codePh'); $('oCode').setAttribute('aria-label', tt('codePh'))
  for (const o of others.values()) o.camel.name = nm(o.slot)
  if (G.cur === 'online') renderScreen()
  renderRoom()
}
G.net.onLang = applyTexts

function renderScreen() {
  const why = NET.ready()
  $('oInfo').textContent = why ? tt(why) : tt('intro')
  $('oCreate').disabled = $('oJoin').disabled = !!why || busy
}
function openScreen() { $('oErr').textContent = ''; G.show('online'); renderScreen() }
const err = k => { $('oErr').textContent = k ? tt(k, { n: G.num(NET.codeLen) }) : '' }

/* ---------- room events from the transport ---------- */
const handlers = {
  joined(j) {
    busy = false; room = j.code; self = j.self; slot = j.slot
    others.clear(); for (const p of j.players) addOther(p)
    if (!j.again) {
      G.startExplore()
      const pl = G.player; pl.x += (slot % 4) * 130 - 195; pl.y += (slot >> 2) * 110
      G.toast(tt('inRoom'))
    }
    if (G.player) G.player.color = G.COLORS[slot % G.COLORS.length]
    syncOthers(); renderRoom()
  },
  player(p) { addOther(p); syncOthers(); renderRoom(); G.toast(tt('joined', { n: nm(p.slot) })); G.beep(740, .08) },
  left(id) { const o = others.get(id); if (!o) return; others.delete(id); syncOthers(); renderRoom(); G.toast(tt('left', { n: nm(o.slot) })) },
  reslot(s) { slot = s; if (G.player) G.player.color = G.COLORS[slot % G.COLORS.length]; renderRoom() },
  lost() {
    others.clear(); syncOthers(); renderRoom(); G.toast(tt('lost'))
    const pb = document.getElementById('bPause')   // pause while the connection is down (the normal pause screen)
    if (G.mode === 'explore' && !G.cur && pb && pb.checkVisibility()) pb.click()
  },
  error(key, fatal) {
    busy = false
    if (fatal) { leaveRoom(); G.toMenu(); G.toast(tt(key)); return }
    err(key); renderScreen()
  },
  msg(id, m) {
    const o = others.get(id); if (!o) return
    if (!Number.isInteger(m.n) || m.n <= o.lastN) return          // repeated or out-of-date message
    o.lastN = m.n
    if (m.t === 'pos') {
      for (const k of ['x', 'y', 'a', 'v']) if (typeof m[k] !== 'number' || !Number.isFinite(m[k])) return
      const x = Math.min(10000, Math.max(0, m.x)), y = Math.min(10000, Math.max(0, m.y)), v = Math.min(1000, Math.max(0, m.v))
      if (!o.seen) { o.camel.x = x; o.camel.y = y; o.camel.a = m.a; o.seen = true }
      o.tx = x; o.ty = y; o.ta = m.a; o.tv = v
    } else if (m.t === 'phrase' && Number.isInteger(m.i) && m.i >= 0 && m.i < PH.en.length) {
      o.camel.bub = { txt: PH[G.L_()][m.i], t: 2.5 }; heard++
    }
  }
}
function addOther(p) {
  if (p.id === self || !Number.isInteger(p.slot) || p.slot < 0 || p.slot > 7) return
  const lv = { speed: 0, start: 0, turning: 0, stamina: 0, recovery: 0, yalla: 0, sand: 0, draft: 0 }
  const camel = G.makeCamel({ color: G.COLORS[p.slot % G.COLORS.length], rider: 'human', lv, x: 1305 + (p.slot % 4) * 130, y: 1330 + (p.slot >> 2) * 110, a: -Math.PI / 2 })
  camel.name = nm(p.slot)
  others.set(p.id, { id: p.id, slot: p.slot, camel, tx: camel.x, ty: camel.y, ta: camel.a, tv: 0, seen: false, lastN: 0 })
}
function openRoom(action) {
  const why = NET.ready(); if (why) return err(why)
  busy = true; $('oErr').textContent = tt('connecting'); renderScreen()
  NET.open(action, handlers)
}
function leaveRoom() {
  if (room === null && !busy) return
  room = null; busy = false; NET.close()
  others.clear(); syncOthers(); roomEl.hidden = true; $('roomPanel').hidden = true; $('roomChip').setAttribute('aria-expanded', 'false')
}
G.net.onMenu = leaveRoom

/* ---------- room panel ---------- */
function renderRoom() {
  if (room === null) return
  $('roomChip').textContent = `${tt('room')} · \u{1F465} ${G.num(others.size + 1)}`
  $('roomCodeBig').textContent = NET.show(room)
  $('oPhr').innerHTML = ''
  PH[G.L_()].forEach((txt, i) => { const b = document.createElement('button'); b.className = 'btn ghost'; b.textContent = txt; b.onclick = () => sayPhrase(i); $('oPhr').append(b) })
  const ul = $('roster'); ul.innerHTML = ''
  const row = (color, label) => {
    const li = document.createElement('li'), dot = document.createElement('i'), sp = document.createElement('span')
    dot.style.background = color; sp.textContent = label; li.append(dot, sp); ul.append(li)
  }
  row(G.COLORS[slot % G.COLORS.length], `${tt('you')} – ${nm(slot)}`)
  for (const o of [...others.values()].sort((a, b) => a.slot - b.slot)) row(o.camel.color, nm(o.slot))
}
function sayPhrase(i) {
  if (room === null) return false
  NET.send({ t: 'phrase', i, n: ++seq })
  if (G.player) G.player.bub = { txt: PH[G.L_()][i], t: 2.5 }
  return true
}

/* ---------- controls ---------- */
$('oBack').onclick = () => G.show('menu')
$('oCreate').onclick = () => { err(''); openRoom({ t: 'create' }) }
const join = () => {
  const code = NET.clean($('oCode').value)
  if (code.length !== NET.codeLen) return err('badCode')
  err(''); openRoom({ t: 'join', code })
}
$('oJoin').onclick = join
$('oCode').maxLength = NET.codeLen + 4
$('oCode').addEventListener('keydown', e => { if (e.key === 'Enter') join() })
$('oCode').addEventListener('input', () => { const v = NET.clean($('oCode').value); if (v !== $('oCode').value.replace(/\s/g, '')) $('oCode').value = v })
$('roomChip').onclick = () => { const p = $('roomPanel'); p.hidden = !p.hidden; $('roomChip').setAttribute('aria-expanded', String(!p.hidden)) }
$('leaveBtn').onclick = () => G.toMenu()

/* ---------- every frame ---------- */
G.net.onFrame = dt => {
  if (room === null) return
  if (G.mode !== 'explore') { leaveRoom(); return }        // e.g. "Race now" from the racetrack card
  const k = Math.min(1, dt * 10)
  for (const o of others.values()) {
    const c = o.camel
    c.x += (o.tx - c.x) * k; c.y += (o.ty - c.y) * k; c.a += angDiff(o.ta, c.a) * k; c.v = o.tv
    c.amp = Math.min(1, c.v / 140); c.ph += c.v * dt * .055
    if (c.bub) { c.bub.t -= dt; if (c.bub.t <= 0) c.bub = null }
  }
  sendT -= dt
  if (sendT <= 0 && G.player) { sendT = .1; const p = G.player; NET.send({ t: 'pos', x: Math.round(p.x), y: Math.round(p.y), a: Math.round(p.a * 100) / 100, v: Math.round(p.v), n: ++seq }) }
  const show = !G.cur
  if (roomEl.hidden === show) roomEl.hidden = !show
}

/* ---------- multiplayer test hooks for IU Arena's checks (they use the real room logic) ---------- */
const T = globalThis.IUArenaTest
if (T) {
  // join(code): joins the room with that code; without a code, the shared public test pool (IU rooms) or a new room (own server).
  T.join = async code => {
    await G.bootP
    if (room !== null) return 'joined'
    if (G.cur === 'blocked') return 'blocked by age'   // a player who entered an age under 7 stays blocked
    // From a fresh start (IU runs its room check right after the solo start), fill in the real
    // language and age screens the way a player would: English, age 10. Nothing is skipped.
    const click = sel => { const e = document.querySelector(sel); if (e) e.click() }
    if (G.cur === 'lang') click('[data-lang="en"]')
    if (G.cur === 'age') { const a = document.getElementById('dA'); a.value = '10'; a.dispatchEvent(new Event('change', { bubbles: true })); click('#bAge') }
    if (G.cur !== 'menu') return 'age screen not finished'
    if (G.cur !== 'menu' && G.cur !== 'online') G.toMenu()
    const c = code ? NET.clean(code) : ''
    openRoom(c ? { t: 'join', code: c } : NET.pool ? { t: 'join', code: '' } : { t: 'create' })
    const end = Date.now() + 8000
    while (room === null && Date.now() < end) await new Promise(r => setTimeout(r, 100))
    return room === null ? 'not joined' : 'joined'
  }
  T.send = async () => sayPhrase(0) ? 'sent' : 'not in a room'   // a preset phrase, a normal player action
  T.received = async () => heard                                // phrases from other players handled here
}

globalThis.NajmRooms = { tt, nm }   // texts and preset names, shared with team.js
G.bootP.then(applyTexts)   // after the save has loaded (the language comes from it)
}
}

/* Najm Al Sahra – online team race, for friends (room code) or random players. Shared by both versions:
   the website connects through net-ws.js, the IU Arena build through net-iu.js (IU rooms).
   Racing with computer camels only needs none of this; it is all in game.js.

   Who decides what: every player's game moves its own camel and reports it. One player's game, the "leader",
   also moves the computer camels and calls the final order. The leader is the room's host while the host is
   there and answering, otherwise the next player. A camel whose player leaves is ridden on by a robot jockey.
   Results are for fun: all camels are equally strong online, and the upgrade points are personal progress. */
{
const G = globalThis.NajmGame, NET = globalThis.NajmNet, R = globalThis.NajmRooms
if (G && NET && R) {
const $ = i => document.getElementById(i)
const now = () => performance.now() / 1000

/* ---------- text ---------- */
const TT = {
  en: {
    friends: 'Play with friends', make: 'Make a team room', joinT: 'Join a friend', code: 'Room code', join: 'Join',
    random: 'Play with random players', randomSub: 'Everyone talks with friendly phrases', fair: 'Online, every camel is equally strong. Teamwork wins!',
    connecting: 'Connecting…', room: 'Team room', pub: 'Random players', share: 'Give this code to your friends.', computer: 'Computer', you: 'You',
    joinTeam: 'Join this team', fullTeam: 'Team is full', start: 'Start the race', leave: 'Leave room',
    iStart: 'You start the race. Computer camels fill the empty places.', waitStart: 'Waiting for {n} to start the race.', waitMore: 'Waiting for more players. You can also start now.',
    go: 'The race starts in {n}…', racing: 'A race is on. You will be in the next one!', syncing: 'Getting the room ready…',
    joined: '{n} joined', left: '{n} left', robot: '{n} left. A robot jockey takes over!', lost: 'Connection lost. Trying again…', over: 'The race has finished.', say: 'Say:', back: 'You are back in the race!'
  },
  ar: {
    friends: 'العب مع أصدقائك', make: 'أنشئ غرفة فريق', joinT: 'انضم إلى صديق', code: 'رمز الغرفة', join: 'انضمام',
    random: 'العب مع لاعبين عشوائيين', randomSub: 'يتحدث الجميع بعبارات ودّية', fair: 'عبر الإنترنت كل الهجن بالقوة نفسها. التعاون هو سر الفوز!',
    connecting: 'جارٍ الاتصال…', room: 'غرفة الفريق', pub: 'لاعبون عشوائيون', share: 'أعطِ هذا الرمز لأصدقائك.', computer: 'الكمبيوتر', you: 'أنت',
    joinTeam: 'انضم إلى الفريق', fullTeam: 'الفريق مكتمل', start: 'ابدأ السباق', leave: 'مغادرة الغرفة',
    iStart: 'أنت من يبدأ السباق. هجن الكمبيوتر تكمل الأماكن الفارغة.', waitStart: 'ننتظر {n} ليبدأ السباق.', waitMore: 'ننتظر لاعبين آخرين. يمكنك أيضًا البدء الآن.',
    go: 'يبدأ السباق بعد {n}…', racing: 'يوجد سباق الآن. ستشارك في السباق القادم!', syncing: 'نجهّز الغرفة…',
    joined: 'انضم {n}', left: 'غادر {n}', robot: 'غادر {n}. راكب آلي يكمل السباق!', lost: 'انقطع الاتصال. نحاول مرة أخرى…', over: 'انتهى السباق.', say: 'قل:', back: 'عدت إلى السباق!'
  }
}
const tt = (k, v) => { let s = (TT[G.L_()] || TT.en)[k] ?? TT.en[k]; if (v) for (const x in v) s = s.replace('{' + x + '}', v[x]); return s }
// Preset phrases: the first four are the same as on the results screen.
const phrases = () => [...G.PHRASES[G.L_()], ...(G.L_() === 'ar' ? ['هلا!', 'معًا يا فريق!'] : ['Hala! (Hi!)', 'Go team!'])]

/* ---------- interface ---------- */
const st = document.createElement('style')
st.textContent = `
.crow{display:flex;gap:8px}.crow input{flex:1;min-width:0;min-height:52px;border-radius:14px;border:3px solid #d8b88a;padding:4px 14px;font:800 20px/1 'Baloo Bhaijaan 2',system-ui,sans-serif;letter-spacing:.1em;text-transform:uppercase;color:var(--deep);background:#fff;direction:ltr}
#tNet .btn{font-size:19px}
#lCode{font-size:28px;font-weight:800;letter-spacing:.1em;color:var(--red);direction:ltr;display:inline-block;text-transform:uppercase}
.tcols{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-top:12px}
.tcol{background:#fff;border-radius:18px;border:3px solid var(--tc);overflow:hidden;display:flex;flex-direction:column}
.tcol h3{margin:0;color:#fff;padding:6px 12px;font-size:19px}
.tcol ul{list-style:none;margin:0;padding:6px 12px;flex:1}.tcol li{padding:3px 0;font-weight:700;color:var(--deep)}.tcol li.cpu{font-weight:500;color:#7a5a4a}
.tcol .btn{margin:4px 10px 12px;min-height:46px;font-size:17px;padding:4px 10px;background:var(--tc);box-shadow:0 5px 0 var(--td)}
#lMsg{font-weight:800;font-size:19px;color:var(--teal);margin:14px 0 8px;text-align:center;min-height:1.4em}
#lFeed{min-height:1.4em;font-size:16px;margin-top:4px}
#lSet .seg .btn{min-height:44px;font-size:16px;padding:4px 8px}#lSet .seg{margin-top:8px}#lSet .btn:disabled{opacity:1}
#lSet .btn[aria-pressed=true]:disabled{background:var(--red);color:#fff;box-shadow:0 5px 0 #8d0f18}#lSet .btn[aria-pressed=false]:disabled{background:#f7ead2;color:#8a6a55;box-shadow:none}
@media(min-width:900px){#s-lobby .panel{width:min(980px,100%);padding:20px 28px}#lBody{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 28px}}`
document.head.append(st)
$('tNet').innerHTML = `<div class="set-sec"><h3 data-tt="friends"></h3><button class="btn alt" id="tMake" style="width:100%" data-tt="make"></button>
<div class="crow" style="margin-top:12px"><input id="tCode" autocomplete="off" autocapitalize="characters" spellcheck="false"><button class="btn alt" id="tJoin" data-tt="join"></button></div></div>
<button class="btn alt" id="tQuick" style="width:100%;margin-top:18px"><span data-tt="random"></span><small data-tt="randomSub"></small></button>
<p class="err" id="tErr" role="status" style="margin-top:8px"></p><p class="ctl" data-tt="fair"></p>`
const scr = document.createElement('section')
scr.className = 'screen'; scr.id = 's-lobby'
scr.innerHTML = `<div class="panel"><div class="hdr"><h2 id="lTitle"></h2><button class="btn ghost" id="lLeave" data-tt="leave"></button></div>
<div id="lBody"><div><div id="lShare"><b id="lCode"></b><p data-tt="share" style="font-size:15px"></p></div><div class="tcols" id="lTeams"></div></div>
<div><div id="lSet"><div class="seg" id="lTrack"></div><div class="seg" id="lLaps"></div><div class="seg" id="lSun"></div></div>
<h3 data-tt="say" style="font-size:18px;color:var(--deep);margin:14px 0 6px"></h3><div class="phr" id="lPhr"></div><p id="lFeed" role="status"></p></div></div>
<p id="lMsg" role="status"></p><button class="btn" id="lStart" style="width:100%;min-height:60px;font-size:23px" data-tt="start"></button></div>`
$('app').append(scr)
G.screens.push('lobby')
document.querySelector('#s-menu [data-t="teamSub"]').dataset.tt = 'menuSub'
document.querySelector('#s-menu [data-t="teamSub"]').removeAttribute('data-t')
TT.en.menuSub = '4 against 4 · friends or computer'; TT.ar.menuSub = '٤ ضد ٤ – مع أصدقائك أو الكمبيوتر'

/* ---------- room state ---------- */
let inRoom = false, busy = false, pub = false, code = '', self = null, slot = 0, hostId = null, seq = 0
let known = false, hereT = 0, hereN = 0, meAway = false, lobT = 0, posT = 0, phT = 0, heardPhrases = 0, feedT = 0, endT = 0
let lastRid = 0, waitingBack = false, seen = ''
const others = new Map()       // id -> {id, slot, away, heard, lastN, said}
const newLob = () => ({ track: G.S.track, laps: G.S.laps, sun: G.S.sunset ? 1 : 0, teams: new Map(), racing: false, rid: 0, go: -1 })
let lob = { track: 'oval', laps: 2, sun: 0, teams: new Map(), racing: false, rid: 0, go: -1 }   // the player's own choices are filled in on joining, once the save has loaded
const send = m => NET.send({ ...m, n: ++seq })
const bySlot = s => [...others.values()].find(o => o.slot === s)
const inRace = () => inRoom && G.mode === 'race' && !!G.race.net
const live = () => inRace() && !G.race.shown
const mine = () => G.race.net.rid
const camelOf = s => G.camels.find(c => c.slot === s)
// During a race a player who has been silent for 4 seconds counts as gone until they are heard again.
const here = o => !o.away && (!live() || now() - o.heard < 4)
function leaderId() {
  const list = [{ id: self, slot, ok: !meAway }, ...[...others.values()].map(o => ({ id: o.id, slot: o.slot, ok: here(o) }))]
  list.sort((a, b) => (b.id === hostId) - (a.id === hostId) || a.slot - b.slot)
  return (list.find(p => p.ok) || list[0]).id
}
const leading = () => inRoom && known && !waitingBack && leaderId() === self && (!lob.racing || live())
const count = team => [...lob.teams.values()].filter(v => v === team).length

/* ---------- room events from the transport ---------- */
const handlers = {
  joined(j) {
    busy = false; inRoom = true; code = j.code; self = j.self; slot = j.slot; hostId = j.host ?? null
    others.clear(); for (const p of j.players) add(p)
    if (!j.again) { lob = newLob(); lastRid = 0; G.backdrop('lobby'); $('lFeed').textContent = '' }
    comeBack(); render()
  },
  player(p) { add(p); note(tt('joined', { n: R.nm(p.slot) })); if (G.cur === 'lobby') G.beep(740, .08); teams() },
  left(id) {
    const o = others.get(id); if (!o) return; others.delete(id)
    note(tt(live() && camelOf(o.slot) ? 'robot' : 'left', { n: R.nm(o.slot) })); teams()
  },
  reslot(s) { const t = lob.teams.get(slot); lob.teams.delete(slot); slot = s; if (t !== undefined) lob.teams.set(s, t); render() },
  host(id) { hostId = id; teams() },
  lost() {
    others.clear(); G.toast(tt('lost'))
    if (live()) { G.race.hold = true; document.documentElement.dataset.iuPlaying = 'false' }
    known = false; waitingBack = true; render()
  },
  error(key, fatal) {
    busy = false
    if (fatal) { leave(); G.toMenu(); G.toast(R.tt(key)); return }
    err(key)
  },
  msg(id, m) {
    const o = others.get(id); if (!o || !Number.isInteger(m.n) || m.n <= o.lastN) return   // unknown sender, repeated or out-of-date message
    o.lastN = m.n; const act = leading()                    // before this message changes anything
    o.heard = now()
    const f = MSG[m.t]; if (f) f(m, o, act)
  }
}
function add(p) {
  if (p.id === self || !Number.isInteger(p.slot) || p.slot < 0 || p.slot > 7) return
  others.set(p.id, { id: p.id, slot: p.slot, away: false, heard: now(), lastN: 0, said: -9 })
}
// After joining, a lost connection or returning to the page: ask the leader how things stand.
function comeBack() {
  waitingBack = true; known = false; hereT = 2.5; hereN = 0
  if (!others.size) return settle()
  send({ t: 'here', rid: live() ? mine() : 0 })
}
function settle() {                        // nobody else to ask: carry on with what we have
  known = true; waitingBack = false; hereN = 0
  if (live()) { G.race.hold = false; lob.racing = true; lob.rid = mine(); if (!G.cur) document.documentElement.dataset.iuPlaying = 'true' } else lob.racing = false
  teams(); render()
}

/* ---------- messages ---------- */
const int = (v, a, b) => Number.isInteger(v) && v >= a && v <= b
const fin = v => typeof v === 'number' && Number.isFinite(v)
const okRace = m => G.TRACK_IDS.includes(m.track) && int(m.laps, 1, 3) && int(m.sun, 0, 1)
const okCamel = (c, len) => Array.isArray(c) && c.length === len && c.every(fin) && int(c[0], 0, 7) && Math.abs(c[1]) < 2e4 && Math.abs(c[2]) < 2e4 && c[4] >= 0 && c[4] <= 1000
function moveTo(c, d) {                    // d: [index, x, y, angle, speed, boost, finish time]
  c.net = { x: d[1], y: d[2], a: d[3], v: d[4], f: d[6] > 0 ? d[6] : 0 }
  if (d[5] && !(c.boostT > 0)) { G.bubble(c, G.PHRASES[G.L_()][0]); c.boostT = 1.2 }
}
const MSG = {
  here(m, o, act) {
    if (act) { sendLobby(); if (live() && m.rid === mine() && camelOf(o.slot)) sendSync(o.slot) }
    o.away = false; if (act) teams()
  },
  away(m, o) { o.away = true; if (!live()) render() },
  pick(m, o, act) { if (act && !lob.racing && int(m.team, 0, 1)) setTeam(o.slot, m.team) },
  lobby(m, o) {
    if (known && !lob.racing && o.id !== leaderId()) return
    if (live() && !waitingBack) return                       // riders follow the race messages
    if (!okRace(m) || !Array.isArray(m.teams) || m.teams.length > 8 || !m.teams.every(e => Array.isArray(e) && int(e[0], 0, 7) && int(e[1], 0, 1)) || !int(m.go, -1, 60)) return
    if (waitingBack && live()) {
      if (m.racing && m.rid === mine()) return               // our race is still on: the "sync" message follows
      G.race.shown = true; G.backdrop('lobby'); G.toast(tt('over'))
    }
    known = true; waitingBack = false
    lob = { track: m.track, laps: m.laps, sun: m.sun, teams: new Map(m.teams), racing: !!m.racing, rid: m.rid, go: m.go, goAt: now() + m.go }
    render()
  },
  start(m, o) {
    if (o.id !== leaderId() && !waitingBack || !int(m.rid, 1, 1e9) || m.rid === lastRid || live() || !okRace(m)) return
    if (!Array.isArray(m.grid) || m.grid.length !== 8 || !m.grid.every(e => Array.isArray(e) && int(e[0], -1, 7) && int(e[1], 0, 1) && int(e[2], 0, 7))) return
    begin(m)
  },
  rp(m, o) {
    if (!live() || m.rid !== mine() || !okCamel(m.c, 7)) return
    const c = camelOf(o.slot); if (c && !c.isP) moveTo(c, m.c)
  },
  cpu(m, o) {
    if (!live() || m.rid !== mine() || o.id !== leaderId() || !Array.isArray(m.c) || m.c.length > 8) return
    for (const d of m.c) { if (!okCamel(d, 7)) continue; const c = G.camels[d[0]]; if (c && !c.isP && !ridden(c)) moveTo(c, d) }
  },
  sync(m) {
    if (!live() || !waitingBack || m.rid !== mine() || m.to !== slot || !fin(m.tm) || !Array.isArray(m.c) || m.c.length !== 8 || !m.c.every(c => okCamel(c, 9))) return
    for (const d of m.c) {
      const c = G.camels[d[0]]; c.x = d[1]; c.y = d[2]; c.a = d[3]; c.v = d[4]; c.net = null; c.ti = -1
      const s = G.near(c.x, c.y); c.ti = s.i; c.lastS = s.s; c.prog = d[7]; c.fin = d[6] > 0 ? d[6] : null; c.stam = Math.min(c.st.smax, Math.max(0, d[8]))
    }
    if (m.tm < 0) { G.race.state = 'cd'; G.race.cd = -m.tm } else { G.race.state = 'run'; G.race.t = m.tm; $('cd').textContent = '' }
    G.race.hold = false; known = true; waitingBack = false; lob.racing = true; lob.rid = mine()
    if (!G.cur) document.documentElement.dataset.iuPlaying = 'true'
    G.toast(tt('back'))
  },
  end(m, o) {
    if (!live() || m.rid !== mine() || G.race.order || o.id !== leaderId()) return
    if (!Array.isArray(m.order) || m.order.length !== 8 || new Set(m.order).size !== 8 || !m.order.every(i => int(i, 0, 7))) return
    finish(m.order)
  },
  phrase(m, o) {
    if (!int(m.i, 0, 5) || now() - o.said < .5) return
    o.said = now(); heardPhrases++; const txt = phrases()[m.i], n = R.nm(o.slot)
    if (G.cur === 'res' && G.race.net) G.chatMsg(n, txt, false)
    else if (live()) { const c = camelOf(o.slot); if (c) G.bubble(c, txt) }
    else feed(n + ': ' + txt)
  }
}

/* ---------- the leader's jobs ---------- */
function teams() {                          // give newcomers a team, forget players who left
  if (!leading() || lob.racing) return render()
  const here2 = new Set([slot, ...[...others.values()].map(o => o.slot)])
  for (const s of [...lob.teams.keys()]) if (!here2.has(s)) lob.teams.delete(s)
  for (const s of [...here2].sort()) if (!lob.teams.has(s)) { const pref = s === slot ? G.S.team : 0; lob.teams.set(s, count(pref) < count(1 - pref) || count(0) === count(1) ? pref : 1 - pref) }
  sendLobby(); render()
}
function setTeam(s, team) {
  if (lob.teams.get(s) === team || count(team) >= 4) return
  lob.teams.set(s, team); sendLobby(); render()
}
function sendLobby() {
  lobT = 2
  send({ t: 'lobby', track: lob.track, laps: lob.laps, sun: lob.sun, teams: [...lob.teams], racing: lob.racing ? 1 : 0, rid: lob.rid, go: lob.go < 0 ? -1 : Math.max(0, Math.ceil(lob.goAt - now())) })
}
const data = c => [G.camels.indexOf(c), Math.round(c.x), Math.round(c.y), Math.round(c.a * 100) / 100, Math.round(c.v), c.boostT > 0 ? 1 : 0, c.fin ? Math.round(c.fin * 1000) / 1000 : 0]
function sendSync(to) {
  const r = G.race; send({ t: 'sync', to, rid: mine(), tm: Math.round((r.state === 'cd' ? -Math.max(.01, r.cd) : r.t) * 1000) / 1000, c: G.camels.map(c => [...data(c), Math.round(c.prog), Math.round(c.stam)]) })
}
function startRace() {
  if (!leading() || lob.racing) return
  const mix = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] } return a }
  const ready = [slot, ...[...others.values()].filter(o => !o.away).map(o => o.slot)]
  const riders = [0, 1].map(t => mix(ready.filter(s => lob.teams.get(s) === t))), grid = G.TEAMGRID.map(t => [-1, t, 0])
  for (const t of [0, 1]) for (const i of mix(grid.map((g, i) => i).filter(i => grid[i][1] === t))) { const s = riders[t].pop(); if (s !== undefined) grid[i][0] = s }
  // computer camels never share a name with a player (two names are the same in Arabic)
  const names = mix([0, 1, 2, 3, 4, 5, 6, 7].filter(n => !(n === 3 && ready.includes(5)) && !(n === 4 && ready.includes(2))))
  for (const g of grid) if (g[0] < 0) g[2] = names.pop() ?? 0
  const m = { t: 'start', rid: 1 + Math.floor(Math.random() * 999999999), track: lob.track, laps: lob.laps, sun: lob.sun, grid }
  send(m); begin(m)
}

/* ---------- the race ---------- */
const ridden = c => { if (!(c.slot >= 0) || c.isP) return false; const o = bySlot(c.slot); return !!o && here(o) }
function begin(m) {
  lastRid = m.rid; lob.racing = true; lob.rid = m.rid; lob.go = -1; known = true; waitingBack = false; endT = 0; seen = ''
  const me = m.grid.findIndex(e => e[0] === slot)
  if (me < 0) return render()                                // joined too late: wait in the room
  for (const o of others.values()) o.heard = now() + 3       // everyone gets a moment to start
  G.startNetRace({ net: { rid: m.rid }, me, track: m.track, laps: m.laps, sun: m.sun, grid: m.grid.map(e => ({ slot: e[0], team: e[1], nameI: e[2] })) })
  names(); control()
}
function names() { if (inRace()) for (const c of G.camels) if (c.slot >= 0) c.name = R.nm(c.slot) }
// who moves which camel: players their own, the leader the computer camels and those without a player
function control() {
  const lead = leading()
  for (const c of G.camels) {
    if (c.isP) continue
    const rides = ridden(c); c.remote = rides || !lead
    if (c.slot >= 0) c.rider = rides ? 'human' : 'robot'
  }
  return lead
}
function finish(order) { G.race.order = order; lob.racing = false; lob.go = pub ? 25 : -1; lob.goAt = now() + 25 }
function raceFrame(dt) {
  const lead = control(), r = G.race; if (r.hold) return
  posT -= dt
  if (posT <= 0) {
    posT = .125
    send({ t: 'rp', rid: mine(), c: data(G.player) })
    if (lead) send({ t: 'cpu', rid: mine(), c: G.camels.filter(c => !c.isP && !c.remote).map(data) })
  }
  if (!lead || r.state !== 'run' || r.order) return
  // The race ends when every player is home, or 30 seconds after the first camel.
  const riders = G.camels.filter(c => c.isP || ridden(c)), first = Math.min(...G.camels.map(c => c.fin || Infinity))
  if (riders.every(c => c.fin)) endT += dt; else endT = 0
  if (endT < 1.2 && r.t - first < 30) return
  const done = c => c.fin || Infinity, order = G.camels.map((c, i) => i).sort((a, b) => { const x = G.camels[a], y = G.camels[b]; return done(x) === done(y) ? y.prog - x.prog : done(x) - done(y) })
  send({ t: 'end', rid: mine(), order }); finish(order); sendLobby()
}

/* ---------- the room screen ---------- */
const note = s => { if (G.cur === 'lobby') feed(s); else G.toast(s) }
function feed(s) { $('lFeed').textContent = s; feedT = 6 }
const btn = (label, on, dis, fn) => { const b = document.createElement('button'); b.className = 'btn'; b.textContent = label; if (on !== null) b.setAttribute('aria-pressed', String(on)); b.disabled = dis; b.onclick = fn; return b }
function render() {
  if (!inRoom) return
  message(); const lead = leading() && !lob.racing
  // rebuild the buttons only when something changed, so a tap is never lost
  const key = JSON.stringify([G.L_(), code, pub, lead, known, slot, [...lob.teams], lob.track, lob.laps, lob.sun, lob.racing, [...others.values()].map(o => [o.slot, o.away])])
  if (key === seen) return; seen = key
  $('lTitle').textContent = tt(pub ? 'pub' : 'room'); $('lShare').hidden = pub; $('lCode').textContent = NET.show(code)
  const box = $('lTeams'); box.textContent = ''
  for (const t of [0, 1]) {
    const col = document.createElement('div'), h = document.createElement('h3'), ul = document.createElement('ul'); col.className = 'tcol tm' + t
    h.textContent = G.TEAMMARK[t] + ' ' + G.t('tm' + t)
    const list = [...lob.teams].filter(e => e[1] === t).map(e => e[0]).sort()
    for (let i = 0; i < 4; i++) { const li = document.createElement('li'), s = list[i]; if (s === undefined) { li.className = 'cpu'; li.textContent = '\u{1F916} ' + tt('computer') } else li.textContent = '\u{1F42A} ' + (s === slot ? `${tt('you')} – ${R.nm(s)}` : R.nm(s)); ul.append(li) }
    col.append(h, ul)
    if (known && !lob.racing && lob.teams.get(slot) !== t) { const full = list.length >= 4, b = btn(tt(full ? 'fullTeam' : 'joinTeam'), null, full, () => leading() ? setTeam(slot, t) : send({ t: 'pick', team: t })); b.dataset.pick = t; col.append(b) }
    box.append(col)
  }
  const seg = (id, items, val, set) => { const e = $(id); e.textContent = ''; for (const [v, l] of items) e.append(btn(l, v === val, !lead, () => { if (!leading()) return; set(v); sendLobby(); render() })) }
  seg('lTrack', G.TRACK_IDS.map(i => [i, G.t('tr_' + i)]), lob.track, v => { lob.track = v })
  seg('lLaps', [1, 2, 3].map(n => [n, G.t('l' + n)]), lob.laps, v => { lob.laps = v })
  seg('lSun', [[0, G.t('dayTime')], [1, G.t('sunset')]], lob.sun, v => { lob.sun = v })
  $('lPhr').textContent = ''; phrases().forEach((p, i) => { const b = btn(p, null, false, () => { if (say(i)) feed(tt('you') + ': ' + p) }); b.className = 'btn ghost'; $('lPhr').append(b) })
  $('lStart').disabled = !lead
}
function message() {
  const left = lob.go >= 0 ? Math.max(0, Math.ceil(lob.goAt - now())) : -1, lead = leading()
  const id = leaderId(), o = others.get(id)
  $('lMsg').textContent = !known ? tt('syncing') : lob.racing ? tt('racing') : left >= 0 ? tt('go', { n: G.num(left) }) : lead ? tt(pub && !others.size ? 'waitMore' : 'iStart') : tt('waitStart', { n: o ? R.nm(o.slot) : '…' })
}
function say(i) {
  if (!inRoom || now() - phT < .7) return false
  phT = now(); send({ t: 'phrase', i }); return true
}

/* ---------- joining and leaving ---------- */
const err = k => { $('tErr').textContent = k ? R.tt(k, { n: G.num(NET.codeLen) }) : ''; buttons() }
function buttons() { const why = NET.ready(); for (const id of ['tMake', 'tJoin', 'tQuick']) $(id).disabled = !!why || busy; if (why) $('tErr').textContent = R.tt(why) }
function open(action) {
  const why = NET.ready(); if (why || busy) return
  busy = true; pub = action.t === 'quick'; $('tErr').textContent = tt('connecting'); buttons()
  NET.open({ ...action, kind: 'team' }, handlers)
}
function leave() {
  if (!inRoom && !busy) return
  inRoom = busy = false; known = waitingBack = false; NET.close(); others.clear(); seen = ''; $('tErr').textContent = ''
}
$('tMake').onclick = () => open({ t: 'create' })
$('tQuick').onclick = () => open({ t: 'quick' })
const join = () => { const c = NET.clean($('tCode').value); if (c.length !== NET.codeLen) return err('badCode'); open({ t: 'join', code: c }) }
$('tJoin').onclick = join
$('tCode').maxLength = NET.codeLen + 4
$('tCode').addEventListener('keydown', e => { if (e.key === 'Enter') join() })
$('tCode').addEventListener('input', () => { const v = NET.clean($('tCode').value); if (v !== $('tCode').value.replace(/\s/g, '')) $('tCode').value = v })
$('lStart').onclick = startRace
$('lLeave').onclick = () => { leave(); G.backdrop('team') }
document.getElementById('bTeam').addEventListener('click', () => { err(''); buttons() })
// "Menu", "Quit" and Back during a connection leave the room
const chain = (k, f) => { const old = G.net[k]; G.net[k] = (...a) => { if (old) old(...a); f(...a) } }
chain('onMenu', leave)
G.net.again = () => { G.backdrop('lobby'); if (!known) comeBack(); teams(); seen = ''; render() }
G.net.say = say
function texts() {
  document.querySelectorAll('[data-tt]').forEach(e => { e.textContent = tt(e.dataset.tt) })
  $('tCode').placeholder = tt('code'); $('tCode').setAttribute('aria-label', tt('code')); names(); buttons(); render()
}
chain('onLang', texts)

/* ---------- when the page is hidden, browsers stop games: hand over, then come back ---------- */
document.addEventListener('visibilitychange', () => {
  if (!inRoom) return
  if (document.hidden) { meAway = true; if (live()) G.race.hold = true; send({ t: 'away' }) }
  else if (meAway) { meAway = false; for (const o of others.values()) o.heard = now(); comeBack() }
})

/* ---------- every frame ---------- */
chain('onFrame', dt => {
  if (busy && G.cur !== 'team') { leave(); return }            // pressed Back while connecting
  if (!inRoom) return
  if (feedT > 0 && (feedT -= dt) <= 0) $('lFeed').textContent = ''
  if (waitingBack && (hereT -= dt) <= 0) {                     // no answer yet: ask again, then carry on
    hereT = 2.5
    if (++hereN >= 3 || !others.size) { if (!others.size || leaderId() === self || live()) settle(); else hereN = 0 } else send({ t: 'here', rid: live() ? mine() : 0 })
  }
  if (live()) { raceFrame(dt); return }
  lobT -= dt
  if (leading()) {
    if (pub && !lob.racing) {                                  // random players: the race starts by itself
      if (!others.size) lob.go = -1; else if (lob.go < 0) { lob.go = 15; lob.goAt = now() + 15; sendLobby() }
      if (lob.go >= 0 && now() >= lob.goAt) { startRace(); return }
    }
    if (lobT <= 0) sendLobby()
  }
  if (G.cur === 'lobby') render()
})

G.net.team = { get lob() { return lob }, get slot() { return slot }, get leading() { return leading() }, get known() { return known }, get heard() { return heardPhrases }, get others() { return others.size }, get code() { return code } }   // for tests: read only
G.bootP.then(texts)
}
}
