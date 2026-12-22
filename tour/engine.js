var $h=0,Zc=1,jh=2;var Br=1,Qo=2,$n=3,kn=0,Xt=1,Ct=2,gi=0,zi=1,Kc=2,Jc=3,$c=4,Qh=5,Ti=100,eu=101,tu=102,nu=103,iu=104,su=200,ru=201,ou=202,au=203,Ro=204,Co=205,cu=206,lu=207,hu=208,uu=209,fu=210,du=211,pu=212,mu=213,gu=214,ea=0,ta=1,na=2,ki=3,ia=4,sa=5,ra=6,oa=7,aa=0,xu=1,_u=2,xi=0,vu=1,yu=2,Mu=3,bu=4,Su=5,wu=6,Tu=7,Fc="attached",Eu="detached",jc=300,Qi=301,es=302,ca=303,la=304,zr=306,tn=1e3,Wn=1001,Ei=1002,Yt=1003,ha=1004;var ts=1005;var Ut=1006,ks=1007;var _n=1008;var Vn=1009,Qc=1010,el=1011,Vs=1012,ua=1013,jn=1014,Cn=1015,Hn=1016,fa=1017,da=1018,Hs=1020,tl=35902,nl=35899,il=1021,sl=1022,sn=1023,Ts=1026,Gs=1027,Pi=1028,pa=1029,rl=1030,ma=1031;var ga=1033,kr=33776,Vr=33777,Hr=33778,Gr=33779,xa=35840,_a=35841,va=35842,ya=35843,Ma=36196,ba=37492,Sa=37496,wa=37808,Ta=37809,Ea=37810,Aa=37811,Ra=37812,Ca=37813,Ia=37814,Pa=37815,Da=37816,La=37817,Ua=37818,Na=37819,Fa=37820,Oa=37821,Ba=36492,za=36494,ka=36495,Va=36283,Ha=36284,Ga=36285,Wa=36286;var Vi=2300,Hi=2301,Ao=2302,Oc=2400,Bc=2401,zc=2402,Au=2500;var ol=0,Wr=1,Ws=2,Ru=3200,Cu=3201;var Xa=0,Iu=1,vn="",Mt="srgb",zt="srgb-linear",pr="linear",xt="srgb";var Bi=7680;var kc=519,Pu=512,Du=513,Lu=514,al=515,Uu=516,Nu=517,Fu=518,Ou=519,Io=35044;var cl="300 es",Bn=2e3,mr=2001;var ci=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},Kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],fh=1234567,hr=Math.PI/180,Gi=180/Math.PI;function zn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Kt[s&255]+Kt[s>>8&255]+Kt[s>>16&255]+Kt[s>>24&255]+"-"+Kt[e&255]+Kt[e>>8&255]+"-"+Kt[e>>16&15|64]+Kt[e>>24&255]+"-"+Kt[t&63|128]+Kt[t>>8&255]+"-"+Kt[t>>16&255]+Kt[t>>24&255]+Kt[n&255]+Kt[n>>8&255]+Kt[n>>16&255]+Kt[n>>24&255]).toLowerCase()}function et(s,e,t){return Math.max(e,Math.min(t,s))}function ll(s,e){return(s%e+e)%e}function Wf(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Xf(s,e,t){return s!==e?(t-s)/(e-s):0}function ur(s,e,t){return(1-t)*s+t*e}function qf(s,e,t,n){return ur(s,e,1-Math.exp(-t*n))}function Yf(s,e=1){return e-Math.abs(ll(s,e*2)-e)}function Zf(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Kf(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Jf(s,e){return s+Math.floor(Math.random()*(e-s+1))}function $f(s,e){return s+Math.random()*(e-s)}function jf(s){return s*(.5-Math.random())}function Qf(s){s!==void 0&&(fh=s);let e=fh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ed(s){return s*hr}function td(s){return s*Gi}function nd(s){return(s&s-1)===0&&s!==0}function id(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function sd(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function rd(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),p=r((n-e)/2),_=o((n-e)/2);switch(i){case"XYX":s.set(a*h,c*u,c*d,a*l);break;case"YZY":s.set(c*d,a*h,c*u,a*l);break;case"ZXZ":s.set(c*u,c*d,a*h,a*l);break;case"XZX":s.set(a*h,c*_,c*p,a*l);break;case"YXY":s.set(c*p,a*h,c*_,a*l);break;case"ZYZ":s.set(c*_,c*p,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function On(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function gt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var hl={DEG2RAD:hr,RAD2DEG:Gi,generateUUID:zn,clamp:et,euclideanModulo:ll,mapLinear:Wf,inverseLerp:Xf,lerp:ur,damp:qf,pingpong:Yf,smoothstep:Zf,smootherstep:Kf,randInt:Jf,randFloat:$f,randFloatSpread:jf,seededRandom:Qf,degToRad:ed,radToDeg:td,isPowerOfTwo:nd,ceilPowerOfTwo:id,floorPowerOfTwo:sd,setQuaternionFromProperEuler:rd,normalize:gt,denormalize:On},Pe=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},wn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],d=r[o+0],p=r[o+1],_=r[o+2],m=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=p,e[t+2]=_,e[t+3]=m;return}if(u!==m||c!==d||l!==p||h!==_){let g=1-a,f=c*d+l*p+h*_+u*m,y=f>=0?1:-1,S=1-f*f;if(S>Number.EPSILON){let M=Math.sqrt(S),b=Math.atan2(M,f*y);g=Math.sin(g*b)/M,a=Math.sin(a*b)/M}let x=a*y;if(c=c*g+d*x,l=l*g+p*x,h=h*g+_*x,u=u*g+m*x,g===1-a){let M=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=M,l*=M,h*=M,u*=M}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[o],d=r[o+1],p=r[o+2],_=r[o+3];return e[t]=a*_+h*u+c*p-l*d,e[t+1]=c*_+h*d+l*u-a*p,e[t+2]=l*_+h*p+a*d-c*u,e[t+3]=h*_-a*u-c*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(r/2),d=c(n/2),p=c(i/2),_=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*p*_,this._y=l*p*u-d*h*_,this._z=l*h*_+d*p*u,this._w=l*h*u-d*p*_;break;case"YXZ":this._x=d*h*u+l*p*_,this._y=l*p*u-d*h*_,this._z=l*h*_-d*p*u,this._w=l*h*u+d*p*_;break;case"ZXY":this._x=d*h*u-l*p*_,this._y=l*p*u+d*h*_,this._z=l*h*_+d*p*u,this._w=l*h*u-d*p*_;break;case"ZYX":this._x=d*h*u-l*p*_,this._y=l*p*u+d*h*_,this._z=l*h*_-d*p*u,this._w=l*h*u+d*p*_;break;case"YZX":this._x=d*h*u+l*p*_,this._y=l*p*u+d*h*_,this._z=l*h*_-d*p*u,this._w=l*h*u-d*p*_;break;case"XZY":this._x=d*h*u-l*p*_,this._y=l*p*u-d*h*_,this._z=l*h*_+d*p*u,this._w=l*h*u+d*p*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(o-i)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-c)/p,this._x=.25*p,this._y=(i+o)/p,this._z=(r+l)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(r-l)/p,this._x=(i+o)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-i)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*i+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(dh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(dh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=i+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return oc.copy(this).projectOnVector(e),this.sub(oc)}reflect(e){return this.sub(oc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},oc=new z,dh=new wn,je=class s{constructor(e,t,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],p=n[5],_=n[8],m=i[0],g=i[3],f=i[6],y=i[1],S=i[4],x=i[7],M=i[2],b=i[5],A=i[8];return r[0]=o*m+a*y+c*M,r[3]=o*g+a*S+c*b,r[6]=o*f+a*x+c*A,r[1]=l*m+h*y+u*M,r[4]=l*g+h*S+u*b,r[7]=l*f+h*x+u*A,r[2]=d*m+p*y+_*M,r[5]=d*g+p*S+_*b,r[8]=d*f+p*x+_*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,d=a*c-h*r,p=l*r-o*c,_=t*u+n*d+i*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/_;return e[0]=u*m,e[1]=(i*l-h*n)*m,e[2]=(a*n-i*o)*m,e[3]=d*m,e[4]=(h*t-i*c)*m,e[5]=(i*r-a*t)*m,e[6]=p*m,e[7]=(n*c-l*t)*m,e[8]=(o*t-n*r)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ac.makeScale(e,t)),this}rotate(e){return this.premultiply(ac.makeRotation(-e)),this}translate(e,t){return this.premultiply(ac.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ac=new je;function ul(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Es(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Bu(){let s=Es("canvas");return s.style.display="block",s}var ph={};function As(s){s in ph||(ph[s]=!0,console.warn(s))}function zu(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var mh=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gh=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function od(){let s={enabled:!0,workingColorSpace:zt,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===xt&&(i.r=ai(i.r),i.g=ai(i.g),i.b=ai(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===xt&&(i.r=ws(i.r),i.g=ws(i.g),i.b=ws(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===vn?pr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return As("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return As("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[zt]:{primaries:e,whitePoint:n,transfer:pr,toXYZ:mh,fromXYZ:gh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Mt},outputColorSpaceConfig:{drawingBufferColorSpace:Mt}},[Mt]:{primaries:e,whitePoint:n,transfer:xt,toXYZ:mh,fromXYZ:gh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Mt}}}),s}var at=od();function ai(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ws(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var hs,Po=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{hs===void 0&&(hs=Es("canvas")),hs.width=e.width,hs.height=e.height;let i=hs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=hs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Es("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=ai(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ai(t[n]/255)*255):t[n]=ai(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ad=0,Rs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ad++}),this.uuid=zn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(cc(i[o].image)):r.push(cc(i[o]))}else r=cc(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function cc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Po.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var cd=0,lc=new z,kt=class s extends ci{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Wn,i=Wn,r=Ut,o=_n,a=sn,c=Vn,l=s.DEFAULT_ANISOTROPY,h=vn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cd++}),this.uuid=zn(),this.name="",this.source=new Rs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Pe(0,0),this.repeat=new Pe(1,1),this.center=new Pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(lc).x}get height(){return this.source.getSize(lc).y}get depth(){return this.source.getSize(lc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==jc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case tn:e.x=e.x-Math.floor(e.x);break;case Wn:e.x=e.x<0?0:1;break;case Ei:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case tn:e.y=e.y-Math.floor(e.y);break;case Wn:e.y=e.y<0?0:1;break;case Ei:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};kt.DEFAULT_IMAGE=null;kt.DEFAULT_MAPPING=jc;kt.DEFAULT_ANISOTROPY=1;var nt=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],p=c[5],_=c[9],m=c[2],g=c[6],f=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-m)<.01&&Math.abs(_-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+m)<.1&&Math.abs(_+g)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,x=(p+1)/2,M=(f+1)/2,b=(h+d)/4,A=(u+m)/4,O=(_+g)/4;return S>x&&S>M?S<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(S),i=b/n,r=A/n):x>M?x<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(x),n=b/i,r=O/i):M<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(M),n=A/r,i=O/r),this.set(n,i,r,t),this}let y=Math.sqrt((g-_)*(g-_)+(u-m)*(u-m)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(g-_)/y,this.y=(u-m)/y,this.z=(d-h)/y,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Do=class extends ci{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ut,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new nt(0,0,e,t),this.scissorTest=!1,this.viewport=new nt(0,0,e,t);let i={width:e,height:t,depth:n.depth},r=new kt(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Ut,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Rs(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zt=class extends Do{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},gr=class extends kt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ai=class extends kt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Nt=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Un.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Un.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Un.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Un):Un.fromBufferAttribute(r,o),Un.applyMatrix4(e.matrixWorld),this.expandByPoint(Un);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),to.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),to.copy(n.boundingBox)),to.applyMatrix4(e.matrixWorld),this.union(to)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Un),Un.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(nr),no.subVectors(this.max,nr),us.subVectors(e.a,nr),fs.subVectors(e.b,nr),ds.subVectors(e.c,nr),_i.subVectors(fs,us),vi.subVectors(ds,fs),Ui.subVectors(us,ds);let t=[0,-_i.z,_i.y,0,-vi.z,vi.y,0,-Ui.z,Ui.y,_i.z,0,-_i.x,vi.z,0,-vi.x,Ui.z,0,-Ui.x,-_i.y,_i.x,0,-vi.y,vi.x,0,-Ui.y,Ui.x,0];return!hc(t,us,fs,ds,no)||(t=[1,0,0,0,1,0,0,0,1],!hc(t,us,fs,ds,no))?!1:(io.crossVectors(_i,vi),t=[io.x,io.y,io.z],hc(t,us,fs,ds,no))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Un).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Un).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ti),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ti=[new z,new z,new z,new z,new z,new z,new z,new z],Un=new z,to=new Nt,us=new z,fs=new z,ds=new z,_i=new z,vi=new z,Ui=new z,nr=new z,no=new z,io=new z,Ni=new z;function hc(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Ni.fromArray(s,r);let a=i.x*Math.abs(Ni.x)+i.y*Math.abs(Ni.y)+i.z*Math.abs(Ni.z),c=e.dot(Ni),l=t.dot(Ni),h=n.dot(Ni);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var ld=new Nt,ir=new z,uc=new z,un=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):ld.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ir.subVectors(e,this.center);let t=ir.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(ir,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(uc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ir.copy(e.center).add(uc)),this.expandByPoint(ir.copy(e.center).sub(uc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ni=new z,fc=new z,so=new z,yi=new z,dc=new z,ro=new z,pc=new z,Ri=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ni)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ni.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ni.copy(this.origin).addScaledVector(this.direction,t),ni.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){fc.copy(e).add(t).multiplyScalar(.5),so.copy(t).sub(e).normalize(),yi.copy(this.origin).sub(fc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(so),a=yi.dot(this.direction),c=-yi.dot(so),l=yi.lengthSq(),h=Math.abs(1-o*o),u,d,p,_;if(h>0)if(u=o*c-a,d=o*a-c,_=r*h,u>=0)if(d>=-_)if(d<=_){let m=1/h;u*=m,d*=m,p=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;else d<=-_?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l):d<=_?(u=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(fc).addScaledVector(so,d),p}intersectSphere(e,t){ni.subVectors(e.center,this.origin);let n=ni.dot(this.direction),i=ni.dot(ni)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,ni)!==null}intersectTriangle(e,t,n,i,r){dc.subVectors(t,e),ro.subVectors(n,e),pc.crossVectors(dc,ro);let o=this.direction.dot(pc),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;yi.subVectors(this.origin,e);let c=a*this.direction.dot(ro.crossVectors(yi,ro));if(c<0)return null;let l=a*this.direction.dot(dc.cross(yi));if(l<0||c+l>o)return null;let h=-a*yi.dot(pc);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ke=class s{constructor(e,t,n,i,r,o,a,c,l,h,u,d,p,_,m,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,h,u,d,p,_,m,g)}set(e,t,n,i,r,o,a,c,l,h,u,d,p,_,m,g){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=i,f[1]=r,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=_,f[11]=m,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/ps.setFromMatrixColumn(e,0).length(),r=1/ps.setFromMatrixColumn(e,1).length(),o=1/ps.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,p=o*u,_=a*h,m=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=p+_*l,t[5]=d-m*l,t[9]=-a*c,t[2]=m-d*l,t[6]=_+p*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*h,p=c*u,_=l*h,m=l*u;t[0]=d+m*a,t[4]=_*a-p,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=p*a-_,t[6]=m+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*h,p=c*u,_=l*h,m=l*u;t[0]=d-m*a,t[4]=-o*u,t[8]=_+p*a,t[1]=p+_*a,t[5]=o*h,t[9]=m-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*h,p=o*u,_=a*h,m=a*u;t[0]=c*h,t[4]=_*l-p,t[8]=d*l+m,t[1]=c*u,t[5]=m*l+d,t[9]=p*l-_,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,p=o*l,_=a*c,m=a*l;t[0]=c*h,t[4]=m-d*u,t[8]=_*u+p,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=p*u+_,t[10]=d-m*u}else if(e.order==="XZY"){let d=o*c,p=o*l,_=a*c,m=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+m,t[5]=o*h,t[9]=p*u-_,t[2]=_*u-p,t[6]=a*h,t[10]=m*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hd,e,ud)}lookAt(e,t,n){let i=this.elements;return gn.subVectors(e,t),gn.lengthSq()===0&&(gn.z=1),gn.normalize(),Mi.crossVectors(n,gn),Mi.lengthSq()===0&&(Math.abs(n.z)===1?gn.x+=1e-4:gn.z+=1e-4,gn.normalize(),Mi.crossVectors(n,gn)),Mi.normalize(),oo.crossVectors(gn,Mi),i[0]=Mi.x,i[4]=oo.x,i[8]=gn.x,i[1]=Mi.y,i[5]=oo.y,i[9]=gn.y,i[2]=Mi.z,i[6]=oo.z,i[10]=gn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],p=n[13],_=n[2],m=n[6],g=n[10],f=n[14],y=n[3],S=n[7],x=n[11],M=n[15],b=i[0],A=i[4],O=i[8],v=i[12],T=i[1],E=i[5],F=i[9],R=i[13],I=i[2],H=i[6],G=i[10],ee=i[14],W=i[3],ce=i[7],ge=i[11],pe=i[15];return r[0]=o*b+a*T+c*I+l*W,r[4]=o*A+a*E+c*H+l*ce,r[8]=o*O+a*F+c*G+l*ge,r[12]=o*v+a*R+c*ee+l*pe,r[1]=h*b+u*T+d*I+p*W,r[5]=h*A+u*E+d*H+p*ce,r[9]=h*O+u*F+d*G+p*ge,r[13]=h*v+u*R+d*ee+p*pe,r[2]=_*b+m*T+g*I+f*W,r[6]=_*A+m*E+g*H+f*ce,r[10]=_*O+m*F+g*G+f*ge,r[14]=_*v+m*R+g*ee+f*pe,r[3]=y*b+S*T+x*I+M*W,r[7]=y*A+S*E+x*H+M*ce,r[11]=y*O+S*F+x*G+M*ge,r[15]=y*v+S*R+x*ee+M*pe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],p=e[14],_=e[3],m=e[7],g=e[11],f=e[15];return _*(+r*c*u-i*l*u-r*a*d+n*l*d+i*a*p-n*c*p)+m*(+t*c*p-t*l*d+r*o*d-i*o*p+i*l*h-r*c*h)+g*(+t*l*u-t*a*p-r*o*u+n*o*p+r*a*h-n*l*h)+f*(-i*a*h-t*c*u+t*a*d+i*o*u-n*o*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],p=e[11],_=e[12],m=e[13],g=e[14],f=e[15],y=u*g*l-m*d*l+m*c*p-a*g*p-u*c*f+a*d*f,S=_*d*l-h*g*l-_*c*p+o*g*p+h*c*f-o*d*f,x=h*m*l-_*u*l+_*a*p-o*m*p-h*a*f+o*u*f,M=_*u*c-h*m*c-_*a*d+o*m*d+h*a*g-o*u*g,b=t*y+n*S+i*x+r*M;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/b;return e[0]=y*A,e[1]=(m*d*r-u*g*r-m*i*p+n*g*p+u*i*f-n*d*f)*A,e[2]=(a*g*r-m*c*r+m*i*l-n*g*l-a*i*f+n*c*f)*A,e[3]=(u*c*r-a*d*r-u*i*l+n*d*l+a*i*p-n*c*p)*A,e[4]=S*A,e[5]=(h*g*r-_*d*r+_*i*p-t*g*p-h*i*f+t*d*f)*A,e[6]=(_*c*r-o*g*r-_*i*l+t*g*l+o*i*f-t*c*f)*A,e[7]=(o*d*r-h*c*r+h*i*l-t*d*l-o*i*p+t*c*p)*A,e[8]=x*A,e[9]=(_*u*r-h*m*r-_*n*p+t*m*p+h*n*f-t*u*f)*A,e[10]=(o*m*r-_*a*r+_*n*l-t*m*l-o*n*f+t*a*f)*A,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*p-t*a*p)*A,e[12]=M*A,e[13]=(h*m*i-_*u*i+_*n*d-t*m*d-h*n*g+t*u*g)*A,e[14]=(_*a*i-o*m*i-_*n*c+t*m*c+o*n*g-t*a*g)*A,e[15]=(o*u*i-h*a*i+h*n*c-t*u*c-o*n*d+t*a*d)*A,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,d=r*l,p=r*h,_=r*u,m=o*h,g=o*u,f=a*u,y=c*l,S=c*h,x=c*u,M=n.x,b=n.y,A=n.z;return i[0]=(1-(m+f))*M,i[1]=(p+x)*M,i[2]=(_-S)*M,i[3]=0,i[4]=(p-x)*b,i[5]=(1-(d+f))*b,i[6]=(g+y)*b,i[7]=0,i[8]=(_+S)*A,i[9]=(g-y)*A,i[10]=(1-(d+m))*A,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=ps.set(i[0],i[1],i[2]).length(),o=ps.set(i[4],i[5],i[6]).length(),a=ps.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Nn.copy(this);let l=1/r,h=1/o,u=1/a;return Nn.elements[0]*=l,Nn.elements[1]*=l,Nn.elements[2]*=l,Nn.elements[4]*=h,Nn.elements[5]*=h,Nn.elements[6]*=h,Nn.elements[8]*=u,Nn.elements[9]*=u,Nn.elements[10]*=u,t.setFromRotationMatrix(Nn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=Bn,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-i),d=(t+e)/(t-e),p=(n+i)/(n-i),_,m;if(c)_=r/(o-r),m=o*r/(o-r);else if(a===Bn)_=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===mr)_=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Bn,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-i),d=-(t+e)/(t-e),p=-(n+i)/(n-i),_,m;if(c)_=1/(o-r),m=o/(o-r);else if(a===Bn)_=-2/(o-r),m=-(o+r)/(o-r);else if(a===mr)_=-1/(o-r),m=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=_,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ps=new z,Nn=new Ke,hd=new z(0,0,0),ud=new z(1,1,1),Mi=new z,oo=new z,gn=new z,xh=new Ke,_h=new wn,Tn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(et(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-et(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(et(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return xh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _h.setFromEuler(this),this.setFromQuaternion(_h,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Tn.DEFAULT_ORDER="XYZ";var Cs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},fd=0,vh=new z,ms=new wn,ii=new Ke,ao=new z,sr=new z,dd=new z,pd=new wn,yh=new z(1,0,0),Mh=new z(0,1,0),bh=new z(0,0,1),Sh={type:"added"},md={type:"removed"},gs={type:"childadded",child:null},mc={type:"childremoved",child:null},St=class s extends ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=zn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new z,t=new Tn,n=new wn,i=new z(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ke},normalMatrix:{value:new je}}),this.matrix=new Ke,this.matrixWorld=new Ke,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ms.setFromAxisAngle(e,t),this.quaternion.multiply(ms),this}rotateOnWorldAxis(e,t){return ms.setFromAxisAngle(e,t),this.quaternion.premultiply(ms),this}rotateX(e){return this.rotateOnAxis(yh,e)}rotateY(e){return this.rotateOnAxis(Mh,e)}rotateZ(e){return this.rotateOnAxis(bh,e)}translateOnAxis(e,t){return vh.copy(e).applyQuaternion(this.quaternion),this.position.add(vh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(yh,e)}translateY(e){return this.translateOnAxis(Mh,e)}translateZ(e){return this.translateOnAxis(bh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ii.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ao.copy(e):ao.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ii.lookAt(sr,ao,this.up):ii.lookAt(ao,sr,this.up),this.quaternion.setFromRotationMatrix(ii),i&&(ii.extractRotation(i.matrixWorld),ms.setFromRotationMatrix(ii),this.quaternion.premultiply(ms.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Sh),gs.child=e,this.dispatchEvent(gs),gs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(md),mc.child=e,this.dispatchEvent(mc),mc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ii.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ii.multiply(e.parent.matrixWorld)),e.applyMatrix4(ii),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Sh),gs.child=e,this.dispatchEvent(gs),gs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sr,e,dd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sr,pd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),p=o(e.animations),_=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),_.length>0&&(n.nodes=_)}return n.object=i,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};St.DEFAULT_UP=new z(0,1,0);St.DEFAULT_MATRIX_AUTO_UPDATE=!0;St.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Fn=new z,si=new z,gc=new z,ri=new z,xs=new z,_s=new z,wh=new z,xc=new z,_c=new z,vc=new z,yc=new nt,Mc=new nt,bc=new nt,wi=class s{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Fn.subVectors(e,t),i.cross(Fn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Fn.subVectors(i,t),si.subVectors(n,t),gc.subVectors(e,t);let o=Fn.dot(Fn),a=Fn.dot(si),c=Fn.dot(gc),l=si.dot(si),h=si.dot(gc),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(l*c-a*h)*d,_=(o*h-a*c)*d;return r.set(1-p-_,_,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,ri)===null?!1:ri.x>=0&&ri.y>=0&&ri.x+ri.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,ri)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ri.x),c.addScaledVector(o,ri.y),c.addScaledVector(a,ri.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return yc.setScalar(0),Mc.setScalar(0),bc.setScalar(0),yc.fromBufferAttribute(e,t),Mc.fromBufferAttribute(e,n),bc.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(yc,r.x),o.addScaledVector(Mc,r.y),o.addScaledVector(bc,r.z),o}static isFrontFacing(e,t,n,i){return Fn.subVectors(n,t),si.subVectors(e,t),Fn.cross(si).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fn.subVectors(this.c,this.b),si.subVectors(this.a,this.b),Fn.cross(si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;xs.subVectors(i,n),_s.subVectors(r,n),xc.subVectors(e,n);let c=xs.dot(xc),l=_s.dot(xc);if(c<=0&&l<=0)return t.copy(n);_c.subVectors(e,i);let h=xs.dot(_c),u=_s.dot(_c);if(h>=0&&u<=h)return t.copy(i);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(xs,o);vc.subVectors(e,r);let p=xs.dot(vc),_=_s.dot(vc);if(_>=0&&p<=_)return t.copy(r);let m=p*l-c*_;if(m<=0&&l>=0&&_<=0)return a=l/(l-_),t.copy(n).addScaledVector(_s,a);let g=h*_-p*u;if(g<=0&&u-h>=0&&p-_>=0)return wh.subVectors(r,i),a=(u-h)/(u-h+(p-_)),t.copy(i).addScaledVector(wh,a);let f=1/(g+m+d);return o=m*f,a=d*f,t.copy(n).addScaledVector(xs,o).addScaledVector(_s,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ku={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bi={h:0,s:0,l:0},co={h:0,s:0,l:0};function Sc(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var He=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Mt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=at.workingColorSpace){return this.r=e,this.g=t,this.b=n,at.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=at.workingColorSpace){if(e=ll(e,1),t=et(t,0,1),n=et(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Sc(o,r,e+1/3),this.g=Sc(o,r,e),this.b=Sc(o,r,e-1/3)}return at.colorSpaceToWorking(this,i),this}setStyle(e,t=Mt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Mt){let n=ku[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ai(e.r),this.g=ai(e.g),this.b=ai(e.b),this}copyLinearToSRGB(e){return this.r=ws(e.r),this.g=ws(e.g),this.b=ws(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mt){return at.workingToColorSpace(Jt.copy(this),e),Math.round(et(Jt.r*255,0,255))*65536+Math.round(et(Jt.g*255,0,255))*256+Math.round(et(Jt.b*255,0,255))}getHexString(e=Mt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.workingToColorSpace(Jt.copy(this),t);let n=Jt.r,i=Jt.g,r=Jt.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=at.workingColorSpace){return at.workingToColorSpace(Jt.copy(this),t),e.r=Jt.r,e.g=Jt.g,e.b=Jt.b,e}getStyle(e=Mt){at.workingToColorSpace(Jt.copy(this),e);let t=Jt.r,n=Jt.g,i=Jt.b;return e!==Mt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(bi),this.setHSL(bi.h+e,bi.s+t,bi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(bi),e.getHSL(co);let n=ur(bi.h,co.h,t),i=ur(bi.s,co.s,t),r=ur(bi.l,co.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Jt=new He;He.NAMES=ku;var gd=0,nn=class extends ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=zn(),this.name="",this.type="Material",this.blending=zi,this.side=kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ro,this.blendDst=Co,this.blendEquation=Ti,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=ki,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bi,this.stencilZFail=Bi,this.stencilZPass=Bi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==zi&&(n.blending=this.blending),this.side!==kn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ro&&(n.blendSrc=this.blendSrc),this.blendDst!==Co&&(n.blendDst=this.blendDst),this.blendEquation!==Ti&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ki&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==kc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Bi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Bi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Bi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Vt=class extends nn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=aa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ot=new z,lo=new Pe,xd=0,Bt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Io,this.updateRanges=[],this.gpuType=Cn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)lo.fromBufferAttribute(this,t),lo.applyMatrix3(e),this.setXY(t,lo.x,lo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix3(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=On(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=gt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=On(t,this.array)),t}setX(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=On(t,this.array)),t}setY(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=On(t,this.array)),t}setZ(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=On(t,this.array)),t}setW(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),i=gt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),i=gt(i,this.array),r=gt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Io&&(e.usage=this.usage),e}};var xr=class extends Bt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var _r=class extends Bt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var lt=class extends Bt{constructor(e,t,n){super(new Float32Array(e),t,n)}},_d=0,Sn=new Ke,wc=new St,vs=new z,xn=new Nt,rr=new Nt,Wt=new z,Ft=class s extends ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=zn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ul(e)?_r:xr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Sn.makeRotationFromQuaternion(e),this.applyMatrix4(Sn),this}rotateX(e){return Sn.makeRotationX(e),this.applyMatrix4(Sn),this}rotateY(e){return Sn.makeRotationY(e),this.applyMatrix4(Sn),this}rotateZ(e){return Sn.makeRotationZ(e),this.applyMatrix4(Sn),this}translate(e,t,n){return Sn.makeTranslation(e,t,n),this.applyMatrix4(Sn),this}scale(e,t,n){return Sn.makeScale(e,t,n),this.applyMatrix4(Sn),this}lookAt(e){return wc.lookAt(e),wc.updateMatrix(),this.applyMatrix4(wc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vs).negate(),this.translate(vs.x,vs.y,vs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new lt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Nt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];xn.setFromBufferAttribute(r),this.morphTargetsRelative?(Wt.addVectors(this.boundingBox.min,xn.min),this.boundingBox.expandByPoint(Wt),Wt.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(Wt)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new un);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let n=this.boundingSphere.center;if(xn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];rr.setFromBufferAttribute(a),this.morphTargetsRelative?(Wt.addVectors(xn.min,rr.min),xn.expandByPoint(Wt),Wt.addVectors(xn.max,rr.max),xn.expandByPoint(Wt)):(xn.expandByPoint(rr.min),xn.expandByPoint(rr.max))}xn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Wt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Wt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Wt.fromBufferAttribute(a,l),c&&(vs.fromBufferAttribute(e,l),Wt.add(vs)),i=Math.max(i,n.distanceToSquared(Wt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Bt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let O=0;O<n.count;O++)a[O]=new z,c[O]=new z;let l=new z,h=new z,u=new z,d=new Pe,p=new Pe,_=new Pe,m=new z,g=new z;function f(O,v,T){l.fromBufferAttribute(n,O),h.fromBufferAttribute(n,v),u.fromBufferAttribute(n,T),d.fromBufferAttribute(r,O),p.fromBufferAttribute(r,v),_.fromBufferAttribute(r,T),h.sub(l),u.sub(l),p.sub(d),_.sub(d);let E=1/(p.x*_.y-_.x*p.y);isFinite(E)&&(m.copy(h).multiplyScalar(_.y).addScaledVector(u,-p.y).multiplyScalar(E),g.copy(u).multiplyScalar(p.x).addScaledVector(h,-_.x).multiplyScalar(E),a[O].add(m),a[v].add(m),a[T].add(m),c[O].add(g),c[v].add(g),c[T].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let O=0,v=y.length;O<v;++O){let T=y[O],E=T.start,F=T.count;for(let R=E,I=E+F;R<I;R+=3)f(e.getX(R+0),e.getX(R+1),e.getX(R+2))}let S=new z,x=new z,M=new z,b=new z;function A(O){M.fromBufferAttribute(i,O),b.copy(M);let v=a[O];S.copy(v),S.sub(M.multiplyScalar(M.dot(v))).normalize(),x.crossVectors(b,v);let E=x.dot(c[O])<0?-1:1;o.setXYZW(O,S.x,S.y,S.z,E)}for(let O=0,v=y.length;O<v;++O){let T=y[O],E=T.start,F=T.count;for(let R=E,I=E+F;R<I;R+=3)A(e.getX(R+0)),A(e.getX(R+1)),A(e.getX(R+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Bt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let i=new z,r=new z,o=new z,a=new z,c=new z,l=new z,h=new z,u=new z;if(e)for(let d=0,p=e.count;d<p;d+=3){let _=e.getX(d+0),m=e.getX(d+1),g=e.getX(d+2);i.fromBufferAttribute(t,_),r.fromBufferAttribute(t,m),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(m,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Wt.fromBufferAttribute(e,t),Wt.normalize(),e.setXYZ(t,Wt.x,Wt.y,Wt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),p=0,_=0;for(let m=0,g=c.length;m<g;m++){a.isInterleavedBufferAttribute?p=c[m]*a.data.stride+a.offset:p=c[m]*h;for(let f=0;f<h;f++)d[_++]=l[p++]}return new Bt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],p=e(d,n);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let p=l[u];h.push(p.toJSON(e.data))}h.length>0&&(i[c]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Th=new Ke,Fi=new Ri,ho=new un,Eh=new z,uo=new z,fo=new z,po=new z,Tc=new z,mo=new z,Ah=new z,go=new z,ut=class extends St{constructor(e=new Ft,t=new Vt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){mo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Tc.fromBufferAttribute(u,e),o?mo.addScaledVector(Tc,h):mo.addScaledVector(Tc.sub(t),h))}t.add(mo)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ho.copy(n.boundingSphere),ho.applyMatrix4(r),Fi.copy(e.ray).recast(e.near),!(ho.containsPoint(Fi.origin)===!1&&(Fi.intersectSphere(ho,Eh)===null||Fi.origin.distanceToSquared(Eh)>(e.far-e.near)**2))&&(Th.copy(r).invert(),Fi.copy(e.ray).applyMatrix4(Th),!(n.boundingBox!==null&&Fi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Fi)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,m=d.length;_<m;_++){let g=d[_],f=o[g.materialIndex],y=Math.max(g.start,p.start),S=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let x=y,M=S;x<M;x+=3){let b=a.getX(x),A=a.getX(x+1),O=a.getX(x+2);i=xo(this,f,e,n,l,h,u,b,A,O),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let _=Math.max(0,p.start),m=Math.min(a.count,p.start+p.count);for(let g=_,f=m;g<f;g+=3){let y=a.getX(g),S=a.getX(g+1),x=a.getX(g+2);i=xo(this,o,e,n,l,h,u,y,S,x),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let _=0,m=d.length;_<m;_++){let g=d[_],f=o[g.materialIndex],y=Math.max(g.start,p.start),S=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let x=y,M=S;x<M;x+=3){let b=x,A=x+1,O=x+2;i=xo(this,f,e,n,l,h,u,b,A,O),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let _=Math.max(0,p.start),m=Math.min(c.count,p.start+p.count);for(let g=_,f=m;g<f;g+=3){let y=g,S=g+1,x=g+2;i=xo(this,o,e,n,l,h,u,y,S,x),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function vd(s,e,t,n,i,r,o,a){let c;if(e.side===Xt?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===kn,a),c===null)return null;go.copy(a),go.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(go);return l<t.near||l>t.far?null:{distance:l,point:go.clone(),object:s}}function xo(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,uo),s.getVertexPosition(c,fo),s.getVertexPosition(l,po);let h=vd(s,e,t,n,uo,fo,po,Ah);if(h){let u=new z;wi.getBarycoord(Ah,uo,fo,po,u),i&&(h.uv=wi.getInterpolatedAttribute(i,a,c,l,u,new Pe)),r&&(h.uv1=wi.getInterpolatedAttribute(r,a,c,l,u,new Pe)),o&&(h.normal=wi.getInterpolatedAttribute(o,a,c,l,u,new z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new z,materialIndex:0};wi.getNormal(uo,fo,po,d.normal),h.face=d,h.barycoord=u}return h}var En=class s extends Ft{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,p=0;_("z","y","x",-1,-1,n,t,e,o,r,0),_("z","y","x",1,-1,n,t,-e,o,r,1),_("x","z","y",1,1,e,n,t,i,o,2),_("x","z","y",1,-1,e,n,-t,i,o,3),_("x","y","z",1,-1,e,t,n,i,r,4),_("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new lt(l,3)),this.setAttribute("normal",new lt(h,3)),this.setAttribute("uv",new lt(u,2));function _(m,g,f,y,S,x,M,b,A,O,v){let T=x/A,E=M/O,F=x/2,R=M/2,I=b/2,H=A+1,G=O+1,ee=0,W=0,ce=new z;for(let ge=0;ge<G;ge++){let pe=ge*E-R;for(let Re=0;Re<H;Re++){let Le=Re*T-F;ce[m]=Le*y,ce[g]=pe*S,ce[f]=I,l.push(ce.x,ce.y,ce.z),ce[m]=0,ce[g]=0,ce[f]=b>0?1:-1,h.push(ce.x,ce.y,ce.z),u.push(Re/A),u.push(1-ge/O),ee+=1}}for(let ge=0;ge<O;ge++)for(let pe=0;pe<A;pe++){let Re=d+pe+H*ge,Le=d+pe+H*(ge+1),Ge=d+(pe+1)+H*(ge+1),Ne=d+(pe+1)+H*ge;c.push(Re,Le,Ne),c.push(Le,Ge,Ne),W+=6}a.addGroup(p,W,v),p+=W,d+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ns(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function jt(s){let e={};for(let t=0;t<s.length;t++){let n=ns(s[t]);for(let i in n)e[i]=n[i]}return e}function yd(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function fl(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}var qa={clone:ns,merge:jt},Md=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Rt=class extends nn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Md,this.fragmentShader=bd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ns(e.uniforms),this.uniformsGroups=yd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},vr=class extends St{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ke,this.projectionMatrix=new Ke,this.projectionMatrixInverse=new Ke,this.coordinateSystem=Bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Si=new z,Rh=new Pe,Ch=new Pe,Lt=class extends vr{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Gi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(hr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Gi*2*Math.atan(Math.tan(hr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Si.x,Si.y).multiplyScalar(-e/Si.z),Si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Si.x,Si.y).multiplyScalar(-e/Si.z)}getViewSize(e,t){return this.getViewBounds(e,Rh,Ch),t.subVectors(Ch,Rh)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(hr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ys=-90,Ms=1,Lo=class extends St{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Lt(ys,Ms,e,t);i.layers=this.layers,this.add(i);let r=new Lt(ys,Ms,e,t);r.layers=this.layers,this.add(r);let o=new Lt(ys,Ms,e,t);o.layers=this.layers,this.add(o);let a=new Lt(ys,Ms,e,t);a.layers=this.layers,this.add(a);let c=new Lt(ys,Ms,e,t);c.layers=this.layers,this.add(c);let l=new Lt(ys,Ms,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Bn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===mr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},yr=class extends kt{constructor(e=[],t=Qi,n,i,r,o,a,c,l,h){super(e,t,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Uo=class extends Zt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new yr(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new En(5,5,5),r=new Rt({name:"CubemapFromEquirect",uniforms:ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xt,blending:gi});r.uniforms.tEquirect.value=t;let o=new ut(i,r),a=t.minFilter;return t.minFilter===_n&&(t.minFilter=Ut),new Lo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},qt=class extends St{constructor(){super(),this.isGroup=!0,this.type="Group"}},Sd={type:"move"},Is=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let m of e.hand.values()){let g=t.getJointPose(m,n),f=this._getHandJoint(l,m);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,_=.005;l.inputState.pinching&&d>p+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Sd)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new qt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Mr=class extends St{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tn,this.environmentIntensity=1,this.environmentRotation=new Tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ps=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Io,this.updateRanges=[],this.version=0,this.uuid=zn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},en=new z,Ds=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=On(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=gt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=On(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=On(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=On(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=On(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),i=gt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),i=gt(i,this.array),r=gt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Bt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Ih=new z,Ph=new nt,Dh=new nt,wd=new z,Lh=new Ke,_o=new z,Ec=new un,Uh=new Ke,Ac=new Ri,br=class extends ut{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Fc,this.bindMatrix=new Ke,this.bindMatrixInverse=new Ke,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Nt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,_o),this.boundingBox.expandByPoint(_o)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new un),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,_o),this.boundingSphere.expandByPoint(_o)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ec.copy(this.boundingSphere),Ec.applyMatrix4(i),e.ray.intersectsSphere(Ec)!==!1&&(Uh.copy(i).invert(),Ac.copy(e.ray).applyMatrix4(Uh),!(this.boundingBox!==null&&Ac.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ac)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new nt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Fc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Eu?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Ph.fromBufferAttribute(i.attributes.skinIndex,e),Dh.fromBufferAttribute(i.attributes.skinWeight,e),Ih.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Dh.getComponent(r);if(o!==0){let a=Ph.getComponent(r);Lh.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(wd.copy(Ih).applyMatrix4(Lh),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Ls=class extends St{constructor(){super(),this.isBone=!0,this.type="Bone"}},Wi=class extends kt{constructor(e=null,t=1,n=1,i,r,o,a,c,l=Yt,h=Yt,u,d){super(null,o,a,c,l,h,i,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Nh=new Ke,Td=new Ke,Sr=class s{constructor(e=[],t=[]){this.uuid=zn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ke)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ke;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Td;Nh.multiplyMatrices(a,t[r]),Nh.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Wi(t,e,e,sn,Cn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Ls),this.bones.push(o),this.boneInverses.push(new Ke().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},Ci=class extends Bt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},bs=new Ke,Fh=new Ke,vo=[],Oh=new Nt,Ed=new Ke,or=new ut,ar=new un,li=class extends ut{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ci(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Ed)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Nt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bs),Oh.copy(e.boundingBox).applyMatrix4(bs),this.boundingBox.union(Oh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new un),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bs),ar.copy(e.boundingSphere).applyMatrix4(bs),this.boundingSphere.union(ar)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(or.geometry=this.geometry,or.material=this.material,or.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ar.copy(this.boundingSphere),ar.applyMatrix4(n),e.ray.intersectsSphere(ar)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,bs),Fh.multiplyMatrices(n,bs),or.matrixWorld=Fh,or.raycast(e,vo);for(let o=0,a=vo.length;o<a;o++){let c=vo[o];c.instanceId=r,c.object=this,t.push(c)}vo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ci(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Wi(new Float32Array(i*this.count),i,this.count,Pi,Cn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Rc=new z,Ad=new z,Rd=new je,hn=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Rc.subVectors(n,t).cross(Ad.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Rc),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Rd.getNormalMatrix(e),i=this.coplanarPoint(Rc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Oi=new un,Cd=new Pe(.5,.5),yo=new z,Us=class{constructor(e=new hn,t=new hn,n=new hn,i=new hn,r=new hn,o=new hn){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Bn,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],p=r[7],_=r[8],m=r[9],g=r[10],f=r[11],y=r[12],S=r[13],x=r[14],M=r[15];if(i[0].setComponents(l-o,p-h,f-_,M-y).normalize(),i[1].setComponents(l+o,p+h,f+_,M+y).normalize(),i[2].setComponents(l+a,p+u,f+m,M+S).normalize(),i[3].setComponents(l-a,p-u,f-m,M-S).normalize(),n)i[4].setComponents(c,d,g,x).normalize(),i[5].setComponents(l-c,p-d,f-g,M-x).normalize();else if(i[4].setComponents(l-c,p-d,f-g,M-x).normalize(),t===Bn)i[5].setComponents(l+c,p+d,f+g,M+x).normalize();else if(t===mr)i[5].setComponents(c,d,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Oi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Oi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Oi)}intersectsSprite(e){Oi.center.set(0,0,0);let t=Cd.distanceTo(e.center);return Oi.radius=.7071067811865476+t,Oi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Oi)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(yo.x=i.normal.x>0?e.max.x:e.min.x,yo.y=i.normal.y>0?e.max.y:e.min.y,yo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(yo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ns=class extends nn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new He(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},No=new z,Fo=new z,Bh=new Ke,cr=new Ri,Mo=new un,Cc=new z,zh=new z,Xi=class extends St{constructor(e=new Ft,t=new Ns){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)No.fromBufferAttribute(t,i-1),Fo.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=No.distanceTo(Fo);e.setAttribute("lineDistance",new lt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Mo.copy(n.boundingSphere),Mo.applyMatrix4(i),Mo.radius+=r,e.ray.intersectsSphere(Mo)===!1)return;Bh.copy(i).invert(),cr.copy(e.ray).applyMatrix4(Bh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let p=Math.max(0,o.start),_=Math.min(h.count,o.start+o.count);for(let m=p,g=_-1;m<g;m+=l){let f=h.getX(m),y=h.getX(m+1),S=bo(this,e,cr,c,f,y,m);S&&t.push(S)}if(this.isLineLoop){let m=h.getX(_-1),g=h.getX(p),f=bo(this,e,cr,c,m,g,_-1);f&&t.push(f)}}else{let p=Math.max(0,o.start),_=Math.min(d.count,o.start+o.count);for(let m=p,g=_-1;m<g;m+=l){let f=bo(this,e,cr,c,m,m+1,m);f&&t.push(f)}if(this.isLineLoop){let m=bo(this,e,cr,c,_-1,p,_-1);m&&t.push(m)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function bo(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(No.fromBufferAttribute(a,i),Fo.fromBufferAttribute(a,r),t.distanceSqToSegment(No,Fo,Cc,zh)>n)return;Cc.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(Cc);if(!(l<e.near||l>e.far))return{distance:l,point:zh.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var kh=new z,Vh=new z,wr=class extends Xi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)kh.fromBufferAttribute(t,i),Vh.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+kh.distanceTo(Vh);e.setAttribute("lineDistance",new lt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Tr=class extends Xi{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Fs=class extends nn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Hh=new Ke,Vc=new Ri,So=new un,wo=new z,Er=class extends St{constructor(e=new Ft,t=new Fs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),So.copy(n.boundingSphere),So.applyMatrix4(i),So.radius+=r,e.ray.intersectsSphere(So)===!1)return;Hh.copy(i).invert(),Vc.copy(e.ray).applyMatrix4(Hh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let _=d,m=p;_<m;_++){let g=l.getX(_);wo.fromBufferAttribute(u,g),Gh(wo,g,c,i,e,t,this)}}else{let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let _=d,m=p;_<m;_++)wo.fromBufferAttribute(u,_),Gh(wo,_,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Gh(s,e,t,n,i,r,o){let a=Vc.distanceSqToPoint(s);if(a<t){let c=new z;Vc.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var qi=class extends kt{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Yi=class extends kt{constructor(e,t,n=jn,i,r,o,a=Yt,c=Yt,l,h=Ts,u=1){if(h!==Ts&&h!==Gs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Rs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ar=class extends kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Rr=class s extends Ft{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new z,h=new Pe;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=n+u/t*i;l.x=e*Math.cos(p),l.y=e*Math.sin(p),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new lt(o,3)),this.setAttribute("normal",new lt(a,3)),this.setAttribute("uv",new lt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},qn=class s extends Ft{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],p=[],_=0,m=[],g=n/2,f=0;y(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new lt(u,3)),this.setAttribute("normal",new lt(d,3)),this.setAttribute("uv",new lt(p,2));function y(){let x=new z,M=new z,b=0,A=(t-e)/n;for(let O=0;O<=r;O++){let v=[],T=O/r,E=T*(t-e)+e;for(let F=0;F<=i;F++){let R=F/i,I=R*c+a,H=Math.sin(I),G=Math.cos(I);M.x=E*H,M.y=-T*n+g,M.z=E*G,u.push(M.x,M.y,M.z),x.set(H,A,G).normalize(),d.push(x.x,x.y,x.z),p.push(R,1-T),v.push(_++)}m.push(v)}for(let O=0;O<i;O++)for(let v=0;v<r;v++){let T=m[v][O],E=m[v+1][O],F=m[v+1][O+1],R=m[v][O+1];(e>0||v!==0)&&(h.push(T,E,R),b+=3),(t>0||v!==r-1)&&(h.push(E,F,R),b+=3)}l.addGroup(f,b,0),f+=b}function S(x){let M=_,b=new Pe,A=new z,O=0,v=x===!0?e:t,T=x===!0?1:-1;for(let F=1;F<=i;F++)u.push(0,g*T,0),d.push(0,T,0),p.push(.5,.5),_++;let E=_;for(let F=0;F<=i;F++){let I=F/i*c+a,H=Math.cos(I),G=Math.sin(I);A.x=v*G,A.y=g*T,A.z=v*H,u.push(A.x,A.y,A.z),d.push(0,T,0),b.x=H*.5+.5,b.y=G*.5*T+.5,p.push(b.x,b.y),_++}for(let F=0;F<i;F++){let R=M+F,I=E+F;x===!0?h.push(I,I+1,R):h.push(I+1,I,R),O+=3}l.addGroup(f,O,x===!0?1:2),f+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var An=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);let h=n[i],d=n[i+1]-h,p=(o-h)/d;return(i+p)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),c=t||(o.isVector2?new Pe:new z);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new z,i=[],r=[],o=[],a=new z,c=new Ke;for(let p=0;p<=e;p++){let _=p/e;i[p]=this.getTangentAt(_,new z)}r[0]=new z,o[0]=new z;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(i[p-1],i[p]),a.length()>Number.EPSILON){a.normalize();let _=Math.acos(et(i[p-1].dot(i[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,_))}o[p].crossVectors(i[p],r[p])}if(t===!0){let p=Math.acos(et(r[0].dot(r[e]),-1,1));p/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let _=1;_<=e;_++)r[_].applyMatrix4(c.makeRotationAxis(i[_],p*_)),o[_].crossVectors(i[_],r[_])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Cr=class extends An{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Pe){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,p=l-this.aY;c=d*h-p*u+this.aX,l=d*u+p*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Oo=class extends Cr{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function dl(){let s=0,e=0,t=0,n=0;function i(r,o,a,c){s=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,p=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,p*=h,i(o,a,d,p)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var To=new z,Ic=new dl,Pc=new dl,Dc=new dl,Ii=class extends An{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new z){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%r]:(To.subVectors(i[0],i[1]).add(i[0]),l=To);let u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(To.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=To),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,_=Math.pow(l.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(d),p),g=Math.pow(d.distanceToSquared(h),p);m<1e-4&&(m=1),_<1e-4&&(_=m),g<1e-4&&(g=m),Ic.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,_,m,g),Pc.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,_,m,g),Dc.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,_,m,g)}else this.curveType==="catmullrom"&&(Ic.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Pc.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Dc.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Ic.calc(c),Pc.calc(c),Dc.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new z().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Wh(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,c=s*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*s+t}function Id(s,e){let t=1-s;return t*t*e}function Pd(s,e){return 2*(1-s)*s*e}function Dd(s,e){return s*s*e}function fr(s,e,t,n){return Id(s,e)+Pd(s,t)+Dd(s,n)}function Ld(s,e){let t=1-s;return t*t*t*e}function Ud(s,e){let t=1-s;return 3*t*t*s*e}function Nd(s,e){return 3*(1-s)*s*s*e}function Fd(s,e){return s*s*s*e}function dr(s,e,t,n,i){return Ld(s,e)+Ud(s,t)+Nd(s,n)+Fd(s,i)}var Bo=class extends An{constructor(e=new Pe,t=new Pe,n=new Pe,i=new Pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Pe){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(dr(e,i.x,r.x,o.x,a.x),dr(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},zo=class extends An{constructor(e=new z,t=new z,n=new z,i=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new z){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(dr(e,i.x,r.x,o.x,a.x),dr(e,i.y,r.y,o.y,a.y),dr(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ko=class extends An{constructor(e=new Pe,t=new Pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Pe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vo=class extends An{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ho=class extends An{constructor(e=new Pe,t=new Pe,n=new Pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Pe){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(fr(e,i.x,r.x,o.x),fr(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ir=class extends An{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(fr(e,i.x,r.x,o.x),fr(e,i.y,r.y,o.y),fr(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Go=class extends An{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Pe){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Wh(a,c.x,l.x,h.x,u.x),Wh(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Pe().fromArray(i))}return this}},Od=Object.freeze({__proto__:null,ArcCurve:Oo,CatmullRomCurve3:Ii,CubicBezierCurve:Bo,CubicBezierCurve3:zo,EllipseCurve:Cr,LineCurve:ko,LineCurve3:Vo,QuadraticBezierCurve:Ho,QuadraticBezierCurve3:Ir,SplineCurve:Go});var Os=class s extends Ft{constructor(e=[new Pe(0,-.5),new Pe(.5,0),new Pe(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=et(i,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/t,u=new z,d=new Pe,p=new z,_=new z,m=new z,g=0,f=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:g=e[y+1].x-e[y].x,f=e[y+1].y-e[y].y,p.x=f*1,p.y=-g,p.z=f*0,m.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case e.length-1:c.push(m.x,m.y,m.z);break;default:g=e[y+1].x-e[y].x,f=e[y+1].y-e[y].y,p.x=f*1,p.y=-g,p.z=f*0,_.copy(p),p.x+=m.x,p.y+=m.y,p.z+=m.z,p.normalize(),c.push(p.x,p.y,p.z),m.copy(_)}for(let y=0;y<=t;y++){let S=n+y*h*i,x=Math.sin(S),M=Math.cos(S);for(let b=0;b<=e.length-1;b++){u.x=e[b].x*x,u.y=e[b].y,u.z=e[b].x*M,o.push(u.x,u.y,u.z),d.x=y/t,d.y=b/(e.length-1),a.push(d.x,d.y);let A=c[3*b+0]*x,O=c[3*b+1],v=c[3*b+0]*M;l.push(A,O,v)}}for(let y=0;y<t;y++)for(let S=0;S<e.length-1;S++){let x=S+y*e.length,M=x,b=x+e.length,A=x+e.length+1,O=x+1;r.push(M,b,O),r.push(A,O,b)}this.setIndex(r),this.setAttribute("position",new lt(o,3)),this.setAttribute("uv",new lt(a,2)),this.setAttribute("normal",new lt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}};var $t=class s extends Ft{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=e/a,d=t/c,p=[],_=[],m=[],g=[];for(let f=0;f<h;f++){let y=f*d-o;for(let S=0;S<l;S++){let x=S*u-r;_.push(x,-y,0),m.push(0,0,1),g.push(S/a),g.push(1-f/c)}}for(let f=0;f<c;f++)for(let y=0;y<a;y++){let S=y+l*f,x=y+l*(f+1),M=y+1+l*(f+1),b=y+1+l*f;p.push(S,x,b),p.push(x,M,b)}this.setIndex(p),this.setAttribute("position",new lt(_,3)),this.setAttribute("normal",new lt(m,3)),this.setAttribute("uv",new lt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var Rn=class s extends Ft{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new z,d=new z,p=[],_=[],m=[],g=[];for(let f=0;f<=n;f++){let y=[],S=f/n,x=0;f===0&&o===0?x=.5/t:f===n&&c===Math.PI&&(x=-.5/t);for(let M=0;M<=t;M++){let b=M/t;u.x=-e*Math.cos(i+b*r)*Math.sin(o+S*a),u.y=e*Math.cos(o+S*a),u.z=e*Math.sin(i+b*r)*Math.sin(o+S*a),_.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),g.push(b+x,1-S),y.push(l++)}h.push(y)}for(let f=0;f<n;f++)for(let y=0;y<t;y++){let S=h[f][y+1],x=h[f][y],M=h[f+1][y],b=h[f+1][y+1];(f!==0||o>0)&&p.push(S,x,b),(f!==n-1||c<Math.PI)&&p.push(x,M,b)}this.setIndex(p),this.setAttribute("position",new lt(_,3)),this.setAttribute("normal",new lt(m,3)),this.setAttribute("uv",new lt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Bs=class s extends Ft{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],c=[],l=[],h=new z,u=new z,d=new z;for(let p=0;p<=n;p++)for(let _=0;_<=i;_++){let m=_/i*r,g=p/n*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(m),u.y=(e+t*Math.cos(g))*Math.sin(m),u.z=t*Math.sin(g),a.push(u.x,u.y,u.z),h.x=e*Math.cos(m),h.y=e*Math.sin(m),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(_/i),l.push(p/n)}for(let p=1;p<=n;p++)for(let _=1;_<=i;_++){let m=(i+1)*p+_-1,g=(i+1)*(p-1)+_-1,f=(i+1)*(p-1)+_,y=(i+1)*p+_;o.push(m,g,y),o.push(g,f,y)}this.setIndex(o),this.setAttribute("position",new lt(a,3)),this.setAttribute("normal",new lt(c,3)),this.setAttribute("uv",new lt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Zi=class s extends Ft{constructor(e=new Ir(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new z,c=new z,l=new Pe,h=new z,u=[],d=[],p=[],_=[];m(),this.setIndex(_),this.setAttribute("position",new lt(u,3)),this.setAttribute("normal",new lt(d,3)),this.setAttribute("uv",new lt(p,2));function m(){for(let S=0;S<t;S++)g(S);g(r===!1?t:0),y(),f()}function g(S){h=e.getPointAt(S/t,h);let x=o.normals[S],M=o.binormals[S];for(let b=0;b<=i;b++){let A=b/i*Math.PI*2,O=Math.sin(A),v=-Math.cos(A);c.x=v*x.x+O*M.x,c.y=v*x.y+O*M.y,c.z=v*x.z+O*M.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function f(){for(let S=1;S<=t;S++)for(let x=1;x<=i;x++){let M=(i+1)*(S-1)+(x-1),b=(i+1)*S+(x-1),A=(i+1)*S+x,O=(i+1)*(S-1)+x;_.push(M,b,O),_.push(b,A,O)}}function y(){for(let S=0;S<=t;S++)for(let x=0;x<=i;x++)l.x=S/t,l.y=x/i,p.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new Od[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Ki=class extends nn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new He(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xa,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},fn=class extends Ki{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Pe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return et(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new He(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new He(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new He(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},bt=class extends nn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new He(16777215),this.specular=new He(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xa,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=aa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Wo=class extends nn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ru,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Xo=class extends nn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Eo(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Bd(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function zd(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Xh(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function Vu(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var hi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},qo=class extends hi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Oc,endingEnd:Oc}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Bc:r=e,a=2*t-n;break;case zc:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Bc:o=e,c=2*n-t;break;case zc:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,_=(n-t)/(i-t),m=_*_,g=m*_,f=-d*g+2*d*m-d*_,y=(1+d)*g+(-1.5-2*d)*m+(-.5+d)*_+1,S=(-1-p)*g+(1.5+p)*m+.5*_,x=p*g-p*m;for(let M=0;M!==a;++M)r[M]=f*o[h+M]+y*o[l+M]+S*o[c+M]+x*o[u+M];return r}},Yo=class extends hi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},Zo=class extends hi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},dn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Eo(t,this.TimeBufferType),this.values=Eo(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Eo(e.times,Array),values:Eo(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Zo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Yo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new qo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Vi:t=this.InterpolantFactoryMethodDiscrete;break;case Hi:t=this.InterpolantFactoryMethodLinear;break;case Ao:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vi;case this.InterpolantFactoryMethodLinear:return Hi;case this.InterpolantFactoryMethodSmooth:return Ao}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&Bd(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ao,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(i)c=!0;else{let u=a*n,d=u-n,p=u+n;for(let _=0;_!==n;++_){let m=t[u+_];if(m!==t[d+_]||m!==t[p+_]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let p=0;p!==n;++p)t[d+p]=t[u+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};dn.prototype.ValueTypeName="";dn.prototype.TimeBufferType=Float32Array;dn.prototype.ValueBufferType=Float32Array;dn.prototype.DefaultInterpolation=Hi;var ui=class extends dn{constructor(e,t,n){super(e,t,n)}};ui.prototype.ValueTypeName="bool";ui.prototype.ValueBufferType=Array;ui.prototype.DefaultInterpolation=Vi;ui.prototype.InterpolantFactoryMethodLinear=void 0;ui.prototype.InterpolantFactoryMethodSmooth=void 0;var Pr=class extends dn{constructor(e,t,n,i){super(e,t,n,i)}};Pr.prototype.ValueTypeName="color";var Yn=class extends dn{constructor(e,t,n,i){super(e,t,n,i)}};Yn.prototype.ValueTypeName="number";var Ko=class extends hi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t),l=e*a;for(let h=l+a;l!==h;l+=4)wn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Zn=class extends dn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Ko(this.times,this.values,this.getValueSize(),e)}};Zn.prototype.ValueTypeName="quaternion";Zn.prototype.InterpolantFactoryMethodSmooth=void 0;var fi=class extends dn{constructor(e,t,n){super(e,t,n)}};fi.prototype.ValueTypeName="string";fi.prototype.ValueBufferType=Array;fi.prototype.DefaultInterpolation=Vi;fi.prototype.InterpolantFactoryMethodLinear=void 0;fi.prototype.InterpolantFactoryMethodSmooth=void 0;var Kn=class extends dn{constructor(e,t,n,i){super(e,t,n,i)}};Kn.prototype.ValueTypeName="vector";var Dr=class{constructor(e="",t=-1,n=[],i=Au){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=zn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Vd(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(dn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=zd(c);c=Xh(c,1,h),l=Xh(l,1,h),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Yn(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(l)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,p,_,m){if(p.length!==0){let g=[],f=[];Vu(p,g,f,_),g.length!==0&&m.push(new u(d,g,f))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let d=l[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let p={},_;for(_=0;_<d.length;_++)if(d[_].morphTargets)for(let m=0;m<d[_].morphTargets.length;m++)p[d[_].morphTargets[m]]=-1;for(let m in p){let g=[],f=[];for(let y=0;y!==d[_].morphTargets.length;++y){let S=d[_];g.push(S.time),f.push(S.morphTarget===m?1:0)}i.push(new Yn(".morphTargetInfluence["+m+"]",g,f))}c=p.length*o}else{let p=".bones["+t[u].name+"]";n(Kn,p+".position",d,"pos",i),n(Zn,p+".quaternion",d,"rot",i),n(Kn,p+".scale",d,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function kd(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Yn;case"vector":case"vector2":case"vector3":case"vector4":return Kn;case"color":return Pr;case"quaternion":return Zn;case"bool":case"boolean":return ui;case"string":return fi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Vd(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=kd(s.type);if(s.times===void 0){let t=[],n=[];Vu(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var Xn={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Jo=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let p=l[u],_=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Hu=new Jo,Jn=class{constructor(e){this.manager=e!==void 0?e:Hu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Jn.DEFAULT_MATERIAL_NAME="__DEFAULT";var oi={},Hc=class extends Error{constructor(e,t){super(e),this.response=t}},zs=class extends Jn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Xn.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(oi[e]!==void 0){oi[e].push({onLoad:t,onProgress:n,onError:i});return}oi[e]=[],oi[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=oi[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),p=d?parseInt(d):0,_=p!==0,m=0,g=new ReadableStream({start(f){y();function y(){u.read().then(({done:S,value:x})=>{if(S)f.close();else{m+=x.byteLength;let M=new ProgressEvent("progress",{lengthComputable:_,loaded:m,total:p});for(let b=0,A=h.length;b<A;b++){let O=h[b];O.onProgress&&O.onProgress(M)}f.enqueue(x),y()}},S=>{f.error(S)})}}});return new Response(g)}else throw new Hc(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,p=new TextDecoder(d);return l.arrayBuffer().then(_=>p.decode(_))}}}).then(l=>{Xn.add(`file:${e}`,l);let h=oi[e];delete oi[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onLoad&&p.onLoad(l)}}).catch(l=>{let h=oi[e];if(h===void 0)throw this.manager.itemError(e),l;delete oi[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onError&&p.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ss=new WeakMap,$o=class extends Jn{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Xn.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=Ss.get(o);u===void 0&&(u=[],Ss.set(o,u)),u.push({onLoad:t,onError:i})}return o}let a=Es("img");function c(){h(),t&&t(this);let u=Ss.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onLoad&&p.onLoad(this)}Ss.delete(this),r.manager.itemEnd(e)}function l(u){h(),i&&i(u),Xn.remove(`image:${e}`);let d=Ss.get(this)||[];for(let p=0;p<d.length;p++){let _=d[p];_.onError&&_.onError(u)}Ss.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Xn.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var di=class extends Jn{constructor(e){super(e)}load(e,t,n,i){let r=new kt,o=new $o(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Ji=class extends St{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new He(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Lr=class extends Ji{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.groundColor=new He(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Lc=new Ke,qh=new z,Yh=new z,Ur=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pe(512,512),this.mapType=Vn,this.map=null,this.mapPass=null,this.matrix=new Ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Us,this._frameExtents=new Pe(1,1),this._viewportCount=1,this._viewports=[new nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;qh.setFromMatrixPosition(e.matrixWorld),t.position.copy(qh),Yh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Yh),t.updateMatrixWorld(),Lc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Lc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Lc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Gc=class extends Ur{constructor(){super(new Lt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Gi*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Nr=class extends Ji{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Gc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Zh=new Ke,lr=new z,Uc=new z,Wc=class extends Ur{constructor(){super(new Lt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Pe(4,2),this._viewportCount=6,this._viewports=[new nt(2,1,1,1),new nt(0,1,1,1),new nt(3,1,1,1),new nt(1,1,1,1),new nt(3,0,1,1),new nt(1,0,1,1)],this._cubeDirections=[new z(1,0,0),new z(-1,0,0),new z(0,0,1),new z(0,0,-1),new z(0,1,0),new z(0,-1,0)],this._cubeUps=[new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,0,1),new z(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),lr.setFromMatrixPosition(e.matrixWorld),n.position.copy(lr),Uc.copy(n.position),Uc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Uc),n.updateMatrixWorld(),i.makeTranslation(-lr.x,-lr.y,-lr.z),Zh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zh,n.coordinateSystem,n.reversedDepth)}},$i=class extends Ji{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Wc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},pi=class extends vr{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Xc=class extends Ur{constructor(){super(new pi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ji=class extends Ji{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.shadow=new Xc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var mi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Nc=new WeakMap,Fr=class extends Jn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Xn.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(Nc.has(o)===!0)i&&i(Nc.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Xn.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),Nc.set(c,l),Xn.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Xn.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var jo=class extends Lt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var pl="\\[\\]\\.:\\/",Hd=new RegExp("["+pl+"]","g"),ml="[^"+pl+"]",Gd="[^"+pl.replace("\\.","")+"]",Wd=/((?:WC+[\/:])*)/.source.replace("WC",ml),Xd=/(WCOD+)?/.source.replace("WCOD",Gd),qd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ml),Yd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ml),Zd=new RegExp("^"+Wd+Xd+qd+Yd+"$"),Kd=["material","materials","bones","map"],qc=class{constructor(e,t,n){let i=n||yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},yt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Hd,"")}static parseTrackName(e){let t=Zd.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Kd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[i];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yt.Composite=qc;yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};yt.prototype.GetterByBindingType=[yt.prototype._getValue_direct,yt.prototype._getValue_array,yt.prototype._getValue_arrayElement,yt.prototype._getValue_toArray];yt.prototype.SetterByBindingTypeAndVersioning=[[yt.prototype._setValue_direct,yt.prototype._setValue_direct_setNeedsUpdate,yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_array,yt.prototype._setValue_array_setNeedsUpdate,yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_arrayElement,yt.prototype._setValue_arrayElement_setNeedsUpdate,yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_fromArray,yt.prototype._setValue_fromArray_setNeedsUpdate,yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var a_=new Float32Array(1);var Kh=new Ke,Or=class{constructor(e,t,n=0,i=1/0){this.ray=new Ri(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Cs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Kh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Kh),this}intersectObject(e,t=!0,n=[]){return Yc(e,this,n,t),n.sort(Jh),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Yc(e[i],this,n,t);return n.sort(Jh),n}};function Jh(s,e){return s.distance-e.distance}function Yc(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)Yc(r[o],e,t,!0)}}function gl(s,e,t,n){let i=Jd(n);switch(t){case il:return s*e;case Pi:return s*e/i.components*i.byteLength;case pa:return s*e/i.components*i.byteLength;case rl:return s*e*2/i.components*i.byteLength;case ma:return s*e*2/i.components*i.byteLength;case sl:return s*e*3/i.components*i.byteLength;case sn:return s*e*4/i.components*i.byteLength;case ga:return s*e*4/i.components*i.byteLength;case kr:case Vr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Hr:case Gr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case _a:case ya:return Math.max(s,16)*Math.max(e,8)/4;case xa:case va:return Math.max(s,8)*Math.max(e,8)/2;case Ma:case ba:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Sa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case wa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ta:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Ea:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Aa:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Ra:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Ca:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Ia:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Pa:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Da:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case La:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Ua:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Na:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Fa:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Oa:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Ba:case za:case ka:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Va:case Ha:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Ga:case Wa:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Jd(s){switch(s){case Vn:case Qc:return{byteLength:1,components:1};case Vs:case el:case Hn:return{byteLength:2,components:1};case fa:case da:return{byteLength:2,components:4};case jn:case ua:case Cn:return{byteLength:4,components:1};case tl:case nl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function df(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function jd(s){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,h),a.onUploadCallback();let p;if(l instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=s.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=s.SHORT;else if(l instanceof Uint32Array)p=s.UNSIGNED_INT;else if(l instanceof Int32Array)p=s.INT;else if(l instanceof Int8Array)p=s.BYTE;else if(l instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(s.bindBuffer(l,a),u.length===0)s.bufferSubData(l,0,h);else{u.sort((p,_)=>p.start-_.start);let d=0;for(let p=1;p<u.length;p++){let _=u[d],m=u[p];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++d,u[d]=m)}u.length=d+1;for(let p=0,_=u.length;p<_;p++){let m=u[p];s.bufferSubData(l,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var Qd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ep=`#ifdef USE_ALPHAHASH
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
#endif`,tp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,np=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ip=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rp=`#ifdef USE_AOMAP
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
#endif`,op=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ap=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,cp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,up=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fp=`#ifdef USE_IRIDESCENCE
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
#endif`,dp=`#ifdef USE_BUMPMAP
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
#endif`,pp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,mp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_p=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,vp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,yp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Mp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,bp=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Sp=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,wp=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Tp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ep=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ap=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ip=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Dp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Lp=`#ifdef USE_ENVMAP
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
#endif`,Up=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Np=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Fp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Op=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,kp=`#ifdef USE_GRADIENTMAP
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
}`,Vp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wp=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,Xp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,qp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Yp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Kp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,$p=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,jp=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Qp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,e0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,t0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,n0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,i0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,s0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,r0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,o0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,a0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,c0=`#if defined( USE_POINTS_UV )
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
#endif`,l0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,h0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,u0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,f0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,d0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,p0=`#ifdef USE_MORPHTARGETS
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
#endif`,m0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,g0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,x0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,_0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,v0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,y0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,M0=`#ifdef USE_NORMALMAP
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
#endif`,b0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,S0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,w0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,T0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,E0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,A0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,R0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,C0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,I0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,P0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,D0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,L0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,U0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,N0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,F0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,O0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,B0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,z0=`#ifdef USE_SKINNING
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
#endif`,k0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,V0=`#ifdef USE_SKINNING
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
#endif`,H0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,G0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,W0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,X0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,q0=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Y0=`#ifdef USE_TRANSMISSION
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
#endif`,Z0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,j0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Q0=`uniform sampler2D t2D;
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
}`,em=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,im=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sm=`#include <common>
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
}`,rm=`#if DEPTH_PACKING == 3200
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
}`,om=`#define DISTANCE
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
}`,am=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,lm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hm=`uniform float scale;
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
}`,um=`uniform vec3 diffuse;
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
}`,fm=`#include <common>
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
}`,dm=`uniform vec3 diffuse;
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
}`,pm=`#define LAMBERT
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
}`,mm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,gm=`#define MATCAP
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
}`,xm=`#define MATCAP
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
}`,_m=`#define NORMAL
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
}`,vm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,ym=`#define PHONG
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
}`,Mm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,bm=`#define STANDARD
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
}`,Sm=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,wm=`#define TOON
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
}`,Tm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Em=`uniform float size;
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
}`,Am=`uniform vec3 diffuse;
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
}`,Rm=`#include <common>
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
}`,Cm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Im=`uniform float rotation;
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
}`,Pm=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:Qd,alphahash_pars_fragment:ep,alphamap_fragment:tp,alphamap_pars_fragment:np,alphatest_fragment:ip,alphatest_pars_fragment:sp,aomap_fragment:rp,aomap_pars_fragment:op,batching_pars_vertex:ap,batching_vertex:cp,begin_vertex:lp,beginnormal_vertex:hp,bsdfs:up,iridescence_fragment:fp,bumpmap_pars_fragment:dp,clipping_planes_fragment:pp,clipping_planes_pars_fragment:mp,clipping_planes_pars_vertex:gp,clipping_planes_vertex:xp,color_fragment:_p,color_pars_fragment:vp,color_pars_vertex:yp,color_vertex:Mp,common:bp,cube_uv_reflection_fragment:Sp,defaultnormal_vertex:wp,displacementmap_pars_vertex:Tp,displacementmap_vertex:Ep,emissivemap_fragment:Ap,emissivemap_pars_fragment:Rp,colorspace_fragment:Cp,colorspace_pars_fragment:Ip,envmap_fragment:Pp,envmap_common_pars_fragment:Dp,envmap_pars_fragment:Lp,envmap_pars_vertex:Up,envmap_physical_pars_fragment:Xp,envmap_vertex:Np,fog_vertex:Fp,fog_pars_vertex:Op,fog_fragment:Bp,fog_pars_fragment:zp,gradientmap_pars_fragment:kp,lightmap_pars_fragment:Vp,lights_lambert_fragment:Hp,lights_lambert_pars_fragment:Gp,lights_pars_begin:Wp,lights_toon_fragment:qp,lights_toon_pars_fragment:Yp,lights_phong_fragment:Zp,lights_phong_pars_fragment:Kp,lights_physical_fragment:Jp,lights_physical_pars_fragment:$p,lights_fragment_begin:jp,lights_fragment_maps:Qp,lights_fragment_end:e0,logdepthbuf_fragment:t0,logdepthbuf_pars_fragment:n0,logdepthbuf_pars_vertex:i0,logdepthbuf_vertex:s0,map_fragment:r0,map_pars_fragment:o0,map_particle_fragment:a0,map_particle_pars_fragment:c0,metalnessmap_fragment:l0,metalnessmap_pars_fragment:h0,morphinstance_vertex:u0,morphcolor_vertex:f0,morphnormal_vertex:d0,morphtarget_pars_vertex:p0,morphtarget_vertex:m0,normal_fragment_begin:g0,normal_fragment_maps:x0,normal_pars_fragment:_0,normal_pars_vertex:v0,normal_vertex:y0,normalmap_pars_fragment:M0,clearcoat_normal_fragment_begin:b0,clearcoat_normal_fragment_maps:S0,clearcoat_pars_fragment:w0,iridescence_pars_fragment:T0,opaque_fragment:E0,packing:A0,premultiplied_alpha_fragment:R0,project_vertex:C0,dithering_fragment:I0,dithering_pars_fragment:P0,roughnessmap_fragment:D0,roughnessmap_pars_fragment:L0,shadowmap_pars_fragment:U0,shadowmap_pars_vertex:N0,shadowmap_vertex:F0,shadowmask_pars_fragment:O0,skinbase_vertex:B0,skinning_pars_vertex:z0,skinning_vertex:k0,skinnormal_vertex:V0,specularmap_fragment:H0,specularmap_pars_fragment:G0,tonemapping_fragment:W0,tonemapping_pars_fragment:X0,transmission_fragment:q0,transmission_pars_fragment:Y0,uv_pars_fragment:Z0,uv_pars_vertex:K0,uv_vertex:J0,worldpos_vertex:$0,background_vert:j0,background_frag:Q0,backgroundCube_vert:em,backgroundCube_frag:tm,cube_vert:nm,cube_frag:im,depth_vert:sm,depth_frag:rm,distanceRGBA_vert:om,distanceRGBA_frag:am,equirect_vert:cm,equirect_frag:lm,linedashed_vert:hm,linedashed_frag:um,meshbasic_vert:fm,meshbasic_frag:dm,meshlambert_vert:pm,meshlambert_frag:mm,meshmatcap_vert:gm,meshmatcap_frag:xm,meshnormal_vert:_m,meshnormal_frag:vm,meshphong_vert:ym,meshphong_frag:Mm,meshphysical_vert:bm,meshphysical_frag:Sm,meshtoon_vert:wm,meshtoon_frag:Tm,points_vert:Em,points_frag:Am,shadow_vert:Rm,shadow_frag:Cm,sprite_vert:Im,sprite_frag:Pm},De={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new Pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new Pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},Qn={basic:{uniforms:jt([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:jt([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new He(0)}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:jt([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:jt([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:jt([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new He(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:jt([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:jt([De.points,De.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:jt([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:jt([De.common,De.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:jt([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:jt([De.sprite,De.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distanceRGBA:{uniforms:jt([De.common,De.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distanceRGBA_vert,fragmentShader:tt.distanceRGBA_frag},shadow:{uniforms:jt([De.lights,De.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};Qn.physical={uniforms:jt([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new Pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new Pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new Pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var Ya={r:0,b:0,g:0},is=new Tn,Dm=new Ke;function Lm(s,e,t,n,i,r,o){let a=new He(0),c=r===!0?0:1,l,h,u=null,d=0,p=null;function _(S){let x=S.isScene===!0?S.background:null;return x&&x.isTexture&&(x=(S.backgroundBlurriness>0?t:e).get(x)),x}function m(S){let x=!1,M=_(S);M===null?f(a,c):M&&M.isColor&&(f(M,1),x=!0);let b=s.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(S,x){let M=_(x);M&&(M.isCubeTexture||M.mapping===zr)?(h===void 0&&(h=new ut(new En(1,1,1),new Rt({name:"BackgroundCubeMaterial",uniforms:ns(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:Xt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,A,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),is.copy(x.backgroundRotation),is.x*=-1,is.y*=-1,is.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(is.y*=-1,is.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Dm.makeRotationFromEuler(is)),h.material.toneMapped=at.getTransfer(M.colorSpace)!==xt,(u!==M||d!==M.version||p!==s.toneMapping)&&(h.material.needsUpdate=!0,u=M,d=M.version,p=s.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new ut(new $t(2,2),new Rt({name:"BackgroundMaterial",uniforms:ns(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=at.getTransfer(M.colorSpace)!==xt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||d!==M.version||p!==s.toneMapping)&&(l.material.needsUpdate=!0,u=M,d=M.version,p=s.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function f(S,x){S.getRGB(Ya,fl(s)),n.buffers.color.setClear(Ya.r,Ya.g,Ya.b,x,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,x=1){a.set(S),c=x,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,f(a,c)},render:m,addToRenderList:g,dispose:y}}function Um(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,o=!1;function a(T,E,F,R,I){let H=!1,G=u(R,F,E);r!==G&&(r=G,l(r.object)),H=p(T,R,F,I),H&&_(T,R,F,I),I!==null&&e.update(I,s.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,x(T,E,F,R),I!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))}function c(){return s.createVertexArray()}function l(T){return s.bindVertexArray(T)}function h(T){return s.deleteVertexArray(T)}function u(T,E,F){let R=F.wireframe===!0,I=n[T.id];I===void 0&&(I={},n[T.id]=I);let H=I[E.id];H===void 0&&(H={},I[E.id]=H);let G=H[R];return G===void 0&&(G=d(c()),H[R]=G),G}function d(T){let E=[],F=[],R=[];for(let I=0;I<t;I++)E[I]=0,F[I]=0,R[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:F,attributeDivisors:R,object:T,attributes:{},index:null}}function p(T,E,F,R){let I=r.attributes,H=E.attributes,G=0,ee=F.getAttributes();for(let W in ee)if(ee[W].location>=0){let ge=I[W],pe=H[W];if(pe===void 0&&(W==="instanceMatrix"&&T.instanceMatrix&&(pe=T.instanceMatrix),W==="instanceColor"&&T.instanceColor&&(pe=T.instanceColor)),ge===void 0||ge.attribute!==pe||pe&&ge.data!==pe.data)return!0;G++}return r.attributesNum!==G||r.index!==R}function _(T,E,F,R){let I={},H=E.attributes,G=0,ee=F.getAttributes();for(let W in ee)if(ee[W].location>=0){let ge=H[W];ge===void 0&&(W==="instanceMatrix"&&T.instanceMatrix&&(ge=T.instanceMatrix),W==="instanceColor"&&T.instanceColor&&(ge=T.instanceColor));let pe={};pe.attribute=ge,ge&&ge.data&&(pe.data=ge.data),I[W]=pe,G++}r.attributes=I,r.attributesNum=G,r.index=R}function m(){let T=r.newAttributes;for(let E=0,F=T.length;E<F;E++)T[E]=0}function g(T){f(T,0)}function f(T,E){let F=r.newAttributes,R=r.enabledAttributes,I=r.attributeDivisors;F[T]=1,R[T]===0&&(s.enableVertexAttribArray(T),R[T]=1),I[T]!==E&&(s.vertexAttribDivisor(T,E),I[T]=E)}function y(){let T=r.newAttributes,E=r.enabledAttributes;for(let F=0,R=E.length;F<R;F++)E[F]!==T[F]&&(s.disableVertexAttribArray(F),E[F]=0)}function S(T,E,F,R,I,H,G){G===!0?s.vertexAttribIPointer(T,E,F,I,H):s.vertexAttribPointer(T,E,F,R,I,H)}function x(T,E,F,R){m();let I=R.attributes,H=F.getAttributes(),G=E.defaultAttributeValues;for(let ee in H){let W=H[ee];if(W.location>=0){let ce=I[ee];if(ce===void 0&&(ee==="instanceMatrix"&&T.instanceMatrix&&(ce=T.instanceMatrix),ee==="instanceColor"&&T.instanceColor&&(ce=T.instanceColor)),ce!==void 0){let ge=ce.normalized,pe=ce.itemSize,Re=e.get(ce);if(Re===void 0)continue;let Le=Re.buffer,Ge=Re.type,Ne=Re.bytesPerElement,ae=Ge===s.INT||Ge===s.UNSIGNED_INT||ce.gpuType===ua;if(ce.isInterleavedBufferAttribute){let ue=ce.data,ve=ue.stride,Fe=ce.offset;if(ue.isInstancedInterleavedBuffer){for(let Ce=0;Ce<W.locationSize;Ce++)f(W.location+Ce,ue.meshPerAttribute);T.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let Ce=0;Ce<W.locationSize;Ce++)g(W.location+Ce);s.bindBuffer(s.ARRAY_BUFFER,Le);for(let Ce=0;Ce<W.locationSize;Ce++)S(W.location+Ce,pe/W.locationSize,Ge,ge,ve*Ne,(Fe+pe/W.locationSize*Ce)*Ne,ae)}else{if(ce.isInstancedBufferAttribute){for(let ue=0;ue<W.locationSize;ue++)f(W.location+ue,ce.meshPerAttribute);T.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let ue=0;ue<W.locationSize;ue++)g(W.location+ue);s.bindBuffer(s.ARRAY_BUFFER,Le);for(let ue=0;ue<W.locationSize;ue++)S(W.location+ue,pe/W.locationSize,Ge,ge,pe*Ne,pe/W.locationSize*ue*Ne,ae)}}else if(G!==void 0){let ge=G[ee];if(ge!==void 0)switch(ge.length){case 2:s.vertexAttrib2fv(W.location,ge);break;case 3:s.vertexAttrib3fv(W.location,ge);break;case 4:s.vertexAttrib4fv(W.location,ge);break;default:s.vertexAttrib1fv(W.location,ge)}}}}y()}function M(){O();for(let T in n){let E=n[T];for(let F in E){let R=E[F];for(let I in R)h(R[I].object),delete R[I];delete E[F]}delete n[T]}}function b(T){if(n[T.id]===void 0)return;let E=n[T.id];for(let F in E){let R=E[F];for(let I in R)h(R[I].object),delete R[I];delete E[F]}delete n[T.id]}function A(T){for(let E in n){let F=n[E];if(F[T.id]===void 0)continue;let R=F[T.id];for(let I in R)h(R[I].object),delete R[I];delete F[T.id]}}function O(){v(),o=!0,r!==i&&(r=i,l(r.object))}function v(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:O,resetDefaultState:v,dispose:M,releaseStatesOfGeometry:b,releaseStatesOfProgram:A,initAttributes:m,enableAttribute:g,disableUnusedAttributes:y}}function Nm(s,e,t){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let p=0;for(let _=0;_<u;_++)p+=h[_];t.update(p,n,1)}function c(l,h,u,d){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let _=0;_<l.length;_++)o(l[_],h[_],d[_]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let _=0;for(let m=0;m<u;m++)_+=h[m]*d[m];t.update(_,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Fm(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(A){return!(A!==sn&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let O=A===Hn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Vn&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Cn&&!O)}function c(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),f=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),M=_>0,b=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:_,maxTextureSize:m,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:x,vertexTextures:M,maxSamples:b}}function Om(s){let e=this,t=null,n=0,i=!1,r=!1,o=new hn,a=new je,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||i;return i=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){let _=u.clippingPlanes,m=u.clipIntersection,g=u.clipShadows,f=s.get(u);if(!i||_===null||_.length===0||r&&!g)r?h(null):l();else{let y=r?0:n,S=y*4,x=f.clippingState||null;c.value=x,x=h(_,d,S,p);for(let M=0;M!==S;++M)x[M]=t[M];f.clippingState=x,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,p,_){let m=u!==null?u.length:0,g=null;if(m!==0){if(g=c.value,_!==!0||g===null){let f=p+m*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<f)&&(g=new Float32Array(f));for(let S=0,x=p;S!==m;++S,x+=4)o.copy(u[S]).applyMatrix4(y,a),o.normal.toArray(g,x),g[x+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,g}}function Bm(s){let e=new WeakMap;function t(o,a){return a===ca?o.mapping=Qi:a===la&&(o.mapping=es),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ca||a===la)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Uo(c.height);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var qs=4,Gu=[.125,.215,.35,.446,.526,.582],os=20,xl=new pi,Wu=new He,_l=null,vl=0,yl=0,Ml=!1,rs=(1+Math.sqrt(5))/2,Xs=1/rs,Xu=[new z(-rs,Xs,0),new z(rs,Xs,0),new z(-Xs,0,rs),new z(Xs,0,rs),new z(0,rs,-Xs),new z(0,rs,Xs),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],zm=new z,Ja=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=zm}=r;_l=this._renderer.getRenderTarget(),vl=this._renderer.getActiveCubeFace(),yl=this._renderer.getActiveMipmapLevel(),Ml=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(_l,vl,yl),this._renderer.xr.enabled=Ml,e.scissorTest=!1,Za(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Qi||e.mapping===es?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),_l=this._renderer.getRenderTarget(),vl=this._renderer.getActiveCubeFace(),yl=this._renderer.getActiveMipmapLevel(),Ml=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ut,minFilter:Ut,generateMipmaps:!1,type:Hn,format:sn,colorSpace:zt,depthBuffer:!1},i=qu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=qu(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=km(r)),this._blurMaterial=Vm(r,e,t)}return i}_compileMaterial(e){let t=new ut(this._lodPlanes[0],e);this._renderer.compile(t,xl)}_sceneToCubeUV(e,t,n,i,r){let c=new Lt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(Wu),u.toneMapping=xi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));let m=new Vt({name:"PMREM.Background",side:Xt,depthWrite:!1,depthTest:!1}),g=new ut(new En,m),f=!1,y=e.background;y?y.isColor&&(m.color.copy(y),e.background=null,f=!0):(m.color.copy(Wu),f=!0);for(let S=0;S<6;S++){let x=S%3;x===0?(c.up.set(0,l[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[S],r.y,r.z)):x===1?(c.up.set(0,0,l[S]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[S],r.z)):(c.up.set(0,l[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[S]));let M=this._cubeSize;Za(i,x*M,S>2?M:0,M,M),u.setRenderTarget(i),f&&u.render(g,c),u.render(e,c)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=p,u.autoClear=d,e.background=y}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Qi||e.mapping===es;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Yu());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new ut(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Za(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,xl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Xu[(i-r-1)%Xu.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ut(this._lodPlanes[i],l),d=l.uniforms,p=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*os-1),m=r/_,g=isFinite(r)?1+Math.floor(h*m):os;g>os&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${os}`);let f=[],y=0;for(let A=0;A<os;++A){let O=A/m,v=Math.exp(-O*O/2);f.push(v),A===0?y+=v:A<g&&(y+=2*v)}for(let A=0;A<f.length;A++)f[A]=f[A]/y;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:S}=this;d.dTheta.value=_,d.mipInt.value=S-n;let x=this._sizeLods[i],M=3*x*(i>S-qs?i-S+qs:0),b=4*(this._cubeSize-x);Za(t,M,b,3*x,2*x),c.setRenderTarget(t),c.render(u,xl)}};function km(s){let e=[],t=[],n=[],i=s,r=s-qs+1+Gu.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let c=1/a;o>s-qs?c=Gu[o-s+qs-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,_=6,m=3,g=2,f=1,y=new Float32Array(m*_*p),S=new Float32Array(g*_*p),x=new Float32Array(f*_*p);for(let b=0;b<p;b++){let A=b%3*2/3-1,O=b>2?0:-1,v=[A,O,0,A+2/3,O,0,A+2/3,O+1,0,A,O,0,A+2/3,O+1,0,A,O+1,0];y.set(v,m*_*b),S.set(d,g*_*b);let T=[b,b,b,b,b,b];x.set(T,f*_*b)}let M=new Ft;M.setAttribute("position",new Bt(y,m)),M.setAttribute("uv",new Bt(S,g)),M.setAttribute("faceIndex",new Bt(x,f)),e.push(M),i>qs&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function qu(s,e,t){let n=new Zt(s,e,t);return n.texture.mapping=zr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Za(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function Vm(s,e,t){let n=new Float32Array(os),i=new z(0,1,0);return new Rt({name:"SphericalGaussianBlur",defines:{n:os,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Pl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:gi,depthTest:!1,depthWrite:!1})}function Yu(){return new Rt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Pl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:gi,depthTest:!1,depthWrite:!1})}function Zu(){return new Rt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Pl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gi,depthTest:!1,depthWrite:!1})}function Pl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Hm(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===ca||c===la,h=c===Qi||c===es;if(l||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Ja(s)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return l&&p&&p.height>0||h&&p&&i(p)?(t===null&&(t=new Ja(s)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Gm(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&As("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Wm(s,e,t,n){let i={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let _ in d.attributes)e.remove(d.attributes[_]);d.removeEventListener("dispose",o),delete i[d.id];let p=r.get(d);p&&(e.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let p in d)e.update(d[p],s.ARRAY_BUFFER)}function l(u){let d=[],p=u.index,_=u.attributes.position,m=0;if(p!==null){let y=p.array;m=p.version;for(let S=0,x=y.length;S<x;S+=3){let M=y[S+0],b=y[S+1],A=y[S+2];d.push(M,b,b,A,A,M)}}else if(_!==void 0){let y=_.array;m=_.version;for(let S=0,x=y.length/3-1;S<x;S+=3){let M=S+0,b=S+1,A=S+2;d.push(M,b,b,A,A,M)}}else return;let g=new(ul(d)?_r:xr)(d,1);g.version=m;let f=r.get(u);f&&e.remove(f),r.set(u,g)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Xm(s,e,t){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,p){s.drawElements(n,p,r,d*o),t.update(p,n,1)}function l(d,p,_){_!==0&&(s.drawElementsInstanced(n,p,r,d*o,_),t.update(p,n,_))}function h(d,p,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,_);let g=0;for(let f=0;f<_;f++)g+=p[f];t.update(g,n,1)}function u(d,p,_,m){if(_===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let f=0;f<d.length;f++)l(d[f]/o,p[f],m[f]);else{g.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,m,0,_);let f=0;for(let y=0;y<_;y++)f+=p[y]*m[y];t.update(f,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function qm(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Ym(s,e,t){let n=new WeakMap,i=new nt;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let v=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",v)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],S=0;p===!0&&(S=1),_===!0&&(S=2),m===!0&&(S=3);let x=a.attributes.position.count*S,M=1;x>e.maxTextureSize&&(M=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let b=new Float32Array(x*M*4*u),A=new gr(b,x,M,u);A.type=Cn,A.needsUpdate=!0;let O=S*4;for(let T=0;T<u;T++){let E=g[T],F=f[T],R=y[T],I=x*M*4*T;for(let H=0;H<E.count;H++){let G=H*O;p===!0&&(i.fromBufferAttribute(E,H),b[I+G+0]=i.x,b[I+G+1]=i.y,b[I+G+2]=i.z,b[I+G+3]=0),_===!0&&(i.fromBufferAttribute(F,H),b[I+G+4]=i.x,b[I+G+5]=i.y,b[I+G+6]=i.z,b[I+G+7]=0),m===!0&&(i.fromBufferAttribute(R,H),b[I+G+8]=i.x,b[I+G+9]=i.y,b[I+G+10]=i.z,b[I+G+11]=R.itemSize===4?i.w:1)}}d={count:u,texture:A,size:new Pe(x,M)},n.set(a,d),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let p=0;for(let m=0;m<l.length;m++)p+=l[m];let _=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(s,"morphTargetBaseInfluence",_),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Zm(s,e,t,n){let i=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(i.get(u)!==l&&(e.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return u}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var pf=new kt,Ku=new Yi(1,1),mf=new gr,gf=new Ai,xf=new yr,Ju=[],$u=[],ju=new Float32Array(16),Qu=new Float32Array(9),ef=new Float32Array(4);function Zs(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Ju[i];if(r===void 0&&(r=new Float32Array(i),Ju[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Ht(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Gt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function ja(s,e){let t=$u[e];t===void 0&&(t=new Int32Array(e),$u[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Km(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Jm(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;s.uniform2fv(this.addr,e),Gt(t,e)}}function $m(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ht(t,e))return;s.uniform3fv(this.addr,e),Gt(t,e)}}function jm(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;s.uniform4fv(this.addr,e),Gt(t,e)}}function Qm(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Gt(t,e)}else{if(Ht(t,n))return;ef.set(n),s.uniformMatrix2fv(this.addr,!1,ef),Gt(t,n)}}function eg(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Gt(t,e)}else{if(Ht(t,n))return;Qu.set(n),s.uniformMatrix3fv(this.addr,!1,Qu),Gt(t,n)}}function tg(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Gt(t,e)}else{if(Ht(t,n))return;ju.set(n),s.uniformMatrix4fv(this.addr,!1,ju),Gt(t,n)}}function ng(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function ig(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;s.uniform2iv(this.addr,e),Gt(t,e)}}function sg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;s.uniform3iv(this.addr,e),Gt(t,e)}}function rg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;s.uniform4iv(this.addr,e),Gt(t,e)}}function og(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function ag(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;s.uniform2uiv(this.addr,e),Gt(t,e)}}function cg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;s.uniform3uiv(this.addr,e),Gt(t,e)}}function lg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;s.uniform4uiv(this.addr,e),Gt(t,e)}}function hg(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Ku.compareFunction=al,r=Ku):r=pf,t.setTexture2D(e||r,i)}function ug(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||gf,i)}function fg(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||xf,i)}function dg(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||mf,i)}function pg(s){switch(s){case 5126:return Km;case 35664:return Jm;case 35665:return $m;case 35666:return jm;case 35674:return Qm;case 35675:return eg;case 35676:return tg;case 5124:case 35670:return ng;case 35667:case 35671:return ig;case 35668:case 35672:return sg;case 35669:case 35673:return rg;case 5125:return og;case 36294:return ag;case 36295:return cg;case 36296:return lg;case 35678:case 36198:case 36298:case 36306:case 35682:return hg;case 35679:case 36299:case 36307:return ug;case 35680:case 36300:case 36308:case 36293:return fg;case 36289:case 36303:case 36311:case 36292:return dg}}function mg(s,e){s.uniform1fv(this.addr,e)}function gg(s,e){let t=Zs(e,this.size,2);s.uniform2fv(this.addr,t)}function xg(s,e){let t=Zs(e,this.size,3);s.uniform3fv(this.addr,t)}function _g(s,e){let t=Zs(e,this.size,4);s.uniform4fv(this.addr,t)}function vg(s,e){let t=Zs(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function yg(s,e){let t=Zs(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Mg(s,e){let t=Zs(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function bg(s,e){s.uniform1iv(this.addr,e)}function Sg(s,e){s.uniform2iv(this.addr,e)}function wg(s,e){s.uniform3iv(this.addr,e)}function Tg(s,e){s.uniform4iv(this.addr,e)}function Eg(s,e){s.uniform1uiv(this.addr,e)}function Ag(s,e){s.uniform2uiv(this.addr,e)}function Rg(s,e){s.uniform3uiv(this.addr,e)}function Cg(s,e){s.uniform4uiv(this.addr,e)}function Ig(s,e,t){let n=this.cache,i=e.length,r=ja(t,i);Ht(n,r)||(s.uniform1iv(this.addr,r),Gt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||pf,r[o])}function Pg(s,e,t){let n=this.cache,i=e.length,r=ja(t,i);Ht(n,r)||(s.uniform1iv(this.addr,r),Gt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||gf,r[o])}function Dg(s,e,t){let n=this.cache,i=e.length,r=ja(t,i);Ht(n,r)||(s.uniform1iv(this.addr,r),Gt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||xf,r[o])}function Lg(s,e,t){let n=this.cache,i=e.length,r=ja(t,i);Ht(n,r)||(s.uniform1iv(this.addr,r),Gt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||mf,r[o])}function Ug(s){switch(s){case 5126:return mg;case 35664:return gg;case 35665:return xg;case 35666:return _g;case 35674:return vg;case 35675:return yg;case 35676:return Mg;case 5124:case 35670:return bg;case 35667:case 35671:return Sg;case 35668:case 35672:return wg;case 35669:case 35673:return Tg;case 5125:return Eg;case 36294:return Ag;case 36295:return Rg;case 36296:return Cg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ig;case 35679:case 36299:case 36307:return Pg;case 35680:case 36300:case 36308:case 36293:return Dg;case 36289:case 36303:case 36311:case 36292:return Lg}}var Sl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=pg(t.type)}},wl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ug(t.type)}},Tl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},bl=/(\w+)(\])?(\[|\.)?/g;function tf(s,e){s.seq.push(e),s.map[e.id]=e}function Ng(s,e,t){let n=s.name,i=n.length;for(bl.lastIndex=0;;){let r=bl.exec(n),o=bl.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){tf(t,l===void 0?new Sl(a,s,e):new wl(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new Tl(a),tf(t,u)),t=u}}}var Ys=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);Ng(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function nf(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var Fg=37297,Og=0;function Bg(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var sf=new je;function zg(s){at._getMatrix(sf,at.workingColorSpace,s);let e=`mat3( ${sf.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(s)){case pr:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function rf(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Bg(s.getShaderSource(e),a)}else return r}function kg(s,e){let t=zg(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Vg(s,e){let t;switch(e){case vu:t="Linear";break;case yu:t="Reinhard";break;case Mu:t="Cineon";break;case bu:t="ACESFilmic";break;case wu:t="AgX";break;case Tu:t="Neutral";break;case Su:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ka=new z;function Hg(){at.getLuminanceCoefficients(Ka);let s=Ka.x.toFixed(4),e=Ka.y.toFixed(4),t=Ka.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Gg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xr).join(`
`)}function Wg(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Xg(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Xr(s){return s!==""}function of(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function af(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var qg=/^[ \t]*#include +<([\w\d./]+)>/gm;function El(s){return s.replace(qg,Zg)}var Yg=new Map;function Zg(s,e){let t=tt[e];if(t===void 0){let n=Yg.get(e);if(n!==void 0)t=tt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return El(t)}var Kg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cf(s){return s.replace(Kg,Jg)}function Jg(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function lf(s){let e=`precision ${s.precision} float;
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
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function $g(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Br?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Qo?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===$n&&(e="SHADOWMAP_TYPE_VSM"),e}function jg(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Qi:case es:e="ENVMAP_TYPE_CUBE";break;case zr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Qg(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===es&&(e="ENVMAP_MODE_REFRACTION"),e}function ex(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case aa:e="ENVMAP_BLENDING_MULTIPLY";break;case xu:e="ENVMAP_BLENDING_MIX";break;case _u:e="ENVMAP_BLENDING_ADD";break}return e}function tx(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function nx(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=$g(t),l=jg(t),h=Qg(t),u=ex(t),d=tx(t),p=Gg(t),_=Wg(r),m=i.createProgram(),g,f,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Xr).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Xr).join(`
`),f.length>0&&(f+=`
`)):(g=[lf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xr).join(`
`),f=[lf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==xi?"#define TONE_MAPPING":"",t.toneMapping!==xi?tt.tonemapping_pars_fragment:"",t.toneMapping!==xi?Vg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,kg("linearToOutputTexel",t.outputColorSpace),Hg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Xr).join(`
`)),o=El(o),o=of(o,t),o=af(o,t),a=El(a),a=of(a,t),a=af(a,t),o=cf(o),a=cf(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",t.glslVersion===cl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===cl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let S=y+g+o,x=y+f+a,M=nf(i,i.VERTEX_SHADER,S),b=nf(i,i.FRAGMENT_SHADER,x);i.attachShader(m,M),i.attachShader(m,b),t.index0AttributeName!==void 0?i.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function A(E){if(s.debug.checkShaderErrors){let F=i.getProgramInfoLog(m)||"",R=i.getShaderInfoLog(M)||"",I=i.getShaderInfoLog(b)||"",H=F.trim(),G=R.trim(),ee=I.trim(),W=!0,ce=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(W=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,m,M,b);else{let ge=rf(i,M,"vertex"),pe=rf(i,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+H+`
`+ge+`
`+pe)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(G===""||ee==="")&&(ce=!1);ce&&(E.diagnostics={runnable:W,programLog:H,vertexShader:{log:G,prefix:g},fragmentShader:{log:ee,prefix:f}})}i.deleteShader(M),i.deleteShader(b),O=new Ys(i,m),v=Xg(i,m)}let O;this.getUniforms=function(){return O===void 0&&A(this),O};let v;this.getAttributes=function(){return v===void 0&&A(this),v};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Fg)),T},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Og++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=b,this}var ix=0,Al=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Rl(e),t.set(e,n)),n}},Rl=class{constructor(e){this.id=ix++,this.code=e,this.usedTimes=0}};function sx(s,e,t,n,i,r,o){let a=new Cs,c=new Al,l=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,p=i.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(v){return l.add(v),v===0?"uv":`uv${v}`}function g(v,T,E,F,R){let I=F.fog,H=R.geometry,G=v.isMeshStandardMaterial?F.environment:null,ee=(v.isMeshStandardMaterial?t:e).get(v.envMap||G),W=ee&&ee.mapping===zr?ee.image.height:null,ce=_[v.type];v.precision!==null&&(p=i.getMaxPrecision(v.precision),p!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",p,"instead."));let ge=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,pe=ge!==void 0?ge.length:0,Re=0;H.morphAttributes.position!==void 0&&(Re=1),H.morphAttributes.normal!==void 0&&(Re=2),H.morphAttributes.color!==void 0&&(Re=3);let Le,Ge,Ne,ae;if(ce){let X=Qn[ce];Le=X.vertexShader,Ge=X.fragmentShader}else Le=v.vertexShader,Ge=v.fragmentShader,c.update(v),Ne=c.getVertexShaderID(v),ae=c.getFragmentShaderID(v);let ue=s.getRenderTarget(),ve=s.state.buffers.depth.getReversed(),Fe=R.isInstancedMesh===!0,Ce=R.isBatchedMesh===!0,Te=!!v.map,ct=!!v.matcap,k=!!ee,st=!!v.aoMap,qe=!!v.lightMap,ke=!!v.bumpMap,Ue=!!v.normalMap,Qe=!!v.displacementMap,Ie=!!v.emissiveMap,Xe=!!v.metalnessMap,dt=!!v.roughnessMap,pt=v.anisotropy>0,B=v.clearcoat>0,w=v.dispersion>0,$=v.iridescence>0,N=v.sheen>0,V=v.transmission>0,U=pt&&!!v.anisotropyMap,Y=B&&!!v.clearcoatMap,q=B&&!!v.clearcoatNormalMap,te=B&&!!v.clearcoatRoughnessMap,oe=$&&!!v.iridescenceMap,ie=$&&!!v.iridescenceThicknessMap,me=N&&!!v.sheenColorMap,Ee=N&&!!v.sheenRoughnessMap,Ae=!!v.specularMap,K=!!v.specularColorMap,fe=!!v.specularIntensityMap,L=V&&!!v.transmissionMap,Q=V&&!!v.thicknessMap,de=!!v.gradientMap,xe=!!v.alphaMap,le=v.alphaTest>0,ne=!!v.alphaHash,_e=!!v.extensions,D=xi;v.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(D=s.toneMapping);let P={shaderID:ce,shaderType:v.type,shaderName:v.name,vertexShader:Le,fragmentShader:Ge,defines:v.defines,customVertexShaderID:Ne,customFragmentShaderID:ae,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:p,batching:Ce,batchingColor:Ce&&R._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&R.instanceColor!==null,instancingMorph:Fe&&R.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ue===null?s.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:zt,alphaToCoverage:!!v.alphaToCoverage,map:Te,matcap:ct,envMap:k,envMapMode:k&&ee.mapping,envMapCubeUVHeight:W,aoMap:st,lightMap:qe,bumpMap:ke,normalMap:Ue,displacementMap:d&&Qe,emissiveMap:Ie,normalMapObjectSpace:Ue&&v.normalMapType===Iu,normalMapTangentSpace:Ue&&v.normalMapType===Xa,metalnessMap:Xe,roughnessMap:dt,anisotropy:pt,anisotropyMap:U,clearcoat:B,clearcoatMap:Y,clearcoatNormalMap:q,clearcoatRoughnessMap:te,dispersion:w,iridescence:$,iridescenceMap:oe,iridescenceThicknessMap:ie,sheen:N,sheenColorMap:me,sheenRoughnessMap:Ee,specularMap:Ae,specularColorMap:K,specularIntensityMap:fe,transmission:V,transmissionMap:L,thicknessMap:Q,gradientMap:de,opaque:v.transparent===!1&&v.blending===zi&&v.alphaToCoverage===!1,alphaMap:xe,alphaTest:le,alphaHash:ne,combine:v.combine,mapUv:Te&&m(v.map.channel),aoMapUv:st&&m(v.aoMap.channel),lightMapUv:qe&&m(v.lightMap.channel),bumpMapUv:ke&&m(v.bumpMap.channel),normalMapUv:Ue&&m(v.normalMap.channel),displacementMapUv:Qe&&m(v.displacementMap.channel),emissiveMapUv:Ie&&m(v.emissiveMap.channel),metalnessMapUv:Xe&&m(v.metalnessMap.channel),roughnessMapUv:dt&&m(v.roughnessMap.channel),anisotropyMapUv:U&&m(v.anisotropyMap.channel),clearcoatMapUv:Y&&m(v.clearcoatMap.channel),clearcoatNormalMapUv:q&&m(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:te&&m(v.clearcoatRoughnessMap.channel),iridescenceMapUv:oe&&m(v.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&m(v.iridescenceThicknessMap.channel),sheenColorMapUv:me&&m(v.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&m(v.sheenRoughnessMap.channel),specularMapUv:Ae&&m(v.specularMap.channel),specularColorMapUv:K&&m(v.specularColorMap.channel),specularIntensityMapUv:fe&&m(v.specularIntensityMap.channel),transmissionMapUv:L&&m(v.transmissionMap.channel),thicknessMapUv:Q&&m(v.thicknessMap.channel),alphaMapUv:xe&&m(v.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Ue||pt),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!H.attributes.uv&&(Te||xe),fog:!!I,useFog:v.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ve,skinning:R.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:Re,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&E.length>0,shadowMapType:s.shadowMap.type,toneMapping:D,decodeVideoTexture:Te&&v.map.isVideoTexture===!0&&at.getTransfer(v.map.colorSpace)===xt,decodeVideoTextureEmissive:Ie&&v.emissiveMap.isVideoTexture===!0&&at.getTransfer(v.emissiveMap.colorSpace)===xt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Ct,flipSided:v.side===Xt,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:_e&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_e&&v.extensions.multiDraw===!0||Ce)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return P.vertexUv1s=l.has(1),P.vertexUv2s=l.has(2),P.vertexUv3s=l.has(3),l.clear(),P}function f(v){let T=[];if(v.shaderID?T.push(v.shaderID):(T.push(v.customVertexShaderID),T.push(v.customFragmentShaderID)),v.defines!==void 0)for(let E in v.defines)T.push(E),T.push(v.defines[E]);return v.isRawShaderMaterial===!1&&(y(T,v),S(T,v),T.push(s.outputColorSpace)),T.push(v.customProgramCacheKey),T.join()}function y(v,T){v.push(T.precision),v.push(T.outputColorSpace),v.push(T.envMapMode),v.push(T.envMapCubeUVHeight),v.push(T.mapUv),v.push(T.alphaMapUv),v.push(T.lightMapUv),v.push(T.aoMapUv),v.push(T.bumpMapUv),v.push(T.normalMapUv),v.push(T.displacementMapUv),v.push(T.emissiveMapUv),v.push(T.metalnessMapUv),v.push(T.roughnessMapUv),v.push(T.anisotropyMapUv),v.push(T.clearcoatMapUv),v.push(T.clearcoatNormalMapUv),v.push(T.clearcoatRoughnessMapUv),v.push(T.iridescenceMapUv),v.push(T.iridescenceThicknessMapUv),v.push(T.sheenColorMapUv),v.push(T.sheenRoughnessMapUv),v.push(T.specularMapUv),v.push(T.specularColorMapUv),v.push(T.specularIntensityMapUv),v.push(T.transmissionMapUv),v.push(T.thicknessMapUv),v.push(T.combine),v.push(T.fogExp2),v.push(T.sizeAttenuation),v.push(T.morphTargetsCount),v.push(T.morphAttributeCount),v.push(T.numDirLights),v.push(T.numPointLights),v.push(T.numSpotLights),v.push(T.numSpotLightMaps),v.push(T.numHemiLights),v.push(T.numRectAreaLights),v.push(T.numDirLightShadows),v.push(T.numPointLightShadows),v.push(T.numSpotLightShadows),v.push(T.numSpotLightShadowsWithMaps),v.push(T.numLightProbes),v.push(T.shadowMapType),v.push(T.toneMapping),v.push(T.numClippingPlanes),v.push(T.numClipIntersection),v.push(T.depthPacking)}function S(v,T){a.disableAll(),T.supportsVertexTextures&&a.enable(0),T.instancing&&a.enable(1),T.instancingColor&&a.enable(2),T.instancingMorph&&a.enable(3),T.matcap&&a.enable(4),T.envMap&&a.enable(5),T.normalMapObjectSpace&&a.enable(6),T.normalMapTangentSpace&&a.enable(7),T.clearcoat&&a.enable(8),T.iridescence&&a.enable(9),T.alphaTest&&a.enable(10),T.vertexColors&&a.enable(11),T.vertexAlphas&&a.enable(12),T.vertexUv1s&&a.enable(13),T.vertexUv2s&&a.enable(14),T.vertexUv3s&&a.enable(15),T.vertexTangents&&a.enable(16),T.anisotropy&&a.enable(17),T.alphaHash&&a.enable(18),T.batching&&a.enable(19),T.dispersion&&a.enable(20),T.batchingColor&&a.enable(21),T.gradientMap&&a.enable(22),v.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),v.push(a.mask)}function x(v){let T=_[v.type],E;if(T){let F=Qn[T];E=qa.clone(F.uniforms)}else E=v.uniforms;return E}function M(v,T){let E;for(let F=0,R=h.length;F<R;F++){let I=h[F];if(I.cacheKey===T){E=I,++E.usedTimes;break}}return E===void 0&&(E=new nx(s,T,v,r),h.push(E)),E}function b(v){if(--v.usedTimes===0){let T=h.indexOf(v);h[T]=h[h.length-1],h.pop(),v.destroy()}}function A(v){c.remove(v)}function O(){c.dispose()}return{getParameters:g,getProgramCacheKey:f,getUniforms:x,acquireProgram:M,releaseProgram:b,releaseShaderCache:A,programs:h,dispose:O}}function rx(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function ox(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function hf(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function uf(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u,d,p,_,m,g){let f=s[e];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:_,renderOrder:u.renderOrder,z:m,group:g},s[e]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=_,f.renderOrder=u.renderOrder,f.z=m,f.group=g),e++,f}function a(u,d,p,_,m,g){let f=o(u,d,p,_,m,g);p.transmission>0?n.push(f):p.transparent===!0?i.push(f):t.push(f)}function c(u,d,p,_,m,g){let f=o(u,d,p,_,m,g);p.transmission>0?n.unshift(f):p.transparent===!0?i.unshift(f):t.unshift(f)}function l(u,d){t.length>1&&t.sort(u||ox),n.length>1&&n.sort(d||hf),i.length>1&&i.sort(d||hf)}function h(){for(let u=e,d=s.length;u<d;u++){let p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function ax(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new uf,s.set(n,[o])):i>=r.length?(o=new uf,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function cx(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new He};break;case"SpotLight":t={position:new z,direction:new z,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new z,halfWidth:new z,halfHeight:new z};break}return s[e.id]=t,t}}}function lx(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var hx=0;function ux(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function fx(s){let e=new cx,t=lx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new z);let i=new z,r=new Ke,o=new Ke;function a(l){let h=0,u=0,d=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let p=0,_=0,m=0,g=0,f=0,y=0,S=0,x=0,M=0,b=0,A=0;l.sort(ux);for(let v=0,T=l.length;v<T;v++){let E=l[v],F=E.color,R=E.intensity,I=E.distance,H=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)h+=F.r*R,u+=F.g*R,d+=F.b*R;else if(E.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(E.sh.coefficients[G],R);A++}else if(E.isDirectionalLight){let G=e.get(E);if(G.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let ee=E.shadow,W=t.get(E);W.shadowIntensity=ee.intensity,W.shadowBias=ee.bias,W.shadowNormalBias=ee.normalBias,W.shadowRadius=ee.radius,W.shadowMapSize=ee.mapSize,n.directionalShadow[p]=W,n.directionalShadowMap[p]=H,n.directionalShadowMatrix[p]=E.shadow.matrix,y++}n.directional[p]=G,p++}else if(E.isSpotLight){let G=e.get(E);G.position.setFromMatrixPosition(E.matrixWorld),G.color.copy(F).multiplyScalar(R),G.distance=I,G.coneCos=Math.cos(E.angle),G.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),G.decay=E.decay,n.spot[m]=G;let ee=E.shadow;if(E.map&&(n.spotLightMap[M]=E.map,M++,ee.updateMatrices(E),E.castShadow&&b++),n.spotLightMatrix[m]=ee.matrix,E.castShadow){let W=t.get(E);W.shadowIntensity=ee.intensity,W.shadowBias=ee.bias,W.shadowNormalBias=ee.normalBias,W.shadowRadius=ee.radius,W.shadowMapSize=ee.mapSize,n.spotShadow[m]=W,n.spotShadowMap[m]=H,x++}m++}else if(E.isRectAreaLight){let G=e.get(E);G.color.copy(F).multiplyScalar(R),G.halfWidth.set(E.width*.5,0,0),G.halfHeight.set(0,E.height*.5,0),n.rectArea[g]=G,g++}else if(E.isPointLight){let G=e.get(E);if(G.color.copy(E.color).multiplyScalar(E.intensity),G.distance=E.distance,G.decay=E.decay,E.castShadow){let ee=E.shadow,W=t.get(E);W.shadowIntensity=ee.intensity,W.shadowBias=ee.bias,W.shadowNormalBias=ee.normalBias,W.shadowRadius=ee.radius,W.shadowMapSize=ee.mapSize,W.shadowCameraNear=ee.camera.near,W.shadowCameraFar=ee.camera.far,n.pointShadow[_]=W,n.pointShadowMap[_]=H,n.pointShadowMatrix[_]=E.shadow.matrix,S++}n.point[_]=G,_++}else if(E.isHemisphereLight){let G=e.get(E);G.skyColor.copy(E.color).multiplyScalar(R),G.groundColor.copy(E.groundColor).multiplyScalar(R),n.hemi[f]=G,f++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=De.LTC_FLOAT_1,n.rectAreaLTC2=De.LTC_FLOAT_2):(n.rectAreaLTC1=De.LTC_HALF_1,n.rectAreaLTC2=De.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let O=n.hash;(O.directionalLength!==p||O.pointLength!==_||O.spotLength!==m||O.rectAreaLength!==g||O.hemiLength!==f||O.numDirectionalShadows!==y||O.numPointShadows!==S||O.numSpotShadows!==x||O.numSpotMaps!==M||O.numLightProbes!==A)&&(n.directional.length=p,n.spot.length=m,n.rectArea.length=g,n.point.length=_,n.hemi.length=f,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=x+M-b,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=A,O.directionalLength=p,O.pointLength=_,O.spotLength=m,O.rectAreaLength=g,O.hemiLength=f,O.numDirectionalShadows=y,O.numPointShadows=S,O.numSpotShadows=x,O.numSpotMaps=M,O.numLightProbes=A,n.version=hx++)}function c(l,h){let u=0,d=0,p=0,_=0,m=0,g=h.matrixWorldInverse;for(let f=0,y=l.length;f<y;f++){let S=l[f];if(S.isDirectionalLight){let x=n.directional[u];x.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(g),u++}else if(S.isSpotLight){let x=n.spot[p];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(g),p++}else if(S.isRectAreaLight){let x=n.rectArea[_];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(g),o.identity(),r.copy(S.matrixWorld),r.premultiply(g),o.extractRotation(r),x.halfWidth.set(S.width*.5,0,0),x.halfHeight.set(0,S.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),_++}else if(S.isPointLight){let x=n.point[d];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(g),d++}else if(S.isHemisphereLight){let x=n.hemi[m];x.direction.setFromMatrixPosition(S.matrixWorld),x.direction.transformDirection(g),m++}}}return{setup:a,setupView:c,state:n}}function ff(s){let e=new fx(s),t=[],n=[];function i(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function dx(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new ff(s),e.set(i,[a])):r>=o.length?(a=new ff(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var px=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function gx(s,e,t){let n=new Us,i=new Pe,r=new Pe,o=new nt,a=new Wo({depthPacking:Cu}),c=new Xo,l={},h=t.maxTextureSize,u={[kn]:Xt,[Xt]:kn,[Ct]:Ct},d=new Rt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pe},radius:{value:4}},vertexShader:px,fragmentShader:mx}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let _=new Ft;_.setAttribute("position",new Bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new ut(_,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Br;let f=this.type;this.render=function(b,A,O){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;let v=s.getRenderTarget(),T=s.getActiveCubeFace(),E=s.getActiveMipmapLevel(),F=s.state;F.setBlending(gi),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let R=f!==$n&&this.type===$n,I=f===$n&&this.type!==$n;for(let H=0,G=b.length;H<G;H++){let ee=b[H],W=ee.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",ee,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);let ce=W.getFrameExtents();if(i.multiply(ce),r.copy(W.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/ce.x),i.x=r.x*ce.x,W.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/ce.y),i.y=r.y*ce.y,W.mapSize.y=r.y)),W.map===null||R===!0||I===!0){let pe=this.type!==$n?{minFilter:Yt,magFilter:Yt}:{};W.map!==null&&W.map.dispose(),W.map=new Zt(i.x,i.y,pe),W.map.texture.name=ee.name+".shadowMap",W.camera.updateProjectionMatrix()}s.setRenderTarget(W.map),s.clear();let ge=W.getViewportCount();for(let pe=0;pe<ge;pe++){let Re=W.getViewport(pe);o.set(r.x*Re.x,r.y*Re.y,r.x*Re.z,r.y*Re.w),F.viewport(o),W.updateMatrices(ee,pe),n=W.getFrustum(),x(A,O,W.camera,ee,this.type)}W.isPointLightShadow!==!0&&this.type===$n&&y(W,O),W.needsUpdate=!1}f=this.type,g.needsUpdate=!1,s.setRenderTarget(v,T,E)};function y(b,A){let O=e.update(m);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Zt(i.x,i.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(A,null,O,d,m,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(A,null,O,p,m,null)}function S(b,A,O,v){let T=null,E=O.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(E!==void 0)T=E;else if(T=O.isPointLight===!0?c:a,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let F=T.uuid,R=A.uuid,I=l[F];I===void 0&&(I={},l[F]=I);let H=I[R];H===void 0&&(H=T.clone(),I[R]=H,A.addEventListener("dispose",M)),T=H}if(T.visible=A.visible,T.wireframe=A.wireframe,v===$n?T.side=A.shadowSide!==null?A.shadowSide:A.side:T.side=A.shadowSide!==null?A.shadowSide:u[A.side],T.alphaMap=A.alphaMap,T.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,T.map=A.map,T.clipShadows=A.clipShadows,T.clippingPlanes=A.clippingPlanes,T.clipIntersection=A.clipIntersection,T.displacementMap=A.displacementMap,T.displacementScale=A.displacementScale,T.displacementBias=A.displacementBias,T.wireframeLinewidth=A.wireframeLinewidth,T.linewidth=A.linewidth,O.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let F=s.properties.get(T);F.light=O}return T}function x(b,A,O,v,T){if(b.visible===!1)return;if(b.layers.test(A.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&T===$n)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,b.matrixWorld);let R=e.update(b),I=b.material;if(Array.isArray(I)){let H=R.groups;for(let G=0,ee=H.length;G<ee;G++){let W=H[G],ce=I[W.materialIndex];if(ce&&ce.visible){let ge=S(b,ce,v,T);b.onBeforeShadow(s,b,A,O,R,ge,W),s.renderBufferDirect(O,null,R,ge,b,W),b.onAfterShadow(s,b,A,O,R,ge,W)}}}else if(I.visible){let H=S(b,I,v,T);b.onBeforeShadow(s,b,A,O,R,H,null),s.renderBufferDirect(O,null,R,H,b,null),b.onAfterShadow(s,b,A,O,R,H,null)}}let F=b.children;for(let R=0,I=F.length;R<I;R++)x(F[R],A,O,v,T)}function M(b){b.target.removeEventListener("dispose",M);for(let O in l){let v=l[O],T=b.target.uuid;T in v&&(v[T].dispose(),delete v[T])}}}var xx={[ea]:ta,[na]:ra,[ia]:oa,[ki]:sa,[ta]:ea,[ra]:na,[oa]:ia,[sa]:ki};function _x(s,e){function t(){let L=!1,Q=new nt,de=null,xe=new nt(0,0,0,0);return{setMask:function(le){de!==le&&!L&&(s.colorMask(le,le,le,le),de=le)},setLocked:function(le){L=le},setClear:function(le,ne,_e,D,P){P===!0&&(le*=D,ne*=D,_e*=D),Q.set(le,ne,_e,D),xe.equals(Q)===!1&&(s.clearColor(le,ne,_e,D),xe.copy(Q))},reset:function(){L=!1,de=null,xe.set(-1,0,0,0)}}}function n(){let L=!1,Q=!1,de=null,xe=null,le=null;return{setReversed:function(ne){if(Q!==ne){let _e=e.get("EXT_clip_control");ne?_e.clipControlEXT(_e.LOWER_LEFT_EXT,_e.ZERO_TO_ONE_EXT):_e.clipControlEXT(_e.LOWER_LEFT_EXT,_e.NEGATIVE_ONE_TO_ONE_EXT),Q=ne;let D=le;le=null,this.setClear(D)}},getReversed:function(){return Q},setTest:function(ne){ne?ue(s.DEPTH_TEST):ve(s.DEPTH_TEST)},setMask:function(ne){de!==ne&&!L&&(s.depthMask(ne),de=ne)},setFunc:function(ne){if(Q&&(ne=xx[ne]),xe!==ne){switch(ne){case ea:s.depthFunc(s.NEVER);break;case ta:s.depthFunc(s.ALWAYS);break;case na:s.depthFunc(s.LESS);break;case ki:s.depthFunc(s.LEQUAL);break;case ia:s.depthFunc(s.EQUAL);break;case sa:s.depthFunc(s.GEQUAL);break;case ra:s.depthFunc(s.GREATER);break;case oa:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}xe=ne}},setLocked:function(ne){L=ne},setClear:function(ne){le!==ne&&(Q&&(ne=1-ne),s.clearDepth(ne),le=ne)},reset:function(){L=!1,de=null,xe=null,le=null,Q=!1}}}function i(){let L=!1,Q=null,de=null,xe=null,le=null,ne=null,_e=null,D=null,P=null;return{setTest:function(X){L||(X?ue(s.STENCIL_TEST):ve(s.STENCIL_TEST))},setMask:function(X){Q!==X&&!L&&(s.stencilMask(X),Q=X)},setFunc:function(X,he,ye){(de!==X||xe!==he||le!==ye)&&(s.stencilFunc(X,he,ye),de=X,xe=he,le=ye)},setOp:function(X,he,ye){(ne!==X||_e!==he||D!==ye)&&(s.stencilOp(X,he,ye),ne=X,_e=he,D=ye)},setLocked:function(X){L=X},setClear:function(X){P!==X&&(s.clearStencil(X),P=X)},reset:function(){L=!1,Q=null,de=null,xe=null,le=null,ne=null,_e=null,D=null,P=null}}}let r=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,p=[],_=null,m=!1,g=null,f=null,y=null,S=null,x=null,M=null,b=null,A=new He(0,0,0),O=0,v=!1,T=null,E=null,F=null,R=null,I=null,H=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,ee=0,W=s.getParameter(s.VERSION);W.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(W)[1]),G=ee>=1):W.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),G=ee>=2);let ce=null,ge={},pe=s.getParameter(s.SCISSOR_BOX),Re=s.getParameter(s.VIEWPORT),Le=new nt().fromArray(pe),Ge=new nt().fromArray(Re);function Ne(L,Q,de,xe){let le=new Uint8Array(4),ne=s.createTexture();s.bindTexture(L,ne),s.texParameteri(L,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(L,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let _e=0;_e<de;_e++)L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY?s.texImage3D(Q,0,s.RGBA,1,1,xe,0,s.RGBA,s.UNSIGNED_BYTE,le):s.texImage2D(Q+_e,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,le);return ne}let ae={};ae[s.TEXTURE_2D]=Ne(s.TEXTURE_2D,s.TEXTURE_2D,1),ae[s.TEXTURE_CUBE_MAP]=Ne(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[s.TEXTURE_2D_ARRAY]=Ne(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ae[s.TEXTURE_3D]=Ne(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ue(s.DEPTH_TEST),o.setFunc(ki),ke(!1),Ue(Zc),ue(s.CULL_FACE),st(gi);function ue(L){h[L]!==!0&&(s.enable(L),h[L]=!0)}function ve(L){h[L]!==!1&&(s.disable(L),h[L]=!1)}function Fe(L,Q){return u[L]!==Q?(s.bindFramebuffer(L,Q),u[L]=Q,L===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=Q),L===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=Q),!0):!1}function Ce(L,Q){let de=p,xe=!1;if(L){de=d.get(Q),de===void 0&&(de=[],d.set(Q,de));let le=L.textures;if(de.length!==le.length||de[0]!==s.COLOR_ATTACHMENT0){for(let ne=0,_e=le.length;ne<_e;ne++)de[ne]=s.COLOR_ATTACHMENT0+ne;de.length=le.length,xe=!0}}else de[0]!==s.BACK&&(de[0]=s.BACK,xe=!0);xe&&s.drawBuffers(de)}function Te(L){return _!==L?(s.useProgram(L),_=L,!0):!1}let ct={[Ti]:s.FUNC_ADD,[eu]:s.FUNC_SUBTRACT,[tu]:s.FUNC_REVERSE_SUBTRACT};ct[nu]=s.MIN,ct[iu]=s.MAX;let k={[su]:s.ZERO,[ru]:s.ONE,[ou]:s.SRC_COLOR,[Ro]:s.SRC_ALPHA,[fu]:s.SRC_ALPHA_SATURATE,[hu]:s.DST_COLOR,[cu]:s.DST_ALPHA,[au]:s.ONE_MINUS_SRC_COLOR,[Co]:s.ONE_MINUS_SRC_ALPHA,[uu]:s.ONE_MINUS_DST_COLOR,[lu]:s.ONE_MINUS_DST_ALPHA,[du]:s.CONSTANT_COLOR,[pu]:s.ONE_MINUS_CONSTANT_COLOR,[mu]:s.CONSTANT_ALPHA,[gu]:s.ONE_MINUS_CONSTANT_ALPHA};function st(L,Q,de,xe,le,ne,_e,D,P,X){if(L===gi){m===!0&&(ve(s.BLEND),m=!1);return}if(m===!1&&(ue(s.BLEND),m=!0),L!==Qh){if(L!==g||X!==v){if((f!==Ti||x!==Ti)&&(s.blendEquation(s.FUNC_ADD),f=Ti,x=Ti),X)switch(L){case zi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Kc:s.blendFunc(s.ONE,s.ONE);break;case Jc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case $c:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case zi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Kc:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Jc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $c:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}y=null,S=null,M=null,b=null,A.set(0,0,0),O=0,g=L,v=X}return}le=le||Q,ne=ne||de,_e=_e||xe,(Q!==f||le!==x)&&(s.blendEquationSeparate(ct[Q],ct[le]),f=Q,x=le),(de!==y||xe!==S||ne!==M||_e!==b)&&(s.blendFuncSeparate(k[de],k[xe],k[ne],k[_e]),y=de,S=xe,M=ne,b=_e),(D.equals(A)===!1||P!==O)&&(s.blendColor(D.r,D.g,D.b,P),A.copy(D),O=P),g=L,v=!1}function qe(L,Q){L.side===Ct?ve(s.CULL_FACE):ue(s.CULL_FACE);let de=L.side===Xt;Q&&(de=!de),ke(de),L.blending===zi&&L.transparent===!1?st(gi):st(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let xe=L.stencilWrite;a.setTest(xe),xe&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Ie(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ue(s.SAMPLE_ALPHA_TO_COVERAGE):ve(s.SAMPLE_ALPHA_TO_COVERAGE)}function ke(L){T!==L&&(L?s.frontFace(s.CW):s.frontFace(s.CCW),T=L)}function Ue(L){L!==$h?(ue(s.CULL_FACE),L!==E&&(L===Zc?s.cullFace(s.BACK):L===jh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ve(s.CULL_FACE),E=L}function Qe(L){L!==F&&(G&&s.lineWidth(L),F=L)}function Ie(L,Q,de){L?(ue(s.POLYGON_OFFSET_FILL),(R!==Q||I!==de)&&(s.polygonOffset(Q,de),R=Q,I=de)):ve(s.POLYGON_OFFSET_FILL)}function Xe(L){L?ue(s.SCISSOR_TEST):ve(s.SCISSOR_TEST)}function dt(L){L===void 0&&(L=s.TEXTURE0+H-1),ce!==L&&(s.activeTexture(L),ce=L)}function pt(L,Q,de){de===void 0&&(ce===null?de=s.TEXTURE0+H-1:de=ce);let xe=ge[de];xe===void 0&&(xe={type:void 0,texture:void 0},ge[de]=xe),(xe.type!==L||xe.texture!==Q)&&(ce!==de&&(s.activeTexture(de),ce=de),s.bindTexture(L,Q||ae[L]),xe.type=L,xe.texture=Q)}function B(){let L=ge[ce];L!==void 0&&L.type!==void 0&&(s.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function w(){try{s.compressedTexImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function $(){try{s.compressedTexImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function N(){try{s.texSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function V(){try{s.texSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function U(){try{s.compressedTexSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Y(){try{s.compressedTexSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function q(){try{s.texStorage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function te(){try{s.texStorage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function oe(){try{s.texImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ie(){try{s.texImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function me(L){Le.equals(L)===!1&&(s.scissor(L.x,L.y,L.z,L.w),Le.copy(L))}function Ee(L){Ge.equals(L)===!1&&(s.viewport(L.x,L.y,L.z,L.w),Ge.copy(L))}function Ae(L,Q){let de=l.get(Q);de===void 0&&(de=new WeakMap,l.set(Q,de));let xe=de.get(L);xe===void 0&&(xe=s.getUniformBlockIndex(Q,L.name),de.set(L,xe))}function K(L,Q){let xe=l.get(Q).get(L);c.get(Q)!==xe&&(s.uniformBlockBinding(Q,xe,L.__bindingPointIndex),c.set(Q,xe))}function fe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},ce=null,ge={},u={},d=new WeakMap,p=[],_=null,m=!1,g=null,f=null,y=null,S=null,x=null,M=null,b=null,A=new He(0,0,0),O=0,v=!1,T=null,E=null,F=null,R=null,I=null,Le.set(0,0,s.canvas.width,s.canvas.height),Ge.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ue,disable:ve,bindFramebuffer:Fe,drawBuffers:Ce,useProgram:Te,setBlending:st,setMaterial:qe,setFlipSided:ke,setCullFace:Ue,setLineWidth:Qe,setPolygonOffset:Ie,setScissorTest:Xe,activeTexture:dt,bindTexture:pt,unbindTexture:B,compressedTexImage2D:w,compressedTexImage3D:$,texImage2D:oe,texImage3D:ie,updateUBOMapping:Ae,uniformBlockBinding:K,texStorage2D:q,texStorage3D:te,texSubImage2D:N,texSubImage3D:V,compressedTexSubImage2D:U,compressedTexSubImage3D:Y,scissor:me,viewport:Ee,reset:fe}}function vx(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Pe,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(B,w){return p?new OffscreenCanvas(B,w):Es("canvas")}function m(B,w,$){let N=1,V=pt(B);if((V.width>$||V.height>$)&&(N=$/Math.max(V.width,V.height)),N<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let U=Math.floor(N*V.width),Y=Math.floor(N*V.height);u===void 0&&(u=_(U,Y));let q=w?_(U,Y):u;return q.width=U,q.height=Y,q.getContext("2d").drawImage(B,0,0,U,Y),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+V.width+"x"+V.height+") to ("+U+"x"+Y+")."),q}else return"data"in B&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+V.width+"x"+V.height+")."),B;return B}function g(B){return B.generateMipmaps}function f(B){s.generateMipmap(B)}function y(B){return B.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?s.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(B,w,$,N,V=!1){if(B!==null){if(s[B]!==void 0)return s[B];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let U=w;if(w===s.RED&&($===s.FLOAT&&(U=s.R32F),$===s.HALF_FLOAT&&(U=s.R16F),$===s.UNSIGNED_BYTE&&(U=s.R8)),w===s.RED_INTEGER&&($===s.UNSIGNED_BYTE&&(U=s.R8UI),$===s.UNSIGNED_SHORT&&(U=s.R16UI),$===s.UNSIGNED_INT&&(U=s.R32UI),$===s.BYTE&&(U=s.R8I),$===s.SHORT&&(U=s.R16I),$===s.INT&&(U=s.R32I)),w===s.RG&&($===s.FLOAT&&(U=s.RG32F),$===s.HALF_FLOAT&&(U=s.RG16F),$===s.UNSIGNED_BYTE&&(U=s.RG8)),w===s.RG_INTEGER&&($===s.UNSIGNED_BYTE&&(U=s.RG8UI),$===s.UNSIGNED_SHORT&&(U=s.RG16UI),$===s.UNSIGNED_INT&&(U=s.RG32UI),$===s.BYTE&&(U=s.RG8I),$===s.SHORT&&(U=s.RG16I),$===s.INT&&(U=s.RG32I)),w===s.RGB_INTEGER&&($===s.UNSIGNED_BYTE&&(U=s.RGB8UI),$===s.UNSIGNED_SHORT&&(U=s.RGB16UI),$===s.UNSIGNED_INT&&(U=s.RGB32UI),$===s.BYTE&&(U=s.RGB8I),$===s.SHORT&&(U=s.RGB16I),$===s.INT&&(U=s.RGB32I)),w===s.RGBA_INTEGER&&($===s.UNSIGNED_BYTE&&(U=s.RGBA8UI),$===s.UNSIGNED_SHORT&&(U=s.RGBA16UI),$===s.UNSIGNED_INT&&(U=s.RGBA32UI),$===s.BYTE&&(U=s.RGBA8I),$===s.SHORT&&(U=s.RGBA16I),$===s.INT&&(U=s.RGBA32I)),w===s.RGB&&($===s.UNSIGNED_INT_5_9_9_9_REV&&(U=s.RGB9_E5),$===s.UNSIGNED_INT_10F_11F_11F_REV&&(U=s.R11F_G11F_B10F)),w===s.RGBA){let Y=V?pr:at.getTransfer(N);$===s.FLOAT&&(U=s.RGBA32F),$===s.HALF_FLOAT&&(U=s.RGBA16F),$===s.UNSIGNED_BYTE&&(U=Y===xt?s.SRGB8_ALPHA8:s.RGBA8),$===s.UNSIGNED_SHORT_4_4_4_4&&(U=s.RGBA4),$===s.UNSIGNED_SHORT_5_5_5_1&&(U=s.RGB5_A1)}return(U===s.R16F||U===s.R32F||U===s.RG16F||U===s.RG32F||U===s.RGBA16F||U===s.RGBA32F)&&e.get("EXT_color_buffer_float"),U}function x(B,w){let $;return B?w===null||w===jn||w===Hs?$=s.DEPTH24_STENCIL8:w===Cn?$=s.DEPTH32F_STENCIL8:w===Vs&&($=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===jn||w===Hs?$=s.DEPTH_COMPONENT24:w===Cn?$=s.DEPTH_COMPONENT32F:w===Vs&&($=s.DEPTH_COMPONENT16),$}function M(B,w){return g(B)===!0||B.isFramebufferTexture&&B.minFilter!==Yt&&B.minFilter!==Ut?Math.log2(Math.max(w.width,w.height))+1:B.mipmaps!==void 0&&B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?w.mipmaps.length:1}function b(B){let w=B.target;w.removeEventListener("dispose",b),O(w),w.isVideoTexture&&h.delete(w)}function A(B){let w=B.target;w.removeEventListener("dispose",A),T(w)}function O(B){let w=n.get(B);if(w.__webglInit===void 0)return;let $=B.source,N=d.get($);if(N){let V=N[w.__cacheKey];V.usedTimes--,V.usedTimes===0&&v(B),Object.keys(N).length===0&&d.delete($)}n.remove(B)}function v(B){let w=n.get(B);s.deleteTexture(w.__webglTexture);let $=B.source,N=d.get($);delete N[w.__cacheKey],o.memory.textures--}function T(B){let w=n.get(B);if(B.depthTexture&&(B.depthTexture.dispose(),n.remove(B.depthTexture)),B.isWebGLCubeRenderTarget)for(let N=0;N<6;N++){if(Array.isArray(w.__webglFramebuffer[N]))for(let V=0;V<w.__webglFramebuffer[N].length;V++)s.deleteFramebuffer(w.__webglFramebuffer[N][V]);else s.deleteFramebuffer(w.__webglFramebuffer[N]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[N])}else{if(Array.isArray(w.__webglFramebuffer))for(let N=0;N<w.__webglFramebuffer.length;N++)s.deleteFramebuffer(w.__webglFramebuffer[N]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let N=0;N<w.__webglColorRenderbuffer.length;N++)w.__webglColorRenderbuffer[N]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[N]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let $=B.textures;for(let N=0,V=$.length;N<V;N++){let U=n.get($[N]);U.__webglTexture&&(s.deleteTexture(U.__webglTexture),o.memory.textures--),n.remove($[N])}n.remove(B)}let E=0;function F(){E=0}function R(){let B=E;return B>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+B+" texture units while this GPU supports only "+i.maxTextures),E+=1,B}function I(B){let w=[];return w.push(B.wrapS),w.push(B.wrapT),w.push(B.wrapR||0),w.push(B.magFilter),w.push(B.minFilter),w.push(B.anisotropy),w.push(B.internalFormat),w.push(B.format),w.push(B.type),w.push(B.generateMipmaps),w.push(B.premultiplyAlpha),w.push(B.flipY),w.push(B.unpackAlignment),w.push(B.colorSpace),w.join()}function H(B,w){let $=n.get(B);if(B.isVideoTexture&&Xe(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&$.__version!==B.version){let N=B.image;if(N===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(N.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ae($,B,w);return}}else B.isExternalTexture&&($.__webglTexture=B.sourceTexture?B.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,$.__webglTexture,s.TEXTURE0+w)}function G(B,w){let $=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&$.__version!==B.version){ae($,B,w);return}t.bindTexture(s.TEXTURE_2D_ARRAY,$.__webglTexture,s.TEXTURE0+w)}function ee(B,w){let $=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&$.__version!==B.version){ae($,B,w);return}t.bindTexture(s.TEXTURE_3D,$.__webglTexture,s.TEXTURE0+w)}function W(B,w){let $=n.get(B);if(B.version>0&&$.__version!==B.version){ue($,B,w);return}t.bindTexture(s.TEXTURE_CUBE_MAP,$.__webglTexture,s.TEXTURE0+w)}let ce={[tn]:s.REPEAT,[Wn]:s.CLAMP_TO_EDGE,[Ei]:s.MIRRORED_REPEAT},ge={[Yt]:s.NEAREST,[ha]:s.NEAREST_MIPMAP_NEAREST,[ts]:s.NEAREST_MIPMAP_LINEAR,[Ut]:s.LINEAR,[ks]:s.LINEAR_MIPMAP_NEAREST,[_n]:s.LINEAR_MIPMAP_LINEAR},pe={[Pu]:s.NEVER,[Ou]:s.ALWAYS,[Du]:s.LESS,[al]:s.LEQUAL,[Lu]:s.EQUAL,[Fu]:s.GEQUAL,[Uu]:s.GREATER,[Nu]:s.NOTEQUAL};function Re(B,w){if(w.type===Cn&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Ut||w.magFilter===ks||w.magFilter===ts||w.magFilter===_n||w.minFilter===Ut||w.minFilter===ks||w.minFilter===ts||w.minFilter===_n)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(B,s.TEXTURE_WRAP_S,ce[w.wrapS]),s.texParameteri(B,s.TEXTURE_WRAP_T,ce[w.wrapT]),(B===s.TEXTURE_3D||B===s.TEXTURE_2D_ARRAY)&&s.texParameteri(B,s.TEXTURE_WRAP_R,ce[w.wrapR]),s.texParameteri(B,s.TEXTURE_MAG_FILTER,ge[w.magFilter]),s.texParameteri(B,s.TEXTURE_MIN_FILTER,ge[w.minFilter]),w.compareFunction&&(s.texParameteri(B,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(B,s.TEXTURE_COMPARE_FUNC,pe[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Yt||w.minFilter!==ts&&w.minFilter!==_n||w.type===Cn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let $=e.get("EXT_texture_filter_anisotropic");s.texParameterf(B,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Le(B,w){let $=!1;B.__webglInit===void 0&&(B.__webglInit=!0,w.addEventListener("dispose",b));let N=w.source,V=d.get(N);V===void 0&&(V={},d.set(N,V));let U=I(w);if(U!==B.__cacheKey){V[U]===void 0&&(V[U]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,$=!0),V[U].usedTimes++;let Y=V[B.__cacheKey];Y!==void 0&&(V[B.__cacheKey].usedTimes--,Y.usedTimes===0&&v(w)),B.__cacheKey=U,B.__webglTexture=V[U].texture}return $}function Ge(B,w,$){return Math.floor(Math.floor(B/$)/w)}function Ne(B,w,$,N){let U=B.updateRanges;if(U.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,w.width,w.height,$,N,w.data);else{U.sort((ie,me)=>ie.start-me.start);let Y=0;for(let ie=1;ie<U.length;ie++){let me=U[Y],Ee=U[ie],Ae=me.start+me.count,K=Ge(Ee.start,w.width,4),fe=Ge(me.start,w.width,4);Ee.start<=Ae+1&&K===fe&&Ge(Ee.start+Ee.count-1,w.width,4)===K?me.count=Math.max(me.count,Ee.start+Ee.count-me.start):(++Y,U[Y]=Ee)}U.length=Y+1;let q=s.getParameter(s.UNPACK_ROW_LENGTH),te=s.getParameter(s.UNPACK_SKIP_PIXELS),oe=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,w.width);for(let ie=0,me=U.length;ie<me;ie++){let Ee=U[ie],Ae=Math.floor(Ee.start/4),K=Math.ceil(Ee.count/4),fe=Ae%w.width,L=Math.floor(Ae/w.width),Q=K,de=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,fe),s.pixelStorei(s.UNPACK_SKIP_ROWS,L),t.texSubImage2D(s.TEXTURE_2D,0,fe,L,Q,de,$,N,w.data)}B.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,q),s.pixelStorei(s.UNPACK_SKIP_PIXELS,te),s.pixelStorei(s.UNPACK_SKIP_ROWS,oe)}}function ae(B,w,$){let N=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(N=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(N=s.TEXTURE_3D);let V=Le(B,w),U=w.source;t.bindTexture(N,B.__webglTexture,s.TEXTURE0+$);let Y=n.get(U);if(U.version!==Y.__version||V===!0){t.activeTexture(s.TEXTURE0+$);let q=at.getPrimaries(at.workingColorSpace),te=w.colorSpace===vn?null:at.getPrimaries(w.colorSpace),oe=w.colorSpace===vn||q===te?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let ie=m(w.image,!1,i.maxTextureSize);ie=dt(w,ie);let me=r.convert(w.format,w.colorSpace),Ee=r.convert(w.type),Ae=S(w.internalFormat,me,Ee,w.colorSpace,w.isVideoTexture);Re(N,w);let K,fe=w.mipmaps,L=w.isVideoTexture!==!0,Q=Y.__version===void 0||V===!0,de=U.dataReady,xe=M(w,ie);if(w.isDepthTexture)Ae=x(w.format===Gs,w.type),Q&&(L?t.texStorage2D(s.TEXTURE_2D,1,Ae,ie.width,ie.height):t.texImage2D(s.TEXTURE_2D,0,Ae,ie.width,ie.height,0,me,Ee,null));else if(w.isDataTexture)if(fe.length>0){L&&Q&&t.texStorage2D(s.TEXTURE_2D,xe,Ae,fe[0].width,fe[0].height);for(let le=0,ne=fe.length;le<ne;le++)K=fe[le],L?de&&t.texSubImage2D(s.TEXTURE_2D,le,0,0,K.width,K.height,me,Ee,K.data):t.texImage2D(s.TEXTURE_2D,le,Ae,K.width,K.height,0,me,Ee,K.data);w.generateMipmaps=!1}else L?(Q&&t.texStorage2D(s.TEXTURE_2D,xe,Ae,ie.width,ie.height),de&&Ne(w,ie,me,Ee)):t.texImage2D(s.TEXTURE_2D,0,Ae,ie.width,ie.height,0,me,Ee,ie.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){L&&Q&&t.texStorage3D(s.TEXTURE_2D_ARRAY,xe,Ae,fe[0].width,fe[0].height,ie.depth);for(let le=0,ne=fe.length;le<ne;le++)if(K=fe[le],w.format!==sn)if(me!==null)if(L){if(de)if(w.layerUpdates.size>0){let _e=gl(K.width,K.height,w.format,w.type);for(let D of w.layerUpdates){let P=K.data.subarray(D*_e/K.data.BYTES_PER_ELEMENT,(D+1)*_e/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,le,0,0,D,K.width,K.height,1,me,P)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,le,0,0,0,K.width,K.height,ie.depth,me,K.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,le,Ae,K.width,K.height,ie.depth,0,K.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?de&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,le,0,0,0,K.width,K.height,ie.depth,me,Ee,K.data):t.texImage3D(s.TEXTURE_2D_ARRAY,le,Ae,K.width,K.height,ie.depth,0,me,Ee,K.data)}else{L&&Q&&t.texStorage2D(s.TEXTURE_2D,xe,Ae,fe[0].width,fe[0].height);for(let le=0,ne=fe.length;le<ne;le++)K=fe[le],w.format!==sn?me!==null?L?de&&t.compressedTexSubImage2D(s.TEXTURE_2D,le,0,0,K.width,K.height,me,K.data):t.compressedTexImage2D(s.TEXTURE_2D,le,Ae,K.width,K.height,0,K.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?de&&t.texSubImage2D(s.TEXTURE_2D,le,0,0,K.width,K.height,me,Ee,K.data):t.texImage2D(s.TEXTURE_2D,le,Ae,K.width,K.height,0,me,Ee,K.data)}else if(w.isDataArrayTexture)if(L){if(Q&&t.texStorage3D(s.TEXTURE_2D_ARRAY,xe,Ae,ie.width,ie.height,ie.depth),de)if(w.layerUpdates.size>0){let le=gl(ie.width,ie.height,w.format,w.type);for(let ne of w.layerUpdates){let _e=ie.data.subarray(ne*le/ie.data.BYTES_PER_ELEMENT,(ne+1)*le/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ne,ie.width,ie.height,1,me,Ee,_e)}w.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,me,Ee,ie.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Ae,ie.width,ie.height,ie.depth,0,me,Ee,ie.data);else if(w.isData3DTexture)L?(Q&&t.texStorage3D(s.TEXTURE_3D,xe,Ae,ie.width,ie.height,ie.depth),de&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,me,Ee,ie.data)):t.texImage3D(s.TEXTURE_3D,0,Ae,ie.width,ie.height,ie.depth,0,me,Ee,ie.data);else if(w.isFramebufferTexture){if(Q)if(L)t.texStorage2D(s.TEXTURE_2D,xe,Ae,ie.width,ie.height);else{let le=ie.width,ne=ie.height;for(let _e=0;_e<xe;_e++)t.texImage2D(s.TEXTURE_2D,_e,Ae,le,ne,0,me,Ee,null),le>>=1,ne>>=1}}else if(fe.length>0){if(L&&Q){let le=pt(fe[0]);t.texStorage2D(s.TEXTURE_2D,xe,Ae,le.width,le.height)}for(let le=0,ne=fe.length;le<ne;le++)K=fe[le],L?de&&t.texSubImage2D(s.TEXTURE_2D,le,0,0,me,Ee,K):t.texImage2D(s.TEXTURE_2D,le,Ae,me,Ee,K);w.generateMipmaps=!1}else if(L){if(Q){let le=pt(ie);t.texStorage2D(s.TEXTURE_2D,xe,Ae,le.width,le.height)}de&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,me,Ee,ie)}else t.texImage2D(s.TEXTURE_2D,0,Ae,me,Ee,ie);g(w)&&f(N),Y.__version=U.version,w.onUpdate&&w.onUpdate(w)}B.__version=w.version}function ue(B,w,$){if(w.image.length!==6)return;let N=Le(B,w),V=w.source;t.bindTexture(s.TEXTURE_CUBE_MAP,B.__webglTexture,s.TEXTURE0+$);let U=n.get(V);if(V.version!==U.__version||N===!0){t.activeTexture(s.TEXTURE0+$);let Y=at.getPrimaries(at.workingColorSpace),q=w.colorSpace===vn?null:at.getPrimaries(w.colorSpace),te=w.colorSpace===vn||Y===q?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let oe=w.isCompressedTexture||w.image[0].isCompressedTexture,ie=w.image[0]&&w.image[0].isDataTexture,me=[];for(let ne=0;ne<6;ne++)!oe&&!ie?me[ne]=m(w.image[ne],!0,i.maxCubemapSize):me[ne]=ie?w.image[ne].image:w.image[ne],me[ne]=dt(w,me[ne]);let Ee=me[0],Ae=r.convert(w.format,w.colorSpace),K=r.convert(w.type),fe=S(w.internalFormat,Ae,K,w.colorSpace),L=w.isVideoTexture!==!0,Q=U.__version===void 0||N===!0,de=V.dataReady,xe=M(w,Ee);Re(s.TEXTURE_CUBE_MAP,w);let le;if(oe){L&&Q&&t.texStorage2D(s.TEXTURE_CUBE_MAP,xe,fe,Ee.width,Ee.height);for(let ne=0;ne<6;ne++){le=me[ne].mipmaps;for(let _e=0;_e<le.length;_e++){let D=le[_e];w.format!==sn?Ae!==null?L?de&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,_e,0,0,D.width,D.height,Ae,D.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,_e,fe,D.width,D.height,0,D.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?de&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,_e,0,0,D.width,D.height,Ae,K,D.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,_e,fe,D.width,D.height,0,Ae,K,D.data)}}}else{if(le=w.mipmaps,L&&Q){le.length>0&&xe++;let ne=pt(me[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,xe,fe,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(ie){L?de&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,me[ne].width,me[ne].height,Ae,K,me[ne].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,fe,me[ne].width,me[ne].height,0,Ae,K,me[ne].data);for(let _e=0;_e<le.length;_e++){let P=le[_e].image[ne].image;L?de&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,_e+1,0,0,P.width,P.height,Ae,K,P.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,_e+1,fe,P.width,P.height,0,Ae,K,P.data)}}else{L?de&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Ae,K,me[ne]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,fe,Ae,K,me[ne]);for(let _e=0;_e<le.length;_e++){let D=le[_e];L?de&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,_e+1,0,0,Ae,K,D.image[ne]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,_e+1,fe,Ae,K,D.image[ne])}}}g(w)&&f(s.TEXTURE_CUBE_MAP),U.__version=V.version,w.onUpdate&&w.onUpdate(w)}B.__version=w.version}function ve(B,w,$,N,V,U){let Y=r.convert($.format,$.colorSpace),q=r.convert($.type),te=S($.internalFormat,Y,q,$.colorSpace),oe=n.get(w),ie=n.get($);if(ie.__renderTarget=w,!oe.__hasExternalTextures){let me=Math.max(1,w.width>>U),Ee=Math.max(1,w.height>>U);V===s.TEXTURE_3D||V===s.TEXTURE_2D_ARRAY?t.texImage3D(V,U,te,me,Ee,w.depth,0,Y,q,null):t.texImage2D(V,U,te,me,Ee,0,Y,q,null)}t.bindFramebuffer(s.FRAMEBUFFER,B),Ie(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,N,V,ie.__webglTexture,0,Qe(w)):(V===s.TEXTURE_2D||V>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&V<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,N,V,ie.__webglTexture,U),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Fe(B,w,$){if(s.bindRenderbuffer(s.RENDERBUFFER,B),w.depthBuffer){let N=w.depthTexture,V=N&&N.isDepthTexture?N.type:null,U=x(w.stencilBuffer,V),Y=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,q=Qe(w);Ie(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,q,U,w.width,w.height):$?s.renderbufferStorageMultisample(s.RENDERBUFFER,q,U,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,U,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Y,s.RENDERBUFFER,B)}else{let N=w.textures;for(let V=0;V<N.length;V++){let U=N[V],Y=r.convert(U.format,U.colorSpace),q=r.convert(U.type),te=S(U.internalFormat,Y,q,U.colorSpace),oe=Qe(w);$&&Ie(w)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,oe,te,w.width,w.height):Ie(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,oe,te,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,te,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ce(B,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,B),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let N=n.get(w.depthTexture);N.__renderTarget=w,(!N.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),H(w.depthTexture,0);let V=N.__webglTexture,U=Qe(w);if(w.depthTexture.format===Ts)Ie(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,V,0,U):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,V,0);else if(w.depthTexture.format===Gs)Ie(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,V,0,U):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,V,0);else throw new Error("Unknown depthTexture format")}function Te(B){let w=n.get(B),$=B.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==B.depthTexture){let N=B.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),N){let V=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,N.removeEventListener("dispose",V)};N.addEventListener("dispose",V),w.__depthDisposeCallback=V}w.__boundDepthTexture=N}if(B.depthTexture&&!w.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");let N=B.texture.mipmaps;N&&N.length>0?Ce(w.__webglFramebuffer[0],B):Ce(w.__webglFramebuffer,B)}else if($){w.__webglDepthbuffer=[];for(let N=0;N<6;N++)if(t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[N]),w.__webglDepthbuffer[N]===void 0)w.__webglDepthbuffer[N]=s.createRenderbuffer(),Fe(w.__webglDepthbuffer[N],B,!1);else{let V=B.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,U=w.__webglDepthbuffer[N];s.bindRenderbuffer(s.RENDERBUFFER,U),s.framebufferRenderbuffer(s.FRAMEBUFFER,V,s.RENDERBUFFER,U)}}else{let N=B.texture.mipmaps;if(N&&N.length>0?t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),Fe(w.__webglDepthbuffer,B,!1);else{let V=B.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,U=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,U),s.framebufferRenderbuffer(s.FRAMEBUFFER,V,s.RENDERBUFFER,U)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function ct(B,w,$){let N=n.get(B);w!==void 0&&ve(N.__webglFramebuffer,B,B.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),$!==void 0&&Te(B)}function k(B){let w=B.texture,$=n.get(B),N=n.get(w);B.addEventListener("dispose",A);let V=B.textures,U=B.isWebGLCubeRenderTarget===!0,Y=V.length>1;if(Y||(N.__webglTexture===void 0&&(N.__webglTexture=s.createTexture()),N.__version=w.version,o.memory.textures++),U){$.__webglFramebuffer=[];for(let q=0;q<6;q++)if(w.mipmaps&&w.mipmaps.length>0){$.__webglFramebuffer[q]=[];for(let te=0;te<w.mipmaps.length;te++)$.__webglFramebuffer[q][te]=s.createFramebuffer()}else $.__webglFramebuffer[q]=s.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){$.__webglFramebuffer=[];for(let q=0;q<w.mipmaps.length;q++)$.__webglFramebuffer[q]=s.createFramebuffer()}else $.__webglFramebuffer=s.createFramebuffer();if(Y)for(let q=0,te=V.length;q<te;q++){let oe=n.get(V[q]);oe.__webglTexture===void 0&&(oe.__webglTexture=s.createTexture(),o.memory.textures++)}if(B.samples>0&&Ie(B)===!1){$.__webglMultisampledFramebuffer=s.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let q=0;q<V.length;q++){let te=V[q];$.__webglColorRenderbuffer[q]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,$.__webglColorRenderbuffer[q]);let oe=r.convert(te.format,te.colorSpace),ie=r.convert(te.type),me=S(te.internalFormat,oe,ie,te.colorSpace,B.isXRRenderTarget===!0),Ee=Qe(B);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ee,me,B.width,B.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+q,s.RENDERBUFFER,$.__webglColorRenderbuffer[q])}s.bindRenderbuffer(s.RENDERBUFFER,null),B.depthBuffer&&($.__webglDepthRenderbuffer=s.createRenderbuffer(),Fe($.__webglDepthRenderbuffer,B,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(U){t.bindTexture(s.TEXTURE_CUBE_MAP,N.__webglTexture),Re(s.TEXTURE_CUBE_MAP,w);for(let q=0;q<6;q++)if(w.mipmaps&&w.mipmaps.length>0)for(let te=0;te<w.mipmaps.length;te++)ve($.__webglFramebuffer[q][te],B,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+q,te);else ve($.__webglFramebuffer[q],B,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);g(w)&&f(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Y){for(let q=0,te=V.length;q<te;q++){let oe=V[q],ie=n.get(oe),me=s.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(me=B.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(me,ie.__webglTexture),Re(me,oe),ve($.__webglFramebuffer,B,oe,s.COLOR_ATTACHMENT0+q,me,0),g(oe)&&f(me)}t.unbindTexture()}else{let q=s.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(q=B.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(q,N.__webglTexture),Re(q,w),w.mipmaps&&w.mipmaps.length>0)for(let te=0;te<w.mipmaps.length;te++)ve($.__webglFramebuffer[te],B,w,s.COLOR_ATTACHMENT0,q,te);else ve($.__webglFramebuffer,B,w,s.COLOR_ATTACHMENT0,q,0);g(w)&&f(q),t.unbindTexture()}B.depthBuffer&&Te(B)}function st(B){let w=B.textures;for(let $=0,N=w.length;$<N;$++){let V=w[$];if(g(V)){let U=y(B),Y=n.get(V).__webglTexture;t.bindTexture(U,Y),f(U),t.unbindTexture()}}}let qe=[],ke=[];function Ue(B){if(B.samples>0){if(Ie(B)===!1){let w=B.textures,$=B.width,N=B.height,V=s.COLOR_BUFFER_BIT,U=B.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Y=n.get(B),q=w.length>1;if(q)for(let oe=0;oe<w.length;oe++)t.bindFramebuffer(s.FRAMEBUFFER,Y.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+oe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Y.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+oe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Y.__webglMultisampledFramebuffer);let te=B.texture.mipmaps;te&&te.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Y.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Y.__webglFramebuffer);for(let oe=0;oe<w.length;oe++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(V|=s.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(V|=s.STENCIL_BUFFER_BIT)),q){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Y.__webglColorRenderbuffer[oe]);let ie=n.get(w[oe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ie,0)}s.blitFramebuffer(0,0,$,N,0,0,$,N,V,s.NEAREST),c===!0&&(qe.length=0,ke.length=0,qe.push(s.COLOR_ATTACHMENT0+oe),B.depthBuffer&&B.resolveDepthBuffer===!1&&(qe.push(U),ke.push(U),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,ke)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,qe))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),q)for(let oe=0;oe<w.length;oe++){t.bindFramebuffer(s.FRAMEBUFFER,Y.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+oe,s.RENDERBUFFER,Y.__webglColorRenderbuffer[oe]);let ie=n.get(w[oe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Y.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+oe,s.TEXTURE_2D,ie,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Y.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.resolveDepthBuffer===!1&&c){let w=B.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function Qe(B){return Math.min(i.maxSamples,B.samples)}function Ie(B){let w=n.get(B);return B.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Xe(B){let w=o.render.frame;h.get(B)!==w&&(h.set(B,w),B.update())}function dt(B,w){let $=B.colorSpace,N=B.format,V=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||$!==zt&&$!==vn&&(at.getTransfer($)===xt?(N!==sn||V!==Vn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),w}function pt(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(l.width=B.naturalWidth||B.width,l.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(l.width=B.displayWidth,l.height=B.displayHeight):(l.width=B.width,l.height=B.height),l}this.allocateTextureUnit=R,this.resetTextureUnits=F,this.setTexture2D=H,this.setTexture2DArray=G,this.setTexture3D=ee,this.setTextureCube=W,this.rebindTextures=ct,this.setupRenderTarget=k,this.updateRenderTargetMipmap=st,this.updateMultisampleRenderTarget=Ue,this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=Ie}function yx(s,e){function t(n,i=vn){let r,o=at.getTransfer(i);if(n===Vn)return s.UNSIGNED_BYTE;if(n===fa)return s.UNSIGNED_SHORT_4_4_4_4;if(n===da)return s.UNSIGNED_SHORT_5_5_5_1;if(n===tl)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===nl)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Qc)return s.BYTE;if(n===el)return s.SHORT;if(n===Vs)return s.UNSIGNED_SHORT;if(n===ua)return s.INT;if(n===jn)return s.UNSIGNED_INT;if(n===Cn)return s.FLOAT;if(n===Hn)return s.HALF_FLOAT;if(n===il)return s.ALPHA;if(n===sl)return s.RGB;if(n===sn)return s.RGBA;if(n===Ts)return s.DEPTH_COMPONENT;if(n===Gs)return s.DEPTH_STENCIL;if(n===Pi)return s.RED;if(n===pa)return s.RED_INTEGER;if(n===rl)return s.RG;if(n===ma)return s.RG_INTEGER;if(n===ga)return s.RGBA_INTEGER;if(n===kr||n===Vr||n===Hr||n===Gr)if(o===xt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===kr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===kr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Vr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Hr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Gr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xa||n===_a||n===va||n===ya)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===xa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_a)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===va)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ya)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ma||n===ba||n===Sa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ma||n===ba)return o===xt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Sa)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===wa||n===Ta||n===Ea||n===Aa||n===Ra||n===Ca||n===Ia||n===Pa||n===Da||n===La||n===Ua||n===Na||n===Fa||n===Oa)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===wa)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ta)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ea)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Aa)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ra)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ca)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ia)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Pa)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Da)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===La)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ua)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Na)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Fa)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Oa)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ba||n===za||n===ka)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ba)return o===xt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===za)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ka)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Va||n===Ha||n===Ga||n===Wa)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Va)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ha)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ga)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Hs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var Mx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bx=`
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

}`,Cl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ar(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Rt({vertexShader:Mx,fragmentShader:bx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ut(new $t(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Il=class extends ci{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,p=null,_=null,m=typeof XRWebGLBinding<"u",g=new Cl,f={},y=t.getContextAttributes(),S=null,x=null,M=[],b=[],A=new Pe,O=null,v=new Lt;v.viewport=new nt;let T=new Lt;T.viewport=new nt;let E=[v,T],F=new jo,R=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ae){let ue=M[ae];return ue===void 0&&(ue=new Is,M[ae]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(ae){let ue=M[ae];return ue===void 0&&(ue=new Is,M[ae]=ue),ue.getGripSpace()},this.getHand=function(ae){let ue=M[ae];return ue===void 0&&(ue=new Is,M[ae]=ue),ue.getHandSpace()};function H(ae){let ue=b.indexOf(ae.inputSource);if(ue===-1)return;let ve=M[ue];ve!==void 0&&(ve.update(ae.inputSource,ae.frame,l||o),ve.dispatchEvent({type:ae.type,data:ae.inputSource}))}function G(){i.removeEventListener("select",H),i.removeEventListener("selectstart",H),i.removeEventListener("selectend",H),i.removeEventListener("squeeze",H),i.removeEventListener("squeezestart",H),i.removeEventListener("squeezeend",H),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",ee);for(let ae=0;ae<M.length;ae++){let ue=b[ae];ue!==null&&(b[ae]=null,M[ae].disconnect(ue))}R=null,I=null,g.reset();for(let ae in f)delete f[ae];e.setRenderTarget(S),p=null,d=null,u=null,i=null,x=null,Ne.stop(),n.isPresenting=!1,e.setPixelRatio(O),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ae){r=ae,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ae){a=ae,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(ae){l=ae},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return _},this.getSession=function(){return i},this.setSession=async function(ae){if(i=ae,i!==null){if(S=e.getRenderTarget(),i.addEventListener("select",H),i.addEventListener("selectstart",H),i.addEventListener("selectend",H),i.addEventListener("squeeze",H),i.addEventListener("squeezestart",H),i.addEventListener("squeezeend",H),i.addEventListener("end",G),i.addEventListener("inputsourceschange",ee),y.xrCompatible!==!0&&await t.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(A),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,Fe=null,Ce=null;y.depth&&(Ce=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=y.stencil?Gs:Ts,Fe=y.stencil?Hs:jn);let Te={colorFormat:t.RGBA8,depthFormat:Ce,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Te),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new Zt(d.textureWidth,d.textureHeight,{format:sn,type:Vn,depthTexture:new Yi(d.textureWidth,d.textureHeight,Fe,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ve={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,t,ve),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new Zt(p.framebufferWidth,p.framebufferHeight,{format:sn,type:Vn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),Ne.setContext(i),Ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ee(ae){for(let ue=0;ue<ae.removed.length;ue++){let ve=ae.removed[ue],Fe=b.indexOf(ve);Fe>=0&&(b[Fe]=null,M[Fe].disconnect(ve))}for(let ue=0;ue<ae.added.length;ue++){let ve=ae.added[ue],Fe=b.indexOf(ve);if(Fe===-1){for(let Te=0;Te<M.length;Te++)if(Te>=b.length){b.push(ve),Fe=Te;break}else if(b[Te]===null){b[Te]=ve,Fe=Te;break}if(Fe===-1)break}let Ce=M[Fe];Ce&&Ce.connect(ve)}}let W=new z,ce=new z;function ge(ae,ue,ve){W.setFromMatrixPosition(ue.matrixWorld),ce.setFromMatrixPosition(ve.matrixWorld);let Fe=W.distanceTo(ce),Ce=ue.projectionMatrix.elements,Te=ve.projectionMatrix.elements,ct=Ce[14]/(Ce[10]-1),k=Ce[14]/(Ce[10]+1),st=(Ce[9]+1)/Ce[5],qe=(Ce[9]-1)/Ce[5],ke=(Ce[8]-1)/Ce[0],Ue=(Te[8]+1)/Te[0],Qe=ct*ke,Ie=ct*Ue,Xe=Fe/(-ke+Ue),dt=Xe*-ke;if(ue.matrixWorld.decompose(ae.position,ae.quaternion,ae.scale),ae.translateX(dt),ae.translateZ(Xe),ae.matrixWorld.compose(ae.position,ae.quaternion,ae.scale),ae.matrixWorldInverse.copy(ae.matrixWorld).invert(),Ce[10]===-1)ae.projectionMatrix.copy(ue.projectionMatrix),ae.projectionMatrixInverse.copy(ue.projectionMatrixInverse);else{let pt=ct+Xe,B=k+Xe,w=Qe-dt,$=Ie+(Fe-dt),N=st*k/B*pt,V=qe*k/B*pt;ae.projectionMatrix.makePerspective(w,$,N,V,pt,B),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert()}}function pe(ae,ue){ue===null?ae.matrixWorld.copy(ae.matrix):ae.matrixWorld.multiplyMatrices(ue.matrixWorld,ae.matrix),ae.matrixWorldInverse.copy(ae.matrixWorld).invert()}this.updateCamera=function(ae){if(i===null)return;let ue=ae.near,ve=ae.far;g.texture!==null&&(g.depthNear>0&&(ue=g.depthNear),g.depthFar>0&&(ve=g.depthFar)),F.near=T.near=v.near=ue,F.far=T.far=v.far=ve,(R!==F.near||I!==F.far)&&(i.updateRenderState({depthNear:F.near,depthFar:F.far}),R=F.near,I=F.far),F.layers.mask=ae.layers.mask|6,v.layers.mask=F.layers.mask&3,T.layers.mask=F.layers.mask&5;let Fe=ae.parent,Ce=F.cameras;pe(F,Fe);for(let Te=0;Te<Ce.length;Te++)pe(Ce[Te],Fe);Ce.length===2?ge(F,v,T):F.projectionMatrix.copy(v.projectionMatrix),Re(ae,F,Fe)};function Re(ae,ue,ve){ve===null?ae.matrix.copy(ue.matrixWorld):(ae.matrix.copy(ve.matrixWorld),ae.matrix.invert(),ae.matrix.multiply(ue.matrixWorld)),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.updateMatrixWorld(!0),ae.projectionMatrix.copy(ue.projectionMatrix),ae.projectionMatrixInverse.copy(ue.projectionMatrixInverse),ae.isPerspectiveCamera&&(ae.fov=Gi*2*Math.atan(1/ae.projectionMatrix.elements[5]),ae.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(ae){c=ae,d!==null&&(d.fixedFoveation=ae),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ae)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(ae){return f[ae]};let Le=null;function Ge(ae,ue){if(h=ue.getViewerPose(l||o),_=ue,h!==null){let ve=h.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let Fe=!1;ve.length!==F.cameras.length&&(F.cameras.length=0,Fe=!0);for(let k=0;k<ve.length;k++){let st=ve[k],qe=null;if(p!==null)qe=p.getViewport(st);else{let Ue=u.getViewSubImage(d,st);qe=Ue.viewport,k===0&&(e.setRenderTargetTextures(x,Ue.colorTexture,Ue.depthStencilTexture),e.setRenderTarget(x))}let ke=E[k];ke===void 0&&(ke=new Lt,ke.layers.enable(k),ke.viewport=new nt,E[k]=ke),ke.matrix.fromArray(st.transform.matrix),ke.matrix.decompose(ke.position,ke.quaternion,ke.scale),ke.projectionMatrix.fromArray(st.projectionMatrix),ke.projectionMatrixInverse.copy(ke.projectionMatrix).invert(),ke.viewport.set(qe.x,qe.y,qe.width,qe.height),k===0&&(F.matrix.copy(ke.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Fe===!0&&F.cameras.push(ke)}let Ce=i.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&m){u=n.getBinding();let k=u.getDepthInformation(ve[0]);k&&k.isValid&&k.texture&&g.init(k,i.renderState)}if(Ce&&Ce.includes("camera-access")&&m){e.state.unbindTexture(),u=n.getBinding();for(let k=0;k<ve.length;k++){let st=ve[k].camera;if(st){let qe=f[st];qe||(qe=new Ar,f[st]=qe);let ke=u.getCameraImage(st);qe.sourceTexture=ke}}}}for(let ve=0;ve<M.length;ve++){let Fe=b[ve],Ce=M[ve];Fe!==null&&Ce!==void 0&&Ce.update(Fe,ue,l||o)}Le&&Le(ae,ue),ue.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ue}),_=null}let Ne=new df;Ne.setAnimationLoop(Ge),this.setAnimationLoop=function(ae){Le=ae},this.dispose=function(){}}},ss=new Tn,Sx=new Ke;function wx(s,e){function t(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function n(g,f){f.color.getRGB(g.fogColor.value,fl(s)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function i(g,f,y,S,x){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(g,f):f.isMeshToonMaterial?(r(g,f),u(g,f)):f.isMeshPhongMaterial?(r(g,f),h(g,f)):f.isMeshStandardMaterial?(r(g,f),d(g,f),f.isMeshPhysicalMaterial&&p(g,f,x)):f.isMeshMatcapMaterial?(r(g,f),_(g,f)):f.isMeshDepthMaterial?r(g,f):f.isMeshDistanceMaterial?(r(g,f),m(g,f)):f.isMeshNormalMaterial?r(g,f):f.isLineBasicMaterial?(o(g,f),f.isLineDashedMaterial&&a(g,f)):f.isPointsMaterial?c(g,f,y,S):f.isSpriteMaterial?l(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,t(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===Xt&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,t(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===Xt&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,t(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,t(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let y=e.get(f),S=y.envMap,x=y.envMapRotation;S&&(g.envMap.value=S,ss.copy(x),ss.x*=-1,ss.y*=-1,ss.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(ss.y*=-1,ss.z*=-1),g.envMapRotation.value.setFromMatrix4(Sx.makeRotationFromEuler(ss)),g.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,g.aoMapTransform))}function o(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform))}function a(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function c(g,f,y,S){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*y,g.scale.value=S*.5,f.map&&(g.map.value=f.map,t(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function l(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function h(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function u(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function d(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function p(g,f,y){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Xt&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,f){f.matcap&&(g.matcap.value=f.matcap)}function m(g,f){let y=e.get(f).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Tx(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,S){let x=S.program;n.uniformBlockBinding(y,x)}function l(y,S){let x=i[y.id];x===void 0&&(_(y),x=h(y),i[y.id]=x,y.addEventListener("dispose",g));let M=S.program;n.updateUBOMapping(y,M);let b=e.render.frame;r[y.id]!==b&&(d(y),r[y.id]=b)}function h(y){let S=u();y.__bindingPointIndex=S;let x=s.createBuffer(),M=y.__size,b=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,M,b),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,S,x),x}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let S=i[y.id],x=y.uniforms,M=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let b=0,A=x.length;b<A;b++){let O=Array.isArray(x[b])?x[b]:[x[b]];for(let v=0,T=O.length;v<T;v++){let E=O[v];if(p(E,b,v,M)===!0){let F=E.__offset,R=Array.isArray(E.value)?E.value:[E.value],I=0;for(let H=0;H<R.length;H++){let G=R[H],ee=m(G);typeof G=="number"||typeof G=="boolean"?(E.__data[0]=G,s.bufferSubData(s.UNIFORM_BUFFER,F+I,E.__data)):G.isMatrix3?(E.__data[0]=G.elements[0],E.__data[1]=G.elements[1],E.__data[2]=G.elements[2],E.__data[3]=0,E.__data[4]=G.elements[3],E.__data[5]=G.elements[4],E.__data[6]=G.elements[5],E.__data[7]=0,E.__data[8]=G.elements[6],E.__data[9]=G.elements[7],E.__data[10]=G.elements[8],E.__data[11]=0):(G.toArray(E.__data,I),I+=ee.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,F,E.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(y,S,x,M){let b=y.value,A=S+"_"+x;if(M[A]===void 0)return typeof b=="number"||typeof b=="boolean"?M[A]=b:M[A]=b.clone(),!0;{let O=M[A];if(typeof b=="number"||typeof b=="boolean"){if(O!==b)return M[A]=b,!0}else if(O.equals(b)===!1)return O.copy(b),!0}return!1}function _(y){let S=y.uniforms,x=0,M=16;for(let A=0,O=S.length;A<O;A++){let v=Array.isArray(S[A])?S[A]:[S[A]];for(let T=0,E=v.length;T<E;T++){let F=v[T],R=Array.isArray(F.value)?F.value:[F.value];for(let I=0,H=R.length;I<H;I++){let G=R[I],ee=m(G),W=x%M,ce=W%ee.boundary,ge=W+ce;x+=ce,ge!==0&&M-ge<ee.storage&&(x+=M-ge),F.__data=new Float32Array(ee.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=x,x+=ee.storage}}}let b=x%M;return b>0&&(x+=M-b),y.__size=x,y.__cache={},this}function m(y){let S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=48,S.storage=48):y.isMatrix4?(S.boundary=64,S.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),S}function g(y){let S=y.target;S.removeEventListener("dispose",g);let x=o.indexOf(S.__bindingPointIndex);o.splice(x,1),s.deleteBuffer(i[S.id]),delete i[S.id],delete r[S.id]}function f(){for(let y in i)s.deleteBuffer(i[y]);o=[],i={},r={}}return{bind:c,update:l,dispose:f}}var $a=class{constructor(e={}){let{canvas:t=Bu(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let _=new Uint32Array(4),m=new Int32Array(4),g=null,f=null,y=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,M=!1;this._outputColorSpace=Mt;let b=0,A=0,O=null,v=-1,T=null,E=new nt,F=new nt,R=null,I=new He(0),H=0,G=t.width,ee=t.height,W=1,ce=null,ge=null,pe=new nt(0,0,G,ee),Re=new nt(0,0,G,ee),Le=!1,Ge=new Us,Ne=!1,ae=!1,ue=new Ke,ve=new z,Fe=new nt,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Te=!1;function ct(){return O===null?W:1}let k=n;function st(C,Z){return t.getContext(C,Z)}try{let C={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",de,!1),t.addEventListener("webglcontextrestored",xe,!1),t.addEventListener("webglcontextcreationerror",le,!1),k===null){let Z="webgl2";if(k=st(Z,C),k===null)throw st(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let qe,ke,Ue,Qe,Ie,Xe,dt,pt,B,w,$,N,V,U,Y,q,te,oe,ie,me,Ee,Ae,K,fe;function L(){qe=new Gm(k),qe.init(),Ae=new yx(k,qe),ke=new Fm(k,qe,e,Ae),Ue=new _x(k,qe),ke.reversedDepthBuffer&&d&&Ue.buffers.depth.setReversed(!0),Qe=new qm(k),Ie=new rx,Xe=new vx(k,qe,Ue,Ie,ke,Ae,Qe),dt=new Bm(x),pt=new Hm(x),B=new jd(k),K=new Um(k,B),w=new Wm(k,B,Qe,K),$=new Zm(k,w,B,Qe),ie=new Ym(k,ke,Xe),q=new Om(Ie),N=new sx(x,dt,pt,qe,ke,K,q),V=new wx(x,Ie),U=new ax,Y=new dx(qe),oe=new Lm(x,dt,pt,Ue,$,p,c),te=new gx(x,$,ke),fe=new Tx(k,Qe,ke,Ue),me=new Nm(k,qe,Qe),Ee=new Xm(k,qe,Qe),Qe.programs=N.programs,x.capabilities=ke,x.extensions=qe,x.properties=Ie,x.renderLists=U,x.shadowMap=te,x.state=Ue,x.info=Qe}L();let Q=new Il(x,k);this.xr=Q,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let C=qe.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=qe.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(C){C!==void 0&&(W=C,this.setSize(G,ee,!1))},this.getSize=function(C){return C.set(G,ee)},this.setSize=function(C,Z,se=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=C,ee=Z,t.width=Math.floor(C*W),t.height=Math.floor(Z*W),se===!0&&(t.style.width=C+"px",t.style.height=Z+"px"),this.setViewport(0,0,C,Z)},this.getDrawingBufferSize=function(C){return C.set(G*W,ee*W).floor()},this.setDrawingBufferSize=function(C,Z,se){G=C,ee=Z,W=se,t.width=Math.floor(C*se),t.height=Math.floor(Z*se),this.setViewport(0,0,C,Z)},this.getCurrentViewport=function(C){return C.copy(E)},this.getViewport=function(C){return C.copy(pe)},this.setViewport=function(C,Z,se,re){C.isVector4?pe.set(C.x,C.y,C.z,C.w):pe.set(C,Z,se,re),Ue.viewport(E.copy(pe).multiplyScalar(W).round())},this.getScissor=function(C){return C.copy(Re)},this.setScissor=function(C,Z,se,re){C.isVector4?Re.set(C.x,C.y,C.z,C.w):Re.set(C,Z,se,re),Ue.scissor(F.copy(Re).multiplyScalar(W).round())},this.getScissorTest=function(){return Le},this.setScissorTest=function(C){Ue.setScissorTest(Le=C)},this.setOpaqueSort=function(C){ce=C},this.setTransparentSort=function(C){ge=C},this.getClearColor=function(C){return C.copy(oe.getClearColor())},this.setClearColor=function(){oe.setClearColor(...arguments)},this.getClearAlpha=function(){return oe.getClearAlpha()},this.setClearAlpha=function(){oe.setClearAlpha(...arguments)},this.clear=function(C=!0,Z=!0,se=!0){let re=0;if(C){let J=!1;if(O!==null){let Me=O.texture.format;J=Me===ga||Me===ma||Me===pa}if(J){let Me=O.texture.type,Oe=Me===Vn||Me===jn||Me===Vs||Me===Hs||Me===fa||Me===da,We=oe.getClearColor(),Ve=oe.getClearAlpha(),Je=We.r,$e=We.g,Ye=We.b;Oe?(_[0]=Je,_[1]=$e,_[2]=Ye,_[3]=Ve,k.clearBufferuiv(k.COLOR,0,_)):(m[0]=Je,m[1]=$e,m[2]=Ye,m[3]=Ve,k.clearBufferiv(k.COLOR,0,m))}else re|=k.COLOR_BUFFER_BIT}Z&&(re|=k.DEPTH_BUFFER_BIT),se&&(re|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",xe,!1),t.removeEventListener("webglcontextcreationerror",le,!1),oe.dispose(),U.dispose(),Y.dispose(),Ie.dispose(),dt.dispose(),pt.dispose(),$.dispose(),K.dispose(),fe.dispose(),N.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",ye),Q.removeEventListener("sessionend",be),ze.stop()};function de(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function xe(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let C=Qe.autoReset,Z=te.enabled,se=te.autoUpdate,re=te.needsUpdate,J=te.type;L(),Qe.autoReset=C,te.enabled=Z,te.autoUpdate=se,te.needsUpdate=re,te.type=J}function le(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ne(C){let Z=C.target;Z.removeEventListener("dispose",ne),_e(Z)}function _e(C){D(C),Ie.remove(C)}function D(C){let Z=Ie.get(C).programs;Z!==void 0&&(Z.forEach(function(se){N.releaseProgram(se)}),C.isShaderMaterial&&N.releaseShaderCache(C))}this.renderBufferDirect=function(C,Z,se,re,J,Me){Z===null&&(Z=Ce);let Oe=J.isMesh&&J.matrixWorld.determinant()<0,We=Dn(C,Z,se,re,J);Ue.setMaterial(re,Oe);let Ve=se.index,Je=1;if(re.wireframe===!0){if(Ve=w.getWireframeAttribute(se),Ve===void 0)return;Je=2}let $e=se.drawRange,Ye=se.attributes.position,ot=$e.start*Je,_t=($e.start+$e.count)*Je;Me!==null&&(ot=Math.max(ot,Me.start*Je),_t=Math.min(_t,(Me.start+Me.count)*Je)),Ve!==null?(ot=Math.max(ot,0),_t=Math.min(_t,Ve.count)):Ye!=null&&(ot=Math.max(ot,0),_t=Math.min(_t,Ye.count));let Dt=_t-ot;if(Dt<0||Dt===1/0)return;K.setup(J,re,We,se,Ve);let wt,vt=me;if(Ve!==null&&(wt=B.get(Ve),vt=Ee,vt.setIndex(wt)),J.isMesh)re.wireframe===!0?(Ue.setLineWidth(re.wireframeLinewidth*ct()),vt.setMode(k.LINES)):vt.setMode(k.TRIANGLES);else if(J.isLine){let Ze=re.linewidth;Ze===void 0&&(Ze=1),Ue.setLineWidth(Ze*ct()),J.isLineSegments?vt.setMode(k.LINES):J.isLineLoop?vt.setMode(k.LINE_LOOP):vt.setMode(k.LINE_STRIP)}else J.isPoints?vt.setMode(k.POINTS):J.isSprite&&vt.setMode(k.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)As("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),vt.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(qe.get("WEBGL_multi_draw"))vt.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Ze=J._multiDrawStarts,Et=J._multiDrawCounts,ft=J._multiDrawCount,pn=Ve?B.get(Ve).bytesPerElement:1,ls=Ie.get(re).currentProgram.getUniforms();for(let mn=0;mn<ft;mn++)ls.setValue(k,"_gl_DrawID",mn),vt.render(Ze[mn]/pn,Et[mn])}else if(J.isInstancedMesh)vt.renderInstances(ot,Dt,J.count);else if(se.isInstancedBufferGeometry){let Ze=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,Et=Math.min(se.instanceCount,Ze);vt.renderInstances(ot,Dt,Et)}else vt.render(ot,Dt)};function P(C,Z,se){C.transparent===!0&&C.side===Ct&&C.forceSinglePass===!1?(C.side=Xt,C.needsUpdate=!0,Tt(C,Z,se),C.side=kn,C.needsUpdate=!0,Tt(C,Z,se),C.side=Ct):Tt(C,Z,se)}this.compile=function(C,Z,se=null){se===null&&(se=C),f=Y.get(se),f.init(Z),S.push(f),se.traverseVisible(function(J){J.isLight&&J.layers.test(Z.layers)&&(f.pushLight(J),J.castShadow&&f.pushShadow(J))}),C!==se&&C.traverseVisible(function(J){J.isLight&&J.layers.test(Z.layers)&&(f.pushLight(J),J.castShadow&&f.pushShadow(J))}),f.setupLights();let re=new Set;return C.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Me=J.material;if(Me)if(Array.isArray(Me))for(let Oe=0;Oe<Me.length;Oe++){let We=Me[Oe];P(We,se,J),re.add(We)}else P(Me,se,J),re.add(Me)}),f=S.pop(),re},this.compileAsync=function(C,Z,se=null){let re=this.compile(C,Z,se);return new Promise(J=>{function Me(){if(re.forEach(function(Oe){Ie.get(Oe).currentProgram.isReady()&&re.delete(Oe)}),re.size===0){J(C);return}setTimeout(Me,10)}qe.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let X=null;function he(C){X&&X(C)}function ye(){ze.stop()}function be(){ze.start()}let ze=new df;ze.setAnimationLoop(he),typeof self<"u"&&ze.setContext(self),this.setAnimationLoop=function(C){X=C,Q.setAnimationLoop(C),C===null?ze.stop():ze.start()},Q.addEventListener("sessionstart",ye),Q.addEventListener("sessionend",be),this.render=function(C,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(Z),Z=Q.getCamera()),C.isScene===!0&&C.onBeforeRender(x,C,Z,O),f=Y.get(C,S.length),f.init(Z),S.push(f),ue.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),Ge.setFromProjectionMatrix(ue,Bn,Z.reversedDepth),ae=this.localClippingEnabled,Ne=q.init(this.clippingPlanes,ae),g=U.get(C,y.length),g.init(),y.push(g),Q.enabled===!0&&Q.isPresenting===!0){let Me=x.xr.getDepthSensingMesh();Me!==null&&Se(Me,Z,-1/0,x.sortObjects)}Se(C,Z,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(ce,ge),Te=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,Te&&oe.addToRenderList(g,C),this.info.render.frame++,Ne===!0&&q.beginShadows();let se=f.state.shadowsArray;te.render(se,C,Z),Ne===!0&&q.endShadows(),this.info.autoReset===!0&&this.info.reset();let re=g.opaque,J=g.transmissive;if(f.setupLights(),Z.isArrayCamera){let Me=Z.cameras;if(J.length>0)for(let Oe=0,We=Me.length;Oe<We;Oe++){let Ve=Me[Oe];we(re,J,C,Ve)}Te&&oe.render(C);for(let Oe=0,We=Me.length;Oe<We;Oe++){let Ve=Me[Oe];j(g,C,Ve,Ve.viewport)}}else J.length>0&&we(re,J,C,Z),Te&&oe.render(C),j(g,C,Z);O!==null&&A===0&&(Xe.updateMultisampleRenderTarget(O),Xe.updateRenderTargetMipmap(O)),C.isScene===!0&&C.onAfterRender(x,C,Z),K.resetDefaultState(),v=-1,T=null,S.pop(),S.length>0?(f=S[S.length-1],Ne===!0&&q.setGlobalState(x.clippingPlanes,f.state.camera)):f=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function Se(C,Z,se,re){if(C.visible===!1)return;if(C.layers.test(Z.layers)){if(C.isGroup)se=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Z);else if(C.isLight)f.pushLight(C),C.castShadow&&f.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Ge.intersectsSprite(C)){re&&Fe.setFromMatrixPosition(C.matrixWorld).applyMatrix4(ue);let Oe=$.update(C),We=C.material;We.visible&&g.push(C,Oe,We,se,Fe.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Ge.intersectsObject(C))){let Oe=$.update(C),We=C.material;if(re&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Fe.copy(C.boundingSphere.center)):(Oe.boundingSphere===null&&Oe.computeBoundingSphere(),Fe.copy(Oe.boundingSphere.center)),Fe.applyMatrix4(C.matrixWorld).applyMatrix4(ue)),Array.isArray(We)){let Ve=Oe.groups;for(let Je=0,$e=Ve.length;Je<$e;Je++){let Ye=Ve[Je],ot=We[Ye.materialIndex];ot&&ot.visible&&g.push(C,Oe,ot,se,Fe.z,Ye)}}else We.visible&&g.push(C,Oe,We,se,Fe.z,null)}}let Me=C.children;for(let Oe=0,We=Me.length;Oe<We;Oe++)Se(Me[Oe],Z,se,re)}function j(C,Z,se,re){let J=C.opaque,Me=C.transmissive,Oe=C.transparent;f.setupLightsView(se),Ne===!0&&q.setGlobalState(x.clippingPlanes,se),re&&Ue.viewport(E.copy(re)),J.length>0&&Be(J,Z,se),Me.length>0&&Be(Me,Z,se),Oe.length>0&&Be(Oe,Z,se),Ue.buffers.depth.setTest(!0),Ue.buffers.depth.setMask(!0),Ue.buffers.color.setMask(!0),Ue.setPolygonOffset(!1)}function we(C,Z,se,re){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[re.id]===void 0&&(f.state.transmissionRenderTarget[re.id]=new Zt(1,1,{generateMipmaps:!0,type:qe.has("EXT_color_buffer_half_float")||qe.has("EXT_color_buffer_float")?Hn:Vn,minFilter:_n,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:at.workingColorSpace}));let Me=f.state.transmissionRenderTarget[re.id],Oe=re.viewport||E;Me.setSize(Oe.z*x.transmissionResolutionScale,Oe.w*x.transmissionResolutionScale);let We=x.getRenderTarget(),Ve=x.getActiveCubeFace(),Je=x.getActiveMipmapLevel();x.setRenderTarget(Me),x.getClearColor(I),H=x.getClearAlpha(),H<1&&x.setClearColor(16777215,.5),x.clear(),Te&&oe.render(se);let $e=x.toneMapping;x.toneMapping=xi;let Ye=re.viewport;if(re.viewport!==void 0&&(re.viewport=void 0),f.setupLightsView(re),Ne===!0&&q.setGlobalState(x.clippingPlanes,re),Be(C,se,re),Xe.updateMultisampleRenderTarget(Me),Xe.updateRenderTargetMipmap(Me),qe.has("WEBGL_multisampled_render_to_texture")===!1){let ot=!1;for(let _t=0,Dt=Z.length;_t<Dt;_t++){let wt=Z[_t],vt=wt.object,Ze=wt.geometry,Et=wt.material,ft=wt.group;if(Et.side===Ct&&vt.layers.test(re.layers)){let pn=Et.side;Et.side=Xt,Et.needsUpdate=!0,rt(vt,se,re,Ze,Et,ft),Et.side=pn,Et.needsUpdate=!0,ot=!0}}ot===!0&&(Xe.updateMultisampleRenderTarget(Me),Xe.updateRenderTargetMipmap(Me))}x.setRenderTarget(We,Ve,Je),x.setClearColor(I,H),Ye!==void 0&&(re.viewport=Ye),x.toneMapping=$e}function Be(C,Z,se){let re=Z.isScene===!0?Z.overrideMaterial:null;for(let J=0,Me=C.length;J<Me;J++){let Oe=C[J],We=Oe.object,Ve=Oe.geometry,Je=Oe.group,$e=Oe.material;$e.allowOverride===!0&&re!==null&&($e=re),We.layers.test(se.layers)&&rt(We,Z,se,Ve,$e,Je)}}function rt(C,Z,se,re,J,Me){C.onBeforeRender(x,Z,se,re,J,Me),C.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),J.onBeforeRender(x,Z,se,re,C,Me),J.transparent===!0&&J.side===Ct&&J.forceSinglePass===!1?(J.side=Xt,J.needsUpdate=!0,x.renderBufferDirect(se,Z,re,J,C,Me),J.side=kn,J.needsUpdate=!0,x.renderBufferDirect(se,Z,re,J,C,Me),J.side=Ct):x.renderBufferDirect(se,Z,re,J,C,Me),C.onAfterRender(x,Z,se,re,J,Me)}function Tt(C,Z,se){Z.isScene!==!0&&(Z=Ce);let re=Ie.get(C),J=f.state.lights,Me=f.state.shadowsArray,Oe=J.state.version,We=N.getParameters(C,J.state,Me,Z,se),Ve=N.getProgramCacheKey(We),Je=re.programs;re.environment=C.isMeshStandardMaterial?Z.environment:null,re.fog=Z.fog,re.envMap=(C.isMeshStandardMaterial?pt:dt).get(C.envMap||re.environment),re.envMapRotation=re.environment!==null&&C.envMap===null?Z.environmentRotation:C.envMapRotation,Je===void 0&&(C.addEventListener("dispose",ne),Je=new Map,re.programs=Je);let $e=Je.get(Ve);if($e!==void 0){if(re.currentProgram===$e&&re.lightsStateVersion===Oe)return on(C,We),$e}else We.uniforms=N.getUniforms(C),C.onBeforeCompile(We,x),$e=N.acquireProgram(We,Ve),Je.set(Ve,$e),re.uniforms=We.uniforms;let Ye=re.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ye.clippingPlanes=q.uniform),on(C,We),re.needsLights=mt(C),re.lightsStateVersion=Oe,re.needsLights&&(Ye.ambientLightColor.value=J.state.ambient,Ye.lightProbe.value=J.state.probe,Ye.directionalLights.value=J.state.directional,Ye.directionalLightShadows.value=J.state.directionalShadow,Ye.spotLights.value=J.state.spot,Ye.spotLightShadows.value=J.state.spotShadow,Ye.rectAreaLights.value=J.state.rectArea,Ye.ltc_1.value=J.state.rectAreaLTC1,Ye.ltc_2.value=J.state.rectAreaLTC2,Ye.pointLights.value=J.state.point,Ye.pointLightShadows.value=J.state.pointShadow,Ye.hemisphereLights.value=J.state.hemi,Ye.directionalShadowMap.value=J.state.directionalShadowMap,Ye.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Ye.spotShadowMap.value=J.state.spotShadowMap,Ye.spotLightMatrix.value=J.state.spotLightMatrix,Ye.spotLightMap.value=J.state.spotLightMap,Ye.pointShadowMap.value=J.state.pointShadowMap,Ye.pointShadowMatrix.value=J.state.pointShadowMatrix),re.currentProgram=$e,re.uniformsList=null,$e}function rn(C){if(C.uniformsList===null){let Z=C.currentProgram.getUniforms();C.uniformsList=Ys.seqWithValue(Z.seq,C.uniforms)}return C.uniformsList}function on(C,Z){let se=Ie.get(C);se.outputColorSpace=Z.outputColorSpace,se.batching=Z.batching,se.batchingColor=Z.batchingColor,se.instancing=Z.instancing,se.instancingColor=Z.instancingColor,se.instancingMorph=Z.instancingMorph,se.skinning=Z.skinning,se.morphTargets=Z.morphTargets,se.morphNormals=Z.morphNormals,se.morphColors=Z.morphColors,se.morphTargetsCount=Z.morphTargetsCount,se.numClippingPlanes=Z.numClippingPlanes,se.numIntersection=Z.numClipIntersection,se.vertexAlphas=Z.vertexAlphas,se.vertexTangents=Z.vertexTangents,se.toneMapping=Z.toneMapping}function Dn(C,Z,se,re,J){Z.isScene!==!0&&(Z=Ce),Xe.resetTextureUnits();let Me=Z.fog,Oe=re.isMeshStandardMaterial?Z.environment:null,We=O===null?x.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:zt,Ve=(re.isMeshStandardMaterial?pt:dt).get(re.envMap||Oe),Je=re.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,$e=!!se.attributes.tangent&&(!!re.normalMap||re.anisotropy>0),Ye=!!se.morphAttributes.position,ot=!!se.morphAttributes.normal,_t=!!se.morphAttributes.color,Dt=xi;re.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(Dt=x.toneMapping);let wt=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,vt=wt!==void 0?wt.length:0,Ze=Ie.get(re),Et=f.state.lights;if(Ne===!0&&(ae===!0||C!==T)){let Qt=C===T&&re.id===v;q.setState(re,C,Qt)}let ft=!1;re.version===Ze.__version?(Ze.needsLights&&Ze.lightsStateVersion!==Et.state.version||Ze.outputColorSpace!==We||J.isBatchedMesh&&Ze.batching===!1||!J.isBatchedMesh&&Ze.batching===!0||J.isBatchedMesh&&Ze.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&Ze.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&Ze.instancing===!1||!J.isInstancedMesh&&Ze.instancing===!0||J.isSkinnedMesh&&Ze.skinning===!1||!J.isSkinnedMesh&&Ze.skinning===!0||J.isInstancedMesh&&Ze.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Ze.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Ze.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Ze.instancingMorph===!1&&J.morphTexture!==null||Ze.envMap!==Ve||re.fog===!0&&Ze.fog!==Me||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==q.numPlanes||Ze.numIntersection!==q.numIntersection)||Ze.vertexAlphas!==Je||Ze.vertexTangents!==$e||Ze.morphTargets!==Ye||Ze.morphNormals!==ot||Ze.morphColors!==_t||Ze.toneMapping!==Dt||Ze.morphTargetsCount!==vt)&&(ft=!0):(ft=!0,Ze.__version=re.version);let pn=Ze.currentProgram;ft===!0&&(pn=Tt(re,Z,J));let ls=!1,mn=!1,tr=!1,At=pn.getUniforms(),Mn=Ze.uniforms;if(Ue.useProgram(pn.program)&&(ls=!0,mn=!0,tr=!0),re.id!==v&&(v=re.id,mn=!0),ls||T!==C){Ue.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),At.setValue(k,"projectionMatrix",C.projectionMatrix),At.setValue(k,"viewMatrix",C.matrixWorldInverse);let ln=At.map.cameraPosition;ln!==void 0&&ln.setValue(k,ve.setFromMatrixPosition(C.matrixWorld)),ke.logarithmicDepthBuffer&&At.setValue(k,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(re.isMeshPhongMaterial||re.isMeshToonMaterial||re.isMeshLambertMaterial||re.isMeshBasicMaterial||re.isMeshStandardMaterial||re.isShaderMaterial)&&At.setValue(k,"isOrthographic",C.isOrthographicCamera===!0),T!==C&&(T=C,mn=!0,tr=!0)}if(J.isSkinnedMesh){At.setOptional(k,J,"bindMatrix"),At.setOptional(k,J,"bindMatrixInverse");let Qt=J.skeleton;Qt&&(Qt.boneTexture===null&&Qt.computeBoneTexture(),At.setValue(k,"boneTexture",Qt.boneTexture,Xe))}J.isBatchedMesh&&(At.setOptional(k,J,"batchingTexture"),At.setValue(k,"batchingTexture",J._matricesTexture,Xe),At.setOptional(k,J,"batchingIdTexture"),At.setValue(k,"batchingIdTexture",J._indirectTexture,Xe),At.setOptional(k,J,"batchingColorTexture"),J._colorsTexture!==null&&At.setValue(k,"batchingColorTexture",J._colorsTexture,Xe));let bn=se.morphAttributes;if((bn.position!==void 0||bn.normal!==void 0||bn.color!==void 0)&&ie.update(J,se,pn),(mn||Ze.receiveShadow!==J.receiveShadow)&&(Ze.receiveShadow=J.receiveShadow,At.setValue(k,"receiveShadow",J.receiveShadow)),re.isMeshGouraudMaterial&&re.envMap!==null&&(Mn.envMap.value=Ve,Mn.flipEnvMap.value=Ve.isCubeTexture&&Ve.isRenderTargetTexture===!1?-1:1),re.isMeshStandardMaterial&&re.envMap===null&&Z.environment!==null&&(Mn.envMapIntensity.value=Z.environmentIntensity),mn&&(At.setValue(k,"toneMappingExposure",x.toneMappingExposure),Ze.needsLights&&Ln(Mn,tr),Me&&re.fog===!0&&V.refreshFogUniforms(Mn,Me),V.refreshMaterialUniforms(Mn,re,W,ee,f.state.transmissionRenderTarget[C.id]),Ys.upload(k,rn(Ze),Mn,Xe)),re.isShaderMaterial&&re.uniformsNeedUpdate===!0&&(Ys.upload(k,rn(Ze),Mn,Xe),re.uniformsNeedUpdate=!1),re.isSpriteMaterial&&At.setValue(k,"center",J.center),At.setValue(k,"modelViewMatrix",J.modelViewMatrix),At.setValue(k,"normalMatrix",J.normalMatrix),At.setValue(k,"modelMatrix",J.matrixWorld),re.isShaderMaterial||re.isRawShaderMaterial){let Qt=re.uniformsGroups;for(let ln=0,rc=Qt.length;ln<rc;ln++){let Li=Qt[ln];fe.update(Li,pn),fe.bind(Li,pn)}}return pn}function Ln(C,Z){C.ambientLightColor.needsUpdate=Z,C.lightProbe.needsUpdate=Z,C.directionalLights.needsUpdate=Z,C.directionalLightShadows.needsUpdate=Z,C.pointLights.needsUpdate=Z,C.pointLightShadows.needsUpdate=Z,C.spotLights.needsUpdate=Z,C.spotLightShadows.needsUpdate=Z,C.rectAreaLights.needsUpdate=Z,C.hemisphereLights.needsUpdate=Z}function mt(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(C,Z,se){let re=Ie.get(C);re.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,re.__autoAllocateDepthBuffer===!1&&(re.__useRenderToTexture=!1),Ie.get(C.texture).__webglTexture=Z,Ie.get(C.depthTexture).__webglTexture=re.__autoAllocateDepthBuffer?void 0:se,re.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,Z){let se=Ie.get(C);se.__webglFramebuffer=Z,se.__useDefaultFramebuffer=Z===void 0};let an=k.createFramebuffer();this.setRenderTarget=function(C,Z=0,se=0){O=C,b=Z,A=se;let re=!0,J=null,Me=!1,Oe=!1;if(C){let Ve=Ie.get(C);if(Ve.__useDefaultFramebuffer!==void 0)Ue.bindFramebuffer(k.FRAMEBUFFER,null),re=!1;else if(Ve.__webglFramebuffer===void 0)Xe.setupRenderTarget(C);else if(Ve.__hasExternalTextures)Xe.rebindTextures(C,Ie.get(C.texture).__webglTexture,Ie.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Ye=C.depthTexture;if(Ve.__boundDepthTexture!==Ye){if(Ye!==null&&Ie.has(Ye)&&(C.width!==Ye.image.width||C.height!==Ye.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Xe.setupDepthRenderbuffer(C)}}let Je=C.texture;(Je.isData3DTexture||Je.isDataArrayTexture||Je.isCompressedArrayTexture)&&(Oe=!0);let $e=Ie.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray($e[Z])?J=$e[Z][se]:J=$e[Z],Me=!0):C.samples>0&&Xe.useMultisampledRTT(C)===!1?J=Ie.get(C).__webglMultisampledFramebuffer:Array.isArray($e)?J=$e[se]:J=$e,E.copy(C.viewport),F.copy(C.scissor),R=C.scissorTest}else E.copy(pe).multiplyScalar(W).floor(),F.copy(Re).multiplyScalar(W).floor(),R=Le;if(se!==0&&(J=an),Ue.bindFramebuffer(k.FRAMEBUFFER,J)&&re&&Ue.drawBuffers(C,J),Ue.viewport(E),Ue.scissor(F),Ue.setScissorTest(R),Me){let Ve=Ie.get(C.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ve.__webglTexture,se)}else if(Oe){let Ve=Z;for(let Je=0;Je<C.textures.length;Je++){let $e=Ie.get(C.textures[Je]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Je,$e.__webglTexture,se,Ve)}}else if(C!==null&&se!==0){let Ve=Ie.get(C.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ve.__webglTexture,se)}v=-1},this.readRenderTargetPixels=function(C,Z,se,re,J,Me,Oe,We=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ve=Ie.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Oe!==void 0&&(Ve=Ve[Oe]),Ve){Ue.bindFramebuffer(k.FRAMEBUFFER,Ve);try{let Je=C.textures[We],$e=Je.format,Ye=Je.type;if(!ke.textureFormatReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ke.textureTypeReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=C.width-re&&se>=0&&se<=C.height-J&&(C.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+We),k.readPixels(Z,se,re,J,Ae.convert($e),Ae.convert(Ye),Me))}finally{let Je=O!==null?Ie.get(O).__webglFramebuffer:null;Ue.bindFramebuffer(k.FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(C,Z,se,re,J,Me,Oe,We=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ve=Ie.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Oe!==void 0&&(Ve=Ve[Oe]),Ve)if(Z>=0&&Z<=C.width-re&&se>=0&&se<=C.height-J){Ue.bindFramebuffer(k.FRAMEBUFFER,Ve);let Je=C.textures[We],$e=Je.format,Ye=Je.type;if(!ke.textureFormatReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ke.textureTypeReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ot=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,ot),k.bufferData(k.PIXEL_PACK_BUFFER,Me.byteLength,k.STREAM_READ),C.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+We),k.readPixels(Z,se,re,J,Ae.convert($e),Ae.convert(Ye),0);let _t=O!==null?Ie.get(O).__webglFramebuffer:null;Ue.bindFramebuffer(k.FRAMEBUFFER,_t);let Dt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await zu(k,Dt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,ot),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Me),k.deleteBuffer(ot),k.deleteSync(Dt),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,Z=null,se=0){let re=Math.pow(2,-se),J=Math.floor(C.image.width*re),Me=Math.floor(C.image.height*re),Oe=Z!==null?Z.x:0,We=Z!==null?Z.y:0;Xe.setTexture2D(C,0),k.copyTexSubImage2D(k.TEXTURE_2D,se,0,0,Oe,We,J,Me),Ue.unbindTexture()};let cn=k.createFramebuffer(),eo=k.createFramebuffer();this.copyTextureToTexture=function(C,Z,se=null,re=null,J=0,Me=null){Me===null&&(J!==0?(As("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Me=J,J=0):Me=0);let Oe,We,Ve,Je,$e,Ye,ot,_t,Dt,wt=C.isCompressedTexture?C.mipmaps[Me]:C.image;if(se!==null)Oe=se.max.x-se.min.x,We=se.max.y-se.min.y,Ve=se.isBox3?se.max.z-se.min.z:1,Je=se.min.x,$e=se.min.y,Ye=se.isBox3?se.min.z:0;else{let bn=Math.pow(2,-J);Oe=Math.floor(wt.width*bn),We=Math.floor(wt.height*bn),C.isDataArrayTexture?Ve=wt.depth:C.isData3DTexture?Ve=Math.floor(wt.depth*bn):Ve=1,Je=0,$e=0,Ye=0}re!==null?(ot=re.x,_t=re.y,Dt=re.z):(ot=0,_t=0,Dt=0);let vt=Ae.convert(Z.format),Ze=Ae.convert(Z.type),Et;Z.isData3DTexture?(Xe.setTexture3D(Z,0),Et=k.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(Xe.setTexture2DArray(Z,0),Et=k.TEXTURE_2D_ARRAY):(Xe.setTexture2D(Z,0),Et=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,Z.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,Z.unpackAlignment);let ft=k.getParameter(k.UNPACK_ROW_LENGTH),pn=k.getParameter(k.UNPACK_IMAGE_HEIGHT),ls=k.getParameter(k.UNPACK_SKIP_PIXELS),mn=k.getParameter(k.UNPACK_SKIP_ROWS),tr=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,wt.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,wt.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Je),k.pixelStorei(k.UNPACK_SKIP_ROWS,$e),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Ye);let At=C.isDataArrayTexture||C.isData3DTexture,Mn=Z.isDataArrayTexture||Z.isData3DTexture;if(C.isDepthTexture){let bn=Ie.get(C),Qt=Ie.get(Z),ln=Ie.get(bn.__renderTarget),rc=Ie.get(Qt.__renderTarget);Ue.bindFramebuffer(k.READ_FRAMEBUFFER,ln.__webglFramebuffer),Ue.bindFramebuffer(k.DRAW_FRAMEBUFFER,rc.__webglFramebuffer);for(let Li=0;Li<Ve;Li++)At&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ie.get(C).__webglTexture,J,Ye+Li),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ie.get(Z).__webglTexture,Me,Dt+Li)),k.blitFramebuffer(Je,$e,Oe,We,ot,_t,Oe,We,k.DEPTH_BUFFER_BIT,k.NEAREST);Ue.bindFramebuffer(k.READ_FRAMEBUFFER,null),Ue.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(J!==0||C.isRenderTargetTexture||Ie.has(C)){let bn=Ie.get(C),Qt=Ie.get(Z);Ue.bindFramebuffer(k.READ_FRAMEBUFFER,cn),Ue.bindFramebuffer(k.DRAW_FRAMEBUFFER,eo);for(let ln=0;ln<Ve;ln++)At?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,bn.__webglTexture,J,Ye+ln):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,bn.__webglTexture,J),Mn?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Qt.__webglTexture,Me,Dt+ln):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Qt.__webglTexture,Me),J!==0?k.blitFramebuffer(Je,$e,Oe,We,ot,_t,Oe,We,k.COLOR_BUFFER_BIT,k.NEAREST):Mn?k.copyTexSubImage3D(Et,Me,ot,_t,Dt+ln,Je,$e,Oe,We):k.copyTexSubImage2D(Et,Me,ot,_t,Je,$e,Oe,We);Ue.bindFramebuffer(k.READ_FRAMEBUFFER,null),Ue.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Mn?C.isDataTexture||C.isData3DTexture?k.texSubImage3D(Et,Me,ot,_t,Dt,Oe,We,Ve,vt,Ze,wt.data):Z.isCompressedArrayTexture?k.compressedTexSubImage3D(Et,Me,ot,_t,Dt,Oe,We,Ve,vt,wt.data):k.texSubImage3D(Et,Me,ot,_t,Dt,Oe,We,Ve,vt,Ze,wt):C.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Me,ot,_t,Oe,We,vt,Ze,wt.data):C.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Me,ot,_t,wt.width,wt.height,vt,wt.data):k.texSubImage2D(k.TEXTURE_2D,Me,ot,_t,Oe,We,vt,Ze,wt);k.pixelStorei(k.UNPACK_ROW_LENGTH,ft),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,pn),k.pixelStorei(k.UNPACK_SKIP_PIXELS,ls),k.pixelStorei(k.UNPACK_SKIP_ROWS,mn),k.pixelStorei(k.UNPACK_SKIP_IMAGES,tr),Me===0&&Z.generateMipmaps&&k.generateMipmap(Et),Ue.unbindTexture()},this.initRenderTarget=function(C){Ie.get(C).__webglFramebuffer===void 0&&Xe.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Xe.setTextureCube(C,0):C.isData3DTexture?Xe.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Xe.setTexture2DArray(C,0):Xe.setTexture2D(C,0),Ue.unbindTexture()},this.resetState=function(){b=0,A=0,O=null,Ue.reset(),K.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}};var Ex=`varying vec2 st;
void main(){ st=uv; gl_Position=vec4(position.xy,0.,1.); }`,_f=`
varying vec2 st;
uniform sampler2D depthMap;
uniform vec2 pixel;
uniform vec4 view;
uniform float lensShift;
float distanceAt(vec2 uv){
  float z=texture2D(depthMap,uv).r;
  return view.x/(view.y-z);
}
vec3 cameraPoint(vec2 uv) {
  float d=distanceAt(uv);
  return vec3((uv*2.-1.+vec2(0.,lensShift))*view.zw*d,-d);
}
`,Ax=_f+`
void main(){
  vec3 p=cameraPoint(st);
  if(-p.z>16. || p.z>-.09) {gl_FragColor=vec4(1.); return;}
  // Recover local normal from the less discontinuous side on each axis.
  vec2 du=vec2(pixel.x,0.),dv=vec2(0.,pixel.y);
  vec3 l=p-cameraPoint(st-du),r=cameraPoint(st+du)-p;
  vec3 b=p-cameraPoint(st-dv),t=cameraPoint(st+dv)-p;
  vec3 n=normalize(cross(abs(l.z)<abs(r.z)?l:r,abs(b.z)<abs(t.z)?b:t));
  vec2 radius=min(vec2(.245),vec2(.27)/(-p.z*view.zw));
  float phase=6.28318*fract(dot(floor(gl_FragCoord.xy),vec2(.127,.427)));
  vec2 axis=vec2(cos(phase),sin(phase));
  float sum=0.;
  for(int i=0;i<16;i++){
    float u=(float(i)+.6)/16.;
    vec2 at=st+axis*radius*(u*.82+.18)*u;
    vec3 delta=cameraPoint(at)-p;
    float d2=dot(delta,delta);
    float cosine=max(dot(delta,n)-.003,0.)*inversesqrt(d2+.00001);
    sum+=max(cosine-.085,0.)*max(1.-d2*2.7,0.);
    axis=mat2(-.73739,.67549,-.67549,-.73739)*axis;
  }
  float ao=exp2(-sum*.398);
  gl_FragColor=vec4(ao,ao,ao,1.);
}`,ec=_f+`
uniform sampler2D lit;
uniform sampler2D visibility;
uniform sampler2D radiance;
uniform vec2 tap;
uniform float quality;
uniform float glow;
#ifdef PACK_HDR
layout(location=1) out vec4 blueAlpha;
vec4 bits(vec2 pair){
  uint packedValue=packHalf2x16(pair);
  return vec4(uvec4(packedValue,packedValue>>8u,packedValue>>16u,packedValue>>24u)&uvec4(255u))/255.;
}
#endif
vec3 expose(vec3 color){
  // Apply the same midtone response on the move and at rest. Keep chroma
  // in shadow and gently roll the brightest practical lights into white.
  vec3 value=pow(max(color,vec3(.000012)),vec3(1.076));
  float luma=dot(value,vec3(.2126,.7152,.0722));
  value=mix(vec3(luma),value,.973);
  value*=1.04-.07*dot(st-.5,st-.5);
  #if defined(PACK_HDR) || defined(STREAM_HDR)
    const float knee=.86;
    const float headroom=1000./203.-knee;
    vec3 above=max(value-knee,0.);
    return min(value,knee)+headroom*(1.-exp(-above/headroom));
  #else
    const float knee=.40;
    vec3 d=max(value-knee,0.);
    return min(value,knee)+.60*(1.-1./(1.+d/.60+d*d*.96));
  #endif
}
void main(){
  vec3 color=texture2D(lit,st).rgb;
  if(quality>.5){
    float center=distanceAt(st);
    float total=.0, weight=.0;
    // Avoid leaking contact shadows onto the sky through a window frame.
    if(center<16.){
      for (int i=-1;i<=1;i++) for (int j=-1;j<=1;j++){
        vec2 v=st+vec2(float(i),float(j))*tap;
        float d=abs(distanceAt(v)-center);
        float w=1./(1.+d*87.+.42*float(i*i+j*j));
        total+=texture2D(visibility,v).r*w;
        weight+=w;
      }
      float ao=total/max(weight,.0001);
      color*=mix(vec3(.16,.17,.185),vec3(1.),ao);
    }
  }
  if(glow>.0)color+=texture2D(radiance,st).rgb*glow;
  color=expose(color);
  #ifdef STREAM_HDR
    // The browser's interop path accepts an ordinary opaque RGB canvas.
    // Send each half as two RGB planes. Neither alpha premultiplication
    // nor an sRGB transfer curve should touch the binary payload.
    uvec3 channel=uvec3(packHalf2x16(vec2(color.r,0.)),packHalf2x16(vec2(color.g,0.)),
      packHalf2x16(vec2(color.b,0.)));
    gl_FragColor=vec4(vec3((channel>>uvec3(STREAM_HDR))&uvec3(255u))/255.,1.);
  #elif defined(PACK_HDR)
    gl_FragColor=bits(color.rg);
    blueAlpha=bits(vec2(color.b,1.));
  #else
    gl_FragColor=vec4(color,1.);
    #include <colorspace_fragment>
  #endif
}`,Rx=`
varying vec2 st;
uniform sampler2D lit;
uniform vec2 pixel;
void main(){
 vec3 light=vec3(0.);
 for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
  vec3 rgb=texture2D(lit,st+vec2(float(i),float(j))*pixel*1.45).rgb;
  float energy=dot(rgb,vec3(.2126,.7152,.0722));
  light+=min(rgb,vec3(8.))*smoothstep(1.08,2.2,energy);
 }
 gl_FragColor=vec4(light/9.,1.);
}`,Cx=`
varying vec2 st;
uniform sampler2D radiance;
uniform vec2 delta;
void main(){
 vec3 light=texture2D(radiance,st).rgb*.227027;
 for(int side=-1;side<=1;side+=2){
   vec2 stepUV=delta*float(side);
   light+=texture2D(radiance,st+stepUV*1.384615).rgb*.316216;
   light+=texture2D(radiance,st+stepUV*3.230769).rgb*.070270;
 }
 gl_FragColor=vec4(light,1.);
}`;function vf(s){let e=s.getContext(),t=!!e.getExtension("EXT_color_buffer_float"),n=new pi(-1,1,1,-1,0,1),i=new $t(2,2),r={depthMap:{value:null},lit:{value:null},visibility:{value:null},radiance:{value:null},pixel:{value:new Pe},tap:{value:new Pe},view:{value:new nt},lensShift:{value:0},quality:{value:1},glow:{value:0},delta:{value:new Pe}};function o(E,F={}){return new Rt({uniforms:r,vertexShader:Ex,fragmentShader:E,defines:F,depthTest:!1,depthWrite:!1})}let a=o(Ax),c=o(ec),l=o(ec,{PACK_HDR:1}),h=o(ec,{STREAM_HDR:0}),u=o(ec,{STREAM_HDR:8}),d=o(Rx),p=o(Cx),_=new ut(i,a);_.frustumCulled=!1;let m,g,f,y,S,x;function M(E,F){s.setRenderTarget(E),_.material=F,s.render(_,n)}function b(){for(let E of[m,g,f,y])E?.dispose()}function A(E,F){b(),S=E,x=F,m=new Zt(E,F,{...t?{type:Hn,colorSpace:zt}:{colorSpace:Mt},depthTexture:new Yi(E,F,jn)});let R=Math.min(1,Math.sqrt(96e4/(E*F))),I=Math.max(1,Math.round(E*R)),H=Math.max(1,Math.round(F*R));if(g=new Zt(I,H,{depthBuffer:!1,format:Pi}),t){let G=Math.min(.25,Math.sqrt(35e4/(E*F)));f=new Zt(Math.max(1,Math.round(E*G)),Math.max(1,Math.round(F*G)),{depthBuffer:!1,type:Hn}),y=f.clone()}r.depthMap.value=m.depthTexture,r.lit.value=m.texture,r.visibility.value=g.texture,r.pixel.value.set(1/E,1/F),r.tap.value.set(1/I,1/H)}function O(E,F,R,I,H=!1,G){(S!==R||x!==I)&&A(R,I);let{near:ee,far:W,projectionMatrix:ce}=F;if(r.lensShift.value=ce.elements[9],r.view.value.set(ee*W/(W-ee),W/(W-ee),1/ce.elements[0],1/ce.elements[5]),s.setRenderTarget(m),s.render(E,F),r.quality.value=H?0:1,H||M(g,a),r.glow.value=0,t){M(f,d);let pe=Math.max(1,Math.max(f.width,f.height)*.004);r.radiance.value=f.texture,r.delta.value.set(pe/f.width,0),M(y,p),r.radiance.value=y.texture,r.delta.value.set(0,pe/f.height),M(f,p),r.radiance.value=f.texture,r.glow.value=.046}let ge=!1;if(t&&G?.streaming){let pe=e.isEnabled(e.DITHER);pe&&e.disable(e.DITHER);try{ge=G.stream(s.domElement,Re=>M(null,Re?u:h))}finally{pe&&e.enable(e.DITHER)}}return M(null,c),ge}async function v(){if(!t||!m)throw Error("A floating-point framebuffer is required");let E=S,F=x,R=new Zt(E,F,{count:2,depthBuffer:!1});try{M(R,l),s.setRenderTarget(null);let I=Math.min(384,F),H=new Uint8Array(E*I*4),G=new Uint8Array(H.length),ee=new Uint16Array(E*F*4);for(let W=0;W<F;W+=I){let ce=Math.min(F-W,I),ge=E*ce*4,pe=(Re,Le)=>s.readRenderTargetPixelsAsync(R,0,W,E,ce,Le.subarray(0,ge),0,Re);await Promise.all([pe(0,H),pe(1,G)]);for(let Re=0,Le=E*W*4;Re<ge;Re+=4,Le+=4)ee[Le]=H[Re]|H[Re+1]<<8,ee[Le+1]=H[Re+2]|H[Re+3]<<8,ee[Le+2]=G[Re]|G[Re+1]<<8,ee[Le+3]=G[Re+2]|G[Re+3]<<8}if(ee[3]!==15360)throw Error("The HDR frame was incomplete");return{pixels:ee,width:E,height:F}}finally{R.dispose()}}function T(){b();for(let E of[a,c,l,h,u,d,p,i])E.dispose()}return{draw:O,dispose:T,pixels:v,floating:t}}var Ix=`
  @group(0) @binding(0) var frame: texture_2d_array<f32>;
  override linearOutput: bool = false;

  @vertex fn vertex(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {
    let triangle = array<vec2f,3>(vec2f(-1,-1),vec2f(3,-1),vec2f(-1,3));
    return vec4f(triangle[i],0,1);
  }

  fn radiance(p: vec2i) -> vec3f {
    if (textureNumLayers(frame)==1u) {
      // Still fallback from WebGL readPixels has a bottom-left origin.
      let y=i32(textureDimensions(frame).y)-1-p.y;
      return textureLoad(frame,vec2i(p.x,y),0,0).rgb;
    }
    let low=vec3u(round(textureLoad(frame,p,0,0).rgb*255.));
    let high=vec3u(round(textureLoad(frame,p,1,0).rgb*255.));
    let bits=low | (high << vec3u(8u));
    return vec3f(unpack2x16float(bits.r | (bits.g << 16u)),unpack2x16float(bits.b).x);
  }

  @fragment fn fragment(@builtin(position) pos: vec4f) -> @location(0) vec4f {
    let rgb = clamp(radiance(vec2i(pos.xy)),vec3f(0),vec3f(5.));
    if (linearOutput) { return vec4f(rgb,1); }
    // Extended sRGB uses the same transfer function above reference white.
    let encoded = select(1.055*pow(rgb,vec3f(1.0/2.4))-0.055, 12.92*rgb, rgb<=vec3f(0.0031308));
    return vec4f(encoded,1);
  }
`;function yf(s,e=()=>{}){let t=matchMedia("(dynamic-range: high)"),n="rgba16float",i=0,r=!1,o,a,c,l,h,u,d=!1;function p(){if(r)return;a&&a.style.visibility!=="hidden"&&(a.style.visibility="hidden");let x=l?"ready":"sdr";s.dataset.hdr!==x&&(s.dataset.hdr=x)}function _(){i++,d=!1,l=u=void 0,p(),h?.destroy(),c?.unconfigure(),a?.remove(),o?.destroy(),h=c=a=o=void 0}async function m(){if(r||(_(),!t.matches||!navigator.gpu))return;let x=i;try{let M=await navigator.gpu.requestAdapter();if(!M||x!==i)return;let b=await M.requestDevice();if(x!==i){b.destroy();return}o=b;let A=()=>{x===i&&_()};if(b.lost.then(A),b.addEventListener("uncapturederror",A),a=document.createElement("canvas"),a.setAttribute("aria-hidden","true"),a.style.cssText="position:absolute;inset:0;width:100%;height:100%;visibility:hidden;pointer-events:none",c=a.getContext("webgpu"),!c?.getConfiguration)return A();let O={device:o,format:n,toneMapping:{mode:"extended"},alphaMode:"opaque"};try{c.configure({...O,colorSpace:"srgb-linear"})}catch{c.configure({...O,colorSpace:"srgb"})}let v=c.getConfiguration();if(v?.toneMapping?.mode!=="extended"||v.format!==n)return A();let T=b.createShaderModule({code:Ix}),E=await b.createRenderPipelineAsync({layout:"auto",vertex:{module:T,entryPoint:"vertex"},fragment:{module:T,entryPoint:"fragment",targets:[{format:n}],constants:{linearOutput:v.colorSpace==="srgb-linear"?1:0}}});if(x!==i)return;let F=s.querySelector("canvas.viewport");if(!F)return A();F.after(a),l=E,d=typeof b.queue.copyExternalImageToTexture=="function",s.dataset.hdr="ready",e()}catch{x===i&&_()}}function g(x,M,b){if(!Number.isInteger(x)||!Number.isInteger(M)||Math.min(x,M)<1||Math.max(x,M)>o.limits.maxTextureDimension2D)throw Error("Invalid HDR frame size");h&&a.width===x&&a.height===M&&h.depthOrArrayLayers===b||(h?.destroy(),a.width=x,a.height=M,h=o.createTexture({size:[x,M,b],format:b===2?"rgba8unorm":n,usage:GPUTextureUsage.COPY_DST|GPUTextureUsage.TEXTURE_BINDING|(b===2?GPUTextureUsage.RENDER_ATTACHMENT:0)}),u=o.createBindGroup({layout:l.getBindGroupLayout(0),entries:[{binding:0,resource:h.createView({dimension:"2d-array"})}]}))}function f(){let x=o.createCommandEncoder(),M=x.beginRenderPass({colorAttachments:[{view:c.getCurrentTexture().createView(),loadOp:"clear",storeOp:"store",clearValue:[0,0,0,1]}]});return M.setPipeline(l),M.setBindGroup(0,u),M.draw(3),M.end(),o.queue.submit([x.finish()]),a.style.visibility!=="visible"&&(a.style.visibility="visible"),s.dataset.hdr!=="on"&&(s.dataset.hdr="on"),!0}function y(x,M){if(!l||r||!d)return!1;try{let{width:b,height:A}=x;g(b,A,2);for(let O=0;O<2;O++)M(O),o.queue.copyExternalImageToTexture({source:x},{texture:h,origin:[0,0,O],colorSpace:"srgb"},[b,A]);return f()}catch{return d=!1,p(),!1}}function S({pixels:x,width:M,height:b}){if(!l||r)return!1;if(!(x instanceof Uint16Array)||x.length!==M*b*4)return p(),!1;try{return g(M,b,1),o.queue.writeTexture({texture:h},x,{bytesPerRow:M*8},[M,b]),f()}catch{return _(),!1}}return t.addEventListener("change",m),window.addEventListener("resize",p),m(),{present:S,stream:y,hide:p,get streaming(){return!!l&&d},get enabled(){return!!l},destroy(){r||(t.removeEventListener("change",m),window.removeEventListener("resize",p),_(),r=!0)}}}function Px(){let s=new Float64Array(65536);for(let i=0;i<31744;++i){let r=i>>10,o=i&1023;s[i]=203*(r?(1024+o)*2**(r-25):o*2**-24),s[i+32768]=-s[i]}let e=16384,t=new Float64Array(e+2);for(let i=0;i<=e;++i){let r=((i/e)**4*1e3/1e4)**.1593017578125;t[i]=65535*((3424/4096+2413/128*r)/(1+2392/128*r))**(2523/32)}function n(i){let r=e*Math.sqrt(Math.sqrt(i/1e3)),o=Math.floor(r);return Math.round(t[o]+(t[o+1]-t[o])*(r-o))}return{light:s,code:n}}var Dl=new Uint32Array(256);for(let s=0;s<256;++s){let e=s;for(let t=0;t<8;++t)e=e&1?3988292384^e>>>1:e>>>1;Dl[s]=e}function Ks(s,e=new Uint8Array){let t=new Uint8Array(8);new DataView(t.buffer).setUint32(0,e.length);for(let r=0;r<4;++r)t[4+r]=s.charCodeAt(r);let n=4294967295;for(let r=4;r<8;++r)n=Dl[(n^t[r])&255]^n>>>8;for(let r=0;r<e.length;++r)n=Dl[(n^e[r])&255]^n>>>8;let i=new Uint8Array(4);return new DataView(i.buffer).setUint32(0,~n),new Blob([t,e,i])}async function Mf({pixels:s,width:e,height:t}){if(!(s instanceof Uint16Array)||!Number.isSafeInteger(e)||e<1||!Number.isSafeInteger(t)||t<1||s.length!==e*t*4)throw new Error("Expected an RGBA16F image");let n=new CompressionStream("deflate"),{light:i,code:r}=Px(),o=1+e*6,a=t,c=0,l=0,h=performance.now(),d=new ReadableStream({async pull(y){performance.now()-h>8&&(await new Promise(b=>setTimeout(b,0)),h=performance.now());let S=Math.min(8,a),x=new Uint8Array(S*o),M=0;for(let b=0;b<S;++b){let A=--a*e*4,O=0,v=0,T=0;x[M++]=1;for(let E=0;E<e;++E,A+=4){let F=i[s[A]],R=i[s[A+1]],I=i[s[A+2]],H=Math.max(0,Math.min(1e3,.627403895935*F+.329283038378*R+.043313065687*I)),G=Math.max(0,Math.min(1e3,.069097289358*F+.919540395075*R+.011362315567*I)),ee=Math.max(0,Math.min(1e3,.016391438875*F+.088013307877*R+.895595253248*I)),W=.262700212011*H+.677998071519*G+.05930171647*ee;l=Math.max(l,W),c+=W;let ce=r(H),ge=r(G),pe=r(ee);x[M++]=(ce>>>8)-(O>>>8),x[M++]=ce-O,x[M++]=(ge>>>8)-(v>>>8),x[M++]=ge-v,x[M++]=(pe>>>8)-(T>>>8),x[M++]=pe-T,O=ce,v=ge,T=pe}}y.enqueue(x),a||y.close()}}).pipeThrough(n).getReader(),p=[];for(;;){let{done:y,value:S}=await d.read();if(y)break;S.length&&p.push(Ks("IDAT",S))}let _=new DataView(new ArrayBuffer(13));_.setUint32(0,e),_.setUint32(4,t),_.setUint8(8,16),_.setUint8(9,2);let m=new DataView(new ArrayBuffer(24));[35400,14600,8500,39850,6550,2300,15635,16450].forEach((y,S)=>m.setUint16(2*S,y)),m.setUint32(16,1e3*1e4),m.setUint32(20,0);let f=new DataView(new ArrayBuffer(8));return f.setUint32(0,Math.round(l*1e4)),f.setUint32(4,Math.round(c*1e4/(e*t))),new Blob([Uint8Array.of(137,80,78,71,13,10,26,10),Ks("IHDR",new Uint8Array(_.buffer)),Ks("cICP",Uint8Array.of(9,16,0,1)),Ks("mDCV",new Uint8Array(m.buffer)),Ks("cLLI",new Uint8Array(f.buffer)),...p,Ks("IEND")],{type:"image/png"})}var Dx={view:{plan:"A1",style:"titan",name:"Titan Hideaway",level:42,credit:"LMC Architects",story:"https://www.lodhagroup.com/blogs/design-and-architecture/contemporary-lodha-home-fluid-spaces-interior-design",film:"https://www.youtube.com/watch?v=iGA30b4hh9M",palette:["#e3c4a7","#795440","#faf9f6","#8ea4ba","#435d7b","#c4a273","#faf8f5","#d5d4d2"],velvet:"#708ba7"},crest:{plan:"E1",style:"rawat",name:"World Crest",level:30,credit:"Asumi Rawat",story:"https://www.architecturaldigest.in/content/mumbai-4bhk-highrise-apartment-designed-asumi-rawat/",palette:["#f0d6ae","#845a40","#fffcf4","#adcad8","#305071","#d5ae6f","#fffdf9","#eeeae4"],velvet:"#206065"},one:{plan:"N1",style:"contours",name:"House of Contours",level:51,credit:"Shimona Bhansali",story:"https://www.lodhagroup.com/blogs/design-and-architecture/spectacular-spaces-house-of-contours-at-lodha-ciel",film:"https://www.youtube.com/watch?v=IdTJl1jaCjY",palette:["#e6c2a0","#815342","#fff1d8","#8b9071","#b76642","#bc9362","#fff5e9","#f3dfc8"],velvet:"#c98062"}};function bf(s,e){let t=Dx[s];return t?.plan===e?.code&&e?.beds===4?t:null}var qr=new z;function In(s,e,t,n,i,r){let o=2*Math.PI*i/4,a=Math.max(r-2*i,0),c=Math.PI/4;qr.copy(e),qr[n]=0,qr.normalize();let l=.5*o/(o+a),h=1-qr.angleTo(s)/c;return Math.sign(qr[t])===1?h*l:a/(o+a)+l+l*(1-h)}var Js=class s extends En{constructor(e=1,t=1,n=1,i=2,r=.1){let o=i*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new z,l=new z,h=new z(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,p=this.attributes.uv.array,_=u.length/6,m=new z,g=.5/o;for(let f=0,y=0;f<u.length;f+=3,y+=2)switch(c.fromArray(u,f),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),u[f+0]=h.x*Math.sign(c.x)+l.x*r,u[f+1]=h.y*Math.sign(c.y)+l.y*r,u[f+2]=h.z*Math.sign(c.z)+l.z*r,d[f+0]=l.x,d[f+1]=l.y,d[f+2]=l.z,Math.floor(f/_)){case 0:m.set(1,0,0),p[y+0]=In(m,l,"z","y",r,n),p[y+1]=1-In(m,l,"y","z",r,t);break;case 1:m.set(-1,0,0),p[y+0]=1-In(m,l,"z","y",r,n),p[y+1]=1-In(m,l,"y","z",r,t);break;case 2:m.set(0,1,0),p[y+0]=1-In(m,l,"x","z",r,e),p[y+1]=In(m,l,"z","x",r,n);break;case 3:m.set(0,-1,0),p[y+0]=1-In(m,l,"x","z",r,e),p[y+1]=1-In(m,l,"z","x",r,n);break;case 4:m.set(0,0,1),p[y+0]=1-In(m,l,"x","y",r,e),p[y+1]=1-In(m,l,"y","x",r,t);break;case 5:m.set(0,0,-1),p[y+0]=In(m,l,"x","y",r,e),p[y+1]=1-In(m,l,"y","x",r,t);break}}static fromJSON(e){return new s(e.width,e.height,e.depth,e.segments,e.radius)}};function Sf(s,e,t,n,i,r,o){let a=Math.floor(s/2),c=Math.floor(e/2),l=Math.floor(t/2),h=a*c,u=h*l,d=2/n,p=new Uint8ClampedArray(4*u),_=new Float32Array(u),m=new Float32Array(u),g=F=>(F+.5)*d-.5,f=F=>Math.round((F+.5)/d);for(let F=0;F<l;F++)for(let R=0;R<c;R++){let I=2*s*(R+e*F),H=a*R+h*F;for(let G=0;G<a;G++,I+=2,H++){let ee=I+s*e,W=(i[I]+i[I+1+s]+i[ee+1]+i[ee+s])/1020;_[H]=Math.max(.04,1-1.45*W),p[H*4+2]=255*W}}function y(F,R,I,H,G,ee){for(let W=1;W<R-1;W++){let ce=Math.exp(-.128*W*d);for(let ge=1;ge<I-1;ge++){let pe=g(ge);if(!(F===0?pe>4&&pe<10:pe>0))continue;let Le=W*H+ge*G+a;for(let Ge=1;Ge<c-1;Ge++,Le+=a){let Ne=Le-H,ae=W===1?g(Ge)>ee&&g(Ge)<3.1?1:0:.36*m[Ne]+.16*(m[Ne-a]+m[Ne+a]+m[Ne-G]+m[Ne+G]);p[Le*4+F]=255*ce*ae,m[Le]=ae*_[Le]}}}m.fill(0)}y(0,a,l,1,h,0),y(1,l,a,h,1,.5);let S=new Float32Array(u),x=o.y/-o.x,M=o.z/o.x;for(let F=1;F<a-1;F++){let R=g(F);if(!(R<0))for(let I=1;I<l-1;I++){let H=g(I);if(H<0)continue;let G=R*M<H;if(G&&H-R*M<4)continue;let ee=G?R:H/M;for(let W=1;W<c-1;W++){let ce=g(W);if(ce<-.18)continue;let ge=ce+ee*x;if(ge>3.1)break;if(!G&&ge<.5)continue;let pe=F+a*W+h*I,Re=pe-1,Le=ee<d?1:(1-M)*((1-x)*m[Re]+x*m[Re+a])+M*((1-x)*m[Re-h]+x*m[Re-h+a]),Ge=Le*(1-_[pe]);m[pe]=Le-Ge,S[Re+a]+=Ge*(ce<.31?1:.56)}}}let b=new Float32Array(u),A=S,O=m;O.fill(0);for(let F=0;F<9;F++){for(let I=1;I<l-1;I++){let H=h*(I+1)-a;for(let G=I*h+a;G<H;G++){let ee=A[G-1]+A[G+1]+A[G-a]+A[G+a]+A[G-h]+A[G+h],W=(.16*A[G]+.14*ee)*(.46+.54*_[G]);O[G]=W,F>=2&&(b[G]+=W)}}let R=A;A=O,O=R}for(let F=0;F<u;F++)p[F*4+3]=Math.min(51,b[F]*49);let v=new Nt,T=new Nt(new z(-.5,-.5,-.5),new z(.5,.5,.5));for(let{mat:F,shape:R,matrices:I}of r.values()){let H=F.name==="opal";if(!(!H&&F.name!=="light"))for(let G of I){v.copy(T).applyMatrix4(G);let{min:ee,max:W}=v,ce=Math.max(W.x-ee.x,W.z-ee.z,W.y-ee.y)>.43,ge=!H&&R==="cyl"&&ee.y>3;if(!ce&&!ge&&!H)continue;let pe=ce?1.52:ge?2.38:1.64,Re=ce?2.23:ge?.58:1.42,Le=Math.max(0,f(ee.x-pe)),Ge=Math.min(a,f(W.x+pe)),Ne=Math.max(0,f(ee.y-pe)),ae=Math.min(c,f(W.y+pe)),ue=Math.max(0,f(ee.z-pe)),ve=Math.min(l,f(W.z+pe));for(let Fe=ue;Fe<ve;Fe++){let Ce=Math.max(ee.z-g(Fe),g(Fe)-W.z,0);for(let Te=Ne;Te<ae;Te++){let ct=Math.max(ee.y-g(Te),g(Te)-W.y,0),k=ct*ct+Ce*Ce;if(k>=pe*pe)continue;let qe=(ge||ce&&W.y-ee.y<.1&&(ee.y>2.7||ee.y<1.86))&&g(Te)>W.y?.06:1;for(let ke=Le;ke<Ge;ke++){let Ue=Math.max(ee.x-g(ke),g(ke)-W.x,0),Qe=Ue*Ue+k,Ie=Math.max(0,1-Qe/(pe*pe)),Xe=1+Qe*(ce?16:ge?2.7:6),dt=ge?Math.min(1,ct*ct/(Qe+.003)):1;p[(ke+a*Te+h*Fe)*4+3]+=81*Re*qe*Ie*Ie*dt*dt/Xe}}}}}let E=new Ai(new Uint8Array(p.buffer),a,c,l);return E.minFilter=E.magFilter=Ut,E.unpackAlignment=1,E.needsUpdate=!0,{texture:E,scale:new z(1/(d*a),1/(d*c),1/(d*l))}}function Lx(s,e,t,n,i,r){let o=Math.min(12,176/(Math.max(s,e)+1)),a=Math.ceil((s+1)*o),c=Math.ceil((e+1)*o),l=Math.ceil(5.7*o),h=a*l,u=new Uint8Array(h*c),d=new Uint8Array(u.length),p=new z(o/a,o/l,o/c),_=new Nt,m=new Nt(new z(-.5,-.5,-.5),new z(.5,.5,.5)),g=x=>Math.round((x+.5)*o);for(let{shape:x,mat:M,matrices:b}of t.values()){if(x==="leaf"||M.transparent||M.isMeshBasicMaterial)continue;let A=M.userData?.customFabric?x.startsWith("quilt")?48:94:x==="cushion"||x==="pot"||x==="drape"||x==="orb"?128:x==="proxy"?182:255;for(let O of b){_.copy(m).applyMatrix4(O);let{min:v,max:T}=_;if((T.x-v.x)*(T.z-v.z)*(T.y-v.y)<.0012)continue;let E=Math.max(0,g(v.x)),F=Math.min(a,g(T.x)),R=Math.max(0,g(v.y)),I=Math.min(l,g(T.y)),H=Math.max(0,g(v.z)),G=Math.min(c,g(T.z));if(!(E>=F))for(let ee=H;ee<G;ee++)for(let W=R;W<I;W++){let ce=W*a+ee*h;u.fill(A,ce+E,ce+F)}}}function f(x,M,b){let A=x.length-2*b;for(let O=b*2;O<A;O++)M[O]=x[O-2*b]+4*x[O-b]+6*x[O]+4*x[O+b]+x[O+2*b]+8>>4}f(u,d,1),f(d,u,a),f(u,d,h);let y=d;if(n.length){y=new Uint8ClampedArray(u.length*4),y.fill(128);for(let x=0;x<u.length;x++)y[x*4]=d[x];for(let{x,y:M,z:b,k:A,range:O}of n){let v=Math.min(3.8,O),T=Math.max(0,g(x-v)),E=Math.min(a,g(x+v)),F=Math.max(0,g(b-v)),R=Math.min(c,g(b+v)),I=64*.6*A/Math.PI;for(let H=F;H<R;H++){let G=b+.5-(H+.5)/o;for(let ee=0;ee<l;ee++){let W=M+.5-(ee+.5)/o,ce=W*W+G*G+.11;if(ce>=v*v)continue;let ge=(H*h+ee*a+T)*4;for(let pe=T;pe<E;pe++,ge+=4){let Re=x+.5-(pe+.5)/o,Le=Re*Re+ce;if(Le>=v*v)continue;let Ge=1-Le*Le/v**4,Ne=I*Ge*Ge/(Le*Math.sqrt(Le));y[ge+1]+=Re*Ne,y[ge+2]+=W*Ne,y[ge+3]+=G*Ne}}}}}let S=new Ai(new Uint8Array(y.buffer),a,l,c);return S.format=n.length?sn:Pi,S.minFilter=S.magFilter=Ut,S.unpackAlignment=1,S.needsUpdate=!0,{texture:S,scale:p,light:i&&Sf(a,l,c,o,d,t,r)}}function Ux(s,e,t,n,i=!1){let{fabric:r,panel:o,pitch:a,micro:c}=s.userData,l=s.userData.sheen??(n&&s.shininess>35?.2:0);s.onBeforeCompile=h=>{h.uniforms.contactMap={value:e.texture},h.uniforms.volumeScale={value:e.scale},h.uniforms.mirror={value:t},h.uniforms.planOrigin={value:e.origin},e.light&&(h.uniforms.apertureMap={value:e.light.texture},h.uniforms.apertureScale={value:e.light.scale}),c&&(h.uniforms.microMap={value:c}),h.uniforms.surface={value:new nt(r||0,o||0,a||1,l||0)};let u=`
      varying vec3 localPoint;
      varying vec3 objectScale;
      varying vec3 surfacePoint;
      uniform vec4 surface;
      uniform vec3 planOrigin;
      uniform vec3 mirror;
    `;h.vertexShader=u+h.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vec4 localVertex=vec4(position,1.);
      #ifdef USE_INSTANCING
        localVertex = instanceMatrix*localVertex;
        objectScale=vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz));
      #else
        objectScale=vec3(1.);
      #endif
      localPoint = (modelMatrix*localVertex).xyz*mirror+planOrigin;
      surfacePoint = position;
    `),h.fragmentShader=u+`
      uniform highp sampler3D contactMap;
      uniform vec3 volumeScale;
      ${n?"uniform highp sampler3D apertureMap; uniform vec3 apertureScale;":""}
      ${c?"uniform sampler2D microMap;":""}
    `+h.fragmentShader.replace("#include <map_fragment>",i?s.userData.slate?`#include <map_fragment>
              float value=dot(diffuseColor.rgb,vec3(.3,.58,.12));
              diffuseColor.rgb=mix(vec3(.103,.139,.175),vec3(.93,.87,.74),smoothstep(.015,.46,value));
              diffuseColor.rgb+=value*.084;`:"#include <map_fragment>":`
      #ifdef USE_MAP
        // Keep grain and weave at a stable scale on both a bedside table and a floor.
        vec3 ax = abs(normalize(vNormal) * mat3(viewMatrix));
        vec2 uvM = ax.y > max(ax.z,ax.x) ? localPoint.xz :
          (ax.z > ax.x ? localPoint.xy : localPoint.zy);
        vec3 base = texture2D(map,uvM / surface.z).rgb;
        if(objectScale.x>10. && abs(localPoint.y)<.0001 && ax.y>.9) {
          // Thin grout stays visible at oblique angles without a mesh
          // narrower than a screen pixel flickering against the marble.
          vec2 slab=uvM-vec2(.5,0.);
          vec2 seam=abs(fract(slab/1.18+.5)-.5)*1.18;
          vec2 pixel=max(fwidth(slab),vec2(.0001));
          vec2 line=1.-smoothstep(vec2(.0006),.0020+.53*pixel,seam);
          line*=min(vec2(1.),.003/pixel);
          base*=1.-.38*max(line.x,line.y);
        }
        // Fine-grained limewash modulates the wall colour just slightly.
        diffuseColor.rgb *= surface.x<-.5 ? clamp(.87+base*.43,.87,1.14) : base;
        if(surface.x > .5) {
          if(objectScale.y < .028 && min(objectScale.x,objectScale.z)>1.) {
            // Woven edge and double border on low-pile rugs.
            vec2 edge = (.5-abs(surfacePoint.xz))*objectScale.xz;
            float m = min(edge.x,edge.y);
            float band = smoothstep(.03,.035,m)*(1.-smoothstep(.073,.079,m));
            band+=smoothstep(.09,.094,m)*(1.-smoothstep(.10,.105,m));
            diffuseColor.rgb*=mix(vec3(.82,.79,.72),vec3(.31,.29,.24),band);
          }
        }
      #endif
    `).replace("#include <normal_fragment_maps>",`
          #include <normal_fragment_maps>
          ${c?`
          vec2 grain=texture2D(microMap,uvM/surface.z).rg*2.-1.;
          vec3 tangents=ax.y>max(ax.z,ax.x)?vec3(grain.x,0.,grain.y):
            (ax.z>ax.x?vec3(grain,0.):vec3(0.,grain.y,grain.x));
          float bump=surface.x>.5?.36:1.25;
          normal=normalize(normal+bump*mat3(viewMatrix)*(mirror*tangents));
          `:""}
          ${n&&!i&&!r?`
          // Millimetre eased edges on axial cabinet panels. Catch highlights
          // at the join of two doors instead of a mathematically sharp edge.
          vec3 planar=step(vec3(.499995),abs(surfacePoint));
          vec3 axisN=normal*mat3(viewMatrix)*mirror;
          if(dot(planar*sign(surfacePoint),axisN)>.96) {
            vec3 edges=(.5-abs(surfacePoint))*objectScale;
            vec3 bevel=(1.-planar)*sign(surfacePoint)*(1.-smoothstep(vec3(0.),vec3(.006),edges));
            normal=normalize(normal+mat3(viewMatrix)*(bevel*mirror)*.9);
          }
          `:""}
        `).replace("#include <opaque_fragment>",`
      vec3 localNormal = normalize(normal * mat3(viewMatrix)) * mirror;
      vec3 probe = localPoint + localNormal * .108;
      vec4 roomLight=texture(contactMap,(probe+.5)*volumeScale);
      float blocked=roomLight.r;
      float contact=1.-.69*smoothstep(.135,.625,blocked);
      if(surface.x>.5)contact=mix(contact,1.,.34);
      outgoingLight *= contact;
      // Soft, grazing highlights from the tall windows. The two vertical
      // bands use the reflected view vector and move as the camera turns.
      vec3 eye=normalize(vViewPosition);
      vec3 refl = reflect(-eye,normal) * mat3(viewMatrix) * mirror;
      float grazing = 1.-clamp(dot(eye,normal),0.,1.);
      float strip = smoothstep(.22,.85,max(-refl.x,-refl.z))*(1.-smoothstep(.02,.57,abs(refl.y-.15)));
      outgoingLight += vec3(1.,.9,.78) * surface.w * (strip+.09) * (.15+grazing*grazing) * contact;
      if(surface.x>.5)outgoingLight+=diffuseColor.rgb*.24*grazing*grazing*contact;
      if(surface.y>.5)diffuseColor.a+=grazing*grazing*.27;
      ${n?`
      // Read local direct and bounced light. The aperture channels come
      // from separate sweeps through the furnished scene on each axis.
      vec4 field=texture(apertureMap,(localPoint+localNormal*.235+.5)*apertureScale);
      vec3 daylight=vec3(.813,.941,1.085);
      float clearSky=field.r+field.g;
      vec2 toward=vec2(-localNormal.x,-localNormal.z)+localNormal.yy*.23;
      float energy=dot(field.rg,clamp(.39+.61*toward,0.,1.));
      float broad=1.-.51*smoothstep(.09,.62,field.b);
      float low=smoothstep(.0,.62,localPoint.y);
      float roomAO=mix(.78,1.,low)*broad;
      if(localNormal.y>.78) roomAO=broad;
      vec3 ambient=vec3(.051,.047,.042)+daylight*(energy*1.68+clearSky*.32);
      ambient+=field.a*vec3(2.27,1.59,1.02);
      vec3 incident=(roomLight.gba*255.-128.)/64.;
      ambient+=vec3(1.,.835,.655)*max(0.,dot(localNormal,incident));
      outgoingLight=(outgoingLight+diffuseColor.rgb*ambient*contact)*roomAO;
      // Project the reflected ray onto the glazing planes. Soft pane edges,
      // narrow dividers and Fresnel give polished stone a moving sheen.
      if (surface.w>.065){
        bool byDeck=localPoint.z>4.;
        float run=(byDeck?localPoint.x-1.5:localPoint.z)/max(.001,byDeck?-refl.x:-refl.z);
        vec3 at=localPoint+refl*run;
        float span=byDeck?at.z:at.x;
        float start=localPoint.x<6.?0.:6.+4.5*floor((localPoint.x-6.)/4.5);
        float end=start+(start<.5?6.:4.5);
        float pane=byDeck?smoothstep(4.02,4.62,span)*(1.-smoothstep(9.3,9.92,span)):
          smoothstep(start,start+.36,span)*(1.-smoothstep(end-.36,end,span))*smoothstep(.4,.75,at.y);
        float edge=abs(fract((span-(byDeck?4.:0.))/1.5)-.5);
        float view=pane*(1.-smoothstep(2.47,3.1,at.y))*smoothstep(.0,.39,at.y)*step(.0,run)*(1.-smoothstep(8.,14.,run));
        view*=mix(1.,.58,smoothstep(.40,.5,edge));
        // Reflect the window as a broad daylight source. Grazing incidence
        // picks up more sky and lowers the visible diffuse contribution.
        float f2=grazing*grazing;
        float fresnel=.036+.82*f2*f2*grazing;
        float gloss=min(1.,surface.w*2.65);
        vec3 skyRadiance=mix(vec3(.48,.54,.63),vec3(1.71,2.08,2.44),smoothstep(.4,2.75,at.y));
        outgoingLight=mix(outgoingLight,skyRadiance*contact,fresnel*gloss*view);
        if(surface.y>.5){
          // Dielectric panels pick up the warm ceiling and the darker
          // floor on opposite sides of the reflected horizon.
          vec3 reflected=mix(vec3(.12,.093,.064),vec3(.56,.475,.385),smoothstep(-.22,.5,refl.y));
          float glint=pow(max(.0,dot(refl,normalize(vec3(-.74,.29,-.53)))),90.);
          outgoingLight=reflected+vec3(4.2,3.25,2.15)*glint;
          diffuseColor.a=.048+.82*fresnel;
        }
        // Small warm highlights from the grid of recessed luminaires.
        if (refl.y>.16) {
          vec2 ceiling=localPoint.xz+refl.xz*((3.10-localPoint.y)/refl.y);
          vec2 delta=mod(ceiling-vec2(1.85,1.4)+vec2(1.075,1.375),vec2(2.15,2.75))-vec2(1.075,1.375);
          float spread=1./(1.+dot(delta,delta)*29.);
          outgoingLight+=vec3(1.44,1.11,.74)*surface.w*spread*spread*contact*refl.y;
        }
      }
      // Keep linear radiance intact until the display or export transform.
      `:""}
      #include <opaque_fragment>
    `)},s.customProgramCacheKey=()=>(n?"world-interior":"base-interior")+(i?"-uv":"")+(s.userData.slate?"-slate":"")+(c?"-grain":"")+(r?"-soft":"")}function $s(s,e,t,n,i){let r=new qt;s.add(r);let{u:o,media:a}=n,c=o&&n.estate,l=c&&o.style,h=n.study,u=o?.sides[0]==="east"?-1:1,d=o?.sides[1]==="south"?-1:1;r.scale.set(u,1,d),r.position.set(u<0?e:0,0,d<0?t:0);let p=(N,V)=>[u<0?e-N:N,d<0?t-V:V],_={},m=[],g=new Map,f=new Map,y=new Map,S=new St,x={box:new En,round:new Js(1,1,1,c?2:3,.18),cushion:new En(1,1,1,20,20,2),orb:new Rn(.5,32,18),cyl:new qn(.5,.5,1,c?24:32),pot:new qn(.5,.36,1,32),leaf:new Rn(.5,8,7)};if(c){let N=x.drape=new En(1,1,1,1,6,66),V=N.attributes.position;for(let U=0;U<V.count;U++){let[Y,q,te]=[V.getX(U),V.getY(U),V.getZ(U)],oe=.5-q,ie=11*Math.PI*te+.24*Math.sin(21*te+oe*2),me=.33*Math.cos(ie)+.075*Math.cos(2*ie+.7);V.setXYZ(U,Y*.08+me*(.85+oe*.26),q+.004*oe*oe*Math.sin(ie),te*(.86+oe*.14))}N.computeVertexNormals()}let M=x.cushion.attributes.position;for(let N=0;N<M.count;N++){let V=M.getX(N),U=M.getY(N),Y=M.getZ(N),q=1-4*V*V,te=1-4*U*U,oe=.07*(1-q*te)*(Math.sin(36*V+8*U)*q+Math.sin(30*U+5*V)*te),ie=.11+.89*Math.pow(q*te,.49);M.setXYZ(N,V*(1-.095*te),U*(1-.103*q),Y*ie*(1+oe))}x.cushion.computeVertexNormals();let b=x.leaf.attributes.position;for(let N=0;N<b.count;N++){let V=b.getX(N),U=b.getY(N),Y=b.getZ(N);b.setXYZ(N,V*(.98-.45*U),U,Y+1.3*Math.abs(V)+2.7*U*U-.4)}x.leaf.computeVertexNormals();function A(N,V=a[N]?.file){var U;if(!f.has(N)){let Y=N==="weave"||N==="grain",q=n.ultra?4096:1536,te=c&&(N==="stone"||N==="marble");te&&(V="media/light/"+(N==="stone"?"calacatta":"noir")+"-"+q+".webp"),(Y||c&&N==="linen")&&(V="media/light/"+N+".webp");let oe=(U=s.userData).mapsPending||(U.mapsPending=[]),ie;oe.push(new Promise(Ae=>{ie=Ae}));let me=()=>{ie(),i()},Ee=new di().load(V,me,void 0,me);Ee.colorSpace=Y?vn:Mt,Ee.anisotropy=Y?2:n.ultra?8:4,["oak","linen","marble","stone"].includes(N)&&(Ee.wrapS=Ee.wrapT=Ei),["plaster","veneer","planks"].includes(N)&&(Ee.wrapS=Ee.wrapT=tn),(Y||te||c&&N==="linen")&&(Ee.wrapS=Ee.wrapT=tn),f.set(N,Ee)}return f.get(N)}let O=a.veneer?"veneer":"oak",v={wood:[a.veneer?"#e2c5b1":"#f6eee4",O,1.84,.09],darkwood:["#896248",O,1.84,.09],floorboards:["#f5ece5",a.planks?"planks":"oak",2.75,.15],stone:["#f7f6f5","stone",2.35,.16],marble:["#f9f3ee","marble",1.45,.25],cloth:["#fffaf5","linen",.68],sage:["#91a992","linen",.68],rust:["#cd7148","linen",.68],brass:["#b38b57",null,1,.68],white:["#f1eeeb",a.plaster?"plaster":null,2.3],trim:["#2e2928",null,1,.12],glass:["#95bdca",null,1,.68]};if(c){let N={one:["#c5a28d","#724b3c","#fbf6ed","#607676","#c18b4e","#c9a35e","#fff8ed","#efe8e0"],view:["#fff1de","#9e846f","#f7fcff","#668ca6","#465474","#bca47d","#f1f6fa","#e2eef7"],crest:["#d0bfa7","#584841","#fff6e4","#548972","#c97054","#bf8354","#f6efe0","#f3e9da"],sand:["#fae6cd","#805846","#fff6e6","#968775","#c5714b","#c69f6c","#fff8ed","#f7ede0"],jade:["#ba9b86","#694c3c","#fff5e9","#528674","#cd9c5d","#bc9563","#f4f6ef","#f4f4ee"],umber:["#a08377","#513a31","#f2e4d9","#b59879","#b25d3d","#c38f67","#f8efe6","#e6dcd3"]},V=h?.palette||N[l]||N[c.tower]||N.one;["wood","darkwood","cloth","sage","rust","brass","white","stone"].forEach((U,Y)=>{v[U][0]=V[Y]}),v.stone[3]=.26,v.marble[3]=.4,v.marble[2]=2.05,v.stone[2]=2.92,v.velvet=[h?.velvet||{sand:"#fff7e8",jade:"#316456",umber:"#bd7855"}[l]||"#f4ede1","linen",.48]}v.veneer=v.wood;function T(N){if(N.isMaterial)return N;if(!g.has(N)){if(N==="opal"){let oe=new Rt({vertexShader:`
            varying vec3 n;
            varying vec3 eye;
            varying vec3 unit;
            void main(){
              vec4 p=modelViewMatrix*instanceMatrix*vec4(position,1.);
              unit=position;
              n=normalMatrix*mat3(instanceMatrix)*normal;
              eye=-p.xyz;
              gl_Position=projectionMatrix*p;
            }`,fragmentShader:`
            uniform float lampRadiance;
            varying vec3 n;
            varying vec3 eye;
            varying vec3 unit;
            void main(){
              float v=max(0.,dot(normalize(n),normalize(eye)));
              vec3 diffuse=mix(vec3(.18,.105,.055),vec3(1.76,1.24,.86),pow(v,1.6));
              float diffuser=.56+.44*(1.-4.*unit.y*unit.y);
              float ribs=sin(atan(unit.x,unit.z)*58.);
              gl_FragColor=vec4(diffuse*(.84+.16*ribs)*mix(1.,lampRadiance*diffuser,step(1.01,lampRadiance)),1.);
              #include <colorspace_fragment>
            }`,uniforms:{lampRadiance:{value:c?2.78:1}}});return oe.name="opal",g.set(N,oe),oe}let[V,U,Y,q]=v[N]||[N],te=N==="light"?new Vt({color:16773063}):N==="glass"?new bt({color:V,transparent:!0,opacity:.09,depthWrite:!1,shininess:95}):new bt({color:V,map:U?A(U):null,shininess:N==="brass"?85:U==="marble"?68:U==="stone"?38:12,specular:N==="brass"?12162654:U==="linen"?526086:2432794});N==="light"&&c&&te.color.setRGB(6.1,4.73,2.99),te.userData={fabric:U==="linen"?1:U==="plaster"?-1:0,panel:N==="glass"?1:0,pitch:Y,sheen:q},te.name=N,c&&(U==="linen"||U==="veneer")&&(te.userData.micro=A(U==="linen"?"weave":"grain")),g.set(N,te)}return g.get(N)}function E(N,V,U,Y,q,te,oe,ie,me=0,Ee=0,Ae=0){if(te<=0||oe<=0||ie<=0)return;let K=T(V),fe=N+K.uuid;y.has(fe)||y.set(fe,{shape:N,mat:K,matrices:[]}),S.position.set(U,Y,q),S.rotation.set(Ae,me,Ee,"YXZ"),S.scale.set(te,oe,ie),S.updateMatrix(),y.get(fe).matrices.push(S.matrix.clone())}let F=(...N)=>E("box",...N),R=(...N)=>E("round",...N),I=(...N)=>E("cyl",...N),H=(...N)=>E("orb",...N);function G(N,V){x[N]=V}let ee={isMaterial:!0,uuid:"occlusion-only"};function W(N,V,U,Y,q,te,oe=0){E("proxy",ee,N,V,U,Y,q,te,oe)}function ce(N,V,U,Y,q=.21){let[te,oe]=p(N,V);m.push([te-U/2-q,oe-Y/2-q,te+U/2+q,oe+Y/2+q])}function ge(N,V,U,Y,q,te=-.14){let[oe,ie]=p(V,U),[me,Ee]=p(Y,q);_[N]={x:oe,z:ie,yaw:Math.atan2(oe-me,ie-Ee),pitch:te}}let pe=document.createElement("canvas");pe.width=pe.height=128;let Re=pe.getContext("2d"),Le=Re.createRadialGradient(64,64,0,64,64,64);Le.addColorStop(0,"rgba(27,18,11,.84)"),Le.addColorStop(.58,"rgba(30,22,15,.43)"),Le.addColorStop(1,"rgba(20,10,4,0)"),Re.fillStyle=Le,Re.fillRect(0,0,128,128);let Ge=new Vt({map:new qi(pe),color:c?0:16777215,opacity:c?.72:1,transparent:!0,depthWrite:!1});function Ne(N,V,U,Y,q=.018){F(Ge,N,q,V,U,.002,Y)}function ae(N,V,U,Y,q=2.9,te="white"){F(te,N,q/2,V,U,q,Y),ce(N,V,U,Y),F("wood",N,.062,V,U+.022,.124,Y+.022),Ne(N,V,Math.max(.65,U*1.5),Math.max(.65,Y*1.5))}function ue(N,V,U,Y,q,te=-10){let oe=te<0?[[0,U]]:[[0,te-1.1],[te+1.1,U]];for(let[ie,me]of oe){let Ee=(ie+me)/2;F("glass",N+(Y?Ee:0),q*.5,V+(Y?0:Ee),Y?me-ie:.01,q-.12,Y?.01:me-ie)}for(let ie=0;ie<=Math.round(U/1.5);ie++){let me=ie*U/Math.round(U/1.5);Math.abs(me-te)<.75||F("trim",N+(Y?me:0),q/2,V+(Y?0:me),.058,q,.058)}for(let ie of[.04,q-.08,q-.4])F("trim",N+(Y?U/2:0),ie,V+(Y?0:U/2),Y?U:.065,.065,Y?.065:U)}function ve(N,V=0,U=.83){if(c){Fe();return}let Y=Object.fromEntries(N.map((te,oe)=>["face"+oe,{value:A(te)}]));Y.rise={value:V},Y.vertical={value:U};let q=new ut(new Rn(58,56,28),new Rt({side:Xt,depthWrite:!1,uniforms:Y,vertexShader:`varying vec3 local;
       void main(){
         local=position;
         gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
       }`,fragmentShader:`varying vec3 local;
       uniform sampler2D face0,face1,face2,face3;
       uniform float rise,vertical;
       vec4 sampleFace(float i,vec2 uv){
         if(i<.5)return texture2D(face0,uv);
         if(i<1.5)return texture2D(face1,uv);
         if(i<2.5)return texture2D(face2,uv);
         return texture2D(face3,uv);
       }
       void main(){
         float angle=mod(atan(local.x,-local.z)*.63661977+4.,4.);
         float f=fract(angle);
         float y=local.y/max(length(local.xz),.1)*vertical+rise+.5;
         vec4 a=sampleFace(floor(angle),vec2(.5+f*.77,y));
         vec4 b=sampleFace(mod(floor(angle)+1.,4.),vec2(.5+(f-1.)*.77,y));
         gl_FragColor=mix(a,b,smoothstep(.36,.64,f));
         // Fade the horizon images to sky and shadow near the poles.
         gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(.24,.37,.55),smoothstep(.91,1.44,y));
         gl_FragColor.rgb=mix(vec3(.035,.04,.03),gl_FragColor.rgb,smoothstep(-.27,.08,y));
         #include <colorspace_fragment>
       }`}));q.position.set(e/2,1.6,t/2),q.renderOrder=1,r.add(q)}function Fe(){let{tower:N,level:V,count:U}=c,Y=Math.min(1,Math.max(0,(V-1)/Math.max(1,U-1))),q=o.sides[0]==="west",te={one:-.035,view:.032,crest:-.065}[N]||0,oe=new ut(new Rn(94,42,26),new Rt({side:Xt,depthWrite:!1,uniforms:{shore:{value:A("shore","estate/images/sea-wide.webp")},urban:{value:A("cityWide","estate/images/mumbai-wide.webp")},altitude:{value:Y},shift:{value:te},coast:{value:q},midpoint:{value:new z(e*.5,1.6,t*.5)}},vertexShader:`
          varying vec3 dir, eye;
          uniform vec3 midpoint;
          void main(){
            eye=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz+midpoint;
            dir=position;
            gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
          }`,fragmentShader:`
          varying vec3 dir, eye;
          uniform sampler2D shore, urban;
          uniform float altitude,shift;
          uniform bool coast;
          // Compress only at the edge of a photograph. Looking up or down
          // still changes the view after the edge would otherwise clamp.
          float bounds(float y){
            if(y<.23)return .23/(1.+(.23-y)*4.35);
            if(y>.77)return 1.-.23/(1.+(y-.77)*4.35);
            return y;
          }
          void main(){
            vec3 unit=normalize(dir);
            float h=asin(unit.y);
            // Resolve which opening a ray exits before sampling. A single
            // view can show the balcony and a bedroom doorway at once.
            float run=(eye.x-1.5)/max(.001,-unit.x);
            bool terrace=eye.z>4. && (eye.x<=1.5 || (unit.x<0. && eye.z+unit.z*run>=4.));
            float a=terrace ? atan(-unit.z,-unit.x) : atan(unit.x,-unit.z);
            // Uniform horizontal scale across the entire balcony keeps
            // buildings near the edges distinct as the camera pans.
            bool sea=terrace==coast;
            float u=.50+shift*.43+a*(sea?.275:.298);
            float v=sea ? .580+h*.590+altitude*.152 : .475+h*.730+altitude*.141;
            vec2 uv=vec2(clamp(u,.001,.999),bounds(v));
            vec3 color=sea ? texture2D(shore,uv).rgb : texture2D(urban,uv).rgb*vec3(1.08,.98,.92);
            color=mix(color,vec3(.25,.38,.56),smoothstep(.91,1.48,v));
            color=mix(color,vec3(.044,.058,.066),smoothstep(.0,.59,-v));
            // Calibrate these LDR backplates to the daylight exposure of
            // the room. This models exterior radiance, not measured HDR.
            float exteriorY=dot(color,vec3(.2126,.7152,.0722));
            if(!sea)color=mix(vec3(exteriorY),color,.79);
            else color*=vec3(1.31,1.39,1.54);
            color*=mix(1.60,sea?2.85:2.68,smoothstep(.055,.59,exteriorY));
            color+=vec3(.052,.065,.084)*smoothstep(.03,.46,v);
            gl_FragColor=vec4(color,1.);
            #include <colorspace_fragment>
          }`}));oe.position.set(e*.5,1.6,t*.5),oe.renderOrder=1,r.add(oe)}let Ce=34,Te=()=>(Ce=Ce*16807%2147483647)/2147483647;function ct(N,V,U=1,Y=0){E("pot","stone",N,Y+U*.24,V,.45*U,.48*U,.45*U),I("trim",N,Y+.022*U,V,.34*U,.041*U,.34*U),I("brass",N,Y+.465*U,V,.452*U,.01*U,.452*U),I("#45301d",N,Y+.48*U,V,.43*U,.02,.43*U),Ne(N,V,U*.82,U*.82,Y+.013);for(let q=0;q<19;q++){let te=q*2.399,oe=(.08+.25*Te())*U,ie=(.33+Te()*.49)*U,me=Math.cos(te)*oe,Ee=Math.sin(te)*oe,Ae=Math.atan2(oe,ie);I("#465234",N+me*.52,Y+.47*U+ie*.52,V+Ee*.52,.008*U,Math.hypot(ie,oe)*1.04,.008*U,-te,-Ae),E("leaf",["#45612e","#667d3e","#364c25","#808f53"][q%4],N+me,Y+.47*U+ie,V+Ee,(.06+.08*Te())*U,(.27+.23*Te())*U,.018*U,-te,-Ae-.56*Te(),Te()*.35)}}function k(N,V,U=2.9,Y=2.15,q=.28){I("brass",N,U-.018,V,.118,.036,.118),I("trim",N,(U+Y)/2,V,.012,U-Y,.012);let te=l==="umber"?.6:l==="jade"?.275:.41,oe=Y-.08+q*te;I("brass",N,oe+.043,V,.048,.108,.048),I("brass",N,oe-.002,V,q*.35,.018,q*.35),H("opal",N,Y-.08,V,q,q*2*te,q),l==="jade"&&I("brass",N,Y-.07,V,q*1.1,.016,q*1.1),l==="umber"&&I("brass",N,oe-q*.12,V,q*.64,q*.32,q*.64),I("brass",N,Y-.08-q*te,V,q*.15,.009,q*.15)}function st(N,V,U,Y=.42){Ne(N,V,U*1.9,U*1.9),I("darkwood",N,Y/2,V,U*.54,Y,U*.54);for(let q=0;q<40;q++){let te=q*Math.PI/20;I("wood",N+Math.cos(te)*U*.271,Y*.51,V+Math.sin(te)*U*.271,.029,Y*.88,.029)}I("brass",N,.043,V,U*.57,.034,U*.57),I("marble",N,Y,V,U,.07,U),I("brass",N,Y-.035,V,U*.992,.018,U*.992),ce(N,V,U*.77,U*.77,.13),c?Ne(N-U*.27,V+.02,.235,.235,Y+.037):(F("#ede1c7",N,Y+.057,V,U*.32,.04,U*.26,.26),F("trim",N,Y+.08,V,U*.325,.006,U*.265,.26),F("#b59266",N,Y+.098,V,U*.23,.03,U*.22,.1),F("trim",N,Y+.115,V,U*.237,.005,U*.224,.1),F("brass",N,Y+.118,V,U*.13,.002,U*.018,.1)),I("brass",N-U*.27,Y+.046,V+.02,U*.17,.012,U*.17),I("stone",N-U*.27,Y+.108,V+.02,U*.127,.115,U*.127),I("darkwood",N-U*.27,Y+.167,V+.02,U*.1,.004,U*.1)}function qe(N,V,U=2.6,Y=1){let q=c?"velvet":"cloth";ce(N,V,U,.94,.13),Ne(N,V,U*1.55,1.8),F("darkwood",N,.13,V,U-.12,.24,.82),c&&F("brass",N,.143,V,U-.1,.019,.84),R(q,N,.32,V,U,.32,.94),R(q,N,.63,V+Y*.39,U,.7,.23);for(let te of[-1,1])R(q,N+te*(U/2-.1),.49,V,.21,.55,.97),R(q,N+te*(U-.42)/4,.5,V-Y*.07,(U-.44)/2,.19,.75),R(q,N+te*(U-.42)/4,.78,V+Y*.21,(U-.46)/2,.54,.26,0,0,.14*Y),E("cushion",te===1?"sage":"rust",N+te*(U/2-.49),.78,V,.48,.465,.255,-.29*te*Y,.23*te,-.2*Y),(te===1||U>2.5)&&E("cushion",c?"cloth":te===1?"rust":"sage",N+te*(U/2-.705),.705,V-Y*.203,.475,.312,.23,-te*.31*Y,te*.05,-.23*Y)}function ke(N,V,U,Y,q,te="west",oe=0){F("brass",N,V,U,Y+.07,q+.07,.052,oe),F("white",N+Math.sin(oe)*.04,V,U+Math.cos(oe)*.04,Y,q,.036,oe),F(c?new bt({map:A(te),color:16775922,specular:1644564,shininess:18,name:"print"}):new Vt({map:A(te)}),N+Math.sin(oe)*.065,V,U+Math.cos(oe)*.065,Y*.91,q*.88,.008,oe)}function Ue(N,V,U){for(let Y=1.85;Y<N;Y+=2.15)for(let q=1.4;q<V;q+=2.75)I("trim",Y,U-.01,q,.13,.025,.13),I("light",Y,U-.024,q,.095,.01,.095)}let Qe=[];function Ie(N,V,U,Y=6,q=6,te=!1){if(c&&te){Qe.push({x:N,y:V,z:U,k:Y,range:q});return}let oe=new $i(c?16769212:16767917,Y*(c?.41:.73),q,c?2:1.7);oe.position.set(N,V,U),r.add(oe)}let Xe,dt=new z(u,1,d),pt=new WeakSet;function B(N,V=!1){!N?.isMeshPhongMaterial||pt.has(N)||(Ux(N,Xe,dt,c,V),pt.add(N))}function w(N){!Xe||!c||N.traverse(V=>{if(V.isMesh)if(Array.isArray(V.material))for(let U of V.material)B(U,!0);else B(V.material,!0)})}function $(){let N=c?.tower==="view"?-8.1:c?.tower==="crest"?-3:-5,V=new z(-13,c?6.4:6,N);Xe=Lx(e,t,y,Qe,c,V),Xe.origin=r.position;for(let Ae of g.values())B(Ae);w(r),g.values().next().value?.addEventListener("dispose",()=>{Xe.texture.dispose(),Xe.light?.texture.dispose(),f.get("weave")?.dispose(),f.get("grain")?.dispose()});for(let{shape:Ae,mat:K,matrices:fe}of y.values()){if(Ae==="proxy")continue;c&&B(K,K.name==="print");let L=new li(x[Ae],K,fe.length);fe.forEach((Q,de)=>L.setMatrixAt(de,Q)),L.castShadow=!K.transparent&&!K.isMeshBasicMaterial,L.receiveShadow=!K.isMeshBasicMaterial,r.add(L)}let U=new Lr(15201023,16312022,c?.48:1.73);s.add(U);let Y=new ji(c?.tower==="view"?16774111:16770497,c?9.25:3.15);Y.target.position.set(e/2,c?1.56:0,t/2),Y.position.copy(Y.target.position).add(V.clone().multiply(dt)),Y.castShadow=!0;let q=Math.hypot(V.x,V.z),te=(e*Math.abs(V.z)+t*Math.abs(V.x))/q,ie=((e*Math.abs(V.x)+t*Math.abs(V.z))/q*V.y+3.32*q)/V.length(),me=c?te*.52:Math.max(e,t)*.82,Ee=c?ie*.52:me;return Object.assign(Y.shadow.camera,{left:-me,right:me,bottom:-Ee,top:Ee,near:.1,far:42}),Y.shadow.mapSize.setScalar(c&&n.ultra?3072:innerWidth<650?1024:2048),c&&(Y.shadow.radius=n.ultra?3.15:1.9),Y.shadow.bias=c?-75e-6:-18e-5,Y.shadow.normalBias=c?n.ultra?.005:.011:n.ultra?.009:.018,s.add(Y,Y.target),{width:e,depth:t,stops:_,blocks:m}}return{root:r,registerShape:G,texture:A,material:T,occlude:W,adaptModel:w,box:F,round:R,mesh:E,cyl:I,orb:H,light:Ie,downlights:Ue,finish:$,point:p,shade:Ne,stop:ge,block:ce,wall:ae,windowWall:ue,plant:ct,table:st,sofa:qe,environment:ve,art:ke,fixture:k}}var yn=class s extends ut{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Lt;let n=this,i=t.color!==void 0?new He(t.color):new He(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,c=t.shader||s.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,h=new hn,u=new z,d=new z,p=new z,_=new Ke,m=new z(0,0,-1),g=new nt,f=new z,y=new z,S=new nt,x=new Ke,M=this.camera,b=new Zt(r,o,{samples:l,type:Hn}),A=new Rt({name:c.name!==void 0?c.name:"unspecified",uniforms:qa.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});A.uniforms.tDiffuse.value=b.texture,A.uniforms.color.value=i,A.uniforms.textureMatrix.value=x,this.material=A,this.onBeforeRender=function(O,v,T){if(d.setFromMatrixPosition(n.matrixWorld),p.setFromMatrixPosition(T.matrixWorld),_.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(_),f.subVectors(d,p),f.dot(u)>0===!0&&this.forceUpdate===!1)return;f.reflect(u).negate(),f.add(d),_.extractRotation(T.matrixWorld),m.set(0,0,-1),m.applyMatrix4(_),m.add(p),y.subVectors(d,m),y.reflect(u).negate(),y.add(d),M.position.copy(f),M.up.set(0,1,0),M.up.applyMatrix4(_),M.up.reflect(u),M.lookAt(y),M.far=T.far,M.updateMatrixWorld(),M.projectionMatrix.copy(T.projectionMatrix),x.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),x.multiply(M.projectionMatrix),x.multiply(M.matrixWorldInverse),x.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,d),h.applyMatrix4(M.matrixWorldInverse),g.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let F=M.projectionMatrix;S.x=(Math.sign(g.x)+F.elements[8])/F.elements[0],S.y=(Math.sign(g.y)+F.elements[9])/F.elements[5],S.z=-1,S.w=(1+F.elements[10])/F.elements[14],g.multiplyScalar(2/g.dot(S)),F.elements[2]=g.x,F.elements[6]=g.y,F.elements[10]=g.z+1-a,F.elements[14]=g.w,n.visible=!1;let R=O.getRenderTarget(),I=O.xr.enabled,H=O.shadowMap.autoUpdate;O.xr.enabled=!1,O.shadowMap.autoUpdate=!1,O.setRenderTarget(b),O.state.buffers.depth.setMask(!0),O.autoClear===!1&&O.clear(),O.render(v,M),O.xr.enabled=I,O.shadowMap.autoUpdate=H,O.setRenderTarget(R);let G=T.viewport;G!==void 0&&O.state.viewport(G),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return b},this.dispose=function(){b.dispose(),n.material.dispose()}}};yn.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function wf(s,e,t,n){let{root:i,point:r,registerShape:o,mesh:a,box:c,cyl:l,texture:h}=e,u=new $t(1,1,168,24),d=u.attributes.position;for(let y=0;y<d.count;++y){let S=d.getX(y)+.5,x=.5-d.getY(y),M=(S*16+.18*Math.sin(15*S+x*1.7))*Math.PI+x*x*1.24,b=x**8*(.004*Math.cos(M)+.002*Math.sin(S*37)),A=.35*Math.cos(M)+.06*Math.cos(2*M+.5);d.setXYZ(y,(S-.5)*(.86+.14*x)+.013*Math.sin(x*5),.5-x+b,A)}u.computeVertexNormals(),o("voile",u);let p=new Rt({transparent:!0,depthWrite:!1,side:Ct,uniforms:{linen:{value:h("linen")}},vertexShader:`
      varying vec2 coord;
      varying float facing;
      varying float fullness;
      void main(){
        coord = uv;
        vec4 p = modelViewMatrix * instanceMatrix * vec4(position,1.);
        vec3 N = normalMatrix * mat3(instanceMatrix) * vec3(normal.x,normal.y,normal.z*38.);
        facing = abs(dot(normalize(N), normalize(-p.xyz)));
        fullness = position.z;
        gl_Position = projectionMatrix*p;
      }`,fragmentShader:`
      varying vec2 coord;
      varying float facing;
      varying float fullness;
      uniform sampler2D linen;
      void main() {
        float weave = texture2D(linen,coord*vec2(1.9,4.3)).g;
        float hem = 1.-smoothstep(.018,.021,min(coord.x,1.-coord.x));
        hem += 1.-smoothstep(.039,.041,min(coord.y,1.-coord.y));
        float alpha = 1.-exp(-(.24+.27*weave+.46*hem) / max(.22,facing));
        float exposure = (.88+fullness*.48+facing*.31)*(.94+.19*weave);
        gl_FragColor=vec4(vec3(1.18,1.12,1.024)*exposure, alpha);
        #include <colorspace_fragment>
      }`});p.forceSinglePass=!0,a("voile",p,1.61,(t-.1)*.5,4.817,1.184,t-.193,.114,Math.PI/2),a("voile",p,1.61,(t-.1)*.5,8.73,1.83,t-.193,.114,Math.PI/2);for(let[y,S]of[[5.4,-1],[7.4,1]]){c("trim",1.564,t/2,y+.044*S,.015,t,.02),c("brass",1.567,t/2,y-.028*S,.006,t,.008),c("trim",1.562,1.052,y,.026,.425,.046);for(let x of[.897,1.207])l("brass",1.599,x,y,.02,.085,.02,0,Math.PI/2);l("brass",1.642,1.052,y,.028,.365,.028),l("darkwood",1.642,1.052,y,.029,.233,.029)}for(let y of[4.29,9.71])c("trim",1.72,t-.16,y,.34,.024,.05);if(!n.reflections)return;let _=n.ultra?640:320,m=new yn(new $t(6,t),{multisample:0,textureWidth:_,textureHeight:_,shader:{name:"Balcony glazing",uniforms:{...yn.ReflectorShader.uniforms,opening:{value:new Pe(-1.6,.4)}},vertexShader:`
        uniform mat4 textureMatrix;
        varying vec4 reflected;
        varying vec3 incident;
        varying float along;
        void main(){
          reflected = textureMatrix*vec4(position,1.);
          incident = cameraPosition-(modelMatrix*vec4(position,1.)).xyz;
          along = position.x;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,fragmentShader:`
        varying vec4 reflected;
        varying vec3 incident;
        varying float along;
        uniform vec2 opening;
        uniform sampler2D tDiffuse;
        void main(){
          if (along>opening.x && along<opening.y)discard;
          vec2 p = reflected.xy/reflected.w;
          vec3 a = texture2D(tDiffuse,p).rgb;
          vec3 b = texture2D(tDiffuse,p+vec2(.0018,0.)).rgb;
          float angle = 1.-abs(normalize(incident).x);
          float amount = .076+.44*pow(angle,5.);
          gl_FragColor=vec4(mix(a,b,.24)*vec3(.92,.986,1.),amount);
          #include <colorspace_fragment>
        }`}}),[g,f]=r(1.512,7);m.position.set(g,t/2,f),m.rotation.y=Math.PI/2*i.scale.x,i.scale.x*i.scale.z>0&&m.material.uniforms.opening.value.set(-.4,1.6),m.material.depthWrite=!1,m.material.transparent=!0,m.layers.set(1),m.userData.glazing=!0,m.renderOrder=1,s.add(m)}function Ll(s,e){if(e===ol)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Ws||e===Wr){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Ws)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var tc=class extends Jn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new kl(t)}),this.register(function(t){return new Vl(t)}),this.register(function(t){return new Jl(t)}),this.register(function(t){return new $l(t)}),this.register(function(t){return new jl(t)}),this.register(function(t){return new Gl(t)}),this.register(function(t){return new Wl(t)}),this.register(function(t){return new Xl(t)}),this.register(function(t){return new ql(t)}),this.register(function(t){return new zl(t)}),this.register(function(t){return new Yl(t)}),this.register(function(t){return new Hl(t)}),this.register(function(t){return new Kl(t)}),this.register(function(t){return new Zl(t)}),this.register(function(t){return new Ol(t)}),this.register(function(t){return new Ql(t)}),this.register(function(t){return new eh(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=mi.extractUrlBase(e);o=mi.resolveURL(l,this.path)}else o=mi.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new zs(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Cf){try{o[it.KHR_BINARY_GLTF]=new th(e)}catch(u){i&&i(u);return}r=JSON.parse(o[it.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new ch(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case it.KHR_MATERIALS_UNLIT:o[u]=new Bl;break;case it.KHR_DRACO_MESH_COMPRESSION:o[u]=new nh(r,this.dracoLoader);break;case it.KHR_TEXTURE_TRANSFORM:o[u]=new ih;break;case it.KHR_MESH_QUANTIZATION:o[u]=new sh;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function Nx(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var it={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Ol=class{constructor(e){this.parser=e,this.name=it.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new He(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],zt);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new ji(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new $i(h),l.distance=u;break;case"spot":l=new Nr(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),ei(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},Bl=class{constructor(){this.name=it.KHR_MATERIALS_UNLIT}getMaterialType(){return Vt}extendParams(e,t,n){let i=[];e.color=new He(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],zt),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Mt))}return Promise.all(i)}},zl=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},kl=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Pe(a,a)}return Promise.all(r)}},Vl=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Hl=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Gl=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new He(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],zt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Mt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Wl=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Xl=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new He().setRGB(a[0],a[1],a[2],zt),Promise.all(r)}},ql=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Yl=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new He().setRGB(a[0],a[1],a[2],zt),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Mt)),Promise.all(r)}},Zl=class{constructor(e){this.parser=e,this.name=it.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Kl=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Jl=class{constructor(e){this.parser=e,this.name=it.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},$l=class{constructor(e){this.parser=e,this.name=it.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},jl=class{constructor(e){this.parser=e,this.name=it.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Ql=class{constructor(e){this.name=it.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(p){return p.buffer}):o.ready.then(function(){let p=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(p),h,u,d,i.mode,i.filter),p})})}else return null}},eh=class{constructor(e){this.name=it.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==Pn.TRIANGLES&&l.mode!==Pn.TRIANGLE_STRIP&&l.mode!==Pn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,p=[];for(let _ of u){let m=new Ke,g=new z,f=new wn,y=new z(1,1,1),S=new li(_.geometry,_.material,d);for(let x=0;x<d;x++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,x),c.ROTATION&&f.fromBufferAttribute(c.ROTATION,x),c.SCALE&&y.fromBufferAttribute(c.SCALE,x),S.setMatrixAt(x,m.compose(g,f,y));for(let x in c)if(x==="_COLOR_0"){let M=c[x];S.instanceColor=new Ci(M.array,M.itemSize,M.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&_.geometry.setAttribute(x,c[x]);St.prototype.copy.call(S,_),this.parser.assignFinalMaterial(S),p.push(S)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}},Cf="glTF",Yr=12,Tf={JSON:1313821514,BIN:5130562},th=class{constructor(e){this.name=it.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Yr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Cf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Yr,r=new DataView(e,Yr),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===Tf.JSON){let l=new Uint8Array(e,Yr+o,a);this.content=n.decode(l)}else if(c===Tf.BIN){let l=Yr+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},nh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=it.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=oh[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=oh[h]||h.toLowerCase();if(o[h]!==void 0){let d=n.accessors[e.attributes[h]],p=js[d.componentType];l[u]=p.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(p){for(let _ in p.attributes){let m=p.attributes[_],g=c[_];g!==void 0&&(m.normalized=g)}u(p)},a,l,zt,d)})})}},ih=class{constructor(){this.name=it.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},sh=class{constructor(){this.name=it.KHR_MESH_QUANTIZATION}},nc=class extends hi{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=i-t,u=(n-t)/h,d=u*u,p=d*u,_=e*l,m=_-l,g=-2*p+3*d,f=p-d,y=1-g,S=f-d+u;for(let x=0;x!==a;x++){let M=o[m+x+a],b=o[m+x+c]*h,A=o[_+x+a],O=o[_+x]*h;r[x]=y*M+S*b+g*A+f*O}return r}},Fx=new wn,rh=class extends nc{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return Fx.fromArray(r).normalize().toArray(r),r}},Pn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},js={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Ef={9728:Yt,9729:Ut,9984:ha,9985:ks,9986:ts,9987:_n},Af={33071:Wn,33648:Ei,10497:tn},Ul={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},oh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Di={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Ox={CUBICSPLINE:void 0,LINEAR:Hi,STEP:Vi},Nl={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Bx(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Ki({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:kn})),s.DefaultMaterial}function as(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ei(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function zx(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;o.push(d)}if(i){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],d=l[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function kx(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Vx(s){let e,t=s.extensions&&s.extensions[it.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Fl(t.attributes):e=s.indices+":"+Fl(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Fl(s.targets[n]);return e}function Fl(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function ah(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Hx(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Gx=new Ke,ch=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Nx,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new di(this.options.manager):this.textureLoader=new Fr(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new zs(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return as(r,a,i),ei(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[it.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(mi.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=Ul[i.type],a=js[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new Bt(l,o,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=Ul[i.type],l=js[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=i.byteOffset||0,p=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,_=i.normalized===!0,m,g;if(p&&p!==u){let f=Math.floor(d/p),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+f+":"+i.count,S=t.cache.get(y);S||(m=new l(a,f*p,i.count*p/h),S=new Ps(m,p/h),t.cache.add(y,S)),g=new Ds(S,c,d%p/h,_)}else a===null?m=new l(i.count*c):m=new l(a,d,i.count*c),g=new Bt(m,c,_);if(i.sparse!==void 0){let f=Ul.SCALAR,y=js[i.sparse.indices.componentType],S=i.sparse.indices.byteOffset||0,x=i.sparse.values.byteOffset||0,M=new y(o[1],S,i.sparse.count*f),b=new l(o[2],x,i.sparse.count*c);a!==null&&(g=new Bt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let A=0,O=M.length;A<O;A++){let v=M[A];if(g.setX(v,b[A*c]),c>=2&&g.setY(v,b[A*c+1]),c>=3&&g.setZ(v,b[A*c+2]),c>=4&&g.setW(v,b[A*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=_}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return h.magFilter=Ef[d.magFilter]||Ut,h.minFilter=Ef[d.minFilter]||_n,h.wrapS=Af[d.wrapS]||tn,h.wrapT=Af[d.wrapT]||tn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Yt&&h.minFilter!==Ut,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=i.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let d=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(d,p){let _=d;t.isImageBitmapLoader===!0&&(_=function(m){let g=new kt(m);g.needsUpdate=!0,d(g)}),t.load(mi.resolveURL(u,r.path),_,void 0,p)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),ei(u,o),u.userData.mimeType=o.mimeType||Hx(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[it.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[it.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[it.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Fs,nn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Ns,nn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Ki}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[it.KHR_MATERIALS_UNLIT]){let u=i[it.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new He(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],zt),a.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,Mt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Ct);let h=r.alphaMode||Nl.OPAQUE;if(h===Nl.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Nl.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Vt&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Pe(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Vt&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Vt){let u=r.emissiveFactor;a.emissive=new He().setRGB(u[0],u[1],u[2],zt)}return r.emissiveTexture!==void 0&&o!==Vt&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Mt)),Promise.all(l).then(function(){let u=new o(a);return r.name&&(u.name=r.name),ei(u,r),t.associations.set(u,{materials:e}),r.extensions&&as(i,u,r),u})}createUniqueName(e){let t=yt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[it.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Rf(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=Vx(l),u=i[h];if(u)o.push(u.promise);else{let d;l.extensions&&l.extensions[it.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=Rf(new Ft,l,t),i[h]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?Bx(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let p=0,_=h.length;p<_;p++){let m=h[p],g=o[p],f,y=l[p];if(g.mode===Pn.TRIANGLES||g.mode===Pn.TRIANGLE_STRIP||g.mode===Pn.TRIANGLE_FAN||g.mode===void 0)f=r.isSkinnedMesh===!0?new br(m,y):new ut(m,y),f.isSkinnedMesh===!0&&f.normalizeSkinWeights(),g.mode===Pn.TRIANGLE_STRIP?f.geometry=Ll(f.geometry,Wr):g.mode===Pn.TRIANGLE_FAN&&(f.geometry=Ll(f.geometry,Ws));else if(g.mode===Pn.LINES)f=new wr(m,y);else if(g.mode===Pn.LINE_STRIP)f=new Xi(m,y);else if(g.mode===Pn.LINE_LOOP)f=new Tr(m,y);else if(g.mode===Pn.POINTS)f=new Er(m,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(f.geometry.morphAttributes).length>0&&kx(f,r),f.name=t.createUniqueName(r.name||"mesh_"+e),ei(f,r),g.extensions&&as(i,f,g),t.assignFinalMaterial(f),u.push(f)}for(let p=0,_=u.length;p<_;p++)t.associations.set(u[p],{meshes:e,primitives:p});if(u.length===1)return r.extensions&&as(i,u[0],r),u[0];let d=new qt;r.extensions&&as(i,d,r),t.associations.set(d,{meshes:e});for(let p=0,_=u.length;p<_;p++)d.add(u[p]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Lt(hl.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new pi(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ei(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let d=new Ke;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Sr(a,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let p=i.channels[u],_=i.samplers[p.sampler],m=p.target,g=m.node,f=i.parameters!==void 0?i.parameters[_.input]:_.input,y=i.parameters!==void 0?i.parameters[_.output]:_.output;m.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",f)),c.push(this.getDependency("accessor",y)),l.push(_),h.push(m))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let d=u[0],p=u[1],_=u[2],m=u[3],g=u[4],f=[];for(let S=0,x=d.length;S<x;S++){let M=d[S],b=p[S],A=_[S],O=m[S],v=g[S];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let T=n._createAnimationTracks(M,b,A,O,v);if(T)for(let E=0;E<T.length;E++)f.push(T[E])}let y=new Dr(r,void 0,f);return ei(y,i),y})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(d,Gx)});for(let p=0,_=u.length;p<_;p++)h.add(u[p]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new Ls:l.length>1?h=new qt:l.length===1?h=l[0]:h=new St,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),ei(h,r),r.extensions&&as(n,h,r),r.matrix!==void 0){let u=new Ke;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new qt;n.name&&(r.name=i.createUniqueName(n.name)),ei(r,n),n.extensions&&as(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[d,p]of i.associations)(d instanceof nn||d instanceof kt)&&u.set(d,p);return h.traverse(d=>{let p=i.associations.get(d);p!=null&&u.set(d,p)}),u};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,c=[];Di[r.path]===Di.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(a);let l;switch(Di[r.path]){case Di.weights:l=Yn;break;case Di.rotation:l=Zn;break;case Di.translation:case Di.scale:l=Kn;break;default:n.itemSize===1?l=Yn:l=Kn;break}let h=i.interpolation!==void 0?Ox[i.interpolation]:Hi,u=this._getArrayFromAccessor(n);for(let d=0,p=c.length;d<p;d++){let _=new l(c[d]+"."+Di[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),o.push(_)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=ah(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Zn?rh:nc;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Wx(s,e,t){let n=e.attributes,i=new Nt;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new z(c[0],c[1],c[2]),new z(l[0],l[1],l[2])),a.normalized){let h=ah(js[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new z,c=new z;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],p=d.min,_=d.max;if(p!==void 0&&_!==void 0){if(c.setX(Math.max(Math.abs(p[0]),Math.abs(_[0]))),c.setY(Math.max(Math.abs(p[1]),Math.abs(_[1]))),c.setZ(Math.max(Math.abs(p[2]),Math.abs(_[2]))),d.normalized){let m=ah(js[d.componentType]);c.multiplyScalar(m)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new un;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Rf(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(let o in n){let a=oh[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return at.workingColorSpace!==zt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${at.workingColorSpace}" not supported.`),ei(s,e),Wx(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?zx(s,e.targets,t):s})}var ic=new Map,Xx=new tc,qx=["sand","jade","umber","tree","chair","dining","plant","aloe","apple","lemon"],If=new Set(["tree","plant","aloe"]),Pf=new Set(["sand","jade","umber"]),Yx={sand:[[0,.339],[0,-.364],[.443,.339],[.443,-.367]],jade:[[.437,.466],[.41,-.185]],umber:[[.394,.417],[.394,-.411]],dining:[[.386,.432],[.354,-.281]],chair:[[.456,.481],[.397,-.463]]};function Df(s){if(!ic.has(s)){let e=s==="sand"?"three-seat":s,t=Xx.loadAsync("media/props/"+e+".glb").then(({scene:n})=>{let i=new Nt().setFromObject(n,!0),r=i.getSize(new z),o=i.getCenter(new z);return o.y=i.min.y,If.has(s)&&(o.x=o.z=0),{scene:n,size:r,offset:o}}).catch(n=>(console.warn("Unable to load furniture",s,n),ic.delete(s),null));ic.set(s,t)}return ic.get(s)}function Zx(){if(typeof window<"u")return Promise.all(qx.map(Df))}function Kx(s,e,t){let n=s==="dining"||s==="jade"||s==="chair",i=s==="lemon"||s==="apple",r=s==="sand"||s==="umber",o=i?4537649:n?3553337:r?1446415:1776150;function a(l){if(!l)return null;let h=l.clone();return h.anisotropy=4,h}let c=new bt({map:a(e.map),normalMap:a(e.normalMap),vertexColors:e.vertexColors,color:e.color,side:e.side,alphaTest:e.alphaTest||0,specular:o,shininess:i?44:n?23:15});return c.name=e.name,e.normalScale&&c.normalScale.copy(e.normalScale),s==="sand"&&(t==="titan"?c.color.setRGB(.082,.174,.365):c.color.setRGB(1.14,.938,.752),c.normalScale.multiplyScalar(.75)),s==="jade"&&(t==="rawat"?c.color.setRGB(.51,1.21,1.88):c.color.setRGB(.81,1.86,1.69)),(s==="dining"||s==="chair")&&c.color.multiplyScalar(1.36),s==="dining"&&t==="jade"&&c.color.setRGB(.84,1.68,1.62),s==="dining"&&t==="titan"&&c.color.setRGB(1.36,2.37,3.95),s==="chair"&&t==="umber"&&c.color.setRGB(1.84,1.1,.76),c.userData={fabric:r?1:0,sheen:n?.084:i?.066:.021},c}function Jx(s){let e=new qt,t=new bt({color:6701865}),n=new bt({color:s==="jade"?3164481:s==="sand"?12958113:7685684});function i(o,a,c,l,h,u,d,p){let _=new ut(o,a);_.position.set(c,l,h),_.scale.set(u,d,p),_.castShadow=_.receiveShadow=!0,e.add(_)}let r=new Rn(.5,12,9);if(If.has(s)){i(new qn(.34,.24,1,16),t,0,.22,0,1,.44,1);let o=new bt({color:5794357});for(let a=0;a<9;a++){let c=a*2.4;i(r,o,.26*Math.sin(c),.66+.09*Math.sin(2*c),.26*Math.cos(c),.33,.54,.28)}}else if(s==="apple"||s==="lemon"){let o=new bt({color:s==="apple"?13060127:15320899});i(r,o,0,.5,0,1,1,1)}else{let o=new Js(1,1,1,2,.13);for(let a of[-.4,.4])for(let c of[-.38,.38])i(o,t,a,.2,c,.07,.4,.07);if(i(o,n,0,.406,0,1,.21,1),i(o,n,0,.72,-.38,1,.56,.22),Pf.has(s))for(let a of[-.46,.46])i(o,n,a,.53,0,.08,.39,1)}return e}function Lf({scene:s,root:e,refresh:t,adaptModel:n,lifetime:i,style:r,shade:o}){let a=new Map,c=!0;i.addEventListener("dispose",()=>{c=!1});function l(p,_,m,g,f,y,S,x=0,M=0){let b=new qt;b.name="furnishing-"+p,b.position.set(_,m,g),b.rotation.set(0,x,M,"YXZ"),b.scale.set(f,p==="sand"?y*.9:y,S),e.add(b);let A=Pf.has(p)?.17:.118;for(let[O,v]of Yx[p]||[])for(let T of O?[1,-1]:[1]){let E=T*O*f,F=v*S,R=_+Math.cos(x)*E+Math.sin(x)*F,I=g-Math.sin(x)*E+Math.cos(x)*F;o(R,I,A,A,m+.004),o(R,I,A*1.91,A*1.91,m+.006)}a.has(p)||a.set(p,[]),a.get(p).push(b)}function h(){s.userData.dirtyShadows=!0,e.updateMatrixWorld(!0),t()}async function u(p,_){let m;function g(){if(!(!c||m)){m=Jx(p);for(let b of _)b.add(m.clone());h()}}let f=setTimeout(g,160),y=await Df(p);if(clearTimeout(f),!c)return;if(!y){g();return}let S=new qt,x=y.scene.clone();x.position.sub(y.offset),S.scale.set(1/y.size.x,1/y.size.y,1/y.size.z),S.add(x);let M=new Map;if(x.traverse(b=>{if(!b.isMesh)return;let A=b.material;M.has(A)||M.set(A,Kx(p,A,r)),b.material=M.get(A),b.castShadow=b.receiveShadow=!0}),m){let b=new Set;m.traverse(A=>{A.isMesh&&(b.add(A.geometry),b.add(A.material))});for(let A of b)A.dispose()}for(let b of _)b.clear(),b.add(S.clone()),n(b);h()}function d(){s.userData.propsReady=Promise.all([...a].map(([p,_])=>u(p,_)))}return{place:l,fill:d}}var{PI:It,sin:ht,cos:Pt,abs:Qs,hypot:$x,exp:jx,min:er,max:Zr}=Math,Uf=s=>er(1,Zr(0,s)),Gn=s=>jx(-s*s),Kr=new He(16775664);function Qx(){let e=new Uint8Array(262144);for(let i=0;i<256;i++)for(let r=0;r<256;r++){let o=(i*256+r)*4,a=ht(2*It*r/4+.4*Pt(8*It*i/256)),c=ht(2*It*i/4+.4*Pt(6*It*r/256)),l=Pt(It*r/4)*Pt(It*i/4),h=8*Pt(36*It*r/256)+6*ht(56*It*i/256),u=209+10*(a+c)+14*l+h;e[o]=e[o+1]=e[o+2]=u,e[o+3]=255}let t=new Wi(e,256,256);t.wrapS=t.wrapT=tn,t.generateMipmaps=!0,t.minFilter=_n,t.magFilter=Ut,t.anisotropy=4,t.needsUpdate=!0;let n=new bt({color:16774632,map:t,vertexColors:!0,side:Ct,specular:1052172,shininess:7});return n.userData={fabric:1,pitch:.27,sheen:.025,customFabric:!0},n}function Jr(){let s=[],e=[],t=[];return{grid(n,i,r,o=!1){let a=s.length/3;for(let c=0;c<=i;c++)for(let l=0;l<=n;l++){let[h,u,d,p=Kr,_=1]=r(l/n,c/i,l,c);if(s.push(h,u,d),e.push(p.r*_,p.g*_,p.b*_),!l||!c)continue;let m=a+c*(n+1)+l,g=m-1,f=g-n,y=f-1;o?t.push(y,f,g,g,f,m):t.push(y,g,f,f,g,m)}},build(){let n=new Ft;return n.setAttribute("position",new lt(s,3)),n.setAttribute("color",new lt(e,3)),n.setIndex(t),n.computeVertexNormals(),n}}}function lh(s,e,t,n,i){let r=Zr(0,t-2.298),o=Zr(0,Qs(n)-s*.5+.057),a=$x(r,o),c=a?r/a:0,l=a?o/a:0,h=2*c*l,u=.123,d=er(It*.5,a/u),p=Zr(0,a-It*.5*u),_=n<0?-1:1,m=e+9*t+ht(6*n),f=.008*(ht(m+3*n)+.57*ht(t*14-8*n+e))+.004*Pt(m*2.26+n*8)+.003*ht(t*26+n*16+.4*Pt(8*n)),y=ht(23*t+18*n+e+4*p)+.33*Pt(48*t-35*n+6*p),S=ht(17*Math.atan2(r,o)+e),x=f+p*(.053*y+h*(.11*S+.09)),M=(u+i+x)*ht(d)+p*.084,b=.735-u+(u+i+x)*Pt(d)-p*(.98+.045*y-.085*h);return[t-r+c*M,b,n+_*(l*M-o)]}function e_(s,e,t,n){let i=Jr(),r=n?84:52,o=s+.805,a=new He(16184043),c=new He(16776440),l=new He(12826532);i.grid(n?64:40,r,(_,m)=>{let g=(m-.5)*o,f=.822+1.928*_+.012*Pt(g*6+t),y=Qs(ht((f-.9+.009*ht(g*8))*8.85)),S=Qs(ht((g+.008*Pt(f*8))*9.1)),x=Math.pow(y*S,.58),M=.35*Gn((f-1.29)/.065),b=.32*Gn((f-1.917-.05*g)/.367);return[...lh(s,t,f,g,.026*x-.028*Gn((f-.824)/.08)),a,1.08-.17*(1-x)-M-b-.17*Qs(2*m-1)**7]});let h=[[.783,-.062],[.772,-.012],[.788,.018],[.82,.036],[.885,.05],[.976,.052],[1.045,.047],[1.134,.048],[1.177,.046],[1.185,.044],[1.194,.046],[1.245,.047],[1.274,.043],[1.29,.032],[1.284,.019],[1.264,.004]];i.grid(h.length-1,r,(_,m,g)=>{let f=(m-.5)*(o+.024),[y,S]=h[g],x=y+.018*Pt(6*f+t)+.016*ht(3*f)+.003*ht(17*f),M=(.007*Pt(17*f+4*_)+.003*ht(36*f+5*_))*ht(It*_);return[...lh(s,t,x,f,S+M),g===9?l:c,1-.4*Gn((x-.815)/.147)-.32*Gn((x-1.27)/.03)*Uf((g-12)/3)]});let u=new He(e),d=u.clone().lerp(Kr,.35),p=n?40:24;return i.grid(p,r,(_,m,g)=>{let f=(m-.5)*(o+.24),y=1.586+.646*_+.052*f+.032*ht(4*f+t)+.016*ht(8*f-_*2),S=er(_,1-_),x=ht(27*_+f*3.5+.5*Pt(f*8))+.48*Pt(45*_-f*3.7),M=.008*x+.006*Pt(15*_+f*4),b=.014*Gn((S-.042)/.045),A=er(m,1-m),O=A<.075&&(A<.028||A>.05)||er(g,p-g)===2,v=.057+b+M-.045*Gn(S/.027);return[...lh(s,t,y,f,v),O?d:u,1.03+.06*x-.25*Gn(S/.03)-.13*Gn((S-.084)/.028)]}),i.build()}function hh(s,e,t){let n=Jr(),i=new He(s),r=i.clone().lerp(Kr,.31),o=t?28:20;for(let a of[-1,1])n.grid(o,o,(c,l)=>{let h=2*c-1,u=2*l-1,d=1-h*h,p=1-u*u,_=er(d,p),m=Math.pow(d*p,.4),g=(ht(h*17+3*u+e)+.44*ht(h*28-u*6))*d*(1-p)**3+(Pt(u*16-5*h+e)+.38*ht(24*u+3*h))*p*(1-d)**3,y=m*(.489+.057*g+.019*ht(h*4+e)*Pt(u*7))*a+.033*u*u+.021*ht(4*h+e)*u,S=u*(.5-.039*d)+.014*ht(h*3+e)+.012*g,x=h*(.5-.035*p)+.005*g;return[y,S,x,_===0?r:i,(1-.21*Gn(_/.137))*(1+.12*g-.2*Gn(l/.18))]},a===-1);return n.build()}function t_(){let s=Jr(),e=new He(9864305);return s.grid(36,32,(t,n)=>{let i=It*Uf((n-.38)/.17),r=Zr(0,.38-n,n-.55)*1.28,o=ht(23*t+ht(6*r))+.29*Pt(43*t+r),a=Pt(i)*(.026+.007*o)-r*(.023*o+.022),c=ht(i)*.029-r-.01*o*r,l=(t-.5)*(.411+.086*r)+.006*ht(r*9);return[a,c,l,n===.875||n===.9375?e:Kr,.96+.07*o]}),s.build()}function n_(){let s=Jr(),e=new He(16772557);return s.grid(104,8,(t,n,i)=>{let r=2*It*t,o=.167-.052*n-.008*(i%2);return[o*Pt(r),.189*(n-.5),o*ht(r),e,.91-.18*(i%2)+.16*ht(n*It)]}),s.build()}function i_(){let s=Jr(),e=[[.002,0],[.52,.001],[.66,.013],[.75,.035],[.84,.12],[.95,.36],[.989,.66],[1,.95],[.994,.993],[.982,1],[.967,.988],[.955,.949],[.949,.725],[.924,.54],[.882,.365],[.773,.26],[.626,.201],[.414,.163],[.091,.124],[.066,.04]];return s.grid(64,e.length-1,(t,n,i,r)=>{let[o,a]=e[r],c=2*It*t,l=1/Math.pow(Qs(Pt(c))**3+Qs(ht(c))**3,1/3),h=r<=5?.77+.23*a:r>12?1-.32*(1-a):1;return[o*l*Pt(c)*.5,a-.5,o*l*ht(c)*.5,Kr,h]}),s.build()}function Nf({registerShape:s,mesh:e,cyl:t,box:n,steel:i,ultra:r}){let o=Qx(),a=new Vt({vertexColors:!0,side:Ct}),c=new bt({color:16776699,vertexColors:!0,side:Ct,shininess:92,specular:13093574});c.userData.sheen=.35;let l=new Map;function h(m,g,f,y,S,x,M=1,b=1,A=1,O=0,v=0,T=0){if(!l.has(m)){let R=g();R.computeBoundingBox();let I=R.boundingBox.getSize(new z),H=R.boundingBox.getCenter(new z);R.translate(-H.x,-H.y,-H.z),R.scale(1/I.x,1/I.y,1/I.z),s(m,R),l.set(m,{size:I,centre:H})}let{size:E,centre:F}=l.get(m);e(m,f,y+F.x*M,S+F.y*b,x+F.z*A,E.x*M,E.y*b,E.z*A,O,v,T)}function u(m,g,f,y,S,x,M){h(m,()=>new Zi(new Ii(g.map(([b,A,O])=>new z(b,A,O))),28,f,10),y,S,x,M)}function d(m,g,f,y){t("brass",m,f-.021,g,.135,.042,.135),t("trim",m,(y+f)*.5,g,.009,f-y,.009),t("brass",m,y+.096,g,.047,.116,.047),t("brass",m,y+.095,g,.231,.007,.231),t("brass",m,y-.095,g,.333,.007,.333),t("light",m,y-.099,g,.319,.003,.319),h("pleats",n_,a,m,y,g)}function p(m,g,f,y){let S=f===1,x=S?1.24:f===1.93?2.13:4.2;h("quilt"+f,()=>e_(f,y,x,r),o,m,0,g);let M=S?.72:f*.47;for(let b of S?[0]:[-1,1]){let A=b*f*.243;h("down",()=>hh(16775925,0,r),o,m+.51,.874,g+A,.286,.623,M,.036*b,-.225,.04*b),h("square"+y,()=>hh(y,1.1,r),o,m+.752,.851,g+A*.86,.242,.502,M*.77,-.074*b,-.31,-.073*b)}S||h("lumbar",()=>hh(12756355,2.72,r),o,m+1.01,.88,g-.027,.206,.284,.677,-.09,-.27,.054)}function _(m,g,f,y,S,x){h("glazed",i_,c,g,.899,9.565,.524,.144,.351),t(i,g,.85,9.565,.047,.014,.047),t("brass",g,.834,9.795,.065,.012,.065),t("brass",g-.087,.892,9.794,.043,.128,.043),t("brass",g-.087,.963,9.786,.014,.069,.014,0,0,It/2),u("tap",[[0,0,0],[0,.25,0],[0,.297,-.015],[0,.33,-.055],[0,.333,-.14],[0,.31,-.184],[0,.256,-.197]],.016,"brass",g,.835,9.795),t("brass",g,1.09,9.598,.037,.03,.037),t(i,g,1.075,9.598,.029,.005,.029);for(let M of[-1,1])t("brass",f+.041,1.365,8.648+M*.25,.024,.106,.024,0,It/2),t("brass",f+.071,1.365,8.648+M*.25,.059,.018,.059,0,It/2);t("brass",f,1.365,8.648,.022,.565,.022,0,0,It/2),h("railTowel",t_,o,f,1.365,8.648),u("handshower",[[.182,.994,.109],[.253,.639,.162],[.276,.473,.07],[.235,.651,-.141],[.205,1.074,-.208],[.226,1.418,-.21]],.009,i,m,0,y),t("brass",m+.223,1.53,y-.21,.032,.242,.032),t("brass",m+.228,1.672,y-.21,.108,.034,.108,0,It/2),t(i,m+.247,1.672,y-.21,.097,.008,.097,0,It/2),t("brass",m+.139,1.552,y-.21,.038,.175,.038,0,It/2);for(let M of[-1,1])t("brass",m+.119,1.039,y+.079*M,.048,.093,.048,0,It/2);for(let M=-8;M<=8;M++)n("trim",x+M*.024,.081,S-.174,.014,.003,.014);for(let M=-3;M<=3;M++)for(let b=-3;b<=3;b++)M*M+b*b<=10&&n("brass",x+M*.04,2.179,y+b*.04,.008,.009,.008)}return{bed:p,bath:_,pendant:d}}function Ff(s,e,t){let{u:n,f:i,estate:r}=e,o=n.width,a=i.ceiling,c=r&&bf(r.tower,n.plan),l=c?.style==="titan",h=c?.style==="rawat",u=c?.style==="contours",{root:d,texture:p,point:_,box:m,round:g,mesh:f,registerShape:y,orb:S,cyl:x,art:M,sofa:b,table:A,plant:O,occlude:v,adaptModel:T,fixture:E,stop:F,wall:R,block:I,windowWall:H,shade:G,environment:ee,light:W,downlights:ce,finish:ge}=$s(s,o,10,{...e,study:c},t),pe=D=>{let[P,X,he,ye]=D.rect;return[n.sides[0]==="west"?P:o-P-he,n.sides[1]==="north"?X:10-X-ye,he,ye]},Re=D=>pe(n.rooms.find(P=>P.id===D)),Le=Re("dining")[0],Ge=Le-1.5,Ne=r&&Ge>5.5,ae=r&&n.style==="jade",ue=r&&n.style==="umber",ve=new bt({color:9670020,specular:16446686,shininess:42}),Fe=r&&typeof window<"u"?Lf({scene:s,root:d,refresh:t,adaptModel:T,lifetime:ve,style:c?.style||n.style,shade:G}):null;r&&(y("handle",new Bs(.4,.086,9,28)),y("relief",new Bs(.49,.009,10,64)));function Ce(D,P,X=1,he=0){if(!Fe)return O(D,P,X,he);let ye=X>1.2,be=X<.48,ze=ye?"tree":be?"aloe":"plant",Se=X*(ye?1.22:be?1.02:1.08),j=Se*(ye?.46:be?.61:.78);Fe.place(ze,D,he,P,j,Se,j,D*1.3-P*.81);let we=X*(ye?.39:be?.55:.53),Be=Se*(be?.48:.36);v(D,he+Be*.5,P,we*.82,Be,we*.82),G(D,P,we*1.83,we*1.83,he+.006)}let Te=new bt({color:16184558,specular:14606297,shininess:96,side:Ct}),ct=new bt({color:9214364,specular:4870741,shininess:12}),k=new bt({color:2434858,specular:9144442,shininess:42}),st=new Map;function qe(D,P,X,he,ye,be,ze){let Se=st.get(D);Se||(Se=new Os(D.map(([we,Be])=>new Pe(we,Be)),36),st.set(D,Se));let j=new ut(Se,Te);j.position.set(P,X,he),j.scale.set(ye,be,ze),j.castShadow=j.receiveShadow=!0,d.add(j)}let ke=[[0,0],[.32,0],[.38,.06],[.44,.24],[.49,.68],[.5,.96],[.49,1],[.468,1],[.455,.94],[.436,.65],[.4,.37],[.33,.22],[.22,.15],[0,.14]],Ue=[[0,0],[.36,0],[.5,.85],[.495,1],[.36,.35],[0,.35]],Qe=[];function Ie(D,P,X,he=0,ye=3){let be=r&&typeof window<"u";if(be&&!Qe.length)for(let[ze,Se,j]of[["Bombay","ARCHITECTURE","#20302f"],["FORM","STUDIES IN STONE","#783d27"],["Garden","BOTANICAL PLATES","#364940"]]){let we=document.createElement("canvas");we.width=384,we.height=512;let Be=we.getContext("2d");Be.fillStyle=j,Be.fillRect(0,0,384,512),Be.strokeStyle="#d9be92",Be.fillStyle="#efe0c6",Be.textAlign="center",Be.lineWidth=2,Be.strokeRect(28,23,336,466),Be.font="60px Georgia, serif",Be.fillText(ze,196,132),Be.font="14px sans-serif",Be.fillText(Se,196,175);for(let Tt=0;Tt<16;Tt++)Be.beginPath(),Be.ellipse(196,320,72,93,Tt*Math.PI/16,0,Math.PI*2),Be.stroke();let rt=new qi(we);rt.colorSpace=Mt,rt.anisotropy=4,d.scale.x*d.scale.z<0&&(rt.repeat.x=-1,rt.offset.x=1),Qe.push(new bt({name:"print",map:rt,shininess:17,specular:1512724}))}G(D,X,.444,.43,P+.0018);for(let ze=0;ze<ye;ze++){let Se=he+[0,-.092,.083][ze],j=.216-ze*.009,we=.289-ze*.015,Be=P+.03*ze,rt=["trim","rust","sage"][ze];m(rt,D,Be+.0015,X,j,.003,we,Se),m("#e0d4bc",D,Be+.015,X,j-.009,.024,we-.008,Se),m(rt,D-(j/2-.002)*Math.cos(Se),Be+.015,X+(j/2-.002)*Math.sin(Se),.005,.026,we,Se),m(be?Qe[ze]:rt,D,Be+.0285,X,j,.003,we,Se)}}function Xe(D,P,X,he,ye=.19){x(he,D,P+.4*ye,X,.07,ye*.8,.07),x("brass",D,P+ye*.9,X,.035,ye*.2,.035),x("cloth",D,P+ye*.43,X,.071,ye*.33,.071)}function dt(D,P,X,he,ye,be=0,ze=!1){for(let[Se,j,we]of[[0,"brass",0],[.022,"light",.036],[.04,ct,.061]]){if(ze){x(j,D+Math.sin(be)*Se,X,P+Math.cos(be)*Se,he-we,.036,he-we,be,0,Math.PI/2);continue}m(j,D+Math.sin(be)*Se,X,P+Math.cos(be)*Se,he-we,ye-we,.036,be)}if(e.reflections){let Se=e.ultra?1024:512,j=new yn(ze?new Rr((he-.068)/2,80):new $t(he-.068,ye-.068),{clipBias:.002,textureWidth:Se,textureHeight:Se,multisample:0,color:7764087}),[we,Be]=_(D+Math.sin(be)*.061,P+Math.cos(be)*.061);j.position.set(we,X,Be),j.rotation.y=Math.atan2(Math.sin(be)*d.scale.x,Math.cos(be)*d.scale.z),j.layers.set(1),j.visible=!1,s.add(j)}}let pt=Nf({registerShape:y,mesh:f,cyl:x,box:m,steel:ve,ultra:e.ultra}),B={west:"east",east:"west",north:"south",south:"north"};if(ee([n.sides[1],B[n.sides[0]],B[n.sides[1]],n.sides[0]],(i.level-5)*.024),m("stone",o/2,-.09,5,o,.18,10),r&&e.reflections){let D=e.ultra?768:448,P=new yn(new $t(o-1.54,5.94),{textureWidth:D,textureHeight:D,multisample:0,shader:{name:"Honed marble",uniforms:yn.ReflectorShader.uniforms,vertexShader:`
          uniform mat4 textureMatrix;
          varying vec4 coord;
          varying vec3 eye;
          void main() {
            coord = textureMatrix * vec4(position, 1.);
            eye = cameraPosition - (modelMatrix * vec4(position, 1.)).xyz;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
          }`,fragmentShader:`
          uniform sampler2D tDiffuse;
          varying vec4 coord;
          varying vec3 eye;
          void main() {
            vec2 uv = coord.xy / coord.w;
            float grazing = 1.-clamp(normalize(eye).y,0.,1.);
            float strength = .04+.58*pow(grazing,5.);
            vec2 radius = vec2(.004,.008)*(1.+grazing);
            vec3 light = texture2D(tDiffuse,uv).rgb*2.;
            vec2 axis = vec2(.99,.14);
            for (int i=0; i<12; ++i){
              vec2 p = uv + axis*radius*sqrt((float(i)+.5)/12.);
              light += texture2D(tDiffuse,p).rgb;
              axis = mat2(-.73739,.67549,-.67549,-.73739)*axis;
            }
            gl_FragColor = vec4(light / 14.,strength);
            #include <colorspace_fragment>
          }`}}),[X,he]=_((o+1.54)/2,7);P.position.set(X,.001,he),P.rotation.x=-Math.PI/2,P.layers.set(1),P.material.transparent=!0,P.material.depthWrite=!1,P.userData.marble=!0,P.renderOrder=-1,s.add(P)}if(!r){for(let D=.5;D<o;D+=1.18)m("#b5a18d",D,.001,5,.006,.002,10);for(let D=0;D<10;D+=1.18)m("#b5a18d",o/2,.001,D,o,.002,.006)}m("white",o/2,a+.06,5,o,.12,10),R(o,5,.14,10,a),R(o/2,10,o,.14,a),ce(o,10,a);for(let D=0;D<12;D++)m("wood",.0625+D*.125,.013,7,.12,.024,6);if(r){let D=X=>-.52*(1-((X-7)/3)**2);for(let X=0;X<24;X++){let he=4+X*6/24,ye=4+(X+1)*6/24,be=(D(he)+D(ye))/2,ze=(he+ye)/2,Se=Math.hypot(D(ye)-D(he),ye-he),j=Math.atan2(D(ye)-D(he),ye-he);m("glass",be+.045,.585,ze,.017,1.079,Se,j),m("trim",be+.045,1.14,ze,.047,.039,Se+.002,j),m("trim",be+.045,.061,ze,.071,.087,Se+.003,j),m("stone",be-.016,-.081,ze,.079,.177,Se+.006,j),X%4===0&&m("trim",D(he)+.045,.588,he,.03,1.106,.032)}m("trim",.045,.588,10,.03,1.106,.032);for(let X=0;X<96;X++){let he=4+(X+.5)/16,ye=D(he);m("wood",ye/2,.013,he,-ye+.006,.024,.0624),m("stone",ye/2,-.09,he,-ye,.18,.0625)}}else{m("glass",.05,.57,7,.025,1.14,6),m("trim",.05,1.14,7,.05,.048,6);for(let D=4;D<=10;D+=1.5)m("trim",.05,.57,D,.035,1.14,.035)}if(Ce(.55,4.56,1.42,.026),Ce(.51,9.44,1.18,.026),I(.55,4.56,.58,.58,.12),I(.51,9.44,.48,.48,.12),Fe)Fe.place("chair",.81,.026,8.4,.71,.885,.796,Math.PI+.096),v(.81,.39,8.4,.54,.142,.65),v(.81,.62,8.69,.53,.39,.125);else{for(let D=0;D<9;D++)m("wood",.81,.31,8.4+(D-4)*.073,.74,.06,.062);for(let D of[-1,1]){for(let P of[-1,1])m("darkwood",.81+D*.325,.31,8.4+P*.27,.045,.57,.045);m("wood",.81+D*.325,.59,8.4,.073,.062,.73)}g("cloth",.81,.414,8.37,.61,.157,.62),g("sage",.81,.66,8.7,.62,.52,.124,0,0,.15)}if(G(.81,8.4,1.2,1.25,.027),I(.81,8.4,.73,.74,.11),x("brass",.59,.25,7.69,.045,.46,.045),x("brass",.59,.04,7.69,.24,.026,.24),x("stone",.59,.47,7.69,.435,.036,.435),x(Te,.59,.545,7.69,.099,.112,.099),x("darkwood",.59,.602,7.69,.084,.005,.084),I(.59,7.69,.4,.4,.08),H(1.5,4,6,!1,a,2.45),r){wf(s,{root:d,point:_,registerShape:y,mesh:f,box:m,cyl:x,texture:p},a,e),I(1.5,4.7,.11,1.4),I(1.5,8.7,.11,2.6);for(let D of[4.13,9.87])m("stone",1.5,a/2,D,.24,a,.26);for(let D of[1.46,1.54])m("brass",D,.028,7,.012,.019,6);m("white",1.72,a-.074,7,.51,.146,6),m("darkwood",1.95,a-.155,7,.04,.025,6),f("drape","cloth",1.72,(a-.14)/2,4.61,.27,a-.17,1.03),f("drape","cloth",1.72,(a-.14)/2,9.33,.27,a-.17,1.21)}else R(1.5,4.7,.11,1.4,a),R(1.5,8.7,.11,2.6,a);for(let D of[5.4,7.4])m("trim",1.5,a/2,D,.1,a,.076);if(!r)for(let D of[4.12,7.66,9.83])for(let P=0;P<9;P++)x("cloth",1.63+Math.sin(P*1.5)*.054,a/2,D+(D>9?-1:1)*P*.075,.122,a-.06,.135);F("balcony",.86,6.9,-3,5.08,-.12),F("balcony-view",.56,6.35,-6,6.35,-.09),F("living-view",1.94,6.4,-4,6.4,-.08);let w=1.5+Ge/2,$=Ne?Ge-.86:Ge-.38;if(r&&!ae){let D=Ne?3.04:2.74;m("cloth",w,.008,8.14,$,.014,D);let P=new $t(1,1,90,46),X=P.getAttribute("uv"),he=P.getAttribute("position");for(let ze=0;ze<X.count;ze++){let Se=X.getX(ze),j=X.getY(ze);he.setZ(ze,(91e-5*Math.sin(43*Se+7*j)+66e-5*Math.cos(57*j-21*Se))/.012),X.setXY(ze,.033+.934*j,.014+.972*Se)}P.computeVertexNormals();let ye=p("carpet-fiber","media/light/weave.webp");ye.wrapS=ye.wrapT=tn,ye.repeat.set(6,11),ye.colorSpace=vn;let be=new bt({name:"print",map:p("rug","media/light/carpet446999.webp"),color:ue?12043966:15391951,normalMap:ye,normalScale:new Pe(.26,.26),specular:1512465,shininess:9});be.userData.fabric=1,be.userData.slate=l,y("rug",P),f("rug",be,w,.017,8.14,$,D,.012,0,0,-Math.PI/2);for(let ze of[-1,1]){let Se=w+ze*($/2+.019);for(let j=0;j<125;j++){let we=8.14+(.5-j/124)*(D-.02);m("cloth",Se,.011,we,.051+.016*Math.sin(j*3.17),.005,.011,.086*Math.cos(j*.72))}}}else{m("cloth",w,.008,8,Ge-.25,.014,3.42);for(let D of[-1,1])for(let P of[.12,.155,.24])m("sage",w+D*((Ge-.25)/2-P),.016,8,.016,.001,3.42-2*P),m("sage",w,.016,8+D*(1.71-P),Ge-.25-P*2,.001,.016)}let N=r?3.03:w,V=r?2.84:Ge-.38;m("wood",N,.378,4.238,V,.316,.34),m("marble",N,.55,4.238,V+.03,.036,.356);for(let D=1;D<4;D++)m("trim",N+(D-2)*V/4,.378,4.41,.008,.32,.006);m("trim",N,1.267,4.105,1.527,.875,.083),m(k,N,1.267,4.151,1.49,.837,.018),g("trim",N,.603,4.307,.9,.072,.102),Ie(N-(V-.57)*.42,.57,4.24,.15),Ce(N+(V-.57)*.42,4.245,.41,.568),I(N,4.237,V+.03,.36,.16);let U=Math.min(Ge-.26,2.92);if(Fe){let D=Math.min(U,ue?2.8:ae?2.64:2.59);I(w,9.23,U,.94,.13),Fe.place(n.style,w,.015,9.23,D,ue?1.116:ae?.97:1.106,.962,Math.PI),G(w,9.23,D*1.46,1.74);for(let P of[-1,1])G(w+P*D*.344,9.23,D*.79,1.32);if(G(w,9.29,D*1.27,1.17,.021),v(w,.336,9.23,D*.94,.253,.82),v(w,.693,9.588,D*.86,.48,.131),!ue)for(let P of[-1,1])f("cushion",P>0?"sage":"rust",w+P*(D/2-.53),ae?.73:.738,9.255,.46,.442,.214,.39*P,-.092*P,.31),f("cushion","cloth",w+P*(D/2-.655),ae?.67:.68,9.078,.395,.26,.196,.283*P,.061*P,.23)}else b(w,9.23,U);if(A(w,7.96,Math.min(.98,Ge*.32)),r){Ie(w,.455,7.96,.53,2);let D=w+.292;G(D,7.95,.255,.25,.457),S("stone",D,.543,7.95,.145,.191,.145),x("brass",D,.639,7.95,.052,.065,.052);for(let P=0;P<11;P++){let X=P*2.4,he=.27+.106*Math.sin(P*1.74)+.064*Math.cos(P*.78),ye=Math.cos(X)*(.11+.006*P),be=Math.sin(X)*(.11+.006*P),ze=j=>[D+ye*j*j,.652+he*j,7.95+be*j*j],Se=ze(0);for(let j=1;j<=6;j++){let we=j/6,Be=ze(we),rt=Be[0]-Se[0],Tt=Be[2]-Se[2],rn=Be[1]-Se[1];if(x("#575738",Be[0]-rt/2,Be[1]-rn/2,Be[2]-Tt/2,.0037,Math.hypot(rt,Tt,rn)+.002,.0037,-X,-Math.atan2(Math.hypot(rt,Tt),rn)),j>1){let on=X+(j%2?1.24:-1.24),Dn=1-.52*we;f("leaf",["#4d6245","#748467","#536d4e"][(P+j)%3],Be[0]+Math.cos(on)*.032*Dn,Be[1]+.012,Be[2]+Math.sin(on)*.032*Dn,.046*Dn,.082*Dn,.013,-on,-1.18,.17)}Se=Be}if(P%3!==1)for(let j=0;j<9;j++){let we=j*2.4,Be=.006+.018*(j/8);S(j%2?"#f1e6ba":"#fff1db",Se[0]+Be*Math.cos(we),Se[1]+.018*Math.sin(j*3.62),Se[2]+Be*Math.sin(we),.034,.012,.021,-we,.44*Math.sin(j+1),.6*Math.sin(we))}}}if(r){let D=w-.24;x("brass",D,a-.025,7.94,.83,.046,.83),x("darkwood",D,a-.052,7.94,.79,.012,.79);for(let[P,X,he,ye]of[[-.3,-.09,2.38,.235],[.13,.24,2.56,.211],[.21,-.19,2.247,.323]])E(D+P,7.94+X,a-.055,he,ye)}else for(let D=0;D<3;D++)E(w-.18+.29*D,8+Math.sin(D*3.8)*.31,a,2.44-D*.13,.26+D*.055);let Y=Ge-.25;if(r){m("darkwood",w,a/2,9.9,Y,a,.06),m("white",w,a-.055,9.647,Y,.11,.575),m("brass",w,a-.114,9.365,Y,.016,.032),m("light",w,a-.115,9.47,Y,.018,.053);let D=Math.min(Y*.73,3.3);m(ae?"marble":ue?"wood":"stone",w,a/2,9.826,D,a,.088);for(let P of[-1,1]){for(let X=D/2+.055;X<Y/2-.018;X+=.063)m("wood",w+P*X,a/2,9.82,.041,a,.085);if(m("brass",w+P*(D/2+.009),a/2,9.826,.018,a,.105),Ne&&P<0){let X=w+P*1.98;m("brass",X,1.696,9.728,.097,.94,.083),x("opal",X,1.697,9.666,.076,.671,.076)}}if(l){m("stone",w,2.012,9.657,2.76,.114,.286),m("light",w,1.952,9.705,2.68,.009,.018);let P=2.069;Ie(w-.49,P,9.64,-.045,3);for(let[he,ye]of[-1,-.79,.819,1.013].entries()){let be=[.326,.187,.159,.258][he],ze=w+ye,Se=["#326367","stone","#bc9772","marble"][he];S(Se,ze,P+be*.434,9.633,be*.632,be*.873,be*.577),x(Se,ze,P+be*.864,9.633,be*.25,be*.27,be*.25),x("brass",ze,P+be,9.633,be*.268,.006,be*.268),G(ze,9.633,be*.74,be*.68,P+.001)}let X=w+.418;f("handle","brass",X,P+.187,9.64,.396,.396,.305,.12),m("darkwood",X,P+.017,9.64,.248,.034,.122),W(w,1.899,9.54,.49,1.18,!0)}else if(ae)for(let P of[-1,1])M(w+P*.516,1.77,9.745,.827,.921,P<0?"west":"north",Math.PI);else if(ue)M(w,1.76,9.745,Math.min(Ge*.53,2.17),1.035,"west",Math.PI);else{let P=p("field","media/light/met436535.webp");P.offset.set(.034,.036),P.repeat.set(.928,.925),d.scale.x<0&&(P.offset.x=.962,P.repeat.x=-.928),M(w,1.77,9.745,1.446,1.188,"field",Math.PI),m("brass",w,2.496,9.592,.845,.032,.066),m("brass",w,2.499,9.706,.024,.026,.228),m("light",w,2.479,9.59,.785,.009,.044),W(w,2.398,9.47,.71,1.25,!0)}}else{for(let D=0;D<Math.floor(Y/.062);D++)m("wood",1.68+D*.062,a/2,9.9,.043,a,.09);M(w,1.73,9.78,Math.min(Ge*.59,1.92),.97,"south",Math.PI)}if(Ne){Ce(2.41,9.15,1.57,.017),G(2.41,9.15,.79,.79,.023),I(2.41,9.15,.63,.63,.11);let D=w+2.214,P=8.039;I(D,P,.938,.922,.12),Fe&&(Fe.place("chair",D,.015,P,.816,.98,.894,-1.85),v(D,.404,P,.5,.174,.674),v(D+.33,.672,P+.085,.126,.384,.629),G(D,P,1.46,1.37,.024));let X=w+2.41,he=9.146;I(X,he,.447,.447,.1),G(X,he,.938,.938,.026),x("stone",X,.062,he,.438,.095,.438),x("brass",X,.12,he,.379,.023,.379),x("brass",X,.861,he,.037,1.537,.037),x("darkwood",X,.413,he,.083,.595,.083);let ye=new Os([new Pe(.252,-.158),new Pe(.195,.158)],144),be=ye.attributes.position;for(let Se=0;Se<be.count;Se++){let j=Math.floor(Se/2)%2===0?1.023:.974;be.setXYZ(Se,be.getX(Se)*j,be.getY(Se),be.getZ(Se)*j)}ye.scale(1/.516,1/.316,1/.516),ye.computeVertexNormals(),y("silk",ye);let ze=new bt({color:14731673,emissive:16759913,emissiveIntensity:.73,side:Ct,shininess:4});f("silk",ze,X,1.49,he,.516,.316,.516);for(let[Se,j]of[[1.332,.254],[1.648,.197]])f("handle","brass",X,Se,he,j*2.18,j*2.18,.047,0,0,Math.PI/2);S("opal",X,1.468,he,.125,.155,.125),W(X,1.331,he,1.971,2.098,!0)}else Ge>3&&!r&&Ce(1.875,9.24,1.03);F("living",Le-.25,5.07,w-.86,8.55,-.18),W(w,2.27,7.8,5.4);let[q,,te]=Re("dining"),oe=q+te*.5,ie=Math.min(1.2,te*.54);if(r)for(let D of Ne?[6,10.5,15]:[6,10.5]){let P=D+1.452;m("wood",P,1.64,4.092,1.73,1.291,.053),m("cloth",P,1.64,4.125,1.647,1.207,.021),x(ae?"sage":"rust",P-.28,1.782,4.143,.667,.013,.667,0,0,Math.PI/2);for(let X=0;X<7;X++)f("relief","brass",P+.136,1.603,4.166,.927-X*.076,.927-X*.076,.785);m("brass",P,2.392,4.169,.764,.03,.16),m("light",P,2.377,4.221,.741,.009,.038),W(P,2.266,4.457,1.1,1.44,!0)}x("wood",oe,.38,6,ie*.4,.76,ie*.4),x("brass",oe,.05,6,ie*.48,.027,ie*.48),x("brass",oe,.729,6,ie*.986,.018,ie*.986),x(l||h?"marble":"wood",oe,.773,6,ie,.07,ie),G(oe,6,ie*2.2,ie*2.2),I(oe,6,ie,ie,.16);for(let D=0;D<(te<2?2:4);D++){let P=D*Math.PI/(te<2?1:2),X=oe+Math.sin(P)*(ie*.5+.2),he=6+Math.cos(P)*(ie*.5+.2);if(Fe)Fe.place("dining",X,.002,he,.455,.986,.536,P+Math.PI),v(X,.427,he,.4,.083,.443,P),v(X+Math.sin(P)*.2,.685,he+Math.cos(P)*.2,.39,.415,.066,P),G(X,he,.743,.785);else{g("sage",X,.47,he,.44,.1,.46,P),g("sage",X+Math.sin(P)*.2,.695,he+Math.cos(P)*.2,.44,.49,.1,P);for(let j of[-1,1])for(let we of[-1,1])x("darkwood",X+j*.15,.21,he+we*.15,.04,.46,.04)}let ye=oe+Math.sin(P)*(ie/2-.169),be=6+Math.cos(P)*(ie/2-.169);x("cloth",ye,.812,be,.306,.007,.306),qe(Ue,ye,.816,be,.247,.023,.247),g("sage",ye,.843,be,.081,.023,.164,P+.05);for(let j of[-1,1])m(ve,ye+j*Math.cos(P)*.135,.823,be-j*Math.sin(P)*.135,.013,.013,.164,P);let ze=ye-.16*Math.sin(P)+.125*Math.cos(P),Se=be-.16*Math.cos(P)-.125*Math.sin(P);x("glass",ze,.869,Se,.076,.12,.076),r?x("glass",ze,.844,Se,.07,.066,.07):x(ve,ze,.929,Se,.076,.002,.076),I(X,he,.39,.39,.1)}if(E(oe,6,a,2.13,.39),W(oe,2.08,6,4.5,4),l){x("wood",oe,.84,6,.099,.064,.099),qe(ke,oe,.865,6,.263,.068,.263);for(let D=0;D<42;D++){let P=D*2.39996,X=Math.sqrt(D/42)*.102;S(D%4?"#5b2534":"#803439",oe+Math.sin(P)*X,.968-.053*(X/.102)**2+Math.sin(P*2.37)*.011,6+Math.cos(P)*X,.031,.034,.03)}}else{S("stone",oe,.915,6,.18,.228,.18),x("stone",oe,1.039,6,.081,.093,.081);for(let D=0;D<7;D++){let P=D*2.4,X=.14+D*.032,he=.27+.071*Math.sin(P),ye=Math.sin(X)*Math.cos(P)*he,be=Math.sin(X)*Math.sin(P)*he;x("#465234",oe+ye/2,1.05+he/2,6+be/2,.004,he+.02,.004,-P,-X),f("leaf","#45612e",oe+ye,1.05+he*.8,6+be,.055,.11,.013,-P,-.89);for(let ze=0;ze<4;ze++)f("leaf",D%3?"white":"rust",oe+ye+.017*Math.cos(1.57*ze),1.05+he,6+be+.017*Math.sin(1.57*ze),.04,.058,.04,0,.3*Math.cos(ze))}}let me=Ne?q+.27:r?q+te-1:te<2?q+.56:te>4?q+4:q+.833,Ee=Ne?9.71:te<2?4.25:7.24,Ae=te<2?1:1.32;m("wood",me,.47,Ee,Ae,.72,.33),m("stone",me,.84,Ee,Ae+.035,.04,.37);for(let D=0;D<3;D++)m("brass",me+(D-1)*Ae/3,.675,Ee+(te<2?.17:-.17),.164,.022,.032);Ie(me-Ae*.28,.86,Ee,.02),Ce(me+Ae*.3,Ee,.585,.86),I(me,Ee,Ae,.34,.1),F("dining",q+te-.155,4.72,oe-.135,6.03,-.29);let[K,,fe]=Re("kitchen"),L=o-.423;I(L,5.969,.72,3.13,.155),m("stone",o-.1,1.32,5.575,.05,.855,2.34),m("trim",o-.352,.064,5.575,.521,.126,2.34),m("stone",L,.919,5.575,.699,.056,2.34),m("light",o-.398,1.689,5.575,.067,.023,2.34),r&&(m("wood",o-.27,(a+2.888)/2,5.575,.383,a-2.888,2.34),m("darkwood",o-.37,2.886,5.575,.188,.013,2.34),m("brass",L-.334,.905,5.575,.018,.019,2.34));for(let D=0;D<4;D++){let P=4.7+D*.584;if(m(h?"#eae3d6":l?"#d5d9dc":ae?"sage":"wood",o-.269,2.137,P,.389,.875,.576),m("wood",o-.269,2.736,P,.389,.303,.576),m("brass",o-.479,1.885,P-.181,.029,.263,.016),D===3)continue;let X=D===0||D===2?3:1;for(let he=0;he<X;he++)m(h?"#e8dfd1":l?"#657787":"wood",o-.395,.116+(he+.5)*.775/X,P,.628,.775/X-.008,.576),m("brass",o-.735,.058+(he+1)*.775/X,P,.054,.014,.3)}m("wood",L,a/2,7.123,.685,a,.747),m(k,L-.29,1.09,7.123,.147,2.082,.7);for(let[D,P]of[[.404,.641],[1.422,1.371]])g(ve,L-.345,D,7.123,.105,P,.677),m(k,L-.406,D,7.123,.018,P-.03,.648),m(ve,L-.445,D,6.866,.058,P*.62,.023);m("brass",L-.369,2.311,7.127,.051,.019,.335),m(ve,L-.423,1.655,7.243,.02,.192,.174),m(k,L-.438,1.656,7.243,.013,.179,.159);for(let D=0;D<3;D++)m("light",L-.449,1.607+.039*D,7.255,.004,.008,.074-D*.016);g(ve,L,.95,5.219,.465,.019,.562),g(k,L,.96,5.219,.412,.008,.511),x("brass",L+.256,1.121,5.219,.039,.35,.039),x("brass",L+.148,1.284,5.219,.032,.218,.032,0,Math.PI/2),x("brass",L+.043,1.256,5.219,.036,.086,.036),Xe(L+.245,.95,4.855,"trim",.168);let Q=6.447;m(k,L,.509,Q,.636,.776,.576),m(ve,L-.322,.49,Q,.028,.62,.555),m(k,L-.341,.472,Q,.029,.453,.506),m(ve,L-.383,.672,Q,.061,.031,.491),m("trim",L-.347,.826,Q,.038,.104,.524);for(let D of[-.173,.173])x(ve,L-.385,.828,Q+D,.052,.041,.052,0,Math.PI/2);m("light",L-.371,.83,Q,.01,.013,.078),m(k,L,.966,Q,.529,.038,.564);for(let D of[-1,1])for(let P of[-1,1]){let X=L+D*.116,he=Q+P*.131;x(ve,X,.99,he,.148,.018,.148),x("trim",X,1.005,he,.115,.024,.115);for(let ye=0;ye<2;ye++)m(k,X,1.017,he,.201,.029,.013,ye*Math.PI/2)}if(x(ve,L-.107,1.11,Q+.117,.211,.157,.211),x(k,L-.107,1.198,Q+.117,.219,.022,.219),x(ve,L-.107,1.226,Q+.117,.055,.041,.055),r)for(let D of[-1,1])f("handle",ve,L-.107,1.132,Q+.117+D*.108,.072,.089,.075,Math.PI/2);m(ve,o-.371,1.716,Q,.565,.101,.588),m(k,o-.655,1.723,Q,.009,.067,.556),m("light",o-.514,1.663,Q,.063,.014,.465),g("wood",L+.141,1.135,5.8,.041,.428,.339,0,.144);for(let D=0;D<3;D++)x(D%2?"stone":"white",L-.071,1.047,5.665+D*.141,.117,.196,.117),x("wood",L-.071,1.154,5.665+D*.141,.119,.026,.119);if(fe>3){let D=o-2.452;m("wood",D,.451,5.961,.71,.894,1.363),m("stone",D,.927,5.961,.839,.067,1.504);for(let P=0;P<2;P++)m("stone",D,.46,5.24+P*1.436,.838,.916,.068);if(I(D,5.961,.83,1.5,.14),qe(ke,D,.963,5.928,.346,.122,.346),r){for(let P=0;P<23;P++)m(ue?"darkwood":"wood",D-.368,.45,5.315+.0585*P,.035,.855,.039);m("brass",D-.368,.054,5.96,.046,.028,1.345),Ce(D+.085,5.439,.314,.961),m("darkwood",D,.974,6.39,.362,.026,.27,.13),x(Te,D-.032,1.04,6.395,.103,.11,.103),x("darkwood",D-.032,1.096,6.395,.091,.003,.091),f("handle",Te,D-.032,1.04,6.445,.078,.087,.078,Math.PI/2),x(Te,D-.032,.993,6.395,.159,.011,.159),x(ve,D+.091,1,6.369,.009,.179,.009,0,0,Math.PI/2),S(ve,D+.091,1,6.459,.037,.012,.056)}if(Fe){let P=function(X,he,ye,be,ze,Se){let j=be?.074:.095;Fe.place(be?"lemon":"apple",D+X,he,5.928+ye,j,be?.105:.086,j,ze,Se)};G(D,5.928,.54,.54,.962),P(0,.979,0,!1,.78,-.02);for(let X=0;X<6;X++){let he=X*Math.PI/3;P(.096*Math.cos(he),.993,.096*Math.sin(he),X%2===1,-he,.12*(X%3-1))}for(let X=0;X<3;X++){let he=(X*2+.5)*Math.PI/3;P(.056*Math.cos(he),1.054,.056*Math.sin(he),X===1,-he,-.22)}}else for(let P=0;P<6;P++)S(r?P%2?"#da7e17":"#86a12f":P%2?"rust":"sage",D+.089*Math.cos(1.26*P),1.083+(P===5?.103:0),5.928+.082*Math.sin(1.26*P),.104,.119,.105);E(D,5.96,a,2.173,.308)}F("kitchen",K+.1,fe>3?6.992:6.753,o-.48,5.84,fe>3?-.145:-.242),W(o-1.23,2.12,5.4,4.9);let[de,,xe]=Re("entry"),le=de+xe*.465;m("darkwood",le,1.228,9.886,1.196,2.455,.138),m("wood",le,1.186,9.799,1.031,2.361,.053);for(let D=0;D<6;D++)m("darkwood",le+.47-D*.044,1.186,9.765,.017,2.36,.026);m("brass",le-.393,1.085,9.748,.061,.296,.053),m("brass",le-.303,1.097,9.706,.206,.031,.039),x("brass",le,1.537,9.766,.038,.021,.038,0,0,Math.PI/2),m("stone",le,.008,9.69,1.178,.016,.176),m("cloth",le,.007,8.84,1.022,.014,1.258);for(let D of[-1,1])m("sage",le,.015,8.84+D*.552,.965,.003,.071);dt(de+.092,8.597,1.214,1.227,2.201,Math.PI/2),m("wood",o-.28,.51,8.79,.39,.815,1.51),I(o-.28,8.79,.39,1.51),m("darkwood",o-.277,.051,8.79,.32,.102,1.454),m("stone",o-.29,.94,8.79,.42,.055,1.55);for(let D=0;D<3;D++)m("wood",o-.48,.508,8.298+D*.492,.034,.805,.485),m("brass",o-.516,.824,8.298+D*.492,.041,.017,.214);Ie(o-.309,.969,8.411,.13),qe(ke,o-.318,.969,8.801,.235,.069,.235),Ce(o-.293,9.273,.539,.969),E(le,8.649,a,2.414,.311),M(o-.095,1.79,8.78,1.04,.84,"east",-Math.PI/2),F("entry",de+xe*.305,7.653,le+.154,9.691,-.149),W(de+xe*.56,2.28,8.51,7,4.3,!0);function ne(D,P,X){let he=D+X-.84,ye=he-.56;R((D+ye)/2,P,ye-D,.13,a),R(D+X-.135,P,.27,.13,a),m("white",he,(a+2.39)/2,P,1.18,a-2.39,.14);for(let be of[-1,1])m("wood",he+be*.55,1.2,P,.065,2.4,.186);return m("wood",he,2.36,P,1.18,.11,.184),m("white",he-.767,1.143,P+(P===4?.073:-.073),.144,.104,.021),m("brass",he-.767,1.143,P+(P===4?.088:-.088),.057,.058,.016),he}for(let D of n.rooms.filter(P=>P.media==="bath")){let[P,X,he]=pe(D),ye=ne(P,X,he);R(P,X+1.25,.12,2.5,a,"stone"),R(P+he,X+1.25,.12,2.5,a,"stone"),m("stone",P+he/2,a/2,9.91,he,a,.06),m("marble",P+he/2,.012,8.75,he-.1,.023,2.4);let be=he<2.5,ze=D.id==="shower",Se=P+(be?1.395:he/2+.036),j=be?1.021:he-1.936,we=ze?"darkwood":"wood";for(let mt=1;mt<5;mt++)m("#b5a18d",P+he*.5,mt*.612,9.873,he-.145,.005,.014);for(let mt of[-1,1]){let an=mt<0?P+.061:P+he-.061;for(let cn=1;cn<5;cn++)m("#b5a18d",an,cn*.612,8.741,.004,.003,2.26);for(let cn=1;cn<4;cn++)m("#b5a18d",an,a*.5,7.5+cn*.612,.004,a,.003)}m(we,Se,.486,9.618,j,.494,.449),m("trim",Se,.486,9.394,j-.01,.489,.013);for(let mt of[.365,.617]){m(we,Se,mt,9.376,j,.236,.048);for(let an of[-.124,.124])x("brass",Se+an,mt+.027,9.335,.016,.042,.016,0,0,Math.PI/2);x("brass",Se,mt+.027,9.314,.016,.314,.016,0,Math.PI/2)}m(ze?"marble":"stone",Se,.781,9.616,j+.038,.093,.536),G(Se,9.591,j*1.8,.998,.026),I(Se,9.61,j,.536),c&&!ze?dt(Se,9.853,1.761,.98,.98,Math.PI,!0):dt(Se,9.853,1.761,j-.047,1.161,Math.PI),Xe(Se-.346,.83,9.671,"trim"),Xe(Se-.423,.83,9.553,Te,.148);for(let mt=0;mt<3;mt++){let an=Se+.373+(mt===1?.006:0),cn=.861+.056*mt,eo=mt===1?"sage":"cloth";g(eo,an,cn,9.572,.172,.061,.288);for(let C of[-1,1])g(eo,an,cn+.013*C,9.434,.169,.025,.024)}for(let mt of[-1,1]){let an=Se+mt*.5*j;x("brass",an,1.721,9.756,.044,.781,.044),x("light",an,1.735,9.756,.048,.682,.048);for(let cn of[-.301,.301])x("brass",an,1.735+cn,9.829,.022,.135,.022,0,0,Math.PI/2);r&&W(an,1.603,9.634,1.19,1.28,!0)}let Be=P+(be?.463:he-.462);m("stone",Be,.542,9.786,.684,1.085,.188),m("marble",Be,1.104,9.775,.695,.046,.216),m(ve,Be,.896,9.677,.247,.154,.03);for(let mt of[-1,1])x("brass",Be+.05*mt,.894,9.655,.076+.013*mt,.017,.076+.013*mt,0,0,Math.PI/2);g(Te,Be,.294,9.567,.335,.255,.292),qe(ke,Be,.154,9.422,.393,.278,.546),S(Te,Be,.445,9.422,.392,.05,.539),I(Be,9.505,.382,.687,.139),G(Be,9.431,.719,.913,.028);let rt=be?.793:.904,Tt=be?1.331:1.54,rn=be?9.022:9.852,on=P+.079+rt/2,Dn=rn-Tt/2;m("marble",on,.051,Dn,rt,.052,Tt),m(ve,on,.078,rn-.174,.433,.005,.031),m("glass",P+.08+rt,1.129,Dn+.207,.019,2.111,Tt-.414);for(let mt of[rn,rn-Tt+.414])m("brass",P+.08+rt,1.129,mt,.023,2.127,.024);m("brass",P+.08+rt,2.188,Dn+.207,.028,.028,Tt-.407),m("brass",P+.08+rt,1.039,rn-Tt+.485,.046,.275,.026),I(on,Dn,rt,Tt,.093);let Ln=rn-.557;x("brass",P+.156,1.632,Ln,.028,1.272,.028),x("brass",P+.336,2.249,Ln,.03,.394,.03,0,Math.PI/2),x("brass",on,2.216,Ln,.332,.049,.332),x(ve,on,2.188,Ln,.309,.013,.309),x("brass",P+.17,1.039,Ln,.061,.312,.061,0,0,Math.PI/2),m("marble",P+.168,1.414,Ln-.392,.206,.034,.364);for(let mt=0;mt<3;mt++)Xe(P+.171,1.432,Ln-.5+mt*.101,mt===1?"white":"trim",.177+mt*.032);pt.bath(P,Se,P+he-.139,Ln,rn,on),m("cloth",Se,.031,8.906,j-.038,.012,.593),F(D.id,ye+(be?.209:.135),7.82,ze?on+.186:Se-.143,ze?Ln:9.423,-.287),W(ye,2.38,8.77,be?5.3:6.5,4,!0)}for(let D of n.rooms.filter(P=>["main","second","third","fourth"].includes(P.id))){let[P,,X]=pe(D),he=ne(P,4,X);R(P,2,.12,4,a),H(P,0,X,!0,a),m("wood",P+X*.5,.28,.05,X,.56,.12),m("floorboards",P+X*.5,.007,2,X-.1,.013,3.95),m("cloth",P+1.98,.016,2,2.5,.005,3.12);for(let j of[-1,1])for(let we of[.043,.098])m("sage",P+1.98+j*(1.25-we),.019,2,.016,.001,3.12-2*we),m("sage",P+1.98,.019,2+j*(1.56-we),2.5-2*we,.001,.016);if(r)m("white",P+X/2,a-.05,.225,X,.1,.44),m("trim",P+X/2,a-.108,.186,X-.17,.018,.027),m("marble",P+X/2,.554,.083,X-.14,.028,.161),f("drape","cloth",P+X-.415,(a-.076)/2,.186,.197,a-.164,.68,-Math.PI/2),f("drape","cloth",P+.417,(a-.076)/2,.212,.174,a-.164,.712,-Math.PI/2);else for(let j=0;j<9;j++)x("cloth",P+X-.11-j*.071,a/2,.17+.05*Math.sin(j*1.8),.148,a-.05,.115);let ye=l&&D.id==="fourth";ye&&(dt(P+1.719,3.907,1.625,1.124,1.124,Math.PI,!0),m("wood",P+1.719,.892,3.831,1.578,.121,.206),m("brass",P+1.719,.954,3.831,1.578,.007,.206),Xe(P+1.285,.958,3.816,Te,.136),Xe(P+1.413,.958,3.831,"brass",.092),Ce(P+2.299,3.824,.324,.958),I(P+1.719,3.831,1.578,.206,.085));let be=P+.15;m(ye?"#a0c3b4":D.id==="third"?"darkwood":"wood",be,1.025,2,.16,2.05,3.3),m("light",be+.02,2.07,2,.18,.026,3.28);for(let j of[-1,1])m("brass",be+.091,1.03,2+j*1.578,.019,2.037,.021);let ze=ye?"#bfddca":D.id==="second"?"sage":r&&D.id==="main"?"velvet":"cloth";if(h&&D.id==="main")for(let j=0;j<11;j++)for(let we=0;we<5;we++){let Be=.75+j*.25,rt=.519+we*.231;g("velvet",be+.105,rt,Be,.15,.231,.25),j<10&&we<4&&S("brass",be+.153,rt+.115,Be+.125,.018,.019,.019)}else for(let j=0;j<10;j++){let we=u?.357*Math.sqrt(1-((j-4.5)/5)**2):0;g(ze,be+.1,.945+we/2,.785+.27*j,.13,1.096+we,.264)}for(let j=0;j<40;j++){let we=u?.146:.51;m(ye?"#accfc0":"wood",be+.095,2.025-we/2,.438+j*.08,.042,we,.036)}for(let j of D.id==="third"?[1.28,2.68]:[2]){let we=D.id==="third"?1:D.id==="main"?1.93:1.62;G(P+1.4,j,3.44,we*1.72,.022),m("darkwood",P+1.28,.089,j,1.93,.146,we-.207),m("wood",P+1.28,.273,j,2.15,.326,we);for(let rt of we>1?[-.25,.25]:[0])m("darkwood",P+2.369,.267,j+we*rt,.032,.23,we>1?we/2-.062:we-.069),m("brass",P+2.394,.334,j+we*rt,.028,.018,.233);g("white",P+1.33,.49,j,2.09,.25,we);let Be=l?{main:5401482,second:11243906,third:4414843,fourth:6787716}[D.id]:h&&D.id==="fourth"?8825792:D.id==="third"?6716297:D.id==="main"?ae?3039570:ue?9717031:9204317:12089430;pt.bed(P,j,we,Be),I(P+1.34,j,2.25,we+.14)}if(D.id!=="third"){for(let j of[.72,3.31]){x("darkwood",P+.59,.329,j,.417,.53,.417);for(let we=0;we<42;we++){let Be=we*Math.PI/21;m("wood",P+.59+.212*Math.sin(Be),.331,j+.212*Math.cos(Be),.023,.505,.023,Be)}x("brass",P+.59,.068,j,.401,.062,.401),x("brass",P+.59,.593,j,.467,.031,.467),x("marble",P+.59,.624,j,.493,.038,.493),I(P+.59,j,.464,.464,.083),pt.pendant(P+.58,j,a,1.525),r&&W(P+.731,1.31,j,1.69,1.72,!0)}Ie(P+.59,.644,3.31,.131),Ce(P+.59,.72,.334,.644)}else pt.pendant(P+.609,1.98,a,1.626),r&&W(P+.78,1.397,1.98,2.17,1.76,!0),x("wood",P+.623,.311,1.98,.273,.598,.273),x("brass",P+.623,.62,1.98,.284,.03,.284);m(ye?"#89aa99":"wood",P+X-.32,a/2,2,.47,a,1.56),I(P+X-.32,2,.48,1.57);for(let j=0;j<3;j++){if(m(ye?"#a9cdbf":l&&D.id==="main"?"wood":"darkwood",P+X-.568,a*.505,1.485+j*.515,.035,a*.974,.504),ye){let we=P+X-.592,Be=1.485+j*.515;for(let rt of[-1,1])m("#d7e8dc",we,1.32,Be+rt*.19,.018,2.32,.012);m("#d7e8dc",we,.16,Be,.018,.012,.39);for(let rt=0;rt<18;rt++){let Tt=(rt+.5)*Math.PI/18;m("#d7e8dc",we,2.48+.19*Math.sin(Tt),Be+.19*Math.cos(Tt),.018,.034,.012,0,0,-Tt)}}m("brass",P+X-.619,1.288,1.613+j*.515,.059,.72,.019)}if(D.id==="second"){let j=P+X-.353;m("wood",j,.744,.693,.563,.064,.991);for(let we of[.257,1.139])m("wood",j,.378,we,.56,.72,.041);I(j,.693,.55,.991,.105),m(ve,j-.053,.79,.587,.225,.017,.323),m(k,j+.079,.896,.587,.021,.198,.321,0,-.2),Ie(j,.779,.995),x("darkwood",j-.537,.239,.723,.084,.426,.084),x("brass",j-.537,.034,.723,.34,.04,.34),g("sage",j-.537,.49,.723,.392,.123,.382),I(j-.537,.723,.373,.373,.113),E(j,.863,a,1.54,.19)}if(X>5){Ce(P+X-.664,.52,1.21),I(P+X-.664,.52,.524,.524,.106);let j=P+2.932;for(let we of[-1,1]){for(let Be of[-1,1])x("darkwood",j+.182*Be,.226,2+.628*we,.048,.327,.048),x("brass",j+.182*Be,.054,2+.628*we,.048,.066,.048);x("brass",j,.118,2+.628*we,.016,.361,.016,0,Math.PI/2)}g("darkwood",j,.369,2,.47,.048,1.414),g("brass",j,.392,2,.472,.009,1.416);for(let we=-4;we<=4;we++)g("cloth",j,.458,2+we*.159,.506,.131,.158);I(j,2,.51,1.443,.144),Ie(j,.524,2.372,.118),M(P+X*.55,1.58,3.9,1.74,1.1,r?"north":"south",Math.PI)}F(D.id,Math.min(he-.105,P+5.26),3.42,P+1.37,1.764,X>5?-.175:-.211);let Se=P+X*(D.id==="second"?.625:.68);F(D.id+"-view",Se,.636,Se,-5,-.09),W(P+1.55,2.46,2.43,4,6,!0)}let _e=ge();return Fe?.fill(),_e}function s_(s,e){let t=new $t(6,13.5),n={name:"PoolWater",uniforms:{...yn.ReflectorShader.uniforms,textureMatrix:{value:new Ke},time:{value:0}},vertexShader:`
      uniform mat4 textureMatrix;
      varying vec4 reflection;
      varying vec3 point;
      void main(){
        point=(modelMatrix*vec4(position,1.)).xyz;
        reflection=textureMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
      }`,fragmentShader:`
      uniform float time;
      uniform sampler2D tDiffuse;
      varying vec4 reflection;
      varying vec3 point;
      void main(){
        vec2 p=point.xz;
        vec3 eye=normalize(cameraPosition-point);
        // Intersecting shallow waves bend both the mirrored room and the
        // view through the water to the blue mosaic lane markers.
        vec2 slope=vec2(sin(9.4*p.y+4.1*p.x+time),cos(13.8*p.x-9.2*p.y+time*.8));
        slope+=.57*vec2(cos(31.*p.x+13.*p.y-2.1*time+slope.x),sin(22.*p.y+17.*p.x+time+slope.y));
        slope+=.31*vec2(sin(41.*p.y+15.*p.x+slope.y),cos(38.*p.x-33.*p.y+slope.x));
        vec3 normal=normalize(vec3(.037*slope.x,1.,.055*slope.y));
        float grazing=1.-clamp(dot(eye,normal),.0,1.);
        vec2 uv=clamp(reflection.xy/max(.00001,reflection.w)+slope*vec2(.008,.018),.002,.998);
        vec3 sky=${e.reflections?"texture2D(tDiffuse,uv).rgb":"vec3(.42,.6,.7)*(.8+.27*sin(22.*p.x+2.*slope.x))"};
        vec2 dist=vec2(3.,6.75)-abs(p-vec2(5.2,9.));
        float edge=smoothstep(0.,1.4,min(dist.x,dist.y));
        vec2 refracted=p-.64*eye.xz+.037*slope;
        vec2 tiled=refracted*8.;
        vec2 tile=fract(tiled)-.5;
        vec2 blend=fwidth(tiled);
        vec2 grid=smoothstep(.46-blend*.5,.48+blend*.5,abs(tile));
        float lanes=1.-smoothstep(.025,.11,abs(abs(refracted.x-5.2)-1.5));
        float glow=sin(9.*p.x+14.*p.y+slope.x)+cos(14.*p.x-7.*p.y+1.5*slope.y);
        vec3 base=mix(vec3(.042,.40,.46),vec3(.009,.205,.258),edge);
        base*=1.-.35*lanes+.068*max(grid.x,grid.y)+.11*glow;
        base+=vec3(.027,.102,.103)*smoothstep(1.5,2.,glow);
        vec3 reflected=mix(base,sky,.109+.82*pow(grazing,3.3));
        float glint=pow(max(0.,dot(normal,normalize(eye+normalize(vec3(-1.,.42,-.4))))),250.);
        gl_FragColor=vec4(reflected+vec3(1.,.92,.79)*glint,1.);
        #include <colorspace_fragment>
      }`},i=e.ultra?1024:512,r=e.reflections?new yn(t,{shader:n,textureWidth:i,textureHeight:i,multisample:0,clipBias:.001}):new ut(t,new Rt(n));r.position.set(5.2,-.057,9),r.rotation.x=-Math.PI/2,r.layers.set(1);let o=r.onBeforeRender;r.onBeforeRender=function(...a){e.reduced||(this.material.uniforms.time.value=performance.now()*64e-5),o.apply(this,a)},s.add(r)}function Of(s,e,t){let{root:o,box:a,round:c,cyl:l,orb:h,shade:u,plant:d,windowWall:p,environment:_,wall:m,block:g,stop:f,light:y,downlights:S,fixture:x,finish:M}=$s(s,19,18,{...e,u:null},t),b=new bt({color:11384763,specular:16578798,shininess:76}),A=new bt({color:3422268,specular:6512729,shininess:24}),O=Math.PI/2;_(["north","east","south","west"],.01,.95);let v=(R,I,H,G)=>a("stone",R,-.123,I,H,.246,G);v(6.3,1.125,12.6,2.25),v(6.3,16.875,12.6,2.25),v(1.1,9,2.2,13.5),v(10.4,9,4.4,13.5),a("floorboards",15.8,-.1,9,6.4,.2,18);for(let R of[2.04,8.36]){a("marble",R,.003,9,.32,.038,13.51);for(let I=0;I<=18;I++)a("trim",R,.022,2.25+.75*I,.319,.001,.006)}for(let R of[2.09,15.91]){a("marble",5.2,.003,R,6.64,.038,.32);for(let I=-4;I<=4;I++)a("trim",5.2+.75*I,.022,R,.006,.001,.319)}g(5.2,9,6,13.5,.18),s_(o,e);for(let R of[12.47,13.05]){let I=new Ii([[8.47,0],[8.47,.39],[8.41,.6],[8.24,.69],[8.04,.63],[7.91,.45],[7.86,-.24]].map(([G,ee])=>new z(G,ee,R))),H=new ut(new Zi(I,29,.024,10,!1),b);H.castShadow=H.receiveShadow=!0,o.add(H),l(b,8.47,.032,R,.126,.026,.126)}g(8.29,12.76,.45,.61),p(0,0,19,!0,4.4),p(0,0,18,!1,4.4),m(19,9,.16,18,4.4,"white"),m(9.5,18,19,.16,4.4,"stone"),a("white",9.5,4.4+.08,9,19,.16,18);for(let R=0;R<74;R++){let I=.13+R*.243;for(let[H,G]of[[1.26,2.52],[10.16,4.87]])a("wood",H,4.4-.115,I,G,.218,.106)}for(let R of[2.57,7.67])a("darkwood",R,4.4-.147,9,.13,.291,18),a("light",R,4.4-.297,9,.071,.012,17.85);for(let R=0;R<4;R++){let I=2.25+4.5*R;a("white",5.12,4.4-.072,I,4.96,.14,4.4),a("brass",5.12,4.4-.155,I,4.94,.024,.016)}for(let R of[1.9,6.35,10.81,15.26])m(.21,R,.42,.47,4.4,"marble"),a("brass",.43,4.4/2,R,.016,4.4,.049),a("light",.438,2.15,R,.025,1.72,.041);for(let R of[.76,9.4,11.8])for(let I of[.73,17.24])d(R,I,1.79),g(R,I,.78,.78);p(12.6,0,9.6,!1,4.4,4.8),g(12.6,1.85,.1,3.7),g(12.6,7.75,.1,3.7),m(15.8,9.6,6.4,.176,4.4,"white");for(let R of[11.225,16.375])m(12.6,R,.18,3.25,4.4,"wood");a("wood",12.6,3.7,13.8,.18,1.4,2.15);for(let R of[12.84,14.76])a("brass",12.6,1.5,R,.212,3,.042);for(let R of[11.225,16.375]){for(let I=-16;I<=16;I++)a("darkwood",12.481,2.2,R+I*.092,.069,4.4,.041);a("light",12.422,2.22,R,.045,1.53,.046)}S(19,9.45,4.4);for(let R of[2.1,6.65,11.1,15.6])y(10.9,3.05,R,9.1,5),x(11.52,R,4.4-.22,2.74,.39);function T(R,I,H,G=0){l("cloth",R,I,H,.149,.49,.149,G,0,O),l("sage",R,I,H,.15,.09,.15,G,0,O)}function E(R,I,H){l("glass",R,I+.105,H,.071,.21,.071),l("#b6d1cc",R,I+.083,H,.065,.155,.065),l(b,R,I+.224,H,.04,.034,.04)}for(let R of[2.52,5.48,8.44,11.4,15.6]){g(11.06,R,2.14,.843),u(11.06,R,3.11,1.58);for(let H of[-1,1])a("darkwood",11.04,.178,R+H*.342,1.96,.296,.069);c("wood",11.06,.318,R,2.14,.13,.84),c("cloth",10.658,.452,R,1.33,.151,.8),c("cloth",11.674,.637,R,.81,.149,.8,0,.513),c("sage",11.858,.836,R,.219,.122,.64,0,.515),T(10.243,.598,R);let I=R+.763;l("brass",10.69,.04,I,.409,.08,.409),l("brass",10.69,.285,I,.04,.49,.04),l("marble",10.69,.534,I,.485,.061,.485),E(10.68,.565,I),g(10.69,I,.43,.43,.142)}f("pool",5.62,17.17,4.67,4.03,-.18);function F(R){g(R,1.78,.87,2.16),u(R,1.78,1.54,2.86),c(A,R,.13,1.78,.895,.2,2.06),a("#1c2228",R,.233,1.78,.637,.034,1.98),c(A,R,.306,1.78-.868,.86,.18,.41),l(A,R,.175,1.78+.965,.17,.842,.17,0,O);for(let H of[-1,1])a(b,R+H*.377,.24,1.78,.031,.026,1.85),c(A,R+H*.391,.772,1.78-.612,.085,1.26,.128,0,0,.185),c(A,R+H*.391,1.115,1.78-.216,.072,.079,.593,0,0,-.159),l(b,R+H*.391,1.102,1.78-.117,.073,.154,.073,0,0,O-.159),l("#b6b4a8",R+H*.263,1.071,1.78-.457,.096,.106,.096);c(A,R,1.106,1.78-.462,.816,.09,.265),c(A,R,1.349,1.78-.44,.509,.377,.081,0,0,-.24),a("#0c1f28",R,1.349,1.78-.39,.465,.301,.012,0,0,-.24);for(let H=-9;H<=9;H++){let G=.051+.048*Math.sin(H*.57);a("#65adae",R+.021*H,1.306+G/2,1.78-.37-.119*G,.012,G,.005,0,0,-.24)}a("light",R,1.437,1.78-.403,.302,.009,.009,0,0,-.24),l("#ad392c",R,1.174,1.78-.409,.082,.047,.082)}for(let R of[13.93,15.83,17.73])F(R);d(18.29,3.57,1.6),g(18.29,3.57,.742,.742),a("#393d41",16.1,.009,7.05,5.44,.013,4.27);for(let R=0;R<2;R++){let I=6.31+R*1.68;g(15.63,I,1.59,.53);for(let H of[-1,1])c(A,15.63+H*.535,.067,I,.072,.08,.519),a(b,15.63+H*.537,.244,I,.084,.369,.107);a(A,15.61,.352,I,1.39,.074,.089),c("trim",15.157,.462,I,.477,.137,.411),c("trim",15.948,.624,I,1.047,.131,.411,0,.306)}for(let R of[4.88,8.82])g(18.4,R,.79,.15),a(A,18.4,.035,R,.78,.07,.11),c(A,18.445,.655,R,.1,1.35,.12,0,.182);g(18.4,6.85,.79,3.95);for(let R=0;R<3;R++){let I=18.248+R*.115,H=.456+R*.408;for(let G of[-1,1])a(A,I+G*.13,H-.041,6.85,.118,.086,4.05);for(let G=-5;G<=5;G++){let ee=6.85+G*.351,W=.165+.055*R+.006*G;l(b,I,H+W/2,ee,.041,.42,.041,0,O);for(let ce of[-1,1])l(A,I+ce*.137,H+W/2,ee,W,.161,W,0,O),l(b,I+ce*.221,H+W/2,ee,W*.39,.011,W*.39,0,O)}}for(let R=0;R<54;R++)a("wood",13.04+R*.107,2.24,9.473,.063,4.31,.093);for(let R of[14.5,17.25])y(R,3.51,6.52,13,6);f("gym",13.41,5.7,16.55,1.46,-.174),a("wood",15.8,3.348,13.8,6.4,.23,8.4),a("darkwood",15.8,3.193,13.8,5.76,.13,7.76);for(let R of[12.945,18.65])a("light",R,3.112,13.8,.035,.032,7.75);for(let R of[9.977,17.623])a("light",15.8,3.112,R,5.73,.032,.035);for(let R=0;R<75;R++)a("wood",18.868,1.625,9.775+R*.109,.11,3.25,.065);for(let[R,I,H]of[["light",18.761,1.86],["brass",18.73,1.792],["marble",18.681,1.731]])l(R,I,1.815,13.8,H,.081,H,0,O);for(let R of[11.65,15.95]){g(16.088,R,2.165,.946),u(16.088,R,3.525,1.893),a("darkwood",16.085,.329,R,1.769,.586,.684),a("brass",16.085,.055,R,1.805,.047,.717),c("cloth",16.088,.699,R,2.149,.244,.939),c("sage",16.531,.821,R,.612,.025,.968),c("cloth",16.85,.899,R,.464,.161,.63),T(15.399,.898,R);for(let I=0;I<3;I++)h("trim",16.32+.077*I,.872,R-.22+.14*I,.11,.071,.137),x(17.96+.188*I,R-.11+I*.19,3.14,2.28+.23*I,.26-.033*I);y(17.642,2.443,R,7.44,4.4),d(13.7,R,1.57),g(13.7,R,.733,.733)}for(let R of[10.414,17.186])d(18.144,R,1.518),g(18.144,R,.686,.686);g(18.22,13.8,.722,5.49),a("darkwood",18.221,.344,13.8,.645,.57,5.49),a("marble",18.221,.644,13.8,.723,.087,5.46),a("light",17.896,.553,13.8,.008,.026,5.325);for(let R of[11.6,16])for(let I=-1;I<=1;I++){let H=.798+I*.021;l("cloth",18.05,H,R+I*.175,.121,.217+.042*I,.121),h("opal",18.05,H+.156+I*.021,R+I*.175,.029,.071,.032)}return l("brass",18.245,.724,13.8,.515,.072,.515),l("stone",18.245,.821,13.8,.474,.18,.474),l("#8fb2a9",18.245,.913,13.8,.432,.008,.432),y(17.601,1.702,13.8,4.95,3.7),y(14.315,2.803,13.8,6.41,5.79),f("spa",13.03,12.77,17.387,15.48,-.154),M()}function Bf(s,e,t){if(e.estate&&["pool","gym","spa"].includes(e.a.id))return Of(s,e,t);let n=e.a.id==="roof",{box:i,round:r,mesh:o,orb:a,cyl:c,art:l,sofa:h,table:u,plant:d,fixture:p,stop:_,wall:m,block:g,windowWall:f,shade:y,environment:S,light:x,downlights:M,finish:b}=$s(s,16,17,{...e,u:null},t),A=4.7;S(n?["north","east","south","west"]:["park","east","garden","park"],n?.09:-.055,n?.83:1.04),i("stone",8,-.13,8.5,16,.26,17);for(let v=1;v<17;v++)i("#ae9780",8,.003,v,16,.004,.007),i("#ae9780",v,.003,8.5,.007,.004,17);function O(v,T){for(let E of[-3,3])for(let F of[-2.8,2.8])i("wood",v+E,1.58,T+F,.2,3.16,.2),g(v+E,T+F,.2,.2);for(let E=-10;E<=10;E++)i("wood",v+E*.34,3.25,T,.136,.25,6.6);for(let E of[-2.8,2.8])i("darkwood",v,3.1,T+E,6.96,.23,.22);h(v,T+2.05,3.1),h(v,T-2.05,3.1,-1),u(v,T,1.36)}if(n){for(let v=0;v<2;v++){let T=v?15.95:.05,E=v?16.95:.05;i("trim",T,1.17,8.5,.08,.05,17),i("glass",T,.57,8.5,.035,1.13,17),i("trim",8,1.17,E,16,.05,.08),i("glass",8,.57,E,16,1.13,.035);for(let F=0;F<17;F+=1.5)i("trim",T,.55,F,.055,1.1,.052),i("trim",F,.55,E,.055,1.1,.052)}O(5,7);for(let v=0;v<12;v++)d(14.96,v+2,1.32+v%3*.35),d(1+v,15.92,1.26+v%4*.19);g(14.96,7.4,1.1,13),g(6,15.92,14,1.5);for(let v=0;v<5;v++){let T=3+2*v;i("wood",T,.24,1.53,.9,.29,2),r("cloth",T,.47,1.53,.89,.18,1.98),r("sage",T,.63,2.14,.78,.21,.57),g(T,1.53,.96,2)}_("roof",10.25,10.47,4.2,6.35,-.11),_("skyline",1.11,5.65,-10,5.4,-.1),_("lounge",3.55,7.84,6.2,6.4,-.16)}else{i("white",8,A+.1,5,16,.2,10),M(16,10,A),m(8,0,16,.18,A,"stone"),m(16,5,.19,10,A,"wood"),f(0,0,10,!1,A),f(0,10,16,!0,A,8),g(3.4,10,6.8,.1),g(12.6,10,6.8,.1);for(let v of[1,5,11,15])m(v,9.92,.32,.39,A,"stone");for(let v=0;v<96;v++)i("wood",1+v*.083,A*.5,.22,.047,A,.18);l(4.95,2.5,.36,3.6,1.72,"west"),i("marble",5.5,.64,2.14,5.72,1.19,1.11),i("light",5.5,.14,2.14,5.76,.09,1.15),i("stone",5.5,1.24,2.14,5.81,.12,1.19),g(5.5,2.14,5.8,1.21),d(3.46,2.21,.7,1.3);for(let v=0;v<12;v++)p(5+Math.cos(v*2.4)*2.1,3+Math.sin(v*2.4)*.79,A,2.77+v%5*.3,.29);for(let v of[11.03,14.04]){i("marble",v,1.52,.16,2.5,3.04,.19);for(let T of[-1,1])i("brass",v+.526*T,1.37,.29,1.04,2.74,.1);i("trim",v,3.23,.18,.57,.2,.12),i("light",v,3.25,.27,.23,.049,.06),i("trim",v+1.36,1.27,.18,.16,.64,.111),c("light",v+1.36,1.27,.26,.07,.02,.07,0,0,Math.PI/2),x(v,3.6,1.33,13,6)}for(let v of[1.01,9.1,15.4])d(v,1,2.07);h(3.1,8.44,3.26),u(3.1,7,1.3),h(12.65,8.44,3.4),u(12.65,7,1.3);for(let v of[3,7,12])x(v,3.35,3.5,15,8);for(let v=0;v<15;v++){d(.6+v,16.25,1.05+v%4*.33);for(let T of[1,14.97])d(T,10.9+v*.38,.82+v%4*.36)}g(8,16.25,15,.96);for(let v of[1,15])g(v,13.4,1.1,6);for(let v of[2.2,5.95,10.3,13.68])for(let T of[11.54,15.31])d(v,T,1.62),g(v,T,.77,.77);for(let v of[4.25,11.86]){i("wood",v,.46,15.12,2.44,.14,.61),g(v,15.12,2.53,.76);for(let T of[-1,1])i("stone",v+T*.91,.24,15.12,.19,.48,.58)}_("lobby",7.93,8.48,5.3,1.6,.01),_("lifts",10.25,4.12,12.7,.1,-.03),_("garden",7.96,12.64,3,14.1,-.05),_("bench",3.35,13.61,8,10.3,-.025)}return b()}var cs=(s,e)=>Math.hypot(s.x-e.x,s.z-e.z),jr=(s,e,t)=>Math.max(e,Math.min(s,t)),zf=s=>Math.atan2(Math.sin(s),Math.cos(s)),sc=s=>s*s*(3-2*s),$r=(s,e,t)=>s+(e-s)*t;function kf(s){let t=Math.min(s,1-s)/.22;if(t>=1)return(s-.22/2)/(1-.22);let n=.22*t*t*t*(1-t/2)/(1-.22);return s>.5?1-n:n}function Vf(s,e,t){let n=[s,...t],i=[0];for(let f=1;f<n.length;f++)i.push(i[f-1]+cs(n[f-1],n[f]));let r=i.at(-1),o=f=>{let y=1;for(;y<i.length-1&&f>i[y];)y++;let S=(f-i[y-1])/(i[y]-i[y-1]||1);return{x:$r(n[y-1].x,n[y].x,S),z:$r(n[y-1].z,n[y].z,S)}},a=144,c=new Float64Array(a+1),l=s.yaw+zf(e.yaw-s.yaw),h=e.keepHeading?0:sc(jr((r-.65)/1.85,0,1)),u=s.yaw;for(let f=0;f<=a;f++){let y=f/a,S=r*kf(y),x=o(Math.max(0,S-.54)),M=o(Math.min(r,S+1.08));cs(x,M)>.01&&(u+=zf(Math.atan2(x.x-M.x,x.z-M.z)-u));let b=$r(s.yaw,l,sc(y)),A=h*sc(Math.min(1,y/.34,(1-y)/.4));c[f]=b+A*jr(u-b,-1.55,1.55)}let d=new Float64Array(a+1);d[0]=s.yaw,d[a]=l;for(let f=1;f<a;f++){let y=Math.min(11,f,a-f);for(let S=-y;S<=y;S++)d[f]+=c[f+S]*(y+1-Math.abs(S));d[f]/=(y+1)**2}let p=new Float64Array(a+1),_=jr(470+r*362,780,6100);for(let f=1;f<=a;f++)p[f]=p[f-1]+Math.max(_/a,Math.abs(d[f]-d[f-1])*390);let m=p[a];function g(f,y){let S=f*m,x=1;for(;x<a&&p[x]<S;)x++;let M=(S-p[x-1])/(p[x]-p[x-1]),b=(x-1+M)/a,A=o(r*kf(b));y.x=A.x,y.z=A.z,y.yaw=$r(d[x-1],d[x],M),y.pitch=$r(s.pitch,e.pitch,sc(b))}return{duration:m,sample:g}}function Hf({width:s,depth:e,blocks:t}){let n=(d,p)=>d>.27&&p>.27&&d<s-.27&&p<e-.27&&!t.some(([_,m,g,f])=>d>=_&&d<=g&&p>=m&&p<=f);function i({x:d,z:p}){if(n(d,p))return{x:d,z:p};let _=[jr(d,.3,s-.3)],m=[jr(p,.3,e-.3)];for(let[y,S,x,M]of t)_.push(y-.03,x+.03),m.push(S-.03,M+.03);let g,f=1/0;for(let y of _)for(let S of m){let x=(d-y)**2+(p-S)**2;x<f&&n(y,S)&&(g={x:y,z:S},f=x)}return g}function r(d,p){let _=p.x-d.x,m=p.z-d.z;for(let[g,f,y,S]of t){if(d.x<g&&p.x<g||d.x>y&&p.x>y||d.z<f&&p.z<f||d.z>S&&p.z>S)continue;if(!_||!m)return!1;let x=((_>0?g:y)-d.x)/_,M=((_>0?y:g)-d.x)/_,b=((m>0?f:S)-d.z)/m,A=((m>0?S:f)-d.z)/m;if(x<=A&&b<=M)return!1}return!0}function o(d){let p=[];for(let[_,m,g,f]of t)for(let y of[_-d,g+d])for(let S of[m-d,f+d])n(y,S)&&p.push({x:y,z:S});return{nodes:p,edges:[]}}function a(d,p,{nodes:_,edges:m}){let g=_.map(x=>r(d,x)?cs(d,x):1/0),f=_.map(x=>cs(x,p)),y=new Int32Array(_.length).fill(-1),S=new Uint8Array(_.length);for(;;){let x=-1,M=1/0;for(let b=0;b<_.length;b++){let A=g[b]+f[b];!S[b]&&A<M&&(x=b,M=A)}if(x<0)return[];if(r(_[x],p)){let b=[p];for(;x>=0;x=y[x])b.push(_[x]);return b.reverse()}S[x]=1,m[x]||(m[x]=[],_.forEach((b,A)=>{x!==A&&r(_[x],b)&&m[x].push([A,cs(_[x],b)])}));for(let[b,A]of m[x])g[x]+A<g[b]&&(g[b]=g[x]+A,y[b]=x)}}function c(d,p){if(p.length<2)return p;let _=[];for(let m=0;m<p.length-1;m++){let g=m?p[m-1]:d,f=p[m],y=p[m+1],S=cs(g,f),x=cs(f,y),M=[f];for(let b=Math.min(.36,S*.45,x*.45);b>.02;b/=2){let A=[0,.25,.5,.75,1].map(O=>{let v=(1-O)**2*b/S,T=O*O*b/x;return{x:f.x+(g.x-f.x)*v+(y.x-f.x)*T,z:f.z+(g.z-f.z)*v+(y.z-f.z)*T}});if(A.every((O,v)=>n(O.x,O.z)&&(!v||r(A[v-1],O)))){M=A;break}}_.push(...M)}return _.push(p.at(-1)),_}let l,h;function u(d,p){let _=i(p);if(!_||!n(d.x,d.z))return[];if(r(d,_))return[_];l||(l=o(.07));let m=a(d,_,l);return m.length?c(d,m):(h||(h=o(.002)),c(d,a(d,_,h)))}return{route:u,valid:n,snap:i,clear:r}}var Qr=(s,e,t)=>Math.max(e,Math.min(s,t)),uh=(s,e)=>Math.hypot(e.x-s.x,e.z-s.z),r_=s=>s*s*(3-2*s);function Gf(s){let e=new Set;s?.traverse(t=>{t.isReflector&&e.add(t.getRenderTarget()),t.isInstancedMesh&&e.add(t),t.shadow&&e.add(t.shadow);for(let n of Object.values(t.material?.uniforms||{}))n.value?.isTexture&&e.add(n.value);for(let n of[t.material,t.material?.map,t.material?.bumpMap,t.material?.normalMap,t.geometry,t.material?.userData?.contactMap])n?.dispose&&e.add(n)});for(let t of e)t.dispose()}function o_(s,e){let t=[];s.traverse(n=>{n.isInstancedMesh&&!n.material.transparent&&(n.geometry.index||n.geometry.attributes.position).count*n.count>=3e4&&t.push(n),e&&n.isReflector&&n.getRenderTarget().setSize(320,320),e&&n.shadow&&n.shadow.mapSize.min(new Pe(1024,1024))});for(let n of t){let i=new Map;for(let r=0;r<n.count;r++){let o=new Ke;n.getMatrixAt(r,o);let a=Math.floor(o.elements[12]/5)+","+Math.floor(o.elements[14]/5);i.has(a)||i.set(a,[]),i.get(a).push(o)}if(!(i.size<2)){for(let r of i.values()){let o=new li(n.geometry,n.material,r.length);r.forEach((a,c)=>o.setMatrixAt(c,a)),o.castShadow=n.castShadow,o.receiveShadow=n.receiveShadow,n.parent.add(o)}n.removeFromParent(),n.dispose()}}s.updateMatrixWorld(!0),s.matrixWorldAutoUpdate=!1}function Fy(s,{estate:e=!1}={}){let t=document.createElement("canvas"),n=matchMedia("(pointer: coarse)").matches||innerWidth<720,i=n&&(navigator.deviceMemory||4)<6,r=!e&&!(n&&devicePixelRatio>=2),o=t.getContext("webgl2",{antialias:r,alpha:!1,powerPreference:"high-performance"});if(!o)throw Error("WebGL 2 is disabled");let a=new $a({canvas:t,context:o,antialias:r,alpha:!1,powerPreference:"high-performance"});a.shadowMap.enabled=!0,a.shadowMap.type=e?Br:Qo,a.shadowMap.autoUpdate=!1;let c=Math.min(3840,o.getParameter(o.MAX_RENDERBUFFER_SIZE),o.getParameter(o.MAX_TEXTURE_SIZE)),l=vf(a),h=3840*2160,u=[34e4,51e4,76e4,108e4,156e4,225e4],d=n?2:3,p=0,_=0,m=!1,g=a.domElement;g.className="viewport",g.setAttribute("aria-label","Drag to look around. Tap the floor to walk or use W A S D."),g.tabIndex=0;let f=new Lt(64,1,.045,125);f.layers.enable(1);let y=!!o.getExtension("EXT_color_buffer_float"),S=new Or,x=new hn(new z(0,1,0),0),M,b,A,O,v,T,E,F="",R="",I=null,H=null,G=[],ee=0,W=0,ce=!1,ge=!1,pe=new Set,Re=new AbortController,Le=(K,fe,L)=>K.addEventListener(fe,L,{signal:Re.signal}),Ge=document.createElement("div");Ge.className="hintWalk";let Ne=document.createElement("div");Ne.className="walkPad",Ne.setAttribute("aria-label","Drag to walk in any direction"),Ne.innerHTML="<span></span><b></b>";let ae=Ne.querySelector("b"),ue=null,ve=null,Fe,Ce=!1;s.replaceChildren(g,Ge,Ne);let Te=()=>{!ce&&b?.userData.dirtyShadows&&(a.shadowMap.needsUpdate=!0,b.userData.dirtyShadows=!1),!ce&&!ee&&(ee=requestAnimationFrame(q))},ct=l.floating?yf(s,Te):null,k=l.floating&&c>=3840&&!!globalThis.CompressionStream,st=0,qe,ke=null,Ue=!1;function Qe(){clearTimeout(qe),++st,ct?.hide()}function Ie(){let K=st;qe=setTimeout(async()=>{if(!(Ue||ce||K!==st||!ct.enabled)){if(ke){Ie();return}try{ke=l.pixels();let fe=await ke;!ce&&K===st&&ct.enabled&&ct.present(fe)}catch(fe){ce||console.warn("HDR display unavailable",fe)}finally{ke=null}}},160)}Le(g,"webglcontextlost",Qe),Le(g,"webglcontextrestored",()=>{a.shadowMap.needsUpdate=!0,Te()});function Xe(){let K=s.clientWidth,fe=s.clientHeight;!K||!fe||(Fe=null,f.aspect=K/fe,f.fov=v?M.a.id==="promenade"?68:48:f.aspect<.83?M.estate?75:83:M.estate?57:65,f.updateProjectionMatrix(),Te())}function dt(){let K=new di().load(M.media[M.a.media].file,Te);K.colorSpace=Mt;let fe=M.a.id==="promenade",L=fe?new Rn(28,80,54):new qn(28,28,35,72,1,!0,-1.69,3.38);L.scale(-1,1,1);let Q=new ut(L,new Vt({map:K,side:Ct}));Q.rotation.y=fe?-Math.PI/2:Math.PI,Q.position.y=1.6,b.add(Q),E={x:0,z:0,pitch:0,yaw:fe?.56:0},M.reduced||(I={pan:!0,start:performance.now(),from:E.yaw+.28,to:E.yaw,duration:2100})}function pt(K){Qe(),M=K,v=M.s.mode==="neighborhood",T=M.s.mode==="amenities";let fe=v?"street-"+M.a.id:T?["pool","gym","spa"].includes(M.a.id)?"club":M.a.id==="roof"?"roof":"ground":"flat-"+M.u.id,L=fe+(!v&&M.ultra?"-uhd":""),Q=T||v?M.a.id:M.r.id+(M.s.mode==="view"?"-view":"");if(F===L&&R===Q&&!M.revisit){M.reduced&&I&&N(),Te();return}let de=F&&F.replace(/-uhd$/,"")===fe&&R===Q;if(R=Q,Ce=!1,ue=null,ae.style.transform="",pe.clear(),F!==L){if(I=H=null,pe.clear(),F=L,Gf(b),b=new Mr,b.background=new He("#e8dcc6"),v)dt();else{let xe=M.ultra&&!i,le=xe?Object.fromEntries(Object.entries(M.media).map(([_e,D])=>[_e,D.ultra?{...D,...D.ultra}:D])):M.media;if(A=(T?Bf:Ff)(b,{...M,ultra:xe,media:le,reflections:y},Te),M.estate){o_(b,n&&!xe);let _e=b,D=_e.userData;D.waiting=!0,D.appearance=Promise.race([Promise.allSettled([D.propsReady,...D.mapsPending||[]]),new Promise(P=>setTimeout(P,1600))]).then(()=>{D.waiting=!1,!ce&&b===_e&&Te()})}if(b.userData.propsReady){let _e=b;s.dataset.furniture="loading",b.userData.propsReady.then(()=>{!ce&&b===_e&&(s.dataset.furniture="ready",Te())}).catch(D=>console.warn("Some furnishings did not load",D))}else delete s.dataset.furniture;O=Hf(A);let ne=A.stops[R]||Object.values(A.stops)[0];if(de||(E={...ne,...O.snap(ne)}),M.arrive&&!M.reduced&&R==="living"&&A.stops.balcony){let _e=A.stops.balcony;E={...O.snap(_e),yaw:Math.atan2(_e.x-ne.x,_e.z-ne.z),pitch:-.065},$(ne)}a.shadowMap.needsUpdate=!0}!M.reduced&&!M.arrive&&g.animate([{opacity:.24},{opacity:1}],{duration:460})}else v?E.yaw=M.a.id==="promenade"?.56:0:$(A.stops[R]);Ne.hidden=v,Ge.textContent=v?"Drag to look around":"Drag to look \xB7 Tap the floor to walk",Ge.hidden=!1,s.dataset.moving=I?"yes":"no",s.dataset.location=R,Xe(),B(),Te()}function B(){if(G.forEach(fe=>fe.btn.remove()),G=[],v)return;let K=T?[...M.p.amenities,{id:"skyline",name:"Skyline"},{id:"lounge",name:"Lounge"},{id:"bench",name:"Garden path"}]:M.u.rooms;for(let fe of K){if(!A.stops[fe.id]||fe.id===R)continue;let L=document.createElement("button");L.className="walkMark",L.textContent=fe.name,L.hidden=!0,["bench","skyline","lounge"].includes(fe.id)?L.onclick=()=>{R=fe.id,$(A.stops[R]),B()}:L.dataset.do=(T?"spot:":"room:")+fe.id,s.append(L),G.push({btn:L,target:A.stops[fe.id]})}}function w(){let K=s.clientWidth,fe=s.clientHeight,L=[];for(let{btn:Q,target:de}of G){if(Q.hidden||(Q.hidden=!0),I||H||L.length>=3)continue;let xe=new z(de.x,.62,de.z).project(f);if(xe.z>1||xe.z<0||Math.abs(xe.x)>1||Math.abs(xe.y)>1)continue;let le=(xe.x+1)*K*.5,ne=(1-xe.y)*fe*.5;le<72||le>K-72||ne<fe*.28||ne>fe*.68||L.some(([_e,D])=>Math.abs(le-_e)<138&&Math.abs(ne-D)<46)||uh(E,de)<1||!O.clear(E,de)||(Q.style.transform=`translate(${le}px,${ne}px) translate(-50%,-50%)`,Q.hidden=!1,L.push([le,ne]))}}function $(K){if(!K)return;let fe=O.route(E,K);fe.length&&(I={...Vf({...E},K,fe),start:performance.now(),elapsed:0},M.reduced&&N(),Te())}function N(){I&&(I.pan?E.yaw=I.to:I.sample(1,E),I=null)}function V(K,fe){if(!ge){if(I){I.elapsed=(I.elapsed||0)+Math.min(145,Math.max(0,K-I.start)),I.start=K;let L=Qr(I.elapsed/I.duration,0,1);if(L===1){N();return}if(I.pan){E.yaw=I.from+(I.to-I.from)*r_(L);return}I.sample(L,E)}else if(pe.size||ue){let L=Q=>Number(pe.has(Q));if(E.yaw+=fe*1.53*(L("arrowleft")-L("arrowright")),E.pitch+=fe*(L("arrowup")-L("arrowdown")),!v){let Q=L("w")-L("s")-(ue?.z||0),de=L("d")-L("a")+(ue?.x||0),xe=fe*1.72/Math.max(1,Math.hypot(Q,de)),le=(Math.cos(E.yaw)*de-Math.sin(E.yaw)*Q)*xe,ne=(-Math.sin(E.yaw)*de-Math.cos(E.yaw)*Q)*xe;O.clear(E,{x:E.x+le,z:E.z+ne})&&O.valid(E.x+le,E.z+ne)?(E.x+=le,E.z+=ne):O.valid(E.x+le,E.z)&&O.clear(E,{x:E.x+le,z:E.z})?E.x+=le:O.valid(E.x,E.z+ne)&&O.clear(E,{x:E.x,z:E.z+ne})&&(E.z+=ne)}}}}function U(){if(!Ce||T||v)return;let K=M.u.rooms.find(({rect:[fe,L,Q,de]})=>E.x>=fe&&E.x<fe+Q&&E.z>=L&&E.z<L+de);!K||K.id===R||K.id+"-view"===R||(R=K.id,s.dataset.location=R,M.crossed?.(K),B())}function Y(K,fe){let L=s.clientWidth,Q=s.clientHeight;if(!L||!Q)return;let de=M.estate&&M.ultra&&!v,xe=K&&!de;m&&xe&&fe>0?(_=fe<20?_+1:0,p=fe>38?p+(fe>85?2:1):Math.max(0,p-1),(p>=5||_>=48)&&(d=Qr(d+(_>=48?1:-1),0,u.length-1),p=_=0)):p=_=0,m=xe;let le=Math.min(c/Math.max(L,Q),Math.sqrt(h/(L*Q)),M.ultra&&!v?1/0:Math.max(M.estate?1.2:1,devicePixelRatio),xe?Math.sqrt(u[d]/(L*Q)):1/0),ne=Math.round(L*le),_e=Math.round(Q*le);xe&&Math.abs(g.width-ne)<ne*.15&&Math.abs(g.height-_e)<_e*.15&&(ne=g.width,_e=g.height),(g.width!==ne||g.height!==_e)&&a.setSize(ne,_e,!1);let D=o.drawingBufferWidth+"\xD7"+o.drawingBufferHeight;s.dataset.resolution!==D&&(s.dataset.resolution=D);let P=de?"fixed":"adaptive";if(s.dataset.quality!==P&&(s.dataset.quality=P),ct?.streaming&&M.estate&&!Ue?(clearTimeout(qe),++st):Qe(),M.estate){let X=l.draw(b,f,ne,_e,xe,Ue?null:ct);!K&&!X&&ct?.enabled&&!Ue&&Ie()}else a.render(b,f)}function q(K){if(ee=0,ce||!b||b.userData.waiting)return;let fe=K-W;if(V(K,Math.min(.06,fe/1e3)),W=K,U(),v){let _e=M.a.id==="promenade",D=(_e?3.09:1.68)-Math.atan(Math.tan(f.fov*Math.PI/360)*f.aspect);E.yaw=Qr(E.yaw,-D,D),E.pitch=Qr(E.pitch,_e?-.45:-.084,_e?.45:.084)}else E.pitch=Qr(E.pitch,-1.23,1.2);f.position.set(E.x,1.6,E.z);let L=M.estate&&!v?E.pitch*.86*Math.exp(-Math.pow(E.pitch/.43,4)):0;f.rotation.set(E.pitch-L,E.yaw,0,"YXZ");let Q=f.projectionMatrix,de=Math.tan(L)*Q.elements[5];Q.elements[9]!==de&&(Q.elements[9]=de,f.projectionMatrixInverse.copy(Q).invert());let xe=!!(!ge&&(I||H||pe.size||ue)),le=!xe||M.estate&&M.ultra;for(let _e of b.children)_e.isReflector&&(_e.visible=_e.userData.marble?le:_e.userData.glazing?le&&Math.abs(E.x-_e.position.x)<9:uh(E,_e.position)<2.85);Y(xe,fe),w(),s.dataset.camera=[E.x,E.z,E.yaw,E.pitch].map(_e=>_e.toFixed(3)).join(",");let ne=I?"yes":"no";s.dataset.moving!==ne&&(s.dataset.moving=ne),M.frame&&M.frame(E,R),!ge&&(I||pe.size||ue)?Te():!I&&!H&&!ue&&!v&&M.rest?.(R)}function te(K){ge=K,I&&(I.start=performance.now()),Te()}function oe(){M.interrupt?.(),ge=!1,Ce=!0,I=null,Ge.hidden=!0}function ie(K){if(Ne.hidden||ve!==K.pointerId)return;let fe=Fe||(Fe=Ne.getBoundingClientRect()),L=K.clientX-fe.x-fe.width*.5,Q=K.clientY-fe.y-fe.height*.5,de=fe.width*.32,xe=Math.max(de,Math.hypot(L,Q));ue={x:L/xe,z:Q/xe},ae.style.setProperty("transform","translate("+ue.x*de+"px,"+ue.z*de+"px)"),Te()}function me(K){K&&K.pointerId!==ve||(Fe=ve=null,ue=null,ae.style.transform="",Te())}Le(Ne,"pointerdown",K=>{ve==null&&(K.preventDefault(),ve=K.pointerId,Ne.setPointerCapture(K.pointerId),oe(),ie(K))}),Le(Ne,"pointermove",ie),Le(Ne,"lostpointercapture",me),Le(Ne,"pointerup",me),Le(Ne,"pointercancel",me),Le(g,"pointerdown",K=>{H||K.pointerType==="mouse"&&K.button!==0||(oe(),H={pointer:K.pointerId,x:K.clientX,y:K.clientY,yaw:E.yaw,pitch:E.pitch},g.setPointerCapture(K.pointerId),Ge.hidden=!0)}),Le(g,"pointermove",K=>{if(H?.pointer!==K.pointerId)return;let fe=K.clientX-H.x,L=K.clientY-H.y;Math.hypot(fe,L)<5||(I=null,E.yaw=H.yaw+fe*.0043,E.pitch=H.pitch+L*.0037,Te())}),Le(g,"pointercancel",K=>{H?.pointer===K.pointerId&&(H=null,Te())}),Le(g,"pointerup",K=>{if(H?.pointer!==K.pointerId)return;let fe=Math.hypot(K.clientX-H.x,K.clientY-H.y)<6;if(H=null,fe&&!v&&ve==null){let L=g.getBoundingClientRect();S.setFromCamera({x:(K.clientX-L.left)/L.width*2-1,y:1-(K.clientY-L.top)/L.height*2},f);let Q=S.ray.intersectPlane(x,new z);if(Q){let de=uh(Q,E),xe=Math.min(de,5)/(de||1);$({x:E.x+(Q.x-E.x)*xe,z:E.z+(Q.z-E.z)*xe,yaw:E.yaw,pitch:E.pitch,keepHeading:!0})}}Te()}),Le(window,"keydown",K=>{let fe=K.key.toLowerCase();K.target.closest("input,select,aside,#popover")||M?.blocked?.()||K.ctrlKey||K.metaKey||!["w","a","s","d","arrowup","arrowdown","arrowleft","arrowright"].includes(fe)||(K.preventDefault(),oe(),pe.add(fe),Ge.hidden=!0,I=null,Te())}),Le(window,"keyup",K=>{pe.delete(K.key.toLowerCase()),Te()}),Le(window,"blur",()=>{pe.clear(),H=null,me()});async function Ee(K=!1){if(!b||v||c<3840)throw Error("4K is unavailable on this device");let fe=b;if(await Promise.all([fe.userData.propsReady,...fe.userData.mapsPending||[]]),ce||b!==fe)throw Error("View changed before capture");if(Ue)throw Error("An image is already being saved");let L=f.aspect<1,Q=L?2160:3840,de=L?3840:2160,xe=f.clone();if(xe.aspect=Q/de,xe.updateProjectionMatrix(),xe.projectionMatrix.elements[9]=f.projectionMatrix.elements[9],xe.projectionMatrixInverse.copy(xe.projectionMatrix).invert(),K){if(!M.estate||!k)throw Error("HDR export unavailable");Ue=!0,Qe();try{if(ke&&await ke,ce||fe!==b)throw Error("View changed before capture");return l.draw(fe,xe,Q,de),await Mf(await l.pixels())}finally{Ue=!1,ce||Te()}}return new Promise((le,ne)=>{try{if(a.setSize(Q,de,!1),M.estate?l.draw(b,xe,Q,de):a.render(b,xe),o.drawingBufferWidth!==Q||o.drawingBufferHeight!==de)throw Error("4K is unavailable on this device");g.toBlob(_e=>_e?le(_e):ne(Error("Cannot save this frame")),"image/jpeg",.97)}finally{Te()}})}function Ae(){ce=!0,Qe(),ct?.destroy();for(let K of["furniture","quality","hdr"])delete s.dataset[K];Re.abort(),cancelAnimationFrame(ee),Gf(b),l.dispose(),a.dispose(),a.forceContextLoss(),g.remove(),Ge.remove(),Ne.remove(),G.forEach(K=>K.btn.remove())}return{visit:pt,destroy:Ae,resize:Xe,pause:te,snapshot:Ee,hdrCapable:k,get movingHdr(){return!!ct?.streaming},appearance:()=>b?.userData.appearance}}export{Fy as createTour,Zx as preloadProps};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
