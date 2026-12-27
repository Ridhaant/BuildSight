var Dh=0,bl=1,Lh=2;var uo=1,ba=2,ei=3,Wn=0,$t=1,bt=2,Si=0,Ji=1,Sl=2,wl=3,Tl=4,Uh=5,Ui=100,Nh=101,Fh=102,Oh=103,Bh=104,zh=200,kh=201,Vh=202,Hh=203,ta=204,na=205,Gh=206,Wh=207,Xh=208,qh=209,Yh=210,Zh=211,Kh=212,Jh=213,$h=214,Sa=0,wa=1,Ta=2,$i=3,Ea=4,Aa=5,Ra=6,Ca=7,Ia=0,jh=1,Qh=2,wi=0,ef=1,tf=2,nf=3,sf=4,rf=5,of=6,af=7,al="attached",cf="detached",El=300,ls=301,us=302,Pa=303,Da=304,ho=306,fn=1e3,qn=1001,Ni=1002,en=1003,La=1004;var hs=1005;var Bt=1006,nr=1007;var pn=1008;var Xn=1009,Al=1010,Rl=1011,ir=1012,Ua=1013,ti=1014,Fn=1015,En=1016,Na=1017,Fa=1018,sr=1020,Cl=35902,Il=35899,Pl=1021,Dl=1022,nn=1023,Fs=1026,rr=1027,Bi=1028,Oa=1029,Ll=1030,Ba=1031;var za=1033,fo=33776,po=33777,mo=33778,go=33779,ka=35840,Va=35841,Ha=35842,Ga=35843,Wa=36196,Xa=37492,qa=37496,Ya=37808,Za=37809,Ka=37810,Ja=37811,$a=37812,ja=37813,Qa=37814,ec=37815,tc=37816,nc=37817,ic=37818,sc=37819,rc=37820,oc=37821,ac=36492,cc=36494,lc=36495,uc=36283,hc=36284,fc=36285,dc=36286;var ji=2300,Qi=2301,ea=2302,cl=2400,ll=2401,ul=2402,lf=2500;var Ul=0,xo=1,or=2,uf=3200,hf=3201;var pc=0,ff=1,An="",Rt="srgb",qt="srgb-linear",Dr="linear",Mt="srgb";var Zi=7680;var hl=519,df=512,pf=513,mf=514,Nl=515,gf=516,xf=517,_f=518,vf=519,ia=35044;var Fl="300 es",Gn=2e3,Lr=2001;var fi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Wu=1234567,Rr=Math.PI/180,es=180/Math.PI;function Dn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(sn[s&255]+sn[s>>8&255]+sn[s>>16&255]+sn[s>>24&255]+"-"+sn[e&255]+sn[e>>8&255]+"-"+sn[e>>16&15|64]+sn[e>>24&255]+"-"+sn[t&63|128]+sn[t>>8&255]+"-"+sn[t>>16&255]+sn[t>>24&255]+sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]).toLowerCase()}function ut(s,e,t){return Math.max(e,Math.min(t,s))}function Ol(s,e){return(s%e+e)%e}function Xd(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function qd(s,e,t){return s!==e?(t-s)/(e-s):0}function Cr(s,e,t){return(1-t)*s+t*e}function Yd(s,e,t,n){return Cr(s,e,1-Math.exp(-t*n))}function Zd(s,e=1){return e-Math.abs(Ol(s,e*2)-e)}function Kd(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Jd(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function $d(s,e){return s+Math.floor(Math.random()*(e-s+1))}function jd(s,e){return s+Math.random()*(e-s)}function Qd(s){return s*(.5-Math.random())}function ep(s){s!==void 0&&(Wu=s);let e=Wu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function tp(s){return s*Rr}function np(s){return s*es}function ip(s){return(s&s-1)===0&&s!==0}function sp(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function rp(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function op(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),f=r((e-n)/2),d=o((e-n)/2),m=r((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":s.set(a*u,c*f,c*d,a*l);break;case"YZY":s.set(c*d,a*u,c*f,a*l);break;case"ZXZ":s.set(c*f,c*d,a*u,a*l);break;case"XZX":s.set(a*u,c*g,c*m,a*l);break;case"YXY":s.set(c*m,a*u,c*g,a*l);break;case"ZYZ":s.set(c*g,c*m,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Hn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function yt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var ar={DEG2RAD:Rr,RAD2DEG:es,generateUUID:Dn,clamp:ut,euclideanModulo:Ol,mapLinear:Xd,inverseLerp:qd,lerp:Cr,damp:Yd,pingpong:Zd,smoothstep:Kd,smootherstep:Jd,randInt:$d,randFloat:jd,randFloatSpread:Qd,seededRandom:ep,degToRad:tp,radToDeg:np,isPowerOfTwo:ip,ceilPowerOfTwo:sp,floorPowerOfTwo:rp,setQuaternionFromProperEuler:op,normalize:yt,denormalize:Hn},Ne=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ln=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],u=n[i+2],f=n[i+3],d=r[o+0],m=r[o+1],g=r[o+2],_=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f;return}if(a===1){e[t+0]=d,e[t+1]=m,e[t+2]=g,e[t+3]=_;return}if(f!==_||c!==d||l!==m||u!==g){let h=1-a,p=c*d+l*m+u*g+f*_,M=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let y=Math.sqrt(v),b=Math.atan2(y,p*M);h=Math.sin(h*b)/y,a=Math.sin(a*b)/y}let x=a*M;if(c=c*h+d*x,l=l*h+m*x,u=u*h+g*x,f=f*h+_*x,h===1-a){let y=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=y,l*=y,u*=y,f*=y}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],u=n[i+3],f=r[o],d=r[o+1],m=r[o+2],g=r[o+3];return e[t]=a*g+u*f+c*m-l*d,e[t+1]=c*g+u*d+l*f-a*m,e[t+2]=l*g+u*m+a*d-c*f,e[t+3]=u*g-a*f-c*d-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(i/2),f=a(r/2),d=c(n/2),m=c(i/2),g=c(r/2);switch(o){case"XYZ":this._x=d*u*f+l*m*g,this._y=l*m*f-d*u*g,this._z=l*u*g+d*m*f,this._w=l*u*f-d*m*g;break;case"YXZ":this._x=d*u*f+l*m*g,this._y=l*m*f-d*u*g,this._z=l*u*g-d*m*f,this._w=l*u*f+d*m*g;break;case"ZXY":this._x=d*u*f-l*m*g,this._y=l*m*f+d*u*g,this._z=l*u*g+d*m*f,this._w=l*u*f-d*m*g;break;case"ZYX":this._x=d*u*f-l*m*g,this._y=l*m*f+d*u*g,this._z=l*u*g-d*m*f,this._w=l*u*f+d*m*g;break;case"YZX":this._x=d*u*f+l*m*g,this._y=l*m*f+d*u*g,this._z=l*u*g-d*m*f,this._w=l*u*f-d*m*g;break;case"XZY":this._x=d*u*f-l*m*g,this._y=l*m*f-d*u*g,this._z=l*u*g+d*m*f,this._w=l*u*f+d*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],f=t[10],d=n+a+f;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(u-c)*m,this._y=(r-l)*m,this._z=(o-i)*m}else if(n>a&&n>f){let m=2*Math.sqrt(1+n-a-f);this._w=(u-c)/m,this._x=.25*m,this._y=(i+o)/m,this._z=(r+l)/m}else if(a>f){let m=2*Math.sqrt(1+a-n-f);this._w=(r-l)/m,this._x=(i+o)/m,this._y=.25*m,this._z=(c+u)/m}else{let m=2*Math.sqrt(1+f-n-a);this._w=(o-i)/m,this._x=(r+l)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+i*l-r*c,this._y=i*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-i*a,this._w=o*u-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let m=1-t;return this._w=m*o+t*this._w,this._x=m*n+t*this._x,this._y=m*i+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),f=Math.sin((1-t)*u)/l,d=Math.sin(t*u)/l;return this._w=o*f+this._w*d,this._x=n*f+this._x*d,this._y=i*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Xu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Xu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),u=2*(a*t-r*i),f=2*(r*n-o*t);return this.x=t+c*l+o*f-a*u,this.y=n+c*u+a*l-r*f,this.z=i+c*f+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Pc.copy(this).projectOnVector(e),this.sub(Pc)}reflect(e){return this.sub(Pc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Pc=new z,Xu=new Ln,lt=class s{constructor(e,t,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],f=n[7],d=n[2],m=n[5],g=n[8],_=i[0],h=i[3],p=i[6],M=i[1],v=i[4],x=i[7],y=i[2],b=i[5],T=i[8];return r[0]=o*_+a*M+c*y,r[3]=o*h+a*v+c*b,r[6]=o*p+a*x+c*T,r[1]=l*_+u*M+f*y,r[4]=l*h+u*v+f*b,r[7]=l*p+u*x+f*T,r[2]=d*_+m*M+g*y,r[5]=d*h+m*v+g*b,r[8]=d*p+m*x+g*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+i*r*l-i*o*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=u*o-a*l,d=a*c-u*r,m=l*r-o*c,g=t*f+n*d+i*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=f*_,e[1]=(i*l-u*n)*_,e[2]=(a*n-i*o)*_,e[3]=d*_,e[4]=(u*t-i*c)*_,e[5]=(i*r-a*t)*_,e[6]=m*_,e[7]=(n*c-l*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Dc.makeScale(e,t)),this}rotate(e){return this.premultiply(Dc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Dc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Dc=new lt;function Bl(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Os(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function yf(){let s=Os("canvas");return s.style.display="block",s}var qu={};function Bs(s){s in qu||(qu[s]=!0,console.warn(s))}function Mf(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Yu=new lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zu=new lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ap(){let s={enabled:!0,workingColorSpace:qt,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Mt&&(i.r=hi(i.r),i.g=hi(i.g),i.b=hi(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Mt&&(i.r=Ns(i.r),i.g=Ns(i.g),i.b=Ns(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===An?Dr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return Bs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return Bs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[qt]:{primaries:e,whitePoint:n,transfer:Dr,toXYZ:Yu,fromXYZ:Zu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Rt},outputColorSpaceConfig:{drawingBufferColorSpace:Rt}},[Rt]:{primaries:e,whitePoint:n,transfer:Mt,toXYZ:Yu,fromXYZ:Zu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Rt}}}),s}var gt=ap();function hi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ns(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Ms,sa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ms===void 0&&(Ms=Os("canvas")),Ms.width=e.width,Ms.height=e.height;let i=Ms.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Ms}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Os("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=hi(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(hi(t[n]/255)*255):t[n]=hi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},cp=0,zs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=Dn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Lc(i[o].image)):r.push(Lc(i[o]))}else r=Lc(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Lc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?sa.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var lp=0,Uc=new z,Yt=class s extends fi{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=qn,i=qn,r=Bt,o=pn,a=nn,c=Xn,l=s.DEFAULT_ANISOTROPY,u=An){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=Dn(),this.name="",this.source=new zs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ne(0,0),this.repeat=new Ne(1,1),this.center=new Ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Uc).x}get height(){return this.source.getSize(Uc).y}get depth(){return this.source.getSize(Uc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==El)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case fn:e.x=e.x-Math.floor(e.x);break;case qn:e.x=e.x<0?0:1;break;case Ni:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case fn:e.y=e.y-Math.floor(e.y);break;case qn:e.y=e.y<0?0:1;break;case Ni:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Yt.DEFAULT_IMAGE=null;Yt.DEFAULT_MAPPING=El;Yt.DEFAULT_ANISOTROPY=1;var at=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],u=c[4],f=c[8],d=c[1],m=c[5],g=c[9],_=c[2],h=c[6],p=c[10];if(Math.abs(u-d)<.01&&Math.abs(f-_)<.01&&Math.abs(g-h)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+_)<.1&&Math.abs(g+h)<.1&&Math.abs(l+m+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,x=(m+1)/2,y=(p+1)/2,b=(u+d)/4,T=(f+_)/4,E=(g+h)/4;return v>x&&v>y?v<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(v),i=b/n,r=T/n):x>y?x<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(x),n=b/i,r=E/i):y<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(y),n=T/r,i=E/r),this.set(n,i,r,t),this}let M=Math.sqrt((h-g)*(h-g)+(f-_)*(f-_)+(d-u)*(d-u));return Math.abs(M)<.001&&(M=1),this.x=(h-g)/M,this.y=(f-_)/M,this.z=(d-u)/M,this.w=Math.acos((l+m+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this.w=ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this.w=ut(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ra=class extends fi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new at(0,0,e,t),this.scissorTest=!1,this.viewport=new at(0,0,e,t);let i={width:e,height:t,depth:n.depth},r=new Yt(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Bt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new zs(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},tn=class extends ra{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ur=class extends Yt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=en,this.minFilter=en,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var di=class extends Yt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=en,this.minFilter=en,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Gt=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,zn):zn.fromBufferAttribute(r,o),zn.applyMatrix4(e.matrixWorld),this.expandByPoint(zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ao.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ao.copy(n.boundingBox)),Ao.applyMatrix4(e.matrixWorld),this.union(Ao)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,zn),zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(vr),Ro.subVectors(this.max,vr),bs.subVectors(e.a,vr),Ss.subVectors(e.b,vr),ws.subVectors(e.c,vr),Ai.subVectors(Ss,bs),Ri.subVectors(ws,Ss),Wi.subVectors(bs,ws);let t=[0,-Ai.z,Ai.y,0,-Ri.z,Ri.y,0,-Wi.z,Wi.y,Ai.z,0,-Ai.x,Ri.z,0,-Ri.x,Wi.z,0,-Wi.x,-Ai.y,Ai.x,0,-Ri.y,Ri.x,0,-Wi.y,Wi.x,0];return!Nc(t,bs,Ss,ws,Ro)||(t=[1,0,0,0,1,0,0,0,1],!Nc(t,bs,Ss,ws,Ro))?!1:(Co.crossVectors(Ai,Ri),t=[Co.x,Co.y,Co.z],Nc(t,bs,Ss,ws,Ro))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ri),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ri=[new z,new z,new z,new z,new z,new z,new z,new z],zn=new z,Ao=new Gt,bs=new z,Ss=new z,ws=new z,Ai=new z,Ri=new z,Wi=new z,vr=new z,Ro=new z,Co=new z,Xi=new z;function Nc(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Xi.fromArray(s,r);let a=i.x*Math.abs(Xi.x)+i.y*Math.abs(Xi.y)+i.z*Math.abs(Xi.z),c=e.dot(Xi),l=t.dot(Xi),u=n.dot(Xi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var up=new Gt,yr=new z,Fc=new z,gn=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):up.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;yr.subVectors(e,this.center);let t=yr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(yr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Fc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(yr.copy(e.center).add(Fc)),this.expandByPoint(yr.copy(e.center).sub(Fc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},oi=new z,Oc=new z,Io=new z,Ci=new z,Bc=new z,Po=new z,zc=new z,Fi=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,oi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=oi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(oi.copy(this.origin).addScaledVector(this.direction,t),oi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Oc.copy(e).add(t).multiplyScalar(.5),Io.copy(t).sub(e).normalize(),Ci.copy(this.origin).sub(Oc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Io),a=Ci.dot(this.direction),c=-Ci.dot(Io),l=Ci.lengthSq(),u=Math.abs(1-o*o),f,d,m,g;if(u>0)if(f=o*c-a,d=o*a-c,g=r*u,f>=0)if(d>=-g)if(d<=g){let _=1/u;f*=_,d*=_,m=f*(f+o*d+2*a)+d*(o*f+d+2*c)+l}else d=r,f=Math.max(0,-(o*d+a)),m=-f*f+d*(d+2*c)+l;else d=-r,f=Math.max(0,-(o*d+a)),m=-f*f+d*(d+2*c)+l;else d<=-g?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-c),r),m=-f*f+d*(d+2*c)+l):d<=g?(f=0,d=Math.min(Math.max(-r,-c),r),m=d*(d+2*c)+l):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-c),r),m=-f*f+d*(d+2*c)+l);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),m=-f*f+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(Oc).addScaledVector(Io,d),m}intersectSphere(e,t){oi.subVectors(e.center,this.origin);let n=oi.dot(this.direction),i=oi.dot(oi)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),f>=0?(a=(e.min.z-d.z)*f,c=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,c=(e.min.z-d.z)*f),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,oi)!==null}intersectTriangle(e,t,n,i,r){Bc.subVectors(t,e),Po.subVectors(n,e),zc.crossVectors(Bc,Po);let o=this.direction.dot(zc),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ci.subVectors(this.origin,e);let c=a*this.direction.dot(Po.crossVectors(Ci,Po));if(c<0)return null;let l=a*this.direction.dot(Bc.cross(Ci));if(l<0||c+l>o)return null;let u=-a*Ci.dot(zc);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},nt=class s{constructor(e,t,n,i,r,o,a,c,l,u,f,d,m,g,_,h){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,u,f,d,m,g,_,h)}set(e,t,n,i,r,o,a,c,l,u,f,d,m,g,_,h){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=f,p[14]=d,p[3]=m,p[7]=g,p[11]=_,p[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Ts.setFromMatrixColumn(e,0).length(),r=1/Ts.setFromMatrixColumn(e,1).length(),o=1/Ts.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let d=o*u,m=o*f,g=a*u,_=a*f;t[0]=c*u,t[4]=-c*f,t[8]=l,t[1]=m+g*l,t[5]=d-_*l,t[9]=-a*c,t[2]=_-d*l,t[6]=g+m*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*u,m=c*f,g=l*u,_=l*f;t[0]=d+_*a,t[4]=g*a-m,t[8]=o*l,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=m*a-g,t[6]=_+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*u,m=c*f,g=l*u,_=l*f;t[0]=d-_*a,t[4]=-o*f,t[8]=g+m*a,t[1]=m+g*a,t[5]=o*u,t[9]=_-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*u,m=o*f,g=a*u,_=a*f;t[0]=c*u,t[4]=g*l-m,t[8]=d*l+_,t[1]=c*f,t[5]=_*l+d,t[9]=m*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,m=o*l,g=a*c,_=a*l;t[0]=c*u,t[4]=_-d*f,t[8]=g*f+m,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=m*f+g,t[10]=d-_*f}else if(e.order==="XZY"){let d=o*c,m=o*l,g=a*c,_=a*l;t[0]=c*u,t[4]=-f,t[8]=l*u,t[1]=d*f+_,t[5]=o*u,t[9]=m*f-g,t[2]=g*f-m,t[6]=a*u,t[10]=_*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hp,e,fp)}lookAt(e,t,n){let i=this.elements;return Sn.subVectors(e,t),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),Ii.crossVectors(n,Sn),Ii.lengthSq()===0&&(Math.abs(n.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),Ii.crossVectors(n,Sn)),Ii.normalize(),Do.crossVectors(Sn,Ii),i[0]=Ii.x,i[4]=Do.x,i[8]=Sn.x,i[1]=Ii.y,i[5]=Do.y,i[9]=Sn.y,i[2]=Ii.z,i[6]=Do.z,i[10]=Sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],f=n[5],d=n[9],m=n[13],g=n[2],_=n[6],h=n[10],p=n[14],M=n[3],v=n[7],x=n[11],y=n[15],b=i[0],T=i[4],E=i[8],S=i[12],w=i[1],P=i[5],O=i[9],C=i[13],U=i[2],N=i[6],W=i[10],H=i[14],G=i[3],ne=i[7],le=i[11],pe=i[15];return r[0]=o*b+a*w+c*U+l*G,r[4]=o*T+a*P+c*N+l*ne,r[8]=o*E+a*O+c*W+l*le,r[12]=o*S+a*C+c*H+l*pe,r[1]=u*b+f*w+d*U+m*G,r[5]=u*T+f*P+d*N+m*ne,r[9]=u*E+f*O+d*W+m*le,r[13]=u*S+f*C+d*H+m*pe,r[2]=g*b+_*w+h*U+p*G,r[6]=g*T+_*P+h*N+p*ne,r[10]=g*E+_*O+h*W+p*le,r[14]=g*S+_*C+h*H+p*pe,r[3]=M*b+v*w+x*U+y*G,r[7]=M*T+v*P+x*N+y*ne,r[11]=M*E+v*O+x*W+y*le,r[15]=M*S+v*C+x*H+y*pe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],f=e[6],d=e[10],m=e[14],g=e[3],_=e[7],h=e[11],p=e[15];return g*(+r*c*f-i*l*f-r*a*d+n*l*d+i*a*m-n*c*m)+_*(+t*c*m-t*l*d+r*o*d-i*o*m+i*l*u-r*c*u)+h*(+t*l*f-t*a*m-r*o*f+n*o*m+r*a*u-n*l*u)+p*(-i*a*u-t*c*f+t*a*d+i*o*f-n*o*d+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=e[9],d=e[10],m=e[11],g=e[12],_=e[13],h=e[14],p=e[15],M=f*h*l-_*d*l+_*c*m-a*h*m-f*c*p+a*d*p,v=g*d*l-u*h*l-g*c*m+o*h*m+u*c*p-o*d*p,x=u*_*l-g*f*l+g*a*m-o*_*m-u*a*p+o*f*p,y=g*f*c-u*_*c-g*a*d+o*_*d+u*a*h-o*f*h,b=t*M+n*v+i*x+r*y;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/b;return e[0]=M*T,e[1]=(_*d*r-f*h*r-_*i*m+n*h*m+f*i*p-n*d*p)*T,e[2]=(a*h*r-_*c*r+_*i*l-n*h*l-a*i*p+n*c*p)*T,e[3]=(f*c*r-a*d*r-f*i*l+n*d*l+a*i*m-n*c*m)*T,e[4]=v*T,e[5]=(u*h*r-g*d*r+g*i*m-t*h*m-u*i*p+t*d*p)*T,e[6]=(g*c*r-o*h*r-g*i*l+t*h*l+o*i*p-t*c*p)*T,e[7]=(o*d*r-u*c*r+u*i*l-t*d*l-o*i*m+t*c*m)*T,e[8]=x*T,e[9]=(g*f*r-u*_*r-g*n*m+t*_*m+u*n*p-t*f*p)*T,e[10]=(o*_*r-g*a*r+g*n*l-t*_*l-o*n*p+t*a*p)*T,e[11]=(u*a*r-o*f*r-u*n*l+t*f*l+o*n*m-t*a*m)*T,e[12]=y*T,e[13]=(u*_*i-g*f*i+g*n*d-t*_*d-u*n*h+t*f*h)*T,e[14]=(g*a*i-o*_*i-g*n*c+t*_*c+o*n*h-t*a*h)*T,e[15]=(o*f*i-u*a*i+u*n*c-t*f*c-o*n*d+t*a*d)*T,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,u*a+n,u*c-i*o,0,l*c-i*a,u*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,f=a+a,d=r*l,m=r*u,g=r*f,_=o*u,h=o*f,p=a*f,M=c*l,v=c*u,x=c*f,y=n.x,b=n.y,T=n.z;return i[0]=(1-(_+p))*y,i[1]=(m+x)*y,i[2]=(g-v)*y,i[3]=0,i[4]=(m-x)*b,i[5]=(1-(d+p))*b,i[6]=(h+M)*b,i[7]=0,i[8]=(g+v)*T,i[9]=(h-M)*T,i[10]=(1-(d+_))*T,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=Ts.set(i[0],i[1],i[2]).length(),o=Ts.set(i[4],i[5],i[6]).length(),a=Ts.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],kn.copy(this);let l=1/r,u=1/o,f=1/a;return kn.elements[0]*=l,kn.elements[1]*=l,kn.elements[2]*=l,kn.elements[4]*=u,kn.elements[5]*=u,kn.elements[6]*=u,kn.elements[8]*=f,kn.elements[9]*=f,kn.elements[10]*=f,t.setFromRotationMatrix(kn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=Gn,c=!1){let l=this.elements,u=2*r/(t-e),f=2*r/(n-i),d=(t+e)/(t-e),m=(n+i)/(n-i),g,_;if(c)g=r/(o-r),_=o*r/(o-r);else if(a===Gn)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Lr)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=f,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Gn,c=!1){let l=this.elements,u=2/(t-e),f=2/(n-i),d=-(t+e)/(t-e),m=-(n+i)/(n-i),g,_;if(c)g=1/(o-r),_=o/(o-r);else if(a===Gn)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===Lr)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=f,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ts=new z,kn=new nt,hp=new z(0,0,0),fp=new z(1,1,1),Ii=new z,Do=new z,Sn=new z,Ku=new nt,Ju=new Ln,Un=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],u=i[9],f=i[2],d=i[6],m=i[10];switch(t){case"XYZ":this._y=Math.asin(ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ut(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ut(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ut(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ku.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ku,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ju.setFromEuler(this),this.setFromQuaternion(Ju,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Un.DEFAULT_ORDER="XYZ";var ks=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},dp=0,$u=new z,Es=new Ln,ai=new nt,Lo=new z,Mr=new z,pp=new z,mp=new Ln,ju=new z(1,0,0),Qu=new z(0,1,0),eh=new z(0,0,1),th={type:"added"},gp={type:"removed"},As={type:"childadded",child:null},kc={type:"childremoved",child:null},Ct=class s extends fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=Dn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new z,t=new Un,n=new Ln,i=new z(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new nt},normalMatrix:{value:new lt}}),this.matrix=new nt,this.matrixWorld=new nt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ks,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Es.setFromAxisAngle(e,t),this.quaternion.multiply(Es),this}rotateOnWorldAxis(e,t){return Es.setFromAxisAngle(e,t),this.quaternion.premultiply(Es),this}rotateX(e){return this.rotateOnAxis(ju,e)}rotateY(e){return this.rotateOnAxis(Qu,e)}rotateZ(e){return this.rotateOnAxis(eh,e)}translateOnAxis(e,t){return $u.copy(e).applyQuaternion(this.quaternion),this.position.add($u.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ju,e)}translateY(e){return this.translateOnAxis(Qu,e)}translateZ(e){return this.translateOnAxis(eh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ai.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Lo.copy(e):Lo.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ai.lookAt(Mr,Lo,this.up):ai.lookAt(Lo,Mr,this.up),this.quaternion.setFromRotationMatrix(ai),i&&(ai.extractRotation(i.matrixWorld),Es.setFromRotationMatrix(ai),this.quaternion.premultiply(Es.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(th),As.child=e,this.dispatchEvent(As),As.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(gp),kc.child=e,this.dispatchEvent(kc),kc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ai.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ai.multiply(e.parent.matrixWorld)),e.applyMatrix4(ai),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(th),As.child=e,this.dispatchEvent(As),As.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,e,pp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,mp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),f=o(e.shapes),d=o(e.skeletons),m=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Ct.DEFAULT_UP=new z(0,1,0);Ct.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Vn=new z,ci=new z,Vc=new z,li=new z,Rs=new z,Cs=new z,nh=new z,Hc=new z,Gc=new z,Wc=new z,Xc=new at,qc=new at,Yc=new at,Li=class s{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Vn.subVectors(e,t),i.cross(Vn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Vn.subVectors(i,t),ci.subVectors(n,t),Vc.subVectors(e,t);let o=Vn.dot(Vn),a=Vn.dot(ci),c=Vn.dot(Vc),l=ci.dot(ci),u=ci.dot(Vc),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,m=(l*c-a*u)*d,g=(o*u-a*c)*d;return r.set(1-m-g,g,m)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,li)===null?!1:li.x>=0&&li.y>=0&&li.x+li.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,li)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,li.x),c.addScaledVector(o,li.y),c.addScaledVector(a,li.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return Xc.setScalar(0),qc.setScalar(0),Yc.setScalar(0),Xc.fromBufferAttribute(e,t),qc.fromBufferAttribute(e,n),Yc.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Xc,r.x),o.addScaledVector(qc,r.y),o.addScaledVector(Yc,r.z),o}static isFrontFacing(e,t,n,i){return Vn.subVectors(n,t),ci.subVectors(e,t),Vn.cross(ci).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Vn.subVectors(this.c,this.b),ci.subVectors(this.a,this.b),Vn.cross(ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;Rs.subVectors(i,n),Cs.subVectors(r,n),Hc.subVectors(e,n);let c=Rs.dot(Hc),l=Cs.dot(Hc);if(c<=0&&l<=0)return t.copy(n);Gc.subVectors(e,i);let u=Rs.dot(Gc),f=Cs.dot(Gc);if(u>=0&&f<=u)return t.copy(i);let d=c*f-u*l;if(d<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(Rs,o);Wc.subVectors(e,r);let m=Rs.dot(Wc),g=Cs.dot(Wc);if(g>=0&&m<=g)return t.copy(r);let _=m*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(Cs,a);let h=u*g-m*f;if(h<=0&&f-u>=0&&m-g>=0)return nh.subVectors(r,i),a=(f-u)/(f-u+(m-g)),t.copy(i).addScaledVector(nh,a);let p=1/(h+_+d);return o=_*p,a=d*p,t.copy(n).addScaledVector(Rs,o).addScaledVector(Cs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},bf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pi={h:0,s:0,l:0},Uo={h:0,s:0,l:0};function Zc(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var ke=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Rt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=gt.workingColorSpace){return this.r=e,this.g=t,this.b=n,gt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=gt.workingColorSpace){if(e=Ol(e,1),t=ut(t,0,1),n=ut(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Zc(o,r,e+1/3),this.g=Zc(o,r,e),this.b=Zc(o,r,e-1/3)}return gt.colorSpaceToWorking(this,i),this}setStyle(e,t=Rt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Rt){let n=bf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hi(e.r),this.g=hi(e.g),this.b=hi(e.b),this}copyLinearToSRGB(e){return this.r=Ns(e.r),this.g=Ns(e.g),this.b=Ns(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Rt){return gt.workingToColorSpace(rn.copy(this),e),Math.round(ut(rn.r*255,0,255))*65536+Math.round(ut(rn.g*255,0,255))*256+Math.round(ut(rn.b*255,0,255))}getHexString(e=Rt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.workingToColorSpace(rn.copy(this),t);let n=rn.r,i=rn.g,r=rn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=u<=.5?f/(o+a):f/(2-o-a),o){case n:c=(i-r)/f+(i<r?6:0);break;case i:c=(r-n)/f+2;break;case r:c=(n-i)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=gt.workingColorSpace){return gt.workingToColorSpace(rn.copy(this),t),e.r=rn.r,e.g=rn.g,e.b=rn.b,e}getStyle(e=Rt){gt.workingToColorSpace(rn.copy(this),e);let t=rn.r,n=rn.g,i=rn.b;return e!==Rt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Pi),this.setHSL(Pi.h+e,Pi.s+t,Pi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Pi),e.getHSL(Uo);let n=Cr(Pi.h,Uo.h,t),i=Cr(Pi.s,Uo.s,t),r=Cr(Pi.l,Uo.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new ke;ke.NAMES=bf;var xp=0,dn=class extends fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=Dn(),this.name="",this.type="Material",this.blending=Ji,this.side=Wn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ta,this.blendDst=na,this.blendEquation=Ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=$i,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zi,this.stencilZFail=Zi,this.stencilZPass=Zi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ji&&(n.blending=this.blending),this.side!==Wn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ta&&(n.blendSrc=this.blendSrc),this.blendDst!==na&&(n.blendDst=this.blendDst),this.blendEquation!==Ui&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==$i&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==hl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Zi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Zi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Zi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Dt=class extends dn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=Ia,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Wt=new z,No=new Ne,_p=0,Xt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_p++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ia,this.updateRanges=[],this.gpuType=Fn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)No.fromBufferAttribute(this,t),No.applyMatrix3(e),this.setXY(t,No.x,No.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix3(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Hn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=yt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Hn(t,this.array)),t}setX(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Hn(t,this.array)),t}setY(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Hn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Hn(t,this.array)),t}setW(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),i=yt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),i=yt(i,this.array),r=yt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ia&&(e.usage=this.usage),e}};var Nr=class extends Xt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Fr=class extends Xt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ct=class extends Xt{constructor(e,t,n){super(new Float32Array(e),t,n)}},vp=0,Pn=new nt,Kc=new Ct,Is=new z,wn=new Gt,br=new Gt,Jt=new z,Ut=class s extends fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=Dn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Bl(e)?Fr:Nr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new lt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Pn.makeRotationFromQuaternion(e),this.applyMatrix4(Pn),this}rotateX(e){return Pn.makeRotationX(e),this.applyMatrix4(Pn),this}rotateY(e){return Pn.makeRotationY(e),this.applyMatrix4(Pn),this}rotateZ(e){return Pn.makeRotationZ(e),this.applyMatrix4(Pn),this}translate(e,t,n){return Pn.makeTranslation(e,t,n),this.applyMatrix4(Pn),this}scale(e,t,n){return Pn.makeScale(e,t,n),this.applyMatrix4(Pn),this}lookAt(e){return Kc.lookAt(e),Kc.updateMatrix(),this.applyMatrix4(Kc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Is).negate(),this.translate(Is.x,Is.y,Is.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ct(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];wn.setFromBufferAttribute(r),this.morphTargetsRelative?(Jt.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint(Jt),Jt.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(Jt)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let n=this.boundingSphere.center;if(wn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];br.setFromBufferAttribute(a),this.morphTargetsRelative?(Jt.addVectors(wn.min,br.min),wn.expandByPoint(Jt),Jt.addVectors(wn.max,br.max),wn.expandByPoint(Jt)):(wn.expandByPoint(br.min),wn.expandByPoint(br.max))}wn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Jt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Jt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Jt.fromBufferAttribute(a,l),c&&(Is.fromBufferAttribute(e,l),Jt.add(Is)),i=Math.max(i,n.distanceToSquared(Jt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Xt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let E=0;E<n.count;E++)a[E]=new z,c[E]=new z;let l=new z,u=new z,f=new z,d=new Ne,m=new Ne,g=new Ne,_=new z,h=new z;function p(E,S,w){l.fromBufferAttribute(n,E),u.fromBufferAttribute(n,S),f.fromBufferAttribute(n,w),d.fromBufferAttribute(r,E),m.fromBufferAttribute(r,S),g.fromBufferAttribute(r,w),u.sub(l),f.sub(l),m.sub(d),g.sub(d);let P=1/(m.x*g.y-g.x*m.y);isFinite(P)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(f,-m.y).multiplyScalar(P),h.copy(f).multiplyScalar(m.x).addScaledVector(u,-g.x).multiplyScalar(P),a[E].add(_),a[S].add(_),a[w].add(_),c[E].add(h),c[S].add(h),c[w].add(h))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let E=0,S=M.length;E<S;++E){let w=M[E],P=w.start,O=w.count;for(let C=P,U=P+O;C<U;C+=3)p(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let v=new z,x=new z,y=new z,b=new z;function T(E){y.fromBufferAttribute(i,E),b.copy(y);let S=a[E];v.copy(S),v.sub(y.multiplyScalar(y.dot(S))).normalize(),x.crossVectors(b,S);let P=x.dot(c[E])<0?-1:1;o.setXYZW(E,v.x,v.y,v.z,P)}for(let E=0,S=M.length;E<S;++E){let w=M[E],P=w.start,O=w.count;for(let C=P,U=P+O;C<U;C+=3)T(e.getX(C+0)),T(e.getX(C+1)),T(e.getX(C+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Xt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);let i=new z,r=new z,o=new z,a=new z,c=new z,l=new z,u=new z,f=new z;if(e)for(let d=0,m=e.count;d<m;d+=3){let g=e.getX(d+0),_=e.getX(d+1),h=e.getX(d+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,h),u.subVectors(o,r),f.subVectors(i,r),u.cross(f),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,h),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(h,l.x,l.y,l.z)}else for(let d=0,m=t.count;d<m;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),f.subVectors(i,r),u.cross(f),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Jt.fromBufferAttribute(e,t),Jt.normalize(),e.setXYZ(t,Jt.x,Jt.y,Jt.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,f=a.normalized,d=new l.constructor(c.length*u),m=0,g=0;for(let _=0,h=c.length;_<h;_++){a.isInterleavedBufferAttribute?m=c[_]*a.data.stride+a.offset:m=c[_]*u;for(let p=0;p<u;p++)d[g++]=l[m++]}return new Xt(d,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,f=l.length;u<f;u++){let d=l[u],m=e(d,n);c.push(m)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let f=0,d=l.length;f<d;f++){let m=l[f];u.push(m.toJSON(e.data))}u.length>0&&(i[c]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let u=i[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],f=r[l];for(let d=0,m=f.length;d<m;d++)u.push(f[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ih=new nt,qi=new Fi,Fo=new gn,sh=new z,Oo=new z,Bo=new z,zo=new z,Jc=new z,ko=new z,rh=new z,Vo=new z,dt=class extends Ct{constructor(e=new Ut,t=new Dt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){ko.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],f=r[c];u!==0&&(Jc.fromBufferAttribute(f,e),o?ko.addScaledVector(Jc,u):ko.addScaledVector(Jc.sub(t),u))}t.add(ko)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fo.copy(n.boundingSphere),Fo.applyMatrix4(r),qi.copy(e.ray).recast(e.near),!(Fo.containsPoint(qi.origin)===!1&&(qi.intersectSphere(Fo,sh)===null||qi.origin.distanceToSquared(sh)>(e.far-e.near)**2))&&(ih.copy(r).invert(),qi.copy(e.ray).applyMatrix4(ih),!(n.boundingBox!==null&&qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,qi)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,d=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let h=d[g],p=o[h.materialIndex],M=Math.max(h.start,m.start),v=Math.min(a.count,Math.min(h.start+h.count,m.start+m.count));for(let x=M,y=v;x<y;x+=3){let b=a.getX(x),T=a.getX(x+1),E=a.getX(x+2);i=Ho(this,p,e,n,l,u,f,b,T,E),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=h.materialIndex,t.push(i))}}else{let g=Math.max(0,m.start),_=Math.min(a.count,m.start+m.count);for(let h=g,p=_;h<p;h+=3){let M=a.getX(h),v=a.getX(h+1),x=a.getX(h+2);i=Ho(this,o,e,n,l,u,f,M,v,x),i&&(i.faceIndex=Math.floor(h/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let h=d[g],p=o[h.materialIndex],M=Math.max(h.start,m.start),v=Math.min(c.count,Math.min(h.start+h.count,m.start+m.count));for(let x=M,y=v;x<y;x+=3){let b=x,T=x+1,E=x+2;i=Ho(this,p,e,n,l,u,f,b,T,E),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=h.materialIndex,t.push(i))}}else{let g=Math.max(0,m.start),_=Math.min(c.count,m.start+m.count);for(let h=g,p=_;h<p;h+=3){let M=h,v=h+1,x=h+2;i=Ho(this,o,e,n,l,u,f,M,v,x),i&&(i.faceIndex=Math.floor(h/3),t.push(i))}}}};function yp(s,e,t,n,i,r,o,a){let c;if(e.side===$t?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===Wn,a),c===null)return null;Vo.copy(a),Vo.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(Vo);return l<t.near||l>t.far?null:{distance:l,point:Vo.clone(),object:s}}function Ho(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,Oo),s.getVertexPosition(c,Bo),s.getVertexPosition(l,zo);let u=yp(s,e,t,n,Oo,Bo,zo,rh);if(u){let f=new z;Li.getBarycoord(rh,Oo,Bo,zo,f),i&&(u.uv=Li.getInterpolatedAttribute(i,a,c,l,f,new Ne)),r&&(u.uv1=Li.getInterpolatedAttribute(r,a,c,l,f,new Ne)),o&&(u.normal=Li.getInterpolatedAttribute(o,a,c,l,f,new z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new z,materialIndex:0};Li.getNormal(Oo,Bo,zo,d.normal),u.face=d,u.barycoord=f}return u}var on=class s extends Ut{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],f=[],d=0,m=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new ct(l,3)),this.setAttribute("normal",new ct(u,3)),this.setAttribute("uv",new ct(f,2));function g(_,h,p,M,v,x,y,b,T,E,S){let w=x/T,P=y/E,O=x/2,C=y/2,U=b/2,N=T+1,W=E+1,H=0,G=0,ne=new z;for(let le=0;le<W;le++){let pe=le*P-C;for(let Ae=0;Ae<N;Ae++){let ie=Ae*w-O;ne[_]=ie*M,ne[h]=pe*v,ne[p]=U,l.push(ne.x,ne.y,ne.z),ne[_]=0,ne[h]=0,ne[p]=b>0?1:-1,u.push(ne.x,ne.y,ne.z),f.push(Ae/T),f.push(1-le/E),H+=1}}for(let le=0;le<E;le++)for(let pe=0;pe<T;pe++){let Ae=d+pe+N*le,ie=d+pe+N*(le+1),Ke=d+(pe+1)+N*(le+1),Ee=d+(pe+1)+N*le;c.push(Ae,ie,Ee),c.push(ie,Ke,Ee),G+=6}a.addGroup(m,G,S),m+=G,d+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function fs(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function an(s){let e={};for(let t=0;t<s.length;t++){let n=fs(s[t]);for(let i in n)e[i]=n[i]}return e}function Mp(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function zl(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gt.workingColorSpace}var mc={clone:fs,merge:an},bp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Lt=class extends dn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bp,this.fragmentShader=Sp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fs(e.uniforms),this.uniformsGroups=Mp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Or=class extends Ct{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nt,this.projectionMatrix=new nt,this.projectionMatrixInverse=new nt,this.coordinateSystem=Gn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Di=new z,oh=new Ne,ah=new Ne,kt=class extends Or{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=es*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Rr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return es*2*Math.atan(Math.tan(Rr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Di.x,Di.y).multiplyScalar(-e/Di.z),Di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Di.x,Di.y).multiplyScalar(-e/Di.z)}getViewSize(e,t){return this.getViewBounds(e,oh,ah),t.subVectors(ah,oh)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Rr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ps=-90,Ds=1,Vs=class extends Ct{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new kt(Ps,Ds,e,t);i.layers=this.layers,this.add(i);let r=new kt(Ps,Ds,e,t);r.layers=this.layers,this.add(r);let o=new kt(Ps,Ds,e,t);o.layers=this.layers,this.add(o);let a=new kt(Ps,Ds,e,t);a.layers=this.layers,this.add(a);let c=new kt(Ps,Ds,e,t);c.layers=this.layers,this.add(c);let l=new kt(Ps,Ds,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Gn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Lr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(f,d,m),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Br=class extends Yt{constructor(e=[],t=ls,n,i,r,o,a,c,l,u){super(e,t,n,i,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Hs=class extends tn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Br(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new on(5,5,5),r=new Lt({name:"CubemapFromEquirect",uniforms:fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$t,blending:Si});r.uniforms.tEquirect.value=t;let o=new dt(i,r),a=t.minFilter;return t.minFilter===pn&&(t.minFilter=Bt),new Vs(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},Ht=class extends Ct{constructor(){super(),this.isGroup=!0,this.type="Group"}},wp={type:"move"},Gs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let _ of e.hand.values()){let h=t.getJointPose(_,n),p=this._getHandJoint(l,_);h!==null&&(p.matrix.fromArray(h.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=h.radius),p.visible=h!==null}let u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=u.position.distanceTo(f.position),m=.02,g=.005;l.inputState.pinching&&d>m+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=m-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(wp)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ht;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var zr=class extends Ct{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Un,this.environmentIntensity=1,this.environmentRotation=new Un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ws=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ia,this.updateRanges=[],this.version=0,this.uuid=Dn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Dn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Dn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},un=new z,Xs=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyMatrix4(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyNormalMatrix(e),this.setXYZ(t,un.x,un.y,un.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.transformDirection(e),this.setXYZ(t,un.x,un.y,un.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Hn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=yt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Hn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Hn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Hn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Hn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),i=yt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),i=yt(i,this.array),r=yt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Xt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var ch=new z,lh=new at,uh=new at,Tp=new z,hh=new nt,Go=new z,$c=new gn,fh=new nt,jc=new Fi,kr=class extends dt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=al,this.bindMatrix=new nt,this.bindMatrixInverse=new nt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Gt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Go),this.boundingBox.expandByPoint(Go)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new gn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Go),this.boundingSphere.expandByPoint(Go)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$c.copy(this.boundingSphere),$c.applyMatrix4(i),e.ray.intersectsSphere($c)!==!1&&(fh.copy(i).invert(),jc.copy(e.ray).applyMatrix4(fh),!(this.boundingBox!==null&&jc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,jc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new at,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===al?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===cf?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;lh.fromBufferAttribute(i.attributes.skinIndex,e),uh.fromBufferAttribute(i.attributes.skinWeight,e),ch.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=uh.getComponent(r);if(o!==0){let a=lh.getComponent(r);hh.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Tp.copy(ch).applyMatrix4(hh),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},qs=class extends Ct{constructor(){super(),this.isBone=!0,this.type="Bone"}},pi=class extends Yt{constructor(e=null,t=1,n=1,i,r,o,a,c,l=en,u=en,f,d){super(null,o,a,c,l,u,i,r,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},dh=new nt,Ep=new nt,Vr=class s{constructor(e=[],t=[]){this.uuid=Dn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new nt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new nt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Ep;dh.multiplyMatrices(a,t[r]),dh.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new pi(t,e,e,nn,Fn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new qs),this.bones.push(o),this.boneInverses.push(new nt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},Oi=class extends Xt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ls=new nt,ph=new nt,Wo=[],mh=new Gt,Ap=new nt,Sr=new dt,wr=new gn,mi=class extends dt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Oi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Ap)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Gt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ls),mh.copy(e.boundingBox).applyMatrix4(Ls),this.boundingBox.union(mh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new gn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ls),wr.copy(e.boundingSphere).applyMatrix4(Ls),this.boundingSphere.union(wr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Sr.geometry=this.geometry,Sr.material=this.material,Sr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wr.copy(this.boundingSphere),wr.applyMatrix4(n),e.ray.intersectsSphere(wr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Ls),ph.multiplyMatrices(n,Ls),Sr.matrixWorld=ph,Sr.raycast(e,Wo);for(let o=0,a=Wo.length;o<a;o++){let c=Wo[o];c.instanceId=r,c.object=this,t.push(c)}Wo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Oi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new pi(new Float32Array(i*this.count),i,this.count,Bi,Fn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Qc=new z,Rp=new z,Cp=new lt,hn=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Qc.subVectors(n,t).cross(Rp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Qc),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Cp.getNormalMatrix(e),i=this.coplanarPoint(Qc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Yi=new gn,Ip=new Ne(.5,.5),Xo=new z,Ys=class{constructor(e=new hn,t=new hn,n=new hn,i=new hn,r=new hn,o=new hn){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Gn,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],f=r[5],d=r[6],m=r[7],g=r[8],_=r[9],h=r[10],p=r[11],M=r[12],v=r[13],x=r[14],y=r[15];if(i[0].setComponents(l-o,m-u,p-g,y-M).normalize(),i[1].setComponents(l+o,m+u,p+g,y+M).normalize(),i[2].setComponents(l+a,m+f,p+_,y+v).normalize(),i[3].setComponents(l-a,m-f,p-_,y-v).normalize(),n)i[4].setComponents(c,d,h,x).normalize(),i[5].setComponents(l-c,m-d,p-h,y-x).normalize();else if(i[4].setComponents(l-c,m-d,p-h,y-x).normalize(),t===Gn)i[5].setComponents(l+c,m+d,p+h,y+x).normalize();else if(t===Lr)i[5].setComponents(c,d,h,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Yi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Yi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Yi)}intersectsSprite(e){Yi.center.set(0,0,0);let t=Ip.distanceTo(e.center);return Yi.radius=.7071067811865476+t,Yi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Yi)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Xo.x=i.normal.x>0?e.max.x:e.min.x,Xo.y=i.normal.y>0?e.max.y:e.min.y,Xo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Xo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Zs=class extends dn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},oa=new z,aa=new z,gh=new nt,Tr=new Fi,qo=new gn,el=new z,xh=new z,ts=class extends Ct{constructor(e=new Ut,t=new Zs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)oa.fromBufferAttribute(t,i-1),aa.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=oa.distanceTo(aa);e.setAttribute("lineDistance",new ct(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qo.copy(n.boundingSphere),qo.applyMatrix4(i),qo.radius+=r,e.ray.intersectsSphere(qo)===!1)return;gh.copy(i).invert(),Tr.copy(e.ray).applyMatrix4(gh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let m=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let _=m,h=g-1;_<h;_+=l){let p=u.getX(_),M=u.getX(_+1),v=Yo(this,e,Tr,c,p,M,_);v&&t.push(v)}if(this.isLineLoop){let _=u.getX(g-1),h=u.getX(m),p=Yo(this,e,Tr,c,_,h,g-1);p&&t.push(p)}}else{let m=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let _=m,h=g-1;_<h;_+=l){let p=Yo(this,e,Tr,c,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){let _=Yo(this,e,Tr,c,g-1,m,g-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Yo(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(oa.fromBufferAttribute(a,i),aa.fromBufferAttribute(a,r),t.distanceSqToSegment(oa,aa,el,xh)>n)return;el.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(el);if(!(l<e.near||l>e.far))return{distance:l,point:xh.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var _h=new z,vh=new z,Hr=class extends ts{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)_h.fromBufferAttribute(t,i),vh.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+_h.distanceTo(vh);e.setAttribute("lineDistance",new ct(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Gr=class extends ts{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ks=class extends dn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},yh=new nt,fl=new Fi,Zo=new gn,Ko=new z,Wr=class extends Ct{constructor(e=new Ut,t=new Ks){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zo.copy(n.boundingSphere),Zo.applyMatrix4(i),Zo.radius+=r,e.ray.intersectsSphere(Zo)===!1)return;yh.copy(i).invert(),fl.copy(e.ray).applyMatrix4(yh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,f=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),m=Math.min(l.count,o.start+o.count);for(let g=d,_=m;g<_;g++){let h=l.getX(g);Ko.fromBufferAttribute(f,h),Mh(Ko,h,c,i,e,t,this)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let g=d,_=m;g<_;g++)Ko.fromBufferAttribute(f,g),Mh(Ko,g,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Mh(s,e,t,n,i,r,o){let a=fl.distanceSqToPoint(s);if(a<t){let c=new z;fl.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var ns=class extends Yt{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},is=class extends Yt{constructor(e,t,n=ti,i,r,o,a=en,c=en,l,u=Fs,f=1){if(u!==Fs&&u!==rr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:f};super(d,i,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new zs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Xr=class extends Yt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var qr=class s extends Ut{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new z,u=new Ne;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,d=3;f<=t;f++,d+=3){let m=n+f/t*i;l.x=e*Math.cos(m),l.y=e*Math.sin(m),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,c.push(u.x,u.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ct(o,3)),this.setAttribute("normal",new ct(a,3)),this.setAttribute("uv",new ct(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Zn=class s extends Ut{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let u=[],f=[],d=[],m=[],g=0,_=[],h=n/2,p=0;M(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new ct(f,3)),this.setAttribute("normal",new ct(d,3)),this.setAttribute("uv",new ct(m,2));function M(){let x=new z,y=new z,b=0,T=(t-e)/n;for(let E=0;E<=r;E++){let S=[],w=E/r,P=w*(t-e)+e;for(let O=0;O<=i;O++){let C=O/i,U=C*c+a,N=Math.sin(U),W=Math.cos(U);y.x=P*N,y.y=-w*n+h,y.z=P*W,f.push(y.x,y.y,y.z),x.set(N,T,W).normalize(),d.push(x.x,x.y,x.z),m.push(C,1-w),S.push(g++)}_.push(S)}for(let E=0;E<i;E++)for(let S=0;S<r;S++){let w=_[S][E],P=_[S+1][E],O=_[S+1][E+1],C=_[S][E+1];(e>0||S!==0)&&(u.push(w,P,C),b+=3),(t>0||S!==r-1)&&(u.push(P,O,C),b+=3)}l.addGroup(p,b,0),p+=b}function v(x){let y=g,b=new Ne,T=new z,E=0,S=x===!0?e:t,w=x===!0?1:-1;for(let O=1;O<=i;O++)f.push(0,h*w,0),d.push(0,w,0),m.push(.5,.5),g++;let P=g;for(let O=0;O<=i;O++){let U=O/i*c+a,N=Math.cos(U),W=Math.sin(U);T.x=S*W,T.y=h*w,T.z=S*N,f.push(T.x,T.y,T.z),d.push(0,w,0),b.x=N*.5+.5,b.y=W*.5*w+.5,m.push(b.x,b.y),g++}for(let O=0;O<i;O++){let C=y+O,U=P+O;x===!0?u.push(U,U+1,C):u.push(U+1,U,C),E+=3}l.addGroup(p,E,x===!0?1:2),p+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Tn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);let u=n[i],d=n[i+1]-u,m=(o-u)/d;return(i+m)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),c=t||(o.isVector2?new Ne:new z);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new z,i=[],r=[],o=[],a=new z,c=new nt;for(let m=0;m<=e;m++){let g=m/e;i[m]=this.getTangentAt(g,new z)}r[0]=new z,o[0]=new z;let l=Number.MAX_VALUE,u=Math.abs(i[0].x),f=Math.abs(i[0].y),d=Math.abs(i[0].z);u<=l&&(l=u,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(i[m-1],i[m]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ut(i[m-1].dot(i[m]),-1,1));r[m].applyMatrix4(c.makeRotationAxis(a,g))}o[m].crossVectors(i[m],r[m])}if(t===!0){let m=Math.acos(ut(r[0].dot(r[e]),-1,1));m/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(m=-m);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(i[g],m*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Js=class extends Tn{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Ne){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,m=l-this.aY;c=d*u-m*f+this.aX,l=d*f+m*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ca=class extends Js{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function kl(){let s=0,e=0,t=0,n=0;function i(r,o,a,c){s=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,f){let d=(o-r)/l-(a-r)/(l+u)+(a-o)/u,m=(a-o)/u-(c-o)/(u+f)+(c-a)/f;d*=u,m*=u,i(o,a,d,m)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var Jo=new z,tl=new kl,nl=new kl,il=new kl,Kn=class extends Tn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new z){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=i[(a-1)%r]:(Jo.subVectors(i[0],i[1]).add(i[0]),l=Jo);let f=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(Jo.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=Jo),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(f),m),_=Math.pow(f.distanceToSquared(d),m),h=Math.pow(d.distanceToSquared(u),m);_<1e-4&&(_=1),g<1e-4&&(g=_),h<1e-4&&(h=_),tl.initNonuniformCatmullRom(l.x,f.x,d.x,u.x,g,_,h),nl.initNonuniformCatmullRom(l.y,f.y,d.y,u.y,g,_,h),il.initNonuniformCatmullRom(l.z,f.z,d.z,u.z,g,_,h)}else this.curveType==="catmullrom"&&(tl.initCatmullRom(l.x,f.x,d.x,u.x,this.tension),nl.initCatmullRom(l.y,f.y,d.y,u.y,this.tension),il.initCatmullRom(l.z,f.z,d.z,u.z,this.tension));return n.set(tl.calc(c),nl.calc(c),il.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new z().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function bh(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,c=s*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*s+t}function Pp(s,e){let t=1-s;return t*t*e}function Dp(s,e){return 2*(1-s)*s*e}function Lp(s,e){return s*s*e}function Ir(s,e,t,n){return Pp(s,e)+Dp(s,t)+Lp(s,n)}function Up(s,e){let t=1-s;return t*t*t*e}function Np(s,e){let t=1-s;return 3*t*t*s*e}function Fp(s,e){return 3*(1-s)*s*s*e}function Op(s,e){return s*s*s*e}function Pr(s,e,t,n,i){return Up(s,e)+Np(s,t)+Fp(s,n)+Op(s,i)}var Yr=class extends Tn{constructor(e=new Ne,t=new Ne,n=new Ne,i=new Ne){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Ne){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Pr(e,i.x,r.x,o.x,a.x),Pr(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},la=class extends Tn{constructor(e=new z,t=new z,n=new z,i=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new z){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Pr(e,i.x,r.x,o.x,a.x),Pr(e,i.y,r.y,o.y,a.y),Pr(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Zr=class extends Tn{constructor(e=new Ne,t=new Ne){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ne){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ne){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ua=class extends Tn{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Kr=class extends Tn{constructor(e=new Ne,t=new Ne,n=new Ne){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ne){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Ir(e,i.x,r.x,o.x),Ir(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jr=class extends Tn{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Ir(e,i.x,r.x,o.x),Ir(e,i.y,r.y,o.y),Ir(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$r=class extends Tn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ne){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],u=i[o>i.length-2?i.length-1:o+1],f=i[o>i.length-3?i.length-1:o+2];return n.set(bh(a,c.x,l.x,u.x,f.x),bh(a,c.y,l.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Ne().fromArray(i))}return this}},ha=Object.freeze({__proto__:null,ArcCurve:ca,CatmullRomCurve3:Kn,CubicBezierCurve:Yr,CubicBezierCurve3:la,EllipseCurve:Js,LineCurve:Zr,LineCurve3:ua,QuadraticBezierCurve:Kr,QuadraticBezierCurve3:Jr,SplineCurve:$r}),fa=class extends Tn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ha[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new ha[i.type]().fromJSON(i))}return this}},jr=class extends fa{constructor(e){super(),this.type="Path",this.currentPoint=new Ne,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Zr(this.currentPoint.clone(),new Ne(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new Kr(this.currentPoint.clone(),new Ne(e,t),new Ne(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){let a=new Yr(this.currentPoint.clone(),new Ne(e,t),new Ne(n,i),new Ne(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new $r(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,i,r,o,a,c),this}absellipse(e,t,n,i,r,o,a,c){let l=new Js(e,t,n,i,r,o,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},$s=class extends jr{constructor(e){super(e),this.uuid=Dn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new jr().fromJSON(i))}return this}};function Bp(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=Sf(s,0,i,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Gp(s,e,r,t)),s.length>80*t){a=1/0,c=1/0;let u=-1/0,f=-1/0;for(let d=t;d<i;d+=t){let m=s[d],g=s[d+1];m<a&&(a=m),g<c&&(c=g),m>u&&(u=m),g>f&&(f=g)}l=Math.max(u-a,f-c),l=l!==0?32767/l:0}return Qr(r,o,t,a,c,l,0),o}function Sf(s,e,t,n,i){let r;if(i===e0(s,e,t,n)>0)for(let o=e;o<t;o+=n)r=Sh(o/n|0,s[o],s[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Sh(o/n|0,s[o],s[o+1],r);return r&&js(r,r.next)&&(to(r),r=r.next),r}function ss(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(js(t,t.next)||Ot(t.prev,t,t.next)===0)){if(to(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Qr(s,e,t,n,i,r,o){if(!s)return;!o&&r&&Zp(s,n,i,r);let a=s;for(;s.prev!==s.next;){let c=s.prev,l=s.next;if(r?kp(s,n,i,r):zp(s)){e.push(c.i,s.i,l.i),to(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=Vp(ss(s),e),Qr(s,e,t,n,i,r,2)):o===2&&Hp(s,e,t,n,i,r):Qr(ss(s),e,t,n,i,r,1);break}}}function zp(s){let e=s.prev,t=s,n=s.next;if(Ot(e,t,n)>=0)return!1;let i=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=Math.min(i,r,o),f=Math.min(a,c,l),d=Math.max(i,r,o),m=Math.max(a,c,l),g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=d&&g.y>=f&&g.y<=m&&Ar(i,a,r,c,o,l,g.x,g.y)&&Ot(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function kp(s,e,t,n){let i=s.prev,r=s,o=s.next;if(Ot(i,r,o)>=0)return!1;let a=i.x,c=r.x,l=o.x,u=i.y,f=r.y,d=o.y,m=Math.min(a,c,l),g=Math.min(u,f,d),_=Math.max(a,c,l),h=Math.max(u,f,d),p=dl(m,g,e,t,n),M=dl(_,h,e,t,n),v=s.prevZ,x=s.nextZ;for(;v&&v.z>=p&&x&&x.z<=M;){if(v.x>=m&&v.x<=_&&v.y>=g&&v.y<=h&&v!==i&&v!==o&&Ar(a,u,c,f,l,d,v.x,v.y)&&Ot(v.prev,v,v.next)>=0||(v=v.prevZ,x.x>=m&&x.x<=_&&x.y>=g&&x.y<=h&&x!==i&&x!==o&&Ar(a,u,c,f,l,d,x.x,x.y)&&Ot(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;v&&v.z>=p;){if(v.x>=m&&v.x<=_&&v.y>=g&&v.y<=h&&v!==i&&v!==o&&Ar(a,u,c,f,l,d,v.x,v.y)&&Ot(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;x&&x.z<=M;){if(x.x>=m&&x.x<=_&&x.y>=g&&x.y<=h&&x!==i&&x!==o&&Ar(a,u,c,f,l,d,x.x,x.y)&&Ot(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Vp(s,e){let t=s;do{let n=t.prev,i=t.next.next;!js(n,i)&&Tf(n,t,t.next,i)&&eo(n,i)&&eo(i,n)&&(e.push(n.i,t.i,i.i),to(t),to(t.next),t=s=i),t=t.next}while(t!==s);return ss(t)}function Hp(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&$p(o,a)){let c=Ef(o,a);o=ss(o,o.next),c=ss(c,c.next),Qr(o,e,t,n,i,r,0),Qr(c,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function Gp(s,e,t,n){let i=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:s.length,l=Sf(s,a,c,n,!1);l===l.next&&(l.steiner=!0),i.push(Jp(l))}i.sort(Wp);for(let r=0;r<i.length;r++)t=Xp(i[r],t);return t}function Wp(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function Xp(s,e){let t=qp(s,e);if(!t)return e;let n=Ef(t,s);return ss(n,n.next),ss(t,t.next)}function qp(s,e){let t=e,n=s.x,i=s.y,r=-1/0,o;if(js(s,t))return t;do{if(js(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let f=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,o=t.x<t.next.x?t:t.next,f===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&wf(i<l?n:r,i,c,l,i<l?r:n,i,t.x,t.y)){let f=Math.abs(i-t.y)/(n-t.x);eo(t,s)&&(f<u||f===u&&(t.x>o.x||t.x===o.x&&Yp(o,t)))&&(o=t,u=f)}t=t.next}while(t!==a);return o}function Yp(s,e){return Ot(s.prev,s,e.prev)<0&&Ot(e.next,s,s.next)<0}function Zp(s,e,t,n){let i=s;do i.z===0&&(i.z=dl(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Kp(i)}function Kp(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,t*=2}while(e>1);return s}function dl(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function Jp(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function wf(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function Ar(s,e,t,n,i,r,o,a){return!(s===o&&e===a)&&wf(s,e,t,n,i,r,o,a)}function $p(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!jp(s,e)&&(eo(s,e)&&eo(e,s)&&Qp(s,e)&&(Ot(s.prev,s,e.prev)||Ot(s,e.prev,e))||js(s,e)&&Ot(s.prev,s,s.next)>0&&Ot(e.prev,e,e.next)>0)}function Ot(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function js(s,e){return s.x===e.x&&s.y===e.y}function Tf(s,e,t,n){let i=jo(Ot(s,e,t)),r=jo(Ot(s,e,n)),o=jo(Ot(t,n,s)),a=jo(Ot(t,n,e));return!!(i!==r&&o!==a||i===0&&$o(s,t,e)||r===0&&$o(s,n,e)||o===0&&$o(t,s,n)||a===0&&$o(t,e,n))}function $o(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function jo(s){return s>0?1:s<0?-1:0}function jp(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Tf(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function eo(s,e){return Ot(s.prev,s,s.next)<0?Ot(s,e,s.next)>=0&&Ot(s,s.prev,e)>=0:Ot(s,e,s.prev)<0||Ot(s,s.next,e)<0}function Qp(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Ef(s,e){let t=pl(s.i,s.x,s.y),n=pl(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Sh(s,e,t,n){let i=pl(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function to(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function pl(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function e0(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var ml=class{static triangulate(e,t,n=2){return Bp(e,t,n)}},Ki=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];wh(e),Th(n,e);let o=e.length;t.forEach(wh);for(let c=0;c<t.length;c++)i.push(o),o+=t[c].length,Th(n,t[c]);let a=ml.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function wh(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Th(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var no=class s extends Ut{constructor(e=new $s([new Ne(.5,.5),new Ne(-.5,.5),new Ne(-.5,-.5),new Ne(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new ct(i,3)),this.setAttribute("uv",new ct(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,m=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:m-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,h=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:t0,v,x=!1,y,b,T,E;p&&(v=p.getSpacedPoints(u),x=!0,d=!1,y=p.computeFrenetFrames(u,!1),b=new z,T=new z,E=new z),d||(h=0,m=0,g=0,_=0);let S=a.extractPoints(l),w=S.shape,P=S.holes;if(!Ki.isClockWise(w)){w=w.reverse();for(let ve=0,ce=P.length;ve<ce;ve++){let he=P[ve];Ki.isClockWise(he)&&(P[ve]=he.reverse())}}function C(ve){let he=10000000000000001e-36,ae=ve[0];for(let Ie=1;Ie<=ve.length;Ie++){let Se=Ie%ve.length,Ce=ve[Se],Ye=Ce.x-ae.x,He=Ce.y-ae.y,L=Ye*Ye+He*He,A=Math.max(Math.abs(Ce.x),Math.abs(Ce.y),Math.abs(ae.x),Math.abs(ae.y)),j=he*A*A;if(L<=j){ve.splice(Se,1),Ie--;continue}ae=Ce}}C(w),P.forEach(C);let U=P.length,N=w;for(let ve=0;ve<U;ve++){let ce=P[ve];w=w.concat(ce)}function W(ve,ce,he){return ce||console.error("THREE.ExtrudeGeometry: vec does not exist"),ve.clone().addScaledVector(ce,he)}let H=w.length;function G(ve,ce,he){let ae,Ie,Se,Ce=ve.x-ce.x,Ye=ve.y-ce.y,He=he.x-ve.x,L=he.y-ve.y,A=Ce*Ce+Ye*Ye,j=Ce*L-Ye*He;if(Math.abs(j)>Number.EPSILON){let fe=Math.sqrt(A),se=Math.sqrt(He*He+L*L),F=ce.x-Ye/fe,Y=ce.y+Ce/fe,V=he.x-L/se,J=he.y+He/se,re=((V-F)*L-(J-Y)*He)/(Ce*L-Ye*He);ae=F+Ce*re-ve.x,Ie=Y+Ye*re-ve.y;let Q=ae*ae+Ie*Ie;if(Q<=2)return new Ne(ae,Ie);Se=Math.sqrt(Q/2)}else{let fe=!1;Ce>Number.EPSILON?He>Number.EPSILON&&(fe=!0):Ce<-Number.EPSILON?He<-Number.EPSILON&&(fe=!0):Math.sign(Ye)===Math.sign(L)&&(fe=!0),fe?(ae=-Ye,Ie=Ce,Se=Math.sqrt(A)):(ae=Ce,Ie=Ye,Se=Math.sqrt(A/2))}return new Ne(ae/Se,Ie/Se)}let ne=[];for(let ve=0,ce=N.length,he=ce-1,ae=ve+1;ve<ce;ve++,he++,ae++)he===ce&&(he=0),ae===ce&&(ae=0),ne[ve]=G(N[ve],N[he],N[ae]);let le=[],pe,Ae=ne.concat();for(let ve=0,ce=U;ve<ce;ve++){let he=P[ve];pe=[];for(let ae=0,Ie=he.length,Se=Ie-1,Ce=ae+1;ae<Ie;ae++,Se++,Ce++)Se===Ie&&(Se=0),Ce===Ie&&(Ce=0),pe[ae]=G(he[ae],he[Se],he[Ce]);le.push(pe),Ae=Ae.concat(pe)}let ie;if(h===0)ie=Ki.triangulateShape(N,P);else{let ve=[],ce=[];for(let he=0;he<h;he++){let ae=he/h,Ie=m*Math.cos(ae*Math.PI/2),Se=g*Math.sin(ae*Math.PI/2)+_;for(let Ce=0,Ye=N.length;Ce<Ye;Ce++){let He=W(N[Ce],ne[Ce],Se);ye(He.x,He.y,-Ie),ae===0&&ve.push(He)}for(let Ce=0,Ye=U;Ce<Ye;Ce++){let He=P[Ce];pe=le[Ce];let L=[];for(let A=0,j=He.length;A<j;A++){let fe=W(He[A],pe[A],Se);ye(fe.x,fe.y,-Ie),ae===0&&L.push(fe)}ae===0&&ce.push(L)}}ie=Ki.triangulateShape(ve,ce)}let Ke=ie.length,Ee=g+_;for(let ve=0;ve<H;ve++){let ce=d?W(w[ve],Ae[ve],Ee):w[ve];x?(T.copy(y.normals[0]).multiplyScalar(ce.x),b.copy(y.binormals[0]).multiplyScalar(ce.y),E.copy(v[0]).add(T).add(b),ye(E.x,E.y,E.z)):ye(ce.x,ce.y,0)}for(let ve=1;ve<=u;ve++)for(let ce=0;ce<H;ce++){let he=d?W(w[ce],Ae[ce],Ee):w[ce];x?(T.copy(y.normals[ve]).multiplyScalar(he.x),b.copy(y.binormals[ve]).multiplyScalar(he.y),E.copy(v[ve]).add(T).add(b),ye(E.x,E.y,E.z)):ye(he.x,he.y,f/u*ve)}for(let ve=h-1;ve>=0;ve--){let ce=ve/h,he=m*Math.cos(ce*Math.PI/2),ae=g*Math.sin(ce*Math.PI/2)+_;for(let Ie=0,Se=N.length;Ie<Se;Ie++){let Ce=W(N[Ie],ne[Ie],ae);ye(Ce.x,Ce.y,f+he)}for(let Ie=0,Se=P.length;Ie<Se;Ie++){let Ce=P[Ie];pe=le[Ie];for(let Ye=0,He=Ce.length;Ye<He;Ye++){let L=W(Ce[Ye],pe[Ye],ae);x?ye(L.x,L.y+v[u-1].y,v[u-1].x+he):ye(L.x,L.y,f+he)}}}k(),Z();function k(){let ve=i.length/3;if(d){let ce=0,he=H*ce;for(let ae=0;ae<Ke;ae++){let Ie=ie[ae];Be(Ie[2]+he,Ie[1]+he,Ie[0]+he)}ce=u+h*2,he=H*ce;for(let ae=0;ae<Ke;ae++){let Ie=ie[ae];Be(Ie[0]+he,Ie[1]+he,Ie[2]+he)}}else{for(let ce=0;ce<Ke;ce++){let he=ie[ce];Be(he[2],he[1],he[0])}for(let ce=0;ce<Ke;ce++){let he=ie[ce];Be(he[0]+H*u,he[1]+H*u,he[2]+H*u)}}n.addGroup(ve,i.length/3-ve,0)}function Z(){let ve=i.length/3,ce=0;Te(N,ce),ce+=N.length;for(let he=0,ae=P.length;he<ae;he++){let Ie=P[he];Te(Ie,ce),ce+=Ie.length}n.addGroup(ve,i.length/3-ve,1)}function Te(ve,ce){let he=ve.length;for(;--he>=0;){let ae=he,Ie=he-1;Ie<0&&(Ie=ve.length-1);for(let Se=0,Ce=u+h*2;Se<Ce;Se++){let Ye=H*Se,He=H*(Se+1),L=ce+ae+Ye,A=ce+Ie+Ye,j=ce+Ie+He,fe=ce+ae+He;ze(L,A,j,fe)}}}function ye(ve,ce,he){c.push(ve),c.push(ce),c.push(he)}function Be(ve,ce,he){Je(ve),Je(ce),Je(he);let ae=i.length/3,Ie=M.generateTopUV(n,i,ae-3,ae-2,ae-1);B(Ie[0]),B(Ie[1]),B(Ie[2])}function ze(ve,ce,he,ae){Je(ve),Je(ce),Je(ae),Je(ce),Je(he),Je(ae);let Ie=i.length/3,Se=M.generateSideWallUV(n,i,Ie-6,Ie-3,Ie-2,Ie-1);B(Se[0]),B(Se[1]),B(Se[3]),B(Se[1]),B(Se[2]),B(Se[3])}function Je(ve){i.push(c[ve*3+0]),i.push(c[ve*3+1]),i.push(c[ve*3+2])}function B(ve){r.push(ve.x),r.push(ve.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return n0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new ha[i.type]().fromJSON(i)),new s(n,e.options)}},t0={generateTopUV:function(s,e,t,n,i){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[i*3],u=e[i*3+1];return[new Ne(r,o),new Ne(a,c),new Ne(l,u)]},generateSideWallUV:function(s,e,t,n,i,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],f=e[n*3+2],d=e[i*3],m=e[i*3+1],g=e[i*3+2],_=e[r*3],h=e[r*3+1],p=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new Ne(o,1-c),new Ne(l,1-f),new Ne(d,1-g),new Ne(_,1-p)]:[new Ne(a,1-c),new Ne(u,1-f),new Ne(m,1-g),new Ne(h,1-p)]}};function n0(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Qs=class s extends Ut{constructor(e=[new Ne(0,-.5),new Ne(.5,0),new Ne(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=ut(i,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],u=1/t,f=new z,d=new Ne,m=new z,g=new z,_=new z,h=0,p=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:h=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,m.x=p*1,m.y=-h,m.z=p*0,_.copy(m),m.normalize(),c.push(m.x,m.y,m.z);break;case e.length-1:c.push(_.x,_.y,_.z);break;default:h=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,m.x=p*1,m.y=-h,m.z=p*0,g.copy(m),m.x+=_.x,m.y+=_.y,m.z+=_.z,m.normalize(),c.push(m.x,m.y,m.z),_.copy(g)}for(let M=0;M<=t;M++){let v=n+M*u*i,x=Math.sin(v),y=Math.cos(v);for(let b=0;b<=e.length-1;b++){f.x=e[b].x*x,f.y=e[b].y,f.z=e[b].x*y,o.push(f.x,f.y,f.z),d.x=M/t,d.y=b/(e.length-1),a.push(d.x,d.y);let T=c[3*b+0]*x,E=c[3*b+1],S=c[3*b+0]*y;l.push(T,E,S)}}for(let M=0;M<t;M++)for(let v=0;v<e.length-1;v++){let x=v+M*e.length,y=x,b=x+e.length,T=x+e.length+1,E=x+1;r.push(y,b,E),r.push(T,E,b)}this.setIndex(r),this.setAttribute("position",new ct(o,3)),this.setAttribute("uv",new ct(a,2)),this.setAttribute("normal",new ct(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}};var Vt=class s extends Ut{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,u=c+1,f=e/a,d=t/c,m=[],g=[],_=[],h=[];for(let p=0;p<u;p++){let M=p*d-o;for(let v=0;v<l;v++){let x=v*f-r;g.push(x,-M,0),_.push(0,0,1),h.push(v/a),h.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<a;M++){let v=M+l*p,x=M+l*(p+1),y=M+1+l*(p+1),b=M+1+l*p;m.push(v,x,b),m.push(x,y,b)}this.setIndex(m),this.setAttribute("position",new ct(g,3)),this.setAttribute("normal",new ct(_,3)),this.setAttribute("uv",new ct(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var Nn=class s extends Ut{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],f=new z,d=new z,m=[],g=[],_=[],h=[];for(let p=0;p<=n;p++){let M=[],v=p/n,x=0;p===0&&o===0?x=.5/t:p===n&&c===Math.PI&&(x=-.5/t);for(let y=0;y<=t;y++){let b=y/t;f.x=-e*Math.cos(i+b*r)*Math.sin(o+v*a),f.y=e*Math.cos(o+v*a),f.z=e*Math.sin(i+b*r)*Math.sin(o+v*a),g.push(f.x,f.y,f.z),d.copy(f).normalize(),_.push(d.x,d.y,d.z),h.push(b+x,1-v),M.push(l++)}u.push(M)}for(let p=0;p<n;p++)for(let M=0;M<t;M++){let v=u[p][M+1],x=u[p][M],y=u[p+1][M],b=u[p+1][M+1];(p!==0||o>0)&&m.push(v,x,b),(p!==n-1||c<Math.PI)&&m.push(x,y,b)}this.setIndex(m),this.setAttribute("position",new ct(g,3)),this.setAttribute("normal",new ct(_,3)),this.setAttribute("uv",new ct(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var er=class s extends Ut{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],c=[],l=[],u=new z,f=new z,d=new z;for(let m=0;m<=n;m++)for(let g=0;g<=i;g++){let _=g/i*r,h=m/n*Math.PI*2;f.x=(e+t*Math.cos(h))*Math.cos(_),f.y=(e+t*Math.cos(h))*Math.sin(_),f.z=t*Math.sin(h),a.push(f.x,f.y,f.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),d.subVectors(f,u).normalize(),c.push(d.x,d.y,d.z),l.push(g/i),l.push(m/n)}for(let m=1;m<=n;m++)for(let g=1;g<=i;g++){let _=(i+1)*m+g-1,h=(i+1)*(m-1)+g-1,p=(i+1)*(m-1)+g,M=(i+1)*m+g;o.push(_,h,M),o.push(h,p,M)}this.setIndex(o),this.setAttribute("position",new ct(a,3)),this.setAttribute("normal",new ct(c,3)),this.setAttribute("uv",new ct(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var gi=class s extends Ut{constructor(e=new Jr(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new z,c=new z,l=new Ne,u=new z,f=[],d=[],m=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new ct(f,3)),this.setAttribute("normal",new ct(d,3)),this.setAttribute("uv",new ct(m,2));function _(){for(let v=0;v<t;v++)h(v);h(r===!1?t:0),M(),p()}function h(v){u=e.getPointAt(v/t,u);let x=o.normals[v],y=o.binormals[v];for(let b=0;b<=i;b++){let T=b/i*Math.PI*2,E=Math.sin(T),S=-Math.cos(T);c.x=S*x.x+E*y.x,c.y=S*x.y+E*y.y,c.z=S*x.z+E*y.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,f.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=t;v++)for(let x=1;x<=i;x++){let y=(i+1)*(v-1)+(x-1),b=(i+1)*v+(x-1),T=(i+1)*v+x,E=(i+1)*(v-1)+x;g.push(y,b,E),g.push(b,T,E)}}function M(){for(let v=0;v<=t;v++)for(let x=0;x<=i;x++)l.x=v/t,l.y=x/i,m.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new ha[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var rs=class extends dn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pc,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},xn=class extends rs{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ne(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ut(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ke(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ke(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ke(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},ft=class extends dn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new ke(16777215),this.specular=new ke(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pc,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=Ia,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var da=class extends dn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=uf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},pa=class extends dn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Qo(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function i0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function s0(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Eh(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function Af(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var xi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ma=class extends xi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:cl,endingEnd:cl}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case ll:r=e,a=2*t-n;break;case ul:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ll:o=e,c=2*n-t;break;case ul:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,m=this._weightNext,g=(n-t)/(i-t),_=g*g,h=_*g,p=-d*h+2*d*_-d*g,M=(1+d)*h+(-1.5-2*d)*_+(-.5+d)*g+1,v=(-1-m)*h+(1.5+m)*_+.5*g,x=m*h-m*_;for(let y=0;y!==a;++y)r[y]=p*o[u+y]+M*o[l+y]+v*o[c+y]+x*o[f+y];return r}},ga=class extends xi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(i-t),f=1-u;for(let d=0;d!==a;++d)r[d]=o[l+d]*f+o[c+d]*u;return r}},xa=class extends xi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},_n=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Qo(t,this.TimeBufferType),this.values=Qo(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Qo(e.times,Array),values:Qo(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new xa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ga(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ma(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ji:t=this.InterpolantFactoryMethodDiscrete;break;case Qi:t=this.InterpolantFactoryMethodLinear;break;case ea:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ji;case this.InterpolantFactoryMethodLinear:return Qi;case this.InterpolantFactoryMethodSmooth:return ea}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&i0(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ea,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(i)c=!0;else{let f=a*n,d=f-n,m=f+n;for(let g=0;g!==n;++g){let _=t[f+g];if(_!==t[d+g]||_!==t[m+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let f=a*n,d=o*n;for(let m=0;m!==n;++m)t[d+m]=t[f+m]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};_n.prototype.ValueTypeName="";_n.prototype.TimeBufferType=Float32Array;_n.prototype.ValueBufferType=Float32Array;_n.prototype.DefaultInterpolation=Qi;var _i=class extends _n{constructor(e,t,n){super(e,t,n)}};_i.prototype.ValueTypeName="bool";_i.prototype.ValueBufferType=Array;_i.prototype.DefaultInterpolation=ji;_i.prototype.InterpolantFactoryMethodLinear=void 0;_i.prototype.InterpolantFactoryMethodSmooth=void 0;var io=class extends _n{constructor(e,t,n,i){super(e,t,n,i)}};io.prototype.ValueTypeName="color";var Jn=class extends _n{constructor(e,t,n,i){super(e,t,n,i)}};Jn.prototype.ValueTypeName="number";var _a=class extends xi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t),l=e*a;for(let u=l+a;l!==u;l+=4)Ln.slerpFlat(r,0,o,l-a,o,l,c);return r}},$n=class extends _n{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new _a(this.times,this.values,this.getValueSize(),e)}};$n.prototype.ValueTypeName="quaternion";$n.prototype.InterpolantFactoryMethodSmooth=void 0;var vi=class extends _n{constructor(e,t,n){super(e,t,n)}};vi.prototype.ValueTypeName="string";vi.prototype.ValueBufferType=Array;vi.prototype.DefaultInterpolation=ji;vi.prototype.InterpolantFactoryMethodLinear=void 0;vi.prototype.InterpolantFactoryMethodSmooth=void 0;var jn=class extends _n{constructor(e,t,n,i){super(e,t,n,i)}};jn.prototype.ValueTypeName="vector";var so=class{constructor(e="",t=-1,n=[],i=lf){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Dn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(o0(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(_n.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let u=s0(c);c=Eh(c,1,u),l=Eh(l,1,u),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Jn(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(r);if(u&&u.length>1){let f=u[1],d=i[f];d||(i[f]=d=[]),d.push(l)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(f,d,m,g,_){if(m.length!==0){let h=[],p=[];Af(m,h,p,g),h.length!==0&&_.push(new f(d,h,p))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let f=0;f<l.length;f++){let d=l[f].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let m={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let _=0;_<d[g].morphTargets.length;_++)m[d[g].morphTargets[_]]=-1;for(let _ in m){let h=[],p=[];for(let M=0;M!==d[g].morphTargets.length;++M){let v=d[g];h.push(v.time),p.push(v.morphTarget===_?1:0)}i.push(new Jn(".morphTargetInfluence["+_+"]",h,p))}c=m.length*o}else{let m=".bones["+t[f].name+"]";n(jn,m+".position",d,"pos",i),n($n,m+".quaternion",d,"rot",i),n(jn,m+".scale",d,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function r0(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Jn;case"vector":case"vector2":case"vector3":case"vector4":return jn;case"color":return io;case"quaternion":return $n;case"bool":case"boolean":return _i;case"string":return vi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function o0(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=r0(s.type);if(s.times===void 0){let t=[],n=[];Af(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var Yn={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},va=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=l.length;f<d;f+=2){let m=l[f],g=l[f+1];if(m.global&&(m.lastIndex=0),m.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Rf=new va,Qn=class{constructor(e){this.manager=e!==void 0?e:Rf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Qn.DEFAULT_MATERIAL_NAME="__DEFAULT";var ui={},gl=class extends Error{constructor(e,t){super(e),this.response=t}},tr=class extends Qn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Yn.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(ui[e]!==void 0){ui[e].push({onLoad:t,onProgress:n,onError:i});return}ui[e]=[],ui[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=ui[e],f=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),m=d?parseInt(d):0,g=m!==0,_=0,h=new ReadableStream({start(p){M();function M(){f.read().then(({done:v,value:x})=>{if(v)p.close();else{_+=x.byteLength;let y=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:m});for(let b=0,T=u.length;b<T;b++){let E=u[b];E.onProgress&&E.onProgress(y)}p.enqueue(x),M()}},v=>{p.error(v)})}}});return new Response(h)}else throw new gl(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a==="")return l.text();{let f=/charset="?([^;"\s]*)"?/i.exec(a),d=f&&f[1]?f[1].toLowerCase():void 0,m=new TextDecoder(d);return l.arrayBuffer().then(g=>m.decode(g))}}}).then(l=>{Yn.add(`file:${e}`,l);let u=ui[e];delete ui[e];for(let f=0,d=u.length;f<d;f++){let m=u[f];m.onLoad&&m.onLoad(l)}}).catch(l=>{let u=ui[e];if(u===void 0)throw this.manager.itemError(e),l;delete ui[e];for(let f=0,d=u.length;f<d;f++){let m=u[f];m.onError&&m.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Us=new WeakMap,ya=class extends Qn{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Yn.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let f=Us.get(o);f===void 0&&(f=[],Us.set(o,f)),f.push({onLoad:t,onError:i})}return o}let a=Os("img");function c(){u(),t&&t(this);let f=Us.get(this)||[];for(let d=0;d<f.length;d++){let m=f[d];m.onLoad&&m.onLoad(this)}Us.delete(this),r.manager.itemEnd(e)}function l(f){u(),i&&i(f),Yn.remove(`image:${e}`);let d=Us.get(this)||[];for(let m=0;m<d.length;m++){let g=d[m];g.onError&&g.onError(f)}Us.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Yn.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var yi=class extends Qn{constructor(e){super(e)}load(e,t,n,i){let r=new Yt,o=new ya(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},os=class extends Ct{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ro=class extends os{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},sl=new nt,Ah=new z,Rh=new z,oo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ne(512,512),this.mapType=Xn,this.map=null,this.mapPass=null,this.matrix=new nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ys,this._frameExtents=new Ne(1,1),this._viewportCount=1,this._viewports=[new at(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Ah.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ah),Rh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Rh),t.updateMatrixWorld(),sl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(sl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},xl=class extends oo{constructor(){super(new kt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=es*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},ao=class extends os{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.target=new Ct,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new xl}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Ch=new nt,Er=new z,rl=new z,_l=class extends oo{constructor(){super(new kt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ne(4,2),this._viewportCount=6,this._viewports=[new at(2,1,1,1),new at(0,1,1,1),new at(3,1,1,1),new at(1,1,1,1),new at(3,0,1,1),new at(1,0,1,1)],this._cubeDirections=[new z(1,0,0),new z(-1,0,0),new z(0,0,1),new z(0,0,-1),new z(0,1,0),new z(0,-1,0)],this._cubeUps=[new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,0,1),new z(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Er.setFromMatrixPosition(e.matrixWorld),n.position.copy(Er),rl.copy(n.position),rl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(rl),n.updateMatrixWorld(),i.makeTranslation(-Er.x,-Er.y,-Er.z),Ch.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ch,n.coordinateSystem,n.reversedDepth)}},as=class extends os{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new _l}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Mi=class extends Or{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},vl=class extends oo{constructor(){super(new Mi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},cs=class extends os{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.target=new Ct,this.shadow=new vl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var bi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var ol=new WeakMap,co=class extends Qn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Yn.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(ol.has(o)===!0)i&&i(ol.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Yn.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),ol.set(c,l),Yn.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Yn.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ma=class extends kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Vl="\\[\\]\\.:\\/",a0=new RegExp("["+Vl+"]","g"),Hl="[^"+Vl+"]",c0="[^"+Vl.replace("\\.","")+"]",l0=/((?:WC+[\/:])*)/.source.replace("WC",Hl),u0=/(WCOD+)?/.source.replace("WCOD",c0),h0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hl),f0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hl),d0=new RegExp("^"+l0+u0+h0+f0+"$"),p0=["material","materials","bones","map"],yl=class{constructor(e,t,n){let i=n||At.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},At=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(a0,"")}static parseTrackName(e){let t=d0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);p0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[i];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};At.Composite=yl;At.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};At.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};At.prototype.GetterByBindingType=[At.prototype._getValue_direct,At.prototype._getValue_array,At.prototype._getValue_arrayElement,At.prototype._getValue_toArray];At.prototype.SetterByBindingTypeAndVersioning=[[At.prototype._setValue_direct,At.prototype._setValue_direct_setNeedsUpdate,At.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[At.prototype._setValue_array,At.prototype._setValue_array_setNeedsUpdate,At.prototype._setValue_array_setMatrixWorldNeedsUpdate],[At.prototype._setValue_arrayElement,At.prototype._setValue_arrayElement_setNeedsUpdate,At.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[At.prototype._setValue_fromArray,At.prototype._setValue_fromArray_setNeedsUpdate,At.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var U_=new Float32Array(1);var Ih=new nt,lo=class{constructor(e,t,n=0,i=1/0){this.ray=new Fi(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new ks,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ih.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ih),this}intersectObject(e,t=!0,n=[]){return Ml(e,this,n,t),n.sort(Ph),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Ml(e[i],this,n,t);return n.sort(Ph),n}};function Ph(s,e){return s.distance-e.distance}function Ml(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)Ml(r[o],e,t,!0)}}function Gl(s,e,t,n){let i=m0(n);switch(t){case Pl:return s*e;case Bi:return s*e/i.components*i.byteLength;case Oa:return s*e/i.components*i.byteLength;case Ll:return s*e*2/i.components*i.byteLength;case Ba:return s*e*2/i.components*i.byteLength;case Dl:return s*e*3/i.components*i.byteLength;case nn:return s*e*4/i.components*i.byteLength;case za:return s*e*4/i.components*i.byteLength;case fo:case po:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case mo:case go:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Va:case Ga:return Math.max(s,16)*Math.max(e,8)/4;case ka:case Ha:return Math.max(s,8)*Math.max(e,8)/2;case Wa:case Xa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case qa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ya:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Za:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Ka:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Ja:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case $a:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case ja:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Qa:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case ec:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case tc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case nc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case ic:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case sc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case rc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case oc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case ac:case cc:case lc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case uc:case hc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case fc:case dc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function m0(s){switch(s){case Xn:case Al:return{byteLength:1,components:1};case ir:case Rl:case En:return{byteLength:2,components:1};case Na:case Fa:return{byteLength:2,components:4};case ti:case Ua:case Fn:return{byteLength:4,components:1};case Cl:case Il:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function jf(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function x0(s){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,f=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,u),a.onUploadCallback();let m;if(l instanceof Float32Array)m=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)m=s.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?m=s.HALF_FLOAT:m=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=s.SHORT;else if(l instanceof Uint32Array)m=s.UNSIGNED_INT;else if(l instanceof Int32Array)m=s.INT;else if(l instanceof Int8Array)m=s.BYTE;else if(l instanceof Uint8Array)m=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){let u=c.array,f=c.updateRanges;if(s.bindBuffer(l,a),f.length===0)s.bufferSubData(l,0,u);else{f.sort((m,g)=>m.start-g.start);let d=0;for(let m=1;m<f.length;m++){let g=f[d],_=f[m];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,f[d]=_)}f.length=d+1;for(let m=0,g=f.length;m<g;m++){let _=f[m];s.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var _0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,v0=`#ifdef USE_ALPHAHASH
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
#endif`,y0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,M0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,b0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,S0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,w0=`#ifdef USE_AOMAP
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
#endif`,T0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,E0=`#ifdef USE_BATCHING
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
#endif`,A0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,R0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,C0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,I0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,P0=`#ifdef USE_IRIDESCENCE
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
#endif`,D0=`#ifdef USE_BUMPMAP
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
#endif`,L0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,U0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,N0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,F0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,O0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,B0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,z0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,k0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,V0=`#define PI 3.141592653589793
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
} // validated`,H0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,G0=`vec3 transformedNormal = objectNormal;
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
#endif`,W0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,X0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,q0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Y0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Z0="gl_FragColor = linearToOutputTexel( gl_FragColor );",K0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,J0=`#ifdef USE_ENVMAP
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
#endif`,$0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,j0=`#ifdef USE_ENVMAP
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
#endif`,Q0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,em=`#ifdef USE_ENVMAP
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
#endif`,tm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,nm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,im=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rm=`#ifdef USE_GRADIENTMAP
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
}`,om=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,am=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lm=`uniform bool receiveShadow;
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
#endif`,um=`#ifdef USE_ENVMAP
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
#endif`,hm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mm=`PhysicalMaterial material;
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
#endif`,gm=`struct PhysicalMaterial {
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
}`,xm=`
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
#endif`,_m=`#if defined( RE_IndirectDiffuse )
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
#endif`,vm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ym=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Tm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Em=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Am=`#if defined( USE_POINTS_UV )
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
#endif`,Rm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Im=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Pm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Dm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lm=`#ifdef USE_MORPHTARGETS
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
#endif`,Um=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Fm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Om=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,km=`#ifdef USE_NORMALMAP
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
#endif`,Vm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ym=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Km=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$m=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,eg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ng=`float getShadowMask() {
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
}`,ig=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sg=`#ifdef USE_SKINNING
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
#endif`,rg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,og=`#ifdef USE_SKINNING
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
#endif`,ag=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ug=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hg=`#ifdef USE_TRANSMISSION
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
#endif`,fg=`#ifdef USE_TRANSMISSION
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
#endif`,dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,xg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_g=`uniform sampler2D t2D;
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
}`,vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Mg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sg=`#include <common>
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
}`,wg=`#if DEPTH_PACKING == 3200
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
}`,Tg=`#define DISTANCE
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
}`,Eg=`#define DISTANCE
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
}`,Ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Rg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cg=`uniform float scale;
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
}`,Ig=`uniform vec3 diffuse;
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
}`,Pg=`#include <common>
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
}`,Dg=`uniform vec3 diffuse;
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
}`,Lg=`#define LAMBERT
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
}`,Ug=`#define LAMBERT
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
}`,Ng=`#define MATCAP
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
}`,Fg=`#define MATCAP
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
}`,Og=`#define NORMAL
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
}`,Bg=`#define NORMAL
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
}`,zg=`#define PHONG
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
}`,kg=`#define PHONG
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
}`,Vg=`#define STANDARD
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
}`,Hg=`#define STANDARD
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
}`,Gg=`#define TOON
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
}`,Wg=`#define TOON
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
}`,Xg=`uniform float size;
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
}`,qg=`uniform vec3 diffuse;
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
}`,Yg=`#include <common>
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
}`,Zg=`uniform vec3 color;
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
}`,Kg=`uniform float rotation;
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
}`,Jg=`uniform vec3 diffuse;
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
}`,ht={alphahash_fragment:_0,alphahash_pars_fragment:v0,alphamap_fragment:y0,alphamap_pars_fragment:M0,alphatest_fragment:b0,alphatest_pars_fragment:S0,aomap_fragment:w0,aomap_pars_fragment:T0,batching_pars_vertex:E0,batching_vertex:A0,begin_vertex:R0,beginnormal_vertex:C0,bsdfs:I0,iridescence_fragment:P0,bumpmap_pars_fragment:D0,clipping_planes_fragment:L0,clipping_planes_pars_fragment:U0,clipping_planes_pars_vertex:N0,clipping_planes_vertex:F0,color_fragment:O0,color_pars_fragment:B0,color_pars_vertex:z0,color_vertex:k0,common:V0,cube_uv_reflection_fragment:H0,defaultnormal_vertex:G0,displacementmap_pars_vertex:W0,displacementmap_vertex:X0,emissivemap_fragment:q0,emissivemap_pars_fragment:Y0,colorspace_fragment:Z0,colorspace_pars_fragment:K0,envmap_fragment:J0,envmap_common_pars_fragment:$0,envmap_pars_fragment:j0,envmap_pars_vertex:Q0,envmap_physical_pars_fragment:um,envmap_vertex:em,fog_vertex:tm,fog_pars_vertex:nm,fog_fragment:im,fog_pars_fragment:sm,gradientmap_pars_fragment:rm,lightmap_pars_fragment:om,lights_lambert_fragment:am,lights_lambert_pars_fragment:cm,lights_pars_begin:lm,lights_toon_fragment:hm,lights_toon_pars_fragment:fm,lights_phong_fragment:dm,lights_phong_pars_fragment:pm,lights_physical_fragment:mm,lights_physical_pars_fragment:gm,lights_fragment_begin:xm,lights_fragment_maps:_m,lights_fragment_end:vm,logdepthbuf_fragment:ym,logdepthbuf_pars_fragment:Mm,logdepthbuf_pars_vertex:bm,logdepthbuf_vertex:Sm,map_fragment:wm,map_pars_fragment:Tm,map_particle_fragment:Em,map_particle_pars_fragment:Am,metalnessmap_fragment:Rm,metalnessmap_pars_fragment:Cm,morphinstance_vertex:Im,morphcolor_vertex:Pm,morphnormal_vertex:Dm,morphtarget_pars_vertex:Lm,morphtarget_vertex:Um,normal_fragment_begin:Nm,normal_fragment_maps:Fm,normal_pars_fragment:Om,normal_pars_vertex:Bm,normal_vertex:zm,normalmap_pars_fragment:km,clearcoat_normal_fragment_begin:Vm,clearcoat_normal_fragment_maps:Hm,clearcoat_pars_fragment:Gm,iridescence_pars_fragment:Wm,opaque_fragment:Xm,packing:qm,premultiplied_alpha_fragment:Ym,project_vertex:Zm,dithering_fragment:Km,dithering_pars_fragment:Jm,roughnessmap_fragment:$m,roughnessmap_pars_fragment:jm,shadowmap_pars_fragment:Qm,shadowmap_pars_vertex:eg,shadowmap_vertex:tg,shadowmask_pars_fragment:ng,skinbase_vertex:ig,skinning_pars_vertex:sg,skinning_vertex:rg,skinnormal_vertex:og,specularmap_fragment:ag,specularmap_pars_fragment:cg,tonemapping_fragment:lg,tonemapping_pars_fragment:ug,transmission_fragment:hg,transmission_pars_fragment:fg,uv_pars_fragment:dg,uv_pars_vertex:pg,uv_vertex:mg,worldpos_vertex:gg,background_vert:xg,background_frag:_g,backgroundCube_vert:vg,backgroundCube_frag:yg,cube_vert:Mg,cube_frag:bg,depth_vert:Sg,depth_frag:wg,distanceRGBA_vert:Tg,distanceRGBA_frag:Eg,equirect_vert:Ag,equirect_frag:Rg,linedashed_vert:Cg,linedashed_frag:Ig,meshbasic_vert:Pg,meshbasic_frag:Dg,meshlambert_vert:Lg,meshlambert_frag:Ug,meshmatcap_vert:Ng,meshmatcap_frag:Fg,meshnormal_vert:Og,meshnormal_frag:Bg,meshphong_vert:zg,meshphong_frag:kg,meshphysical_vert:Vg,meshphysical_frag:Hg,meshtoon_vert:Gg,meshtoon_frag:Wg,points_vert:Xg,points_frag:qg,shadow_vert:Yg,shadow_frag:Zg,sprite_vert:Kg,sprite_frag:Jg},We={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},envMapRotation:{value:new lt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new Ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new Ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},ni={basic:{uniforms:an([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.fog]),vertexShader:ht.meshbasic_vert,fragmentShader:ht.meshbasic_frag},lambert:{uniforms:an([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new ke(0)}}]),vertexShader:ht.meshlambert_vert,fragmentShader:ht.meshlambert_frag},phong:{uniforms:an([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30}}]),vertexShader:ht.meshphong_vert,fragmentShader:ht.meshphong_frag},standard:{uniforms:an([We.common,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.roughnessmap,We.metalnessmap,We.fog,We.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag},toon:{uniforms:an([We.common,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.gradientmap,We.fog,We.lights,{emissive:{value:new ke(0)}}]),vertexShader:ht.meshtoon_vert,fragmentShader:ht.meshtoon_frag},matcap:{uniforms:an([We.common,We.bumpmap,We.normalmap,We.displacementmap,We.fog,{matcap:{value:null}}]),vertexShader:ht.meshmatcap_vert,fragmentShader:ht.meshmatcap_frag},points:{uniforms:an([We.points,We.fog]),vertexShader:ht.points_vert,fragmentShader:ht.points_frag},dashed:{uniforms:an([We.common,We.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ht.linedashed_vert,fragmentShader:ht.linedashed_frag},depth:{uniforms:an([We.common,We.displacementmap]),vertexShader:ht.depth_vert,fragmentShader:ht.depth_frag},normal:{uniforms:an([We.common,We.bumpmap,We.normalmap,We.displacementmap,{opacity:{value:1}}]),vertexShader:ht.meshnormal_vert,fragmentShader:ht.meshnormal_frag},sprite:{uniforms:an([We.sprite,We.fog]),vertexShader:ht.sprite_vert,fragmentShader:ht.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ht.background_vert,fragmentShader:ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lt}},vertexShader:ht.backgroundCube_vert,fragmentShader:ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ht.cube_vert,fragmentShader:ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ht.equirect_vert,fragmentShader:ht.equirect_frag},distanceRGBA:{uniforms:an([We.common,We.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ht.distanceRGBA_vert,fragmentShader:ht.distanceRGBA_frag},shadow:{uniforms:an([We.lights,We.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:ht.shadow_vert,fragmentShader:ht.shadow_frag}};ni.physical={uniforms:an([ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new Ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new Ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new Ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag};var gc={r:0,b:0,g:0},ds=new Un,$g=new nt;function jg(s,e,t,n,i,r,o){let a=new ke(0),c=r===!0?0:1,l,u,f=null,d=0,m=null;function g(v){let x=v.isScene===!0?v.background:null;return x&&x.isTexture&&(x=(v.backgroundBlurriness>0?t:e).get(x)),x}function _(v){let x=!1,y=g(v);y===null?p(a,c):y&&y.isColor&&(p(y,1),x=!0);let b=s.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function h(v,x){let y=g(x);y&&(y.isCubeTexture||y.mapping===ho)?(u===void 0&&(u=new dt(new on(1,1,1),new Lt({name:"BackgroundCubeMaterial",uniforms:fs(ni.backgroundCube.uniforms),vertexShader:ni.backgroundCube.vertexShader,fragmentShader:ni.backgroundCube.fragmentShader,side:$t,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(b,T,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),ds.copy(x.backgroundRotation),ds.x*=-1,ds.y*=-1,ds.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ds.y*=-1,ds.z*=-1),u.material.uniforms.envMap.value=y,u.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4($g.makeRotationFromEuler(ds)),u.material.toneMapped=gt.getTransfer(y.colorSpace)!==Mt,(f!==y||d!==y.version||m!==s.toneMapping)&&(u.material.needsUpdate=!0,f=y,d=y.version,m=s.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new dt(new Vt(2,2),new Lt({name:"BackgroundMaterial",uniforms:fs(ni.background.uniforms),vertexShader:ni.background.vertexShader,fragmentShader:ni.background.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=gt.getTransfer(y.colorSpace)!==Mt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||d!==y.version||m!==s.toneMapping)&&(l.material.needsUpdate=!0,f=y,d=y.version,m=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,x){v.getRGB(gc,zl(s)),n.buffers.color.setClear(gc.r,gc.g,gc.b,x,o)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,x=1){a.set(v),c=x,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(a,c)},render:_,addToRenderList:h,dispose:M}}function Qg(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,o=!1;function a(w,P,O,C,U){let N=!1,W=f(C,O,P);r!==W&&(r=W,l(r.object)),N=m(w,C,O,U),N&&g(w,C,O,U),U!==null&&e.update(U,s.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,x(w,P,O,C),U!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function c(){return s.createVertexArray()}function l(w){return s.bindVertexArray(w)}function u(w){return s.deleteVertexArray(w)}function f(w,P,O){let C=O.wireframe===!0,U=n[w.id];U===void 0&&(U={},n[w.id]=U);let N=U[P.id];N===void 0&&(N={},U[P.id]=N);let W=N[C];return W===void 0&&(W=d(c()),N[C]=W),W}function d(w){let P=[],O=[],C=[];for(let U=0;U<t;U++)P[U]=0,O[U]=0,C[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:O,attributeDivisors:C,object:w,attributes:{},index:null}}function m(w,P,O,C){let U=r.attributes,N=P.attributes,W=0,H=O.getAttributes();for(let G in H)if(H[G].location>=0){let le=U[G],pe=N[G];if(pe===void 0&&(G==="instanceMatrix"&&w.instanceMatrix&&(pe=w.instanceMatrix),G==="instanceColor"&&w.instanceColor&&(pe=w.instanceColor)),le===void 0||le.attribute!==pe||pe&&le.data!==pe.data)return!0;W++}return r.attributesNum!==W||r.index!==C}function g(w,P,O,C){let U={},N=P.attributes,W=0,H=O.getAttributes();for(let G in H)if(H[G].location>=0){let le=N[G];le===void 0&&(G==="instanceMatrix"&&w.instanceMatrix&&(le=w.instanceMatrix),G==="instanceColor"&&w.instanceColor&&(le=w.instanceColor));let pe={};pe.attribute=le,le&&le.data&&(pe.data=le.data),U[G]=pe,W++}r.attributes=U,r.attributesNum=W,r.index=C}function _(){let w=r.newAttributes;for(let P=0,O=w.length;P<O;P++)w[P]=0}function h(w){p(w,0)}function p(w,P){let O=r.newAttributes,C=r.enabledAttributes,U=r.attributeDivisors;O[w]=1,C[w]===0&&(s.enableVertexAttribArray(w),C[w]=1),U[w]!==P&&(s.vertexAttribDivisor(w,P),U[w]=P)}function M(){let w=r.newAttributes,P=r.enabledAttributes;for(let O=0,C=P.length;O<C;O++)P[O]!==w[O]&&(s.disableVertexAttribArray(O),P[O]=0)}function v(w,P,O,C,U,N,W){W===!0?s.vertexAttribIPointer(w,P,O,U,N):s.vertexAttribPointer(w,P,O,C,U,N)}function x(w,P,O,C){_();let U=C.attributes,N=O.getAttributes(),W=P.defaultAttributeValues;for(let H in N){let G=N[H];if(G.location>=0){let ne=U[H];if(ne===void 0&&(H==="instanceMatrix"&&w.instanceMatrix&&(ne=w.instanceMatrix),H==="instanceColor"&&w.instanceColor&&(ne=w.instanceColor)),ne!==void 0){let le=ne.normalized,pe=ne.itemSize,Ae=e.get(ne);if(Ae===void 0)continue;let ie=Ae.buffer,Ke=Ae.type,Ee=Ae.bytesPerElement,k=Ke===s.INT||Ke===s.UNSIGNED_INT||ne.gpuType===Ua;if(ne.isInterleavedBufferAttribute){let Z=ne.data,Te=Z.stride,ye=ne.offset;if(Z.isInstancedInterleavedBuffer){for(let Be=0;Be<G.locationSize;Be++)p(G.location+Be,Z.meshPerAttribute);w.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let Be=0;Be<G.locationSize;Be++)h(G.location+Be);s.bindBuffer(s.ARRAY_BUFFER,ie);for(let Be=0;Be<G.locationSize;Be++)v(G.location+Be,pe/G.locationSize,Ke,le,Te*Ee,(ye+pe/G.locationSize*Be)*Ee,k)}else{if(ne.isInstancedBufferAttribute){for(let Z=0;Z<G.locationSize;Z++)p(G.location+Z,ne.meshPerAttribute);w.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let Z=0;Z<G.locationSize;Z++)h(G.location+Z);s.bindBuffer(s.ARRAY_BUFFER,ie);for(let Z=0;Z<G.locationSize;Z++)v(G.location+Z,pe/G.locationSize,Ke,le,pe*Ee,pe/G.locationSize*Z*Ee,k)}}else if(W!==void 0){let le=W[H];if(le!==void 0)switch(le.length){case 2:s.vertexAttrib2fv(G.location,le);break;case 3:s.vertexAttrib3fv(G.location,le);break;case 4:s.vertexAttrib4fv(G.location,le);break;default:s.vertexAttrib1fv(G.location,le)}}}}M()}function y(){E();for(let w in n){let P=n[w];for(let O in P){let C=P[O];for(let U in C)u(C[U].object),delete C[U];delete P[O]}delete n[w]}}function b(w){if(n[w.id]===void 0)return;let P=n[w.id];for(let O in P){let C=P[O];for(let U in C)u(C[U].object),delete C[U];delete P[O]}delete n[w.id]}function T(w){for(let P in n){let O=n[P];if(O[w.id]===void 0)continue;let C=O[w.id];for(let U in C)u(C[U].object),delete C[U];delete O[w.id]}}function E(){S(),o=!0,r!==i&&(r=i,l(r.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:E,resetDefaultState:S,dispose:y,releaseStatesOfGeometry:b,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:h,disableUnusedAttributes:M}}function e1(s,e,t){let n;function i(l){n=l}function r(l,u){s.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,f){f!==0&&(s.drawArraysInstanced(n,l,u,f),t.update(u,n,f))}function a(l,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,f);let m=0;for(let g=0;g<f;g++)m+=u[g];t.update(m,n,1)}function c(l,u,f,d){if(f===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<l.length;g++)o(l[g],u[g],d[g]);else{m.multiDrawArraysInstancedWEBGL(n,l,0,u,0,d,0,f);let g=0;for(let _=0;_<f;_++)g+=u[_]*d[_];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function t1(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(T){return!(T!==nn&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let E=T===En&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==Xn&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Fn&&!E)}function c(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let f=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),h=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),y=g>0,b=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:h,maxAttributes:p,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:x,vertexTextures:y,maxSamples:b}}function n1(s){let e=this,t=null,n=0,i=!1,r=!1,o=new hn,a=new lt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let m=f.length!==0||d||n!==0||i;return i=d,n=f.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){t=u(f,d,0)},this.setState=function(f,d,m){let g=f.clippingPlanes,_=f.clipIntersection,h=f.clipShadows,p=s.get(f);if(!i||g===null||g.length===0||r&&!h)r?u(null):l();else{let M=r?0:n,v=M*4,x=p.clippingState||null;c.value=x,x=u(g,d,v,m);for(let y=0;y!==v;++y)x[y]=t[y];p.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,d,m,g){let _=f!==null?f.length:0,h=null;if(_!==0){if(h=c.value,g!==!0||h===null){let p=m+_*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(h===null||h.length<p)&&(h=new Float32Array(p));for(let v=0,x=m;v!==_;++v,x+=4)o.copy(f[v]).applyMatrix4(M,a),o.normal.toArray(h,x),h[x+3]=o.constant}c.value=h,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,h}}function i1(s){let e=new WeakMap;function t(o,a){return a===Pa?o.mapping=ls:a===Da&&(o.mapping=us),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Pa||a===Da)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Hs(c.height);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var lr=4,Cf=[.125,.215,.35,.446,.526,.582],gs=20,Wl=new Mi,If=new ke,Xl=null,ql=0,Yl=0,Zl=!1,ms=(1+Math.sqrt(5))/2,cr=1/ms,Pf=[new z(-ms,cr,0),new z(ms,cr,0),new z(-cr,0,ms),new z(cr,0,ms),new z(0,ms,-cr),new z(0,ms,cr),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],s1=new z,vc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=s1}=r;Xl=this._renderer.getRenderTarget(),ql=this._renderer.getActiveCubeFace(),Yl=this._renderer.getActiveMipmapLevel(),Zl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Xl,ql,Yl),this._renderer.xr.enabled=Zl,e.scissorTest=!1,xc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ls||e.mapping===us?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Xl=this._renderer.getRenderTarget(),ql=this._renderer.getActiveCubeFace(),Yl=this._renderer.getActiveMipmapLevel(),Zl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Bt,minFilter:Bt,generateMipmaps:!1,type:En,format:nn,colorSpace:qt,depthBuffer:!1},i=Df(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Df(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=r1(r)),this._blurMaterial=o1(r,e,t)}return i}_compileMaterial(e){let t=new dt(this._lodPlanes[0],e);this._renderer.compile(t,Wl)}_sceneToCubeUV(e,t,n,i,r){let c=new kt(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,m=f.toneMapping;f.getClearColor(If),f.toneMapping=wi,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(i),f.clearDepth(),f.setRenderTarget(null));let _=new Dt({name:"PMREM.Background",side:$t,depthWrite:!1,depthTest:!1}),h=new dt(new on,_),p=!1,M=e.background;M?M.isColor&&(_.color.copy(M),e.background=null,p=!0):(_.color.copy(If),p=!0);for(let v=0;v<6;v++){let x=v%3;x===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[v],r.y,r.z)):x===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[v]));let y=this._cubeSize;xc(i,x*y,v>2?y:0,y,y),f.setRenderTarget(i),p&&f.render(h,c),f.render(e,c)}h.geometry.dispose(),h.material.dispose(),f.toneMapping=m,f.autoClear=d,e.background=M}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===ls||e.mapping===us;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Lf());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new dt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;xc(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Wl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Pf[(i-r-1)%Pf.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new dt(this._lodPlanes[i],l),d=l.uniforms,m=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*gs-1),_=r/g,h=isFinite(r)?1+Math.floor(u*_):gs;h>gs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${h} samples when the maximum is set to ${gs}`);let p=[],M=0;for(let T=0;T<gs;++T){let E=T/_,S=Math.exp(-E*E/2);p.push(S),T===0?M+=S:T<h&&(M+=2*S)}for(let T=0;T<p.length;T++)p[T]=p[T]/M;d.envMap.value=e.texture,d.samples.value=h,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-n;let x=this._sizeLods[i],y=3*x*(i>v-lr?i-v+lr:0),b=4*(this._cubeSize-x);xc(t,y,b,3*x,2*x),c.setRenderTarget(t),c.render(f,Wl)}};function r1(s){let e=[],t=[],n=[],i=s,r=s-lr+1+Cf.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let c=1/a;o>s-lr?c=Cf[o-s+lr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,f=1+l,d=[u,u,f,u,f,f,u,u,f,f,u,f],m=6,g=6,_=3,h=2,p=1,M=new Float32Array(_*g*m),v=new Float32Array(h*g*m),x=new Float32Array(p*g*m);for(let b=0;b<m;b++){let T=b%3*2/3-1,E=b>2?0:-1,S=[T,E,0,T+2/3,E,0,T+2/3,E+1,0,T,E,0,T+2/3,E+1,0,T,E+1,0];M.set(S,_*g*b),v.set(d,h*g*b);let w=[b,b,b,b,b,b];x.set(w,p*g*b)}let y=new Ut;y.setAttribute("position",new Xt(M,_)),y.setAttribute("uv",new Xt(v,h)),y.setAttribute("faceIndex",new Xt(x,p)),e.push(y),i>lr&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Df(s,e,t){let n=new tn(s,e,t);return n.texture.mapping=ho,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function xc(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function o1(s,e,t){let n=new Float32Array(gs),i=new z(0,1,0);return new Lt({name:"SphericalGaussianBlur",defines:{n:gs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:su(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function Lf(){return new Lt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:su(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function Uf(){return new Lt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:su(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Si,depthTest:!1,depthWrite:!1})}function su(){return`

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
	`}function a1(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Pa||c===Da,u=c===ls||c===us;if(l||u){let f=e.get(a),d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new vc(s)),f=l?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{let m=a.image;return l&&m&&m.height>0||u&&m&&i(m)?(t===null&&(t=new vc(s)),f=l?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function i(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function c1(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Bs("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function l1(s,e,t,n){let i={},r=new WeakMap;function o(f){let d=f.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete i[d.id];let m=r.get(d);m&&(e.remove(m),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(f,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,t.memory.geometries++),d}function c(f){let d=f.attributes;for(let m in d)e.update(d[m],s.ARRAY_BUFFER)}function l(f){let d=[],m=f.index,g=f.attributes.position,_=0;if(m!==null){let M=m.array;_=m.version;for(let v=0,x=M.length;v<x;v+=3){let y=M[v+0],b=M[v+1],T=M[v+2];d.push(y,b,b,T,T,y)}}else if(g!==void 0){let M=g.array;_=g.version;for(let v=0,x=M.length/3-1;v<x;v+=3){let y=v+0,b=v+1,T=v+2;d.push(y,b,b,T,T,y)}}else return;let h=new(Bl(d)?Fr:Nr)(d,1);h.version=_;let p=r.get(f);p&&e.remove(p),r.set(f,h)}function u(f){let d=r.get(f);if(d){let m=f.index;m!==null&&d.version<m.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:u}}function u1(s,e,t){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,m){s.drawElements(n,m,r,d*o),t.update(m,n,1)}function l(d,m,g){g!==0&&(s.drawElementsInstanced(n,m,r,d*o,g),t.update(m,n,g))}function u(d,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,d,0,g);let h=0;for(let p=0;p<g;p++)h+=m[p];t.update(h,n,1)}function f(d,m,g,_){if(g===0)return;let h=e.get("WEBGL_multi_draw");if(h===null)for(let p=0;p<d.length;p++)l(d[p]/o,m[p],_[p]);else{h.multiDrawElementsInstancedWEBGL(n,m,0,r,d,0,_,0,g);let p=0;for(let M=0;M<g;M++)p+=m[M]*_[M];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function h1(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function f1(s,e,t){let n=new WeakMap,i=new at;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==f){let S=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let m=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,h=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],v=0;m===!0&&(v=1),g===!0&&(v=2),_===!0&&(v=3);let x=a.attributes.position.count*v,y=1;x>e.maxTextureSize&&(y=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let b=new Float32Array(x*y*4*f),T=new Ur(b,x,y,f);T.type=Fn,T.needsUpdate=!0;let E=v*4;for(let w=0;w<f;w++){let P=h[w],O=p[w],C=M[w],U=x*y*4*w;for(let N=0;N<P.count;N++){let W=N*E;m===!0&&(i.fromBufferAttribute(P,N),b[U+W+0]=i.x,b[U+W+1]=i.y,b[U+W+2]=i.z,b[U+W+3]=0),g===!0&&(i.fromBufferAttribute(O,N),b[U+W+4]=i.x,b[U+W+5]=i.y,b[U+W+6]=i.z,b[U+W+7]=0),_===!0&&(i.fromBufferAttribute(C,N),b[U+W+8]=i.x,b[U+W+9]=i.y,b[U+W+10]=i.z,b[U+W+11]=C.itemSize===4?i.w:1)}}d={count:f,texture:T,size:new Ne(x,y)},n.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let m=0;for(let _=0;_<l.length;_++)m+=l[_];let g=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(s,"morphTargetBaseInfluence",g),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function d1(s,e,t,n){let i=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,f=e.get(c,u);if(i.get(f)!==l&&(e.update(f),i.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return f}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Qf=new Yt,Nf=new is(1,1),ed=new Ur,td=new di,nd=new Br,Ff=[],Of=[],Bf=new Float32Array(16),zf=new Float32Array(9),kf=new Float32Array(4);function hr(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Ff[i];if(r===void 0&&(r=new Float32Array(i),Ff[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Zt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Kt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Mc(s,e){let t=Of[e];t===void 0&&(t=new Int32Array(e),Of[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function p1(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function m1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;s.uniform2fv(this.addr,e),Kt(t,e)}}function g1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Zt(t,e))return;s.uniform3fv(this.addr,e),Kt(t,e)}}function x1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;s.uniform4fv(this.addr,e),Kt(t,e)}}function _1(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Kt(t,e)}else{if(Zt(t,n))return;kf.set(n),s.uniformMatrix2fv(this.addr,!1,kf),Kt(t,n)}}function v1(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Kt(t,e)}else{if(Zt(t,n))return;zf.set(n),s.uniformMatrix3fv(this.addr,!1,zf),Kt(t,n)}}function y1(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Kt(t,e)}else{if(Zt(t,n))return;Bf.set(n),s.uniformMatrix4fv(this.addr,!1,Bf),Kt(t,n)}}function M1(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function b1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;s.uniform2iv(this.addr,e),Kt(t,e)}}function S1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;s.uniform3iv(this.addr,e),Kt(t,e)}}function w1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;s.uniform4iv(this.addr,e),Kt(t,e)}}function T1(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function E1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;s.uniform2uiv(this.addr,e),Kt(t,e)}}function A1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;s.uniform3uiv(this.addr,e),Kt(t,e)}}function R1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;s.uniform4uiv(this.addr,e),Kt(t,e)}}function C1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Nf.compareFunction=Nl,r=Nf):r=Qf,t.setTexture2D(e||r,i)}function I1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||td,i)}function P1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||nd,i)}function D1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||ed,i)}function L1(s){switch(s){case 5126:return p1;case 35664:return m1;case 35665:return g1;case 35666:return x1;case 35674:return _1;case 35675:return v1;case 35676:return y1;case 5124:case 35670:return M1;case 35667:case 35671:return b1;case 35668:case 35672:return S1;case 35669:case 35673:return w1;case 5125:return T1;case 36294:return E1;case 36295:return A1;case 36296:return R1;case 35678:case 36198:case 36298:case 36306:case 35682:return C1;case 35679:case 36299:case 36307:return I1;case 35680:case 36300:case 36308:case 36293:return P1;case 36289:case 36303:case 36311:case 36292:return D1}}function U1(s,e){s.uniform1fv(this.addr,e)}function N1(s,e){let t=hr(e,this.size,2);s.uniform2fv(this.addr,t)}function F1(s,e){let t=hr(e,this.size,3);s.uniform3fv(this.addr,t)}function O1(s,e){let t=hr(e,this.size,4);s.uniform4fv(this.addr,t)}function B1(s,e){let t=hr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function z1(s,e){let t=hr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function k1(s,e){let t=hr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function V1(s,e){s.uniform1iv(this.addr,e)}function H1(s,e){s.uniform2iv(this.addr,e)}function G1(s,e){s.uniform3iv(this.addr,e)}function W1(s,e){s.uniform4iv(this.addr,e)}function X1(s,e){s.uniform1uiv(this.addr,e)}function q1(s,e){s.uniform2uiv(this.addr,e)}function Y1(s,e){s.uniform3uiv(this.addr,e)}function Z1(s,e){s.uniform4uiv(this.addr,e)}function K1(s,e,t){let n=this.cache,i=e.length,r=Mc(t,i);Zt(n,r)||(s.uniform1iv(this.addr,r),Kt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Qf,r[o])}function J1(s,e,t){let n=this.cache,i=e.length,r=Mc(t,i);Zt(n,r)||(s.uniform1iv(this.addr,r),Kt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||td,r[o])}function $1(s,e,t){let n=this.cache,i=e.length,r=Mc(t,i);Zt(n,r)||(s.uniform1iv(this.addr,r),Kt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||nd,r[o])}function j1(s,e,t){let n=this.cache,i=e.length,r=Mc(t,i);Zt(n,r)||(s.uniform1iv(this.addr,r),Kt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||ed,r[o])}function Q1(s){switch(s){case 5126:return U1;case 35664:return N1;case 35665:return F1;case 35666:return O1;case 35674:return B1;case 35675:return z1;case 35676:return k1;case 5124:case 35670:return V1;case 35667:case 35671:return H1;case 35668:case 35672:return G1;case 35669:case 35673:return W1;case 5125:return X1;case 36294:return q1;case 36295:return Y1;case 36296:return Z1;case 35678:case 36198:case 36298:case 36306:case 35682:return K1;case 35679:case 36299:case 36307:return J1;case 35680:case 36300:case 36308:case 36293:return $1;case 36289:case 36303:case 36311:case 36292:return j1}}var Jl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=L1(t.type)}},$l=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Q1(t.type)}},jl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},Kl=/(\w+)(\])?(\[|\.)?/g;function Vf(s,e){s.seq.push(e),s.map[e.id]=e}function ex(s,e,t){let n=s.name,i=n.length;for(Kl.lastIndex=0;;){let r=Kl.exec(n),o=Kl.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Vf(t,l===void 0?new Jl(a,s,e):new $l(a,s,e));break}else{let f=t.map[a];f===void 0&&(f=new jl(a),Vf(t,f)),t=f}}}var ur=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);ex(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function Hf(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var tx=37297,nx=0;function ix(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Gf=new lt;function sx(s){gt._getMatrix(Gf,gt.workingColorSpace,s);let e=`mat3( ${Gf.elements.map(t=>t.toFixed(4))} )`;switch(gt.getTransfer(s)){case Dr:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Wf(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+ix(s.getShaderSource(e),a)}else return r}function rx(s,e){let t=sx(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function ox(s,e){let t;switch(e){case ef:t="Linear";break;case tf:t="Reinhard";break;case nf:t="Cineon";break;case sf:t="ACESFilmic";break;case of:t="AgX";break;case af:t="Neutral";break;case rf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var _c=new z;function ax(){gt.getLuminanceCoefficients(_c);let s=_c.x.toFixed(4),e=_c.y.toFixed(4),t=_c.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function cx(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_o).join(`
`)}function lx(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function ux(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function _o(s){return s!==""}function Xf(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function qf(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var hx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ql(s){return s.replace(hx,dx)}var fx=new Map;function dx(s,e){let t=ht[e];if(t===void 0){let n=fx.get(e);if(n!==void 0)t=ht[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ql(t)}var px=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yf(s){return s.replace(px,mx)}function mx(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Zf(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function gx(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===uo?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===ba?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===ei&&(e="SHADOWMAP_TYPE_VSM"),e}function xx(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ls:case us:e="ENVMAP_TYPE_CUBE";break;case ho:e="ENVMAP_TYPE_CUBE_UV";break}return e}function _x(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===us&&(e="ENVMAP_MODE_REFRACTION"),e}function vx(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Ia:e="ENVMAP_BLENDING_MULTIPLY";break;case jh:e="ENVMAP_BLENDING_MIX";break;case Qh:e="ENVMAP_BLENDING_ADD";break}return e}function yx(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Mx(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=gx(t),l=xx(t),u=_x(t),f=vx(t),d=yx(t),m=cx(t),g=lx(r),_=i.createProgram(),h,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(_o).join(`
`),h.length>0&&(h+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(_o).join(`
`),p.length>0&&(p+=`
`)):(h=[Zf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_o).join(`
`),p=[Zf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==wi?"#define TONE_MAPPING":"",t.toneMapping!==wi?ht.tonemapping_pars_fragment:"",t.toneMapping!==wi?ox("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ht.colorspace_pars_fragment,rx("linearToOutputTexel",t.outputColorSpace),ax(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(_o).join(`
`)),o=Ql(o),o=Xf(o,t),o=qf(o,t),a=Ql(a),a=Xf(a,t),a=qf(a,t),o=Yf(o),a=Yf(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,h=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+h,p=["#define varying in",t.glslVersion===Fl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Fl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=M+h+o,x=M+p+a,y=Hf(i,i.VERTEX_SHADER,v),b=Hf(i,i.FRAGMENT_SHADER,x);i.attachShader(_,y),i.attachShader(_,b),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function T(P){if(s.debug.checkShaderErrors){let O=i.getProgramInfoLog(_)||"",C=i.getShaderInfoLog(y)||"",U=i.getShaderInfoLog(b)||"",N=O.trim(),W=C.trim(),H=U.trim(),G=!0,ne=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(G=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,y,b);else{let le=Wf(i,y,"vertex"),pe=Wf(i,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+N+`
`+le+`
`+pe)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(W===""||H==="")&&(ne=!1);ne&&(P.diagnostics={runnable:G,programLog:N,vertexShader:{log:W,prefix:h},fragmentShader:{log:H,prefix:p}})}i.deleteShader(y),i.deleteShader(b),E=new ur(i,_),S=ux(i,_)}let E;this.getUniforms=function(){return E===void 0&&T(this),E};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=i.getProgramParameter(_,tx)),w},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=nx++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=y,this.fragmentShader=b,this}var bx=0,eu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new tu(e),t.set(e,n)),n}},tu=class{constructor(e){this.id=bx++,this.code=e,this.usedTimes=0}};function Sx(s,e,t,n,i,r,o){let a=new ks,c=new eu,l=new Set,u=[],f=i.logarithmicDepthBuffer,d=i.vertexTextures,m=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return l.add(S),S===0?"uv":`uv${S}`}function h(S,w,P,O,C){let U=O.fog,N=C.geometry,W=S.isMeshStandardMaterial?O.environment:null,H=(S.isMeshStandardMaterial?t:e).get(S.envMap||W),G=H&&H.mapping===ho?H.image.height:null,ne=g[S.type];S.precision!==null&&(m=i.getMaxPrecision(S.precision),m!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",m,"instead."));let le=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,pe=le!==void 0?le.length:0,Ae=0;N.morphAttributes.position!==void 0&&(Ae=1),N.morphAttributes.normal!==void 0&&(Ae=2),N.morphAttributes.color!==void 0&&(Ae=3);let ie,Ke,Ee,k;if(ne){let xt=ni[ne];ie=xt.vertexShader,Ke=xt.fragmentShader}else ie=S.vertexShader,Ke=S.fragmentShader,c.update(S),Ee=c.getVertexShaderID(S),k=c.getFragmentShaderID(S);let Z=s.getRenderTarget(),Te=s.state.buffers.depth.getReversed(),ye=C.isInstancedMesh===!0,Be=C.isBatchedMesh===!0,ze=!!S.map,Je=!!S.matcap,B=!!H,ve=!!S.aoMap,ce=!!S.lightMap,he=!!S.bumpMap,ae=!!S.normalMap,Ie=!!S.displacementMap,Se=!!S.emissiveMap,Ce=!!S.metalnessMap,Ye=!!S.roughnessMap,He=S.anisotropy>0,L=S.clearcoat>0,A=S.dispersion>0,j=S.iridescence>0,fe=S.sheen>0,se=S.transmission>0,F=He&&!!S.anisotropyMap,Y=L&&!!S.clearcoatMap,V=L&&!!S.clearcoatNormalMap,J=L&&!!S.clearcoatRoughnessMap,re=j&&!!S.iridescenceMap,Q=j&&!!S.iridescenceThicknessMap,ue=fe&&!!S.sheenColorMap,Le=fe&&!!S.sheenRoughnessMap,De=!!S.specularMap,be=!!S.specularColorMap,$e=!!S.specularIntensityMap,q=se&&!!S.transmissionMap,Re=se&&!!S.thicknessMap,Fe=!!S.gradientMap,Ge=!!S.alphaMap,me=S.alphaTest>0,Me=!!S.alphaHash,qe=!!S.extensions,Qe=wi;S.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Qe=s.toneMapping);let vt={shaderID:ne,shaderType:S.type,shaderName:S.name,vertexShader:ie,fragmentShader:Ke,defines:S.defines,customVertexShaderID:Ee,customFragmentShaderID:k,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:m,batching:Be,batchingColor:Be&&C._colorsTexture!==null,instancing:ye,instancingColor:ye&&C.instanceColor!==null,instancingMorph:ye&&C.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Z===null?s.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:qt,alphaToCoverage:!!S.alphaToCoverage,map:ze,matcap:Je,envMap:B,envMapMode:B&&H.mapping,envMapCubeUVHeight:G,aoMap:ve,lightMap:ce,bumpMap:he,normalMap:ae,displacementMap:d&&Ie,emissiveMap:Se,normalMapObjectSpace:ae&&S.normalMapType===ff,normalMapTangentSpace:ae&&S.normalMapType===pc,metalnessMap:Ce,roughnessMap:Ye,anisotropy:He,anisotropyMap:F,clearcoat:L,clearcoatMap:Y,clearcoatNormalMap:V,clearcoatRoughnessMap:J,dispersion:A,iridescence:j,iridescenceMap:re,iridescenceThicknessMap:Q,sheen:fe,sheenColorMap:ue,sheenRoughnessMap:Le,specularMap:De,specularColorMap:be,specularIntensityMap:$e,transmission:se,transmissionMap:q,thicknessMap:Re,gradientMap:Fe,opaque:S.transparent===!1&&S.blending===Ji&&S.alphaToCoverage===!1,alphaMap:Ge,alphaTest:me,alphaHash:Me,combine:S.combine,mapUv:ze&&_(S.map.channel),aoMapUv:ve&&_(S.aoMap.channel),lightMapUv:ce&&_(S.lightMap.channel),bumpMapUv:he&&_(S.bumpMap.channel),normalMapUv:ae&&_(S.normalMap.channel),displacementMapUv:Ie&&_(S.displacementMap.channel),emissiveMapUv:Se&&_(S.emissiveMap.channel),metalnessMapUv:Ce&&_(S.metalnessMap.channel),roughnessMapUv:Ye&&_(S.roughnessMap.channel),anisotropyMapUv:F&&_(S.anisotropyMap.channel),clearcoatMapUv:Y&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:V&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:re&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:Q&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:Le&&_(S.sheenRoughnessMap.channel),specularMapUv:De&&_(S.specularMap.channel),specularColorMapUv:be&&_(S.specularColorMap.channel),specularIntensityMapUv:$e&&_(S.specularIntensityMap.channel),transmissionMapUv:q&&_(S.transmissionMap.channel),thicknessMapUv:Re&&_(S.thicknessMap.channel),alphaMapUv:Ge&&_(S.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(ae||He),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!N.attributes.uv&&(ze||Ge),fog:!!U,useFog:S.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Te,skinning:C.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:Ae,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:Qe,decodeVideoTexture:ze&&S.map.isVideoTexture===!0&&gt.getTransfer(S.map.colorSpace)===Mt,decodeVideoTextureEmissive:Se&&S.emissiveMap.isVideoTexture===!0&&gt.getTransfer(S.emissiveMap.colorSpace)===Mt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===bt,flipSided:S.side===$t,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:qe&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qe&&S.extensions.multiDraw===!0||Be)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return vt.vertexUv1s=l.has(1),vt.vertexUv2s=l.has(2),vt.vertexUv3s=l.has(3),l.clear(),vt}function p(S){let w=[];if(S.shaderID?w.push(S.shaderID):(w.push(S.customVertexShaderID),w.push(S.customFragmentShaderID)),S.defines!==void 0)for(let P in S.defines)w.push(P),w.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(M(w,S),v(w,S),w.push(s.outputColorSpace)),w.push(S.customProgramCacheKey),w.join()}function M(S,w){S.push(w.precision),S.push(w.outputColorSpace),S.push(w.envMapMode),S.push(w.envMapCubeUVHeight),S.push(w.mapUv),S.push(w.alphaMapUv),S.push(w.lightMapUv),S.push(w.aoMapUv),S.push(w.bumpMapUv),S.push(w.normalMapUv),S.push(w.displacementMapUv),S.push(w.emissiveMapUv),S.push(w.metalnessMapUv),S.push(w.roughnessMapUv),S.push(w.anisotropyMapUv),S.push(w.clearcoatMapUv),S.push(w.clearcoatNormalMapUv),S.push(w.clearcoatRoughnessMapUv),S.push(w.iridescenceMapUv),S.push(w.iridescenceThicknessMapUv),S.push(w.sheenColorMapUv),S.push(w.sheenRoughnessMapUv),S.push(w.specularMapUv),S.push(w.specularColorMapUv),S.push(w.specularIntensityMapUv),S.push(w.transmissionMapUv),S.push(w.thicknessMapUv),S.push(w.combine),S.push(w.fogExp2),S.push(w.sizeAttenuation),S.push(w.morphTargetsCount),S.push(w.morphAttributeCount),S.push(w.numDirLights),S.push(w.numPointLights),S.push(w.numSpotLights),S.push(w.numSpotLightMaps),S.push(w.numHemiLights),S.push(w.numRectAreaLights),S.push(w.numDirLightShadows),S.push(w.numPointLightShadows),S.push(w.numSpotLightShadows),S.push(w.numSpotLightShadowsWithMaps),S.push(w.numLightProbes),S.push(w.shadowMapType),S.push(w.toneMapping),S.push(w.numClippingPlanes),S.push(w.numClipIntersection),S.push(w.depthPacking)}function v(S,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),S.push(a.mask)}function x(S){let w=g[S.type],P;if(w){let O=ni[w];P=mc.clone(O.uniforms)}else P=S.uniforms;return P}function y(S,w){let P;for(let O=0,C=u.length;O<C;O++){let U=u[O];if(U.cacheKey===w){P=U,++P.usedTimes;break}}return P===void 0&&(P=new Mx(s,w,S,r),u.push(P)),P}function b(S){if(--S.usedTimes===0){let w=u.indexOf(S);u[w]=u[u.length-1],u.pop(),S.destroy()}}function T(S){c.remove(S)}function E(){c.dispose()}return{getParameters:h,getProgramCacheKey:p,getUniforms:x,acquireProgram:y,releaseProgram:b,releaseShaderCache:T,programs:u,dispose:E}}function wx(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function Tx(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Kf(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Jf(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(f,d,m,g,_,h){let p=s[e];return p===void 0?(p={id:f.id,object:f,geometry:d,material:m,groupOrder:g,renderOrder:f.renderOrder,z:_,group:h},s[e]=p):(p.id=f.id,p.object=f,p.geometry=d,p.material=m,p.groupOrder=g,p.renderOrder=f.renderOrder,p.z=_,p.group=h),e++,p}function a(f,d,m,g,_,h){let p=o(f,d,m,g,_,h);m.transmission>0?n.push(p):m.transparent===!0?i.push(p):t.push(p)}function c(f,d,m,g,_,h){let p=o(f,d,m,g,_,h);m.transmission>0?n.unshift(p):m.transparent===!0?i.unshift(p):t.unshift(p)}function l(f,d){t.length>1&&t.sort(f||Tx),n.length>1&&n.sort(d||Kf),i.length>1&&i.sort(d||Kf)}function u(){for(let f=e,d=s.length;f<d;f++){let m=s[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:u,sort:l}}function Ex(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new Jf,s.set(n,[o])):i>=r.length?(o=new Jf,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function Ax(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new ke};break;case"SpotLight":t={position:new z,direction:new z,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new z,halfWidth:new z,halfHeight:new z};break}return s[e.id]=t,t}}}function Rx(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var Cx=0;function Ix(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Px(s){let e=new Ax,t=Rx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new z);let i=new z,r=new nt,o=new nt;function a(l){let u=0,f=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let m=0,g=0,_=0,h=0,p=0,M=0,v=0,x=0,y=0,b=0,T=0;l.sort(Ix);for(let S=0,w=l.length;S<w;S++){let P=l[S],O=P.color,C=P.intensity,U=P.distance,N=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=O.r*C,f+=O.g*C,d+=O.b*C;else if(P.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(P.sh.coefficients[W],C);T++}else if(P.isDirectionalLight){let W=e.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let H=P.shadow,G=t.get(P);G.shadowIntensity=H.intensity,G.shadowBias=H.bias,G.shadowNormalBias=H.normalBias,G.shadowRadius=H.radius,G.shadowMapSize=H.mapSize,n.directionalShadow[m]=G,n.directionalShadowMap[m]=N,n.directionalShadowMatrix[m]=P.shadow.matrix,M++}n.directional[m]=W,m++}else if(P.isSpotLight){let W=e.get(P);W.position.setFromMatrixPosition(P.matrixWorld),W.color.copy(O).multiplyScalar(C),W.distance=U,W.coneCos=Math.cos(P.angle),W.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),W.decay=P.decay,n.spot[_]=W;let H=P.shadow;if(P.map&&(n.spotLightMap[y]=P.map,y++,H.updateMatrices(P),P.castShadow&&b++),n.spotLightMatrix[_]=H.matrix,P.castShadow){let G=t.get(P);G.shadowIntensity=H.intensity,G.shadowBias=H.bias,G.shadowNormalBias=H.normalBias,G.shadowRadius=H.radius,G.shadowMapSize=H.mapSize,n.spotShadow[_]=G,n.spotShadowMap[_]=N,x++}_++}else if(P.isRectAreaLight){let W=e.get(P);W.color.copy(O).multiplyScalar(C),W.halfWidth.set(P.width*.5,0,0),W.halfHeight.set(0,P.height*.5,0),n.rectArea[h]=W,h++}else if(P.isPointLight){let W=e.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),W.distance=P.distance,W.decay=P.decay,P.castShadow){let H=P.shadow,G=t.get(P);G.shadowIntensity=H.intensity,G.shadowBias=H.bias,G.shadowNormalBias=H.normalBias,G.shadowRadius=H.radius,G.shadowMapSize=H.mapSize,G.shadowCameraNear=H.camera.near,G.shadowCameraFar=H.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=N,n.pointShadowMatrix[g]=P.shadow.matrix,v++}n.point[g]=W,g++}else if(P.isHemisphereLight){let W=e.get(P);W.skyColor.copy(P.color).multiplyScalar(C),W.groundColor.copy(P.groundColor).multiplyScalar(C),n.hemi[p]=W,p++}}h>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=We.LTC_FLOAT_1,n.rectAreaLTC2=We.LTC_FLOAT_2):(n.rectAreaLTC1=We.LTC_HALF_1,n.rectAreaLTC2=We.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=d;let E=n.hash;(E.directionalLength!==m||E.pointLength!==g||E.spotLength!==_||E.rectAreaLength!==h||E.hemiLength!==p||E.numDirectionalShadows!==M||E.numPointShadows!==v||E.numSpotShadows!==x||E.numSpotMaps!==y||E.numLightProbes!==T)&&(n.directional.length=m,n.spot.length=_,n.rectArea.length=h,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=x+y-b,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=T,E.directionalLength=m,E.pointLength=g,E.spotLength=_,E.rectAreaLength=h,E.hemiLength=p,E.numDirectionalShadows=M,E.numPointShadows=v,E.numSpotShadows=x,E.numSpotMaps=y,E.numLightProbes=T,n.version=Cx++)}function c(l,u){let f=0,d=0,m=0,g=0,_=0,h=u.matrixWorldInverse;for(let p=0,M=l.length;p<M;p++){let v=l[p];if(v.isDirectionalLight){let x=n.directional[f];x.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(h),f++}else if(v.isSpotLight){let x=n.spot[m];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(h),x.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(h),m++}else if(v.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(h),o.identity(),r.copy(v.matrixWorld),r.premultiply(h),o.extractRotation(r),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let x=n.point[d];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(h),d++}else if(v.isHemisphereLight){let x=n.hemi[_];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(h),_++}}}return{setup:a,setupView:c,state:n}}function $f(s){let e=new Px(s),t=[],n=[];function i(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Dx(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new $f(s),e.set(i,[a])):r>=o.length?(a=new $f(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Lx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ux=`uniform sampler2D shadow_pass;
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
}`;function Nx(s,e,t){let n=new Ys,i=new Ne,r=new Ne,o=new at,a=new da({depthPacking:hf}),c=new pa,l={},u=t.maxTextureSize,f={[Wn]:$t,[$t]:Wn,[bt]:bt},d=new Lt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ne},radius:{value:4}},vertexShader:Lx,fragmentShader:Ux}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let g=new Ut;g.setAttribute("position",new Xt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new dt(g,d),h=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=uo;let p=this.type;this.render=function(b,T,E){if(h.enabled===!1||h.autoUpdate===!1&&h.needsUpdate===!1||b.length===0)return;let S=s.getRenderTarget(),w=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),O=s.state;O.setBlending(Si),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let C=p!==ei&&this.type===ei,U=p===ei&&this.type!==ei;for(let N=0,W=b.length;N<W;N++){let H=b[N],G=H.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);let ne=G.getFrameExtents();if(i.multiply(ne),r.copy(G.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/ne.x),i.x=r.x*ne.x,G.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/ne.y),i.y=r.y*ne.y,G.mapSize.y=r.y)),G.map===null||C===!0||U===!0){let pe=this.type!==ei?{minFilter:en,magFilter:en}:{};G.map!==null&&G.map.dispose(),G.map=new tn(i.x,i.y,pe),G.map.texture.name=H.name+".shadowMap",G.camera.updateProjectionMatrix()}s.setRenderTarget(G.map),s.clear();let le=G.getViewportCount();for(let pe=0;pe<le;pe++){let Ae=G.getViewport(pe);o.set(r.x*Ae.x,r.y*Ae.y,r.x*Ae.z,r.y*Ae.w),O.viewport(o),G.updateMatrices(H,pe),n=G.getFrustum(),x(T,E,G.camera,H,this.type)}G.isPointLightShadow!==!0&&this.type===ei&&M(G,E),G.needsUpdate=!1}p=this.type,h.needsUpdate=!1,s.setRenderTarget(S,w,P)};function M(b,T){let E=e.update(_);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,m.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new tn(i.x,i.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(T,null,E,d,_,null),m.uniforms.shadow_pass.value=b.mapPass.texture,m.uniforms.resolution.value=b.mapSize,m.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(T,null,E,m,_,null)}function v(b,T,E,S){let w=null,P=E.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(P!==void 0)w=P;else if(w=E.isPointLight===!0?c:a,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let O=w.uuid,C=T.uuid,U=l[O];U===void 0&&(U={},l[O]=U);let N=U[C];N===void 0&&(N=w.clone(),U[C]=N,T.addEventListener("dispose",y)),w=N}if(w.visible=T.visible,w.wireframe=T.wireframe,S===ei?w.side=T.shadowSide!==null?T.shadowSide:T.side:w.side=T.shadowSide!==null?T.shadowSide:f[T.side],w.alphaMap=T.alphaMap,w.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,w.map=T.map,w.clipShadows=T.clipShadows,w.clippingPlanes=T.clippingPlanes,w.clipIntersection=T.clipIntersection,w.displacementMap=T.displacementMap,w.displacementScale=T.displacementScale,w.displacementBias=T.displacementBias,w.wireframeLinewidth=T.wireframeLinewidth,w.linewidth=T.linewidth,E.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let O=s.properties.get(w);O.light=E}return w}function x(b,T,E,S,w){if(b.visible===!1)return;if(b.layers.test(T.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&w===ei)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,b.matrixWorld);let C=e.update(b),U=b.material;if(Array.isArray(U)){let N=C.groups;for(let W=0,H=N.length;W<H;W++){let G=N[W],ne=U[G.materialIndex];if(ne&&ne.visible){let le=v(b,ne,S,w);b.onBeforeShadow(s,b,T,E,C,le,G),s.renderBufferDirect(E,null,C,le,b,G),b.onAfterShadow(s,b,T,E,C,le,G)}}}else if(U.visible){let N=v(b,U,S,w);b.onBeforeShadow(s,b,T,E,C,N,null),s.renderBufferDirect(E,null,C,N,b,null),b.onAfterShadow(s,b,T,E,C,N,null)}}let O=b.children;for(let C=0,U=O.length;C<U;C++)x(O[C],T,E,S,w)}function y(b){b.target.removeEventListener("dispose",y);for(let E in l){let S=l[E],w=b.target.uuid;w in S&&(S[w].dispose(),delete S[w])}}}var Fx={[Sa]:wa,[Ta]:Ra,[Ea]:Ca,[$i]:Aa,[wa]:Sa,[Ra]:Ta,[Ca]:Ea,[Aa]:$i};function Ox(s,e){function t(){let q=!1,Re=new at,Fe=null,Ge=new at(0,0,0,0);return{setMask:function(me){Fe!==me&&!q&&(s.colorMask(me,me,me,me),Fe=me)},setLocked:function(me){q=me},setClear:function(me,Me,qe,Qe,vt){vt===!0&&(me*=Qe,Me*=Qe,qe*=Qe),Re.set(me,Me,qe,Qe),Ge.equals(Re)===!1&&(s.clearColor(me,Me,qe,Qe),Ge.copy(Re))},reset:function(){q=!1,Fe=null,Ge.set(-1,0,0,0)}}}function n(){let q=!1,Re=!1,Fe=null,Ge=null,me=null;return{setReversed:function(Me){if(Re!==Me){let qe=e.get("EXT_clip_control");Me?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT),Re=Me;let Qe=me;me=null,this.setClear(Qe)}},getReversed:function(){return Re},setTest:function(Me){Me?Z(s.DEPTH_TEST):Te(s.DEPTH_TEST)},setMask:function(Me){Fe!==Me&&!q&&(s.depthMask(Me),Fe=Me)},setFunc:function(Me){if(Re&&(Me=Fx[Me]),Ge!==Me){switch(Me){case Sa:s.depthFunc(s.NEVER);break;case wa:s.depthFunc(s.ALWAYS);break;case Ta:s.depthFunc(s.LESS);break;case $i:s.depthFunc(s.LEQUAL);break;case Ea:s.depthFunc(s.EQUAL);break;case Aa:s.depthFunc(s.GEQUAL);break;case Ra:s.depthFunc(s.GREATER);break;case Ca:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ge=Me}},setLocked:function(Me){q=Me},setClear:function(Me){me!==Me&&(Re&&(Me=1-Me),s.clearDepth(Me),me=Me)},reset:function(){q=!1,Fe=null,Ge=null,me=null,Re=!1}}}function i(){let q=!1,Re=null,Fe=null,Ge=null,me=null,Me=null,qe=null,Qe=null,vt=null;return{setTest:function(xt){q||(xt?Z(s.STENCIL_TEST):Te(s.STENCIL_TEST))},setMask:function(xt){Re!==xt&&!q&&(s.stencilMask(xt),Re=xt)},setFunc:function(xt,Pe,D){(Fe!==xt||Ge!==Pe||me!==D)&&(s.stencilFunc(xt,Pe,D),Fe=xt,Ge=Pe,me=D)},setOp:function(xt,Pe,D){(Me!==xt||qe!==Pe||Qe!==D)&&(s.stencilOp(xt,Pe,D),Me=xt,qe=Pe,Qe=D)},setLocked:function(xt){q=xt},setClear:function(xt){vt!==xt&&(s.clearStencil(xt),vt=xt)},reset:function(){q=!1,Re=null,Fe=null,Ge=null,me=null,Me=null,qe=null,Qe=null,vt=null}}}let r=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap,u={},f={},d=new WeakMap,m=[],g=null,_=!1,h=null,p=null,M=null,v=null,x=null,y=null,b=null,T=new ke(0,0,0),E=0,S=!1,w=null,P=null,O=null,C=null,U=null,N=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,H=0,G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(G)[1]),W=H>=1):G.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),W=H>=2);let ne=null,le={},pe=s.getParameter(s.SCISSOR_BOX),Ae=s.getParameter(s.VIEWPORT),ie=new at().fromArray(pe),Ke=new at().fromArray(Ae);function Ee(q,Re,Fe,Ge){let me=new Uint8Array(4),Me=s.createTexture();s.bindTexture(q,Me),s.texParameteri(q,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(q,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let qe=0;qe<Fe;qe++)q===s.TEXTURE_3D||q===s.TEXTURE_2D_ARRAY?s.texImage3D(Re,0,s.RGBA,1,1,Ge,0,s.RGBA,s.UNSIGNED_BYTE,me):s.texImage2D(Re+qe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,me);return Me}let k={};k[s.TEXTURE_2D]=Ee(s.TEXTURE_2D,s.TEXTURE_2D,1),k[s.TEXTURE_CUBE_MAP]=Ee(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),k[s.TEXTURE_2D_ARRAY]=Ee(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),k[s.TEXTURE_3D]=Ee(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Z(s.DEPTH_TEST),o.setFunc($i),he(!1),ae(bl),Z(s.CULL_FACE),ve(Si);function Z(q){u[q]!==!0&&(s.enable(q),u[q]=!0)}function Te(q){u[q]!==!1&&(s.disable(q),u[q]=!1)}function ye(q,Re){return f[q]!==Re?(s.bindFramebuffer(q,Re),f[q]=Re,q===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=Re),q===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=Re),!0):!1}function Be(q,Re){let Fe=m,Ge=!1;if(q){Fe=d.get(Re),Fe===void 0&&(Fe=[],d.set(Re,Fe));let me=q.textures;if(Fe.length!==me.length||Fe[0]!==s.COLOR_ATTACHMENT0){for(let Me=0,qe=me.length;Me<qe;Me++)Fe[Me]=s.COLOR_ATTACHMENT0+Me;Fe.length=me.length,Ge=!0}}else Fe[0]!==s.BACK&&(Fe[0]=s.BACK,Ge=!0);Ge&&s.drawBuffers(Fe)}function ze(q){return g!==q?(s.useProgram(q),g=q,!0):!1}let Je={[Ui]:s.FUNC_ADD,[Nh]:s.FUNC_SUBTRACT,[Fh]:s.FUNC_REVERSE_SUBTRACT};Je[Oh]=s.MIN,Je[Bh]=s.MAX;let B={[zh]:s.ZERO,[kh]:s.ONE,[Vh]:s.SRC_COLOR,[ta]:s.SRC_ALPHA,[Yh]:s.SRC_ALPHA_SATURATE,[Xh]:s.DST_COLOR,[Gh]:s.DST_ALPHA,[Hh]:s.ONE_MINUS_SRC_COLOR,[na]:s.ONE_MINUS_SRC_ALPHA,[qh]:s.ONE_MINUS_DST_COLOR,[Wh]:s.ONE_MINUS_DST_ALPHA,[Zh]:s.CONSTANT_COLOR,[Kh]:s.ONE_MINUS_CONSTANT_COLOR,[Jh]:s.CONSTANT_ALPHA,[$h]:s.ONE_MINUS_CONSTANT_ALPHA};function ve(q,Re,Fe,Ge,me,Me,qe,Qe,vt,xt){if(q===Si){_===!0&&(Te(s.BLEND),_=!1);return}if(_===!1&&(Z(s.BLEND),_=!0),q!==Uh){if(q!==h||xt!==S){if((p!==Ui||x!==Ui)&&(s.blendEquation(s.FUNC_ADD),p=Ui,x=Ui),xt)switch(q){case Ji:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Sl:s.blendFunc(s.ONE,s.ONE);break;case wl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Tl:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}else switch(q){case Ji:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Sl:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case wl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Tl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}M=null,v=null,y=null,b=null,T.set(0,0,0),E=0,h=q,S=xt}return}me=me||Re,Me=Me||Fe,qe=qe||Ge,(Re!==p||me!==x)&&(s.blendEquationSeparate(Je[Re],Je[me]),p=Re,x=me),(Fe!==M||Ge!==v||Me!==y||qe!==b)&&(s.blendFuncSeparate(B[Fe],B[Ge],B[Me],B[qe]),M=Fe,v=Ge,y=Me,b=qe),(Qe.equals(T)===!1||vt!==E)&&(s.blendColor(Qe.r,Qe.g,Qe.b,vt),T.copy(Qe),E=vt),h=q,S=!1}function ce(q,Re){q.side===bt?Te(s.CULL_FACE):Z(s.CULL_FACE);let Fe=q.side===$t;Re&&(Fe=!Fe),he(Fe),q.blending===Ji&&q.transparent===!1?ve(Si):ve(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),o.setFunc(q.depthFunc),o.setTest(q.depthTest),o.setMask(q.depthWrite),r.setMask(q.colorWrite);let Ge=q.stencilWrite;a.setTest(Ge),Ge&&(a.setMask(q.stencilWriteMask),a.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),a.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),Se(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?Z(s.SAMPLE_ALPHA_TO_COVERAGE):Te(s.SAMPLE_ALPHA_TO_COVERAGE)}function he(q){w!==q&&(q?s.frontFace(s.CW):s.frontFace(s.CCW),w=q)}function ae(q){q!==Dh?(Z(s.CULL_FACE),q!==P&&(q===bl?s.cullFace(s.BACK):q===Lh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Te(s.CULL_FACE),P=q}function Ie(q){q!==O&&(W&&s.lineWidth(q),O=q)}function Se(q,Re,Fe){q?(Z(s.POLYGON_OFFSET_FILL),(C!==Re||U!==Fe)&&(s.polygonOffset(Re,Fe),C=Re,U=Fe)):Te(s.POLYGON_OFFSET_FILL)}function Ce(q){q?Z(s.SCISSOR_TEST):Te(s.SCISSOR_TEST)}function Ye(q){q===void 0&&(q=s.TEXTURE0+N-1),ne!==q&&(s.activeTexture(q),ne=q)}function He(q,Re,Fe){Fe===void 0&&(ne===null?Fe=s.TEXTURE0+N-1:Fe=ne);let Ge=le[Fe];Ge===void 0&&(Ge={type:void 0,texture:void 0},le[Fe]=Ge),(Ge.type!==q||Ge.texture!==Re)&&(ne!==Fe&&(s.activeTexture(Fe),ne=Fe),s.bindTexture(q,Re||k[q]),Ge.type=q,Ge.texture=Re)}function L(){let q=le[ne];q!==void 0&&q.type!==void 0&&(s.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function A(){try{s.compressedTexImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function j(){try{s.compressedTexImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function fe(){try{s.texSubImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function se(){try{s.texSubImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function F(){try{s.compressedTexSubImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Y(){try{s.compressedTexSubImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function V(){try{s.texStorage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function J(){try{s.texStorage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function re(){try{s.texImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Q(){try{s.texImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ue(q){ie.equals(q)===!1&&(s.scissor(q.x,q.y,q.z,q.w),ie.copy(q))}function Le(q){Ke.equals(q)===!1&&(s.viewport(q.x,q.y,q.z,q.w),Ke.copy(q))}function De(q,Re){let Fe=l.get(Re);Fe===void 0&&(Fe=new WeakMap,l.set(Re,Fe));let Ge=Fe.get(q);Ge===void 0&&(Ge=s.getUniformBlockIndex(Re,q.name),Fe.set(q,Ge))}function be(q,Re){let Ge=l.get(Re).get(q);c.get(Re)!==Ge&&(s.uniformBlockBinding(Re,Ge,q.__bindingPointIndex),c.set(Re,Ge))}function $e(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},ne=null,le={},f={},d=new WeakMap,m=[],g=null,_=!1,h=null,p=null,M=null,v=null,x=null,y=null,b=null,T=new ke(0,0,0),E=0,S=!1,w=null,P=null,O=null,C=null,U=null,ie.set(0,0,s.canvas.width,s.canvas.height),Ke.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Z,disable:Te,bindFramebuffer:ye,drawBuffers:Be,useProgram:ze,setBlending:ve,setMaterial:ce,setFlipSided:he,setCullFace:ae,setLineWidth:Ie,setPolygonOffset:Se,setScissorTest:Ce,activeTexture:Ye,bindTexture:He,unbindTexture:L,compressedTexImage2D:A,compressedTexImage3D:j,texImage2D:re,texImage3D:Q,updateUBOMapping:De,uniformBlockBinding:be,texStorage2D:V,texStorage3D:J,texSubImage2D:fe,texSubImage3D:se,compressedTexSubImage2D:F,compressedTexSubImage3D:Y,scissor:ue,viewport:Le,reset:$e}}function Bx(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ne,u=new WeakMap,f,d=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,A){return m?new OffscreenCanvas(L,A):Os("canvas")}function _(L,A,j){let fe=1,se=He(L);if((se.width>j||se.height>j)&&(fe=j/Math.max(se.width,se.height)),fe<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let F=Math.floor(fe*se.width),Y=Math.floor(fe*se.height);f===void 0&&(f=g(F,Y));let V=A?g(F,Y):f;return V.width=F,V.height=Y,V.getContext("2d").drawImage(L,0,0,F,Y),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+F+"x"+Y+")."),V}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),L;return L}function h(L){return L.generateMipmaps}function p(L){s.generateMipmap(L)}function M(L){return L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?s.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function v(L,A,j,fe,se=!1){if(L!==null){if(s[L]!==void 0)return s[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let F=A;if(A===s.RED&&(j===s.FLOAT&&(F=s.R32F),j===s.HALF_FLOAT&&(F=s.R16F),j===s.UNSIGNED_BYTE&&(F=s.R8)),A===s.RED_INTEGER&&(j===s.UNSIGNED_BYTE&&(F=s.R8UI),j===s.UNSIGNED_SHORT&&(F=s.R16UI),j===s.UNSIGNED_INT&&(F=s.R32UI),j===s.BYTE&&(F=s.R8I),j===s.SHORT&&(F=s.R16I),j===s.INT&&(F=s.R32I)),A===s.RG&&(j===s.FLOAT&&(F=s.RG32F),j===s.HALF_FLOAT&&(F=s.RG16F),j===s.UNSIGNED_BYTE&&(F=s.RG8)),A===s.RG_INTEGER&&(j===s.UNSIGNED_BYTE&&(F=s.RG8UI),j===s.UNSIGNED_SHORT&&(F=s.RG16UI),j===s.UNSIGNED_INT&&(F=s.RG32UI),j===s.BYTE&&(F=s.RG8I),j===s.SHORT&&(F=s.RG16I),j===s.INT&&(F=s.RG32I)),A===s.RGB_INTEGER&&(j===s.UNSIGNED_BYTE&&(F=s.RGB8UI),j===s.UNSIGNED_SHORT&&(F=s.RGB16UI),j===s.UNSIGNED_INT&&(F=s.RGB32UI),j===s.BYTE&&(F=s.RGB8I),j===s.SHORT&&(F=s.RGB16I),j===s.INT&&(F=s.RGB32I)),A===s.RGBA_INTEGER&&(j===s.UNSIGNED_BYTE&&(F=s.RGBA8UI),j===s.UNSIGNED_SHORT&&(F=s.RGBA16UI),j===s.UNSIGNED_INT&&(F=s.RGBA32UI),j===s.BYTE&&(F=s.RGBA8I),j===s.SHORT&&(F=s.RGBA16I),j===s.INT&&(F=s.RGBA32I)),A===s.RGB&&(j===s.UNSIGNED_INT_5_9_9_9_REV&&(F=s.RGB9_E5),j===s.UNSIGNED_INT_10F_11F_11F_REV&&(F=s.R11F_G11F_B10F)),A===s.RGBA){let Y=se?Dr:gt.getTransfer(fe);j===s.FLOAT&&(F=s.RGBA32F),j===s.HALF_FLOAT&&(F=s.RGBA16F),j===s.UNSIGNED_BYTE&&(F=Y===Mt?s.SRGB8_ALPHA8:s.RGBA8),j===s.UNSIGNED_SHORT_4_4_4_4&&(F=s.RGBA4),j===s.UNSIGNED_SHORT_5_5_5_1&&(F=s.RGB5_A1)}return(F===s.R16F||F===s.R32F||F===s.RG16F||F===s.RG32F||F===s.RGBA16F||F===s.RGBA32F)&&e.get("EXT_color_buffer_float"),F}function x(L,A){let j;return L?A===null||A===ti||A===sr?j=s.DEPTH24_STENCIL8:A===Fn?j=s.DEPTH32F_STENCIL8:A===ir&&(j=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ti||A===sr?j=s.DEPTH_COMPONENT24:A===Fn?j=s.DEPTH_COMPONENT32F:A===ir&&(j=s.DEPTH_COMPONENT16),j}function y(L,A){return h(L)===!0||L.isFramebufferTexture&&L.minFilter!==en&&L.minFilter!==Bt?Math.log2(Math.max(A.width,A.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?A.mipmaps.length:1}function b(L){let A=L.target;A.removeEventListener("dispose",b),E(A),A.isVideoTexture&&u.delete(A)}function T(L){let A=L.target;A.removeEventListener("dispose",T),w(A)}function E(L){let A=n.get(L);if(A.__webglInit===void 0)return;let j=L.source,fe=d.get(j);if(fe){let se=fe[A.__cacheKey];se.usedTimes--,se.usedTimes===0&&S(L),Object.keys(fe).length===0&&d.delete(j)}n.remove(L)}function S(L){let A=n.get(L);s.deleteTexture(A.__webglTexture);let j=L.source,fe=d.get(j);delete fe[A.__cacheKey],o.memory.textures--}function w(L){let A=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let fe=0;fe<6;fe++){if(Array.isArray(A.__webglFramebuffer[fe]))for(let se=0;se<A.__webglFramebuffer[fe].length;se++)s.deleteFramebuffer(A.__webglFramebuffer[fe][se]);else s.deleteFramebuffer(A.__webglFramebuffer[fe]);A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer[fe])}else{if(Array.isArray(A.__webglFramebuffer))for(let fe=0;fe<A.__webglFramebuffer.length;fe++)s.deleteFramebuffer(A.__webglFramebuffer[fe]);else s.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&s.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let fe=0;fe<A.__webglColorRenderbuffer.length;fe++)A.__webglColorRenderbuffer[fe]&&s.deleteRenderbuffer(A.__webglColorRenderbuffer[fe]);A.__webglDepthRenderbuffer&&s.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let j=L.textures;for(let fe=0,se=j.length;fe<se;fe++){let F=n.get(j[fe]);F.__webglTexture&&(s.deleteTexture(F.__webglTexture),o.memory.textures--),n.remove(j[fe])}n.remove(L)}let P=0;function O(){P=0}function C(){let L=P;return L>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+i.maxTextures),P+=1,L}function U(L){let A=[];return A.push(L.wrapS),A.push(L.wrapT),A.push(L.wrapR||0),A.push(L.magFilter),A.push(L.minFilter),A.push(L.anisotropy),A.push(L.internalFormat),A.push(L.format),A.push(L.type),A.push(L.generateMipmaps),A.push(L.premultiplyAlpha),A.push(L.flipY),A.push(L.unpackAlignment),A.push(L.colorSpace),A.join()}function N(L,A){let j=n.get(L);if(L.isVideoTexture&&Ce(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&j.__version!==L.version){let fe=L.image;if(fe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(fe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{k(j,L,A);return}}else L.isExternalTexture&&(j.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,j.__webglTexture,s.TEXTURE0+A)}function W(L,A){let j=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&j.__version!==L.version){k(j,L,A);return}t.bindTexture(s.TEXTURE_2D_ARRAY,j.__webglTexture,s.TEXTURE0+A)}function H(L,A){let j=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&j.__version!==L.version){k(j,L,A);return}t.bindTexture(s.TEXTURE_3D,j.__webglTexture,s.TEXTURE0+A)}function G(L,A){let j=n.get(L);if(L.version>0&&j.__version!==L.version){Z(j,L,A);return}t.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture,s.TEXTURE0+A)}let ne={[fn]:s.REPEAT,[qn]:s.CLAMP_TO_EDGE,[Ni]:s.MIRRORED_REPEAT},le={[en]:s.NEAREST,[La]:s.NEAREST_MIPMAP_NEAREST,[hs]:s.NEAREST_MIPMAP_LINEAR,[Bt]:s.LINEAR,[nr]:s.LINEAR_MIPMAP_NEAREST,[pn]:s.LINEAR_MIPMAP_LINEAR},pe={[df]:s.NEVER,[vf]:s.ALWAYS,[pf]:s.LESS,[Nl]:s.LEQUAL,[mf]:s.EQUAL,[_f]:s.GEQUAL,[gf]:s.GREATER,[xf]:s.NOTEQUAL};function Ae(L,A){if(A.type===Fn&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Bt||A.magFilter===nr||A.magFilter===hs||A.magFilter===pn||A.minFilter===Bt||A.minFilter===nr||A.minFilter===hs||A.minFilter===pn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(L,s.TEXTURE_WRAP_S,ne[A.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,ne[A.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,ne[A.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,le[A.magFilter]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,le[A.minFilter]),A.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,pe[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===en||A.minFilter!==hs&&A.minFilter!==pn||A.type===Fn&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");s.texParameterf(L,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,i.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function ie(L,A){let j=!1;L.__webglInit===void 0&&(L.__webglInit=!0,A.addEventListener("dispose",b));let fe=A.source,se=d.get(fe);se===void 0&&(se={},d.set(fe,se));let F=U(A);if(F!==L.__cacheKey){se[F]===void 0&&(se[F]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,j=!0),se[F].usedTimes++;let Y=se[L.__cacheKey];Y!==void 0&&(se[L.__cacheKey].usedTimes--,Y.usedTimes===0&&S(A)),L.__cacheKey=F,L.__webglTexture=se[F].texture}return j}function Ke(L,A,j){return Math.floor(Math.floor(L/j)/A)}function Ee(L,A,j,fe){let F=L.updateRanges;if(F.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,A.width,A.height,j,fe,A.data);else{F.sort((Q,ue)=>Q.start-ue.start);let Y=0;for(let Q=1;Q<F.length;Q++){let ue=F[Y],Le=F[Q],De=ue.start+ue.count,be=Ke(Le.start,A.width,4),$e=Ke(ue.start,A.width,4);Le.start<=De+1&&be===$e&&Ke(Le.start+Le.count-1,A.width,4)===be?ue.count=Math.max(ue.count,Le.start+Le.count-ue.start):(++Y,F[Y]=Le)}F.length=Y+1;let V=s.getParameter(s.UNPACK_ROW_LENGTH),J=s.getParameter(s.UNPACK_SKIP_PIXELS),re=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,A.width);for(let Q=0,ue=F.length;Q<ue;Q++){let Le=F[Q],De=Math.floor(Le.start/4),be=Math.ceil(Le.count/4),$e=De%A.width,q=Math.floor(De/A.width),Re=be,Fe=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,$e),s.pixelStorei(s.UNPACK_SKIP_ROWS,q),t.texSubImage2D(s.TEXTURE_2D,0,$e,q,Re,Fe,j,fe,A.data)}L.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,V),s.pixelStorei(s.UNPACK_SKIP_PIXELS,J),s.pixelStorei(s.UNPACK_SKIP_ROWS,re)}}function k(L,A,j){let fe=s.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(fe=s.TEXTURE_2D_ARRAY),A.isData3DTexture&&(fe=s.TEXTURE_3D);let se=ie(L,A),F=A.source;t.bindTexture(fe,L.__webglTexture,s.TEXTURE0+j);let Y=n.get(F);if(F.version!==Y.__version||se===!0){t.activeTexture(s.TEXTURE0+j);let V=gt.getPrimaries(gt.workingColorSpace),J=A.colorSpace===An?null:gt.getPrimaries(A.colorSpace),re=A.colorSpace===An||V===J?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let Q=_(A.image,!1,i.maxTextureSize);Q=Ye(A,Q);let ue=r.convert(A.format,A.colorSpace),Le=r.convert(A.type),De=v(A.internalFormat,ue,Le,A.colorSpace,A.isVideoTexture);Ae(fe,A);let be,$e=A.mipmaps,q=A.isVideoTexture!==!0,Re=Y.__version===void 0||se===!0,Fe=F.dataReady,Ge=y(A,Q);if(A.isDepthTexture)De=x(A.format===rr,A.type),Re&&(q?t.texStorage2D(s.TEXTURE_2D,1,De,Q.width,Q.height):t.texImage2D(s.TEXTURE_2D,0,De,Q.width,Q.height,0,ue,Le,null));else if(A.isDataTexture)if($e.length>0){q&&Re&&t.texStorage2D(s.TEXTURE_2D,Ge,De,$e[0].width,$e[0].height);for(let me=0,Me=$e.length;me<Me;me++)be=$e[me],q?Fe&&t.texSubImage2D(s.TEXTURE_2D,me,0,0,be.width,be.height,ue,Le,be.data):t.texImage2D(s.TEXTURE_2D,me,De,be.width,be.height,0,ue,Le,be.data);A.generateMipmaps=!1}else q?(Re&&t.texStorage2D(s.TEXTURE_2D,Ge,De,Q.width,Q.height),Fe&&Ee(A,Q,ue,Le)):t.texImage2D(s.TEXTURE_2D,0,De,Q.width,Q.height,0,ue,Le,Q.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){q&&Re&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ge,De,$e[0].width,$e[0].height,Q.depth);for(let me=0,Me=$e.length;me<Me;me++)if(be=$e[me],A.format!==nn)if(ue!==null)if(q){if(Fe)if(A.layerUpdates.size>0){let qe=Gl(be.width,be.height,A.format,A.type);for(let Qe of A.layerUpdates){let vt=be.data.subarray(Qe*qe/be.data.BYTES_PER_ELEMENT,(Qe+1)*qe/be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,me,0,0,Qe,be.width,be.height,1,ue,vt)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,me,0,0,0,be.width,be.height,Q.depth,ue,be.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,me,De,be.width,be.height,Q.depth,0,be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else q?Fe&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,me,0,0,0,be.width,be.height,Q.depth,ue,Le,be.data):t.texImage3D(s.TEXTURE_2D_ARRAY,me,De,be.width,be.height,Q.depth,0,ue,Le,be.data)}else{q&&Re&&t.texStorage2D(s.TEXTURE_2D,Ge,De,$e[0].width,$e[0].height);for(let me=0,Me=$e.length;me<Me;me++)be=$e[me],A.format!==nn?ue!==null?q?Fe&&t.compressedTexSubImage2D(s.TEXTURE_2D,me,0,0,be.width,be.height,ue,be.data):t.compressedTexImage2D(s.TEXTURE_2D,me,De,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):q?Fe&&t.texSubImage2D(s.TEXTURE_2D,me,0,0,be.width,be.height,ue,Le,be.data):t.texImage2D(s.TEXTURE_2D,me,De,be.width,be.height,0,ue,Le,be.data)}else if(A.isDataArrayTexture)if(q){if(Re&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ge,De,Q.width,Q.height,Q.depth),Fe)if(A.layerUpdates.size>0){let me=Gl(Q.width,Q.height,A.format,A.type);for(let Me of A.layerUpdates){let qe=Q.data.subarray(Me*me/Q.data.BYTES_PER_ELEMENT,(Me+1)*me/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Me,Q.width,Q.height,1,ue,Le,qe)}A.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ue,Le,Q.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,De,Q.width,Q.height,Q.depth,0,ue,Le,Q.data);else if(A.isData3DTexture)q?(Re&&t.texStorage3D(s.TEXTURE_3D,Ge,De,Q.width,Q.height,Q.depth),Fe&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ue,Le,Q.data)):t.texImage3D(s.TEXTURE_3D,0,De,Q.width,Q.height,Q.depth,0,ue,Le,Q.data);else if(A.isFramebufferTexture){if(Re)if(q)t.texStorage2D(s.TEXTURE_2D,Ge,De,Q.width,Q.height);else{let me=Q.width,Me=Q.height;for(let qe=0;qe<Ge;qe++)t.texImage2D(s.TEXTURE_2D,qe,De,me,Me,0,ue,Le,null),me>>=1,Me>>=1}}else if($e.length>0){if(q&&Re){let me=He($e[0]);t.texStorage2D(s.TEXTURE_2D,Ge,De,me.width,me.height)}for(let me=0,Me=$e.length;me<Me;me++)be=$e[me],q?Fe&&t.texSubImage2D(s.TEXTURE_2D,me,0,0,ue,Le,be):t.texImage2D(s.TEXTURE_2D,me,De,ue,Le,be);A.generateMipmaps=!1}else if(q){if(Re){let me=He(Q);t.texStorage2D(s.TEXTURE_2D,Ge,De,me.width,me.height)}Fe&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ue,Le,Q)}else t.texImage2D(s.TEXTURE_2D,0,De,ue,Le,Q);h(A)&&p(fe),Y.__version=F.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function Z(L,A,j){if(A.image.length!==6)return;let fe=ie(L,A),se=A.source;t.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+j);let F=n.get(se);if(se.version!==F.__version||fe===!0){t.activeTexture(s.TEXTURE0+j);let Y=gt.getPrimaries(gt.workingColorSpace),V=A.colorSpace===An?null:gt.getPrimaries(A.colorSpace),J=A.colorSpace===An||Y===V?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let re=A.isCompressedTexture||A.image[0].isCompressedTexture,Q=A.image[0]&&A.image[0].isDataTexture,ue=[];for(let Me=0;Me<6;Me++)!re&&!Q?ue[Me]=_(A.image[Me],!0,i.maxCubemapSize):ue[Me]=Q?A.image[Me].image:A.image[Me],ue[Me]=Ye(A,ue[Me]);let Le=ue[0],De=r.convert(A.format,A.colorSpace),be=r.convert(A.type),$e=v(A.internalFormat,De,be,A.colorSpace),q=A.isVideoTexture!==!0,Re=F.__version===void 0||fe===!0,Fe=se.dataReady,Ge=y(A,Le);Ae(s.TEXTURE_CUBE_MAP,A);let me;if(re){q&&Re&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Ge,$e,Le.width,Le.height);for(let Me=0;Me<6;Me++){me=ue[Me].mipmaps;for(let qe=0;qe<me.length;qe++){let Qe=me[qe];A.format!==nn?De!==null?q?Fe&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,qe,0,0,Qe.width,Qe.height,De,Qe.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,qe,$e,Qe.width,Qe.height,0,Qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):q?Fe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,qe,0,0,Qe.width,Qe.height,De,be,Qe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,qe,$e,Qe.width,Qe.height,0,De,be,Qe.data)}}}else{if(me=A.mipmaps,q&&Re){me.length>0&&Ge++;let Me=He(ue[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Ge,$e,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(Q){q?Fe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,ue[Me].width,ue[Me].height,De,be,ue[Me].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,$e,ue[Me].width,ue[Me].height,0,De,be,ue[Me].data);for(let qe=0;qe<me.length;qe++){let vt=me[qe].image[Me].image;q?Fe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,qe+1,0,0,vt.width,vt.height,De,be,vt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,qe+1,$e,vt.width,vt.height,0,De,be,vt.data)}}else{q?Fe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,De,be,ue[Me]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,$e,De,be,ue[Me]);for(let qe=0;qe<me.length;qe++){let Qe=me[qe];q?Fe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,qe+1,0,0,De,be,Qe.image[Me]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,qe+1,$e,De,be,Qe.image[Me])}}}h(A)&&p(s.TEXTURE_CUBE_MAP),F.__version=se.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function Te(L,A,j,fe,se,F){let Y=r.convert(j.format,j.colorSpace),V=r.convert(j.type),J=v(j.internalFormat,Y,V,j.colorSpace),re=n.get(A),Q=n.get(j);if(Q.__renderTarget=A,!re.__hasExternalTextures){let ue=Math.max(1,A.width>>F),Le=Math.max(1,A.height>>F);se===s.TEXTURE_3D||se===s.TEXTURE_2D_ARRAY?t.texImage3D(se,F,J,ue,Le,A.depth,0,Y,V,null):t.texImage2D(se,F,J,ue,Le,0,Y,V,null)}t.bindFramebuffer(s.FRAMEBUFFER,L),Se(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,fe,se,Q.__webglTexture,0,Ie(A)):(se===s.TEXTURE_2D||se>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,fe,se,Q.__webglTexture,F),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ye(L,A,j){if(s.bindRenderbuffer(s.RENDERBUFFER,L),A.depthBuffer){let fe=A.depthTexture,se=fe&&fe.isDepthTexture?fe.type:null,F=x(A.stencilBuffer,se),Y=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,V=Ie(A);Se(A)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,V,F,A.width,A.height):j?s.renderbufferStorageMultisample(s.RENDERBUFFER,V,F,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,F,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Y,s.RENDERBUFFER,L)}else{let fe=A.textures;for(let se=0;se<fe.length;se++){let F=fe[se],Y=r.convert(F.format,F.colorSpace),V=r.convert(F.type),J=v(F.internalFormat,Y,V,F.colorSpace),re=Ie(A);j&&Se(A)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,re,J,A.width,A.height):Se(A)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,re,J,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,J,A.width,A.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Be(L,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,L),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let fe=n.get(A.depthTexture);fe.__renderTarget=A,(!fe.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),N(A.depthTexture,0);let se=fe.__webglTexture,F=Ie(A);if(A.depthTexture.format===Fs)Se(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,se,0,F):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,se,0);else if(A.depthTexture.format===rr)Se(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,se,0,F):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function ze(L){let A=n.get(L),j=L.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==L.depthTexture){let fe=L.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),fe){let se=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,fe.removeEventListener("dispose",se)};fe.addEventListener("dispose",se),A.__depthDisposeCallback=se}A.__boundDepthTexture=fe}if(L.depthTexture&&!A.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");let fe=L.texture.mipmaps;fe&&fe.length>0?Be(A.__webglFramebuffer[0],L):Be(A.__webglFramebuffer,L)}else if(j){A.__webglDepthbuffer=[];for(let fe=0;fe<6;fe++)if(t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[fe]),A.__webglDepthbuffer[fe]===void 0)A.__webglDepthbuffer[fe]=s.createRenderbuffer(),ye(A.__webglDepthbuffer[fe],L,!1);else{let se=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,F=A.__webglDepthbuffer[fe];s.bindRenderbuffer(s.RENDERBUFFER,F),s.framebufferRenderbuffer(s.FRAMEBUFFER,se,s.RENDERBUFFER,F)}}else{let fe=L.texture.mipmaps;if(fe&&fe.length>0?t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=s.createRenderbuffer(),ye(A.__webglDepthbuffer,L,!1);else{let se=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,F=A.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,F),s.framebufferRenderbuffer(s.FRAMEBUFFER,se,s.RENDERBUFFER,F)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Je(L,A,j){let fe=n.get(L);A!==void 0&&Te(fe.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),j!==void 0&&ze(L)}function B(L){let A=L.texture,j=n.get(L),fe=n.get(A);L.addEventListener("dispose",T);let se=L.textures,F=L.isWebGLCubeRenderTarget===!0,Y=se.length>1;if(Y||(fe.__webglTexture===void 0&&(fe.__webglTexture=s.createTexture()),fe.__version=A.version,o.memory.textures++),F){j.__webglFramebuffer=[];for(let V=0;V<6;V++)if(A.mipmaps&&A.mipmaps.length>0){j.__webglFramebuffer[V]=[];for(let J=0;J<A.mipmaps.length;J++)j.__webglFramebuffer[V][J]=s.createFramebuffer()}else j.__webglFramebuffer[V]=s.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){j.__webglFramebuffer=[];for(let V=0;V<A.mipmaps.length;V++)j.__webglFramebuffer[V]=s.createFramebuffer()}else j.__webglFramebuffer=s.createFramebuffer();if(Y)for(let V=0,J=se.length;V<J;V++){let re=n.get(se[V]);re.__webglTexture===void 0&&(re.__webglTexture=s.createTexture(),o.memory.textures++)}if(L.samples>0&&Se(L)===!1){j.__webglMultisampledFramebuffer=s.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let V=0;V<se.length;V++){let J=se[V];j.__webglColorRenderbuffer[V]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,j.__webglColorRenderbuffer[V]);let re=r.convert(J.format,J.colorSpace),Q=r.convert(J.type),ue=v(J.internalFormat,re,Q,J.colorSpace,L.isXRRenderTarget===!0),Le=Ie(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,Le,ue,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+V,s.RENDERBUFFER,j.__webglColorRenderbuffer[V])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&(j.__webglDepthRenderbuffer=s.createRenderbuffer(),ye(j.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(F){t.bindTexture(s.TEXTURE_CUBE_MAP,fe.__webglTexture),Ae(s.TEXTURE_CUBE_MAP,A);for(let V=0;V<6;V++)if(A.mipmaps&&A.mipmaps.length>0)for(let J=0;J<A.mipmaps.length;J++)Te(j.__webglFramebuffer[V][J],L,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+V,J);else Te(j.__webglFramebuffer[V],L,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+V,0);h(A)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Y){for(let V=0,J=se.length;V<J;V++){let re=se[V],Q=n.get(re),ue=s.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ue=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ue,Q.__webglTexture),Ae(ue,re),Te(j.__webglFramebuffer,L,re,s.COLOR_ATTACHMENT0+V,ue,0),h(re)&&p(ue)}t.unbindTexture()}else{let V=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(V=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(V,fe.__webglTexture),Ae(V,A),A.mipmaps&&A.mipmaps.length>0)for(let J=0;J<A.mipmaps.length;J++)Te(j.__webglFramebuffer[J],L,A,s.COLOR_ATTACHMENT0,V,J);else Te(j.__webglFramebuffer,L,A,s.COLOR_ATTACHMENT0,V,0);h(A)&&p(V),t.unbindTexture()}L.depthBuffer&&ze(L)}function ve(L){let A=L.textures;for(let j=0,fe=A.length;j<fe;j++){let se=A[j];if(h(se)){let F=M(L),Y=n.get(se).__webglTexture;t.bindTexture(F,Y),p(F),t.unbindTexture()}}}let ce=[],he=[];function ae(L){if(L.samples>0){if(Se(L)===!1){let A=L.textures,j=L.width,fe=L.height,se=s.COLOR_BUFFER_BIT,F=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Y=n.get(L),V=A.length>1;if(V)for(let re=0;re<A.length;re++)t.bindFramebuffer(s.FRAMEBUFFER,Y.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+re,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Y.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+re,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Y.__webglMultisampledFramebuffer);let J=L.texture.mipmaps;J&&J.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Y.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Y.__webglFramebuffer);for(let re=0;re<A.length;re++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(se|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(se|=s.STENCIL_BUFFER_BIT)),V){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Y.__webglColorRenderbuffer[re]);let Q=n.get(A[re]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Q,0)}s.blitFramebuffer(0,0,j,fe,0,0,j,fe,se,s.NEAREST),c===!0&&(ce.length=0,he.length=0,ce.push(s.COLOR_ATTACHMENT0+re),L.depthBuffer&&L.resolveDepthBuffer===!1&&(ce.push(F),he.push(F),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,he)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ce))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),V)for(let re=0;re<A.length;re++){t.bindFramebuffer(s.FRAMEBUFFER,Y.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+re,s.RENDERBUFFER,Y.__webglColorRenderbuffer[re]);let Q=n.get(A[re]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Y.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+re,s.TEXTURE_2D,Q,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Y.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){let A=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[A])}}}function Ie(L){return Math.min(i.maxSamples,L.samples)}function Se(L){let A=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ce(L){let A=o.render.frame;u.get(L)!==A&&(u.set(L,A),L.update())}function Ye(L,A){let j=L.colorSpace,fe=L.format,se=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||j!==qt&&j!==An&&(gt.getTransfer(j)===Mt?(fe!==nn||se!==Xn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),A}function He(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=C,this.resetTextureUnits=O,this.setTexture2D=N,this.setTexture2DArray=W,this.setTexture3D=H,this.setTextureCube=G,this.rebindTextures=Je,this.setupRenderTarget=B,this.updateRenderTargetMipmap=ve,this.updateMultisampleRenderTarget=ae,this.setupDepthRenderbuffer=ze,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=Se}function zx(s,e){function t(n,i=An){let r,o=gt.getTransfer(i);if(n===Xn)return s.UNSIGNED_BYTE;if(n===Na)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Fa)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Cl)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Il)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Al)return s.BYTE;if(n===Rl)return s.SHORT;if(n===ir)return s.UNSIGNED_SHORT;if(n===Ua)return s.INT;if(n===ti)return s.UNSIGNED_INT;if(n===Fn)return s.FLOAT;if(n===En)return s.HALF_FLOAT;if(n===Pl)return s.ALPHA;if(n===Dl)return s.RGB;if(n===nn)return s.RGBA;if(n===Fs)return s.DEPTH_COMPONENT;if(n===rr)return s.DEPTH_STENCIL;if(n===Bi)return s.RED;if(n===Oa)return s.RED_INTEGER;if(n===Ll)return s.RG;if(n===Ba)return s.RG_INTEGER;if(n===za)return s.RGBA_INTEGER;if(n===fo||n===po||n===mo||n===go)if(o===Mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===fo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===fo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===po)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===mo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===go)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ka||n===Va||n===Ha||n===Ga)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ka)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Va)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ha)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ga)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wa||n===Xa||n===qa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Wa||n===Xa)return o===Mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===qa)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ya||n===Za||n===Ka||n===Ja||n===$a||n===ja||n===Qa||n===ec||n===tc||n===nc||n===ic||n===sc||n===rc||n===oc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ya)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Za)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ka)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ja)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$a)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ja)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Qa)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ec)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===tc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===nc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ic)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===sc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===rc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===oc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ac||n===cc||n===lc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ac)return o===Mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===cc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===lc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===uc||n===hc||n===fc||n===dc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===uc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===hc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===dc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===sr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var kx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vx=`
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

}`,nu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Xr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Lt({vertexShader:kx,fragmentShader:Vx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new dt(new Vt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},iu=class extends fi{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,f=null,d=null,m=null,g=null,_=typeof XRWebGLBinding<"u",h=new nu,p={},M=t.getContextAttributes(),v=null,x=null,y=[],b=[],T=new Ne,E=null,S=new kt;S.viewport=new at;let w=new kt;w.viewport=new at;let P=[S,w],O=new Ma,C=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let Z=y[k];return Z===void 0&&(Z=new Gs,y[k]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(k){let Z=y[k];return Z===void 0&&(Z=new Gs,y[k]=Z),Z.getGripSpace()},this.getHand=function(k){let Z=y[k];return Z===void 0&&(Z=new Gs,y[k]=Z),Z.getHandSpace()};function N(k){let Z=b.indexOf(k.inputSource);if(Z===-1)return;let Te=y[Z];Te!==void 0&&(Te.update(k.inputSource,k.frame,l||o),Te.dispatchEvent({type:k.type,data:k.inputSource}))}function W(){i.removeEventListener("select",N),i.removeEventListener("selectstart",N),i.removeEventListener("selectend",N),i.removeEventListener("squeeze",N),i.removeEventListener("squeezestart",N),i.removeEventListener("squeezeend",N),i.removeEventListener("end",W),i.removeEventListener("inputsourceschange",H);for(let k=0;k<y.length;k++){let Z=b[k];Z!==null&&(b[k]=null,y[k].disconnect(Z))}C=null,U=null,h.reset();for(let k in p)delete p[k];e.setRenderTarget(v),m=null,d=null,f=null,i=null,x=null,Ee.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(k){l=k},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(i,t)),f},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(k){if(i=k,i!==null){if(v=e.getRenderTarget(),i.addEventListener("select",N),i.addEventListener("selectstart",N),i.addEventListener("selectend",N),i.addEventListener("squeeze",N),i.addEventListener("squeezestart",N),i.addEventListener("squeezeend",N),i.addEventListener("end",W),i.addEventListener("inputsourceschange",H),M.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(T),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Te=null,ye=null,Be=null;M.depth&&(Be=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Te=M.stencil?rr:Fs,ye=M.stencil?sr:ti);let ze={colorFormat:t.RGBA8,depthFormat:Be,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(ze),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new tn(d.textureWidth,d.textureHeight,{format:nn,type:Xn,depthTexture:new is(d.textureWidth,d.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,Te),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let Te={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(i,t,Te),i.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),x=new tn(m.framebufferWidth,m.framebufferHeight,{format:nn,type:Xn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),Ee.setContext(i),Ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function H(k){for(let Z=0;Z<k.removed.length;Z++){let Te=k.removed[Z],ye=b.indexOf(Te);ye>=0&&(b[ye]=null,y[ye].disconnect(Te))}for(let Z=0;Z<k.added.length;Z++){let Te=k.added[Z],ye=b.indexOf(Te);if(ye===-1){for(let ze=0;ze<y.length;ze++)if(ze>=b.length){b.push(Te),ye=ze;break}else if(b[ze]===null){b[ze]=Te,ye=ze;break}if(ye===-1)break}let Be=y[ye];Be&&Be.connect(Te)}}let G=new z,ne=new z;function le(k,Z,Te){G.setFromMatrixPosition(Z.matrixWorld),ne.setFromMatrixPosition(Te.matrixWorld);let ye=G.distanceTo(ne),Be=Z.projectionMatrix.elements,ze=Te.projectionMatrix.elements,Je=Be[14]/(Be[10]-1),B=Be[14]/(Be[10]+1),ve=(Be[9]+1)/Be[5],ce=(Be[9]-1)/Be[5],he=(Be[8]-1)/Be[0],ae=(ze[8]+1)/ze[0],Ie=Je*he,Se=Je*ae,Ce=ye/(-he+ae),Ye=Ce*-he;if(Z.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(Ye),k.translateZ(Ce),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert(),Be[10]===-1)k.projectionMatrix.copy(Z.projectionMatrix),k.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{let He=Je+Ce,L=B+Ce,A=Ie-Ye,j=Se+(ye-Ye),fe=ve*B/L*He,se=ce*B/L*He;k.projectionMatrix.makePerspective(A,j,fe,se,He,L),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}}function pe(k,Z){Z===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(Z.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(i===null)return;let Z=k.near,Te=k.far;h.texture!==null&&(h.depthNear>0&&(Z=h.depthNear),h.depthFar>0&&(Te=h.depthFar)),O.near=w.near=S.near=Z,O.far=w.far=S.far=Te,(C!==O.near||U!==O.far)&&(i.updateRenderState({depthNear:O.near,depthFar:O.far}),C=O.near,U=O.far),O.layers.mask=k.layers.mask|6,S.layers.mask=O.layers.mask&3,w.layers.mask=O.layers.mask&5;let ye=k.parent,Be=O.cameras;pe(O,ye);for(let ze=0;ze<Be.length;ze++)pe(Be[ze],ye);Be.length===2?le(O,S,w):O.projectionMatrix.copy(S.projectionMatrix),Ae(k,O,ye)};function Ae(k,Z,Te){Te===null?k.matrix.copy(Z.matrixWorld):(k.matrix.copy(Te.matrixWorld),k.matrix.invert(),k.matrix.multiply(Z.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(Z.projectionMatrix),k.projectionMatrixInverse.copy(Z.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=es*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&m===null))return c},this.setFoveation=function(k){c=k,d!==null&&(d.fixedFoveation=k),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=k)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(k){return p[k]};let ie=null;function Ke(k,Z){if(u=Z.getViewerPose(l||o),g=Z,u!==null){let Te=u.views;m!==null&&(e.setRenderTargetFramebuffer(x,m.framebuffer),e.setRenderTarget(x));let ye=!1;Te.length!==O.cameras.length&&(O.cameras.length=0,ye=!0);for(let B=0;B<Te.length;B++){let ve=Te[B],ce=null;if(m!==null)ce=m.getViewport(ve);else{let ae=f.getViewSubImage(d,ve);ce=ae.viewport,B===0&&(e.setRenderTargetTextures(x,ae.colorTexture,ae.depthStencilTexture),e.setRenderTarget(x))}let he=P[B];he===void 0&&(he=new kt,he.layers.enable(B),he.viewport=new at,P[B]=he),he.matrix.fromArray(ve.transform.matrix),he.matrix.decompose(he.position,he.quaternion,he.scale),he.projectionMatrix.fromArray(ve.projectionMatrix),he.projectionMatrixInverse.copy(he.projectionMatrix).invert(),he.viewport.set(ce.x,ce.y,ce.width,ce.height),B===0&&(O.matrix.copy(he.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),ye===!0&&O.cameras.push(he)}let Be=i.enabledFeatures;if(Be&&Be.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let B=f.getDepthInformation(Te[0]);B&&B.isValid&&B.texture&&h.init(B,i.renderState)}if(Be&&Be.includes("camera-access")&&_){e.state.unbindTexture(),f=n.getBinding();for(let B=0;B<Te.length;B++){let ve=Te[B].camera;if(ve){let ce=p[ve];ce||(ce=new Xr,p[ve]=ce);let he=f.getCameraImage(ve);ce.sourceTexture=he}}}}for(let Te=0;Te<y.length;Te++){let ye=b[Te],Be=y[Te];ye!==null&&Be!==void 0&&Be.update(ye,Z,l||o)}ie&&ie(k,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),g=null}let Ee=new jf;Ee.setAnimationLoop(Ke),this.setAnimationLoop=function(k){ie=k},this.dispose=function(){}}},ps=new Un,Hx=new nt;function Gx(s,e){function t(h,p){h.matrixAutoUpdate===!0&&h.updateMatrix(),p.value.copy(h.matrix)}function n(h,p){p.color.getRGB(h.fogColor.value,zl(s)),p.isFog?(h.fogNear.value=p.near,h.fogFar.value=p.far):p.isFogExp2&&(h.fogDensity.value=p.density)}function i(h,p,M,v,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(h,p):p.isMeshToonMaterial?(r(h,p),f(h,p)):p.isMeshPhongMaterial?(r(h,p),u(h,p)):p.isMeshStandardMaterial?(r(h,p),d(h,p),p.isMeshPhysicalMaterial&&m(h,p,x)):p.isMeshMatcapMaterial?(r(h,p),g(h,p)):p.isMeshDepthMaterial?r(h,p):p.isMeshDistanceMaterial?(r(h,p),_(h,p)):p.isMeshNormalMaterial?r(h,p):p.isLineBasicMaterial?(o(h,p),p.isLineDashedMaterial&&a(h,p)):p.isPointsMaterial?c(h,p,M,v):p.isSpriteMaterial?l(h,p):p.isShadowMaterial?(h.color.value.copy(p.color),h.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(h,p){h.opacity.value=p.opacity,p.color&&h.diffuse.value.copy(p.color),p.emissive&&h.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(h.map.value=p.map,t(p.map,h.mapTransform)),p.alphaMap&&(h.alphaMap.value=p.alphaMap,t(p.alphaMap,h.alphaMapTransform)),p.bumpMap&&(h.bumpMap.value=p.bumpMap,t(p.bumpMap,h.bumpMapTransform),h.bumpScale.value=p.bumpScale,p.side===$t&&(h.bumpScale.value*=-1)),p.normalMap&&(h.normalMap.value=p.normalMap,t(p.normalMap,h.normalMapTransform),h.normalScale.value.copy(p.normalScale),p.side===$t&&h.normalScale.value.negate()),p.displacementMap&&(h.displacementMap.value=p.displacementMap,t(p.displacementMap,h.displacementMapTransform),h.displacementScale.value=p.displacementScale,h.displacementBias.value=p.displacementBias),p.emissiveMap&&(h.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,h.emissiveMapTransform)),p.specularMap&&(h.specularMap.value=p.specularMap,t(p.specularMap,h.specularMapTransform)),p.alphaTest>0&&(h.alphaTest.value=p.alphaTest);let M=e.get(p),v=M.envMap,x=M.envMapRotation;v&&(h.envMap.value=v,ps.copy(x),ps.x*=-1,ps.y*=-1,ps.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ps.y*=-1,ps.z*=-1),h.envMapRotation.value.setFromMatrix4(Hx.makeRotationFromEuler(ps)),h.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.reflectivity.value=p.reflectivity,h.ior.value=p.ior,h.refractionRatio.value=p.refractionRatio),p.lightMap&&(h.lightMap.value=p.lightMap,h.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,h.lightMapTransform)),p.aoMap&&(h.aoMap.value=p.aoMap,h.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,h.aoMapTransform))}function o(h,p){h.diffuse.value.copy(p.color),h.opacity.value=p.opacity,p.map&&(h.map.value=p.map,t(p.map,h.mapTransform))}function a(h,p){h.dashSize.value=p.dashSize,h.totalSize.value=p.dashSize+p.gapSize,h.scale.value=p.scale}function c(h,p,M,v){h.diffuse.value.copy(p.color),h.opacity.value=p.opacity,h.size.value=p.size*M,h.scale.value=v*.5,p.map&&(h.map.value=p.map,t(p.map,h.uvTransform)),p.alphaMap&&(h.alphaMap.value=p.alphaMap,t(p.alphaMap,h.alphaMapTransform)),p.alphaTest>0&&(h.alphaTest.value=p.alphaTest)}function l(h,p){h.diffuse.value.copy(p.color),h.opacity.value=p.opacity,h.rotation.value=p.rotation,p.map&&(h.map.value=p.map,t(p.map,h.mapTransform)),p.alphaMap&&(h.alphaMap.value=p.alphaMap,t(p.alphaMap,h.alphaMapTransform)),p.alphaTest>0&&(h.alphaTest.value=p.alphaTest)}function u(h,p){h.specular.value.copy(p.specular),h.shininess.value=Math.max(p.shininess,1e-4)}function f(h,p){p.gradientMap&&(h.gradientMap.value=p.gradientMap)}function d(h,p){h.metalness.value=p.metalness,p.metalnessMap&&(h.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,h.metalnessMapTransform)),h.roughness.value=p.roughness,p.roughnessMap&&(h.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,h.roughnessMapTransform)),p.envMap&&(h.envMapIntensity.value=p.envMapIntensity)}function m(h,p,M){h.ior.value=p.ior,p.sheen>0&&(h.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),h.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(h.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,h.sheenColorMapTransform)),p.sheenRoughnessMap&&(h.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,h.sheenRoughnessMapTransform))),p.clearcoat>0&&(h.clearcoat.value=p.clearcoat,h.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(h.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,h.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(h.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,h.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(h.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,h.clearcoatNormalMapTransform),h.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===$t&&h.clearcoatNormalScale.value.negate())),p.dispersion>0&&(h.dispersion.value=p.dispersion),p.iridescence>0&&(h.iridescence.value=p.iridescence,h.iridescenceIOR.value=p.iridescenceIOR,h.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],h.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(h.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,h.iridescenceMapTransform)),p.iridescenceThicknessMap&&(h.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,h.iridescenceThicknessMapTransform))),p.transmission>0&&(h.transmission.value=p.transmission,h.transmissionSamplerMap.value=M.texture,h.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(h.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,h.transmissionMapTransform)),h.thickness.value=p.thickness,p.thicknessMap&&(h.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,h.thicknessMapTransform)),h.attenuationDistance.value=p.attenuationDistance,h.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(h.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(h.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,h.anisotropyMapTransform))),h.specularIntensity.value=p.specularIntensity,h.specularColor.value.copy(p.specularColor),p.specularColorMap&&(h.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,h.specularColorMapTransform)),p.specularIntensityMap&&(h.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,h.specularIntensityMapTransform))}function g(h,p){p.matcap&&(h.matcap.value=p.matcap)}function _(h,p){let M=e.get(p).light;h.referencePosition.value.setFromMatrixPosition(M.matrixWorld),h.nearDistance.value=M.shadow.camera.near,h.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Wx(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,v){let x=v.program;n.uniformBlockBinding(M,x)}function l(M,v){let x=i[M.id];x===void 0&&(g(M),x=u(M),i[M.id]=x,M.addEventListener("dispose",h));let y=v.program;n.updateUBOMapping(M,y);let b=e.render.frame;r[M.id]!==b&&(d(M),r[M.id]=b)}function u(M){let v=f();M.__bindingPointIndex=v;let x=s.createBuffer(),y=M.__size,b=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,y,b),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,x),x}function f(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let v=i[M.id],x=M.uniforms,y=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let b=0,T=x.length;b<T;b++){let E=Array.isArray(x[b])?x[b]:[x[b]];for(let S=0,w=E.length;S<w;S++){let P=E[S];if(m(P,b,S,y)===!0){let O=P.__offset,C=Array.isArray(P.value)?P.value:[P.value],U=0;for(let N=0;N<C.length;N++){let W=C[N],H=_(W);typeof W=="number"||typeof W=="boolean"?(P.__data[0]=W,s.bufferSubData(s.UNIFORM_BUFFER,O+U,P.__data)):W.isMatrix3?(P.__data[0]=W.elements[0],P.__data[1]=W.elements[1],P.__data[2]=W.elements[2],P.__data[3]=0,P.__data[4]=W.elements[3],P.__data[5]=W.elements[4],P.__data[6]=W.elements[5],P.__data[7]=0,P.__data[8]=W.elements[6],P.__data[9]=W.elements[7],P.__data[10]=W.elements[8],P.__data[11]=0):(W.toArray(P.__data,U),U+=H.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,O,P.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function m(M,v,x,y){let b=M.value,T=v+"_"+x;if(y[T]===void 0)return typeof b=="number"||typeof b=="boolean"?y[T]=b:y[T]=b.clone(),!0;{let E=y[T];if(typeof b=="number"||typeof b=="boolean"){if(E!==b)return y[T]=b,!0}else if(E.equals(b)===!1)return E.copy(b),!0}return!1}function g(M){let v=M.uniforms,x=0,y=16;for(let T=0,E=v.length;T<E;T++){let S=Array.isArray(v[T])?v[T]:[v[T]];for(let w=0,P=S.length;w<P;w++){let O=S[w],C=Array.isArray(O.value)?O.value:[O.value];for(let U=0,N=C.length;U<N;U++){let W=C[U],H=_(W),G=x%y,ne=G%H.boundary,le=G+ne;x+=ne,le!==0&&y-le<H.storage&&(x+=y-le),O.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=x,x+=H.storage}}}let b=x%y;return b>0&&(x+=y-b),M.__size=x,M.__cache={},this}function _(M){let v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function h(M){let v=M.target;v.removeEventListener("dispose",h);let x=o.indexOf(v.__bindingPointIndex);o.splice(x,1),s.deleteBuffer(i[v.id]),delete i[v.id],delete r[v.id]}function p(){for(let M in i)s.deleteBuffer(i[M]);o=[],i={},r={}}return{bind:c,update:l,dispose:p}}var yc=class{constructor(e={}){let{canvas:t=yf(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let g=new Uint32Array(4),_=new Int32Array(4),h=null,p=null,M=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,y=!1;this._outputColorSpace=Rt;let b=0,T=0,E=null,S=-1,w=null,P=new at,O=new at,C=null,U=new ke(0),N=0,W=t.width,H=t.height,G=1,ne=null,le=null,pe=new at(0,0,W,H),Ae=new at(0,0,W,H),ie=!1,Ke=new Ys,Ee=!1,k=!1,Z=new nt,Te=new z,ye=new at,Be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ze=!1;function Je(){return E===null?G:1}let B=n;function ve(I,$){return t.getContext(I,$)}try{let I={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Fe,!1),t.addEventListener("webglcontextrestored",Ge,!1),t.addEventListener("webglcontextcreationerror",me,!1),B===null){let $="webgl2";if(B=ve($,I),B===null)throw ve($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let ce,he,ae,Ie,Se,Ce,Ye,He,L,A,j,fe,se,F,Y,V,J,re,Q,ue,Le,De,be,$e;function q(){ce=new c1(B),ce.init(),De=new zx(B,ce),he=new t1(B,ce,e,De),ae=new Ox(B,ce),he.reversedDepthBuffer&&d&&ae.buffers.depth.setReversed(!0),Ie=new h1(B),Se=new wx,Ce=new Bx(B,ce,ae,Se,he,De,Ie),Ye=new i1(x),He=new a1(x),L=new x0(B),be=new Qg(B,L),A=new l1(B,L,Ie,be),j=new d1(B,A,L,Ie),Q=new f1(B,he,Ce),V=new n1(Se),fe=new Sx(x,Ye,He,ce,he,be,V),se=new Gx(x,Se),F=new Ex,Y=new Dx(ce),re=new jg(x,Ye,He,ae,j,m,c),J=new Nx(x,j,he),$e=new Wx(B,Ie,he,ae),ue=new e1(B,ce,Ie),Le=new u1(B,ce,Ie),Ie.programs=fe.programs,x.capabilities=he,x.extensions=ce,x.properties=Se,x.renderLists=F,x.shadowMap=J,x.state=ae,x.info=Ie}q();let Re=new iu(x,B);this.xr=Re,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let I=ce.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=ce.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(I){I!==void 0&&(G=I,this.setSize(W,H,!1))},this.getSize=function(I){return I.set(W,H)},this.setSize=function(I,$,oe=!0){if(Re.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=I,H=$,t.width=Math.floor(I*G),t.height=Math.floor($*G),oe===!0&&(t.style.width=I+"px",t.style.height=$+"px"),this.setViewport(0,0,I,$)},this.getDrawingBufferSize=function(I){return I.set(W*G,H*G).floor()},this.setDrawingBufferSize=function(I,$,oe){W=I,H=$,G=oe,t.width=Math.floor(I*oe),t.height=Math.floor($*oe),this.setViewport(0,0,I,$)},this.getCurrentViewport=function(I){return I.copy(P)},this.getViewport=function(I){return I.copy(pe)},this.setViewport=function(I,$,oe,de){I.isVector4?pe.set(I.x,I.y,I.z,I.w):pe.set(I,$,oe,de),ae.viewport(P.copy(pe).multiplyScalar(G).round())},this.getScissor=function(I){return I.copy(Ae)},this.setScissor=function(I,$,oe,de){I.isVector4?Ae.set(I.x,I.y,I.z,I.w):Ae.set(I,$,oe,de),ae.scissor(O.copy(Ae).multiplyScalar(G).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(I){ae.setScissorTest(ie=I)},this.setOpaqueSort=function(I){ne=I},this.setTransparentSort=function(I){le=I},this.getClearColor=function(I){return I.copy(re.getClearColor())},this.setClearColor=function(){re.setClearColor(...arguments)},this.getClearAlpha=function(){return re.getClearAlpha()},this.setClearAlpha=function(){re.setClearAlpha(...arguments)},this.clear=function(I=!0,$=!0,oe=!0){let de=0;if(I){let te=!1;if(E!==null){let Oe=E.texture.format;te=Oe===za||Oe===Ba||Oe===Oa}if(te){let Oe=E.texture.type,Xe=Oe===Xn||Oe===ti||Oe===ir||Oe===sr||Oe===Na||Oe===Fa,je=re.getClearColor(),Ze=re.getClearAlpha(),st=je.r,rt=je.g,tt=je.b;Xe?(g[0]=st,g[1]=rt,g[2]=tt,g[3]=Ze,B.clearBufferuiv(B.COLOR,0,g)):(_[0]=st,_[1]=rt,_[2]=tt,_[3]=Ze,B.clearBufferiv(B.COLOR,0,_))}else de|=B.COLOR_BUFFER_BIT}$&&(de|=B.DEPTH_BUFFER_BIT),oe&&(de|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(de)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Fe,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",me,!1),re.dispose(),F.dispose(),Y.dispose(),Se.dispose(),Ye.dispose(),He.dispose(),j.dispose(),be.dispose(),$e.dispose(),fe.dispose(),Re.dispose(),Re.removeEventListener("sessionstart",D),Re.removeEventListener("sessionend",R),X.stop()};function Fe(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function Ge(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;let I=Ie.autoReset,$=J.enabled,oe=J.autoUpdate,de=J.needsUpdate,te=J.type;q(),Ie.autoReset=I,J.enabled=$,J.autoUpdate=oe,J.needsUpdate=de,J.type=te}function me(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Me(I){let $=I.target;$.removeEventListener("dispose",Me),qe($)}function qe(I){Qe(I),Se.remove(I)}function Qe(I){let $=Se.get(I).programs;$!==void 0&&($.forEach(function(oe){fe.releaseProgram(oe)}),I.isShaderMaterial&&fe.releaseShaderCache(I))}this.renderBufferDirect=function(I,$,oe,de,te,Oe){$===null&&($=Be);let Xe=te.isMesh&&te.matrixWorld.determinant()<0,je=et(I,$,oe,de,te);ae.setMaterial(de,Xe);let Ze=oe.index,st=1;if(de.wireframe===!0){if(Ze=A.getWireframeAttribute(oe),Ze===void 0)return;st=2}let rt=oe.drawRange,tt=oe.attributes.position,mt=rt.start*st,St=(rt.start+rt.count)*st;Oe!==null&&(mt=Math.max(mt,Oe.start*st),St=Math.min(St,(Oe.start+Oe.count)*st)),Ze!==null?(mt=Math.max(mt,0),St=Math.min(St,Ze.count)):tt!=null&&(mt=Math.max(mt,0),St=Math.min(St,tt.count));let zt=St-mt;if(zt<0||zt===1/0)return;be.setup(te,de,je,oe,Ze);let Pt,Et=ue;if(Ze!==null&&(Pt=L.get(Ze),Et=Le,Et.setIndex(Pt)),te.isMesh)de.wireframe===!0?(ae.setLineWidth(de.wireframeLinewidth*Je()),Et.setMode(B.LINES)):Et.setMode(B.TRIANGLES);else if(te.isLine){let it=de.linewidth;it===void 0&&(it=1),ae.setLineWidth(it*Je()),te.isLineSegments?Et.setMode(B.LINES):te.isLineLoop?Et.setMode(B.LINE_LOOP):Et.setMode(B.LINE_STRIP)}else te.isPoints?Et.setMode(B.POINTS):te.isSprite&&Et.setMode(B.TRIANGLES);if(te.isBatchedMesh)if(te._multiDrawInstances!==null)Bs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Et.renderMultiDrawInstances(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount,te._multiDrawInstances);else if(ce.get("WEBGL_multi_draw"))Et.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else{let it=te._multiDrawStarts,Nt=te._multiDrawCounts,_t=te._multiDrawCount,Mn=Ze?L.get(Ze).bytesPerElement:1,ys=Se.get(de).currentProgram.getUniforms();for(let bn=0;bn<_t;bn++)ys.setValue(B,"_gl_DrawID",bn),Et.render(it[bn]/Mn,Nt[bn])}else if(te.isInstancedMesh)Et.renderInstances(mt,zt,te.count);else if(oe.isInstancedBufferGeometry){let it=oe._maxInstanceCount!==void 0?oe._maxInstanceCount:1/0,Nt=Math.min(oe.instanceCount,it);Et.renderInstances(mt,zt,Nt)}else Et.render(mt,zt)};function vt(I,$,oe){I.transparent===!0&&I.side===bt&&I.forceSinglePass===!1?(I.side=$t,I.needsUpdate=!0,K(I,$,oe),I.side=Wn,I.needsUpdate=!0,K(I,$,oe),I.side=bt):K(I,$,oe)}this.compile=function(I,$,oe=null){oe===null&&(oe=I),p=Y.get(oe),p.init($),v.push(p),oe.traverseVisible(function(te){te.isLight&&te.layers.test($.layers)&&(p.pushLight(te),te.castShadow&&p.pushShadow(te))}),I!==oe&&I.traverseVisible(function(te){te.isLight&&te.layers.test($.layers)&&(p.pushLight(te),te.castShadow&&p.pushShadow(te))}),p.setupLights();let de=new Set;return I.traverse(function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;let Oe=te.material;if(Oe)if(Array.isArray(Oe))for(let Xe=0;Xe<Oe.length;Xe++){let je=Oe[Xe];vt(je,oe,te),de.add(je)}else vt(Oe,oe,te),de.add(Oe)}),p=v.pop(),de},this.compileAsync=function(I,$,oe=null){let de=this.compile(I,$,oe);return new Promise(te=>{function Oe(){if(de.forEach(function(Xe){Se.get(Xe).currentProgram.isReady()&&de.delete(Xe)}),de.size===0){te(I);return}setTimeout(Oe,10)}ce.get("KHR_parallel_shader_compile")!==null?Oe():setTimeout(Oe,10)})};let xt=null;function Pe(I){xt&&xt(I)}function D(){X.stop()}function R(){X.start()}let X=new jf;X.setAnimationLoop(Pe),typeof self<"u"&&X.setContext(self),this.setAnimationLoop=function(I){xt=I,Re.setAnimationLoop(I),I===null?X.stop():X.start()},Re.addEventListener("sessionstart",D),Re.addEventListener("sessionend",R),this.render=function(I,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),Re.enabled===!0&&Re.isPresenting===!0&&(Re.cameraAutoUpdate===!0&&Re.updateCamera($),$=Re.getCamera()),I.isScene===!0&&I.onBeforeRender(x,I,$,E),p=Y.get(I,v.length),p.init($),v.push(p),Z.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),Ke.setFromProjectionMatrix(Z,Gn,$.reversedDepth),k=this.localClippingEnabled,Ee=V.init(this.clippingPlanes,k),h=F.get(I,M.length),h.init(),M.push(h),Re.enabled===!0&&Re.isPresenting===!0){let Oe=x.xr.getDepthSensingMesh();Oe!==null&&ee(Oe,$,-1/0,x.sortObjects)}ee(I,$,0,x.sortObjects),h.finish(),x.sortObjects===!0&&h.sort(ne,le),ze=Re.enabled===!1||Re.isPresenting===!1||Re.hasDepthSensing()===!1,ze&&re.addToRenderList(h,I),this.info.render.frame++,Ee===!0&&V.beginShadows();let oe=p.state.shadowsArray;J.render(oe,I,$),Ee===!0&&V.endShadows(),this.info.autoReset===!0&&this.info.reset();let de=h.opaque,te=h.transmissive;if(p.setupLights(),$.isArrayCamera){let Oe=$.cameras;if(te.length>0)for(let Xe=0,je=Oe.length;Xe<je;Xe++){let Ze=Oe[Xe];ge(de,te,I,Ze)}ze&&re.render(I);for(let Xe=0,je=Oe.length;Xe<je;Xe++){let Ze=Oe[Xe];xe(h,I,Ze,Ze.viewport)}}else te.length>0&&ge(de,te,I,$),ze&&re.render(I),xe(h,I,$);E!==null&&T===0&&(Ce.updateMultisampleRenderTarget(E),Ce.updateRenderTargetMipmap(E)),I.isScene===!0&&I.onAfterRender(x,I,$),be.resetDefaultState(),S=-1,w=null,v.pop(),v.length>0?(p=v[v.length-1],Ee===!0&&V.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?h=M[M.length-1]:h=null};function ee(I,$,oe,de){if(I.visible===!1)return;if(I.layers.test($.layers)){if(I.isGroup)oe=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update($);else if(I.isLight)p.pushLight(I),I.castShadow&&p.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||Ke.intersectsSprite(I)){de&&ye.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Z);let Xe=j.update(I),je=I.material;je.visible&&h.push(I,Xe,je,oe,ye.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||Ke.intersectsObject(I))){let Xe=j.update(I),je=I.material;if(de&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),ye.copy(I.boundingSphere.center)):(Xe.boundingSphere===null&&Xe.computeBoundingSphere(),ye.copy(Xe.boundingSphere.center)),ye.applyMatrix4(I.matrixWorld).applyMatrix4(Z)),Array.isArray(je)){let Ze=Xe.groups;for(let st=0,rt=Ze.length;st<rt;st++){let tt=Ze[st],mt=je[tt.materialIndex];mt&&mt.visible&&h.push(I,Xe,mt,oe,ye.z,tt)}}else je.visible&&h.push(I,Xe,je,oe,ye.z,null)}}let Oe=I.children;for(let Xe=0,je=Oe.length;Xe<je;Xe++)ee(Oe[Xe],$,oe,de)}function xe(I,$,oe,de){let te=I.opaque,Oe=I.transmissive,Xe=I.transparent;p.setupLightsView(oe),Ee===!0&&V.setGlobalState(x.clippingPlanes,oe),de&&ae.viewport(P.copy(de)),te.length>0&&Ue(te,$,oe),Oe.length>0&&Ue(Oe,$,oe),Xe.length>0&&Ue(Xe,$,oe),ae.buffers.depth.setTest(!0),ae.buffers.depth.setMask(!0),ae.buffers.color.setMask(!0),ae.setPolygonOffset(!1)}function ge(I,$,oe,de){if((oe.isScene===!0?oe.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[de.id]===void 0&&(p.state.transmissionRenderTarget[de.id]=new tn(1,1,{generateMipmaps:!0,type:ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float")?En:Xn,minFilter:pn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:gt.workingColorSpace}));let Oe=p.state.transmissionRenderTarget[de.id],Xe=de.viewport||P;Oe.setSize(Xe.z*x.transmissionResolutionScale,Xe.w*x.transmissionResolutionScale);let je=x.getRenderTarget(),Ze=x.getActiveCubeFace(),st=x.getActiveMipmapLevel();x.setRenderTarget(Oe),x.getClearColor(U),N=x.getClearAlpha(),N<1&&x.setClearColor(16777215,.5),x.clear(),ze&&re.render(oe);let rt=x.toneMapping;x.toneMapping=wi;let tt=de.viewport;if(de.viewport!==void 0&&(de.viewport=void 0),p.setupLightsView(de),Ee===!0&&V.setGlobalState(x.clippingPlanes,de),Ue(I,oe,de),Ce.updateMultisampleRenderTarget(Oe),Ce.updateRenderTargetMipmap(Oe),ce.has("WEBGL_multisampled_render_to_texture")===!1){let mt=!1;for(let St=0,zt=$.length;St<zt;St++){let Pt=$[St],Et=Pt.object,it=Pt.geometry,Nt=Pt.material,_t=Pt.group;if(Nt.side===bt&&Et.layers.test(de.layers)){let Mn=Nt.side;Nt.side=$t,Nt.needsUpdate=!0,_e(Et,oe,de,it,Nt,_t),Nt.side=Mn,Nt.needsUpdate=!0,mt=!0}}mt===!0&&(Ce.updateMultisampleRenderTarget(Oe),Ce.updateRenderTargetMipmap(Oe))}x.setRenderTarget(je,Ze,st),x.setClearColor(U,N),tt!==void 0&&(de.viewport=tt),x.toneMapping=rt}function Ue(I,$,oe){let de=$.isScene===!0?$.overrideMaterial:null;for(let te=0,Oe=I.length;te<Oe;te++){let Xe=I[te],je=Xe.object,Ze=Xe.geometry,st=Xe.group,rt=Xe.material;rt.allowOverride===!0&&de!==null&&(rt=de),je.layers.test(oe.layers)&&_e(je,$,oe,Ze,rt,st)}}function _e(I,$,oe,de,te,Oe){I.onBeforeRender(x,$,oe,de,te,Oe),I.modelViewMatrix.multiplyMatrices(oe.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),te.onBeforeRender(x,$,oe,de,I,Oe),te.transparent===!0&&te.side===bt&&te.forceSinglePass===!1?(te.side=$t,te.needsUpdate=!0,x.renderBufferDirect(oe,$,de,te,I,Oe),te.side=Wn,te.needsUpdate=!0,x.renderBufferDirect(oe,$,de,te,I,Oe),te.side=bt):x.renderBufferDirect(oe,$,de,te,I,Oe),I.onAfterRender(x,$,oe,de,te,Oe)}function K(I,$,oe){$.isScene!==!0&&($=Be);let de=Se.get(I),te=p.state.lights,Oe=p.state.shadowsArray,Xe=te.state.version,je=fe.getParameters(I,te.state,Oe,$,oe),Ze=fe.getProgramCacheKey(je),st=de.programs;de.environment=I.isMeshStandardMaterial?$.environment:null,de.fog=$.fog,de.envMap=(I.isMeshStandardMaterial?He:Ye).get(I.envMap||de.environment),de.envMapRotation=de.environment!==null&&I.envMap===null?$.environmentRotation:I.envMapRotation,st===void 0&&(I.addEventListener("dispose",Me),st=new Map,de.programs=st);let rt=st.get(Ze);if(rt!==void 0){if(de.currentProgram===rt&&de.lightsStateVersion===Xe)return Ve(I,je),rt}else je.uniforms=fe.getUniforms(I),I.onBeforeCompile(je,x),rt=fe.acquireProgram(je,Ze),st.set(Ze,rt),de.uniforms=je.uniforms;let tt=de.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(tt.clippingPlanes=V.uniform),Ve(I,je),de.needsLights=jt(I),de.lightsStateVersion=Xe,de.needsLights&&(tt.ambientLightColor.value=te.state.ambient,tt.lightProbe.value=te.state.probe,tt.directionalLights.value=te.state.directional,tt.directionalLightShadows.value=te.state.directionalShadow,tt.spotLights.value=te.state.spot,tt.spotLightShadows.value=te.state.spotShadow,tt.rectAreaLights.value=te.state.rectArea,tt.ltc_1.value=te.state.rectAreaLTC1,tt.ltc_2.value=te.state.rectAreaLTC2,tt.pointLights.value=te.state.point,tt.pointLightShadows.value=te.state.pointShadow,tt.hemisphereLights.value=te.state.hemi,tt.directionalShadowMap.value=te.state.directionalShadowMap,tt.directionalShadowMatrix.value=te.state.directionalShadowMatrix,tt.spotShadowMap.value=te.state.spotShadowMap,tt.spotLightMatrix.value=te.state.spotLightMatrix,tt.spotLightMap.value=te.state.spotLightMap,tt.pointShadowMap.value=te.state.pointShadowMap,tt.pointShadowMatrix.value=te.state.pointShadowMatrix),de.currentProgram=rt,de.uniformsList=null,rt}function we(I){if(I.uniformsList===null){let $=I.currentProgram.getUniforms();I.uniformsList=ur.seqWithValue($.seq,I.uniforms)}return I.uniformsList}function Ve(I,$){let oe=Se.get(I);oe.outputColorSpace=$.outputColorSpace,oe.batching=$.batching,oe.batchingColor=$.batchingColor,oe.instancing=$.instancing,oe.instancingColor=$.instancingColor,oe.instancingMorph=$.instancingMorph,oe.skinning=$.skinning,oe.morphTargets=$.morphTargets,oe.morphNormals=$.morphNormals,oe.morphColors=$.morphColors,oe.morphTargetsCount=$.morphTargetsCount,oe.numClippingPlanes=$.numClippingPlanes,oe.numIntersection=$.numClipIntersection,oe.vertexAlphas=$.vertexAlphas,oe.vertexTangents=$.vertexTangents,oe.toneMapping=$.toneMapping}function et(I,$,oe,de,te){$.isScene!==!0&&($=Be),Ce.resetTextureUnits();let Oe=$.fog,Xe=de.isMeshStandardMaterial?$.environment:null,je=E===null?x.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:qt,Ze=(de.isMeshStandardMaterial?He:Ye).get(de.envMap||Xe),st=de.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,rt=!!oe.attributes.tangent&&(!!de.normalMap||de.anisotropy>0),tt=!!oe.morphAttributes.position,mt=!!oe.morphAttributes.normal,St=!!oe.morphAttributes.color,zt=wi;de.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(zt=x.toneMapping);let Pt=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,Et=Pt!==void 0?Pt.length:0,it=Se.get(de),Nt=p.state.lights;if(Ee===!0&&(k===!0||I!==w)){let ln=I===w&&de.id===S;V.setState(de,I,ln)}let _t=!1;de.version===it.__version?(it.needsLights&&it.lightsStateVersion!==Nt.state.version||it.outputColorSpace!==je||te.isBatchedMesh&&it.batching===!1||!te.isBatchedMesh&&it.batching===!0||te.isBatchedMesh&&it.batchingColor===!0&&te.colorTexture===null||te.isBatchedMesh&&it.batchingColor===!1&&te.colorTexture!==null||te.isInstancedMesh&&it.instancing===!1||!te.isInstancedMesh&&it.instancing===!0||te.isSkinnedMesh&&it.skinning===!1||!te.isSkinnedMesh&&it.skinning===!0||te.isInstancedMesh&&it.instancingColor===!0&&te.instanceColor===null||te.isInstancedMesh&&it.instancingColor===!1&&te.instanceColor!==null||te.isInstancedMesh&&it.instancingMorph===!0&&te.morphTexture===null||te.isInstancedMesh&&it.instancingMorph===!1&&te.morphTexture!==null||it.envMap!==Ze||de.fog===!0&&it.fog!==Oe||it.numClippingPlanes!==void 0&&(it.numClippingPlanes!==V.numPlanes||it.numIntersection!==V.numIntersection)||it.vertexAlphas!==st||it.vertexTangents!==rt||it.morphTargets!==tt||it.morphNormals!==mt||it.morphColors!==St||it.toneMapping!==zt||it.morphTargetsCount!==Et)&&(_t=!0):(_t=!0,it.__version=de.version);let Mn=it.currentProgram;_t===!0&&(Mn=K(de,$,te));let ys=!1,bn=!1,_r=!1,Ft=Mn.getUniforms(),Cn=it.uniforms;if(ae.useProgram(Mn.program)&&(ys=!0,bn=!0,_r=!0),de.id!==S&&(S=de.id,bn=!0),ys||w!==I){ae.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Ft.setValue(B,"projectionMatrix",I.projectionMatrix),Ft.setValue(B,"viewMatrix",I.matrixWorldInverse);let mn=Ft.map.cameraPosition;mn!==void 0&&mn.setValue(B,Te.setFromMatrixPosition(I.matrixWorld)),he.logarithmicDepthBuffer&&Ft.setValue(B,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(de.isMeshPhongMaterial||de.isMeshToonMaterial||de.isMeshLambertMaterial||de.isMeshBasicMaterial||de.isMeshStandardMaterial||de.isShaderMaterial)&&Ft.setValue(B,"isOrthographic",I.isOrthographicCamera===!0),w!==I&&(w=I,bn=!0,_r=!0)}if(te.isSkinnedMesh){Ft.setOptional(B,te,"bindMatrix"),Ft.setOptional(B,te,"bindMatrixInverse");let ln=te.skeleton;ln&&(ln.boneTexture===null&&ln.computeBoneTexture(),Ft.setValue(B,"boneTexture",ln.boneTexture,Ce))}te.isBatchedMesh&&(Ft.setOptional(B,te,"batchingTexture"),Ft.setValue(B,"batchingTexture",te._matricesTexture,Ce),Ft.setOptional(B,te,"batchingIdTexture"),Ft.setValue(B,"batchingIdTexture",te._indirectTexture,Ce),Ft.setOptional(B,te,"batchingColorTexture"),te._colorsTexture!==null&&Ft.setValue(B,"batchingColorTexture",te._colorsTexture,Ce));let In=oe.morphAttributes;if((In.position!==void 0||In.normal!==void 0||In.color!==void 0)&&Q.update(te,oe,Mn),(bn||it.receiveShadow!==te.receiveShadow)&&(it.receiveShadow=te.receiveShadow,Ft.setValue(B,"receiveShadow",te.receiveShadow)),de.isMeshGouraudMaterial&&de.envMap!==null&&(Cn.envMap.value=Ze,Cn.flipEnvMap.value=Ze.isCubeTexture&&Ze.isRenderTargetTexture===!1?-1:1),de.isMeshStandardMaterial&&de.envMap===null&&$.environment!==null&&(Cn.envMapIntensity.value=$.environmentIntensity),bn&&(Ft.setValue(B,"toneMappingExposure",x.toneMappingExposure),it.needsLights&&Tt(Cn,_r),Oe&&de.fog===!0&&se.refreshFogUniforms(Cn,Oe),se.refreshMaterialUniforms(Cn,de,G,H,p.state.transmissionRenderTarget[I.id]),ur.upload(B,we(it),Cn,Ce)),de.isShaderMaterial&&de.uniformsNeedUpdate===!0&&(ur.upload(B,we(it),Cn,Ce),de.uniformsNeedUpdate=!1),de.isSpriteMaterial&&Ft.setValue(B,"center",te.center),Ft.setValue(B,"modelViewMatrix",te.modelViewMatrix),Ft.setValue(B,"normalMatrix",te.normalMatrix),Ft.setValue(B,"modelMatrix",te.matrixWorld),de.isShaderMaterial||de.isRawShaderMaterial){let ln=de.uniformsGroups;for(let mn=0,Ic=ln.length;mn<Ic;mn++){let Gi=ln[mn];$e.update(Gi,Mn),$e.bind(Gi,Mn)}}return Mn}function Tt(I,$){I.ambientLightColor.needsUpdate=$,I.lightProbe.needsUpdate=$,I.directionalLights.needsUpdate=$,I.directionalLightShadows.needsUpdate=$,I.pointLights.needsUpdate=$,I.pointLightShadows.needsUpdate=$,I.spotLights.needsUpdate=$,I.spotLightShadows.needsUpdate=$,I.rectAreaLights.needsUpdate=$,I.hemisphereLights.needsUpdate=$}function jt(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(I,$,oe){let de=Se.get(I);de.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,de.__autoAllocateDepthBuffer===!1&&(de.__useRenderToTexture=!1),Se.get(I.texture).__webglTexture=$,Se.get(I.depthTexture).__webglTexture=de.__autoAllocateDepthBuffer?void 0:oe,de.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,$){let oe=Se.get(I);oe.__webglFramebuffer=$,oe.__useDefaultFramebuffer=$===void 0};let Qt=B.createFramebuffer();this.setRenderTarget=function(I,$=0,oe=0){E=I,b=$,T=oe;let de=!0,te=null,Oe=!1,Xe=!1;if(I){let Ze=Se.get(I);if(Ze.__useDefaultFramebuffer!==void 0)ae.bindFramebuffer(B.FRAMEBUFFER,null),de=!1;else if(Ze.__webglFramebuffer===void 0)Ce.setupRenderTarget(I);else if(Ze.__hasExternalTextures)Ce.rebindTextures(I,Se.get(I.texture).__webglTexture,Se.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let tt=I.depthTexture;if(Ze.__boundDepthTexture!==tt){if(tt!==null&&Se.has(tt)&&(I.width!==tt.image.width||I.height!==tt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ce.setupDepthRenderbuffer(I)}}let st=I.texture;(st.isData3DTexture||st.isDataArrayTexture||st.isCompressedArrayTexture)&&(Xe=!0);let rt=Se.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(rt[$])?te=rt[$][oe]:te=rt[$],Oe=!0):I.samples>0&&Ce.useMultisampledRTT(I)===!1?te=Se.get(I).__webglMultisampledFramebuffer:Array.isArray(rt)?te=rt[oe]:te=rt,P.copy(I.viewport),O.copy(I.scissor),C=I.scissorTest}else P.copy(pe).multiplyScalar(G).floor(),O.copy(Ae).multiplyScalar(G).floor(),C=ie;if(oe!==0&&(te=Qt),ae.bindFramebuffer(B.FRAMEBUFFER,te)&&de&&ae.drawBuffers(I,te),ae.viewport(P),ae.scissor(O),ae.setScissorTest(C),Oe){let Ze=Se.get(I.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ze.__webglTexture,oe)}else if(Xe){let Ze=$;for(let st=0;st<I.textures.length;st++){let rt=Se.get(I.textures[st]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+st,rt.__webglTexture,oe,Ze)}}else if(I!==null&&oe!==0){let Ze=Se.get(I.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ze.__webglTexture,oe)}S=-1},this.readRenderTargetPixels=function(I,$,oe,de,te,Oe,Xe,je=0){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ze=Se.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Xe!==void 0&&(Ze=Ze[Xe]),Ze){ae.bindFramebuffer(B.FRAMEBUFFER,Ze);try{let st=I.textures[je],rt=st.format,tt=st.type;if(!he.textureFormatReadable(rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!he.textureTypeReadable(tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=I.width-de&&oe>=0&&oe<=I.height-te&&(I.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+je),B.readPixels($,oe,de,te,De.convert(rt),De.convert(tt),Oe))}finally{let st=E!==null?Se.get(E).__webglFramebuffer:null;ae.bindFramebuffer(B.FRAMEBUFFER,st)}}},this.readRenderTargetPixelsAsync=async function(I,$,oe,de,te,Oe,Xe,je=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ze=Se.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Xe!==void 0&&(Ze=Ze[Xe]),Ze)if($>=0&&$<=I.width-de&&oe>=0&&oe<=I.height-te){ae.bindFramebuffer(B.FRAMEBUFFER,Ze);let st=I.textures[je],rt=st.format,tt=st.type;if(!he.textureFormatReadable(rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!he.textureTypeReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let mt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,mt),B.bufferData(B.PIXEL_PACK_BUFFER,Oe.byteLength,B.STREAM_READ),I.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+je),B.readPixels($,oe,de,te,De.convert(rt),De.convert(tt),0);let St=E!==null?Se.get(E).__webglFramebuffer:null;ae.bindFramebuffer(B.FRAMEBUFFER,St);let zt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Mf(B,zt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,mt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Oe),B.deleteBuffer(mt),B.deleteSync(zt),Oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,$=null,oe=0){let de=Math.pow(2,-oe),te=Math.floor(I.image.width*de),Oe=Math.floor(I.image.height*de),Xe=$!==null?$.x:0,je=$!==null?$.y:0;Ce.setTexture2D(I,0),B.copyTexSubImage2D(B.TEXTURE_2D,oe,0,0,Xe,je,te,Oe),ae.unbindTexture()};let vn=B.createFramebuffer(),yn=B.createFramebuffer();this.copyTextureToTexture=function(I,$,oe=null,de=null,te=0,Oe=null){Oe===null&&(te!==0?(Bs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Oe=te,te=0):Oe=0);let Xe,je,Ze,st,rt,tt,mt,St,zt,Pt=I.isCompressedTexture?I.mipmaps[Oe]:I.image;if(oe!==null)Xe=oe.max.x-oe.min.x,je=oe.max.y-oe.min.y,Ze=oe.isBox3?oe.max.z-oe.min.z:1,st=oe.min.x,rt=oe.min.y,tt=oe.isBox3?oe.min.z:0;else{let In=Math.pow(2,-te);Xe=Math.floor(Pt.width*In),je=Math.floor(Pt.height*In),I.isDataArrayTexture?Ze=Pt.depth:I.isData3DTexture?Ze=Math.floor(Pt.depth*In):Ze=1,st=0,rt=0,tt=0}de!==null?(mt=de.x,St=de.y,zt=de.z):(mt=0,St=0,zt=0);let Et=De.convert($.format),it=De.convert($.type),Nt;$.isData3DTexture?(Ce.setTexture3D($,0),Nt=B.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(Ce.setTexture2DArray($,0),Nt=B.TEXTURE_2D_ARRAY):(Ce.setTexture2D($,0),Nt=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,$.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,$.unpackAlignment);let _t=B.getParameter(B.UNPACK_ROW_LENGTH),Mn=B.getParameter(B.UNPACK_IMAGE_HEIGHT),ys=B.getParameter(B.UNPACK_SKIP_PIXELS),bn=B.getParameter(B.UNPACK_SKIP_ROWS),_r=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,Pt.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Pt.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,st),B.pixelStorei(B.UNPACK_SKIP_ROWS,rt),B.pixelStorei(B.UNPACK_SKIP_IMAGES,tt);let Ft=I.isDataArrayTexture||I.isData3DTexture,Cn=$.isDataArrayTexture||$.isData3DTexture;if(I.isDepthTexture){let In=Se.get(I),ln=Se.get($),mn=Se.get(In.__renderTarget),Ic=Se.get(ln.__renderTarget);ae.bindFramebuffer(B.READ_FRAMEBUFFER,mn.__webglFramebuffer),ae.bindFramebuffer(B.DRAW_FRAMEBUFFER,Ic.__webglFramebuffer);for(let Gi=0;Gi<Ze;Gi++)Ft&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Se.get(I).__webglTexture,te,tt+Gi),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Se.get($).__webglTexture,Oe,zt+Gi)),B.blitFramebuffer(st,rt,Xe,je,mt,St,Xe,je,B.DEPTH_BUFFER_BIT,B.NEAREST);ae.bindFramebuffer(B.READ_FRAMEBUFFER,null),ae.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(te!==0||I.isRenderTargetTexture||Se.has(I)){let In=Se.get(I),ln=Se.get($);ae.bindFramebuffer(B.READ_FRAMEBUFFER,vn),ae.bindFramebuffer(B.DRAW_FRAMEBUFFER,yn);for(let mn=0;mn<Ze;mn++)Ft?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,In.__webglTexture,te,tt+mn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,In.__webglTexture,te),Cn?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ln.__webglTexture,Oe,zt+mn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ln.__webglTexture,Oe),te!==0?B.blitFramebuffer(st,rt,Xe,je,mt,St,Xe,je,B.COLOR_BUFFER_BIT,B.NEAREST):Cn?B.copyTexSubImage3D(Nt,Oe,mt,St,zt+mn,st,rt,Xe,je):B.copyTexSubImage2D(Nt,Oe,mt,St,st,rt,Xe,je);ae.bindFramebuffer(B.READ_FRAMEBUFFER,null),ae.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Cn?I.isDataTexture||I.isData3DTexture?B.texSubImage3D(Nt,Oe,mt,St,zt,Xe,je,Ze,Et,it,Pt.data):$.isCompressedArrayTexture?B.compressedTexSubImage3D(Nt,Oe,mt,St,zt,Xe,je,Ze,Et,Pt.data):B.texSubImage3D(Nt,Oe,mt,St,zt,Xe,je,Ze,Et,it,Pt):I.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Oe,mt,St,Xe,je,Et,it,Pt.data):I.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Oe,mt,St,Pt.width,Pt.height,Et,Pt.data):B.texSubImage2D(B.TEXTURE_2D,Oe,mt,St,Xe,je,Et,it,Pt);B.pixelStorei(B.UNPACK_ROW_LENGTH,_t),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Mn),B.pixelStorei(B.UNPACK_SKIP_PIXELS,ys),B.pixelStorei(B.UNPACK_SKIP_ROWS,bn),B.pixelStorei(B.UNPACK_SKIP_IMAGES,_r),Oe===0&&$.generateMipmaps&&B.generateMipmap(Nt),ae.unbindTexture()},this.initRenderTarget=function(I){Se.get(I).__webglFramebuffer===void 0&&Ce.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?Ce.setTextureCube(I,0):I.isData3DTexture?Ce.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?Ce.setTexture2DArray(I,0):Ce.setTexture2D(I,0),ae.unbindTexture()},this.resetState=function(){b=0,T=0,E=null,ae.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}};var Xx=`varying vec2 st;
void main(){ st=uv; gl_Position=vec4(position.xy,0.,1.); }`,id=`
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
`,qx=id+`
uniform sampler2D lit;
void main(){
  vec3 p=cameraPoint(st);
  if(-p.z>16. || p.z>-.09) {gl_FragColor=vec4(0.,0.,0.,1.); return;}
  // Recover local normal from the less discontinuous side on each axis.
  vec2 du=vec2(pixel.x,0.),dv=vec2(0.,pixel.y);
  vec3 l=p-cameraPoint(st-du),r=cameraPoint(st+du)-p;
  vec3 b=p-cameraPoint(st-dv),t=cameraPoint(st+dv)-p;
  vec3 n=normalize(cross(abs(l.z)<abs(r.z)?l:r,abs(b.z)<abs(t.z)?b:t));
  vec2 radius=min(vec2(.245),vec2(.27)/(-p.z*view.zw));
  float phase=6.28318*fract(dot(floor(gl_FragCoord.xy),vec2(.127,.427)));
  vec2 axis=vec2(cos(phase),sin(phase));
  float sum=0.;
  vec3 irradiance=vec3(0.);
  for(int i=0;i<16;i++){
    float u=(float(i)+.6)/16.;
    vec2 at=st+axis*radius*(u*.82+.18)*u;
    vec3 delta=cameraPoint(at)-p;
    float d2=dot(delta,delta);
    float cosine=max(dot(delta,n)-.003,0.)*inversesqrt(d2+.00001);
    // A near, visible surface both blocks light and returns a fraction
    // of its own radiance. The range cutoff avoids sampling distant sky.
    float hit=max(cosine-.067,0.)*max(1.-d2*2.65,0.);
    sum+=hit;
    vec3 bounce=texture2D(lit,at).rgb;
    irradiance+=hit*min(bounce,vec3(2.4));
    axis=mat2(-.73739,.67549,-.67549,-.73739)*axis;
  }
  float ao=exp2(-sum*.418);
  gl_FragColor=vec4(sqrt(irradiance*.066),ao);
}`,Sc=id+`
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
// One-frame edge reconstruction keeps the glass rails, thin curtain tracks
// and cabinet gaps stable during a turn. No history buffer or motion trails.
float edgeLuma(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}
vec3 edgeResolve(vec2 p){
  vec3 center=texture2D(lit,p).rgb;
  float l=edgeLuma(center);
  vec2 u=vec2(pixel.x,0.), v=vec2(0.,pixel.y);
  float n=edgeLuma(texture2D(lit,p+v).rgb), s=edgeLuma(texture2D(lit,p-v).rgb);
  float e=edgeLuma(texture2D(lit,p+u).rgb), w=edgeLuma(texture2D(lit,p-u).rgb);
  float high=max(l,max(max(n,s),max(e,w)));
  float low=min(l,min(min(n,s),min(e,w)));
  float contrast=high-low;
  if(contrast<max(.035,high*.31))return center;
  vec2 tangent=vec2(s-n,e-w);
  tangent/=max(.001,max(abs(tangent.x),abs(tangent.y)));
  vec2 d=pixel*tangent;
  vec3 along=(texture2D(lit,p+.66*d).rgb+texture2D(lit,p-.66*d).rgb)*.5;
  float line=clamp(abs(n+s+e+w-4.*l)/(2.*contrast),0.,1.);
  vec3 sub=texture2D(lit,p+.29*pixel).rgb+texture2D(lit,p-.29*pixel).rgb;
  return mix(mix(center,along,.46),.5*sub,line*.72);
}
void main(){
  vec3 color=edgeResolve(st);
  if(quality>.5){
    float center=distanceAt(st);
    vec4 total=vec4(.0);
    float weight=.0;
    // Avoid leaking contact shadows onto the sky through a window frame.
    if(center<16.){
      for (int i=-1;i<=1;i++) for (int j=-1;j<=1;j++){
        vec2 v=st+vec2(float(i),float(j))*tap;
        float d=abs(distanceAt(v)-center);
        float w=1./(1.+d*87.+.42*float(i*i+j*j));
        total+=texture2D(visibility,v)*w;
        weight+=w;
      }
      total/=max(weight,.0001);
      vec3 bounced=total.rgb*total.rgb;
      color*=mix(vec3(.16,.17,.185),vec3(1.),total.a);
      color+=bounced*(.016+.65*min(color,vec3(.59)));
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
}`,Yx=`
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
}`,Zx=`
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
}`;function sd(s){let e=s.getContext(),t=!!e.getExtension("EXT_color_buffer_float"),n=new Mi(-1,1,1,-1,0,1),i=new Vt(2,2),r={depthMap:{value:null},lit:{value:null},visibility:{value:null},radiance:{value:null},pixel:{value:new Ne},tap:{value:new Ne},view:{value:new at},lensShift:{value:0},quality:{value:1},glow:{value:0},delta:{value:new Ne}};function o(P,O={}){return new Lt({uniforms:r,vertexShader:Xx,fragmentShader:P,defines:O,depthTest:!1,depthWrite:!1})}let a=o(qx),c=o(Sc),l=o(Sc,{PACK_HDR:1}),u=o(Sc,{STREAM_HDR:0}),f=o(Sc,{STREAM_HDR:8}),d=o(Yx),m=o(Zx),g=new dt(i,a);g.frustumCulled=!1;let _,h,p,M,v,x;function y(P,O){s.setRenderTarget(P),g.material=O,s.render(g,n)}function b(){for(let P of[_,h,p,M])P?.dispose()}function T(P,O){b(),v=P,x=O,_=new tn(P,O,{...t?{type:En,colorSpace:qt}:{colorSpace:Rt},depthTexture:new is(P,O,ti)});let C=Math.min(1,Math.sqrt(96e4/(P*O))),U=Math.max(1,Math.round(P*C)),N=Math.max(1,Math.round(O*C));if(h=new tn(U,N,{depthBuffer:!1,format:nn}),t){let W=Math.min(.25,Math.sqrt(35e4/(P*O)));p=new tn(Math.max(1,Math.round(P*W)),Math.max(1,Math.round(O*W)),{depthBuffer:!1,type:En}),M=p.clone()}r.depthMap.value=_.depthTexture,r.lit.value=_.texture,r.visibility.value=h.texture,r.pixel.value.set(1/P,1/O),r.tap.value.set(1/U,1/N)}function E(P,O,C,U,N=!1,W){(v!==C||x!==U)&&T(C,U);let{near:H,far:G,projectionMatrix:ne}=O;if(r.lensShift.value=ne.elements[9],r.view.value.set(H*G/(G-H),G/(G-H),1/ne.elements[0],1/ne.elements[5]),s.setRenderTarget(_),s.render(P,O),r.quality.value=N?0:1,N||y(h,a),r.glow.value=0,t){y(p,d);let pe=Math.max(1,Math.max(p.width,p.height)*.004);r.radiance.value=p.texture,r.delta.value.set(pe/p.width,0),y(M,m),r.radiance.value=M.texture,r.delta.value.set(0,pe/p.height),y(p,m),r.radiance.value=p.texture,r.glow.value=.046}let le=!1;if(t&&W?.streaming){let pe=e.isEnabled(e.DITHER);pe&&e.disable(e.DITHER);try{le=W.stream(s.domElement,Ae=>y(null,Ae?f:u))}finally{pe&&e.enable(e.DITHER)}}return y(null,c),le}async function S(){if(!t||!_)throw Error("A floating-point framebuffer is required");let P=v,O=x,C=new tn(P,O,{count:2,depthBuffer:!1});try{y(C,l),s.setRenderTarget(null);let U=Math.min(384,O),N=new Uint8Array(P*U*4),W=new Uint8Array(N.length),H=new Uint16Array(P*O*4);for(let G=0;G<O;G+=U){let ne=Math.min(O-G,U),le=P*ne*4,pe=(Ae,ie)=>s.readRenderTargetPixelsAsync(C,0,G,P,ne,ie.subarray(0,le),0,Ae);await Promise.all([pe(0,N),pe(1,W)]);for(let Ae=0,ie=P*G*4;Ae<le;Ae+=4,ie+=4)H[ie]=N[Ae]|N[Ae+1]<<8,H[ie+1]=N[Ae+2]|N[Ae+3]<<8,H[ie+2]=W[Ae]|W[Ae+1]<<8,H[ie+3]=W[Ae+2]|W[Ae+3]<<8}if(H[3]!==15360)throw Error("The HDR frame was incomplete");return{pixels:H,width:P,height:O}}finally{C.dispose()}}function w(){b();for(let P of[a,c,l,u,f,d,m,i])P.dispose()}return{draw:E,dispose:w,pixels:S,floating:t}}var Kx=`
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
`;function rd(s,e=()=>{}){let t=matchMedia("(dynamic-range: high)"),n="rgba16float",i=0,r=!1,o,a,c,l,u,f,d=!1;function m(){if(r)return;a&&a.style.visibility!=="hidden"&&(a.style.visibility="hidden");let x=l?"ready":"sdr";s.dataset.hdr!==x&&(s.dataset.hdr=x)}function g(){i++,d=!1,l=f=void 0,m(),u?.destroy(),c?.unconfigure(),a?.remove(),o?.destroy(),u=c=a=o=void 0}async function _(){if(r||(g(),!t.matches||!navigator.gpu))return;let x=i;try{let y=await navigator.gpu.requestAdapter();if(!y||x!==i)return;let b=await y.requestDevice();if(x!==i){b.destroy();return}o=b;let T=()=>{x===i&&g()};if(b.lost.then(T),b.addEventListener("uncapturederror",T),a=document.createElement("canvas"),a.setAttribute("aria-hidden","true"),a.style.cssText="position:absolute;inset:0;width:100%;height:100%;visibility:hidden;pointer-events:none",c=a.getContext("webgpu"),!c?.getConfiguration)return T();let E={device:o,format:n,toneMapping:{mode:"extended"},alphaMode:"opaque"};try{c.configure({...E,colorSpace:"srgb-linear"})}catch{c.configure({...E,colorSpace:"srgb"})}let S=c.getConfiguration();if(S?.toneMapping?.mode!=="extended"||S.format!==n)return T();let w=b.createShaderModule({code:Kx}),P=await b.createRenderPipelineAsync({layout:"auto",vertex:{module:w,entryPoint:"vertex"},fragment:{module:w,entryPoint:"fragment",targets:[{format:n}],constants:{linearOutput:S.colorSpace==="srgb-linear"?1:0}}});if(x!==i)return;let O=s.querySelector("canvas.viewport");if(!O)return T();O.after(a),l=P,d=typeof b.queue.copyExternalImageToTexture=="function",s.dataset.hdr="ready",e()}catch{x===i&&g()}}function h(x,y,b){if(!Number.isInteger(x)||!Number.isInteger(y)||Math.min(x,y)<1||Math.max(x,y)>o.limits.maxTextureDimension2D)throw Error("Invalid HDR frame size");u&&a.width===x&&a.height===y&&u.depthOrArrayLayers===b||(u?.destroy(),a.width=x,a.height=y,u=o.createTexture({size:[x,y,b],format:b===2?"rgba8unorm":n,usage:GPUTextureUsage.COPY_DST|GPUTextureUsage.TEXTURE_BINDING|(b===2?GPUTextureUsage.RENDER_ATTACHMENT:0)}),f=o.createBindGroup({layout:l.getBindGroupLayout(0),entries:[{binding:0,resource:u.createView({dimension:"2d-array"})}]}))}function p(){let x=o.createCommandEncoder(),y=x.beginRenderPass({colorAttachments:[{view:c.getCurrentTexture().createView(),loadOp:"clear",storeOp:"store",clearValue:[0,0,0,1]}]});return y.setPipeline(l),y.setBindGroup(0,f),y.draw(3),y.end(),o.queue.submit([x.finish()]),a.style.visibility!=="visible"&&(a.style.visibility="visible"),s.dataset.hdr!=="on"&&(s.dataset.hdr="on"),!0}function M(x,y){if(!l||r||!d)return!1;try{let{width:b,height:T}=x;h(b,T,2);for(let E=0;E<2;E++)y(E),o.queue.copyExternalImageToTexture({source:x},{texture:u,origin:[0,0,E],colorSpace:"srgb"},[b,T]);return p()}catch{return d=!1,m(),!1}}function v({pixels:x,width:y,height:b}){if(!l||r)return!1;if(!(x instanceof Uint16Array)||x.length!==y*b*4)return m(),!1;try{return h(y,b,1),o.queue.writeTexture({texture:u},x,{bytesPerRow:y*8},[y,b]),p()}catch{return g(),!1}}return t.addEventListener("change",_),window.addEventListener("resize",m),_(),{present:v,stream:M,hide:m,get streaming(){return!!l&&d},get enabled(){return!!l},destroy(){r||(t.removeEventListener("change",_),window.removeEventListener("resize",m),g(),r=!0)}}}function Jx(){let s=new Float64Array(65536);for(let i=0;i<31744;++i){let r=i>>10,o=i&1023;s[i]=203*(r?(1024+o)*2**(r-25):o*2**-24),s[i+32768]=-s[i]}let e=16384,t=new Float64Array(e+2);for(let i=0;i<=e;++i){let r=((i/e)**4*1e3/1e4)**.1593017578125;t[i]=65535*((3424/4096+2413/128*r)/(1+2392/128*r))**(2523/32)}function n(i){let r=e*Math.sqrt(Math.sqrt(i/1e3)),o=Math.floor(r);return Math.round(t[o]+(t[o+1]-t[o])*(r-o))}return{light:s,code:n}}var ru=new Uint32Array(256);for(let s=0;s<256;++s){let e=s;for(let t=0;t<8;++t)e=e&1?3988292384^e>>>1:e>>>1;ru[s]=e}function fr(s,e=new Uint8Array){let t=new Uint8Array(8);new DataView(t.buffer).setUint32(0,e.length);for(let r=0;r<4;++r)t[4+r]=s.charCodeAt(r);let n=4294967295;for(let r=4;r<8;++r)n=ru[(n^t[r])&255]^n>>>8;for(let r=0;r<e.length;++r)n=ru[(n^e[r])&255]^n>>>8;let i=new Uint8Array(4);return new DataView(i.buffer).setUint32(0,~n),new Blob([t,e,i])}async function od({pixels:s,width:e,height:t}){if(!(s instanceof Uint16Array)||!Number.isSafeInteger(e)||e<1||!Number.isSafeInteger(t)||t<1||s.length!==e*t*4)throw new Error("Expected an RGBA16F image");let n=new CompressionStream("deflate"),{light:i,code:r}=Jx(),o=1+e*6,a=t,c=0,l=0,u=performance.now(),d=new ReadableStream({async pull(M){performance.now()-u>8&&(await new Promise(b=>setTimeout(b,0)),u=performance.now());let v=Math.min(8,a),x=new Uint8Array(v*o),y=0;for(let b=0;b<v;++b){let T=--a*e*4,E=0,S=0,w=0;x[y++]=1;for(let P=0;P<e;++P,T+=4){let O=i[s[T]],C=i[s[T+1]],U=i[s[T+2]],N=Math.max(0,Math.min(1e3,.627403895935*O+.329283038378*C+.043313065687*U)),W=Math.max(0,Math.min(1e3,.069097289358*O+.919540395075*C+.011362315567*U)),H=Math.max(0,Math.min(1e3,.016391438875*O+.088013307877*C+.895595253248*U)),G=.262700212011*N+.677998071519*W+.05930171647*H;l=Math.max(l,G),c+=G;let ne=r(N),le=r(W),pe=r(H);x[y++]=(ne>>>8)-(E>>>8),x[y++]=ne-E,x[y++]=(le>>>8)-(S>>>8),x[y++]=le-S,x[y++]=(pe>>>8)-(w>>>8),x[y++]=pe-w,E=ne,S=le,w=pe}}M.enqueue(x),a||M.close()}}).pipeThrough(n).getReader(),m=[];for(;;){let{done:M,value:v}=await d.read();if(M)break;v.length&&m.push(fr("IDAT",v))}let g=new DataView(new ArrayBuffer(13));g.setUint32(0,e),g.setUint32(4,t),g.setUint8(8,16),g.setUint8(9,2);let _=new DataView(new ArrayBuffer(24));[35400,14600,8500,39850,6550,2300,15635,16450].forEach((M,v)=>_.setUint16(2*v,M)),_.setUint32(16,1e3*1e4),_.setUint32(20,0);let p=new DataView(new ArrayBuffer(8));return p.setUint32(0,Math.round(l*1e4)),p.setUint32(4,Math.round(c*1e4/(e*t))),new Blob([Uint8Array.of(137,80,78,71,13,10,26,10),fr("IHDR",new Uint8Array(g.buffer)),fr("cICP",Uint8Array.of(9,16,0,1)),fr("mDCV",new Uint8Array(_.buffer)),fr("cLLI",new Uint8Array(p.buffer)),...m,fr("IEND")],{type:"image/png"})}var Ti=(s,e,t)=>s+(e-s)*t,zi=(s,e,t)=>{let n=Math.min(1,Math.max(0,(t-s)/(e-s)));return n*n*(3-2*n)},$x=(s,e,t)=>s+Math.atan2(Math.sin(e-s),Math.cos(e-s))*t;function ad(s,e,t){let{width:n,height:i}=e,r=[],o=[],a=s.background,c;s.traverse(b=>{if(b.name==="Recessed door"&&o.push(b),(b.name==="Mumbai panorama"||b.isMesh&&b.renderOrder===1&&b.material?.isShaderMaterial&&b.geometry?.parameters?.radius>20)&&(c=b),!b.isInstancedMesh)return;let T=[];for(let E=0;E<b.count;E++){let S=new nt;b.getMatrixAt(E,S);let w=S.elements,P=w[13]+(Math.abs(w[1])+Math.abs(w[5])+Math.abs(w[9]))*.5;if(P<1.33)continue;let O=2*w[13]-P;T.push({i:E,source:S,remove:O>1.39,scale:Math.max(.1,(1.37-Math.max(0,O))/(P-O))})}T.length&&(b.boundingSphere||b.computeBoundingSphere(),r.push({obj:b,edits:T}))});let l=new Ht;l.position.set(n/2,0,i/2);function u(b,T,E,S,w){let P=new dt(new on(b,S,T),new Dt({color:w}));P.position.y=E,l.add(P)}u(n+.21,i+.21,-.264,.174,11310710),u(n+.175,i+.175,-.43,.164,3617069);let f=new dt(new Vt(200,200),new Lt({uniforms:{halfWidth:{value:n/2},dusk:{value:0}},vertexShader:`varying vec2 coord;
 void main(){ coord=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec2 coord;
 uniform float halfWidth,dusk;
 void main(){
   vec2 edge=abs(coord+vec2(.24,.63))-vec2(halfWidth,5.);
   float dist=length(max(edge,vec2(0.)));
   float shadow=1.-.68*exp(-dist*.8)-.16*exp(-dist*2.7);
   float soft=exp(-length(coord+vec2(1.,-3.))*.072);
   vec3 lit=mix(vec3(.014,.026,.038),vec3(.25,.195,.129),soft);
   vec3 night=mix(vec3(.002,.006,.014),vec3(.025,.046,.061),soft);
   gl_FragColor=vec4(mix(lit,night,dusk)*shadow,1.);
   #include <colorspace_fragment>
 }`}));f.rotation.x=-Math.PI/2,f.position.y=-.93,l.add(f),s.add(l),l.visible=!1,l.updateMatrixWorld(!0);let d=new ke(2372154),m=new nt,g=0;function _(b,T){if(f.material.uniforms.dusk.value=zi(16,19.6,T),b===g)return;let E=b>0;c&&(c.visible=b<.55),l.visible=b>=.55,s.background=E?d:a;for(let{obj:S,edits:w}of r){for(let{i:P,source:O,remove:C,scale:U}of w){m.copy(O);let N=m.elements;if(C)E&&(N[13]+=240);else{let W=Ti(1,Math.min(1,U),b),H=(Math.abs(N[1])+Math.abs(N[5])+Math.abs(N[9]))*.5;N[13]-=H*(1-W),N[1]*=W,N[5]*=W,N[9]*=W}S.setMatrixAt(P,m)}S.instanceMatrix.needsUpdate=!0}for(let S of o)S.scale.y=Ti(1,.56,b),S.updateMatrixWorld(!0);(g===0||b===0||b===1)&&(t.shadowMap.needsUpdate=!0),g=b}let h,p=1.11,M;function v(b){let T=b<.89;M!==T&&(M=T,h=M?Math.PI*.5+.105:.22)}let x=(b,T)=>{h+=b*.0065,p=Math.min(1.556,Math.max(.68,p+T*.004))};function y(b,T,E,S,w,P,O){let C=b.aspect;v(C);let U=Math.tan(32*Math.PI/360),N=h-O*.185,W=p-O*.385,H=Math.sin(N),G=Math.cos(N),ne=Math.sin(W),le=Math.cos(W),pe=innerHeight<540,Ae=pe?64:M?119:90,ie=pe?82:M?210:145,Ke=(ie-Ae)/innerHeight,Ee=Math.max(.38,1-(Ae+ie)/innerHeight),k=0;for(let ve of[-n/2-.18,n/2+.18])for(let ce of[-1,1])for(let he of[-i/2-.52,i/2+.52]){let ae=ve*H+he*G,Ie=ae*le+ce*ne;k=Math.max(k,Ie+Math.abs(ve*G-he*H)/(U*C*.932),Ie+Math.abs(ce*le-ae*ne)/(U*Ee))}let Z=zi(.28,1,E),Te=E*E*(.83+.17*E),ye=Ti(1.6,.5+k*ne,Te),Be=zi(.12,.98,E),ze=$x(T.yaw,N,Be),Je=Ti(1.49,W,Z),B=(ye-.5)/Math.tan(Je)*zi(.28,.6,E);b.position.set(Ti(T.x,n*.5,Z)+B*Math.sin(ze),ye,Ti(T.z,i*.5,Z)+B*Math.cos(ze)),b.rotation.set(Ti(T.pitch-S,-Je,zi(0,.38,E)),ze,0,"YXZ"),b.fov=Ti(w,32,zi(.13,.97,E)),b.updateProjectionMatrix(),b.projectionMatrix.elements[9]=Ti(Math.tan(S)*b.projectionMatrix.elements[5],-Ke,zi(0,.45,E)),b.projectionMatrixInverse.copy(b.projectionMatrix).invert(),_(zi(2.72,5.4,b.position.y),P)}return{compose:y,swing:x,section:_}}function cd(s,e,t,n){let i=new on(1,1,1),r=[];function o(a,c){let l=new Ht;l.name="Recessed door",e.add(l);function u(g,_,h,p,M,v,x){let y=new dt(i,t(g));y.position.set(_,h,p),y.scale.set(M,v,x),y.receiveShadow=!0,l.add(y)}let f=c>5;u("darkwood",0,1.169,0,1.067,2.278,.042);for(let g of[-1,1])u(f?"wood":"darkwood",-.078,1.17,g*.022,.903,2.271,.012),u("wood",.458,1.17,g*.022,.139,2.271,.012),u("brass",.38,1.17,g*.027,.006,2.271,.004),u("brass",.458,1.084,g*.03,.046,.235,.008),u("trim",.458,1.084,g*.034,.032,.214,.003),u("brass",.47,1.084,g*.036,.006,.204,.002);l.position.set(a,0,c);let[d,m]=n(a,c);r.push({group:l,centre:a,X:d,Z:m})}return s.userData.moveDoors=a=>{let c=0;for(let{group:l,centre:u,X:f,Z:d}of r){let m=Math.max(0,Math.abs(a.x-f)-.3),g=Math.hypot(3.4*m,a.z-d),_=Math.max(0,Math.min(1,(1.52-g)/.85)),h=_*_*(3-2*_)*1.106;_===1&&c++,l.position.x!==u-h&&(l.visible=_<1,l.position.x=u-h,l.updateMatrixWorld(!0))}return c},o}var jx={view:{plan:"A1",style:"titan",name:"Titan Hideaway",level:42,credit:"LMC Architects",story:"https://www.lodhagroup.com/blogs/design-and-architecture/contemporary-lodha-home-fluid-spaces-interior-design",film:"https://www.youtube.com/watch?v=iGA30b4hh9M",palette:["#e3c4a7","#795440","#faf9f6","#8ea4ba","#435d7b","#c4a273","#faf8f5","#d5d4d2"],velvet:"#708ba7"},crest:{plan:"E1",style:"rawat",name:"World Crest",level:30,credit:"Asumi Rawat",story:"https://www.architecturaldigest.in/content/mumbai-4bhk-highrise-apartment-designed-asumi-rawat/",palette:["#f0d6ae","#845a40","#fffcf4","#adcad8","#305071","#d5ae6f","#fffdf9","#eeeae4"],velvet:"#206065"},one:{plan:"N1",style:"contours",name:"House of Contours",level:51,credit:"Shimona Bhansali",story:"https://www.lodhagroup.com/blogs/design-and-architecture/spectacular-spaces-house-of-contours-at-lodha-ciel",film:"https://www.youtube.com/watch?v=IdTJl1jaCjY",palette:["#e6c2a0","#815342","#fff1d8","#8b9071","#b76642","#bc9362","#fff5e9","#f3dfc8"],velvet:"#c98062"}};function ld(s,e){let t=jx[s];return t?.plan===e?.code&&e?.beds===4?t:null}function Qx(){let s=new $s;s.moveTo(-.62,-.16),s.bezierCurveTo(-.71,.11,-.51,.43,-.22,.446),s.bezierCurveTo(.065,.47,.61,.28,.65,.021),s.bezierCurveTo(.715,-.3,.37,-.39,.047,-.419),s.bezierCurveTo(-.313,-.454,-.573,-.343,-.62,-.16);let e=new no(s,{depth:.032,bevelThickness:.008,bevelSize:.007,bevelSegments:4,curveSegments:20});e.rotateX(-Math.PI/2),e.center(),e.computeBoundingBox();let t=e.boundingBox.getSize(new z);return e.scale(1/t.x,1/t.y,1/t.z)}function ud({mid:s,registerShape:e,mesh:t,block:n,cyl:i,shade:r,ceramic:o,plate:a,porcelain:c,steel:l,titan:u}){e("pebble",Qx()),t("pebble","wood",s,.424,7.96,1.32,.053,.825,.09),t("pebble",u?"stone":"marble",s,.45,7.96,1.266,.01,.776,.09),r(s,7.96,1.85,1.24,.021);for(let[g,_]of[[-.426,-.14],[-.284,.242],[.412,.029]]){let h=Math.atan2(-_,g),p=.198;i("trim",s+g,.206,7.96+_,.032,.39,.032,h,p);let M=s+g+.038*Math.cos(h),v=7.96+_-.038*Math.sin(h);i("brass",M,.042,v,.034,.048,.034,h,p),i("brass",s+g-.037*Math.cos(h),.391,7.96+_+.037*Math.sin(h),.061,.022,.061),r(M,v,.194,.194,.023)}n(s,7.96,1.246,.787,.12);let d=s-.727,m=7.96-.193;i("darkwood",d,.299,m,.578,.044,.578),i("brass",d,.321,m,.564,.006,.564),i("wood",d,.325,m,.548,.006,.548),i("brass",d,.16,m,.047,.275,.047),i("brass",d,.029,m,.347,.02,.347),r(d,m,.74,.74,.021),n(d,m,.51,.51,.105),o(a,d-.064,.328,m,.173,.015,.173),i(c,d-.064,.383,m,.093,.082,.093),i("darkwood",d-.064,.4245,m,.084,.002,.084),t("handle",c,d-.119,.389,m,.071,.066,.066),i(l,d+.05,.335,m,.007,.139,.007,.16,0,Math.PI/2),t("orb",l,d+.063,.336,m+.076,.029,.008,.046,.16),r(d-.064,m,.229,.229,.33)}function hd({mid:s,mesh:e,registerShape:t,texture:n,titan:i,shade:r,decor:o}){let a=new Vt(1,1,88,62),c=a.attributes.position,l=a.attributes.uv,u=[],f=new ke(i?"#789e9e":"#d1b493"),d=new ke("#f6eddd"),m=new ke(i?"#b7744b":"#946246"),{sin:g,cos:_,PI:h}=Math;for(let x=0;x<c.count;x++){let y=c.getX(x),b=.5-c.getY(x),T=b*(.927+.067*y+.013*_(y*15)),E=Math.min(h/2,Math.max(0,(T-.474)/.121)),S=Math.max(0,T-.474-h*.121/2),w=.029*Math.exp(-((y+.19-.138*b)**2)/.0047)*(.5+.5*_(3*b)),P=g(28*y+b*1.8+g(11*y)+.65*_(b*5+y))*.0135+g(67*y-b*3)*.0037,O=_(12*y+b*2)*.012,C=(.017+P)*(.93+.45*b)+w,U=y*(.52+.106*b)+.045*g(b*4)+.094*b,N=.454+(.121+C)*_(E)-S+O*b*b-.008*g(7*b),W=9.324-Math.min(T,.474)-(.121+C)*g(E)+.034*S;c.setXYZ(x,U/.7,(N-.39)/.52,(W-9.018)/.696),l.setXY(x,y*1.33,b*2.01);let G=b>.87&&b<.903||b>.916&&b<.943||Math.abs(y)>.475?d:b>.951&&b<.961?m:f,ne=(.89+P*5)*(.93+.07*_(124*y));u.push(G.r*ne,G.g*ne,G.b*ne)}a.computeVertexNormals(),a.setAttribute("color",new ct(u,3)),t("knit",a);let p=new ft({name:"print",side:bt,vertexColors:!0,map:n("linen"),normalMap:n("weave"),shininess:5,specular:725009});p.userData={fabric:1,customFabric:!0},p.normalScale.setScalar(.48);let M=x=>x==="sand",v=new ft({color:15655377,shininess:7,specular:725009});o&&(o.show(o.woven(p,f,2),M),o.show(v,M),r=o.shadow(M)),e("knit",p,s+.029,.39,9.018,.7,.52,.696),r(s+.04,9.055,.87,.602,.574);for(let x=0;x<45;x++){let y=c.count-1-x*2,b=s+.029+c.getX(y)*.7,T=.39+c.getY(y)*.52,E=9.018+c.getZ(y)*.696,S=.051+g(x*2.71)*.011;for(let w of[-1,1])e("cyl",v,b+w*.0025,T-S*.46,E,.0037,S,.0037,0,w*.096+.084*_(x*3.1),.041*g(x))}}var{abs:dr,cos:ki,exp:e_,PI:Tc,sin:ii,min:vo,max:ou,sign:t_}=Math,Vi=s=>e_(-s*s),wc=(s,e)=>t_(s)*dr(s)**e;function dd(){let s=[],e=[],t=[],n=[];function i(o,a,c,l=!1){let u=s.length/3;for(let f=0;f<=a;f++)for(let d=0;d<=o;d++){let[m,g,_,h,p,M,v]=c(d/o,f/a,d,f);if(s.push(m,g,_),e.push(h.r*p,h.g*p,h.b*p),t.push(M,v),!d||!f)continue;let x=u+f*(o+1)+d,y=x-o-1,b=y-1,T=x-1;l?n.push(b,T,y,y,T,x):n.push(b,y,T,y,x,T)}}function r(){let o=new Ut;return o.setAttribute("position",new ct(s,3)),o.setAttribute("color",new ct(e,3)),o.setAttribute("uv",new ct(t,2)),o.setIndex(n),o.computeVertexNormals(),o}return{panel:i,finish:r}}function n_(s,e){let t=dd(),n=e?104:72,i=e?40:28;t.panel(n,i,(a,c,l,u)=>{let f=4.62*(a-.5),d=vo(1,vo(a,1-a)*16),m=Math.sqrt(1-(1-d)**2),g=c*Tc*2,_=-wc(ki(g),.64),h=wc(ii(g),.46),p=.644+.182*Vi(f/1.15),M=.125+.021*_*m,v=(M+p)*.5+(p-M)*.5*h*(.69+.31*m),x=(.003*ki(33*f+5*h)+.0019*ii(58*f-4*h))*Vi((v-.455)/.126),y=Vi((dr(f)-1.04)/.034),b=.367+(.081-.006*y)*m*_+.018*h+x,T=u===i/4+1,E=(1-.32*y-.19*Vi((v-.42)/.048)*ou(0,-_))*(T?.67:1);return[ii(f)*b,v,-ki(f)*b*.941,s,E,f*1.15,c*2.84]});let r=[[0,.102,.55],[.8,.103,.59],[.88,.114,.67],[.935,.132,.76],[.98,.16,.88],[1,.217,1],[1,.251,.98],[.997,.274,.9],[.988,.288,.66],[.978,.291,.43],[.998,.295,.85],[1,.3,1],[.997,.306,.9],[.98,.31,.68],[.995,.327,.93],[1,.354,1],[.986,.39,1],[.955,.413,1],[.9,.431,1],[.79,.443,1],[.69,.449,1],[.52,.45,1],[.36,.446,1],[.18,.445,1],[0,.444,1]];t.panel(n,r.length-1,(a,c,l,u)=>{let[f,d,m]=r[u],g=2*Tc*a,_=(.002*ii(22*g+.8)+.0013*ki(39*g))*Vi((f-.86)/.13),h=wc(ii(g),.82)*f*.327,p=-wc(ki(g),.86)*f*.351+.061,M=ou(0,vo(1,(Math.hypot(h,p)-.21)*9))*ou(0,vo(1,1.5-6*p));return[h,d+_,p,s,m*(1-.37*M),h*3,(p+1.07*d)*3]},!0);let o=t.finish();return o.translate(0,-.466,0),o.scale(1/.91,1/.73,1/.85),o}function fd(s,e,t,n){let i=dd(),r=n?36:24;for(let o of[-1,1])i.panel(r,r,(a,c,l,u)=>{let f=ii(Tc*(a-.5)),d=ii(Tc*(c-.5)),m=1-f*f,g=1-d*d,_=t?1.8:.25,h=vo(l,u,r-l,r-u),p=(m*g)**.37,M=h===1,v=m*d**6*ii(18*f+_+6*d)+g*f**6*ki(16*d+_-5*f),x=Vi((f+.13*g-.19)/.144)*Vi((d-.92)/.33)*(t?.32:.75),y=p*(.496-.039*d+.108*v-.174*x),b=f*(.478+.021*d*d-.037*(f*d)**6)+.006*v,T=d*(.464+.036*f*f-.042*(f*d)**6)+.017*ii(4*f+_)-.065*x,E=o*(M?.026:y)+.037*ki(3*f+d)+.027*v,S=t&&(dr(dr(f)-.707)<.045||dr(dr(f)-.866)<.033),w=(1+.14*v-.33*x-.23*Vi((d+1)/.43))*(h===2?.69:1);return[b,T,E,M||S?e:s,w,.72*f,(t?.42:.71)*d]},o<0);return i.finish()}function pd({mesh:s,registerShape:e,cyl:t,texture:n,material:i,decor:r,ultra:o,titan:a,umber:c,jade:l}){let u=new ft({name:"print",map:n("linen"),normalMap:n("weave"),side:bt,vertexColors:!0,specular:1117706,shininess:7});u.normalScale.setScalar(.62),u.userData={fabric:1,customFabric:!0};let f=new ke("#fff2d8"),d=new ke(a?"#cc8152":c?"#d9bda0":l?"#c99456":"#bc6b48"),m=new ke(a?"#78a7a7":l?"#709690":"#925437");e("lumbar",fd(f,d,!0,o));function g(h,p){let M=y=>y!=="umber",v=r.show(r.woven(u.clone(),m,2),M),x=r.show(r.woven(u.clone(),f,3),M);e("tailored",fd(m,f,!1,o));for(let y of[-1,1]){let b=y>0,T=h+y*(p/2-.504);s("tailored",v,T,l?.735:.749,b?9.244:9.269,.478,.482,.239,.387*y,b?-.177:.114,.334),s("lumbar",x,T-y*(b?.151:.113),.662,b?9.058:9.089,.414,.275,.177,.289*y,b?.046:-.094,.285)}}function _(h,p){let M=(E,S)=>S!==1,v=r.show(r.woven(u,d,1),M),x=r.show(r.woven(u.clone(),f,3),M),y=r.shadow(M);e("barrel",n_(d,o));let b=-2.14;s("barrel",v,h,.466,p,.91,.73,.85,b),s("lumbar",x,h-.179*ii(b),.578,p-.179*ki(b),.393,.315,.165,b+.066,.034,-.285);function T(E){let S=i(E),w=new ft({color:S.color,map:S.map,specular:S.specular,shininess:S.shininess});return w.userData={...S.userData},r.show(w,M)}t(T("darkwood"),h,.059,p,.532,.084,.532),t(T("brass"),h,.09,p,.537,.014,.537),t(T("trim"),h,.105,p,.511,.021,.511),y(h,p,1.38,1.29,.023),y(h,p,.851,.851,.026)}return{chair:_,pillows:g}}function md({w:s,k:e,kw:t,box:n,round:i,cyl:r,orb:o,mesh:a,registerShape:c,shade:l,steel:u,enamel:f,porcelain:d,ceramic:m,plate:g,bowl:_,plant:h,study:p,mirrorX:M=1,mirrorZ:v=1}){let x=Math.PI,y=(k,Z,Te,ye,Be)=>r(u,k,Z,Te,ye,Be,ye,0,x/2),b=new Dt({color:12118268}),T=new ft({color:1118996,shininess:88,specular:6580336}),E=new ft({color:1844526,opacity:.58,transparent:!0,depthWrite:!1,specular:9210760,shininess:90});E.userData.sheen=.46,T.userData.sheen=.51;let S=p?.style==="contours"?"brass":u;function w(k,Z,Te,ye,Be){let ze=[63,6,91,79,102,109,125,7,127,111],Je=[[0,1],[.5,.5],[.5,-.5],[0,-1],[-.5,-.5],[-.5,.5],[0,0]],B=he=>he*Be,ve=[...ye].map(he=>he===":"?.68:1.48),ce=-ve.reduce((he,ae)=>he+ae,0)/2;for(let he=0;he<ye.length;he++){let ae=ye[he],Ie=ce+ve[he]/2,Se=(Ce,Ye,He,L)=>n(b,k,Z+B(Ye),Te+B(Ce+Ie)*M*v,.0016,B(L),B(He));if(ae===":")for(let Ce of[-1,1])Se(0,Ce*.42,.18,.18);else Je.forEach(([Ce,Ye],He)=>{ze[ae]&1<<He&&Se(Ce,Ye,Ce?.14:.85,Ce?.85:.14)});ce+=ve[he]}}let P=6.447,O=e-.327;n(f,e+.03,.519,P,.44,.742,.566);for(let k of[-1,1])n(T,O+.063,.466,P+k*.251,.155,.545,.035),n(u,O,.492,P+k*.262,.023,.699,.021);for(let k of[.182,.74])n(f,O+.05,k,P,.18,.112,.528);for(let k of[.333,.464,.595]){n(u,O+.062,k,P,.007,.007,.458);for(let Z of[-1,1])n(u,O+.112,k,P+Z*.227,.105,.007,.007)}n(E,O-.008,.451,P,.012,.402,.462);for(let k of[-1,1])n(T,O-.008,.451,P+k*.245,.013,.475,.032),n(T,O-.008,.451+k*.216,P,.013,.046,.473),n(u,O-.034,.663,P+k*.208,.046,.022,.022);r(u,O-.058,.663,P,.025,.477,.025,0,0,x/2),n(u,O-.003,.72,P,.025,.045,.515);for(let k=0;k<3;k++)n(f,O-.017,.705+.014*k,P,.004,.007,.471);n(T,O,.821,P,.027,.126,.535),w(O-.016,.822,P,"12:36",.016);for(let k of[-1,1]){let Z=P+k*.182;y(O-.028,.82,Z,.062,.033),r(f,O-.045,.82,Z,.051,.004,.051,0,x/2),n("brass",O-.048,.838,Z,.003,.015,.003);for(let Te=-5;Te<=5;Te++){let ye=Te*x/7;n(u,O-.015,.82+.042*Math.cos(ye),Z+.042*Math.sin(ye),.002,.007,.002,0,0,ye)}}n(u,e,.952,P,.535,.01,.566),n(T,e,.958,P,.528,.008,.559);for(let k of[-1,1])for(let Z of[-1,1]){let Te=e+.024+k*.112,ye=P+Z*.126,Be=k===Z?.202:.172;a("relief",u,Te,.9625,ye,Be,Be,.067,0,0,x/2);for(let ze of[0,x/2])n(u,Te,.963,ye,.025,8e-4,.0014,ze)}for(let k=0;k<7;k++)n(u,e-.235,.963,P+(k-3)*.027,.0025,.001,.014);let C=e-.088,U=P+.126;r(f,C,.969,U,.18,.014,.18),r(u,C,1.032,U,.19,.118,.19);for(let k of[.981,1.092])r(u,C,k,U,.198,.007,.198);r(T,C,1.1,U,.19,.009,.19),o(E,C,1.102,U,.194,.048,.194),r(u,C,1.131,U,.022,.026,.022),i(f,C,1.147,U,.066,.018,.034);for(let k of[-1,1])a("handle",u,C,1.055,U+k*.105,.057,.068,.054,x/2);n(u,s-.371,1.716,P,.565,.101,.588),n(T,s-.655,1.723,P,.009,.067,.556);for(let k=0;k<5;k++)y(s-.661,1.719,P+.076+.032*k,.014,.006);for(let k=0;k<8;k++)n(f,s-.195-.031*k,1.664,P,.021,.003,.436);n("light",s-.514,1.663,P,.063,.014,.465);for(let k=0;k<6;k++)n(T,e-.365,.039+k*.0066,7.123,.01,.003,.604);w(e-.446,1.683,7.243,"04",.015),w(e-.446,1.622,7.243,"18",.012),n(b,e-.446,1.622,7.243-.03*M*v,.002,.002,.01),n(u,e-.446,1.652,7.243,.002,.001,.116);let N=5.284;for(let[k,Z]of[[4.405,N-.232],[N+.232,6.745]])n("stone",e,.919,(k+Z)/2,.699,.056,Z-k);for(let k of[-1,1])n("stone",e+k*.27725,.919,N,.1445,.056,.464),n(u,e+k*.206,.858,N,.009,.186,.47),n(u,e,.858,N+k*.232,.411,.186,.007),n(u,e+k*.21,.95,N,.02,.006,.482),n(u,e,.95,N+k*.235,.403,.006,.015);n(u,e,.762,N,.407,.012,.461),r(f,e+.067,.77,N,.096,.007,.096),r(u,e+.067,.774,N,.081,.004,.081);for(let k=0;k<12;k++){let Z=2*x*k/12;n(f,e+.067+.029*Math.sin(Z),.7763,N+.029*Math.cos(Z),.005,9e-4,.017,Z)}let W=p?.style==="rawat"?"#e8dfd1":p?.style==="titan"?"#657787":"wood";n(W,e-.263,.503,N,.046,.767,.574),n("brass",e-.312,.832,N,.054,.014,.3);let H=e+.252;r(S,H,.955,N,.071,.016,.071),r(S,H,1.034,N,.049,.151,.049);let G=new Kn([[.106,0],[.227,0],[.295,-.017],[.326,-.057],[.336,-.104],[.323,-.154],[.285,-.193],[.239,-.2]].map(([k,Z])=>new z((Z+.1)/.357,k/.357-.5,0)));c("spout",new gi(G,30,.012/.357,12)),a("spout",S,H-.1,.947+.1785,N,.357,.357,.357),r(S,H-.2,1.174,N,.034,.058,.034),r(f,H-.2,1.144,N,.029,.004,.029),r(S,H,1.041,N+.032,.04,.048,.04,0,0,x/2),r(S,H-.016,1.084,N+.053,.01,.11,.01,0,.35);for(let k of[4.69,6.022]){i(d,e+.29,1.263,k,.012,.091,.135);for(let Z of[-.031,.031])for(let[Te,ye]of[[.014,0],[-.011,-.012],[-.011,.012]])r(f,e+.282,1.263+Te,k+Z+ye,.007,.005,.007,0,x/2)}h(e+.05,4.619,.49,.948),r(f,e-.044,1.016,4.84,.079,.138,.079),r("brass",e-.044,1.103,4.84,.025,.041,.025),n("brass",e-.044,1.124,4.87,.013,.013,.074),l(e-.044,4.84,.139,.139,.949),i("wood",e+.212,1.14,5.791,.035,.392,.335,0,-.142),i("wood",e+.236,1.367,5.791,.03,.126,.058,0,-.142),r(f,e+.219,1.401,5.791,.022,.002,.022,0,x/2);for(let k=0;k<3;k++){let Z=5.642+k*.148,Te=[.165,.205,.228][k],ye=e-.051+.014*Math.sin(k*3.71);l(ye,Z,.207,.207,.949),r(d,ye,.947+Te/2,Z,.115,Te,.115),r("wood",ye,.957+Te,Z,.118,.02,.118),r("brass",ye,.973+Te,Z,.036,.014,.036),r("brass",ye,.972,Z,.116,.004,.116)}if(t<=3)return;let ne=s-2.452,le=ne-.032,pe=6.395;l(ne,6.39,.566,.343,.962),l(le,pe,.193,.196,.988),m(g,le,.987,pe,.175,.012,.175),m(_,le,.993,pe,.098,.092,.098),a("handle",d,le,1.043,pe+.053,.062,.059,.06,x/2),r("#87401d",le,1.074,pe,.09,.003,.09),r("#ca8752",le,1.076,pe,.083,.002,.083);for(let k=0;k<5;k++)for(let Z of[-1,1])a("leaf",d,le+.015-.007*k,1.077,pe+Z*.009,.014+k*.004,7e-4,.008,-Z*.58);r(u,ne+.094,1,6.371,.005,.163,.005,0,0,x/2),o(u,ne+.094,1,6.458,.03,.009,.048);let Ae=new Vt(1,1,38,54),ie=Ae.attributes.position,Ke=[];for(let k=0;k<ie.count;k++){let Z=ie.getX(k),Te=.5-ie.getY(k),ye=Te*.596,Be=Math.sin(22*Z+.17*Math.sin(Te*8))*.006+Math.sin(48*Z+1.3)*.002,ze=Math.max(0,Math.min(x/2,(ye-.266)/.023)),Je=.025+Be,B=.266-Math.min(.266,ye)-Math.sin(ze)*Je,ve=Math.cos(ze)*Je-Math.max(0,ye-.266-.023*x/2)*(1-.024*Math.cos(21*Z));ie.setXYZ(k,B/.33-.36,ve/.36+.356,Z);let he=[3,6,32,35].includes(k%39)?[.026,.08,.125]:[.97,.887,.773],ae=Te<.04||Te>.96||Math.abs(Z)>.476?.76:1;Ke.push(...he.map(Ie=>Ie*ae))}Ae.computeVertexNormals(),Ae.setAttribute("color",new ct(Ke,3)),c("teaTowel",Ae);let Ee=new ft({vertexColors:!0,side:bt,shininess:4});Ee.userData={fabric:1,customFabric:!0},a("teaTowel",Ee,ne-.405+.36*.33,.945-.356*.36,5.66,.33,.36,.226),l(ne-.286,5.66,.38,.312,.962)}var yo=new z;function On(s,e,t,n,i,r){let o=2*Math.PI*i/4,a=Math.max(r-2*i,0),c=Math.PI/4;yo.copy(e),yo[n]=0,yo.normalize();let l=.5*o/(o+a),u=1-yo.angleTo(s)/c;return Math.sign(yo[t])===1?u*l:a/(o+a)+l+l*(1-u)}var pr=class s extends on{constructor(e=1,t=1,n=1,i=2,r=.1){let o=i*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new z,l=new z,u=new z(e,t,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,d=this.attributes.normal.array,m=this.attributes.uv.array,g=f.length/6,_=new z,h=.5/o;for(let p=0,M=0;p<f.length;p+=3,M+=2)switch(c.fromArray(f,p),l.copy(c),l.x-=Math.sign(l.x)*h,l.y-=Math.sign(l.y)*h,l.z-=Math.sign(l.z)*h,l.normalize(),f[p+0]=u.x*Math.sign(c.x)+l.x*r,f[p+1]=u.y*Math.sign(c.y)+l.y*r,f[p+2]=u.z*Math.sign(c.z)+l.z*r,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/g)){case 0:_.set(1,0,0),m[M+0]=On(_,l,"z","y",r,n),m[M+1]=1-On(_,l,"y","z",r,t);break;case 1:_.set(-1,0,0),m[M+0]=1-On(_,l,"z","y",r,n),m[M+1]=1-On(_,l,"y","z",r,t);break;case 2:_.set(0,1,0),m[M+0]=1-On(_,l,"x","z",r,e),m[M+1]=On(_,l,"z","x",r,n);break;case 3:_.set(0,-1,0),m[M+0]=1-On(_,l,"x","z",r,e),m[M+1]=1-On(_,l,"z","x",r,n);break;case 4:_.set(0,0,1),m[M+0]=1-On(_,l,"x","y",r,e),m[M+1]=1-On(_,l,"y","x",r,t);break;case 5:_.set(0,0,-1),m[M+0]=On(_,l,"x","y",r,e),m[M+1]=1-On(_,l,"y","x",r,t);break}}static fromJSON(e){return new s(e.width,e.height,e.depth,e.segments,e.radius)}};function gd(s,e,t,n){let i=[[e>16?4.92:3.51,1.38,7.22],[e-1.4,1.49,5.84],[3.65,1.54,2.35]],r={sittingMap:{value:null},cookingMap:{value:null},suiteMap:{value:null},planWidth:{value:e},captured:{value:!1}},o=[],a=["sittingMap","cookingMap","suiteMap"];function c(){for(let u of a)r[u].value=null;r.captured.value=!1;for(let u of o)u.dispose();o.length=0}function l(u){if(r.captured.value)return;let f=u.getRenderTarget();try{for(let[d,m,g]of i){let[_,h]=t(d,g),p=new Hs(n?128:64,{type:En,generateMipmaps:!0,minFilter:pn});o.push(p);let M=new Vs(.045,125,p);M.position.set(_,m,h),M.update(u,s)}a.forEach((d,m)=>{r[d].value=o[m].texture}),r.captured.value=!0}catch(d){c(),console.warn("Room reflections unavailable",d)}finally{u.setRenderTarget(f)}}return{uniforms:r,bake:l,reset:c}}var xd=`
  uniform samplerCube sittingMap, cookingMap, suiteMap;
  uniform float planWidth;
  uniform bool captured;
  uniform float metal;
  // Intersect the reflected ray with a room-sized box to keep the image
  // fixed to the walls, even when the viewer leans close to a surface.
  vec3 localRay(vec3 p, vec3 r, vec3 extent, vec3 center, vec3 origin){
    vec3 q=clamp(p-center,-extent+.02,extent-.02);
    vec3 t=(mix(-extent,extent,step(vec3(0.),r))-q)/(r+vec3(1.e-7));
    return (center+q+r*min(t.x,min(t.y,t.z))-origin)*mirror;
  }
  vec3 roomSample(vec3 p,vec3 r,float lod){
    if(p.z<4.) {
      float x=p.x<6.?p.x:mod(p.x-6.,4.5)*1.3333;
      vec3 ray=localRay(vec3(x,p.yz),r,vec3(3.,1.56,2.),vec3(3.,1.56,2.),vec3(3.65,1.54,2.35));
      return textureLod(suiteMap,ray,lod).rgb;
    }
    if(p.x>planWidth-5.15) {
      vec3 ray=localRay(p,r,vec3(2.85,1.56,2.8),vec3(planWidth-2.85,1.56,6.8),vec3(planWidth-1.4,1.49,5.84));
      return textureLod(cookingMap,ray,lod).rgb;
    }
    vec3 ray=localRay(p,r,vec3(5.6,1.56,3.),vec3(6.5,1.56,7.),vec3(planWidth>16.?4.92:3.51,1.38,7.22));
    return textureLod(sittingMap,ray,lod).rgb;
  }
`,_d=`
  if (captured && surface.w>.065 && surface.y<.5) {
    float roughness=clamp(1.-surface.w*1.55,.105,.86);
    float lod=1. + roughness*4.8;
    vec3 radiance=roomScale*roomSample(localPoint,refl,lod);
    float f=pow(grazing,5.);
    float spec=clamp(.039+.16*surface.w+.44*f,.0,.62);
    if(metal>.0) {
      vec3 tint=mix(normalize(diffuseColor.rgb+.0001)*1.41,vec3(1.),f);
      vec3 polished=radiance*tint*contact;
      outgoingLight=outgoingLight*(1.-.72*metal)+polished*metal;
    } else {
      outgoingLight=mix(outgoingLight,radiance*contact,spec*(1.-.61*roughness));
    }
  }
`;function vd(s,e,t,n,i,r,o){let a=Math.floor(s/2),c=Math.floor(e/2),l=Math.floor(t/2),u=a*c,f=u*l,d=2/n,m=new Uint8ClampedArray(4*f),g=new Float32Array(f),_=new Float32Array(f),h=U=>(U+.5)*d-.5,p=U=>Math.round((U+.5)/d);for(let U=0;U<l;U++)for(let N=0;N<c;N++){let W=2*s*(N+e*U),H=a*N+u*U;for(let G=0;G<a;G++,W+=2,H++){let ne=W+s*e,le=(i[W]+i[W+1+s]+i[ne+1]+i[ne+s])/1020;g[H]=Math.max(.04,1-1.45*le),m[H*4+2]=255*le}}function M(U,N,W,H,G,ne){for(let le=1;le<N-1;le++){let pe=Math.exp(-.128*le*d);for(let Ae=1;Ae<W-1;Ae++){let ie=h(Ae);if(!(U===0?ie>4&&ie<10:ie>0))continue;let Ee=le*H+Ae*G+a;for(let k=1;k<c-1;k++,Ee+=a){let Z=Ee-H,Te=le===1?h(k)>ne&&h(k)<3.1?1:0:.36*_[Z]+.16*(_[Z-a]+_[Z+a]+_[Z-G]+_[Z+G]);m[Ee*4+U]=255*pe*Te,_[Ee]=Te*g[Ee]}}}_.fill(0)}M(0,a,l,1,u,0),M(1,l,a,u,1,.5);let v=new Float32Array(f),x=o.y/-o.x,y=o.z/o.x;for(let U=1;U<a-1;U++){let N=h(U);if(!(N<0))for(let W=1;W<l-1;W++){let H=h(W);if(H<0)continue;let G=N*y<H;if(G&&H-N*y<4)continue;let ne=G?N:H/y;for(let le=1;le<c-1;le++){let pe=h(le);if(pe<-.18)continue;let Ae=pe+ne*x;if(Ae>3.1)break;if(!G&&Ae<.5)continue;let ie=U+a*le+u*W,Ke=ie-1,Ee=ne<d?1:(1-y)*((1-x)*_[Ke]+x*_[Ke+a])+y*((1-x)*_[Ke-u]+x*_[Ke-u+a]),k=Ee*(1-g[ie]);_[ie]=Ee-k,v[Ke+a]+=k*(pe<.31?1:.56)}}}let b=new Float32Array(f),T=v,E=_;E.fill(0);for(let U=0;U<9;U++){for(let W=1;W<l-1;W++){let H=u*(W+1)-a;for(let G=W*u+a;G<H;G++){let ne=T[G-1]+T[G+1]+T[G-a]+T[G+a]+T[G-u]+T[G+u],le=(.16*T[G]+.14*ne)*(.46+.54*g[G]);E[G]=le,U>=2&&(b[G]+=le)}}let N=T;T=E,E=N}let S=new Uint8ClampedArray(f);for(let U=0;U<f;U++)S[U]=Math.min(51,b[U]*49);let w=new Gt,P=new Gt(new z(-.5,-.5,-.5),new z(.5,.5,.5));for(let{mat:U,shape:N,matrices:W}of r.values()){let H=U.name==="opal";if(!(!H&&U.name!=="light"))for(let G of W){w.copy(P).applyMatrix4(G);let{min:ne,max:le}=w,pe=Math.max(le.x-ne.x,le.z-ne.z,le.y-ne.y)>.43,Ae=!H&&N==="cyl"&&ne.y>3;if(!pe&&!Ae&&!H)continue;let ie=pe?1.52:Ae?2.38:1.64,Ke=pe?2.23:Ae?.58:1.42,Ee=Math.max(0,p(ne.x-ie)),k=Math.min(a,p(le.x+ie)),Z=Math.max(0,p(ne.y-ie)),Te=Math.min(c,p(le.y+ie)),ye=Math.max(0,p(ne.z-ie)),Be=Math.min(l,p(le.z+ie));for(let ze=ye;ze<Be;ze++){let Je=Math.max(ne.z-h(ze),h(ze)-le.z,0);for(let B=Z;B<Te;B++){let ve=Math.max(ne.y-h(B),h(B)-le.y,0),ce=ve*ve+Je*Je;if(ce>=ie*ie)continue;let ae=(Ae||pe&&le.y-ne.y<.1&&(ne.y>2.7||ne.y<1.86))&&h(B)>le.y?.06:1;for(let Ie=Ee;Ie<k;Ie++){let Se=Math.max(ne.x-h(Ie),h(Ie)-le.x,0),Ce=Se*Se+ce,Ye=Math.max(0,1-Ce/(ie*ie)),He=1+Ce*(pe?16:Ae?2.7:6),L=Ae?Math.min(1,ve*ve/(Ce+.003)):1;m[(Ie+a*B+u*ze)*4+3]+=81*Ke*ae*Ye*Ye*L*L/He}}}}}let O=new di(new Uint8Array(m.buffer),a,c,l),C=new di(new Uint8Array(S.buffer),a,c,l);C.format=Bi;for(let U of[O,C])U.minFilter=U.magFilter=Bt,U.unpackAlignment=1,U.needsUpdate=!0;return{texture:O,solar:C,scale:new z(1/(d*a),1/(d*c),1/(d*l))}}function yd(s){let e={value:new at(0,0,1,1)},t={value:new z(1,1,1)},n={value:1},i={value:new z(1,1,1)},r=new z(1,1,1),o=new z(1,1,1),a=ar.smoothstep;function c(f){let d=f.bake;f.bake=m=>{f.uniforms.captured.value||(o.copy(r),i.value.setScalar(1),d(m))}}function l({root:f,sun:d,amb:m,batches:g,width:_,depth:h}){let p=d.color.clone(),M=new ke(1,.49,.206),v=d.position.clone().sub(d.target.position),x=d.shadow.camera,y={right:x.right,top:x.top},b=m.color.clone(),T=m.groundColor.clone(),E=f.children.filter(C=>C.isPointLight).map(C=>[C,C.intensity]),S=new Map;for(let{mat:C,shape:U}of g.values())(C.name==="opal"||C.name==="light"||U==="pleats"||C.emissive?.getHex())&&S.set(C,{base:C.color?.clone(),radiance:C.emissiveIntensity});let w=14,P=!0;function O(C=14,U=!0){if(C=ar.clamp(Number.isFinite(+C)?+C:14,6,22),C===w&&U===P)return;let N=C<14,W=N?1-a(C,6.56,12):a(C,14,18.56),H=N?.91*(1-a(C,5.67,7.32)):a(C,17.2,19.7),G=N?.84*a(C,5.96,7.31)*(1-a(C,7.31,10.64)):a(C,14.2,18.06)*(1-a(C,18.06,19.72)),ne=N?a(C,6.34,8.71):1-a(C,17.1,18.6),le=N?.1*(1-a(C,8.73,14)):0,pe=1-.32*a(C,20,22);n.value=pe;let Ae=U?1+.47*H:0;e.value.set(G,H,Ae,ne);let ie=t.value.set((1-.19*G-le)*(1-H)+.024*H*pe,(1-.43*G)*(1-H)+.049*H*pe,(1-.67*G+le)*(1-H)+.102*H*pe);if(r.copy(ie).multiplyScalar(.74).addScaledVector(u,Ae*.26),i.value.copy(r).divide(o),C!==w){if(d.position.copy(v),d.position.y*=1-.81*W,N){let Ee=Math.atan2(-v.z,-v.x),k=Ee+(1.19-Ee)*(1-a(C,7.4,14)),Z=Math.hypot(v.x,v.z);d.position.x=-Z*Math.cos(k),d.position.z=-Z*Math.sin(k);let Te=Math.abs(d.position.x)/Z,ye=Math.abs(d.position.z)/Z,Be=_*ye+h*Te,Je=((_*Te+h*ye)*d.position.y+3.32*Z)/d.position.length();x.right=.52*Be,x.top=.52*Je}else x.right=y.right,x.top=y.top;x.left=-x.right,x.bottom=-x.top,x.updateProjectionMatrix(),d.position.add(d.target.position),d.updateMatrixWorld(!0),d.intensity=9.25*ne,d.color.copy(p).lerp(M,G),s.userData.dirtyShadows=!0}m.color.copy(b),m.groundColor.copy(T);let Ke=U?.23*H:0;for(let Ee of[m.color,m.groundColor])Ee.r=Ee.r*ie.x+Ke,Ee.g=Ee.g*ie.y+Ke*.68,Ee.b=Ee.b*ie.z+Ke*.41;for(let[Ee,k]of E)Ee.intensity=Ae*k;for(let[Ee,{base:k,radiance:Z}]of S)Ee.name==="opal"?Ee.uniforms.lampRadiance.value=U?2.78*Ae:.14*(1-.9*H):Ee.isMeshBasicMaterial?U?Ee.color.copy(k).multiplyScalar(Ae):Ee.color.setRGB(ie.x,ie.y,ie.z).multiplyScalar(Ee.name==="light"?.086:.21):Ee.emissiveIntensity=Z*Ae;w=C,P=U}return s.userData.setLight=O,O}let u=new z(1,.78,.56);return r.copy(u).multiplyScalar(.26).addScalar(.74),{uniforms:{cycle:e,windowLight:t,roomScale:i,cityLight:n},trackCapture:c,bind:l}}var Md=`
  uniform vec4 cycle;
  uniform float cityLight;
  float cityHash(vec2 p) {
    vec3 p3=fract(p.xyx*vec3(.1031,.1030,.0973));
    p3+=dot(p3,p3.yzx+33.33);
    return fract((p3.x+p3.y)*p3.z);
  }
  vec3 evening(vec3 day, float luminance, bool seaSide, vec2 uv, float v) {
    if(cycle.x+cycle.y<.001)return day;
    float horizon=seaSide?.657:.571;
    float skyBand=smoothstep(horizon-.1,horizon+.145,v);
    float air=skyBand*smoothstep(.105,.285,luminance);
    float falloff=exp(-abs(v-horizon)*4.2);
    vec3 amber=mix(vec3(.91,.51,.29),vec3(.32,.389,.64),smoothstep(horizon,horizon+.37,v));
    vec3 late=day*amber+falloff*air*vec3(.671,.235,.07);
    vec3 view=mix(day,late,cycle.x);
    if(cycle.y<.001)return view;
    vec3 city=day*vec3(.019,.038,.082);
    city+=air*vec3(.006,.029,.056);
    city+=falloff*vec3(.076,.044,.021)*(.16+.84*air);
    float mask=1.-smoothstep(horizon+.071,horizon+.18,v);
    if(seaSide)mask*=smoothstep(.455,.521,v);
    // A coarse sample separates the larger form of each facade from
    // lighter window lintels and the narrow shadows just underneath.
    vec3 coarse=seaSide?textureLod(shore,uv,2.75).rgb:textureLod(urban,uv,2.75).rgb;
    float mean=dot(coarse,vec3(.2126,.7152,.0722));
    float windows=smoothstep(.019,.115,abs(mean-luminance));
    vec2 grid=uv*(seaSide?vec2(518.,369.):vec2(558.,232.));
    float rand=cityHash(floor(grid));
    float building=cityHash(floor(grid*vec2(.139,.052)));
    float local=smoothstep(.69,.79,rand+.18*(building-.5));
    float shade=smoothstep(.015,.11,mean);
    // A narrow ledge separates floors. Filter the grille at distance
    // to keep it from shimmering as the viewer turns on the terrace.
    vec2 line=abs(fract(grid)-.5);
    vec2 radius=max(vec2(.01),.51*fwidth(grid));
    vec2 opening=1.-smoothstep(vec2(.416,.29)-radius,vec2(.416,.29)+radius,line);
    float lit=mask*windows*shade*local*(.29+.82*opening.x*opening.y);
    vec3 bulb=mix(vec3(1.,.555,.219),vec3(.58,.78,1.),smoothstep(.79,.93,building));
    city=city*cityLight+bulb*lit*(.41+rand*.83)*mix(.62,1.,cityLight);
    return mix(view,city,cycle.y);
  }`;var i_=[null,"#e4cfb6","#a3b19b","#c8886f","#9bb2c2","#425269"],s_=[null,"#d8b691","#845039","#4b4645"];function au(s,e){let t=new ke(e),n=new ke(s);return n.setRGB(n.r/t.r,n.g/t.g,n.b/t.b)}var r_=au("#cba57d","#a27555"),o_=s_.map(s=>s&&au(s,"#a07e57"));function bd(s,e,t,n){let i=new Map,r=n.plaster?t("plaster"):null,o=t(n.veneer?"veneer":"oak"),a=t(n.planks?"planks":"oak"),c=t("stone"),l=t("marble"),u=[null,{map:a,color:r_,pitch:2.75,sheen:.114,shine:19,kind:-.25},{map:c,color:au("#f6f2ea","#e0ddd7"),pitch:3.37,sheen:.327,shine:56,kind:-.125},{map:l,color:new ke(1.28,1.21,1.18),pitch:2.86,sheen:.4,shine:70,kind:-.125}];function f(m,g,_,h,p,M,v,x){if(g!=="box"||!m.isMeshPhongMaterial)return m;let y=m.name,b;if(y==="floorboards"||y==="stone"&&h<0&&M>10&&x>9?b="floor":y==="white"&&v>.32&&Math.max(M,x)>.2?b="wall":["stone","wood","marble"].includes(y)&&p>9.8&&p<9.86&&v>2.6&&M>1.3?b="panel":(y==="wood"||y==="darkwood")&&h>.06&&Math.max(M,v,x)>.3?b=y:_>e-.7&&p>=4.6&&p<6.6&&["#eae3d6","#d5d9dc","#e8dfd1","#657787","sage"].includes(y)&&(b="cabinet"),!b)return m;let T=b+":"+y;if(i.has(T))return i.get(T).mat;let E=new ft({name:y,color:m.color,map:m.map||o,specular:m.specular,shininess:m.shininess}),{fabric:S,pitch:w,sheen:P}=m.userData,O=new at(m.map?S||0:-2,0,w||1,P||0);return E.userData={...m.userData,finishSurface:O},b==="cabinet"&&(E.userData.fabric=0,E.userData.sheen=.115,delete E.userData.micro),i.set(T,{mat:E,base:m,role:b,original:O.clone()}),E}function d(m=0,g=0,_=0){let h=typeof m=="string"&&/^#[0-9a-f]{6}$/i.test(m)?m:i_[+m],p=u[+g],M=o_[+_];for(let{mat:v,base:x,role:y,original:b}of i.values()){let T=v.userData.finishSurface;if(v.map=x.map||o,v.color.copy(x.color),v.shininess=x.shininess,v.specular.copy(x.specular),T.copy(b),y==="floor"){if(!p)continue;v.map=p.map,v.color.copy(p.color),v.shininess=p.shine,T.set(p.kind,0,p.pitch,p.sheen)}else(y==="panel"||y==="wall")&&h?(v.map=r||o,v.color.set(h),v.shininess=7,v.specular.set(1381396),T.set(r?-1:-2,0,2.3,0)):M&&y!=="wall"&&(y!=="panel"||x.name==="wood")&&(v.map=o,v.color.copy(M),y==="darkwood"&&v.color.multiplyScalar(.52),v.shininess=17,T.set(0,0,1.84,.115))}}return s.userData.setFinish=d,f}function a_(s,e,t,n,i,r){let o=Math.min(12,176/(Math.max(s,e)+1)),a=Math.ceil((s+1)*o),c=Math.ceil((e+1)*o),l=Math.ceil(5.7*o),u=a*l,f=new Uint8Array(u*c),d=new Uint8Array(f.length),m=new z(o/a,o/l,o/c),g=new Gt,_=new Gt(new z(-.5,-.5,-.5),new z(.5,.5,.5)),h=x=>Math.round((x+.5)*o);for(let{shape:x,mat:y,matrices:b}of t.values()){if(x==="leaf"||y.transparent||y.isMeshBasicMaterial)continue;let T=y.userData?.customFabric?x.startsWith("quilt")?48:94:x==="cushion"||x==="pot"||x==="drape"||x==="orb"?128:x==="proxy"?182:255;for(let E of b){g.copy(_).applyMatrix4(E);let{min:S,max:w}=g;if((w.x-S.x)*(w.z-S.z)*(w.y-S.y)<.0012)continue;let P=Math.max(0,h(S.x)),O=Math.min(a,h(w.x)),C=Math.max(0,h(S.y)),U=Math.min(l,h(w.y)),N=Math.max(0,h(S.z)),W=Math.min(c,h(w.z));if(!(P>=O))for(let H=N;H<W;H++)for(let G=C;G<U;G++){let ne=G*a+H*u;f.fill(T,ne+P,ne+O)}}}function p(x,y,b){let T=x.length-2*b;for(let E=b*2;E<T;E++)y[E]=x[E-2*b]+4*x[E-b]+6*x[E]+4*x[E+b]+x[E+2*b]+8>>4}p(f,d,1),p(d,f,a),p(f,d,u);let M=d;if(n.length){M=new Uint8ClampedArray(f.length*4),M.fill(128);for(let x=0;x<f.length;x++)M[x*4]=d[x];for(let{x,y,z:b,k:T,range:E}of n){let S=Math.min(3.8,E),w=Math.max(0,h(x-S)),P=Math.min(a,h(x+S)),O=Math.max(0,h(b-S)),C=Math.min(c,h(b+S)),U=64*.6*T/Math.PI;for(let N=O;N<C;N++){let W=b+.5-(N+.5)/o;for(let H=0;H<l;H++){let G=y+.5-(H+.5)/o,ne=G*G+W*W+.11;if(ne>=S*S)continue;let le=(N*u+H*a+w)*4;for(let pe=w;pe<P;pe++,le+=4){let Ae=x+.5-(pe+.5)/o,ie=Ae*Ae+ne;if(ie>=S*S)continue;let Ke=1-ie*ie/S**4,Ee=U*Ke*Ke/(ie*Math.sqrt(ie));M[le+1]+=Ae*Ee,M[le+2]+=G*Ee,M[le+3]+=W*Ee}}}}}let v=new di(new Uint8Array(M.buffer),a,l,c);return v.format=n.length?nn:Bi,v.minFilter=v.magFilter=Bt,v.unpackAlignment=1,v.needsUpdate=!0,{texture:v,scale:m,light:i&&vd(a,l,c,o,d,t,r)}}function c_(s,e,t,n,i=!1){let{fabric:r,panel:o,pitch:a,micro:c}=s.userData,l=s.userData.sheen??(n&&s.shininess>35?.2:0),u=e.probes&&l>.065&&!o;s.onBeforeCompile=f=>{u&&(Object.assign(f.uniforms,e.probes.uniforms),f.uniforms.metal={value:s.userData.metal||0}),f.uniforms.contactMap={value:e.texture},f.uniforms.volumeScale={value:e.scale},f.uniforms.mirror={value:t},f.uniforms.planOrigin={value:e.origin},e.light&&(Object.assign(f.uniforms,e.study.uniforms),f.uniforms.apertureMap={value:e.light.texture},f.uniforms.solarMap={value:e.light.solar},f.uniforms.apertureScale={value:e.light.scale}),c&&(f.uniforms.microMap={value:c}),f.uniforms.surface={value:s.userData.finishSurface||new at(r||0,o||0,a||1,l||0)};let d=`
      varying vec3 localPoint;
      varying vec3 objectScale;
      varying vec3 surfacePoint;
      uniform vec4 surface;
      uniform vec3 planOrigin;
      uniform vec3 mirror;
    `;f.vertexShader=d+f.vertexShader.replace("#include <begin_vertex>",`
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
    `),f.fragmentShader=d+`
      uniform highp sampler3D contactMap;
      uniform vec3 volumeScale;
      ${u?xd:""}
      ${n?"uniform highp sampler3D apertureMap, solarMap; uniform vec3 apertureScale, roomScale, windowLight; uniform vec4 cycle;":""}
      ${c?"uniform sampler2D microMap;":""}
    `+f.fragmentShader.replace("#include <map_fragment>",i?s.userData.slate?`#include <map_fragment>
              float value=dot(diffuseColor.rgb,vec3(.3,.58,.12));
              diffuseColor.rgb=mix(vec3(.103,.139,.175),vec3(.93,.87,.74),smoothstep(.015,.46,value));
              diffuseColor.rgb+=value*.084;`:"#include <map_fragment>":`
      #ifdef USE_MAP
        // Keep grain and weave at a stable scale on both a bedside table and a floor.
        vec3 ax = abs(normalize(vNormal) * mat3(viewMatrix));
        vec2 uvM = ax.y > max(ax.z,ax.x) ? localPoint.xz :
          (ax.z > ax.x ? localPoint.xy : localPoint.zy);
        vec3 base = texture2D(map,uvM / surface.z).rgb;
        // Explicit stone at -.125 includes bedrooms. Timber at -.25
        // uses the board seams in its texture instead of a grout grid.
        bool slabFloor=surface.x==-.125 || (surface.x==.0 && objectScale.x>10.);
        if(slabFloor && abs(localPoint.y)<.016 && ax.y>.9) {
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
        if(surface.x> -1.5)diffuseColor.rgb *= surface.x<-.5 ? clamp(.87+base*.43,.87,1.14) : base;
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
      vec3 shaft=${n?"windowLight":"vec3(1.)"};
      outgoingLight += shaft * vec3(1.,.9,.78) * surface.w * (strip+.09) * (.15+grazing*grazing) * contact;
      if(surface.x>.5)outgoingLight+=shaft*diffuseColor.rgb*.24*grazing*grazing*contact;
      if(surface.y>.5)diffuseColor.a+=grazing*grazing*.27;
      ${n?`
      // Read local direct and bounced light. The aperture channels come
      // from separate sweeps through the furnished scene on each axis.
      vec3 cell=(localPoint+localNormal*.235+.5)*apertureScale;
      vec4 field=texture(apertureMap,cell);
      float scattered=texture(solarMap,cell).r;
      vec3 daylight=vec3(.813,.941,1.085)*windowLight;
      float clearSky=field.r+field.g;
      vec2 toward=vec2(-localNormal.x,-localNormal.z)+localNormal.yy*.23;
      float energy=dot(field.rg,clamp(.39+.61*toward,0.,1.));
      float broad=1.-.51*smoothstep(.09,.62,field.b);
      float low=smoothstep(.0,.62,localPoint.y);
      float roomAO=mix(.78,1.,low)*broad;
      if(localNormal.y>.78) roomAO=broad;
      vec3 ambient=vec3(.051,.047,.042)*windowLight+daylight*(energy*1.68+clearSky*.32);
      ambient+=(field.a*cycle.z+scattered*cycle.w)*vec3(2.27,1.59,1.02);
      vec3 incident=(roomLight.gba*255.-128.)/64.;
      ambient+=cycle.z*vec3(1.,.835,.655)*max(0.,dot(localNormal,incident));
      // Lower sun reveals the soft pools below the recessed fittings.
      // Reuse the ceiling grid, shading only faces toward a light source.
      if(cycle.y*cycle.z>.001){
        vec2 delta=mod(localPoint.xz-vec2(1.85,1.4)+vec2(1.075,1.375),vec2(2.15,2.75))-vec2(1.075,1.375);
        float height=max(.04,3.1-localPoint.y);
        float facing=max(.0,dot(localNormal,normalize(vec3(-delta.x,height,-delta.y))));
        float cone=1./(1.+dot(delta,delta)/(.14+.17*height*height));
        float pool=cone*cone*facing;
        ambient+=cycle.y*cycle.z*vec3(1.,.687,.412)*(.094+pool*.171);
      }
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
        outgoingLight=mix(outgoingLight,skyRadiance*windowLight*contact,fresnel*gloss*view);
        if(surface.y>.5){
          // Dielectric panels pick up the warm ceiling and the darker
          // floor on opposite sides of the reflected horizon.
          vec3 reflected=mix(vec3(.12,.093,.064),vec3(.56,.475,.385),smoothstep(-.22,.5,refl.y));
          float glint=pow(max(.0,dot(refl,normalize(vec3(-.74,.29,-.53)))),90.);
          outgoingLight=reflected*(windowLight+cycle.z*cycle.y*vec3(.31,.225,.126))+vec3(4.2,3.25,2.15)*glint*cycle.w;
          diffuseColor.a=.048+.82*fresnel;
        }
        // Small warm highlights from the grid of recessed luminaires.
        if (refl.y>.16) {
          vec2 ceiling=localPoint.xz+refl.xz*((3.10-localPoint.y)/refl.y);
          vec2 delta=mod(ceiling-vec2(1.85,1.4)+vec2(1.075,1.375),vec2(2.15,2.75))-vec2(1.075,1.375);
          float spread=1./(1.+dot(delta,delta)*29.);
          outgoingLight+=cycle.z*vec3(1.44,1.11,.74)*surface.w*spread*spread*contact*refl.y;
        }
      }
      ${u?_d:""}
      // Keep linear radiance intact until the display or export transform.
      `:""}
      #include <opaque_fragment>
    `)},s.customProgramCacheKey=()=>(n?"world-interior":"base-interior")+(i?"-uv":"")+(s.userData.slate?"-slate":"")+(u?"-reflection":"")+(c?"-grain":"")+(r?"-soft":"")}function mr(s,e,t,n,i){let r=new Ht;s.add(r);let{u:o,media:a}=n,c=o&&n.estate,l=c&&yd(s);l&&(s.userData.daylight=l.uniforms);let u=c&&o.style,f=n.study,d=o?.sides[0]==="east"?-1:1,m=o?.sides[1]==="south"?-1:1;r.scale.set(d,1,m),r.position.set(d<0?e:0,0,m<0?t:0);let g=(F,Y)=>[d<0?e-F:F,m<0?t-Y:Y],_={},h=[],p=new Map,M=new Map,v=new Map,x=new Ct,y={box:new on,round:new pr(1,1,1,c?2:3,.18),cushion:new on(1,1,1,20,20,2),orb:new Nn(.5,32,18),cyl:new Zn(.5,.5,1,c?24:32),pot:new Zn(.5,.36,1,32),leaf:new Nn(.5,8,7)};if(c){let F=y.drape=new on(1,1,1,1,6,66),Y=F.attributes.position;for(let V=0;V<Y.count;V++){let[J,re,Q]=[Y.getX(V),Y.getY(V),Y.getZ(V)],ue=.5-re,Le=11*Math.PI*Q+.24*Math.sin(21*Q+ue*2),De=.33*Math.cos(Le)+.075*Math.cos(2*Le+.7);Y.setXYZ(V,J*.08+De*(.85+ue*.26),re+.004*ue*ue*Math.sin(Le),Q*(.86+ue*.14))}F.computeVertexNormals()}let b=y.cushion.attributes.position;for(let F=0;F<b.count;F++){let Y=b.getX(F),V=b.getY(F),J=b.getZ(F),re=1-4*Y*Y,Q=1-4*V*V,ue=.07*(1-re*Q)*(Math.sin(36*Y+8*V)*re+Math.sin(30*V+5*Y)*Q),Le=.11+.89*Math.pow(re*Q,.49);b.setXYZ(F,Y*(1-.095*Q),V*(1-.103*re),J*Le*(1+ue))}y.cushion.computeVertexNormals();let T=y.leaf.attributes.position;for(let F=0;F<T.count;F++){let Y=T.getX(F),V=T.getY(F),J=T.getZ(F);T.setXYZ(F,Y*(.98-.45*V),V,J+1.3*Math.abs(Y)+2.7*V*V-.4)}y.leaf.computeVertexNormals();function E(F,Y=a[F]?.file){var V;if(!M.has(F)){let J=F==="weave"||F==="grain",re=n.ultra?4096:1536,Q=c&&(F==="stone"||F==="marble");Q&&(Y="media/light/"+(F==="stone"?"calacatta":"noir")+"-"+re+".webp"),(J||c&&F==="linen")&&(Y="media/light/"+F+".webp");let ue=(V=s.userData).mapsPending||(V.mapsPending=[]),Le;ue.push(new Promise($e=>{Le=$e}));let De=()=>{Le(),i()},be=new yi().load(Y,De,void 0,De);be.colorSpace=J?An:Rt,be.anisotropy=J?2:n.ultra?8:4,["oak","linen","marble","stone"].includes(F)&&(be.wrapS=be.wrapT=Ni),["plaster","veneer","planks"].includes(F)&&(be.wrapS=be.wrapT=fn),(J||Q||c&&F==="linen")&&(be.wrapS=be.wrapT=fn),M.set(F,be)}return M.get(F)}let S=a.veneer?"veneer":"oak",w={wood:[a.veneer?"#e2c5b1":"#f6eee4",S,1.84,.115],darkwood:["#896248",S,1.84,.09],floorboards:["#f5ece5",a.planks?"planks":"oak",2.75,.15],stone:["#f7f6f5","stone",2.35,.16],marble:["#f9f3ee","marble",1.45,.25],cloth:["#fffaf5","linen",.68],sage:["#91a992","linen",.68],rust:["#cd7148","linen",.68],brass:["#b38b57",null,1,.68],white:["#f1eeeb",a.plaster?"plaster":null,2.3],trim:["#2e2928",null,1,.12],glass:["#95bdca",null,1,.68]};if(c){let F={one:["#c5a28d","#724b3c","#fbf6ed","#607676","#c18b4e","#c9a35e","#fff8ed","#efe8e0"],view:["#fff1de","#9e846f","#f7fcff","#668ca6","#465474","#bca47d","#f1f6fa","#e2eef7"],crest:["#d0bfa7","#584841","#fff6e4","#548972","#c97054","#bf8354","#f6efe0","#f3e9da"],sand:["#fae6cd","#805846","#fff6e6","#968775","#c5714b","#c69f6c","#fff8ed","#f7ede0"],jade:["#ba9b86","#694c3c","#fff5e9","#528674","#cd9c5d","#bc9563","#f4f6ef","#f4f4ee"],umber:["#a08377","#513a31","#f2e4d9","#b59879","#b25d3d","#c38f67","#f8efe6","#e6dcd3"]},Y=f?.palette||F[u]||F[c.tower]||F.one;["wood","darkwood","cloth","sage","rust","brass","white","stone"].forEach((V,J)=>{w[V][0]=Y[J]}),w.stone[3]=.26,w.marble[3]=.4,w.marble[2]=2.05,w.stone[2]=2.92,w.velvet=[f?.velvet||{sand:"#fff7e8",jade:"#316456",umber:"#bd7855"}[u]||"#f4ede1","linen",.48]}w.veneer=w.wood;function P(F){if(F.isMaterial)return F;if(!p.has(F)){if(F==="opal"){let ue=new Lt({vertexShader:`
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
              gl_FragColor=vec4(diffuse*(.84+.16*ribs)*lampRadiance*mix(1.,diffuser,step(1.01,lampRadiance)),1.);
              #include <colorspace_fragment>
            }`,uniforms:{lampRadiance:{value:c?2.78:1}}});return ue.name="opal",p.set(F,ue),ue}let[Y,V,J,re]=w[F]||[F],Q=F==="light"?new Dt({color:16773063}):F==="glass"?new ft({color:Y,transparent:!0,opacity:.09,depthWrite:!1,shininess:95}):new ft({color:Y,map:V?E(V):null,shininess:F==="brass"?85:V==="marble"?68:V==="stone"?38:12,specular:F==="brass"?12162654:V==="linen"?526086:2432794});F==="light"&&c&&Q.color.setRGB(6.1,4.73,2.99),Q.userData={fabric:V==="linen"?1:V==="plaster"?-1:0,metal:F==="brass"?.82:0,panel:F==="glass"?1:0,pitch:J,sheen:re},Q.name=F,c&&(V==="linen"||V==="veneer")&&(Q.userData.micro=E(V==="linen"?"weave":"grain")),p.set(F,Q)}return p.get(F)}let O=c&&bd(s,e,E,a);function C(F,Y,V,J,re,Q,ue,Le,De=0,be=0,$e=0){if(Q<=0||ue<=0||Le<=0)return;let q=P(Y),Re=O?O(q,F,V,J,re,Q,ue,Le):q,Fe=F+Re.uuid;v.has(Fe)||v.set(Fe,{shape:F,mat:Re,matrices:[]}),x.position.set(V,J,re),x.rotation.set($e,De,be,"YXZ"),x.scale.set(Q,ue,Le),x.updateMatrix(),v.get(Fe).matrices.push(x.matrix.clone())}let U=(...F)=>C("box",...F),N=(...F)=>C("round",...F),W=(...F)=>C("cyl",...F),H=(...F)=>C("orb",...F);function G(F,Y){y[F]=Y}let ne={isMaterial:!0,uuid:"occlusion-only"};function le(F,Y,V,J,re,Q,ue=0){C("proxy",ne,F,Y,V,J,re,Q,ue)}function pe(F,Y,V,J,re=.21){let[Q,ue]=g(F,Y);h.push([Q-V/2-re,ue-J/2-re,Q+V/2+re,ue+J/2+re])}function Ae(F,Y,V,J,re,Q=-.14){let[ue,Le]=g(Y,V),[De,be]=g(J,re);_[F]={x:ue,z:Le,yaw:Math.atan2(ue-De,Le-be),pitch:Q}}let ie=document.createElement("canvas");ie.width=ie.height=128;let Ke=ie.getContext("2d"),Ee=Ke.createRadialGradient(64,64,0,64,64,64);Ee.addColorStop(0,"rgba(27,18,11,.84)"),Ee.addColorStop(.58,"rgba(30,22,15,.43)"),Ee.addColorStop(1,"rgba(20,10,4,0)"),Ke.fillStyle=Ee,Ke.fillRect(0,0,128,128);let k=new Dt({map:new ns(ie),color:c?0:16777215,opacity:c?.72:1,transparent:!0,depthWrite:!1});function Z(F,Y,V,J,re=.018){U(k,F,re,Y,V,.002,J)}function Te(F,Y,V,J,re=2.9,Q="white"){U(Q,F,re/2,Y,V,re,J),pe(F,Y,V,J),U("wood",F,.062,Y,V+.022,.124,J+.022),Z(F,Y,Math.max(.65,V*1.5),Math.max(.65,J*1.5))}function ye(F,Y,V,J,re,Q=-10){let ue=Q<0?[[0,V]]:[[0,Q-1.1],[Q+1.1,V]];for(let[Le,De]of ue){let be=(Le+De)/2;U("glass",F+(J?be:0),re*.5,Y+(J?0:be),J?De-Le:.01,re-.12,J?.01:De-Le)}for(let Le=0;Le<=Math.round(V/1.5);Le++){let De=Le*V/Math.round(V/1.5);Math.abs(De-Q)<.75||U("trim",F+(J?De:0),re/2,Y+(J?0:De),.058,re,.058)}for(let Le of[.04,re-.08,re-.4])U("trim",F+(J?V/2:0),Le,Y+(J?0:V/2),J?V:.065,.065,J?.065:V)}function Be(F,Y=0,V=.83){if(c){ze();return}let J=Object.fromEntries(F.map((Q,ue)=>["face"+ue,{value:E(Q)}]));J.rise={value:Y},J.vertical={value:V};let re=new dt(new Nn(58,56,28),new Lt({side:$t,depthWrite:!1,uniforms:J,vertexShader:`varying vec3 local;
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
       }`}));re.position.set(e/2,1.6,t/2),re.renderOrder=1,r.add(re)}function ze(){let{tower:F,level:Y,count:V}=c,J=Math.min(1,Math.max(0,(Y-1)/Math.max(1,V-1))),re=o.sides[0]==="west",Q={one:-.035,view:.032,crest:-.065}[F]||0,ue=new dt(new Nn(94,42,26),new Lt({side:$t,depthWrite:!1,uniforms:{cycle:l.uniforms.cycle,cityLight:l.uniforms.cityLight,shore:{value:E("shore","estate/images/sea-wide.webp")},urban:{value:E("cityWide","estate/images/mumbai-wide.webp")},altitude:{value:J},shift:{value:Q},coast:{value:re},midpoint:{value:new z(e*.5,1.6,t*.5)}},vertexShader:`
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
          ${Md}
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
            gl_FragColor=vec4(evening(color,exteriorY,sea,uv,v),1.);
            #include <colorspace_fragment>
          }`}));ue.position.set(e*.5,1.6,t*.5),ue.name="Mumbai panorama",ue.renderOrder=1,r.add(ue)}let Je=34,B=()=>(Je=Je*16807%2147483647)/2147483647;function ve(F,Y,V=1,J=0){C("pot","stone",F,J+V*.24,Y,.45*V,.48*V,.45*V),W("trim",F,J+.022*V,Y,.34*V,.041*V,.34*V),W("brass",F,J+.465*V,Y,.452*V,.01*V,.452*V),W("#45301d",F,J+.48*V,Y,.43*V,.02,.43*V),Z(F,Y,V*.82,V*.82,J+.013);for(let re=0;re<19;re++){let Q=re*2.399,ue=(.08+.25*B())*V,Le=(.33+B()*.49)*V,De=Math.cos(Q)*ue,be=Math.sin(Q)*ue,$e=Math.atan2(ue,Le);W("#465234",F+De*.52,J+.47*V+Le*.52,Y+be*.52,.008*V,Math.hypot(Le,ue)*1.04,.008*V,-Q,-$e),C("leaf",["#45612e","#667d3e","#364c25","#808f53"][re%4],F+De,J+.47*V+Le,Y+be,(.06+.08*B())*V,(.27+.23*B())*V,.018*V,-Q,-$e-.56*B(),B()*.35)}}function ce(F,Y,V=2.9,J=2.15,re=.28){W("brass",F,V-.018,Y,.118,.036,.118),W("trim",F,(V+J)/2,Y,.012,V-J,.012);let Q=u==="umber"?.6:u==="jade"?.275:.41,ue=J-.08+re*Q;W("brass",F,ue+.043,Y,.048,.108,.048),W("brass",F,ue-.002,Y,re*.35,.018,re*.35),H("opal",F,J-.08,Y,re,re*2*Q,re),u==="jade"&&W("brass",F,J-.07,Y,re*1.1,.016,re*1.1),u==="umber"&&W("brass",F,ue-re*.12,Y,re*.64,re*.32,re*.64),W("brass",F,J-.08-re*Q,Y,re*.15,.009,re*.15)}function he(F,Y,V,J=.42){Z(F,Y,V*1.9,V*1.9),W("darkwood",F,J/2,Y,V*.54,J,V*.54);for(let re=0;re<40;re++){let Q=re*Math.PI/20;W("wood",F+Math.cos(Q)*V*.271,J*.51,Y+Math.sin(Q)*V*.271,.029,J*.88,.029)}W("brass",F,.043,Y,V*.57,.034,V*.57),W("marble",F,J,Y,V,.07,V),W("brass",F,J-.035,Y,V*.992,.018,V*.992),pe(F,Y,V*.77,V*.77,.13),c?Z(F-V*.27,Y+.02,.235,.235,J+.037):(U("#ede1c7",F,J+.057,Y,V*.32,.04,V*.26,.26),U("trim",F,J+.08,Y,V*.325,.006,V*.265,.26),U("#b59266",F,J+.098,Y,V*.23,.03,V*.22,.1),U("trim",F,J+.115,Y,V*.237,.005,V*.224,.1),U("brass",F,J+.118,Y,V*.13,.002,V*.018,.1)),W("brass",F-V*.27,J+.046,Y+.02,V*.17,.012,V*.17),W("stone",F-V*.27,J+.108,Y+.02,V*.127,.115,V*.127),W("darkwood",F-V*.27,J+.167,Y+.02,V*.1,.004,V*.1)}function ae(F,Y,V=2.6,J=1){let re=c?"velvet":"cloth";pe(F,Y,V,.94,.13),Z(F,Y,V*1.55,1.8),U("darkwood",F,.13,Y,V-.12,.24,.82),c&&U("brass",F,.143,Y,V-.1,.019,.84),N(re,F,.32,Y,V,.32,.94),N(re,F,.63,Y+J*.39,V,.7,.23);for(let Q of[-1,1])N(re,F+Q*(V/2-.1),.49,Y,.21,.55,.97),N(re,F+Q*(V-.42)/4,.5,Y-J*.07,(V-.44)/2,.19,.75),N(re,F+Q*(V-.42)/4,.78,Y+J*.21,(V-.46)/2,.54,.26,0,0,.14*J),C("cushion",Q===1?"sage":"rust",F+Q*(V/2-.49),.78,Y,.48,.465,.255,-.29*Q*J,.23*Q,-.2*J),(Q===1||V>2.5)&&C("cushion",c?"cloth":Q===1?"rust":"sage",F+Q*(V/2-.705),.705,Y-J*.203,.475,.312,.23,-Q*.31*J,Q*.05,-.23*J)}function Ie(F,Y,V,J,re,Q="west",ue=0){if(U("brass",F,Y,V,J+.07,re+.07,.052,ue),U("white",F+Math.sin(ue)*.04,Y,V+Math.cos(ue)*.04,J,re,.036,ue),c)for(let Le of[-1,1])U("darkwood",F+Le*(J/2+.017)*Math.cos(ue)+Math.sin(ue)*.053,Y,V-Le*(J/2+.017)*Math.sin(ue)+Math.cos(ue)*.053,.032,re+.069,.057,ue),U("darkwood",F+Math.sin(ue)*.053,Y+Le*(re/2+.017),V+Math.cos(ue)*.053,J,.032,.057,ue);U(c?new ft({map:E(Q),color:16775922,specular:1644564,shininess:18,name:"print"}):new Dt({map:E(Q)}),F+Math.sin(ue)*.065,Y,V+Math.cos(ue)*.065,J*.91,re*.88,.008,ue)}function Se(F,Y,V){for(let J=1.85;J<F;J+=2.15)for(let re=1.4;re<Y;re+=2.75)W("trim",J,V-.01,re,.13,.025,.13),W("light",J,V-.024,re,.095,.01,.095)}let Ce=[];function Ye(F,Y,V,J=6,re=6,Q=!1){if(c&&Q){Ce.push({x:F,y:Y,z:V,k:J,range:re});return}let ue=new as(c?16769212:16767917,J*(c?.41:.73),re,c?2:1.7);ue.position.set(F,Y,V),r.add(ue)}let He,L=new z(d,1,m),A=new WeakSet;function j(F,Y=!1){!F?.isMeshPhongMaterial||A.has(F)||(c_(F,He,L,c,Y),A.add(F))}function fe(F){!He||!c||F.traverse(Y=>{if(Y.isMesh)if(Array.isArray(Y.material))for(let V of Y.material)j(V,!0);else j(Y.material,!0)})}function se(){let F=c?.tower==="view"?-8.1:c?.tower==="crest"?-3:-5,Y=new z(-13,c?6.4:6,F);He=a_(e,t,v,Ce,c,Y),He.study=l,He.origin=r.position,c&&n.reflections&&(He.probes=gd(s,e,g,n.ultra),l.trackCapture(He.probes),s.userData.probes=He.probes);for(let q of p.values())j(q);fe(r),p.values().next().value?.addEventListener("dispose",()=>{He.texture.dispose(),He.light?.texture.dispose(),He.light?.solar.dispose();for(let q of M.values())q.dispose()});for(let{shape:q,mat:Re,matrices:Fe}of v.values()){if(q==="proxy")continue;c&&j(Re,Re.name==="print");let Ge=new mi(y[q],Re,Fe.length);Fe.forEach((me,Me)=>Ge.setMatrixAt(Me,me)),Ge.castShadow=!Re.transparent&&!Re.isMeshBasicMaterial,Ge.receiveShadow=!Re.isMeshBasicMaterial,r.add(Ge)}let V=new ro(15201023,16312022,c?.48:1.73);s.add(V);let J=new cs(c?.tower==="view"?16774111:16770497,c?9.25:3.15);J.target.position.set(e/2,c?1.56:0,t/2),J.position.copy(J.target.position).add(Y.clone().multiply(L)),J.castShadow=!0;let re=Math.hypot(Y.x,Y.z),Q=(e*Math.abs(Y.z)+t*Math.abs(Y.x))/re,Le=((e*Math.abs(Y.x)+t*Math.abs(Y.z))/re*Y.y+3.32*re)/Y.length(),De=c?Q*.52:Math.max(e,t)*.82,be=c?Le*.52:De;Object.assign(J.shadow.camera,{left:-De,right:De,bottom:-be,top:be,near:.1,far:42}),J.shadow.mapSize.setScalar(c&&n.ultra?3072:innerWidth<650?1024:2048),c&&(J.shadow.radius=n.ultra?3.15:1.9),J.shadow.bias=c?-75e-6:-18e-5,J.shadow.normalBias=c?n.ultra?.005:.011:n.ultra?.009:.018,s.add(J,J.target);let $e=l&&l.bind({root:r,sun:J,amb:V,batches:v,width:e,depth:t});return{width:e,depth:t,stops:_,blocks:h,setLight:$e}}return{root:r,registerShape:G,texture:E,material:P,occlude:le,adaptModel:fe,box:U,round:N,mesh:C,cyl:W,orb:H,light:Ye,downlights:Se,finish:se,point:g,shade:Z,stop:Ae,block:pe,wall:Te,windowWall:ye,plant:ve,table:he,sofa:ae,environment:Be,art:Ie,fixture:ce}}var Rn=class s extends dt{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new kt;let n=this,i=t.color!==void 0?new ke(t.color):new ke(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,c=t.shader||s.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,u=new hn,f=new z,d=new z,m=new z,g=new nt,_=new z(0,0,-1),h=new at,p=new z,M=new z,v=new at,x=new nt,y=this.camera,b=new tn(r,o,{samples:l,type:En}),T=new Lt({name:c.name!==void 0?c.name:"unspecified",uniforms:mc.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});T.uniforms.tDiffuse.value=b.texture,T.uniforms.color.value=i,T.uniforms.textureMatrix.value=x,this.material=T,this.onBeforeRender=function(E,S,w){if(d.setFromMatrixPosition(n.matrixWorld),m.setFromMatrixPosition(w.matrixWorld),g.extractRotation(n.matrixWorld),f.set(0,0,1),f.applyMatrix4(g),p.subVectors(d,m),p.dot(f)>0===!0&&this.forceUpdate===!1)return;p.reflect(f).negate(),p.add(d),g.extractRotation(w.matrixWorld),_.set(0,0,-1),_.applyMatrix4(g),_.add(m),M.subVectors(d,_),M.reflect(f).negate(),M.add(d),y.position.copy(p),y.up.set(0,1,0),y.up.applyMatrix4(g),y.up.reflect(f),y.lookAt(M),y.far=w.far,y.updateMatrixWorld(),y.projectionMatrix.copy(w.projectionMatrix),x.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),x.multiply(y.projectionMatrix),x.multiply(y.matrixWorldInverse),x.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(f,d),u.applyMatrix4(y.matrixWorldInverse),h.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let O=y.projectionMatrix;v.x=(Math.sign(h.x)+O.elements[8])/O.elements[0],v.y=(Math.sign(h.y)+O.elements[9])/O.elements[5],v.z=-1,v.w=(1+O.elements[10])/O.elements[14],h.multiplyScalar(2/h.dot(v)),O.elements[2]=h.x,O.elements[6]=h.y,O.elements[10]=h.z+1-a,O.elements[14]=h.w,n.visible=!1;let C=E.getRenderTarget(),U=E.xr.enabled,N=E.shadowMap.autoUpdate;E.xr.enabled=!1,E.shadowMap.autoUpdate=!1,E.setRenderTarget(b),E.state.buffers.depth.setMask(!0),E.autoClear===!1&&E.clear(),E.render(S,y),E.xr.enabled=U,E.shadowMap.autoUpdate=N,E.setRenderTarget(C);let W=w.viewport;W!==void 0&&E.state.viewport(W),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return b},this.dispose=function(){b.dispose(),n.material.dispose()}}};Rn.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function Sd(s,e,t,n){let{root:i,point:r,registerShape:o,mesh:a,box:c,cyl:l,texture:u}=e,f=new Vt(1,1,168,24),d=f.attributes.position;for(let M=0;M<d.count;++M){let v=d.getX(M)+.5,x=.5-d.getY(M),y=(v*16+.18*Math.sin(15*v+x*1.7))*Math.PI+x*x*1.24,b=x**8*(.004*Math.cos(y)+.002*Math.sin(v*37)),T=.35*Math.cos(y)+.06*Math.cos(2*y+.5);d.setXYZ(M,(v-.5)*(.86+.14*x)+.013*Math.sin(x*5),.5-x+b,T)}f.computeVertexNormals(),o("voile",f);let m=new Lt({transparent:!0,depthWrite:!1,side:bt,uniforms:{linen:{value:u("linen")},...s.userData.daylight},vertexShader:`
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
      uniform vec3 windowLight;
      uniform vec4 cycle;
      void main() {
        float weave = texture2D(linen,coord*vec2(1.9,4.3)).g;
        float hem = 1.-smoothstep(.018,.021,min(coord.x,1.-coord.x));
        hem += 1.-smoothstep(.039,.041,min(coord.y,1.-coord.y));
        float alpha = 1.-exp(-(.24+.27*weave+.46*hem) / max(.22,facing));
        float exposure = (.88+fullness*.48+facing*.31)*(.94+.19*weave);
        vec3 backlight=vec3(1.18,1.12,1.024)*windowLight;
        vec3 inside=cycle.y*cycle.z*vec3(.18,.13,.089)*(.7+.3*coord.y);
        gl_FragColor=vec4((backlight+inside)*exposure, alpha);
        #include <colorspace_fragment>
      }`});m.forceSinglePass=!0,a("voile",m,1.61,(t-.1)*.5,4.817,1.184,t-.193,.114,Math.PI/2),a("voile",m,1.61,(t-.1)*.5,8.73,1.83,t-.193,.114,Math.PI/2);for(let[M,v]of[[5.4,-1],[7.4,1]]){c("trim",1.564,t/2,M+.044*v,.015,t,.02),c("brass",1.567,t/2,M-.028*v,.006,t,.008),c("trim",1.562,1.052,M,.026,.425,.046);for(let x of[.897,1.207])l("brass",1.599,x,M,.02,.085,.02,0,Math.PI/2);l("brass",1.642,1.052,M,.028,.365,.028),l("darkwood",1.642,1.052,M,.029,.233,.029)}for(let M of[4.29,9.71])c("trim",1.72,t-.16,M,.34,.024,.05);if(!n.reflections)return m;let g=n.ultra?640:320,_=new Rn(new Vt(6,t),{multisample:0,textureWidth:g,textureHeight:g,shader:{name:"Balcony glazing",uniforms:{...Rn.ReflectorShader.uniforms,opening:{value:new Ne(-1.6,.4)}},vertexShader:`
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
        }`}}),[h,p]=r(1.512,7);return _.position.set(h,t/2,p),_.rotation.y=Math.PI/2*i.scale.x,i.scale.x*i.scale.z>0&&_.material.uniforms.opening.value.set(-.4,1.6),_.material.depthWrite=!1,_.material.transparent=!0,_.layers.set(1),_.userData.glazing=!0,_.renderOrder=1,s.add(_),m}function cu(s,e){if(e===Ul)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===or||e===xo){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===or)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var Ec=class extends Qn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new mu(t)}),this.register(function(t){return new gu(t)}),this.register(function(t){return new Tu(t)}),this.register(function(t){return new Eu(t)}),this.register(function(t){return new Au(t)}),this.register(function(t){return new _u(t)}),this.register(function(t){return new vu(t)}),this.register(function(t){return new yu(t)}),this.register(function(t){return new Mu(t)}),this.register(function(t){return new pu(t)}),this.register(function(t){return new bu(t)}),this.register(function(t){return new xu(t)}),this.register(function(t){return new wu(t)}),this.register(function(t){return new Su(t)}),this.register(function(t){return new fu(t)}),this.register(function(t){return new Ru(t)}),this.register(function(t){return new Cu(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=bi.extractUrlBase(e);o=bi.resolveURL(l,this.path)}else o=bi.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new tr(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Rd){try{o[pt.KHR_BINARY_GLTF]=new Iu(e)}catch(f){i&&i(f);return}r=JSON.parse(o[pt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Ou(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let f=this.pluginCallbacks[u](l);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[f.name]=f,o[f.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let f=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(f){case pt.KHR_MATERIALS_UNLIT:o[f]=new du;break;case pt.KHR_DRACO_MESH_COMPRESSION:o[f]=new Pu(r,this.dracoLoader);break;case pt.KHR_TEXTURE_TRANSFORM:o[f]=new Du;break;case pt.KHR_MESH_QUANTIZATION:o[f]=new Lu;break;default:d.indexOf(f)>=0&&a[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function l_(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var pt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},fu=class{constructor(e){this.parser=e,this.name=pt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new ke(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],qt);let f=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new cs(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new as(u),l.distance=f;break;case"spot":l=new ao(u),l.distance=f,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),si(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},du=class{constructor(){this.name=pt.KHR_MATERIALS_UNLIT}getMaterialType(){return Dt}extendParams(e,t,n){let i=[];e.color=new ke(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],qt),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Rt))}return Promise.all(i)}},pu=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},mu=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ne(a,a)}return Promise.all(r)}},gu=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},xu=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},_u=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new ke(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],qt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Rt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},vu=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},yu=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new ke().setRGB(a[0],a[1],a[2],qt),Promise.all(r)}},Mu=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},bu=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new ke().setRGB(a[0],a[1],a[2],qt),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Rt)),Promise.all(r)}},Su=class{constructor(e){this.parser=e,this.name=pt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},wu=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Tu=class{constructor(e){this.parser=e,this.name=pt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Eu=class{constructor(e){this.parser=e,this.name=pt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Au=class{constructor(e){this.parser=e,this.name=pt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Ru=class{constructor(e){this.name=pt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=i.byteOffset||0,l=i.byteLength||0,u=i.count,f=i.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,f,d,i.mode,i.filter).then(function(m){return m.buffer}):o.ready.then(function(){let m=new ArrayBuffer(u*f);return o.decodeGltfBuffer(new Uint8Array(m),u,f,d,i.mode,i.filter),m})})}else return null}},Cu=class{constructor(e){this.name=pt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==Bn.TRIANGLES&&l.mode!==Bn.TRIANGLE_STRIP&&l.mode!==Bn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let u=l.pop(),f=u.isGroup?u.children:[u],d=l[0].count,m=[];for(let g of f){let _=new nt,h=new z,p=new Ln,M=new z(1,1,1),v=new mi(g.geometry,g.material,d);for(let x=0;x<d;x++)c.TRANSLATION&&h.fromBufferAttribute(c.TRANSLATION,x),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,x),c.SCALE&&M.fromBufferAttribute(c.SCALE,x),v.setMatrixAt(x,_.compose(h,p,M));for(let x in c)if(x==="_COLOR_0"){let y=c[x];v.instanceColor=new Oi(y.array,y.itemSize,y.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&g.geometry.setAttribute(x,c[x]);Ct.prototype.copy.call(v,g),this.parser.assignFinalMaterial(v),m.push(v)}return u.isGroup?(u.clear(),u.add(...m),u):m[0]}))}},Rd="glTF",Mo=12,wd={JSON:1313821514,BIN:5130562},Iu=class{constructor(e){this.name=pt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Mo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Rd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Mo,r=new DataView(e,Mo),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===wd.JSON){let l=new Uint8Array(e,Mo+o,a);this.content=n.decode(l)}else if(c===wd.BIN){let l=Mo+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Pu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=pt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let u in o){let f=Nu[u]||u.toLowerCase();a[f]=o[u]}for(let u in e.attributes){let f=Nu[u]||u.toLowerCase();if(o[u]!==void 0){let d=n.accessors[e.attributes[u]],m=gr[d.componentType];l[f]=m.name,c[f]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(f,d){i.decodeDracoFile(u,function(m){for(let g in m.attributes){let _=m.attributes[g],h=c[g];h!==void 0&&(_.normalized=h)}f(m)},a,l,qt,d)})})}},Du=class{constructor(){this.name=pt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Lu=class{constructor(){this.name=pt.KHR_MESH_QUANTIZATION}},Ac=class extends xi{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=i-t,f=(n-t)/u,d=f*f,m=d*f,g=e*l,_=g-l,h=-2*m+3*d,p=m-d,M=1-h,v=p-d+f;for(let x=0;x!==a;x++){let y=o[_+x+a],b=o[_+x+c]*u,T=o[g+x+a],E=o[g+x]*u;r[x]=M*y+v*b+h*T+p*E}return r}},u_=new Ln,Uu=class extends Ac{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return u_.fromArray(r).normalize().toArray(r),r}},Bn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},gr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Td={9728:en,9729:Bt,9984:La,9985:nr,9986:hs,9987:pn},Ed={33071:qn,33648:Ni,10497:fn},lu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Nu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Hi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},h_={CUBICSPLINE:void 0,LINEAR:Qi,STEP:ji},uu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function f_(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new rs({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Wn})),s.DefaultMaterial}function xs(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function si(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function d_(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let f=e[l];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(i=!0),f.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){let f=e[l];if(n){let d=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):s.attributes.position;o.push(d)}if(i){let d=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):s.attributes.normal;a.push(d)}if(r){let d=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):s.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let u=l[0],f=l[1],d=l[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=f),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function p_(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function m_(s){let e,t=s.extensions&&s.extensions[pt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+hu(t.attributes):e=s.indices+":"+hu(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+hu(s.targets[n]);return e}function hu(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Fu(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function g_(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var x_=new nt,Ou=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new l_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new yi(this.options.manager):this.textureLoader=new co(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new tr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return xs(r,a,i),si(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,u]of o.children.entries())r(u,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[pt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(bi.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=lu[i.type],a=gr[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new Xt(l,o,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=lu[i.type],l=gr[i.componentType],u=l.BYTES_PER_ELEMENT,f=u*c,d=i.byteOffset||0,m=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,_,h;if(m&&m!==f){let p=Math.floor(d/m),M="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,v=t.cache.get(M);v||(_=new l(a,p*m,i.count*m/u),v=new Ws(_,m/u),t.cache.add(M,v)),h=new Xs(v,c,d%m/u,g)}else a===null?_=new l(i.count*c):_=new l(a,d,i.count*c),h=new Xt(_,c,g);if(i.sparse!==void 0){let p=lu.SCALAR,M=gr[i.sparse.indices.componentType],v=i.sparse.indices.byteOffset||0,x=i.sparse.values.byteOffset||0,y=new M(o[1],v,i.sparse.count*p),b=new l(o[2],x,i.sparse.count*c);a!==null&&(h=new Xt(h.array.slice(),h.itemSize,h.normalized)),h.normalized=!1;for(let T=0,E=y.length;T<E;T++){let S=y[T];if(h.setX(S,b[T*c]),c>=2&&h.setY(S,b[T*c+1]),c>=3&&h.setZ(S,b[T*c+2]),c>=4&&h.setW(S,b[T*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}h.normalized=g}return h})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return u.magFilter=Td[d.magFilter]||Bt,u.minFilter=Td[d.minFilter]||pn,u.wrapS=Ed[d.wrapS]||fn,u.wrapT=Ed[d.wrapT]||fn,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==en&&u.minFilter!==Bt,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let o=i.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(f){l=!0;let d=new Blob([f],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(f){return new Promise(function(d,m){let g=d;t.isImageBitmapLoader===!0&&(g=function(_){let h=new Yt(_);h.needsUpdate=!0,d(h)}),t.load(bi.resolveURL(f,r.path),g,void 0,m)})}).then(function(f){return l===!0&&a.revokeObjectURL(c),si(f,o),f.userData.mimeType=o.mimeType||g_(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),f});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[pt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[pt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[pt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Ks,dn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Zs,dn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return rs}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[pt.KHR_MATERIALS_UNLIT]){let f=i[pt.KHR_MATERIALS_UNLIT];o=f.getMaterialType(),l.push(f.extendParams(a,r,t))}else{let f=r.pbrMetallicRoughness||{};if(a.color=new ke(1,1,1),a.opacity=1,Array.isArray(f.baseColorFactor)){let d=f.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],qt),a.opacity=d[3]}f.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",f.baseColorTexture,Rt)),a.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,a.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",f.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",f.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=bt);let u=r.alphaMode||uu.OPAQUE;if(u===uu.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===uu.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Dt&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Ne(1,1),r.normalTexture.scale!==void 0)){let f=r.normalTexture.scale;a.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&o!==Dt&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Dt){let f=r.emissiveFactor;a.emissive=new ke().setRGB(f[0],f[1],f[2],qt)}return r.emissiveTexture!==void 0&&o!==Dt&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Rt)),Promise.all(l).then(function(){let f=new o(a);return r.name&&(f.name=r.name),si(f,r),t.associations.set(f,{materials:e}),r.extensions&&xs(i,f,r),f})}createUniqueName(e){let t=At.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[pt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Ad(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],u=m_(l),f=i[u];if(f)o.push(f.promise);else{let d;l.extensions&&l.extensions[pt.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=Ad(new Ut,l,t),i[u]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let u=o[c].material===void 0?f_(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],f=[];for(let m=0,g=u.length;m<g;m++){let _=u[m],h=o[m],p,M=l[m];if(h.mode===Bn.TRIANGLES||h.mode===Bn.TRIANGLE_STRIP||h.mode===Bn.TRIANGLE_FAN||h.mode===void 0)p=r.isSkinnedMesh===!0?new kr(_,M):new dt(_,M),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),h.mode===Bn.TRIANGLE_STRIP?p.geometry=cu(p.geometry,xo):h.mode===Bn.TRIANGLE_FAN&&(p.geometry=cu(p.geometry,or));else if(h.mode===Bn.LINES)p=new Hr(_,M);else if(h.mode===Bn.LINE_STRIP)p=new ts(_,M);else if(h.mode===Bn.LINE_LOOP)p=new Gr(_,M);else if(h.mode===Bn.POINTS)p=new Wr(_,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+h.mode);Object.keys(p.geometry.morphAttributes).length>0&&p_(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),si(p,r),h.extensions&&xs(i,p,h),t.assignFinalMaterial(p),f.push(p)}for(let m=0,g=f.length;m<g;m++)t.associations.set(f[m],{meshes:e,primitives:m});if(f.length===1)return r.extensions&&xs(i,f[0],r),f[0];let d=new Ht;r.extensions&&xs(i,d,r),t.associations.set(d,{meshes:e});for(let m=0,g=f.length;m<g;m++)d.add(f[m]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new kt(ar.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Mi(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),si(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],c=[];for(let l=0,u=o.length;l<u;l++){let f=o[l];if(f){a.push(f);let d=new nt;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Vr(a,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let f=0,d=i.channels.length;f<d;f++){let m=i.channels[f],g=i.samplers[m.sampler],_=m.target,h=_.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,M=i.parameters!==void 0?i.parameters[g.output]:g.output;_.node!==void 0&&(o.push(this.getDependency("node",h)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",M)),l.push(g),u.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(f){let d=f[0],m=f[1],g=f[2],_=f[3],h=f[4],p=[];for(let v=0,x=d.length;v<x;v++){let y=d[v],b=m[v],T=g[v],E=_[v],S=h[v];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();let w=n._createAnimationTracks(y,b,T,E,S);if(w)for(let P=0;P<w.length;P++)p.push(w[P])}let M=new so(r,void 0,p);return si(M,i),M})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let u=l[0],f=l[1],d=l[2];d!==null&&u.traverse(function(m){m.isSkinnedMesh&&m.bind(d,x_)});for(let m=0,g=f.length;m<g;m++)u.add(f[m]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new qs:l.length>1?u=new Ht:l.length===1?u=l[0]:u=new Ct,u!==l[0])for(let f=0,d=l.length;f<d;f++)u.add(l[f]);if(r.name&&(u.userData.name=r.name,u.name=o),si(u,r),r.extensions&&xs(n,u,r),r.matrix!==void 0){let f=new nt;f.fromArray(r.matrix),u.applyMatrix4(f)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let f=i.associations.get(u);i.associations.set(u,{...f})}return i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new Ht;n.name&&(r.name=i.createUniqueName(n.name)),si(r,n),n.extensions&&xs(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,f=c.length;u<f;u++)r.add(c[u]);let l=u=>{let f=new Map;for(let[d,m]of i.associations)(d instanceof dn||d instanceof Yt)&&f.set(d,m);return u.traverse(d=>{let m=i.associations.get(d);m!=null&&f.set(d,m)}),f};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,c=[];Hi[r.path]===Hi.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(a);let l;switch(Hi[r.path]){case Hi.weights:l=Jn;break;case Hi.rotation:l=$n;break;case Hi.translation:case Hi.scale:l=jn;break;default:n.itemSize===1?l=Jn:l=jn;break}let u=i.interpolation!==void 0?h_[i.interpolation]:Qi,f=this._getArrayFromAccessor(n);for(let d=0,m=c.length;d<m;d++){let g=new l(c[d]+"."+Hi[r.path],t.array,f,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Fu(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof $n?Uu:Ac;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function __(s,e,t){let n=e.attributes,i=new Gt;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new z(c[0],c[1],c[2]),new z(l[0],l[1],l[2])),a.normalized){let u=Fu(gr[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new z,c=new z;for(let l=0,u=r.length;l<u;l++){let f=r[l];if(f.POSITION!==void 0){let d=t.json.accessors[f.POSITION],m=d.min,g=d.max;if(m!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(m[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(m[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(m[2]),Math.abs(g[2]))),d.normalized){let _=Fu(gr[d.componentType]);c.multiplyScalar(_)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new gn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Ad(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(let o in n){let a=Nu[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return gt.workingColorSpace!==qt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${gt.workingColorSpace}" not supported.`),si(s,e),__(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?d_(s,e.targets,t):s})}var Rc=new Map,v_=new Ec,y_=["sand","jade","umber","tree","chair","dining","plant","aloe","apple","lemon"],Cd=new Set(["tree","plant","aloe"]),Id=new Set(["sand","jade","umber"]),M_={sand:[[0,.339],[0,-.364],[.443,.339],[.443,-.367]],jade:[[.437,.466],[.41,-.185]],umber:[[.394,.417],[.394,-.411]],dining:[[.386,.432],[.354,-.281]],chair:[[.456,.481],[.397,-.463]]};function Pd(s){if(!Rc.has(s)){let e=s==="sand"?"three-seat":s,t=v_.loadAsync("media/props/"+e+".glb").then(({scene:n})=>{let i=new Gt().setFromObject(n,!0),r=i.getSize(new z),o=i.getCenter(new z);return o.y=i.min.y,Cd.has(s)&&(o.x=o.z=0),{scene:n,size:r,offset:o}}).catch(n=>(console.warn("Unable to load furniture",s,n),Rc.delete(s),null));Rc.set(s,t)}return Rc.get(s)}function b_(){if(typeof window<"u")return Promise.all(y_.map(Pd))}function S_(s,e,t){let n=s==="dining"||s==="jade"||s==="chair",i=s==="lemon"||s==="apple",r=s==="sand"||s==="umber",o=i?4537649:n?3553337:r?1446415:1776150;function a(l){if(!l)return null;let u=l.clone();return u.anisotropy=4,u}let c=new ft({map:a(e.map),normalMap:a(e.normalMap),vertexColors:e.vertexColors,color:e.color,side:e.side,alphaTest:e.alphaTest||0,specular:o,shininess:i?44:n?23:15});return c.name=e.name,e.normalScale&&c.normalScale.copy(e.normalScale),s==="sand"&&(t==="titan"?c.color.setRGB(.082,.174,.365):c.color.setRGB(1.14,.938,.752),c.normalScale.multiplyScalar(.75)),s==="jade"&&(t==="rawat"?c.color.setRGB(.51,1.21,1.88):c.color.setRGB(.81,1.86,1.69)),(s==="dining"||s==="chair")&&c.color.multiplyScalar(1.36),s==="dining"&&t==="jade"&&c.color.setRGB(.84,1.68,1.62),s==="dining"&&t==="titan"&&c.color.setRGB(1.36,2.37,3.95),s==="chair"&&t==="umber"&&c.color.setRGB(1.84,1.1,.76),c.userData={fabric:r?1:0,sheen:n?.084:i?.066:.021},c}function w_(s){let e=new Ht,t=new ft({color:6701865}),n=new ft({color:s==="jade"?3164481:s==="sand"?12958113:7685684});function i(o,a,c,l,u,f,d,m){let g=new dt(o,a);g.position.set(c,l,u),g.scale.set(f,d,m),g.castShadow=g.receiveShadow=!0,e.add(g)}let r=new Nn(.5,12,9);if(Cd.has(s)){i(new Zn(.34,.24,1,16),t,0,.22,0,1,.44,1);let o=new ft({color:5794357});for(let a=0;a<9;a++){let c=a*2.4;i(r,o,.26*Math.sin(c),.66+.09*Math.sin(2*c),.26*Math.cos(c),.33,.54,.28)}}else if(s==="apple"||s==="lemon"){let o=new ft({color:s==="apple"?13060127:15320899});i(r,o,0,.5,0,1,1,1)}else{let o=new pr(1,1,1,2,.13);for(let a of[-.4,.4])for(let c of[-.38,.38])i(o,t,a,.2,c,.07,.4,.07);if(i(o,n,0,.406,0,1,.21,1),i(o,n,0,.72,-.38,1,.56,.22),Id.has(s))for(let a of[-.46,.46])i(o,n,a,.53,0,.08,.39,1)}return e}function Dd({scene:s,root:e,refresh:t,adaptModel:n,lifetime:i,style:r,shade:o,decor:a}){let c=new Map,l=!0;i.addEventListener("dispose",()=>{l=!1});function u(g,_,h,p,M,v,x,y=0,b=0,T=null){let E=new Ht;E.name="furnishing-"+g,E.position.set(_,h,p),E.rotation.set(0,y,b,"YXZ"),E.scale.set(M,g==="sand"?v*.9:v,x),e.add(E),T&&a.show(E,T);let S=Id.has(g)?.17:.118,w=T?a.shadow(T):o;for(let[P,O]of M_[g]||[])for(let C of P?[1,-1]:[1]){let U=C*P*M,N=O*x,W=_+Math.cos(y)*U+Math.sin(y)*N,H=p-Math.sin(y)*U+Math.cos(y)*N;w(W,H,S,S,h+.004),w(W,H,S*1.91,S*1.91,h+.006)}c.has(g)||c.set(g,[]),c.get(g).push(E)}function f(){s.userData.dirtyShadows=!0,e.updateMatrixWorld(!0),t()}async function d(g,_){let h;function p(){if(!(!l||h)){h=w_(g);for(let T of _)T.add(h.clone());f()}}let M=setTimeout(p,160),v=await Pd(g);if(clearTimeout(M),!l)return;if(!v){p();return}let x=new Ht,y=v.scene.clone();y.position.sub(v.offset),x.scale.set(1/v.size.x,1/v.size.y,1/v.size.z),x.add(y);let b=new Map;if(y.traverse(T=>{if(!T.isMesh)return;let E=T.material;b.has(E)||b.set(E,S_(g,E,r)),T.material=b.get(E),T.castShadow=T.receiveShadow=!0}),h){let T=new Set;h.traverse(E=>{E.isMesh&&(T.add(E.geometry),T.add(E.material))});for(let E of T)E.dispose()}for(let T of _)T.clear(),T.add(x.clone()),n(T);if(a)for(let T of b.values())a.fitted(T,g);f()}function m(){s.userData.propsReady=Promise.all([...c].map(([g,_])=>d(g,_)))}return{place:u,fill:m}}var T_=["sand","umber","jade"],Bu=[null,["#39776d","#d7b98d","#82b4a3","#f9f0de"],["#c3744d","#597b80","#dfa578","#fff0d9"],["#e2d0af","#81614c","#738993","#fff9ed"]].map(s=>s?.map(e=>new ke(e))),Ld={sand:.49,jade:.011,umber:.042,dining:.017,chair:.007};function Ud(s,e,t,n){let i=[e,...T_.filter(v=>v!==e)],r=[],o=[],a=0,c=0;function l(v,x){return r.push([v,x]),v.visible=x(i[a],a),v}let u=new Map,f=new Uint8Array(4096*4);for(let v=0;v<64;v++)for(let x=0;x<64;x++){let y=Math.hypot(x-31.5,v-31.5)/32;f[4*(x+64*v)+3]=Math.max(0,155*(1-y*y))}let d=new pi(f,64,64);d.minFilter=d.magFilter=Bt,d.needsUpdate=!0;function m(v){if(!u.has(v)){let x=l(new Dt({map:d,transparent:!0,depthWrite:!1}),v);u.set(v,(y,b,T,E,S)=>n("box",x,y,S,b,T,.002,E))}return u.get(v)}function g(v){o.push(v),v(Bu[c])}function _(v){let x=new at(0,0,0,0);return g(y=>{let b=y?.[v];b?x.set(b.r,b.g,b.b,1):x.set(0,0,0,0)}),x}let h=[];function p(v,x,y){let b=_(y);return h.push(()=>{let T=v.onBeforeCompile,E=v.customProgramCacheKey();v.customProgramCacheKey=()=>E+"-woven",v.onBeforeCompile=(S,w)=>{T.call(v,S,w),S.uniforms.upholsteryDye={value:b},S.uniforms.yarnBase={value:x},S.fragmentShader=`uniform vec4 upholsteryDye; uniform vec3 yarnBase;
`+S.fragmentShader.replace("#include <color_fragment>",`float yarnScale=dot(vColor.rgb, yarnBase)/max(dot(yarnBase,yarnBase),.001);
           float edgeContrast=length(vColor.rgb-yarnScale*yarnBase);
           float dyeWeight=upholsteryDye.a*(1.-smoothstep(.045,.18,edgeContrast));
           diffuseColor.rgb*=mix(vColor.rgb,yarnScale*upholsteryDye.rgb,dyeWeight);`)}}),v}function M(v,x){if(!Ld[x]||!v.map||x==="chair"&&!v.name.includes("pillow"))return;let y=_(x==="chair"||x==="dining"?1:0),b=v.onBeforeCompile,T=v.customProgramCacheKey();v.customProgramCacheKey=()=>T+"-dye-"+x,v.onBeforeCompile=(E,S)=>{b.call(v,E,S),E.uniforms.upholsteryDye={value:y},E.fragmentShader=`uniform vec4 upholsteryDye;
`+E.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
        float weaveEnergy = dot(sampledDiffuseColor.rgb,vec3(.25,.65,.1)) / ${Ld[x]};
        float fabricLight = 2.0 * weaveEnergy / (1.0 + weaveEnergy);
        float trimMask = smoothstep(${x==="dining"?".30,.40":".045,.12"},localPoint.y);
        diffuseColor.rgb = mix(diffuseColor.rgb,upholsteryDye.rgb * fabricLight,upholsteryDye.a*trimMask);`)}}return s.userData.setFurniture=v=>{if(!(!Number.isInteger(v)||!i[v]||v===a)){a=v;for(let[x,y]of r)x.visible=y(i[v],v);s.userData.dirtyShadows=!0,t()}},s.userData.setFabric=v=>{if(!(!Number.isInteger(v)||v<0||v>=Bu.length||v===c)){c=v;for(let x of o)x(Bu[v]);t()}},{looks:i,show:l,woven:p,fitted:M,shadow:m,finish:()=>h.forEach(v=>v())}}var{PI:It,sin:ot,cos:wt,abs:Ei,hypot:Nd,exp:E_,min:_s,max:xr}=Math,Vu=s=>_s(1,xr(0,s)),cn=s=>E_(-s*s),bo=new ke(16775664);function A_(){let e=new Uint8Array(262144),t=new Uint8Array(e.length);for(let r=0;r<256;r++)for(let o=0;o<256;o++){let a=(r*256+o)*4,c=It*r/2+.46*wt(6*It*o/256),l=It*o/2+.38*ot(8*It*r/256),u=ot(r*74*It/256+ot(o*4*It/256))+.65*wt(o*92*It/256),f=ot((Ei(o%32-16)+r)*It/4+.18*u),d=212+6*(wt(c)+wt(l))+23*f+6*u;e[a]=e[a+1]=e[a+2]=_s(255,d),e[a+3]=255;let m=.35*ot(l)+(o%32<16?-.32:.32)*f,g=.35*ot(c)+.32*f,_=127/Nd(m,g,1);t[a]=128+m*_,t[a+1]=128+g*_,t[a+2]=128+_,t[a+3]=255}function n(r){let o=new pi(r,256,256);return o.wrapS=o.wrapT=fn,o.generateMipmaps=!0,o.minFilter=pn,o.magFilter=Bt,o.anisotropy=4,o.needsUpdate=!0,o}let i=new ft({color:16774632,map:n(e),normalMap:n(t),vertexColors:!0,side:bt,specular:1052172,shininess:7});return i.name="print",i.normalScale.setScalar(.48),i.userData={fabric:1,pitch:.27,sheen:.025,customFabric:!0},i}function So(s=!1){let e=[],t=[],n=[],i=[];return{grid(r,o,a,c=!1){let l=e.length/3;for(let u=0;u<=o;u++)for(let f=0;f<=r;f++){let[d,m,g,_=bo,h=1,p,M]=a(f/r,u/o,f,u);if(e.push(d,m,g),s&&n.push(p,M),t.push(_.r*h,_.g*h,_.b*h),!f||!u)continue;let v=l+u*(r+1)+f,x=v-1,y=x-r,b=y-1;c?i.push(b,y,x,x,y,v):i.push(b,x,y,y,x,v)}},build(){let r=new Ut;return r.setAttribute("position",new ct(e,3)),r.setAttribute("color",new ct(t,3)),s&&r.setAttribute("uv",new ct(n,2)),r.setIndex(i),r.computeVertexNormals(),r}}}function zu(s,e,t,n,i){let r=xr(0,t-2.298),o=xr(0,Ei(n)-s*.5+.057),a=Nd(r,o),c=a?r/a:0,l=a?o/a:0,u=2*c*l,f=.123,d=_s(It*.5,a/f),m=xr(0,a-It*.5*f),g=n<0?-1:1,_=e+9*t+ot(6*n),p=.008*(ot(_+3*n)+.57*ot(t*14-8*n+e))+.004*wt(_*2.26+n*8)+.003*ot(t*26+n*16+.4*wt(8*n)),M=o>0?g*(Ei(n)-o+.146*Math.atan2(o,r)+xr(0,2.298-t)):n,v=ot(22*M+e+3*m+.67*ot(7*M))+.44*wt(43*M-3*m),x=ot(17*Math.atan2(r,o)+e),y=p+m*(.083*v+u*(.078*x+.046)),b=(f+i+y)*ot(d)+m*.084,T=.735-f+(f+i+y)*wt(d)-m*(.98+.045*v-.085*u);return[t-r+c*b,T,n+g*(l*b-o)]}function R_(s,e,t,n){let i=So(!0),r=n?84:52,o=s+.805,a=new ke(16184043),c=new ke(16776440),l=new ke(12826532);i.grid(n?64:40,r,(_,h)=>{let p=(h-.5)*(o+.052*ot(6.1*_+t)+.019*wt(21*_)),M=.822+1.928*_+.012*wt(p*6+t)+.017*_*ot(12*p+2*t),v=Ei(ot((M-.9+.009*ot(p*8))*8.85)),x=Ei(ot((p+.008*wt(M*8))*9.1)),y=Math.pow(v*x,.58),b=.35*cn((M-1.29)/.065),T=.32*cn((M-1.917-.05*p)/.367),E=cn(x/.145)+cn(v/.145),S=zu(s,t,M,p,.031*y-.004*E-.028*cn((M-.824)/.08)),w=.14*E+b+T+.16*Ei(2*h-1)**7;return[...S,a,.93+.16*y-w,M*7,p*7]});let u=[[.783,-.062],[.772,-.012],[.788,.018],[.82,.036],[.885,.05],[.976,.052],[1.045,.047],[1.134,.048],[1.177,.046],[1.185,.044],[1.194,.046],[1.245,.047],[1.274,.043],[1.29,.032],[1.284,.019],[1.264,.004]];i.grid(u.length-1,r,(_,h,p)=>{let M=(h-.5)*(o+.024),[v,x]=u[p],y=v+.018*wt(6*M+t)+.016*ot(3*M)+.003*ot(17*M),b=(.007*wt(17*M+4*_)+.003*ot(36*M+5*_))*ot(It*_);return[...zu(s,t,y,M,x+b),p===9?l:c,1-.4*cn((y-.815)/.147)-.32*cn((y-1.27)/.03)*Vu((p-12)/3),_*4.2,M*7]});let f=new ke(e),d=f.clone().lerp(bo,.35),m=n?44:30;function g(_,h,p=0){let M=(h-.5)*(o+.224+.03*wt(11*_+t))+.017*ot(8*_),v=1.57+.646*_+.056*M+.04*ot(4*M+t)+.019*ot(8*M-_*2)+(_<.5?1:-1)*p*.013,x=_s(_,1-_),y=ot(27*_+M*3.5+.5*wt(M*8))+.48*wt(45*_-M*3.7),b=.008*y+.006*wt(15*_+M*4),T=.014*cn((x-.042)/.045),E=_s(h,1-h),S=E<.07&&(E<.021||E>.054)||Ei(x-.067)<.012,w=.026*cn((_-.38-.09*ot(4*M+t))/.065)*cn((M-.45)/.68),P=.053+T+b+w-.026*cn(x/.027)-p*.047;return[...zu(s,t,v,M,P),S?d:f,1.03+.06*y-.25*cn(x/.03)-.13*cn((x-.084)/.028)-p*.44,_*2.49+(_<.5?-1:1)*p*.15,M*3.85]}i.grid(m+2,r,(_,h,p)=>{let M=(p-1)/m;return g(Vu(M),h,M<0||M>1?1:0)});for(let _ of[0,1]){let h=n?54:36;for(let p=0;p<h;p++){let M=(p+.5)/h,[v,x,y]=g(M,_),b=t+p*2.378,T=_s(x-.052,.069+.009*wt(b)),E=n?2:1;for(let S=0;S<E;S++){let w=S*It+b;i.grid(1,4,(P,O)=>{let C=(n?.005:.008)*(1.16-.54*O);return[v+(P-.5)*C+O*(.007*wt(b)+.005*ot(w+O*3)),x-O*T,y+O*(.006*wt(w+O*4)+(_?1:-1)*.011),d,.86+.13*wt(w+O*5),P*.036,O*.51]})}}}return i.build()}function ku(s,e,t){let n=So(!0),i=new ke(s),r=i.clone().lerp(bo,.31),o=t?32:22;for(let a of[-1,1])n.grid(o,o,(c,l,u,f)=>{let d=ot(It*(c-.5)),m=ot(It*(l-.5)),g=_s(u,f,o-u,o-f),_=1-d*d,h=1-m*m,p=Math.pow(_*h,.34),M=(ot(d*17+3*m+e)+.44*ot(d*28-m*6))*_*(1-h)**3+(wt(m*16-5*d+e)+.38*ot(24*m+3*d))*h*(1-_)**3,v=cn((d-.33*ot(e)-.19*h)/.092)*cn((m-.85)/.4),x=(d*m)**6,y=.086*M-.096*v+.024*ot(d*4+e)*wt(m*7),T=(g===1?.018:g===2?.031:p*(.49+y-.043*m))*a+.033*m*m+.041*ot(4*d+e)*m,E=m*(.5-.029*_-.042*x)+.016*ot(d*3+e)+.012*M-.033*v,S=d*(.5-.028*h-.041*x)+.009*M;return[T,E,S,g<2?r:i,(g===2?.57:1)*(1+.131*M-.24*cn(l/.23)-.21*v),1.73*d,1.42*m]},a===-1);return n.build()}function C_(){let s=So(!0),e=new ke(9864305);return s.grid(36,32,(t,n)=>{let i=It*Vu((n-.38)/.17),r=xr(0,.38-n,n-.55)*1.28,o=ot(23*t+ot(6*r))+.29*wt(43*t+r),a=wt(i)*(.026+.007*o)-r*(.023*o+.022),c=ot(i)*.029-r-.01*o*r,l=(t-.5)*(.411+.086*r)+.006*ot(r*9);return[a,c,l,n===.875||n===.9375?e:bo,.96+.07*o,t*2,n*5]}),s.build()}function I_(){let s=So(),e=new ke(16772557);return s.grid(104,8,(t,n,i)=>{let r=2*It*t,o=.167-.052*n-.008*(i%2);return[o*wt(r),.189*(n-.5),o*ot(r),e,.91-.18*(i%2)+.16*ot(n*It)]}),s.build()}function P_(){let s=So(),e=[[.002,0],[.52,.001],[.66,.013],[.75,.035],[.84,.12],[.95,.36],[.989,.66],[1,.95],[.994,.993],[.982,1],[.967,.988],[.955,.949],[.949,.725],[.924,.54],[.882,.365],[.773,.26],[.626,.201],[.414,.163],[.091,.124],[.066,.04]];return s.grid(64,e.length-1,(t,n,i,r)=>{let[o,a]=e[r],c=2*It*t,l=1/Math.pow(Ei(wt(c))**3+Ei(ot(c))**3,1/3),u=r<=5?.77+.23*a:r>12?1-.32*(1-a):1;return[o*l*wt(c)*.5,a-.5,o*l*ot(c)*.5,bo,u]}),s.build()}function Fd({registerShape:s,mesh:e,cyl:t,box:n,steel:i,ultra:r}){let o=A_(),a=new Dt({vertexColors:!0,side:bt}),c=new ft({color:16776699,vertexColors:!0,side:bt,shininess:92,specular:13093574});c.userData.sheen=.35;let l=new Map;function u(_,h,p,M,v,x,y=1,b=1,T=1,E=0,S=0,w=0){if(!l.has(_)){let C=h();C.computeBoundingBox();let U=C.boundingBox.getSize(new z),N=C.boundingBox.getCenter(new z);C.translate(-N.x,-N.y,-N.z),C.scale(1/U.x,1/U.y,1/U.z),s(_,C),l.set(_,{size:U,centre:N})}let{size:P,centre:O}=l.get(_);e(_,p,M+O.x*y,v+O.y*b,x+O.z*T,P.x*y,P.y*b,P.z*T,E,S,w)}function f(_,h,p,M,v,x,y){u(_,()=>new gi(new Kn(h.map(([b,T,E])=>new z(b,T,E))),28,p,10),M,v,x,y)}function d(_,h,p,M){t("brass",_,p-.021,h,.135,.042,.135),t("trim",_,(M+p)*.5,h,.009,p-M,.009),t("brass",_,M+.096,h,.047,.116,.047),t("brass",_,M+.095,h,.231,.007,.231),t("brass",_,M-.095,h,.333,.007,.333),t("light",_,M-.099,h,.319,.003,.319),u("pleats",I_,a,_,M,h)}function m(_,h,p,M){let v=p===1,x=v?1.24:p===1.93?2.13:4.2+M%13*.22;u("quilt"+p+"-"+M,()=>R_(p,M,x,r),o,_,0,h);let y=v?.72:p*.47;for(let b of v?[0]:[-1,1]){let T=b*p*.243;u("down",()=>ku(16775925,0,r),o,_+.51,.887+.009*b,h+T,.286,.623,y,.043*b,.226+.017*b,.037*b+.027),u("square"+M,()=>ku(M,1.1,r),o,_+.752,.868-.011*b,h+T*.86,.242,.502,y*.724,-.088*b,.254-.039*b,-.077*b+.045)}v||u("lumbar",()=>ku(12756355,2.72,r),o,_+1.01,.88,h-.027,.206,.284,.677,-.09,.195,.054)}function g(_,h,p,M,v,x){u("glazed",P_,c,h,.899,9.565,.524,.144,.351),t(i,h,.85,9.565,.047,.014,.047),t("brass",h,.834,9.795,.065,.012,.065),t("brass",h-.087,.892,9.794,.043,.128,.043),t("brass",h-.087,.963,9.786,.014,.069,.014,0,0,It/2),f("tap",[[0,0,0],[0,.25,0],[0,.297,-.015],[0,.33,-.055],[0,.333,-.14],[0,.31,-.184],[0,.256,-.197]],.016,"brass",h,.835,9.795),t("brass",h,1.09,9.598,.037,.03,.037),t(i,h,1.075,9.598,.029,.005,.029);for(let y of[-1,1])t("brass",p+.041,1.365,8.648+y*.25,.024,.106,.024,0,It/2),t("brass",p+.071,1.365,8.648+y*.25,.059,.018,.059,0,It/2);t("brass",p,1.365,8.648,.022,.565,.022,0,0,It/2),u("railTowel",C_,o,p,1.365,8.648),f("handshower",[[.182,.994,.109],[.253,.639,.162],[.276,.473,.07],[.235,.651,-.141],[.205,1.074,-.208],[.226,1.418,-.21]],.009,i,_,0,M),t("brass",_+.223,1.53,M-.21,.032,.242,.032),t("brass",_+.228,1.672,M-.21,.108,.034,.108,0,It/2),t(i,_+.247,1.672,M-.21,.097,.008,.097,0,It/2),t("brass",_+.139,1.552,M-.21,.038,.175,.038,0,It/2);for(let y of[-1,1])t("brass",_+.119,1.039,M+.079*y,.048,.093,.048,0,It/2);for(let y=-8;y<=8;y++)n("trim",x+y*.024,.081,v-.174,.014,.003,.014);for(let y=-3;y<=3;y++)for(let b=-3;b<=3;b++)y*y+b*b<=10&&n("brass",x+y*.04,2.179,M+b*.04,.008,.009,.008)}return{bed:m,bath:g,pendant:d}}function Od(s,e,t){let{u:n,f:i,estate:r}=e,o=n.width,a=i.ceiling,c=r&&ld(r.tower,n.plan),l=c?.style==="titan",u=c?.style==="rawat",f=c?.style==="contours",{root:d,material:m,texture:g,point:_,box:h,round:p,mesh:M,registerShape:v,orb:x,cyl:y,art:b,sofa:T,table:E,plant:S,occlude:w,adaptModel:P,fixture:O,stop:C,wall:U,block:N,windowWall:W,shade:H,environment:G,light:ne,downlights:le,finish:pe}=mr(s,o,10,{...e,study:c},t),Ae=D=>{let[R,X,ee,xe]=D.rect;return[n.sides[0]==="west"?R:o-R-ee,n.sides[1]==="north"?X:10-X-xe,ee,xe]},ie=D=>Ae(n.rooms.find(R=>R.id===D)),Ke=ie("dining")[0],Ee=Ke-1.5,k=r&&Ee>5.5,Z=r&&n.style==="jade",Te=r&&n.style==="umber",ye=new ft({color:9670020,specular:16446686,shininess:42}),Be=r&&typeof window<"u"&&Ud(s,n.style,t,M),ze=Be?Dd({decor:Be,scene:s,root:d,refresh:t,adaptModel:P,lifetime:ye,style:c?.style||n.style,shade:H}):null;r&&(v("handle",new er(.4,.086,9,28)),v("relief",new er(.49,.009,10,64)));function Je(D,R,X=1,ee=0){if(!ze)return S(D,R,X,ee);let xe=X>1.2,ge=X<.48,Ue=xe?"tree":ge?"aloe":"plant",_e=X*(xe?1.22:ge?1.02:1.08),K=_e*(xe?.46:ge?.61:.78);ze.place(Ue,D,ee,R,K,_e,K,D*1.3-R*.81);let we=X*(xe?.39:ge?.55:.53),Ve=_e*(ge?.48:.36);w(D,ee+Ve*.5,R,we*.82,Ve,we*.82),H(D,R,we*1.83,we*1.83,ee+.006)}let B=new ft({color:16184558,specular:14606297,shininess:96,side:bt}),ve=new ft({color:9214364,specular:4870741,shininess:12}),ce=new ft({color:2434858,specular:9144442,shininess:42});ye.userData={metal:.89,sheen:.61},ve.userData={metal:.94,sheen:.54},ce.userData={sheen:.48},B.userData={sheen:.36};let he=new Map;function ae(D,R,X,ee,xe,ge,Ue){let _e=he.get(D);_e||(_e=new Qs(D.map(([we,Ve])=>new Ne(we,Ve)),36),he.set(D,_e));let K=new dt(_e,B);K.position.set(R,X,ee),K.scale.set(xe,ge,Ue),K.castShadow=K.receiveShadow=!0,d.add(K)}let Ie=[[0,0],[.32,0],[.38,.06],[.44,.24],[.49,.68],[.5,.96],[.49,1],[.468,1],[.455,.94],[.436,.65],[.4,.37],[.33,.22],[.22,.15],[0,.14]],Se=[[0,0],[.36,0],[.5,.85],[.495,1],[.36,.35],[0,.35]],Ce=[];function Ye(D,R,X,ee=0,xe=3){let ge=r&&typeof window<"u";if(ge&&!Ce.length)for(let[Ue,_e,K]of[["Bombay","ARCHITECTURE","#20302f"],["FORM","STUDIES IN STONE","#783d27"],["Garden","BOTANICAL PLATES","#364940"]]){let we=document.createElement("canvas");we.width=384,we.height=512;let Ve=we.getContext("2d");Ve.fillStyle=K,Ve.fillRect(0,0,384,512),Ve.strokeStyle="#d9be92",Ve.fillStyle="#efe0c6",Ve.textAlign="center",Ve.lineWidth=2,Ve.strokeRect(28,23,336,466),Ve.font="60px Georgia, serif",Ve.fillText(Ue,196,132),Ve.font="14px sans-serif",Ve.fillText(_e,196,175);for(let Tt=0;Tt<16;Tt++)Ve.beginPath(),Ve.ellipse(196,320,72,93,Tt*Math.PI/16,0,Math.PI*2),Ve.stroke();let et=new ns(we);et.colorSpace=Rt,et.anisotropy=4,d.scale.x*d.scale.z<0&&(et.repeat.x=-1,et.offset.x=1),Ce.push(new ft({name:"print",map:et,shininess:17,specular:1512724}))}H(D,X,.444,.43,R+.0018);for(let Ue=0;Ue<xe;Ue++){let _e=ee+[0,-.092,.083][Ue],K=.216-Ue*.009,we=.289-Ue*.015,Ve=R+.03*Ue,et=["trim","rust","sage"][Ue];h(et,D,Ve+.0015,X,K,.003,we,_e),h("#e0d4bc",D,Ve+.015,X,K-.009,.024,we-.008,_e),h(et,D-(K/2-.002)*Math.cos(_e),Ve+.015,X+(K/2-.002)*Math.sin(_e),.005,.026,we,_e),h(ge?Ce[Ue]:et,D,Ve+.0285,X,K,.003,we,_e)}}function He(D,R,X,ee,xe=.19){y(ee,D,R+.4*xe,X,.07,xe*.8,.07),y("brass",D,R+xe*.9,X,.035,xe*.2,.035),y("cloth",D,R+xe*.43,X,.071,xe*.33,.071)}function L(D,R,X,ee,xe,ge=0,Ue=!1){for(let[_e,K,we]of[[0,"brass",0],[.022,"light",.036],[.04,ve,.061]]){if(Ue){y(K,D+Math.sin(ge)*_e,X,R+Math.cos(ge)*_e,ee-we,.036,ee-we,ge,0,Math.PI/2);continue}h(K,D+Math.sin(ge)*_e,X,R+Math.cos(ge)*_e,ee-we,xe-we,.036,ge)}if(e.reflections){let _e=e.ultra?1024:512,K=new Rn(Ue?new qr((ee-.068)/2,80):new Vt(ee-.068,xe-.068),{clipBias:.002,textureWidth:_e,textureHeight:_e,multisample:0,color:7764087}),[we,Ve]=_(D+Math.sin(ge)*.061,R+Math.cos(ge)*.061);K.position.set(we,X,Ve),K.rotation.y=Math.atan2(Math.sin(ge)*d.scale.x,Math.cos(ge)*d.scale.z),K.layers.set(1),K.visible=!1,s.add(K)}}let A=Fd({registerShape:v,mesh:M,cyl:y,box:h,steel:ye,ultra:e.ultra}),j={west:"east",east:"west",north:"south",south:"north"};if(G([n.sides[1],j[n.sides[0]],j[n.sides[1]],n.sides[0]],(i.level-5)*.024),h("stone",o/2,-.09,5,o,.18,10),r&&e.reflections){let D=e.ultra?768:448,R=new Rn(new Vt(o-1.54,5.94),{textureWidth:D,textureHeight:D,multisample:0,shader:{name:"Honed marble",uniforms:Rn.ReflectorShader.uniforms,vertexShader:`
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
          }`}}),[X,ee]=_((o+1.54)/2,7);R.position.set(X,.001,ee),R.rotation.x=-Math.PI/2,R.layers.set(1),R.material.transparent=!0,R.material.depthWrite=!1,R.userData.marble=!0,R.renderOrder=-1,s.add(R)}if(!r){for(let D=.5;D<o;D+=1.18)h("#b5a18d",D,.001,5,.006,.002,10);for(let D=0;D<10;D+=1.18)h("#b5a18d",o/2,.001,D,o,.002,.006)}h("white",o/2,a+.06,5,o,.12,10),U(o,5,.14,10,a),U(o/2,10,o,.14,a),le(o,10,a);for(let D=0;D<12;D++)h("wood",.0625+D*.125,.013,7,.12,.024,6);if(r){let D=X=>-.52*(1-((X-7)/3)**2);for(let X=0;X<24;X++){let ee=4+X*6/24,xe=4+(X+1)*6/24,ge=(D(ee)+D(xe))/2,Ue=(ee+xe)/2,_e=Math.hypot(D(xe)-D(ee),xe-ee),K=Math.atan2(D(xe)-D(ee),xe-ee);h("glass",ge+.045,.585,Ue,.017,1.079,_e,K),h("trim",ge+.045,1.14,Ue,.047,.039,_e+.002,K),h("trim",ge+.045,.061,Ue,.071,.087,_e+.003,K),h("stone",ge-.016,-.081,Ue,.079,.177,_e+.006,K),X%4===0&&h("trim",D(ee)+.045,.588,ee,.03,1.106,.032)}h("trim",.045,.588,10,.03,1.106,.032);for(let X=0;X<96;X++){let ee=4+(X+.5)/16,xe=D(ee);h("wood",xe/2,.013,ee,-xe+.006,.024,.0624),h("stone",xe/2,-.09,ee,-xe,.18,.0625)}}else{h("glass",.05,.57,7,.025,1.14,6),h("trim",.05,1.14,7,.05,.048,6);for(let D=4;D<=10;D+=1.5)h("trim",.05,.57,D,.035,1.14,.035)}if(Je(.55,4.56,1.42,.026),Je(.51,9.44,1.18,.026),N(.55,4.56,.58,.58,.12),N(.51,9.44,.48,.48,.12),ze)ze.place("chair",.81,.026,8.4,.71,.885,.796,Math.PI+.096),w(.81,.39,8.4,.54,.142,.65),w(.81,.62,8.69,.53,.39,.125);else{for(let D=0;D<9;D++)h("wood",.81,.31,8.4+(D-4)*.073,.74,.06,.062);for(let D of[-1,1]){for(let R of[-1,1])h("darkwood",.81+D*.325,.31,8.4+R*.27,.045,.57,.045);h("wood",.81+D*.325,.59,8.4,.073,.062,.73)}p("cloth",.81,.414,8.37,.61,.157,.62),p("sage",.81,.66,8.7,.62,.52,.124,0,0,.15)}H(.81,8.4,1.2,1.25,.027),N(.81,8.4,.73,.74,.11),y("brass",.59,.25,7.69,.045,.46,.045),y("brass",.59,.04,7.69,.24,.026,.24),y("stone",.59,.47,7.69,.435,.036,.435),y(B,.59,.545,7.69,.099,.112,.099),y("darkwood",.59,.602,7.69,.084,.005,.084),N(.59,7.69,.4,.4,.08),W(1.5,4,6,!1,a,2.45);let fe;if(r){fe=Sd(s,{root:d,point:_,registerShape:v,mesh:M,box:h,cyl:y,texture:g},a,e),N(1.5,4.7,.11,1.4),N(1.5,8.7,.11,2.6);for(let D of[4.13,9.87])h("stone",1.5,a/2,D,.24,a,.26);for(let D of[1.46,1.54])h("brass",D,.028,7,.012,.019,6);h("white",1.72,a-.074,7,.51,.146,6),h("darkwood",1.95,a-.155,7,.04,.025,6);for(let D of[5.57,8.43]){h("trim",1.979,a-.069,D,.016,.068,2.23);for(let R of[.049,.067,.085])h("white",1.989,a-R,D,.016,.006,2.208);for(let R=-2;R<=2;R++)h("trim",1.998,a-.066,D+R*.427,.009,.061,.009)}M("drape","cloth",1.72,(a-.14)/2,4.61,.27,a-.17,1.03),M("drape","cloth",1.72,(a-.14)/2,9.33,.27,a-.17,1.21)}else U(1.5,4.7,.11,1.4,a),U(1.5,8.7,.11,2.6,a);for(let D of[5.4,7.4])h("trim",1.5,a/2,D,.1,a,.076);if(!r)for(let D of[4.12,7.66,9.83])for(let R=0;R<9;R++)y("cloth",1.63+Math.sin(R*1.5)*.054,a/2,D+(D>9?-1:1)*R*.075,.122,a-.06,.135);C("balcony",.86,6.9,-3,5.08,-.12),C("balcony-view",.56,6.35,-6,6.35,-.09),C("living-view",1.94,6.4,-4,6.4,-.08);let se=1.5+Ee/2,F=k?Ee-.86:Ee-.38;if(r&&!Z){let D=k?3.04:2.74;h("cloth",se,.008,8.14,F,.014,D);let R=new Vt(1,1,90,46),X=R.getAttribute("uv"),ee=R.getAttribute("position");for(let Ue=0;Ue<X.count;Ue++){let _e=X.getX(Ue),K=X.getY(Ue);ee.setZ(Ue,(91e-5*Math.sin(43*_e+7*K)+66e-5*Math.cos(57*K-21*_e))/.012),X.setXY(Ue,.033+.934*K,.014+.972*_e)}R.computeVertexNormals();let xe=g("carpet-fiber","media/light/weave.webp");xe.wrapS=xe.wrapT=fn,xe.repeat.set(6,11),xe.colorSpace=An;let ge=new ft({name:"print",map:g("rug","media/light/carpet446999.webp"),color:Te?12043966:15391951,normalMap:xe,normalScale:new Ne(.26,.26),specular:1512465,shininess:9});ge.userData.fabric=1,ge.userData.slate=l,v("rug",R),M("rug",ge,se,.017,8.14,F,D,.012,0,0,-Math.PI/2);for(let Ue of[-1,1]){let _e=se+Ue*(F/2+.019);for(let K=0;K<125;K++){let we=8.14+(.5-K/124)*(D-.02);h("cloth",_e,.011,we,.051+.016*Math.sin(K*3.17),.005,.011,.086*Math.cos(K*.72))}}}else{h("cloth",se,.008,8,Ee-.25,.014,3.42);for(let D of[-1,1])for(let R of[.12,.155,.24])h("sage",se+D*((Ee-.25)/2-R),.016,8,.016,.001,3.42-2*R),h("sage",se,.016,8+D*(1.71-R),Ee-.25-R*2,.001,.016)}let Y=r?3.03:se,V=r?2.84:Ee-.38;h("wood",Y,.378,4.238,V,.316,.34),h("marble",Y,.55,4.238,V+.03,.036,.356);for(let D=1;D<4;D++)h("trim",Y+(D-2)*V/4,.378,4.41,.008,.32,.006);h("trim",Y,1.267,4.105,1.527,.875,.083),h(ce,Y,1.267,4.151,1.49,.837,.018),p("trim",Y,.603,4.307,.9,.072,.102),Ye(Y-(V-.57)*.42,.57,4.24,.15),Je(Y+(V-.57)*.42,4.245,.41,.568),N(Y,4.237,V+.03,.36,.16);let J=Math.min(Ee-.26,2.92),re=ze&&pd({mesh:M,registerShape:v,cyl:y,texture:g,material:m,decor:Be,ultra:e.ultra,titan:l,umber:Te,jade:Z});if(ze){let D=Math.min(J,Te?2.8:Z?2.64:2.59);N(se,9.23,J,.94,.13);for(let R of Be.looks){let[X,ee]={sand:[2.59,1.106],umber:[2.8,1.116],jade:[2.64,.97]}[R];ze.place(R,se,.015,9.23,Math.min(J,X),ee,.962,Math.PI,0,xe=>xe===R)}H(se,9.23,D*1.46,1.74);for(let R of[-1,1])H(se+R*D*.344,9.23,D*.79,1.32);H(se,9.29,D*1.27,1.17,.021),w(se,.336,9.23,D*.94,.253,.82),w(se,.693,9.588,D*.86,.48,.131),re.pillows(se,Math.min(D,2.64))}else T(se,9.23,J);if(k&&!Z?ud({mid:se,registerShape:v,mesh:M,block:N,cyl:y,shade:H,ceramic:ae,plate:Se,porcelain:B,steel:ye,titan:l}):E(se,7.96,Math.min(.98,Ee*.32)),r&&(Be||n.style==="sand")&&hd({mid:se,mesh:M,registerShape:v,texture:g,titan:l,shade:H,decor:Be}),r){Ye(se,.455,7.96,.53,2);let D=se+.292;H(D,7.95,.255,.25,.457),x("stone",D,.543,7.95,.145,.191,.145),y("brass",D,.639,7.95,.052,.065,.052);for(let R=0;R<11;R++){let X=R*2.4,ee=.27+.106*Math.sin(R*1.74)+.064*Math.cos(R*.78),xe=Math.cos(X)*(.11+.006*R),ge=Math.sin(X)*(.11+.006*R),Ue=K=>[D+xe*K*K,.652+ee*K,7.95+ge*K*K],_e=Ue(0);for(let K=1;K<=6;K++){let we=K/6,Ve=Ue(we),et=Ve[0]-_e[0],Tt=Ve[2]-_e[2],jt=Ve[1]-_e[1];if(y("#575738",Ve[0]-et/2,Ve[1]-jt/2,Ve[2]-Tt/2,.0037,Math.hypot(et,Tt,jt)+.002,.0037,-X,-Math.atan2(Math.hypot(et,Tt),jt)),K>1){let Qt=X+(K%2?1.24:-1.24),vn=1-.52*we;M("leaf",["#4d6245","#748467","#536d4e"][(R+K)%3],Ve[0]+Math.cos(Qt)*.032*vn,Ve[1]+.012,Ve[2]+Math.sin(Qt)*.032*vn,.046*vn,.082*vn,.013,-Qt,-1.18,.17)}_e=Ve}if(R%3!==1)for(let K=0;K<9;K++){let we=K*2.4,Ve=.006+.018*(K/8);x(K%2?"#f1e6ba":"#fff1db",_e[0]+Ve*Math.cos(we),_e[1]+.018*Math.sin(K*3.62),_e[2]+Ve*Math.sin(we),.034,.012,.021,-we,.44*Math.sin(K+1),.6*Math.sin(we))}}}if(r){let D=se-.24;y("brass",D,a-.025,7.94,.83,.046,.83),y("darkwood",D,a-.052,7.94,.79,.012,.79);for(let[R,X,ee,xe]of[[-.3,-.09,2.38,.235],[.13,.24,2.56,.211],[.21,-.19,2.247,.323]])O(D+R,7.94+X,a-.055,ee,xe)}else for(let D=0;D<3;D++)O(se-.18+.29*D,8+Math.sin(D*3.8)*.31,a,2.44-D*.13,.26+D*.055);let Q=Ee-.25;if(r){h("darkwood",se,a/2,9.9,Q,a,.06),h("white",se,a-.055,9.647,Q,.11,.575),h("brass",se,a-.114,9.365,Q,.016,.032),h("light",se,a-.115,9.47,Q,.018,.053);let D=Math.min(Q*.73,3.3);h(Z?"marble":Te?"wood":"stone",se,a/2,9.826,D,a,.088);for(let R of[-1,1]){for(let X=D/2+.055;X<Q/2-.018;X+=.063)h("wood",se+R*X,a/2,9.82,.041,a,.085);if(h("brass",se+R*(D/2+.009),a/2,9.826,.018,a,.105),k&&R<0){let X=se+R*1.98;h("brass",X,1.696,9.728,.097,.94,.083),y("opal",X,1.697,9.666,.076,.671,.076)}}if(l){h("stone",se,2.012,9.657,2.76,.114,.286),h("light",se,1.952,9.705,2.68,.009,.018);let R=2.069;Ye(se-.49,R,9.64,-.045,3);for(let[ee,xe]of[-1,-.79,.819,1.013].entries()){let ge=[.326,.187,.159,.258][ee],Ue=se+xe,_e=["#326367","stone","#bc9772","marble"][ee];x(_e,Ue,R+ge*.434,9.633,ge*.632,ge*.873,ge*.577),y(_e,Ue,R+ge*.864,9.633,ge*.25,ge*.27,ge*.25),y("brass",Ue,R+ge,9.633,ge*.268,.006,ge*.268),H(Ue,9.633,ge*.74,ge*.68,R+.001)}let X=se+.418;M("handle","brass",X,R+.187,9.64,.396,.396,.305,.12),h("darkwood",X,R+.017,9.64,.248,.034,.122),ne(se,1.899,9.54,.49,1.18,!0)}else if(Z)for(let R of[-1,1])b(se+R*.516,1.77,9.745,.827,.921,R<0?"west":"north",Math.PI);else if(Te)b(se,1.76,9.745,Math.min(Ee*.53,2.17),1.035,"west",Math.PI);else{let R=g("field","media/light/met436535.webp");R.offset.set(.034,.036),R.repeat.set(.928,.925),d.scale.x<0&&(R.offset.x=.962,R.repeat.x=-.928),b(se,1.77,9.745,1.446,1.188,"field",Math.PI),h("brass",se,2.496,9.592,.845,.032,.066),h("brass",se,2.499,9.706,.024,.026,.228),h("light",se,2.479,9.59,.785,.009,.044),ne(se,2.398,9.47,.71,1.25,!0)}}else{for(let D=0;D<Math.floor(Q/.062);D++)h("wood",1.68+D*.062,a/2,9.9,.043,a,.09);b(se,1.73,9.78,Math.min(Ee*.59,1.92),.97,"south",Math.PI)}if(k){Je(2.41,9.15,1.57,.017),H(2.41,9.15,.79,.79,.023),N(2.41,9.15,.63,.63,.11);let D=se+2.214,R=8.039;N(D,R,.938,.922,.12),ze&&(re.chair(D,R),ze.place("chair",D,.017,R,.8,.945,.858,-Math.PI/2,0,(_e,K)=>K===1),w(D,.404,R,.5,.174,.674),w(D+.291,.598,R+.186,.141,.346,.491,-.569));let X=se+2.41,ee=9.146;N(X,ee,.447,.447,.1),H(X,ee,.938,.938,.026),y("stone",X,.062,ee,.438,.095,.438),y("brass",X,.12,ee,.379,.023,.379),y("brass",X,.861,ee,.037,1.537,.037),y("darkwood",X,.413,ee,.083,.595,.083);let xe=new Qs([new Ne(.252,-.158),new Ne(.195,.158)],144),ge=xe.attributes.position;for(let _e=0;_e<ge.count;_e++){let K=Math.floor(_e/2)%2===0?1.023:.974;ge.setXYZ(_e,ge.getX(_e)*K,ge.getY(_e),ge.getZ(_e)*K)}xe.scale(1/.516,1/.316,1/.516),xe.computeVertexNormals(),v("silk",xe);let Ue=new ft({color:14731673,emissive:16759913,emissiveIntensity:.73,side:bt,shininess:4});M("silk",Ue,X,1.49,ee,.516,.316,.516);for(let[_e,K]of[[1.332,.254],[1.648,.197]])M("handle","brass",X,_e,ee,K*2.18,K*2.18,.047,0,0,Math.PI/2);x("opal",X,1.468,ee,.125,.155,.125),ne(X,1.331,ee,1.971,2.098,!0)}else Ee>3&&!r&&Je(1.875,9.24,1.03);C("living",Ke-.25,5.07,se-.86,8.55,-.18),ne(se,2.27,7.8,5.4);let[ue,,Le]=ie("dining"),De=ue+Le*.5,be=Math.min(1.2,Le*.54);if(r)for(let D of k?[6,10.5,15]:[6,10.5]){let R=D+1.452;h("wood",R,1.64,4.092,1.73,1.291,.053),h("cloth",R,1.64,4.125,1.647,1.207,.021),y(Z?"sage":"rust",R-.28,1.782,4.143,.667,.013,.667,0,0,Math.PI/2);for(let X=0;X<7;X++)M("relief","brass",R+.136,1.603,4.166,.927-X*.076,.927-X*.076,.785);h("brass",R,2.392,4.169,.764,.03,.16),h("light",R,2.377,4.221,.741,.009,.038),ne(R,2.266,4.457,1.1,1.44,!0)}y("wood",De,.38,6,be*.4,.76,be*.4),y("brass",De,.05,6,be*.48,.027,be*.48),y("brass",De,.729,6,be*.986,.018,be*.986),y(l||u?"marble":"wood",De,.773,6,be,.07,be),H(De,6,be*2.2,be*2.2),N(De,6,be,be,.16);for(let D=0;D<(Le<2?2:4);D++){let R=D*Math.PI/(Le<2?1:2),X=De+Math.sin(R)*(be*.5+.2),ee=6+Math.cos(R)*(be*.5+.2);if(ze)ze.place("dining",X,.002,ee,.455,.986,.536,R+Math.PI),w(X,.427,ee,.4,.083,.443,R),w(X+Math.sin(R)*.2,.685,ee+Math.cos(R)*.2,.39,.415,.066,R),H(X,ee,.743,.785);else{p("sage",X,.47,ee,.44,.1,.46,R),p("sage",X+Math.sin(R)*.2,.695,ee+Math.cos(R)*.2,.44,.49,.1,R);for(let K of[-1,1])for(let we of[-1,1])y("darkwood",X+K*.15,.21,ee+we*.15,.04,.46,.04)}let xe=De+Math.sin(R)*(be/2-.169),ge=6+Math.cos(R)*(be/2-.169);y("cloth",xe,.812,ge,.306,.007,.306),ae(Se,xe,.816,ge,.247,.023,.247),p("sage",xe,.843,ge,.081,.023,.164,R+.05);for(let K of[-1,1])h(ye,xe+K*Math.cos(R)*.135,.823,ge-K*Math.sin(R)*.135,.013,.013,.164,R);let Ue=xe-.16*Math.sin(R)+.125*Math.cos(R),_e=ge-.16*Math.cos(R)-.125*Math.sin(R);y("glass",Ue,.869,_e,.076,.12,.076),r?y("glass",Ue,.844,_e,.07,.066,.07):y(ye,Ue,.929,_e,.076,.002,.076),N(X,ee,.39,.39,.1)}if(O(De,6,a,2.13,.39),ne(De,2.08,6,4.5,4),l){y("wood",De,.84,6,.099,.064,.099),ae(Ie,De,.865,6,.263,.068,.263);for(let D=0;D<42;D++){let R=D*2.39996,X=Math.sqrt(D/42)*.102;x(D%4?"#5b2534":"#803439",De+Math.sin(R)*X,.968-.053*(X/.102)**2+Math.sin(R*2.37)*.011,6+Math.cos(R)*X,.031,.034,.03)}}else{x("stone",De,.915,6,.18,.228,.18),y("stone",De,1.039,6,.081,.093,.081);for(let D=0;D<7;D++){let R=D*2.4,X=.14+D*.032,ee=.27+.071*Math.sin(R),xe=Math.sin(X)*Math.cos(R)*ee,ge=Math.sin(X)*Math.sin(R)*ee;y("#465234",De+xe/2,1.05+ee/2,6+ge/2,.004,ee+.02,.004,-R,-X),M("leaf","#45612e",De+xe,1.05+ee*.8,6+ge,.055,.11,.013,-R,-.89);for(let Ue=0;Ue<4;Ue++)M("leaf",D%3?"white":"rust",De+xe+.017*Math.cos(1.57*Ue),1.05+ee,6+ge+.017*Math.sin(1.57*Ue),.04,.058,.04,0,.3*Math.cos(Ue))}}let $e=k?ue+.27:r?ue+Le-1:Le<2?ue+.56:Le>4?ue+4:ue+.833,q=k?9.71:Le<2?4.25:7.24,Re=Le<2?1:1.32;h("wood",$e,.47,q,Re,.72,.33),h("stone",$e,.84,q,Re+.035,.04,.37);for(let D=0;D<3;D++)h("brass",$e+(D-1)*Re/3,.675,q+(Le<2?.17:-.17),.164,.022,.032);Ye($e-Re*.28,.86,q,.02),Je($e+Re*.3,q,.585,.86),N($e,q,Re,.34,.1),C("dining",ue+Le-.155,4.72,De-.135,6.03,-.29);let[Fe,,Ge]=ie("kitchen"),me=o-.423;N(me,5.969,.72,3.13,.155),h("stone",o-.1,1.32,5.575,.05,.855,2.34),h("trim",o-.352,.064,5.575,.521,.126,2.34),r||h("stone",me,.919,5.575,.699,.056,2.34),h("light",o-.398,1.689,5.575,.067,.023,2.34),r&&(h("wood",o-.27,(a+2.888)/2,5.575,.383,a-2.888,2.34),h("darkwood",o-.37,2.886,5.575,.188,.013,2.34),h("brass",me-.334,.905,5.575,.018,.019,2.34));for(let D=0;D<4;D++){let R=4.7+D*.584;if(h(u?"#eae3d6":l?"#d5d9dc":Z?"sage":"wood",o-.269,2.137,R,.389,.875,.576),h("wood",o-.269,2.736,R,.389,.303,.576),h("brass",o-.479,1.885,R-.181,.029,.263,.016),D===3||r&&D===1)continue;let X=D===0||D===2?3:1;for(let ee=0;ee<X;ee++)h(u?"#e8dfd1":l?"#657787":"wood",o-.395,.116+(ee+.5)*.775/X,R,.628,.775/X-.008,.576),h("brass",o-.735,.058+(ee+1)*.775/X,R,.054,.014,.3)}h("wood",me,a/2,7.123,.685,a,.747),h(ce,me-.29,1.09,7.123,.147,2.082,.7);for(let[D,R]of[[.404,.641],[1.422,1.371]])p(ye,me-.345,D,7.123,.105,R,.677),h(ce,me-.406,D,7.123,.018,R-.03,.648),h(ye,me-.445,D,6.866,.058,R*.62,.023);if(h("brass",me-.369,2.311,7.127,.051,.019,.335),h(ye,me-.423,1.655,7.243,.02,.192,.174),h(ce,me-.438,1.656,7.243,.013,.179,.159),!r){for(let R=0;R<3;R++)h("light",me-.449,1.607+.039*R,7.255,.004,.008,.074-R*.016);p(ye,me,.95,5.219,.465,.019,.562),p(ce,me,.96,5.219,.412,.008,.511),y("brass",me+.256,1.121,5.219,.039,.35,.039),y("brass",me+.148,1.284,5.219,.032,.218,.032,0,Math.PI/2),y("brass",me+.043,1.256,5.219,.036,.086,.036),He(me+.245,.95,4.855,"trim",.168);let D=6.447;h(ce,me,.509,D,.636,.776,.576),h(ye,me-.322,.49,D,.028,.62,.555),h(ce,me-.341,.472,D,.029,.453,.506),h(ye,me-.383,.672,D,.061,.031,.491),h("trim",me-.347,.826,D,.038,.104,.524);for(let R of[-.173,.173])y(ye,me-.385,.828,D+R,.052,.041,.052,0,Math.PI/2);h("light",me-.371,.83,D,.01,.013,.078),h(ce,me,.966,D,.529,.038,.564);for(let R of[-1,1])for(let X of[-1,1]){let ee=me+R*.116,xe=D+X*.131;y(ye,ee,.99,xe,.148,.018,.148),y("trim",ee,1.005,xe,.115,.024,.115);for(let ge=0;ge<2;ge++)h(ce,ee,1.017,xe,.201,.029,.013,ge*Math.PI/2)}if(y(ye,me-.107,1.11,D+.117,.211,.157,.211),y(ce,me-.107,1.198,D+.117,.219,.022,.219),y(ye,me-.107,1.226,D+.117,.055,.041,.055),r)for(let R of[-1,1])M("handle",ye,me-.107,1.132,D+.117+R*.108,.072,.089,.075,Math.PI/2);h(ye,o-.371,1.716,D,.565,.101,.588),h(ce,o-.655,1.723,D,.009,.067,.556),h("light",o-.514,1.663,D,.063,.014,.465),p("wood",me+.141,1.135,5.8,.041,.428,.339,0,.144);for(let R=0;R<3;R++)y(R%2?"stone":"white",me-.071,1.047,5.665+R*.141,.117,.196,.117),y("wood",me-.071,1.154,5.665+R*.141,.119,.026,.119)}if(Ge>3){let D=o-2.452;h("wood",D,.451,5.961,.71,.894,1.363),h("stone",D,.927,5.961,.839,.067,1.504);for(let R=0;R<2;R++)h("stone",D,.46,5.24+R*1.436,.838,.916,.068);if(N(D,5.961,.83,1.5,.14),ae(Ie,D,.963,5.928,.346,.122,.346),r){for(let R=0;R<23;R++)h(Te?"darkwood":"wood",D-.368,.45,5.315+.0585*R,.035,.855,.039);h("brass",D-.368,.054,5.96,.046,.028,1.345),Je(D+.085,5.439,.314,.961),h("darkwood",D,.974,6.39,.362,.026,.27,.13)}if(ze){let R=function(X,ee,xe,ge,Ue,_e){let K=ge?.074:.095;ze.place(ge?"lemon":"apple",D+X,ee,5.928+xe,K,ge?.105:.086,K,Ue,_e)};H(D,5.928,.54,.54,.962),R(0,.979,0,!1,.78,-.02);for(let X=0;X<6;X++){let ee=X*Math.PI/3;R(.096*Math.cos(ee),.993,.096*Math.sin(ee),X%2===1,-ee,.12*(X%3-1))}for(let X=0;X<3;X++){let ee=(X*2+.5)*Math.PI/3;R(.056*Math.cos(ee),1.054,.056*Math.sin(ee),X===1,-ee,-.22)}}else for(let R=0;R<6;R++)x(r?R%2?"#da7e17":"#86a12f":R%2?"rust":"sage",D+.089*Math.cos(1.26*R),1.083+(R===5?.103:0),5.928+.082*Math.sin(1.26*R),.104,.119,.105);O(D,5.96,a,2.173,.308)}r&&md({w:o,k:me,kw:Ge,box:h,round:p,cyl:y,orb:x,mesh:M,registerShape:v,shade:H,steel:ye,enamel:ce,porcelain:B,ceramic:ae,bowl:Ie,plate:Se,plant:Je,study:c,mirrorX:d.scale.x,mirrorZ:d.scale.z}),C("kitchen",Fe+.1,Ge>3?6.992:6.753,o-.48,5.84,Ge>3?-.145:-.242),ne(o-1.23,2.12,5.4,4.9);let[Me,,qe]=ie("entry"),Qe=Me+qe*.465;h("darkwood",Qe,1.228,9.886,1.196,2.455,.138),h("wood",Qe,1.186,9.799,1.031,2.361,.053);for(let D=0;D<6;D++)h("darkwood",Qe+.47-D*.044,1.186,9.765,.017,2.36,.026);h("brass",Qe-.393,1.085,9.748,.061,.296,.053),h("brass",Qe-.303,1.097,9.706,.206,.031,.039),y("brass",Qe,1.537,9.766,.038,.021,.038,0,0,Math.PI/2),h("stone",Qe,.008,9.69,1.178,.016,.176),h("cloth",Qe,.007,8.84,1.022,.014,1.258);for(let D of[-1,1])h("sage",Qe,.015,8.84+D*.552,.965,.003,.071);L(Me+.092,8.597,1.214,1.227,2.201,Math.PI/2),h("wood",o-.28,.51,8.79,.39,.815,1.51),N(o-.28,8.79,.39,1.51),h("darkwood",o-.277,.051,8.79,.32,.102,1.454),h("stone",o-.29,.94,8.79,.42,.055,1.55);for(let D=0;D<3;D++)h("wood",o-.48,.508,8.298+D*.492,.034,.805,.485),h("brass",o-.516,.824,8.298+D*.492,.041,.017,.214);if(Ye(o-.309,.969,8.411,.13),ae(Ie,o-.318,.969,8.801,.235,.069,.235),Je(o-.293,9.273,.539,.969),O(Qe,8.649,a,2.414,.311),r){let D=g("flowers","media/light/met436121.webp"),R=g("wave","media/light/met45434.webp");if(d.scale.x*d.scale.z<0)for(let X of[D,R])X.repeat.x=-1,X.offset.x=1;b(o-.095,1.79,8.78,1.04,.875,"flowers",-Math.PI/2)}else b(o-.095,1.79,8.78,1.04,.84,"east",-Math.PI/2);C("entry",Me+qe*.305,7.653,Qe+.154,9.691,-.149),ne(Me+qe*.56,2.28,8.51,7,4.3,!0);let vt=r&&cd(s,d,m,_);function xt(D,R,X){let ee=D+X-.84,xe=ee-.56;U((D+xe)/2,R,xe-D,.13,a),U(D+X-.135,R,.27,.13,a),h("white",ee,(a+2.39)/2,R,1.18,a-2.39,.14);for(let ge of[-1,1])h("wood",ee+ge*.55,1.2,R,.065,2.4,.186);if(h("wood",ee,2.36,R,1.18,.11,.184),h("white",ee-.767,1.143,R+(R===4?.073:-.073),.144,.104,.021),h("brass",ee-.767,1.143,R+(R===4?.088:-.088),.057,.058,.016),vt){vt(ee,R);for(let ge of[-1,1]){h("trim",ee,2.303,R+ge*.04,1.04,.016,.025),h("brass",ee,.026,R+ge*.049,1.051,.005,.007);for(let Ue of[-1,1])h("brass",ee+Ue*.524,1.175,R+ge*.094,.008,2.285,.006)}}return ee}for(let D of n.rooms.filter(R=>R.media==="bath")){let[R,X,ee]=Ae(D),xe=xt(R,X,ee);U(R,X+1.25,.12,2.5,a,"stone"),U(R+ee,X+1.25,.12,2.5,a,"stone"),h("stone",R+ee/2,a/2,9.91,ee,a,.06),h("marble",R+ee/2,.012,8.75,ee-.1,.023,2.4);let ge=ee<2.5,Ue=D.id==="shower",_e=R+(ge?1.395:ee/2+.036),K=ge?1.021:ee-1.936,we=Ue?"darkwood":"wood";for(let I=1;I<5;I++)h("#b5a18d",R+ee*.5,I*.612,9.873,ee-.145,.005,.014);for(let I of[-1,1]){let $=I<0?R+.061:R+ee-.061;for(let oe=1;oe<5;oe++)h("#b5a18d",$,oe*.612,8.741,.004,.003,2.26);for(let oe=1;oe<4;oe++)h("#b5a18d",$,a*.5,7.5+oe*.612,.004,a,.003)}h(we,_e,.486,9.618,K,.494,.449),h("trim",_e,.486,9.394,K-.01,.489,.013);for(let I of[.365,.617]){h(we,_e,I,9.376,K,.236,.048);for(let $ of[-.124,.124])y("brass",_e+$,I+.027,9.335,.016,.042,.016,0,0,Math.PI/2);y("brass",_e,I+.027,9.314,.016,.314,.016,0,Math.PI/2)}h(Ue?"marble":"stone",_e,.781,9.616,K+.038,.093,.536),H(_e,9.591,K*1.8,.998,.026),N(_e,9.61,K,.536),c&&!Ue?L(_e,9.853,1.761,.98,.98,Math.PI,!0):L(_e,9.853,1.761,K-.047,1.161,Math.PI),He(_e-.346,.83,9.671,"trim"),He(_e-.423,.83,9.553,B,.148);for(let I=0;I<3;I++){let $=_e+.373+(I===1?.006:0),oe=.861+.056*I,de=I===1?"sage":"cloth";p(de,$,oe,9.572,.172,.061,.288);for(let te of[-1,1])p(de,$,oe+.013*te,9.434,.169,.025,.024)}for(let I of[-1,1]){let $=_e+I*.5*K;y("brass",$,1.721,9.756,.044,.781,.044),y("light",$,1.735,9.756,.048,.682,.048);for(let oe of[-.301,.301])y("brass",$,1.735+oe,9.829,.022,.135,.022,0,0,Math.PI/2);r&&ne($,1.603,9.634,1.19,1.28,!0)}let Ve=R+(ge?.463:ee-.462);h("stone",Ve,.542,9.786,.684,1.085,.188),h("marble",Ve,1.104,9.775,.695,.046,.216),h(ye,Ve,.896,9.677,.247,.154,.03);for(let I of[-1,1])y("brass",Ve+.05*I,.894,9.655,.076+.013*I,.017,.076+.013*I,0,0,Math.PI/2);p(B,Ve,.294,9.567,.335,.255,.292),ae(Ie,Ve,.154,9.422,.393,.278,.546),x(B,Ve,.445,9.422,.392,.05,.539),N(Ve,9.505,.382,.687,.139),H(Ve,9.431,.719,.913,.028);let et=ge?.793:.904,Tt=ge?1.331:1.54,jt=ge?9.022:9.852,Qt=R+.079+et/2,vn=jt-Tt/2;h("marble",Qt,.051,vn,et,.052,Tt),h(ye,Qt,.078,jt-.174,.433,.005,.031),h("glass",R+.08+et,1.129,vn+.207,.019,2.111,Tt-.414);for(let I of[jt,jt-Tt+.414])h("brass",R+.08+et,1.129,I,.023,2.127,.024);h("brass",R+.08+et,2.188,vn+.207,.028,.028,Tt-.407),h("brass",R+.08+et,1.039,jt-Tt+.485,.046,.275,.026),N(Qt,vn,et,Tt,.093);let yn=jt-.557;y("brass",R+.156,1.632,yn,.028,1.272,.028),y("brass",R+.336,2.249,yn,.03,.394,.03,0,Math.PI/2),y("brass",Qt,2.216,yn,.332,.049,.332),y(ye,Qt,2.188,yn,.309,.013,.309),y("brass",R+.17,1.039,yn,.061,.312,.061,0,0,Math.PI/2),h("marble",R+.168,1.414,yn-.392,.206,.034,.364);for(let I=0;I<3;I++)He(R+.171,1.432,yn-.5+I*.101,I===1?"white":"trim",.177+I*.032);A.bath(R,_e,R+ee-.139,yn,jt,Qt),h("cloth",_e,.031,8.906,K-.038,.012,.593),C(D.id,xe+(ge?.209:.135),7.82,Ue?Qt+.186:_e-.143,Ue?yn:9.423,-.287),ne(xe,2.38,8.77,ge?5.3:6.5,4,!0)}for(let D of n.rooms.filter(R=>["main","second","third","fourth"].includes(R.id))){let[R,,X]=Ae(D),ee=xt(R,4,X);U(R,2,.12,4,a),W(R,0,X,!0,a),h("wood",R+X*.5,.28,.05,X,.56,.12),h("floorboards",R+X*.5,.007,2,X-.1,.013,3.95),h("cloth",R+1.98,.016,2,2.5,.005,3.12);for(let K of[-1,1])for(let we of[.043,.098])h("sage",R+1.98+K*(1.25-we),.019,2,.016,.001,3.12-2*we),h("sage",R+1.98,.019,2+K*(1.56-we),2.5-2*we,.001,.016);if(r){h("white",R+X/2,a-.05,.225,X,.1,.44),h("trim",R+X/2,a-.108,.186,X-.17,.018,.027),h("marble",R+X/2,.554,.083,X-.14,.028,.161);for(let K of[-1,1]){let we=K<0?.92:.738,Ve=K<0?R+.456+we/2:R+X-.463-we/2;M("voile",fe,Ve,(a+.482)*.5,.134,we,a-.688,.082),h("trim",R+X*.5+K*(X*.5-.54),a-.111,.151,.84,.016,.044)}M("drape","cloth",R+X-.415,(a-.076)/2,.186,.197,a-.164,.68,-Math.PI/2),M("drape","cloth",R+.417,(a-.076)/2,.212,.174,a-.164,.712,-Math.PI/2)}else for(let K=0;K<9;K++)y("cloth",R+X-.11-K*.071,a/2,.17+.05*Math.sin(K*1.8),.148,a-.05,.115);let xe=l&&D.id==="fourth";xe&&(L(R+1.719,3.907,1.625,1.124,1.124,Math.PI,!0),h("wood",R+1.719,.892,3.831,1.578,.121,.206),h("brass",R+1.719,.954,3.831,1.578,.007,.206),He(R+1.285,.958,3.816,B,.136),He(R+1.413,.958,3.831,"brass",.092),Je(R+2.299,3.824,.324,.958),N(R+1.719,3.831,1.578,.206,.085));let ge=R+.15;h(xe?"#a0c3b4":D.id==="third"?"darkwood":"wood",ge,1.025,2,.16,2.05,3.3),h("light",ge+.02,2.07,2,.18,.026,3.28);for(let K of[-1,1])h("brass",ge+.091,1.03,2+K*1.578,.019,2.037,.021);let Ue=xe?"#bfddca":D.id==="second"?"sage":r&&D.id==="main"?"velvet":"cloth";if(u&&D.id==="main")for(let K=0;K<11;K++)for(let we=0;we<5;we++){let Ve=.75+K*.25,et=.519+we*.231;p("velvet",ge+.105,et,Ve,.15,.231,.25),K<10&&we<4&&x("brass",ge+.153,et+.115,Ve+.125,.018,.019,.019)}else for(let K=0;K<10;K++){let we=f?.357*Math.sqrt(1-((K-4.5)/5)**2):0;p(Ue,ge+.1,.945+we/2,.785+.27*K,.13,1.096+we,.264)}for(let K=0;K<40;K++){let we=f?.146:.51;h(xe?"#accfc0":"wood",ge+.095,2.025-we/2,.438+K*.08,.042,we,.036)}for(let K of D.id==="third"?[1.28,2.68]:[2]){let we=D.id==="third"?1:D.id==="main"?1.93:1.62;H(R+1.4,K,3.44,we*1.72,.022),h("darkwood",R+1.28,.089,K,1.93,.146,we-.207),h("wood",R+1.28,.273,K,2.15,.326,we);for(let et of we>1?[-.25,.25]:[0])h("darkwood",R+2.369,.267,K+we*et,.032,.23,we>1?we/2-.062:we-.069),h("brass",R+2.394,.334,K+we*et,.028,.018,.233);p("white",R+1.33,.49,K,2.09,.25,we);let Ve=l?{main:5401482,second:11243906,third:4414843,fourth:6787716}[D.id]:u&&D.id==="fourth"?8825792:D.id==="third"?6716297:D.id==="main"?Z?3039570:Te?9717031:9204317:12089430;A.bed(R,K,we,Ve),N(R+1.34,K,2.25,we+.14)}if(D.id!=="third"){for(let K of[.72,3.31]){y("darkwood",R+.59,.329,K,.417,.53,.417);for(let we=0;we<42;we++){let Ve=we*Math.PI/21;h("wood",R+.59+.212*Math.sin(Ve),.331,K+.212*Math.cos(Ve),.023,.505,.023,Ve)}y("brass",R+.59,.068,K,.401,.062,.401),y("brass",R+.59,.593,K,.467,.031,.467),y("marble",R+.59,.624,K,.493,.038,.493),N(R+.59,K,.464,.464,.083),A.pendant(R+.58,K,a,1.525),r&&ne(R+.731,1.31,K,1.69,1.72,!0)}Ye(R+.59,.644,3.31,.131),Je(R+.59,.72,.334,.644)}else A.pendant(R+.609,1.98,a,1.626),r&&ne(R+.78,1.397,1.98,2.17,1.76,!0),y("wood",R+.623,.311,1.98,.273,.598,.273),y("brass",R+.623,.62,1.98,.284,.03,.284);h(xe?"#89aa99":"wood",R+X-.32,a/2,2,.47,a,1.56),N(R+X-.32,2,.48,1.57);for(let K=0;K<3;K++){if(h(xe?"#a9cdbf":l&&D.id==="main"?"wood":"darkwood",R+X-.568,a*.505,1.485+K*.515,.035,a*.974,.504),xe){let we=R+X-.592,Ve=1.485+K*.515;for(let et of[-1,1])h("#d7e8dc",we,1.32,Ve+et*.19,.018,2.32,.012);h("#d7e8dc",we,.16,Ve,.018,.012,.39);for(let et=0;et<18;et++){let Tt=(et+.5)*Math.PI/18;h("#d7e8dc",we,2.48+.19*Math.sin(Tt),Ve+.19*Math.cos(Tt),.018,.034,.012,0,0,-Tt)}}h("brass",R+X-.619,1.288,1.613+K*.515,.059,.72,.019)}if(D.id==="second"){let K=R+X-.353;h("wood",K,.744,.693,.563,.064,.991);for(let we of[.257,1.139])h("wood",K,.378,we,.56,.72,.041);N(K,.693,.55,.991,.105),h(ye,K-.053,.79,.587,.225,.017,.323),h(ce,K+.079,.896,.587,.021,.198,.321,0,-.2),Ye(K,.779,.995),y("darkwood",K-.537,.239,.723,.084,.426,.084),y("brass",K-.537,.034,.723,.34,.04,.34),p("sage",K-.537,.49,.723,.392,.123,.382),N(K-.537,.723,.373,.373,.113),O(K,.863,a,1.54,.19)}if(X>5){Je(R+X-.664,.52,1.21),N(R+X-.664,.52,.524,.524,.106);let K=R+2.932;for(let we of[-1,1]){for(let Ve of[-1,1])y("darkwood",K+.182*Ve,.226,2+.628*we,.048,.327,.048),y("brass",K+.182*Ve,.054,2+.628*we,.048,.066,.048);y("brass",K,.118,2+.628*we,.016,.361,.016,0,Math.PI/2)}p("darkwood",K,.369,2,.47,.048,1.414),p("brass",K,.392,2,.472,.009,1.416);for(let we=-4;we<=4;we++)p("cloth",K,.458,2+we*.159,.506,.131,.158);N(K,2,.51,1.443,.144),Ye(K,.524,2.372,.118),b(R+X*.55,1.58,3.9,1.61,1.12,r?"wave":"south",Math.PI),r&&(h("brass",R+X*.55,2.319,3.813,.057,.042,.217),h("brass",R+X*.55,2.319,3.692,.795,.032,.064),h("light",R+X*.55,2.302,3.692,.751,.007,.039),ne(R+X*.55,2.228,3.702,.54,1.43,!0))}C(D.id,Math.min(ee-.105,R+5.26),3.42,R+1.37,1.764,X>5?-.175:-.211);let _e=R+X*(D.id==="second"?.625:.68);C(D.id+"-view",_e,.636,_e,-5,-.09),ne(R+1.55,2.46,2.43,4,6,!0)}let Pe=pe();return Be&&Be.finish(),ze?.fill(),Pe}function D_(s,e){let t=new Vt(6,13.5),n={name:"PoolWater",uniforms:{...Rn.ReflectorShader.uniforms,textureMatrix:{value:new nt},time:{value:0}},vertexShader:`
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
      }`},i=e.ultra?1024:512,r=e.reflections?new Rn(t,{shader:n,textureWidth:i,textureHeight:i,multisample:0,clipBias:.001}):new dt(t,new Lt(n));r.position.set(5.2,-.057,9),r.rotation.x=-Math.PI/2,r.layers.set(1);let o=r.onBeforeRender;r.onBeforeRender=function(...a){e.reduced||(this.material.uniforms.time.value=performance.now()*64e-5),o.apply(this,a)},s.add(r)}function Bd(s,e,t){let{root:o,box:a,round:c,cyl:l,orb:u,shade:f,plant:d,windowWall:m,environment:g,wall:_,block:h,stop:p,light:M,downlights:v,fixture:x,finish:y}=mr(s,19,18,{...e,u:null},t),b=new ft({color:11384763,specular:16578798,shininess:76}),T=new ft({color:3422268,specular:6512729,shininess:24}),E=Math.PI/2;g(["north","east","south","west"],.01,.95);let S=(C,U,N,W)=>a("stone",C,-.123,U,N,.246,W);S(6.3,1.125,12.6,2.25),S(6.3,16.875,12.6,2.25),S(1.1,9,2.2,13.5),S(10.4,9,4.4,13.5),a("floorboards",15.8,-.1,9,6.4,.2,18);for(let C of[2.04,8.36]){a("marble",C,.003,9,.32,.038,13.51);for(let U=0;U<=18;U++)a("trim",C,.022,2.25+.75*U,.319,.001,.006)}for(let C of[2.09,15.91]){a("marble",5.2,.003,C,6.64,.038,.32);for(let U=-4;U<=4;U++)a("trim",5.2+.75*U,.022,C,.006,.001,.319)}h(5.2,9,6,13.5,.18),D_(o,e);for(let C of[12.47,13.05]){let U=new Kn([[8.47,0],[8.47,.39],[8.41,.6],[8.24,.69],[8.04,.63],[7.91,.45],[7.86,-.24]].map(([W,H])=>new z(W,H,C))),N=new dt(new gi(U,29,.024,10,!1),b);N.castShadow=N.receiveShadow=!0,o.add(N),l(b,8.47,.032,C,.126,.026,.126)}h(8.29,12.76,.45,.61),m(0,0,19,!0,4.4),m(0,0,18,!1,4.4),_(19,9,.16,18,4.4,"white"),_(9.5,18,19,.16,4.4,"stone"),a("white",9.5,4.4+.08,9,19,.16,18);for(let C=0;C<74;C++){let U=.13+C*.243;for(let[N,W]of[[1.26,2.52],[10.16,4.87]])a("wood",N,4.4-.115,U,W,.218,.106)}for(let C of[2.57,7.67])a("darkwood",C,4.4-.147,9,.13,.291,18),a("light",C,4.4-.297,9,.071,.012,17.85);for(let C=0;C<4;C++){let U=2.25+4.5*C;a("white",5.12,4.4-.072,U,4.96,.14,4.4),a("brass",5.12,4.4-.155,U,4.94,.024,.016)}for(let C of[1.9,6.35,10.81,15.26])_(.21,C,.42,.47,4.4,"marble"),a("brass",.43,4.4/2,C,.016,4.4,.049),a("light",.438,2.15,C,.025,1.72,.041);for(let C of[.76,9.4,11.8])for(let U of[.73,17.24])d(C,U,1.79),h(C,U,.78,.78);m(12.6,0,9.6,!1,4.4,4.8),h(12.6,1.85,.1,3.7),h(12.6,7.75,.1,3.7),_(15.8,9.6,6.4,.176,4.4,"white");for(let C of[11.225,16.375])_(12.6,C,.18,3.25,4.4,"wood");a("wood",12.6,3.7,13.8,.18,1.4,2.15);for(let C of[12.84,14.76])a("brass",12.6,1.5,C,.212,3,.042);for(let C of[11.225,16.375]){for(let U=-16;U<=16;U++)a("darkwood",12.481,2.2,C+U*.092,.069,4.4,.041);a("light",12.422,2.22,C,.045,1.53,.046)}v(19,9.45,4.4);for(let C of[2.1,6.65,11.1,15.6])M(10.9,3.05,C,9.1,5),x(11.52,C,4.4-.22,2.74,.39);function w(C,U,N,W=0){l("cloth",C,U,N,.149,.49,.149,W,0,E),l("sage",C,U,N,.15,.09,.15,W,0,E)}function P(C,U,N){l("glass",C,U+.105,N,.071,.21,.071),l("#b6d1cc",C,U+.083,N,.065,.155,.065),l(b,C,U+.224,N,.04,.034,.04)}for(let C of[2.52,5.48,8.44,11.4,15.6]){h(11.06,C,2.14,.843),f(11.06,C,3.11,1.58);for(let N of[-1,1])a("darkwood",11.04,.178,C+N*.342,1.96,.296,.069);c("wood",11.06,.318,C,2.14,.13,.84),c("cloth",10.658,.452,C,1.33,.151,.8),c("cloth",11.674,.637,C,.81,.149,.8,0,.513),c("sage",11.858,.836,C,.219,.122,.64,0,.515),w(10.243,.598,C);let U=C+.763;l("brass",10.69,.04,U,.409,.08,.409),l("brass",10.69,.285,U,.04,.49,.04),l("marble",10.69,.534,U,.485,.061,.485),P(10.68,.565,U),h(10.69,U,.43,.43,.142)}p("pool",5.62,17.17,4.67,4.03,-.18);function O(C){h(C,1.78,.87,2.16),f(C,1.78,1.54,2.86),c(T,C,.13,1.78,.895,.2,2.06),a("#1c2228",C,.233,1.78,.637,.034,1.98),c(T,C,.306,1.78-.868,.86,.18,.41),l(T,C,.175,1.78+.965,.17,.842,.17,0,E);for(let N of[-1,1])a(b,C+N*.377,.24,1.78,.031,.026,1.85),c(T,C+N*.391,.772,1.78-.612,.085,1.26,.128,0,0,.185),c(T,C+N*.391,1.115,1.78-.216,.072,.079,.593,0,0,-.159),l(b,C+N*.391,1.102,1.78-.117,.073,.154,.073,0,0,E-.159),l("#b6b4a8",C+N*.263,1.071,1.78-.457,.096,.106,.096);c(T,C,1.106,1.78-.462,.816,.09,.265),c(T,C,1.349,1.78-.44,.509,.377,.081,0,0,-.24),a("#0c1f28",C,1.349,1.78-.39,.465,.301,.012,0,0,-.24);for(let N=-9;N<=9;N++){let W=.051+.048*Math.sin(N*.57);a("#65adae",C+.021*N,1.306+W/2,1.78-.37-.119*W,.012,W,.005,0,0,-.24)}a("light",C,1.437,1.78-.403,.302,.009,.009,0,0,-.24),l("#ad392c",C,1.174,1.78-.409,.082,.047,.082)}for(let C of[13.93,15.83,17.73])O(C);d(18.29,3.57,1.6),h(18.29,3.57,.742,.742),a("#393d41",16.1,.009,7.05,5.44,.013,4.27);for(let C=0;C<2;C++){let U=6.31+C*1.68;h(15.63,U,1.59,.53);for(let N of[-1,1])c(T,15.63+N*.535,.067,U,.072,.08,.519),a(b,15.63+N*.537,.244,U,.084,.369,.107);a(T,15.61,.352,U,1.39,.074,.089),c("trim",15.157,.462,U,.477,.137,.411),c("trim",15.948,.624,U,1.047,.131,.411,0,.306)}for(let C of[4.88,8.82])h(18.4,C,.79,.15),a(T,18.4,.035,C,.78,.07,.11),c(T,18.445,.655,C,.1,1.35,.12,0,.182);h(18.4,6.85,.79,3.95);for(let C=0;C<3;C++){let U=18.248+C*.115,N=.456+C*.408;for(let W of[-1,1])a(T,U+W*.13,N-.041,6.85,.118,.086,4.05);for(let W=-5;W<=5;W++){let H=6.85+W*.351,G=.165+.055*C+.006*W;l(b,U,N+G/2,H,.041,.42,.041,0,E);for(let ne of[-1,1])l(T,U+ne*.137,N+G/2,H,G,.161,G,0,E),l(b,U+ne*.221,N+G/2,H,G*.39,.011,G*.39,0,E)}}for(let C=0;C<54;C++)a("wood",13.04+C*.107,2.24,9.473,.063,4.31,.093);for(let C of[14.5,17.25])M(C,3.51,6.52,13,6);p("gym",13.41,5.7,16.55,1.46,-.174),a("wood",15.8,3.348,13.8,6.4,.23,8.4),a("darkwood",15.8,3.193,13.8,5.76,.13,7.76);for(let C of[12.945,18.65])a("light",C,3.112,13.8,.035,.032,7.75);for(let C of[9.977,17.623])a("light",15.8,3.112,C,5.73,.032,.035);for(let C=0;C<75;C++)a("wood",18.868,1.625,9.775+C*.109,.11,3.25,.065);for(let[C,U,N]of[["light",18.761,1.86],["brass",18.73,1.792],["marble",18.681,1.731]])l(C,U,1.815,13.8,N,.081,N,0,E);for(let C of[11.65,15.95]){h(16.088,C,2.165,.946),f(16.088,C,3.525,1.893),a("darkwood",16.085,.329,C,1.769,.586,.684),a("brass",16.085,.055,C,1.805,.047,.717),c("cloth",16.088,.699,C,2.149,.244,.939),c("sage",16.531,.821,C,.612,.025,.968),c("cloth",16.85,.899,C,.464,.161,.63),w(15.399,.898,C);for(let U=0;U<3;U++)u("trim",16.32+.077*U,.872,C-.22+.14*U,.11,.071,.137),x(17.96+.188*U,C-.11+U*.19,3.14,2.28+.23*U,.26-.033*U);M(17.642,2.443,C,7.44,4.4),d(13.7,C,1.57),h(13.7,C,.733,.733)}for(let C of[10.414,17.186])d(18.144,C,1.518),h(18.144,C,.686,.686);h(18.22,13.8,.722,5.49),a("darkwood",18.221,.344,13.8,.645,.57,5.49),a("marble",18.221,.644,13.8,.723,.087,5.46),a("light",17.896,.553,13.8,.008,.026,5.325);for(let C of[11.6,16])for(let U=-1;U<=1;U++){let N=.798+U*.021;l("cloth",18.05,N,C+U*.175,.121,.217+.042*U,.121),u("opal",18.05,N+.156+U*.021,C+U*.175,.029,.071,.032)}return l("brass",18.245,.724,13.8,.515,.072,.515),l("stone",18.245,.821,13.8,.474,.18,.474),l("#8fb2a9",18.245,.913,13.8,.432,.008,.432),M(17.601,1.702,13.8,4.95,3.7),M(14.315,2.803,13.8,6.41,5.79),p("spa",13.03,12.77,17.387,15.48,-.154),y()}function zd(s,e,t){if(e.estate&&["pool","gym","spa"].includes(e.a.id))return Bd(s,e,t);let n=e.a.id==="roof",{box:i,round:r,mesh:o,orb:a,cyl:c,art:l,sofa:u,table:f,plant:d,fixture:m,stop:g,wall:_,block:h,windowWall:p,shade:M,environment:v,light:x,downlights:y,finish:b}=mr(s,16,17,{...e,u:null},t),T=4.7;v(n?["north","east","south","west"]:["park","east","garden","park"],n?.09:-.055,n?.83:1.04),i("stone",8,-.13,8.5,16,.26,17);for(let S=1;S<17;S++)i("#ae9780",8,.003,S,16,.004,.007),i("#ae9780",S,.003,8.5,.007,.004,17);function E(S,w){for(let P of[-3,3])for(let O of[-2.8,2.8])i("wood",S+P,1.58,w+O,.2,3.16,.2),h(S+P,w+O,.2,.2);for(let P=-10;P<=10;P++)i("wood",S+P*.34,3.25,w,.136,.25,6.6);for(let P of[-2.8,2.8])i("darkwood",S,3.1,w+P,6.96,.23,.22);u(S,w+2.05,3.1),u(S,w-2.05,3.1,-1),f(S,w,1.36)}if(n){for(let S=0;S<2;S++){let w=S?15.95:.05,P=S?16.95:.05;i("trim",w,1.17,8.5,.08,.05,17),i("glass",w,.57,8.5,.035,1.13,17),i("trim",8,1.17,P,16,.05,.08),i("glass",8,.57,P,16,1.13,.035);for(let O=0;O<17;O+=1.5)i("trim",w,.55,O,.055,1.1,.052),i("trim",O,.55,P,.055,1.1,.052)}E(5,7);for(let S=0;S<12;S++)d(14.96,S+2,1.32+S%3*.35),d(1+S,15.92,1.26+S%4*.19);h(14.96,7.4,1.1,13),h(6,15.92,14,1.5);for(let S=0;S<5;S++){let w=3+2*S;i("wood",w,.24,1.53,.9,.29,2),r("cloth",w,.47,1.53,.89,.18,1.98),r("sage",w,.63,2.14,.78,.21,.57),h(w,1.53,.96,2)}g("roof",10.25,10.47,4.2,6.35,-.11),g("skyline",1.11,5.65,-10,5.4,-.1),g("lounge",3.55,7.84,6.2,6.4,-.16)}else{i("white",8,T+.1,5,16,.2,10),y(16,10,T),_(8,0,16,.18,T,"stone"),_(16,5,.19,10,T,"wood"),p(0,0,10,!1,T),p(0,10,16,!0,T,8),h(3.4,10,6.8,.1),h(12.6,10,6.8,.1);for(let S of[1,5,11,15])_(S,9.92,.32,.39,T,"stone");for(let S=0;S<96;S++)i("wood",1+S*.083,T*.5,.22,.047,T,.18);l(4.95,2.5,.36,3.6,1.72,"west"),i("marble",5.5,.64,2.14,5.72,1.19,1.11),i("light",5.5,.14,2.14,5.76,.09,1.15),i("stone",5.5,1.24,2.14,5.81,.12,1.19),h(5.5,2.14,5.8,1.21),d(3.46,2.21,.7,1.3);for(let S=0;S<12;S++)m(5+Math.cos(S*2.4)*2.1,3+Math.sin(S*2.4)*.79,T,2.77+S%5*.3,.29);for(let S of[11.03,14.04]){i("marble",S,1.52,.16,2.5,3.04,.19);for(let w of[-1,1])i("brass",S+.526*w,1.37,.29,1.04,2.74,.1);i("trim",S,3.23,.18,.57,.2,.12),i("light",S,3.25,.27,.23,.049,.06),i("trim",S+1.36,1.27,.18,.16,.64,.111),c("light",S+1.36,1.27,.26,.07,.02,.07,0,0,Math.PI/2),x(S,3.6,1.33,13,6)}for(let S of[1.01,9.1,15.4])d(S,1,2.07);u(3.1,8.44,3.26),f(3.1,7,1.3),u(12.65,8.44,3.4),f(12.65,7,1.3);for(let S of[3,7,12])x(S,3.35,3.5,15,8);for(let S=0;S<15;S++){d(.6+S,16.25,1.05+S%4*.33);for(let w of[1,14.97])d(w,10.9+S*.38,.82+S%4*.36)}h(8,16.25,15,.96);for(let S of[1,15])h(S,13.4,1.1,6);for(let S of[2.2,5.95,10.3,13.68])for(let w of[11.54,15.31])d(S,w,1.62),h(S,w,.77,.77);for(let S of[4.25,11.86]){i("wood",S,.46,15.12,2.44,.14,.61),h(S,15.12,2.53,.76);for(let w of[-1,1])i("stone",S+w*.91,.24,15.12,.19,.48,.58)}g("lobby",7.93,8.48,5.3,1.6,.01),g("lifts",10.25,4.12,12.7,.1,-.03),g("garden",7.96,12.64,3,14.1,-.05),g("bench",3.35,13.61,8,10.3,-.025)}return b()}var vs=(s,e)=>Math.hypot(s.x-e.x,s.z-e.z),To=(s,e,t)=>Math.max(e,Math.min(s,t)),kd=s=>Math.atan2(Math.sin(s),Math.cos(s)),Cc=s=>s*s*(3-2*s),wo=(s,e,t)=>s+(e-s)*t;function Vd(s){let t=Math.min(s,1-s)/.22;if(t>=1)return(s-.22/2)/(1-.22);let n=.22*t*t*t*(1-t/2)/(1-.22);return s>.5?1-n:n}function Hd(s,e,t){let n=[s,...t],i=[0];for(let p=1;p<n.length;p++)i.push(i[p-1]+vs(n[p-1],n[p]));let r=i.at(-1),o=p=>{let M=1;for(;M<i.length-1&&p>i[M];)M++;let v=(p-i[M-1])/(i[M]-i[M-1]||1);return{x:wo(n[M-1].x,n[M].x,v),z:wo(n[M-1].z,n[M].z,v)}},a=144,c=new Float64Array(a+1),l=s.yaw+kd(e.yaw-s.yaw),u=e.keepHeading?0:Cc(To((r-.65)/1.85,0,1)),f=s.yaw;for(let p=0;p<=a;p++){let M=p/a,v=r*Vd(M),x=o(Math.max(0,v-.54)),y=o(Math.min(r,v+1.08));vs(x,y)>.01&&(f+=kd(Math.atan2(x.x-y.x,x.z-y.z)-f));let b=wo(s.yaw,l,Cc(M)),T=u*Cc(Math.min(1,M/.34,(1-M)/.4));c[p]=b+T*To(f-b,-1.55,1.55)}let d=new Float64Array(a+1);d[0]=s.yaw,d[a]=l;for(let p=1;p<a;p++){let M=Math.min(11,p,a-p);for(let v=-M;v<=M;v++)d[p]+=c[p+v]*(M+1-Math.abs(v));d[p]/=(M+1)**2}let m=new Float64Array(a+1),g=To(470+r*362,780,6100);for(let p=1;p<=a;p++)m[p]=m[p-1]+Math.max(g/a,Math.abs(d[p]-d[p-1])*390);let _=m[a];function h(p,M){let v=p*_,x=1;for(;x<a&&m[x]<v;)x++;let y=(v-m[x-1])/(m[x]-m[x-1]),b=(x-1+y)/a,T=o(r*Vd(b));M.x=T.x,M.z=T.z,M.yaw=wo(d[x-1],d[x],y),M.pitch=wo(s.pitch,e.pitch,Cc(b))}return{duration:_,sample:h}}function Gd({width:s,depth:e,blocks:t}){let n=(d,m)=>d>.27&&m>.27&&d<s-.27&&m<e-.27&&!t.some(([g,_,h,p])=>d>=g&&d<=h&&m>=_&&m<=p);function i({x:d,z:m}){if(n(d,m))return{x:d,z:m};let g=[To(d,.3,s-.3)],_=[To(m,.3,e-.3)];for(let[M,v,x,y]of t)g.push(M-.03,x+.03),_.push(v-.03,y+.03);let h,p=1/0;for(let M of g)for(let v of _){let x=(d-M)**2+(m-v)**2;x<p&&n(M,v)&&(h={x:M,z:v},p=x)}return h}function r(d,m){let g=m.x-d.x,_=m.z-d.z;for(let[h,p,M,v]of t){if(d.x<h&&m.x<h||d.x>M&&m.x>M||d.z<p&&m.z<p||d.z>v&&m.z>v)continue;if(!g||!_)return!1;let x=((g>0?h:M)-d.x)/g,y=((g>0?M:h)-d.x)/g,b=((_>0?p:v)-d.z)/_,T=((_>0?v:p)-d.z)/_;if(x<=T&&b<=y)return!1}return!0}function o(d){let m=[];for(let[g,_,h,p]of t)for(let M of[g-d,h+d])for(let v of[_-d,p+d])n(M,v)&&m.push({x:M,z:v});return{nodes:m,edges:[]}}function a(d,m,{nodes:g,edges:_}){let h=g.map(x=>r(d,x)?vs(d,x):1/0),p=g.map(x=>vs(x,m)),M=new Int32Array(g.length).fill(-1),v=new Uint8Array(g.length);for(;;){let x=-1,y=1/0;for(let b=0;b<g.length;b++){let T=h[b]+p[b];!v[b]&&T<y&&(x=b,y=T)}if(x<0)return[];if(r(g[x],m)){let b=[m];for(;x>=0;x=M[x])b.push(g[x]);return b.reverse()}v[x]=1,_[x]||(_[x]=[],g.forEach((b,T)=>{x!==T&&r(g[x],b)&&_[x].push([T,vs(g[x],b)])}));for(let[b,T]of _[x])h[x]+T<h[b]&&(h[b]=h[x]+T,M[b]=x)}}function c(d,m){if(m.length<2)return m;let g=[];for(let _=0;_<m.length-1;_++){let h=_?m[_-1]:d,p=m[_],M=m[_+1],v=vs(h,p),x=vs(p,M),y=[p];for(let b=Math.min(.36,v*.45,x*.45);b>.02;b/=2){let T=[0,.25,.5,.75,1].map(E=>{let S=(1-E)**2*b/v,w=E*E*b/x;return{x:p.x+(h.x-p.x)*S+(M.x-p.x)*w,z:p.z+(h.z-p.z)*S+(M.z-p.z)*w}});if(T.every((E,S)=>n(E.x,E.z)&&(!S||r(T[S-1],E)))){y=T;break}}g.push(...y)}return g.push(m.at(-1)),g}let l,u;function f(d,m){let g=i(m);if(!g||!n(d.x,d.z))return[];if(r(d,g))return[g];l||(l=o(.07));let _=a(d,g,l);return _.length?c(d,_):(u||(u=o(.002)),c(d,a(d,g,u)))}return{route:f,valid:n,snap:i,clear:r}}var Eo=(s,e,t)=>Math.max(e,Math.min(s,t)),Hu=(s,e)=>Math.hypot(e.x-s.x,e.z-s.z),Gu=s=>s*s*(3-2*s);function Wd(s){s?.userData.probes?.reset();let e=new Set;s?.traverse(t=>{t.isReflector&&e.add(t.getRenderTarget()),t.isInstancedMesh&&e.add(t),t.shadow&&e.add(t.shadow);for(let n of Object.values(t.material?.uniforms||{}))n.value?.isTexture&&e.add(n.value);for(let n of[t.material,t.material?.map,t.material?.bumpMap,t.material?.normalMap,t.geometry,t.material?.userData?.contactMap])n?.dispose&&e.add(n)});for(let t of e)t.dispose()}function L_(s,e){let t=[];s.traverse(n=>{n.isInstancedMesh&&!n.material.transparent&&(n.geometry.index||n.geometry.attributes.position).count*n.count>=3e4&&t.push(n),e&&n.isReflector&&n.getRenderTarget().setSize(320,320),e&&n.shadow&&n.shadow.mapSize.min(new Ne(1024,1024))});for(let n of t){let i=new Map;for(let r=0;r<n.count;r++){let o=new nt;n.getMatrixAt(r,o);let a=Math.floor(o.elements[12]/5)+","+Math.floor(o.elements[14]/5);i.has(a)||i.set(a,[]),i.get(a).push(o)}if(!(i.size<2)){for(let r of i.values()){let o=new mi(n.geometry,n.material,r.length);r.forEach((a,c)=>o.setMatrixAt(c,a)),o.castShadow=n.castShadow,o.receiveShadow=n.receiveShadow,n.parent.add(o)}n.removeFromParent(),n.dispose()}}s.updateMatrixWorld(!0),s.matrixWorldAutoUpdate=!1}function Pb(s,{estate:e=!1}={}){let t=document.createElement("canvas"),n=matchMedia("(pointer: coarse)").matches||innerWidth<720,i=n&&(navigator.deviceMemory||4)<6,r=!e&&!(n&&devicePixelRatio>=2),o=t.getContext("webgl2",{antialias:r,alpha:!1,powerPreference:"high-performance"});if(!o)throw Error("WebGL 2 is disabled");let a=new yc({canvas:t,context:o,antialias:r,alpha:!1,powerPreference:"high-performance"});a.shadowMap.enabled=!0,a.shadowMap.type=e?uo:ba,a.shadowMap.autoUpdate=!1;let c=Math.min(3840,o.getParameter(o.MAX_RENDERBUFFER_SIZE),o.getParameter(o.MAX_TEXTURE_SIZE)),l=sd(a),u=3840*2160,f=[34e4,51e4,76e4,108e4,156e4,225e4],d=n?2:3,m=0,g=0,_=!1,h=a.domElement;h.className="viewport",h.setAttribute("aria-label","Drag to look around. Tap the floor to walk or use W A S D."),h.tabIndex=0;let p=new kt(64,1,.045,125);p.layers.enable(1);let M=!!o.getExtension("EXT_color_buffer_float"),v=new lo,x=new hn(new z(0,1,0),0),y=null,b=0,T=0,E=!1,S=57,w=14,P=!0,O=!0;function C(Pe,D){w=Pe,P=D,O=!0,L()}let U="",N;function W(Pe){if(!G||Ae||pe||!H.estate)return;let D=Pe.join(".");if(U===D)return;let[R,X,ee,xe,ge]=Pe,Ue=!U;U=D,s.dataset.decor=D;let _e=G.userData;_e.setFinish?.(R,X,ee),_e.setFurniture?.(xe),_e.setFabric?.(ge),clearTimeout(N),!Ue&&_e.probes&&(N=setTimeout(()=>{ze||_e!==G.userData||(_e.probes.reset(),_e.captureRooms=!0,L())},520)),L()}let H,G,ne,le,pe,Ae,ie,Ke="",Ee="",k=null,Z=null,Te=[],ye=0,Be=0,ze=!1,Je=!1,B=new Set,ve=new AbortController,ce=(Pe,D,R)=>Pe.addEventListener(D,R,{signal:ve.signal}),he=document.createElement("div");he.className="hintWalk";let ae=document.createElement("div");ae.className="walkPad",ae.setAttribute("aria-label","Drag to walk in any direction"),ae.innerHTML="<span></span><b></b>";let Ie=ae.querySelector("b"),Se=null,Ce=null,Ye,He=!1;s.replaceChildren(h,he,ae);let L=()=>{!ze&&G?.userData.dirtyShadows&&(a.shadowMap.needsUpdate=!0,G.userData.dirtyShadows=!1),!ze&&!ye&&(ye=requestAnimationFrame(Ge))},A=l.floating?rd(s,L):null,j=l.floating&&c>=3840&&!!globalThis.CompressionStream,fe=0,se,F=null,Y=!1;function V(){clearTimeout(se),++fe,A?.hide()}function J(){let Pe=fe;se=setTimeout(async()=>{if(!(Y||ze||Pe!==fe||!A.enabled)){if(F){J();return}try{F=l.pixels();let D=await F;!ze&&Pe===fe&&A.enabled&&A.present(D)}catch(D){ze||console.warn("HDR display unavailable",D)}finally{F=null}}},160)}ce(h,"webglcontextlost",V),ce(h,"webglcontextrestored",()=>{G?.userData.probes?.reset(),G&&(G.userData.captureRooms=!0),a.shadowMap.needsUpdate=!0,L()});function re(){let Pe=s.clientWidth,D=s.clientHeight;!Pe||!D||(Ye=null,p.aspect=Pe/D,p.fov=pe?H.a.id==="promenade"?68:48:p.aspect<.83?H.estate?75:83:H.estate?57:65,S=p.fov,p.updateProjectionMatrix(),L())}function Q(){let Pe=new yi().load(H.media[H.a.media].file,L);Pe.colorSpace=Rt;let D=H.a.id==="promenade",R=D?new Nn(28,80,54):new Zn(28,28,35,72,1,!0,-1.69,3.38);R.scale(-1,1,1);let X=new dt(R,new Dt({map:Pe,side:bt}));X.rotation.y=D?-Math.PI/2:Math.PI,X.position.y=1.6,G.add(X),ie={x:0,z:0,pitch:0,yaw:D?.56:0},H.reduced||(k={pan:!0,start:performance.now(),from:ie.yaw+.28,to:ie.yaw,duration:2100})}function ue(Pe){V(),H=Pe,pe=H.s.mode==="neighborhood",Ae=H.s.mode==="amenities";let D=pe?"street-"+H.a.id:Ae?["pool","gym","spa"].includes(H.a.id)?"club":H.a.id==="roof"?"roof":"ground":"flat-"+H.u.id,R=E;E=!!(H.estate&&H.overview&&!pe&&!Ae),T=E&&H.arrive&&!H.reduced?1:0;let X=D+(!pe&&H.ultra?"-uhd":""),ee=Ae||pe?H.a.id:H.r.id+(H.s.mode==="view"?"-view":"");if(Ke===X&&Ee===ee&&!H.revisit){H.reduced&&k&&$e(),L();return}let xe=Ke&&Ke.replace(/-uhd$/,"")===D&&Ee===ee;if(Ee=ee,He=!1,Se=null,Ie.style.transform="",B.clear(),Ke!==X){if(k=Z=null,B.clear(),U="",clearTimeout(N),delete s.dataset.decor,Ke=X,Wd(G),b=E?1:0,y=null,O=!0,G=new zr,G.background=new ke("#e8dcc6"),pe)Q();else{let ge=H.ultra&&!i,Ue=ge?Object.fromEntries(Object.entries(H.media).map(([K,we])=>[K,we.ultra?{...we,...we.ultra}:we])):H.media;if(ne=(Ae?zd:Od)(G,{...H,ultra:ge,media:Ue,reflections:M},L),H.estate){L_(G,n&&!ge);let K=G,we=K.userData;we.waiting=!0;let Ve=Promise.allSettled([we.propsReady,...we.mapsPending||[]]);we.probes&&Ve.then(()=>{ze||K!==G||(we.captureRooms=!0,L())}),we.appearance=Promise.race([Ve,new Promise(et=>setTimeout(et,1600))]).then(()=>{we.waiting=!1,!ze&&G===K&&L()})}if(G.userData.propsReady){let K=G;s.dataset.furniture="loading",G.userData.propsReady.then(()=>{!ze&&G===K&&(s.dataset.furniture="ready",L())}).catch(we=>console.warn("Some furnishings did not load",we))}else delete s.dataset.furniture;le=Gd(ne);let _e=ne.stops[Ee]||Object.values(ne.stops)[0];if(xe||(ie={..._e,...le.snap(_e)}),!E&&H.arrive&&!H.reduced&&Ee==="living"&&ne.stops.balcony){let K=ne.stops.balcony;ie={...le.snap(K),yaw:Math.atan2(K.x-_e.x,K.z-_e.z),pitch:-.065},be(_e)}a.shadowMap.needsUpdate=!0}!H.reduced&&!H.arrive&&h.animate([{opacity:.24},{opacity:1}],{duration:460})}else if(E||R||b>0){if(k=Z=null,!E&&(H.land||!R)){let ge=ne.stops[Ee];ie={...ge,...le.snap(ge)}}H.reduced&&(b=E?1:0)}else pe?ie.yaw=H.a.id==="promenade"?.56:0:be(ne.stops[Ee]);E&&!y&&(y=ad(G,H.u,a)),y&&b===0&&y.section(0,w),ae.hidden=pe||E||b>0,he.textContent=pe?"Drag to look around":"Drag to look \xB7 Tap the floor to walk",he.hidden=E||b>0,s.dataset.moving=k||b!==Number(E)?"yes":"no",s.dataset.location=Ee,re(),Le(),L()}function Le(){if(Te.forEach(D=>D.btn.remove()),Te=[],pe)return;let Pe=Ae?[...H.p.amenities,{id:"skyline",name:"Skyline"},{id:"lounge",name:"Lounge"},{id:"bench",name:"Garden path"}]:H.u.rooms;for(let D of Pe){if(!ne.stops[D.id]||!E&&D.id===Ee)continue;let R=document.createElement("button");R.className="walkMark",R.textContent=D.name,E&&(R.className="roomPin",R.setAttribute("aria-label","Enter "+D.name),R.dataset.label=D.name,R.textContent=String(Pe.indexOf(D)+1).padStart(2,"0")),R.hidden=!0,["bench","skyline","lounge"].includes(D.id)?R.onclick=()=>{Ee=D.id,be(ne.stops[Ee]),Le()}:R.dataset.do=(Ae?"spot:":"room:")+D.id,s.append(R),Te.push({btn:R,target:ne.stops[D.id],rect:D.rect})}}function De(){let Pe=s.clientWidth,D=s.clientHeight,R=[];for(let{btn:X,target:ee,rect:xe}of Te){if(X.hidden||(X.hidden=!0),E&&!Z&&!T&&b===1&&xe){let[K,we,Ve,et]=xe,Tt=new z(K+Ve/2,.58,we+et/2).project(p),jt=(Tt.x+1)*Pe*.5,Qt=(1-Tt.y)*D*.5;R.every(([vn,yn])=>Math.hypot(jt-vn,Qt-yn)>28)&&(X.style.transform="translate("+jt+"px,"+Qt+"px) translate(-50%,-50%)",X.hidden=!1,R.push([jt,Qt]));continue}if(E||b>0||k||Z||R.length>=3)continue;let ge=new z(ee.x,.62,ee.z).project(p);if(ge.z>1||ge.z<0||Math.abs(ge.x)>1||Math.abs(ge.y)>1)continue;let Ue=(ge.x+1)*Pe*.5,_e=(1-ge.y)*D*.5;Ue<72||Ue>Pe-72||_e<D*.28||_e>D*.68||R.some(([K,we])=>Math.abs(Ue-K)<138&&Math.abs(_e-we)<46)||Hu(ie,ee)<1||!le.clear(ie,ee)||(X.style.transform=`translate(${Ue}px,${_e}px) translate(-50%,-50%)`,X.hidden=!1,R.push([Ue,_e]))}}function be(Pe){if(!Pe)return;let D=le.route(ie,Pe);D.length&&(k={...Hd({...ie},Pe,D),start:performance.now(),elapsed:0},H.reduced&&$e(),L())}function $e(){k&&(k.pan?ie.yaw=k.to:k.sample(1,ie),k=null)}function q(Pe,D){if(!Je){if(k){k.elapsed=(k.elapsed||0)+Math.min(145,Math.max(0,Pe-k.start)),k.start=Pe;let R=Eo(k.elapsed/k.duration,0,1);if(R===1){$e();return}if(k.pan){ie.yaw=k.from+(k.to-k.from)*Gu(R);return}k.sample(R,ie)}else if(B.size||Se){let R=X=>Number(B.has(X));if(ie.yaw+=D*1.53*(R("arrowleft")-R("arrowright")),ie.pitch+=D*(R("arrowup")-R("arrowdown")),!pe){let X=R("w")-R("s")-(Se?.z||0),ee=R("d")-R("a")+(Se?.x||0),xe=D*1.72/Math.max(1,Math.hypot(X,ee)),ge=(Math.cos(ie.yaw)*ee-Math.sin(ie.yaw)*X)*xe,Ue=(-Math.sin(ie.yaw)*ee-Math.cos(ie.yaw)*X)*xe;le.clear(ie,{x:ie.x+ge,z:ie.z+Ue})&&le.valid(ie.x+ge,ie.z+Ue)?(ie.x+=ge,ie.z+=Ue):le.valid(ie.x+ge,ie.z)&&le.clear(ie,{x:ie.x+ge,z:ie.z})?ie.x+=ge:le.valid(ie.x,ie.z+Ue)&&le.clear(ie,{x:ie.x,z:ie.z+Ue})&&(ie.z+=Ue)}}}}function Re(){if(!He||Ae||pe)return;let Pe=H.u.rooms.find(({rect:[D,R,X,ee]})=>ie.x>=D&&ie.x<D+X&&ie.z>=R&&ie.z<R+ee);!Pe||Pe.id===Ee||Pe.id+"-view"===Ee||(Ee=Pe.id,s.dataset.location=Ee,H.crossed?.(Pe),Le())}function Fe(Pe,D){let R=s.clientWidth,X=s.clientHeight;if(!R||!X)return;let ee=H.estate&&H.ultra&&!pe,xe=Pe&&!ee;_&&xe&&D>0?(g=D<20?g+1:0,m=D>38?m+(D>85?2:1):Math.max(0,m-1),(m>=5||g>=48)&&(d=Eo(d+(g>=48?1:-1),0,f.length-1),m=g=0)):m=g=0,_=xe;let ge=Math.min(c/Math.max(R,X),Math.sqrt(u/(R*X)),H.ultra&&!pe?1/0:Math.max(H.estate?1.2:1,devicePixelRatio),xe?Math.sqrt(f[d]/(R*X)):1/0),Ue=Math.round(R*ge),_e=Math.round(X*ge);xe&&Math.abs(h.width-Ue)<Ue*.15&&Math.abs(h.height-_e)<_e*.15&&(Ue=h.width,_e=h.height),(h.width!==Ue||h.height!==_e)&&a.setSize(Ue,_e,!1);let K=o.drawingBufferWidth+"\xD7"+o.drawingBufferHeight;s.dataset.resolution!==K&&(s.dataset.resolution=K);let we=ee?"fixed":"adaptive";if(s.dataset.quality!==we&&(s.dataset.quality=we),A?.streaming&&H.estate&&!Y?(clearTimeout(se),++fe):V(),H.estate){let Ve=l.draw(G,p,Ue,_e,xe,Y?null:A);!Pe&&!Ve&&A?.enabled&&!Y&&J()}else a.render(G,p)}function Ge(Pe){if(ye=0,ze||!G||G.userData.waiting)return;let D=Pe-Be;if(q(Pe,Math.min(.06,D/1e3)),Be=Pe,Re(),pe){let et=H.a.id==="promenade",Tt=(et?3.09:1.68)-Math.atan(Math.tan(p.fov*Math.PI/360)*p.aspect);ie.yaw=Eo(ie.yaw,-Tt,Tt),ie.pitch=Eo(ie.pitch,et?-.45:-.084,et?.45:.084)}else ie.pitch=Eo(ie.pitch,-1.23,1.2);p.position.set(ie.x,1.6,ie.z);let R=H.estate&&!pe?ie.pitch*.86*Math.exp(-Math.pow(ie.pitch/.43,4)):0;p.rotation.set(ie.pitch-R,ie.yaw,0,"YXZ");let X=p.projectionMatrix,ee=Math.tan(R)*X.elements[5];X.elements[9]!==ee&&(X.elements[9]=ee,p.projectionMatrixInverse.copy(X).invert()),O&&!Ae&&!pe&&G.userData.setLight&&(O=!1,G.userData.setLight(w,P),G.userData.dirtyShadows&&(a.shadowMap.needsUpdate=!0,G.userData.dirtyShadows=!1),s.dataset.hour=String(w),s.dataset.lamps=P?"on":"off");let xe=E?1:0,ge=b!==xe;if(ge&&!Je){let et=Math.min(85,D)/1390;b=xe?Math.min(1,b+et):Math.max(0,b-et)}y&&(b>0||ge)&&(T&&!Je&&(T=Math.max(0,T-Math.min(75,D)/930)),y.compose(p,ie,Gu(b),R,S,w,Gu(T)),ae.hidden=b>0),G.userData.captureRooms&&b===0&&(G.userData.captureRooms=!1,G.userData.probes?.bake(a));let Ue=T?"revealing":b!==xe?"flight":E?"plan":"inside";s.dataset.view!==Ue&&(s.dataset.view=Ue);let _e=!!(!Je&&(T||b!==xe||k||Z||B.size||Se)),K=!_e||H.estate&&H.ultra;for(let et of G.children)et.isReflector&&(et.visible=b>0?!1:et.userData.marble?K:et.userData.glazing?K&&Math.abs(ie.x-et.position.x)<9:Hu(ie,et.position)<2.85);if(G.userData.moveDoors){let et=String(G.userData.moveDoors(ie));s.dataset.openDoors!==et&&(s.dataset.openDoors=et)}else s.dataset.openDoors&&delete s.dataset.openDoors;Fe(_e,D),De();let we=b>0?[p.position.x,p.position.z,p.rotation.y,p.rotation.x]:[ie.x,ie.z,ie.yaw,ie.pitch];s.dataset.camera=we.map(et=>et.toFixed(3)).join(",");let Ve=T||k||b!==xe?"yes":"no";s.dataset.moving!==Ve&&(s.dataset.moving=Ve),H.frame&&H.frame(ie,Ee),!Je&&(T||b!==xe||k||B.size||Se)?L():!k&&!Z&&!Se&&!pe&&H.rest?.(Ee)}function me(Pe){Je=Pe,k&&(k.start=performance.now()),L()}function Me(){H.interrupt?.(),Je=!1,He=!0,k=null,he.hidden=!0}function qe(Pe){if(ae.hidden||Ce!==Pe.pointerId)return;let D=Ye||(Ye=ae.getBoundingClientRect()),R=Pe.clientX-D.x-D.width*.5,X=Pe.clientY-D.y-D.height*.5,ee=D.width*.32,xe=Math.max(ee,Math.hypot(R,X));Se={x:R/xe,z:X/xe},Ie.style.setProperty("transform","translate("+Se.x*ee+"px,"+Se.z*ee+"px)"),L()}function Qe(Pe){Pe&&Pe.pointerId!==Ce||(Ye=Ce=null,Se=null,Ie.style.transform="",L())}ce(ae,"pointerdown",Pe=>{Ce==null&&(Pe.preventDefault(),Ce=Pe.pointerId,ae.setPointerCapture(Pe.pointerId),Me(),qe(Pe))}),ce(ae,"pointermove",qe),ce(ae,"lostpointercapture",Qe),ce(ae,"pointerup",Qe),ce(ae,"pointercancel",Qe),ce(h,"pointerdown",Pe=>{Z||Pe.pointerType==="mouse"&&Pe.button!==0||b===Number(E)&&(Me(),E&&(He=!1),Z={pointer:Pe.pointerId,x:Pe.clientX,y:Pe.clientY,yaw:ie.yaw,pitch:ie.pitch},h.setPointerCapture(Pe.pointerId),he.hidden=!0)}),ce(h,"pointermove",Pe=>{if(Z?.pointer!==Pe.pointerId)return;let D=Pe.clientX-Z.x,R=Pe.clientY-Z.y;if(!(!Z.rotated&&Math.hypot(D,R)<5)){if(E){y.swing(D,R),Z.x=Pe.clientX,Z.y=Pe.clientY,Z.rotated=!0,L();return}k=null,ie.yaw=Z.yaw+D*.0043,ie.pitch=Z.pitch+R*.0037,L()}}),ce(h,"pointercancel",Pe=>{Z?.pointer===Pe.pointerId&&(Z=null,L())}),ce(h,"pointerup",Pe=>{if(Z?.pointer!==Pe.pointerId)return;let D=!Z.rotated&&Math.hypot(Pe.clientX-Z.x,Pe.clientY-Z.y)<6;if(Z=null,D&&!pe&&Ce==null){let R=h.getBoundingClientRect();v.setFromCamera({x:(Pe.clientX-R.left)/R.width*2-1,y:1-(Pe.clientY-R.top)/R.height*2},p);let X=v.ray.intersectPlane(x,new z);if(E){let ee=v.ray.intersectPlane(new hn(new z(0,1,0),-.55),new z),xe=ee&&H.u.rooms.find(({rect:[ge,Ue,_e,K]})=>ee.x>=ge&&ee.x<=ge+_e&&ee.z>=Ue&&ee.z<=Ue+K);xe?H.pick?.(xe.id):ee&&ee.x>=0&&ee.x<=H.u.width&&ee.z>=0&&ee.z<=H.u.height&&H.pick?.("living"),L();return}if(X){let ee=Hu(X,ie),xe=Math.min(ee,5)/(ee||1);be({x:ie.x+(X.x-ie.x)*xe,z:ie.z+(X.z-ie.z)*xe,yaw:ie.yaw,pitch:ie.pitch,keepHeading:!0})}}L()}),ce(window,"keydown",Pe=>{let D=Pe.key.toLowerCase();if(!(Pe.target.closest("input,select,aside,#popover,#designStudio")||H?.blocked?.()||Pe.ctrlKey||Pe.metaKey||!["w","a","s","d","arrowup","arrowdown","arrowleft","arrowright"].includes(D))){if(Pe.preventDefault(),E||b>0){E&&y.swing(D==="arrowleft"?-12:D==="arrowright"?12:0,D==="arrowup"?12:D==="arrowdown"?-12:0),L();return}Me(),B.add(D),he.hidden=!0,k=null,L()}}),ce(window,"keyup",Pe=>{B.delete(Pe.key.toLowerCase()),L()}),ce(window,"blur",()=>{B.clear(),Z=null,Qe()});async function vt(Pe=!1){if(!G||pe||c<3840)throw Error("4K is unavailable on this device");let D=G;if(await Promise.all([D.userData.propsReady,...D.userData.mapsPending||[]]),ze||G!==D)throw Error("View changed before capture");if(Y)throw Error("An image is already being saved");let R=p.aspect<1,X=R?2160:3840,ee=R?3840:2160,xe=p.clone();if(xe.aspect=X/ee,xe.updateProjectionMatrix(),xe.projectionMatrix.elements[9]=p.projectionMatrix.elements[9],xe.projectionMatrixInverse.copy(xe.projectionMatrix).invert(),Pe){if(!H.estate||!j)throw Error("HDR export unavailable");Y=!0,V();try{if(F&&await F,ze||D!==G)throw Error("View changed before capture");return l.draw(D,xe,X,ee),await od(await l.pixels())}finally{Y=!1,ze||L()}}return new Promise((ge,Ue)=>{try{if(a.setSize(X,ee,!1),H.estate?l.draw(G,xe,X,ee):a.render(G,xe),o.drawingBufferWidth!==X||o.drawingBufferHeight!==ee)throw Error("4K is unavailable on this device");h.toBlob(_e=>_e?ge(_e):Ue(Error("Cannot save this frame")),"image/jpeg",.97)}finally{L()}})}function xt(){ze=!0,clearTimeout(N),delete s.dataset.decor,V(),A?.destroy();for(let Pe of["furniture","quality","hdr","openDoors","view","hour","lamps"])delete s.dataset[Pe];ve.abort(),cancelAnimationFrame(ye),Wd(G),l.dispose(),a.dispose(),a.forceContextLoss(),h.remove(),he.remove(),ae.remove(),Te.forEach(Pe=>Pe.btn.remove())}return{visit:ue,decorate:W,lighting:C,destroy:xt,resize:re,pause:me,snapshot:vt,hdrCapable:j,get movingHdr(){return!!A?.streaming},appearance:()=>G?.userData.appearance}}export{Pb as createTour,b_ as preloadProps};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
