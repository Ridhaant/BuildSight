var Ih=0,bl=1,Ph=2;var uo=1,ba=2,ei=3,Wn=0,$t=1,bt=2,bi=0,Ki=1,Sl=2,wl=3,Tl=4,Dh=5,Li=100,Lh=101,Uh=102,Nh=103,Fh=104,Oh=200,Bh=201,zh=202,kh=203,ta=204,na=205,Vh=206,Hh=207,Gh=208,Wh=209,Xh=210,qh=211,Yh=212,Zh=213,Kh=214,Sa=0,wa=1,Ta=2,Ji=3,Ea=4,Aa=5,Ra=6,Ca=7,Ia=0,Jh=1,$h=2,Si=0,jh=1,Qh=2,ef=3,tf=4,nf=5,sf=6,rf=7,al="attached",of="detached",El=300,ls=301,us=302,Pa=303,Da=304,ho=306,un=1e3,qn=1001,Ui=1002,jt=1003,La=1004;var hs=1005;var Ht=1006,nr=1007;var fn=1008;var Xn=1009,Al=1010,Rl=1011,ir=1012,Ua=1013,ti=1014,Un=1015,wn=1016,Na=1017,Fa=1018,sr=1020,Cl=35902,Il=35899,Pl=1021,Dl=1022,en=1023,Fs=1026,rr=1027,Oi=1028,Oa=1029,Ll=1030,Ba=1031;var za=1033,fo=33776,po=33777,mo=33778,go=33779,ka=35840,Va=35841,Ha=35842,Ga=35843,Wa=36196,Xa=37492,qa=37496,Ya=37808,Za=37809,Ka=37810,Ja=37811,$a=37812,ja=37813,Qa=37814,ec=37815,tc=37816,nc=37817,ic=37818,sc=37819,rc=37820,oc=37821,ac=36492,cc=36494,lc=36495,uc=36283,hc=36284,fc=36285,dc=36286;var $i=2300,ji=2301,ea=2302,cl=2400,ll=2401,ul=2402,af=2500;var Ul=0,xo=1,or=2,cf=3200,lf=3201;var pc=0,uf=1,Tn="",At="srgb",qt="srgb-linear",Dr="linear",Mt="srgb";var Yi=7680;var hl=519,hf=512,ff=513,df=514,Nl=515,pf=516,mf=517,gf=518,xf=519,ia=35044;var Fl="300 es",Gn=2e3,Lr=2001;var fi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Hu=1234567,Rr=Math.PI/180,Qi=180/Math.PI;function In(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[s&255]+tn[s>>8&255]+tn[s>>16&255]+tn[s>>24&255]+"-"+tn[e&255]+tn[e>>8&255]+"-"+tn[e>>16&15|64]+tn[e>>24&255]+"-"+tn[t&63|128]+tn[t>>8&255]+"-"+tn[t>>16&255]+tn[t>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function ut(s,e,t){return Math.max(e,Math.min(t,s))}function Ol(s,e){return(s%e+e)%e}function kd(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Vd(s,e,t){return s!==e?(t-s)/(e-s):0}function Cr(s,e,t){return(1-t)*s+t*e}function Hd(s,e,t,n){return Cr(s,e,1-Math.exp(-t*n))}function Gd(s,e=1){return e-Math.abs(Ol(s,e*2)-e)}function Wd(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Xd(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function qd(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Yd(s,e){return s+Math.random()*(e-s)}function Zd(s){return s*(.5-Math.random())}function Kd(s){s!==void 0&&(Hu=s);let e=Hu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Jd(s){return s*Rr}function $d(s){return s*Qi}function jd(s){return(s&s-1)===0&&s!==0}function Qd(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function ep(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function tp(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),d=o((e-n)/2),m=r((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":s.set(a*u,c*h,c*d,a*l);break;case"YZY":s.set(c*d,a*u,c*h,a*l);break;case"ZXZ":s.set(c*h,c*d,a*u,a*l);break;case"XZX":s.set(a*u,c*g,c*m,a*l);break;case"YXY":s.set(c*m,a*u,c*g,a*l);break;case"ZYZ":s.set(c*g,c*m,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Hn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function yt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var ar={DEG2RAD:Rr,RAD2DEG:Qi,generateUUID:In,clamp:ut,euclideanModulo:Ol,mapLinear:kd,inverseLerp:Vd,lerp:Cr,damp:Hd,pingpong:Gd,smoothstep:Wd,smootherstep:Xd,randInt:qd,randFloat:Yd,randFloatSpread:Zd,seededRandom:Kd,degToRad:Jd,radToDeg:$d,isPowerOfTwo:jd,ceilPowerOfTwo:Qd,floorPowerOfTwo:ep,setQuaternionFromProperEuler:tp,normalize:yt,denormalize:Hn},Le=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Pn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],u=n[i+2],h=n[i+3],d=r[o+0],m=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=m,e[t+2]=g,e[t+3]=x;return}if(h!==x||c!==d||l!==m||u!==g){let f=1-a,p=c*d+l*m+u*g+h*x,v=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let b=Math.sqrt(y),M=Math.atan2(b,p*v);f=Math.sin(f*M)/b,a=Math.sin(a*M)/b}let _=a*v;if(c=c*f+d*_,l=l*f+m*_,u=u*f+g*_,h=h*f+x*_,f===1-a){let b=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=b,l*=b,u*=b,h*=b}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],u=n[i+3],h=r[o],d=r[o+1],m=r[o+2],g=r[o+3];return e[t]=a*g+u*h+c*m-l*d,e[t+1]=c*g+u*d+l*h-a*m,e[t+2]=l*g+u*m+a*d-c*h,e[t+3]=u*g-a*h-c*d-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(i/2),h=a(r/2),d=c(n/2),m=c(i/2),g=c(r/2);switch(o){case"XYZ":this._x=d*u*h+l*m*g,this._y=l*m*h-d*u*g,this._z=l*u*g+d*m*h,this._w=l*u*h-d*m*g;break;case"YXZ":this._x=d*u*h+l*m*g,this._y=l*m*h-d*u*g,this._z=l*u*g-d*m*h,this._w=l*u*h+d*m*g;break;case"ZXY":this._x=d*u*h-l*m*g,this._y=l*m*h+d*u*g,this._z=l*u*g+d*m*h,this._w=l*u*h-d*m*g;break;case"ZYX":this._x=d*u*h-l*m*g,this._y=l*m*h+d*u*g,this._z=l*u*g-d*m*h,this._w=l*u*h+d*m*g;break;case"YZX":this._x=d*u*h+l*m*g,this._y=l*m*h+d*u*g,this._z=l*u*g-d*m*h,this._w=l*u*h-d*m*g;break;case"XZY":this._x=d*u*h-l*m*g,this._y=l*m*h-d*u*g,this._z=l*u*g+d*m*h,this._w=l*u*h+d*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(u-c)*m,this._y=(r-l)*m,this._z=(o-i)*m}else if(n>a&&n>h){let m=2*Math.sqrt(1+n-a-h);this._w=(u-c)/m,this._x=.25*m,this._y=(i+o)/m,this._z=(r+l)/m}else if(a>h){let m=2*Math.sqrt(1+a-n-h);this._w=(r-l)/m,this._x=(i+o)/m,this._y=.25*m,this._z=(c+u)/m}else{let m=2*Math.sqrt(1+h-n-a);this._w=(o-i)/m,this._x=(r+l)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+i*l-r*c,this._y=i*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-i*a,this._w=o*u-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let m=1-t;return this._w=m*o+t*this._w,this._x=m*n+t*this._x,this._y=m*i+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,d=Math.sin(t*u)/l;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=i*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Gu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Gu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),u=2*(a*t-r*i),h=2*(r*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=i+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Pc.copy(this).projectOnVector(e),this.sub(Pc)}reflect(e){return this.sub(Pc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Pc=new O,Gu=new Pn,ct=class s{constructor(e,t,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],d=n[2],m=n[5],g=n[8],x=i[0],f=i[3],p=i[6],v=i[1],y=i[4],_=i[7],b=i[2],M=i[5],T=i[8];return r[0]=o*x+a*v+c*b,r[3]=o*f+a*y+c*M,r[6]=o*p+a*_+c*T,r[1]=l*x+u*v+h*b,r[4]=l*f+u*y+h*M,r[7]=l*p+u*_+h*T,r[2]=d*x+m*v+g*b,r[5]=d*f+m*y+g*M,r[8]=d*p+m*_+g*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+i*r*l-i*o*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,d=a*c-u*r,m=l*r-o*c,g=t*h+n*d+i*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=h*x,e[1]=(i*l-u*n)*x,e[2]=(a*n-i*o)*x,e[3]=d*x,e[4]=(u*t-i*c)*x,e[5]=(i*r-a*t)*x,e[6]=m*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Dc.makeScale(e,t)),this}rotate(e){return this.premultiply(Dc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Dc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Dc=new ct;function Bl(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Os(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function _f(){let s=Os("canvas");return s.style.display="block",s}var Wu={};function Bs(s){s in Wu||(Wu[s]=!0,console.warn(s))}function vf(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Xu=new ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qu=new ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function np(){let s={enabled:!0,workingColorSpace:qt,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Mt&&(i.r=hi(i.r),i.g=hi(i.g),i.b=hi(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Mt&&(i.r=Ns(i.r),i.g=Ns(i.g),i.b=Ns(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Tn?Dr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return Bs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return Bs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[qt]:{primaries:e,whitePoint:n,transfer:Dr,toXYZ:Xu,fromXYZ:qu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:At},outputColorSpaceConfig:{drawingBufferColorSpace:At}},[At]:{primaries:e,whitePoint:n,transfer:Mt,toXYZ:Xu,fromXYZ:qu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:At}}}),s}var gt=np();function hi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ns(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Ms,sa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ms===void 0&&(Ms=Os("canvas")),Ms.width=e.width,Ms.height=e.height;let i=Ms.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Ms}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Os("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=hi(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(hi(t[n]/255)*255):t[n]=hi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ip=0,zs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=In(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Lc(i[o].image)):r.push(Lc(i[o]))}else r=Lc(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Lc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?sa.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var sp=0,Uc=new O,Yt=class s extends fi{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=qn,i=qn,r=Ht,o=fn,a=en,c=Xn,l=s.DEFAULT_ANISOTROPY,u=Tn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=In(),this.name="",this.source=new zs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Le(0,0),this.repeat=new Le(1,1),this.center=new Le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ct,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Uc).x}get height(){return this.source.getSize(Uc).y}get depth(){return this.source.getSize(Uc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==El)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case un:e.x=e.x-Math.floor(e.x);break;case qn:e.x=e.x<0?0:1;break;case Ui:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case un:e.y=e.y-Math.floor(e.y);break;case qn:e.y=e.y<0?0:1;break;case Ui:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Yt.DEFAULT_IMAGE=null;Yt.DEFAULT_MAPPING=El;Yt.DEFAULT_ANISOTROPY=1;var lt=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],m=c[5],g=c[9],x=c[2],f=c[6],p=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(g-f)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(g+f)<.1&&Math.abs(l+m+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,_=(m+1)/2,b=(p+1)/2,M=(u+d)/4,T=(h+x)/4,A=(g+f)/4;return y>_&&y>b?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=M/n,r=T/n):_>b?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=M/i,r=A/i):b<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(b),n=T/r,i=A/r),this.set(n,i,r,t),this}let v=Math.sqrt((f-g)*(f-g)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(v)<.001&&(v=1),this.x=(f-g)/v,this.y=(h-x)/v,this.z=(d-u)/v,this.w=Math.acos((l+m+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this.w=ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this.w=ut(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ra=class extends fi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ht,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t);let i={width:e,height:t,depth:n.depth},r=new Yt(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Ht,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new zs(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qt=class extends ra{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ur=class extends Yt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=jt,this.minFilter=jt,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var di=class extends Yt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=jt,this.minFilter=jt,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Gt=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,zn):zn.fromBufferAttribute(r,o),zn.applyMatrix4(e.matrixWorld),this.expandByPoint(zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ao.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ao.copy(n.boundingBox)),Ao.applyMatrix4(e.matrixWorld),this.union(Ao)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,zn),zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(vr),Ro.subVectors(this.max,vr),bs.subVectors(e.a,vr),Ss.subVectors(e.b,vr),ws.subVectors(e.c,vr),Ei.subVectors(Ss,bs),Ai.subVectors(ws,Ss),Gi.subVectors(bs,ws);let t=[0,-Ei.z,Ei.y,0,-Ai.z,Ai.y,0,-Gi.z,Gi.y,Ei.z,0,-Ei.x,Ai.z,0,-Ai.x,Gi.z,0,-Gi.x,-Ei.y,Ei.x,0,-Ai.y,Ai.x,0,-Gi.y,Gi.x,0];return!Nc(t,bs,Ss,ws,Ro)||(t=[1,0,0,0,1,0,0,0,1],!Nc(t,bs,Ss,ws,Ro))?!1:(Co.crossVectors(Ei,Ai),t=[Co.x,Co.y,Co.z],Nc(t,bs,Ss,ws,Ro))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ri),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ri=[new O,new O,new O,new O,new O,new O,new O,new O],zn=new O,Ao=new Gt,bs=new O,Ss=new O,ws=new O,Ei=new O,Ai=new O,Gi=new O,vr=new O,Ro=new O,Co=new O,Wi=new O;function Nc(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Wi.fromArray(s,r);let a=i.x*Math.abs(Wi.x)+i.y*Math.abs(Wi.y)+i.z*Math.abs(Wi.z),c=e.dot(Wi),l=t.dot(Wi),u=n.dot(Wi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var rp=new Gt,yr=new O,Fc=new O,pn=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):rp.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;yr.subVectors(e,this.center);let t=yr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(yr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Fc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(yr.copy(e.center).add(Fc)),this.expandByPoint(yr.copy(e.center).sub(Fc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},oi=new O,Oc=new O,Io=new O,Ri=new O,Bc=new O,Po=new O,zc=new O,Ni=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,oi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=oi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(oi.copy(this.origin).addScaledVector(this.direction,t),oi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Oc.copy(e).add(t).multiplyScalar(.5),Io.copy(t).sub(e).normalize(),Ri.copy(this.origin).sub(Oc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Io),a=Ri.dot(this.direction),c=-Ri.dot(Io),l=Ri.lengthSq(),u=Math.abs(1-o*o),h,d,m,g;if(u>0)if(h=o*c-a,d=o*a-c,g=r*u,h>=0)if(d>=-g)if(d<=g){let x=1/u;h*=x,d*=x,m=h*(h+o*d+2*a)+d*(o*h+d+2*c)+l}else d=r,h=Math.max(0,-(o*d+a)),m=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(o*d+a)),m=-h*h+d*(d+2*c)+l;else d<=-g?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-c),r),m=-h*h+d*(d+2*c)+l):d<=g?(h=0,d=Math.min(Math.max(-r,-c),r),m=d*(d+2*c)+l):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-c),r),m=-h*h+d*(d+2*c)+l);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),m=-h*h+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Oc).addScaledVector(Io,d),m}intersectSphere(e,t){oi.subVectors(e.center,this.origin);let n=oi.dot(this.direction),i=oi.dot(oi)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),h>=0?(a=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,oi)!==null}intersectTriangle(e,t,n,i,r){Bc.subVectors(t,e),Po.subVectors(n,e),zc.crossVectors(Bc,Po);let o=this.direction.dot(zc),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ri.subVectors(this.origin,e);let c=a*this.direction.dot(Po.crossVectors(Ri,Po));if(c<0)return null;let l=a*this.direction.dot(Bc.cross(Ri));if(l<0||c+l>o)return null;let u=-a*Ri.dot(zc);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},nt=class s{constructor(e,t,n,i,r,o,a,c,l,u,h,d,m,g,x,f){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,u,h,d,m,g,x,f)}set(e,t,n,i,r,o,a,c,l,u,h,d,m,g,x,f){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=d,p[3]=m,p[7]=g,p[11]=x,p[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Ts.setFromMatrixColumn(e,0).length(),r=1/Ts.setFromMatrixColumn(e,1).length(),o=1/Ts.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*u,m=o*h,g=a*u,x=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=m+g*l,t[5]=d-x*l,t[9]=-a*c,t[2]=x-d*l,t[6]=g+m*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*u,m=c*h,g=l*u,x=l*h;t[0]=d+x*a,t[4]=g*a-m,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=m*a-g,t[6]=x+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*u,m=c*h,g=l*u,x=l*h;t[0]=d-x*a,t[4]=-o*h,t[8]=g+m*a,t[1]=m+g*a,t[5]=o*u,t[9]=x-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*u,m=o*h,g=a*u,x=a*h;t[0]=c*u,t[4]=g*l-m,t[8]=d*l+x,t[1]=c*h,t[5]=x*l+d,t[9]=m*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,m=o*l,g=a*c,x=a*l;t[0]=c*u,t[4]=x-d*h,t[8]=g*h+m,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=m*h+g,t[10]=d-x*h}else if(e.order==="XZY"){let d=o*c,m=o*l,g=a*c,x=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+x,t[5]=o*u,t[9]=m*h-g,t[2]=g*h-m,t[6]=a*u,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(op,e,ap)}lookAt(e,t,n){let i=this.elements;return Mn.subVectors(e,t),Mn.lengthSq()===0&&(Mn.z=1),Mn.normalize(),Ci.crossVectors(n,Mn),Ci.lengthSq()===0&&(Math.abs(n.z)===1?Mn.x+=1e-4:Mn.z+=1e-4,Mn.normalize(),Ci.crossVectors(n,Mn)),Ci.normalize(),Do.crossVectors(Mn,Ci),i[0]=Ci.x,i[4]=Do.x,i[8]=Mn.x,i[1]=Ci.y,i[5]=Do.y,i[9]=Mn.y,i[2]=Ci.z,i[6]=Do.z,i[10]=Mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],d=n[9],m=n[13],g=n[2],x=n[6],f=n[10],p=n[14],v=n[3],y=n[7],_=n[11],b=n[15],M=i[0],T=i[4],A=i[8],S=i[12],w=i[1],L=i[5],F=i[9],P=i[13],R=i[2],C=i[6],G=i[10],Y=i[14],W=i[3],ie=i[7],q=i[11],Se=i[15];return r[0]=o*M+a*w+c*R+l*W,r[4]=o*T+a*L+c*C+l*ie,r[8]=o*A+a*F+c*G+l*q,r[12]=o*S+a*P+c*Y+l*Se,r[1]=u*M+h*w+d*R+m*W,r[5]=u*T+h*L+d*C+m*ie,r[9]=u*A+h*F+d*G+m*q,r[13]=u*S+h*P+d*Y+m*Se,r[2]=g*M+x*w+f*R+p*W,r[6]=g*T+x*L+f*C+p*ie,r[10]=g*A+x*F+f*G+p*q,r[14]=g*S+x*P+f*Y+p*Se,r[3]=v*M+y*w+_*R+b*W,r[7]=v*T+y*L+_*C+b*ie,r[11]=v*A+y*F+_*G+b*q,r[15]=v*S+y*P+_*Y+b*Se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],m=e[14],g=e[3],x=e[7],f=e[11],p=e[15];return g*(+r*c*h-i*l*h-r*a*d+n*l*d+i*a*m-n*c*m)+x*(+t*c*m-t*l*d+r*o*d-i*o*m+i*l*u-r*c*u)+f*(+t*l*h-t*a*m-r*o*h+n*o*m+r*a*u-n*l*u)+p*(-i*a*u-t*c*h+t*a*d+i*o*h-n*o*d+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],m=e[11],g=e[12],x=e[13],f=e[14],p=e[15],v=h*f*l-x*d*l+x*c*m-a*f*m-h*c*p+a*d*p,y=g*d*l-u*f*l-g*c*m+o*f*m+u*c*p-o*d*p,_=u*x*l-g*h*l+g*a*m-o*x*m-u*a*p+o*h*p,b=g*h*c-u*x*c-g*a*d+o*x*d+u*a*f-o*h*f,M=t*v+n*y+i*_+r*b;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/M;return e[0]=v*T,e[1]=(x*d*r-h*f*r-x*i*m+n*f*m+h*i*p-n*d*p)*T,e[2]=(a*f*r-x*c*r+x*i*l-n*f*l-a*i*p+n*c*p)*T,e[3]=(h*c*r-a*d*r-h*i*l+n*d*l+a*i*m-n*c*m)*T,e[4]=y*T,e[5]=(u*f*r-g*d*r+g*i*m-t*f*m-u*i*p+t*d*p)*T,e[6]=(g*c*r-o*f*r-g*i*l+t*f*l+o*i*p-t*c*p)*T,e[7]=(o*d*r-u*c*r+u*i*l-t*d*l-o*i*m+t*c*m)*T,e[8]=_*T,e[9]=(g*h*r-u*x*r-g*n*m+t*x*m+u*n*p-t*h*p)*T,e[10]=(o*x*r-g*a*r+g*n*l-t*x*l-o*n*p+t*a*p)*T,e[11]=(u*a*r-o*h*r-u*n*l+t*h*l+o*n*m-t*a*m)*T,e[12]=b*T,e[13]=(u*x*i-g*h*i+g*n*d-t*x*d-u*n*f+t*h*f)*T,e[14]=(g*a*i-o*x*i-g*n*c+t*x*c+o*n*f-t*a*f)*T,e[15]=(o*h*i-u*a*i+u*n*c-t*h*c-o*n*d+t*a*d)*T,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,u*a+n,u*c-i*o,0,l*c-i*a,u*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,d=r*l,m=r*u,g=r*h,x=o*u,f=o*h,p=a*h,v=c*l,y=c*u,_=c*h,b=n.x,M=n.y,T=n.z;return i[0]=(1-(x+p))*b,i[1]=(m+_)*b,i[2]=(g-y)*b,i[3]=0,i[4]=(m-_)*M,i[5]=(1-(d+p))*M,i[6]=(f+v)*M,i[7]=0,i[8]=(g+y)*T,i[9]=(f-v)*T,i[10]=(1-(d+x))*T,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=Ts.set(i[0],i[1],i[2]).length(),o=Ts.set(i[4],i[5],i[6]).length(),a=Ts.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],kn.copy(this);let l=1/r,u=1/o,h=1/a;return kn.elements[0]*=l,kn.elements[1]*=l,kn.elements[2]*=l,kn.elements[4]*=u,kn.elements[5]*=u,kn.elements[6]*=u,kn.elements[8]*=h,kn.elements[9]*=h,kn.elements[10]*=h,t.setFromRotationMatrix(kn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=Gn,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(n-i),d=(t+e)/(t-e),m=(n+i)/(n-i),g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===Gn)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Lr)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Gn,c=!1){let l=this.elements,u=2/(t-e),h=2/(n-i),d=-(t+e)/(t-e),m=-(n+i)/(n-i),g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===Gn)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===Lr)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ts=new O,kn=new nt,op=new O(0,0,0),ap=new O(1,1,1),Ci=new O,Do=new O,Mn=new O,Yu=new nt,Zu=new Pn,Dn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],u=i[9],h=i[2],d=i[6],m=i[10];switch(t){case"XYZ":this._y=Math.asin(ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ut(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ut(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ut(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Yu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Yu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zu.setFromEuler(this),this.setFromQuaternion(Zu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Dn.DEFAULT_ORDER="XYZ";var ks=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},cp=0,Ku=new O,Es=new Pn,ai=new nt,Lo=new O,Mr=new O,lp=new O,up=new Pn,Ju=new O(1,0,0),$u=new O(0,1,0),ju=new O(0,0,1),Qu={type:"added"},hp={type:"removed"},As={type:"childadded",child:null},kc={type:"childremoved",child:null},Rt=class s extends fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=In(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new O,t=new Dn,n=new Pn,i=new O(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new nt},normalMatrix:{value:new ct}}),this.matrix=new nt,this.matrixWorld=new nt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ks,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Es.setFromAxisAngle(e,t),this.quaternion.multiply(Es),this}rotateOnWorldAxis(e,t){return Es.setFromAxisAngle(e,t),this.quaternion.premultiply(Es),this}rotateX(e){return this.rotateOnAxis(Ju,e)}rotateY(e){return this.rotateOnAxis($u,e)}rotateZ(e){return this.rotateOnAxis(ju,e)}translateOnAxis(e,t){return Ku.copy(e).applyQuaternion(this.quaternion),this.position.add(Ku.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ju,e)}translateY(e){return this.translateOnAxis($u,e)}translateZ(e){return this.translateOnAxis(ju,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ai.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Lo.copy(e):Lo.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ai.lookAt(Mr,Lo,this.up):ai.lookAt(Lo,Mr,this.up),this.quaternion.setFromRotationMatrix(ai),i&&(ai.extractRotation(i.matrixWorld),Es.setFromRotationMatrix(ai),this.quaternion.premultiply(Es.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Qu),As.child=e,this.dispatchEvent(As),As.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(hp),kc.child=e,this.dispatchEvent(kc),kc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ai.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ai.multiply(e.parent.matrixWorld)),e.applyMatrix4(ai),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Qu),As.child=e,this.dispatchEvent(As),As.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,e,lp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,up,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),m=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Rt.DEFAULT_UP=new O(0,1,0);Rt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Vn=new O,ci=new O,Vc=new O,li=new O,Rs=new O,Cs=new O,eh=new O,Hc=new O,Gc=new O,Wc=new O,Xc=new lt,qc=new lt,Yc=new lt,Di=class s{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Vn.subVectors(e,t),i.cross(Vn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Vn.subVectors(i,t),ci.subVectors(n,t),Vc.subVectors(e,t);let o=Vn.dot(Vn),a=Vn.dot(ci),c=Vn.dot(Vc),l=ci.dot(ci),u=ci.dot(Vc),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,m=(l*c-a*u)*d,g=(o*u-a*c)*d;return r.set(1-m-g,g,m)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,li)===null?!1:li.x>=0&&li.y>=0&&li.x+li.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,li)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,li.x),c.addScaledVector(o,li.y),c.addScaledVector(a,li.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return Xc.setScalar(0),qc.setScalar(0),Yc.setScalar(0),Xc.fromBufferAttribute(e,t),qc.fromBufferAttribute(e,n),Yc.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Xc,r.x),o.addScaledVector(qc,r.y),o.addScaledVector(Yc,r.z),o}static isFrontFacing(e,t,n,i){return Vn.subVectors(n,t),ci.subVectors(e,t),Vn.cross(ci).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Vn.subVectors(this.c,this.b),ci.subVectors(this.a,this.b),Vn.cross(ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;Rs.subVectors(i,n),Cs.subVectors(r,n),Hc.subVectors(e,n);let c=Rs.dot(Hc),l=Cs.dot(Hc);if(c<=0&&l<=0)return t.copy(n);Gc.subVectors(e,i);let u=Rs.dot(Gc),h=Cs.dot(Gc);if(u>=0&&h<=u)return t.copy(i);let d=c*h-u*l;if(d<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(Rs,o);Wc.subVectors(e,r);let m=Rs.dot(Wc),g=Cs.dot(Wc);if(g>=0&&m<=g)return t.copy(r);let x=m*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(Cs,a);let f=u*g-m*h;if(f<=0&&h-u>=0&&m-g>=0)return eh.subVectors(r,i),a=(h-u)/(h-u+(m-g)),t.copy(i).addScaledVector(eh,a);let p=1/(f+x+d);return o=x*p,a=d*p,t.copy(n).addScaledVector(Rs,o).addScaledVector(Cs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},yf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ii={h:0,s:0,l:0},Uo={h:0,s:0,l:0};function Zc(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Ge=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=At){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=gt.workingColorSpace){return this.r=e,this.g=t,this.b=n,gt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=gt.workingColorSpace){if(e=Ol(e,1),t=ut(t,0,1),n=ut(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Zc(o,r,e+1/3),this.g=Zc(o,r,e),this.b=Zc(o,r,e-1/3)}return gt.colorSpaceToWorking(this,i),this}setStyle(e,t=At){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=At){let n=yf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hi(e.r),this.g=hi(e.g),this.b=hi(e.b),this}copyLinearToSRGB(e){return this.r=Ns(e.r),this.g=Ns(e.g),this.b=Ns(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=At){return gt.workingToColorSpace(nn.copy(this),e),Math.round(ut(nn.r*255,0,255))*65536+Math.round(ut(nn.g*255,0,255))*256+Math.round(ut(nn.b*255,0,255))}getHexString(e=At){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.workingToColorSpace(nn.copy(this),t);let n=nn.r,i=nn.g,r=nn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(i-r)/h+(i<r?6:0);break;case i:c=(r-n)/h+2;break;case r:c=(n-i)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=gt.workingColorSpace){return gt.workingToColorSpace(nn.copy(this),t),e.r=nn.r,e.g=nn.g,e.b=nn.b,e}getStyle(e=At){gt.workingToColorSpace(nn.copy(this),e);let t=nn.r,n=nn.g,i=nn.b;return e!==At?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Ii),this.setHSL(Ii.h+e,Ii.s+t,Ii.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ii),e.getHSL(Uo);let n=Cr(Ii.h,Uo.h,t),i=Cr(Ii.s,Uo.s,t),r=Cr(Ii.l,Uo.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},nn=new Ge;Ge.NAMES=yf;var fp=0,hn=class extends fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=In(),this.name="",this.type="Material",this.blending=Ki,this.side=Wn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ta,this.blendDst=na,this.blendEquation=Li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=Ji,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yi,this.stencilZFail=Yi,this.stencilZPass=Yi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ki&&(n.blending=this.blending),this.side!==Wn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ta&&(n.blendSrc=this.blendSrc),this.blendDst!==na&&(n.blendDst=this.blendDst),this.blendEquation!==Li&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ji&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==hl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Yi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Yi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Yi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ft=class extends hn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.combine=Ia,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Wt=new O,No=new Le,dp=0,Xt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:dp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ia,this.updateRanges=[],this.gpuType=Un,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)No.fromBufferAttribute(this,t),No.applyMatrix3(e),this.setXY(t,No.x,No.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix3(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Hn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=yt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Hn(t,this.array)),t}setX(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Hn(t,this.array)),t}setY(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Hn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Hn(t,this.array)),t}setW(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),i=yt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),i=yt(i,this.array),r=yt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ia&&(e.usage=this.usage),e}};var Nr=class extends Xt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Fr=class extends Xt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var at=class extends Xt{constructor(e,t,n){super(new Float32Array(e),t,n)}},pp=0,Cn=new nt,Kc=new Rt,Is=new O,bn=new Gt,br=new Gt,Jt=new O,Dt=class s extends fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=In(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Bl(e)?Fr:Nr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ct().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Cn.makeRotationFromQuaternion(e),this.applyMatrix4(Cn),this}rotateX(e){return Cn.makeRotationX(e),this.applyMatrix4(Cn),this}rotateY(e){return Cn.makeRotationY(e),this.applyMatrix4(Cn),this}rotateZ(e){return Cn.makeRotationZ(e),this.applyMatrix4(Cn),this}translate(e,t,n){return Cn.makeTranslation(e,t,n),this.applyMatrix4(Cn),this}scale(e,t,n){return Cn.makeScale(e,t,n),this.applyMatrix4(Cn),this}lookAt(e){return Kc.lookAt(e),Kc.updateMatrix(),this.applyMatrix4(Kc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Is).negate(),this.translate(Is.x,Is.y,Is.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new at(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];bn.setFromBufferAttribute(r),this.morphTargetsRelative?(Jt.addVectors(this.boundingBox.min,bn.min),this.boundingBox.expandByPoint(Jt),Jt.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(Jt)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(bn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];br.setFromBufferAttribute(a),this.morphTargetsRelative?(Jt.addVectors(bn.min,br.min),bn.expandByPoint(Jt),Jt.addVectors(bn.max,br.max),bn.expandByPoint(Jt)):(bn.expandByPoint(br.min),bn.expandByPoint(br.max))}bn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Jt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Jt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Jt.fromBufferAttribute(a,l),c&&(Is.fromBufferAttribute(e,l),Jt.add(Is)),i=Math.max(i,n.distanceToSquared(Jt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Xt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let A=0;A<n.count;A++)a[A]=new O,c[A]=new O;let l=new O,u=new O,h=new O,d=new Le,m=new Le,g=new Le,x=new O,f=new O;function p(A,S,w){l.fromBufferAttribute(n,A),u.fromBufferAttribute(n,S),h.fromBufferAttribute(n,w),d.fromBufferAttribute(r,A),m.fromBufferAttribute(r,S),g.fromBufferAttribute(r,w),u.sub(l),h.sub(l),m.sub(d),g.sub(d);let L=1/(m.x*g.y-g.x*m.y);isFinite(L)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(h,-m.y).multiplyScalar(L),f.copy(h).multiplyScalar(m.x).addScaledVector(u,-g.x).multiplyScalar(L),a[A].add(x),a[S].add(x),a[w].add(x),c[A].add(f),c[S].add(f),c[w].add(f))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let A=0,S=v.length;A<S;++A){let w=v[A],L=w.start,F=w.count;for(let P=L,R=L+F;P<R;P+=3)p(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let y=new O,_=new O,b=new O,M=new O;function T(A){b.fromBufferAttribute(i,A),M.copy(b);let S=a[A];y.copy(S),y.sub(b.multiplyScalar(b.dot(S))).normalize(),_.crossVectors(M,S);let L=_.dot(c[A])<0?-1:1;o.setXYZW(A,y.x,y.y,y.z,L)}for(let A=0,S=v.length;A<S;++A){let w=v[A],L=w.start,F=w.count;for(let P=L,R=L+F;P<R;P+=3)T(e.getX(P+0)),T(e.getX(P+1)),T(e.getX(P+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Xt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);let i=new O,r=new O,o=new O,a=new O,c=new O,l=new O,u=new O,h=new O;if(e)for(let d=0,m=e.count;d<m;d+=3){let g=e.getX(d+0),x=e.getX(d+1),f=e.getX(d+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,f),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,f),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(f,l.x,l.y,l.z)}else for(let d=0,m=t.count;d<m;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Jt.fromBufferAttribute(e,t),Jt.normalize(),e.setXYZ(t,Jt.x,Jt.y,Jt.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,d=new l.constructor(c.length*u),m=0,g=0;for(let x=0,f=c.length;x<f;x++){a.isInterleavedBufferAttribute?m=c[x]*a.data.stride+a.offset:m=c[x]*u;for(let p=0;p<u;p++)d[g++]=l[m++]}return new Xt(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let d=l[u],m=e(d,n);c.push(m)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){let m=l[h];u.push(m.toJSON(e.data))}u.length>0&&(i[c]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let u=i[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let d=0,m=h.length;d<m;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},th=new nt,Xi=new Ni,Fo=new pn,nh=new O,Oo=new O,Bo=new O,zo=new O,Jc=new O,ko=new O,ih=new O,Vo=new O,ft=class extends Rt{constructor(e=new Dt,t=new Ft){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){ko.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(Jc.fromBufferAttribute(h,e),o?ko.addScaledVector(Jc,u):ko.addScaledVector(Jc.sub(t),u))}t.add(ko)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fo.copy(n.boundingSphere),Fo.applyMatrix4(r),Xi.copy(e.ray).recast(e.near),!(Fo.containsPoint(Xi.origin)===!1&&(Xi.intersectSphere(Fo,nh)===null||Xi.origin.distanceToSquared(nh)>(e.far-e.near)**2))&&(th.copy(r).invert(),Xi.copy(e.ray).applyMatrix4(th),!(n.boundingBox!==null&&Xi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Xi)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let f=d[g],p=o[f.materialIndex],v=Math.max(f.start,m.start),y=Math.min(a.count,Math.min(f.start+f.count,m.start+m.count));for(let _=v,b=y;_<b;_+=3){let M=a.getX(_),T=a.getX(_+1),A=a.getX(_+2);i=Ho(this,p,e,n,l,u,h,M,T,A),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=f.materialIndex,t.push(i))}}else{let g=Math.max(0,m.start),x=Math.min(a.count,m.start+m.count);for(let f=g,p=x;f<p;f+=3){let v=a.getX(f),y=a.getX(f+1),_=a.getX(f+2);i=Ho(this,o,e,n,l,u,h,v,y,_),i&&(i.faceIndex=Math.floor(f/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let f=d[g],p=o[f.materialIndex],v=Math.max(f.start,m.start),y=Math.min(c.count,Math.min(f.start+f.count,m.start+m.count));for(let _=v,b=y;_<b;_+=3){let M=_,T=_+1,A=_+2;i=Ho(this,p,e,n,l,u,h,M,T,A),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=f.materialIndex,t.push(i))}}else{let g=Math.max(0,m.start),x=Math.min(c.count,m.start+m.count);for(let f=g,p=x;f<p;f+=3){let v=f,y=f+1,_=f+2;i=Ho(this,o,e,n,l,u,h,v,y,_),i&&(i.faceIndex=Math.floor(f/3),t.push(i))}}}};function mp(s,e,t,n,i,r,o,a){let c;if(e.side===$t?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===Wn,a),c===null)return null;Vo.copy(a),Vo.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(Vo);return l<t.near||l>t.far?null:{distance:l,point:Vo.clone(),object:s}}function Ho(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,Oo),s.getVertexPosition(c,Bo),s.getVertexPosition(l,zo);let u=mp(s,e,t,n,Oo,Bo,zo,ih);if(u){let h=new O;Di.getBarycoord(ih,Oo,Bo,zo,h),i&&(u.uv=Di.getInterpolatedAttribute(i,a,c,l,h,new Le)),r&&(u.uv1=Di.getInterpolatedAttribute(r,a,c,l,h,new Le)),o&&(u.normal=Di.getInterpolatedAttribute(o,a,c,l,h,new O),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new O,materialIndex:0};Di.getNormal(Oo,Bo,zo,d.normal),u.face=d,u.barycoord=h}return u}var sn=class s extends Dt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],d=0,m=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new at(l,3)),this.setAttribute("normal",new at(u,3)),this.setAttribute("uv",new at(h,2));function g(x,f,p,v,y,_,b,M,T,A,S){let w=_/T,L=b/A,F=_/2,P=b/2,R=M/2,C=T+1,G=A+1,Y=0,W=0,ie=new O;for(let q=0;q<G;q++){let Se=q*L-P;for(let we=0;we<C;we++){let ve=we*w-F;ie[x]=ve*v,ie[f]=Se*y,ie[p]=R,l.push(ie.x,ie.y,ie.z),ie[x]=0,ie[f]=0,ie[p]=M>0?1:-1,u.push(ie.x,ie.y,ie.z),h.push(we/T),h.push(1-q/A),Y+=1}}for(let q=0;q<A;q++)for(let Se=0;Se<T;Se++){let we=d+Se+C*q,ve=d+Se+C*(q+1),Ve=d+(Se+1)+C*(q+1),We=d+(Se+1)+C*q;c.push(we,ve,We),c.push(ve,Ve,We),W+=6}a.addGroup(m,W,S),m+=W,d+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function fs(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function rn(s){let e={};for(let t=0;t<s.length;t++){let n=fs(s[t]);for(let i in n)e[i]=n[i]}return e}function gp(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function zl(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gt.workingColorSpace}var mc={clone:fs,merge:rn},xp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_p=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pt=class extends hn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xp,this.fragmentShader=_p,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fs(e.uniforms),this.uniformsGroups=gp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Or=class extends Rt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nt,this.projectionMatrix=new nt,this.projectionMatrixInverse=new nt,this.coordinateSystem=Gn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Pi=new O,sh=new Le,rh=new Le,Bt=class extends Or{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Qi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Rr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Qi*2*Math.atan(Math.tan(Rr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Pi.x,Pi.y).multiplyScalar(-e/Pi.z),Pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Pi.x,Pi.y).multiplyScalar(-e/Pi.z)}getViewSize(e,t){return this.getViewBounds(e,sh,rh),t.subVectors(rh,sh)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Rr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ps=-90,Ds=1,Vs=class extends Rt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Bt(Ps,Ds,e,t);i.layers=this.layers,this.add(i);let r=new Bt(Ps,Ds,e,t);r.layers=this.layers,this.add(r);let o=new Bt(Ps,Ds,e,t);o.layers=this.layers,this.add(o);let a=new Bt(Ps,Ds,e,t);a.layers=this.layers,this.add(a);let c=new Bt(Ps,Ds,e,t);c.layers=this.layers,this.add(c);let l=new Bt(Ps,Ds,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Gn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Lr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(h,d,m),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Br=class extends Yt{constructor(e=[],t=ls,n,i,r,o,a,c,l,u){super(e,t,n,i,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Hs=class extends Qt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Br(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new sn(5,5,5),r=new Pt({name:"CubemapFromEquirect",uniforms:fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$t,blending:bi});r.uniforms.tEquirect.value=t;let o=new ft(i,r),a=t.minFilter;return t.minFilter===fn&&(t.minFilter=Ht),new Vs(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},Vt=class extends Rt{constructor(){super(),this.isGroup=!0,this.type="Group"}},vp={type:"move"},Gs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let f=t.getJointPose(x,n),p=this._getHandJoint(l,x);f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=f.radius),p.visible=f!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),m=.02,g=.005;l.inputState.pinching&&d>m+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=m-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(vp)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Vt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var zr=class extends Rt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Dn,this.environmentIntensity=1,this.environmentRotation=new Dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ws=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ia,this.updateRanges=[],this.version=0,this.uuid=In()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=In()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=In()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},cn=new O,Xs=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix4(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyNormalMatrix(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.transformDirection(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Hn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=yt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Hn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Hn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Hn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Hn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),i=yt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),i=yt(i,this.array),r=yt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Xt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var oh=new O,ah=new lt,ch=new lt,yp=new O,lh=new nt,Go=new O,$c=new pn,uh=new nt,jc=new Ni,kr=class extends ft{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=al,this.bindMatrix=new nt,this.bindMatrixInverse=new nt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Gt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Go),this.boundingBox.expandByPoint(Go)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new pn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Go),this.boundingSphere.expandByPoint(Go)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$c.copy(this.boundingSphere),$c.applyMatrix4(i),e.ray.intersectsSphere($c)!==!1&&(uh.copy(i).invert(),jc.copy(e.ray).applyMatrix4(uh),!(this.boundingBox!==null&&jc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,jc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new lt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===al?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===of?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;ah.fromBufferAttribute(i.attributes.skinIndex,e),ch.fromBufferAttribute(i.attributes.skinWeight,e),oh.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=ch.getComponent(r);if(o!==0){let a=ah.getComponent(r);lh.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(yp.copy(oh).applyMatrix4(lh),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},qs=class extends Rt{constructor(){super(),this.isBone=!0,this.type="Bone"}},es=class extends Yt{constructor(e=null,t=1,n=1,i,r,o,a,c,l=jt,u=jt,h,d){super(null,o,a,c,l,u,i,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},hh=new nt,Mp=new nt,Vr=class s{constructor(e=[],t=[]){this.uuid=In(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new nt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new nt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Mp;hh.multiplyMatrices(a,t[r]),hh.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new es(t,e,e,en,Un);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new qs),this.bones.push(o),this.boneInverses.push(new nt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},Fi=class extends Xt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ls=new nt,fh=new nt,Wo=[],dh=new Gt,bp=new nt,Sr=new ft,wr=new pn,pi=class extends ft{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Fi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,bp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Gt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ls),dh.copy(e.boundingBox).applyMatrix4(Ls),this.boundingBox.union(dh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new pn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ls),wr.copy(e.boundingSphere).applyMatrix4(Ls),this.boundingSphere.union(wr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Sr.geometry=this.geometry,Sr.material=this.material,Sr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wr.copy(this.boundingSphere),wr.applyMatrix4(n),e.ray.intersectsSphere(wr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Ls),fh.multiplyMatrices(n,Ls),Sr.matrixWorld=fh,Sr.raycast(e,Wo);for(let o=0,a=Wo.length;o<a;o++){let c=Wo[o];c.instanceId=r,c.object=this,t.push(c)}Wo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Fi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new es(new Float32Array(i*this.count),i,this.count,Oi,Un));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Qc=new O,Sp=new O,wp=new ct,ln=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Qc.subVectors(n,t).cross(Sp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Qc),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||wp.getNormalMatrix(e),i=this.coplanarPoint(Qc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},qi=new pn,Tp=new Le(.5,.5),Xo=new O,Ys=class{constructor(e=new ln,t=new ln,n=new ln,i=new ln,r=new ln,o=new ln){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Gn,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],d=r[6],m=r[7],g=r[8],x=r[9],f=r[10],p=r[11],v=r[12],y=r[13],_=r[14],b=r[15];if(i[0].setComponents(l-o,m-u,p-g,b-v).normalize(),i[1].setComponents(l+o,m+u,p+g,b+v).normalize(),i[2].setComponents(l+a,m+h,p+x,b+y).normalize(),i[3].setComponents(l-a,m-h,p-x,b-y).normalize(),n)i[4].setComponents(c,d,f,_).normalize(),i[5].setComponents(l-c,m-d,p-f,b-_).normalize();else if(i[4].setComponents(l-c,m-d,p-f,b-_).normalize(),t===Gn)i[5].setComponents(l+c,m+d,p+f,b+_).normalize();else if(t===Lr)i[5].setComponents(c,d,f,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),qi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qi)}intersectsSprite(e){qi.center.set(0,0,0);let t=Tp.distanceTo(e.center);return qi.radius=.7071067811865476+t,qi.applyMatrix4(e.matrixWorld),this.intersectsSphere(qi)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Xo.x=i.normal.x>0?e.max.x:e.min.x,Xo.y=i.normal.y>0?e.max.y:e.min.y,Xo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Xo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Zs=class extends hn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},oa=new O,aa=new O,ph=new nt,Tr=new Ni,qo=new pn,el=new O,mh=new O,ts=class extends Rt{constructor(e=new Dt,t=new Zs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)oa.fromBufferAttribute(t,i-1),aa.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=oa.distanceTo(aa);e.setAttribute("lineDistance",new at(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qo.copy(n.boundingSphere),qo.applyMatrix4(i),qo.radius+=r,e.ray.intersectsSphere(qo)===!1)return;ph.copy(i).invert(),Tr.copy(e.ray).applyMatrix4(ph);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let m=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=m,f=g-1;x<f;x+=l){let p=u.getX(x),v=u.getX(x+1),y=Yo(this,e,Tr,c,p,v,x);y&&t.push(y)}if(this.isLineLoop){let x=u.getX(g-1),f=u.getX(m),p=Yo(this,e,Tr,c,x,f,g-1);p&&t.push(p)}}else{let m=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=m,f=g-1;x<f;x+=l){let p=Yo(this,e,Tr,c,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=Yo(this,e,Tr,c,g-1,m,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Yo(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(oa.fromBufferAttribute(a,i),aa.fromBufferAttribute(a,r),t.distanceSqToSegment(oa,aa,el,mh)>n)return;el.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(el);if(!(l<e.near||l>e.far))return{distance:l,point:mh.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var gh=new O,xh=new O,Hr=class extends ts{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)gh.fromBufferAttribute(t,i),xh.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+gh.distanceTo(xh);e.setAttribute("lineDistance",new at(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Gr=class extends ts{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ks=class extends hn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},_h=new nt,fl=new Ni,Zo=new pn,Ko=new O,Wr=class extends Rt{constructor(e=new Dt,t=new Ks){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zo.copy(n.boundingSphere),Zo.applyMatrix4(i),Zo.radius+=r,e.ray.intersectsSphere(Zo)===!1)return;_h.copy(i).invert(),fl.copy(e.ray).applyMatrix4(_h);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),m=Math.min(l.count,o.start+o.count);for(let g=d,x=m;g<x;g++){let f=l.getX(g);Ko.fromBufferAttribute(h,f),vh(Ko,f,c,i,e,t,this)}}else{let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let g=d,x=m;g<x;g++)Ko.fromBufferAttribute(h,g),vh(Ko,g,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function vh(s,e,t,n,i,r,o){let a=fl.distanceSqToPoint(s);if(a<t){let c=new O;fl.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var ns=class extends Yt{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},is=class extends Yt{constructor(e,t,n=ti,i,r,o,a=jt,c=jt,l,u=Fs,h=1){if(u!==Fs&&u!==rr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,i,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new zs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Xr=class extends Yt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var qr=class s extends Dt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new O,u=new Le;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let m=n+h/t*i;l.x=e*Math.cos(m),l.y=e*Math.sin(m),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new at(o,3)),this.setAttribute("normal",new at(a,3)),this.setAttribute("uv",new at(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Zn=class s extends Dt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let u=[],h=[],d=[],m=[],g=0,x=[],f=n/2,p=0;v(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new at(h,3)),this.setAttribute("normal",new at(d,3)),this.setAttribute("uv",new at(m,2));function v(){let _=new O,b=new O,M=0,T=(t-e)/n;for(let A=0;A<=r;A++){let S=[],w=A/r,L=w*(t-e)+e;for(let F=0;F<=i;F++){let P=F/i,R=P*c+a,C=Math.sin(R),G=Math.cos(R);b.x=L*C,b.y=-w*n+f,b.z=L*G,h.push(b.x,b.y,b.z),_.set(C,T,G).normalize(),d.push(_.x,_.y,_.z),m.push(P,1-w),S.push(g++)}x.push(S)}for(let A=0;A<i;A++)for(let S=0;S<r;S++){let w=x[S][A],L=x[S+1][A],F=x[S+1][A+1],P=x[S][A+1];(e>0||S!==0)&&(u.push(w,L,P),M+=3),(t>0||S!==r-1)&&(u.push(L,F,P),M+=3)}l.addGroup(p,M,0),p+=M}function y(_){let b=g,M=new Le,T=new O,A=0,S=_===!0?e:t,w=_===!0?1:-1;for(let F=1;F<=i;F++)h.push(0,f*w,0),d.push(0,w,0),m.push(.5,.5),g++;let L=g;for(let F=0;F<=i;F++){let R=F/i*c+a,C=Math.cos(R),G=Math.sin(R);T.x=S*G,T.y=f*w,T.z=S*C,h.push(T.x,T.y,T.z),d.push(0,w,0),M.x=C*.5+.5,M.y=G*.5*w+.5,m.push(M.x,M.y),g++}for(let F=0;F<i;F++){let P=b+F,R=L+F;_===!0?u.push(R,R+1,P):u.push(R+1,R,P),A+=3}l.addGroup(p,A,_===!0?1:2),p+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Sn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);let u=n[i],d=n[i+1]-u,m=(o-u)/d;return(i+m)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),c=t||(o.isVector2?new Le:new O);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new O,i=[],r=[],o=[],a=new O,c=new nt;for(let m=0;m<=e;m++){let g=m/e;i[m]=this.getTangentAt(g,new O)}r[0]=new O,o[0]=new O;let l=Number.MAX_VALUE,u=Math.abs(i[0].x),h=Math.abs(i[0].y),d=Math.abs(i[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(i[m-1],i[m]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ut(i[m-1].dot(i[m]),-1,1));r[m].applyMatrix4(c.makeRotationAxis(a,g))}o[m].crossVectors(i[m],r[m])}if(t===!0){let m=Math.acos(ut(r[0].dot(r[e]),-1,1));m/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(m=-m);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(i[g],m*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Js=class extends Sn{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Le){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=c-this.aX,m=l-this.aY;c=d*u-m*h+this.aX,l=d*h+m*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ca=class extends Js{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function kl(){let s=0,e=0,t=0,n=0;function i(r,o,a,c){s=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let d=(o-r)/l-(a-r)/(l+u)+(a-o)/u,m=(a-o)/u-(c-o)/(u+h)+(c-a)/h;d*=u,m*=u,i(o,a,d,m)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var Jo=new O,tl=new kl,nl=new kl,il=new kl,Kn=class extends Sn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new O){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=i[(a-1)%r]:(Jo.subVectors(i[0],i[1]).add(i[0]),l=Jo);let h=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(Jo.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=Jo),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(h),m),x=Math.pow(h.distanceToSquared(d),m),f=Math.pow(d.distanceToSquared(u),m);x<1e-4&&(x=1),g<1e-4&&(g=x),f<1e-4&&(f=x),tl.initNonuniformCatmullRom(l.x,h.x,d.x,u.x,g,x,f),nl.initNonuniformCatmullRom(l.y,h.y,d.y,u.y,g,x,f),il.initNonuniformCatmullRom(l.z,h.z,d.z,u.z,g,x,f)}else this.curveType==="catmullrom"&&(tl.initCatmullRom(l.x,h.x,d.x,u.x,this.tension),nl.initCatmullRom(l.y,h.y,d.y,u.y,this.tension),il.initCatmullRom(l.z,h.z,d.z,u.z,this.tension));return n.set(tl.calc(c),nl.calc(c),il.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new O().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function yh(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,c=s*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*s+t}function Ep(s,e){let t=1-s;return t*t*e}function Ap(s,e){return 2*(1-s)*s*e}function Rp(s,e){return s*s*e}function Ir(s,e,t,n){return Ep(s,e)+Ap(s,t)+Rp(s,n)}function Cp(s,e){let t=1-s;return t*t*t*e}function Ip(s,e){let t=1-s;return 3*t*t*s*e}function Pp(s,e){return 3*(1-s)*s*s*e}function Dp(s,e){return s*s*s*e}function Pr(s,e,t,n,i){return Cp(s,e)+Ip(s,t)+Pp(s,n)+Dp(s,i)}var Yr=class extends Sn{constructor(e=new Le,t=new Le,n=new Le,i=new Le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Le){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Pr(e,i.x,r.x,o.x,a.x),Pr(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},la=class extends Sn{constructor(e=new O,t=new O,n=new O,i=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new O){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Pr(e,i.x,r.x,o.x,a.x),Pr(e,i.y,r.y,o.y,a.y),Pr(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Zr=class extends Sn{constructor(e=new Le,t=new Le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Le){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ua=class extends Sn{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Kr=class extends Sn{constructor(e=new Le,t=new Le,n=new Le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Le){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Ir(e,i.x,r.x,o.x),Ir(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jr=class extends Sn{constructor(e=new O,t=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new O){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Ir(e,i.x,r.x,o.x),Ir(e,i.y,r.y,o.y),Ir(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$r=class extends Sn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Le){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],u=i[o>i.length-2?i.length-1:o+1],h=i[o>i.length-3?i.length-1:o+2];return n.set(yh(a,c.x,l.x,u.x,h.x),yh(a,c.y,l.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Le().fromArray(i))}return this}},ha=Object.freeze({__proto__:null,ArcCurve:ca,CatmullRomCurve3:Kn,CubicBezierCurve:Yr,CubicBezierCurve3:la,EllipseCurve:Js,LineCurve:Zr,LineCurve3:ua,QuadraticBezierCurve:Kr,QuadraticBezierCurve3:Jr,SplineCurve:$r}),fa=class extends Sn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ha[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new ha[i.type]().fromJSON(i))}return this}},jr=class extends fa{constructor(e){super(),this.type="Path",this.currentPoint=new Le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Zr(this.currentPoint.clone(),new Le(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new Kr(this.currentPoint.clone(),new Le(e,t),new Le(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){let a=new Yr(this.currentPoint.clone(),new Le(e,t),new Le(n,i),new Le(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new $r(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,i,r,o,a,c),this}absellipse(e,t,n,i,r,o,a,c){let l=new Js(e,t,n,i,r,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},$s=class extends jr{constructor(e){super(e),this.uuid=In(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new jr().fromJSON(i))}return this}};function Lp(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=Mf(s,0,i,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Bp(s,e,r,t)),s.length>80*t){a=1/0,c=1/0;let u=-1/0,h=-1/0;for(let d=t;d<i;d+=t){let m=s[d],g=s[d+1];m<a&&(a=m),g<c&&(c=g),m>u&&(u=m),g>h&&(h=g)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return Qr(r,o,t,a,c,l,0),o}function Mf(s,e,t,n,i){let r;if(i===Kp(s,e,t,n)>0)for(let o=e;o<t;o+=n)r=Mh(o/n|0,s[o],s[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Mh(o/n|0,s[o],s[o+1],r);return r&&js(r,r.next)&&(to(r),r=r.next),r}function ss(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(js(t,t.next)||Nt(t.prev,t,t.next)===0)){if(to(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Qr(s,e,t,n,i,r,o){if(!s)return;!o&&r&&Gp(s,n,i,r);let a=s;for(;s.prev!==s.next;){let c=s.prev,l=s.next;if(r?Np(s,n,i,r):Up(s)){e.push(c.i,s.i,l.i),to(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=Fp(ss(s),e),Qr(s,e,t,n,i,r,2)):o===2&&Op(s,e,t,n,i,r):Qr(ss(s),e,t,n,i,r,1);break}}}function Up(s){let e=s.prev,t=s,n=s.next;if(Nt(e,t,n)>=0)return!1;let i=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=Math.min(i,r,o),h=Math.min(a,c,l),d=Math.max(i,r,o),m=Math.max(a,c,l),g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=d&&g.y>=h&&g.y<=m&&Ar(i,a,r,c,o,l,g.x,g.y)&&Nt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Np(s,e,t,n){let i=s.prev,r=s,o=s.next;if(Nt(i,r,o)>=0)return!1;let a=i.x,c=r.x,l=o.x,u=i.y,h=r.y,d=o.y,m=Math.min(a,c,l),g=Math.min(u,h,d),x=Math.max(a,c,l),f=Math.max(u,h,d),p=dl(m,g,e,t,n),v=dl(x,f,e,t,n),y=s.prevZ,_=s.nextZ;for(;y&&y.z>=p&&_&&_.z<=v;){if(y.x>=m&&y.x<=x&&y.y>=g&&y.y<=f&&y!==i&&y!==o&&Ar(a,u,c,h,l,d,y.x,y.y)&&Nt(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=m&&_.x<=x&&_.y>=g&&_.y<=f&&_!==i&&_!==o&&Ar(a,u,c,h,l,d,_.x,_.y)&&Nt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=p;){if(y.x>=m&&y.x<=x&&y.y>=g&&y.y<=f&&y!==i&&y!==o&&Ar(a,u,c,h,l,d,y.x,y.y)&&Nt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=v;){if(_.x>=m&&_.x<=x&&_.y>=g&&_.y<=f&&_!==i&&_!==o&&Ar(a,u,c,h,l,d,_.x,_.y)&&Nt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Fp(s,e){let t=s;do{let n=t.prev,i=t.next.next;!js(n,i)&&Sf(n,t,t.next,i)&&eo(n,i)&&eo(i,n)&&(e.push(n.i,t.i,i.i),to(t),to(t.next),t=s=i),t=t.next}while(t!==s);return ss(t)}function Op(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&qp(o,a)){let c=wf(o,a);o=ss(o,o.next),c=ss(c,c.next),Qr(o,e,t,n,i,r,0),Qr(c,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function Bp(s,e,t,n){let i=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:s.length,l=Mf(s,a,c,n,!1);l===l.next&&(l.steiner=!0),i.push(Xp(l))}i.sort(zp);for(let r=0;r<i.length;r++)t=kp(i[r],t);return t}function zp(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function kp(s,e){let t=Vp(s,e);if(!t)return e;let n=wf(t,s);return ss(n,n.next),ss(t,t.next)}function Vp(s,e){let t=e,n=s.x,i=s.y,r=-1/0,o;if(js(s,t))return t;do{if(js(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let h=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&bf(i<l?n:r,i,c,l,i<l?r:n,i,t.x,t.y)){let h=Math.abs(i-t.y)/(n-t.x);eo(t,s)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&Hp(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function Hp(s,e){return Nt(s.prev,s,e.prev)<0&&Nt(e.next,s,s.next)<0}function Gp(s,e,t,n){let i=s;do i.z===0&&(i.z=dl(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Wp(i)}function Wp(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,t*=2}while(e>1);return s}function dl(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function Xp(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function bf(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function Ar(s,e,t,n,i,r,o,a){return!(s===o&&e===a)&&bf(s,e,t,n,i,r,o,a)}function qp(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!Yp(s,e)&&(eo(s,e)&&eo(e,s)&&Zp(s,e)&&(Nt(s.prev,s,e.prev)||Nt(s,e.prev,e))||js(s,e)&&Nt(s.prev,s,s.next)>0&&Nt(e.prev,e,e.next)>0)}function Nt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function js(s,e){return s.x===e.x&&s.y===e.y}function Sf(s,e,t,n){let i=jo(Nt(s,e,t)),r=jo(Nt(s,e,n)),o=jo(Nt(t,n,s)),a=jo(Nt(t,n,e));return!!(i!==r&&o!==a||i===0&&$o(s,t,e)||r===0&&$o(s,n,e)||o===0&&$o(t,s,n)||a===0&&$o(t,e,n))}function $o(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function jo(s){return s>0?1:s<0?-1:0}function Yp(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Sf(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function eo(s,e){return Nt(s.prev,s,s.next)<0?Nt(s,e,s.next)>=0&&Nt(s,s.prev,e)>=0:Nt(s,e,s.prev)<0||Nt(s,s.next,e)<0}function Zp(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function wf(s,e){let t=pl(s.i,s.x,s.y),n=pl(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Mh(s,e,t,n){let i=pl(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function to(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function pl(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Kp(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var ml=class{static triangulate(e,t,n=2){return Lp(e,t,n)}},Zi=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];bh(e),Sh(n,e);let o=e.length;t.forEach(bh);for(let c=0;c<t.length;c++)i.push(o),o+=t[c].length,Sh(n,t[c]);let a=ml.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function bh(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Sh(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var no=class s extends Dt{constructor(e=new $s([new Le(.5,.5),new Le(-.5,.5),new Le(-.5,-.5),new Le(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new at(i,3)),this.setAttribute("uv",new at(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,m=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:m-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Jp,y,_=!1,b,M,T,A;p&&(y=p.getSpacedPoints(u),_=!0,d=!1,b=p.computeFrenetFrames(u,!1),M=new O,T=new O,A=new O),d||(f=0,m=0,g=0,x=0);let S=a.extractPoints(l),w=S.shape,L=S.holes;if(!Zi.isClockWise(w)){w=w.reverse();for(let ae=0,pe=L.length;ae<pe;ae++){let oe=L[ae];Zi.isClockWise(oe)&&(L[ae]=oe.reverse())}}function P(ae){let oe=10000000000000001e-36,ue=ae[0];for(let Re=1;Re<=ae.length;Re++){let Te=Re%ae.length,de=ae[Te],He=de.x-ue.x,je=de.y-ue.y,U=He*He+je*je,E=Math.max(Math.abs(de.x),Math.abs(de.y),Math.abs(ue.x),Math.abs(ue.y)),j=oe*E*E;if(U<=j){ae.splice(Te,1),Re--;continue}ue=de}}P(w),L.forEach(P);let R=L.length,C=w;for(let ae=0;ae<R;ae++){let pe=L[ae];w=w.concat(pe)}function G(ae,pe,oe){return pe||console.error("THREE.ExtrudeGeometry: vec does not exist"),ae.clone().addScaledVector(pe,oe)}let Y=w.length;function W(ae,pe,oe){let ue,Re,Te,de=ae.x-pe.x,He=ae.y-pe.y,je=oe.x-ae.x,U=oe.y-ae.y,E=de*de+He*He,j=de*U-He*je;if(Math.abs(j)>Number.EPSILON){let J=Math.sqrt(E),B=Math.sqrt(je*je+U*U),z=pe.x-He/J,V=pe.y+de/J,Z=oe.x-U/B,re=oe.y+je/B,ce=((Z-z)*U-(re-V)*je)/(de*U-He*je);ue=z+de*ce-ae.x,Re=V+He*ce-ae.y;let ne=ue*ue+Re*Re;if(ne<=2)return new Le(ue,Re);Te=Math.sqrt(ne/2)}else{let J=!1;de>Number.EPSILON?je>Number.EPSILON&&(J=!0):de<-Number.EPSILON?je<-Number.EPSILON&&(J=!0):Math.sign(He)===Math.sign(U)&&(J=!0),J?(ue=-He,Re=de,Te=Math.sqrt(E)):(ue=de,Re=He,Te=Math.sqrt(E/2))}return new Le(ue/Te,Re/Te)}let ie=[];for(let ae=0,pe=C.length,oe=pe-1,ue=ae+1;ae<pe;ae++,oe++,ue++)oe===pe&&(oe=0),ue===pe&&(ue=0),ie[ae]=W(C[ae],C[oe],C[ue]);let q=[],Se,we=ie.concat();for(let ae=0,pe=R;ae<pe;ae++){let oe=L[ae];Se=[];for(let ue=0,Re=oe.length,Te=Re-1,de=ue+1;ue<Re;ue++,Te++,de++)Te===Re&&(Te=0),de===Re&&(de=0),Se[ue]=W(oe[ue],oe[Te],oe[de]);q.push(Se),we=we.concat(Se)}let ve;if(f===0)ve=Zi.triangulateShape(C,L);else{let ae=[],pe=[];for(let oe=0;oe<f;oe++){let ue=oe/f,Re=m*Math.cos(ue*Math.PI/2),Te=g*Math.sin(ue*Math.PI/2)+x;for(let de=0,He=C.length;de<He;de++){let je=G(C[de],ie[de],Te);xe(je.x,je.y,-Re),ue===0&&ae.push(je)}for(let de=0,He=R;de<He;de++){let je=L[de];Se=q[de];let U=[];for(let E=0,j=je.length;E<j;E++){let J=G(je[E],Se[E],Te);xe(J.x,J.y,-Re),ue===0&&U.push(J)}ue===0&&pe.push(U)}}ve=Zi.triangulateShape(ae,pe)}let Ve=ve.length,We=g+x;for(let ae=0;ae<Y;ae++){let pe=d?G(w[ae],we[ae],We):w[ae];_?(T.copy(b.normals[0]).multiplyScalar(pe.x),M.copy(b.binormals[0]).multiplyScalar(pe.y),A.copy(y[0]).add(T).add(M),xe(A.x,A.y,A.z)):xe(pe.x,pe.y,0)}for(let ae=1;ae<=u;ae++)for(let pe=0;pe<Y;pe++){let oe=d?G(w[pe],we[pe],We):w[pe];_?(T.copy(b.normals[ae]).multiplyScalar(oe.x),M.copy(b.binormals[ae]).multiplyScalar(oe.y),A.copy(y[ae]).add(T).add(M),xe(A.x,A.y,A.z)):xe(oe.x,oe.y,h/u*ae)}for(let ae=f-1;ae>=0;ae--){let pe=ae/f,oe=m*Math.cos(pe*Math.PI/2),ue=g*Math.sin(pe*Math.PI/2)+x;for(let Re=0,Te=C.length;Re<Te;Re++){let de=G(C[Re],ie[Re],ue);xe(de.x,de.y,h+oe)}for(let Re=0,Te=L.length;Re<Te;Re++){let de=L[Re];Se=q[Re];for(let He=0,je=de.length;He<je;He++){let U=G(de[He],Se[He],ue);_?xe(U.x,U.y+y[u-1].y,y[u-1].x+oe):xe(U.x,U.y,h+oe)}}}H(),te();function H(){let ae=i.length/3;if(d){let pe=0,oe=Y*pe;for(let ue=0;ue<Ve;ue++){let Re=ve[ue];Pe(Re[2]+oe,Re[1]+oe,Re[0]+oe)}pe=u+f*2,oe=Y*pe;for(let ue=0;ue<Ve;ue++){let Re=ve[ue];Pe(Re[0]+oe,Re[1]+oe,Re[2]+oe)}}else{for(let pe=0;pe<Ve;pe++){let oe=ve[pe];Pe(oe[2],oe[1],oe[0])}for(let pe=0;pe<Ve;pe++){let oe=ve[pe];Pe(oe[0]+Y*u,oe[1]+Y*u,oe[2]+Y*u)}}n.addGroup(ae,i.length/3-ae,0)}function te(){let ae=i.length/3,pe=0;ge(C,pe),pe+=C.length;for(let oe=0,ue=L.length;oe<ue;oe++){let Re=L[oe];ge(Re,pe),pe+=Re.length}n.addGroup(ae,i.length/3-ae,1)}function ge(ae,pe){let oe=ae.length;for(;--oe>=0;){let ue=oe,Re=oe-1;Re<0&&(Re=ae.length-1);for(let Te=0,de=u+f*2;Te<de;Te++){let He=Y*Te,je=Y*(Te+1),U=pe+ue+He,E=pe+Re+He,j=pe+Re+je,J=pe+ue+je;Ze(U,E,j,J)}}}function xe(ae,pe,oe){c.push(ae),c.push(pe),c.push(oe)}function Pe(ae,pe,oe){Je(ae),Je(pe),Je(oe);let ue=i.length/3,Re=v.generateTopUV(n,i,ue-3,ue-2,ue-1);k(Re[0]),k(Re[1]),k(Re[2])}function Ze(ae,pe,oe,ue){Je(ae),Je(pe),Je(ue),Je(pe),Je(oe),Je(ue);let Re=i.length/3,Te=v.generateSideWallUV(n,i,Re-6,Re-3,Re-2,Re-1);k(Te[0]),k(Te[1]),k(Te[3]),k(Te[1]),k(Te[2]),k(Te[3])}function Je(ae){i.push(c[ae*3+0]),i.push(c[ae*3+1]),i.push(c[ae*3+2])}function k(ae){r.push(ae.x),r.push(ae.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return $p(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new ha[i.type]().fromJSON(i)),new s(n,e.options)}},Jp={generateTopUV:function(s,e,t,n,i){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[i*3],u=e[i*3+1];return[new Le(r,o),new Le(a,c),new Le(l,u)]},generateSideWallUV:function(s,e,t,n,i,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],h=e[n*3+2],d=e[i*3],m=e[i*3+1],g=e[i*3+2],x=e[r*3],f=e[r*3+1],p=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new Le(o,1-c),new Le(l,1-h),new Le(d,1-g),new Le(x,1-p)]:[new Le(a,1-c),new Le(u,1-h),new Le(m,1-g),new Le(f,1-p)]}};function $p(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Qs=class s extends Dt{constructor(e=[new Le(0,-.5),new Le(.5,0),new Le(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=ut(i,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],u=1/t,h=new O,d=new Le,m=new O,g=new O,x=new O,f=0,p=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:f=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,m.x=p*1,m.y=-f,m.z=p*0,x.copy(m),m.normalize(),c.push(m.x,m.y,m.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:f=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,m.x=p*1,m.y=-f,m.z=p*0,g.copy(m),m.x+=x.x,m.y+=x.y,m.z+=x.z,m.normalize(),c.push(m.x,m.y,m.z),x.copy(g)}for(let v=0;v<=t;v++){let y=n+v*u*i,_=Math.sin(y),b=Math.cos(y);for(let M=0;M<=e.length-1;M++){h.x=e[M].x*_,h.y=e[M].y,h.z=e[M].x*b,o.push(h.x,h.y,h.z),d.x=v/t,d.y=M/(e.length-1),a.push(d.x,d.y);let T=c[3*M+0]*_,A=c[3*M+1],S=c[3*M+0]*b;l.push(T,A,S)}}for(let v=0;v<t;v++)for(let y=0;y<e.length-1;y++){let _=y+v*e.length,b=_,M=_+e.length,T=_+e.length+1,A=_+1;r.push(b,M,A),r.push(T,A,M)}this.setIndex(r),this.setAttribute("position",new at(o,3)),this.setAttribute("uv",new at(a,2)),this.setAttribute("normal",new at(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}};var zt=class s extends Dt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,u=c+1,h=e/a,d=t/c,m=[],g=[],x=[],f=[];for(let p=0;p<u;p++){let v=p*d-o;for(let y=0;y<l;y++){let _=y*h-r;g.push(_,-v,0),x.push(0,0,1),f.push(y/a),f.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<a;v++){let y=v+l*p,_=v+l*(p+1),b=v+1+l*(p+1),M=v+1+l*p;m.push(y,_,M),m.push(_,b,M)}this.setIndex(m),this.setAttribute("position",new at(g,3)),this.setAttribute("normal",new at(x,3)),this.setAttribute("uv",new at(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ln=class s extends Dt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new O,d=new O,m=[],g=[],x=[],f=[];for(let p=0;p<=n;p++){let v=[],y=p/n,_=0;p===0&&o===0?_=.5/t:p===n&&c===Math.PI&&(_=-.5/t);for(let b=0;b<=t;b++){let M=b/t;h.x=-e*Math.cos(i+M*r)*Math.sin(o+y*a),h.y=e*Math.cos(o+y*a),h.z=e*Math.sin(i+M*r)*Math.sin(o+y*a),g.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),f.push(M+_,1-y),v.push(l++)}u.push(v)}for(let p=0;p<n;p++)for(let v=0;v<t;v++){let y=u[p][v+1],_=u[p][v],b=u[p+1][v],M=u[p+1][v+1];(p!==0||o>0)&&m.push(y,_,M),(p!==n-1||c<Math.PI)&&m.push(_,b,M)}this.setIndex(m),this.setAttribute("position",new at(g,3)),this.setAttribute("normal",new at(x,3)),this.setAttribute("uv",new at(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var er=class s extends Dt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],c=[],l=[],u=new O,h=new O,d=new O;for(let m=0;m<=n;m++)for(let g=0;g<=i;g++){let x=g/i*r,f=m/n*Math.PI*2;h.x=(e+t*Math.cos(f))*Math.cos(x),h.y=(e+t*Math.cos(f))*Math.sin(x),h.z=t*Math.sin(f),a.push(h.x,h.y,h.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),d.subVectors(h,u).normalize(),c.push(d.x,d.y,d.z),l.push(g/i),l.push(m/n)}for(let m=1;m<=n;m++)for(let g=1;g<=i;g++){let x=(i+1)*m+g-1,f=(i+1)*(m-1)+g-1,p=(i+1)*(m-1)+g,v=(i+1)*m+g;o.push(x,f,v),o.push(f,p,v)}this.setIndex(o),this.setAttribute("position",new at(a,3)),this.setAttribute("normal",new at(c,3)),this.setAttribute("uv",new at(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var mi=class s extends Dt{constructor(e=new Jr(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new O,c=new O,l=new Le,u=new O,h=[],d=[],m=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new at(h,3)),this.setAttribute("normal",new at(d,3)),this.setAttribute("uv",new at(m,2));function x(){for(let y=0;y<t;y++)f(y);f(r===!1?t:0),v(),p()}function f(y){u=e.getPointAt(y/t,u);let _=o.normals[y],b=o.binormals[y];for(let M=0;M<=i;M++){let T=M/i*Math.PI*2,A=Math.sin(T),S=-Math.cos(T);c.x=S*_.x+A*b.x,c.y=S*_.y+A*b.y,c.z=S*_.z+A*b.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,h.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=t;y++)for(let _=1;_<=i;_++){let b=(i+1)*(y-1)+(_-1),M=(i+1)*y+(_-1),T=(i+1)*y+_,A=(i+1)*(y-1)+_;g.push(b,M,A),g.push(M,T,A)}}function v(){for(let y=0;y<=t;y++)for(let _=0;_<=i;_++)l.x=y/t,l.y=_/i,m.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new ha[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var rs=class extends hn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pc,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},mn=class extends rs{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Le(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ut(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ge(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ge(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ge(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},xt=class extends hn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ge(16777215),this.specular=new Ge(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pc,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.combine=Ia,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var da=class extends hn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},pa=class extends hn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Qo(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function jp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Qp(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function wh(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function Tf(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var gi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ma=class extends gi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:cl,endingEnd:cl}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case ll:r=e,a=2*t-n;break;case ul:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ll:o=e,c=2*n-t;break;case ul:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,m=this._weightNext,g=(n-t)/(i-t),x=g*g,f=x*g,p=-d*f+2*d*x-d*g,v=(1+d)*f+(-1.5-2*d)*x+(-.5+d)*g+1,y=(-1-m)*f+(1.5+m)*x+.5*g,_=m*f-m*x;for(let b=0;b!==a;++b)r[b]=p*o[u+b]+v*o[l+b]+y*o[c+b]+_*o[h+b];return r}},ga=class extends gi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(i-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[l+d]*h+o[c+d]*u;return r}},xa=class extends gi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},gn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Qo(t,this.TimeBufferType),this.values=Qo(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Qo(e.times,Array),values:Qo(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new xa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ga(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ma(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case $i:t=this.InterpolantFactoryMethodDiscrete;break;case ji:t=this.InterpolantFactoryMethodLinear;break;case ea:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $i;case this.InterpolantFactoryMethodLinear:return ji;case this.InterpolantFactoryMethodSmooth:return ea}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&jp(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ea,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(i)c=!0;else{let h=a*n,d=h-n,m=h+n;for(let g=0;g!==n;++g){let x=t[h+g];if(x!==t[d+g]||x!==t[m+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*n,d=o*n;for(let m=0;m!==n;++m)t[d+m]=t[h+m]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};gn.prototype.ValueTypeName="";gn.prototype.TimeBufferType=Float32Array;gn.prototype.ValueBufferType=Float32Array;gn.prototype.DefaultInterpolation=ji;var xi=class extends gn{constructor(e,t,n){super(e,t,n)}};xi.prototype.ValueTypeName="bool";xi.prototype.ValueBufferType=Array;xi.prototype.DefaultInterpolation=$i;xi.prototype.InterpolantFactoryMethodLinear=void 0;xi.prototype.InterpolantFactoryMethodSmooth=void 0;var io=class extends gn{constructor(e,t,n,i){super(e,t,n,i)}};io.prototype.ValueTypeName="color";var Jn=class extends gn{constructor(e,t,n,i){super(e,t,n,i)}};Jn.prototype.ValueTypeName="number";var _a=class extends gi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t),l=e*a;for(let u=l+a;l!==u;l+=4)Pn.slerpFlat(r,0,o,l-a,o,l,c);return r}},$n=class extends gn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new _a(this.times,this.values,this.getValueSize(),e)}};$n.prototype.ValueTypeName="quaternion";$n.prototype.InterpolantFactoryMethodSmooth=void 0;var _i=class extends gn{constructor(e,t,n){super(e,t,n)}};_i.prototype.ValueTypeName="string";_i.prototype.ValueBufferType=Array;_i.prototype.DefaultInterpolation=$i;_i.prototype.InterpolantFactoryMethodLinear=void 0;_i.prototype.InterpolantFactoryMethodSmooth=void 0;var jn=class extends gn{constructor(e,t,n,i){super(e,t,n,i)}};jn.prototype.ValueTypeName="vector";var so=class{constructor(e="",t=-1,n=[],i=af){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=In(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(t0(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(gn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let u=Qp(c);c=wh(c,1,u),l=wh(l,1,u),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Jn(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(r);if(u&&u.length>1){let h=u[1],d=i[h];d||(i[h]=d=[]),d.push(l)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,d,m,g,x){if(m.length!==0){let f=[],p=[];Tf(m,f,p,g),f.length!==0&&x.push(new h(d,f,p))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let h=0;h<l.length;h++){let d=l[h].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let m={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let x=0;x<d[g].morphTargets.length;x++)m[d[g].morphTargets[x]]=-1;for(let x in m){let f=[],p=[];for(let v=0;v!==d[g].morphTargets.length;++v){let y=d[g];f.push(y.time),p.push(y.morphTarget===x?1:0)}i.push(new Jn(".morphTargetInfluence["+x+"]",f,p))}c=m.length*o}else{let m=".bones["+t[h].name+"]";n(jn,m+".position",d,"pos",i),n($n,m+".quaternion",d,"rot",i),n(jn,m+".scale",d,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function e0(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Jn;case"vector":case"vector2":case"vector3":case"vector4":return jn;case"color":return io;case"quaternion":return $n;case"bool":case"boolean":return xi;case"string":return _i}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function t0(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=e0(s.type);if(s.times===void 0){let t=[],n=[];Tf(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var Yn={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},va=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let m=l[h],g=l[h+1];if(m.global&&(m.lastIndex=0),m.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Ef=new va,Qn=class{constructor(e){this.manager=e!==void 0?e:Ef,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Qn.DEFAULT_MATERIAL_NAME="__DEFAULT";var ui={},gl=class extends Error{constructor(e,t){super(e),this.response=t}},tr=class extends Qn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Yn.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(ui[e]!==void 0){ui[e].push({onLoad:t,onProgress:n,onError:i});return}ui[e]=[],ui[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=ui[e],h=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),m=d?parseInt(d):0,g=m!==0,x=0,f=new ReadableStream({start(p){v();function v(){h.read().then(({done:y,value:_})=>{if(y)p.close();else{x+=_.byteLength;let b=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:m});for(let M=0,T=u.length;M<T;M++){let A=u[M];A.onProgress&&A.onProgress(b)}p.enqueue(_),v()}},y=>{p.error(y)})}}});return new Response(f)}else throw new gl(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a==="")return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),d=h&&h[1]?h[1].toLowerCase():void 0,m=new TextDecoder(d);return l.arrayBuffer().then(g=>m.decode(g))}}}).then(l=>{Yn.add(`file:${e}`,l);let u=ui[e];delete ui[e];for(let h=0,d=u.length;h<d;h++){let m=u[h];m.onLoad&&m.onLoad(l)}}).catch(l=>{let u=ui[e];if(u===void 0)throw this.manager.itemError(e),l;delete ui[e];for(let h=0,d=u.length;h<d;h++){let m=u[h];m.onError&&m.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Us=new WeakMap,ya=class extends Qn{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Yn.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=Us.get(o);h===void 0&&(h=[],Us.set(o,h)),h.push({onLoad:t,onError:i})}return o}let a=Os("img");function c(){u(),t&&t(this);let h=Us.get(this)||[];for(let d=0;d<h.length;d++){let m=h[d];m.onLoad&&m.onLoad(this)}Us.delete(this),r.manager.itemEnd(e)}function l(h){u(),i&&i(h),Yn.remove(`image:${e}`);let d=Us.get(this)||[];for(let m=0;m<d.length;m++){let g=d[m];g.onError&&g.onError(h)}Us.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Yn.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var vi=class extends Qn{constructor(e){super(e)}load(e,t,n,i){let r=new Yt,o=new ya(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},os=class extends Rt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ro=class extends os{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},sl=new nt,Th=new O,Eh=new O,oo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Le(512,512),this.mapType=Xn,this.map=null,this.mapPass=null,this.matrix=new nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ys,this._frameExtents=new Le(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Th.setFromMatrixPosition(e.matrixWorld),t.position.copy(Th),Eh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Eh),t.updateMatrixWorld(),sl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(sl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},xl=class extends oo{constructor(){super(new Bt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Qi*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},ao=class extends os{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new xl}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Ah=new nt,Er=new O,rl=new O,_l=class extends oo{constructor(){super(new Bt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Le(4,2),this._viewportCount=6,this._viewports=[new lt(2,1,1,1),new lt(0,1,1,1),new lt(3,1,1,1),new lt(1,1,1,1),new lt(3,0,1,1),new lt(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Er.setFromMatrixPosition(e.matrixWorld),n.position.copy(Er),rl.copy(n.position),rl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(rl),n.updateMatrixWorld(),i.makeTranslation(-Er.x,-Er.y,-Er.z),Ah.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ah,n.coordinateSystem,n.reversedDepth)}},as=class extends os{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new _l}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},yi=class extends Or{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},vl=class extends oo{constructor(){super(new yi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},cs=class extends os{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.shadow=new vl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Mi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var ol=new WeakMap,co=class extends Qn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Yn.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(ol.has(o)===!0)i&&i(ol.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Yn.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),ol.set(c,l),Yn.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Yn.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ma=class extends Bt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Vl="\\[\\]\\.:\\/",n0=new RegExp("["+Vl+"]","g"),Hl="[^"+Vl+"]",i0="[^"+Vl.replace("\\.","")+"]",s0=/((?:WC+[\/:])*)/.source.replace("WC",Hl),r0=/(WCOD+)?/.source.replace("WCOD",i0),o0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hl),a0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hl),c0=new RegExp("^"+s0+r0+o0+a0+"$"),l0=["material","materials","bones","map"],yl=class{constructor(e,t,n){let i=n||Et.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Et=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(n0,"")}static parseTrackName(e){let t=c0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);l0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[i];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Et.Composite=yl;Et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Et.prototype.GetterByBindingType=[Et.prototype._getValue_direct,Et.prototype._getValue_array,Et.prototype._getValue_arrayElement,Et.prototype._getValue_toArray];Et.prototype.SetterByBindingTypeAndVersioning=[[Et.prototype._setValue_direct,Et.prototype._setValue_direct_setNeedsUpdate,Et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_array,Et.prototype._setValue_array_setNeedsUpdate,Et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_arrayElement,Et.prototype._setValue_arrayElement_setNeedsUpdate,Et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_fromArray,Et.prototype._setValue_fromArray_setNeedsUpdate,Et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var w_=new Float32Array(1);var Rh=new nt,lo=class{constructor(e,t,n=0,i=1/0){this.ray=new Ni(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new ks,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Rh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Rh),this}intersectObject(e,t=!0,n=[]){return Ml(e,this,n,t),n.sort(Ch),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Ml(e[i],this,n,t);return n.sort(Ch),n}};function Ch(s,e){return s.distance-e.distance}function Ml(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)Ml(r[o],e,t,!0)}}function Gl(s,e,t,n){let i=u0(n);switch(t){case Pl:return s*e;case Oi:return s*e/i.components*i.byteLength;case Oa:return s*e/i.components*i.byteLength;case Ll:return s*e*2/i.components*i.byteLength;case Ba:return s*e*2/i.components*i.byteLength;case Dl:return s*e*3/i.components*i.byteLength;case en:return s*e*4/i.components*i.byteLength;case za:return s*e*4/i.components*i.byteLength;case fo:case po:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case mo:case go:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Va:case Ga:return Math.max(s,16)*Math.max(e,8)/4;case ka:case Ha:return Math.max(s,8)*Math.max(e,8)/2;case Wa:case Xa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case qa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ya:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Za:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Ka:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Ja:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case $a:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case ja:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Qa:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case ec:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case tc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case nc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case ic:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case sc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case rc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case oc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case ac:case cc:case lc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case uc:case hc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case fc:case dc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function u0(s){switch(s){case Xn:case Al:return{byteLength:1,components:1};case ir:case Rl:case wn:return{byteLength:2,components:1};case Na:case Fa:return{byteLength:2,components:4};case ti:case Ua:case Un:return{byteLength:4,components:1};case Cl:case Il:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Jf(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function f0(s){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,u),a.onUploadCallback();let m;if(l instanceof Float32Array)m=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)m=s.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?m=s.HALF_FLOAT:m=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=s.SHORT;else if(l instanceof Uint32Array)m=s.UNSIGNED_INT;else if(l instanceof Int32Array)m=s.INT;else if(l instanceof Int8Array)m=s.BYTE;else if(l instanceof Uint8Array)m=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(s.bindBuffer(l,a),h.length===0)s.bufferSubData(l,0,u);else{h.sort((m,g)=>m.start-g.start);let d=0;for(let m=1;m<h.length;m++){let g=h[d],x=h[m];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,h[d]=x)}h.length=d+1;for(let m=0,g=h.length;m<g;m++){let x=h[m];s.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var d0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,p0=`#ifdef USE_ALPHAHASH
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
#endif`,m0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,g0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,x0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,v0=`#ifdef USE_AOMAP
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
#endif`,y0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,M0=`#ifdef USE_BATCHING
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
#endif`,b0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,S0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,w0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,T0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,E0=`#ifdef USE_IRIDESCENCE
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
#endif`,A0=`#ifdef USE_BUMPMAP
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
#endif`,R0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,C0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,I0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,P0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,D0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,L0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,U0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,N0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,F0=`#define PI 3.141592653589793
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
} // validated`,O0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,B0=`vec3 transformedNormal = objectNormal;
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
#endif`,z0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,k0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,V0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,H0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,G0="gl_FragColor = linearToOutputTexel( gl_FragColor );",W0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,X0=`#ifdef USE_ENVMAP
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
#endif`,q0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Y0=`#ifdef USE_ENVMAP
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
#endif`,Z0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,K0=`#ifdef USE_ENVMAP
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
#endif`,J0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,j0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Q0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,em=`#ifdef USE_GRADIENTMAP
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
}`,tm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,nm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sm=`uniform bool receiveShadow;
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
#endif`,rm=`#ifdef USE_ENVMAP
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
#endif`,om=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,um=`PhysicalMaterial material;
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
#endif`,hm=`struct PhysicalMaterial {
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
}`,fm=`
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
#endif`,dm=`#if defined( RE_IndirectDiffuse )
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
#endif`,pm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_m=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ym=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bm=`#if defined( USE_POINTS_UV )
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
#endif`,Sm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Tm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Em=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Am=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rm=`#ifdef USE_MORPHTARGETS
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
#endif`,Cm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Im=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Pm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Dm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Um=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Nm=`#ifdef USE_NORMALMAP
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
#endif`,Fm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Om=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,km=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ym=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Km=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$m=`float getShadowMask() {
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
}`,jm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qm=`#ifdef USE_SKINNING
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
#endif`,eg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tg=`#ifdef USE_SKINNING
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
#endif`,ng=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ig=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,og=`#ifdef USE_TRANSMISSION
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
#endif`,ag=`#ifdef USE_TRANSMISSION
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
#endif`,cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dg=`uniform sampler2D t2D;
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
}`,pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_g=`#include <common>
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
}`,vg=`#if DEPTH_PACKING == 3200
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
}`,yg=`#define DISTANCE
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
}`,Mg=`#define DISTANCE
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
}`,bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wg=`uniform float scale;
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
}`,Tg=`uniform vec3 diffuse;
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
}`,Eg=`#include <common>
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
}`,Ag=`uniform vec3 diffuse;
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
}`,Rg=`#define LAMBERT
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
}`,Cg=`#define LAMBERT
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
}`,Ig=`#define MATCAP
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
}`,Pg=`#define MATCAP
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
}`,Dg=`#define NORMAL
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
}`,Lg=`#define NORMAL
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
}`,Ug=`#define PHONG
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
}`,Ng=`#define PHONG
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
}`,Fg=`#define STANDARD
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
}`,Og=`#define STANDARD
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
}`,Bg=`#define TOON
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
}`,zg=`#define TOON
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
}`,kg=`uniform float size;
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
}`,Vg=`uniform vec3 diffuse;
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
}`,Hg=`#include <common>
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
}`,Gg=`uniform vec3 color;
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
}`,Wg=`uniform float rotation;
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
}`,Xg=`uniform vec3 diffuse;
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
}`,ht={alphahash_fragment:d0,alphahash_pars_fragment:p0,alphamap_fragment:m0,alphamap_pars_fragment:g0,alphatest_fragment:x0,alphatest_pars_fragment:_0,aomap_fragment:v0,aomap_pars_fragment:y0,batching_pars_vertex:M0,batching_vertex:b0,begin_vertex:S0,beginnormal_vertex:w0,bsdfs:T0,iridescence_fragment:E0,bumpmap_pars_fragment:A0,clipping_planes_fragment:R0,clipping_planes_pars_fragment:C0,clipping_planes_pars_vertex:I0,clipping_planes_vertex:P0,color_fragment:D0,color_pars_fragment:L0,color_pars_vertex:U0,color_vertex:N0,common:F0,cube_uv_reflection_fragment:O0,defaultnormal_vertex:B0,displacementmap_pars_vertex:z0,displacementmap_vertex:k0,emissivemap_fragment:V0,emissivemap_pars_fragment:H0,colorspace_fragment:G0,colorspace_pars_fragment:W0,envmap_fragment:X0,envmap_common_pars_fragment:q0,envmap_pars_fragment:Y0,envmap_pars_vertex:Z0,envmap_physical_pars_fragment:rm,envmap_vertex:K0,fog_vertex:J0,fog_pars_vertex:$0,fog_fragment:j0,fog_pars_fragment:Q0,gradientmap_pars_fragment:em,lightmap_pars_fragment:tm,lights_lambert_fragment:nm,lights_lambert_pars_fragment:im,lights_pars_begin:sm,lights_toon_fragment:om,lights_toon_pars_fragment:am,lights_phong_fragment:cm,lights_phong_pars_fragment:lm,lights_physical_fragment:um,lights_physical_pars_fragment:hm,lights_fragment_begin:fm,lights_fragment_maps:dm,lights_fragment_end:pm,logdepthbuf_fragment:mm,logdepthbuf_pars_fragment:gm,logdepthbuf_pars_vertex:xm,logdepthbuf_vertex:_m,map_fragment:vm,map_pars_fragment:ym,map_particle_fragment:Mm,map_particle_pars_fragment:bm,metalnessmap_fragment:Sm,metalnessmap_pars_fragment:wm,morphinstance_vertex:Tm,morphcolor_vertex:Em,morphnormal_vertex:Am,morphtarget_pars_vertex:Rm,morphtarget_vertex:Cm,normal_fragment_begin:Im,normal_fragment_maps:Pm,normal_pars_fragment:Dm,normal_pars_vertex:Lm,normal_vertex:Um,normalmap_pars_fragment:Nm,clearcoat_normal_fragment_begin:Fm,clearcoat_normal_fragment_maps:Om,clearcoat_pars_fragment:Bm,iridescence_pars_fragment:zm,opaque_fragment:km,packing:Vm,premultiplied_alpha_fragment:Hm,project_vertex:Gm,dithering_fragment:Wm,dithering_pars_fragment:Xm,roughnessmap_fragment:qm,roughnessmap_pars_fragment:Ym,shadowmap_pars_fragment:Zm,shadowmap_pars_vertex:Km,shadowmap_vertex:Jm,shadowmask_pars_fragment:$m,skinbase_vertex:jm,skinning_pars_vertex:Qm,skinning_vertex:eg,skinnormal_vertex:tg,specularmap_fragment:ng,specularmap_pars_fragment:ig,tonemapping_fragment:sg,tonemapping_pars_fragment:rg,transmission_fragment:og,transmission_pars_fragment:ag,uv_pars_fragment:cg,uv_pars_vertex:lg,uv_vertex:ug,worldpos_vertex:hg,background_vert:fg,background_frag:dg,backgroundCube_vert:pg,backgroundCube_frag:mg,cube_vert:gg,cube_frag:xg,depth_vert:_g,depth_frag:vg,distanceRGBA_vert:yg,distanceRGBA_frag:Mg,equirect_vert:bg,equirect_frag:Sg,linedashed_vert:wg,linedashed_frag:Tg,meshbasic_vert:Eg,meshbasic_frag:Ag,meshlambert_vert:Rg,meshlambert_frag:Cg,meshmatcap_vert:Ig,meshmatcap_frag:Pg,meshnormal_vert:Dg,meshnormal_frag:Lg,meshphong_vert:Ug,meshphong_frag:Ng,meshphysical_vert:Fg,meshphysical_frag:Og,meshtoon_vert:Bg,meshtoon_frag:zg,points_vert:kg,points_frag:Vg,shadow_vert:Hg,shadow_frag:Gg,sprite_vert:Wg,sprite_frag:Xg},Xe={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ct}},envmap:{envMap:{value:null},envMapRotation:{value:new ct},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ct},normalScale:{value:new Le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0},uvTransform:{value:new ct}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new Le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}}},ni={basic:{uniforms:rn([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.fog]),vertexShader:ht.meshbasic_vert,fragmentShader:ht.meshbasic_frag},lambert:{uniforms:rn([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,Xe.lights,{emissive:{value:new Ge(0)}}]),vertexShader:ht.meshlambert_vert,fragmentShader:ht.meshlambert_frag},phong:{uniforms:rn([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,Xe.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30}}]),vertexShader:ht.meshphong_vert,fragmentShader:ht.meshphong_frag},standard:{uniforms:rn([Xe.common,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.roughnessmap,Xe.metalnessmap,Xe.fog,Xe.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag},toon:{uniforms:rn([Xe.common,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.gradientmap,Xe.fog,Xe.lights,{emissive:{value:new Ge(0)}}]),vertexShader:ht.meshtoon_vert,fragmentShader:ht.meshtoon_frag},matcap:{uniforms:rn([Xe.common,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,{matcap:{value:null}}]),vertexShader:ht.meshmatcap_vert,fragmentShader:ht.meshmatcap_frag},points:{uniforms:rn([Xe.points,Xe.fog]),vertexShader:ht.points_vert,fragmentShader:ht.points_frag},dashed:{uniforms:rn([Xe.common,Xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ht.linedashed_vert,fragmentShader:ht.linedashed_frag},depth:{uniforms:rn([Xe.common,Xe.displacementmap]),vertexShader:ht.depth_vert,fragmentShader:ht.depth_frag},normal:{uniforms:rn([Xe.common,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,{opacity:{value:1}}]),vertexShader:ht.meshnormal_vert,fragmentShader:ht.meshnormal_frag},sprite:{uniforms:rn([Xe.sprite,Xe.fog]),vertexShader:ht.sprite_vert,fragmentShader:ht.sprite_frag},background:{uniforms:{uvTransform:{value:new ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ht.background_vert,fragmentShader:ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ct}},vertexShader:ht.backgroundCube_vert,fragmentShader:ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ht.cube_vert,fragmentShader:ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ht.equirect_vert,fragmentShader:ht.equirect_frag},distanceRGBA:{uniforms:rn([Xe.common,Xe.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ht.distanceRGBA_vert,fragmentShader:ht.distanceRGBA_frag},shadow:{uniforms:rn([Xe.lights,Xe.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:ht.shadow_vert,fragmentShader:ht.shadow_frag}};ni.physical={uniforms:rn([ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ct},clearcoatNormalScale:{value:new Le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ct},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ct},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ct},transmissionSamplerSize:{value:new Le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ct},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ct},anisotropyVector:{value:new Le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ct}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag};var gc={r:0,b:0,g:0},ds=new Dn,qg=new nt;function Yg(s,e,t,n,i,r,o){let a=new Ge(0),c=r===!0?0:1,l,u,h=null,d=0,m=null;function g(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?t:e).get(_)),_}function x(y){let _=!1,b=g(y);b===null?p(a,c):b&&b.isColor&&(p(b,1),_=!0);let M=s.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function f(y,_){let b=g(_);b&&(b.isCubeTexture||b.mapping===ho)?(u===void 0&&(u=new ft(new sn(1,1,1),new Pt({name:"BackgroundCubeMaterial",uniforms:fs(ni.backgroundCube.uniforms),vertexShader:ni.backgroundCube.vertexShader,fragmentShader:ni.backgroundCube.fragmentShader,side:$t,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(M,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),ds.copy(_.backgroundRotation),ds.x*=-1,ds.y*=-1,ds.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ds.y*=-1,ds.z*=-1),u.material.uniforms.envMap.value=b,u.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(qg.makeRotationFromEuler(ds)),u.material.toneMapped=gt.getTransfer(b.colorSpace)!==Mt,(h!==b||d!==b.version||m!==s.toneMapping)&&(u.material.needsUpdate=!0,h=b,d=b.version,m=s.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new ft(new zt(2,2),new Pt({name:"BackgroundMaterial",uniforms:fs(ni.background.uniforms),vertexShader:ni.background.vertexShader,fragmentShader:ni.background.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=gt.getTransfer(b.colorSpace)!==Mt,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||d!==b.version||m!==s.toneMapping)&&(l.material.needsUpdate=!0,h=b,d=b.version,m=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,_){y.getRGB(gc,zl(s)),n.buffers.color.setClear(gc.r,gc.g,gc.b,_,o)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:x,addToRenderList:f,dispose:v}}function Zg(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,o=!1;function a(w,L,F,P,R){let C=!1,G=h(P,F,L);r!==G&&(r=G,l(r.object)),C=m(w,P,F,R),C&&g(w,P,F,R),R!==null&&e.update(R,s.ELEMENT_ARRAY_BUFFER),(C||o)&&(o=!1,_(w,L,F,P),R!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(R).buffer))}function c(){return s.createVertexArray()}function l(w){return s.bindVertexArray(w)}function u(w){return s.deleteVertexArray(w)}function h(w,L,F){let P=F.wireframe===!0,R=n[w.id];R===void 0&&(R={},n[w.id]=R);let C=R[L.id];C===void 0&&(C={},R[L.id]=C);let G=C[P];return G===void 0&&(G=d(c()),C[P]=G),G}function d(w){let L=[],F=[],P=[];for(let R=0;R<t;R++)L[R]=0,F[R]=0,P[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:F,attributeDivisors:P,object:w,attributes:{},index:null}}function m(w,L,F,P){let R=r.attributes,C=L.attributes,G=0,Y=F.getAttributes();for(let W in Y)if(Y[W].location>=0){let q=R[W],Se=C[W];if(Se===void 0&&(W==="instanceMatrix"&&w.instanceMatrix&&(Se=w.instanceMatrix),W==="instanceColor"&&w.instanceColor&&(Se=w.instanceColor)),q===void 0||q.attribute!==Se||Se&&q.data!==Se.data)return!0;G++}return r.attributesNum!==G||r.index!==P}function g(w,L,F,P){let R={},C=L.attributes,G=0,Y=F.getAttributes();for(let W in Y)if(Y[W].location>=0){let q=C[W];q===void 0&&(W==="instanceMatrix"&&w.instanceMatrix&&(q=w.instanceMatrix),W==="instanceColor"&&w.instanceColor&&(q=w.instanceColor));let Se={};Se.attribute=q,q&&q.data&&(Se.data=q.data),R[W]=Se,G++}r.attributes=R,r.attributesNum=G,r.index=P}function x(){let w=r.newAttributes;for(let L=0,F=w.length;L<F;L++)w[L]=0}function f(w){p(w,0)}function p(w,L){let F=r.newAttributes,P=r.enabledAttributes,R=r.attributeDivisors;F[w]=1,P[w]===0&&(s.enableVertexAttribArray(w),P[w]=1),R[w]!==L&&(s.vertexAttribDivisor(w,L),R[w]=L)}function v(){let w=r.newAttributes,L=r.enabledAttributes;for(let F=0,P=L.length;F<P;F++)L[F]!==w[F]&&(s.disableVertexAttribArray(F),L[F]=0)}function y(w,L,F,P,R,C,G){G===!0?s.vertexAttribIPointer(w,L,F,R,C):s.vertexAttribPointer(w,L,F,P,R,C)}function _(w,L,F,P){x();let R=P.attributes,C=F.getAttributes(),G=L.defaultAttributeValues;for(let Y in C){let W=C[Y];if(W.location>=0){let ie=R[Y];if(ie===void 0&&(Y==="instanceMatrix"&&w.instanceMatrix&&(ie=w.instanceMatrix),Y==="instanceColor"&&w.instanceColor&&(ie=w.instanceColor)),ie!==void 0){let q=ie.normalized,Se=ie.itemSize,we=e.get(ie);if(we===void 0)continue;let ve=we.buffer,Ve=we.type,We=we.bytesPerElement,H=Ve===s.INT||Ve===s.UNSIGNED_INT||ie.gpuType===Ua;if(ie.isInterleavedBufferAttribute){let te=ie.data,ge=te.stride,xe=ie.offset;if(te.isInstancedInterleavedBuffer){for(let Pe=0;Pe<W.locationSize;Pe++)p(W.location+Pe,te.meshPerAttribute);w.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let Pe=0;Pe<W.locationSize;Pe++)f(W.location+Pe);s.bindBuffer(s.ARRAY_BUFFER,ve);for(let Pe=0;Pe<W.locationSize;Pe++)y(W.location+Pe,Se/W.locationSize,Ve,q,ge*We,(xe+Se/W.locationSize*Pe)*We,H)}else{if(ie.isInstancedBufferAttribute){for(let te=0;te<W.locationSize;te++)p(W.location+te,ie.meshPerAttribute);w.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let te=0;te<W.locationSize;te++)f(W.location+te);s.bindBuffer(s.ARRAY_BUFFER,ve);for(let te=0;te<W.locationSize;te++)y(W.location+te,Se/W.locationSize,Ve,q,Se*We,Se/W.locationSize*te*We,H)}}else if(G!==void 0){let q=G[Y];if(q!==void 0)switch(q.length){case 2:s.vertexAttrib2fv(W.location,q);break;case 3:s.vertexAttrib3fv(W.location,q);break;case 4:s.vertexAttrib4fv(W.location,q);break;default:s.vertexAttrib1fv(W.location,q)}}}}v()}function b(){A();for(let w in n){let L=n[w];for(let F in L){let P=L[F];for(let R in P)u(P[R].object),delete P[R];delete L[F]}delete n[w]}}function M(w){if(n[w.id]===void 0)return;let L=n[w.id];for(let F in L){let P=L[F];for(let R in P)u(P[R].object),delete P[R];delete L[F]}delete n[w.id]}function T(w){for(let L in n){let F=n[L];if(F[w.id]===void 0)continue;let P=F[w.id];for(let R in P)u(P[R].object),delete P[R];delete F[w.id]}}function A(){S(),o=!0,r!==i&&(r=i,l(r.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:A,resetDefaultState:S,dispose:b,releaseStatesOfGeometry:M,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:f,disableUnusedAttributes:v}}function Kg(s,e,t){let n;function i(l){n=l}function r(l,u){s.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,h){h!==0&&(s.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let m=0;for(let g=0;g<h;g++)m+=u[g];t.update(m,n,1)}function c(l,u,h,d){if(h===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<l.length;g++)o(l[g],u[g],d[g]);else{m.multiDrawArraysInstancedWEBGL(n,l,0,u,0,d,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x]*d[x];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Jg(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(T){return!(T!==en&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let A=T===wn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==Xn&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Un&&!A)}function c(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),f=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),b=g>0,M=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:f,maxAttributes:p,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:b,maxSamples:M}}function $g(s){let e=this,t=null,n=0,i=!1,r=!1,o=new ln,a=new ct,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let m=h.length!==0||d||n!==0||i;return i=d,n=h.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,m){let g=h.clippingPlanes,x=h.clipIntersection,f=h.clipShadows,p=s.get(h);if(!i||g===null||g.length===0||r&&!f)r?u(null):l();else{let v=r?0:n,y=v*4,_=p.clippingState||null;c.value=_,_=u(g,d,y,m);for(let b=0;b!==y;++b)_[b]=t[b];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,m,g){let x=h!==null?h.length:0,f=null;if(x!==0){if(f=c.value,g!==!0||f===null){let p=m+x*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(f===null||f.length<p)&&(f=new Float32Array(p));for(let y=0,_=m;y!==x;++y,_+=4)o.copy(h[y]).applyMatrix4(v,a),o.normal.toArray(f,_),f[_+3]=o.constant}c.value=f,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,f}}function jg(s){let e=new WeakMap;function t(o,a){return a===Pa?o.mapping=ls:a===Da&&(o.mapping=us),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Pa||a===Da)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Hs(c.height);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var lr=4,Af=[.125,.215,.35,.446,.526,.582],gs=20,Wl=new yi,Rf=new Ge,Xl=null,ql=0,Yl=0,Zl=!1,ms=(1+Math.sqrt(5))/2,cr=1/ms,Cf=[new O(-ms,cr,0),new O(ms,cr,0),new O(-cr,0,ms),new O(cr,0,ms),new O(0,ms,-cr),new O(0,ms,cr),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],Qg=new O,vc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=Qg}=r;Xl=this._renderer.getRenderTarget(),ql=this._renderer.getActiveCubeFace(),Yl=this._renderer.getActiveMipmapLevel(),Zl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Df(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Xl,ql,Yl),this._renderer.xr.enabled=Zl,e.scissorTest=!1,xc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ls||e.mapping===us?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Xl=this._renderer.getRenderTarget(),ql=this._renderer.getActiveCubeFace(),Yl=this._renderer.getActiveMipmapLevel(),Zl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ht,minFilter:Ht,generateMipmaps:!1,type:wn,format:en,colorSpace:qt,depthBuffer:!1},i=If(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=If(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=e1(r)),this._blurMaterial=t1(r,e,t)}return i}_compileMaterial(e){let t=new ft(this._lodPlanes[0],e);this._renderer.compile(t,Wl)}_sceneToCubeUV(e,t,n,i,r){let c=new Bt(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,m=h.toneMapping;h.getClearColor(Rf),h.toneMapping=Si,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(i),h.clearDepth(),h.setRenderTarget(null));let x=new Ft({name:"PMREM.Background",side:$t,depthWrite:!1,depthTest:!1}),f=new ft(new sn,x),p=!1,v=e.background;v?v.isColor&&(x.color.copy(v),e.background=null,p=!0):(x.color.copy(Rf),p=!0);for(let y=0;y<6;y++){let _=y%3;_===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[y],r.y,r.z)):_===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[y]));let b=this._cubeSize;xc(i,_*b,y>2?b:0,b,b),h.setRenderTarget(i),p&&h.render(f,c),h.render(e,c)}f.geometry.dispose(),f.material.dispose(),h.toneMapping=m,h.autoClear=d,e.background=v}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===ls||e.mapping===us;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Df()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Pf());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new ft(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;xc(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Wl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Cf[(i-r-1)%Cf.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new ft(this._lodPlanes[i],l),d=l.uniforms,m=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*gs-1),x=r/g,f=isFinite(r)?1+Math.floor(u*x):gs;f>gs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${gs}`);let p=[],v=0;for(let T=0;T<gs;++T){let A=T/x,S=Math.exp(-A*A/2);p.push(S),T===0?v+=S:T<f&&(v+=2*S)}for(let T=0;T<p.length;T++)p[T]=p[T]/v;d.envMap.value=e.texture,d.samples.value=f,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-n;let _=this._sizeLods[i],b=3*_*(i>y-lr?i-y+lr:0),M=4*(this._cubeSize-_);xc(t,b,M,3*_,2*_),c.setRenderTarget(t),c.render(h,Wl)}};function e1(s){let e=[],t=[],n=[],i=s,r=s-lr+1+Af.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let c=1/a;o>s-lr?c=Af[o-s+lr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,h=1+l,d=[u,u,h,u,h,h,u,u,h,h,u,h],m=6,g=6,x=3,f=2,p=1,v=new Float32Array(x*g*m),y=new Float32Array(f*g*m),_=new Float32Array(p*g*m);for(let M=0;M<m;M++){let T=M%3*2/3-1,A=M>2?0:-1,S=[T,A,0,T+2/3,A,0,T+2/3,A+1,0,T,A,0,T+2/3,A+1,0,T,A+1,0];v.set(S,x*g*M),y.set(d,f*g*M);let w=[M,M,M,M,M,M];_.set(w,p*g*M)}let b=new Dt;b.setAttribute("position",new Xt(v,x)),b.setAttribute("uv",new Xt(y,f)),b.setAttribute("faceIndex",new Xt(_,p)),e.push(b),i>lr&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function If(s,e,t){let n=new Qt(s,e,t);return n.texture.mapping=ho,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function xc(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function t1(s,e,t){let n=new Float32Array(gs),i=new O(0,1,0);return new Pt({name:"SphericalGaussianBlur",defines:{n:gs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:su(),fragmentShader:`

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
		`,blending:bi,depthTest:!1,depthWrite:!1})}function Pf(){return new Pt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:su(),fragmentShader:`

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
		`,blending:bi,depthTest:!1,depthWrite:!1})}function Df(){return new Pt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:su(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:bi,depthTest:!1,depthWrite:!1})}function su(){return`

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
	`}function n1(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Pa||c===Da,u=c===ls||c===us;if(l||u){let h=e.get(a),d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new vc(s)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let m=a.image;return l&&m&&m.height>0||u&&m&&i(m)?(t===null&&(t=new vc(s)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function i(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function i1(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Bs("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function s1(s,e,t,n){let i={},r=new WeakMap;function o(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete i[d.id];let m=r.get(d);m&&(e.remove(m),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,t.memory.geometries++),d}function c(h){let d=h.attributes;for(let m in d)e.update(d[m],s.ARRAY_BUFFER)}function l(h){let d=[],m=h.index,g=h.attributes.position,x=0;if(m!==null){let v=m.array;x=m.version;for(let y=0,_=v.length;y<_;y+=3){let b=v[y+0],M=v[y+1],T=v[y+2];d.push(b,M,M,T,T,b)}}else if(g!==void 0){let v=g.array;x=g.version;for(let y=0,_=v.length/3-1;y<_;y+=3){let b=y+0,M=y+1,T=y+2;d.push(b,M,M,T,T,b)}}else return;let f=new(Bl(d)?Fr:Nr)(d,1);f.version=x;let p=r.get(h);p&&e.remove(p),r.set(h,f)}function u(h){let d=r.get(h);if(d){let m=h.index;m!==null&&d.version<m.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function r1(s,e,t){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,m){s.drawElements(n,m,r,d*o),t.update(m,n,1)}function l(d,m,g){g!==0&&(s.drawElementsInstanced(n,m,r,d*o,g),t.update(m,n,g))}function u(d,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,d,0,g);let f=0;for(let p=0;p<g;p++)f+=m[p];t.update(f,n,1)}function h(d,m,g,x){if(g===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<d.length;p++)l(d[p]/o,m[p],x[p]);else{f.multiDrawElementsInstancedWEBGL(n,m,0,r,d,0,x,0,g);let p=0;for(let v=0;v<g;v++)p+=m[v]*x[v];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function o1(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function a1(s,e,t){let n=new WeakMap,i=new lt;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let S=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let m=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],y=0;m===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let _=a.attributes.position.count*y,b=1;_>e.maxTextureSize&&(b=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let M=new Float32Array(_*b*4*h),T=new Ur(M,_,b,h);T.type=Un,T.needsUpdate=!0;let A=y*4;for(let w=0;w<h;w++){let L=f[w],F=p[w],P=v[w],R=_*b*4*w;for(let C=0;C<L.count;C++){let G=C*A;m===!0&&(i.fromBufferAttribute(L,C),M[R+G+0]=i.x,M[R+G+1]=i.y,M[R+G+2]=i.z,M[R+G+3]=0),g===!0&&(i.fromBufferAttribute(F,C),M[R+G+4]=i.x,M[R+G+5]=i.y,M[R+G+6]=i.z,M[R+G+7]=0),x===!0&&(i.fromBufferAttribute(P,C),M[R+G+8]=i.x,M[R+G+9]=i.y,M[R+G+10]=i.z,M[R+G+11]=P.itemSize===4?i.w:1)}}d={count:h,texture:T,size:new Le(_,b)},n.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let m=0;for(let x=0;x<l.length;x++)m+=l[x];let g=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(s,"morphTargetBaseInfluence",g),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function c1(s,e,t,n){let i=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,h=e.get(c,u);if(i.get(h)!==l&&(e.update(h),i.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return h}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var $f=new Yt,Lf=new is(1,1),jf=new Ur,Qf=new di,ed=new Br,Uf=[],Nf=[],Ff=new Float32Array(16),Of=new Float32Array(9),Bf=new Float32Array(4);function hr(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Uf[i];if(r===void 0&&(r=new Float32Array(i),Uf[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Zt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Kt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Mc(s,e){let t=Nf[e];t===void 0&&(t=new Int32Array(e),Nf[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function l1(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function u1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;s.uniform2fv(this.addr,e),Kt(t,e)}}function h1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Zt(t,e))return;s.uniform3fv(this.addr,e),Kt(t,e)}}function f1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;s.uniform4fv(this.addr,e),Kt(t,e)}}function d1(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Kt(t,e)}else{if(Zt(t,n))return;Bf.set(n),s.uniformMatrix2fv(this.addr,!1,Bf),Kt(t,n)}}function p1(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Kt(t,e)}else{if(Zt(t,n))return;Of.set(n),s.uniformMatrix3fv(this.addr,!1,Of),Kt(t,n)}}function m1(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Kt(t,e)}else{if(Zt(t,n))return;Ff.set(n),s.uniformMatrix4fv(this.addr,!1,Ff),Kt(t,n)}}function g1(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function x1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;s.uniform2iv(this.addr,e),Kt(t,e)}}function _1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;s.uniform3iv(this.addr,e),Kt(t,e)}}function v1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;s.uniform4iv(this.addr,e),Kt(t,e)}}function y1(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function M1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;s.uniform2uiv(this.addr,e),Kt(t,e)}}function b1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;s.uniform3uiv(this.addr,e),Kt(t,e)}}function S1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;s.uniform4uiv(this.addr,e),Kt(t,e)}}function w1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Lf.compareFunction=Nl,r=Lf):r=$f,t.setTexture2D(e||r,i)}function T1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Qf,i)}function E1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||ed,i)}function A1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||jf,i)}function R1(s){switch(s){case 5126:return l1;case 35664:return u1;case 35665:return h1;case 35666:return f1;case 35674:return d1;case 35675:return p1;case 35676:return m1;case 5124:case 35670:return g1;case 35667:case 35671:return x1;case 35668:case 35672:return _1;case 35669:case 35673:return v1;case 5125:return y1;case 36294:return M1;case 36295:return b1;case 36296:return S1;case 35678:case 36198:case 36298:case 36306:case 35682:return w1;case 35679:case 36299:case 36307:return T1;case 35680:case 36300:case 36308:case 36293:return E1;case 36289:case 36303:case 36311:case 36292:return A1}}function C1(s,e){s.uniform1fv(this.addr,e)}function I1(s,e){let t=hr(e,this.size,2);s.uniform2fv(this.addr,t)}function P1(s,e){let t=hr(e,this.size,3);s.uniform3fv(this.addr,t)}function D1(s,e){let t=hr(e,this.size,4);s.uniform4fv(this.addr,t)}function L1(s,e){let t=hr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function U1(s,e){let t=hr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function N1(s,e){let t=hr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function F1(s,e){s.uniform1iv(this.addr,e)}function O1(s,e){s.uniform2iv(this.addr,e)}function B1(s,e){s.uniform3iv(this.addr,e)}function z1(s,e){s.uniform4iv(this.addr,e)}function k1(s,e){s.uniform1uiv(this.addr,e)}function V1(s,e){s.uniform2uiv(this.addr,e)}function H1(s,e){s.uniform3uiv(this.addr,e)}function G1(s,e){s.uniform4uiv(this.addr,e)}function W1(s,e,t){let n=this.cache,i=e.length,r=Mc(t,i);Zt(n,r)||(s.uniform1iv(this.addr,r),Kt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||$f,r[o])}function X1(s,e,t){let n=this.cache,i=e.length,r=Mc(t,i);Zt(n,r)||(s.uniform1iv(this.addr,r),Kt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Qf,r[o])}function q1(s,e,t){let n=this.cache,i=e.length,r=Mc(t,i);Zt(n,r)||(s.uniform1iv(this.addr,r),Kt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||ed,r[o])}function Y1(s,e,t){let n=this.cache,i=e.length,r=Mc(t,i);Zt(n,r)||(s.uniform1iv(this.addr,r),Kt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||jf,r[o])}function Z1(s){switch(s){case 5126:return C1;case 35664:return I1;case 35665:return P1;case 35666:return D1;case 35674:return L1;case 35675:return U1;case 35676:return N1;case 5124:case 35670:return F1;case 35667:case 35671:return O1;case 35668:case 35672:return B1;case 35669:case 35673:return z1;case 5125:return k1;case 36294:return V1;case 36295:return H1;case 36296:return G1;case 35678:case 36198:case 36298:case 36306:case 35682:return W1;case 35679:case 36299:case 36307:return X1;case 35680:case 36300:case 36308:case 36293:return q1;case 36289:case 36303:case 36311:case 36292:return Y1}}var Jl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=R1(t.type)}},$l=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Z1(t.type)}},jl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},Kl=/(\w+)(\])?(\[|\.)?/g;function zf(s,e){s.seq.push(e),s.map[e.id]=e}function K1(s,e,t){let n=s.name,i=n.length;for(Kl.lastIndex=0;;){let r=Kl.exec(n),o=Kl.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){zf(t,l===void 0?new Jl(a,s,e):new $l(a,s,e));break}else{let h=t.map[a];h===void 0&&(h=new jl(a),zf(t,h)),t=h}}}var ur=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);K1(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function kf(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var J1=37297,$1=0;function j1(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Vf=new ct;function Q1(s){gt._getMatrix(Vf,gt.workingColorSpace,s);let e=`mat3( ${Vf.elements.map(t=>t.toFixed(4))} )`;switch(gt.getTransfer(s)){case Dr:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Hf(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+j1(s.getShaderSource(e),a)}else return r}function ex(s,e){let t=Q1(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function tx(s,e){let t;switch(e){case jh:t="Linear";break;case Qh:t="Reinhard";break;case ef:t="Cineon";break;case tf:t="ACESFilmic";break;case sf:t="AgX";break;case rf:t="Neutral";break;case nf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var _c=new O;function nx(){gt.getLuminanceCoefficients(_c);let s=_c.x.toFixed(4),e=_c.y.toFixed(4),t=_c.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ix(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_o).join(`
`)}function sx(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function rx(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function _o(s){return s!==""}function Gf(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Wf(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ox=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ql(s){return s.replace(ox,cx)}var ax=new Map;function cx(s,e){let t=ht[e];if(t===void 0){let n=ax.get(e);if(n!==void 0)t=ht[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ql(t)}var lx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xf(s){return s.replace(lx,ux)}function ux(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function qf(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function hx(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===uo?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===ba?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===ei&&(e="SHADOWMAP_TYPE_VSM"),e}function fx(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ls:case us:e="ENVMAP_TYPE_CUBE";break;case ho:e="ENVMAP_TYPE_CUBE_UV";break}return e}function dx(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===us&&(e="ENVMAP_MODE_REFRACTION"),e}function px(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Ia:e="ENVMAP_BLENDING_MULTIPLY";break;case Jh:e="ENVMAP_BLENDING_MIX";break;case $h:e="ENVMAP_BLENDING_ADD";break}return e}function mx(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function gx(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=hx(t),l=fx(t),u=dx(t),h=px(t),d=mx(t),m=ix(t),g=sx(r),x=i.createProgram(),f,p,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(_o).join(`
`),f.length>0&&(f+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(_o).join(`
`),p.length>0&&(p+=`
`)):(f=[qf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_o).join(`
`),p=[qf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Si?"#define TONE_MAPPING":"",t.toneMapping!==Si?ht.tonemapping_pars_fragment:"",t.toneMapping!==Si?tx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ht.colorspace_pars_fragment,ex("linearToOutputTexel",t.outputColorSpace),nx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(_o).join(`
`)),o=Ql(o),o=Gf(o,t),o=Wf(o,t),a=Ql(a),a=Gf(a,t),a=Wf(a,t),o=Xf(o),a=Xf(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,f=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,p=["#define varying in",t.glslVersion===Fl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Fl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=v+f+o,_=v+p+a,b=kf(i,i.VERTEX_SHADER,y),M=kf(i,i.FRAGMENT_SHADER,_);i.attachShader(x,b),i.attachShader(x,M),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function T(L){if(s.debug.checkShaderErrors){let F=i.getProgramInfoLog(x)||"",P=i.getShaderInfoLog(b)||"",R=i.getShaderInfoLog(M)||"",C=F.trim(),G=P.trim(),Y=R.trim(),W=!0,ie=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(W=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,b,M);else{let q=Hf(i,b,"vertex"),Se=Hf(i,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+C+`
`+q+`
`+Se)}else C!==""?console.warn("THREE.WebGLProgram: Program Info Log:",C):(G===""||Y==="")&&(ie=!1);ie&&(L.diagnostics={runnable:W,programLog:C,vertexShader:{log:G,prefix:f},fragmentShader:{log:Y,prefix:p}})}i.deleteShader(b),i.deleteShader(M),A=new ur(i,x),S=rx(i,x)}let A;this.getUniforms=function(){return A===void 0&&T(this),A};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=i.getProgramParameter(x,J1)),w},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=$1++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=M,this}var xx=0,eu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new tu(e),t.set(e,n)),n}},tu=class{constructor(e){this.id=xx++,this.code=e,this.usedTimes=0}};function _x(s,e,t,n,i,r,o){let a=new ks,c=new eu,l=new Set,u=[],h=i.logarithmicDepthBuffer,d=i.vertexTextures,m=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return l.add(S),S===0?"uv":`uv${S}`}function f(S,w,L,F,P){let R=F.fog,C=P.geometry,G=S.isMeshStandardMaterial?F.environment:null,Y=(S.isMeshStandardMaterial?t:e).get(S.envMap||G),W=Y&&Y.mapping===ho?Y.image.height:null,ie=g[S.type];S.precision!==null&&(m=i.getMaxPrecision(S.precision),m!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",m,"instead."));let q=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,Se=q!==void 0?q.length:0,we=0;C.morphAttributes.position!==void 0&&(we=1),C.morphAttributes.normal!==void 0&&(we=2),C.morphAttributes.color!==void 0&&(we=3);let ve,Ve,We,H;if(ie){let Oe=ni[ie];ve=Oe.vertexShader,Ve=Oe.fragmentShader}else ve=S.vertexShader,Ve=S.fragmentShader,c.update(S),We=c.getVertexShaderID(S),H=c.getFragmentShaderID(S);let te=s.getRenderTarget(),ge=s.state.buffers.depth.getReversed(),xe=P.isInstancedMesh===!0,Pe=P.isBatchedMesh===!0,Ze=!!S.map,Je=!!S.matcap,k=!!Y,ae=!!S.aoMap,pe=!!S.lightMap,oe=!!S.bumpMap,ue=!!S.normalMap,Re=!!S.displacementMap,Te=!!S.emissiveMap,de=!!S.metalnessMap,He=!!S.roughnessMap,je=S.anisotropy>0,U=S.clearcoat>0,E=S.dispersion>0,j=S.iridescence>0,J=S.sheen>0,B=S.transmission>0,z=je&&!!S.anisotropyMap,V=U&&!!S.clearcoatMap,Z=U&&!!S.clearcoatNormalMap,re=U&&!!S.clearcoatRoughnessMap,ce=j&&!!S.iridescenceMap,ne=j&&!!S.iridescenceThicknessMap,me=J&&!!S.sheenColorMap,Ue=J&&!!S.sheenRoughnessMap,De=!!S.specularMap,Be=!!S.specularColorMap,et=!!S.specularIntensityMap,X=B&&!!S.transmissionMap,Ne=B&&!!S.thicknessMap,Fe=!!S.gradientMap,Ce=!!S.alphaMap,Ie=S.alphaTest>0,Me=!!S.alphaHash,qe=!!S.extensions,fe=Si;S.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(fe=s.toneMapping);let Ae={shaderID:ie,shaderType:S.type,shaderName:S.name,vertexShader:ve,fragmentShader:Ve,defines:S.defines,customVertexShaderID:We,customFragmentShaderID:H,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:m,batching:Pe,batchingColor:Pe&&P._colorsTexture!==null,instancing:xe,instancingColor:xe&&P.instanceColor!==null,instancingMorph:xe&&P.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:te===null?s.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:qt,alphaToCoverage:!!S.alphaToCoverage,map:Ze,matcap:Je,envMap:k,envMapMode:k&&Y.mapping,envMapCubeUVHeight:W,aoMap:ae,lightMap:pe,bumpMap:oe,normalMap:ue,displacementMap:d&&Re,emissiveMap:Te,normalMapObjectSpace:ue&&S.normalMapType===uf,normalMapTangentSpace:ue&&S.normalMapType===pc,metalnessMap:de,roughnessMap:He,anisotropy:je,anisotropyMap:z,clearcoat:U,clearcoatMap:V,clearcoatNormalMap:Z,clearcoatRoughnessMap:re,dispersion:E,iridescence:j,iridescenceMap:ce,iridescenceThicknessMap:ne,sheen:J,sheenColorMap:me,sheenRoughnessMap:Ue,specularMap:De,specularColorMap:Be,specularIntensityMap:et,transmission:B,transmissionMap:X,thicknessMap:Ne,gradientMap:Fe,opaque:S.transparent===!1&&S.blending===Ki&&S.alphaToCoverage===!1,alphaMap:Ce,alphaTest:Ie,alphaHash:Me,combine:S.combine,mapUv:Ze&&x(S.map.channel),aoMapUv:ae&&x(S.aoMap.channel),lightMapUv:pe&&x(S.lightMap.channel),bumpMapUv:oe&&x(S.bumpMap.channel),normalMapUv:ue&&x(S.normalMap.channel),displacementMapUv:Re&&x(S.displacementMap.channel),emissiveMapUv:Te&&x(S.emissiveMap.channel),metalnessMapUv:de&&x(S.metalnessMap.channel),roughnessMapUv:He&&x(S.roughnessMap.channel),anisotropyMapUv:z&&x(S.anisotropyMap.channel),clearcoatMapUv:V&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:Z&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:re&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:ce&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:ne&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:me&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Ue&&x(S.sheenRoughnessMap.channel),specularMapUv:De&&x(S.specularMap.channel),specularColorMapUv:Be&&x(S.specularColorMap.channel),specularIntensityMapUv:et&&x(S.specularIntensityMap.channel),transmissionMapUv:X&&x(S.transmissionMap.channel),thicknessMapUv:Ne&&x(S.thicknessMap.channel),alphaMapUv:Ce&&x(S.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(ue||je),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!C.attributes.uv&&(Ze||Ce),fog:!!R,useFog:S.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ge,skinning:P.isSkinnedMesh===!0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:we,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&L.length>0,shadowMapType:s.shadowMap.type,toneMapping:fe,decodeVideoTexture:Ze&&S.map.isVideoTexture===!0&&gt.getTransfer(S.map.colorSpace)===Mt,decodeVideoTextureEmissive:Te&&S.emissiveMap.isVideoTexture===!0&&gt.getTransfer(S.emissiveMap.colorSpace)===Mt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===bt,flipSided:S.side===$t,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:qe&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qe&&S.extensions.multiDraw===!0||Pe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ae.vertexUv1s=l.has(1),Ae.vertexUv2s=l.has(2),Ae.vertexUv3s=l.has(3),l.clear(),Ae}function p(S){let w=[];if(S.shaderID?w.push(S.shaderID):(w.push(S.customVertexShaderID),w.push(S.customFragmentShaderID)),S.defines!==void 0)for(let L in S.defines)w.push(L),w.push(S.defines[L]);return S.isRawShaderMaterial===!1&&(v(w,S),y(w,S),w.push(s.outputColorSpace)),w.push(S.customProgramCacheKey),w.join()}function v(S,w){S.push(w.precision),S.push(w.outputColorSpace),S.push(w.envMapMode),S.push(w.envMapCubeUVHeight),S.push(w.mapUv),S.push(w.alphaMapUv),S.push(w.lightMapUv),S.push(w.aoMapUv),S.push(w.bumpMapUv),S.push(w.normalMapUv),S.push(w.displacementMapUv),S.push(w.emissiveMapUv),S.push(w.metalnessMapUv),S.push(w.roughnessMapUv),S.push(w.anisotropyMapUv),S.push(w.clearcoatMapUv),S.push(w.clearcoatNormalMapUv),S.push(w.clearcoatRoughnessMapUv),S.push(w.iridescenceMapUv),S.push(w.iridescenceThicknessMapUv),S.push(w.sheenColorMapUv),S.push(w.sheenRoughnessMapUv),S.push(w.specularMapUv),S.push(w.specularColorMapUv),S.push(w.specularIntensityMapUv),S.push(w.transmissionMapUv),S.push(w.thicknessMapUv),S.push(w.combine),S.push(w.fogExp2),S.push(w.sizeAttenuation),S.push(w.morphTargetsCount),S.push(w.morphAttributeCount),S.push(w.numDirLights),S.push(w.numPointLights),S.push(w.numSpotLights),S.push(w.numSpotLightMaps),S.push(w.numHemiLights),S.push(w.numRectAreaLights),S.push(w.numDirLightShadows),S.push(w.numPointLightShadows),S.push(w.numSpotLightShadows),S.push(w.numSpotLightShadowsWithMaps),S.push(w.numLightProbes),S.push(w.shadowMapType),S.push(w.toneMapping),S.push(w.numClippingPlanes),S.push(w.numClipIntersection),S.push(w.depthPacking)}function y(S,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){let w=g[S.type],L;if(w){let F=ni[w];L=mc.clone(F.uniforms)}else L=S.uniforms;return L}function b(S,w){let L;for(let F=0,P=u.length;F<P;F++){let R=u[F];if(R.cacheKey===w){L=R,++L.usedTimes;break}}return L===void 0&&(L=new gx(s,w,S,r),u.push(L)),L}function M(S){if(--S.usedTimes===0){let w=u.indexOf(S);u[w]=u[u.length-1],u.pop(),S.destroy()}}function T(S){c.remove(S)}function A(){c.dispose()}return{getParameters:f,getProgramCacheKey:p,getUniforms:_,acquireProgram:b,releaseProgram:M,releaseShaderCache:T,programs:u,dispose:A}}function vx(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function yx(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Yf(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Zf(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(h,d,m,g,x,f){let p=s[e];return p===void 0?(p={id:h.id,object:h,geometry:d,material:m,groupOrder:g,renderOrder:h.renderOrder,z:x,group:f},s[e]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=m,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=x,p.group=f),e++,p}function a(h,d,m,g,x,f){let p=o(h,d,m,g,x,f);m.transmission>0?n.push(p):m.transparent===!0?i.push(p):t.push(p)}function c(h,d,m,g,x,f){let p=o(h,d,m,g,x,f);m.transmission>0?n.unshift(p):m.transparent===!0?i.unshift(p):t.unshift(p)}function l(h,d){t.length>1&&t.sort(h||yx),n.length>1&&n.sort(d||Yf),i.length>1&&i.sort(d||Yf)}function u(){for(let h=e,d=s.length;h<d;h++){let m=s[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:u,sort:l}}function Mx(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new Zf,s.set(n,[o])):i>=r.length?(o=new Zf,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function bx(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new Ge};break;case"SpotLight":t={position:new O,direction:new O,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new O,halfWidth:new O,halfHeight:new O};break}return s[e.id]=t,t}}}function Sx(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var wx=0;function Tx(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Ex(s){let e=new bx,t=Sx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new O);let i=new O,r=new nt,o=new nt;function a(l){let u=0,h=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let m=0,g=0,x=0,f=0,p=0,v=0,y=0,_=0,b=0,M=0,T=0;l.sort(Tx);for(let S=0,w=l.length;S<w;S++){let L=l[S],F=L.color,P=L.intensity,R=L.distance,C=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)u+=F.r*P,h+=F.g*P,d+=F.b*P;else if(L.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(L.sh.coefficients[G],P);T++}else if(L.isDirectionalLight){let G=e.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Y=L.shadow,W=t.get(L);W.shadowIntensity=Y.intensity,W.shadowBias=Y.bias,W.shadowNormalBias=Y.normalBias,W.shadowRadius=Y.radius,W.shadowMapSize=Y.mapSize,n.directionalShadow[m]=W,n.directionalShadowMap[m]=C,n.directionalShadowMatrix[m]=L.shadow.matrix,v++}n.directional[m]=G,m++}else if(L.isSpotLight){let G=e.get(L);G.position.setFromMatrixPosition(L.matrixWorld),G.color.copy(F).multiplyScalar(P),G.distance=R,G.coneCos=Math.cos(L.angle),G.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),G.decay=L.decay,n.spot[x]=G;let Y=L.shadow;if(L.map&&(n.spotLightMap[b]=L.map,b++,Y.updateMatrices(L),L.castShadow&&M++),n.spotLightMatrix[x]=Y.matrix,L.castShadow){let W=t.get(L);W.shadowIntensity=Y.intensity,W.shadowBias=Y.bias,W.shadowNormalBias=Y.normalBias,W.shadowRadius=Y.radius,W.shadowMapSize=Y.mapSize,n.spotShadow[x]=W,n.spotShadowMap[x]=C,_++}x++}else if(L.isRectAreaLight){let G=e.get(L);G.color.copy(F).multiplyScalar(P),G.halfWidth.set(L.width*.5,0,0),G.halfHeight.set(0,L.height*.5,0),n.rectArea[f]=G,f++}else if(L.isPointLight){let G=e.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),G.distance=L.distance,G.decay=L.decay,L.castShadow){let Y=L.shadow,W=t.get(L);W.shadowIntensity=Y.intensity,W.shadowBias=Y.bias,W.shadowNormalBias=Y.normalBias,W.shadowRadius=Y.radius,W.shadowMapSize=Y.mapSize,W.shadowCameraNear=Y.camera.near,W.shadowCameraFar=Y.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=C,n.pointShadowMatrix[g]=L.shadow.matrix,y++}n.point[g]=G,g++}else if(L.isHemisphereLight){let G=e.get(L);G.skyColor.copy(L.color).multiplyScalar(P),G.groundColor.copy(L.groundColor).multiplyScalar(P),n.hemi[p]=G,p++}}f>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Xe.LTC_FLOAT_1,n.rectAreaLTC2=Xe.LTC_FLOAT_2):(n.rectAreaLTC1=Xe.LTC_HALF_1,n.rectAreaLTC2=Xe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let A=n.hash;(A.directionalLength!==m||A.pointLength!==g||A.spotLength!==x||A.rectAreaLength!==f||A.hemiLength!==p||A.numDirectionalShadows!==v||A.numPointShadows!==y||A.numSpotShadows!==_||A.numSpotMaps!==b||A.numLightProbes!==T)&&(n.directional.length=m,n.spot.length=x,n.rectArea.length=f,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+b-M,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=T,A.directionalLength=m,A.pointLength=g,A.spotLength=x,A.rectAreaLength=f,A.hemiLength=p,A.numDirectionalShadows=v,A.numPointShadows=y,A.numSpotShadows=_,A.numSpotMaps=b,A.numLightProbes=T,n.version=wx++)}function c(l,u){let h=0,d=0,m=0,g=0,x=0,f=u.matrixWorldInverse;for(let p=0,v=l.length;p<v;p++){let y=l[p];if(y.isDirectionalLight){let _=n.directional[h];_.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(f),h++}else if(y.isSpotLight){let _=n.spot[m];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(f),_.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(f),m++}else if(y.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(f),o.identity(),r.copy(y.matrixWorld),r.premultiply(f),o.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(f),d++}else if(y.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(f),x++}}}return{setup:a,setupView:c,state:n}}function Kf(s){let e=new Ex(s),t=[],n=[];function i(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Ax(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new Kf(s),e.set(i,[a])):r>=o.length?(a=new Kf(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Rx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Cx=`uniform sampler2D shadow_pass;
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
}`;function Ix(s,e,t){let n=new Ys,i=new Le,r=new Le,o=new lt,a=new da({depthPacking:lf}),c=new pa,l={},u=t.maxTextureSize,h={[Wn]:$t,[$t]:Wn,[bt]:bt},d=new Pt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Le},radius:{value:4}},vertexShader:Rx,fragmentShader:Cx}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let g=new Dt;g.setAttribute("position",new Xt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ft(g,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=uo;let p=this.type;this.render=function(M,T,A){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||M.length===0)return;let S=s.getRenderTarget(),w=s.getActiveCubeFace(),L=s.getActiveMipmapLevel(),F=s.state;F.setBlending(bi),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let P=p!==ei&&this.type===ei,R=p===ei&&this.type!==ei;for(let C=0,G=M.length;C<G;C++){let Y=M[C],W=Y.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);let ie=W.getFrameExtents();if(i.multiply(ie),r.copy(W.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/ie.x),i.x=r.x*ie.x,W.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/ie.y),i.y=r.y*ie.y,W.mapSize.y=r.y)),W.map===null||P===!0||R===!0){let Se=this.type!==ei?{minFilter:jt,magFilter:jt}:{};W.map!==null&&W.map.dispose(),W.map=new Qt(i.x,i.y,Se),W.map.texture.name=Y.name+".shadowMap",W.camera.updateProjectionMatrix()}s.setRenderTarget(W.map),s.clear();let q=W.getViewportCount();for(let Se=0;Se<q;Se++){let we=W.getViewport(Se);o.set(r.x*we.x,r.y*we.y,r.x*we.z,r.y*we.w),F.viewport(o),W.updateMatrices(Y,Se),n=W.getFrustum(),_(T,A,W.camera,Y,this.type)}W.isPointLightShadow!==!0&&this.type===ei&&v(W,A),W.needsUpdate=!1}p=this.type,f.needsUpdate=!1,s.setRenderTarget(S,w,L)};function v(M,T){let A=e.update(x);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,m.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Qt(i.x,i.y)),d.uniforms.shadow_pass.value=M.map.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,s.setRenderTarget(M.mapPass),s.clear(),s.renderBufferDirect(T,null,A,d,x,null),m.uniforms.shadow_pass.value=M.mapPass.texture,m.uniforms.resolution.value=M.mapSize,m.uniforms.radius.value=M.radius,s.setRenderTarget(M.map),s.clear(),s.renderBufferDirect(T,null,A,m,x,null)}function y(M,T,A,S){let w=null,L=A.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(L!==void 0)w=L;else if(w=A.isPointLight===!0?c:a,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let F=w.uuid,P=T.uuid,R=l[F];R===void 0&&(R={},l[F]=R);let C=R[P];C===void 0&&(C=w.clone(),R[P]=C,T.addEventListener("dispose",b)),w=C}if(w.visible=T.visible,w.wireframe=T.wireframe,S===ei?w.side=T.shadowSide!==null?T.shadowSide:T.side:w.side=T.shadowSide!==null?T.shadowSide:h[T.side],w.alphaMap=T.alphaMap,w.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,w.map=T.map,w.clipShadows=T.clipShadows,w.clippingPlanes=T.clippingPlanes,w.clipIntersection=T.clipIntersection,w.displacementMap=T.displacementMap,w.displacementScale=T.displacementScale,w.displacementBias=T.displacementBias,w.wireframeLinewidth=T.wireframeLinewidth,w.linewidth=T.linewidth,A.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let F=s.properties.get(w);F.light=A}return w}function _(M,T,A,S,w){if(M.visible===!1)return;if(M.layers.test(T.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&w===ei)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,M.matrixWorld);let P=e.update(M),R=M.material;if(Array.isArray(R)){let C=P.groups;for(let G=0,Y=C.length;G<Y;G++){let W=C[G],ie=R[W.materialIndex];if(ie&&ie.visible){let q=y(M,ie,S,w);M.onBeforeShadow(s,M,T,A,P,q,W),s.renderBufferDirect(A,null,P,q,M,W),M.onAfterShadow(s,M,T,A,P,q,W)}}}else if(R.visible){let C=y(M,R,S,w);M.onBeforeShadow(s,M,T,A,P,C,null),s.renderBufferDirect(A,null,P,C,M,null),M.onAfterShadow(s,M,T,A,P,C,null)}}let F=M.children;for(let P=0,R=F.length;P<R;P++)_(F[P],T,A,S,w)}function b(M){M.target.removeEventListener("dispose",b);for(let A in l){let S=l[A],w=M.target.uuid;w in S&&(S[w].dispose(),delete S[w])}}}var Px={[Sa]:wa,[Ta]:Ra,[Ea]:Ca,[Ji]:Aa,[wa]:Sa,[Ra]:Ta,[Ca]:Ea,[Aa]:Ji};function Dx(s,e){function t(){let X=!1,Ne=new lt,Fe=null,Ce=new lt(0,0,0,0);return{setMask:function(Ie){Fe!==Ie&&!X&&(s.colorMask(Ie,Ie,Ie,Ie),Fe=Ie)},setLocked:function(Ie){X=Ie},setClear:function(Ie,Me,qe,fe,Ae){Ae===!0&&(Ie*=fe,Me*=fe,qe*=fe),Ne.set(Ie,Me,qe,fe),Ce.equals(Ne)===!1&&(s.clearColor(Ie,Me,qe,fe),Ce.copy(Ne))},reset:function(){X=!1,Fe=null,Ce.set(-1,0,0,0)}}}function n(){let X=!1,Ne=!1,Fe=null,Ce=null,Ie=null;return{setReversed:function(Me){if(Ne!==Me){let qe=e.get("EXT_clip_control");Me?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT),Ne=Me;let fe=Ie;Ie=null,this.setClear(fe)}},getReversed:function(){return Ne},setTest:function(Me){Me?te(s.DEPTH_TEST):ge(s.DEPTH_TEST)},setMask:function(Me){Fe!==Me&&!X&&(s.depthMask(Me),Fe=Me)},setFunc:function(Me){if(Ne&&(Me=Px[Me]),Ce!==Me){switch(Me){case Sa:s.depthFunc(s.NEVER);break;case wa:s.depthFunc(s.ALWAYS);break;case Ta:s.depthFunc(s.LESS);break;case Ji:s.depthFunc(s.LEQUAL);break;case Ea:s.depthFunc(s.EQUAL);break;case Aa:s.depthFunc(s.GEQUAL);break;case Ra:s.depthFunc(s.GREATER);break;case Ca:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ce=Me}},setLocked:function(Me){X=Me},setClear:function(Me){Ie!==Me&&(Ne&&(Me=1-Me),s.clearDepth(Me),Ie=Me)},reset:function(){X=!1,Fe=null,Ce=null,Ie=null,Ne=!1}}}function i(){let X=!1,Ne=null,Fe=null,Ce=null,Ie=null,Me=null,qe=null,fe=null,Ae=null;return{setTest:function(Oe){X||(Oe?te(s.STENCIL_TEST):ge(s.STENCIL_TEST))},setMask:function(Oe){Ne!==Oe&&!X&&(s.stencilMask(Oe),Ne=Oe)},setFunc:function(Oe,N,I){(Fe!==Oe||Ce!==N||Ie!==I)&&(s.stencilFunc(Oe,N,I),Fe=Oe,Ce=N,Ie=I)},setOp:function(Oe,N,I){(Me!==Oe||qe!==N||fe!==I)&&(s.stencilOp(Oe,N,I),Me=Oe,qe=N,fe=I)},setLocked:function(Oe){X=Oe},setClear:function(Oe){Ae!==Oe&&(s.clearStencil(Oe),Ae=Oe)},reset:function(){X=!1,Ne=null,Fe=null,Ce=null,Ie=null,Me=null,qe=null,fe=null,Ae=null}}}let r=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap,u={},h={},d=new WeakMap,m=[],g=null,x=!1,f=null,p=null,v=null,y=null,_=null,b=null,M=null,T=new Ge(0,0,0),A=0,S=!1,w=null,L=null,F=null,P=null,R=null,C=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,Y=0,W=s.getParameter(s.VERSION);W.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(W)[1]),G=Y>=1):W.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),G=Y>=2);let ie=null,q={},Se=s.getParameter(s.SCISSOR_BOX),we=s.getParameter(s.VIEWPORT),ve=new lt().fromArray(Se),Ve=new lt().fromArray(we);function We(X,Ne,Fe,Ce){let Ie=new Uint8Array(4),Me=s.createTexture();s.bindTexture(X,Me),s.texParameteri(X,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(X,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let qe=0;qe<Fe;qe++)X===s.TEXTURE_3D||X===s.TEXTURE_2D_ARRAY?s.texImage3D(Ne,0,s.RGBA,1,1,Ce,0,s.RGBA,s.UNSIGNED_BYTE,Ie):s.texImage2D(Ne+qe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ie);return Me}let H={};H[s.TEXTURE_2D]=We(s.TEXTURE_2D,s.TEXTURE_2D,1),H[s.TEXTURE_CUBE_MAP]=We(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),H[s.TEXTURE_2D_ARRAY]=We(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),H[s.TEXTURE_3D]=We(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),te(s.DEPTH_TEST),o.setFunc(Ji),oe(!1),ue(bl),te(s.CULL_FACE),ae(bi);function te(X){u[X]!==!0&&(s.enable(X),u[X]=!0)}function ge(X){u[X]!==!1&&(s.disable(X),u[X]=!1)}function xe(X,Ne){return h[X]!==Ne?(s.bindFramebuffer(X,Ne),h[X]=Ne,X===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=Ne),X===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=Ne),!0):!1}function Pe(X,Ne){let Fe=m,Ce=!1;if(X){Fe=d.get(Ne),Fe===void 0&&(Fe=[],d.set(Ne,Fe));let Ie=X.textures;if(Fe.length!==Ie.length||Fe[0]!==s.COLOR_ATTACHMENT0){for(let Me=0,qe=Ie.length;Me<qe;Me++)Fe[Me]=s.COLOR_ATTACHMENT0+Me;Fe.length=Ie.length,Ce=!0}}else Fe[0]!==s.BACK&&(Fe[0]=s.BACK,Ce=!0);Ce&&s.drawBuffers(Fe)}function Ze(X){return g!==X?(s.useProgram(X),g=X,!0):!1}let Je={[Li]:s.FUNC_ADD,[Lh]:s.FUNC_SUBTRACT,[Uh]:s.FUNC_REVERSE_SUBTRACT};Je[Nh]=s.MIN,Je[Fh]=s.MAX;let k={[Oh]:s.ZERO,[Bh]:s.ONE,[zh]:s.SRC_COLOR,[ta]:s.SRC_ALPHA,[Xh]:s.SRC_ALPHA_SATURATE,[Gh]:s.DST_COLOR,[Vh]:s.DST_ALPHA,[kh]:s.ONE_MINUS_SRC_COLOR,[na]:s.ONE_MINUS_SRC_ALPHA,[Wh]:s.ONE_MINUS_DST_COLOR,[Hh]:s.ONE_MINUS_DST_ALPHA,[qh]:s.CONSTANT_COLOR,[Yh]:s.ONE_MINUS_CONSTANT_COLOR,[Zh]:s.CONSTANT_ALPHA,[Kh]:s.ONE_MINUS_CONSTANT_ALPHA};function ae(X,Ne,Fe,Ce,Ie,Me,qe,fe,Ae,Oe){if(X===bi){x===!0&&(ge(s.BLEND),x=!1);return}if(x===!1&&(te(s.BLEND),x=!0),X!==Dh){if(X!==f||Oe!==S){if((p!==Li||_!==Li)&&(s.blendEquation(s.FUNC_ADD),p=Li,_=Li),Oe)switch(X){case Ki:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Sl:s.blendFunc(s.ONE,s.ONE);break;case wl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Tl:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case Ki:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Sl:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case wl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Tl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}v=null,y=null,b=null,M=null,T.set(0,0,0),A=0,f=X,S=Oe}return}Ie=Ie||Ne,Me=Me||Fe,qe=qe||Ce,(Ne!==p||Ie!==_)&&(s.blendEquationSeparate(Je[Ne],Je[Ie]),p=Ne,_=Ie),(Fe!==v||Ce!==y||Me!==b||qe!==M)&&(s.blendFuncSeparate(k[Fe],k[Ce],k[Me],k[qe]),v=Fe,y=Ce,b=Me,M=qe),(fe.equals(T)===!1||Ae!==A)&&(s.blendColor(fe.r,fe.g,fe.b,Ae),T.copy(fe),A=Ae),f=X,S=!1}function pe(X,Ne){X.side===bt?ge(s.CULL_FACE):te(s.CULL_FACE);let Fe=X.side===$t;Ne&&(Fe=!Fe),oe(Fe),X.blending===Ki&&X.transparent===!1?ae(bi):ae(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),r.setMask(X.colorWrite);let Ce=X.stencilWrite;a.setTest(Ce),Ce&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),Te(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?te(s.SAMPLE_ALPHA_TO_COVERAGE):ge(s.SAMPLE_ALPHA_TO_COVERAGE)}function oe(X){w!==X&&(X?s.frontFace(s.CW):s.frontFace(s.CCW),w=X)}function ue(X){X!==Ih?(te(s.CULL_FACE),X!==L&&(X===bl?s.cullFace(s.BACK):X===Ph?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ge(s.CULL_FACE),L=X}function Re(X){X!==F&&(G&&s.lineWidth(X),F=X)}function Te(X,Ne,Fe){X?(te(s.POLYGON_OFFSET_FILL),(P!==Ne||R!==Fe)&&(s.polygonOffset(Ne,Fe),P=Ne,R=Fe)):ge(s.POLYGON_OFFSET_FILL)}function de(X){X?te(s.SCISSOR_TEST):ge(s.SCISSOR_TEST)}function He(X){X===void 0&&(X=s.TEXTURE0+C-1),ie!==X&&(s.activeTexture(X),ie=X)}function je(X,Ne,Fe){Fe===void 0&&(ie===null?Fe=s.TEXTURE0+C-1:Fe=ie);let Ce=q[Fe];Ce===void 0&&(Ce={type:void 0,texture:void 0},q[Fe]=Ce),(Ce.type!==X||Ce.texture!==Ne)&&(ie!==Fe&&(s.activeTexture(Fe),ie=Fe),s.bindTexture(X,Ne||H[X]),Ce.type=X,Ce.texture=Ne)}function U(){let X=q[ie];X!==void 0&&X.type!==void 0&&(s.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function E(){try{s.compressedTexImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function j(){try{s.compressedTexImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function J(){try{s.texSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function B(){try{s.texSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function z(){try{s.compressedTexSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function V(){try{s.compressedTexSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Z(){try{s.texStorage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function re(){try{s.texStorage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ce(){try{s.texImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ne(){try{s.texImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function me(X){ve.equals(X)===!1&&(s.scissor(X.x,X.y,X.z,X.w),ve.copy(X))}function Ue(X){Ve.equals(X)===!1&&(s.viewport(X.x,X.y,X.z,X.w),Ve.copy(X))}function De(X,Ne){let Fe=l.get(Ne);Fe===void 0&&(Fe=new WeakMap,l.set(Ne,Fe));let Ce=Fe.get(X);Ce===void 0&&(Ce=s.getUniformBlockIndex(Ne,X.name),Fe.set(X,Ce))}function Be(X,Ne){let Ce=l.get(Ne).get(X);c.get(Ne)!==Ce&&(s.uniformBlockBinding(Ne,Ce,X.__bindingPointIndex),c.set(Ne,Ce))}function et(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},ie=null,q={},h={},d=new WeakMap,m=[],g=null,x=!1,f=null,p=null,v=null,y=null,_=null,b=null,M=null,T=new Ge(0,0,0),A=0,S=!1,w=null,L=null,F=null,P=null,R=null,ve.set(0,0,s.canvas.width,s.canvas.height),Ve.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:te,disable:ge,bindFramebuffer:xe,drawBuffers:Pe,useProgram:Ze,setBlending:ae,setMaterial:pe,setFlipSided:oe,setCullFace:ue,setLineWidth:Re,setPolygonOffset:Te,setScissorTest:de,activeTexture:He,bindTexture:je,unbindTexture:U,compressedTexImage2D:E,compressedTexImage3D:j,texImage2D:ce,texImage3D:ne,updateUBOMapping:De,uniformBlockBinding:Be,texStorage2D:Z,texStorage3D:re,texSubImage2D:J,texSubImage3D:B,compressedTexSubImage2D:z,compressedTexSubImage3D:V,scissor:me,viewport:Ue,reset:et}}function Lx(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Le,u=new WeakMap,h,d=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(U,E){return m?new OffscreenCanvas(U,E):Os("canvas")}function x(U,E,j){let J=1,B=je(U);if((B.width>j||B.height>j)&&(J=j/Math.max(B.width,B.height)),J<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let z=Math.floor(J*B.width),V=Math.floor(J*B.height);h===void 0&&(h=g(z,V));let Z=E?g(z,V):h;return Z.width=z,Z.height=V,Z.getContext("2d").drawImage(U,0,0,z,V),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+B.width+"x"+B.height+") to ("+z+"x"+V+")."),Z}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+B.width+"x"+B.height+")."),U;return U}function f(U){return U.generateMipmaps}function p(U){s.generateMipmap(U)}function v(U){return U.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?s.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(U,E,j,J,B=!1){if(U!==null){if(s[U]!==void 0)return s[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let z=E;if(E===s.RED&&(j===s.FLOAT&&(z=s.R32F),j===s.HALF_FLOAT&&(z=s.R16F),j===s.UNSIGNED_BYTE&&(z=s.R8)),E===s.RED_INTEGER&&(j===s.UNSIGNED_BYTE&&(z=s.R8UI),j===s.UNSIGNED_SHORT&&(z=s.R16UI),j===s.UNSIGNED_INT&&(z=s.R32UI),j===s.BYTE&&(z=s.R8I),j===s.SHORT&&(z=s.R16I),j===s.INT&&(z=s.R32I)),E===s.RG&&(j===s.FLOAT&&(z=s.RG32F),j===s.HALF_FLOAT&&(z=s.RG16F),j===s.UNSIGNED_BYTE&&(z=s.RG8)),E===s.RG_INTEGER&&(j===s.UNSIGNED_BYTE&&(z=s.RG8UI),j===s.UNSIGNED_SHORT&&(z=s.RG16UI),j===s.UNSIGNED_INT&&(z=s.RG32UI),j===s.BYTE&&(z=s.RG8I),j===s.SHORT&&(z=s.RG16I),j===s.INT&&(z=s.RG32I)),E===s.RGB_INTEGER&&(j===s.UNSIGNED_BYTE&&(z=s.RGB8UI),j===s.UNSIGNED_SHORT&&(z=s.RGB16UI),j===s.UNSIGNED_INT&&(z=s.RGB32UI),j===s.BYTE&&(z=s.RGB8I),j===s.SHORT&&(z=s.RGB16I),j===s.INT&&(z=s.RGB32I)),E===s.RGBA_INTEGER&&(j===s.UNSIGNED_BYTE&&(z=s.RGBA8UI),j===s.UNSIGNED_SHORT&&(z=s.RGBA16UI),j===s.UNSIGNED_INT&&(z=s.RGBA32UI),j===s.BYTE&&(z=s.RGBA8I),j===s.SHORT&&(z=s.RGBA16I),j===s.INT&&(z=s.RGBA32I)),E===s.RGB&&(j===s.UNSIGNED_INT_5_9_9_9_REV&&(z=s.RGB9_E5),j===s.UNSIGNED_INT_10F_11F_11F_REV&&(z=s.R11F_G11F_B10F)),E===s.RGBA){let V=B?Dr:gt.getTransfer(J);j===s.FLOAT&&(z=s.RGBA32F),j===s.HALF_FLOAT&&(z=s.RGBA16F),j===s.UNSIGNED_BYTE&&(z=V===Mt?s.SRGB8_ALPHA8:s.RGBA8),j===s.UNSIGNED_SHORT_4_4_4_4&&(z=s.RGBA4),j===s.UNSIGNED_SHORT_5_5_5_1&&(z=s.RGB5_A1)}return(z===s.R16F||z===s.R32F||z===s.RG16F||z===s.RG32F||z===s.RGBA16F||z===s.RGBA32F)&&e.get("EXT_color_buffer_float"),z}function _(U,E){let j;return U?E===null||E===ti||E===sr?j=s.DEPTH24_STENCIL8:E===Un?j=s.DEPTH32F_STENCIL8:E===ir&&(j=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ti||E===sr?j=s.DEPTH_COMPONENT24:E===Un?j=s.DEPTH_COMPONENT32F:E===ir&&(j=s.DEPTH_COMPONENT16),j}function b(U,E){return f(U)===!0||U.isFramebufferTexture&&U.minFilter!==jt&&U.minFilter!==Ht?Math.log2(Math.max(E.width,E.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?E.mipmaps.length:1}function M(U){let E=U.target;E.removeEventListener("dispose",M),A(E),E.isVideoTexture&&u.delete(E)}function T(U){let E=U.target;E.removeEventListener("dispose",T),w(E)}function A(U){let E=n.get(U);if(E.__webglInit===void 0)return;let j=U.source,J=d.get(j);if(J){let B=J[E.__cacheKey];B.usedTimes--,B.usedTimes===0&&S(U),Object.keys(J).length===0&&d.delete(j)}n.remove(U)}function S(U){let E=n.get(U);s.deleteTexture(E.__webglTexture);let j=U.source,J=d.get(j);delete J[E.__cacheKey],o.memory.textures--}function w(U){let E=n.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),n.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(E.__webglFramebuffer[J]))for(let B=0;B<E.__webglFramebuffer[J].length;B++)s.deleteFramebuffer(E.__webglFramebuffer[J][B]);else s.deleteFramebuffer(E.__webglFramebuffer[J]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[J])}else{if(Array.isArray(E.__webglFramebuffer))for(let J=0;J<E.__webglFramebuffer.length;J++)s.deleteFramebuffer(E.__webglFramebuffer[J]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let J=0;J<E.__webglColorRenderbuffer.length;J++)E.__webglColorRenderbuffer[J]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[J]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let j=U.textures;for(let J=0,B=j.length;J<B;J++){let z=n.get(j[J]);z.__webglTexture&&(s.deleteTexture(z.__webglTexture),o.memory.textures--),n.remove(j[J])}n.remove(U)}let L=0;function F(){L=0}function P(){let U=L;return U>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+i.maxTextures),L+=1,U}function R(U){let E=[];return E.push(U.wrapS),E.push(U.wrapT),E.push(U.wrapR||0),E.push(U.magFilter),E.push(U.minFilter),E.push(U.anisotropy),E.push(U.internalFormat),E.push(U.format),E.push(U.type),E.push(U.generateMipmaps),E.push(U.premultiplyAlpha),E.push(U.flipY),E.push(U.unpackAlignment),E.push(U.colorSpace),E.join()}function C(U,E){let j=n.get(U);if(U.isVideoTexture&&de(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&j.__version!==U.version){let J=U.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{H(j,U,E);return}}else U.isExternalTexture&&(j.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,j.__webglTexture,s.TEXTURE0+E)}function G(U,E){let j=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&j.__version!==U.version){H(j,U,E);return}t.bindTexture(s.TEXTURE_2D_ARRAY,j.__webglTexture,s.TEXTURE0+E)}function Y(U,E){let j=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&j.__version!==U.version){H(j,U,E);return}t.bindTexture(s.TEXTURE_3D,j.__webglTexture,s.TEXTURE0+E)}function W(U,E){let j=n.get(U);if(U.version>0&&j.__version!==U.version){te(j,U,E);return}t.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture,s.TEXTURE0+E)}let ie={[un]:s.REPEAT,[qn]:s.CLAMP_TO_EDGE,[Ui]:s.MIRRORED_REPEAT},q={[jt]:s.NEAREST,[La]:s.NEAREST_MIPMAP_NEAREST,[hs]:s.NEAREST_MIPMAP_LINEAR,[Ht]:s.LINEAR,[nr]:s.LINEAR_MIPMAP_NEAREST,[fn]:s.LINEAR_MIPMAP_LINEAR},Se={[hf]:s.NEVER,[xf]:s.ALWAYS,[ff]:s.LESS,[Nl]:s.LEQUAL,[df]:s.EQUAL,[gf]:s.GEQUAL,[pf]:s.GREATER,[mf]:s.NOTEQUAL};function we(U,E){if(E.type===Un&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Ht||E.magFilter===nr||E.magFilter===hs||E.magFilter===fn||E.minFilter===Ht||E.minFilter===nr||E.minFilter===hs||E.minFilter===fn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(U,s.TEXTURE_WRAP_S,ie[E.wrapS]),s.texParameteri(U,s.TEXTURE_WRAP_T,ie[E.wrapT]),(U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY)&&s.texParameteri(U,s.TEXTURE_WRAP_R,ie[E.wrapR]),s.texParameteri(U,s.TEXTURE_MAG_FILTER,q[E.magFilter]),s.texParameteri(U,s.TEXTURE_MIN_FILTER,q[E.minFilter]),E.compareFunction&&(s.texParameteri(U,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(U,s.TEXTURE_COMPARE_FUNC,Se[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===jt||E.minFilter!==hs&&E.minFilter!==fn||E.type===Un&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");s.texParameterf(U,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function ve(U,E){let j=!1;U.__webglInit===void 0&&(U.__webglInit=!0,E.addEventListener("dispose",M));let J=E.source,B=d.get(J);B===void 0&&(B={},d.set(J,B));let z=R(E);if(z!==U.__cacheKey){B[z]===void 0&&(B[z]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,j=!0),B[z].usedTimes++;let V=B[U.__cacheKey];V!==void 0&&(B[U.__cacheKey].usedTimes--,V.usedTimes===0&&S(E)),U.__cacheKey=z,U.__webglTexture=B[z].texture}return j}function Ve(U,E,j){return Math.floor(Math.floor(U/j)/E)}function We(U,E,j,J){let z=U.updateRanges;if(z.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,E.width,E.height,j,J,E.data);else{z.sort((ne,me)=>ne.start-me.start);let V=0;for(let ne=1;ne<z.length;ne++){let me=z[V],Ue=z[ne],De=me.start+me.count,Be=Ve(Ue.start,E.width,4),et=Ve(me.start,E.width,4);Ue.start<=De+1&&Be===et&&Ve(Ue.start+Ue.count-1,E.width,4)===Be?me.count=Math.max(me.count,Ue.start+Ue.count-me.start):(++V,z[V]=Ue)}z.length=V+1;let Z=s.getParameter(s.UNPACK_ROW_LENGTH),re=s.getParameter(s.UNPACK_SKIP_PIXELS),ce=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,E.width);for(let ne=0,me=z.length;ne<me;ne++){let Ue=z[ne],De=Math.floor(Ue.start/4),Be=Math.ceil(Ue.count/4),et=De%E.width,X=Math.floor(De/E.width),Ne=Be,Fe=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,et),s.pixelStorei(s.UNPACK_SKIP_ROWS,X),t.texSubImage2D(s.TEXTURE_2D,0,et,X,Ne,Fe,j,J,E.data)}U.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,Z),s.pixelStorei(s.UNPACK_SKIP_PIXELS,re),s.pixelStorei(s.UNPACK_SKIP_ROWS,ce)}}function H(U,E,j){let J=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(J=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(J=s.TEXTURE_3D);let B=ve(U,E),z=E.source;t.bindTexture(J,U.__webglTexture,s.TEXTURE0+j);let V=n.get(z);if(z.version!==V.__version||B===!0){t.activeTexture(s.TEXTURE0+j);let Z=gt.getPrimaries(gt.workingColorSpace),re=E.colorSpace===Tn?null:gt.getPrimaries(E.colorSpace),ce=E.colorSpace===Tn||Z===re?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);let ne=x(E.image,!1,i.maxTextureSize);ne=He(E,ne);let me=r.convert(E.format,E.colorSpace),Ue=r.convert(E.type),De=y(E.internalFormat,me,Ue,E.colorSpace,E.isVideoTexture);we(J,E);let Be,et=E.mipmaps,X=E.isVideoTexture!==!0,Ne=V.__version===void 0||B===!0,Fe=z.dataReady,Ce=b(E,ne);if(E.isDepthTexture)De=_(E.format===rr,E.type),Ne&&(X?t.texStorage2D(s.TEXTURE_2D,1,De,ne.width,ne.height):t.texImage2D(s.TEXTURE_2D,0,De,ne.width,ne.height,0,me,Ue,null));else if(E.isDataTexture)if(et.length>0){X&&Ne&&t.texStorage2D(s.TEXTURE_2D,Ce,De,et[0].width,et[0].height);for(let Ie=0,Me=et.length;Ie<Me;Ie++)Be=et[Ie],X?Fe&&t.texSubImage2D(s.TEXTURE_2D,Ie,0,0,Be.width,Be.height,me,Ue,Be.data):t.texImage2D(s.TEXTURE_2D,Ie,De,Be.width,Be.height,0,me,Ue,Be.data);E.generateMipmaps=!1}else X?(Ne&&t.texStorage2D(s.TEXTURE_2D,Ce,De,ne.width,ne.height),Fe&&We(E,ne,me,Ue)):t.texImage2D(s.TEXTURE_2D,0,De,ne.width,ne.height,0,me,Ue,ne.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){X&&Ne&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ce,De,et[0].width,et[0].height,ne.depth);for(let Ie=0,Me=et.length;Ie<Me;Ie++)if(Be=et[Ie],E.format!==en)if(me!==null)if(X){if(Fe)if(E.layerUpdates.size>0){let qe=Gl(Be.width,Be.height,E.format,E.type);for(let fe of E.layerUpdates){let Ae=Be.data.subarray(fe*qe/Be.data.BYTES_PER_ELEMENT,(fe+1)*qe/Be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Ie,0,0,fe,Be.width,Be.height,1,me,Ae)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Ie,0,0,0,Be.width,Be.height,ne.depth,me,Be.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Ie,De,Be.width,Be.height,ne.depth,0,Be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else X?Fe&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,Ie,0,0,0,Be.width,Be.height,ne.depth,me,Ue,Be.data):t.texImage3D(s.TEXTURE_2D_ARRAY,Ie,De,Be.width,Be.height,ne.depth,0,me,Ue,Be.data)}else{X&&Ne&&t.texStorage2D(s.TEXTURE_2D,Ce,De,et[0].width,et[0].height);for(let Ie=0,Me=et.length;Ie<Me;Ie++)Be=et[Ie],E.format!==en?me!==null?X?Fe&&t.compressedTexSubImage2D(s.TEXTURE_2D,Ie,0,0,Be.width,Be.height,me,Be.data):t.compressedTexImage2D(s.TEXTURE_2D,Ie,De,Be.width,Be.height,0,Be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):X?Fe&&t.texSubImage2D(s.TEXTURE_2D,Ie,0,0,Be.width,Be.height,me,Ue,Be.data):t.texImage2D(s.TEXTURE_2D,Ie,De,Be.width,Be.height,0,me,Ue,Be.data)}else if(E.isDataArrayTexture)if(X){if(Ne&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ce,De,ne.width,ne.height,ne.depth),Fe)if(E.layerUpdates.size>0){let Ie=Gl(ne.width,ne.height,E.format,E.type);for(let Me of E.layerUpdates){let qe=ne.data.subarray(Me*Ie/ne.data.BYTES_PER_ELEMENT,(Me+1)*Ie/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Me,ne.width,ne.height,1,me,Ue,qe)}E.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,me,Ue,ne.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,De,ne.width,ne.height,ne.depth,0,me,Ue,ne.data);else if(E.isData3DTexture)X?(Ne&&t.texStorage3D(s.TEXTURE_3D,Ce,De,ne.width,ne.height,ne.depth),Fe&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,me,Ue,ne.data)):t.texImage3D(s.TEXTURE_3D,0,De,ne.width,ne.height,ne.depth,0,me,Ue,ne.data);else if(E.isFramebufferTexture){if(Ne)if(X)t.texStorage2D(s.TEXTURE_2D,Ce,De,ne.width,ne.height);else{let Ie=ne.width,Me=ne.height;for(let qe=0;qe<Ce;qe++)t.texImage2D(s.TEXTURE_2D,qe,De,Ie,Me,0,me,Ue,null),Ie>>=1,Me>>=1}}else if(et.length>0){if(X&&Ne){let Ie=je(et[0]);t.texStorage2D(s.TEXTURE_2D,Ce,De,Ie.width,Ie.height)}for(let Ie=0,Me=et.length;Ie<Me;Ie++)Be=et[Ie],X?Fe&&t.texSubImage2D(s.TEXTURE_2D,Ie,0,0,me,Ue,Be):t.texImage2D(s.TEXTURE_2D,Ie,De,me,Ue,Be);E.generateMipmaps=!1}else if(X){if(Ne){let Ie=je(ne);t.texStorage2D(s.TEXTURE_2D,Ce,De,Ie.width,Ie.height)}Fe&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,me,Ue,ne)}else t.texImage2D(s.TEXTURE_2D,0,De,me,Ue,ne);f(E)&&p(J),V.__version=z.version,E.onUpdate&&E.onUpdate(E)}U.__version=E.version}function te(U,E,j){if(E.image.length!==6)return;let J=ve(U,E),B=E.source;t.bindTexture(s.TEXTURE_CUBE_MAP,U.__webglTexture,s.TEXTURE0+j);let z=n.get(B);if(B.version!==z.__version||J===!0){t.activeTexture(s.TEXTURE0+j);let V=gt.getPrimaries(gt.workingColorSpace),Z=E.colorSpace===Tn?null:gt.getPrimaries(E.colorSpace),re=E.colorSpace===Tn||V===Z?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let ce=E.isCompressedTexture||E.image[0].isCompressedTexture,ne=E.image[0]&&E.image[0].isDataTexture,me=[];for(let Me=0;Me<6;Me++)!ce&&!ne?me[Me]=x(E.image[Me],!0,i.maxCubemapSize):me[Me]=ne?E.image[Me].image:E.image[Me],me[Me]=He(E,me[Me]);let Ue=me[0],De=r.convert(E.format,E.colorSpace),Be=r.convert(E.type),et=y(E.internalFormat,De,Be,E.colorSpace),X=E.isVideoTexture!==!0,Ne=z.__version===void 0||J===!0,Fe=B.dataReady,Ce=b(E,Ue);we(s.TEXTURE_CUBE_MAP,E);let Ie;if(ce){X&&Ne&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Ce,et,Ue.width,Ue.height);for(let Me=0;Me<6;Me++){Ie=me[Me].mipmaps;for(let qe=0;qe<Ie.length;qe++){let fe=Ie[qe];E.format!==en?De!==null?X?Fe&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,qe,0,0,fe.width,fe.height,De,fe.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,qe,et,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):X?Fe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,qe,0,0,fe.width,fe.height,De,Be,fe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,qe,et,fe.width,fe.height,0,De,Be,fe.data)}}}else{if(Ie=E.mipmaps,X&&Ne){Ie.length>0&&Ce++;let Me=je(me[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Ce,et,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(ne){X?Fe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,me[Me].width,me[Me].height,De,Be,me[Me].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,et,me[Me].width,me[Me].height,0,De,Be,me[Me].data);for(let qe=0;qe<Ie.length;qe++){let Ae=Ie[qe].image[Me].image;X?Fe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,qe+1,0,0,Ae.width,Ae.height,De,Be,Ae.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,qe+1,et,Ae.width,Ae.height,0,De,Be,Ae.data)}}else{X?Fe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,De,Be,me[Me]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,et,De,Be,me[Me]);for(let qe=0;qe<Ie.length;qe++){let fe=Ie[qe];X?Fe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,qe+1,0,0,De,Be,fe.image[Me]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,qe+1,et,De,Be,fe.image[Me])}}}f(E)&&p(s.TEXTURE_CUBE_MAP),z.__version=B.version,E.onUpdate&&E.onUpdate(E)}U.__version=E.version}function ge(U,E,j,J,B,z){let V=r.convert(j.format,j.colorSpace),Z=r.convert(j.type),re=y(j.internalFormat,V,Z,j.colorSpace),ce=n.get(E),ne=n.get(j);if(ne.__renderTarget=E,!ce.__hasExternalTextures){let me=Math.max(1,E.width>>z),Ue=Math.max(1,E.height>>z);B===s.TEXTURE_3D||B===s.TEXTURE_2D_ARRAY?t.texImage3D(B,z,re,me,Ue,E.depth,0,V,Z,null):t.texImage2D(B,z,re,me,Ue,0,V,Z,null)}t.bindFramebuffer(s.FRAMEBUFFER,U),Te(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,J,B,ne.__webglTexture,0,Re(E)):(B===s.TEXTURE_2D||B>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&B<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,J,B,ne.__webglTexture,z),t.bindFramebuffer(s.FRAMEBUFFER,null)}function xe(U,E,j){if(s.bindRenderbuffer(s.RENDERBUFFER,U),E.depthBuffer){let J=E.depthTexture,B=J&&J.isDepthTexture?J.type:null,z=_(E.stencilBuffer,B),V=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Z=Re(E);Te(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Z,z,E.width,E.height):j?s.renderbufferStorageMultisample(s.RENDERBUFFER,Z,z,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,z,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,V,s.RENDERBUFFER,U)}else{let J=E.textures;for(let B=0;B<J.length;B++){let z=J[B],V=r.convert(z.format,z.colorSpace),Z=r.convert(z.type),re=y(z.internalFormat,V,Z,z.colorSpace),ce=Re(E);j&&Te(E)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ce,re,E.width,E.height):Te(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ce,re,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,re,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Pe(U,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,U),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(E.depthTexture);J.__renderTarget=E,(!J.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),C(E.depthTexture,0);let B=J.__webglTexture,z=Re(E);if(E.depthTexture.format===Fs)Te(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,B,0,z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,B,0);else if(E.depthTexture.format===rr)Te(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,B,0,z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,B,0);else throw new Error("Unknown depthTexture format")}function Ze(U){let E=n.get(U),j=U.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==U.depthTexture){let J=U.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),J){let B=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,J.removeEventListener("dispose",B)};J.addEventListener("dispose",B),E.__depthDisposeCallback=B}E.__boundDepthTexture=J}if(U.depthTexture&&!E.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");let J=U.texture.mipmaps;J&&J.length>0?Pe(E.__webglFramebuffer[0],U):Pe(E.__webglFramebuffer,U)}else if(j){E.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[J]),E.__webglDepthbuffer[J]===void 0)E.__webglDepthbuffer[J]=s.createRenderbuffer(),xe(E.__webglDepthbuffer[J],U,!1);else{let B=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,z=E.__webglDepthbuffer[J];s.bindRenderbuffer(s.RENDERBUFFER,z),s.framebufferRenderbuffer(s.FRAMEBUFFER,B,s.RENDERBUFFER,z)}}else{let J=U.texture.mipmaps;if(J&&J.length>0?t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),xe(E.__webglDepthbuffer,U,!1);else{let B=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,z=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,z),s.framebufferRenderbuffer(s.FRAMEBUFFER,B,s.RENDERBUFFER,z)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Je(U,E,j){let J=n.get(U);E!==void 0&&ge(J.__webglFramebuffer,U,U.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),j!==void 0&&Ze(U)}function k(U){let E=U.texture,j=n.get(U),J=n.get(E);U.addEventListener("dispose",T);let B=U.textures,z=U.isWebGLCubeRenderTarget===!0,V=B.length>1;if(V||(J.__webglTexture===void 0&&(J.__webglTexture=s.createTexture()),J.__version=E.version,o.memory.textures++),z){j.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(E.mipmaps&&E.mipmaps.length>0){j.__webglFramebuffer[Z]=[];for(let re=0;re<E.mipmaps.length;re++)j.__webglFramebuffer[Z][re]=s.createFramebuffer()}else j.__webglFramebuffer[Z]=s.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){j.__webglFramebuffer=[];for(let Z=0;Z<E.mipmaps.length;Z++)j.__webglFramebuffer[Z]=s.createFramebuffer()}else j.__webglFramebuffer=s.createFramebuffer();if(V)for(let Z=0,re=B.length;Z<re;Z++){let ce=n.get(B[Z]);ce.__webglTexture===void 0&&(ce.__webglTexture=s.createTexture(),o.memory.textures++)}if(U.samples>0&&Te(U)===!1){j.__webglMultisampledFramebuffer=s.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let Z=0;Z<B.length;Z++){let re=B[Z];j.__webglColorRenderbuffer[Z]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,j.__webglColorRenderbuffer[Z]);let ce=r.convert(re.format,re.colorSpace),ne=r.convert(re.type),me=y(re.internalFormat,ce,ne,re.colorSpace,U.isXRRenderTarget===!0),Ue=Re(U);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ue,me,U.width,U.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Z,s.RENDERBUFFER,j.__webglColorRenderbuffer[Z])}s.bindRenderbuffer(s.RENDERBUFFER,null),U.depthBuffer&&(j.__webglDepthRenderbuffer=s.createRenderbuffer(),xe(j.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(z){t.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture),we(s.TEXTURE_CUBE_MAP,E);for(let Z=0;Z<6;Z++)if(E.mipmaps&&E.mipmaps.length>0)for(let re=0;re<E.mipmaps.length;re++)ge(j.__webglFramebuffer[Z][re],U,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,re);else ge(j.__webglFramebuffer[Z],U,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);f(E)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(V){for(let Z=0,re=B.length;Z<re;Z++){let ce=B[Z],ne=n.get(ce),me=s.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(me=U.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(me,ne.__webglTexture),we(me,ce),ge(j.__webglFramebuffer,U,ce,s.COLOR_ATTACHMENT0+Z,me,0),f(ce)&&p(me)}t.unbindTexture()}else{let Z=s.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Z=U.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Z,J.__webglTexture),we(Z,E),E.mipmaps&&E.mipmaps.length>0)for(let re=0;re<E.mipmaps.length;re++)ge(j.__webglFramebuffer[re],U,E,s.COLOR_ATTACHMENT0,Z,re);else ge(j.__webglFramebuffer,U,E,s.COLOR_ATTACHMENT0,Z,0);f(E)&&p(Z),t.unbindTexture()}U.depthBuffer&&Ze(U)}function ae(U){let E=U.textures;for(let j=0,J=E.length;j<J;j++){let B=E[j];if(f(B)){let z=v(U),V=n.get(B).__webglTexture;t.bindTexture(z,V),p(z),t.unbindTexture()}}}let pe=[],oe=[];function ue(U){if(U.samples>0){if(Te(U)===!1){let E=U.textures,j=U.width,J=U.height,B=s.COLOR_BUFFER_BIT,z=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,V=n.get(U),Z=E.length>1;if(Z)for(let ce=0;ce<E.length;ce++)t.bindFramebuffer(s.FRAMEBUFFER,V.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ce,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,V.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ce,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,V.__webglMultisampledFramebuffer);let re=U.texture.mipmaps;re&&re.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,V.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,V.__webglFramebuffer);for(let ce=0;ce<E.length;ce++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(B|=s.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(B|=s.STENCIL_BUFFER_BIT)),Z){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,V.__webglColorRenderbuffer[ce]);let ne=n.get(E[ce]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ne,0)}s.blitFramebuffer(0,0,j,J,0,0,j,J,B,s.NEAREST),c===!0&&(pe.length=0,oe.length=0,pe.push(s.COLOR_ATTACHMENT0+ce),U.depthBuffer&&U.resolveDepthBuffer===!1&&(pe.push(z),oe.push(z),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,oe)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,pe))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Z)for(let ce=0;ce<E.length;ce++){t.bindFramebuffer(s.FRAMEBUFFER,V.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ce,s.RENDERBUFFER,V.__webglColorRenderbuffer[ce]);let ne=n.get(E[ce]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,V.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ce,s.TEXTURE_2D,ne,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,V.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&c){let E=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function Re(U){return Math.min(i.maxSamples,U.samples)}function Te(U){let E=n.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function de(U){let E=o.render.frame;u.get(U)!==E&&(u.set(U,E),U.update())}function He(U,E){let j=U.colorSpace,J=U.format,B=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||j!==qt&&j!==Tn&&(gt.getTransfer(j)===Mt?(J!==en||B!==Xn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),E}function je(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(l.width=U.naturalWidth||U.width,l.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(l.width=U.displayWidth,l.height=U.displayHeight):(l.width=U.width,l.height=U.height),l}this.allocateTextureUnit=P,this.resetTextureUnits=F,this.setTexture2D=C,this.setTexture2DArray=G,this.setTexture3D=Y,this.setTextureCube=W,this.rebindTextures=Je,this.setupRenderTarget=k,this.updateRenderTargetMipmap=ae,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=Ze,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=Te}function Ux(s,e){function t(n,i=Tn){let r,o=gt.getTransfer(i);if(n===Xn)return s.UNSIGNED_BYTE;if(n===Na)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Fa)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Cl)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Il)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Al)return s.BYTE;if(n===Rl)return s.SHORT;if(n===ir)return s.UNSIGNED_SHORT;if(n===Ua)return s.INT;if(n===ti)return s.UNSIGNED_INT;if(n===Un)return s.FLOAT;if(n===wn)return s.HALF_FLOAT;if(n===Pl)return s.ALPHA;if(n===Dl)return s.RGB;if(n===en)return s.RGBA;if(n===Fs)return s.DEPTH_COMPONENT;if(n===rr)return s.DEPTH_STENCIL;if(n===Oi)return s.RED;if(n===Oa)return s.RED_INTEGER;if(n===Ll)return s.RG;if(n===Ba)return s.RG_INTEGER;if(n===za)return s.RGBA_INTEGER;if(n===fo||n===po||n===mo||n===go)if(o===Mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===fo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===fo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===po)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===mo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===go)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ka||n===Va||n===Ha||n===Ga)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ka)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Va)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ha)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ga)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wa||n===Xa||n===qa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Wa||n===Xa)return o===Mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===qa)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ya||n===Za||n===Ka||n===Ja||n===$a||n===ja||n===Qa||n===ec||n===tc||n===nc||n===ic||n===sc||n===rc||n===oc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ya)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Za)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ka)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ja)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$a)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ja)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Qa)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ec)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===tc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===nc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ic)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===sc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===rc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===oc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ac||n===cc||n===lc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ac)return o===Mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===cc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===lc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===uc||n===hc||n===fc||n===dc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===uc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===hc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===dc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===sr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var Nx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Fx=`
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

}`,nu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Xr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Pt({vertexShader:Nx,fragmentShader:Fx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ft(new zt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},iu=class extends fi{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,d=null,m=null,g=null,x=typeof XRWebGLBinding<"u",f=new nu,p={},v=t.getContextAttributes(),y=null,_=null,b=[],M=[],T=new Le,A=null,S=new Bt;S.viewport=new lt;let w=new Bt;w.viewport=new lt;let L=[S,w],F=new Ma,P=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let te=b[H];return te===void 0&&(te=new Gs,b[H]=te),te.getTargetRaySpace()},this.getControllerGrip=function(H){let te=b[H];return te===void 0&&(te=new Gs,b[H]=te),te.getGripSpace()},this.getHand=function(H){let te=b[H];return te===void 0&&(te=new Gs,b[H]=te),te.getHandSpace()};function C(H){let te=M.indexOf(H.inputSource);if(te===-1)return;let ge=b[te];ge!==void 0&&(ge.update(H.inputSource,H.frame,l||o),ge.dispatchEvent({type:H.type,data:H.inputSource}))}function G(){i.removeEventListener("select",C),i.removeEventListener("selectstart",C),i.removeEventListener("selectend",C),i.removeEventListener("squeeze",C),i.removeEventListener("squeezestart",C),i.removeEventListener("squeezeend",C),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",Y);for(let H=0;H<b.length;H++){let te=M[H];te!==null&&(M[H]=null,b[H].disconnect(te))}P=null,R=null,f.reset();for(let H in p)delete p[H];e.setRenderTarget(y),m=null,d=null,h=null,i=null,_=null,We.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(H){l=H},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(i,t)),h},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(H){if(i=H,i!==null){if(y=e.getRenderTarget(),i.addEventListener("select",C),i.addEventListener("selectstart",C),i.addEventListener("selectend",C),i.addEventListener("squeeze",C),i.addEventListener("squeezestart",C),i.addEventListener("squeezeend",C),i.addEventListener("end",G),i.addEventListener("inputsourceschange",Y),v.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(T),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,xe=null,Pe=null;v.depth&&(Pe=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=v.stencil?rr:Fs,xe=v.stencil?sr:ti);let Ze={colorFormat:t.RGBA8,depthFormat:Pe,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Ze),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new Qt(d.textureWidth,d.textureHeight,{format:en,type:Xn,depthTexture:new is(d.textureWidth,d.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ge={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(i,t,ge),i.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),_=new Qt(m.framebufferWidth,m.framebufferHeight,{format:en,type:Xn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),We.setContext(i),We.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function Y(H){for(let te=0;te<H.removed.length;te++){let ge=H.removed[te],xe=M.indexOf(ge);xe>=0&&(M[xe]=null,b[xe].disconnect(ge))}for(let te=0;te<H.added.length;te++){let ge=H.added[te],xe=M.indexOf(ge);if(xe===-1){for(let Ze=0;Ze<b.length;Ze++)if(Ze>=M.length){M.push(ge),xe=Ze;break}else if(M[Ze]===null){M[Ze]=ge,xe=Ze;break}if(xe===-1)break}let Pe=b[xe];Pe&&Pe.connect(ge)}}let W=new O,ie=new O;function q(H,te,ge){W.setFromMatrixPosition(te.matrixWorld),ie.setFromMatrixPosition(ge.matrixWorld);let xe=W.distanceTo(ie),Pe=te.projectionMatrix.elements,Ze=ge.projectionMatrix.elements,Je=Pe[14]/(Pe[10]-1),k=Pe[14]/(Pe[10]+1),ae=(Pe[9]+1)/Pe[5],pe=(Pe[9]-1)/Pe[5],oe=(Pe[8]-1)/Pe[0],ue=(Ze[8]+1)/Ze[0],Re=Je*oe,Te=Je*ue,de=xe/(-oe+ue),He=de*-oe;if(te.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(He),H.translateZ(de),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),Pe[10]===-1)H.projectionMatrix.copy(te.projectionMatrix),H.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{let je=Je+de,U=k+de,E=Re-He,j=Te+(xe-He),J=ae*k/U*je,B=pe*k/U*je;H.projectionMatrix.makePerspective(E,j,J,B,je,U),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function Se(H,te){te===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(te.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(i===null)return;let te=H.near,ge=H.far;f.texture!==null&&(f.depthNear>0&&(te=f.depthNear),f.depthFar>0&&(ge=f.depthFar)),F.near=w.near=S.near=te,F.far=w.far=S.far=ge,(P!==F.near||R!==F.far)&&(i.updateRenderState({depthNear:F.near,depthFar:F.far}),P=F.near,R=F.far),F.layers.mask=H.layers.mask|6,S.layers.mask=F.layers.mask&3,w.layers.mask=F.layers.mask&5;let xe=H.parent,Pe=F.cameras;Se(F,xe);for(let Ze=0;Ze<Pe.length;Ze++)Se(Pe[Ze],xe);Pe.length===2?q(F,S,w):F.projectionMatrix.copy(S.projectionMatrix),we(H,F,xe)};function we(H,te,ge){ge===null?H.matrix.copy(te.matrixWorld):(H.matrix.copy(ge.matrixWorld),H.matrix.invert(),H.matrix.multiply(te.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(te.projectionMatrix),H.projectionMatrixInverse.copy(te.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Qi*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&m===null))return c},this.setFoveation=function(H){c=H,d!==null&&(d.fixedFoveation=H),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=H)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(F)},this.getCameraTexture=function(H){return p[H]};let ve=null;function Ve(H,te){if(u=te.getViewerPose(l||o),g=te,u!==null){let ge=u.views;m!==null&&(e.setRenderTargetFramebuffer(_,m.framebuffer),e.setRenderTarget(_));let xe=!1;ge.length!==F.cameras.length&&(F.cameras.length=0,xe=!0);for(let k=0;k<ge.length;k++){let ae=ge[k],pe=null;if(m!==null)pe=m.getViewport(ae);else{let ue=h.getViewSubImage(d,ae);pe=ue.viewport,k===0&&(e.setRenderTargetTextures(_,ue.colorTexture,ue.depthStencilTexture),e.setRenderTarget(_))}let oe=L[k];oe===void 0&&(oe=new Bt,oe.layers.enable(k),oe.viewport=new lt,L[k]=oe),oe.matrix.fromArray(ae.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(ae.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(pe.x,pe.y,pe.width,pe.height),k===0&&(F.matrix.copy(oe.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),xe===!0&&F.cameras.push(oe)}let Pe=i.enabledFeatures;if(Pe&&Pe.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let k=h.getDepthInformation(ge[0]);k&&k.isValid&&k.texture&&f.init(k,i.renderState)}if(Pe&&Pe.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let k=0;k<ge.length;k++){let ae=ge[k].camera;if(ae){let pe=p[ae];pe||(pe=new Xr,p[ae]=pe);let oe=h.getCameraImage(ae);pe.sourceTexture=oe}}}}for(let ge=0;ge<b.length;ge++){let xe=M[ge],Pe=b[ge];xe!==null&&Pe!==void 0&&Pe.update(xe,te,l||o)}ve&&ve(H,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),g=null}let We=new Jf;We.setAnimationLoop(Ve),this.setAnimationLoop=function(H){ve=H},this.dispose=function(){}}},ps=new Dn,Ox=new nt;function Bx(s,e){function t(f,p){f.matrixAutoUpdate===!0&&f.updateMatrix(),p.value.copy(f.matrix)}function n(f,p){p.color.getRGB(f.fogColor.value,zl(s)),p.isFog?(f.fogNear.value=p.near,f.fogFar.value=p.far):p.isFogExp2&&(f.fogDensity.value=p.density)}function i(f,p,v,y,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(f,p):p.isMeshToonMaterial?(r(f,p),h(f,p)):p.isMeshPhongMaterial?(r(f,p),u(f,p)):p.isMeshStandardMaterial?(r(f,p),d(f,p),p.isMeshPhysicalMaterial&&m(f,p,_)):p.isMeshMatcapMaterial?(r(f,p),g(f,p)):p.isMeshDepthMaterial?r(f,p):p.isMeshDistanceMaterial?(r(f,p),x(f,p)):p.isMeshNormalMaterial?r(f,p):p.isLineBasicMaterial?(o(f,p),p.isLineDashedMaterial&&a(f,p)):p.isPointsMaterial?c(f,p,v,y):p.isSpriteMaterial?l(f,p):p.isShadowMaterial?(f.color.value.copy(p.color),f.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(f,p){f.opacity.value=p.opacity,p.color&&f.diffuse.value.copy(p.color),p.emissive&&f.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(f.map.value=p.map,t(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,t(p.alphaMap,f.alphaMapTransform)),p.bumpMap&&(f.bumpMap.value=p.bumpMap,t(p.bumpMap,f.bumpMapTransform),f.bumpScale.value=p.bumpScale,p.side===$t&&(f.bumpScale.value*=-1)),p.normalMap&&(f.normalMap.value=p.normalMap,t(p.normalMap,f.normalMapTransform),f.normalScale.value.copy(p.normalScale),p.side===$t&&f.normalScale.value.negate()),p.displacementMap&&(f.displacementMap.value=p.displacementMap,t(p.displacementMap,f.displacementMapTransform),f.displacementScale.value=p.displacementScale,f.displacementBias.value=p.displacementBias),p.emissiveMap&&(f.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,f.emissiveMapTransform)),p.specularMap&&(f.specularMap.value=p.specularMap,t(p.specularMap,f.specularMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest);let v=e.get(p),y=v.envMap,_=v.envMapRotation;y&&(f.envMap.value=y,ps.copy(_),ps.x*=-1,ps.y*=-1,ps.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ps.y*=-1,ps.z*=-1),f.envMapRotation.value.setFromMatrix4(Ox.makeRotationFromEuler(ps)),f.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=p.reflectivity,f.ior.value=p.ior,f.refractionRatio.value=p.refractionRatio),p.lightMap&&(f.lightMap.value=p.lightMap,f.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,f.lightMapTransform)),p.aoMap&&(f.aoMap.value=p.aoMap,f.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,f.aoMapTransform))}function o(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,p.map&&(f.map.value=p.map,t(p.map,f.mapTransform))}function a(f,p){f.dashSize.value=p.dashSize,f.totalSize.value=p.dashSize+p.gapSize,f.scale.value=p.scale}function c(f,p,v,y){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.size.value=p.size*v,f.scale.value=y*.5,p.map&&(f.map.value=p.map,t(p.map,f.uvTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,t(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function l(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.rotation.value=p.rotation,p.map&&(f.map.value=p.map,t(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,t(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function u(f,p){f.specular.value.copy(p.specular),f.shininess.value=Math.max(p.shininess,1e-4)}function h(f,p){p.gradientMap&&(f.gradientMap.value=p.gradientMap)}function d(f,p){f.metalness.value=p.metalness,p.metalnessMap&&(f.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,f.metalnessMapTransform)),f.roughness.value=p.roughness,p.roughnessMap&&(f.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,f.roughnessMapTransform)),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)}function m(f,p,v){f.ior.value=p.ior,p.sheen>0&&(f.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),f.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(f.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,f.sheenColorMapTransform)),p.sheenRoughnessMap&&(f.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,f.sheenRoughnessMapTransform))),p.clearcoat>0&&(f.clearcoat.value=p.clearcoat,f.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(f.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,f.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(f.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===$t&&f.clearcoatNormalScale.value.negate())),p.dispersion>0&&(f.dispersion.value=p.dispersion),p.iridescence>0&&(f.iridescence.value=p.iridescence,f.iridescenceIOR.value=p.iridescenceIOR,f.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(f.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,f.iridescenceMapTransform)),p.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),p.transmission>0&&(f.transmission.value=p.transmission,f.transmissionSamplerMap.value=v.texture,f.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(f.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,f.transmissionMapTransform)),f.thickness.value=p.thickness,p.thicknessMap&&(f.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=p.attenuationDistance,f.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(f.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(f.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=p.specularIntensity,f.specularColor.value.copy(p.specularColor),p.specularColorMap&&(f.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,f.specularColorMapTransform)),p.specularIntensityMap&&(f.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,p){p.matcap&&(f.matcap.value=p.matcap)}function x(f,p){let v=e.get(p).light;f.referencePosition.value.setFromMatrixPosition(v.matrixWorld),f.nearDistance.value=v.shadow.camera.near,f.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function zx(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,y){let _=y.program;n.uniformBlockBinding(v,_)}function l(v,y){let _=i[v.id];_===void 0&&(g(v),_=u(v),i[v.id]=_,v.addEventListener("dispose",f));let b=y.program;n.updateUBOMapping(v,b);let M=e.render.frame;r[v.id]!==M&&(d(v),r[v.id]=M)}function u(v){let y=h();v.__bindingPointIndex=y;let _=s.createBuffer(),b=v.__size,M=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,b,M),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,_),_}function h(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let y=i[v.id],_=v.uniforms,b=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let M=0,T=_.length;M<T;M++){let A=Array.isArray(_[M])?_[M]:[_[M]];for(let S=0,w=A.length;S<w;S++){let L=A[S];if(m(L,M,S,b)===!0){let F=L.__offset,P=Array.isArray(L.value)?L.value:[L.value],R=0;for(let C=0;C<P.length;C++){let G=P[C],Y=x(G);typeof G=="number"||typeof G=="boolean"?(L.__data[0]=G,s.bufferSubData(s.UNIFORM_BUFFER,F+R,L.__data)):G.isMatrix3?(L.__data[0]=G.elements[0],L.__data[1]=G.elements[1],L.__data[2]=G.elements[2],L.__data[3]=0,L.__data[4]=G.elements[3],L.__data[5]=G.elements[4],L.__data[6]=G.elements[5],L.__data[7]=0,L.__data[8]=G.elements[6],L.__data[9]=G.elements[7],L.__data[10]=G.elements[8],L.__data[11]=0):(G.toArray(L.__data,R),R+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,F,L.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function m(v,y,_,b){let M=v.value,T=y+"_"+_;if(b[T]===void 0)return typeof M=="number"||typeof M=="boolean"?b[T]=M:b[T]=M.clone(),!0;{let A=b[T];if(typeof M=="number"||typeof M=="boolean"){if(A!==M)return b[T]=M,!0}else if(A.equals(M)===!1)return A.copy(M),!0}return!1}function g(v){let y=v.uniforms,_=0,b=16;for(let T=0,A=y.length;T<A;T++){let S=Array.isArray(y[T])?y[T]:[y[T]];for(let w=0,L=S.length;w<L;w++){let F=S[w],P=Array.isArray(F.value)?F.value:[F.value];for(let R=0,C=P.length;R<C;R++){let G=P[R],Y=x(G),W=_%b,ie=W%Y.boundary,q=W+ie;_+=ie,q!==0&&b-q<Y.storage&&(_+=b-q),F.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=_,_+=Y.storage}}}let M=_%b;return M>0&&(_+=b-M),v.__size=_,v.__cache={},this}function x(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function f(v){let y=v.target;y.removeEventListener("dispose",f);let _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function p(){for(let v in i)s.deleteBuffer(i[v]);o=[],i={},r={}}return{bind:c,update:l,dispose:p}}var yc=class{constructor(e={}){let{canvas:t=_f(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let g=new Uint32Array(4),x=new Int32Array(4),f=null,p=null,v=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,b=!1;this._outputColorSpace=At;let M=0,T=0,A=null,S=-1,w=null,L=new lt,F=new lt,P=null,R=new Ge(0),C=0,G=t.width,Y=t.height,W=1,ie=null,q=null,Se=new lt(0,0,G,Y),we=new lt(0,0,G,Y),ve=!1,Ve=new Ys,We=!1,H=!1,te=new nt,ge=new O,xe=new lt,Pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ze=!1;function Je(){return A===null?W:1}let k=n;function ae(D,$){return t.getContext(D,$)}try{let D={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Fe,!1),t.addEventListener("webglcontextrestored",Ce,!1),t.addEventListener("webglcontextcreationerror",Ie,!1),k===null){let $="webgl2";if(k=ae($,D),k===null)throw ae($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let pe,oe,ue,Re,Te,de,He,je,U,E,j,J,B,z,V,Z,re,ce,ne,me,Ue,De,Be,et;function X(){pe=new i1(k),pe.init(),De=new Ux(k,pe),oe=new Jg(k,pe,e,De),ue=new Dx(k,pe),oe.reversedDepthBuffer&&d&&ue.buffers.depth.setReversed(!0),Re=new o1(k),Te=new vx,de=new Lx(k,pe,ue,Te,oe,De,Re),He=new jg(_),je=new n1(_),U=new f0(k),Be=new Zg(k,U),E=new s1(k,U,Re,Be),j=new c1(k,E,U,Re),ne=new a1(k,oe,de),Z=new $g(Te),J=new _x(_,He,je,pe,oe,Be,Z),B=new Bx(_,Te),z=new Mx,V=new Ax(pe),ce=new Yg(_,He,je,ue,j,m,c),re=new Ix(_,j,oe),et=new zx(k,Re,oe,ue),me=new Kg(k,pe,Re),Ue=new r1(k,pe,Re),Re.programs=J.programs,_.capabilities=oe,_.extensions=pe,_.properties=Te,_.renderLists=z,_.shadowMap=re,_.state=ue,_.info=Re}X();let Ne=new iu(_,k);this.xr=Ne,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let D=pe.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=pe.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(D){D!==void 0&&(W=D,this.setSize(G,Y,!1))},this.getSize=function(D){return D.set(G,Y)},this.setSize=function(D,$,le=!0){if(Ne.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=D,Y=$,t.width=Math.floor(D*W),t.height=Math.floor($*W),le===!0&&(t.style.width=D+"px",t.style.height=$+"px"),this.setViewport(0,0,D,$)},this.getDrawingBufferSize=function(D){return D.set(G*W,Y*W).floor()},this.setDrawingBufferSize=function(D,$,le){G=D,Y=$,W=le,t.width=Math.floor(D*le),t.height=Math.floor($*le),this.setViewport(0,0,D,$)},this.getCurrentViewport=function(D){return D.copy(L)},this.getViewport=function(D){return D.copy(Se)},this.setViewport=function(D,$,le,he){D.isVector4?Se.set(D.x,D.y,D.z,D.w):Se.set(D,$,le,he),ue.viewport(L.copy(Se).multiplyScalar(W).round())},this.getScissor=function(D){return D.copy(we)},this.setScissor=function(D,$,le,he){D.isVector4?we.set(D.x,D.y,D.z,D.w):we.set(D,$,le,he),ue.scissor(F.copy(we).multiplyScalar(W).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(D){ue.setScissorTest(ve=D)},this.setOpaqueSort=function(D){ie=D},this.setTransparentSort=function(D){q=D},this.getClearColor=function(D){return D.copy(ce.getClearColor())},this.setClearColor=function(){ce.setClearColor(...arguments)},this.getClearAlpha=function(){return ce.getClearAlpha()},this.setClearAlpha=function(){ce.setClearAlpha(...arguments)},this.clear=function(D=!0,$=!0,le=!0){let he=0;if(D){let ee=!1;if(A!==null){let ze=A.texture.format;ee=ze===za||ze===Ba||ze===Oa}if(ee){let ze=A.texture.type,Ke=ze===Xn||ze===ti||ze===ir||ze===sr||ze===Na||ze===Fa,Qe=ce.getClearColor(),$e=ce.getClearAlpha(),st=Qe.r,rt=Qe.g,tt=Qe.b;Ke?(g[0]=st,g[1]=rt,g[2]=tt,g[3]=$e,k.clearBufferuiv(k.COLOR,0,g)):(x[0]=st,x[1]=rt,x[2]=tt,x[3]=$e,k.clearBufferiv(k.COLOR,0,x))}else he|=k.COLOR_BUFFER_BIT}$&&(he|=k.DEPTH_BUFFER_BIT),le&&(he|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(he)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Fe,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),ce.dispose(),z.dispose(),V.dispose(),Te.dispose(),He.dispose(),je.dispose(),j.dispose(),Be.dispose(),et.dispose(),J.dispose(),Ne.dispose(),Ne.removeEventListener("sessionstart",I),Ne.removeEventListener("sessionend",K),se.stop()};function Fe(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Ce(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let D=Re.autoReset,$=re.enabled,le=re.autoUpdate,he=re.needsUpdate,ee=re.type;X(),Re.autoReset=D,re.enabled=$,re.autoUpdate=le,re.needsUpdate=he,re.type=ee}function Ie(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function Me(D){let $=D.target;$.removeEventListener("dispose",Me),qe($)}function qe(D){fe(D),Te.remove(D)}function fe(D){let $=Te.get(D).programs;$!==void 0&&($.forEach(function(le){J.releaseProgram(le)}),D.isShaderMaterial&&J.releaseShaderCache(D))}this.renderBufferDirect=function(D,$,le,he,ee,ze){$===null&&($=Pe);let Ke=ee.isMesh&&ee.matrixWorld.determinant()<0,Qe=kt(D,$,le,he,ee);ue.setMaterial(he,Ke);let $e=le.index,st=1;if(he.wireframe===!0){if($e=E.getWireframeAttribute(le),$e===void 0)return;st=2}let rt=le.drawRange,tt=le.attributes.position,mt=rt.start*st,St=(rt.start+rt.count)*st;ze!==null&&(mt=Math.max(mt,ze.start*st),St=Math.min(St,(ze.start+ze.count)*st)),$e!==null?(mt=Math.max(mt,0),St=Math.min(St,$e.count)):tt!=null&&(mt=Math.max(mt,0),St=Math.min(St,tt.count));let Ot=St-mt;if(Ot<0||Ot===1/0)return;Be.setup(ee,he,Qe,le,$e);let It,Tt=me;if($e!==null&&(It=U.get($e),Tt=Ue,Tt.setIndex(It)),ee.isMesh)he.wireframe===!0?(ue.setLineWidth(he.wireframeLinewidth*Je()),Tt.setMode(k.LINES)):Tt.setMode(k.TRIANGLES);else if(ee.isLine){let it=he.linewidth;it===void 0&&(it=1),ue.setLineWidth(it*Je()),ee.isLineSegments?Tt.setMode(k.LINES):ee.isLineLoop?Tt.setMode(k.LINE_LOOP):Tt.setMode(k.LINE_STRIP)}else ee.isPoints?Tt.setMode(k.POINTS):ee.isSprite&&Tt.setMode(k.TRIANGLES);if(ee.isBatchedMesh)if(ee._multiDrawInstances!==null)Bs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Tt.renderMultiDrawInstances(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount,ee._multiDrawInstances);else if(pe.get("WEBGL_multi_draw"))Tt.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{let it=ee._multiDrawStarts,Lt=ee._multiDrawCounts,_t=ee._multiDrawCount,vn=$e?U.get($e).bytesPerElement:1,ys=Te.get(he).currentProgram.getUniforms();for(let yn=0;yn<_t;yn++)ys.setValue(k,"_gl_DrawID",yn),Tt.render(it[yn]/vn,Lt[yn])}else if(ee.isInstancedMesh)Tt.renderInstances(mt,Ot,ee.count);else if(le.isInstancedBufferGeometry){let it=le._maxInstanceCount!==void 0?le._maxInstanceCount:1/0,Lt=Math.min(le.instanceCount,it);Tt.renderInstances(mt,Ot,Lt)}else Tt.render(mt,Ot)};function Ae(D,$,le){D.transparent===!0&&D.side===bt&&D.forceSinglePass===!1?(D.side=$t,D.needsUpdate=!0,ye(D,$,le),D.side=Wn,D.needsUpdate=!0,ye(D,$,le),D.side=bt):ye(D,$,le)}this.compile=function(D,$,le=null){le===null&&(le=D),p=V.get(le),p.init($),y.push(p),le.traverseVisible(function(ee){ee.isLight&&ee.layers.test($.layers)&&(p.pushLight(ee),ee.castShadow&&p.pushShadow(ee))}),D!==le&&D.traverseVisible(function(ee){ee.isLight&&ee.layers.test($.layers)&&(p.pushLight(ee),ee.castShadow&&p.pushShadow(ee))}),p.setupLights();let he=new Set;return D.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;let ze=ee.material;if(ze)if(Array.isArray(ze))for(let Ke=0;Ke<ze.length;Ke++){let Qe=ze[Ke];Ae(Qe,le,ee),he.add(Qe)}else Ae(ze,le,ee),he.add(ze)}),p=y.pop(),he},this.compileAsync=function(D,$,le=null){let he=this.compile(D,$,le);return new Promise(ee=>{function ze(){if(he.forEach(function(Ke){Te.get(Ke).currentProgram.isReady()&&he.delete(Ke)}),he.size===0){ee(D);return}setTimeout(ze,10)}pe.get("KHR_parallel_shader_compile")!==null?ze():setTimeout(ze,10)})};let Oe=null;function N(D){Oe&&Oe(D)}function I(){se.stop()}function K(){se.start()}let se=new Jf;se.setAnimationLoop(N),typeof self<"u"&&se.setContext(self),this.setAnimationLoop=function(D){Oe=D,Ne.setAnimationLoop(D),D===null?se.stop():se.start()},Ne.addEventListener("sessionstart",I),Ne.addEventListener("sessionend",K),this.render=function(D,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),Ne.enabled===!0&&Ne.isPresenting===!0&&(Ne.cameraAutoUpdate===!0&&Ne.updateCamera($),$=Ne.getCamera()),D.isScene===!0&&D.onBeforeRender(_,D,$,A),p=V.get(D,y.length),p.init($),y.push(p),te.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),Ve.setFromProjectionMatrix(te,Gn,$.reversedDepth),H=this.localClippingEnabled,We=Z.init(this.clippingPlanes,H),f=z.get(D,v.length),f.init(),v.push(f),Ne.enabled===!0&&Ne.isPresenting===!0){let ze=_.xr.getDepthSensingMesh();ze!==null&&be(ze,$,-1/0,_.sortObjects)}be(D,$,0,_.sortObjects),f.finish(),_.sortObjects===!0&&f.sort(ie,q),Ze=Ne.enabled===!1||Ne.isPresenting===!1||Ne.hasDepthSensing()===!1,Ze&&ce.addToRenderList(f,D),this.info.render.frame++,We===!0&&Z.beginShadows();let le=p.state.shadowsArray;re.render(le,D,$),We===!0&&Z.endShadows(),this.info.autoReset===!0&&this.info.reset();let he=f.opaque,ee=f.transmissive;if(p.setupLights(),$.isArrayCamera){let ze=$.cameras;if(ee.length>0)for(let Ke=0,Qe=ze.length;Ke<Qe;Ke++){let $e=ze[Ke];ke(he,ee,D,$e)}Ze&&ce.render(D);for(let Ke=0,Qe=ze.length;Ke<Qe;Ke++){let $e=ze[Ke];_e(f,D,$e,$e.viewport)}}else ee.length>0&&ke(he,ee,D,$),Ze&&ce.render(D),_e(f,D,$);A!==null&&T===0&&(de.updateMultisampleRenderTarget(A),de.updateRenderTargetMipmap(A)),D.isScene===!0&&D.onAfterRender(_,D,$),Be.resetDefaultState(),S=-1,w=null,y.pop(),y.length>0?(p=y[y.length-1],We===!0&&Z.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?f=v[v.length-1]:f=null};function be(D,$,le,he){if(D.visible===!1)return;if(D.layers.test($.layers)){if(D.isGroup)le=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update($);else if(D.isLight)p.pushLight(D),D.castShadow&&p.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||Ve.intersectsSprite(D)){he&&xe.setFromMatrixPosition(D.matrixWorld).applyMatrix4(te);let Ke=j.update(D),Qe=D.material;Qe.visible&&f.push(D,Ke,Qe,le,xe.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||Ve.intersectsObject(D))){let Ke=j.update(D),Qe=D.material;if(he&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),xe.copy(D.boundingSphere.center)):(Ke.boundingSphere===null&&Ke.computeBoundingSphere(),xe.copy(Ke.boundingSphere.center)),xe.applyMatrix4(D.matrixWorld).applyMatrix4(te)),Array.isArray(Qe)){let $e=Ke.groups;for(let st=0,rt=$e.length;st<rt;st++){let tt=$e[st],mt=Qe[tt.materialIndex];mt&&mt.visible&&f.push(D,Ke,mt,le,xe.z,tt)}}else Qe.visible&&f.push(D,Ke,Qe,le,xe.z,null)}}let ze=D.children;for(let Ke=0,Qe=ze.length;Ke<Qe;Ke++)be(ze[Ke],$,le,he)}function _e(D,$,le,he){let ee=D.opaque,ze=D.transmissive,Ke=D.transparent;p.setupLightsView(le),We===!0&&Z.setGlobalState(_.clippingPlanes,le),he&&ue.viewport(L.copy(he)),ee.length>0&&Ee(ee,$,le),ze.length>0&&Ee(ze,$,le),Ke.length>0&&Ee(Ke,$,le),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function ke(D,$,le,he){if((le.isScene===!0?le.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[he.id]===void 0&&(p.state.transmissionRenderTarget[he.id]=new Qt(1,1,{generateMipmaps:!0,type:pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float")?wn:Xn,minFilter:fn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:gt.workingColorSpace}));let ze=p.state.transmissionRenderTarget[he.id],Ke=he.viewport||L;ze.setSize(Ke.z*_.transmissionResolutionScale,Ke.w*_.transmissionResolutionScale);let Qe=_.getRenderTarget(),$e=_.getActiveCubeFace(),st=_.getActiveMipmapLevel();_.setRenderTarget(ze),_.getClearColor(R),C=_.getClearAlpha(),C<1&&_.setClearColor(16777215,.5),_.clear(),Ze&&ce.render(le);let rt=_.toneMapping;_.toneMapping=Si;let tt=he.viewport;if(he.viewport!==void 0&&(he.viewport=void 0),p.setupLightsView(he),We===!0&&Z.setGlobalState(_.clippingPlanes,he),Ee(D,le,he),de.updateMultisampleRenderTarget(ze),de.updateRenderTargetMipmap(ze),pe.has("WEBGL_multisampled_render_to_texture")===!1){let mt=!1;for(let St=0,Ot=$.length;St<Ot;St++){let It=$[St],Tt=It.object,it=It.geometry,Lt=It.material,_t=It.group;if(Lt.side===bt&&Tt.layers.test(he.layers)){let vn=Lt.side;Lt.side=$t,Lt.needsUpdate=!0,Q(Tt,le,he,it,Lt,_t),Lt.side=vn,Lt.needsUpdate=!0,mt=!0}}mt===!0&&(de.updateMultisampleRenderTarget(ze),de.updateRenderTargetMipmap(ze))}_.setRenderTarget(Qe,$e,st),_.setClearColor(R,C),tt!==void 0&&(he.viewport=tt),_.toneMapping=rt}function Ee(D,$,le){let he=$.isScene===!0?$.overrideMaterial:null;for(let ee=0,ze=D.length;ee<ze;ee++){let Ke=D[ee],Qe=Ke.object,$e=Ke.geometry,st=Ke.group,rt=Ke.material;rt.allowOverride===!0&&he!==null&&(rt=he),Qe.layers.test(le.layers)&&Q(Qe,$,le,$e,rt,st)}}function Q(D,$,le,he,ee,ze){D.onBeforeRender(_,$,le,he,ee,ze),D.modelViewMatrix.multiplyMatrices(le.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),ee.onBeforeRender(_,$,le,he,D,ze),ee.transparent===!0&&ee.side===bt&&ee.forceSinglePass===!1?(ee.side=$t,ee.needsUpdate=!0,_.renderBufferDirect(le,$,he,ee,D,ze),ee.side=Wn,ee.needsUpdate=!0,_.renderBufferDirect(le,$,he,ee,D,ze),ee.side=bt):_.renderBufferDirect(le,$,he,ee,D,ze),D.onAfterRender(_,$,le,he,ee,ze)}function ye(D,$,le){$.isScene!==!0&&($=Pe);let he=Te.get(D),ee=p.state.lights,ze=p.state.shadowsArray,Ke=ee.state.version,Qe=J.getParameters(D,ee.state,ze,$,le),$e=J.getProgramCacheKey(Qe),st=he.programs;he.environment=D.isMeshStandardMaterial?$.environment:null,he.fog=$.fog,he.envMap=(D.isMeshStandardMaterial?je:He).get(D.envMap||he.environment),he.envMapRotation=he.environment!==null&&D.envMap===null?$.environmentRotation:D.envMapRotation,st===void 0&&(D.addEventListener("dispose",Me),st=new Map,he.programs=st);let rt=st.get($e);if(rt!==void 0){if(he.currentProgram===rt&&he.lightsStateVersion===Ke)return pt(D,Qe),rt}else Qe.uniforms=J.getUniforms(D),D.onBeforeCompile(Qe,_),rt=J.acquireProgram(Qe,$e),st.set($e,rt),he.uniforms=Qe.uniforms;let tt=he.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(tt.clippingPlanes=Z.uniform),pt(D,Qe),he.needsLights=_n(D),he.lightsStateVersion=Ke,he.needsLights&&(tt.ambientLightColor.value=ee.state.ambient,tt.lightProbe.value=ee.state.probe,tt.directionalLights.value=ee.state.directional,tt.directionalLightShadows.value=ee.state.directionalShadow,tt.spotLights.value=ee.state.spot,tt.spotLightShadows.value=ee.state.spotShadow,tt.rectAreaLights.value=ee.state.rectArea,tt.ltc_1.value=ee.state.rectAreaLTC1,tt.ltc_2.value=ee.state.rectAreaLTC2,tt.pointLights.value=ee.state.point,tt.pointLightShadows.value=ee.state.pointShadow,tt.hemisphereLights.value=ee.state.hemi,tt.directionalShadowMap.value=ee.state.directionalShadowMap,tt.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,tt.spotShadowMap.value=ee.state.spotShadowMap,tt.spotLightMatrix.value=ee.state.spotLightMatrix,tt.spotLightMap.value=ee.state.spotLightMap,tt.pointShadowMap.value=ee.state.pointShadowMap,tt.pointShadowMatrix.value=ee.state.pointShadowMatrix),he.currentProgram=rt,he.uniformsList=null,rt}function Ye(D){if(D.uniformsList===null){let $=D.currentProgram.getUniforms();D.uniformsList=ur.seqWithValue($.seq,D.uniforms)}return D.uniformsList}function pt(D,$){let le=Te.get(D);le.outputColorSpace=$.outputColorSpace,le.batching=$.batching,le.batchingColor=$.batchingColor,le.instancing=$.instancing,le.instancingColor=$.instancingColor,le.instancingMorph=$.instancingMorph,le.skinning=$.skinning,le.morphTargets=$.morphTargets,le.morphNormals=$.morphNormals,le.morphColors=$.morphColors,le.morphTargetsCount=$.morphTargetsCount,le.numClippingPlanes=$.numClippingPlanes,le.numIntersection=$.numClipIntersection,le.vertexAlphas=$.vertexAlphas,le.vertexTangents=$.vertexTangents,le.toneMapping=$.toneMapping}function kt(D,$,le,he,ee){$.isScene!==!0&&($=Pe),de.resetTextureUnits();let ze=$.fog,Ke=he.isMeshStandardMaterial?$.environment:null,Qe=A===null?_.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:qt,$e=(he.isMeshStandardMaterial?je:He).get(he.envMap||Ke),st=he.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,rt=!!le.attributes.tangent&&(!!he.normalMap||he.anisotropy>0),tt=!!le.morphAttributes.position,mt=!!le.morphAttributes.normal,St=!!le.morphAttributes.color,Ot=Si;he.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ot=_.toneMapping);let It=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,Tt=It!==void 0?It.length:0,it=Te.get(he),Lt=p.state.lights;if(We===!0&&(H===!0||D!==w)){let an=D===w&&he.id===S;Z.setState(he,D,an)}let _t=!1;he.version===it.__version?(it.needsLights&&it.lightsStateVersion!==Lt.state.version||it.outputColorSpace!==Qe||ee.isBatchedMesh&&it.batching===!1||!ee.isBatchedMesh&&it.batching===!0||ee.isBatchedMesh&&it.batchingColor===!0&&ee.colorTexture===null||ee.isBatchedMesh&&it.batchingColor===!1&&ee.colorTexture!==null||ee.isInstancedMesh&&it.instancing===!1||!ee.isInstancedMesh&&it.instancing===!0||ee.isSkinnedMesh&&it.skinning===!1||!ee.isSkinnedMesh&&it.skinning===!0||ee.isInstancedMesh&&it.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&it.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&it.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&it.instancingMorph===!1&&ee.morphTexture!==null||it.envMap!==$e||he.fog===!0&&it.fog!==ze||it.numClippingPlanes!==void 0&&(it.numClippingPlanes!==Z.numPlanes||it.numIntersection!==Z.numIntersection)||it.vertexAlphas!==st||it.vertexTangents!==rt||it.morphTargets!==tt||it.morphNormals!==mt||it.morphColors!==St||it.toneMapping!==Ot||it.morphTargetsCount!==Tt)&&(_t=!0):(_t=!0,it.__version=he.version);let vn=it.currentProgram;_t===!0&&(vn=ye(he,$,ee));let ys=!1,yn=!1,_r=!1,Ut=vn.getUniforms(),An=it.uniforms;if(ue.useProgram(vn.program)&&(ys=!0,yn=!0,_r=!0),he.id!==S&&(S=he.id,yn=!0),ys||w!==D){ue.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),Ut.setValue(k,"projectionMatrix",D.projectionMatrix),Ut.setValue(k,"viewMatrix",D.matrixWorldInverse);let dn=Ut.map.cameraPosition;dn!==void 0&&dn.setValue(k,ge.setFromMatrixPosition(D.matrixWorld)),oe.logarithmicDepthBuffer&&Ut.setValue(k,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(he.isMeshPhongMaterial||he.isMeshToonMaterial||he.isMeshLambertMaterial||he.isMeshBasicMaterial||he.isMeshStandardMaterial||he.isShaderMaterial)&&Ut.setValue(k,"isOrthographic",D.isOrthographicCamera===!0),w!==D&&(w=D,yn=!0,_r=!0)}if(ee.isSkinnedMesh){Ut.setOptional(k,ee,"bindMatrix"),Ut.setOptional(k,ee,"bindMatrixInverse");let an=ee.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),Ut.setValue(k,"boneTexture",an.boneTexture,de))}ee.isBatchedMesh&&(Ut.setOptional(k,ee,"batchingTexture"),Ut.setValue(k,"batchingTexture",ee._matricesTexture,de),Ut.setOptional(k,ee,"batchingIdTexture"),Ut.setValue(k,"batchingIdTexture",ee._indirectTexture,de),Ut.setOptional(k,ee,"batchingColorTexture"),ee._colorsTexture!==null&&Ut.setValue(k,"batchingColorTexture",ee._colorsTexture,de));let Rn=le.morphAttributes;if((Rn.position!==void 0||Rn.normal!==void 0||Rn.color!==void 0)&&ne.update(ee,le,vn),(yn||it.receiveShadow!==ee.receiveShadow)&&(it.receiveShadow=ee.receiveShadow,Ut.setValue(k,"receiveShadow",ee.receiveShadow)),he.isMeshGouraudMaterial&&he.envMap!==null&&(An.envMap.value=$e,An.flipEnvMap.value=$e.isCubeTexture&&$e.isRenderTargetTexture===!1?-1:1),he.isMeshStandardMaterial&&he.envMap===null&&$.environment!==null&&(An.envMapIntensity.value=$.environmentIntensity),yn&&(Ut.setValue(k,"toneMappingExposure",_.toneMappingExposure),it.needsLights&&xn(An,_r),ze&&he.fog===!0&&B.refreshFogUniforms(An,ze),B.refreshMaterialUniforms(An,he,W,Y,p.state.transmissionRenderTarget[D.id]),ur.upload(k,Ye(it),An,de)),he.isShaderMaterial&&he.uniformsNeedUpdate===!0&&(ur.upload(k,Ye(it),An,de),he.uniformsNeedUpdate=!1),he.isSpriteMaterial&&Ut.setValue(k,"center",ee.center),Ut.setValue(k,"modelViewMatrix",ee.modelViewMatrix),Ut.setValue(k,"normalMatrix",ee.normalMatrix),Ut.setValue(k,"modelMatrix",ee.matrixWorld),he.isShaderMaterial||he.isRawShaderMaterial){let an=he.uniformsGroups;for(let dn=0,Ic=an.length;dn<Ic;dn++){let Hi=an[dn];et.update(Hi,vn),et.bind(Hi,vn)}}return vn}function xn(D,$){D.ambientLightColor.needsUpdate=$,D.lightProbe.needsUpdate=$,D.directionalLights.needsUpdate=$,D.directionalLightShadows.needsUpdate=$,D.pointLights.needsUpdate=$,D.pointLightShadows.needsUpdate=$,D.spotLights.needsUpdate=$,D.spotLightShadows.needsUpdate=$,D.rectAreaLights.needsUpdate=$,D.hemisphereLights.needsUpdate=$}function _n(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(D,$,le){let he=Te.get(D);he.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,he.__autoAllocateDepthBuffer===!1&&(he.__useRenderToTexture=!1),Te.get(D.texture).__webglTexture=$,Te.get(D.depthTexture).__webglTexture=he.__autoAllocateDepthBuffer?void 0:le,he.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,$){let le=Te.get(D);le.__webglFramebuffer=$,le.__useDefaultFramebuffer=$===void 0};let On=k.createFramebuffer();this.setRenderTarget=function(D,$=0,le=0){A=D,M=$,T=le;let he=!0,ee=null,ze=!1,Ke=!1;if(D){let $e=Te.get(D);if($e.__useDefaultFramebuffer!==void 0)ue.bindFramebuffer(k.FRAMEBUFFER,null),he=!1;else if($e.__webglFramebuffer===void 0)de.setupRenderTarget(D);else if($e.__hasExternalTextures)de.rebindTextures(D,Te.get(D.texture).__webglTexture,Te.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let tt=D.depthTexture;if($e.__boundDepthTexture!==tt){if(tt!==null&&Te.has(tt)&&(D.width!==tt.image.width||D.height!==tt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");de.setupDepthRenderbuffer(D)}}let st=D.texture;(st.isData3DTexture||st.isDataArrayTexture||st.isCompressedArrayTexture)&&(Ke=!0);let rt=Te.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(rt[$])?ee=rt[$][le]:ee=rt[$],ze=!0):D.samples>0&&de.useMultisampledRTT(D)===!1?ee=Te.get(D).__webglMultisampledFramebuffer:Array.isArray(rt)?ee=rt[le]:ee=rt,L.copy(D.viewport),F.copy(D.scissor),P=D.scissorTest}else L.copy(Se).multiplyScalar(W).floor(),F.copy(we).multiplyScalar(W).floor(),P=ve;if(le!==0&&(ee=On),ue.bindFramebuffer(k.FRAMEBUFFER,ee)&&he&&ue.drawBuffers(D,ee),ue.viewport(L),ue.scissor(F),ue.setScissorTest(P),ze){let $e=Te.get(D.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+$,$e.__webglTexture,le)}else if(Ke){let $e=$;for(let st=0;st<D.textures.length;st++){let rt=Te.get(D.textures[st]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+st,rt.__webglTexture,le,$e)}}else if(D!==null&&le!==0){let $e=Te.get(D.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,$e.__webglTexture,le)}S=-1},this.readRenderTargetPixels=function(D,$,le,he,ee,ze,Ke,Qe=0){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let $e=Te.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ke!==void 0&&($e=$e[Ke]),$e){ue.bindFramebuffer(k.FRAMEBUFFER,$e);try{let st=D.textures[Qe],rt=st.format,tt=st.type;if(!oe.textureFormatReadable(rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!oe.textureTypeReadable(tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=D.width-he&&le>=0&&le<=D.height-ee&&(D.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Qe),k.readPixels($,le,he,ee,De.convert(rt),De.convert(tt),ze))}finally{let st=A!==null?Te.get(A).__webglFramebuffer:null;ue.bindFramebuffer(k.FRAMEBUFFER,st)}}},this.readRenderTargetPixelsAsync=async function(D,$,le,he,ee,ze,Ke,Qe=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let $e=Te.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ke!==void 0&&($e=$e[Ke]),$e)if($>=0&&$<=D.width-he&&le>=0&&le<=D.height-ee){ue.bindFramebuffer(k.FRAMEBUFFER,$e);let st=D.textures[Qe],rt=st.format,tt=st.type;if(!oe.textureFormatReadable(rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!oe.textureTypeReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let mt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,mt),k.bufferData(k.PIXEL_PACK_BUFFER,ze.byteLength,k.STREAM_READ),D.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Qe),k.readPixels($,le,he,ee,De.convert(rt),De.convert(tt),0);let St=A!==null?Te.get(A).__webglFramebuffer:null;ue.bindFramebuffer(k.FRAMEBUFFER,St);let Ot=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await vf(k,Ot,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,mt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,ze),k.deleteBuffer(mt),k.deleteSync(Ot),ze}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,$=null,le=0){let he=Math.pow(2,-le),ee=Math.floor(D.image.width*he),ze=Math.floor(D.image.height*he),Ke=$!==null?$.x:0,Qe=$!==null?$.y:0;de.setTexture2D(D,0),k.copyTexSubImage2D(k.TEXTURE_2D,le,0,0,Ke,Qe,ee,ze),ue.unbindTexture()};let Bn=k.createFramebuffer(),vt=k.createFramebuffer();this.copyTextureToTexture=function(D,$,le=null,he=null,ee=0,ze=null){ze===null&&(ee!==0?(Bs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ze=ee,ee=0):ze=0);let Ke,Qe,$e,st,rt,tt,mt,St,Ot,It=D.isCompressedTexture?D.mipmaps[ze]:D.image;if(le!==null)Ke=le.max.x-le.min.x,Qe=le.max.y-le.min.y,$e=le.isBox3?le.max.z-le.min.z:1,st=le.min.x,rt=le.min.y,tt=le.isBox3?le.min.z:0;else{let Rn=Math.pow(2,-ee);Ke=Math.floor(It.width*Rn),Qe=Math.floor(It.height*Rn),D.isDataArrayTexture?$e=It.depth:D.isData3DTexture?$e=Math.floor(It.depth*Rn):$e=1,st=0,rt=0,tt=0}he!==null?(mt=he.x,St=he.y,Ot=he.z):(mt=0,St=0,Ot=0);let Tt=De.convert($.format),it=De.convert($.type),Lt;$.isData3DTexture?(de.setTexture3D($,0),Lt=k.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(de.setTexture2DArray($,0),Lt=k.TEXTURE_2D_ARRAY):(de.setTexture2D($,0),Lt=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,$.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,$.unpackAlignment);let _t=k.getParameter(k.UNPACK_ROW_LENGTH),vn=k.getParameter(k.UNPACK_IMAGE_HEIGHT),ys=k.getParameter(k.UNPACK_SKIP_PIXELS),yn=k.getParameter(k.UNPACK_SKIP_ROWS),_r=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,It.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,It.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,st),k.pixelStorei(k.UNPACK_SKIP_ROWS,rt),k.pixelStorei(k.UNPACK_SKIP_IMAGES,tt);let Ut=D.isDataArrayTexture||D.isData3DTexture,An=$.isDataArrayTexture||$.isData3DTexture;if(D.isDepthTexture){let Rn=Te.get(D),an=Te.get($),dn=Te.get(Rn.__renderTarget),Ic=Te.get(an.__renderTarget);ue.bindFramebuffer(k.READ_FRAMEBUFFER,dn.__webglFramebuffer),ue.bindFramebuffer(k.DRAW_FRAMEBUFFER,Ic.__webglFramebuffer);for(let Hi=0;Hi<$e;Hi++)Ut&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Te.get(D).__webglTexture,ee,tt+Hi),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Te.get($).__webglTexture,ze,Ot+Hi)),k.blitFramebuffer(st,rt,Ke,Qe,mt,St,Ke,Qe,k.DEPTH_BUFFER_BIT,k.NEAREST);ue.bindFramebuffer(k.READ_FRAMEBUFFER,null),ue.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(ee!==0||D.isRenderTargetTexture||Te.has(D)){let Rn=Te.get(D),an=Te.get($);ue.bindFramebuffer(k.READ_FRAMEBUFFER,Bn),ue.bindFramebuffer(k.DRAW_FRAMEBUFFER,vt);for(let dn=0;dn<$e;dn++)Ut?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Rn.__webglTexture,ee,tt+dn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Rn.__webglTexture,ee),An?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,an.__webglTexture,ze,Ot+dn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,an.__webglTexture,ze),ee!==0?k.blitFramebuffer(st,rt,Ke,Qe,mt,St,Ke,Qe,k.COLOR_BUFFER_BIT,k.NEAREST):An?k.copyTexSubImage3D(Lt,ze,mt,St,Ot+dn,st,rt,Ke,Qe):k.copyTexSubImage2D(Lt,ze,mt,St,st,rt,Ke,Qe);ue.bindFramebuffer(k.READ_FRAMEBUFFER,null),ue.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else An?D.isDataTexture||D.isData3DTexture?k.texSubImage3D(Lt,ze,mt,St,Ot,Ke,Qe,$e,Tt,it,It.data):$.isCompressedArrayTexture?k.compressedTexSubImage3D(Lt,ze,mt,St,Ot,Ke,Qe,$e,Tt,It.data):k.texSubImage3D(Lt,ze,mt,St,Ot,Ke,Qe,$e,Tt,it,It):D.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,ze,mt,St,Ke,Qe,Tt,it,It.data):D.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,ze,mt,St,It.width,It.height,Tt,It.data):k.texSubImage2D(k.TEXTURE_2D,ze,mt,St,Ke,Qe,Tt,it,It);k.pixelStorei(k.UNPACK_ROW_LENGTH,_t),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,vn),k.pixelStorei(k.UNPACK_SKIP_PIXELS,ys),k.pixelStorei(k.UNPACK_SKIP_ROWS,yn),k.pixelStorei(k.UNPACK_SKIP_IMAGES,_r),ze===0&&$.generateMipmaps&&k.generateMipmap(Lt),ue.unbindTexture()},this.initRenderTarget=function(D){Te.get(D).__webglFramebuffer===void 0&&de.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?de.setTextureCube(D,0):D.isData3DTexture?de.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?de.setTexture2DArray(D,0):de.setTexture2D(D,0),ue.unbindTexture()},this.resetState=function(){M=0,T=0,A=null,ue.reset(),Be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}};var kx=`varying vec2 st;
void main(){ st=uv; gl_Position=vec4(position.xy,0.,1.); }`,td=`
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
`,Vx=td+`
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
}`,Sc=td+`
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
}`,Hx=`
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
}`,Gx=`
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
}`;function nd(s){let e=s.getContext(),t=!!e.getExtension("EXT_color_buffer_float"),n=new yi(-1,1,1,-1,0,1),i=new zt(2,2),r={depthMap:{value:null},lit:{value:null},visibility:{value:null},radiance:{value:null},pixel:{value:new Le},tap:{value:new Le},view:{value:new lt},lensShift:{value:0},quality:{value:1},glow:{value:0},delta:{value:new Le}};function o(L,F={}){return new Pt({uniforms:r,vertexShader:kx,fragmentShader:L,defines:F,depthTest:!1,depthWrite:!1})}let a=o(Vx),c=o(Sc),l=o(Sc,{PACK_HDR:1}),u=o(Sc,{STREAM_HDR:0}),h=o(Sc,{STREAM_HDR:8}),d=o(Hx),m=o(Gx),g=new ft(i,a);g.frustumCulled=!1;let x,f,p,v,y,_;function b(L,F){s.setRenderTarget(L),g.material=F,s.render(g,n)}function M(){for(let L of[x,f,p,v])L?.dispose()}function T(L,F){M(),y=L,_=F,x=new Qt(L,F,{...t?{type:wn,colorSpace:qt}:{colorSpace:At},depthTexture:new is(L,F,ti)});let P=Math.min(1,Math.sqrt(96e4/(L*F))),R=Math.max(1,Math.round(L*P)),C=Math.max(1,Math.round(F*P));if(f=new Qt(R,C,{depthBuffer:!1,format:en}),t){let G=Math.min(.25,Math.sqrt(35e4/(L*F)));p=new Qt(Math.max(1,Math.round(L*G)),Math.max(1,Math.round(F*G)),{depthBuffer:!1,type:wn}),v=p.clone()}r.depthMap.value=x.depthTexture,r.lit.value=x.texture,r.visibility.value=f.texture,r.pixel.value.set(1/L,1/F),r.tap.value.set(1/R,1/C)}function A(L,F,P,R,C=!1,G){(y!==P||_!==R)&&T(P,R);let{near:Y,far:W,projectionMatrix:ie}=F;if(r.lensShift.value=ie.elements[9],r.view.value.set(Y*W/(W-Y),W/(W-Y),1/ie.elements[0],1/ie.elements[5]),s.setRenderTarget(x),s.render(L,F),r.quality.value=C?0:1,C||b(f,a),r.glow.value=0,t){b(p,d);let Se=Math.max(1,Math.max(p.width,p.height)*.004);r.radiance.value=p.texture,r.delta.value.set(Se/p.width,0),b(v,m),r.radiance.value=v.texture,r.delta.value.set(0,Se/p.height),b(p,m),r.radiance.value=p.texture,r.glow.value=.046}let q=!1;if(t&&G?.streaming){let Se=e.isEnabled(e.DITHER);Se&&e.disable(e.DITHER);try{q=G.stream(s.domElement,we=>b(null,we?h:u))}finally{Se&&e.enable(e.DITHER)}}return b(null,c),q}async function S(){if(!t||!x)throw Error("A floating-point framebuffer is required");let L=y,F=_,P=new Qt(L,F,{count:2,depthBuffer:!1});try{b(P,l),s.setRenderTarget(null);let R=Math.min(384,F),C=new Uint8Array(L*R*4),G=new Uint8Array(C.length),Y=new Uint16Array(L*F*4);for(let W=0;W<F;W+=R){let ie=Math.min(F-W,R),q=L*ie*4,Se=(we,ve)=>s.readRenderTargetPixelsAsync(P,0,W,L,ie,ve.subarray(0,q),0,we);await Promise.all([Se(0,C),Se(1,G)]);for(let we=0,ve=L*W*4;we<q;we+=4,ve+=4)Y[ve]=C[we]|C[we+1]<<8,Y[ve+1]=C[we+2]|C[we+3]<<8,Y[ve+2]=G[we]|G[we+1]<<8,Y[ve+3]=G[we+2]|G[we+3]<<8}if(Y[3]!==15360)throw Error("The HDR frame was incomplete");return{pixels:Y,width:L,height:F}}finally{P.dispose()}}function w(){M();for(let L of[a,c,l,u,h,d,m,i])L.dispose()}return{draw:A,dispose:w,pixels:S,floating:t}}var Wx=`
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
`;function id(s,e=()=>{}){let t=matchMedia("(dynamic-range: high)"),n="rgba16float",i=0,r=!1,o,a,c,l,u,h,d=!1;function m(){if(r)return;a&&a.style.visibility!=="hidden"&&(a.style.visibility="hidden");let _=l?"ready":"sdr";s.dataset.hdr!==_&&(s.dataset.hdr=_)}function g(){i++,d=!1,l=h=void 0,m(),u?.destroy(),c?.unconfigure(),a?.remove(),o?.destroy(),u=c=a=o=void 0}async function x(){if(r||(g(),!t.matches||!navigator.gpu))return;let _=i;try{let b=await navigator.gpu.requestAdapter();if(!b||_!==i)return;let M=await b.requestDevice();if(_!==i){M.destroy();return}o=M;let T=()=>{_===i&&g()};if(M.lost.then(T),M.addEventListener("uncapturederror",T),a=document.createElement("canvas"),a.setAttribute("aria-hidden","true"),a.style.cssText="position:absolute;inset:0;width:100%;height:100%;visibility:hidden;pointer-events:none",c=a.getContext("webgpu"),!c?.getConfiguration)return T();let A={device:o,format:n,toneMapping:{mode:"extended"},alphaMode:"opaque"};try{c.configure({...A,colorSpace:"srgb-linear"})}catch{c.configure({...A,colorSpace:"srgb"})}let S=c.getConfiguration();if(S?.toneMapping?.mode!=="extended"||S.format!==n)return T();let w=M.createShaderModule({code:Wx}),L=await M.createRenderPipelineAsync({layout:"auto",vertex:{module:w,entryPoint:"vertex"},fragment:{module:w,entryPoint:"fragment",targets:[{format:n}],constants:{linearOutput:S.colorSpace==="srgb-linear"?1:0}}});if(_!==i)return;let F=s.querySelector("canvas.viewport");if(!F)return T();F.after(a),l=L,d=typeof M.queue.copyExternalImageToTexture=="function",s.dataset.hdr="ready",e()}catch{_===i&&g()}}function f(_,b,M){if(!Number.isInteger(_)||!Number.isInteger(b)||Math.min(_,b)<1||Math.max(_,b)>o.limits.maxTextureDimension2D)throw Error("Invalid HDR frame size");u&&a.width===_&&a.height===b&&u.depthOrArrayLayers===M||(u?.destroy(),a.width=_,a.height=b,u=o.createTexture({size:[_,b,M],format:M===2?"rgba8unorm":n,usage:GPUTextureUsage.COPY_DST|GPUTextureUsage.TEXTURE_BINDING|(M===2?GPUTextureUsage.RENDER_ATTACHMENT:0)}),h=o.createBindGroup({layout:l.getBindGroupLayout(0),entries:[{binding:0,resource:u.createView({dimension:"2d-array"})}]}))}function p(){let _=o.createCommandEncoder(),b=_.beginRenderPass({colorAttachments:[{view:c.getCurrentTexture().createView(),loadOp:"clear",storeOp:"store",clearValue:[0,0,0,1]}]});return b.setPipeline(l),b.setBindGroup(0,h),b.draw(3),b.end(),o.queue.submit([_.finish()]),a.style.visibility!=="visible"&&(a.style.visibility="visible"),s.dataset.hdr!=="on"&&(s.dataset.hdr="on"),!0}function v(_,b){if(!l||r||!d)return!1;try{let{width:M,height:T}=_;f(M,T,2);for(let A=0;A<2;A++)b(A),o.queue.copyExternalImageToTexture({source:_},{texture:u,origin:[0,0,A],colorSpace:"srgb"},[M,T]);return p()}catch{return d=!1,m(),!1}}function y({pixels:_,width:b,height:M}){if(!l||r)return!1;if(!(_ instanceof Uint16Array)||_.length!==b*M*4)return m(),!1;try{return f(b,M,1),o.queue.writeTexture({texture:u},_,{bytesPerRow:b*8},[b,M]),p()}catch{return g(),!1}}return t.addEventListener("change",x),window.addEventListener("resize",m),x(),{present:y,stream:v,hide:m,get streaming(){return!!l&&d},get enabled(){return!!l},destroy(){r||(t.removeEventListener("change",x),window.removeEventListener("resize",m),g(),r=!0)}}}function Xx(){let s=new Float64Array(65536);for(let i=0;i<31744;++i){let r=i>>10,o=i&1023;s[i]=203*(r?(1024+o)*2**(r-25):o*2**-24),s[i+32768]=-s[i]}let e=16384,t=new Float64Array(e+2);for(let i=0;i<=e;++i){let r=((i/e)**4*1e3/1e4)**.1593017578125;t[i]=65535*((3424/4096+2413/128*r)/(1+2392/128*r))**(2523/32)}function n(i){let r=e*Math.sqrt(Math.sqrt(i/1e3)),o=Math.floor(r);return Math.round(t[o]+(t[o+1]-t[o])*(r-o))}return{light:s,code:n}}var ru=new Uint32Array(256);for(let s=0;s<256;++s){let e=s;for(let t=0;t<8;++t)e=e&1?3988292384^e>>>1:e>>>1;ru[s]=e}function fr(s,e=new Uint8Array){let t=new Uint8Array(8);new DataView(t.buffer).setUint32(0,e.length);for(let r=0;r<4;++r)t[4+r]=s.charCodeAt(r);let n=4294967295;for(let r=4;r<8;++r)n=ru[(n^t[r])&255]^n>>>8;for(let r=0;r<e.length;++r)n=ru[(n^e[r])&255]^n>>>8;let i=new Uint8Array(4);return new DataView(i.buffer).setUint32(0,~n),new Blob([t,e,i])}async function sd({pixels:s,width:e,height:t}){if(!(s instanceof Uint16Array)||!Number.isSafeInteger(e)||e<1||!Number.isSafeInteger(t)||t<1||s.length!==e*t*4)throw new Error("Expected an RGBA16F image");let n=new CompressionStream("deflate"),{light:i,code:r}=Xx(),o=1+e*6,a=t,c=0,l=0,u=performance.now(),d=new ReadableStream({async pull(v){performance.now()-u>8&&(await new Promise(M=>setTimeout(M,0)),u=performance.now());let y=Math.min(8,a),_=new Uint8Array(y*o),b=0;for(let M=0;M<y;++M){let T=--a*e*4,A=0,S=0,w=0;_[b++]=1;for(let L=0;L<e;++L,T+=4){let F=i[s[T]],P=i[s[T+1]],R=i[s[T+2]],C=Math.max(0,Math.min(1e3,.627403895935*F+.329283038378*P+.043313065687*R)),G=Math.max(0,Math.min(1e3,.069097289358*F+.919540395075*P+.011362315567*R)),Y=Math.max(0,Math.min(1e3,.016391438875*F+.088013307877*P+.895595253248*R)),W=.262700212011*C+.677998071519*G+.05930171647*Y;l=Math.max(l,W),c+=W;let ie=r(C),q=r(G),Se=r(Y);_[b++]=(ie>>>8)-(A>>>8),_[b++]=ie-A,_[b++]=(q>>>8)-(S>>>8),_[b++]=q-S,_[b++]=(Se>>>8)-(w>>>8),_[b++]=Se-w,A=ie,S=q,w=Se}}v.enqueue(_),a||v.close()}}).pipeThrough(n).getReader(),m=[];for(;;){let{done:v,value:y}=await d.read();if(v)break;y.length&&m.push(fr("IDAT",y))}let g=new DataView(new ArrayBuffer(13));g.setUint32(0,e),g.setUint32(4,t),g.setUint8(8,16),g.setUint8(9,2);let x=new DataView(new ArrayBuffer(24));[35400,14600,8500,39850,6550,2300,15635,16450].forEach((v,y)=>x.setUint16(2*y,v)),x.setUint32(16,1e3*1e4),x.setUint32(20,0);let p=new DataView(new ArrayBuffer(8));return p.setUint32(0,Math.round(l*1e4)),p.setUint32(4,Math.round(c*1e4/(e*t))),new Blob([Uint8Array.of(137,80,78,71,13,10,26,10),fr("IHDR",new Uint8Array(g.buffer)),fr("cICP",Uint8Array.of(9,16,0,1)),fr("mDCV",new Uint8Array(x.buffer)),fr("cLLI",new Uint8Array(p.buffer)),...m,fr("IEND")],{type:"image/png"})}var wi=(s,e,t)=>s+(e-s)*t,Bi=(s,e,t)=>{let n=Math.min(1,Math.max(0,(t-s)/(e-s)));return n*n*(3-2*n)},qx=(s,e,t)=>s+Math.atan2(Math.sin(e-s),Math.cos(e-s))*t;function rd(s,e,t){let{width:n,height:i}=e,r=[],o=[],a=s.background,c;s.traverse(M=>{if(M.name==="Recessed door"&&o.push(M),(M.name==="Mumbai panorama"||M.isMesh&&M.renderOrder===1&&M.material?.isShaderMaterial&&M.geometry?.parameters?.radius>20)&&(c=M),!M.isInstancedMesh)return;let T=[];for(let A=0;A<M.count;A++){let S=new nt;M.getMatrixAt(A,S);let w=S.elements,L=w[13]+(Math.abs(w[1])+Math.abs(w[5])+Math.abs(w[9]))*.5;if(L<1.33)continue;let F=2*w[13]-L;T.push({i:A,source:S,remove:F>1.39,scale:Math.max(.1,(1.37-Math.max(0,F))/(L-F))})}T.length&&(M.boundingSphere||M.computeBoundingSphere(),r.push({obj:M,edits:T}))});let l=new Vt;l.position.set(n/2,0,i/2);function u(M,T,A,S,w){let L=new ft(new sn(M,S,T),new Ft({color:w}));L.position.y=A,l.add(L)}u(n+.21,i+.21,-.264,.174,11310710),u(n+.175,i+.175,-.43,.164,3617069);let h=new ft(new zt(200,200),new Pt({uniforms:{halfWidth:{value:n/2},dusk:{value:0}},vertexShader:`varying vec2 coord;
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
 }`}));h.rotation.x=-Math.PI/2,h.position.y=-.93,l.add(h),s.add(l),l.visible=!1,l.updateMatrixWorld(!0);let d=new Ge(2372154),m=new nt,g=0;function x(M,T){if(h.material.uniforms.dusk.value=Bi(16,19.6,T),M===g)return;let A=M>0;c&&(c.visible=M<.55),l.visible=M>=.55,s.background=A?d:a;for(let{obj:S,edits:w}of r){for(let{i:L,source:F,remove:P,scale:R}of w){m.copy(F);let C=m.elements;if(P)A&&(C[13]+=240);else{let G=wi(1,Math.min(1,R),M),Y=(Math.abs(C[1])+Math.abs(C[5])+Math.abs(C[9]))*.5;C[13]-=Y*(1-G),C[1]*=G,C[5]*=G,C[9]*=G}S.setMatrixAt(L,m)}S.instanceMatrix.needsUpdate=!0}for(let S of o)S.scale.y=wi(1,.56,M),S.updateMatrixWorld(!0);(g===0||M===0||M===1)&&(t.shadowMap.needsUpdate=!0),g=M}let f,p=1.11,v;function y(M){let T=M<.89;v!==T&&(v=T,f=v?Math.PI*.5+.105:.22)}let _=(M,T)=>{f+=M*.0065,p=Math.min(1.556,Math.max(.68,p+T*.004))};function b(M,T,A,S,w,L,F){let P=M.aspect;y(P);let R=Math.tan(32*Math.PI/360),C=f-F*.185,G=p-F*.385,Y=Math.sin(C),W=Math.cos(C),ie=Math.sin(G),q=Math.cos(G),Se=innerHeight<540,we=Se?64:v?119:90,ve=Se?82:v?210:145,Ve=(ve-we)/innerHeight,We=Math.max(.38,1-(we+ve)/innerHeight),H=0;for(let ae of[-n/2-.18,n/2+.18])for(let pe of[-1,1])for(let oe of[-i/2-.52,i/2+.52]){let ue=ae*Y+oe*W,Re=ue*q+pe*ie;H=Math.max(H,Re+Math.abs(ae*W-oe*Y)/(R*P*.932),Re+Math.abs(pe*q-ue*ie)/(R*We))}let te=Bi(.28,1,A),ge=A*A*(.83+.17*A),xe=wi(1.6,.5+H*ie,ge),Pe=Bi(.12,.98,A),Ze=qx(T.yaw,C,Pe),Je=wi(1.49,G,te),k=(xe-.5)/Math.tan(Je)*Bi(.28,.6,A);M.position.set(wi(T.x,n*.5,te)+k*Math.sin(Ze),xe,wi(T.z,i*.5,te)+k*Math.cos(Ze)),M.rotation.set(wi(T.pitch-S,-Je,Bi(0,.38,A)),Ze,0,"YXZ"),M.fov=wi(w,32,Bi(.13,.97,A)),M.updateProjectionMatrix(),M.projectionMatrix.elements[9]=wi(Math.tan(S)*M.projectionMatrix.elements[5],-Ve,Bi(0,.45,A)),M.projectionMatrixInverse.copy(M.projectionMatrix).invert(),x(Bi(2.72,5.4,M.position.y),L)}return{compose:b,swing:_,section:x}}function od(s,e,t,n){let i=new sn(1,1,1),r=[];function o(a,c){let l=new Vt;l.name="Recessed door",e.add(l);function u(g,x,f,p,v,y,_){let b=new ft(i,t(g));b.position.set(x,f,p),b.scale.set(v,y,_),b.receiveShadow=!0,l.add(b)}let h=c>5;u("darkwood",0,1.169,0,1.067,2.278,.042);for(let g of[-1,1])u(h?"wood":"darkwood",-.078,1.17,g*.022,.903,2.271,.012),u("wood",.458,1.17,g*.022,.139,2.271,.012),u("brass",.38,1.17,g*.027,.006,2.271,.004),u("brass",.458,1.084,g*.03,.046,.235,.008),u("trim",.458,1.084,g*.034,.032,.214,.003),u("brass",.47,1.084,g*.036,.006,.204,.002);l.position.set(a,0,c);let[d,m]=n(a,c);r.push({group:l,centre:a,X:d,Z:m})}return s.userData.moveDoors=a=>{let c=0;for(let{group:l,centre:u,X:h,Z:d}of r){let m=Math.max(0,Math.abs(a.x-h)-.3),g=Math.hypot(3.4*m,a.z-d),x=Math.max(0,Math.min(1,(1.52-g)/.85)),f=x*x*(3-2*x)*1.106;x===1&&c++,l.position.x!==u-f&&(l.visible=x<1,l.position.x=u-f,l.updateMatrixWorld(!0))}return c},o}var Yx={view:{plan:"A1",style:"titan",name:"Titan Hideaway",level:42,credit:"LMC Architects",story:"https://www.lodhagroup.com/blogs/design-and-architecture/contemporary-lodha-home-fluid-spaces-interior-design",film:"https://www.youtube.com/watch?v=iGA30b4hh9M",palette:["#e3c4a7","#795440","#faf9f6","#8ea4ba","#435d7b","#c4a273","#faf8f5","#d5d4d2"],velvet:"#708ba7"},crest:{plan:"E1",style:"rawat",name:"World Crest",level:30,credit:"Asumi Rawat",story:"https://www.architecturaldigest.in/content/mumbai-4bhk-highrise-apartment-designed-asumi-rawat/",palette:["#f0d6ae","#845a40","#fffcf4","#adcad8","#305071","#d5ae6f","#fffdf9","#eeeae4"],velvet:"#206065"},one:{plan:"N1",style:"contours",name:"House of Contours",level:51,credit:"Shimona Bhansali",story:"https://www.lodhagroup.com/blogs/design-and-architecture/spectacular-spaces-house-of-contours-at-lodha-ciel",film:"https://www.youtube.com/watch?v=IdTJl1jaCjY",palette:["#e6c2a0","#815342","#fff1d8","#8b9071","#b76642","#bc9362","#fff5e9","#f3dfc8"],velvet:"#c98062"}};function ad(s,e){let t=Yx[s];return t?.plan===e?.code&&e?.beds===4?t:null}function Zx(){let s=new $s;s.moveTo(-.62,-.16),s.bezierCurveTo(-.71,.11,-.51,.43,-.22,.446),s.bezierCurveTo(.065,.47,.61,.28,.65,.021),s.bezierCurveTo(.715,-.3,.37,-.39,.047,-.419),s.bezierCurveTo(-.313,-.454,-.573,-.343,-.62,-.16);let e=new no(s,{depth:.032,bevelThickness:.008,bevelSize:.007,bevelSegments:4,curveSegments:20});e.rotateX(-Math.PI/2),e.center(),e.computeBoundingBox();let t=e.boundingBox.getSize(new O);return e.scale(1/t.x,1/t.y,1/t.z)}function cd({mid:s,registerShape:e,mesh:t,block:n,cyl:i,shade:r,ceramic:o,plate:a,porcelain:c,steel:l,titan:u}){e("pebble",Zx()),t("pebble","wood",s,.424,7.96,1.32,.053,.825,.09),t("pebble",u?"stone":"marble",s,.45,7.96,1.266,.01,.776,.09),r(s,7.96,1.85,1.24,.021);for(let[g,x]of[[-.426,-.14],[-.284,.242],[.412,.029]]){let f=Math.atan2(-x,g),p=.198;i("trim",s+g,.206,7.96+x,.032,.39,.032,f,p);let v=s+g+.038*Math.cos(f),y=7.96+x-.038*Math.sin(f);i("brass",v,.042,y,.034,.048,.034,f,p),i("brass",s+g-.037*Math.cos(f),.391,7.96+x+.037*Math.sin(f),.061,.022,.061),r(v,y,.194,.194,.023)}n(s,7.96,1.246,.787,.12);let d=s-.727,m=7.96-.193;i("darkwood",d,.299,m,.578,.044,.578),i("brass",d,.321,m,.564,.006,.564),i("wood",d,.325,m,.548,.006,.548),i("brass",d,.16,m,.047,.275,.047),i("brass",d,.029,m,.347,.02,.347),r(d,m,.74,.74,.021),n(d,m,.51,.51,.105),o(a,d-.064,.328,m,.173,.015,.173),i(c,d-.064,.383,m,.093,.082,.093),i("darkwood",d-.064,.4245,m,.084,.002,.084),t("handle",c,d-.119,.389,m,.071,.066,.066),i(l,d+.05,.335,m,.007,.139,.007,.16,0,Math.PI/2),t("orb",l,d+.063,.336,m+.076,.029,.008,.046,.16),r(d-.064,m,.229,.229,.33)}function ld({mid:s,mesh:e,registerShape:t,texture:n,titan:i,shade:r}){let o=new zt(1,1,88,62),a=o.attributes.position,c=o.attributes.uv,l=[],u=new Ge(i?"#789e9e":"#d1b493"),h=new Ge("#f6eddd"),d=new Ge(i?"#b7744b":"#946246"),{sin:m,cos:g,PI:x}=Math;for(let p=0;p<a.count;p++){let v=a.getX(p),y=.5-a.getY(p),_=y*(.927+.067*v+.013*g(v*15)),b=Math.min(x/2,Math.max(0,(_-.474)/.121)),M=Math.max(0,_-.474-x*.121/2),T=.029*Math.exp(-((v+.19-.138*y)**2)/.0047)*(.5+.5*g(3*y)),A=m(28*v+y*1.8+m(11*v)+.65*g(y*5+v))*.0135+m(67*v-y*3)*.0037,S=g(12*v+y*2)*.012,w=(.017+A)*(.93+.45*y)+T,L=v*(.52+.106*y)+.045*m(y*4)+.094*y,F=.454+(.121+w)*g(b)-M+S*y*y-.008*m(7*y),P=9.324-Math.min(_,.474)-(.121+w)*m(b)+.034*M;a.setXYZ(p,L/.7,(F-.39)/.52,(P-9.018)/.696),c.setXY(p,v*1.33,y*2.01);let C=y>.87&&y<.903||y>.916&&y<.943||Math.abs(v)>.475?h:y>.951&&y<.961?d:u,G=(.89+A*5)*(.93+.07*g(124*v));l.push(C.r*G,C.g*G,C.b*G)}o.computeVertexNormals(),o.setAttribute("color",new at(l,3)),t("knit",o);let f=new xt({name:"print",side:bt,vertexColors:!0,map:n("linen"),normalMap:n("weave"),shininess:5,specular:725009});f.userData={fabric:1,customFabric:!0},f.normalScale.setScalar(.48),e("knit",f,s+.029,.39,9.018,.7,.52,.696),r(s+.04,9.055,.87,.602,.574);for(let p=0;p<45;p++){let v=a.count-1-p*2,y=s+.029+a.getX(v)*.7,_=.39+a.getY(v)*.52,b=9.018+a.getZ(v)*.696,M=.051+m(p*2.71)*.011;for(let T of[-1,1])e("cyl","cloth",y+T*.0025,_-M*.46,b,.0037,M,.0037,0,T*.096+.084*g(p*3.1),.041*m(p))}}var{abs:dr,cos:zi,exp:Kx,PI:Tc,sin:ii,min:vo,max:ou,sign:Jx}=Math,ki=s=>Kx(-s*s),wc=(s,e)=>Jx(s)*dr(s)**e;function hd(){let s=[],e=[],t=[],n=[];function i(o,a,c,l=!1){let u=s.length/3;for(let h=0;h<=a;h++)for(let d=0;d<=o;d++){let[m,g,x,f,p,v,y]=c(d/o,h/a,d,h);if(s.push(m,g,x),e.push(f.r*p,f.g*p,f.b*p),t.push(v,y),!d||!h)continue;let _=u+h*(o+1)+d,b=_-o-1,M=b-1,T=_-1;l?n.push(M,T,b,b,T,_):n.push(M,b,T,b,_,T)}}function r(){let o=new Dt;return o.setAttribute("position",new at(s,3)),o.setAttribute("color",new at(e,3)),o.setAttribute("uv",new at(t,2)),o.setIndex(n),o.computeVertexNormals(),o}return{panel:i,finish:r}}function $x(s,e){let t=hd(),n=e?104:72,i=e?40:28;t.panel(n,i,(a,c,l,u)=>{let h=4.62*(a-.5),d=vo(1,vo(a,1-a)*16),m=Math.sqrt(1-(1-d)**2),g=c*Tc*2,x=-wc(zi(g),.64),f=wc(ii(g),.46),p=.644+.182*ki(h/1.15),v=.125+.021*x*m,y=(v+p)*.5+(p-v)*.5*f*(.69+.31*m),_=(.003*zi(33*h+5*f)+.0019*ii(58*h-4*f))*ki((y-.455)/.126),b=ki((dr(h)-1.04)/.034),M=.367+(.081-.006*b)*m*x+.018*f+_,T=u===i/4+1,A=(1-.32*b-.19*ki((y-.42)/.048)*ou(0,-x))*(T?.67:1);return[ii(h)*M,y,-zi(h)*M*.941,s,A,h*1.15,c*2.84]});let r=[[0,.102,.55],[.8,.103,.59],[.88,.114,.67],[.935,.132,.76],[.98,.16,.88],[1,.217,1],[1,.251,.98],[.997,.274,.9],[.988,.288,.66],[.978,.291,.43],[.998,.295,.85],[1,.3,1],[.997,.306,.9],[.98,.31,.68],[.995,.327,.93],[1,.354,1],[.986,.39,1],[.955,.413,1],[.9,.431,1],[.79,.443,1],[.69,.449,1],[.52,.45,1],[.36,.446,1],[.18,.445,1],[0,.444,1]];t.panel(n,r.length-1,(a,c,l,u)=>{let[h,d,m]=r[u],g=2*Tc*a,x=(.002*ii(22*g+.8)+.0013*zi(39*g))*ki((h-.86)/.13),f=wc(ii(g),.82)*h*.327,p=-wc(zi(g),.86)*h*.351+.061,v=ou(0,vo(1,(Math.hypot(f,p)-.21)*9))*ou(0,vo(1,1.5-6*p));return[f,d+x,p,s,m*(1-.37*v),f*3,(p+1.07*d)*3]},!0);let o=t.finish();return o.translate(0,-.466,0),o.scale(1/.91,1/.73,1/.85),o}function ud(s,e,t,n){let i=hd(),r=n?36:24;for(let o of[-1,1])i.panel(r,r,(a,c,l,u)=>{let h=ii(Tc*(a-.5)),d=ii(Tc*(c-.5)),m=1-h*h,g=1-d*d,x=t?1.8:.25,f=vo(l,u,r-l,r-u),p=(m*g)**.37,v=f===1,y=m*d**6*ii(18*h+x+6*d)+g*h**6*zi(16*d+x-5*h),_=ki((h+.13*g-.19)/.144)*ki((d-.92)/.33)*(t?.32:.75),b=p*(.496-.039*d+.108*y-.174*_),M=h*(.478+.021*d*d-.037*(h*d)**6)+.006*y,T=d*(.464+.036*h*h-.042*(h*d)**6)+.017*ii(4*h+x)-.065*_,A=o*(v?.026:b)+.037*zi(3*h+d)+.027*y,S=t&&(dr(dr(h)-.707)<.045||dr(dr(h)-.866)<.033),w=(1+.14*y-.33*_-.23*ki((d+1)/.43))*(f===2?.69:1);return[M,T,A,v||S?e:s,w,.72*h,(t?.42:.71)*d]},o<0);return i.finish()}function fd({mesh:s,registerShape:e,cyl:t,shade:n,texture:i,ultra:r,titan:o,umber:a,jade:c}){let l=new xt({name:"print",map:i("linen"),normalMap:i("weave"),side:bt,vertexColors:!0,specular:1117706,shininess:7});l.normalScale.setScalar(.62),l.userData={fabric:1,customFabric:!0};let u=new Ge("#fff2d8"),h=new Ge(o?"#cc8152":a?"#d9bda0":c?"#c99456":"#bc6b48"),d=new Ge(o?"#78a7a7":c?"#709690":"#925437");e("lumbar",ud(u,h,!0,r));function m(x,f){e("tailored",ud(d,u,!1,r));for(let p of[-1,1]){let v=p>0,y=x+p*(f/2-.504);s("tailored",l,y,c?.735:.749,v?9.244:9.269,.478,.482,.239,.387*p,v?-.177:.114,.334),s("lumbar",l,y-p*(v?.151:.113),.662,v?9.058:9.089,.414,.275,.177,.289*p,v?.046:-.094,.285)}}function g(x,f){e("barrel",$x(h,r));let p=-2.14;s("barrel",l,x,.466,f,.91,.73,.85,p),s("lumbar",l,x-.179*ii(p),.578,f-.179*zi(p),.393,.315,.165,p+.066,.034,-.285),t("darkwood",x,.059,f,.532,.084,.532),t("brass",x,.09,f,.537,.014,.537),t("trim",x,.105,f,.511,.021,.511),n(x,f,1.38,1.29,.023),n(x,f,.851,.851,.026)}return{chair:g,pillows:m}}function dd({w:s,k:e,kw:t,box:n,round:i,cyl:r,orb:o,mesh:a,registerShape:c,shade:l,steel:u,enamel:h,porcelain:d,ceramic:m,plate:g,bowl:x,plant:f,study:p,mirrorX:v=1,mirrorZ:y=1}){let _=Math.PI,b=(H,te,ge,xe,Pe)=>r(u,H,te,ge,xe,Pe,xe,0,_/2),M=new Ft({color:12118268}),T=new xt({color:1118996,shininess:88,specular:6580336}),A=new xt({color:1844526,opacity:.58,transparent:!0,depthWrite:!1,specular:9210760,shininess:90});A.userData.sheen=.46,T.userData.sheen=.51;let S=p?.style==="contours"?"brass":u;function w(H,te,ge,xe,Pe){let Ze=[63,6,91,79,102,109,125,7,127,111],Je=[[0,1],[.5,.5],[.5,-.5],[0,-1],[-.5,-.5],[-.5,.5],[0,0]],k=oe=>oe*Pe,ae=[...xe].map(oe=>oe===":"?.68:1.48),pe=-ae.reduce((oe,ue)=>oe+ue,0)/2;for(let oe=0;oe<xe.length;oe++){let ue=xe[oe],Re=pe+ae[oe]/2,Te=(de,He,je,U)=>n(M,H,te+k(He),ge+k(de+Re)*v*y,.0016,k(U),k(je));if(ue===":")for(let de of[-1,1])Te(0,de*.42,.18,.18);else Je.forEach(([de,He],je)=>{Ze[ue]&1<<je&&Te(de,He,de?.14:.85,de?.85:.14)});pe+=ae[oe]}}let L=6.447,F=e-.327;n(h,e+.03,.519,L,.44,.742,.566);for(let H of[-1,1])n(T,F+.063,.466,L+H*.251,.155,.545,.035),n(u,F,.492,L+H*.262,.023,.699,.021);for(let H of[.182,.74])n(h,F+.05,H,L,.18,.112,.528);for(let H of[.333,.464,.595]){n(u,F+.062,H,L,.007,.007,.458);for(let te of[-1,1])n(u,F+.112,H,L+te*.227,.105,.007,.007)}n(A,F-.008,.451,L,.012,.402,.462);for(let H of[-1,1])n(T,F-.008,.451,L+H*.245,.013,.475,.032),n(T,F-.008,.451+H*.216,L,.013,.046,.473),n(u,F-.034,.663,L+H*.208,.046,.022,.022);r(u,F-.058,.663,L,.025,.477,.025,0,0,_/2),n(u,F-.003,.72,L,.025,.045,.515);for(let H=0;H<3;H++)n(h,F-.017,.705+.014*H,L,.004,.007,.471);n(T,F,.821,L,.027,.126,.535),w(F-.016,.822,L,"12:36",.016);for(let H of[-1,1]){let te=L+H*.182;b(F-.028,.82,te,.062,.033),r(h,F-.045,.82,te,.051,.004,.051,0,_/2),n("brass",F-.048,.838,te,.003,.015,.003);for(let ge=-5;ge<=5;ge++){let xe=ge*_/7;n(u,F-.015,.82+.042*Math.cos(xe),te+.042*Math.sin(xe),.002,.007,.002,0,0,xe)}}n(u,e,.952,L,.535,.01,.566),n(T,e,.958,L,.528,.008,.559);for(let H of[-1,1])for(let te of[-1,1]){let ge=e+.024+H*.112,xe=L+te*.126,Pe=H===te?.202:.172;a("relief",u,ge,.9625,xe,Pe,Pe,.067,0,0,_/2);for(let Ze of[0,_/2])n(u,ge,.963,xe,.025,8e-4,.0014,Ze)}for(let H=0;H<7;H++)n(u,e-.235,.963,L+(H-3)*.027,.0025,.001,.014);let P=e-.088,R=L+.126;r(h,P,.969,R,.18,.014,.18),r(u,P,1.032,R,.19,.118,.19);for(let H of[.981,1.092])r(u,P,H,R,.198,.007,.198);r(T,P,1.1,R,.19,.009,.19),o(A,P,1.102,R,.194,.048,.194),r(u,P,1.131,R,.022,.026,.022),i(h,P,1.147,R,.066,.018,.034);for(let H of[-1,1])a("handle",u,P,1.055,R+H*.105,.057,.068,.054,_/2);n(u,s-.371,1.716,L,.565,.101,.588),n(T,s-.655,1.723,L,.009,.067,.556);for(let H=0;H<5;H++)b(s-.661,1.719,L+.076+.032*H,.014,.006);for(let H=0;H<8;H++)n(h,s-.195-.031*H,1.664,L,.021,.003,.436);n("light",s-.514,1.663,L,.063,.014,.465);for(let H=0;H<6;H++)n(T,e-.365,.039+H*.0066,7.123,.01,.003,.604);w(e-.446,1.683,7.243,"04",.015),w(e-.446,1.622,7.243,"18",.012),n(M,e-.446,1.622,7.243-.03*v*y,.002,.002,.01),n(u,e-.446,1.652,7.243,.002,.001,.116);let C=5.284;for(let[H,te]of[[4.405,C-.232],[C+.232,6.745]])n("stone",e,.919,(H+te)/2,.699,.056,te-H);for(let H of[-1,1])n("stone",e+H*.27725,.919,C,.1445,.056,.464),n(u,e+H*.206,.858,C,.009,.186,.47),n(u,e,.858,C+H*.232,.411,.186,.007),n(u,e+H*.21,.95,C,.02,.006,.482),n(u,e,.95,C+H*.235,.403,.006,.015);n(u,e,.762,C,.407,.012,.461),r(h,e+.067,.77,C,.096,.007,.096),r(u,e+.067,.774,C,.081,.004,.081);for(let H=0;H<12;H++){let te=2*_*H/12;n(h,e+.067+.029*Math.sin(te),.7763,C+.029*Math.cos(te),.005,9e-4,.017,te)}let G=p?.style==="rawat"?"#e8dfd1":p?.style==="titan"?"#657787":"wood";n(G,e-.263,.503,C,.046,.767,.574),n("brass",e-.312,.832,C,.054,.014,.3);let Y=e+.252;r(S,Y,.955,C,.071,.016,.071),r(S,Y,1.034,C,.049,.151,.049);let W=new Kn([[.106,0],[.227,0],[.295,-.017],[.326,-.057],[.336,-.104],[.323,-.154],[.285,-.193],[.239,-.2]].map(([H,te])=>new O((te+.1)/.357,H/.357-.5,0)));c("spout",new mi(W,30,.012/.357,12)),a("spout",S,Y-.1,.947+.1785,C,.357,.357,.357),r(S,Y-.2,1.174,C,.034,.058,.034),r(h,Y-.2,1.144,C,.029,.004,.029),r(S,Y,1.041,C+.032,.04,.048,.04,0,0,_/2),r(S,Y-.016,1.084,C+.053,.01,.11,.01,0,.35);for(let H of[4.69,6.022]){i(d,e+.29,1.263,H,.012,.091,.135);for(let te of[-.031,.031])for(let[ge,xe]of[[.014,0],[-.011,-.012],[-.011,.012]])r(h,e+.282,1.263+ge,H+te+xe,.007,.005,.007,0,_/2)}f(e+.05,4.619,.49,.948),r(h,e-.044,1.016,4.84,.079,.138,.079),r("brass",e-.044,1.103,4.84,.025,.041,.025),n("brass",e-.044,1.124,4.87,.013,.013,.074),l(e-.044,4.84,.139,.139,.949),i("wood",e+.212,1.14,5.791,.035,.392,.335,0,-.142),i("wood",e+.236,1.367,5.791,.03,.126,.058,0,-.142),r(h,e+.219,1.401,5.791,.022,.002,.022,0,_/2);for(let H=0;H<3;H++){let te=5.642+H*.148,ge=[.165,.205,.228][H],xe=e-.051+.014*Math.sin(H*3.71);l(xe,te,.207,.207,.949),r(d,xe,.947+ge/2,te,.115,ge,.115),r("wood",xe,.957+ge,te,.118,.02,.118),r("brass",xe,.973+ge,te,.036,.014,.036),r("brass",xe,.972,te,.116,.004,.116)}if(t<=3)return;let ie=s-2.452,q=ie-.032,Se=6.395;l(ie,6.39,.566,.343,.962),l(q,Se,.193,.196,.988),m(g,q,.987,Se,.175,.012,.175),m(x,q,.993,Se,.098,.092,.098),a("handle",d,q,1.043,Se+.053,.062,.059,.06,_/2),r("#87401d",q,1.074,Se,.09,.003,.09),r("#ca8752",q,1.076,Se,.083,.002,.083);for(let H=0;H<5;H++)for(let te of[-1,1])a("leaf",d,q+.015-.007*H,1.077,Se+te*.009,.014+H*.004,7e-4,.008,-te*.58);r(u,ie+.094,1,6.371,.005,.163,.005,0,0,_/2),o(u,ie+.094,1,6.458,.03,.009,.048);let we=new zt(1,1,38,54),ve=we.attributes.position,Ve=[];for(let H=0;H<ve.count;H++){let te=ve.getX(H),ge=.5-ve.getY(H),xe=ge*.596,Pe=Math.sin(22*te+.17*Math.sin(ge*8))*.006+Math.sin(48*te+1.3)*.002,Ze=Math.max(0,Math.min(_/2,(xe-.266)/.023)),Je=.025+Pe,k=.266-Math.min(.266,xe)-Math.sin(Ze)*Je,ae=Math.cos(Ze)*Je-Math.max(0,xe-.266-.023*_/2)*(1-.024*Math.cos(21*te));ve.setXYZ(H,k/.33-.36,ae/.36+.356,te);let oe=[3,6,32,35].includes(H%39)?[.026,.08,.125]:[.97,.887,.773],ue=ge<.04||ge>.96||Math.abs(te)>.476?.76:1;Ve.push(...oe.map(Re=>Re*ue))}we.computeVertexNormals(),we.setAttribute("color",new at(Ve,3)),c("teaTowel",we);let We=new xt({vertexColors:!0,side:bt,shininess:4});We.userData={fabric:1,customFabric:!0},a("teaTowel",We,ie-.405+.36*.33,.945-.356*.36,5.66,.33,.36,.226),l(ie-.286,5.66,.38,.312,.962)}var yo=new O;function Nn(s,e,t,n,i,r){let o=2*Math.PI*i/4,a=Math.max(r-2*i,0),c=Math.PI/4;yo.copy(e),yo[n]=0,yo.normalize();let l=.5*o/(o+a),u=1-yo.angleTo(s)/c;return Math.sign(yo[t])===1?u*l:a/(o+a)+l+l*(1-u)}var pr=class s extends sn{constructor(e=1,t=1,n=1,i=2,r=.1){let o=i*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new O,l=new O,u=new O(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,m=this.attributes.uv.array,g=h.length/6,x=new O,f=.5/o;for(let p=0,v=0;p<h.length;p+=3,v+=2)switch(c.fromArray(h,p),l.copy(c),l.x-=Math.sign(l.x)*f,l.y-=Math.sign(l.y)*f,l.z-=Math.sign(l.z)*f,l.normalize(),h[p+0]=u.x*Math.sign(c.x)+l.x*r,h[p+1]=u.y*Math.sign(c.y)+l.y*r,h[p+2]=u.z*Math.sign(c.z)+l.z*r,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/g)){case 0:x.set(1,0,0),m[v+0]=Nn(x,l,"z","y",r,n),m[v+1]=1-Nn(x,l,"y","z",r,t);break;case 1:x.set(-1,0,0),m[v+0]=1-Nn(x,l,"z","y",r,n),m[v+1]=1-Nn(x,l,"y","z",r,t);break;case 2:x.set(0,1,0),m[v+0]=1-Nn(x,l,"x","z",r,e),m[v+1]=Nn(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),m[v+0]=1-Nn(x,l,"x","z",r,e),m[v+1]=1-Nn(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),m[v+0]=1-Nn(x,l,"x","y",r,e),m[v+1]=1-Nn(x,l,"y","x",r,t);break;case 5:x.set(0,0,-1),m[v+0]=Nn(x,l,"x","y",r,e),m[v+1]=1-Nn(x,l,"y","x",r,t);break}}static fromJSON(e){return new s(e.width,e.height,e.depth,e.segments,e.radius)}};function pd(s,e,t,n){let i=[[e>16?4.92:3.51,1.38,7.22],[e-1.4,1.49,5.84],[3.65,1.54,2.35]],r={sittingMap:{value:null},cookingMap:{value:null},suiteMap:{value:null},planWidth:{value:e},captured:{value:!1}},o=[],a=["sittingMap","cookingMap","suiteMap"];function c(){for(let u of a)r[u].value=null;r.captured.value=!1;for(let u of o)u.dispose();o.length=0}function l(u){if(r.captured.value)return;let h=u.getRenderTarget();try{for(let[d,m,g]of i){let[x,f]=t(d,g),p=new Hs(n?128:64,{type:wn,generateMipmaps:!0,minFilter:fn});o.push(p);let v=new Vs(.045,125,p);v.position.set(x,m,f),v.update(u,s)}a.forEach((d,m)=>{r[d].value=o[m].texture}),r.captured.value=!0}catch(d){c(),console.warn("Room reflections unavailable",d)}finally{u.setRenderTarget(h)}}return{uniforms:r,bake:l,reset:c}}var md=`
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
`,gd=`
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
`;function xd(s,e,t,n,i,r,o){let a=Math.floor(s/2),c=Math.floor(e/2),l=Math.floor(t/2),u=a*c,h=u*l,d=2/n,m=new Uint8ClampedArray(4*h),g=new Float32Array(h),x=new Float32Array(h),f=R=>(R+.5)*d-.5,p=R=>Math.round((R+.5)/d);for(let R=0;R<l;R++)for(let C=0;C<c;C++){let G=2*s*(C+e*R),Y=a*C+u*R;for(let W=0;W<a;W++,G+=2,Y++){let ie=G+s*e,q=(i[G]+i[G+1+s]+i[ie+1]+i[ie+s])/1020;g[Y]=Math.max(.04,1-1.45*q),m[Y*4+2]=255*q}}function v(R,C,G,Y,W,ie){for(let q=1;q<C-1;q++){let Se=Math.exp(-.128*q*d);for(let we=1;we<G-1;we++){let ve=f(we);if(!(R===0?ve>4&&ve<10:ve>0))continue;let We=q*Y+we*W+a;for(let H=1;H<c-1;H++,We+=a){let te=We-Y,ge=q===1?f(H)>ie&&f(H)<3.1?1:0:.36*x[te]+.16*(x[te-a]+x[te+a]+x[te-W]+x[te+W]);m[We*4+R]=255*Se*ge,x[We]=ge*g[We]}}}x.fill(0)}v(0,a,l,1,u,0),v(1,l,a,u,1,.5);let y=new Float32Array(h),_=o.y/-o.x,b=o.z/o.x;for(let R=1;R<a-1;R++){let C=f(R);if(!(C<0))for(let G=1;G<l-1;G++){let Y=f(G);if(Y<0)continue;let W=C*b<Y;if(W&&Y-C*b<4)continue;let ie=W?C:Y/b;for(let q=1;q<c-1;q++){let Se=f(q);if(Se<-.18)continue;let we=Se+ie*_;if(we>3.1)break;if(!W&&we<.5)continue;let ve=R+a*q+u*G,Ve=ve-1,We=ie<d?1:(1-b)*((1-_)*x[Ve]+_*x[Ve+a])+b*((1-_)*x[Ve-u]+_*x[Ve-u+a]),H=We*(1-g[ve]);x[ve]=We-H,y[Ve+a]+=H*(Se<.31?1:.56)}}}let M=new Float32Array(h),T=y,A=x;A.fill(0);for(let R=0;R<9;R++){for(let G=1;G<l-1;G++){let Y=u*(G+1)-a;for(let W=G*u+a;W<Y;W++){let ie=T[W-1]+T[W+1]+T[W-a]+T[W+a]+T[W-u]+T[W+u],q=(.16*T[W]+.14*ie)*(.46+.54*g[W]);A[W]=q,R>=2&&(M[W]+=q)}}let C=T;T=A,A=C}let S=new Uint8ClampedArray(h);for(let R=0;R<h;R++)S[R]=Math.min(51,M[R]*49);let w=new Gt,L=new Gt(new O(-.5,-.5,-.5),new O(.5,.5,.5));for(let{mat:R,shape:C,matrices:G}of r.values()){let Y=R.name==="opal";if(!(!Y&&R.name!=="light"))for(let W of G){w.copy(L).applyMatrix4(W);let{min:ie,max:q}=w,Se=Math.max(q.x-ie.x,q.z-ie.z,q.y-ie.y)>.43,we=!Y&&C==="cyl"&&ie.y>3;if(!Se&&!we&&!Y)continue;let ve=Se?1.52:we?2.38:1.64,Ve=Se?2.23:we?.58:1.42,We=Math.max(0,p(ie.x-ve)),H=Math.min(a,p(q.x+ve)),te=Math.max(0,p(ie.y-ve)),ge=Math.min(c,p(q.y+ve)),xe=Math.max(0,p(ie.z-ve)),Pe=Math.min(l,p(q.z+ve));for(let Ze=xe;Ze<Pe;Ze++){let Je=Math.max(ie.z-f(Ze),f(Ze)-q.z,0);for(let k=te;k<ge;k++){let ae=Math.max(ie.y-f(k),f(k)-q.y,0),pe=ae*ae+Je*Je;if(pe>=ve*ve)continue;let ue=(we||Se&&q.y-ie.y<.1&&(ie.y>2.7||ie.y<1.86))&&f(k)>q.y?.06:1;for(let Re=We;Re<H;Re++){let Te=Math.max(ie.x-f(Re),f(Re)-q.x,0),de=Te*Te+pe,He=Math.max(0,1-de/(ve*ve)),je=1+de*(Se?16:we?2.7:6),U=we?Math.min(1,ae*ae/(de+.003)):1;m[(Re+a*k+u*Ze)*4+3]+=81*Ve*ue*He*He*U*U/je}}}}}let F=new di(new Uint8Array(m.buffer),a,c,l),P=new di(new Uint8Array(S.buffer),a,c,l);P.format=Oi;for(let R of[F,P])R.minFilter=R.magFilter=Ht,R.unpackAlignment=1,R.needsUpdate=!0;return{texture:F,solar:P,scale:new O(1/(d*a),1/(d*c),1/(d*l))}}function _d(s){let e={value:new lt(0,0,1,1)},t={value:new O(1,1,1)},n={value:new O(1,1,1)},i=new O(1,1,1),r=new O(1,1,1),o=ar.smoothstep;function a(u){let h=u.bake;u.bake=d=>{u.uniforms.captured.value||(r.copy(i),n.value.setScalar(1),h(d))}}function c({root:u,sun:h,amb:d,batches:m}){let g=h.color.clone(),x=new Ge(1,.49,.206),f=h.position.clone().sub(h.target.position),p=d.color.clone(),v=d.groundColor.clone(),y=u.children.filter(A=>A.isPointLight).map(A=>[A,A.intensity]),_=new Map;for(let{mat:A,shape:S}of m.values())(A.name==="opal"||A.name==="light"||S==="pleats"||A.emissive?.getHex())&&_.set(A,{base:A.color?.clone(),radiance:A.emissiveIntensity});let b=14,M=!0;function T(A=14,S=!0){if(A=ar.clamp(Number.isFinite(+A)?+A:14,14,20),A===b&&S===M)return;let w=o(A,14,18.56),L=o(A,17.2,19.7),F=o(A,14.2,18.06)*(1-o(A,18.06,19.72)),P=1-o(A,17.1,18.6),R=S?1+.47*L:0;e.value.set(F,L,R,P);let C=t.value.set((1-.19*F)*(1-L)+.024*L,(1-.43*F)*(1-L)+.049*L,(1-.67*F)*(1-L)+.102*L);i.copy(C).multiplyScalar(.74).addScaledVector(l,R*.26),n.value.copy(i).divide(r),A!==b&&(h.position.copy(f),h.position.y*=1-.81*w,h.position.add(h.target.position),h.updateMatrixWorld(!0),h.intensity=9.25*P,h.color.copy(g).lerp(x,F),s.userData.dirtyShadows=!0),d.color.copy(p),d.groundColor.copy(v);let G=S?.23*L:0;for(let Y of[d.color,d.groundColor])Y.r=Y.r*C.x+G,Y.g=Y.g*C.y+G*.68,Y.b=Y.b*C.z+G*.41;for(let[Y,W]of y)Y.intensity=R*W;for(let[Y,{base:W,radiance:ie}]of _)Y.name==="opal"?Y.uniforms.lampRadiance.value=S?2.78*R:.14*(1-.9*L):Y.isMeshBasicMaterial?S?Y.color.copy(W).multiplyScalar(R):Y.color.setRGB(C.x,C.y,C.z).multiplyScalar(Y.name==="light"?.086:.21):Y.emissiveIntensity=ie*R;b=A,M=S}return s.userData.setLight=T,T}let l=new O(1,.78,.56);return i.copy(l).multiplyScalar(.26).addScalar(.74),{uniforms:{cycle:e,windowLight:t,roomScale:n},trackCapture:a,bind:c}}var vd=`
  uniform vec4 cycle;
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
    city+=bulb*lit*(.41+rand*.83);
    return mix(view,city,cycle.y);
  }`;function jx(s,e,t,n,i,r){let o=Math.min(12,176/(Math.max(s,e)+1)),a=Math.ceil((s+1)*o),c=Math.ceil((e+1)*o),l=Math.ceil(5.7*o),u=a*l,h=new Uint8Array(u*c),d=new Uint8Array(h.length),m=new O(o/a,o/l,o/c),g=new Gt,x=new Gt(new O(-.5,-.5,-.5),new O(.5,.5,.5)),f=_=>Math.round((_+.5)*o);for(let{shape:_,mat:b,matrices:M}of t.values()){if(_==="leaf"||b.transparent||b.isMeshBasicMaterial)continue;let T=b.userData?.customFabric?_.startsWith("quilt")?48:94:_==="cushion"||_==="pot"||_==="drape"||_==="orb"?128:_==="proxy"?182:255;for(let A of M){g.copy(x).applyMatrix4(A);let{min:S,max:w}=g;if((w.x-S.x)*(w.z-S.z)*(w.y-S.y)<.0012)continue;let L=Math.max(0,f(S.x)),F=Math.min(a,f(w.x)),P=Math.max(0,f(S.y)),R=Math.min(l,f(w.y)),C=Math.max(0,f(S.z)),G=Math.min(c,f(w.z));if(!(L>=F))for(let Y=C;Y<G;Y++)for(let W=P;W<R;W++){let ie=W*a+Y*u;h.fill(T,ie+L,ie+F)}}}function p(_,b,M){let T=_.length-2*M;for(let A=M*2;A<T;A++)b[A]=_[A-2*M]+4*_[A-M]+6*_[A]+4*_[A+M]+_[A+2*M]+8>>4}p(h,d,1),p(d,h,a),p(h,d,u);let v=d;if(n.length){v=new Uint8ClampedArray(h.length*4),v.fill(128);for(let _=0;_<h.length;_++)v[_*4]=d[_];for(let{x:_,y:b,z:M,k:T,range:A}of n){let S=Math.min(3.8,A),w=Math.max(0,f(_-S)),L=Math.min(a,f(_+S)),F=Math.max(0,f(M-S)),P=Math.min(c,f(M+S)),R=64*.6*T/Math.PI;for(let C=F;C<P;C++){let G=M+.5-(C+.5)/o;for(let Y=0;Y<l;Y++){let W=b+.5-(Y+.5)/o,ie=W*W+G*G+.11;if(ie>=S*S)continue;let q=(C*u+Y*a+w)*4;for(let Se=w;Se<L;Se++,q+=4){let we=_+.5-(Se+.5)/o,ve=we*we+ie;if(ve>=S*S)continue;let Ve=1-ve*ve/S**4,We=R*Ve*Ve/(ve*Math.sqrt(ve));v[q+1]+=we*We,v[q+2]+=W*We,v[q+3]+=G*We}}}}}let y=new di(new Uint8Array(v.buffer),a,l,c);return y.format=n.length?en:Oi,y.minFilter=y.magFilter=Ht,y.unpackAlignment=1,y.needsUpdate=!0,{texture:y,scale:m,light:i&&xd(a,l,c,o,d,t,r)}}function Qx(s,e,t,n,i=!1){let{fabric:r,panel:o,pitch:a,micro:c}=s.userData,l=s.userData.sheen??(n&&s.shininess>35?.2:0),u=e.probes&&l>.065&&!o;s.onBeforeCompile=h=>{u&&(Object.assign(h.uniforms,e.probes.uniforms),h.uniforms.metal={value:s.userData.metal||0}),h.uniforms.contactMap={value:e.texture},h.uniforms.volumeScale={value:e.scale},h.uniforms.mirror={value:t},h.uniforms.planOrigin={value:e.origin},e.light&&(Object.assign(h.uniforms,e.study.uniforms),h.uniforms.apertureMap={value:e.light.texture},h.uniforms.solarMap={value:e.light.solar},h.uniforms.apertureScale={value:e.light.scale}),c&&(h.uniforms.microMap={value:c}),h.uniforms.surface={value:new lt(r||0,o||0,a||1,l||0)};let d=`
      varying vec3 localPoint;
      varying vec3 objectScale;
      varying vec3 surfacePoint;
      uniform vec4 surface;
      uniform vec3 planOrigin;
      uniform vec3 mirror;
    `;h.vertexShader=d+h.vertexShader.replace("#include <begin_vertex>",`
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
    `),h.fragmentShader=d+`
      uniform highp sampler3D contactMap;
      uniform vec3 volumeScale;
      ${u?md:""}
      ${n?"uniform highp sampler3D apertureMap, solarMap; uniform vec3 apertureScale, roomScale, windowLight; uniform vec4 cycle;":""}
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
      ${u?gd:""}
      // Keep linear radiance intact until the display or export transform.
      `:""}
      #include <opaque_fragment>
    `)},s.customProgramCacheKey=()=>(n?"world-interior":"base-interior")+(i?"-uv":"")+(s.userData.slate?"-slate":"")+(u?"-reflection":"")+(c?"-grain":"")+(r?"-soft":"")}function mr(s,e,t,n,i){let r=new Vt;s.add(r);let{u:o,media:a}=n,c=o&&n.estate,l=c&&_d(s);l&&(s.userData.daylight=l.uniforms);let u=c&&o.style,h=n.study,d=o?.sides[0]==="east"?-1:1,m=o?.sides[1]==="south"?-1:1;r.scale.set(d,1,m),r.position.set(d<0?e:0,0,m<0?t:0);let g=(B,z)=>[d<0?e-B:B,m<0?t-z:z],x={},f=[],p=new Map,v=new Map,y=new Map,_=new Rt,b={box:new sn,round:new pr(1,1,1,c?2:3,.18),cushion:new sn(1,1,1,20,20,2),orb:new Ln(.5,32,18),cyl:new Zn(.5,.5,1,c?24:32),pot:new Zn(.5,.36,1,32),leaf:new Ln(.5,8,7)};if(c){let B=b.drape=new sn(1,1,1,1,6,66),z=B.attributes.position;for(let V=0;V<z.count;V++){let[Z,re,ce]=[z.getX(V),z.getY(V),z.getZ(V)],ne=.5-re,me=11*Math.PI*ce+.24*Math.sin(21*ce+ne*2),Ue=.33*Math.cos(me)+.075*Math.cos(2*me+.7);z.setXYZ(V,Z*.08+Ue*(.85+ne*.26),re+.004*ne*ne*Math.sin(me),ce*(.86+ne*.14))}B.computeVertexNormals()}let M=b.cushion.attributes.position;for(let B=0;B<M.count;B++){let z=M.getX(B),V=M.getY(B),Z=M.getZ(B),re=1-4*z*z,ce=1-4*V*V,ne=.07*(1-re*ce)*(Math.sin(36*z+8*V)*re+Math.sin(30*V+5*z)*ce),me=.11+.89*Math.pow(re*ce,.49);M.setXYZ(B,z*(1-.095*ce),V*(1-.103*re),Z*me*(1+ne))}b.cushion.computeVertexNormals();let T=b.leaf.attributes.position;for(let B=0;B<T.count;B++){let z=T.getX(B),V=T.getY(B),Z=T.getZ(B);T.setXYZ(B,z*(.98-.45*V),V,Z+1.3*Math.abs(z)+2.7*V*V-.4)}b.leaf.computeVertexNormals();function A(B,z=a[B]?.file){var V;if(!v.has(B)){let Z=B==="weave"||B==="grain",re=n.ultra?4096:1536,ce=c&&(B==="stone"||B==="marble");ce&&(z="media/light/"+(B==="stone"?"calacatta":"noir")+"-"+re+".webp"),(Z||c&&B==="linen")&&(z="media/light/"+B+".webp");let ne=(V=s.userData).mapsPending||(V.mapsPending=[]),me;ne.push(new Promise(Be=>{me=Be}));let Ue=()=>{me(),i()},De=new vi().load(z,Ue,void 0,Ue);De.colorSpace=Z?Tn:At,De.anisotropy=Z?2:n.ultra?8:4,["oak","linen","marble","stone"].includes(B)&&(De.wrapS=De.wrapT=Ui),["plaster","veneer","planks"].includes(B)&&(De.wrapS=De.wrapT=un),(Z||ce||c&&B==="linen")&&(De.wrapS=De.wrapT=un),v.set(B,De)}return v.get(B)}let S=a.veneer?"veneer":"oak",w={wood:[a.veneer?"#e2c5b1":"#f6eee4",S,1.84,.115],darkwood:["#896248",S,1.84,.09],floorboards:["#f5ece5",a.planks?"planks":"oak",2.75,.15],stone:["#f7f6f5","stone",2.35,.16],marble:["#f9f3ee","marble",1.45,.25],cloth:["#fffaf5","linen",.68],sage:["#91a992","linen",.68],rust:["#cd7148","linen",.68],brass:["#b38b57",null,1,.68],white:["#f1eeeb",a.plaster?"plaster":null,2.3],trim:["#2e2928",null,1,.12],glass:["#95bdca",null,1,.68]};if(c){let B={one:["#c5a28d","#724b3c","#fbf6ed","#607676","#c18b4e","#c9a35e","#fff8ed","#efe8e0"],view:["#fff1de","#9e846f","#f7fcff","#668ca6","#465474","#bca47d","#f1f6fa","#e2eef7"],crest:["#d0bfa7","#584841","#fff6e4","#548972","#c97054","#bf8354","#f6efe0","#f3e9da"],sand:["#fae6cd","#805846","#fff6e6","#968775","#c5714b","#c69f6c","#fff8ed","#f7ede0"],jade:["#ba9b86","#694c3c","#fff5e9","#528674","#cd9c5d","#bc9563","#f4f6ef","#f4f4ee"],umber:["#a08377","#513a31","#f2e4d9","#b59879","#b25d3d","#c38f67","#f8efe6","#e6dcd3"]},z=h?.palette||B[u]||B[c.tower]||B.one;["wood","darkwood","cloth","sage","rust","brass","white","stone"].forEach((V,Z)=>{w[V][0]=z[Z]}),w.stone[3]=.26,w.marble[3]=.4,w.marble[2]=2.05,w.stone[2]=2.92,w.velvet=[h?.velvet||{sand:"#fff7e8",jade:"#316456",umber:"#bd7855"}[u]||"#f4ede1","linen",.48]}w.veneer=w.wood;function L(B){if(B.isMaterial)return B;if(!p.has(B)){if(B==="opal"){let ne=new Pt({vertexShader:`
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
            }`,uniforms:{lampRadiance:{value:c?2.78:1}}});return ne.name="opal",p.set(B,ne),ne}let[z,V,Z,re]=w[B]||[B],ce=B==="light"?new Ft({color:16773063}):B==="glass"?new xt({color:z,transparent:!0,opacity:.09,depthWrite:!1,shininess:95}):new xt({color:z,map:V?A(V):null,shininess:B==="brass"?85:V==="marble"?68:V==="stone"?38:12,specular:B==="brass"?12162654:V==="linen"?526086:2432794});B==="light"&&c&&ce.color.setRGB(6.1,4.73,2.99),ce.userData={fabric:V==="linen"?1:V==="plaster"?-1:0,metal:B==="brass"?.82:0,panel:B==="glass"?1:0,pitch:Z,sheen:re},ce.name=B,c&&(V==="linen"||V==="veneer")&&(ce.userData.micro=A(V==="linen"?"weave":"grain")),p.set(B,ce)}return p.get(B)}function F(B,z,V,Z,re,ce,ne,me,Ue=0,De=0,Be=0){if(ce<=0||ne<=0||me<=0)return;let et=L(z),X=B+et.uuid;y.has(X)||y.set(X,{shape:B,mat:et,matrices:[]}),_.position.set(V,Z,re),_.rotation.set(Be,Ue,De,"YXZ"),_.scale.set(ce,ne,me),_.updateMatrix(),y.get(X).matrices.push(_.matrix.clone())}let P=(...B)=>F("box",...B),R=(...B)=>F("round",...B),C=(...B)=>F("cyl",...B),G=(...B)=>F("orb",...B);function Y(B,z){b[B]=z}let W={isMaterial:!0,uuid:"occlusion-only"};function ie(B,z,V,Z,re,ce,ne=0){F("proxy",W,B,z,V,Z,re,ce,ne)}function q(B,z,V,Z,re=.21){let[ce,ne]=g(B,z);f.push([ce-V/2-re,ne-Z/2-re,ce+V/2+re,ne+Z/2+re])}function Se(B,z,V,Z,re,ce=-.14){let[ne,me]=g(z,V),[Ue,De]=g(Z,re);x[B]={x:ne,z:me,yaw:Math.atan2(ne-Ue,me-De),pitch:ce}}let we=document.createElement("canvas");we.width=we.height=128;let ve=we.getContext("2d"),Ve=ve.createRadialGradient(64,64,0,64,64,64);Ve.addColorStop(0,"rgba(27,18,11,.84)"),Ve.addColorStop(.58,"rgba(30,22,15,.43)"),Ve.addColorStop(1,"rgba(20,10,4,0)"),ve.fillStyle=Ve,ve.fillRect(0,0,128,128);let We=new Ft({map:new ns(we),color:c?0:16777215,opacity:c?.72:1,transparent:!0,depthWrite:!1});function H(B,z,V,Z,re=.018){P(We,B,re,z,V,.002,Z)}function te(B,z,V,Z,re=2.9,ce="white"){P(ce,B,re/2,z,V,re,Z),q(B,z,V,Z),P("wood",B,.062,z,V+.022,.124,Z+.022),H(B,z,Math.max(.65,V*1.5),Math.max(.65,Z*1.5))}function ge(B,z,V,Z,re,ce=-10){let ne=ce<0?[[0,V]]:[[0,ce-1.1],[ce+1.1,V]];for(let[me,Ue]of ne){let De=(me+Ue)/2;P("glass",B+(Z?De:0),re*.5,z+(Z?0:De),Z?Ue-me:.01,re-.12,Z?.01:Ue-me)}for(let me=0;me<=Math.round(V/1.5);me++){let Ue=me*V/Math.round(V/1.5);Math.abs(Ue-ce)<.75||P("trim",B+(Z?Ue:0),re/2,z+(Z?0:Ue),.058,re,.058)}for(let me of[.04,re-.08,re-.4])P("trim",B+(Z?V/2:0),me,z+(Z?0:V/2),Z?V:.065,.065,Z?.065:V)}function xe(B,z=0,V=.83){if(c){Pe();return}let Z=Object.fromEntries(B.map((ce,ne)=>["face"+ne,{value:A(ce)}]));Z.rise={value:z},Z.vertical={value:V};let re=new ft(new Ln(58,56,28),new Pt({side:$t,depthWrite:!1,uniforms:Z,vertexShader:`varying vec3 local;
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
       }`}));re.position.set(e/2,1.6,t/2),re.renderOrder=1,r.add(re)}function Pe(){let{tower:B,level:z,count:V}=c,Z=Math.min(1,Math.max(0,(z-1)/Math.max(1,V-1))),re=o.sides[0]==="west",ce={one:-.035,view:.032,crest:-.065}[B]||0,ne=new ft(new Ln(94,42,26),new Pt({side:$t,depthWrite:!1,uniforms:{cycle:l.uniforms.cycle,shore:{value:A("shore","estate/images/sea-wide.webp")},urban:{value:A("cityWide","estate/images/mumbai-wide.webp")},altitude:{value:Z},shift:{value:ce},coast:{value:re},midpoint:{value:new O(e*.5,1.6,t*.5)}},vertexShader:`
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
          ${vd}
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
          }`}));ne.position.set(e*.5,1.6,t*.5),ne.name="Mumbai panorama",ne.renderOrder=1,r.add(ne)}let Ze=34,Je=()=>(Ze=Ze*16807%2147483647)/2147483647;function k(B,z,V=1,Z=0){F("pot","stone",B,Z+V*.24,z,.45*V,.48*V,.45*V),C("trim",B,Z+.022*V,z,.34*V,.041*V,.34*V),C("brass",B,Z+.465*V,z,.452*V,.01*V,.452*V),C("#45301d",B,Z+.48*V,z,.43*V,.02,.43*V),H(B,z,V*.82,V*.82,Z+.013);for(let re=0;re<19;re++){let ce=re*2.399,ne=(.08+.25*Je())*V,me=(.33+Je()*.49)*V,Ue=Math.cos(ce)*ne,De=Math.sin(ce)*ne,Be=Math.atan2(ne,me);C("#465234",B+Ue*.52,Z+.47*V+me*.52,z+De*.52,.008*V,Math.hypot(me,ne)*1.04,.008*V,-ce,-Be),F("leaf",["#45612e","#667d3e","#364c25","#808f53"][re%4],B+Ue,Z+.47*V+me,z+De,(.06+.08*Je())*V,(.27+.23*Je())*V,.018*V,-ce,-Be-.56*Je(),Je()*.35)}}function ae(B,z,V=2.9,Z=2.15,re=.28){C("brass",B,V-.018,z,.118,.036,.118),C("trim",B,(V+Z)/2,z,.012,V-Z,.012);let ce=u==="umber"?.6:u==="jade"?.275:.41,ne=Z-.08+re*ce;C("brass",B,ne+.043,z,.048,.108,.048),C("brass",B,ne-.002,z,re*.35,.018,re*.35),G("opal",B,Z-.08,z,re,re*2*ce,re),u==="jade"&&C("brass",B,Z-.07,z,re*1.1,.016,re*1.1),u==="umber"&&C("brass",B,ne-re*.12,z,re*.64,re*.32,re*.64),C("brass",B,Z-.08-re*ce,z,re*.15,.009,re*.15)}function pe(B,z,V,Z=.42){H(B,z,V*1.9,V*1.9),C("darkwood",B,Z/2,z,V*.54,Z,V*.54);for(let re=0;re<40;re++){let ce=re*Math.PI/20;C("wood",B+Math.cos(ce)*V*.271,Z*.51,z+Math.sin(ce)*V*.271,.029,Z*.88,.029)}C("brass",B,.043,z,V*.57,.034,V*.57),C("marble",B,Z,z,V,.07,V),C("brass",B,Z-.035,z,V*.992,.018,V*.992),q(B,z,V*.77,V*.77,.13),c?H(B-V*.27,z+.02,.235,.235,Z+.037):(P("#ede1c7",B,Z+.057,z,V*.32,.04,V*.26,.26),P("trim",B,Z+.08,z,V*.325,.006,V*.265,.26),P("#b59266",B,Z+.098,z,V*.23,.03,V*.22,.1),P("trim",B,Z+.115,z,V*.237,.005,V*.224,.1),P("brass",B,Z+.118,z,V*.13,.002,V*.018,.1)),C("brass",B-V*.27,Z+.046,z+.02,V*.17,.012,V*.17),C("stone",B-V*.27,Z+.108,z+.02,V*.127,.115,V*.127),C("darkwood",B-V*.27,Z+.167,z+.02,V*.1,.004,V*.1)}function oe(B,z,V=2.6,Z=1){let re=c?"velvet":"cloth";q(B,z,V,.94,.13),H(B,z,V*1.55,1.8),P("darkwood",B,.13,z,V-.12,.24,.82),c&&P("brass",B,.143,z,V-.1,.019,.84),R(re,B,.32,z,V,.32,.94),R(re,B,.63,z+Z*.39,V,.7,.23);for(let ce of[-1,1])R(re,B+ce*(V/2-.1),.49,z,.21,.55,.97),R(re,B+ce*(V-.42)/4,.5,z-Z*.07,(V-.44)/2,.19,.75),R(re,B+ce*(V-.42)/4,.78,z+Z*.21,(V-.46)/2,.54,.26,0,0,.14*Z),F("cushion",ce===1?"sage":"rust",B+ce*(V/2-.49),.78,z,.48,.465,.255,-.29*ce*Z,.23*ce,-.2*Z),(ce===1||V>2.5)&&F("cushion",c?"cloth":ce===1?"rust":"sage",B+ce*(V/2-.705),.705,z-Z*.203,.475,.312,.23,-ce*.31*Z,ce*.05,-.23*Z)}function ue(B,z,V,Z,re,ce="west",ne=0){if(P("brass",B,z,V,Z+.07,re+.07,.052,ne),P("white",B+Math.sin(ne)*.04,z,V+Math.cos(ne)*.04,Z,re,.036,ne),c)for(let me of[-1,1])P("darkwood",B+me*(Z/2+.017)*Math.cos(ne)+Math.sin(ne)*.053,z,V-me*(Z/2+.017)*Math.sin(ne)+Math.cos(ne)*.053,.032,re+.069,.057,ne),P("darkwood",B+Math.sin(ne)*.053,z+me*(re/2+.017),V+Math.cos(ne)*.053,Z,.032,.057,ne);P(c?new xt({map:A(ce),color:16775922,specular:1644564,shininess:18,name:"print"}):new Ft({map:A(ce)}),B+Math.sin(ne)*.065,z,V+Math.cos(ne)*.065,Z*.91,re*.88,.008,ne)}function Re(B,z,V){for(let Z=1.85;Z<B;Z+=2.15)for(let re=1.4;re<z;re+=2.75)C("trim",Z,V-.01,re,.13,.025,.13),C("light",Z,V-.024,re,.095,.01,.095)}let Te=[];function de(B,z,V,Z=6,re=6,ce=!1){if(c&&ce){Te.push({x:B,y:z,z:V,k:Z,range:re});return}let ne=new as(c?16769212:16767917,Z*(c?.41:.73),re,c?2:1.7);ne.position.set(B,z,V),r.add(ne)}let He,je=new O(d,1,m),U=new WeakSet;function E(B,z=!1){!B?.isMeshPhongMaterial||U.has(B)||(Qx(B,He,je,c,z),U.add(B))}function j(B){!He||!c||B.traverse(z=>{if(z.isMesh)if(Array.isArray(z.material))for(let V of z.material)E(V,!0);else E(z.material,!0)})}function J(){let B=c?.tower==="view"?-8.1:c?.tower==="crest"?-3:-5,z=new O(-13,c?6.4:6,B);He=jx(e,t,y,Te,c,z),He.study=l,He.origin=r.position,c&&n.reflections&&(He.probes=pd(s,e,g,n.ultra),l.trackCapture(He.probes),s.userData.probes=He.probes);for(let et of p.values())E(et);j(r),p.values().next().value?.addEventListener("dispose",()=>{He.texture.dispose(),He.light?.texture.dispose(),He.light?.solar.dispose(),v.get("weave")?.dispose(),v.get("grain")?.dispose()});for(let{shape:et,mat:X,matrices:Ne}of y.values()){if(et==="proxy")continue;c&&E(X,X.name==="print");let Fe=new pi(b[et],X,Ne.length);Ne.forEach((Ce,Ie)=>Fe.setMatrixAt(Ie,Ce)),Fe.castShadow=!X.transparent&&!X.isMeshBasicMaterial,Fe.receiveShadow=!X.isMeshBasicMaterial,r.add(Fe)}let V=new ro(15201023,16312022,c?.48:1.73);s.add(V);let Z=new cs(c?.tower==="view"?16774111:16770497,c?9.25:3.15);Z.target.position.set(e/2,c?1.56:0,t/2),Z.position.copy(Z.target.position).add(z.clone().multiply(je)),Z.castShadow=!0;let re=Math.hypot(z.x,z.z),ce=(e*Math.abs(z.z)+t*Math.abs(z.x))/re,me=((e*Math.abs(z.x)+t*Math.abs(z.z))/re*z.y+3.32*re)/z.length(),Ue=c?ce*.52:Math.max(e,t)*.82,De=c?me*.52:Ue;Object.assign(Z.shadow.camera,{left:-Ue,right:Ue,bottom:-De,top:De,near:.1,far:42}),Z.shadow.mapSize.setScalar(c&&n.ultra?3072:innerWidth<650?1024:2048),c&&(Z.shadow.radius=n.ultra?3.15:1.9),Z.shadow.bias=c?-75e-6:-18e-5,Z.shadow.normalBias=c?n.ultra?.005:.011:n.ultra?.009:.018,s.add(Z,Z.target);let Be=l&&l.bind({root:r,sun:Z,amb:V,batches:y});return{width:e,depth:t,stops:x,blocks:f,setLight:Be}}return{root:r,registerShape:Y,texture:A,material:L,occlude:ie,adaptModel:j,box:P,round:R,mesh:F,cyl:C,orb:G,light:de,downlights:Re,finish:J,point:g,shade:H,stop:Se,block:q,wall:te,windowWall:ge,plant:k,table:pe,sofa:oe,environment:xe,art:ue,fixture:ae}}var En=class s extends ft{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Bt;let n=this,i=t.color!==void 0?new Ge(t.color):new Ge(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,c=t.shader||s.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,u=new ln,h=new O,d=new O,m=new O,g=new nt,x=new O(0,0,-1),f=new lt,p=new O,v=new O,y=new lt,_=new nt,b=this.camera,M=new Qt(r,o,{samples:l,type:wn}),T=new Pt({name:c.name!==void 0?c.name:"unspecified",uniforms:mc.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});T.uniforms.tDiffuse.value=M.texture,T.uniforms.color.value=i,T.uniforms.textureMatrix.value=_,this.material=T,this.onBeforeRender=function(A,S,w){if(d.setFromMatrixPosition(n.matrixWorld),m.setFromMatrixPosition(w.matrixWorld),g.extractRotation(n.matrixWorld),h.set(0,0,1),h.applyMatrix4(g),p.subVectors(d,m),p.dot(h)>0===!0&&this.forceUpdate===!1)return;p.reflect(h).negate(),p.add(d),g.extractRotation(w.matrixWorld),x.set(0,0,-1),x.applyMatrix4(g),x.add(m),v.subVectors(d,x),v.reflect(h).negate(),v.add(d),b.position.copy(p),b.up.set(0,1,0),b.up.applyMatrix4(g),b.up.reflect(h),b.lookAt(v),b.far=w.far,b.updateMatrixWorld(),b.projectionMatrix.copy(w.projectionMatrix),_.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),_.multiply(b.projectionMatrix),_.multiply(b.matrixWorldInverse),_.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(h,d),u.applyMatrix4(b.matrixWorldInverse),f.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let F=b.projectionMatrix;y.x=(Math.sign(f.x)+F.elements[8])/F.elements[0],y.y=(Math.sign(f.y)+F.elements[9])/F.elements[5],y.z=-1,y.w=(1+F.elements[10])/F.elements[14],f.multiplyScalar(2/f.dot(y)),F.elements[2]=f.x,F.elements[6]=f.y,F.elements[10]=f.z+1-a,F.elements[14]=f.w,n.visible=!1;let P=A.getRenderTarget(),R=A.xr.enabled,C=A.shadowMap.autoUpdate;A.xr.enabled=!1,A.shadowMap.autoUpdate=!1,A.setRenderTarget(M),A.state.buffers.depth.setMask(!0),A.autoClear===!1&&A.clear(),A.render(S,b),A.xr.enabled=R,A.shadowMap.autoUpdate=C,A.setRenderTarget(P);let G=w.viewport;G!==void 0&&A.state.viewport(G),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return M},this.dispose=function(){M.dispose(),n.material.dispose()}}};En.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function yd(s,e,t,n){let{root:i,point:r,registerShape:o,mesh:a,box:c,cyl:l,texture:u}=e,h=new zt(1,1,168,24),d=h.attributes.position;for(let v=0;v<d.count;++v){let y=d.getX(v)+.5,_=.5-d.getY(v),b=(y*16+.18*Math.sin(15*y+_*1.7))*Math.PI+_*_*1.24,M=_**8*(.004*Math.cos(b)+.002*Math.sin(y*37)),T=.35*Math.cos(b)+.06*Math.cos(2*b+.5);d.setXYZ(v,(y-.5)*(.86+.14*_)+.013*Math.sin(_*5),.5-_+M,T)}h.computeVertexNormals(),o("voile",h);let m=new Pt({transparent:!0,depthWrite:!1,side:bt,uniforms:{linen:{value:u("linen")},...s.userData.daylight},vertexShader:`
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
      }`});m.forceSinglePass=!0,a("voile",m,1.61,(t-.1)*.5,4.817,1.184,t-.193,.114,Math.PI/2),a("voile",m,1.61,(t-.1)*.5,8.73,1.83,t-.193,.114,Math.PI/2);for(let[v,y]of[[5.4,-1],[7.4,1]]){c("trim",1.564,t/2,v+.044*y,.015,t,.02),c("brass",1.567,t/2,v-.028*y,.006,t,.008),c("trim",1.562,1.052,v,.026,.425,.046);for(let _ of[.897,1.207])l("brass",1.599,_,v,.02,.085,.02,0,Math.PI/2);l("brass",1.642,1.052,v,.028,.365,.028),l("darkwood",1.642,1.052,v,.029,.233,.029)}for(let v of[4.29,9.71])c("trim",1.72,t-.16,v,.34,.024,.05);if(!n.reflections)return m;let g=n.ultra?640:320,x=new En(new zt(6,t),{multisample:0,textureWidth:g,textureHeight:g,shader:{name:"Balcony glazing",uniforms:{...En.ReflectorShader.uniforms,opening:{value:new Le(-1.6,.4)}},vertexShader:`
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
        }`}}),[f,p]=r(1.512,7);return x.position.set(f,t/2,p),x.rotation.y=Math.PI/2*i.scale.x,i.scale.x*i.scale.z>0&&x.material.uniforms.opening.value.set(-.4,1.6),x.material.depthWrite=!1,x.material.transparent=!0,x.layers.set(1),x.userData.glazing=!0,x.renderOrder=1,s.add(x),m}function au(s,e){if(e===Ul)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===or||e===xo){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===or)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var Ec=class extends Qn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new pu(t)}),this.register(function(t){return new mu(t)}),this.register(function(t){return new wu(t)}),this.register(function(t){return new Tu(t)}),this.register(function(t){return new Eu(t)}),this.register(function(t){return new xu(t)}),this.register(function(t){return new _u(t)}),this.register(function(t){return new vu(t)}),this.register(function(t){return new yu(t)}),this.register(function(t){return new du(t)}),this.register(function(t){return new Mu(t)}),this.register(function(t){return new gu(t)}),this.register(function(t){return new Su(t)}),this.register(function(t){return new bu(t)}),this.register(function(t){return new hu(t)}),this.register(function(t){return new Au(t)}),this.register(function(t){return new Ru(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Mi.extractUrlBase(e);o=Mi.resolveURL(l,this.path)}else o=Mi.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new tr(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Td){try{o[dt.KHR_BINARY_GLTF]=new Cu(e)}catch(h){i&&i(h);return}r=JSON.parse(o[dt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Fu(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case dt.KHR_MATERIALS_UNLIT:o[h]=new fu;break;case dt.KHR_DRACO_MESH_COMPRESSION:o[h]=new Iu(r,this.dracoLoader);break;case dt.KHR_TEXTURE_TRANSFORM:o[h]=new Pu;break;case dt.KHR_MESH_QUANTIZATION:o[h]=new Du;break;default:d.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function e_(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var dt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},hu=class{constructor(e){this.parser=e,this.name=dt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new Ge(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],qt);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new cs(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new as(u),l.distance=h;break;case"spot":l=new ao(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),si(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},fu=class{constructor(){this.name=dt.KHR_MATERIALS_UNLIT}getMaterialType(){return Ft}extendParams(e,t,n){let i=[];e.color=new Ge(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],qt),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,At))}return Promise.all(i)}},du=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},pu=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Le(a,a)}return Promise.all(r)}},mu=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},gu=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},xu=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Ge(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],qt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,At)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},_u=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},vu=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Ge().setRGB(a[0],a[1],a[2],qt),Promise.all(r)}},yu=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Mu=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Ge().setRGB(a[0],a[1],a[2],qt),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,At)),Promise.all(r)}},bu=class{constructor(e){this.parser=e,this.name=dt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Su=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},wu=class{constructor(e){this.parser=e,this.name=dt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Tu=class{constructor(e){this.parser=e,this.name=dt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Eu=class{constructor(e){this.parser=e,this.name=dt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Au=class{constructor(e){this.name=dt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=i.byteOffset||0,l=i.byteLength||0,u=i.count,h=i.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,d,i.mode,i.filter).then(function(m){return m.buffer}):o.ready.then(function(){let m=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(m),u,h,d,i.mode,i.filter),m})})}else return null}},Ru=class{constructor(e){this.name=dt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==Fn.TRIANGLES&&l.mode!==Fn.TRIANGLE_STRIP&&l.mode!==Fn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],d=l[0].count,m=[];for(let g of h){let x=new nt,f=new O,p=new Pn,v=new O(1,1,1),y=new pi(g.geometry,g.material,d);for(let _=0;_<d;_++)c.TRANSLATION&&f.fromBufferAttribute(c.TRANSLATION,_),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,_),c.SCALE&&v.fromBufferAttribute(c.SCALE,_),y.setMatrixAt(_,x.compose(f,p,v));for(let _ in c)if(_==="_COLOR_0"){let b=c[_];y.instanceColor=new Fi(b.array,b.itemSize,b.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&g.geometry.setAttribute(_,c[_]);Rt.prototype.copy.call(y,g),this.parser.assignFinalMaterial(y),m.push(y)}return u.isGroup?(u.clear(),u.add(...m),u):m[0]}))}},Td="glTF",Mo=12,Md={JSON:1313821514,BIN:5130562},Cu=class{constructor(e){this.name=dt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Mo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Td)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Mo,r=new DataView(e,Mo),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===Md.JSON){let l=new Uint8Array(e,Mo+o,a);this.content=n.decode(l)}else if(c===Md.BIN){let l=Mo+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Iu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=dt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let u in o){let h=Uu[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=Uu[u]||u.toLowerCase();if(o[u]!==void 0){let d=n.accessors[e.attributes[u]],m=gr[d.componentType];l[h]=m.name,c[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){i.decodeDracoFile(u,function(m){for(let g in m.attributes){let x=m.attributes[g],f=c[g];f!==void 0&&(x.normalized=f)}h(m)},a,l,qt,d)})})}},Pu=class{constructor(){this.name=dt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Du=class{constructor(){this.name=dt.KHR_MESH_QUANTIZATION}},Ac=class extends gi{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=i-t,h=(n-t)/u,d=h*h,m=d*h,g=e*l,x=g-l,f=-2*m+3*d,p=m-d,v=1-f,y=p-d+h;for(let _=0;_!==a;_++){let b=o[x+_+a],M=o[x+_+c]*u,T=o[g+_+a],A=o[g+_]*u;r[_]=v*b+y*M+f*T+p*A}return r}},t_=new Pn,Lu=class extends Ac{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return t_.fromArray(r).normalize().toArray(r),r}},Fn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},gr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},bd={9728:jt,9729:Ht,9984:La,9985:nr,9986:hs,9987:fn},Sd={33071:qn,33648:Ui,10497:un},cu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Uu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Vi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},n_={CUBICSPLINE:void 0,LINEAR:ji,STEP:$i},lu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function i_(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new rs({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Wn})),s.DefaultMaterial}function xs(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function si(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function s_(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):s.attributes.position;o.push(d)}if(i){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):s.attributes.normal;a.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):s.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],d=l[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=h),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function r_(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function o_(s){let e,t=s.extensions&&s.extensions[dt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+uu(t.attributes):e=s.indices+":"+uu(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+uu(s.targets[n]);return e}function uu(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Nu(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function a_(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var c_=new nt,Fu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new e_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new vi(this.options.manager):this.textureLoader=new co(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new tr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return xs(r,a,i),si(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,u]of o.children.entries())r(u,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[dt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(Mi.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=cu[i.type],a=gr[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new Xt(l,o,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=cu[i.type],l=gr[i.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,d=i.byteOffset||0,m=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,x,f;if(m&&m!==h){let p=Math.floor(d/m),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,y=t.cache.get(v);y||(x=new l(a,p*m,i.count*m/u),y=new Ws(x,m/u),t.cache.add(v,y)),f=new Xs(y,c,d%m/u,g)}else a===null?x=new l(i.count*c):x=new l(a,d,i.count*c),f=new Xt(x,c,g);if(i.sparse!==void 0){let p=cu.SCALAR,v=gr[i.sparse.indices.componentType],y=i.sparse.indices.byteOffset||0,_=i.sparse.values.byteOffset||0,b=new v(o[1],y,i.sparse.count*p),M=new l(o[2],_,i.sparse.count*c);a!==null&&(f=new Xt(f.array.slice(),f.itemSize,f.normalized)),f.normalized=!1;for(let T=0,A=b.length;T<A;T++){let S=b[T];if(f.setX(S,M[T*c]),c>=2&&f.setY(S,M[T*c+1]),c>=3&&f.setZ(S,M[T*c+2]),c>=4&&f.setW(S,M[T*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}f.normalized=g}return f})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return u.magFilter=bd[d.magFilter]||Ht,u.minFilter=bd[d.minFilter]||fn,u.wrapS=Sd[d.wrapS]||un,u.wrapT=Sd[d.wrapT]||un,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==jt&&u.minFilter!==Ht,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=i.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(h){l=!0;let d=new Blob([h],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(h){return new Promise(function(d,m){let g=d;t.isImageBitmapLoader===!0&&(g=function(x){let f=new Yt(x);f.needsUpdate=!0,d(f)}),t.load(Mi.resolveURL(h,r.path),g,void 0,m)})}).then(function(h){return l===!0&&a.revokeObjectURL(c),si(h,o),h.userData.mimeType=o.mimeType||a_(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[dt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[dt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[dt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Ks,hn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Zs,hn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return rs}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[dt.KHR_MATERIALS_UNLIT]){let h=i[dt.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),l.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new Ge(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],qt),a.opacity=d[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",h.baseColorTexture,At)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=bt);let u=r.alphaMode||lu.OPAQUE;if(u===lu.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===lu.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Ft&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Le(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==Ft&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Ft){let h=r.emissiveFactor;a.emissive=new Ge().setRGB(h[0],h[1],h[2],qt)}return r.emissiveTexture!==void 0&&o!==Ft&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,At)),Promise.all(l).then(function(){let h=new o(a);return r.name&&(h.name=r.name),si(h,r),t.associations.set(h,{materials:e}),r.extensions&&xs(i,h,r),h})}createUniqueName(e){let t=Et.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[dt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return wd(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],u=o_(l),h=i[u];if(h)o.push(h.promise);else{let d;l.extensions&&l.extensions[dt.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=wd(new Dt,l,t),i[u]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let u=o[c].material===void 0?i_(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let m=0,g=u.length;m<g;m++){let x=u[m],f=o[m],p,v=l[m];if(f.mode===Fn.TRIANGLES||f.mode===Fn.TRIANGLE_STRIP||f.mode===Fn.TRIANGLE_FAN||f.mode===void 0)p=r.isSkinnedMesh===!0?new kr(x,v):new ft(x,v),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),f.mode===Fn.TRIANGLE_STRIP?p.geometry=au(p.geometry,xo):f.mode===Fn.TRIANGLE_FAN&&(p.geometry=au(p.geometry,or));else if(f.mode===Fn.LINES)p=new Hr(x,v);else if(f.mode===Fn.LINE_STRIP)p=new ts(x,v);else if(f.mode===Fn.LINE_LOOP)p=new Gr(x,v);else if(f.mode===Fn.POINTS)p=new Wr(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+f.mode);Object.keys(p.geometry.morphAttributes).length>0&&r_(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),si(p,r),f.extensions&&xs(i,p,f),t.assignFinalMaterial(p),h.push(p)}for(let m=0,g=h.length;m<g;m++)t.associations.set(h[m],{meshes:e,primitives:m});if(h.length===1)return r.extensions&&xs(i,h[0],r),h[0];let d=new Vt;r.extensions&&xs(i,d,r),t.associations.set(d,{meshes:e});for(let m=0,g=h.length;m<g;m++)d.add(h[m]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Bt(ar.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new yi(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),si(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],c=[];for(let l=0,u=o.length;l<u;l++){let h=o[l];if(h){a.push(h);let d=new nt;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Vr(a,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let h=0,d=i.channels.length;h<d;h++){let m=i.channels[h],g=i.samplers[m.sampler],x=m.target,f=x.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,v=i.parameters!==void 0?i.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",f)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",v)),l.push(g),u.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let d=h[0],m=h[1],g=h[2],x=h[3],f=h[4],p=[];for(let y=0,_=d.length;y<_;y++){let b=d[y],M=m[y],T=g[y],A=x[y],S=f[y];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();let w=n._createAnimationTracks(b,M,T,A,S);if(w)for(let L=0;L<w.length;L++)p.push(w[L])}let v=new so(r,void 0,p);return si(v,i),v})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let u=l[0],h=l[1],d=l[2];d!==null&&u.traverse(function(m){m.isSkinnedMesh&&m.bind(d,c_)});for(let m=0,g=h.length;m<g;m++)u.add(h[m]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new qs:l.length>1?u=new Vt:l.length===1?u=l[0]:u=new Rt,u!==l[0])for(let h=0,d=l.length;h<d;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=o),si(u,r),r.extensions&&xs(n,u,r),r.matrix!==void 0){let h=new nt;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let h=i.associations.get(u);i.associations.set(u,{...h})}return i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new Vt;n.name&&(r.name=i.createUniqueName(n.name)),si(r,n),n.extensions&&xs(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,h=c.length;u<h;u++)r.add(c[u]);let l=u=>{let h=new Map;for(let[d,m]of i.associations)(d instanceof hn||d instanceof Yt)&&h.set(d,m);return u.traverse(d=>{let m=i.associations.get(d);m!=null&&h.set(d,m)}),h};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,c=[];Vi[r.path]===Vi.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(a);let l;switch(Vi[r.path]){case Vi.weights:l=Jn;break;case Vi.rotation:l=$n;break;case Vi.translation:case Vi.scale:l=jn;break;default:n.itemSize===1?l=Jn:l=jn;break}let u=i.interpolation!==void 0?n_[i.interpolation]:ji,h=this._getArrayFromAccessor(n);for(let d=0,m=c.length;d<m;d++){let g=new l(c[d]+"."+Vi[r.path],t.array,h,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Nu(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof $n?Lu:Ac;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function l_(s,e,t){let n=e.attributes,i=new Gt;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new O(c[0],c[1],c[2]),new O(l[0],l[1],l[2])),a.normalized){let u=Nu(gr[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new O,c=new O;for(let l=0,u=r.length;l<u;l++){let h=r[l];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],m=d.min,g=d.max;if(m!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(m[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(m[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(m[2]),Math.abs(g[2]))),d.normalized){let x=Nu(gr[d.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new pn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function wd(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(let o in n){let a=Uu[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return gt.workingColorSpace!==qt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${gt.workingColorSpace}" not supported.`),si(s,e),l_(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?s_(s,e.targets,t):s})}var Rc=new Map,u_=new Ec,h_=["sand","jade","umber","tree","chair","dining","plant","aloe","apple","lemon"],Ed=new Set(["tree","plant","aloe"]),Ad=new Set(["sand","jade","umber"]),f_={sand:[[0,.339],[0,-.364],[.443,.339],[.443,-.367]],jade:[[.437,.466],[.41,-.185]],umber:[[.394,.417],[.394,-.411]],dining:[[.386,.432],[.354,-.281]],chair:[[.456,.481],[.397,-.463]]};function Rd(s){if(!Rc.has(s)){let e=s==="sand"?"three-seat":s,t=u_.loadAsync("media/props/"+e+".glb").then(({scene:n})=>{let i=new Gt().setFromObject(n,!0),r=i.getSize(new O),o=i.getCenter(new O);return o.y=i.min.y,Ed.has(s)&&(o.x=o.z=0),{scene:n,size:r,offset:o}}).catch(n=>(console.warn("Unable to load furniture",s,n),Rc.delete(s),null));Rc.set(s,t)}return Rc.get(s)}function d_(){if(typeof window<"u")return Promise.all(h_.map(Rd))}function p_(s,e,t){let n=s==="dining"||s==="jade"||s==="chair",i=s==="lemon"||s==="apple",r=s==="sand"||s==="umber",o=i?4537649:n?3553337:r?1446415:1776150;function a(l){if(!l)return null;let u=l.clone();return u.anisotropy=4,u}let c=new xt({map:a(e.map),normalMap:a(e.normalMap),vertexColors:e.vertexColors,color:e.color,side:e.side,alphaTest:e.alphaTest||0,specular:o,shininess:i?44:n?23:15});return c.name=e.name,e.normalScale&&c.normalScale.copy(e.normalScale),s==="sand"&&(t==="titan"?c.color.setRGB(.082,.174,.365):c.color.setRGB(1.14,.938,.752),c.normalScale.multiplyScalar(.75)),s==="jade"&&(t==="rawat"?c.color.setRGB(.51,1.21,1.88):c.color.setRGB(.81,1.86,1.69)),(s==="dining"||s==="chair")&&c.color.multiplyScalar(1.36),s==="dining"&&t==="jade"&&c.color.setRGB(.84,1.68,1.62),s==="dining"&&t==="titan"&&c.color.setRGB(1.36,2.37,3.95),s==="chair"&&t==="umber"&&c.color.setRGB(1.84,1.1,.76),c.userData={fabric:r?1:0,sheen:n?.084:i?.066:.021},c}function m_(s){let e=new Vt,t=new xt({color:6701865}),n=new xt({color:s==="jade"?3164481:s==="sand"?12958113:7685684});function i(o,a,c,l,u,h,d,m){let g=new ft(o,a);g.position.set(c,l,u),g.scale.set(h,d,m),g.castShadow=g.receiveShadow=!0,e.add(g)}let r=new Ln(.5,12,9);if(Ed.has(s)){i(new Zn(.34,.24,1,16),t,0,.22,0,1,.44,1);let o=new xt({color:5794357});for(let a=0;a<9;a++){let c=a*2.4;i(r,o,.26*Math.sin(c),.66+.09*Math.sin(2*c),.26*Math.cos(c),.33,.54,.28)}}else if(s==="apple"||s==="lemon"){let o=new xt({color:s==="apple"?13060127:15320899});i(r,o,0,.5,0,1,1,1)}else{let o=new pr(1,1,1,2,.13);for(let a of[-.4,.4])for(let c of[-.38,.38])i(o,t,a,.2,c,.07,.4,.07);if(i(o,n,0,.406,0,1,.21,1),i(o,n,0,.72,-.38,1,.56,.22),Ad.has(s))for(let a of[-.46,.46])i(o,n,a,.53,0,.08,.39,1)}return e}function Cd({scene:s,root:e,refresh:t,adaptModel:n,lifetime:i,style:r,shade:o}){let a=new Map,c=!0;i.addEventListener("dispose",()=>{c=!1});function l(m,g,x,f,p,v,y,_=0,b=0){let M=new Vt;M.name="furnishing-"+m,M.position.set(g,x,f),M.rotation.set(0,_,b,"YXZ"),M.scale.set(p,m==="sand"?v*.9:v,y),e.add(M);let T=Ad.has(m)?.17:.118;for(let[A,S]of f_[m]||[])for(let w of A?[1,-1]:[1]){let L=w*A*p,F=S*y,P=g+Math.cos(_)*L+Math.sin(_)*F,R=f-Math.sin(_)*L+Math.cos(_)*F;o(P,R,T,T,x+.004),o(P,R,T*1.91,T*1.91,x+.006)}a.has(m)||a.set(m,[]),a.get(m).push(M)}function u(){s.userData.dirtyShadows=!0,e.updateMatrixWorld(!0),t()}async function h(m,g){let x;function f(){if(!(!c||x)){x=m_(m);for(let M of g)M.add(x.clone());u()}}let p=setTimeout(f,160),v=await Rd(m);if(clearTimeout(p),!c)return;if(!v){f();return}let y=new Vt,_=v.scene.clone();_.position.sub(v.offset),y.scale.set(1/v.size.x,1/v.size.y,1/v.size.z),y.add(_);let b=new Map;if(_.traverse(M=>{if(!M.isMesh)return;let T=M.material;b.has(T)||b.set(T,p_(m,T,r)),M.material=b.get(T),M.castShadow=M.receiveShadow=!0}),x){let M=new Set;x.traverse(T=>{T.isMesh&&(M.add(T.geometry),M.add(T.material))});for(let T of M)T.dispose()}for(let M of g)M.clear(),M.add(y.clone()),n(M);u()}function d(){s.userData.propsReady=Promise.all([...a].map(([m,g])=>h(m,g)))}return{place:l,fill:d}}var{PI:Ct,sin:ot,cos:wt,abs:Ti,hypot:Id,exp:g_,min:_s,max:xr}=Math,zu=s=>_s(1,xr(0,s)),on=s=>g_(-s*s),bo=new Ge(16775664);function x_(){let e=new Uint8Array(262144),t=new Uint8Array(e.length);for(let r=0;r<256;r++)for(let o=0;o<256;o++){let a=(r*256+o)*4,c=Ct*r/2+.46*wt(6*Ct*o/256),l=Ct*o/2+.38*ot(8*Ct*r/256),u=ot(r*74*Ct/256+ot(o*4*Ct/256))+.65*wt(o*92*Ct/256),h=ot((Ti(o%32-16)+r)*Ct/4+.18*u),d=212+6*(wt(c)+wt(l))+23*h+6*u;e[a]=e[a+1]=e[a+2]=_s(255,d),e[a+3]=255;let m=.35*ot(l)+(o%32<16?-.32:.32)*h,g=.35*ot(c)+.32*h,x=127/Id(m,g,1);t[a]=128+m*x,t[a+1]=128+g*x,t[a+2]=128+x,t[a+3]=255}function n(r){let o=new es(r,256,256);return o.wrapS=o.wrapT=un,o.generateMipmaps=!0,o.minFilter=fn,o.magFilter=Ht,o.anisotropy=4,o.needsUpdate=!0,o}let i=new xt({color:16774632,map:n(e),normalMap:n(t),vertexColors:!0,side:bt,specular:1052172,shininess:7});return i.name="print",i.normalScale.setScalar(.48),i.userData={fabric:1,pitch:.27,sheen:.025,customFabric:!0},i}function So(s=!1){let e=[],t=[],n=[],i=[];return{grid(r,o,a,c=!1){let l=e.length/3;for(let u=0;u<=o;u++)for(let h=0;h<=r;h++){let[d,m,g,x=bo,f=1,p,v]=a(h/r,u/o,h,u);if(e.push(d,m,g),s&&n.push(p,v),t.push(x.r*f,x.g*f,x.b*f),!h||!u)continue;let y=l+u*(r+1)+h,_=y-1,b=_-r,M=b-1;c?i.push(M,b,_,_,b,y):i.push(M,_,b,b,_,y)}},build(){let r=new Dt;return r.setAttribute("position",new at(e,3)),r.setAttribute("color",new at(t,3)),s&&r.setAttribute("uv",new at(n,2)),r.setIndex(i),r.computeVertexNormals(),r}}}function Ou(s,e,t,n,i){let r=xr(0,t-2.298),o=xr(0,Ti(n)-s*.5+.057),a=Id(r,o),c=a?r/a:0,l=a?o/a:0,u=2*c*l,h=.123,d=_s(Ct*.5,a/h),m=xr(0,a-Ct*.5*h),g=n<0?-1:1,x=e+9*t+ot(6*n),p=.008*(ot(x+3*n)+.57*ot(t*14-8*n+e))+.004*wt(x*2.26+n*8)+.003*ot(t*26+n*16+.4*wt(8*n)),v=o>0?g*(Ti(n)-o+.146*Math.atan2(o,r)+xr(0,2.298-t)):n,y=ot(22*v+e+3*m+.67*ot(7*v))+.44*wt(43*v-3*m),_=ot(17*Math.atan2(r,o)+e),b=p+m*(.083*y+u*(.078*_+.046)),M=(h+i+b)*ot(d)+m*.084,T=.735-h+(h+i+b)*wt(d)-m*(.98+.045*y-.085*u);return[t-r+c*M,T,n+g*(l*M-o)]}function __(s,e,t,n){let i=So(!0),r=n?84:52,o=s+.805,a=new Ge(16184043),c=new Ge(16776440),l=new Ge(12826532);i.grid(n?64:40,r,(x,f)=>{let p=(f-.5)*(o+.052*ot(6.1*x+t)+.019*wt(21*x)),v=.822+1.928*x+.012*wt(p*6+t)+.017*x*ot(12*p+2*t),y=Ti(ot((v-.9+.009*ot(p*8))*8.85)),_=Ti(ot((p+.008*wt(v*8))*9.1)),b=Math.pow(y*_,.58),M=.35*on((v-1.29)/.065),T=.32*on((v-1.917-.05*p)/.367),A=on(_/.145)+on(y/.145),S=Ou(s,t,v,p,.031*b-.004*A-.028*on((v-.824)/.08)),w=.14*A+M+T+.16*Ti(2*f-1)**7;return[...S,a,.93+.16*b-w,v*7,p*7]});let u=[[.783,-.062],[.772,-.012],[.788,.018],[.82,.036],[.885,.05],[.976,.052],[1.045,.047],[1.134,.048],[1.177,.046],[1.185,.044],[1.194,.046],[1.245,.047],[1.274,.043],[1.29,.032],[1.284,.019],[1.264,.004]];i.grid(u.length-1,r,(x,f,p)=>{let v=(f-.5)*(o+.024),[y,_]=u[p],b=y+.018*wt(6*v+t)+.016*ot(3*v)+.003*ot(17*v),M=(.007*wt(17*v+4*x)+.003*ot(36*v+5*x))*ot(Ct*x);return[...Ou(s,t,b,v,_+M),p===9?l:c,1-.4*on((b-.815)/.147)-.32*on((b-1.27)/.03)*zu((p-12)/3),x*4.2,v*7]});let h=new Ge(e),d=h.clone().lerp(bo,.35),m=n?44:30;function g(x,f,p=0){let v=(f-.5)*(o+.224+.03*wt(11*x+t))+.017*ot(8*x),y=1.57+.646*x+.056*v+.04*ot(4*v+t)+.019*ot(8*v-x*2)+(x<.5?1:-1)*p*.013,_=_s(x,1-x),b=ot(27*x+v*3.5+.5*wt(v*8))+.48*wt(45*x-v*3.7),M=.008*b+.006*wt(15*x+v*4),T=.014*on((_-.042)/.045),A=_s(f,1-f),S=A<.07&&(A<.021||A>.054)||Ti(_-.067)<.012,w=.026*on((x-.38-.09*ot(4*v+t))/.065)*on((v-.45)/.68),L=.053+T+M+w-.026*on(_/.027)-p*.047;return[...Ou(s,t,y,v,L),S?d:h,1.03+.06*b-.25*on(_/.03)-.13*on((_-.084)/.028)-p*.44,x*2.49+(x<.5?-1:1)*p*.15,v*3.85]}i.grid(m+2,r,(x,f,p)=>{let v=(p-1)/m;return g(zu(v),f,v<0||v>1?1:0)});for(let x of[0,1]){let f=n?54:36;for(let p=0;p<f;p++){let v=(p+.5)/f,[y,_,b]=g(v,x),M=t+p*2.378,T=_s(_-.052,.069+.009*wt(M)),A=n?2:1;for(let S=0;S<A;S++){let w=S*Ct+M;i.grid(1,4,(L,F)=>{let P=(n?.005:.008)*(1.16-.54*F);return[y+(L-.5)*P+F*(.007*wt(M)+.005*ot(w+F*3)),_-F*T,b+F*(.006*wt(w+F*4)+(x?1:-1)*.011),d,.86+.13*wt(w+F*5),L*.036,F*.51]})}}}return i.build()}function Bu(s,e,t){let n=So(!0),i=new Ge(s),r=i.clone().lerp(bo,.31),o=t?32:22;for(let a of[-1,1])n.grid(o,o,(c,l,u,h)=>{let d=ot(Ct*(c-.5)),m=ot(Ct*(l-.5)),g=_s(u,h,o-u,o-h),x=1-d*d,f=1-m*m,p=Math.pow(x*f,.34),v=(ot(d*17+3*m+e)+.44*ot(d*28-m*6))*x*(1-f)**3+(wt(m*16-5*d+e)+.38*ot(24*m+3*d))*f*(1-x)**3,y=on((d-.33*ot(e)-.19*f)/.092)*on((m-.85)/.4),_=(d*m)**6,b=.086*v-.096*y+.024*ot(d*4+e)*wt(m*7),T=(g===1?.018:g===2?.031:p*(.49+b-.043*m))*a+.033*m*m+.041*ot(4*d+e)*m,A=m*(.5-.029*x-.042*_)+.016*ot(d*3+e)+.012*v-.033*y,S=d*(.5-.028*f-.041*_)+.009*v;return[T,A,S,g<2?r:i,(g===2?.57:1)*(1+.131*v-.24*on(l/.23)-.21*y),1.73*d,1.42*m]},a===-1);return n.build()}function v_(){let s=So(!0),e=new Ge(9864305);return s.grid(36,32,(t,n)=>{let i=Ct*zu((n-.38)/.17),r=xr(0,.38-n,n-.55)*1.28,o=ot(23*t+ot(6*r))+.29*wt(43*t+r),a=wt(i)*(.026+.007*o)-r*(.023*o+.022),c=ot(i)*.029-r-.01*o*r,l=(t-.5)*(.411+.086*r)+.006*ot(r*9);return[a,c,l,n===.875||n===.9375?e:bo,.96+.07*o,t*2,n*5]}),s.build()}function y_(){let s=So(),e=new Ge(16772557);return s.grid(104,8,(t,n,i)=>{let r=2*Ct*t,o=.167-.052*n-.008*(i%2);return[o*wt(r),.189*(n-.5),o*ot(r),e,.91-.18*(i%2)+.16*ot(n*Ct)]}),s.build()}function M_(){let s=So(),e=[[.002,0],[.52,.001],[.66,.013],[.75,.035],[.84,.12],[.95,.36],[.989,.66],[1,.95],[.994,.993],[.982,1],[.967,.988],[.955,.949],[.949,.725],[.924,.54],[.882,.365],[.773,.26],[.626,.201],[.414,.163],[.091,.124],[.066,.04]];return s.grid(64,e.length-1,(t,n,i,r)=>{let[o,a]=e[r],c=2*Ct*t,l=1/Math.pow(Ti(wt(c))**3+Ti(ot(c))**3,1/3),u=r<=5?.77+.23*a:r>12?1-.32*(1-a):1;return[o*l*wt(c)*.5,a-.5,o*l*ot(c)*.5,bo,u]}),s.build()}function Pd({registerShape:s,mesh:e,cyl:t,box:n,steel:i,ultra:r}){let o=x_(),a=new Ft({vertexColors:!0,side:bt}),c=new xt({color:16776699,vertexColors:!0,side:bt,shininess:92,specular:13093574});c.userData.sheen=.35;let l=new Map;function u(x,f,p,v,y,_,b=1,M=1,T=1,A=0,S=0,w=0){if(!l.has(x)){let P=f();P.computeBoundingBox();let R=P.boundingBox.getSize(new O),C=P.boundingBox.getCenter(new O);P.translate(-C.x,-C.y,-C.z),P.scale(1/R.x,1/R.y,1/R.z),s(x,P),l.set(x,{size:R,centre:C})}let{size:L,centre:F}=l.get(x);e(x,p,v+F.x*b,y+F.y*M,_+F.z*T,L.x*b,L.y*M,L.z*T,A,S,w)}function h(x,f,p,v,y,_,b){u(x,()=>new mi(new Kn(f.map(([M,T,A])=>new O(M,T,A))),28,p,10),v,y,_,b)}function d(x,f,p,v){t("brass",x,p-.021,f,.135,.042,.135),t("trim",x,(v+p)*.5,f,.009,p-v,.009),t("brass",x,v+.096,f,.047,.116,.047),t("brass",x,v+.095,f,.231,.007,.231),t("brass",x,v-.095,f,.333,.007,.333),t("light",x,v-.099,f,.319,.003,.319),u("pleats",y_,a,x,v,f)}function m(x,f,p,v){let y=p===1,_=y?1.24:p===1.93?2.13:4.2+v%13*.22;u("quilt"+p+"-"+v,()=>__(p,v,_,r),o,x,0,f);let b=y?.72:p*.47;for(let M of y?[0]:[-1,1]){let T=M*p*.243;u("down",()=>Bu(16775925,0,r),o,x+.51,.887+.009*M,f+T,.286,.623,b,.043*M,.226+.017*M,.037*M+.027),u("square"+v,()=>Bu(v,1.1,r),o,x+.752,.868-.011*M,f+T*.86,.242,.502,b*.724,-.088*M,.254-.039*M,-.077*M+.045)}y||u("lumbar",()=>Bu(12756355,2.72,r),o,x+1.01,.88,f-.027,.206,.284,.677,-.09,.195,.054)}function g(x,f,p,v,y,_){u("glazed",M_,c,f,.899,9.565,.524,.144,.351),t(i,f,.85,9.565,.047,.014,.047),t("brass",f,.834,9.795,.065,.012,.065),t("brass",f-.087,.892,9.794,.043,.128,.043),t("brass",f-.087,.963,9.786,.014,.069,.014,0,0,Ct/2),h("tap",[[0,0,0],[0,.25,0],[0,.297,-.015],[0,.33,-.055],[0,.333,-.14],[0,.31,-.184],[0,.256,-.197]],.016,"brass",f,.835,9.795),t("brass",f,1.09,9.598,.037,.03,.037),t(i,f,1.075,9.598,.029,.005,.029);for(let b of[-1,1])t("brass",p+.041,1.365,8.648+b*.25,.024,.106,.024,0,Ct/2),t("brass",p+.071,1.365,8.648+b*.25,.059,.018,.059,0,Ct/2);t("brass",p,1.365,8.648,.022,.565,.022,0,0,Ct/2),u("railTowel",v_,o,p,1.365,8.648),h("handshower",[[.182,.994,.109],[.253,.639,.162],[.276,.473,.07],[.235,.651,-.141],[.205,1.074,-.208],[.226,1.418,-.21]],.009,i,x,0,v),t("brass",x+.223,1.53,v-.21,.032,.242,.032),t("brass",x+.228,1.672,v-.21,.108,.034,.108,0,Ct/2),t(i,x+.247,1.672,v-.21,.097,.008,.097,0,Ct/2),t("brass",x+.139,1.552,v-.21,.038,.175,.038,0,Ct/2);for(let b of[-1,1])t("brass",x+.119,1.039,v+.079*b,.048,.093,.048,0,Ct/2);for(let b=-8;b<=8;b++)n("trim",_+b*.024,.081,y-.174,.014,.003,.014);for(let b=-3;b<=3;b++)for(let M=-3;M<=3;M++)b*b+M*M<=10&&n("brass",_+b*.04,2.179,v+M*.04,.008,.009,.008)}return{bed:m,bath:g,pendant:d}}function Dd(s,e,t){let{u:n,f:i,estate:r}=e,o=n.width,a=i.ceiling,c=r&&ad(r.tower,n.plan),l=c?.style==="titan",u=c?.style==="rawat",h=c?.style==="contours",{root:d,material:m,texture:g,point:x,box:f,round:p,mesh:v,registerShape:y,orb:_,cyl:b,art:M,sofa:T,table:A,plant:S,occlude:w,adaptModel:L,fixture:F,stop:P,wall:R,block:C,windowWall:G,shade:Y,environment:W,light:ie,downlights:q,finish:Se}=mr(s,o,10,{...e,study:c},t),we=N=>{let[I,K,se,be]=N.rect;return[n.sides[0]==="west"?I:o-I-se,n.sides[1]==="north"?K:10-K-be,se,be]},ve=N=>we(n.rooms.find(I=>I.id===N)),Ve=ve("dining")[0],We=Ve-1.5,H=r&&We>5.5,te=r&&n.style==="jade",ge=r&&n.style==="umber",xe=new xt({color:9670020,specular:16446686,shininess:42}),Pe=r&&typeof window<"u"?Cd({scene:s,root:d,refresh:t,adaptModel:L,lifetime:xe,style:c?.style||n.style,shade:Y}):null;r&&(y("handle",new er(.4,.086,9,28)),y("relief",new er(.49,.009,10,64)));function Ze(N,I,K=1,se=0){if(!Pe)return S(N,I,K,se);let be=K>1.2,_e=K<.48,ke=be?"tree":_e?"aloe":"plant",Ee=K*(be?1.22:_e?1.02:1.08),Q=Ee*(be?.46:_e?.61:.78);Pe.place(ke,N,se,I,Q,Ee,Q,N*1.3-I*.81);let ye=K*(be?.39:_e?.55:.53),Ye=Ee*(_e?.48:.36);w(N,se+Ye*.5,I,ye*.82,Ye,ye*.82),Y(N,I,ye*1.83,ye*1.83,se+.006)}let Je=new xt({color:16184558,specular:14606297,shininess:96,side:bt}),k=new xt({color:9214364,specular:4870741,shininess:12}),ae=new xt({color:2434858,specular:9144442,shininess:42});xe.userData={metal:.89,sheen:.61},k.userData={metal:.94,sheen:.54},ae.userData={sheen:.48},Je.userData={sheen:.36};let pe=new Map;function oe(N,I,K,se,be,_e,ke){let Ee=pe.get(N);Ee||(Ee=new Qs(N.map(([ye,Ye])=>new Le(ye,Ye)),36),pe.set(N,Ee));let Q=new ft(Ee,Je);Q.position.set(I,K,se),Q.scale.set(be,_e,ke),Q.castShadow=Q.receiveShadow=!0,d.add(Q)}let ue=[[0,0],[.32,0],[.38,.06],[.44,.24],[.49,.68],[.5,.96],[.49,1],[.468,1],[.455,.94],[.436,.65],[.4,.37],[.33,.22],[.22,.15],[0,.14]],Re=[[0,0],[.36,0],[.5,.85],[.495,1],[.36,.35],[0,.35]],Te=[];function de(N,I,K,se=0,be=3){let _e=r&&typeof window<"u";if(_e&&!Te.length)for(let[ke,Ee,Q]of[["Bombay","ARCHITECTURE","#20302f"],["FORM","STUDIES IN STONE","#783d27"],["Garden","BOTANICAL PLATES","#364940"]]){let ye=document.createElement("canvas");ye.width=384,ye.height=512;let Ye=ye.getContext("2d");Ye.fillStyle=Q,Ye.fillRect(0,0,384,512),Ye.strokeStyle="#d9be92",Ye.fillStyle="#efe0c6",Ye.textAlign="center",Ye.lineWidth=2,Ye.strokeRect(28,23,336,466),Ye.font="60px Georgia, serif",Ye.fillText(ke,196,132),Ye.font="14px sans-serif",Ye.fillText(Ee,196,175);for(let kt=0;kt<16;kt++)Ye.beginPath(),Ye.ellipse(196,320,72,93,kt*Math.PI/16,0,Math.PI*2),Ye.stroke();let pt=new ns(ye);pt.colorSpace=At,pt.anisotropy=4,d.scale.x*d.scale.z<0&&(pt.repeat.x=-1,pt.offset.x=1),Te.push(new xt({name:"print",map:pt,shininess:17,specular:1512724}))}Y(N,K,.444,.43,I+.0018);for(let ke=0;ke<be;ke++){let Ee=se+[0,-.092,.083][ke],Q=.216-ke*.009,ye=.289-ke*.015,Ye=I+.03*ke,pt=["trim","rust","sage"][ke];f(pt,N,Ye+.0015,K,Q,.003,ye,Ee),f("#e0d4bc",N,Ye+.015,K,Q-.009,.024,ye-.008,Ee),f(pt,N-(Q/2-.002)*Math.cos(Ee),Ye+.015,K+(Q/2-.002)*Math.sin(Ee),.005,.026,ye,Ee),f(_e?Te[ke]:pt,N,Ye+.0285,K,Q,.003,ye,Ee)}}function He(N,I,K,se,be=.19){b(se,N,I+.4*be,K,.07,be*.8,.07),b("brass",N,I+be*.9,K,.035,be*.2,.035),b("cloth",N,I+be*.43,K,.071,be*.33,.071)}function je(N,I,K,se,be,_e=0,ke=!1){for(let[Ee,Q,ye]of[[0,"brass",0],[.022,"light",.036],[.04,k,.061]]){if(ke){b(Q,N+Math.sin(_e)*Ee,K,I+Math.cos(_e)*Ee,se-ye,.036,se-ye,_e,0,Math.PI/2);continue}f(Q,N+Math.sin(_e)*Ee,K,I+Math.cos(_e)*Ee,se-ye,be-ye,.036,_e)}if(e.reflections){let Ee=e.ultra?1024:512,Q=new En(ke?new qr((se-.068)/2,80):new zt(se-.068,be-.068),{clipBias:.002,textureWidth:Ee,textureHeight:Ee,multisample:0,color:7764087}),[ye,Ye]=x(N+Math.sin(_e)*.061,I+Math.cos(_e)*.061);Q.position.set(ye,K,Ye),Q.rotation.y=Math.atan2(Math.sin(_e)*d.scale.x,Math.cos(_e)*d.scale.z),Q.layers.set(1),Q.visible=!1,s.add(Q)}}let U=Pd({registerShape:y,mesh:v,cyl:b,box:f,steel:xe,ultra:e.ultra}),E={west:"east",east:"west",north:"south",south:"north"};if(W([n.sides[1],E[n.sides[0]],E[n.sides[1]],n.sides[0]],(i.level-5)*.024),f("stone",o/2,-.09,5,o,.18,10),r&&e.reflections){let N=e.ultra?768:448,I=new En(new zt(o-1.54,5.94),{textureWidth:N,textureHeight:N,multisample:0,shader:{name:"Honed marble",uniforms:En.ReflectorShader.uniforms,vertexShader:`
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
          }`}}),[K,se]=x((o+1.54)/2,7);I.position.set(K,.001,se),I.rotation.x=-Math.PI/2,I.layers.set(1),I.material.transparent=!0,I.material.depthWrite=!1,I.userData.marble=!0,I.renderOrder=-1,s.add(I)}if(!r){for(let N=.5;N<o;N+=1.18)f("#b5a18d",N,.001,5,.006,.002,10);for(let N=0;N<10;N+=1.18)f("#b5a18d",o/2,.001,N,o,.002,.006)}f("white",o/2,a+.06,5,o,.12,10),R(o,5,.14,10,a),R(o/2,10,o,.14,a),q(o,10,a);for(let N=0;N<12;N++)f("wood",.0625+N*.125,.013,7,.12,.024,6);if(r){let N=K=>-.52*(1-((K-7)/3)**2);for(let K=0;K<24;K++){let se=4+K*6/24,be=4+(K+1)*6/24,_e=(N(se)+N(be))/2,ke=(se+be)/2,Ee=Math.hypot(N(be)-N(se),be-se),Q=Math.atan2(N(be)-N(se),be-se);f("glass",_e+.045,.585,ke,.017,1.079,Ee,Q),f("trim",_e+.045,1.14,ke,.047,.039,Ee+.002,Q),f("trim",_e+.045,.061,ke,.071,.087,Ee+.003,Q),f("stone",_e-.016,-.081,ke,.079,.177,Ee+.006,Q),K%4===0&&f("trim",N(se)+.045,.588,se,.03,1.106,.032)}f("trim",.045,.588,10,.03,1.106,.032);for(let K=0;K<96;K++){let se=4+(K+.5)/16,be=N(se);f("wood",be/2,.013,se,-be+.006,.024,.0624),f("stone",be/2,-.09,se,-be,.18,.0625)}}else{f("glass",.05,.57,7,.025,1.14,6),f("trim",.05,1.14,7,.05,.048,6);for(let N=4;N<=10;N+=1.5)f("trim",.05,.57,N,.035,1.14,.035)}if(Ze(.55,4.56,1.42,.026),Ze(.51,9.44,1.18,.026),C(.55,4.56,.58,.58,.12),C(.51,9.44,.48,.48,.12),Pe)Pe.place("chair",.81,.026,8.4,.71,.885,.796,Math.PI+.096),w(.81,.39,8.4,.54,.142,.65),w(.81,.62,8.69,.53,.39,.125);else{for(let N=0;N<9;N++)f("wood",.81,.31,8.4+(N-4)*.073,.74,.06,.062);for(let N of[-1,1]){for(let I of[-1,1])f("darkwood",.81+N*.325,.31,8.4+I*.27,.045,.57,.045);f("wood",.81+N*.325,.59,8.4,.073,.062,.73)}p("cloth",.81,.414,8.37,.61,.157,.62),p("sage",.81,.66,8.7,.62,.52,.124,0,0,.15)}Y(.81,8.4,1.2,1.25,.027),C(.81,8.4,.73,.74,.11),b("brass",.59,.25,7.69,.045,.46,.045),b("brass",.59,.04,7.69,.24,.026,.24),b("stone",.59,.47,7.69,.435,.036,.435),b(Je,.59,.545,7.69,.099,.112,.099),b("darkwood",.59,.602,7.69,.084,.005,.084),C(.59,7.69,.4,.4,.08),G(1.5,4,6,!1,a,2.45);let j;if(r){j=yd(s,{root:d,point:x,registerShape:y,mesh:v,box:f,cyl:b,texture:g},a,e),C(1.5,4.7,.11,1.4),C(1.5,8.7,.11,2.6);for(let N of[4.13,9.87])f("stone",1.5,a/2,N,.24,a,.26);for(let N of[1.46,1.54])f("brass",N,.028,7,.012,.019,6);f("white",1.72,a-.074,7,.51,.146,6),f("darkwood",1.95,a-.155,7,.04,.025,6);for(let N of[5.57,8.43]){f("trim",1.979,a-.069,N,.016,.068,2.23);for(let I of[.049,.067,.085])f("white",1.989,a-I,N,.016,.006,2.208);for(let I=-2;I<=2;I++)f("trim",1.998,a-.066,N+I*.427,.009,.061,.009)}v("drape","cloth",1.72,(a-.14)/2,4.61,.27,a-.17,1.03),v("drape","cloth",1.72,(a-.14)/2,9.33,.27,a-.17,1.21)}else R(1.5,4.7,.11,1.4,a),R(1.5,8.7,.11,2.6,a);for(let N of[5.4,7.4])f("trim",1.5,a/2,N,.1,a,.076);if(!r)for(let N of[4.12,7.66,9.83])for(let I=0;I<9;I++)b("cloth",1.63+Math.sin(I*1.5)*.054,a/2,N+(N>9?-1:1)*I*.075,.122,a-.06,.135);P("balcony",.86,6.9,-3,5.08,-.12),P("balcony-view",.56,6.35,-6,6.35,-.09),P("living-view",1.94,6.4,-4,6.4,-.08);let J=1.5+We/2,B=H?We-.86:We-.38;if(r&&!te){let N=H?3.04:2.74;f("cloth",J,.008,8.14,B,.014,N);let I=new zt(1,1,90,46),K=I.getAttribute("uv"),se=I.getAttribute("position");for(let ke=0;ke<K.count;ke++){let Ee=K.getX(ke),Q=K.getY(ke);se.setZ(ke,(91e-5*Math.sin(43*Ee+7*Q)+66e-5*Math.cos(57*Q-21*Ee))/.012),K.setXY(ke,.033+.934*Q,.014+.972*Ee)}I.computeVertexNormals();let be=g("carpet-fiber","media/light/weave.webp");be.wrapS=be.wrapT=un,be.repeat.set(6,11),be.colorSpace=Tn;let _e=new xt({name:"print",map:g("rug","media/light/carpet446999.webp"),color:ge?12043966:15391951,normalMap:be,normalScale:new Le(.26,.26),specular:1512465,shininess:9});_e.userData.fabric=1,_e.userData.slate=l,y("rug",I),v("rug",_e,J,.017,8.14,B,N,.012,0,0,-Math.PI/2);for(let ke of[-1,1]){let Ee=J+ke*(B/2+.019);for(let Q=0;Q<125;Q++){let ye=8.14+(.5-Q/124)*(N-.02);f("cloth",Ee,.011,ye,.051+.016*Math.sin(Q*3.17),.005,.011,.086*Math.cos(Q*.72))}}}else{f("cloth",J,.008,8,We-.25,.014,3.42);for(let N of[-1,1])for(let I of[.12,.155,.24])f("sage",J+N*((We-.25)/2-I),.016,8,.016,.001,3.42-2*I),f("sage",J,.016,8+N*(1.71-I),We-.25-I*2,.001,.016)}let z=r?3.03:J,V=r?2.84:We-.38;f("wood",z,.378,4.238,V,.316,.34),f("marble",z,.55,4.238,V+.03,.036,.356);for(let N=1;N<4;N++)f("trim",z+(N-2)*V/4,.378,4.41,.008,.32,.006);f("trim",z,1.267,4.105,1.527,.875,.083),f(ae,z,1.267,4.151,1.49,.837,.018),p("trim",z,.603,4.307,.9,.072,.102),de(z-(V-.57)*.42,.57,4.24,.15),Ze(z+(V-.57)*.42,4.245,.41,.568),C(z,4.237,V+.03,.36,.16);let Z=Math.min(We-.26,2.92),re=Pe&&(H||!ge)&&fd({mesh:v,registerShape:y,cyl:b,shade:Y,texture:g,ultra:e.ultra,titan:l,umber:ge,jade:te});if(Pe){let N=Math.min(Z,ge?2.8:te?2.64:2.59);C(J,9.23,Z,.94,.13),Pe.place(n.style,J,.015,9.23,N,ge?1.116:te?.97:1.106,.962,Math.PI),Y(J,9.23,N*1.46,1.74);for(let I of[-1,1])Y(J+I*N*.344,9.23,N*.79,1.32);Y(J,9.29,N*1.27,1.17,.021),w(J,.336,9.23,N*.94,.253,.82),w(J,.693,9.588,N*.86,.48,.131),ge||re.pillows(J,N)}else T(J,9.23,Z);if(H&&!te?cd({mid:J,registerShape:y,mesh:v,block:C,cyl:b,shade:Y,ceramic:oe,plate:Re,porcelain:Je,steel:xe,titan:l}):A(J,7.96,Math.min(.98,We*.32)),r&&n.style==="sand"&&ld({mid:J,mesh:v,registerShape:y,texture:g,titan:l,shade:Y}),r){de(J,.455,7.96,.53,2);let N=J+.292;Y(N,7.95,.255,.25,.457),_("stone",N,.543,7.95,.145,.191,.145),b("brass",N,.639,7.95,.052,.065,.052);for(let I=0;I<11;I++){let K=I*2.4,se=.27+.106*Math.sin(I*1.74)+.064*Math.cos(I*.78),be=Math.cos(K)*(.11+.006*I),_e=Math.sin(K)*(.11+.006*I),ke=Q=>[N+be*Q*Q,.652+se*Q,7.95+_e*Q*Q],Ee=ke(0);for(let Q=1;Q<=6;Q++){let ye=Q/6,Ye=ke(ye),pt=Ye[0]-Ee[0],kt=Ye[2]-Ee[2],xn=Ye[1]-Ee[1];if(b("#575738",Ye[0]-pt/2,Ye[1]-xn/2,Ye[2]-kt/2,.0037,Math.hypot(pt,kt,xn)+.002,.0037,-K,-Math.atan2(Math.hypot(pt,kt),xn)),Q>1){let _n=K+(Q%2?1.24:-1.24),On=1-.52*ye;v("leaf",["#4d6245","#748467","#536d4e"][(I+Q)%3],Ye[0]+Math.cos(_n)*.032*On,Ye[1]+.012,Ye[2]+Math.sin(_n)*.032*On,.046*On,.082*On,.013,-_n,-1.18,.17)}Ee=Ye}if(I%3!==1)for(let Q=0;Q<9;Q++){let ye=Q*2.4,Ye=.006+.018*(Q/8);_(Q%2?"#f1e6ba":"#fff1db",Ee[0]+Ye*Math.cos(ye),Ee[1]+.018*Math.sin(Q*3.62),Ee[2]+Ye*Math.sin(ye),.034,.012,.021,-ye,.44*Math.sin(Q+1),.6*Math.sin(ye))}}}if(r){let N=J-.24;b("brass",N,a-.025,7.94,.83,.046,.83),b("darkwood",N,a-.052,7.94,.79,.012,.79);for(let[I,K,se,be]of[[-.3,-.09,2.38,.235],[.13,.24,2.56,.211],[.21,-.19,2.247,.323]])F(N+I,7.94+K,a-.055,se,be)}else for(let N=0;N<3;N++)F(J-.18+.29*N,8+Math.sin(N*3.8)*.31,a,2.44-N*.13,.26+N*.055);let ce=We-.25;if(r){f("darkwood",J,a/2,9.9,ce,a,.06),f("white",J,a-.055,9.647,ce,.11,.575),f("brass",J,a-.114,9.365,ce,.016,.032),f("light",J,a-.115,9.47,ce,.018,.053);let N=Math.min(ce*.73,3.3);f(te?"marble":ge?"wood":"stone",J,a/2,9.826,N,a,.088);for(let I of[-1,1]){for(let K=N/2+.055;K<ce/2-.018;K+=.063)f("wood",J+I*K,a/2,9.82,.041,a,.085);if(f("brass",J+I*(N/2+.009),a/2,9.826,.018,a,.105),H&&I<0){let K=J+I*1.98;f("brass",K,1.696,9.728,.097,.94,.083),b("opal",K,1.697,9.666,.076,.671,.076)}}if(l){f("stone",J,2.012,9.657,2.76,.114,.286),f("light",J,1.952,9.705,2.68,.009,.018);let I=2.069;de(J-.49,I,9.64,-.045,3);for(let[se,be]of[-1,-.79,.819,1.013].entries()){let _e=[.326,.187,.159,.258][se],ke=J+be,Ee=["#326367","stone","#bc9772","marble"][se];_(Ee,ke,I+_e*.434,9.633,_e*.632,_e*.873,_e*.577),b(Ee,ke,I+_e*.864,9.633,_e*.25,_e*.27,_e*.25),b("brass",ke,I+_e,9.633,_e*.268,.006,_e*.268),Y(ke,9.633,_e*.74,_e*.68,I+.001)}let K=J+.418;v("handle","brass",K,I+.187,9.64,.396,.396,.305,.12),f("darkwood",K,I+.017,9.64,.248,.034,.122),ie(J,1.899,9.54,.49,1.18,!0)}else if(te)for(let I of[-1,1])M(J+I*.516,1.77,9.745,.827,.921,I<0?"west":"north",Math.PI);else if(ge)M(J,1.76,9.745,Math.min(We*.53,2.17),1.035,"west",Math.PI);else{let I=g("field","media/light/met436535.webp");I.offset.set(.034,.036),I.repeat.set(.928,.925),d.scale.x<0&&(I.offset.x=.962,I.repeat.x=-.928),M(J,1.77,9.745,1.446,1.188,"field",Math.PI),f("brass",J,2.496,9.592,.845,.032,.066),f("brass",J,2.499,9.706,.024,.026,.228),f("light",J,2.479,9.59,.785,.009,.044),ie(J,2.398,9.47,.71,1.25,!0)}}else{for(let N=0;N<Math.floor(ce/.062);N++)f("wood",1.68+N*.062,a/2,9.9,.043,a,.09);M(J,1.73,9.78,Math.min(We*.59,1.92),.97,"south",Math.PI)}if(H){Ze(2.41,9.15,1.57,.017),Y(2.41,9.15,.79,.79,.023),C(2.41,9.15,.63,.63,.11);let N=J+2.214,I=8.039;C(N,I,.938,.922,.12),Pe&&(re.chair(N,I),w(N,.404,I,.5,.174,.674),w(N+.291,.598,I+.186,.141,.346,.491,-.569));let K=J+2.41,se=9.146;C(K,se,.447,.447,.1),Y(K,se,.938,.938,.026),b("stone",K,.062,se,.438,.095,.438),b("brass",K,.12,se,.379,.023,.379),b("brass",K,.861,se,.037,1.537,.037),b("darkwood",K,.413,se,.083,.595,.083);let be=new Qs([new Le(.252,-.158),new Le(.195,.158)],144),_e=be.attributes.position;for(let Ee=0;Ee<_e.count;Ee++){let Q=Math.floor(Ee/2)%2===0?1.023:.974;_e.setXYZ(Ee,_e.getX(Ee)*Q,_e.getY(Ee),_e.getZ(Ee)*Q)}be.scale(1/.516,1/.316,1/.516),be.computeVertexNormals(),y("silk",be);let ke=new xt({color:14731673,emissive:16759913,emissiveIntensity:.73,side:bt,shininess:4});v("silk",ke,K,1.49,se,.516,.316,.516);for(let[Ee,Q]of[[1.332,.254],[1.648,.197]])v("handle","brass",K,Ee,se,Q*2.18,Q*2.18,.047,0,0,Math.PI/2);_("opal",K,1.468,se,.125,.155,.125),ie(K,1.331,se,1.971,2.098,!0)}else We>3&&!r&&Ze(1.875,9.24,1.03);P("living",Ve-.25,5.07,J-.86,8.55,-.18),ie(J,2.27,7.8,5.4);let[ne,,me]=ve("dining"),Ue=ne+me*.5,De=Math.min(1.2,me*.54);if(r)for(let N of H?[6,10.5,15]:[6,10.5]){let I=N+1.452;f("wood",I,1.64,4.092,1.73,1.291,.053),f("cloth",I,1.64,4.125,1.647,1.207,.021),b(te?"sage":"rust",I-.28,1.782,4.143,.667,.013,.667,0,0,Math.PI/2);for(let K=0;K<7;K++)v("relief","brass",I+.136,1.603,4.166,.927-K*.076,.927-K*.076,.785);f("brass",I,2.392,4.169,.764,.03,.16),f("light",I,2.377,4.221,.741,.009,.038),ie(I,2.266,4.457,1.1,1.44,!0)}b("wood",Ue,.38,6,De*.4,.76,De*.4),b("brass",Ue,.05,6,De*.48,.027,De*.48),b("brass",Ue,.729,6,De*.986,.018,De*.986),b(l||u?"marble":"wood",Ue,.773,6,De,.07,De),Y(Ue,6,De*2.2,De*2.2),C(Ue,6,De,De,.16);for(let N=0;N<(me<2?2:4);N++){let I=N*Math.PI/(me<2?1:2),K=Ue+Math.sin(I)*(De*.5+.2),se=6+Math.cos(I)*(De*.5+.2);if(Pe)Pe.place("dining",K,.002,se,.455,.986,.536,I+Math.PI),w(K,.427,se,.4,.083,.443,I),w(K+Math.sin(I)*.2,.685,se+Math.cos(I)*.2,.39,.415,.066,I),Y(K,se,.743,.785);else{p("sage",K,.47,se,.44,.1,.46,I),p("sage",K+Math.sin(I)*.2,.695,se+Math.cos(I)*.2,.44,.49,.1,I);for(let Q of[-1,1])for(let ye of[-1,1])b("darkwood",K+Q*.15,.21,se+ye*.15,.04,.46,.04)}let be=Ue+Math.sin(I)*(De/2-.169),_e=6+Math.cos(I)*(De/2-.169);b("cloth",be,.812,_e,.306,.007,.306),oe(Re,be,.816,_e,.247,.023,.247),p("sage",be,.843,_e,.081,.023,.164,I+.05);for(let Q of[-1,1])f(xe,be+Q*Math.cos(I)*.135,.823,_e-Q*Math.sin(I)*.135,.013,.013,.164,I);let ke=be-.16*Math.sin(I)+.125*Math.cos(I),Ee=_e-.16*Math.cos(I)-.125*Math.sin(I);b("glass",ke,.869,Ee,.076,.12,.076),r?b("glass",ke,.844,Ee,.07,.066,.07):b(xe,ke,.929,Ee,.076,.002,.076),C(K,se,.39,.39,.1)}if(F(Ue,6,a,2.13,.39),ie(Ue,2.08,6,4.5,4),l){b("wood",Ue,.84,6,.099,.064,.099),oe(ue,Ue,.865,6,.263,.068,.263);for(let N=0;N<42;N++){let I=N*2.39996,K=Math.sqrt(N/42)*.102;_(N%4?"#5b2534":"#803439",Ue+Math.sin(I)*K,.968-.053*(K/.102)**2+Math.sin(I*2.37)*.011,6+Math.cos(I)*K,.031,.034,.03)}}else{_("stone",Ue,.915,6,.18,.228,.18),b("stone",Ue,1.039,6,.081,.093,.081);for(let N=0;N<7;N++){let I=N*2.4,K=.14+N*.032,se=.27+.071*Math.sin(I),be=Math.sin(K)*Math.cos(I)*se,_e=Math.sin(K)*Math.sin(I)*se;b("#465234",Ue+be/2,1.05+se/2,6+_e/2,.004,se+.02,.004,-I,-K),v("leaf","#45612e",Ue+be,1.05+se*.8,6+_e,.055,.11,.013,-I,-.89);for(let ke=0;ke<4;ke++)v("leaf",N%3?"white":"rust",Ue+be+.017*Math.cos(1.57*ke),1.05+se,6+_e+.017*Math.sin(1.57*ke),.04,.058,.04,0,.3*Math.cos(ke))}}let Be=H?ne+.27:r?ne+me-1:me<2?ne+.56:me>4?ne+4:ne+.833,et=H?9.71:me<2?4.25:7.24,X=me<2?1:1.32;f("wood",Be,.47,et,X,.72,.33),f("stone",Be,.84,et,X+.035,.04,.37);for(let N=0;N<3;N++)f("brass",Be+(N-1)*X/3,.675,et+(me<2?.17:-.17),.164,.022,.032);de(Be-X*.28,.86,et,.02),Ze(Be+X*.3,et,.585,.86),C(Be,et,X,.34,.1),P("dining",ne+me-.155,4.72,Ue-.135,6.03,-.29);let[Ne,,Fe]=ve("kitchen"),Ce=o-.423;C(Ce,5.969,.72,3.13,.155),f("stone",o-.1,1.32,5.575,.05,.855,2.34),f("trim",o-.352,.064,5.575,.521,.126,2.34),r||f("stone",Ce,.919,5.575,.699,.056,2.34),f("light",o-.398,1.689,5.575,.067,.023,2.34),r&&(f("wood",o-.27,(a+2.888)/2,5.575,.383,a-2.888,2.34),f("darkwood",o-.37,2.886,5.575,.188,.013,2.34),f("brass",Ce-.334,.905,5.575,.018,.019,2.34));for(let N=0;N<4;N++){let I=4.7+N*.584;if(f(u?"#eae3d6":l?"#d5d9dc":te?"sage":"wood",o-.269,2.137,I,.389,.875,.576),f("wood",o-.269,2.736,I,.389,.303,.576),f("brass",o-.479,1.885,I-.181,.029,.263,.016),N===3||r&&N===1)continue;let K=N===0||N===2?3:1;for(let se=0;se<K;se++)f(u?"#e8dfd1":l?"#657787":"wood",o-.395,.116+(se+.5)*.775/K,I,.628,.775/K-.008,.576),f("brass",o-.735,.058+(se+1)*.775/K,I,.054,.014,.3)}f("wood",Ce,a/2,7.123,.685,a,.747),f(ae,Ce-.29,1.09,7.123,.147,2.082,.7);for(let[N,I]of[[.404,.641],[1.422,1.371]])p(xe,Ce-.345,N,7.123,.105,I,.677),f(ae,Ce-.406,N,7.123,.018,I-.03,.648),f(xe,Ce-.445,N,6.866,.058,I*.62,.023);if(f("brass",Ce-.369,2.311,7.127,.051,.019,.335),f(xe,Ce-.423,1.655,7.243,.02,.192,.174),f(ae,Ce-.438,1.656,7.243,.013,.179,.159),!r){for(let I=0;I<3;I++)f("light",Ce-.449,1.607+.039*I,7.255,.004,.008,.074-I*.016);p(xe,Ce,.95,5.219,.465,.019,.562),p(ae,Ce,.96,5.219,.412,.008,.511),b("brass",Ce+.256,1.121,5.219,.039,.35,.039),b("brass",Ce+.148,1.284,5.219,.032,.218,.032,0,Math.PI/2),b("brass",Ce+.043,1.256,5.219,.036,.086,.036),He(Ce+.245,.95,4.855,"trim",.168);let N=6.447;f(ae,Ce,.509,N,.636,.776,.576),f(xe,Ce-.322,.49,N,.028,.62,.555),f(ae,Ce-.341,.472,N,.029,.453,.506),f(xe,Ce-.383,.672,N,.061,.031,.491),f("trim",Ce-.347,.826,N,.038,.104,.524);for(let I of[-.173,.173])b(xe,Ce-.385,.828,N+I,.052,.041,.052,0,Math.PI/2);f("light",Ce-.371,.83,N,.01,.013,.078),f(ae,Ce,.966,N,.529,.038,.564);for(let I of[-1,1])for(let K of[-1,1]){let se=Ce+I*.116,be=N+K*.131;b(xe,se,.99,be,.148,.018,.148),b("trim",se,1.005,be,.115,.024,.115);for(let _e=0;_e<2;_e++)f(ae,se,1.017,be,.201,.029,.013,_e*Math.PI/2)}if(b(xe,Ce-.107,1.11,N+.117,.211,.157,.211),b(ae,Ce-.107,1.198,N+.117,.219,.022,.219),b(xe,Ce-.107,1.226,N+.117,.055,.041,.055),r)for(let I of[-1,1])v("handle",xe,Ce-.107,1.132,N+.117+I*.108,.072,.089,.075,Math.PI/2);f(xe,o-.371,1.716,N,.565,.101,.588),f(ae,o-.655,1.723,N,.009,.067,.556),f("light",o-.514,1.663,N,.063,.014,.465),p("wood",Ce+.141,1.135,5.8,.041,.428,.339,0,.144);for(let I=0;I<3;I++)b(I%2?"stone":"white",Ce-.071,1.047,5.665+I*.141,.117,.196,.117),b("wood",Ce-.071,1.154,5.665+I*.141,.119,.026,.119)}if(Fe>3){let N=o-2.452;f("wood",N,.451,5.961,.71,.894,1.363),f("stone",N,.927,5.961,.839,.067,1.504);for(let I=0;I<2;I++)f("stone",N,.46,5.24+I*1.436,.838,.916,.068);if(C(N,5.961,.83,1.5,.14),oe(ue,N,.963,5.928,.346,.122,.346),r){for(let I=0;I<23;I++)f(ge?"darkwood":"wood",N-.368,.45,5.315+.0585*I,.035,.855,.039);f("brass",N-.368,.054,5.96,.046,.028,1.345),Ze(N+.085,5.439,.314,.961),f("darkwood",N,.974,6.39,.362,.026,.27,.13)}if(Pe){let I=function(K,se,be,_e,ke,Ee){let Q=_e?.074:.095;Pe.place(_e?"lemon":"apple",N+K,se,5.928+be,Q,_e?.105:.086,Q,ke,Ee)};Y(N,5.928,.54,.54,.962),I(0,.979,0,!1,.78,-.02);for(let K=0;K<6;K++){let se=K*Math.PI/3;I(.096*Math.cos(se),.993,.096*Math.sin(se),K%2===1,-se,.12*(K%3-1))}for(let K=0;K<3;K++){let se=(K*2+.5)*Math.PI/3;I(.056*Math.cos(se),1.054,.056*Math.sin(se),K===1,-se,-.22)}}else for(let I=0;I<6;I++)_(r?I%2?"#da7e17":"#86a12f":I%2?"rust":"sage",N+.089*Math.cos(1.26*I),1.083+(I===5?.103:0),5.928+.082*Math.sin(1.26*I),.104,.119,.105);F(N,5.96,a,2.173,.308)}r&&dd({w:o,k:Ce,kw:Fe,box:f,round:p,cyl:b,orb:_,mesh:v,registerShape:y,shade:Y,steel:xe,enamel:ae,porcelain:Je,ceramic:oe,bowl:ue,plate:Re,plant:Ze,study:c,mirrorX:d.scale.x,mirrorZ:d.scale.z}),P("kitchen",Ne+.1,Fe>3?6.992:6.753,o-.48,5.84,Fe>3?-.145:-.242),ie(o-1.23,2.12,5.4,4.9);let[Ie,,Me]=ve("entry"),qe=Ie+Me*.465;f("darkwood",qe,1.228,9.886,1.196,2.455,.138),f("wood",qe,1.186,9.799,1.031,2.361,.053);for(let N=0;N<6;N++)f("darkwood",qe+.47-N*.044,1.186,9.765,.017,2.36,.026);f("brass",qe-.393,1.085,9.748,.061,.296,.053),f("brass",qe-.303,1.097,9.706,.206,.031,.039),b("brass",qe,1.537,9.766,.038,.021,.038,0,0,Math.PI/2),f("stone",qe,.008,9.69,1.178,.016,.176),f("cloth",qe,.007,8.84,1.022,.014,1.258);for(let N of[-1,1])f("sage",qe,.015,8.84+N*.552,.965,.003,.071);je(Ie+.092,8.597,1.214,1.227,2.201,Math.PI/2),f("wood",o-.28,.51,8.79,.39,.815,1.51),C(o-.28,8.79,.39,1.51),f("darkwood",o-.277,.051,8.79,.32,.102,1.454),f("stone",o-.29,.94,8.79,.42,.055,1.55);for(let N=0;N<3;N++)f("wood",o-.48,.508,8.298+N*.492,.034,.805,.485),f("brass",o-.516,.824,8.298+N*.492,.041,.017,.214);if(de(o-.309,.969,8.411,.13),oe(ue,o-.318,.969,8.801,.235,.069,.235),Ze(o-.293,9.273,.539,.969),F(qe,8.649,a,2.414,.311),r){let N=g("flowers","media/light/met436121.webp"),I=g("wave","media/light/met45434.webp");if(d.scale.x*d.scale.z<0)for(let K of[N,I])K.repeat.x=-1,K.offset.x=1;M(o-.095,1.79,8.78,1.04,.875,"flowers",-Math.PI/2)}else M(o-.095,1.79,8.78,1.04,.84,"east",-Math.PI/2);P("entry",Ie+Me*.305,7.653,qe+.154,9.691,-.149),ie(Ie+Me*.56,2.28,8.51,7,4.3,!0);let fe=r&&od(s,d,m,x);function Ae(N,I,K){let se=N+K-.84,be=se-.56;R((N+be)/2,I,be-N,.13,a),R(N+K-.135,I,.27,.13,a),f("white",se,(a+2.39)/2,I,1.18,a-2.39,.14);for(let _e of[-1,1])f("wood",se+_e*.55,1.2,I,.065,2.4,.186);if(f("wood",se,2.36,I,1.18,.11,.184),f("white",se-.767,1.143,I+(I===4?.073:-.073),.144,.104,.021),f("brass",se-.767,1.143,I+(I===4?.088:-.088),.057,.058,.016),fe){fe(se,I);for(let _e of[-1,1]){f("trim",se,2.303,I+_e*.04,1.04,.016,.025),f("brass",se,.026,I+_e*.049,1.051,.005,.007);for(let ke of[-1,1])f("brass",se+ke*.524,1.175,I+_e*.094,.008,2.285,.006)}}return se}for(let N of n.rooms.filter(I=>I.media==="bath")){let[I,K,se]=we(N),be=Ae(I,K,se);R(I,K+1.25,.12,2.5,a,"stone"),R(I+se,K+1.25,.12,2.5,a,"stone"),f("stone",I+se/2,a/2,9.91,se,a,.06),f("marble",I+se/2,.012,8.75,se-.1,.023,2.4);let _e=se<2.5,ke=N.id==="shower",Ee=I+(_e?1.395:se/2+.036),Q=_e?1.021:se-1.936,ye=ke?"darkwood":"wood";for(let vt=1;vt<5;vt++)f("#b5a18d",I+se*.5,vt*.612,9.873,se-.145,.005,.014);for(let vt of[-1,1]){let D=vt<0?I+.061:I+se-.061;for(let $=1;$<5;$++)f("#b5a18d",D,$*.612,8.741,.004,.003,2.26);for(let $=1;$<4;$++)f("#b5a18d",D,a*.5,7.5+$*.612,.004,a,.003)}f(ye,Ee,.486,9.618,Q,.494,.449),f("trim",Ee,.486,9.394,Q-.01,.489,.013);for(let vt of[.365,.617]){f(ye,Ee,vt,9.376,Q,.236,.048);for(let D of[-.124,.124])b("brass",Ee+D,vt+.027,9.335,.016,.042,.016,0,0,Math.PI/2);b("brass",Ee,vt+.027,9.314,.016,.314,.016,0,Math.PI/2)}f(ke?"marble":"stone",Ee,.781,9.616,Q+.038,.093,.536),Y(Ee,9.591,Q*1.8,.998,.026),C(Ee,9.61,Q,.536),c&&!ke?je(Ee,9.853,1.761,.98,.98,Math.PI,!0):je(Ee,9.853,1.761,Q-.047,1.161,Math.PI),He(Ee-.346,.83,9.671,"trim"),He(Ee-.423,.83,9.553,Je,.148);for(let vt=0;vt<3;vt++){let D=Ee+.373+(vt===1?.006:0),$=.861+.056*vt,le=vt===1?"sage":"cloth";p(le,D,$,9.572,.172,.061,.288);for(let he of[-1,1])p(le,D,$+.013*he,9.434,.169,.025,.024)}for(let vt of[-1,1]){let D=Ee+vt*.5*Q;b("brass",D,1.721,9.756,.044,.781,.044),b("light",D,1.735,9.756,.048,.682,.048);for(let $ of[-.301,.301])b("brass",D,1.735+$,9.829,.022,.135,.022,0,0,Math.PI/2);r&&ie(D,1.603,9.634,1.19,1.28,!0)}let Ye=I+(_e?.463:se-.462);f("stone",Ye,.542,9.786,.684,1.085,.188),f("marble",Ye,1.104,9.775,.695,.046,.216),f(xe,Ye,.896,9.677,.247,.154,.03);for(let vt of[-1,1])b("brass",Ye+.05*vt,.894,9.655,.076+.013*vt,.017,.076+.013*vt,0,0,Math.PI/2);p(Je,Ye,.294,9.567,.335,.255,.292),oe(ue,Ye,.154,9.422,.393,.278,.546),_(Je,Ye,.445,9.422,.392,.05,.539),C(Ye,9.505,.382,.687,.139),Y(Ye,9.431,.719,.913,.028);let pt=_e?.793:.904,kt=_e?1.331:1.54,xn=_e?9.022:9.852,_n=I+.079+pt/2,On=xn-kt/2;f("marble",_n,.051,On,pt,.052,kt),f(xe,_n,.078,xn-.174,.433,.005,.031),f("glass",I+.08+pt,1.129,On+.207,.019,2.111,kt-.414);for(let vt of[xn,xn-kt+.414])f("brass",I+.08+pt,1.129,vt,.023,2.127,.024);f("brass",I+.08+pt,2.188,On+.207,.028,.028,kt-.407),f("brass",I+.08+pt,1.039,xn-kt+.485,.046,.275,.026),C(_n,On,pt,kt,.093);let Bn=xn-.557;b("brass",I+.156,1.632,Bn,.028,1.272,.028),b("brass",I+.336,2.249,Bn,.03,.394,.03,0,Math.PI/2),b("brass",_n,2.216,Bn,.332,.049,.332),b(xe,_n,2.188,Bn,.309,.013,.309),b("brass",I+.17,1.039,Bn,.061,.312,.061,0,0,Math.PI/2),f("marble",I+.168,1.414,Bn-.392,.206,.034,.364);for(let vt=0;vt<3;vt++)He(I+.171,1.432,Bn-.5+vt*.101,vt===1?"white":"trim",.177+vt*.032);U.bath(I,Ee,I+se-.139,Bn,xn,_n),f("cloth",Ee,.031,8.906,Q-.038,.012,.593),P(N.id,be+(_e?.209:.135),7.82,ke?_n+.186:Ee-.143,ke?Bn:9.423,-.287),ie(be,2.38,8.77,_e?5.3:6.5,4,!0)}for(let N of n.rooms.filter(I=>["main","second","third","fourth"].includes(I.id))){let[I,,K]=we(N),se=Ae(I,4,K);R(I,2,.12,4,a),G(I,0,K,!0,a),f("wood",I+K*.5,.28,.05,K,.56,.12),f("floorboards",I+K*.5,.007,2,K-.1,.013,3.95),f("cloth",I+1.98,.016,2,2.5,.005,3.12);for(let Q of[-1,1])for(let ye of[.043,.098])f("sage",I+1.98+Q*(1.25-ye),.019,2,.016,.001,3.12-2*ye),f("sage",I+1.98,.019,2+Q*(1.56-ye),2.5-2*ye,.001,.016);if(r){f("white",I+K/2,a-.05,.225,K,.1,.44),f("trim",I+K/2,a-.108,.186,K-.17,.018,.027),f("marble",I+K/2,.554,.083,K-.14,.028,.161);for(let Q of[-1,1]){let ye=Q<0?.92:.738,Ye=Q<0?I+.456+ye/2:I+K-.463-ye/2;v("voile",j,Ye,(a+.482)*.5,.134,ye,a-.688,.082),f("trim",I+K*.5+Q*(K*.5-.54),a-.111,.151,.84,.016,.044)}v("drape","cloth",I+K-.415,(a-.076)/2,.186,.197,a-.164,.68,-Math.PI/2),v("drape","cloth",I+.417,(a-.076)/2,.212,.174,a-.164,.712,-Math.PI/2)}else for(let Q=0;Q<9;Q++)b("cloth",I+K-.11-Q*.071,a/2,.17+.05*Math.sin(Q*1.8),.148,a-.05,.115);let be=l&&N.id==="fourth";be&&(je(I+1.719,3.907,1.625,1.124,1.124,Math.PI,!0),f("wood",I+1.719,.892,3.831,1.578,.121,.206),f("brass",I+1.719,.954,3.831,1.578,.007,.206),He(I+1.285,.958,3.816,Je,.136),He(I+1.413,.958,3.831,"brass",.092),Ze(I+2.299,3.824,.324,.958),C(I+1.719,3.831,1.578,.206,.085));let _e=I+.15;f(be?"#a0c3b4":N.id==="third"?"darkwood":"wood",_e,1.025,2,.16,2.05,3.3),f("light",_e+.02,2.07,2,.18,.026,3.28);for(let Q of[-1,1])f("brass",_e+.091,1.03,2+Q*1.578,.019,2.037,.021);let ke=be?"#bfddca":N.id==="second"?"sage":r&&N.id==="main"?"velvet":"cloth";if(u&&N.id==="main")for(let Q=0;Q<11;Q++)for(let ye=0;ye<5;ye++){let Ye=.75+Q*.25,pt=.519+ye*.231;p("velvet",_e+.105,pt,Ye,.15,.231,.25),Q<10&&ye<4&&_("brass",_e+.153,pt+.115,Ye+.125,.018,.019,.019)}else for(let Q=0;Q<10;Q++){let ye=h?.357*Math.sqrt(1-((Q-4.5)/5)**2):0;p(ke,_e+.1,.945+ye/2,.785+.27*Q,.13,1.096+ye,.264)}for(let Q=0;Q<40;Q++){let ye=h?.146:.51;f(be?"#accfc0":"wood",_e+.095,2.025-ye/2,.438+Q*.08,.042,ye,.036)}for(let Q of N.id==="third"?[1.28,2.68]:[2]){let ye=N.id==="third"?1:N.id==="main"?1.93:1.62;Y(I+1.4,Q,3.44,ye*1.72,.022),f("darkwood",I+1.28,.089,Q,1.93,.146,ye-.207),f("wood",I+1.28,.273,Q,2.15,.326,ye);for(let pt of ye>1?[-.25,.25]:[0])f("darkwood",I+2.369,.267,Q+ye*pt,.032,.23,ye>1?ye/2-.062:ye-.069),f("brass",I+2.394,.334,Q+ye*pt,.028,.018,.233);p("white",I+1.33,.49,Q,2.09,.25,ye);let Ye=l?{main:5401482,second:11243906,third:4414843,fourth:6787716}[N.id]:u&&N.id==="fourth"?8825792:N.id==="third"?6716297:N.id==="main"?te?3039570:ge?9717031:9204317:12089430;U.bed(I,Q,ye,Ye),C(I+1.34,Q,2.25,ye+.14)}if(N.id!=="third"){for(let Q of[.72,3.31]){b("darkwood",I+.59,.329,Q,.417,.53,.417);for(let ye=0;ye<42;ye++){let Ye=ye*Math.PI/21;f("wood",I+.59+.212*Math.sin(Ye),.331,Q+.212*Math.cos(Ye),.023,.505,.023,Ye)}b("brass",I+.59,.068,Q,.401,.062,.401),b("brass",I+.59,.593,Q,.467,.031,.467),b("marble",I+.59,.624,Q,.493,.038,.493),C(I+.59,Q,.464,.464,.083),U.pendant(I+.58,Q,a,1.525),r&&ie(I+.731,1.31,Q,1.69,1.72,!0)}de(I+.59,.644,3.31,.131),Ze(I+.59,.72,.334,.644)}else U.pendant(I+.609,1.98,a,1.626),r&&ie(I+.78,1.397,1.98,2.17,1.76,!0),b("wood",I+.623,.311,1.98,.273,.598,.273),b("brass",I+.623,.62,1.98,.284,.03,.284);f(be?"#89aa99":"wood",I+K-.32,a/2,2,.47,a,1.56),C(I+K-.32,2,.48,1.57);for(let Q=0;Q<3;Q++){if(f(be?"#a9cdbf":l&&N.id==="main"?"wood":"darkwood",I+K-.568,a*.505,1.485+Q*.515,.035,a*.974,.504),be){let ye=I+K-.592,Ye=1.485+Q*.515;for(let pt of[-1,1])f("#d7e8dc",ye,1.32,Ye+pt*.19,.018,2.32,.012);f("#d7e8dc",ye,.16,Ye,.018,.012,.39);for(let pt=0;pt<18;pt++){let kt=(pt+.5)*Math.PI/18;f("#d7e8dc",ye,2.48+.19*Math.sin(kt),Ye+.19*Math.cos(kt),.018,.034,.012,0,0,-kt)}}f("brass",I+K-.619,1.288,1.613+Q*.515,.059,.72,.019)}if(N.id==="second"){let Q=I+K-.353;f("wood",Q,.744,.693,.563,.064,.991);for(let ye of[.257,1.139])f("wood",Q,.378,ye,.56,.72,.041);C(Q,.693,.55,.991,.105),f(xe,Q-.053,.79,.587,.225,.017,.323),f(ae,Q+.079,.896,.587,.021,.198,.321,0,-.2),de(Q,.779,.995),b("darkwood",Q-.537,.239,.723,.084,.426,.084),b("brass",Q-.537,.034,.723,.34,.04,.34),p("sage",Q-.537,.49,.723,.392,.123,.382),C(Q-.537,.723,.373,.373,.113),F(Q,.863,a,1.54,.19)}if(K>5){Ze(I+K-.664,.52,1.21),C(I+K-.664,.52,.524,.524,.106);let Q=I+2.932;for(let ye of[-1,1]){for(let Ye of[-1,1])b("darkwood",Q+.182*Ye,.226,2+.628*ye,.048,.327,.048),b("brass",Q+.182*Ye,.054,2+.628*ye,.048,.066,.048);b("brass",Q,.118,2+.628*ye,.016,.361,.016,0,Math.PI/2)}p("darkwood",Q,.369,2,.47,.048,1.414),p("brass",Q,.392,2,.472,.009,1.416);for(let ye=-4;ye<=4;ye++)p("cloth",Q,.458,2+ye*.159,.506,.131,.158);C(Q,2,.51,1.443,.144),de(Q,.524,2.372,.118),M(I+K*.55,1.58,3.9,1.61,1.12,r?"wave":"south",Math.PI),r&&(f("brass",I+K*.55,2.319,3.813,.057,.042,.217),f("brass",I+K*.55,2.319,3.692,.795,.032,.064),f("light",I+K*.55,2.302,3.692,.751,.007,.039),ie(I+K*.55,2.228,3.702,.54,1.43,!0))}P(N.id,Math.min(se-.105,I+5.26),3.42,I+1.37,1.764,K>5?-.175:-.211);let Ee=I+K*(N.id==="second"?.625:.68);P(N.id+"-view",Ee,.636,Ee,-5,-.09),ie(I+1.55,2.46,2.43,4,6,!0)}let Oe=Se();return Pe?.fill(),Oe}function b_(s,e){let t=new zt(6,13.5),n={name:"PoolWater",uniforms:{...En.ReflectorShader.uniforms,textureMatrix:{value:new nt},time:{value:0}},vertexShader:`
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
      }`},i=e.ultra?1024:512,r=e.reflections?new En(t,{shader:n,textureWidth:i,textureHeight:i,multisample:0,clipBias:.001}):new ft(t,new Pt(n));r.position.set(5.2,-.057,9),r.rotation.x=-Math.PI/2,r.layers.set(1);let o=r.onBeforeRender;r.onBeforeRender=function(...a){e.reduced||(this.material.uniforms.time.value=performance.now()*64e-5),o.apply(this,a)},s.add(r)}function Ld(s,e,t){let{root:o,box:a,round:c,cyl:l,orb:u,shade:h,plant:d,windowWall:m,environment:g,wall:x,block:f,stop:p,light:v,downlights:y,fixture:_,finish:b}=mr(s,19,18,{...e,u:null},t),M=new xt({color:11384763,specular:16578798,shininess:76}),T=new xt({color:3422268,specular:6512729,shininess:24}),A=Math.PI/2;g(["north","east","south","west"],.01,.95);let S=(P,R,C,G)=>a("stone",P,-.123,R,C,.246,G);S(6.3,1.125,12.6,2.25),S(6.3,16.875,12.6,2.25),S(1.1,9,2.2,13.5),S(10.4,9,4.4,13.5),a("floorboards",15.8,-.1,9,6.4,.2,18);for(let P of[2.04,8.36]){a("marble",P,.003,9,.32,.038,13.51);for(let R=0;R<=18;R++)a("trim",P,.022,2.25+.75*R,.319,.001,.006)}for(let P of[2.09,15.91]){a("marble",5.2,.003,P,6.64,.038,.32);for(let R=-4;R<=4;R++)a("trim",5.2+.75*R,.022,P,.006,.001,.319)}f(5.2,9,6,13.5,.18),b_(o,e);for(let P of[12.47,13.05]){let R=new Kn([[8.47,0],[8.47,.39],[8.41,.6],[8.24,.69],[8.04,.63],[7.91,.45],[7.86,-.24]].map(([G,Y])=>new O(G,Y,P))),C=new ft(new mi(R,29,.024,10,!1),M);C.castShadow=C.receiveShadow=!0,o.add(C),l(M,8.47,.032,P,.126,.026,.126)}f(8.29,12.76,.45,.61),m(0,0,19,!0,4.4),m(0,0,18,!1,4.4),x(19,9,.16,18,4.4,"white"),x(9.5,18,19,.16,4.4,"stone"),a("white",9.5,4.4+.08,9,19,.16,18);for(let P=0;P<74;P++){let R=.13+P*.243;for(let[C,G]of[[1.26,2.52],[10.16,4.87]])a("wood",C,4.4-.115,R,G,.218,.106)}for(let P of[2.57,7.67])a("darkwood",P,4.4-.147,9,.13,.291,18),a("light",P,4.4-.297,9,.071,.012,17.85);for(let P=0;P<4;P++){let R=2.25+4.5*P;a("white",5.12,4.4-.072,R,4.96,.14,4.4),a("brass",5.12,4.4-.155,R,4.94,.024,.016)}for(let P of[1.9,6.35,10.81,15.26])x(.21,P,.42,.47,4.4,"marble"),a("brass",.43,4.4/2,P,.016,4.4,.049),a("light",.438,2.15,P,.025,1.72,.041);for(let P of[.76,9.4,11.8])for(let R of[.73,17.24])d(P,R,1.79),f(P,R,.78,.78);m(12.6,0,9.6,!1,4.4,4.8),f(12.6,1.85,.1,3.7),f(12.6,7.75,.1,3.7),x(15.8,9.6,6.4,.176,4.4,"white");for(let P of[11.225,16.375])x(12.6,P,.18,3.25,4.4,"wood");a("wood",12.6,3.7,13.8,.18,1.4,2.15);for(let P of[12.84,14.76])a("brass",12.6,1.5,P,.212,3,.042);for(let P of[11.225,16.375]){for(let R=-16;R<=16;R++)a("darkwood",12.481,2.2,P+R*.092,.069,4.4,.041);a("light",12.422,2.22,P,.045,1.53,.046)}y(19,9.45,4.4);for(let P of[2.1,6.65,11.1,15.6])v(10.9,3.05,P,9.1,5),_(11.52,P,4.4-.22,2.74,.39);function w(P,R,C,G=0){l("cloth",P,R,C,.149,.49,.149,G,0,A),l("sage",P,R,C,.15,.09,.15,G,0,A)}function L(P,R,C){l("glass",P,R+.105,C,.071,.21,.071),l("#b6d1cc",P,R+.083,C,.065,.155,.065),l(M,P,R+.224,C,.04,.034,.04)}for(let P of[2.52,5.48,8.44,11.4,15.6]){f(11.06,P,2.14,.843),h(11.06,P,3.11,1.58);for(let C of[-1,1])a("darkwood",11.04,.178,P+C*.342,1.96,.296,.069);c("wood",11.06,.318,P,2.14,.13,.84),c("cloth",10.658,.452,P,1.33,.151,.8),c("cloth",11.674,.637,P,.81,.149,.8,0,.513),c("sage",11.858,.836,P,.219,.122,.64,0,.515),w(10.243,.598,P);let R=P+.763;l("brass",10.69,.04,R,.409,.08,.409),l("brass",10.69,.285,R,.04,.49,.04),l("marble",10.69,.534,R,.485,.061,.485),L(10.68,.565,R),f(10.69,R,.43,.43,.142)}p("pool",5.62,17.17,4.67,4.03,-.18);function F(P){f(P,1.78,.87,2.16),h(P,1.78,1.54,2.86),c(T,P,.13,1.78,.895,.2,2.06),a("#1c2228",P,.233,1.78,.637,.034,1.98),c(T,P,.306,1.78-.868,.86,.18,.41),l(T,P,.175,1.78+.965,.17,.842,.17,0,A);for(let C of[-1,1])a(M,P+C*.377,.24,1.78,.031,.026,1.85),c(T,P+C*.391,.772,1.78-.612,.085,1.26,.128,0,0,.185),c(T,P+C*.391,1.115,1.78-.216,.072,.079,.593,0,0,-.159),l(M,P+C*.391,1.102,1.78-.117,.073,.154,.073,0,0,A-.159),l("#b6b4a8",P+C*.263,1.071,1.78-.457,.096,.106,.096);c(T,P,1.106,1.78-.462,.816,.09,.265),c(T,P,1.349,1.78-.44,.509,.377,.081,0,0,-.24),a("#0c1f28",P,1.349,1.78-.39,.465,.301,.012,0,0,-.24);for(let C=-9;C<=9;C++){let G=.051+.048*Math.sin(C*.57);a("#65adae",P+.021*C,1.306+G/2,1.78-.37-.119*G,.012,G,.005,0,0,-.24)}a("light",P,1.437,1.78-.403,.302,.009,.009,0,0,-.24),l("#ad392c",P,1.174,1.78-.409,.082,.047,.082)}for(let P of[13.93,15.83,17.73])F(P);d(18.29,3.57,1.6),f(18.29,3.57,.742,.742),a("#393d41",16.1,.009,7.05,5.44,.013,4.27);for(let P=0;P<2;P++){let R=6.31+P*1.68;f(15.63,R,1.59,.53);for(let C of[-1,1])c(T,15.63+C*.535,.067,R,.072,.08,.519),a(M,15.63+C*.537,.244,R,.084,.369,.107);a(T,15.61,.352,R,1.39,.074,.089),c("trim",15.157,.462,R,.477,.137,.411),c("trim",15.948,.624,R,1.047,.131,.411,0,.306)}for(let P of[4.88,8.82])f(18.4,P,.79,.15),a(T,18.4,.035,P,.78,.07,.11),c(T,18.445,.655,P,.1,1.35,.12,0,.182);f(18.4,6.85,.79,3.95);for(let P=0;P<3;P++){let R=18.248+P*.115,C=.456+P*.408;for(let G of[-1,1])a(T,R+G*.13,C-.041,6.85,.118,.086,4.05);for(let G=-5;G<=5;G++){let Y=6.85+G*.351,W=.165+.055*P+.006*G;l(M,R,C+W/2,Y,.041,.42,.041,0,A);for(let ie of[-1,1])l(T,R+ie*.137,C+W/2,Y,W,.161,W,0,A),l(M,R+ie*.221,C+W/2,Y,W*.39,.011,W*.39,0,A)}}for(let P=0;P<54;P++)a("wood",13.04+P*.107,2.24,9.473,.063,4.31,.093);for(let P of[14.5,17.25])v(P,3.51,6.52,13,6);p("gym",13.41,5.7,16.55,1.46,-.174),a("wood",15.8,3.348,13.8,6.4,.23,8.4),a("darkwood",15.8,3.193,13.8,5.76,.13,7.76);for(let P of[12.945,18.65])a("light",P,3.112,13.8,.035,.032,7.75);for(let P of[9.977,17.623])a("light",15.8,3.112,P,5.73,.032,.035);for(let P=0;P<75;P++)a("wood",18.868,1.625,9.775+P*.109,.11,3.25,.065);for(let[P,R,C]of[["light",18.761,1.86],["brass",18.73,1.792],["marble",18.681,1.731]])l(P,R,1.815,13.8,C,.081,C,0,A);for(let P of[11.65,15.95]){f(16.088,P,2.165,.946),h(16.088,P,3.525,1.893),a("darkwood",16.085,.329,P,1.769,.586,.684),a("brass",16.085,.055,P,1.805,.047,.717),c("cloth",16.088,.699,P,2.149,.244,.939),c("sage",16.531,.821,P,.612,.025,.968),c("cloth",16.85,.899,P,.464,.161,.63),w(15.399,.898,P);for(let R=0;R<3;R++)u("trim",16.32+.077*R,.872,P-.22+.14*R,.11,.071,.137),_(17.96+.188*R,P-.11+R*.19,3.14,2.28+.23*R,.26-.033*R);v(17.642,2.443,P,7.44,4.4),d(13.7,P,1.57),f(13.7,P,.733,.733)}for(let P of[10.414,17.186])d(18.144,P,1.518),f(18.144,P,.686,.686);f(18.22,13.8,.722,5.49),a("darkwood",18.221,.344,13.8,.645,.57,5.49),a("marble",18.221,.644,13.8,.723,.087,5.46),a("light",17.896,.553,13.8,.008,.026,5.325);for(let P of[11.6,16])for(let R=-1;R<=1;R++){let C=.798+R*.021;l("cloth",18.05,C,P+R*.175,.121,.217+.042*R,.121),u("opal",18.05,C+.156+R*.021,P+R*.175,.029,.071,.032)}return l("brass",18.245,.724,13.8,.515,.072,.515),l("stone",18.245,.821,13.8,.474,.18,.474),l("#8fb2a9",18.245,.913,13.8,.432,.008,.432),v(17.601,1.702,13.8,4.95,3.7),v(14.315,2.803,13.8,6.41,5.79),p("spa",13.03,12.77,17.387,15.48,-.154),b()}function Ud(s,e,t){if(e.estate&&["pool","gym","spa"].includes(e.a.id))return Ld(s,e,t);let n=e.a.id==="roof",{box:i,round:r,mesh:o,orb:a,cyl:c,art:l,sofa:u,table:h,plant:d,fixture:m,stop:g,wall:x,block:f,windowWall:p,shade:v,environment:y,light:_,downlights:b,finish:M}=mr(s,16,17,{...e,u:null},t),T=4.7;y(n?["north","east","south","west"]:["park","east","garden","park"],n?.09:-.055,n?.83:1.04),i("stone",8,-.13,8.5,16,.26,17);for(let S=1;S<17;S++)i("#ae9780",8,.003,S,16,.004,.007),i("#ae9780",S,.003,8.5,.007,.004,17);function A(S,w){for(let L of[-3,3])for(let F of[-2.8,2.8])i("wood",S+L,1.58,w+F,.2,3.16,.2),f(S+L,w+F,.2,.2);for(let L=-10;L<=10;L++)i("wood",S+L*.34,3.25,w,.136,.25,6.6);for(let L of[-2.8,2.8])i("darkwood",S,3.1,w+L,6.96,.23,.22);u(S,w+2.05,3.1),u(S,w-2.05,3.1,-1),h(S,w,1.36)}if(n){for(let S=0;S<2;S++){let w=S?15.95:.05,L=S?16.95:.05;i("trim",w,1.17,8.5,.08,.05,17),i("glass",w,.57,8.5,.035,1.13,17),i("trim",8,1.17,L,16,.05,.08),i("glass",8,.57,L,16,1.13,.035);for(let F=0;F<17;F+=1.5)i("trim",w,.55,F,.055,1.1,.052),i("trim",F,.55,L,.055,1.1,.052)}A(5,7);for(let S=0;S<12;S++)d(14.96,S+2,1.32+S%3*.35),d(1+S,15.92,1.26+S%4*.19);f(14.96,7.4,1.1,13),f(6,15.92,14,1.5);for(let S=0;S<5;S++){let w=3+2*S;i("wood",w,.24,1.53,.9,.29,2),r("cloth",w,.47,1.53,.89,.18,1.98),r("sage",w,.63,2.14,.78,.21,.57),f(w,1.53,.96,2)}g("roof",10.25,10.47,4.2,6.35,-.11),g("skyline",1.11,5.65,-10,5.4,-.1),g("lounge",3.55,7.84,6.2,6.4,-.16)}else{i("white",8,T+.1,5,16,.2,10),b(16,10,T),x(8,0,16,.18,T,"stone"),x(16,5,.19,10,T,"wood"),p(0,0,10,!1,T),p(0,10,16,!0,T,8),f(3.4,10,6.8,.1),f(12.6,10,6.8,.1);for(let S of[1,5,11,15])x(S,9.92,.32,.39,T,"stone");for(let S=0;S<96;S++)i("wood",1+S*.083,T*.5,.22,.047,T,.18);l(4.95,2.5,.36,3.6,1.72,"west"),i("marble",5.5,.64,2.14,5.72,1.19,1.11),i("light",5.5,.14,2.14,5.76,.09,1.15),i("stone",5.5,1.24,2.14,5.81,.12,1.19),f(5.5,2.14,5.8,1.21),d(3.46,2.21,.7,1.3);for(let S=0;S<12;S++)m(5+Math.cos(S*2.4)*2.1,3+Math.sin(S*2.4)*.79,T,2.77+S%5*.3,.29);for(let S of[11.03,14.04]){i("marble",S,1.52,.16,2.5,3.04,.19);for(let w of[-1,1])i("brass",S+.526*w,1.37,.29,1.04,2.74,.1);i("trim",S,3.23,.18,.57,.2,.12),i("light",S,3.25,.27,.23,.049,.06),i("trim",S+1.36,1.27,.18,.16,.64,.111),c("light",S+1.36,1.27,.26,.07,.02,.07,0,0,Math.PI/2),_(S,3.6,1.33,13,6)}for(let S of[1.01,9.1,15.4])d(S,1,2.07);u(3.1,8.44,3.26),h(3.1,7,1.3),u(12.65,8.44,3.4),h(12.65,7,1.3);for(let S of[3,7,12])_(S,3.35,3.5,15,8);for(let S=0;S<15;S++){d(.6+S,16.25,1.05+S%4*.33);for(let w of[1,14.97])d(w,10.9+S*.38,.82+S%4*.36)}f(8,16.25,15,.96);for(let S of[1,15])f(S,13.4,1.1,6);for(let S of[2.2,5.95,10.3,13.68])for(let w of[11.54,15.31])d(S,w,1.62),f(S,w,.77,.77);for(let S of[4.25,11.86]){i("wood",S,.46,15.12,2.44,.14,.61),f(S,15.12,2.53,.76);for(let w of[-1,1])i("stone",S+w*.91,.24,15.12,.19,.48,.58)}g("lobby",7.93,8.48,5.3,1.6,.01),g("lifts",10.25,4.12,12.7,.1,-.03),g("garden",7.96,12.64,3,14.1,-.05),g("bench",3.35,13.61,8,10.3,-.025)}return M()}var vs=(s,e)=>Math.hypot(s.x-e.x,s.z-e.z),To=(s,e,t)=>Math.max(e,Math.min(s,t)),Nd=s=>Math.atan2(Math.sin(s),Math.cos(s)),Cc=s=>s*s*(3-2*s),wo=(s,e,t)=>s+(e-s)*t;function Fd(s){let t=Math.min(s,1-s)/.22;if(t>=1)return(s-.22/2)/(1-.22);let n=.22*t*t*t*(1-t/2)/(1-.22);return s>.5?1-n:n}function Od(s,e,t){let n=[s,...t],i=[0];for(let p=1;p<n.length;p++)i.push(i[p-1]+vs(n[p-1],n[p]));let r=i.at(-1),o=p=>{let v=1;for(;v<i.length-1&&p>i[v];)v++;let y=(p-i[v-1])/(i[v]-i[v-1]||1);return{x:wo(n[v-1].x,n[v].x,y),z:wo(n[v-1].z,n[v].z,y)}},a=144,c=new Float64Array(a+1),l=s.yaw+Nd(e.yaw-s.yaw),u=e.keepHeading?0:Cc(To((r-.65)/1.85,0,1)),h=s.yaw;for(let p=0;p<=a;p++){let v=p/a,y=r*Fd(v),_=o(Math.max(0,y-.54)),b=o(Math.min(r,y+1.08));vs(_,b)>.01&&(h+=Nd(Math.atan2(_.x-b.x,_.z-b.z)-h));let M=wo(s.yaw,l,Cc(v)),T=u*Cc(Math.min(1,v/.34,(1-v)/.4));c[p]=M+T*To(h-M,-1.55,1.55)}let d=new Float64Array(a+1);d[0]=s.yaw,d[a]=l;for(let p=1;p<a;p++){let v=Math.min(11,p,a-p);for(let y=-v;y<=v;y++)d[p]+=c[p+y]*(v+1-Math.abs(y));d[p]/=(v+1)**2}let m=new Float64Array(a+1),g=To(470+r*362,780,6100);for(let p=1;p<=a;p++)m[p]=m[p-1]+Math.max(g/a,Math.abs(d[p]-d[p-1])*390);let x=m[a];function f(p,v){let y=p*x,_=1;for(;_<a&&m[_]<y;)_++;let b=(y-m[_-1])/(m[_]-m[_-1]),M=(_-1+b)/a,T=o(r*Fd(M));v.x=T.x,v.z=T.z,v.yaw=wo(d[_-1],d[_],b),v.pitch=wo(s.pitch,e.pitch,Cc(M))}return{duration:x,sample:f}}function Bd({width:s,depth:e,blocks:t}){let n=(d,m)=>d>.27&&m>.27&&d<s-.27&&m<e-.27&&!t.some(([g,x,f,p])=>d>=g&&d<=f&&m>=x&&m<=p);function i({x:d,z:m}){if(n(d,m))return{x:d,z:m};let g=[To(d,.3,s-.3)],x=[To(m,.3,e-.3)];for(let[v,y,_,b]of t)g.push(v-.03,_+.03),x.push(y-.03,b+.03);let f,p=1/0;for(let v of g)for(let y of x){let _=(d-v)**2+(m-y)**2;_<p&&n(v,y)&&(f={x:v,z:y},p=_)}return f}function r(d,m){let g=m.x-d.x,x=m.z-d.z;for(let[f,p,v,y]of t){if(d.x<f&&m.x<f||d.x>v&&m.x>v||d.z<p&&m.z<p||d.z>y&&m.z>y)continue;if(!g||!x)return!1;let _=((g>0?f:v)-d.x)/g,b=((g>0?v:f)-d.x)/g,M=((x>0?p:y)-d.z)/x,T=((x>0?y:p)-d.z)/x;if(_<=T&&M<=b)return!1}return!0}function o(d){let m=[];for(let[g,x,f,p]of t)for(let v of[g-d,f+d])for(let y of[x-d,p+d])n(v,y)&&m.push({x:v,z:y});return{nodes:m,edges:[]}}function a(d,m,{nodes:g,edges:x}){let f=g.map(_=>r(d,_)?vs(d,_):1/0),p=g.map(_=>vs(_,m)),v=new Int32Array(g.length).fill(-1),y=new Uint8Array(g.length);for(;;){let _=-1,b=1/0;for(let M=0;M<g.length;M++){let T=f[M]+p[M];!y[M]&&T<b&&(_=M,b=T)}if(_<0)return[];if(r(g[_],m)){let M=[m];for(;_>=0;_=v[_])M.push(g[_]);return M.reverse()}y[_]=1,x[_]||(x[_]=[],g.forEach((M,T)=>{_!==T&&r(g[_],M)&&x[_].push([T,vs(g[_],M)])}));for(let[M,T]of x[_])f[_]+T<f[M]&&(f[M]=f[_]+T,v[M]=_)}}function c(d,m){if(m.length<2)return m;let g=[];for(let x=0;x<m.length-1;x++){let f=x?m[x-1]:d,p=m[x],v=m[x+1],y=vs(f,p),_=vs(p,v),b=[p];for(let M=Math.min(.36,y*.45,_*.45);M>.02;M/=2){let T=[0,.25,.5,.75,1].map(A=>{let S=(1-A)**2*M/y,w=A*A*M/_;return{x:p.x+(f.x-p.x)*S+(v.x-p.x)*w,z:p.z+(f.z-p.z)*S+(v.z-p.z)*w}});if(T.every((A,S)=>n(A.x,A.z)&&(!S||r(T[S-1],A)))){b=T;break}}g.push(...b)}return g.push(m.at(-1)),g}let l,u;function h(d,m){let g=i(m);if(!g||!n(d.x,d.z))return[];if(r(d,g))return[g];l||(l=o(.07));let x=a(d,g,l);return x.length?c(d,x):(u||(u=o(.002)),c(d,a(d,g,u)))}return{route:h,valid:n,snap:i,clear:r}}var Eo=(s,e,t)=>Math.max(e,Math.min(s,t)),ku=(s,e)=>Math.hypot(e.x-s.x,e.z-s.z),Vu=s=>s*s*(3-2*s);function zd(s){s?.userData.probes?.reset();let e=new Set;s?.traverse(t=>{t.isReflector&&e.add(t.getRenderTarget()),t.isInstancedMesh&&e.add(t),t.shadow&&e.add(t.shadow);for(let n of Object.values(t.material?.uniforms||{}))n.value?.isTexture&&e.add(n.value);for(let n of[t.material,t.material?.map,t.material?.bumpMap,t.material?.normalMap,t.geometry,t.material?.userData?.contactMap])n?.dispose&&e.add(n)});for(let t of e)t.dispose()}function S_(s,e){let t=[];s.traverse(n=>{n.isInstancedMesh&&!n.material.transparent&&(n.geometry.index||n.geometry.attributes.position).count*n.count>=3e4&&t.push(n),e&&n.isReflector&&n.getRenderTarget().setSize(320,320),e&&n.shadow&&n.shadow.mapSize.min(new Le(1024,1024))});for(let n of t){let i=new Map;for(let r=0;r<n.count;r++){let o=new nt;n.getMatrixAt(r,o);let a=Math.floor(o.elements[12]/5)+","+Math.floor(o.elements[14]/5);i.has(a)||i.set(a,[]),i.get(a).push(o)}if(!(i.size<2)){for(let r of i.values()){let o=new pi(n.geometry,n.material,r.length);r.forEach((a,c)=>o.setMatrixAt(c,a)),o.castShadow=n.castShadow,o.receiveShadow=n.receiveShadow,n.parent.add(o)}n.removeFromParent(),n.dispose()}}s.updateMatrixWorld(!0),s.matrixWorldAutoUpdate=!1}function mb(s,{estate:e=!1}={}){let t=document.createElement("canvas"),n=matchMedia("(pointer: coarse)").matches||innerWidth<720,i=n&&(navigator.deviceMemory||4)<6,r=!e&&!(n&&devicePixelRatio>=2),o=t.getContext("webgl2",{antialias:r,alpha:!1,powerPreference:"high-performance"});if(!o)throw Error("WebGL 2 is disabled");let a=new yc({canvas:t,context:o,antialias:r,alpha:!1,powerPreference:"high-performance"});a.shadowMap.enabled=!0,a.shadowMap.type=e?uo:ba,a.shadowMap.autoUpdate=!1;let c=Math.min(3840,o.getParameter(o.MAX_RENDERBUFFER_SIZE),o.getParameter(o.MAX_TEXTURE_SIZE)),l=nd(a),u=3840*2160,h=[34e4,51e4,76e4,108e4,156e4,225e4],d=n?2:3,m=0,g=0,x=!1,f=a.domElement;f.className="viewport",f.setAttribute("aria-label","Drag to look around. Tap the floor to walk or use W A S D."),f.tabIndex=0;let p=new Bt(64,1,.045,125);p.layers.enable(1);let v=!!o.getExtension("EXT_color_buffer_float"),y=new lo,_=new ln(new O(0,1,0),0),b=null,M=0,T=0,A=!1,S=57,w=14,L=!0,F=!0;function P(fe,Ae){w=fe,L=Ae,F=!0,de()}let R,C,G,Y,W,ie,q,Se="",we="",ve=null,Ve=null,We=[],H=0,te=0,ge=!1,xe=!1,Pe=new Set,Ze=new AbortController,Je=(fe,Ae,Oe)=>fe.addEventListener(Ae,Oe,{signal:Ze.signal}),k=document.createElement("div");k.className="hintWalk";let ae=document.createElement("div");ae.className="walkPad",ae.setAttribute("aria-label","Drag to walk in any direction"),ae.innerHTML="<span></span><b></b>";let pe=ae.querySelector("b"),oe=null,ue=null,Re,Te=!1;s.replaceChildren(f,k,ae);let de=()=>{!ge&&C?.userData.dirtyShadows&&(a.shadowMap.needsUpdate=!0,C.userData.dirtyShadows=!1),!ge&&!H&&(H=requestAnimationFrame(X))},He=l.floating?id(s,de):null,je=l.floating&&c>=3840&&!!globalThis.CompressionStream,U=0,E,j=null,J=!1;function B(){clearTimeout(E),++U,He?.hide()}function z(){let fe=U;E=setTimeout(async()=>{if(!(J||ge||fe!==U||!He.enabled)){if(j){z();return}try{j=l.pixels();let Ae=await j;!ge&&fe===U&&He.enabled&&He.present(Ae)}catch(Ae){ge||console.warn("HDR display unavailable",Ae)}finally{j=null}}},160)}Je(f,"webglcontextlost",B),Je(f,"webglcontextrestored",()=>{C?.userData.probes?.reset(),C&&(C.userData.captureRooms=!0),a.shadowMap.needsUpdate=!0,de()});function V(){let fe=s.clientWidth,Ae=s.clientHeight;!fe||!Ae||(Re=null,p.aspect=fe/Ae,p.fov=W?R.a.id==="promenade"?68:48:p.aspect<.83?R.estate?75:83:R.estate?57:65,S=p.fov,p.updateProjectionMatrix(),de())}function Z(){let fe=new vi().load(R.media[R.a.media].file,de);fe.colorSpace=At;let Ae=R.a.id==="promenade",Oe=Ae?new Ln(28,80,54):new Zn(28,28,35,72,1,!0,-1.69,3.38);Oe.scale(-1,1,1);let N=new ft(Oe,new Ft({map:fe,side:bt}));N.rotation.y=Ae?-Math.PI/2:Math.PI,N.position.y=1.6,C.add(N),q={x:0,z:0,pitch:0,yaw:Ae?.56:0},R.reduced||(ve={pan:!0,start:performance.now(),from:q.yaw+.28,to:q.yaw,duration:2100})}function re(fe){B(),R=fe,W=R.s.mode==="neighborhood",ie=R.s.mode==="amenities";let Ae=W?"street-"+R.a.id:ie?["pool","gym","spa"].includes(R.a.id)?"club":R.a.id==="roof"?"roof":"ground":"flat-"+R.u.id,Oe=A;A=!!(R.estate&&R.overview&&!W&&!ie),T=A&&R.arrive&&!R.reduced?1:0;let N=Ae+(!W&&R.ultra?"-uhd":""),I=ie||W?R.a.id:R.r.id+(R.s.mode==="view"?"-view":"");if(Se===N&&we===I&&!R.revisit){R.reduced&&ve&&Ue(),de();return}let K=Se&&Se.replace(/-uhd$/,"")===Ae&&we===I;if(we=I,Te=!1,oe=null,pe.style.transform="",Pe.clear(),Se!==N){if(ve=Ve=null,Pe.clear(),Se=N,zd(C),M=A?1:0,b=null,F=!0,C=new zr,C.background=new Ge("#e8dcc6"),W)Z();else{let se=R.ultra&&!i,be=se?Object.fromEntries(Object.entries(R.media).map(([ke,Ee])=>[ke,Ee.ultra?{...Ee,...Ee.ultra}:Ee])):R.media;if(G=(ie?Ud:Dd)(C,{...R,ultra:se,media:be,reflections:v},de),R.estate){S_(C,n&&!se);let ke=C,Ee=ke.userData;Ee.waiting=!0;let Q=Promise.allSettled([Ee.propsReady,...Ee.mapsPending||[]]);Ee.probes&&Q.then(()=>{ge||ke!==C||(Ee.captureRooms=!0,de())}),Ee.appearance=Promise.race([Q,new Promise(ye=>setTimeout(ye,1600))]).then(()=>{Ee.waiting=!1,!ge&&C===ke&&de()})}if(C.userData.propsReady){let ke=C;s.dataset.furniture="loading",C.userData.propsReady.then(()=>{!ge&&C===ke&&(s.dataset.furniture="ready",de())}).catch(Ee=>console.warn("Some furnishings did not load",Ee))}else delete s.dataset.furniture;Y=Bd(G);let _e=G.stops[we]||Object.values(G.stops)[0];if(K||(q={..._e,...Y.snap(_e)}),!A&&R.arrive&&!R.reduced&&we==="living"&&G.stops.balcony){let ke=G.stops.balcony;q={...Y.snap(ke),yaw:Math.atan2(ke.x-_e.x,ke.z-_e.z),pitch:-.065},me(_e)}a.shadowMap.needsUpdate=!0}!R.reduced&&!R.arrive&&f.animate([{opacity:.24},{opacity:1}],{duration:460})}else if(A||Oe||M>0){if(ve=Ve=null,!A&&(R.land||!Oe)){let se=G.stops[we];q={...se,...Y.snap(se)}}R.reduced&&(M=A?1:0)}else W?q.yaw=R.a.id==="promenade"?.56:0:me(G.stops[we]);A&&!b&&(b=rd(C,R.u,a)),b&&M===0&&b.section(0,w),ae.hidden=W||A||M>0,k.textContent=W?"Drag to look around":"Drag to look \xB7 Tap the floor to walk",k.hidden=A||M>0,s.dataset.moving=ve||M!==Number(A)?"yes":"no",s.dataset.location=we,V(),ce(),de()}function ce(){if(We.forEach(Ae=>Ae.btn.remove()),We=[],W)return;let fe=ie?[...R.p.amenities,{id:"skyline",name:"Skyline"},{id:"lounge",name:"Lounge"},{id:"bench",name:"Garden path"}]:R.u.rooms;for(let Ae of fe){if(!G.stops[Ae.id]||Ae.id===we)continue;let Oe=document.createElement("button");Oe.className="walkMark",Oe.textContent=Ae.name,Oe.hidden=!0,["bench","skyline","lounge"].includes(Ae.id)?Oe.onclick=()=>{we=Ae.id,me(G.stops[we]),ce()}:Oe.dataset.do=(ie?"spot:":"room:")+Ae.id,s.append(Oe),We.push({btn:Oe,target:G.stops[Ae.id]})}}function ne(){let fe=s.clientWidth,Ae=s.clientHeight,Oe=[];for(let{btn:N,target:I}of We){if(N.hidden||(N.hidden=!0),A||M>0||ve||Ve||Oe.length>=3)continue;let K=new O(I.x,.62,I.z).project(p);if(K.z>1||K.z<0||Math.abs(K.x)>1||Math.abs(K.y)>1)continue;let se=(K.x+1)*fe*.5,be=(1-K.y)*Ae*.5;se<72||se>fe-72||be<Ae*.28||be>Ae*.68||Oe.some(([_e,ke])=>Math.abs(se-_e)<138&&Math.abs(be-ke)<46)||ku(q,I)<1||!Y.clear(q,I)||(N.style.transform=`translate(${se}px,${be}px) translate(-50%,-50%)`,N.hidden=!1,Oe.push([se,be]))}}function me(fe){if(!fe)return;let Ae=Y.route(q,fe);Ae.length&&(ve={...Od({...q},fe,Ae),start:performance.now(),elapsed:0},R.reduced&&Ue(),de())}function Ue(){ve&&(ve.pan?q.yaw=ve.to:ve.sample(1,q),ve=null)}function De(fe,Ae){if(!xe){if(ve){ve.elapsed=(ve.elapsed||0)+Math.min(145,Math.max(0,fe-ve.start)),ve.start=fe;let Oe=Eo(ve.elapsed/ve.duration,0,1);if(Oe===1){Ue();return}if(ve.pan){q.yaw=ve.from+(ve.to-ve.from)*Vu(Oe);return}ve.sample(Oe,q)}else if(Pe.size||oe){let Oe=N=>Number(Pe.has(N));if(q.yaw+=Ae*1.53*(Oe("arrowleft")-Oe("arrowright")),q.pitch+=Ae*(Oe("arrowup")-Oe("arrowdown")),!W){let N=Oe("w")-Oe("s")-(oe?.z||0),I=Oe("d")-Oe("a")+(oe?.x||0),K=Ae*1.72/Math.max(1,Math.hypot(N,I)),se=(Math.cos(q.yaw)*I-Math.sin(q.yaw)*N)*K,be=(-Math.sin(q.yaw)*I-Math.cos(q.yaw)*N)*K;Y.clear(q,{x:q.x+se,z:q.z+be})&&Y.valid(q.x+se,q.z+be)?(q.x+=se,q.z+=be):Y.valid(q.x+se,q.z)&&Y.clear(q,{x:q.x+se,z:q.z})?q.x+=se:Y.valid(q.x,q.z+be)&&Y.clear(q,{x:q.x,z:q.z+be})&&(q.z+=be)}}}}function Be(){if(!Te||ie||W)return;let fe=R.u.rooms.find(({rect:[Ae,Oe,N,I]})=>q.x>=Ae&&q.x<Ae+N&&q.z>=Oe&&q.z<Oe+I);!fe||fe.id===we||fe.id+"-view"===we||(we=fe.id,s.dataset.location=we,R.crossed?.(fe),ce())}function et(fe,Ae){let Oe=s.clientWidth,N=s.clientHeight;if(!Oe||!N)return;let I=R.estate&&R.ultra&&!W,K=fe&&!I;x&&K&&Ae>0?(g=Ae<20?g+1:0,m=Ae>38?m+(Ae>85?2:1):Math.max(0,m-1),(m>=5||g>=48)&&(d=Eo(d+(g>=48?1:-1),0,h.length-1),m=g=0)):m=g=0,x=K;let se=Math.min(c/Math.max(Oe,N),Math.sqrt(u/(Oe*N)),R.ultra&&!W?1/0:Math.max(R.estate?1.2:1,devicePixelRatio),K?Math.sqrt(h[d]/(Oe*N)):1/0),be=Math.round(Oe*se),_e=Math.round(N*se);K&&Math.abs(f.width-be)<be*.15&&Math.abs(f.height-_e)<_e*.15&&(be=f.width,_e=f.height),(f.width!==be||f.height!==_e)&&a.setSize(be,_e,!1);let ke=o.drawingBufferWidth+"\xD7"+o.drawingBufferHeight;s.dataset.resolution!==ke&&(s.dataset.resolution=ke);let Ee=I?"fixed":"adaptive";if(s.dataset.quality!==Ee&&(s.dataset.quality=Ee),He?.streaming&&R.estate&&!J?(clearTimeout(E),++U):B(),R.estate){let Q=l.draw(C,p,be,_e,K,J?null:He);!fe&&!Q&&He?.enabled&&!J&&z()}else a.render(C,p)}function X(fe){if(H=0,ge||!C||C.userData.waiting)return;let Ae=fe-te;if(De(fe,Math.min(.06,Ae/1e3)),te=fe,Be(),W){let ye=R.a.id==="promenade",Ye=(ye?3.09:1.68)-Math.atan(Math.tan(p.fov*Math.PI/360)*p.aspect);q.yaw=Eo(q.yaw,-Ye,Ye),q.pitch=Eo(q.pitch,ye?-.45:-.084,ye?.45:.084)}else q.pitch=Eo(q.pitch,-1.23,1.2);p.position.set(q.x,1.6,q.z);let Oe=R.estate&&!W?q.pitch*.86*Math.exp(-Math.pow(q.pitch/.43,4)):0;p.rotation.set(q.pitch-Oe,q.yaw,0,"YXZ");let N=p.projectionMatrix,I=Math.tan(Oe)*N.elements[5];N.elements[9]!==I&&(N.elements[9]=I,p.projectionMatrixInverse.copy(N).invert()),F&&!ie&&!W&&C.userData.setLight&&(F=!1,C.userData.setLight(w,L),C.userData.dirtyShadows&&(a.shadowMap.needsUpdate=!0,C.userData.dirtyShadows=!1),s.dataset.hour=String(w),s.dataset.lamps=L?"on":"off");let K=A?1:0,se=M!==K;if(se&&!xe){let ye=Math.min(85,Ae)/1390;M=K?Math.min(1,M+ye):Math.max(0,M-ye)}b&&(M>0||se)&&(T&&!xe&&(T=Math.max(0,T-Math.min(75,Ae)/930)),b.compose(p,q,Vu(M),Oe,S,w,Vu(T)),ae.hidden=M>0),C.userData.captureRooms&&M===0&&(C.userData.captureRooms=!1,C.userData.probes?.bake(a));let be=T?"revealing":M!==K?"flight":A?"plan":"inside";s.dataset.view!==be&&(s.dataset.view=be);let _e=!!(!xe&&(T||M!==K||ve||Ve||Pe.size||oe)),ke=!_e||R.estate&&R.ultra;for(let ye of C.children)ye.isReflector&&(ye.visible=M>0?!1:ye.userData.marble?ke:ye.userData.glazing?ke&&Math.abs(q.x-ye.position.x)<9:ku(q,ye.position)<2.85);if(C.userData.moveDoors){let ye=String(C.userData.moveDoors(q));s.dataset.openDoors!==ye&&(s.dataset.openDoors=ye)}else s.dataset.openDoors&&delete s.dataset.openDoors;et(_e,Ae),ne();let Ee=M>0?[p.position.x,p.position.z,p.rotation.y,p.rotation.x]:[q.x,q.z,q.yaw,q.pitch];s.dataset.camera=Ee.map(ye=>ye.toFixed(3)).join(",");let Q=T||ve||M!==K?"yes":"no";s.dataset.moving!==Q&&(s.dataset.moving=Q),R.frame&&R.frame(q,we),!xe&&(T||M!==K||ve||Pe.size||oe)?de():!ve&&!Ve&&!oe&&!W&&R.rest?.(we)}function Ne(fe){xe=fe,ve&&(ve.start=performance.now()),de()}function Fe(){R.interrupt?.(),xe=!1,Te=!0,ve=null,k.hidden=!0}function Ce(fe){if(ae.hidden||ue!==fe.pointerId)return;let Ae=Re||(Re=ae.getBoundingClientRect()),Oe=fe.clientX-Ae.x-Ae.width*.5,N=fe.clientY-Ae.y-Ae.height*.5,I=Ae.width*.32,K=Math.max(I,Math.hypot(Oe,N));oe={x:Oe/K,z:N/K},pe.style.setProperty("transform","translate("+oe.x*I+"px,"+oe.z*I+"px)"),de()}function Ie(fe){fe&&fe.pointerId!==ue||(Re=ue=null,oe=null,pe.style.transform="",de())}Je(ae,"pointerdown",fe=>{ue==null&&(fe.preventDefault(),ue=fe.pointerId,ae.setPointerCapture(fe.pointerId),Fe(),Ce(fe))}),Je(ae,"pointermove",Ce),Je(ae,"lostpointercapture",Ie),Je(ae,"pointerup",Ie),Je(ae,"pointercancel",Ie),Je(f,"pointerdown",fe=>{Ve||fe.pointerType==="mouse"&&fe.button!==0||M===Number(A)&&(Fe(),A&&(Te=!1),Ve={pointer:fe.pointerId,x:fe.clientX,y:fe.clientY,yaw:q.yaw,pitch:q.pitch},f.setPointerCapture(fe.pointerId),k.hidden=!0)}),Je(f,"pointermove",fe=>{if(Ve?.pointer!==fe.pointerId)return;let Ae=fe.clientX-Ve.x,Oe=fe.clientY-Ve.y;if(!(!Ve.rotated&&Math.hypot(Ae,Oe)<5)){if(A){b.swing(Ae,Oe),Ve.x=fe.clientX,Ve.y=fe.clientY,Ve.rotated=!0,de();return}ve=null,q.yaw=Ve.yaw+Ae*.0043,q.pitch=Ve.pitch+Oe*.0037,de()}}),Je(f,"pointercancel",fe=>{Ve?.pointer===fe.pointerId&&(Ve=null,de())}),Je(f,"pointerup",fe=>{if(Ve?.pointer!==fe.pointerId)return;let Ae=!Ve.rotated&&Math.hypot(fe.clientX-Ve.x,fe.clientY-Ve.y)<6;if(Ve=null,Ae&&!W&&ue==null){let Oe=f.getBoundingClientRect();y.setFromCamera({x:(fe.clientX-Oe.left)/Oe.width*2-1,y:1-(fe.clientY-Oe.top)/Oe.height*2},p);let N=y.ray.intersectPlane(_,new O);if(A){let I=y.ray.intersectPlane(new ln(new O(0,1,0),-.55),new O),K=I&&R.u.rooms.find(({rect:[se,be,_e,ke]})=>I.x>=se&&I.x<=se+_e&&I.z>=be&&I.z<=be+ke);K?R.pick?.(K.id):I&&I.x>=0&&I.x<=R.u.width&&I.z>=0&&I.z<=R.u.height&&R.pick?.("living"),de();return}if(N){let I=ku(N,q),K=Math.min(I,5)/(I||1);me({x:q.x+(N.x-q.x)*K,z:q.z+(N.z-q.z)*K,yaw:q.yaw,pitch:q.pitch,keepHeading:!0})}}de()}),Je(window,"keydown",fe=>{let Ae=fe.key.toLowerCase();if(!(fe.target.closest("input,select,aside,#popover")||R?.blocked?.()||fe.ctrlKey||fe.metaKey||!["w","a","s","d","arrowup","arrowdown","arrowleft","arrowright"].includes(Ae))){if(fe.preventDefault(),A||M>0){A&&b.swing(Ae==="arrowleft"?-12:Ae==="arrowright"?12:0,Ae==="arrowup"?12:Ae==="arrowdown"?-12:0),de();return}Fe(),Pe.add(Ae),k.hidden=!0,ve=null,de()}}),Je(window,"keyup",fe=>{Pe.delete(fe.key.toLowerCase()),de()}),Je(window,"blur",()=>{Pe.clear(),Ve=null,Ie()});async function Me(fe=!1){if(!C||W||c<3840)throw Error("4K is unavailable on this device");let Ae=C;if(await Promise.all([Ae.userData.propsReady,...Ae.userData.mapsPending||[]]),ge||C!==Ae)throw Error("View changed before capture");if(J)throw Error("An image is already being saved");let Oe=p.aspect<1,N=Oe?2160:3840,I=Oe?3840:2160,K=p.clone();if(K.aspect=N/I,K.updateProjectionMatrix(),K.projectionMatrix.elements[9]=p.projectionMatrix.elements[9],K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),fe){if(!R.estate||!je)throw Error("HDR export unavailable");J=!0,B();try{if(j&&await j,ge||Ae!==C)throw Error("View changed before capture");return l.draw(Ae,K,N,I),await sd(await l.pixels())}finally{J=!1,ge||de()}}return new Promise((se,be)=>{try{if(a.setSize(N,I,!1),R.estate?l.draw(C,K,N,I):a.render(C,K),o.drawingBufferWidth!==N||o.drawingBufferHeight!==I)throw Error("4K is unavailable on this device");f.toBlob(_e=>_e?se(_e):be(Error("Cannot save this frame")),"image/jpeg",.97)}finally{de()}})}function qe(){ge=!0,B(),He?.destroy();for(let fe of["furniture","quality","hdr","openDoors","view","hour","lamps"])delete s.dataset[fe];Ze.abort(),cancelAnimationFrame(H),zd(C),l.dispose(),a.dispose(),a.forceContextLoss(),f.remove(),k.remove(),ae.remove(),We.forEach(fe=>fe.btn.remove())}return{visit:re,lighting:P,destroy:qe,resize:V,pause:Ne,snapshot:Me,hdrCapable:je,get movingHdr(){return!!He?.streaming},appearance:()=>C?.userData.appearance}}export{mb as createTour,d_ as preloadProps};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
