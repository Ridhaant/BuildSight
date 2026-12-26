var vh=0,fl=1,yh=2;var io=1,pa=2,ei=3,Wn=0,Jt=1,Et=2,yi=0,Gi=1,dl=2,pl=3,ml=4,Mh=5,Ii=100,bh=101,Sh=102,wh=103,Th=104,Eh=200,Ah=201,Rh=202,Ch=203,Yo=204,Zo=205,Ih=206,Ph=207,Dh=208,Lh=209,Uh=210,Nh=211,Fh=212,Oh=213,Bh=214,ma=0,ga=1,xa=2,Wi=3,_a=4,va=5,ya=6,Ma=7,ba=0,zh=1,kh=2,Mi=0,Vh=1,Hh=2,Gh=3,Wh=4,Xh=5,qh=6,Yh=7,$c="attached",Zh="detached",gl=300,is=301,ss=302,Sa=303,wa=304,so=306,an=1e3,qn=1001,Pi=1002,$t=1003,Ta=1004;var rs=1005;var Bt=1006,Js=1007;var ln=1008;var Xn=1009,xl=1010,_l=1011,$s=1012,Ea=1013,ti=1014,Un=1015,wn=1016,Aa=1017,Ra=1018,js=1020,vl=35902,yl=35899,Ml=1021,bl=1022,Qt=1023,Is=1026,Qs=1027,er=1028,Ca=1029,Sl=1030,Ia=1031;var Pa=1033,ro=33776,oo=33777,ao=33778,co=33779,Da=35840,La=35841,Ua=35842,Na=35843,Fa=36196,Oa=37492,Ba=37496,za=37808,ka=37809,Va=37810,Ha=37811,Ga=37812,Wa=37813,Xa=37814,qa=37815,Ya=37816,Za=37817,Ka=37818,Ja=37819,$a=37820,ja=37821,Qa=36492,ec=36494,tc=36495,nc=36283,ic=36284,sc=36285,rc=36286;var Xi=2300,qi=2301,qo=2302,jc=2400,Qc=2401,el=2402,Kh=2500;var wl=0,lo=1,tr=2,Jh=3200,$h=3201;var oc=0,jh=1,Tn="",Tt="srgb",Xt="srgb-linear",Tr="linear",yt="srgb";var Vi=7680;var tl=519,Qh=512,ef=513,tf=514,Tl=515,nf=516,sf=517,rf=518,of=519,Ko=35044;var El="300 es",Gn=2e3,Er=2001;var hi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Pu=1234567,Mr=Math.PI/180,Yi=180/Math.PI;function In(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(en[s&255]+en[s>>8&255]+en[s>>16&255]+en[s>>24&255]+"-"+en[e&255]+en[e>>8&255]+"-"+en[e>>16&15|64]+en[e>>24&255]+"-"+en[t&63|128]+en[t>>8&255]+"-"+en[t>>16&255]+en[t>>24&255]+en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]).toLowerCase()}function at(s,e,t){return Math.max(e,Math.min(t,s))}function Al(s,e){return(s%e+e)%e}function Sd(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function wd(s,e,t){return s!==e?(t-s)/(e-s):0}function br(s,e,t){return(1-t)*s+t*e}function Td(s,e,t,n){return br(s,e,1-Math.exp(-t*n))}function Ed(s,e=1){return e-Math.abs(Al(s,e*2)-e)}function Ad(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Rd(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Cd(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Id(s,e){return s+Math.random()*(e-s)}function Pd(s){return s*(.5-Math.random())}function Dd(s){s!==void 0&&(Pu=s);let e=Pu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ld(s){return s*Mr}function Ud(s){return s*Yi}function Nd(s){return(s&s-1)===0&&s!==0}function Fd(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Od(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Bd(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),f=r((e-n)/2),d=o((e-n)/2),m=r((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":s.set(a*u,c*f,c*d,a*l);break;case"YZY":s.set(c*d,a*u,c*f,a*l);break;case"ZXZ":s.set(c*f,c*d,a*u,a*l);break;case"XZX":s.set(a*u,c*g,c*m,a*l);break;case"YXY":s.set(c*m,a*u,c*g,a*l);break;case"ZYZ":s.set(c*g,c*m,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Hn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function vt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Rl={DEG2RAD:Mr,RAD2DEG:Yi,generateUUID:In,clamp:at,euclideanModulo:Al,mapLinear:Sd,inverseLerp:wd,lerp:br,damp:Td,pingpong:Ed,smoothstep:Ad,smootherstep:Rd,randInt:Cd,randFloat:Id,randFloatSpread:Pd,seededRandom:Dd,degToRad:Ld,radToDeg:Ud,isPowerOfTwo:Nd,ceilPowerOfTwo:Fd,floorPowerOfTwo:Od,setQuaternionFromProperEuler:Bd,normalize:vt,denormalize:Hn},Re=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Pn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],u=n[i+2],f=n[i+3],d=r[o+0],m=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f;return}if(a===1){e[t+0]=d,e[t+1]=m,e[t+2]=g,e[t+3]=x;return}if(f!==x||c!==d||l!==m||u!==g){let h=1-a,p=c*d+l*m+u*g+f*x,v=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let y=Math.sqrt(M),S=Math.atan2(y,p*v);h=Math.sin(h*S)/y,a=Math.sin(a*S)/y}let _=a*v;if(c=c*h+d*_,l=l*h+m*_,u=u*h+g*_,f=f*h+x*_,h===1-a){let y=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=y,l*=y,u*=y,f*=y}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],u=n[i+3],f=r[o],d=r[o+1],m=r[o+2],g=r[o+3];return e[t]=a*g+u*f+c*m-l*d,e[t+1]=c*g+u*d+l*f-a*m,e[t+2]=l*g+u*m+a*d-c*f,e[t+3]=u*g-a*f-c*d-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(i/2),f=a(r/2),d=c(n/2),m=c(i/2),g=c(r/2);switch(o){case"XYZ":this._x=d*u*f+l*m*g,this._y=l*m*f-d*u*g,this._z=l*u*g+d*m*f,this._w=l*u*f-d*m*g;break;case"YXZ":this._x=d*u*f+l*m*g,this._y=l*m*f-d*u*g,this._z=l*u*g-d*m*f,this._w=l*u*f+d*m*g;break;case"ZXY":this._x=d*u*f-l*m*g,this._y=l*m*f+d*u*g,this._z=l*u*g+d*m*f,this._w=l*u*f-d*m*g;break;case"ZYX":this._x=d*u*f-l*m*g,this._y=l*m*f+d*u*g,this._z=l*u*g-d*m*f,this._w=l*u*f+d*m*g;break;case"YZX":this._x=d*u*f+l*m*g,this._y=l*m*f+d*u*g,this._z=l*u*g-d*m*f,this._w=l*u*f-d*m*g;break;case"XZY":this._x=d*u*f-l*m*g,this._y=l*m*f-d*u*g,this._z=l*u*g+d*m*f,this._w=l*u*f+d*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],f=t[10],d=n+a+f;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(u-c)*m,this._y=(r-l)*m,this._z=(o-i)*m}else if(n>a&&n>f){let m=2*Math.sqrt(1+n-a-f);this._w=(u-c)/m,this._x=.25*m,this._y=(i+o)/m,this._z=(r+l)/m}else if(a>f){let m=2*Math.sqrt(1+a-n-f);this._w=(r-l)/m,this._x=(i+o)/m,this._y=.25*m,this._z=(c+u)/m}else{let m=2*Math.sqrt(1+f-n-a);this._w=(o-i)/m,this._x=(r+l)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+i*l-r*c,this._y=i*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-i*a,this._w=o*u-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let m=1-t;return this._w=m*o+t*this._w,this._x=m*n+t*this._x,this._y=m*i+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),f=Math.sin((1-t)*u)/l,d=Math.sin(t*u)/l;return this._w=o*f+this._w*d,this._x=n*f+this._x*d,this._y=i*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Du.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Du.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),u=2*(a*t-r*i),f=2*(r*n-o*t);return this.x=t+c*l+o*f-a*u,this.y=n+c*u+a*l-r*f,this.z=i+c*f+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Mc.copy(this).projectOnVector(e),this.sub(Mc)}reflect(e){return this.sub(Mc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Mc=new z,Du=new Pn,rt=class s{constructor(e,t,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],f=n[7],d=n[2],m=n[5],g=n[8],x=i[0],h=i[3],p=i[6],v=i[1],M=i[4],_=i[7],y=i[2],S=i[5],A=i[8];return r[0]=o*x+a*v+c*y,r[3]=o*h+a*M+c*S,r[6]=o*p+a*_+c*A,r[1]=l*x+u*v+f*y,r[4]=l*h+u*M+f*S,r[7]=l*p+u*_+f*A,r[2]=d*x+m*v+g*y,r[5]=d*h+m*M+g*S,r[8]=d*p+m*_+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+i*r*l-i*o*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=u*o-a*l,d=a*c-u*r,m=l*r-o*c,g=t*f+n*d+i*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=f*x,e[1]=(i*l-u*n)*x,e[2]=(a*n-i*o)*x,e[3]=d*x,e[4]=(u*t-i*c)*x,e[5]=(i*r-a*t)*x,e[6]=m*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(bc.makeScale(e,t)),this}rotate(e){return this.premultiply(bc.makeRotation(-e)),this}translate(e,t){return this.premultiply(bc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},bc=new rt;function Cl(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Ps(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function af(){let s=Ps("canvas");return s.style.display="block",s}var Lu={};function Ds(s){s in Lu||(Lu[s]=!0,console.warn(s))}function cf(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Uu=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nu=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function zd(){let s={enabled:!0,workingColorSpace:Xt,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===yt&&(i.r=ui(i.r),i.g=ui(i.g),i.b=ui(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===yt&&(i.r=Cs(i.r),i.g=Cs(i.g),i.b=Cs(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Tn?Tr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return Ds("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return Ds("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Xt]:{primaries:e,whitePoint:n,transfer:Tr,toXYZ:Uu,fromXYZ:Nu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Tt},outputColorSpaceConfig:{drawingBufferColorSpace:Tt}},[Tt]:{primaries:e,whitePoint:n,transfer:yt,toXYZ:Uu,fromXYZ:Nu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Tt}}}),s}var dt=zd();function ui(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Cs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var ms,Jo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ms===void 0&&(ms=Ps("canvas")),ms.width=e.width,ms.height=e.height;let i=ms.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=ms}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ps("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=ui(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ui(t[n]/255)*255):t[n]=ui(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},kd=0,Ls=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=In(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Sc(i[o].image)):r.push(Sc(i[o]))}else r=Sc(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Sc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Jo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Vd=0,wc=new z,qt=class s extends hi{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=qn,i=qn,r=Bt,o=ln,a=Qt,c=Xn,l=s.DEFAULT_ANISOTROPY,u=Tn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=In(),this.name="",this.source=new Ls(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Re(0,0),this.repeat=new Re(1,1),this.center=new Re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(wc).x}get height(){return this.source.getSize(wc).y}get depth(){return this.source.getSize(wc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==gl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case an:e.x=e.x-Math.floor(e.x);break;case qn:e.x=e.x<0?0:1;break;case Pi:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case an:e.y=e.y-Math.floor(e.y);break;case qn:e.y=e.y<0?0:1;break;case Pi:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};qt.DEFAULT_IMAGE=null;qt.DEFAULT_MAPPING=gl;qt.DEFAULT_ANISOTROPY=1;var lt=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],u=c[4],f=c[8],d=c[1],m=c[5],g=c[9],x=c[2],h=c[6],p=c[10];if(Math.abs(u-d)<.01&&Math.abs(f-x)<.01&&Math.abs(g-h)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+x)<.1&&Math.abs(g+h)<.1&&Math.abs(l+m+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,_=(m+1)/2,y=(p+1)/2,S=(u+d)/4,A=(f+x)/4,U=(g+h)/4;return M>_&&M>y?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=S/n,r=A/n):_>y?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=S/i,r=U/i):y<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(y),n=A/r,i=U/r),this.set(n,i,r,t),this}let v=Math.sqrt((h-g)*(h-g)+(f-x)*(f-x)+(d-u)*(d-u));return Math.abs(v)<.001&&(v=1),this.x=(h-g)/v,this.y=(f-x)/v,this.z=(d-u)/v,this.w=Math.acos((l+m+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},$o=class extends hi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t);let i={width:e,height:t,depth:n.depth},r=new qt(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Bt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Ls(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},jt=class extends $o{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ar=class extends qt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=$t,this.minFilter=$t,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Di=class extends qt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=$t,this.minFilter=$t,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zt=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,zn):zn.fromBufferAttribute(r,o),zn.applyMatrix4(e.matrixWorld),this.expandByPoint(zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),vo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),vo.copy(n.boundingBox)),vo.applyMatrix4(e.matrixWorld),this.union(vo)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,zn),zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(fr),yo.subVectors(this.max,fr),gs.subVectors(e.a,fr),xs.subVectors(e.b,fr),_s.subVectors(e.c,fr),Si.subVectors(xs,gs),wi.subVectors(_s,xs),Oi.subVectors(gs,_s);let t=[0,-Si.z,Si.y,0,-wi.z,wi.y,0,-Oi.z,Oi.y,Si.z,0,-Si.x,wi.z,0,-wi.x,Oi.z,0,-Oi.x,-Si.y,Si.x,0,-wi.y,wi.x,0,-Oi.y,Oi.x,0];return!Tc(t,gs,xs,_s,yo)||(t=[1,0,0,0,1,0,0,0,1],!Tc(t,gs,xs,_s,yo))?!1:(Mo.crossVectors(Si,wi),t=[Mo.x,Mo.y,Mo.z],Tc(t,gs,xs,_s,yo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(si),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},si=[new z,new z,new z,new z,new z,new z,new z,new z],zn=new z,vo=new zt,gs=new z,xs=new z,_s=new z,Si=new z,wi=new z,Oi=new z,fr=new z,yo=new z,Mo=new z,Bi=new z;function Tc(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Bi.fromArray(s,r);let a=i.x*Math.abs(Bi.x)+i.y*Math.abs(Bi.y)+i.z*Math.abs(Bi.z),c=e.dot(Bi),l=t.dot(Bi),u=n.dot(Bi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var Hd=new zt,dr=new z,Ec=new z,dn=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Hd.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;dr.subVectors(e,this.center);let t=dr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(dr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ec.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(dr.copy(e.center).add(Ec)),this.expandByPoint(dr.copy(e.center).sub(Ec))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ri=new z,Ac=new z,bo=new z,Ti=new z,Rc=new z,So=new z,Cc=new z,Li=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ri)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ri.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ri.copy(this.origin).addScaledVector(this.direction,t),ri.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Ac.copy(e).add(t).multiplyScalar(.5),bo.copy(t).sub(e).normalize(),Ti.copy(this.origin).sub(Ac);let r=e.distanceTo(t)*.5,o=-this.direction.dot(bo),a=Ti.dot(this.direction),c=-Ti.dot(bo),l=Ti.lengthSq(),u=Math.abs(1-o*o),f,d,m,g;if(u>0)if(f=o*c-a,d=o*a-c,g=r*u,f>=0)if(d>=-g)if(d<=g){let x=1/u;f*=x,d*=x,m=f*(f+o*d+2*a)+d*(o*f+d+2*c)+l}else d=r,f=Math.max(0,-(o*d+a)),m=-f*f+d*(d+2*c)+l;else d=-r,f=Math.max(0,-(o*d+a)),m=-f*f+d*(d+2*c)+l;else d<=-g?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-c),r),m=-f*f+d*(d+2*c)+l):d<=g?(f=0,d=Math.min(Math.max(-r,-c),r),m=d*(d+2*c)+l):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-c),r),m=-f*f+d*(d+2*c)+l);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),m=-f*f+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(Ac).addScaledVector(bo,d),m}intersectSphere(e,t){ri.subVectors(e.center,this.origin);let n=ri.dot(this.direction),i=ri.dot(ri)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),f>=0?(a=(e.min.z-d.z)*f,c=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,c=(e.min.z-d.z)*f),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,ri)!==null}intersectTriangle(e,t,n,i,r){Rc.subVectors(t,e),So.subVectors(n,e),Cc.crossVectors(Rc,So);let o=this.direction.dot(Cc),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ti.subVectors(this.origin,e);let c=a*this.direction.dot(So.crossVectors(Ti,So));if(c<0)return null;let l=a*this.direction.dot(Rc.cross(Ti));if(l<0||c+l>o)return null;let u=-a*Ti.dot(Cc);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},tt=class s{constructor(e,t,n,i,r,o,a,c,l,u,f,d,m,g,x,h){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,u,f,d,m,g,x,h)}set(e,t,n,i,r,o,a,c,l,u,f,d,m,g,x,h){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=f,p[14]=d,p[3]=m,p[7]=g,p[11]=x,p[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/vs.setFromMatrixColumn(e,0).length(),r=1/vs.setFromMatrixColumn(e,1).length(),o=1/vs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let d=o*u,m=o*f,g=a*u,x=a*f;t[0]=c*u,t[4]=-c*f,t[8]=l,t[1]=m+g*l,t[5]=d-x*l,t[9]=-a*c,t[2]=x-d*l,t[6]=g+m*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*u,m=c*f,g=l*u,x=l*f;t[0]=d+x*a,t[4]=g*a-m,t[8]=o*l,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=m*a-g,t[6]=x+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*u,m=c*f,g=l*u,x=l*f;t[0]=d-x*a,t[4]=-o*f,t[8]=g+m*a,t[1]=m+g*a,t[5]=o*u,t[9]=x-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*u,m=o*f,g=a*u,x=a*f;t[0]=c*u,t[4]=g*l-m,t[8]=d*l+x,t[1]=c*f,t[5]=x*l+d,t[9]=m*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,m=o*l,g=a*c,x=a*l;t[0]=c*u,t[4]=x-d*f,t[8]=g*f+m,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=m*f+g,t[10]=d-x*f}else if(e.order==="XZY"){let d=o*c,m=o*l,g=a*c,x=a*l;t[0]=c*u,t[4]=-f,t[8]=l*u,t[1]=d*f+x,t[5]=o*u,t[9]=m*f-g,t[2]=g*f-m,t[6]=a*u,t[10]=x*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Gd,e,Wd)}lookAt(e,t,n){let i=this.elements;return Mn.subVectors(e,t),Mn.lengthSq()===0&&(Mn.z=1),Mn.normalize(),Ei.crossVectors(n,Mn),Ei.lengthSq()===0&&(Math.abs(n.z)===1?Mn.x+=1e-4:Mn.z+=1e-4,Mn.normalize(),Ei.crossVectors(n,Mn)),Ei.normalize(),wo.crossVectors(Mn,Ei),i[0]=Ei.x,i[4]=wo.x,i[8]=Mn.x,i[1]=Ei.y,i[5]=wo.y,i[9]=Mn.y,i[2]=Ei.z,i[6]=wo.z,i[10]=Mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],f=n[5],d=n[9],m=n[13],g=n[2],x=n[6],h=n[10],p=n[14],v=n[3],M=n[7],_=n[11],y=n[15],S=i[0],A=i[4],U=i[8],b=i[12],w=i[1],T=i[5],L=i[9],R=i[13],P=i[2],O=i[6],W=i[10],q=i[14],X=i[3],ne=i[7],ve=i[11],pe=i[15];return r[0]=o*S+a*w+c*P+l*X,r[4]=o*A+a*T+c*O+l*ne,r[8]=o*U+a*L+c*W+l*ve,r[12]=o*b+a*R+c*q+l*pe,r[1]=u*S+f*w+d*P+m*X,r[5]=u*A+f*T+d*O+m*ne,r[9]=u*U+f*L+d*W+m*ve,r[13]=u*b+f*R+d*q+m*pe,r[2]=g*S+x*w+h*P+p*X,r[6]=g*A+x*T+h*O+p*ne,r[10]=g*U+x*L+h*W+p*ve,r[14]=g*b+x*R+h*q+p*pe,r[3]=v*S+M*w+_*P+y*X,r[7]=v*A+M*T+_*O+y*ne,r[11]=v*U+M*L+_*W+y*ve,r[15]=v*b+M*R+_*q+y*pe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],f=e[6],d=e[10],m=e[14],g=e[3],x=e[7],h=e[11],p=e[15];return g*(+r*c*f-i*l*f-r*a*d+n*l*d+i*a*m-n*c*m)+x*(+t*c*m-t*l*d+r*o*d-i*o*m+i*l*u-r*c*u)+h*(+t*l*f-t*a*m-r*o*f+n*o*m+r*a*u-n*l*u)+p*(-i*a*u-t*c*f+t*a*d+i*o*f-n*o*d+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=e[9],d=e[10],m=e[11],g=e[12],x=e[13],h=e[14],p=e[15],v=f*h*l-x*d*l+x*c*m-a*h*m-f*c*p+a*d*p,M=g*d*l-u*h*l-g*c*m+o*h*m+u*c*p-o*d*p,_=u*x*l-g*f*l+g*a*m-o*x*m-u*a*p+o*f*p,y=g*f*c-u*x*c-g*a*d+o*x*d+u*a*h-o*f*h,S=t*v+n*M+i*_+r*y;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/S;return e[0]=v*A,e[1]=(x*d*r-f*h*r-x*i*m+n*h*m+f*i*p-n*d*p)*A,e[2]=(a*h*r-x*c*r+x*i*l-n*h*l-a*i*p+n*c*p)*A,e[3]=(f*c*r-a*d*r-f*i*l+n*d*l+a*i*m-n*c*m)*A,e[4]=M*A,e[5]=(u*h*r-g*d*r+g*i*m-t*h*m-u*i*p+t*d*p)*A,e[6]=(g*c*r-o*h*r-g*i*l+t*h*l+o*i*p-t*c*p)*A,e[7]=(o*d*r-u*c*r+u*i*l-t*d*l-o*i*m+t*c*m)*A,e[8]=_*A,e[9]=(g*f*r-u*x*r-g*n*m+t*x*m+u*n*p-t*f*p)*A,e[10]=(o*x*r-g*a*r+g*n*l-t*x*l-o*n*p+t*a*p)*A,e[11]=(u*a*r-o*f*r-u*n*l+t*f*l+o*n*m-t*a*m)*A,e[12]=y*A,e[13]=(u*x*i-g*f*i+g*n*d-t*x*d-u*n*h+t*f*h)*A,e[14]=(g*a*i-o*x*i-g*n*c+t*x*c+o*n*h-t*a*h)*A,e[15]=(o*f*i-u*a*i+u*n*c-t*f*c-o*n*d+t*a*d)*A,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,u*a+n,u*c-i*o,0,l*c-i*a,u*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,f=a+a,d=r*l,m=r*u,g=r*f,x=o*u,h=o*f,p=a*f,v=c*l,M=c*u,_=c*f,y=n.x,S=n.y,A=n.z;return i[0]=(1-(x+p))*y,i[1]=(m+_)*y,i[2]=(g-M)*y,i[3]=0,i[4]=(m-_)*S,i[5]=(1-(d+p))*S,i[6]=(h+v)*S,i[7]=0,i[8]=(g+M)*A,i[9]=(h-v)*A,i[10]=(1-(d+x))*A,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=vs.set(i[0],i[1],i[2]).length(),o=vs.set(i[4],i[5],i[6]).length(),a=vs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],kn.copy(this);let l=1/r,u=1/o,f=1/a;return kn.elements[0]*=l,kn.elements[1]*=l,kn.elements[2]*=l,kn.elements[4]*=u,kn.elements[5]*=u,kn.elements[6]*=u,kn.elements[8]*=f,kn.elements[9]*=f,kn.elements[10]*=f,t.setFromRotationMatrix(kn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=Gn,c=!1){let l=this.elements,u=2*r/(t-e),f=2*r/(n-i),d=(t+e)/(t-e),m=(n+i)/(n-i),g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===Gn)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Er)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=f,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Gn,c=!1){let l=this.elements,u=2/(t-e),f=2/(n-i),d=-(t+e)/(t-e),m=-(n+i)/(n-i),g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===Gn)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===Er)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=f,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},vs=new z,kn=new tt,Gd=new z(0,0,0),Wd=new z(1,1,1),Ei=new z,wo=new z,Mn=new z,Fu=new tt,Ou=new Pn,Dn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],u=i[9],f=i[2],d=i[6],m=i[10];switch(t){case"XYZ":this._y=Math.asin(at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-at(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(at(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-at(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(at(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Fu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Fu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ou.setFromEuler(this),this.setFromQuaternion(Ou,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Dn.DEFAULT_ORDER="XYZ";var Us=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Xd=0,Bu=new z,ys=new Pn,oi=new tt,To=new z,pr=new z,qd=new z,Yd=new Pn,zu=new z(1,0,0),ku=new z(0,1,0),Vu=new z(0,0,1),Hu={type:"added"},Zd={type:"removed"},Ms={type:"childadded",child:null},Ic={type:"childremoved",child:null},At=class s extends hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=In(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new z,t=new Dn,n=new Pn,i=new z(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new tt},normalMatrix:{value:new rt}}),this.matrix=new tt,this.matrixWorld=new tt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Us,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ys.setFromAxisAngle(e,t),this.quaternion.multiply(ys),this}rotateOnWorldAxis(e,t){return ys.setFromAxisAngle(e,t),this.quaternion.premultiply(ys),this}rotateX(e){return this.rotateOnAxis(zu,e)}rotateY(e){return this.rotateOnAxis(ku,e)}rotateZ(e){return this.rotateOnAxis(Vu,e)}translateOnAxis(e,t){return Bu.copy(e).applyQuaternion(this.quaternion),this.position.add(Bu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(zu,e)}translateY(e){return this.translateOnAxis(ku,e)}translateZ(e){return this.translateOnAxis(Vu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(oi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?To.copy(e):To.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oi.lookAt(pr,To,this.up):oi.lookAt(To,pr,this.up),this.quaternion.setFromRotationMatrix(oi),i&&(oi.extractRotation(i.matrixWorld),ys.setFromRotationMatrix(oi),this.quaternion.premultiply(ys.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Hu),Ms.child=e,this.dispatchEvent(Ms),Ms.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Zd),Ic.child=e,this.dispatchEvent(Ic),Ic.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Hu),Ms.child=e,this.dispatchEvent(Ms),Ms.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,e,qd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,Yd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),f=o(e.shapes),d=o(e.skeletons),m=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};At.DEFAULT_UP=new z(0,1,0);At.DEFAULT_MATRIX_AUTO_UPDATE=!0;At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Vn=new z,ai=new z,Pc=new z,ci=new z,bs=new z,Ss=new z,Gu=new z,Dc=new z,Lc=new z,Uc=new z,Nc=new lt,Fc=new lt,Oc=new lt,Ci=class s{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Vn.subVectors(e,t),i.cross(Vn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Vn.subVectors(i,t),ai.subVectors(n,t),Pc.subVectors(e,t);let o=Vn.dot(Vn),a=Vn.dot(ai),c=Vn.dot(Pc),l=ai.dot(ai),u=ai.dot(Pc),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,m=(l*c-a*u)*d,g=(o*u-a*c)*d;return r.set(1-m-g,g,m)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,ci)===null?!1:ci.x>=0&&ci.y>=0&&ci.x+ci.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,ci)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ci.x),c.addScaledVector(o,ci.y),c.addScaledVector(a,ci.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return Nc.setScalar(0),Fc.setScalar(0),Oc.setScalar(0),Nc.fromBufferAttribute(e,t),Fc.fromBufferAttribute(e,n),Oc.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Nc,r.x),o.addScaledVector(Fc,r.y),o.addScaledVector(Oc,r.z),o}static isFrontFacing(e,t,n,i){return Vn.subVectors(n,t),ai.subVectors(e,t),Vn.cross(ai).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Vn.subVectors(this.c,this.b),ai.subVectors(this.a,this.b),Vn.cross(ai).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;bs.subVectors(i,n),Ss.subVectors(r,n),Dc.subVectors(e,n);let c=bs.dot(Dc),l=Ss.dot(Dc);if(c<=0&&l<=0)return t.copy(n);Lc.subVectors(e,i);let u=bs.dot(Lc),f=Ss.dot(Lc);if(u>=0&&f<=u)return t.copy(i);let d=c*f-u*l;if(d<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(bs,o);Uc.subVectors(e,r);let m=bs.dot(Uc),g=Ss.dot(Uc);if(g>=0&&m<=g)return t.copy(r);let x=m*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(Ss,a);let h=u*g-m*f;if(h<=0&&f-u>=0&&m-g>=0)return Gu.subVectors(r,i),a=(f-u)/(f-u+(m-g)),t.copy(i).addScaledVector(Gu,a);let p=1/(h+x+d);return o=x*p,a=d*p,t.copy(n).addScaledVector(bs,o).addScaledVector(Ss,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},lf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ai={h:0,s:0,l:0},Eo={h:0,s:0,l:0};function Bc(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Xe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Tt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,dt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=dt.workingColorSpace){if(e=Al(e,1),t=at(t,0,1),n=at(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Bc(o,r,e+1/3),this.g=Bc(o,r,e),this.b=Bc(o,r,e-1/3)}return dt.colorSpaceToWorking(this,i),this}setStyle(e,t=Tt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Tt){let n=lf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ui(e.r),this.g=ui(e.g),this.b=ui(e.b),this}copyLinearToSRGB(e){return this.r=Cs(e.r),this.g=Cs(e.g),this.b=Cs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tt){return dt.workingToColorSpace(tn.copy(this),e),Math.round(at(tn.r*255,0,255))*65536+Math.round(at(tn.g*255,0,255))*256+Math.round(at(tn.b*255,0,255))}getHexString(e=Tt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(tn.copy(this),t);let n=tn.r,i=tn.g,r=tn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=u<=.5?f/(o+a):f/(2-o-a),o){case n:c=(i-r)/f+(i<r?6:0);break;case i:c=(r-n)/f+2;break;case r:c=(n-i)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(tn.copy(this),t),e.r=tn.r,e.g=tn.g,e.b=tn.b,e}getStyle(e=Tt){dt.workingToColorSpace(tn.copy(this),e);let t=tn.r,n=tn.g,i=tn.b;return e!==Tt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Ai),this.setHSL(Ai.h+e,Ai.s+t,Ai.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ai),e.getHSL(Eo);let n=br(Ai.h,Eo.h,t),i=br(Ai.s,Eo.s,t),r=br(Ai.l,Eo.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},tn=new Xe;Xe.NAMES=lf;var Kd=0,cn=class extends hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=In(),this.name="",this.type="Material",this.blending=Gi,this.side=Wn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yo,this.blendDst=Zo,this.blendEquation=Ii,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=Wi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vi,this.stencilZFail=Vi,this.stencilZPass=Vi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Gi&&(n.blending=this.blending),this.side!==Wn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Yo&&(n.blendSrc=this.blendSrc),this.blendDst!==Zo&&(n.blendDst=this.blendDst),this.blendEquation!==Ii&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Wi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==tl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Vi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Vi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Vi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},kt=class extends cn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.combine=ba,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Vt=new z,Ao=new Re,Jd=0,Ht=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Jd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ko,this.updateRanges=[],this.gpuType=Un,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ao.fromBufferAttribute(this,t),Ao.applyMatrix3(e),this.setXY(t,Ao.x,Ao.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix3(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Hn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=vt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Hn(t,this.array)),t}setX(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Hn(t,this.array)),t}setY(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Hn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Hn(t,this.array)),t}setW(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),i=vt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),i=vt(i,this.array),r=vt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ko&&(e.usage=this.usage),e}};var Rr=class extends Ht{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Cr=class extends Ht{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ot=class extends Ht{constructor(e,t,n){super(new Float32Array(e),t,n)}},$d=0,Cn=new tt,zc=new At,ws=new z,bn=new zt,mr=new zt,Kt=new z,Ot=class s extends hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=In(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Cl(e)?Cr:Rr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new rt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Cn.makeRotationFromQuaternion(e),this.applyMatrix4(Cn),this}rotateX(e){return Cn.makeRotationX(e),this.applyMatrix4(Cn),this}rotateY(e){return Cn.makeRotationY(e),this.applyMatrix4(Cn),this}rotateZ(e){return Cn.makeRotationZ(e),this.applyMatrix4(Cn),this}translate(e,t,n){return Cn.makeTranslation(e,t,n),this.applyMatrix4(Cn),this}scale(e,t,n){return Cn.makeScale(e,t,n),this.applyMatrix4(Cn),this}lookAt(e){return zc.lookAt(e),zc.updateMatrix(),this.applyMatrix4(zc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ws).negate(),this.translate(ws.x,ws.y,ws.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ot(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];bn.setFromBufferAttribute(r),this.morphTargetsRelative?(Kt.addVectors(this.boundingBox.min,bn.min),this.boundingBox.expandByPoint(Kt),Kt.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(Kt)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new dn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let n=this.boundingSphere.center;if(bn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];mr.setFromBufferAttribute(a),this.morphTargetsRelative?(Kt.addVectors(bn.min,mr.min),bn.expandByPoint(Kt),Kt.addVectors(bn.max,mr.max),bn.expandByPoint(Kt)):(bn.expandByPoint(mr.min),bn.expandByPoint(mr.max))}bn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Kt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Kt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Kt.fromBufferAttribute(a,l),c&&(ws.fromBufferAttribute(e,l),Kt.add(ws)),i=Math.max(i,n.distanceToSquared(Kt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ht(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let U=0;U<n.count;U++)a[U]=new z,c[U]=new z;let l=new z,u=new z,f=new z,d=new Re,m=new Re,g=new Re,x=new z,h=new z;function p(U,b,w){l.fromBufferAttribute(n,U),u.fromBufferAttribute(n,b),f.fromBufferAttribute(n,w),d.fromBufferAttribute(r,U),m.fromBufferAttribute(r,b),g.fromBufferAttribute(r,w),u.sub(l),f.sub(l),m.sub(d),g.sub(d);let T=1/(m.x*g.y-g.x*m.y);isFinite(T)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(f,-m.y).multiplyScalar(T),h.copy(f).multiplyScalar(m.x).addScaledVector(u,-g.x).multiplyScalar(T),a[U].add(x),a[b].add(x),a[w].add(x),c[U].add(h),c[b].add(h),c[w].add(h))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let U=0,b=v.length;U<b;++U){let w=v[U],T=w.start,L=w.count;for(let R=T,P=T+L;R<P;R+=3)p(e.getX(R+0),e.getX(R+1),e.getX(R+2))}let M=new z,_=new z,y=new z,S=new z;function A(U){y.fromBufferAttribute(i,U),S.copy(y);let b=a[U];M.copy(b),M.sub(y.multiplyScalar(y.dot(b))).normalize(),_.crossVectors(S,b);let T=_.dot(c[U])<0?-1:1;o.setXYZW(U,M.x,M.y,M.z,T)}for(let U=0,b=v.length;U<b;++U){let w=v[U],T=w.start,L=w.count;for(let R=T,P=T+L;R<P;R+=3)A(e.getX(R+0)),A(e.getX(R+1)),A(e.getX(R+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ht(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);let i=new z,r=new z,o=new z,a=new z,c=new z,l=new z,u=new z,f=new z;if(e)for(let d=0,m=e.count;d<m;d+=3){let g=e.getX(d+0),x=e.getX(d+1),h=e.getX(d+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,h),u.subVectors(o,r),f.subVectors(i,r),u.cross(f),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,h),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(h,l.x,l.y,l.z)}else for(let d=0,m=t.count;d<m;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),f.subVectors(i,r),u.cross(f),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Kt.fromBufferAttribute(e,t),Kt.normalize(),e.setXYZ(t,Kt.x,Kt.y,Kt.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,f=a.normalized,d=new l.constructor(c.length*u),m=0,g=0;for(let x=0,h=c.length;x<h;x++){a.isInterleavedBufferAttribute?m=c[x]*a.data.stride+a.offset:m=c[x]*u;for(let p=0;p<u;p++)d[g++]=l[m++]}return new Ht(d,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,f=l.length;u<f;u++){let d=l[u],m=e(d,n);c.push(m)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let f=0,d=l.length;f<d;f++){let m=l[f];u.push(m.toJSON(e.data))}u.length>0&&(i[c]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let u=i[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],f=r[l];for(let d=0,m=f.length;d<m;d++)u.push(f[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wu=new tt,zi=new Li,Ro=new dn,Xu=new z,Co=new z,Io=new z,Po=new z,kc=new z,Do=new z,qu=new z,Lo=new z,pt=class extends At{constructor(e=new Ot,t=new kt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){Do.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],f=r[c];u!==0&&(kc.fromBufferAttribute(f,e),o?Do.addScaledVector(kc,u):Do.addScaledVector(kc.sub(t),u))}t.add(Do)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ro.copy(n.boundingSphere),Ro.applyMatrix4(r),zi.copy(e.ray).recast(e.near),!(Ro.containsPoint(zi.origin)===!1&&(zi.intersectSphere(Ro,Xu)===null||zi.origin.distanceToSquared(Xu)>(e.far-e.near)**2))&&(Wu.copy(r).invert(),zi.copy(e.ray).applyMatrix4(Wu),!(n.boundingBox!==null&&zi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,zi)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,d=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let h=d[g],p=o[h.materialIndex],v=Math.max(h.start,m.start),M=Math.min(a.count,Math.min(h.start+h.count,m.start+m.count));for(let _=v,y=M;_<y;_+=3){let S=a.getX(_),A=a.getX(_+1),U=a.getX(_+2);i=Uo(this,p,e,n,l,u,f,S,A,U),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=h.materialIndex,t.push(i))}}else{let g=Math.max(0,m.start),x=Math.min(a.count,m.start+m.count);for(let h=g,p=x;h<p;h+=3){let v=a.getX(h),M=a.getX(h+1),_=a.getX(h+2);i=Uo(this,o,e,n,l,u,f,v,M,_),i&&(i.faceIndex=Math.floor(h/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let h=d[g],p=o[h.materialIndex],v=Math.max(h.start,m.start),M=Math.min(c.count,Math.min(h.start+h.count,m.start+m.count));for(let _=v,y=M;_<y;_+=3){let S=_,A=_+1,U=_+2;i=Uo(this,p,e,n,l,u,f,S,A,U),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=h.materialIndex,t.push(i))}}else{let g=Math.max(0,m.start),x=Math.min(c.count,m.start+m.count);for(let h=g,p=x;h<p;h+=3){let v=h,M=h+1,_=h+2;i=Uo(this,o,e,n,l,u,f,v,M,_),i&&(i.faceIndex=Math.floor(h/3),t.push(i))}}}};function jd(s,e,t,n,i,r,o,a){let c;if(e.side===Jt?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===Wn,a),c===null)return null;Lo.copy(a),Lo.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(Lo);return l<t.near||l>t.far?null:{distance:l,point:Lo.clone(),object:s}}function Uo(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,Co),s.getVertexPosition(c,Io),s.getVertexPosition(l,Po);let u=jd(s,e,t,n,Co,Io,Po,qu);if(u){let f=new z;Ci.getBarycoord(qu,Co,Io,Po,f),i&&(u.uv=Ci.getInterpolatedAttribute(i,a,c,l,f,new Re)),r&&(u.uv1=Ci.getInterpolatedAttribute(r,a,c,l,f,new Re)),o&&(u.normal=Ci.getInterpolatedAttribute(o,a,c,l,f,new z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new z,materialIndex:0};Ci.getNormal(Co,Io,Po,d.normal),u.face=d,u.barycoord=f}return u}var pn=class s extends Ot{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],f=[],d=0,m=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new ot(l,3)),this.setAttribute("normal",new ot(u,3)),this.setAttribute("uv",new ot(f,2));function g(x,h,p,v,M,_,y,S,A,U,b){let w=_/A,T=y/U,L=_/2,R=y/2,P=S/2,O=A+1,W=U+1,q=0,X=0,ne=new z;for(let ve=0;ve<W;ve++){let pe=ve*T-R;for(let Be=0;Be<O;Be++){let Ne=Be*w-L;ne[x]=Ne*v,ne[h]=pe*M,ne[p]=P,l.push(ne.x,ne.y,ne.z),ne[x]=0,ne[h]=0,ne[p]=S>0?1:-1,u.push(ne.x,ne.y,ne.z),f.push(Be/A),f.push(1-ve/U),q+=1}}for(let ve=0;ve<U;ve++)for(let pe=0;pe<A;pe++){let Be=d+pe+O*ve,Ne=d+pe+O*(ve+1),Je=d+(pe+1)+O*(ve+1),ze=d+(pe+1)+O*ve;c.push(Be,Ne,ze),c.push(Ne,Je,ze),X+=6}a.addGroup(m,X,b),m+=X,d+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function os(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function nn(s){let e={};for(let t=0;t<s.length;t++){let n=os(s[t]);for(let i in n)e[i]=n[i]}return e}function Qd(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Il(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}var ac={clone:os,merge:nn},ep=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Lt=class extends cn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ep,this.fragmentShader=tp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=os(e.uniforms),this.uniformsGroups=Qd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ir=class extends At{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tt,this.projectionMatrix=new tt,this.projectionMatrixInverse=new tt,this.coordinateSystem=Gn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ri=new z,Yu=new Re,Zu=new Re,Ft=class extends Ir{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Yi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Mr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Yi*2*Math.atan(Math.tan(Mr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ri.x,Ri.y).multiplyScalar(-e/Ri.z),Ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ri.x,Ri.y).multiplyScalar(-e/Ri.z)}getViewSize(e,t){return this.getViewBounds(e,Yu,Zu),t.subVectors(Zu,Yu)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Mr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ts=-90,Es=1,Ns=class extends At{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ft(Ts,Es,e,t);i.layers=this.layers,this.add(i);let r=new Ft(Ts,Es,e,t);r.layers=this.layers,this.add(r);let o=new Ft(Ts,Es,e,t);o.layers=this.layers,this.add(o);let a=new Ft(Ts,Es,e,t);a.layers=this.layers,this.add(a);let c=new Ft(Ts,Es,e,t);c.layers=this.layers,this.add(c);let l=new Ft(Ts,Es,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Gn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Er)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(f,d,m),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Pr=class extends qt{constructor(e=[],t=is,n,i,r,o,a,c,l,u){super(e,t,n,i,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Fs=class extends jt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Pr(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new pn(5,5,5),r=new Lt({name:"CubemapFromEquirect",uniforms:os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Jt,blending:yi});r.uniforms.tEquirect.value=t;let o=new pt(i,r),a=t.minFilter;return t.minFilter===ln&&(t.minFilter=Bt),new Ns(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},Wt=class extends At{constructor(){super(),this.isGroup=!0,this.type="Group"}},np={type:"move"},Os=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let h=t.getJointPose(x,n),p=this._getHandJoint(l,x);h!==null&&(p.matrix.fromArray(h.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=h.radius),p.visible=h!==null}let u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=u.position.distanceTo(f.position),m=.02,g=.005;l.inputState.pinching&&d>m+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=m-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(np)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Wt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Dr=class extends At{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Dn,this.environmentIntensity=1,this.environmentRotation=new Dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Bs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ko,this.updateRanges=[],this.version=0,this.uuid=In()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=In()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=In()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},on=new z,zs=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Hn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=vt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Hn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Hn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Hn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Hn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),i=vt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),i=vt(i,this.array),r=vt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Ht(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Ku=new z,Ju=new lt,$u=new lt,ip=new z,ju=new tt,No=new z,Vc=new dn,Qu=new tt,Hc=new Li,Lr=class extends pt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=$c,this.bindMatrix=new tt,this.bindMatrixInverse=new tt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new zt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,No),this.boundingBox.expandByPoint(No)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new dn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,No),this.boundingSphere.expandByPoint(No)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vc.copy(this.boundingSphere),Vc.applyMatrix4(i),e.ray.intersectsSphere(Vc)!==!1&&(Qu.copy(i).invert(),Hc.copy(e.ray).applyMatrix4(Qu),!(this.boundingBox!==null&&Hc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Hc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new lt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===$c?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Zh?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Ju.fromBufferAttribute(i.attributes.skinIndex,e),$u.fromBufferAttribute(i.attributes.skinWeight,e),Ku.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=$u.getComponent(r);if(o!==0){let a=Ju.getComponent(r);ju.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(ip.copy(Ku).applyMatrix4(ju),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},ks=class extends At{constructor(){super(),this.isBone=!0,this.type="Bone"}},Zi=class extends qt{constructor(e=null,t=1,n=1,i,r,o,a,c,l=$t,u=$t,f,d){super(null,o,a,c,l,u,i,r,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},eh=new tt,sp=new tt,Ur=class s{constructor(e=[],t=[]){this.uuid=In(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new tt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new tt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:sp;eh.multiplyMatrices(a,t[r]),eh.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Zi(t,e,e,Qt,Un);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new ks),this.bones.push(o),this.boneInverses.push(new tt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},Ui=class extends Ht{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},As=new tt,th=new tt,Fo=[],nh=new zt,rp=new tt,gr=new pt,xr=new dn,fi=class extends pt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ui(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,rp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new zt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,As),nh.copy(e.boundingBox).applyMatrix4(As),this.boundingBox.union(nh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new dn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,As),xr.copy(e.boundingSphere).applyMatrix4(As),this.boundingSphere.union(xr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(gr.geometry=this.geometry,gr.material=this.material,gr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xr.copy(this.boundingSphere),xr.applyMatrix4(n),e.ray.intersectsSphere(xr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,As),th.multiplyMatrices(n,As),gr.matrixWorld=th,gr.raycast(e,Fo);for(let o=0,a=Fo.length;o<a;o++){let c=Fo[o];c.instanceId=r,c.object=this,t.push(c)}Fo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ui(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Zi(new Float32Array(i*this.count),i,this.count,er,Un));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Gc=new z,op=new z,ap=new rt,fn=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Gc.subVectors(n,t).cross(op.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Gc),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ap.getNormalMatrix(e),i=this.coplanarPoint(Gc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ki=new dn,cp=new Re(.5,.5),Oo=new z,Vs=class{constructor(e=new fn,t=new fn,n=new fn,i=new fn,r=new fn,o=new fn){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Gn,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],f=r[5],d=r[6],m=r[7],g=r[8],x=r[9],h=r[10],p=r[11],v=r[12],M=r[13],_=r[14],y=r[15];if(i[0].setComponents(l-o,m-u,p-g,y-v).normalize(),i[1].setComponents(l+o,m+u,p+g,y+v).normalize(),i[2].setComponents(l+a,m+f,p+x,y+M).normalize(),i[3].setComponents(l-a,m-f,p-x,y-M).normalize(),n)i[4].setComponents(c,d,h,_).normalize(),i[5].setComponents(l-c,m-d,p-h,y-_).normalize();else if(i[4].setComponents(l-c,m-d,p-h,y-_).normalize(),t===Gn)i[5].setComponents(l+c,m+d,p+h,y+_).normalize();else if(t===Er)i[5].setComponents(c,d,h,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ki.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ki.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ki)}intersectsSprite(e){ki.center.set(0,0,0);let t=cp.distanceTo(e.center);return ki.radius=.7071067811865476+t,ki.applyMatrix4(e.matrixWorld),this.intersectsSphere(ki)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Oo.x=i.normal.x>0?e.max.x:e.min.x,Oo.y=i.normal.y>0?e.max.y:e.min.y,Oo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Oo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Hs=class extends cn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},jo=new z,Qo=new z,ih=new tt,_r=new Li,Bo=new dn,Wc=new z,sh=new z,Ki=class extends At{constructor(e=new Ot,t=new Hs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)jo.fromBufferAttribute(t,i-1),Qo.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=jo.distanceTo(Qo);e.setAttribute("lineDistance",new ot(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Bo.copy(n.boundingSphere),Bo.applyMatrix4(i),Bo.radius+=r,e.ray.intersectsSphere(Bo)===!1)return;ih.copy(i).invert(),_r.copy(e.ray).applyMatrix4(ih);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let m=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=m,h=g-1;x<h;x+=l){let p=u.getX(x),v=u.getX(x+1),M=zo(this,e,_r,c,p,v,x);M&&t.push(M)}if(this.isLineLoop){let x=u.getX(g-1),h=u.getX(m),p=zo(this,e,_r,c,x,h,g-1);p&&t.push(p)}}else{let m=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=m,h=g-1;x<h;x+=l){let p=zo(this,e,_r,c,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=zo(this,e,_r,c,g-1,m,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function zo(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(jo.fromBufferAttribute(a,i),Qo.fromBufferAttribute(a,r),t.distanceSqToSegment(jo,Qo,Wc,sh)>n)return;Wc.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(Wc);if(!(l<e.near||l>e.far))return{distance:l,point:sh.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var rh=new z,oh=new z,Nr=class extends Ki{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)rh.fromBufferAttribute(t,i),oh.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+rh.distanceTo(oh);e.setAttribute("lineDistance",new ot(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Fr=class extends Ki{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Gs=class extends cn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ah=new tt,nl=new Li,ko=new dn,Vo=new z,Or=class extends At{constructor(e=new Ot,t=new Gs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ko.copy(n.boundingSphere),ko.applyMatrix4(i),ko.radius+=r,e.ray.intersectsSphere(ko)===!1)return;ah.copy(i).invert(),nl.copy(e.ray).applyMatrix4(ah);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,f=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),m=Math.min(l.count,o.start+o.count);for(let g=d,x=m;g<x;g++){let h=l.getX(g);Vo.fromBufferAttribute(f,h),ch(Vo,h,c,i,e,t,this)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let g=d,x=m;g<x;g++)Vo.fromBufferAttribute(f,g),ch(Vo,g,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ch(s,e,t,n,i,r,o){let a=nl.distanceSqToPoint(s);if(a<t){let c=new z;nl.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Ji=class extends qt{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},$i=class extends qt{constructor(e,t,n=ti,i,r,o,a=$t,c=$t,l,u=Is,f=1){if(u!==Is&&u!==Qs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:f};super(d,i,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ls(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Br=class extends qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var zr=class s extends Ot{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new z,u=new Re;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,d=3;f<=t;f++,d+=3){let m=n+f/t*i;l.x=e*Math.cos(m),l.y=e*Math.sin(m),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,c.push(u.x,u.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ot(o,3)),this.setAttribute("normal",new ot(a,3)),this.setAttribute("uv",new ot(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Zn=class s extends Ot{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let u=[],f=[],d=[],m=[],g=0,x=[],h=n/2,p=0;v(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new ot(f,3)),this.setAttribute("normal",new ot(d,3)),this.setAttribute("uv",new ot(m,2));function v(){let _=new z,y=new z,S=0,A=(t-e)/n;for(let U=0;U<=r;U++){let b=[],w=U/r,T=w*(t-e)+e;for(let L=0;L<=i;L++){let R=L/i,P=R*c+a,O=Math.sin(P),W=Math.cos(P);y.x=T*O,y.y=-w*n+h,y.z=T*W,f.push(y.x,y.y,y.z),_.set(O,A,W).normalize(),d.push(_.x,_.y,_.z),m.push(R,1-w),b.push(g++)}x.push(b)}for(let U=0;U<i;U++)for(let b=0;b<r;b++){let w=x[b][U],T=x[b+1][U],L=x[b+1][U+1],R=x[b][U+1];(e>0||b!==0)&&(u.push(w,T,R),S+=3),(t>0||b!==r-1)&&(u.push(T,L,R),S+=3)}l.addGroup(p,S,0),p+=S}function M(_){let y=g,S=new Re,A=new z,U=0,b=_===!0?e:t,w=_===!0?1:-1;for(let L=1;L<=i;L++)f.push(0,h*w,0),d.push(0,w,0),m.push(.5,.5),g++;let T=g;for(let L=0;L<=i;L++){let P=L/i*c+a,O=Math.cos(P),W=Math.sin(P);A.x=b*W,A.y=h*w,A.z=b*O,f.push(A.x,A.y,A.z),d.push(0,w,0),S.x=O*.5+.5,S.y=W*.5*w+.5,m.push(S.x,S.y),g++}for(let L=0;L<i;L++){let R=y+L,P=T+L;_===!0?u.push(P,P+1,R):u.push(P+1,P,R),U+=3}l.addGroup(p,U,_===!0?1:2),p+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Sn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);let u=n[i],d=n[i+1]-u,m=(o-u)/d;return(i+m)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),c=t||(o.isVector2?new Re:new z);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new z,i=[],r=[],o=[],a=new z,c=new tt;for(let m=0;m<=e;m++){let g=m/e;i[m]=this.getTangentAt(g,new z)}r[0]=new z,o[0]=new z;let l=Number.MAX_VALUE,u=Math.abs(i[0].x),f=Math.abs(i[0].y),d=Math.abs(i[0].z);u<=l&&(l=u,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(i[m-1],i[m]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(at(i[m-1].dot(i[m]),-1,1));r[m].applyMatrix4(c.makeRotationAxis(a,g))}o[m].crossVectors(i[m],r[m])}if(t===!0){let m=Math.acos(at(r[0].dot(r[e]),-1,1));m/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(m=-m);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(i[g],m*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ws=class extends Sn{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Re){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,m=l-this.aY;c=d*u-m*f+this.aX,l=d*f+m*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ea=class extends Ws{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Pl(){let s=0,e=0,t=0,n=0;function i(r,o,a,c){s=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,f){let d=(o-r)/l-(a-r)/(l+u)+(a-o)/u,m=(a-o)/u-(c-o)/(u+f)+(c-a)/f;d*=u,m*=u,i(o,a,d,m)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var Ho=new z,Xc=new Pl,qc=new Pl,Yc=new Pl,Kn=class extends Sn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new z){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=i[(a-1)%r]:(Ho.subVectors(i[0],i[1]).add(i[0]),l=Ho);let f=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(Ho.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=Ho),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(f),m),x=Math.pow(f.distanceToSquared(d),m),h=Math.pow(d.distanceToSquared(u),m);x<1e-4&&(x=1),g<1e-4&&(g=x),h<1e-4&&(h=x),Xc.initNonuniformCatmullRom(l.x,f.x,d.x,u.x,g,x,h),qc.initNonuniformCatmullRom(l.y,f.y,d.y,u.y,g,x,h),Yc.initNonuniformCatmullRom(l.z,f.z,d.z,u.z,g,x,h)}else this.curveType==="catmullrom"&&(Xc.initCatmullRom(l.x,f.x,d.x,u.x,this.tension),qc.initCatmullRom(l.y,f.y,d.y,u.y,this.tension),Yc.initCatmullRom(l.z,f.z,d.z,u.z,this.tension));return n.set(Xc.calc(c),qc.calc(c),Yc.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new z().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function lh(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,c=s*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*s+t}function lp(s,e){let t=1-s;return t*t*e}function up(s,e){return 2*(1-s)*s*e}function hp(s,e){return s*s*e}function Sr(s,e,t,n){return lp(s,e)+up(s,t)+hp(s,n)}function fp(s,e){let t=1-s;return t*t*t*e}function dp(s,e){let t=1-s;return 3*t*t*s*e}function pp(s,e){return 3*(1-s)*s*s*e}function mp(s,e){return s*s*s*e}function wr(s,e,t,n,i){return fp(s,e)+dp(s,t)+pp(s,n)+mp(s,i)}var kr=class extends Sn{constructor(e=new Re,t=new Re,n=new Re,i=new Re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Re){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(wr(e,i.x,r.x,o.x,a.x),wr(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ta=class extends Sn{constructor(e=new z,t=new z,n=new z,i=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new z){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(wr(e,i.x,r.x,o.x,a.x),wr(e,i.y,r.y,o.y,a.y),wr(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Vr=class extends Sn{constructor(e=new Re,t=new Re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Re){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},na=class extends Sn{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Hr=class extends Sn{constructor(e=new Re,t=new Re,n=new Re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Re){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Sr(e,i.x,r.x,o.x),Sr(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Gr=class extends Sn{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Sr(e,i.x,r.x,o.x),Sr(e,i.y,r.y,o.y),Sr(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wr=class extends Sn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Re){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],u=i[o>i.length-2?i.length-1:o+1],f=i[o>i.length-3?i.length-1:o+2];return n.set(lh(a,c.x,l.x,u.x,f.x),lh(a,c.y,l.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Re().fromArray(i))}return this}},ia=Object.freeze({__proto__:null,ArcCurve:ea,CatmullRomCurve3:Kn,CubicBezierCurve:kr,CubicBezierCurve3:ta,EllipseCurve:Ws,LineCurve:Vr,LineCurve3:na,QuadraticBezierCurve:Hr,QuadraticBezierCurve3:Gr,SplineCurve:Wr}),sa=class extends Sn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ia[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new ia[i.type]().fromJSON(i))}return this}},Xr=class extends sa{constructor(e){super(),this.type="Path",this.currentPoint=new Re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Vr(this.currentPoint.clone(),new Re(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new Hr(this.currentPoint.clone(),new Re(e,t),new Re(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){let a=new kr(this.currentPoint.clone(),new Re(e,t),new Re(n,i),new Re(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Wr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,i,r,o,a,c),this}absellipse(e,t,n,i,r,o,a,c){let l=new Ws(e,t,n,i,r,o,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Xs=class extends Xr{constructor(e){super(e),this.uuid=In(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Xr().fromJSON(i))}return this}};function gp(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=uf(s,0,i,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Mp(s,e,r,t)),s.length>80*t){a=1/0,c=1/0;let u=-1/0,f=-1/0;for(let d=t;d<i;d+=t){let m=s[d],g=s[d+1];m<a&&(a=m),g<c&&(c=g),m>u&&(u=m),g>f&&(f=g)}l=Math.max(u-a,f-c),l=l!==0?32767/l:0}return qr(r,o,t,a,c,l,0),o}function uf(s,e,t,n,i){let r;if(i===Dp(s,e,t,n)>0)for(let o=e;o<t;o+=n)r=uh(o/n|0,s[o],s[o+1],r);else for(let o=t-n;o>=e;o-=n)r=uh(o/n|0,s[o],s[o+1],r);return r&&qs(r,r.next)&&(Zr(r),r=r.next),r}function ji(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(qs(t,t.next)||Dt(t.prev,t,t.next)===0)){if(Zr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function qr(s,e,t,n,i,r,o){if(!s)return;!o&&r&&Ep(s,n,i,r);let a=s;for(;s.prev!==s.next;){let c=s.prev,l=s.next;if(r?_p(s,n,i,r):xp(s)){e.push(c.i,s.i,l.i),Zr(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=vp(ji(s),e),qr(s,e,t,n,i,r,2)):o===2&&yp(s,e,t,n,i,r):qr(ji(s),e,t,n,i,r,1);break}}}function xp(s){let e=s.prev,t=s,n=s.next;if(Dt(e,t,n)>=0)return!1;let i=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=Math.min(i,r,o),f=Math.min(a,c,l),d=Math.max(i,r,o),m=Math.max(a,c,l),g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=d&&g.y>=f&&g.y<=m&&yr(i,a,r,c,o,l,g.x,g.y)&&Dt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function _p(s,e,t,n){let i=s.prev,r=s,o=s.next;if(Dt(i,r,o)>=0)return!1;let a=i.x,c=r.x,l=o.x,u=i.y,f=r.y,d=o.y,m=Math.min(a,c,l),g=Math.min(u,f,d),x=Math.max(a,c,l),h=Math.max(u,f,d),p=il(m,g,e,t,n),v=il(x,h,e,t,n),M=s.prevZ,_=s.nextZ;for(;M&&M.z>=p&&_&&_.z<=v;){if(M.x>=m&&M.x<=x&&M.y>=g&&M.y<=h&&M!==i&&M!==o&&yr(a,u,c,f,l,d,M.x,M.y)&&Dt(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=m&&_.x<=x&&_.y>=g&&_.y<=h&&_!==i&&_!==o&&yr(a,u,c,f,l,d,_.x,_.y)&&Dt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=p;){if(M.x>=m&&M.x<=x&&M.y>=g&&M.y<=h&&M!==i&&M!==o&&yr(a,u,c,f,l,d,M.x,M.y)&&Dt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=v;){if(_.x>=m&&_.x<=x&&_.y>=g&&_.y<=h&&_!==i&&_!==o&&yr(a,u,c,f,l,d,_.x,_.y)&&Dt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function vp(s,e){let t=s;do{let n=t.prev,i=t.next.next;!qs(n,i)&&ff(n,t,t.next,i)&&Yr(n,i)&&Yr(i,n)&&(e.push(n.i,t.i,i.i),Zr(t),Zr(t.next),t=s=i),t=t.next}while(t!==s);return ji(t)}function yp(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Cp(o,a)){let c=df(o,a);o=ji(o,o.next),c=ji(c,c.next),qr(o,e,t,n,i,r,0),qr(c,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function Mp(s,e,t,n){let i=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:s.length,l=uf(s,a,c,n,!1);l===l.next&&(l.steiner=!0),i.push(Rp(l))}i.sort(bp);for(let r=0;r<i.length;r++)t=Sp(i[r],t);return t}function bp(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function Sp(s,e){let t=wp(s,e);if(!t)return e;let n=df(t,s);return ji(n,n.next),ji(t,t.next)}function wp(s,e){let t=e,n=s.x,i=s.y,r=-1/0,o;if(qs(s,t))return t;do{if(qs(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let f=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,o=t.x<t.next.x?t:t.next,f===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&hf(i<l?n:r,i,c,l,i<l?r:n,i,t.x,t.y)){let f=Math.abs(i-t.y)/(n-t.x);Yr(t,s)&&(f<u||f===u&&(t.x>o.x||t.x===o.x&&Tp(o,t)))&&(o=t,u=f)}t=t.next}while(t!==a);return o}function Tp(s,e){return Dt(s.prev,s,e.prev)<0&&Dt(e.next,s,s.next)<0}function Ep(s,e,t,n){let i=s;do i.z===0&&(i.z=il(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Ap(i)}function Ap(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,t*=2}while(e>1);return s}function il(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function Rp(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function hf(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function yr(s,e,t,n,i,r,o,a){return!(s===o&&e===a)&&hf(s,e,t,n,i,r,o,a)}function Cp(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!Ip(s,e)&&(Yr(s,e)&&Yr(e,s)&&Pp(s,e)&&(Dt(s.prev,s,e.prev)||Dt(s,e.prev,e))||qs(s,e)&&Dt(s.prev,s,s.next)>0&&Dt(e.prev,e,e.next)>0)}function Dt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function qs(s,e){return s.x===e.x&&s.y===e.y}function ff(s,e,t,n){let i=Wo(Dt(s,e,t)),r=Wo(Dt(s,e,n)),o=Wo(Dt(t,n,s)),a=Wo(Dt(t,n,e));return!!(i!==r&&o!==a||i===0&&Go(s,t,e)||r===0&&Go(s,n,e)||o===0&&Go(t,s,n)||a===0&&Go(t,e,n))}function Go(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Wo(s){return s>0?1:s<0?-1:0}function Ip(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&ff(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Yr(s,e){return Dt(s.prev,s,s.next)<0?Dt(s,e,s.next)>=0&&Dt(s,s.prev,e)>=0:Dt(s,e,s.prev)<0||Dt(s,s.next,e)<0}function Pp(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function df(s,e){let t=sl(s.i,s.x,s.y),n=sl(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function uh(s,e,t,n){let i=sl(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Zr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function sl(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Dp(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var rl=class{static triangulate(e,t,n=2){return gp(e,t,n)}},Hi=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];hh(e),fh(n,e);let o=e.length;t.forEach(hh);for(let c=0;c<t.length;c++)i.push(o),o+=t[c].length,fh(n,t[c]);let a=rl.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function hh(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function fh(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var Kr=class s extends Ot{constructor(e=new Xs([new Re(.5,.5),new Re(-.5,.5),new Re(-.5,-.5),new Re(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new ot(i,3)),this.setAttribute("uv",new ot(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,m=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:m-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,h=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Lp,M,_=!1,y,S,A,U;p&&(M=p.getSpacedPoints(u),_=!0,d=!1,y=p.computeFrenetFrames(u,!1),S=new z,A=new z,U=new z),d||(h=0,m=0,g=0,x=0);let b=a.extractPoints(l),w=b.shape,T=b.holes;if(!Hi.isClockWise(w)){w=w.reverse();for(let de=0,me=T.length;de<me;de++){let se=T[de];Hi.isClockWise(se)&&(T[de]=se.reverse())}}function R(de){let se=10000000000000001e-36,ue=de[0];for(let Ae=1;Ae<=de.length;Ae++){let we=Ae%de.length,be=de[we],Ze=be.x-ue.x,$e=be.y-ue.y,F=Ze*Ze+$e*$e,E=Math.max(Math.abs(be.x),Math.abs(be.y),Math.abs(ue.x),Math.abs(ue.y)),$=se*E*E;if(F<=$){de.splice(we,1),Ae--;continue}ue=be}}R(w),T.forEach(R);let P=T.length,O=w;for(let de=0;de<P;de++){let me=T[de];w=w.concat(me)}function W(de,me,se){return me||console.error("THREE.ExtrudeGeometry: vec does not exist"),de.clone().addScaledVector(me,se)}let q=w.length;function X(de,me,se){let ue,Ae,we,be=de.x-me.x,Ze=de.y-me.y,$e=se.x-de.x,F=se.y-de.y,E=be*be+Ze*Ze,$=be*F-Ze*$e;if(Math.abs($)>Number.EPSILON){let C=Math.sqrt(E),H=Math.sqrt($e*$e+F*F),N=me.x-Ze/C,Y=me.y+be/C,Z=se.x-F/H,ce=se.y+$e/H,fe=((Z-N)*F-(ce-Y)*$e)/(be*F-Ze*$e);ue=N+be*fe-de.x,Ae=Y+Ze*fe-de.y;let oe=ue*ue+Ae*Ae;if(oe<=2)return new Re(ue,Ae);we=Math.sqrt(oe/2)}else{let C=!1;be>Number.EPSILON?$e>Number.EPSILON&&(C=!0):be<-Number.EPSILON?$e<-Number.EPSILON&&(C=!0):Math.sign(Ze)===Math.sign(F)&&(C=!0),C?(ue=-Ze,Ae=be,we=Math.sqrt(E)):(ue=be,Ae=Ze,we=Math.sqrt(E/2))}return new Re(ue/we,Ae/we)}let ne=[];for(let de=0,me=O.length,se=me-1,ue=de+1;de<me;de++,se++,ue++)se===me&&(se=0),ue===me&&(ue=0),ne[de]=X(O[de],O[se],O[ue]);let ve=[],pe,Be=ne.concat();for(let de=0,me=P;de<me;de++){let se=T[de];pe=[];for(let ue=0,Ae=se.length,we=Ae-1,be=ue+1;ue<Ae;ue++,we++,be++)we===Ae&&(we=0),be===Ae&&(be=0),pe[ue]=X(se[ue],se[we],se[be]);ve.push(pe),Be=Be.concat(pe)}let Ne;if(h===0)Ne=Hi.triangulateShape(O,T);else{let de=[],me=[];for(let se=0;se<h;se++){let ue=se/h,Ae=m*Math.cos(ue*Math.PI/2),we=g*Math.sin(ue*Math.PI/2)+x;for(let be=0,Ze=O.length;be<Ze;be++){let $e=W(O[be],ne[be],we);ye($e.x,$e.y,-Ae),ue===0&&de.push($e)}for(let be=0,Ze=P;be<Ze;be++){let $e=T[be];pe=ve[be];let F=[];for(let E=0,$=$e.length;E<$;E++){let C=W($e[E],pe[E],we);ye(C.x,C.y,-Ae),ue===0&&F.push(C)}ue===0&&me.push(F)}}Ne=Hi.triangulateShape(de,me)}let Je=Ne.length,ze=g+x;for(let de=0;de<q;de++){let me=d?W(w[de],Be[de],ze):w[de];_?(A.copy(y.normals[0]).multiplyScalar(me.x),S.copy(y.binormals[0]).multiplyScalar(me.y),U.copy(M[0]).add(A).add(S),ye(U.x,U.y,U.z)):ye(me.x,me.y,0)}for(let de=1;de<=u;de++)for(let me=0;me<q;me++){let se=d?W(w[me],Be[me],ze):w[me];_?(A.copy(y.normals[de]).multiplyScalar(se.x),S.copy(y.binormals[de]).multiplyScalar(se.y),U.copy(M[de]).add(A).add(S),ye(U.x,U.y,U.z)):ye(se.x,se.y,f/u*de)}for(let de=h-1;de>=0;de--){let me=de/h,se=m*Math.cos(me*Math.PI/2),ue=g*Math.sin(me*Math.PI/2)+x;for(let Ae=0,we=O.length;Ae<we;Ae++){let be=W(O[Ae],ne[Ae],ue);ye(be.x,be.y,f+se)}for(let Ae=0,we=T.length;Ae<we;Ae++){let be=T[Ae];pe=ve[Ae];for(let Ze=0,$e=be.length;Ze<$e;Ze++){let F=W(be[Ze],pe[Ze],ue);_?ye(F.x,F.y+M[u-1].y,M[u-1].x+se):ye(F.x,F.y,f+se)}}}G(),ee();function G(){let de=i.length/3;if(d){let me=0,se=q*me;for(let ue=0;ue<Je;ue++){let Ae=Ne[ue];Ie(Ae[2]+se,Ae[1]+se,Ae[0]+se)}me=u+h*2,se=q*me;for(let ue=0;ue<Je;ue++){let Ae=Ne[ue];Ie(Ae[0]+se,Ae[1]+se,Ae[2]+se)}}else{for(let me=0;me<Je;me++){let se=Ne[me];Ie(se[2],se[1],se[0])}for(let me=0;me<Je;me++){let se=Ne[me];Ie(se[0]+q*u,se[1]+q*u,se[2]+q*u)}}n.addGroup(de,i.length/3-de,0)}function ee(){let de=i.length/3,me=0;Se(O,me),me+=O.length;for(let se=0,ue=T.length;se<ue;se++){let Ae=T[se];Se(Ae,me),me+=Ae.length}n.addGroup(de,i.length/3-de,1)}function Se(de,me){let se=de.length;for(;--se>=0;){let ue=se,Ae=se-1;Ae<0&&(Ae=de.length-1);for(let we=0,be=u+h*2;we<be;we++){let Ze=q*we,$e=q*(we+1),F=me+ue+Ze,E=me+Ae+Ze,$=me+Ae+$e,C=me+ue+$e;Pe(F,E,$,C)}}}function ye(de,me,se){c.push(de),c.push(me),c.push(se)}function Ie(de,me,se){je(de),je(me),je(se);let ue=i.length/3,Ae=v.generateTopUV(n,i,ue-3,ue-2,ue-1);V(Ae[0]),V(Ae[1]),V(Ae[2])}function Pe(de,me,se,ue){je(de),je(me),je(ue),je(me),je(se),je(ue);let Ae=i.length/3,we=v.generateSideWallUV(n,i,Ae-6,Ae-3,Ae-2,Ae-1);V(we[0]),V(we[1]),V(we[3]),V(we[1]),V(we[2]),V(we[3])}function je(de){i.push(c[de*3+0]),i.push(c[de*3+1]),i.push(c[de*3+2])}function V(de){r.push(de.x),r.push(de.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Up(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new ia[i.type]().fromJSON(i)),new s(n,e.options)}},Lp={generateTopUV:function(s,e,t,n,i){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[i*3],u=e[i*3+1];return[new Re(r,o),new Re(a,c),new Re(l,u)]},generateSideWallUV:function(s,e,t,n,i,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],f=e[n*3+2],d=e[i*3],m=e[i*3+1],g=e[i*3+2],x=e[r*3],h=e[r*3+1],p=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new Re(o,1-c),new Re(l,1-f),new Re(d,1-g),new Re(x,1-p)]:[new Re(a,1-c),new Re(u,1-f),new Re(m,1-g),new Re(h,1-p)]}};function Up(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ys=class s extends Ot{constructor(e=[new Re(0,-.5),new Re(.5,0),new Re(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=at(i,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],u=1/t,f=new z,d=new Re,m=new z,g=new z,x=new z,h=0,p=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:h=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,m.x=p*1,m.y=-h,m.z=p*0,x.copy(m),m.normalize(),c.push(m.x,m.y,m.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:h=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,m.x=p*1,m.y=-h,m.z=p*0,g.copy(m),m.x+=x.x,m.y+=x.y,m.z+=x.z,m.normalize(),c.push(m.x,m.y,m.z),x.copy(g)}for(let v=0;v<=t;v++){let M=n+v*u*i,_=Math.sin(M),y=Math.cos(M);for(let S=0;S<=e.length-1;S++){f.x=e[S].x*_,f.y=e[S].y,f.z=e[S].x*y,o.push(f.x,f.y,f.z),d.x=v/t,d.y=S/(e.length-1),a.push(d.x,d.y);let A=c[3*S+0]*_,U=c[3*S+1],b=c[3*S+0]*y;l.push(A,U,b)}}for(let v=0;v<t;v++)for(let M=0;M<e.length-1;M++){let _=M+v*e.length,y=_,S=_+e.length,A=_+e.length+1,U=_+1;r.push(y,S,U),r.push(A,U,S)}this.setIndex(r),this.setAttribute("position",new ot(o,3)),this.setAttribute("uv",new ot(a,2)),this.setAttribute("normal",new ot(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}};var Gt=class s extends Ot{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,u=c+1,f=e/a,d=t/c,m=[],g=[],x=[],h=[];for(let p=0;p<u;p++){let v=p*d-o;for(let M=0;M<l;M++){let _=M*f-r;g.push(_,-v,0),x.push(0,0,1),h.push(M/a),h.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<a;v++){let M=v+l*p,_=v+l*(p+1),y=v+1+l*(p+1),S=v+1+l*p;m.push(M,_,S),m.push(_,y,S)}this.setIndex(m),this.setAttribute("position",new ot(g,3)),this.setAttribute("normal",new ot(x,3)),this.setAttribute("uv",new ot(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ln=class s extends Ot{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],f=new z,d=new z,m=[],g=[],x=[],h=[];for(let p=0;p<=n;p++){let v=[],M=p/n,_=0;p===0&&o===0?_=.5/t:p===n&&c===Math.PI&&(_=-.5/t);for(let y=0;y<=t;y++){let S=y/t;f.x=-e*Math.cos(i+S*r)*Math.sin(o+M*a),f.y=e*Math.cos(o+M*a),f.z=e*Math.sin(i+S*r)*Math.sin(o+M*a),g.push(f.x,f.y,f.z),d.copy(f).normalize(),x.push(d.x,d.y,d.z),h.push(S+_,1-M),v.push(l++)}u.push(v)}for(let p=0;p<n;p++)for(let v=0;v<t;v++){let M=u[p][v+1],_=u[p][v],y=u[p+1][v],S=u[p+1][v+1];(p!==0||o>0)&&m.push(M,_,S),(p!==n-1||c<Math.PI)&&m.push(_,y,S)}this.setIndex(m),this.setAttribute("position",new ot(g,3)),this.setAttribute("normal",new ot(x,3)),this.setAttribute("uv",new ot(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Zs=class s extends Ot{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],c=[],l=[],u=new z,f=new z,d=new z;for(let m=0;m<=n;m++)for(let g=0;g<=i;g++){let x=g/i*r,h=m/n*Math.PI*2;f.x=(e+t*Math.cos(h))*Math.cos(x),f.y=(e+t*Math.cos(h))*Math.sin(x),f.z=t*Math.sin(h),a.push(f.x,f.y,f.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),d.subVectors(f,u).normalize(),c.push(d.x,d.y,d.z),l.push(g/i),l.push(m/n)}for(let m=1;m<=n;m++)for(let g=1;g<=i;g++){let x=(i+1)*m+g-1,h=(i+1)*(m-1)+g-1,p=(i+1)*(m-1)+g,v=(i+1)*m+g;o.push(x,h,v),o.push(h,p,v)}this.setIndex(o),this.setAttribute("position",new ot(a,3)),this.setAttribute("normal",new ot(c,3)),this.setAttribute("uv",new ot(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var di=class s extends Ot{constructor(e=new Gr(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new z,c=new z,l=new Re,u=new z,f=[],d=[],m=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new ot(f,3)),this.setAttribute("normal",new ot(d,3)),this.setAttribute("uv",new ot(m,2));function x(){for(let M=0;M<t;M++)h(M);h(r===!1?t:0),v(),p()}function h(M){u=e.getPointAt(M/t,u);let _=o.normals[M],y=o.binormals[M];for(let S=0;S<=i;S++){let A=S/i*Math.PI*2,U=Math.sin(A),b=-Math.cos(A);c.x=b*_.x+U*y.x,c.y=b*_.y+U*y.y,c.z=b*_.z+U*y.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,f.push(a.x,a.y,a.z)}}function p(){for(let M=1;M<=t;M++)for(let _=1;_<=i;_++){let y=(i+1)*(M-1)+(_-1),S=(i+1)*M+(_-1),A=(i+1)*M+_,U=(i+1)*(M-1)+_;g.push(y,S,U),g.push(S,A,U)}}function v(){for(let M=0;M<=t;M++)for(let _=0;_<=i;_++)l.x=M/t,l.y=_/i,m.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new ia[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Qi=class extends cn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=oc,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},mn=class extends Qi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Re(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return at(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Xe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Xe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Xe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},gt=class extends cn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Xe(16777215),this.specular=new Xe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=oc,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.combine=ba,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ra=class extends cn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Jh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},oa=class extends cn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Xo(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Np(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Fp(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function dh(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function pf(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var pi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},aa=class extends pi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:jc,endingEnd:jc}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Qc:r=e,a=2*t-n;break;case el:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Qc:o=e,c=2*n-t;break;case el:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,m=this._weightNext,g=(n-t)/(i-t),x=g*g,h=x*g,p=-d*h+2*d*x-d*g,v=(1+d)*h+(-1.5-2*d)*x+(-.5+d)*g+1,M=(-1-m)*h+(1.5+m)*x+.5*g,_=m*h-m*x;for(let y=0;y!==a;++y)r[y]=p*o[u+y]+v*o[l+y]+M*o[c+y]+_*o[f+y];return r}},ca=class extends pi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(i-t),f=1-u;for(let d=0;d!==a;++d)r[d]=o[l+d]*f+o[c+d]*u;return r}},la=class extends pi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},gn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Xo(t,this.TimeBufferType),this.values=Xo(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Xo(e.times,Array),values:Xo(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new la(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ca(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new aa(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Xi:t=this.InterpolantFactoryMethodDiscrete;break;case qi:t=this.InterpolantFactoryMethodLinear;break;case qo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xi;case this.InterpolantFactoryMethodLinear:return qi;case this.InterpolantFactoryMethodSmooth:return qo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&Np(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===qo,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(i)c=!0;else{let f=a*n,d=f-n,m=f+n;for(let g=0;g!==n;++g){let x=t[f+g];if(x!==t[d+g]||x!==t[m+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let f=a*n,d=o*n;for(let m=0;m!==n;++m)t[d+m]=t[f+m]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};gn.prototype.ValueTypeName="";gn.prototype.TimeBufferType=Float32Array;gn.prototype.ValueBufferType=Float32Array;gn.prototype.DefaultInterpolation=qi;var mi=class extends gn{constructor(e,t,n){super(e,t,n)}};mi.prototype.ValueTypeName="bool";mi.prototype.ValueBufferType=Array;mi.prototype.DefaultInterpolation=Xi;mi.prototype.InterpolantFactoryMethodLinear=void 0;mi.prototype.InterpolantFactoryMethodSmooth=void 0;var Jr=class extends gn{constructor(e,t,n,i){super(e,t,n,i)}};Jr.prototype.ValueTypeName="color";var Jn=class extends gn{constructor(e,t,n,i){super(e,t,n,i)}};Jn.prototype.ValueTypeName="number";var ua=class extends pi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t),l=e*a;for(let u=l+a;l!==u;l+=4)Pn.slerpFlat(r,0,o,l-a,o,l,c);return r}},$n=class extends gn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new ua(this.times,this.values,this.getValueSize(),e)}};$n.prototype.ValueTypeName="quaternion";$n.prototype.InterpolantFactoryMethodSmooth=void 0;var gi=class extends gn{constructor(e,t,n){super(e,t,n)}};gi.prototype.ValueTypeName="string";gi.prototype.ValueBufferType=Array;gi.prototype.DefaultInterpolation=Xi;gi.prototype.InterpolantFactoryMethodLinear=void 0;gi.prototype.InterpolantFactoryMethodSmooth=void 0;var jn=class extends gn{constructor(e,t,n,i){super(e,t,n,i)}};jn.prototype.ValueTypeName="vector";var $r=class{constructor(e="",t=-1,n=[],i=Kh){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=In(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Bp(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(gn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let u=Fp(c);c=dh(c,1,u),l=dh(l,1,u),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Jn(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(r);if(u&&u.length>1){let f=u[1],d=i[f];d||(i[f]=d=[]),d.push(l)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(f,d,m,g,x){if(m.length!==0){let h=[],p=[];pf(m,h,p,g),h.length!==0&&x.push(new f(d,h,p))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let f=0;f<l.length;f++){let d=l[f].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let m={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let x=0;x<d[g].morphTargets.length;x++)m[d[g].morphTargets[x]]=-1;for(let x in m){let h=[],p=[];for(let v=0;v!==d[g].morphTargets.length;++v){let M=d[g];h.push(M.time),p.push(M.morphTarget===x?1:0)}i.push(new Jn(".morphTargetInfluence["+x+"]",h,p))}c=m.length*o}else{let m=".bones["+t[f].name+"]";n(jn,m+".position",d,"pos",i),n($n,m+".quaternion",d,"rot",i),n(jn,m+".scale",d,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Op(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Jn;case"vector":case"vector2":case"vector3":case"vector4":return jn;case"color":return Jr;case"quaternion":return $n;case"bool":case"boolean":return mi;case"string":return gi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Bp(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Op(s.type);if(s.times===void 0){let t=[],n=[];pf(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var Yn={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},ha=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=l.length;f<d;f+=2){let m=l[f],g=l[f+1];if(m.global&&(m.lastIndex=0),m.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},mf=new ha,Qn=class{constructor(e){this.manager=e!==void 0?e:mf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Qn.DEFAULT_MATERIAL_NAME="__DEFAULT";var li={},ol=class extends Error{constructor(e,t){super(e),this.response=t}},Ks=class extends Qn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Yn.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(li[e]!==void 0){li[e].push({onLoad:t,onProgress:n,onError:i});return}li[e]=[],li[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=li[e],f=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),m=d?parseInt(d):0,g=m!==0,x=0,h=new ReadableStream({start(p){v();function v(){f.read().then(({done:M,value:_})=>{if(M)p.close();else{x+=_.byteLength;let y=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:m});for(let S=0,A=u.length;S<A;S++){let U=u[S];U.onProgress&&U.onProgress(y)}p.enqueue(_),v()}},M=>{p.error(M)})}}});return new Response(h)}else throw new ol(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a==="")return l.text();{let f=/charset="?([^;"\s]*)"?/i.exec(a),d=f&&f[1]?f[1].toLowerCase():void 0,m=new TextDecoder(d);return l.arrayBuffer().then(g=>m.decode(g))}}}).then(l=>{Yn.add(`file:${e}`,l);let u=li[e];delete li[e];for(let f=0,d=u.length;f<d;f++){let m=u[f];m.onLoad&&m.onLoad(l)}}).catch(l=>{let u=li[e];if(u===void 0)throw this.manager.itemError(e),l;delete li[e];for(let f=0,d=u.length;f<d;f++){let m=u[f];m.onError&&m.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Rs=new WeakMap,fa=class extends Qn{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Yn.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let f=Rs.get(o);f===void 0&&(f=[],Rs.set(o,f)),f.push({onLoad:t,onError:i})}return o}let a=Ps("img");function c(){u(),t&&t(this);let f=Rs.get(this)||[];for(let d=0;d<f.length;d++){let m=f[d];m.onLoad&&m.onLoad(this)}Rs.delete(this),r.manager.itemEnd(e)}function l(f){u(),i&&i(f),Yn.remove(`image:${e}`);let d=Rs.get(this)||[];for(let m=0;m<d.length;m++){let g=d[m];g.onError&&g.onError(f)}Rs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Yn.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var xi=class extends Qn{constructor(e){super(e)}load(e,t,n,i){let r=new qt,o=new fa(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},es=class extends At{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},jr=class extends es{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Zc=new tt,ph=new z,mh=new z,Qr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Re(512,512),this.mapType=Xn,this.map=null,this.mapPass=null,this.matrix=new tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vs,this._frameExtents=new Re(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;ph.setFromMatrixPosition(e.matrixWorld),t.position.copy(ph),mh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(mh),t.updateMatrixWorld(),Zc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Zc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},al=class extends Qr{constructor(){super(new Ft(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Yi*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},eo=class extends es{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new al}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},gh=new tt,vr=new z,Kc=new z,cl=class extends Qr{constructor(){super(new Ft(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Re(4,2),this._viewportCount=6,this._viewports=[new lt(2,1,1,1),new lt(0,1,1,1),new lt(3,1,1,1),new lt(1,1,1,1),new lt(3,0,1,1),new lt(1,0,1,1)],this._cubeDirections=[new z(1,0,0),new z(-1,0,0),new z(0,0,1),new z(0,0,-1),new z(0,1,0),new z(0,-1,0)],this._cubeUps=[new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,0,1),new z(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),vr.setFromMatrixPosition(e.matrixWorld),n.position.copy(vr),Kc.copy(n.position),Kc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Kc),n.updateMatrixWorld(),i.makeTranslation(-vr.x,-vr.y,-vr.z),gh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gh,n.coordinateSystem,n.reversedDepth)}},ts=class extends es{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new cl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},_i=class extends Ir{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ll=class extends Qr{constructor(){super(new _i(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ns=class extends es{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.shadow=new ll}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var vi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Jc=new WeakMap,to=class extends Qn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Yn.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(Jc.has(o)===!0)i&&i(Jc.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Yn.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),Jc.set(c,l),Yn.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Yn.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var da=class extends Ft{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Dl="\\[\\]\\.:\\/",zp=new RegExp("["+Dl+"]","g"),Ll="[^"+Dl+"]",kp="[^"+Dl.replace("\\.","")+"]",Vp=/((?:WC+[\/:])*)/.source.replace("WC",Ll),Hp=/(WCOD+)?/.source.replace("WCOD",kp),Gp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ll),Wp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ll),Xp=new RegExp("^"+Vp+Hp+Gp+Wp+"$"),qp=["material","materials","bones","map"],ul=class{constructor(e,t,n){let i=n||wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},wt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(zp,"")}static parseTrackName(e){let t=Xp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);qp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[i];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wt.Composite=ul;wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wt.prototype.GetterByBindingType=[wt.prototype._getValue_direct,wt.prototype._getValue_array,wt.prototype._getValue_arrayElement,wt.prototype._getValue_toArray];wt.prototype.SetterByBindingTypeAndVersioning=[[wt.prototype._setValue_direct,wt.prototype._setValue_direct_setNeedsUpdate,wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_array,wt.prototype._setValue_array_setNeedsUpdate,wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_arrayElement,wt.prototype._setValue_arrayElement_setNeedsUpdate,wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_fromArray,wt.prototype._setValue_fromArray_setNeedsUpdate,wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var s_=new Float32Array(1);var xh=new tt,no=class{constructor(e,t,n=0,i=1/0){this.ray=new Li(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Us,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return xh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(xh),this}intersectObject(e,t=!0,n=[]){return hl(e,this,n,t),n.sort(_h),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)hl(e[i],this,n,t);return n.sort(_h),n}};function _h(s,e){return s.distance-e.distance}function hl(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)hl(r[o],e,t,!0)}}function Ul(s,e,t,n){let i=Yp(n);switch(t){case Ml:return s*e;case er:return s*e/i.components*i.byteLength;case Ca:return s*e/i.components*i.byteLength;case Sl:return s*e*2/i.components*i.byteLength;case Ia:return s*e*2/i.components*i.byteLength;case bl:return s*e*3/i.components*i.byteLength;case Qt:return s*e*4/i.components*i.byteLength;case Pa:return s*e*4/i.components*i.byteLength;case ro:case oo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ao:case co:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case La:case Na:return Math.max(s,16)*Math.max(e,8)/4;case Da:case Ua:return Math.max(s,8)*Math.max(e,8)/2;case Fa:case Oa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ba:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case za:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ka:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Va:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Ha:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Ga:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Wa:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Xa:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case qa:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Ya:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Za:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Ka:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Ja:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case $a:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case ja:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Qa:case ec:case tc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case nc:case ic:return Math.ceil(s/4)*Math.ceil(e/4)*8;case sc:case rc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Yp(s){switch(s){case Xn:case xl:return{byteLength:1,components:1};case $s:case _l:case wn:return{byteLength:2,components:1};case Aa:case Ra:return{byteLength:2,components:4};case ti:case Ea:case Un:return{byteLength:4,components:1};case vl:case yl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function zf(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Kp(s){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,f=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,u),a.onUploadCallback();let m;if(l instanceof Float32Array)m=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)m=s.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?m=s.HALF_FLOAT:m=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=s.SHORT;else if(l instanceof Uint32Array)m=s.UNSIGNED_INT;else if(l instanceof Int32Array)m=s.INT;else if(l instanceof Int8Array)m=s.BYTE;else if(l instanceof Uint8Array)m=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){let u=c.array,f=c.updateRanges;if(s.bindBuffer(l,a),f.length===0)s.bufferSubData(l,0,u);else{f.sort((m,g)=>m.start-g.start);let d=0;for(let m=1;m<f.length;m++){let g=f[d],x=f[m];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,f[d]=x)}f.length=d+1;for(let m=0,g=f.length;m<g;m++){let x=f[m];s.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var Jp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$p=`#ifdef USE_ALPHAHASH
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
#endif`,jp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,e0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,t0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,n0=`#ifdef USE_AOMAP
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
#endif`,i0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,s0=`#ifdef USE_BATCHING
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
#endif`,r0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,o0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,a0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,c0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,l0=`#ifdef USE_IRIDESCENCE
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
#endif`,u0=`#ifdef USE_BUMPMAP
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
#endif`,h0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,f0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,d0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,p0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,m0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,g0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,x0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,_0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,v0=`#define PI 3.141592653589793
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
} // validated`,y0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,M0=`vec3 transformedNormal = objectNormal;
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
#endif`,b0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,S0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,w0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,T0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,E0="gl_FragColor = linearToOutputTexel( gl_FragColor );",A0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,R0=`#ifdef USE_ENVMAP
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
#endif`,C0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,I0=`#ifdef USE_ENVMAP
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
#endif`,P0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,D0=`#ifdef USE_ENVMAP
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
#endif`,L0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,U0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,N0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,F0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,O0=`#ifdef USE_GRADIENTMAP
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
}`,B0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,z0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,k0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,V0=`uniform bool receiveShadow;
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
#endif`,H0=`#ifdef USE_ENVMAP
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
#endif`,G0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,W0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,X0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Y0=`PhysicalMaterial material;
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
#endif`,Z0=`struct PhysicalMaterial {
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
}`,K0=`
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
#endif`,J0=`#if defined( RE_IndirectDiffuse )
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
#endif`,$0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,j0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Q0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,em=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,nm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,im=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rm=`#if defined( USE_POINTS_UV )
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
#endif`,om=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,am=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,um=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hm=`#ifdef USE_MORPHTARGETS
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
#endif`,fm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,pm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,mm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,_m=`#ifdef USE_NORMALMAP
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
#endif`,vm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ym=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Mm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Tm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Em=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Am=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Im=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Pm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Um=`float getShadowMask() {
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
}`,Nm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Fm=`#ifdef USE_SKINNING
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
#endif`,Om=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bm=`#ifdef USE_SKINNING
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
#endif`,zm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,km=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gm=`#ifdef USE_TRANSMISSION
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
#endif`,Wm=`#ifdef USE_TRANSMISSION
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
#endif`,Xm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Km=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jm=`uniform sampler2D t2D;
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
}`,$m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tg=`#include <common>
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
}`,ng=`#if DEPTH_PACKING == 3200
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
}`,ig=`#define DISTANCE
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
}`,sg=`#define DISTANCE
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
}`,rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,og=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ag=`uniform float scale;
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
}`,cg=`uniform vec3 diffuse;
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
}`,lg=`#include <common>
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
}`,ug=`uniform vec3 diffuse;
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
}`,hg=`#define LAMBERT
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
}`,fg=`#define LAMBERT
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
}`,dg=`#define MATCAP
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
}`,pg=`#define MATCAP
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
}`,mg=`#define NORMAL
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
}`,gg=`#define NORMAL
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
}`,xg=`#define PHONG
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
}`,_g=`#define PHONG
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
}`,vg=`#define STANDARD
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
}`,yg=`#define STANDARD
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
}`,Mg=`#define TOON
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
}`,bg=`#define TOON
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
}`,Sg=`uniform float size;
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
}`,wg=`uniform vec3 diffuse;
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
}`,Tg=`#include <common>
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
}`,Eg=`uniform vec3 color;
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
}`,Ag=`uniform float rotation;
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
}`,Rg=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:Jp,alphahash_pars_fragment:$p,alphamap_fragment:jp,alphamap_pars_fragment:Qp,alphatest_fragment:e0,alphatest_pars_fragment:t0,aomap_fragment:n0,aomap_pars_fragment:i0,batching_pars_vertex:s0,batching_vertex:r0,begin_vertex:o0,beginnormal_vertex:a0,bsdfs:c0,iridescence_fragment:l0,bumpmap_pars_fragment:u0,clipping_planes_fragment:h0,clipping_planes_pars_fragment:f0,clipping_planes_pars_vertex:d0,clipping_planes_vertex:p0,color_fragment:m0,color_pars_fragment:g0,color_pars_vertex:x0,color_vertex:_0,common:v0,cube_uv_reflection_fragment:y0,defaultnormal_vertex:M0,displacementmap_pars_vertex:b0,displacementmap_vertex:S0,emissivemap_fragment:w0,emissivemap_pars_fragment:T0,colorspace_fragment:E0,colorspace_pars_fragment:A0,envmap_fragment:R0,envmap_common_pars_fragment:C0,envmap_pars_fragment:I0,envmap_pars_vertex:P0,envmap_physical_pars_fragment:H0,envmap_vertex:D0,fog_vertex:L0,fog_pars_vertex:U0,fog_fragment:N0,fog_pars_fragment:F0,gradientmap_pars_fragment:O0,lightmap_pars_fragment:B0,lights_lambert_fragment:z0,lights_lambert_pars_fragment:k0,lights_pars_begin:V0,lights_toon_fragment:G0,lights_toon_pars_fragment:W0,lights_phong_fragment:X0,lights_phong_pars_fragment:q0,lights_physical_fragment:Y0,lights_physical_pars_fragment:Z0,lights_fragment_begin:K0,lights_fragment_maps:J0,lights_fragment_end:$0,logdepthbuf_fragment:j0,logdepthbuf_pars_fragment:Q0,logdepthbuf_pars_vertex:em,logdepthbuf_vertex:tm,map_fragment:nm,map_pars_fragment:im,map_particle_fragment:sm,map_particle_pars_fragment:rm,metalnessmap_fragment:om,metalnessmap_pars_fragment:am,morphinstance_vertex:cm,morphcolor_vertex:lm,morphnormal_vertex:um,morphtarget_pars_vertex:hm,morphtarget_vertex:fm,normal_fragment_begin:dm,normal_fragment_maps:pm,normal_pars_fragment:mm,normal_pars_vertex:gm,normal_vertex:xm,normalmap_pars_fragment:_m,clearcoat_normal_fragment_begin:vm,clearcoat_normal_fragment_maps:ym,clearcoat_pars_fragment:Mm,iridescence_pars_fragment:bm,opaque_fragment:Sm,packing:wm,premultiplied_alpha_fragment:Tm,project_vertex:Em,dithering_fragment:Am,dithering_pars_fragment:Rm,roughnessmap_fragment:Cm,roughnessmap_pars_fragment:Im,shadowmap_pars_fragment:Pm,shadowmap_pars_vertex:Dm,shadowmap_vertex:Lm,shadowmask_pars_fragment:Um,skinbase_vertex:Nm,skinning_pars_vertex:Fm,skinning_vertex:Om,skinnormal_vertex:Bm,specularmap_fragment:zm,specularmap_pars_fragment:km,tonemapping_fragment:Vm,tonemapping_pars_fragment:Hm,transmission_fragment:Gm,transmission_pars_fragment:Wm,uv_pars_fragment:Xm,uv_pars_vertex:qm,uv_vertex:Ym,worldpos_vertex:Zm,background_vert:Km,background_frag:Jm,backgroundCube_vert:$m,backgroundCube_frag:jm,cube_vert:Qm,cube_frag:eg,depth_vert:tg,depth_frag:ng,distanceRGBA_vert:ig,distanceRGBA_frag:sg,equirect_vert:rg,equirect_frag:og,linedashed_vert:ag,linedashed_frag:cg,meshbasic_vert:lg,meshbasic_frag:ug,meshlambert_vert:hg,meshlambert_frag:fg,meshmatcap_vert:dg,meshmatcap_frag:pg,meshnormal_vert:mg,meshnormal_frag:gg,meshphong_vert:xg,meshphong_frag:_g,meshphysical_vert:vg,meshphysical_frag:yg,meshtoon_vert:Mg,meshtoon_frag:bg,points_vert:Sg,points_frag:wg,shadow_vert:Tg,shadow_frag:Eg,sprite_vert:Ag,sprite_frag:Rg},Ve={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new Re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new Re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},ni={basic:{uniforms:nn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:nn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new Xe(0)}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:nn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:nn([Ve.common,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.roughnessmap,Ve.metalnessmap,Ve.fog,Ve.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:nn([Ve.common,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.gradientmap,Ve.fog,Ve.lights,{emissive:{value:new Xe(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:nn([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:nn([Ve.points,Ve.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:nn([Ve.common,Ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:nn([Ve.common,Ve.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:nn([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:nn([Ve.sprite,Ve.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distanceRGBA:{uniforms:nn([Ve.common,Ve.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distanceRGBA_vert,fragmentShader:ct.distanceRGBA_frag},shadow:{uniforms:nn([Ve.lights,Ve.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};ni.physical={uniforms:nn([ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new Re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new Re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new Re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};var cc={r:0,b:0,g:0},as=new Dn,Cg=new tt;function Ig(s,e,t,n,i,r,o){let a=new Xe(0),c=r===!0?0:1,l,u,f=null,d=0,m=null;function g(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?t:e).get(_)),_}function x(M){let _=!1,y=g(M);y===null?p(a,c):y&&y.isColor&&(p(y,1),_=!0);let S=s.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function h(M,_){let y=g(_);y&&(y.isCubeTexture||y.mapping===so)?(u===void 0&&(u=new pt(new pn(1,1,1),new Lt({name:"BackgroundCubeMaterial",uniforms:os(ni.backgroundCube.uniforms),vertexShader:ni.backgroundCube.vertexShader,fragmentShader:ni.backgroundCube.fragmentShader,side:Jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(S,A,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),as.copy(_.backgroundRotation),as.x*=-1,as.y*=-1,as.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(as.y*=-1,as.z*=-1),u.material.uniforms.envMap.value=y,u.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Cg.makeRotationFromEuler(as)),u.material.toneMapped=dt.getTransfer(y.colorSpace)!==yt,(f!==y||d!==y.version||m!==s.toneMapping)&&(u.material.needsUpdate=!0,f=y,d=y.version,m=s.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new pt(new Gt(2,2),new Lt({name:"BackgroundMaterial",uniforms:os(ni.background.uniforms),vertexShader:ni.background.vertexShader,fragmentShader:ni.background.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=dt.getTransfer(y.colorSpace)!==yt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||d!==y.version||m!==s.toneMapping)&&(l.material.needsUpdate=!0,f=y,d=y.version,m=s.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,_){M.getRGB(cc,Il(s)),n.buffers.color.setClear(cc.r,cc.g,cc.b,_,o)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,_=1){a.set(M),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(a,c)},render:x,addToRenderList:h,dispose:v}}function Pg(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,o=!1;function a(w,T,L,R,P){let O=!1,W=f(R,L,T);r!==W&&(r=W,l(r.object)),O=m(w,R,L,P),O&&g(w,R,L,P),P!==null&&e.update(P,s.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,_(w,T,L,R),P!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function c(){return s.createVertexArray()}function l(w){return s.bindVertexArray(w)}function u(w){return s.deleteVertexArray(w)}function f(w,T,L){let R=L.wireframe===!0,P=n[w.id];P===void 0&&(P={},n[w.id]=P);let O=P[T.id];O===void 0&&(O={},P[T.id]=O);let W=O[R];return W===void 0&&(W=d(c()),O[R]=W),W}function d(w){let T=[],L=[],R=[];for(let P=0;P<t;P++)T[P]=0,L[P]=0,R[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:L,attributeDivisors:R,object:w,attributes:{},index:null}}function m(w,T,L,R){let P=r.attributes,O=T.attributes,W=0,q=L.getAttributes();for(let X in q)if(q[X].location>=0){let ve=P[X],pe=O[X];if(pe===void 0&&(X==="instanceMatrix"&&w.instanceMatrix&&(pe=w.instanceMatrix),X==="instanceColor"&&w.instanceColor&&(pe=w.instanceColor)),ve===void 0||ve.attribute!==pe||pe&&ve.data!==pe.data)return!0;W++}return r.attributesNum!==W||r.index!==R}function g(w,T,L,R){let P={},O=T.attributes,W=0,q=L.getAttributes();for(let X in q)if(q[X].location>=0){let ve=O[X];ve===void 0&&(X==="instanceMatrix"&&w.instanceMatrix&&(ve=w.instanceMatrix),X==="instanceColor"&&w.instanceColor&&(ve=w.instanceColor));let pe={};pe.attribute=ve,ve&&ve.data&&(pe.data=ve.data),P[X]=pe,W++}r.attributes=P,r.attributesNum=W,r.index=R}function x(){let w=r.newAttributes;for(let T=0,L=w.length;T<L;T++)w[T]=0}function h(w){p(w,0)}function p(w,T){let L=r.newAttributes,R=r.enabledAttributes,P=r.attributeDivisors;L[w]=1,R[w]===0&&(s.enableVertexAttribArray(w),R[w]=1),P[w]!==T&&(s.vertexAttribDivisor(w,T),P[w]=T)}function v(){let w=r.newAttributes,T=r.enabledAttributes;for(let L=0,R=T.length;L<R;L++)T[L]!==w[L]&&(s.disableVertexAttribArray(L),T[L]=0)}function M(w,T,L,R,P,O,W){W===!0?s.vertexAttribIPointer(w,T,L,P,O):s.vertexAttribPointer(w,T,L,R,P,O)}function _(w,T,L,R){x();let P=R.attributes,O=L.getAttributes(),W=T.defaultAttributeValues;for(let q in O){let X=O[q];if(X.location>=0){let ne=P[q];if(ne===void 0&&(q==="instanceMatrix"&&w.instanceMatrix&&(ne=w.instanceMatrix),q==="instanceColor"&&w.instanceColor&&(ne=w.instanceColor)),ne!==void 0){let ve=ne.normalized,pe=ne.itemSize,Be=e.get(ne);if(Be===void 0)continue;let Ne=Be.buffer,Je=Be.type,ze=Be.bytesPerElement,G=Je===s.INT||Je===s.UNSIGNED_INT||ne.gpuType===Ea;if(ne.isInterleavedBufferAttribute){let ee=ne.data,Se=ee.stride,ye=ne.offset;if(ee.isInstancedInterleavedBuffer){for(let Ie=0;Ie<X.locationSize;Ie++)p(X.location+Ie,ee.meshPerAttribute);w.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let Ie=0;Ie<X.locationSize;Ie++)h(X.location+Ie);s.bindBuffer(s.ARRAY_BUFFER,Ne);for(let Ie=0;Ie<X.locationSize;Ie++)M(X.location+Ie,pe/X.locationSize,Je,ve,Se*ze,(ye+pe/X.locationSize*Ie)*ze,G)}else{if(ne.isInstancedBufferAttribute){for(let ee=0;ee<X.locationSize;ee++)p(X.location+ee,ne.meshPerAttribute);w.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let ee=0;ee<X.locationSize;ee++)h(X.location+ee);s.bindBuffer(s.ARRAY_BUFFER,Ne);for(let ee=0;ee<X.locationSize;ee++)M(X.location+ee,pe/X.locationSize,Je,ve,pe*ze,pe/X.locationSize*ee*ze,G)}}else if(W!==void 0){let ve=W[q];if(ve!==void 0)switch(ve.length){case 2:s.vertexAttrib2fv(X.location,ve);break;case 3:s.vertexAttrib3fv(X.location,ve);break;case 4:s.vertexAttrib4fv(X.location,ve);break;default:s.vertexAttrib1fv(X.location,ve)}}}}v()}function y(){U();for(let w in n){let T=n[w];for(let L in T){let R=T[L];for(let P in R)u(R[P].object),delete R[P];delete T[L]}delete n[w]}}function S(w){if(n[w.id]===void 0)return;let T=n[w.id];for(let L in T){let R=T[L];for(let P in R)u(R[P].object),delete R[P];delete T[L]}delete n[w.id]}function A(w){for(let T in n){let L=n[T];if(L[w.id]===void 0)continue;let R=L[w.id];for(let P in R)u(R[P].object),delete R[P];delete L[w.id]}}function U(){b(),o=!0,r!==i&&(r=i,l(r.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:U,resetDefaultState:b,dispose:y,releaseStatesOfGeometry:S,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:h,disableUnusedAttributes:v}}function Dg(s,e,t){let n;function i(l){n=l}function r(l,u){s.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,f){f!==0&&(s.drawArraysInstanced(n,l,u,f),t.update(u,n,f))}function a(l,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,f);let m=0;for(let g=0;g<f;g++)m+=u[g];t.update(m,n,1)}function c(l,u,f,d){if(f===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<l.length;g++)o(l[g],u[g],d[g]);else{m.multiDrawArraysInstancedWEBGL(n,l,0,u,0,d,0,f);let g=0;for(let x=0;x<f;x++)g+=u[x]*d[x];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Lg(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(A){return!(A!==Qt&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let U=A===wn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Xn&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Un&&!U)}function c(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let f=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),h=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),y=g>0,S=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:h,maxAttributes:p,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:y,maxSamples:S}}function Ug(s){let e=this,t=null,n=0,i=!1,r=!1,o=new fn,a=new rt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let m=f.length!==0||d||n!==0||i;return i=d,n=f.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){t=u(f,d,0)},this.setState=function(f,d,m){let g=f.clippingPlanes,x=f.clipIntersection,h=f.clipShadows,p=s.get(f);if(!i||g===null||g.length===0||r&&!h)r?u(null):l();else{let v=r?0:n,M=v*4,_=p.clippingState||null;c.value=_,_=u(g,d,M,m);for(let y=0;y!==M;++y)_[y]=t[y];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,d,m,g){let x=f!==null?f.length:0,h=null;if(x!==0){if(h=c.value,g!==!0||h===null){let p=m+x*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(h===null||h.length<p)&&(h=new Float32Array(p));for(let M=0,_=m;M!==x;++M,_+=4)o.copy(f[M]).applyMatrix4(v,a),o.normal.toArray(h,_),h[_+3]=o.constant}c.value=h,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,h}}function Ng(s){let e=new WeakMap;function t(o,a){return a===Sa?o.mapping=is:a===wa&&(o.mapping=ss),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Sa||a===wa)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Fs(c.height);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var ir=4,gf=[.125,.215,.35,.446,.526,.582],us=20,Nl=new _i,xf=new Xe,Fl=null,Ol=0,Bl=0,zl=!1,ls=(1+Math.sqrt(5))/2,nr=1/ls,_f=[new z(-ls,nr,0),new z(ls,nr,0),new z(-nr,0,ls),new z(nr,0,ls),new z(0,ls,-nr),new z(0,ls,nr),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],Fg=new z,hc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=Fg}=r;Fl=this._renderer.getRenderTarget(),Ol=this._renderer.getActiveCubeFace(),Bl=this._renderer.getActiveMipmapLevel(),zl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Fl,Ol,Bl),this._renderer.xr.enabled=zl,e.scissorTest=!1,lc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===is||e.mapping===ss?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Fl=this._renderer.getRenderTarget(),Ol=this._renderer.getActiveCubeFace(),Bl=this._renderer.getActiveMipmapLevel(),zl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Bt,minFilter:Bt,generateMipmaps:!1,type:wn,format:Qt,colorSpace:Xt,depthBuffer:!1},i=vf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=vf(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Og(r)),this._blurMaterial=Bg(r,e,t)}return i}_compileMaterial(e){let t=new pt(this._lodPlanes[0],e);this._renderer.compile(t,Nl)}_sceneToCubeUV(e,t,n,i,r){let c=new Ft(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,m=f.toneMapping;f.getClearColor(xf),f.toneMapping=Mi,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(i),f.clearDepth(),f.setRenderTarget(null));let x=new kt({name:"PMREM.Background",side:Jt,depthWrite:!1,depthTest:!1}),h=new pt(new pn,x),p=!1,v=e.background;v?v.isColor&&(x.color.copy(v),e.background=null,p=!0):(x.color.copy(xf),p=!0);for(let M=0;M<6;M++){let _=M%3;_===0?(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[M],r.y,r.z)):_===1?(c.up.set(0,0,l[M]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[M],r.z)):(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[M]));let y=this._cubeSize;lc(i,_*y,M>2?y:0,y,y),f.setRenderTarget(i),p&&f.render(h,c),f.render(e,c)}h.geometry.dispose(),h.material.dispose(),f.toneMapping=m,f.autoClear=d,e.background=v}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===is||e.mapping===ss;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=yf());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new pt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;lc(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Nl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=_f[(i-r-1)%_f.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new pt(this._lodPlanes[i],l),d=l.uniforms,m=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*us-1),x=r/g,h=isFinite(r)?1+Math.floor(u*x):us;h>us&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${h} samples when the maximum is set to ${us}`);let p=[],v=0;for(let A=0;A<us;++A){let U=A/x,b=Math.exp(-U*U/2);p.push(b),A===0?v+=b:A<h&&(v+=2*b)}for(let A=0;A<p.length;A++)p[A]=p[A]/v;d.envMap.value=e.texture,d.samples.value=h,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:M}=this;d.dTheta.value=g,d.mipInt.value=M-n;let _=this._sizeLods[i],y=3*_*(i>M-ir?i-M+ir:0),S=4*(this._cubeSize-_);lc(t,y,S,3*_,2*_),c.setRenderTarget(t),c.render(f,Nl)}};function Og(s){let e=[],t=[],n=[],i=s,r=s-ir+1+gf.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let c=1/a;o>s-ir?c=gf[o-s+ir-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,f=1+l,d=[u,u,f,u,f,f,u,u,f,f,u,f],m=6,g=6,x=3,h=2,p=1,v=new Float32Array(x*g*m),M=new Float32Array(h*g*m),_=new Float32Array(p*g*m);for(let S=0;S<m;S++){let A=S%3*2/3-1,U=S>2?0:-1,b=[A,U,0,A+2/3,U,0,A+2/3,U+1,0,A,U,0,A+2/3,U+1,0,A,U+1,0];v.set(b,x*g*S),M.set(d,h*g*S);let w=[S,S,S,S,S,S];_.set(w,p*g*S)}let y=new Ot;y.setAttribute("position",new Ht(v,x)),y.setAttribute("uv",new Ht(M,h)),y.setAttribute("faceIndex",new Ht(_,p)),e.push(y),i>ir&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function vf(s,e,t){let n=new jt(s,e,t);return n.texture.mapping=so,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function lc(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function Bg(s,e,t){let n=new Float32Array(us),i=new z(0,1,0);return new Lt({name:"SphericalGaussianBlur",defines:{n:us,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Kl(),fragmentShader:`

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
		`,blending:yi,depthTest:!1,depthWrite:!1})}function yf(){return new Lt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Kl(),fragmentShader:`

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
		`,blending:yi,depthTest:!1,depthWrite:!1})}function Mf(){return new Lt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Kl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:yi,depthTest:!1,depthWrite:!1})}function Kl(){return`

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
	`}function zg(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Sa||c===wa,u=c===is||c===ss;if(l||u){let f=e.get(a),d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new hc(s)),f=l?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{let m=a.image;return l&&m&&m.height>0||u&&m&&i(m)?(t===null&&(t=new hc(s)),f=l?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function i(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function kg(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Ds("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Vg(s,e,t,n){let i={},r=new WeakMap;function o(f){let d=f.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete i[d.id];let m=r.get(d);m&&(e.remove(m),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(f,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,t.memory.geometries++),d}function c(f){let d=f.attributes;for(let m in d)e.update(d[m],s.ARRAY_BUFFER)}function l(f){let d=[],m=f.index,g=f.attributes.position,x=0;if(m!==null){let v=m.array;x=m.version;for(let M=0,_=v.length;M<_;M+=3){let y=v[M+0],S=v[M+1],A=v[M+2];d.push(y,S,S,A,A,y)}}else if(g!==void 0){let v=g.array;x=g.version;for(let M=0,_=v.length/3-1;M<_;M+=3){let y=M+0,S=M+1,A=M+2;d.push(y,S,S,A,A,y)}}else return;let h=new(Cl(d)?Cr:Rr)(d,1);h.version=x;let p=r.get(f);p&&e.remove(p),r.set(f,h)}function u(f){let d=r.get(f);if(d){let m=f.index;m!==null&&d.version<m.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:u}}function Hg(s,e,t){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,m){s.drawElements(n,m,r,d*o),t.update(m,n,1)}function l(d,m,g){g!==0&&(s.drawElementsInstanced(n,m,r,d*o,g),t.update(m,n,g))}function u(d,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,d,0,g);let h=0;for(let p=0;p<g;p++)h+=m[p];t.update(h,n,1)}function f(d,m,g,x){if(g===0)return;let h=e.get("WEBGL_multi_draw");if(h===null)for(let p=0;p<d.length;p++)l(d[p]/o,m[p],x[p]);else{h.multiDrawElementsInstancedWEBGL(n,m,0,r,d,0,x,0,g);let p=0;for(let v=0;v<g;v++)p+=m[v]*x[v];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function Gg(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Wg(s,e,t){let n=new WeakMap,i=new lt;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==f){let b=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let m=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,h=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],M=0;m===!0&&(M=1),g===!0&&(M=2),x===!0&&(M=3);let _=a.attributes.position.count*M,y=1;_>e.maxTextureSize&&(y=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let S=new Float32Array(_*y*4*f),A=new Ar(S,_,y,f);A.type=Un,A.needsUpdate=!0;let U=M*4;for(let w=0;w<f;w++){let T=h[w],L=p[w],R=v[w],P=_*y*4*w;for(let O=0;O<T.count;O++){let W=O*U;m===!0&&(i.fromBufferAttribute(T,O),S[P+W+0]=i.x,S[P+W+1]=i.y,S[P+W+2]=i.z,S[P+W+3]=0),g===!0&&(i.fromBufferAttribute(L,O),S[P+W+4]=i.x,S[P+W+5]=i.y,S[P+W+6]=i.z,S[P+W+7]=0),x===!0&&(i.fromBufferAttribute(R,O),S[P+W+8]=i.x,S[P+W+9]=i.y,S[P+W+10]=i.z,S[P+W+11]=R.itemSize===4?i.w:1)}}d={count:f,texture:A,size:new Re(_,y)},n.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let m=0;for(let x=0;x<l.length;x++)m+=l[x];let g=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(s,"morphTargetBaseInfluence",g),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Xg(s,e,t,n){let i=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,f=e.get(c,u);if(i.get(f)!==l&&(e.update(f),i.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return f}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var kf=new qt,bf=new $i(1,1),Vf=new Ar,Hf=new Di,Gf=new Pr,Sf=[],wf=[],Tf=new Float32Array(16),Ef=new Float32Array(9),Af=new Float32Array(4);function rr(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Sf[i];if(r===void 0&&(r=new Float32Array(i),Sf[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Yt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Zt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function dc(s,e){let t=wf[e];t===void 0&&(t=new Int32Array(e),wf[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function qg(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Yg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;s.uniform2fv(this.addr,e),Zt(t,e)}}function Zg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Yt(t,e))return;s.uniform3fv(this.addr,e),Zt(t,e)}}function Kg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;s.uniform4fv(this.addr,e),Zt(t,e)}}function Jg(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,n))return;Af.set(n),s.uniformMatrix2fv(this.addr,!1,Af),Zt(t,n)}}function $g(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,n))return;Ef.set(n),s.uniformMatrix3fv(this.addr,!1,Ef),Zt(t,n)}}function jg(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,n))return;Tf.set(n),s.uniformMatrix4fv(this.addr,!1,Tf),Zt(t,n)}}function Qg(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function e1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;s.uniform2iv(this.addr,e),Zt(t,e)}}function t1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;s.uniform3iv(this.addr,e),Zt(t,e)}}function n1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;s.uniform4iv(this.addr,e),Zt(t,e)}}function i1(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function s1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;s.uniform2uiv(this.addr,e),Zt(t,e)}}function r1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;s.uniform3uiv(this.addr,e),Zt(t,e)}}function o1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;s.uniform4uiv(this.addr,e),Zt(t,e)}}function a1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(bf.compareFunction=Tl,r=bf):r=kf,t.setTexture2D(e||r,i)}function c1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Hf,i)}function l1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Gf,i)}function u1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Vf,i)}function h1(s){switch(s){case 5126:return qg;case 35664:return Yg;case 35665:return Zg;case 35666:return Kg;case 35674:return Jg;case 35675:return $g;case 35676:return jg;case 5124:case 35670:return Qg;case 35667:case 35671:return e1;case 35668:case 35672:return t1;case 35669:case 35673:return n1;case 5125:return i1;case 36294:return s1;case 36295:return r1;case 36296:return o1;case 35678:case 36198:case 36298:case 36306:case 35682:return a1;case 35679:case 36299:case 36307:return c1;case 35680:case 36300:case 36308:case 36293:return l1;case 36289:case 36303:case 36311:case 36292:return u1}}function f1(s,e){s.uniform1fv(this.addr,e)}function d1(s,e){let t=rr(e,this.size,2);s.uniform2fv(this.addr,t)}function p1(s,e){let t=rr(e,this.size,3);s.uniform3fv(this.addr,t)}function m1(s,e){let t=rr(e,this.size,4);s.uniform4fv(this.addr,t)}function g1(s,e){let t=rr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function x1(s,e){let t=rr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function _1(s,e){let t=rr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function v1(s,e){s.uniform1iv(this.addr,e)}function y1(s,e){s.uniform2iv(this.addr,e)}function M1(s,e){s.uniform3iv(this.addr,e)}function b1(s,e){s.uniform4iv(this.addr,e)}function S1(s,e){s.uniform1uiv(this.addr,e)}function w1(s,e){s.uniform2uiv(this.addr,e)}function T1(s,e){s.uniform3uiv(this.addr,e)}function E1(s,e){s.uniform4uiv(this.addr,e)}function A1(s,e,t){let n=this.cache,i=e.length,r=dc(t,i);Yt(n,r)||(s.uniform1iv(this.addr,r),Zt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||kf,r[o])}function R1(s,e,t){let n=this.cache,i=e.length,r=dc(t,i);Yt(n,r)||(s.uniform1iv(this.addr,r),Zt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Hf,r[o])}function C1(s,e,t){let n=this.cache,i=e.length,r=dc(t,i);Yt(n,r)||(s.uniform1iv(this.addr,r),Zt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Gf,r[o])}function I1(s,e,t){let n=this.cache,i=e.length,r=dc(t,i);Yt(n,r)||(s.uniform1iv(this.addr,r),Zt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Vf,r[o])}function P1(s){switch(s){case 5126:return f1;case 35664:return d1;case 35665:return p1;case 35666:return m1;case 35674:return g1;case 35675:return x1;case 35676:return _1;case 5124:case 35670:return v1;case 35667:case 35671:return y1;case 35668:case 35672:return M1;case 35669:case 35673:return b1;case 5125:return S1;case 36294:return w1;case 36295:return T1;case 36296:return E1;case 35678:case 36198:case 36298:case 36306:case 35682:return A1;case 35679:case 36299:case 36307:return R1;case 35680:case 36300:case 36308:case 36293:return C1;case 36289:case 36303:case 36311:case 36292:return I1}}var Vl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=h1(t.type)}},Hl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=P1(t.type)}},Gl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},kl=/(\w+)(\])?(\[|\.)?/g;function Rf(s,e){s.seq.push(e),s.map[e.id]=e}function D1(s,e,t){let n=s.name,i=n.length;for(kl.lastIndex=0;;){let r=kl.exec(n),o=kl.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Rf(t,l===void 0?new Vl(a,s,e):new Hl(a,s,e));break}else{let f=t.map[a];f===void 0&&(f=new Gl(a),Rf(t,f)),t=f}}}var sr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);D1(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function Cf(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var L1=37297,U1=0;function N1(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var If=new rt;function F1(s){dt._getMatrix(If,dt.workingColorSpace,s);let e=`mat3( ${If.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(s)){case Tr:return[e,"LinearTransferOETF"];case yt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Pf(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+N1(s.getShaderSource(e),a)}else return r}function O1(s,e){let t=F1(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function B1(s,e){let t;switch(e){case Vh:t="Linear";break;case Hh:t="Reinhard";break;case Gh:t="Cineon";break;case Wh:t="ACESFilmic";break;case qh:t="AgX";break;case Yh:t="Neutral";break;case Xh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var uc=new z;function z1(){dt.getLuminanceCoefficients(uc);let s=uc.x.toFixed(4),e=uc.y.toFixed(4),t=uc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function k1(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(uo).join(`
`)}function V1(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function H1(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function uo(s){return s!==""}function Df(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Lf(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var G1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wl(s){return s.replace(G1,X1)}var W1=new Map;function X1(s,e){let t=ct[e];if(t===void 0){let n=W1.get(e);if(n!==void 0)t=ct[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Wl(t)}var q1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Uf(s){return s.replace(q1,Y1)}function Y1(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Nf(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function Z1(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===io?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===pa?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===ei&&(e="SHADOWMAP_TYPE_VSM"),e}function K1(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case is:case ss:e="ENVMAP_TYPE_CUBE";break;case so:e="ENVMAP_TYPE_CUBE_UV";break}return e}function J1(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===ss&&(e="ENVMAP_MODE_REFRACTION"),e}function $1(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case ba:e="ENVMAP_BLENDING_MULTIPLY";break;case zh:e="ENVMAP_BLENDING_MIX";break;case kh:e="ENVMAP_BLENDING_ADD";break}return e}function j1(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Q1(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Z1(t),l=K1(t),u=J1(t),f=$1(t),d=j1(t),m=k1(t),g=V1(r),x=i.createProgram(),h,p,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(uo).join(`
`),h.length>0&&(h+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(uo).join(`
`),p.length>0&&(p+=`
`)):(h=[Nf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(uo).join(`
`),p=[Nf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Mi?"#define TONE_MAPPING":"",t.toneMapping!==Mi?ct.tonemapping_pars_fragment:"",t.toneMapping!==Mi?B1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,O1("linearToOutputTexel",t.outputColorSpace),z1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(uo).join(`
`)),o=Wl(o),o=Df(o,t),o=Lf(o,t),a=Wl(a),a=Df(a,t),a=Lf(a,t),o=Uf(o),a=Uf(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,h=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+h,p=["#define varying in",t.glslVersion===El?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===El?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=v+h+o,_=v+p+a,y=Cf(i,i.VERTEX_SHADER,M),S=Cf(i,i.FRAGMENT_SHADER,_);i.attachShader(x,y),i.attachShader(x,S),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function A(T){if(s.debug.checkShaderErrors){let L=i.getProgramInfoLog(x)||"",R=i.getShaderInfoLog(y)||"",P=i.getShaderInfoLog(S)||"",O=L.trim(),W=R.trim(),q=P.trim(),X=!0,ne=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(X=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,y,S);else{let ve=Pf(i,y,"vertex"),pe=Pf(i,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+O+`
`+ve+`
`+pe)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(W===""||q==="")&&(ne=!1);ne&&(T.diagnostics={runnable:X,programLog:O,vertexShader:{log:W,prefix:h},fragmentShader:{log:q,prefix:p}})}i.deleteShader(y),i.deleteShader(S),U=new sr(i,x),b=H1(i,x)}let U;this.getUniforms=function(){return U===void 0&&A(this),U};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=i.getProgramParameter(x,L1)),w},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=U1++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=y,this.fragmentShader=S,this}var ex=0,Xl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ql(e),t.set(e,n)),n}},ql=class{constructor(e){this.id=ex++,this.code=e,this.usedTimes=0}};function tx(s,e,t,n,i,r,o){let a=new Us,c=new Xl,l=new Set,u=[],f=i.logarithmicDepthBuffer,d=i.vertexTextures,m=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return l.add(b),b===0?"uv":`uv${b}`}function h(b,w,T,L,R){let P=L.fog,O=R.geometry,W=b.isMeshStandardMaterial?L.environment:null,q=(b.isMeshStandardMaterial?t:e).get(b.envMap||W),X=q&&q.mapping===so?q.image.height:null,ne=g[b.type];b.precision!==null&&(m=i.getMaxPrecision(b.precision),m!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",m,"instead."));let ve=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,pe=ve!==void 0?ve.length:0,Be=0;O.morphAttributes.position!==void 0&&(Be=1),O.morphAttributes.normal!==void 0&&(Be=2),O.morphAttributes.color!==void 0&&(Be=3);let Ne,Je,ze,G;if(ne){let B=ni[ne];Ne=B.vertexShader,Je=B.fragmentShader}else Ne=b.vertexShader,Je=b.fragmentShader,c.update(b),ze=c.getVertexShaderID(b),G=c.getFragmentShaderID(b);let ee=s.getRenderTarget(),Se=s.state.buffers.depth.getReversed(),ye=R.isInstancedMesh===!0,Ie=R.isBatchedMesh===!0,Pe=!!b.map,je=!!b.matcap,V=!!q,de=!!b.aoMap,me=!!b.lightMap,se=!!b.bumpMap,ue=!!b.normalMap,Ae=!!b.displacementMap,we=!!b.emissiveMap,be=!!b.metalnessMap,Ze=!!b.roughnessMap,$e=b.anisotropy>0,F=b.clearcoat>0,E=b.dispersion>0,$=b.iridescence>0,C=b.sheen>0,H=b.transmission>0,N=$e&&!!b.anisotropyMap,Y=F&&!!b.clearcoatMap,Z=F&&!!b.clearcoatNormalMap,ce=F&&!!b.clearcoatRoughnessMap,fe=$&&!!b.iridescenceMap,oe=$&&!!b.iridescenceThicknessMap,_e=C&&!!b.sheenColorMap,Le=C&&!!b.sheenRoughnessMap,ke=!!b.specularMap,J=!!b.specularColorMap,ge=!!b.specularIntensityMap,k=H&&!!b.transmissionMap,le=H&&!!b.thicknessMap,re=!!b.gradientMap,Te=!!b.alphaMap,Me=b.alphaTest>0,ie=!!b.alphaHash,Ee=!!b.extensions,We=Mi;b.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(We=s.toneMapping);let mt={shaderID:ne,shaderType:b.type,shaderName:b.name,vertexShader:Ne,fragmentShader:Je,defines:b.defines,customVertexShaderID:ze,customFragmentShaderID:G,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:m,batching:Ie,batchingColor:Ie&&R._colorsTexture!==null,instancing:ye,instancingColor:ye&&R.instanceColor!==null,instancingMorph:ye&&R.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ee===null?s.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:Xt,alphaToCoverage:!!b.alphaToCoverage,map:Pe,matcap:je,envMap:V,envMapMode:V&&q.mapping,envMapCubeUVHeight:X,aoMap:de,lightMap:me,bumpMap:se,normalMap:ue,displacementMap:d&&Ae,emissiveMap:we,normalMapObjectSpace:ue&&b.normalMapType===jh,normalMapTangentSpace:ue&&b.normalMapType===oc,metalnessMap:be,roughnessMap:Ze,anisotropy:$e,anisotropyMap:N,clearcoat:F,clearcoatMap:Y,clearcoatNormalMap:Z,clearcoatRoughnessMap:ce,dispersion:E,iridescence:$,iridescenceMap:fe,iridescenceThicknessMap:oe,sheen:C,sheenColorMap:_e,sheenRoughnessMap:Le,specularMap:ke,specularColorMap:J,specularIntensityMap:ge,transmission:H,transmissionMap:k,thicknessMap:le,gradientMap:re,opaque:b.transparent===!1&&b.blending===Gi&&b.alphaToCoverage===!1,alphaMap:Te,alphaTest:Me,alphaHash:ie,combine:b.combine,mapUv:Pe&&x(b.map.channel),aoMapUv:de&&x(b.aoMap.channel),lightMapUv:me&&x(b.lightMap.channel),bumpMapUv:se&&x(b.bumpMap.channel),normalMapUv:ue&&x(b.normalMap.channel),displacementMapUv:Ae&&x(b.displacementMap.channel),emissiveMapUv:we&&x(b.emissiveMap.channel),metalnessMapUv:be&&x(b.metalnessMap.channel),roughnessMapUv:Ze&&x(b.roughnessMap.channel),anisotropyMapUv:N&&x(b.anisotropyMap.channel),clearcoatMapUv:Y&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:Z&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ce&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:fe&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Le&&x(b.sheenRoughnessMap.channel),specularMapUv:ke&&x(b.specularMap.channel),specularColorMapUv:J&&x(b.specularColorMap.channel),specularIntensityMapUv:ge&&x(b.specularIntensityMap.channel),transmissionMapUv:k&&x(b.transmissionMap.channel),thicknessMapUv:le&&x(b.thicknessMap.channel),alphaMapUv:Te&&x(b.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(ue||$e),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!O.attributes.uv&&(Pe||Te),fog:!!P,useFog:b.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Se,skinning:R.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:Be,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&T.length>0,shadowMapType:s.shadowMap.type,toneMapping:We,decodeVideoTexture:Pe&&b.map.isVideoTexture===!0&&dt.getTransfer(b.map.colorSpace)===yt,decodeVideoTextureEmissive:we&&b.emissiveMap.isVideoTexture===!0&&dt.getTransfer(b.emissiveMap.colorSpace)===yt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Et,flipSided:b.side===Jt,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ee&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ee&&b.extensions.multiDraw===!0||Ie)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return mt.vertexUv1s=l.has(1),mt.vertexUv2s=l.has(2),mt.vertexUv3s=l.has(3),l.clear(),mt}function p(b){let w=[];if(b.shaderID?w.push(b.shaderID):(w.push(b.customVertexShaderID),w.push(b.customFragmentShaderID)),b.defines!==void 0)for(let T in b.defines)w.push(T),w.push(b.defines[T]);return b.isRawShaderMaterial===!1&&(v(w,b),M(w,b),w.push(s.outputColorSpace)),w.push(b.customProgramCacheKey),w.join()}function v(b,w){b.push(w.precision),b.push(w.outputColorSpace),b.push(w.envMapMode),b.push(w.envMapCubeUVHeight),b.push(w.mapUv),b.push(w.alphaMapUv),b.push(w.lightMapUv),b.push(w.aoMapUv),b.push(w.bumpMapUv),b.push(w.normalMapUv),b.push(w.displacementMapUv),b.push(w.emissiveMapUv),b.push(w.metalnessMapUv),b.push(w.roughnessMapUv),b.push(w.anisotropyMapUv),b.push(w.clearcoatMapUv),b.push(w.clearcoatNormalMapUv),b.push(w.clearcoatRoughnessMapUv),b.push(w.iridescenceMapUv),b.push(w.iridescenceThicknessMapUv),b.push(w.sheenColorMapUv),b.push(w.sheenRoughnessMapUv),b.push(w.specularMapUv),b.push(w.specularColorMapUv),b.push(w.specularIntensityMapUv),b.push(w.transmissionMapUv),b.push(w.thicknessMapUv),b.push(w.combine),b.push(w.fogExp2),b.push(w.sizeAttenuation),b.push(w.morphTargetsCount),b.push(w.morphAttributeCount),b.push(w.numDirLights),b.push(w.numPointLights),b.push(w.numSpotLights),b.push(w.numSpotLightMaps),b.push(w.numHemiLights),b.push(w.numRectAreaLights),b.push(w.numDirLightShadows),b.push(w.numPointLightShadows),b.push(w.numSpotLightShadows),b.push(w.numSpotLightShadowsWithMaps),b.push(w.numLightProbes),b.push(w.shadowMapType),b.push(w.toneMapping),b.push(w.numClippingPlanes),b.push(w.numClipIntersection),b.push(w.depthPacking)}function M(b,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),b.push(a.mask)}function _(b){let w=g[b.type],T;if(w){let L=ni[w];T=ac.clone(L.uniforms)}else T=b.uniforms;return T}function y(b,w){let T;for(let L=0,R=u.length;L<R;L++){let P=u[L];if(P.cacheKey===w){T=P,++T.usedTimes;break}}return T===void 0&&(T=new Q1(s,w,b,r),u.push(T)),T}function S(b){if(--b.usedTimes===0){let w=u.indexOf(b);u[w]=u[u.length-1],u.pop(),b.destroy()}}function A(b){c.remove(b)}function U(){c.dispose()}return{getParameters:h,getProgramCacheKey:p,getUniforms:_,acquireProgram:y,releaseProgram:S,releaseShaderCache:A,programs:u,dispose:U}}function nx(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function ix(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Ff(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Of(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(f,d,m,g,x,h){let p=s[e];return p===void 0?(p={id:f.id,object:f,geometry:d,material:m,groupOrder:g,renderOrder:f.renderOrder,z:x,group:h},s[e]=p):(p.id=f.id,p.object=f,p.geometry=d,p.material=m,p.groupOrder=g,p.renderOrder=f.renderOrder,p.z=x,p.group=h),e++,p}function a(f,d,m,g,x,h){let p=o(f,d,m,g,x,h);m.transmission>0?n.push(p):m.transparent===!0?i.push(p):t.push(p)}function c(f,d,m,g,x,h){let p=o(f,d,m,g,x,h);m.transmission>0?n.unshift(p):m.transparent===!0?i.unshift(p):t.unshift(p)}function l(f,d){t.length>1&&t.sort(f||ix),n.length>1&&n.sort(d||Ff),i.length>1&&i.sort(d||Ff)}function u(){for(let f=e,d=s.length;f<d;f++){let m=s[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:u,sort:l}}function sx(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new Of,s.set(n,[o])):i>=r.length?(o=new Of,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function rx(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new Xe};break;case"SpotLight":t={position:new z,direction:new z,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new z,halfWidth:new z,halfHeight:new z};break}return s[e.id]=t,t}}}function ox(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var ax=0;function cx(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function lx(s){let e=new rx,t=ox(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new z);let i=new z,r=new tt,o=new tt;function a(l){let u=0,f=0,d=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let m=0,g=0,x=0,h=0,p=0,v=0,M=0,_=0,y=0,S=0,A=0;l.sort(cx);for(let b=0,w=l.length;b<w;b++){let T=l[b],L=T.color,R=T.intensity,P=T.distance,O=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)u+=L.r*R,f+=L.g*R,d+=L.b*R;else if(T.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(T.sh.coefficients[W],R);A++}else if(T.isDirectionalLight){let W=e.get(T);if(W.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let q=T.shadow,X=t.get(T);X.shadowIntensity=q.intensity,X.shadowBias=q.bias,X.shadowNormalBias=q.normalBias,X.shadowRadius=q.radius,X.shadowMapSize=q.mapSize,n.directionalShadow[m]=X,n.directionalShadowMap[m]=O,n.directionalShadowMatrix[m]=T.shadow.matrix,v++}n.directional[m]=W,m++}else if(T.isSpotLight){let W=e.get(T);W.position.setFromMatrixPosition(T.matrixWorld),W.color.copy(L).multiplyScalar(R),W.distance=P,W.coneCos=Math.cos(T.angle),W.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),W.decay=T.decay,n.spot[x]=W;let q=T.shadow;if(T.map&&(n.spotLightMap[y]=T.map,y++,q.updateMatrices(T),T.castShadow&&S++),n.spotLightMatrix[x]=q.matrix,T.castShadow){let X=t.get(T);X.shadowIntensity=q.intensity,X.shadowBias=q.bias,X.shadowNormalBias=q.normalBias,X.shadowRadius=q.radius,X.shadowMapSize=q.mapSize,n.spotShadow[x]=X,n.spotShadowMap[x]=O,_++}x++}else if(T.isRectAreaLight){let W=e.get(T);W.color.copy(L).multiplyScalar(R),W.halfWidth.set(T.width*.5,0,0),W.halfHeight.set(0,T.height*.5,0),n.rectArea[h]=W,h++}else if(T.isPointLight){let W=e.get(T);if(W.color.copy(T.color).multiplyScalar(T.intensity),W.distance=T.distance,W.decay=T.decay,T.castShadow){let q=T.shadow,X=t.get(T);X.shadowIntensity=q.intensity,X.shadowBias=q.bias,X.shadowNormalBias=q.normalBias,X.shadowRadius=q.radius,X.shadowMapSize=q.mapSize,X.shadowCameraNear=q.camera.near,X.shadowCameraFar=q.camera.far,n.pointShadow[g]=X,n.pointShadowMap[g]=O,n.pointShadowMatrix[g]=T.shadow.matrix,M++}n.point[g]=W,g++}else if(T.isHemisphereLight){let W=e.get(T);W.skyColor.copy(T.color).multiplyScalar(R),W.groundColor.copy(T.groundColor).multiplyScalar(R),n.hemi[p]=W,p++}}h>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ve.LTC_FLOAT_1,n.rectAreaLTC2=Ve.LTC_FLOAT_2):(n.rectAreaLTC1=Ve.LTC_HALF_1,n.rectAreaLTC2=Ve.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=d;let U=n.hash;(U.directionalLength!==m||U.pointLength!==g||U.spotLength!==x||U.rectAreaLength!==h||U.hemiLength!==p||U.numDirectionalShadows!==v||U.numPointShadows!==M||U.numSpotShadows!==_||U.numSpotMaps!==y||U.numLightProbes!==A)&&(n.directional.length=m,n.spot.length=x,n.rectArea.length=h,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=_+y-S,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=A,U.directionalLength=m,U.pointLength=g,U.spotLength=x,U.rectAreaLength=h,U.hemiLength=p,U.numDirectionalShadows=v,U.numPointShadows=M,U.numSpotShadows=_,U.numSpotMaps=y,U.numLightProbes=A,n.version=ax++)}function c(l,u){let f=0,d=0,m=0,g=0,x=0,h=u.matrixWorldInverse;for(let p=0,v=l.length;p<v;p++){let M=l[p];if(M.isDirectionalLight){let _=n.directional[f];_.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(h),f++}else if(M.isSpotLight){let _=n.spot[m];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(h),_.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(h),m++}else if(M.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(h),o.identity(),r.copy(M.matrixWorld),r.premultiply(h),o.extractRotation(r),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(h),d++}else if(M.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(h),x++}}}return{setup:a,setupView:c,state:n}}function Bf(s){let e=new lx(s),t=[],n=[];function i(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function ux(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new Bf(s),e.set(i,[a])):r>=o.length?(a=new Bf(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var hx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fx=`uniform sampler2D shadow_pass;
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
}`;function dx(s,e,t){let n=new Vs,i=new Re,r=new Re,o=new lt,a=new ra({depthPacking:$h}),c=new oa,l={},u=t.maxTextureSize,f={[Wn]:Jt,[Jt]:Wn,[Et]:Et},d=new Lt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Re},radius:{value:4}},vertexShader:hx,fragmentShader:fx}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let g=new Ot;g.setAttribute("position",new Ht(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new pt(g,d),h=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=io;let p=this.type;this.render=function(S,A,U){if(h.enabled===!1||h.autoUpdate===!1&&h.needsUpdate===!1||S.length===0)return;let b=s.getRenderTarget(),w=s.getActiveCubeFace(),T=s.getActiveMipmapLevel(),L=s.state;L.setBlending(yi),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let R=p!==ei&&this.type===ei,P=p===ei&&this.type!==ei;for(let O=0,W=S.length;O<W;O++){let q=S[O],X=q.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;i.copy(X.mapSize);let ne=X.getFrameExtents();if(i.multiply(ne),r.copy(X.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/ne.x),i.x=r.x*ne.x,X.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/ne.y),i.y=r.y*ne.y,X.mapSize.y=r.y)),X.map===null||R===!0||P===!0){let pe=this.type!==ei?{minFilter:$t,magFilter:$t}:{};X.map!==null&&X.map.dispose(),X.map=new jt(i.x,i.y,pe),X.map.texture.name=q.name+".shadowMap",X.camera.updateProjectionMatrix()}s.setRenderTarget(X.map),s.clear();let ve=X.getViewportCount();for(let pe=0;pe<ve;pe++){let Be=X.getViewport(pe);o.set(r.x*Be.x,r.y*Be.y,r.x*Be.z,r.y*Be.w),L.viewport(o),X.updateMatrices(q,pe),n=X.getFrustum(),_(A,U,X.camera,q,this.type)}X.isPointLightShadow!==!0&&this.type===ei&&v(X,U),X.needsUpdate=!1}p=this.type,h.needsUpdate=!1,s.setRenderTarget(b,w,T)};function v(S,A){let U=e.update(x);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,m.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new jt(i.x,i.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(A,null,U,d,x,null),m.uniforms.shadow_pass.value=S.mapPass.texture,m.uniforms.resolution.value=S.mapSize,m.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(A,null,U,m,x,null)}function M(S,A,U,b){let w=null,T=U.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(T!==void 0)w=T;else if(w=U.isPointLight===!0?c:a,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let L=w.uuid,R=A.uuid,P=l[L];P===void 0&&(P={},l[L]=P);let O=P[R];O===void 0&&(O=w.clone(),P[R]=O,A.addEventListener("dispose",y)),w=O}if(w.visible=A.visible,w.wireframe=A.wireframe,b===ei?w.side=A.shadowSide!==null?A.shadowSide:A.side:w.side=A.shadowSide!==null?A.shadowSide:f[A.side],w.alphaMap=A.alphaMap,w.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,w.map=A.map,w.clipShadows=A.clipShadows,w.clippingPlanes=A.clippingPlanes,w.clipIntersection=A.clipIntersection,w.displacementMap=A.displacementMap,w.displacementScale=A.displacementScale,w.displacementBias=A.displacementBias,w.wireframeLinewidth=A.wireframeLinewidth,w.linewidth=A.linewidth,U.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let L=s.properties.get(w);L.light=U}return w}function _(S,A,U,b,w){if(S.visible===!1)return;if(S.layers.test(A.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&w===ei)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,S.matrixWorld);let R=e.update(S),P=S.material;if(Array.isArray(P)){let O=R.groups;for(let W=0,q=O.length;W<q;W++){let X=O[W],ne=P[X.materialIndex];if(ne&&ne.visible){let ve=M(S,ne,b,w);S.onBeforeShadow(s,S,A,U,R,ve,X),s.renderBufferDirect(U,null,R,ve,S,X),S.onAfterShadow(s,S,A,U,R,ve,X)}}}else if(P.visible){let O=M(S,P,b,w);S.onBeforeShadow(s,S,A,U,R,O,null),s.renderBufferDirect(U,null,R,O,S,null),S.onAfterShadow(s,S,A,U,R,O,null)}}let L=S.children;for(let R=0,P=L.length;R<P;R++)_(L[R],A,U,b,w)}function y(S){S.target.removeEventListener("dispose",y);for(let U in l){let b=l[U],w=S.target.uuid;w in b&&(b[w].dispose(),delete b[w])}}}var px={[ma]:ga,[xa]:ya,[_a]:Ma,[Wi]:va,[ga]:ma,[ya]:xa,[Ma]:_a,[va]:Wi};function mx(s,e){function t(){let k=!1,le=new lt,re=null,Te=new lt(0,0,0,0);return{setMask:function(Me){re!==Me&&!k&&(s.colorMask(Me,Me,Me,Me),re=Me)},setLocked:function(Me){k=Me},setClear:function(Me,ie,Ee,We,mt){mt===!0&&(Me*=We,ie*=We,Ee*=We),le.set(Me,ie,Ee,We),Te.equals(le)===!1&&(s.clearColor(Me,ie,Ee,We),Te.copy(le))},reset:function(){k=!1,re=null,Te.set(-1,0,0,0)}}}function n(){let k=!1,le=!1,re=null,Te=null,Me=null;return{setReversed:function(ie){if(le!==ie){let Ee=e.get("EXT_clip_control");ie?Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.ZERO_TO_ONE_EXT):Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.NEGATIVE_ONE_TO_ONE_EXT),le=ie;let We=Me;Me=null,this.setClear(We)}},getReversed:function(){return le},setTest:function(ie){ie?ee(s.DEPTH_TEST):Se(s.DEPTH_TEST)},setMask:function(ie){re!==ie&&!k&&(s.depthMask(ie),re=ie)},setFunc:function(ie){if(le&&(ie=px[ie]),Te!==ie){switch(ie){case ma:s.depthFunc(s.NEVER);break;case ga:s.depthFunc(s.ALWAYS);break;case xa:s.depthFunc(s.LESS);break;case Wi:s.depthFunc(s.LEQUAL);break;case _a:s.depthFunc(s.EQUAL);break;case va:s.depthFunc(s.GEQUAL);break;case ya:s.depthFunc(s.GREATER);break;case Ma:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Te=ie}},setLocked:function(ie){k=ie},setClear:function(ie){Me!==ie&&(le&&(ie=1-ie),s.clearDepth(ie),Me=ie)},reset:function(){k=!1,re=null,Te=null,Me=null,le=!1}}}function i(){let k=!1,le=null,re=null,Te=null,Me=null,ie=null,Ee=null,We=null,mt=null;return{setTest:function(B){k||(B?ee(s.STENCIL_TEST):Se(s.STENCIL_TEST))},setMask:function(B){le!==B&&!k&&(s.stencilMask(B),le=B)},setFunc:function(B,D,Q){(re!==B||Te!==D||Me!==Q)&&(s.stencilFunc(B,D,Q),re=B,Te=D,Me=Q)},setOp:function(B,D,Q){(ie!==B||Ee!==D||We!==Q)&&(s.stencilOp(B,D,Q),ie=B,Ee=D,We=Q)},setLocked:function(B){k=B},setClear:function(B){mt!==B&&(s.clearStencil(B),mt=B)},reset:function(){k=!1,le=null,re=null,Te=null,Me=null,ie=null,Ee=null,We=null,mt=null}}}let r=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap,u={},f={},d=new WeakMap,m=[],g=null,x=!1,h=null,p=null,v=null,M=null,_=null,y=null,S=null,A=new Xe(0,0,0),U=0,b=!1,w=null,T=null,L=null,R=null,P=null,O=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,q=0,X=s.getParameter(s.VERSION);X.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(X)[1]),W=q>=1):X.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),W=q>=2);let ne=null,ve={},pe=s.getParameter(s.SCISSOR_BOX),Be=s.getParameter(s.VIEWPORT),Ne=new lt().fromArray(pe),Je=new lt().fromArray(Be);function ze(k,le,re,Te){let Me=new Uint8Array(4),ie=s.createTexture();s.bindTexture(k,ie),s.texParameteri(k,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(k,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ee=0;Ee<re;Ee++)k===s.TEXTURE_3D||k===s.TEXTURE_2D_ARRAY?s.texImage3D(le,0,s.RGBA,1,1,Te,0,s.RGBA,s.UNSIGNED_BYTE,Me):s.texImage2D(le+Ee,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Me);return ie}let G={};G[s.TEXTURE_2D]=ze(s.TEXTURE_2D,s.TEXTURE_2D,1),G[s.TEXTURE_CUBE_MAP]=ze(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),G[s.TEXTURE_2D_ARRAY]=ze(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),G[s.TEXTURE_3D]=ze(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ee(s.DEPTH_TEST),o.setFunc(Wi),se(!1),ue(fl),ee(s.CULL_FACE),de(yi);function ee(k){u[k]!==!0&&(s.enable(k),u[k]=!0)}function Se(k){u[k]!==!1&&(s.disable(k),u[k]=!1)}function ye(k,le){return f[k]!==le?(s.bindFramebuffer(k,le),f[k]=le,k===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=le),k===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=le),!0):!1}function Ie(k,le){let re=m,Te=!1;if(k){re=d.get(le),re===void 0&&(re=[],d.set(le,re));let Me=k.textures;if(re.length!==Me.length||re[0]!==s.COLOR_ATTACHMENT0){for(let ie=0,Ee=Me.length;ie<Ee;ie++)re[ie]=s.COLOR_ATTACHMENT0+ie;re.length=Me.length,Te=!0}}else re[0]!==s.BACK&&(re[0]=s.BACK,Te=!0);Te&&s.drawBuffers(re)}function Pe(k){return g!==k?(s.useProgram(k),g=k,!0):!1}let je={[Ii]:s.FUNC_ADD,[bh]:s.FUNC_SUBTRACT,[Sh]:s.FUNC_REVERSE_SUBTRACT};je[wh]=s.MIN,je[Th]=s.MAX;let V={[Eh]:s.ZERO,[Ah]:s.ONE,[Rh]:s.SRC_COLOR,[Yo]:s.SRC_ALPHA,[Uh]:s.SRC_ALPHA_SATURATE,[Dh]:s.DST_COLOR,[Ih]:s.DST_ALPHA,[Ch]:s.ONE_MINUS_SRC_COLOR,[Zo]:s.ONE_MINUS_SRC_ALPHA,[Lh]:s.ONE_MINUS_DST_COLOR,[Ph]:s.ONE_MINUS_DST_ALPHA,[Nh]:s.CONSTANT_COLOR,[Fh]:s.ONE_MINUS_CONSTANT_COLOR,[Oh]:s.CONSTANT_ALPHA,[Bh]:s.ONE_MINUS_CONSTANT_ALPHA};function de(k,le,re,Te,Me,ie,Ee,We,mt,B){if(k===yi){x===!0&&(Se(s.BLEND),x=!1);return}if(x===!1&&(ee(s.BLEND),x=!0),k!==Mh){if(k!==h||B!==b){if((p!==Ii||_!==Ii)&&(s.blendEquation(s.FUNC_ADD),p=Ii,_=Ii),B)switch(k){case Gi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case dl:s.blendFunc(s.ONE,s.ONE);break;case pl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ml:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Gi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case dl:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case pl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ml:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}v=null,M=null,y=null,S=null,A.set(0,0,0),U=0,h=k,b=B}return}Me=Me||le,ie=ie||re,Ee=Ee||Te,(le!==p||Me!==_)&&(s.blendEquationSeparate(je[le],je[Me]),p=le,_=Me),(re!==v||Te!==M||ie!==y||Ee!==S)&&(s.blendFuncSeparate(V[re],V[Te],V[ie],V[Ee]),v=re,M=Te,y=ie,S=Ee),(We.equals(A)===!1||mt!==U)&&(s.blendColor(We.r,We.g,We.b,mt),A.copy(We),U=mt),h=k,b=!1}function me(k,le){k.side===Et?Se(s.CULL_FACE):ee(s.CULL_FACE);let re=k.side===Jt;le&&(re=!re),se(re),k.blending===Gi&&k.transparent===!1?de(yi):de(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let Te=k.stencilWrite;a.setTest(Te),Te&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),we(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?ee(s.SAMPLE_ALPHA_TO_COVERAGE):Se(s.SAMPLE_ALPHA_TO_COVERAGE)}function se(k){w!==k&&(k?s.frontFace(s.CW):s.frontFace(s.CCW),w=k)}function ue(k){k!==vh?(ee(s.CULL_FACE),k!==T&&(k===fl?s.cullFace(s.BACK):k===yh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Se(s.CULL_FACE),T=k}function Ae(k){k!==L&&(W&&s.lineWidth(k),L=k)}function we(k,le,re){k?(ee(s.POLYGON_OFFSET_FILL),(R!==le||P!==re)&&(s.polygonOffset(le,re),R=le,P=re)):Se(s.POLYGON_OFFSET_FILL)}function be(k){k?ee(s.SCISSOR_TEST):Se(s.SCISSOR_TEST)}function Ze(k){k===void 0&&(k=s.TEXTURE0+O-1),ne!==k&&(s.activeTexture(k),ne=k)}function $e(k,le,re){re===void 0&&(ne===null?re=s.TEXTURE0+O-1:re=ne);let Te=ve[re];Te===void 0&&(Te={type:void 0,texture:void 0},ve[re]=Te),(Te.type!==k||Te.texture!==le)&&(ne!==re&&(s.activeTexture(re),ne=re),s.bindTexture(k,le||G[k]),Te.type=k,Te.texture=le)}function F(){let k=ve[ne];k!==void 0&&k.type!==void 0&&(s.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function E(){try{s.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function $(){try{s.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function C(){try{s.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function H(){try{s.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function N(){try{s.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Y(){try{s.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Z(){try{s.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ce(){try{s.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function fe(){try{s.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function oe(){try{s.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function _e(k){Ne.equals(k)===!1&&(s.scissor(k.x,k.y,k.z,k.w),Ne.copy(k))}function Le(k){Je.equals(k)===!1&&(s.viewport(k.x,k.y,k.z,k.w),Je.copy(k))}function ke(k,le){let re=l.get(le);re===void 0&&(re=new WeakMap,l.set(le,re));let Te=re.get(k);Te===void 0&&(Te=s.getUniformBlockIndex(le,k.name),re.set(k,Te))}function J(k,le){let Te=l.get(le).get(k);c.get(le)!==Te&&(s.uniformBlockBinding(le,Te,k.__bindingPointIndex),c.set(le,Te))}function ge(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},ne=null,ve={},f={},d=new WeakMap,m=[],g=null,x=!1,h=null,p=null,v=null,M=null,_=null,y=null,S=null,A=new Xe(0,0,0),U=0,b=!1,w=null,T=null,L=null,R=null,P=null,Ne.set(0,0,s.canvas.width,s.canvas.height),Je.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ee,disable:Se,bindFramebuffer:ye,drawBuffers:Ie,useProgram:Pe,setBlending:de,setMaterial:me,setFlipSided:se,setCullFace:ue,setLineWidth:Ae,setPolygonOffset:we,setScissorTest:be,activeTexture:Ze,bindTexture:$e,unbindTexture:F,compressedTexImage2D:E,compressedTexImage3D:$,texImage2D:fe,texImage3D:oe,updateUBOMapping:ke,uniformBlockBinding:J,texStorage2D:Z,texStorage3D:ce,texSubImage2D:C,texSubImage3D:H,compressedTexSubImage2D:N,compressedTexSubImage3D:Y,scissor:_e,viewport:Le,reset:ge}}function gx(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Re,u=new WeakMap,f,d=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(F,E){return m?new OffscreenCanvas(F,E):Ps("canvas")}function x(F,E,$){let C=1,H=$e(F);if((H.width>$||H.height>$)&&(C=$/Math.max(H.width,H.height)),C<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let N=Math.floor(C*H.width),Y=Math.floor(C*H.height);f===void 0&&(f=g(N,Y));let Z=E?g(N,Y):f;return Z.width=N,Z.height=Y,Z.getContext("2d").drawImage(F,0,0,N,Y),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+H.width+"x"+H.height+") to ("+N+"x"+Y+")."),Z}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+H.width+"x"+H.height+")."),F;return F}function h(F){return F.generateMipmaps}function p(F){s.generateMipmap(F)}function v(F){return F.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?s.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(F,E,$,C,H=!1){if(F!==null){if(s[F]!==void 0)return s[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let N=E;if(E===s.RED&&($===s.FLOAT&&(N=s.R32F),$===s.HALF_FLOAT&&(N=s.R16F),$===s.UNSIGNED_BYTE&&(N=s.R8)),E===s.RED_INTEGER&&($===s.UNSIGNED_BYTE&&(N=s.R8UI),$===s.UNSIGNED_SHORT&&(N=s.R16UI),$===s.UNSIGNED_INT&&(N=s.R32UI),$===s.BYTE&&(N=s.R8I),$===s.SHORT&&(N=s.R16I),$===s.INT&&(N=s.R32I)),E===s.RG&&($===s.FLOAT&&(N=s.RG32F),$===s.HALF_FLOAT&&(N=s.RG16F),$===s.UNSIGNED_BYTE&&(N=s.RG8)),E===s.RG_INTEGER&&($===s.UNSIGNED_BYTE&&(N=s.RG8UI),$===s.UNSIGNED_SHORT&&(N=s.RG16UI),$===s.UNSIGNED_INT&&(N=s.RG32UI),$===s.BYTE&&(N=s.RG8I),$===s.SHORT&&(N=s.RG16I),$===s.INT&&(N=s.RG32I)),E===s.RGB_INTEGER&&($===s.UNSIGNED_BYTE&&(N=s.RGB8UI),$===s.UNSIGNED_SHORT&&(N=s.RGB16UI),$===s.UNSIGNED_INT&&(N=s.RGB32UI),$===s.BYTE&&(N=s.RGB8I),$===s.SHORT&&(N=s.RGB16I),$===s.INT&&(N=s.RGB32I)),E===s.RGBA_INTEGER&&($===s.UNSIGNED_BYTE&&(N=s.RGBA8UI),$===s.UNSIGNED_SHORT&&(N=s.RGBA16UI),$===s.UNSIGNED_INT&&(N=s.RGBA32UI),$===s.BYTE&&(N=s.RGBA8I),$===s.SHORT&&(N=s.RGBA16I),$===s.INT&&(N=s.RGBA32I)),E===s.RGB&&($===s.UNSIGNED_INT_5_9_9_9_REV&&(N=s.RGB9_E5),$===s.UNSIGNED_INT_10F_11F_11F_REV&&(N=s.R11F_G11F_B10F)),E===s.RGBA){let Y=H?Tr:dt.getTransfer(C);$===s.FLOAT&&(N=s.RGBA32F),$===s.HALF_FLOAT&&(N=s.RGBA16F),$===s.UNSIGNED_BYTE&&(N=Y===yt?s.SRGB8_ALPHA8:s.RGBA8),$===s.UNSIGNED_SHORT_4_4_4_4&&(N=s.RGBA4),$===s.UNSIGNED_SHORT_5_5_5_1&&(N=s.RGB5_A1)}return(N===s.R16F||N===s.R32F||N===s.RG16F||N===s.RG32F||N===s.RGBA16F||N===s.RGBA32F)&&e.get("EXT_color_buffer_float"),N}function _(F,E){let $;return F?E===null||E===ti||E===js?$=s.DEPTH24_STENCIL8:E===Un?$=s.DEPTH32F_STENCIL8:E===$s&&($=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ti||E===js?$=s.DEPTH_COMPONENT24:E===Un?$=s.DEPTH_COMPONENT32F:E===$s&&($=s.DEPTH_COMPONENT16),$}function y(F,E){return h(F)===!0||F.isFramebufferTexture&&F.minFilter!==$t&&F.minFilter!==Bt?Math.log2(Math.max(E.width,E.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?E.mipmaps.length:1}function S(F){let E=F.target;E.removeEventListener("dispose",S),U(E),E.isVideoTexture&&u.delete(E)}function A(F){let E=F.target;E.removeEventListener("dispose",A),w(E)}function U(F){let E=n.get(F);if(E.__webglInit===void 0)return;let $=F.source,C=d.get($);if(C){let H=C[E.__cacheKey];H.usedTimes--,H.usedTimes===0&&b(F),Object.keys(C).length===0&&d.delete($)}n.remove(F)}function b(F){let E=n.get(F);s.deleteTexture(E.__webglTexture);let $=F.source,C=d.get($);delete C[E.__cacheKey],o.memory.textures--}function w(F){let E=n.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),n.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let C=0;C<6;C++){if(Array.isArray(E.__webglFramebuffer[C]))for(let H=0;H<E.__webglFramebuffer[C].length;H++)s.deleteFramebuffer(E.__webglFramebuffer[C][H]);else s.deleteFramebuffer(E.__webglFramebuffer[C]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[C])}else{if(Array.isArray(E.__webglFramebuffer))for(let C=0;C<E.__webglFramebuffer.length;C++)s.deleteFramebuffer(E.__webglFramebuffer[C]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let C=0;C<E.__webglColorRenderbuffer.length;C++)E.__webglColorRenderbuffer[C]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[C]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let $=F.textures;for(let C=0,H=$.length;C<H;C++){let N=n.get($[C]);N.__webglTexture&&(s.deleteTexture(N.__webglTexture),o.memory.textures--),n.remove($[C])}n.remove(F)}let T=0;function L(){T=0}function R(){let F=T;return F>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+i.maxTextures),T+=1,F}function P(F){let E=[];return E.push(F.wrapS),E.push(F.wrapT),E.push(F.wrapR||0),E.push(F.magFilter),E.push(F.minFilter),E.push(F.anisotropy),E.push(F.internalFormat),E.push(F.format),E.push(F.type),E.push(F.generateMipmaps),E.push(F.premultiplyAlpha),E.push(F.flipY),E.push(F.unpackAlignment),E.push(F.colorSpace),E.join()}function O(F,E){let $=n.get(F);if(F.isVideoTexture&&be(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&$.__version!==F.version){let C=F.image;if(C===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(C.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G($,F,E);return}}else F.isExternalTexture&&($.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,$.__webglTexture,s.TEXTURE0+E)}function W(F,E){let $=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&$.__version!==F.version){G($,F,E);return}t.bindTexture(s.TEXTURE_2D_ARRAY,$.__webglTexture,s.TEXTURE0+E)}function q(F,E){let $=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&$.__version!==F.version){G($,F,E);return}t.bindTexture(s.TEXTURE_3D,$.__webglTexture,s.TEXTURE0+E)}function X(F,E){let $=n.get(F);if(F.version>0&&$.__version!==F.version){ee($,F,E);return}t.bindTexture(s.TEXTURE_CUBE_MAP,$.__webglTexture,s.TEXTURE0+E)}let ne={[an]:s.REPEAT,[qn]:s.CLAMP_TO_EDGE,[Pi]:s.MIRRORED_REPEAT},ve={[$t]:s.NEAREST,[Ta]:s.NEAREST_MIPMAP_NEAREST,[rs]:s.NEAREST_MIPMAP_LINEAR,[Bt]:s.LINEAR,[Js]:s.LINEAR_MIPMAP_NEAREST,[ln]:s.LINEAR_MIPMAP_LINEAR},pe={[Qh]:s.NEVER,[of]:s.ALWAYS,[ef]:s.LESS,[Tl]:s.LEQUAL,[tf]:s.EQUAL,[rf]:s.GEQUAL,[nf]:s.GREATER,[sf]:s.NOTEQUAL};function Be(F,E){if(E.type===Un&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Bt||E.magFilter===Js||E.magFilter===rs||E.magFilter===ln||E.minFilter===Bt||E.minFilter===Js||E.minFilter===rs||E.minFilter===ln)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(F,s.TEXTURE_WRAP_S,ne[E.wrapS]),s.texParameteri(F,s.TEXTURE_WRAP_T,ne[E.wrapT]),(F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY)&&s.texParameteri(F,s.TEXTURE_WRAP_R,ne[E.wrapR]),s.texParameteri(F,s.TEXTURE_MAG_FILTER,ve[E.magFilter]),s.texParameteri(F,s.TEXTURE_MIN_FILTER,ve[E.minFilter]),E.compareFunction&&(s.texParameteri(F,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(F,s.TEXTURE_COMPARE_FUNC,pe[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===$t||E.minFilter!==rs&&E.minFilter!==ln||E.type===Un&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let $=e.get("EXT_texture_filter_anisotropic");s.texParameterf(F,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Ne(F,E){let $=!1;F.__webglInit===void 0&&(F.__webglInit=!0,E.addEventListener("dispose",S));let C=E.source,H=d.get(C);H===void 0&&(H={},d.set(C,H));let N=P(E);if(N!==F.__cacheKey){H[N]===void 0&&(H[N]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,$=!0),H[N].usedTimes++;let Y=H[F.__cacheKey];Y!==void 0&&(H[F.__cacheKey].usedTimes--,Y.usedTimes===0&&b(E)),F.__cacheKey=N,F.__webglTexture=H[N].texture}return $}function Je(F,E,$){return Math.floor(Math.floor(F/$)/E)}function ze(F,E,$,C){let N=F.updateRanges;if(N.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,E.width,E.height,$,C,E.data);else{N.sort((oe,_e)=>oe.start-_e.start);let Y=0;for(let oe=1;oe<N.length;oe++){let _e=N[Y],Le=N[oe],ke=_e.start+_e.count,J=Je(Le.start,E.width,4),ge=Je(_e.start,E.width,4);Le.start<=ke+1&&J===ge&&Je(Le.start+Le.count-1,E.width,4)===J?_e.count=Math.max(_e.count,Le.start+Le.count-_e.start):(++Y,N[Y]=Le)}N.length=Y+1;let Z=s.getParameter(s.UNPACK_ROW_LENGTH),ce=s.getParameter(s.UNPACK_SKIP_PIXELS),fe=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,E.width);for(let oe=0,_e=N.length;oe<_e;oe++){let Le=N[oe],ke=Math.floor(Le.start/4),J=Math.ceil(Le.count/4),ge=ke%E.width,k=Math.floor(ke/E.width),le=J,re=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,ge),s.pixelStorei(s.UNPACK_SKIP_ROWS,k),t.texSubImage2D(s.TEXTURE_2D,0,ge,k,le,re,$,C,E.data)}F.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,Z),s.pixelStorei(s.UNPACK_SKIP_PIXELS,ce),s.pixelStorei(s.UNPACK_SKIP_ROWS,fe)}}function G(F,E,$){let C=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(C=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(C=s.TEXTURE_3D);let H=Ne(F,E),N=E.source;t.bindTexture(C,F.__webglTexture,s.TEXTURE0+$);let Y=n.get(N);if(N.version!==Y.__version||H===!0){t.activeTexture(s.TEXTURE0+$);let Z=dt.getPrimaries(dt.workingColorSpace),ce=E.colorSpace===Tn?null:dt.getPrimaries(E.colorSpace),fe=E.colorSpace===Tn||Z===ce?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);let oe=x(E.image,!1,i.maxTextureSize);oe=Ze(E,oe);let _e=r.convert(E.format,E.colorSpace),Le=r.convert(E.type),ke=M(E.internalFormat,_e,Le,E.colorSpace,E.isVideoTexture);Be(C,E);let J,ge=E.mipmaps,k=E.isVideoTexture!==!0,le=Y.__version===void 0||H===!0,re=N.dataReady,Te=y(E,oe);if(E.isDepthTexture)ke=_(E.format===Qs,E.type),le&&(k?t.texStorage2D(s.TEXTURE_2D,1,ke,oe.width,oe.height):t.texImage2D(s.TEXTURE_2D,0,ke,oe.width,oe.height,0,_e,Le,null));else if(E.isDataTexture)if(ge.length>0){k&&le&&t.texStorage2D(s.TEXTURE_2D,Te,ke,ge[0].width,ge[0].height);for(let Me=0,ie=ge.length;Me<ie;Me++)J=ge[Me],k?re&&t.texSubImage2D(s.TEXTURE_2D,Me,0,0,J.width,J.height,_e,Le,J.data):t.texImage2D(s.TEXTURE_2D,Me,ke,J.width,J.height,0,_e,Le,J.data);E.generateMipmaps=!1}else k?(le&&t.texStorage2D(s.TEXTURE_2D,Te,ke,oe.width,oe.height),re&&ze(E,oe,_e,Le)):t.texImage2D(s.TEXTURE_2D,0,ke,oe.width,oe.height,0,_e,Le,oe.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){k&&le&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Te,ke,ge[0].width,ge[0].height,oe.depth);for(let Me=0,ie=ge.length;Me<ie;Me++)if(J=ge[Me],E.format!==Qt)if(_e!==null)if(k){if(re)if(E.layerUpdates.size>0){let Ee=Ul(J.width,J.height,E.format,E.type);for(let We of E.layerUpdates){let mt=J.data.subarray(We*Ee/J.data.BYTES_PER_ELEMENT,(We+1)*Ee/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Me,0,0,We,J.width,J.height,1,_e,mt)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Me,0,0,0,J.width,J.height,oe.depth,_e,J.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Me,ke,J.width,J.height,oe.depth,0,J.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?re&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,Me,0,0,0,J.width,J.height,oe.depth,_e,Le,J.data):t.texImage3D(s.TEXTURE_2D_ARRAY,Me,ke,J.width,J.height,oe.depth,0,_e,Le,J.data)}else{k&&le&&t.texStorage2D(s.TEXTURE_2D,Te,ke,ge[0].width,ge[0].height);for(let Me=0,ie=ge.length;Me<ie;Me++)J=ge[Me],E.format!==Qt?_e!==null?k?re&&t.compressedTexSubImage2D(s.TEXTURE_2D,Me,0,0,J.width,J.height,_e,J.data):t.compressedTexImage2D(s.TEXTURE_2D,Me,ke,J.width,J.height,0,J.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?re&&t.texSubImage2D(s.TEXTURE_2D,Me,0,0,J.width,J.height,_e,Le,J.data):t.texImage2D(s.TEXTURE_2D,Me,ke,J.width,J.height,0,_e,Le,J.data)}else if(E.isDataArrayTexture)if(k){if(le&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Te,ke,oe.width,oe.height,oe.depth),re)if(E.layerUpdates.size>0){let Me=Ul(oe.width,oe.height,E.format,E.type);for(let ie of E.layerUpdates){let Ee=oe.data.subarray(ie*Me/oe.data.BYTES_PER_ELEMENT,(ie+1)*Me/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ie,oe.width,oe.height,1,_e,Le,Ee)}E.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,_e,Le,oe.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,ke,oe.width,oe.height,oe.depth,0,_e,Le,oe.data);else if(E.isData3DTexture)k?(le&&t.texStorage3D(s.TEXTURE_3D,Te,ke,oe.width,oe.height,oe.depth),re&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,_e,Le,oe.data)):t.texImage3D(s.TEXTURE_3D,0,ke,oe.width,oe.height,oe.depth,0,_e,Le,oe.data);else if(E.isFramebufferTexture){if(le)if(k)t.texStorage2D(s.TEXTURE_2D,Te,ke,oe.width,oe.height);else{let Me=oe.width,ie=oe.height;for(let Ee=0;Ee<Te;Ee++)t.texImage2D(s.TEXTURE_2D,Ee,ke,Me,ie,0,_e,Le,null),Me>>=1,ie>>=1}}else if(ge.length>0){if(k&&le){let Me=$e(ge[0]);t.texStorage2D(s.TEXTURE_2D,Te,ke,Me.width,Me.height)}for(let Me=0,ie=ge.length;Me<ie;Me++)J=ge[Me],k?re&&t.texSubImage2D(s.TEXTURE_2D,Me,0,0,_e,Le,J):t.texImage2D(s.TEXTURE_2D,Me,ke,_e,Le,J);E.generateMipmaps=!1}else if(k){if(le){let Me=$e(oe);t.texStorage2D(s.TEXTURE_2D,Te,ke,Me.width,Me.height)}re&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,_e,Le,oe)}else t.texImage2D(s.TEXTURE_2D,0,ke,_e,Le,oe);h(E)&&p(C),Y.__version=N.version,E.onUpdate&&E.onUpdate(E)}F.__version=E.version}function ee(F,E,$){if(E.image.length!==6)return;let C=Ne(F,E),H=E.source;t.bindTexture(s.TEXTURE_CUBE_MAP,F.__webglTexture,s.TEXTURE0+$);let N=n.get(H);if(H.version!==N.__version||C===!0){t.activeTexture(s.TEXTURE0+$);let Y=dt.getPrimaries(dt.workingColorSpace),Z=E.colorSpace===Tn?null:dt.getPrimaries(E.colorSpace),ce=E.colorSpace===Tn||Y===Z?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);let fe=E.isCompressedTexture||E.image[0].isCompressedTexture,oe=E.image[0]&&E.image[0].isDataTexture,_e=[];for(let ie=0;ie<6;ie++)!fe&&!oe?_e[ie]=x(E.image[ie],!0,i.maxCubemapSize):_e[ie]=oe?E.image[ie].image:E.image[ie],_e[ie]=Ze(E,_e[ie]);let Le=_e[0],ke=r.convert(E.format,E.colorSpace),J=r.convert(E.type),ge=M(E.internalFormat,ke,J,E.colorSpace),k=E.isVideoTexture!==!0,le=N.__version===void 0||C===!0,re=H.dataReady,Te=y(E,Le);Be(s.TEXTURE_CUBE_MAP,E);let Me;if(fe){k&&le&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Te,ge,Le.width,Le.height);for(let ie=0;ie<6;ie++){Me=_e[ie].mipmaps;for(let Ee=0;Ee<Me.length;Ee++){let We=Me[Ee];E.format!==Qt?ke!==null?k?re&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ee,0,0,We.width,We.height,ke,We.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ee,ge,We.width,We.height,0,We.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ee,0,0,We.width,We.height,ke,J,We.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ee,ge,We.width,We.height,0,ke,J,We.data)}}}else{if(Me=E.mipmaps,k&&le){Me.length>0&&Te++;let ie=$e(_e[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Te,ge,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(oe){k?re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,_e[ie].width,_e[ie].height,ke,J,_e[ie].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,ge,_e[ie].width,_e[ie].height,0,ke,J,_e[ie].data);for(let Ee=0;Ee<Me.length;Ee++){let mt=Me[Ee].image[ie].image;k?re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ee+1,0,0,mt.width,mt.height,ke,J,mt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ee+1,ge,mt.width,mt.height,0,ke,J,mt.data)}}else{k?re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,ke,J,_e[ie]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,ge,ke,J,_e[ie]);for(let Ee=0;Ee<Me.length;Ee++){let We=Me[Ee];k?re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ee+1,0,0,ke,J,We.image[ie]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ee+1,ge,ke,J,We.image[ie])}}}h(E)&&p(s.TEXTURE_CUBE_MAP),N.__version=H.version,E.onUpdate&&E.onUpdate(E)}F.__version=E.version}function Se(F,E,$,C,H,N){let Y=r.convert($.format,$.colorSpace),Z=r.convert($.type),ce=M($.internalFormat,Y,Z,$.colorSpace),fe=n.get(E),oe=n.get($);if(oe.__renderTarget=E,!fe.__hasExternalTextures){let _e=Math.max(1,E.width>>N),Le=Math.max(1,E.height>>N);H===s.TEXTURE_3D||H===s.TEXTURE_2D_ARRAY?t.texImage3D(H,N,ce,_e,Le,E.depth,0,Y,Z,null):t.texImage2D(H,N,ce,_e,Le,0,Y,Z,null)}t.bindFramebuffer(s.FRAMEBUFFER,F),we(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,C,H,oe.__webglTexture,0,Ae(E)):(H===s.TEXTURE_2D||H>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&H<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,C,H,oe.__webglTexture,N),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ye(F,E,$){if(s.bindRenderbuffer(s.RENDERBUFFER,F),E.depthBuffer){let C=E.depthTexture,H=C&&C.isDepthTexture?C.type:null,N=_(E.stencilBuffer,H),Y=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Z=Ae(E);we(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Z,N,E.width,E.height):$?s.renderbufferStorageMultisample(s.RENDERBUFFER,Z,N,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,N,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Y,s.RENDERBUFFER,F)}else{let C=E.textures;for(let H=0;H<C.length;H++){let N=C[H],Y=r.convert(N.format,N.colorSpace),Z=r.convert(N.type),ce=M(N.internalFormat,Y,Z,N.colorSpace),fe=Ae(E);$&&we(E)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,fe,ce,E.width,E.height):we(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,fe,ce,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,ce,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ie(F,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,F),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let C=n.get(E.depthTexture);C.__renderTarget=E,(!C.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),O(E.depthTexture,0);let H=C.__webglTexture,N=Ae(E);if(E.depthTexture.format===Is)we(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,H,0,N):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,H,0);else if(E.depthTexture.format===Qs)we(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,H,0,N):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,H,0);else throw new Error("Unknown depthTexture format")}function Pe(F){let E=n.get(F),$=F.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==F.depthTexture){let C=F.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),C){let H=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,C.removeEventListener("dispose",H)};C.addEventListener("dispose",H),E.__depthDisposeCallback=H}E.__boundDepthTexture=C}if(F.depthTexture&&!E.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");let C=F.texture.mipmaps;C&&C.length>0?Ie(E.__webglFramebuffer[0],F):Ie(E.__webglFramebuffer,F)}else if($){E.__webglDepthbuffer=[];for(let C=0;C<6;C++)if(t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[C]),E.__webglDepthbuffer[C]===void 0)E.__webglDepthbuffer[C]=s.createRenderbuffer(),ye(E.__webglDepthbuffer[C],F,!1);else{let H=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,N=E.__webglDepthbuffer[C];s.bindRenderbuffer(s.RENDERBUFFER,N),s.framebufferRenderbuffer(s.FRAMEBUFFER,H,s.RENDERBUFFER,N)}}else{let C=F.texture.mipmaps;if(C&&C.length>0?t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),ye(E.__webglDepthbuffer,F,!1);else{let H=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,N=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,N),s.framebufferRenderbuffer(s.FRAMEBUFFER,H,s.RENDERBUFFER,N)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function je(F,E,$){let C=n.get(F);E!==void 0&&Se(C.__webglFramebuffer,F,F.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),$!==void 0&&Pe(F)}function V(F){let E=F.texture,$=n.get(F),C=n.get(E);F.addEventListener("dispose",A);let H=F.textures,N=F.isWebGLCubeRenderTarget===!0,Y=H.length>1;if(Y||(C.__webglTexture===void 0&&(C.__webglTexture=s.createTexture()),C.__version=E.version,o.memory.textures++),N){$.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(E.mipmaps&&E.mipmaps.length>0){$.__webglFramebuffer[Z]=[];for(let ce=0;ce<E.mipmaps.length;ce++)$.__webglFramebuffer[Z][ce]=s.createFramebuffer()}else $.__webglFramebuffer[Z]=s.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){$.__webglFramebuffer=[];for(let Z=0;Z<E.mipmaps.length;Z++)$.__webglFramebuffer[Z]=s.createFramebuffer()}else $.__webglFramebuffer=s.createFramebuffer();if(Y)for(let Z=0,ce=H.length;Z<ce;Z++){let fe=n.get(H[Z]);fe.__webglTexture===void 0&&(fe.__webglTexture=s.createTexture(),o.memory.textures++)}if(F.samples>0&&we(F)===!1){$.__webglMultisampledFramebuffer=s.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let Z=0;Z<H.length;Z++){let ce=H[Z];$.__webglColorRenderbuffer[Z]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,$.__webglColorRenderbuffer[Z]);let fe=r.convert(ce.format,ce.colorSpace),oe=r.convert(ce.type),_e=M(ce.internalFormat,fe,oe,ce.colorSpace,F.isXRRenderTarget===!0),Le=Ae(F);s.renderbufferStorageMultisample(s.RENDERBUFFER,Le,_e,F.width,F.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Z,s.RENDERBUFFER,$.__webglColorRenderbuffer[Z])}s.bindRenderbuffer(s.RENDERBUFFER,null),F.depthBuffer&&($.__webglDepthRenderbuffer=s.createRenderbuffer(),ye($.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(N){t.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture),Be(s.TEXTURE_CUBE_MAP,E);for(let Z=0;Z<6;Z++)if(E.mipmaps&&E.mipmaps.length>0)for(let ce=0;ce<E.mipmaps.length;ce++)Se($.__webglFramebuffer[Z][ce],F,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ce);else Se($.__webglFramebuffer[Z],F,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);h(E)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Y){for(let Z=0,ce=H.length;Z<ce;Z++){let fe=H[Z],oe=n.get(fe),_e=s.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(_e=F.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(_e,oe.__webglTexture),Be(_e,fe),Se($.__webglFramebuffer,F,fe,s.COLOR_ATTACHMENT0+Z,_e,0),h(fe)&&p(_e)}t.unbindTexture()}else{let Z=s.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(Z=F.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Z,C.__webglTexture),Be(Z,E),E.mipmaps&&E.mipmaps.length>0)for(let ce=0;ce<E.mipmaps.length;ce++)Se($.__webglFramebuffer[ce],F,E,s.COLOR_ATTACHMENT0,Z,ce);else Se($.__webglFramebuffer,F,E,s.COLOR_ATTACHMENT0,Z,0);h(E)&&p(Z),t.unbindTexture()}F.depthBuffer&&Pe(F)}function de(F){let E=F.textures;for(let $=0,C=E.length;$<C;$++){let H=E[$];if(h(H)){let N=v(F),Y=n.get(H).__webglTexture;t.bindTexture(N,Y),p(N),t.unbindTexture()}}}let me=[],se=[];function ue(F){if(F.samples>0){if(we(F)===!1){let E=F.textures,$=F.width,C=F.height,H=s.COLOR_BUFFER_BIT,N=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Y=n.get(F),Z=E.length>1;if(Z)for(let fe=0;fe<E.length;fe++)t.bindFramebuffer(s.FRAMEBUFFER,Y.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Y.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Y.__webglMultisampledFramebuffer);let ce=F.texture.mipmaps;ce&&ce.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Y.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Y.__webglFramebuffer);for(let fe=0;fe<E.length;fe++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(H|=s.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(H|=s.STENCIL_BUFFER_BIT)),Z){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Y.__webglColorRenderbuffer[fe]);let oe=n.get(E[fe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,oe,0)}s.blitFramebuffer(0,0,$,C,0,0,$,C,H,s.NEAREST),c===!0&&(me.length=0,se.length=0,me.push(s.COLOR_ATTACHMENT0+fe),F.depthBuffer&&F.resolveDepthBuffer===!1&&(me.push(N),se.push(N),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,se)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,me))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Z)for(let fe=0;fe<E.length;fe++){t.bindFramebuffer(s.FRAMEBUFFER,Y.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.RENDERBUFFER,Y.__webglColorRenderbuffer[fe]);let oe=n.get(E[fe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Y.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.TEXTURE_2D,oe,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Y.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&c){let E=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function Ae(F){return Math.min(i.maxSamples,F.samples)}function we(F){let E=n.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function be(F){let E=o.render.frame;u.get(F)!==E&&(u.set(F,E),F.update())}function Ze(F,E){let $=F.colorSpace,C=F.format,H=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||$!==Xt&&$!==Tn&&(dt.getTransfer($)===yt?(C!==Qt||H!==Xn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),E}function $e(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(l.width=F.naturalWidth||F.width,l.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(l.width=F.displayWidth,l.height=F.displayHeight):(l.width=F.width,l.height=F.height),l}this.allocateTextureUnit=R,this.resetTextureUnits=L,this.setTexture2D=O,this.setTexture2DArray=W,this.setTexture3D=q,this.setTextureCube=X,this.rebindTextures=je,this.setupRenderTarget=V,this.updateRenderTargetMipmap=de,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=Pe,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=we}function xx(s,e){function t(n,i=Tn){let r,o=dt.getTransfer(i);if(n===Xn)return s.UNSIGNED_BYTE;if(n===Aa)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Ra)return s.UNSIGNED_SHORT_5_5_5_1;if(n===vl)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===yl)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===xl)return s.BYTE;if(n===_l)return s.SHORT;if(n===$s)return s.UNSIGNED_SHORT;if(n===Ea)return s.INT;if(n===ti)return s.UNSIGNED_INT;if(n===Un)return s.FLOAT;if(n===wn)return s.HALF_FLOAT;if(n===Ml)return s.ALPHA;if(n===bl)return s.RGB;if(n===Qt)return s.RGBA;if(n===Is)return s.DEPTH_COMPONENT;if(n===Qs)return s.DEPTH_STENCIL;if(n===er)return s.RED;if(n===Ca)return s.RED_INTEGER;if(n===Sl)return s.RG;if(n===Ia)return s.RG_INTEGER;if(n===Pa)return s.RGBA_INTEGER;if(n===ro||n===oo||n===ao||n===co)if(o===yt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ro)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ro)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===oo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ao)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===co)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Da||n===La||n===Ua||n===Na)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Da)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===La)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ua)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Na)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Fa||n===Oa||n===Ba)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Fa||n===Oa)return o===yt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ba)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===za||n===ka||n===Va||n===Ha||n===Ga||n===Wa||n===Xa||n===qa||n===Ya||n===Za||n===Ka||n===Ja||n===$a||n===ja)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===za)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ka)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Va)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ha)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ga)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Wa)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xa)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===qa)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ya)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Za)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ka)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ja)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$a)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ja)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Qa||n===ec||n===tc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Qa)return o===yt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ec)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===tc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===nc||n===ic||n===sc||n===rc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===nc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ic)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===sc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===rc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===js?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var _x=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vx=`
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

}`,Yl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Br(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Lt({vertexShader:_x,fragmentShader:vx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new pt(new Gt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zl=class extends hi{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,f=null,d=null,m=null,g=null,x=typeof XRWebGLBinding<"u",h=new Yl,p={},v=t.getContextAttributes(),M=null,_=null,y=[],S=[],A=new Re,U=null,b=new Ft;b.viewport=new lt;let w=new Ft;w.viewport=new lt;let T=[b,w],L=new da,R=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let ee=y[G];return ee===void 0&&(ee=new Os,y[G]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(G){let ee=y[G];return ee===void 0&&(ee=new Os,y[G]=ee),ee.getGripSpace()},this.getHand=function(G){let ee=y[G];return ee===void 0&&(ee=new Os,y[G]=ee),ee.getHandSpace()};function O(G){let ee=S.indexOf(G.inputSource);if(ee===-1)return;let Se=y[ee];Se!==void 0&&(Se.update(G.inputSource,G.frame,l||o),Se.dispatchEvent({type:G.type,data:G.inputSource}))}function W(){i.removeEventListener("select",O),i.removeEventListener("selectstart",O),i.removeEventListener("selectend",O),i.removeEventListener("squeeze",O),i.removeEventListener("squeezestart",O),i.removeEventListener("squeezeend",O),i.removeEventListener("end",W),i.removeEventListener("inputsourceschange",q);for(let G=0;G<y.length;G++){let ee=S[G];ee!==null&&(S[G]=null,y[G].disconnect(ee))}R=null,P=null,h.reset();for(let G in p)delete p[G];e.setRenderTarget(M),m=null,d=null,f=null,i=null,_=null,ze.stop(),n.isPresenting=!1,e.setPixelRatio(U),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(G){l=G},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(i,t)),f},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(G){if(i=G,i!==null){if(M=e.getRenderTarget(),i.addEventListener("select",O),i.addEventListener("selectstart",O),i.addEventListener("selectend",O),i.addEventListener("squeeze",O),i.addEventListener("squeezestart",O),i.addEventListener("squeezeend",O),i.addEventListener("end",W),i.addEventListener("inputsourceschange",q),v.xrCompatible!==!0&&await t.makeXRCompatible(),U=e.getPixelRatio(),e.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,ye=null,Ie=null;v.depth&&(Ie=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=v.stencil?Qs:Is,ye=v.stencil?js:ti);let Pe={colorFormat:t.RGBA8,depthFormat:Ie,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(Pe),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new jt(d.textureWidth,d.textureHeight,{format:Qt,type:Xn,depthTexture:new $i(d.textureWidth,d.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let Se={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(i,t,Se),i.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),_=new jt(m.framebufferWidth,m.framebufferHeight,{format:Qt,type:Xn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),ze.setContext(i),ze.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function q(G){for(let ee=0;ee<G.removed.length;ee++){let Se=G.removed[ee],ye=S.indexOf(Se);ye>=0&&(S[ye]=null,y[ye].disconnect(Se))}for(let ee=0;ee<G.added.length;ee++){let Se=G.added[ee],ye=S.indexOf(Se);if(ye===-1){for(let Pe=0;Pe<y.length;Pe++)if(Pe>=S.length){S.push(Se),ye=Pe;break}else if(S[Pe]===null){S[Pe]=Se,ye=Pe;break}if(ye===-1)break}let Ie=y[ye];Ie&&Ie.connect(Se)}}let X=new z,ne=new z;function ve(G,ee,Se){X.setFromMatrixPosition(ee.matrixWorld),ne.setFromMatrixPosition(Se.matrixWorld);let ye=X.distanceTo(ne),Ie=ee.projectionMatrix.elements,Pe=Se.projectionMatrix.elements,je=Ie[14]/(Ie[10]-1),V=Ie[14]/(Ie[10]+1),de=(Ie[9]+1)/Ie[5],me=(Ie[9]-1)/Ie[5],se=(Ie[8]-1)/Ie[0],ue=(Pe[8]+1)/Pe[0],Ae=je*se,we=je*ue,be=ye/(-se+ue),Ze=be*-se;if(ee.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(Ze),G.translateZ(be),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),Ie[10]===-1)G.projectionMatrix.copy(ee.projectionMatrix),G.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{let $e=je+be,F=V+be,E=Ae-Ze,$=we+(ye-Ze),C=de*V/F*$e,H=me*V/F*$e;G.projectionMatrix.makePerspective(E,$,C,H,$e,F),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function pe(G,ee){ee===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(ee.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(i===null)return;let ee=G.near,Se=G.far;h.texture!==null&&(h.depthNear>0&&(ee=h.depthNear),h.depthFar>0&&(Se=h.depthFar)),L.near=w.near=b.near=ee,L.far=w.far=b.far=Se,(R!==L.near||P!==L.far)&&(i.updateRenderState({depthNear:L.near,depthFar:L.far}),R=L.near,P=L.far),L.layers.mask=G.layers.mask|6,b.layers.mask=L.layers.mask&3,w.layers.mask=L.layers.mask&5;let ye=G.parent,Ie=L.cameras;pe(L,ye);for(let Pe=0;Pe<Ie.length;Pe++)pe(Ie[Pe],ye);Ie.length===2?ve(L,b,w):L.projectionMatrix.copy(b.projectionMatrix),Be(G,L,ye)};function Be(G,ee,Se){Se===null?G.matrix.copy(ee.matrixWorld):(G.matrix.copy(Se.matrixWorld),G.matrix.invert(),G.matrix.multiply(ee.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(ee.projectionMatrix),G.projectionMatrixInverse.copy(ee.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Yi*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&m===null))return c},this.setFoveation=function(G){c=G,d!==null&&(d.fixedFoveation=G),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=G)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(L)},this.getCameraTexture=function(G){return p[G]};let Ne=null;function Je(G,ee){if(u=ee.getViewerPose(l||o),g=ee,u!==null){let Se=u.views;m!==null&&(e.setRenderTargetFramebuffer(_,m.framebuffer),e.setRenderTarget(_));let ye=!1;Se.length!==L.cameras.length&&(L.cameras.length=0,ye=!0);for(let V=0;V<Se.length;V++){let de=Se[V],me=null;if(m!==null)me=m.getViewport(de);else{let ue=f.getViewSubImage(d,de);me=ue.viewport,V===0&&(e.setRenderTargetTextures(_,ue.colorTexture,ue.depthStencilTexture),e.setRenderTarget(_))}let se=T[V];se===void 0&&(se=new Ft,se.layers.enable(V),se.viewport=new lt,T[V]=se),se.matrix.fromArray(de.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(de.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(me.x,me.y,me.width,me.height),V===0&&(L.matrix.copy(se.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),ye===!0&&L.cameras.push(se)}let Ie=i.enabledFeatures;if(Ie&&Ie.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let V=f.getDepthInformation(Se[0]);V&&V.isValid&&V.texture&&h.init(V,i.renderState)}if(Ie&&Ie.includes("camera-access")&&x){e.state.unbindTexture(),f=n.getBinding();for(let V=0;V<Se.length;V++){let de=Se[V].camera;if(de){let me=p[de];me||(me=new Br,p[de]=me);let se=f.getCameraImage(de);me.sourceTexture=se}}}}for(let Se=0;Se<y.length;Se++){let ye=S[Se],Ie=y[Se];ye!==null&&Ie!==void 0&&Ie.update(ye,ee,l||o)}Ne&&Ne(G,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),g=null}let ze=new zf;ze.setAnimationLoop(Je),this.setAnimationLoop=function(G){Ne=G},this.dispose=function(){}}},cs=new Dn,yx=new tt;function Mx(s,e){function t(h,p){h.matrixAutoUpdate===!0&&h.updateMatrix(),p.value.copy(h.matrix)}function n(h,p){p.color.getRGB(h.fogColor.value,Il(s)),p.isFog?(h.fogNear.value=p.near,h.fogFar.value=p.far):p.isFogExp2&&(h.fogDensity.value=p.density)}function i(h,p,v,M,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(h,p):p.isMeshToonMaterial?(r(h,p),f(h,p)):p.isMeshPhongMaterial?(r(h,p),u(h,p)):p.isMeshStandardMaterial?(r(h,p),d(h,p),p.isMeshPhysicalMaterial&&m(h,p,_)):p.isMeshMatcapMaterial?(r(h,p),g(h,p)):p.isMeshDepthMaterial?r(h,p):p.isMeshDistanceMaterial?(r(h,p),x(h,p)):p.isMeshNormalMaterial?r(h,p):p.isLineBasicMaterial?(o(h,p),p.isLineDashedMaterial&&a(h,p)):p.isPointsMaterial?c(h,p,v,M):p.isSpriteMaterial?l(h,p):p.isShadowMaterial?(h.color.value.copy(p.color),h.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(h,p){h.opacity.value=p.opacity,p.color&&h.diffuse.value.copy(p.color),p.emissive&&h.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(h.map.value=p.map,t(p.map,h.mapTransform)),p.alphaMap&&(h.alphaMap.value=p.alphaMap,t(p.alphaMap,h.alphaMapTransform)),p.bumpMap&&(h.bumpMap.value=p.bumpMap,t(p.bumpMap,h.bumpMapTransform),h.bumpScale.value=p.bumpScale,p.side===Jt&&(h.bumpScale.value*=-1)),p.normalMap&&(h.normalMap.value=p.normalMap,t(p.normalMap,h.normalMapTransform),h.normalScale.value.copy(p.normalScale),p.side===Jt&&h.normalScale.value.negate()),p.displacementMap&&(h.displacementMap.value=p.displacementMap,t(p.displacementMap,h.displacementMapTransform),h.displacementScale.value=p.displacementScale,h.displacementBias.value=p.displacementBias),p.emissiveMap&&(h.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,h.emissiveMapTransform)),p.specularMap&&(h.specularMap.value=p.specularMap,t(p.specularMap,h.specularMapTransform)),p.alphaTest>0&&(h.alphaTest.value=p.alphaTest);let v=e.get(p),M=v.envMap,_=v.envMapRotation;M&&(h.envMap.value=M,cs.copy(_),cs.x*=-1,cs.y*=-1,cs.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(cs.y*=-1,cs.z*=-1),h.envMapRotation.value.setFromMatrix4(yx.makeRotationFromEuler(cs)),h.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.reflectivity.value=p.reflectivity,h.ior.value=p.ior,h.refractionRatio.value=p.refractionRatio),p.lightMap&&(h.lightMap.value=p.lightMap,h.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,h.lightMapTransform)),p.aoMap&&(h.aoMap.value=p.aoMap,h.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,h.aoMapTransform))}function o(h,p){h.diffuse.value.copy(p.color),h.opacity.value=p.opacity,p.map&&(h.map.value=p.map,t(p.map,h.mapTransform))}function a(h,p){h.dashSize.value=p.dashSize,h.totalSize.value=p.dashSize+p.gapSize,h.scale.value=p.scale}function c(h,p,v,M){h.diffuse.value.copy(p.color),h.opacity.value=p.opacity,h.size.value=p.size*v,h.scale.value=M*.5,p.map&&(h.map.value=p.map,t(p.map,h.uvTransform)),p.alphaMap&&(h.alphaMap.value=p.alphaMap,t(p.alphaMap,h.alphaMapTransform)),p.alphaTest>0&&(h.alphaTest.value=p.alphaTest)}function l(h,p){h.diffuse.value.copy(p.color),h.opacity.value=p.opacity,h.rotation.value=p.rotation,p.map&&(h.map.value=p.map,t(p.map,h.mapTransform)),p.alphaMap&&(h.alphaMap.value=p.alphaMap,t(p.alphaMap,h.alphaMapTransform)),p.alphaTest>0&&(h.alphaTest.value=p.alphaTest)}function u(h,p){h.specular.value.copy(p.specular),h.shininess.value=Math.max(p.shininess,1e-4)}function f(h,p){p.gradientMap&&(h.gradientMap.value=p.gradientMap)}function d(h,p){h.metalness.value=p.metalness,p.metalnessMap&&(h.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,h.metalnessMapTransform)),h.roughness.value=p.roughness,p.roughnessMap&&(h.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,h.roughnessMapTransform)),p.envMap&&(h.envMapIntensity.value=p.envMapIntensity)}function m(h,p,v){h.ior.value=p.ior,p.sheen>0&&(h.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),h.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(h.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,h.sheenColorMapTransform)),p.sheenRoughnessMap&&(h.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,h.sheenRoughnessMapTransform))),p.clearcoat>0&&(h.clearcoat.value=p.clearcoat,h.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(h.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,h.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(h.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,h.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(h.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,h.clearcoatNormalMapTransform),h.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Jt&&h.clearcoatNormalScale.value.negate())),p.dispersion>0&&(h.dispersion.value=p.dispersion),p.iridescence>0&&(h.iridescence.value=p.iridescence,h.iridescenceIOR.value=p.iridescenceIOR,h.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],h.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(h.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,h.iridescenceMapTransform)),p.iridescenceThicknessMap&&(h.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,h.iridescenceThicknessMapTransform))),p.transmission>0&&(h.transmission.value=p.transmission,h.transmissionSamplerMap.value=v.texture,h.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(h.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,h.transmissionMapTransform)),h.thickness.value=p.thickness,p.thicknessMap&&(h.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,h.thicknessMapTransform)),h.attenuationDistance.value=p.attenuationDistance,h.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(h.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(h.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,h.anisotropyMapTransform))),h.specularIntensity.value=p.specularIntensity,h.specularColor.value.copy(p.specularColor),p.specularColorMap&&(h.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,h.specularColorMapTransform)),p.specularIntensityMap&&(h.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,h.specularIntensityMapTransform))}function g(h,p){p.matcap&&(h.matcap.value=p.matcap)}function x(h,p){let v=e.get(p).light;h.referencePosition.value.setFromMatrixPosition(v.matrixWorld),h.nearDistance.value=v.shadow.camera.near,h.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function bx(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,M){let _=M.program;n.uniformBlockBinding(v,_)}function l(v,M){let _=i[v.id];_===void 0&&(g(v),_=u(v),i[v.id]=_,v.addEventListener("dispose",h));let y=M.program;n.updateUBOMapping(v,y);let S=e.render.frame;r[v.id]!==S&&(d(v),r[v.id]=S)}function u(v){let M=f();v.__bindingPointIndex=M;let _=s.createBuffer(),y=v.__size,S=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,y,S),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,M,_),_}function f(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let M=i[v.id],_=v.uniforms,y=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let S=0,A=_.length;S<A;S++){let U=Array.isArray(_[S])?_[S]:[_[S]];for(let b=0,w=U.length;b<w;b++){let T=U[b];if(m(T,S,b,y)===!0){let L=T.__offset,R=Array.isArray(T.value)?T.value:[T.value],P=0;for(let O=0;O<R.length;O++){let W=R[O],q=x(W);typeof W=="number"||typeof W=="boolean"?(T.__data[0]=W,s.bufferSubData(s.UNIFORM_BUFFER,L+P,T.__data)):W.isMatrix3?(T.__data[0]=W.elements[0],T.__data[1]=W.elements[1],T.__data[2]=W.elements[2],T.__data[3]=0,T.__data[4]=W.elements[3],T.__data[5]=W.elements[4],T.__data[6]=W.elements[5],T.__data[7]=0,T.__data[8]=W.elements[6],T.__data[9]=W.elements[7],T.__data[10]=W.elements[8],T.__data[11]=0):(W.toArray(T.__data,P),P+=q.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,L,T.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function m(v,M,_,y){let S=v.value,A=M+"_"+_;if(y[A]===void 0)return typeof S=="number"||typeof S=="boolean"?y[A]=S:y[A]=S.clone(),!0;{let U=y[A];if(typeof S=="number"||typeof S=="boolean"){if(U!==S)return y[A]=S,!0}else if(U.equals(S)===!1)return U.copy(S),!0}return!1}function g(v){let M=v.uniforms,_=0,y=16;for(let A=0,U=M.length;A<U;A++){let b=Array.isArray(M[A])?M[A]:[M[A]];for(let w=0,T=b.length;w<T;w++){let L=b[w],R=Array.isArray(L.value)?L.value:[L.value];for(let P=0,O=R.length;P<O;P++){let W=R[P],q=x(W),X=_%y,ne=X%q.boundary,ve=X+ne;_+=ne,ve!==0&&y-ve<q.storage&&(_+=y-ve),L.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=_,_+=q.storage}}}let S=_%y;return S>0&&(_+=y-S),v.__size=_,v.__cache={},this}function x(v){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=48,M.storage=48):v.isMatrix4?(M.boundary=64,M.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),M}function h(v){let M=v.target;M.removeEventListener("dispose",h);let _=o.indexOf(M.__bindingPointIndex);o.splice(_,1),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function p(){for(let v in i)s.deleteBuffer(i[v]);o=[],i={},r={}}return{bind:c,update:l,dispose:p}}var fc=class{constructor(e={}){let{canvas:t=af(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let g=new Uint32Array(4),x=new Int32Array(4),h=null,p=null,v=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,y=!1;this._outputColorSpace=Tt;let S=0,A=0,U=null,b=-1,w=null,T=new lt,L=new lt,R=null,P=new Xe(0),O=0,W=t.width,q=t.height,X=1,ne=null,ve=null,pe=new lt(0,0,W,q),Be=new lt(0,0,W,q),Ne=!1,Je=new Vs,ze=!1,G=!1,ee=new tt,Se=new z,ye=new lt,Ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pe=!1;function je(){return U===null?X:1}let V=n;function de(I,K){return t.getContext(I,K)}try{let I={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",re,!1),t.addEventListener("webglcontextrestored",Te,!1),t.addEventListener("webglcontextcreationerror",Me,!1),V===null){let K="webgl2";if(V=de(K,I),V===null)throw de(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let me,se,ue,Ae,we,be,Ze,$e,F,E,$,C,H,N,Y,Z,ce,fe,oe,_e,Le,ke,J,ge;function k(){me=new kg(V),me.init(),ke=new xx(V,me),se=new Lg(V,me,e,ke),ue=new mx(V,me),se.reversedDepthBuffer&&d&&ue.buffers.depth.setReversed(!0),Ae=new Gg(V),we=new nx,be=new gx(V,me,ue,we,se,ke,Ae),Ze=new Ng(_),$e=new zg(_),F=new Kp(V),J=new Pg(V,F),E=new Vg(V,F,Ae,J),$=new Xg(V,E,F,Ae),oe=new Wg(V,se,be),Z=new Ug(we),C=new tx(_,Ze,$e,me,se,J,Z),H=new Mx(_,we),N=new sx,Y=new ux(me),fe=new Ig(_,Ze,$e,ue,$,m,c),ce=new dx(_,$,se),ge=new bx(V,Ae,se,ue),_e=new Dg(V,me,Ae),Le=new Hg(V,me,Ae),Ae.programs=C.programs,_.capabilities=se,_.extensions=me,_.properties=we,_.renderLists=N,_.shadowMap=ce,_.state=ue,_.info=Ae}k();let le=new Zl(_,V);this.xr=le,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let I=me.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=me.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(I){I!==void 0&&(X=I,this.setSize(W,q,!1))},this.getSize=function(I){return I.set(W,q)},this.setSize=function(I,K,ae=!0){if(le.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=I,q=K,t.width=Math.floor(I*X),t.height=Math.floor(K*X),ae===!0&&(t.style.width=I+"px",t.style.height=K+"px"),this.setViewport(0,0,I,K)},this.getDrawingBufferSize=function(I){return I.set(W*X,q*X).floor()},this.setDrawingBufferSize=function(I,K,ae){W=I,q=K,X=ae,t.width=Math.floor(I*ae),t.height=Math.floor(K*ae),this.setViewport(0,0,I,K)},this.getCurrentViewport=function(I){return I.copy(T)},this.getViewport=function(I){return I.copy(pe)},this.setViewport=function(I,K,ae,he){I.isVector4?pe.set(I.x,I.y,I.z,I.w):pe.set(I,K,ae,he),ue.viewport(T.copy(pe).multiplyScalar(X).round())},this.getScissor=function(I){return I.copy(Be)},this.setScissor=function(I,K,ae,he){I.isVector4?Be.set(I.x,I.y,I.z,I.w):Be.set(I,K,ae,he),ue.scissor(L.copy(Be).multiplyScalar(X).round())},this.getScissorTest=function(){return Ne},this.setScissorTest=function(I){ue.setScissorTest(Ne=I)},this.setOpaqueSort=function(I){ne=I},this.setTransparentSort=function(I){ve=I},this.getClearColor=function(I){return I.copy(fe.getClearColor())},this.setClearColor=function(){fe.setClearColor(...arguments)},this.getClearAlpha=function(){return fe.getClearAlpha()},this.setClearAlpha=function(){fe.setClearAlpha(...arguments)},this.clear=function(I=!0,K=!0,ae=!0){let he=0;if(I){let j=!1;if(U!==null){let Ue=U.texture.format;j=Ue===Pa||Ue===Ia||Ue===Ca}if(j){let Ue=U.texture.type,Ge=Ue===Xn||Ue===ti||Ue===$s||Ue===js||Ue===Aa||Ue===Ra,Ke=fe.getClearColor(),Ye=fe.getClearAlpha(),nt=Ke.r,it=Ke.g,Qe=Ke.b;Ge?(g[0]=nt,g[1]=it,g[2]=Qe,g[3]=Ye,V.clearBufferuiv(V.COLOR,0,g)):(x[0]=nt,x[1]=it,x[2]=Qe,x[3]=Ye,V.clearBufferiv(V.COLOR,0,x))}else he|=V.COLOR_BUFFER_BIT}K&&(he|=V.DEPTH_BUFFER_BIT),ae&&(he|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(he)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",re,!1),t.removeEventListener("webglcontextrestored",Te,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),fe.dispose(),N.dispose(),Y.dispose(),we.dispose(),Ze.dispose(),$e.dispose(),$.dispose(),J.dispose(),ge.dispose(),C.dispose(),le.dispose(),le.removeEventListener("sessionstart",Q),le.removeEventListener("sessionend",xe),Fe.stop()};function re(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function Te(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;let I=Ae.autoReset,K=ce.enabled,ae=ce.autoUpdate,he=ce.needsUpdate,j=ce.type;k(),Ae.autoReset=I,ce.enabled=K,ce.autoUpdate=ae,ce.needsUpdate=he,ce.type=j}function Me(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function ie(I){let K=I.target;K.removeEventListener("dispose",ie),Ee(K)}function Ee(I){We(I),we.remove(I)}function We(I){let K=we.get(I).programs;K!==void 0&&(K.forEach(function(ae){C.releaseProgram(ae)}),I.isShaderMaterial&&C.releaseShaderCache(I))}this.renderBufferDirect=function(I,K,ae,he,j,Ue){K===null&&(K=Ie);let Ge=j.isMesh&&j.matrixWorld.determinant()<0,Ke=xn(I,K,ae,he,j);ue.setMaterial(he,Ge);let Ye=ae.index,nt=1;if(he.wireframe===!0){if(Ye=E.getWireframeAttribute(ae),Ye===void 0)return;nt=2}let it=ae.drawRange,Qe=ae.attributes.position,ft=it.start*nt,Mt=(it.start+it.count)*nt;Ue!==null&&(ft=Math.max(ft,Ue.start*nt),Mt=Math.min(Mt,(Ue.start+Ue.count)*nt)),Ye!==null?(ft=Math.max(ft,0),Mt=Math.min(Mt,Ye.count)):Qe!=null&&(ft=Math.max(ft,0),Mt=Math.min(Mt,Qe.count));let Nt=Mt-ft;if(Nt<0||Nt===1/0)return;J.setup(j,he,Ke,ae,Ye);let Ct,St=_e;if(Ye!==null&&(Ct=F.get(Ye),St=Le,St.setIndex(Ct)),j.isMesh)he.wireframe===!0?(ue.setLineWidth(he.wireframeLinewidth*je()),St.setMode(V.LINES)):St.setMode(V.TRIANGLES);else if(j.isLine){let et=he.linewidth;et===void 0&&(et=1),ue.setLineWidth(et*je()),j.isLineSegments?St.setMode(V.LINES):j.isLineLoop?St.setMode(V.LINE_LOOP):St.setMode(V.LINE_STRIP)}else j.isPoints?St.setMode(V.POINTS):j.isSprite&&St.setMode(V.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)Ds("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),St.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(me.get("WEBGL_multi_draw"))St.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let et=j._multiDrawStarts,It=j._multiDrawCounts,xt=j._multiDrawCount,vn=Ye?F.get(Ye).bytesPerElement:1,ps=we.get(he).currentProgram.getUniforms();for(let yn=0;yn<xt;yn++)ps.setValue(V,"_gl_DrawID",yn),St.render(et[yn]/vn,It[yn])}else if(j.isInstancedMesh)St.renderInstances(ft,Nt,j.count);else if(ae.isInstancedBufferGeometry){let et=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,It=Math.min(ae.instanceCount,et);St.renderInstances(ft,Nt,It)}else St.render(ft,Nt)};function mt(I,K,ae){I.transparent===!0&&I.side===Et&&I.forceSinglePass===!1?(I.side=Jt,I.needsUpdate=!0,He(I,K,ae),I.side=Wn,I.needsUpdate=!0,He(I,K,ae),I.side=Et):He(I,K,ae)}this.compile=function(I,K,ae=null){ae===null&&(ae=I),p=Y.get(ae),p.init(K),M.push(p),ae.traverseVisible(function(j){j.isLight&&j.layers.test(K.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),I!==ae&&I.traverseVisible(function(j){j.isLight&&j.layers.test(K.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),p.setupLights();let he=new Set;return I.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let Ue=j.material;if(Ue)if(Array.isArray(Ue))for(let Ge=0;Ge<Ue.length;Ge++){let Ke=Ue[Ge];mt(Ke,ae,j),he.add(Ke)}else mt(Ue,ae,j),he.add(Ue)}),p=M.pop(),he},this.compileAsync=function(I,K,ae=null){let he=this.compile(I,K,ae);return new Promise(j=>{function Ue(){if(he.forEach(function(Ge){we.get(Ge).currentProgram.isReady()&&he.delete(Ge)}),he.size===0){j(I);return}setTimeout(Ue,10)}me.get("KHR_parallel_shader_compile")!==null?Ue():setTimeout(Ue,10)})};let B=null;function D(I){B&&B(I)}function Q(){Fe.stop()}function xe(){Fe.start()}let Fe=new zf;Fe.setAnimationLoop(D),typeof self<"u"&&Fe.setContext(self),this.setAnimationLoop=function(I){B=I,le.setAnimationLoop(I),I===null?Fe.stop():Fe.start()},le.addEventListener("sessionstart",Q),le.addEventListener("sessionend",xe),this.render=function(I,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(le.cameraAutoUpdate===!0&&le.updateCamera(K),K=le.getCamera()),I.isScene===!0&&I.onBeforeRender(_,I,K,U),p=Y.get(I,M.length),p.init(K),M.push(p),ee.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),Je.setFromProjectionMatrix(ee,Gn,K.reversedDepth),G=this.localClippingEnabled,ze=Z.init(this.clippingPlanes,G),h=N.get(I,v.length),h.init(),v.push(h),le.enabled===!0&&le.isPresenting===!0){let Ue=_.xr.getDepthSensingMesh();Ue!==null&&Ce(Ue,K,-1/0,_.sortObjects)}Ce(I,K,0,_.sortObjects),h.finish(),_.sortObjects===!0&&h.sort(ne,ve),Pe=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,Pe&&fe.addToRenderList(h,I),this.info.render.frame++,ze===!0&&Z.beginShadows();let ae=p.state.shadowsArray;ce.render(ae,I,K),ze===!0&&Z.endShadows(),this.info.autoReset===!0&&this.info.reset();let he=h.opaque,j=h.transmissive;if(p.setupLights(),K.isArrayCamera){let Ue=K.cameras;if(j.length>0)for(let Ge=0,Ke=Ue.length;Ge<Ke;Ge++){let Ye=Ue[Ge];Oe(he,j,I,Ye)}Pe&&fe.render(I);for(let Ge=0,Ke=Ue.length;Ge<Ke;Ge++){let Ye=Ue[Ge];qe(h,I,Ye,Ye.viewport)}}else j.length>0&&Oe(he,j,I,K),Pe&&fe.render(I),qe(h,I,K);U!==null&&A===0&&(be.updateMultisampleRenderTarget(U),be.updateRenderTargetMipmap(U)),I.isScene===!0&&I.onAfterRender(_,I,K),J.resetDefaultState(),b=-1,w=null,M.pop(),M.length>0?(p=M[M.length-1],ze===!0&&Z.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?h=v[v.length-1]:h=null};function Ce(I,K,ae,he){if(I.visible===!1)return;if(I.layers.test(K.layers)){if(I.isGroup)ae=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(K);else if(I.isLight)p.pushLight(I),I.castShadow&&p.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||Je.intersectsSprite(I)){he&&ye.setFromMatrixPosition(I.matrixWorld).applyMatrix4(ee);let Ge=$.update(I),Ke=I.material;Ke.visible&&h.push(I,Ge,Ke,ae,ye.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||Je.intersectsObject(I))){let Ge=$.update(I),Ke=I.material;if(he&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),ye.copy(I.boundingSphere.center)):(Ge.boundingSphere===null&&Ge.computeBoundingSphere(),ye.copy(Ge.boundingSphere.center)),ye.applyMatrix4(I.matrixWorld).applyMatrix4(ee)),Array.isArray(Ke)){let Ye=Ge.groups;for(let nt=0,it=Ye.length;nt<it;nt++){let Qe=Ye[nt],ft=Ke[Qe.materialIndex];ft&&ft.visible&&h.push(I,Ge,ft,ae,ye.z,Qe)}}else Ke.visible&&h.push(I,Ge,Ke,ae,ye.z,null)}}let Ue=I.children;for(let Ge=0,Ke=Ue.length;Ge<Ke;Ge++)Ce(Ue[Ge],K,ae,he)}function qe(I,K,ae,he){let j=I.opaque,Ue=I.transmissive,Ge=I.transparent;p.setupLightsView(ae),ze===!0&&Z.setGlobalState(_.clippingPlanes,ae),he&&ue.viewport(T.copy(he)),j.length>0&&te(j,K,ae),Ue.length>0&&te(Ue,K,ae),Ge.length>0&&te(Ge,K,ae),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function Oe(I,K,ae,he){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[he.id]===void 0&&(p.state.transmissionRenderTarget[he.id]=new jt(1,1,{generateMipmaps:!0,type:me.has("EXT_color_buffer_half_float")||me.has("EXT_color_buffer_float")?wn:Xn,minFilter:ln,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:dt.workingColorSpace}));let Ue=p.state.transmissionRenderTarget[he.id],Ge=he.viewport||T;Ue.setSize(Ge.z*_.transmissionResolutionScale,Ge.w*_.transmissionResolutionScale);let Ke=_.getRenderTarget(),Ye=_.getActiveCubeFace(),nt=_.getActiveMipmapLevel();_.setRenderTarget(Ue),_.getClearColor(P),O=_.getClearAlpha(),O<1&&_.setClearColor(16777215,.5),_.clear(),Pe&&fe.render(ae);let it=_.toneMapping;_.toneMapping=Mi;let Qe=he.viewport;if(he.viewport!==void 0&&(he.viewport=void 0),p.setupLightsView(he),ze===!0&&Z.setGlobalState(_.clippingPlanes,he),te(I,ae,he),be.updateMultisampleRenderTarget(Ue),be.updateRenderTargetMipmap(Ue),me.has("WEBGL_multisampled_render_to_texture")===!1){let ft=!1;for(let Mt=0,Nt=K.length;Mt<Nt;Mt++){let Ct=K[Mt],St=Ct.object,et=Ct.geometry,It=Ct.material,xt=Ct.group;if(It.side===Et&&St.layers.test(he.layers)){let vn=It.side;It.side=Jt,It.needsUpdate=!0,De(St,ae,he,et,It,xt),It.side=vn,It.needsUpdate=!0,ft=!0}}ft===!0&&(be.updateMultisampleRenderTarget(Ue),be.updateRenderTargetMipmap(Ue))}_.setRenderTarget(Ke,Ye,nt),_.setClearColor(P,O),Qe!==void 0&&(he.viewport=Qe),_.toneMapping=it}function te(I,K,ae){let he=K.isScene===!0?K.overrideMaterial:null;for(let j=0,Ue=I.length;j<Ue;j++){let Ge=I[j],Ke=Ge.object,Ye=Ge.geometry,nt=Ge.group,it=Ge.material;it.allowOverride===!0&&he!==null&&(it=he),Ke.layers.test(ae.layers)&&De(Ke,K,ae,Ye,it,nt)}}function De(I,K,ae,he,j,Ue){I.onBeforeRender(_,K,ae,he,j,Ue),I.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),j.onBeforeRender(_,K,ae,he,I,Ue),j.transparent===!0&&j.side===Et&&j.forceSinglePass===!1?(j.side=Jt,j.needsUpdate=!0,_.renderBufferDirect(ae,K,he,j,I,Ue),j.side=Wn,j.needsUpdate=!0,_.renderBufferDirect(ae,K,he,j,I,Ue),j.side=Et):_.renderBufferDirect(ae,K,he,j,I,Ue),I.onAfterRender(_,K,ae,he,j,Ue)}function He(I,K,ae){K.isScene!==!0&&(K=Ie);let he=we.get(I),j=p.state.lights,Ue=p.state.shadowsArray,Ge=j.state.version,Ke=C.getParameters(I,j.state,Ue,K,ae),Ye=C.getProgramCacheKey(Ke),nt=he.programs;he.environment=I.isMeshStandardMaterial?K.environment:null,he.fog=K.fog,he.envMap=(I.isMeshStandardMaterial?$e:Ze).get(I.envMap||he.environment),he.envMapRotation=he.environment!==null&&I.envMap===null?K.environmentRotation:I.envMapRotation,nt===void 0&&(I.addEventListener("dispose",ie),nt=new Map,he.programs=nt);let it=nt.get(Ye);if(it!==void 0){if(he.currentProgram===it&&he.lightsStateVersion===Ge)return Ut(I,Ke),it}else Ke.uniforms=C.getUniforms(I),I.onBeforeCompile(Ke,_),it=C.acquireProgram(Ke,Ye),nt.set(Ye,it),he.uniforms=Ke.uniforms;let Qe=he.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Qe.clippingPlanes=Z.uniform),Ut(I,Ke),he.needsLights=On(I),he.lightsStateVersion=Ge,he.needsLights&&(Qe.ambientLightColor.value=j.state.ambient,Qe.lightProbe.value=j.state.probe,Qe.directionalLights.value=j.state.directional,Qe.directionalLightShadows.value=j.state.directionalShadow,Qe.spotLights.value=j.state.spot,Qe.spotLightShadows.value=j.state.spotShadow,Qe.rectAreaLights.value=j.state.rectArea,Qe.ltc_1.value=j.state.rectAreaLTC1,Qe.ltc_2.value=j.state.rectAreaLTC2,Qe.pointLights.value=j.state.point,Qe.pointLightShadows.value=j.state.pointShadow,Qe.hemisphereLights.value=j.state.hemi,Qe.directionalShadowMap.value=j.state.directionalShadowMap,Qe.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Qe.spotShadowMap.value=j.state.spotShadowMap,Qe.spotLightMatrix.value=j.state.spotLightMatrix,Qe.spotLightMap.value=j.state.spotLightMap,Qe.pointShadowMap.value=j.state.pointShadowMap,Qe.pointShadowMatrix.value=j.state.pointShadowMatrix),he.currentProgram=it,he.uniformsList=null,it}function ht(I){if(I.uniformsList===null){let K=I.currentProgram.getUniforms();I.uniformsList=sr.seqWithValue(K.seq,I.uniforms)}return I.uniformsList}function Ut(I,K){let ae=we.get(I);ae.outputColorSpace=K.outputColorSpace,ae.batching=K.batching,ae.batchingColor=K.batchingColor,ae.instancing=K.instancing,ae.instancingColor=K.instancingColor,ae.instancingMorph=K.instancingMorph,ae.skinning=K.skinning,ae.morphTargets=K.morphTargets,ae.morphNormals=K.morphNormals,ae.morphColors=K.morphColors,ae.morphTargetsCount=K.morphTargetsCount,ae.numClippingPlanes=K.numClippingPlanes,ae.numIntersection=K.numClipIntersection,ae.vertexAlphas=K.vertexAlphas,ae.vertexTangents=K.vertexTangents,ae.toneMapping=K.toneMapping}function xn(I,K,ae,he,j){K.isScene!==!0&&(K=Ie),be.resetTextureUnits();let Ue=K.fog,Ge=he.isMeshStandardMaterial?K.environment:null,Ke=U===null?_.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Xt,Ye=(he.isMeshStandardMaterial?$e:Ze).get(he.envMap||Ge),nt=he.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,it=!!ae.attributes.tangent&&(!!he.normalMap||he.anisotropy>0),Qe=!!ae.morphAttributes.position,ft=!!ae.morphAttributes.normal,Mt=!!ae.morphAttributes.color,Nt=Mi;he.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Nt=_.toneMapping);let Ct=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,St=Ct!==void 0?Ct.length:0,et=we.get(he),It=p.state.lights;if(ze===!0&&(G===!0||I!==w)){let rn=I===w&&he.id===b;Z.setState(he,I,rn)}let xt=!1;he.version===et.__version?(et.needsLights&&et.lightsStateVersion!==It.state.version||et.outputColorSpace!==Ke||j.isBatchedMesh&&et.batching===!1||!j.isBatchedMesh&&et.batching===!0||j.isBatchedMesh&&et.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&et.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&et.instancing===!1||!j.isInstancedMesh&&et.instancing===!0||j.isSkinnedMesh&&et.skinning===!1||!j.isSkinnedMesh&&et.skinning===!0||j.isInstancedMesh&&et.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&et.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&et.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&et.instancingMorph===!1&&j.morphTexture!==null||et.envMap!==Ye||he.fog===!0&&et.fog!==Ue||et.numClippingPlanes!==void 0&&(et.numClippingPlanes!==Z.numPlanes||et.numIntersection!==Z.numIntersection)||et.vertexAlphas!==nt||et.vertexTangents!==it||et.morphTargets!==Qe||et.morphNormals!==ft||et.morphColors!==Mt||et.toneMapping!==Nt||et.morphTargetsCount!==St)&&(xt=!0):(xt=!0,et.__version=he.version);let vn=et.currentProgram;xt===!0&&(vn=He(he,K,j));let ps=!1,yn=!1,hr=!1,Pt=vn.getUniforms(),An=et.uniforms;if(ue.useProgram(vn.program)&&(ps=!0,yn=!0,hr=!0),he.id!==b&&(b=he.id,yn=!0),ps||w!==I){ue.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Pt.setValue(V,"projectionMatrix",I.projectionMatrix),Pt.setValue(V,"viewMatrix",I.matrixWorldInverse);let hn=Pt.map.cameraPosition;hn!==void 0&&hn.setValue(V,Se.setFromMatrixPosition(I.matrixWorld)),se.logarithmicDepthBuffer&&Pt.setValue(V,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(he.isMeshPhongMaterial||he.isMeshToonMaterial||he.isMeshLambertMaterial||he.isMeshBasicMaterial||he.isMeshStandardMaterial||he.isShaderMaterial)&&Pt.setValue(V,"isOrthographic",I.isOrthographicCamera===!0),w!==I&&(w=I,yn=!0,hr=!0)}if(j.isSkinnedMesh){Pt.setOptional(V,j,"bindMatrix"),Pt.setOptional(V,j,"bindMatrixInverse");let rn=j.skeleton;rn&&(rn.boneTexture===null&&rn.computeBoneTexture(),Pt.setValue(V,"boneTexture",rn.boneTexture,be))}j.isBatchedMesh&&(Pt.setOptional(V,j,"batchingTexture"),Pt.setValue(V,"batchingTexture",j._matricesTexture,be),Pt.setOptional(V,j,"batchingIdTexture"),Pt.setValue(V,"batchingIdTexture",j._indirectTexture,be),Pt.setOptional(V,j,"batchingColorTexture"),j._colorsTexture!==null&&Pt.setValue(V,"batchingColorTexture",j._colorsTexture,be));let Rn=ae.morphAttributes;if((Rn.position!==void 0||Rn.normal!==void 0||Rn.color!==void 0)&&oe.update(j,ae,vn),(yn||et.receiveShadow!==j.receiveShadow)&&(et.receiveShadow=j.receiveShadow,Pt.setValue(V,"receiveShadow",j.receiveShadow)),he.isMeshGouraudMaterial&&he.envMap!==null&&(An.envMap.value=Ye,An.flipEnvMap.value=Ye.isCubeTexture&&Ye.isRenderTargetTexture===!1?-1:1),he.isMeshStandardMaterial&&he.envMap===null&&K.environment!==null&&(An.envMapIntensity.value=K.environmentIntensity),yn&&(Pt.setValue(V,"toneMappingExposure",_.toneMappingExposure),et.needsLights&&_n(An,hr),Ue&&he.fog===!0&&H.refreshFogUniforms(An,Ue),H.refreshMaterialUniforms(An,he,X,q,p.state.transmissionRenderTarget[I.id]),sr.upload(V,ht(et),An,be)),he.isShaderMaterial&&he.uniformsNeedUpdate===!0&&(sr.upload(V,ht(et),An,be),he.uniformsNeedUpdate=!1),he.isSpriteMaterial&&Pt.setValue(V,"center",j.center),Pt.setValue(V,"modelViewMatrix",j.modelViewMatrix),Pt.setValue(V,"normalMatrix",j.normalMatrix),Pt.setValue(V,"modelMatrix",j.matrixWorld),he.isShaderMaterial||he.isRawShaderMaterial){let rn=he.uniformsGroups;for(let hn=0,yc=rn.length;hn<yc;hn++){let Fi=rn[hn];ge.update(Fi,vn),ge.bind(Fi,vn)}}return vn}function _n(I,K){I.ambientLightColor.needsUpdate=K,I.lightProbe.needsUpdate=K,I.directionalLights.needsUpdate=K,I.directionalLightShadows.needsUpdate=K,I.pointLights.needsUpdate=K,I.pointLightShadows.needsUpdate=K,I.spotLights.needsUpdate=K,I.spotLightShadows.needsUpdate=K,I.rectAreaLights.needsUpdate=K,I.hemisphereLights.needsUpdate=K}function On(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(I,K,ae){let he=we.get(I);he.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,he.__autoAllocateDepthBuffer===!1&&(he.__useRenderToTexture=!1),we.get(I.texture).__webglTexture=K,we.get(I.depthTexture).__webglTexture=he.__autoAllocateDepthBuffer?void 0:ae,he.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,K){let ae=we.get(I);ae.__webglFramebuffer=K,ae.__useDefaultFramebuffer=K===void 0};let Bn=V.createFramebuffer();this.setRenderTarget=function(I,K=0,ae=0){U=I,S=K,A=ae;let he=!0,j=null,Ue=!1,Ge=!1;if(I){let Ye=we.get(I);if(Ye.__useDefaultFramebuffer!==void 0)ue.bindFramebuffer(V.FRAMEBUFFER,null),he=!1;else if(Ye.__webglFramebuffer===void 0)be.setupRenderTarget(I);else if(Ye.__hasExternalTextures)be.rebindTextures(I,we.get(I.texture).__webglTexture,we.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Qe=I.depthTexture;if(Ye.__boundDepthTexture!==Qe){if(Qe!==null&&we.has(Qe)&&(I.width!==Qe.image.width||I.height!==Qe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");be.setupDepthRenderbuffer(I)}}let nt=I.texture;(nt.isData3DTexture||nt.isDataArrayTexture||nt.isCompressedArrayTexture)&&(Ge=!0);let it=we.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(it[K])?j=it[K][ae]:j=it[K],Ue=!0):I.samples>0&&be.useMultisampledRTT(I)===!1?j=we.get(I).__webglMultisampledFramebuffer:Array.isArray(it)?j=it[ae]:j=it,T.copy(I.viewport),L.copy(I.scissor),R=I.scissorTest}else T.copy(pe).multiplyScalar(X).floor(),L.copy(Be).multiplyScalar(X).floor(),R=Ne;if(ae!==0&&(j=Bn),ue.bindFramebuffer(V.FRAMEBUFFER,j)&&he&&ue.drawBuffers(I,j),ue.viewport(T),ue.scissor(L),ue.setScissorTest(R),Ue){let Ye=we.get(I.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ye.__webglTexture,ae)}else if(Ge){let Ye=K;for(let nt=0;nt<I.textures.length;nt++){let it=we.get(I.textures[nt]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+nt,it.__webglTexture,ae,Ye)}}else if(I!==null&&ae!==0){let Ye=we.get(I.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Ye.__webglTexture,ae)}b=-1},this.readRenderTargetPixels=function(I,K,ae,he,j,Ue,Ge,Ke=0){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ye=we.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ge!==void 0&&(Ye=Ye[Ge]),Ye){ue.bindFramebuffer(V.FRAMEBUFFER,Ye);try{let nt=I.textures[Ke],it=nt.format,Qe=nt.type;if(!se.textureFormatReadable(it)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!se.textureTypeReadable(Qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=I.width-he&&ae>=0&&ae<=I.height-j&&(I.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Ke),V.readPixels(K,ae,he,j,ke.convert(it),ke.convert(Qe),Ue))}finally{let nt=U!==null?we.get(U).__webglFramebuffer:null;ue.bindFramebuffer(V.FRAMEBUFFER,nt)}}},this.readRenderTargetPixelsAsync=async function(I,K,ae,he,j,Ue,Ge,Ke=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ye=we.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ge!==void 0&&(Ye=Ye[Ge]),Ye)if(K>=0&&K<=I.width-he&&ae>=0&&ae<=I.height-j){ue.bindFramebuffer(V.FRAMEBUFFER,Ye);let nt=I.textures[Ke],it=nt.format,Qe=nt.type;if(!se.textureFormatReadable(it))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!se.textureTypeReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ft=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,ft),V.bufferData(V.PIXEL_PACK_BUFFER,Ue.byteLength,V.STREAM_READ),I.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Ke),V.readPixels(K,ae,he,j,ke.convert(it),ke.convert(Qe),0);let Mt=U!==null?we.get(U).__webglFramebuffer:null;ue.bindFramebuffer(V.FRAMEBUFFER,Mt);let Nt=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await cf(V,Nt,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,ft),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Ue),V.deleteBuffer(ft),V.deleteSync(Nt),Ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,K=null,ae=0){let he=Math.pow(2,-ae),j=Math.floor(I.image.width*he),Ue=Math.floor(I.image.height*he),Ge=K!==null?K.x:0,Ke=K!==null?K.y:0;be.setTexture2D(I,0),V.copyTexSubImage2D(V.TEXTURE_2D,ae,0,0,Ge,Ke,j,Ue),ue.unbindTexture()};let _t=V.createFramebuffer(),un=V.createFramebuffer();this.copyTextureToTexture=function(I,K,ae=null,he=null,j=0,Ue=null){Ue===null&&(j!==0?(Ds("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ue=j,j=0):Ue=0);let Ge,Ke,Ye,nt,it,Qe,ft,Mt,Nt,Ct=I.isCompressedTexture?I.mipmaps[Ue]:I.image;if(ae!==null)Ge=ae.max.x-ae.min.x,Ke=ae.max.y-ae.min.y,Ye=ae.isBox3?ae.max.z-ae.min.z:1,nt=ae.min.x,it=ae.min.y,Qe=ae.isBox3?ae.min.z:0;else{let Rn=Math.pow(2,-j);Ge=Math.floor(Ct.width*Rn),Ke=Math.floor(Ct.height*Rn),I.isDataArrayTexture?Ye=Ct.depth:I.isData3DTexture?Ye=Math.floor(Ct.depth*Rn):Ye=1,nt=0,it=0,Qe=0}he!==null?(ft=he.x,Mt=he.y,Nt=he.z):(ft=0,Mt=0,Nt=0);let St=ke.convert(K.format),et=ke.convert(K.type),It;K.isData3DTexture?(be.setTexture3D(K,0),It=V.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(be.setTexture2DArray(K,0),It=V.TEXTURE_2D_ARRAY):(be.setTexture2D(K,0),It=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,K.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,K.unpackAlignment);let xt=V.getParameter(V.UNPACK_ROW_LENGTH),vn=V.getParameter(V.UNPACK_IMAGE_HEIGHT),ps=V.getParameter(V.UNPACK_SKIP_PIXELS),yn=V.getParameter(V.UNPACK_SKIP_ROWS),hr=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,Ct.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ct.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,nt),V.pixelStorei(V.UNPACK_SKIP_ROWS,it),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Qe);let Pt=I.isDataArrayTexture||I.isData3DTexture,An=K.isDataArrayTexture||K.isData3DTexture;if(I.isDepthTexture){let Rn=we.get(I),rn=we.get(K),hn=we.get(Rn.__renderTarget),yc=we.get(rn.__renderTarget);ue.bindFramebuffer(V.READ_FRAMEBUFFER,hn.__webglFramebuffer),ue.bindFramebuffer(V.DRAW_FRAMEBUFFER,yc.__webglFramebuffer);for(let Fi=0;Fi<Ye;Fi++)Pt&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,we.get(I).__webglTexture,j,Qe+Fi),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,we.get(K).__webglTexture,Ue,Nt+Fi)),V.blitFramebuffer(nt,it,Ge,Ke,ft,Mt,Ge,Ke,V.DEPTH_BUFFER_BIT,V.NEAREST);ue.bindFramebuffer(V.READ_FRAMEBUFFER,null),ue.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(j!==0||I.isRenderTargetTexture||we.has(I)){let Rn=we.get(I),rn=we.get(K);ue.bindFramebuffer(V.READ_FRAMEBUFFER,_t),ue.bindFramebuffer(V.DRAW_FRAMEBUFFER,un);for(let hn=0;hn<Ye;hn++)Pt?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Rn.__webglTexture,j,Qe+hn):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Rn.__webglTexture,j),An?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,rn.__webglTexture,Ue,Nt+hn):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,rn.__webglTexture,Ue),j!==0?V.blitFramebuffer(nt,it,Ge,Ke,ft,Mt,Ge,Ke,V.COLOR_BUFFER_BIT,V.NEAREST):An?V.copyTexSubImage3D(It,Ue,ft,Mt,Nt+hn,nt,it,Ge,Ke):V.copyTexSubImage2D(It,Ue,ft,Mt,nt,it,Ge,Ke);ue.bindFramebuffer(V.READ_FRAMEBUFFER,null),ue.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else An?I.isDataTexture||I.isData3DTexture?V.texSubImage3D(It,Ue,ft,Mt,Nt,Ge,Ke,Ye,St,et,Ct.data):K.isCompressedArrayTexture?V.compressedTexSubImage3D(It,Ue,ft,Mt,Nt,Ge,Ke,Ye,St,Ct.data):V.texSubImage3D(It,Ue,ft,Mt,Nt,Ge,Ke,Ye,St,et,Ct):I.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Ue,ft,Mt,Ge,Ke,St,et,Ct.data):I.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Ue,ft,Mt,Ct.width,Ct.height,St,Ct.data):V.texSubImage2D(V.TEXTURE_2D,Ue,ft,Mt,Ge,Ke,St,et,Ct);V.pixelStorei(V.UNPACK_ROW_LENGTH,xt),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,vn),V.pixelStorei(V.UNPACK_SKIP_PIXELS,ps),V.pixelStorei(V.UNPACK_SKIP_ROWS,yn),V.pixelStorei(V.UNPACK_SKIP_IMAGES,hr),Ue===0&&K.generateMipmaps&&V.generateMipmap(It),ue.unbindTexture()},this.initRenderTarget=function(I){we.get(I).__webglFramebuffer===void 0&&be.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?be.setTextureCube(I,0):I.isData3DTexture?be.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?be.setTexture2DArray(I,0):be.setTexture2D(I,0),ue.unbindTexture()},this.resetState=function(){S=0,A=0,U=null,ue.reset(),J.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}};var Sx=`varying vec2 st;
void main(){ st=uv; gl_Position=vec4(position.xy,0.,1.); }`,Wf=`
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
`,wx=Wf+`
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
}`,mc=Wf+`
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
}`,Tx=`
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
}`,Ex=`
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
}`;function Xf(s){let e=s.getContext(),t=!!e.getExtension("EXT_color_buffer_float"),n=new _i(-1,1,1,-1,0,1),i=new Gt(2,2),r={depthMap:{value:null},lit:{value:null},visibility:{value:null},radiance:{value:null},pixel:{value:new Re},tap:{value:new Re},view:{value:new lt},lensShift:{value:0},quality:{value:1},glow:{value:0},delta:{value:new Re}};function o(T,L={}){return new Lt({uniforms:r,vertexShader:Sx,fragmentShader:T,defines:L,depthTest:!1,depthWrite:!1})}let a=o(wx),c=o(mc),l=o(mc,{PACK_HDR:1}),u=o(mc,{STREAM_HDR:0}),f=o(mc,{STREAM_HDR:8}),d=o(Tx),m=o(Ex),g=new pt(i,a);g.frustumCulled=!1;let x,h,p,v,M,_;function y(T,L){s.setRenderTarget(T),g.material=L,s.render(g,n)}function S(){for(let T of[x,h,p,v])T?.dispose()}function A(T,L){S(),M=T,_=L,x=new jt(T,L,{...t?{type:wn,colorSpace:Xt}:{colorSpace:Tt},depthTexture:new $i(T,L,ti)});let R=Math.min(1,Math.sqrt(96e4/(T*L))),P=Math.max(1,Math.round(T*R)),O=Math.max(1,Math.round(L*R));if(h=new jt(P,O,{depthBuffer:!1,format:Qt}),t){let W=Math.min(.25,Math.sqrt(35e4/(T*L)));p=new jt(Math.max(1,Math.round(T*W)),Math.max(1,Math.round(L*W)),{depthBuffer:!1,type:wn}),v=p.clone()}r.depthMap.value=x.depthTexture,r.lit.value=x.texture,r.visibility.value=h.texture,r.pixel.value.set(1/T,1/L),r.tap.value.set(1/P,1/O)}function U(T,L,R,P,O=!1,W){(M!==R||_!==P)&&A(R,P);let{near:q,far:X,projectionMatrix:ne}=L;if(r.lensShift.value=ne.elements[9],r.view.value.set(q*X/(X-q),X/(X-q),1/ne.elements[0],1/ne.elements[5]),s.setRenderTarget(x),s.render(T,L),r.quality.value=O?0:1,O||y(h,a),r.glow.value=0,t){y(p,d);let pe=Math.max(1,Math.max(p.width,p.height)*.004);r.radiance.value=p.texture,r.delta.value.set(pe/p.width,0),y(v,m),r.radiance.value=v.texture,r.delta.value.set(0,pe/p.height),y(p,m),r.radiance.value=p.texture,r.glow.value=.046}let ve=!1;if(t&&W?.streaming){let pe=e.isEnabled(e.DITHER);pe&&e.disable(e.DITHER);try{ve=W.stream(s.domElement,Be=>y(null,Be?f:u))}finally{pe&&e.enable(e.DITHER)}}return y(null,c),ve}async function b(){if(!t||!x)throw Error("A floating-point framebuffer is required");let T=M,L=_,R=new jt(T,L,{count:2,depthBuffer:!1});try{y(R,l),s.setRenderTarget(null);let P=Math.min(384,L),O=new Uint8Array(T*P*4),W=new Uint8Array(O.length),q=new Uint16Array(T*L*4);for(let X=0;X<L;X+=P){let ne=Math.min(L-X,P),ve=T*ne*4,pe=(Be,Ne)=>s.readRenderTargetPixelsAsync(R,0,X,T,ne,Ne.subarray(0,ve),0,Be);await Promise.all([pe(0,O),pe(1,W)]);for(let Be=0,Ne=T*X*4;Be<ve;Be+=4,Ne+=4)q[Ne]=O[Be]|O[Be+1]<<8,q[Ne+1]=O[Be+2]|O[Be+3]<<8,q[Ne+2]=W[Be]|W[Be+1]<<8,q[Ne+3]=W[Be+2]|W[Be+3]<<8}if(q[3]!==15360)throw Error("The HDR frame was incomplete");return{pixels:q,width:T,height:L}}finally{R.dispose()}}function w(){S();for(let T of[a,c,l,u,f,d,m,i])T.dispose()}return{draw:U,dispose:w,pixels:b,floating:t}}var Ax=`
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
`;function qf(s,e=()=>{}){let t=matchMedia("(dynamic-range: high)"),n="rgba16float",i=0,r=!1,o,a,c,l,u,f,d=!1;function m(){if(r)return;a&&a.style.visibility!=="hidden"&&(a.style.visibility="hidden");let _=l?"ready":"sdr";s.dataset.hdr!==_&&(s.dataset.hdr=_)}function g(){i++,d=!1,l=f=void 0,m(),u?.destroy(),c?.unconfigure(),a?.remove(),o?.destroy(),u=c=a=o=void 0}async function x(){if(r||(g(),!t.matches||!navigator.gpu))return;let _=i;try{let y=await navigator.gpu.requestAdapter();if(!y||_!==i)return;let S=await y.requestDevice();if(_!==i){S.destroy();return}o=S;let A=()=>{_===i&&g()};if(S.lost.then(A),S.addEventListener("uncapturederror",A),a=document.createElement("canvas"),a.setAttribute("aria-hidden","true"),a.style.cssText="position:absolute;inset:0;width:100%;height:100%;visibility:hidden;pointer-events:none",c=a.getContext("webgpu"),!c?.getConfiguration)return A();let U={device:o,format:n,toneMapping:{mode:"extended"},alphaMode:"opaque"};try{c.configure({...U,colorSpace:"srgb-linear"})}catch{c.configure({...U,colorSpace:"srgb"})}let b=c.getConfiguration();if(b?.toneMapping?.mode!=="extended"||b.format!==n)return A();let w=S.createShaderModule({code:Ax}),T=await S.createRenderPipelineAsync({layout:"auto",vertex:{module:w,entryPoint:"vertex"},fragment:{module:w,entryPoint:"fragment",targets:[{format:n}],constants:{linearOutput:b.colorSpace==="srgb-linear"?1:0}}});if(_!==i)return;let L=s.querySelector("canvas.viewport");if(!L)return A();L.after(a),l=T,d=typeof S.queue.copyExternalImageToTexture=="function",s.dataset.hdr="ready",e()}catch{_===i&&g()}}function h(_,y,S){if(!Number.isInteger(_)||!Number.isInteger(y)||Math.min(_,y)<1||Math.max(_,y)>o.limits.maxTextureDimension2D)throw Error("Invalid HDR frame size");u&&a.width===_&&a.height===y&&u.depthOrArrayLayers===S||(u?.destroy(),a.width=_,a.height=y,u=o.createTexture({size:[_,y,S],format:S===2?"rgba8unorm":n,usage:GPUTextureUsage.COPY_DST|GPUTextureUsage.TEXTURE_BINDING|(S===2?GPUTextureUsage.RENDER_ATTACHMENT:0)}),f=o.createBindGroup({layout:l.getBindGroupLayout(0),entries:[{binding:0,resource:u.createView({dimension:"2d-array"})}]}))}function p(){let _=o.createCommandEncoder(),y=_.beginRenderPass({colorAttachments:[{view:c.getCurrentTexture().createView(),loadOp:"clear",storeOp:"store",clearValue:[0,0,0,1]}]});return y.setPipeline(l),y.setBindGroup(0,f),y.draw(3),y.end(),o.queue.submit([_.finish()]),a.style.visibility!=="visible"&&(a.style.visibility="visible"),s.dataset.hdr!=="on"&&(s.dataset.hdr="on"),!0}function v(_,y){if(!l||r||!d)return!1;try{let{width:S,height:A}=_;h(S,A,2);for(let U=0;U<2;U++)y(U),o.queue.copyExternalImageToTexture({source:_},{texture:u,origin:[0,0,U],colorSpace:"srgb"},[S,A]);return p()}catch{return d=!1,m(),!1}}function M({pixels:_,width:y,height:S}){if(!l||r)return!1;if(!(_ instanceof Uint16Array)||_.length!==y*S*4)return m(),!1;try{return h(y,S,1),o.queue.writeTexture({texture:u},_,{bytesPerRow:y*8},[y,S]),p()}catch{return g(),!1}}return t.addEventListener("change",x),window.addEventListener("resize",m),x(),{present:M,stream:v,hide:m,get streaming(){return!!l&&d},get enabled(){return!!l},destroy(){r||(t.removeEventListener("change",x),window.removeEventListener("resize",m),g(),r=!0)}}}function Rx(){let s=new Float64Array(65536);for(let i=0;i<31744;++i){let r=i>>10,o=i&1023;s[i]=203*(r?(1024+o)*2**(r-25):o*2**-24),s[i+32768]=-s[i]}let e=16384,t=new Float64Array(e+2);for(let i=0;i<=e;++i){let r=((i/e)**4*1e3/1e4)**.1593017578125;t[i]=65535*((3424/4096+2413/128*r)/(1+2392/128*r))**(2523/32)}function n(i){let r=e*Math.sqrt(Math.sqrt(i/1e3)),o=Math.floor(r);return Math.round(t[o]+(t[o+1]-t[o])*(r-o))}return{light:s,code:n}}var Jl=new Uint32Array(256);for(let s=0;s<256;++s){let e=s;for(let t=0;t<8;++t)e=e&1?3988292384^e>>>1:e>>>1;Jl[s]=e}function or(s,e=new Uint8Array){let t=new Uint8Array(8);new DataView(t.buffer).setUint32(0,e.length);for(let r=0;r<4;++r)t[4+r]=s.charCodeAt(r);let n=4294967295;for(let r=4;r<8;++r)n=Jl[(n^t[r])&255]^n>>>8;for(let r=0;r<e.length;++r)n=Jl[(n^e[r])&255]^n>>>8;let i=new Uint8Array(4);return new DataView(i.buffer).setUint32(0,~n),new Blob([t,e,i])}async function Yf({pixels:s,width:e,height:t}){if(!(s instanceof Uint16Array)||!Number.isSafeInteger(e)||e<1||!Number.isSafeInteger(t)||t<1||s.length!==e*t*4)throw new Error("Expected an RGBA16F image");let n=new CompressionStream("deflate"),{light:i,code:r}=Rx(),o=1+e*6,a=t,c=0,l=0,u=performance.now(),d=new ReadableStream({async pull(v){performance.now()-u>8&&(await new Promise(S=>setTimeout(S,0)),u=performance.now());let M=Math.min(8,a),_=new Uint8Array(M*o),y=0;for(let S=0;S<M;++S){let A=--a*e*4,U=0,b=0,w=0;_[y++]=1;for(let T=0;T<e;++T,A+=4){let L=i[s[A]],R=i[s[A+1]],P=i[s[A+2]],O=Math.max(0,Math.min(1e3,.627403895935*L+.329283038378*R+.043313065687*P)),W=Math.max(0,Math.min(1e3,.069097289358*L+.919540395075*R+.011362315567*P)),q=Math.max(0,Math.min(1e3,.016391438875*L+.088013307877*R+.895595253248*P)),X=.262700212011*O+.677998071519*W+.05930171647*q;l=Math.max(l,X),c+=X;let ne=r(O),ve=r(W),pe=r(q);_[y++]=(ne>>>8)-(U>>>8),_[y++]=ne-U,_[y++]=(ve>>>8)-(b>>>8),_[y++]=ve-b,_[y++]=(pe>>>8)-(w>>>8),_[y++]=pe-w,U=ne,b=ve,w=pe}}v.enqueue(_),a||v.close()}}).pipeThrough(n).getReader(),m=[];for(;;){let{done:v,value:M}=await d.read();if(v)break;M.length&&m.push(or("IDAT",M))}let g=new DataView(new ArrayBuffer(13));g.setUint32(0,e),g.setUint32(4,t),g.setUint8(8,16),g.setUint8(9,2);let x=new DataView(new ArrayBuffer(24));[35400,14600,8500,39850,6550,2300,15635,16450].forEach((v,M)=>x.setUint16(2*M,v)),x.setUint32(16,1e3*1e4),x.setUint32(20,0);let p=new DataView(new ArrayBuffer(8));return p.setUint32(0,Math.round(l*1e4)),p.setUint32(4,Math.round(c*1e4/(e*t))),new Blob([Uint8Array.of(137,80,78,71,13,10,26,10),or("IHDR",new Uint8Array(g.buffer)),or("cICP",Uint8Array.of(9,16,0,1)),or("mDCV",new Uint8Array(x.buffer)),or("cLLI",new Uint8Array(p.buffer)),...m,or("IEND")],{type:"image/png"})}function Zf(s,e,t,n){let i=new pn(1,1,1),r=[];function o(a,c){let l=new Wt;l.name="Recessed door",e.add(l);function u(g,x,h,p,v,M,_){let y=new pt(i,t(g));y.position.set(x,h,p),y.scale.set(v,M,_),y.receiveShadow=!0,l.add(y)}let f=c>5;u("darkwood",0,1.169,0,1.067,2.278,.042);for(let g of[-1,1])u(f?"wood":"darkwood",-.078,1.17,g*.022,.903,2.271,.012),u("wood",.458,1.17,g*.022,.139,2.271,.012),u("brass",.38,1.17,g*.027,.006,2.271,.004),u("brass",.458,1.084,g*.03,.046,.235,.008),u("trim",.458,1.084,g*.034,.032,.214,.003),u("brass",.47,1.084,g*.036,.006,.204,.002);l.position.set(a,0,c);let[d,m]=n(a,c);r.push({group:l,centre:a,X:d,Z:m})}return s.userData.moveDoors=a=>{let c=0;for(let{group:l,centre:u,X:f,Z:d}of r){let m=Math.max(0,Math.abs(a.x-f)-.3),g=Math.hypot(3.4*m,a.z-d),x=Math.max(0,Math.min(1,(1.52-g)/.85)),h=x*x*(3-2*x)*1.106;x===1&&c++,l.position.x!==u-h&&(l.visible=x<1,l.position.x=u-h,l.updateMatrixWorld(!0))}return c},o}var Cx={view:{plan:"A1",style:"titan",name:"Titan Hideaway",level:42,credit:"LMC Architects",story:"https://www.lodhagroup.com/blogs/design-and-architecture/contemporary-lodha-home-fluid-spaces-interior-design",film:"https://www.youtube.com/watch?v=iGA30b4hh9M",palette:["#e3c4a7","#795440","#faf9f6","#8ea4ba","#435d7b","#c4a273","#faf8f5","#d5d4d2"],velvet:"#708ba7"},crest:{plan:"E1",style:"rawat",name:"World Crest",level:30,credit:"Asumi Rawat",story:"https://www.architecturaldigest.in/content/mumbai-4bhk-highrise-apartment-designed-asumi-rawat/",palette:["#f0d6ae","#845a40","#fffcf4","#adcad8","#305071","#d5ae6f","#fffdf9","#eeeae4"],velvet:"#206065"},one:{plan:"N1",style:"contours",name:"House of Contours",level:51,credit:"Shimona Bhansali",story:"https://www.lodhagroup.com/blogs/design-and-architecture/spectacular-spaces-house-of-contours-at-lodha-ciel",film:"https://www.youtube.com/watch?v=IdTJl1jaCjY",palette:["#e6c2a0","#815342","#fff1d8","#8b9071","#b76642","#bc9362","#fff5e9","#f3dfc8"],velvet:"#c98062"}};function Kf(s,e){let t=Cx[s];return t?.plan===e?.code&&e?.beds===4?t:null}function Ix(){let s=new Xs;s.moveTo(-.62,-.16),s.bezierCurveTo(-.71,.11,-.51,.43,-.22,.446),s.bezierCurveTo(.065,.47,.61,.28,.65,.021),s.bezierCurveTo(.715,-.3,.37,-.39,.047,-.419),s.bezierCurveTo(-.313,-.454,-.573,-.343,-.62,-.16);let e=new Kr(s,{depth:.032,bevelThickness:.008,bevelSize:.007,bevelSegments:4,curveSegments:20});e.rotateX(-Math.PI/2),e.center(),e.computeBoundingBox();let t=e.boundingBox.getSize(new z);return e.scale(1/t.x,1/t.y,1/t.z)}function Jf({mid:s,registerShape:e,mesh:t,block:n,cyl:i,shade:r,ceramic:o,plate:a,porcelain:c,steel:l,titan:u}){e("pebble",Ix()),t("pebble","wood",s,.424,7.96,1.32,.053,.825,.09),t("pebble",u?"stone":"marble",s,.45,7.96,1.266,.01,.776,.09),r(s,7.96,1.85,1.24,.021);for(let[g,x]of[[-.426,-.14],[-.284,.242],[.412,.029]]){let h=Math.atan2(-x,g),p=.198;i("trim",s+g,.206,7.96+x,.032,.39,.032,h,p);let v=s+g+.038*Math.cos(h),M=7.96+x-.038*Math.sin(h);i("brass",v,.042,M,.034,.048,.034,h,p),i("brass",s+g-.037*Math.cos(h),.391,7.96+x+.037*Math.sin(h),.061,.022,.061),r(v,M,.194,.194,.023)}n(s,7.96,1.246,.787,.12);let d=s-.727,m=7.96-.193;i("darkwood",d,.299,m,.578,.044,.578),i("brass",d,.321,m,.564,.006,.564),i("wood",d,.325,m,.548,.006,.548),i("brass",d,.16,m,.047,.275,.047),i("brass",d,.029,m,.347,.02,.347),r(d,m,.74,.74,.021),n(d,m,.51,.51,.105),o(a,d-.064,.328,m,.173,.015,.173),i(c,d-.064,.383,m,.093,.082,.093),i("darkwood",d-.064,.4245,m,.084,.002,.084),t("handle",c,d-.119,.389,m,.071,.066,.066),i(l,d+.05,.335,m,.007,.139,.007,.16,0,Math.PI/2),t("orb",l,d+.063,.336,m+.076,.029,.008,.046,.16),r(d-.064,m,.229,.229,.33)}function $f({mid:s,mesh:e,registerShape:t,texture:n,titan:i,shade:r}){let o=new Gt(1,1,88,62),a=o.attributes.position,c=o.attributes.uv,l=[],u=new Xe(i?"#308688":"#d1b493"),f=new Xe("#e7ddc9"),{sin:d,cos:m,PI:g}=Math;for(let h=0;h<a.count;h++){let p=a.getX(h),v=.5-a.getY(h),M=v*.927,_=Math.min(g/2,Math.max(0,(M-.474)/.121)),y=Math.max(0,M-.474-g*.121/2),S=d(28*p+v*1.8+d(11*p))*.0135+d(67*p-v*3)*.0037,A=m(12*p+v*2)*.012,U=(.017+S)*(.93+.45*v),b=p*(.52+.106*v)+.045*d(v*4)+.094*v,w=.454+(.121+U)*m(_)-y+A*v*v-.008*d(7*v),T=9.324-Math.min(M,.474)-(.121+U)*d(_)+.034*y;a.setXYZ(h,b/.7,(w-.39)/.52,(T-9.018)/.696),c.setXY(h,p*1.33,v*2.01);let R=v>.87&&v<.903||v>.916&&v<.943||Math.abs(p)>.475?f:u,P=(.89+S*5)*(.93+.07*m(124*p));l.push(R.r*P,R.g*P,R.b*P)}o.computeVertexNormals(),o.setAttribute("color",new ot(l,3)),t("knit",o);let x=new gt({name:"print",side:Et,vertexColors:!0,map:n("linen"),normalMap:n("weave"),shininess:5,specular:725009});x.userData={fabric:1,customFabric:!0},x.normalScale.setScalar(.48),e("knit",x,s+.029,.39,9.018,.7,.52,.696),r(s+.04,9.055,.87,.602,.574);for(let h=0;h<45;h++){let p=a.count-1-h*2,v=s+.029+a.getX(p)*.7,M=.39+a.getY(p)*.52,_=9.018+a.getZ(p)*.696,y=.051+d(h*2.71)*.011;for(let S of[-1,1])e("cyl","cloth",v+S*.0025,M-y*.46,_,.0037,y,.0037,0,S*.096+.084*m(h*3.1),.041*d(h))}}function jf({w:s,k:e,kw:t,box:n,round:i,cyl:r,orb:o,mesh:a,registerShape:c,shade:l,steel:u,enamel:f,porcelain:d,ceramic:m,plate:g,bowl:x,plant:h,study:p,mirrorX:v=1,mirrorZ:M=1}){let _=Math.PI,y=(G,ee,Se,ye,Ie)=>r(u,G,ee,Se,ye,Ie,ye,0,_/2),S=new kt({color:12118268}),A=new gt({color:1118996,shininess:88,specular:6580336}),U=new gt({color:1844526,opacity:.58,transparent:!0,depthWrite:!1,specular:9210760,shininess:90});U.userData.sheen=.46,A.userData.sheen=.51;let b=p?.style==="contours"?"brass":u;function w(G,ee,Se,ye,Ie){let Pe=[63,6,91,79,102,109,125,7,127,111],je=[[0,1],[.5,.5],[.5,-.5],[0,-1],[-.5,-.5],[-.5,.5],[0,0]],V=se=>se*Ie,de=[...ye].map(se=>se===":"?.68:1.48),me=-de.reduce((se,ue)=>se+ue,0)/2;for(let se=0;se<ye.length;se++){let ue=ye[se],Ae=me+de[se]/2,we=(be,Ze,$e,F)=>n(S,G,ee+V(Ze),Se+V(be+Ae)*v*M,.0016,V(F),V($e));if(ue===":")for(let be of[-1,1])we(0,be*.42,.18,.18);else je.forEach(([be,Ze],$e)=>{Pe[ue]&1<<$e&&we(be,Ze,be?.14:.85,be?.85:.14)});me+=de[se]}}let T=6.447,L=e-.327;n(f,e+.03,.519,T,.44,.742,.566);for(let G of[-1,1])n(A,L+.063,.466,T+G*.251,.155,.545,.035),n(u,L,.492,T+G*.262,.023,.699,.021);for(let G of[.182,.74])n(f,L+.05,G,T,.18,.112,.528);for(let G of[.333,.464,.595]){n(u,L+.062,G,T,.007,.007,.458);for(let ee of[-1,1])n(u,L+.112,G,T+ee*.227,.105,.007,.007)}n(U,L-.008,.451,T,.012,.402,.462);for(let G of[-1,1])n(A,L-.008,.451,T+G*.245,.013,.475,.032),n(A,L-.008,.451+G*.216,T,.013,.046,.473),n(u,L-.034,.663,T+G*.208,.046,.022,.022);r(u,L-.058,.663,T,.025,.477,.025,0,0,_/2),n(u,L-.003,.72,T,.025,.045,.515);for(let G=0;G<3;G++)n(f,L-.017,.705+.014*G,T,.004,.007,.471);n(A,L,.821,T,.027,.126,.535),w(L-.016,.822,T,"12:36",.016);for(let G of[-1,1]){let ee=T+G*.182;y(L-.028,.82,ee,.062,.033),r(f,L-.045,.82,ee,.051,.004,.051,0,_/2),n("brass",L-.048,.838,ee,.003,.015,.003);for(let Se=-5;Se<=5;Se++){let ye=Se*_/7;n(u,L-.015,.82+.042*Math.cos(ye),ee+.042*Math.sin(ye),.002,.007,.002,0,0,ye)}}n(u,e,.952,T,.535,.01,.566),n(A,e,.958,T,.528,.008,.559);for(let G of[-1,1])for(let ee of[-1,1]){let Se=e+.024+G*.112,ye=T+ee*.126,Ie=G===ee?.202:.172;a("relief",u,Se,.9625,ye,Ie,Ie,.067,0,0,_/2);for(let Pe of[0,_/2])n(u,Se,.963,ye,.025,8e-4,.0014,Pe)}for(let G=0;G<7;G++)n(u,e-.235,.963,T+(G-3)*.027,.0025,.001,.014);let R=e-.088,P=T+.126;r(f,R,.969,P,.18,.014,.18),r(u,R,1.032,P,.19,.118,.19);for(let G of[.981,1.092])r(u,R,G,P,.198,.007,.198);r(A,R,1.1,P,.19,.009,.19),o(U,R,1.102,P,.194,.048,.194),r(u,R,1.131,P,.022,.026,.022),i(f,R,1.147,P,.066,.018,.034);for(let G of[-1,1])a("handle",u,R,1.055,P+G*.105,.057,.068,.054,_/2);n(u,s-.371,1.716,T,.565,.101,.588),n(A,s-.655,1.723,T,.009,.067,.556);for(let G=0;G<5;G++)y(s-.661,1.719,T+.076+.032*G,.014,.006);for(let G=0;G<8;G++)n(f,s-.195-.031*G,1.664,T,.021,.003,.436);n("light",s-.514,1.663,T,.063,.014,.465);for(let G=0;G<6;G++)n(A,e-.365,.039+G*.0066,7.123,.01,.003,.604);w(e-.446,1.683,7.243,"04",.015),w(e-.446,1.622,7.243,"18",.012),n(S,e-.446,1.622,7.243-.03*v*M,.002,.002,.01),n(u,e-.446,1.652,7.243,.002,.001,.116);let O=5.284;for(let[G,ee]of[[4.405,O-.232],[O+.232,6.745]])n("stone",e,.919,(G+ee)/2,.699,.056,ee-G);for(let G of[-1,1])n("stone",e+G*.27725,.919,O,.1445,.056,.464),n(u,e+G*.206,.858,O,.009,.186,.47),n(u,e,.858,O+G*.232,.411,.186,.007),n(u,e+G*.21,.95,O,.02,.006,.482),n(u,e,.95,O+G*.235,.403,.006,.015);n(u,e,.762,O,.407,.012,.461),r(f,e+.067,.77,O,.096,.007,.096),r(u,e+.067,.774,O,.081,.004,.081);for(let G=0;G<12;G++){let ee=2*_*G/12;n(f,e+.067+.029*Math.sin(ee),.7763,O+.029*Math.cos(ee),.005,9e-4,.017,ee)}let W=p?.style==="rawat"?"#e8dfd1":p?.style==="titan"?"#657787":"wood";n(W,e-.263,.503,O,.046,.767,.574),n("brass",e-.312,.832,O,.054,.014,.3);let q=e+.252;r(b,q,.955,O,.071,.016,.071),r(b,q,1.034,O,.049,.151,.049);let X=new Kn([[.106,0],[.227,0],[.295,-.017],[.326,-.057],[.336,-.104],[.323,-.154],[.285,-.193],[.239,-.2]].map(([G,ee])=>new z((ee+.1)/.357,G/.357-.5,0)));c("spout",new di(X,30,.012/.357,12)),a("spout",b,q-.1,.947+.1785,O,.357,.357,.357),r(b,q-.2,1.174,O,.034,.058,.034),r(f,q-.2,1.144,O,.029,.004,.029),r(b,q,1.041,O+.032,.04,.048,.04,0,0,_/2),r(b,q-.016,1.084,O+.053,.01,.11,.01,0,.35);for(let G of[4.69,6.022]){i(d,e+.29,1.263,G,.012,.091,.135);for(let ee of[-.031,.031])for(let[Se,ye]of[[.014,0],[-.011,-.012],[-.011,.012]])r(f,e+.282,1.263+Se,G+ee+ye,.007,.005,.007,0,_/2)}h(e+.05,4.619,.49,.948),r(f,e-.044,1.016,4.84,.079,.138,.079),r("brass",e-.044,1.103,4.84,.025,.041,.025),n("brass",e-.044,1.124,4.87,.013,.013,.074),l(e-.044,4.84,.139,.139,.949),i("wood",e+.212,1.14,5.791,.035,.392,.335,0,-.142),i("wood",e+.236,1.367,5.791,.03,.126,.058,0,-.142),r(f,e+.219,1.401,5.791,.022,.002,.022,0,_/2);for(let G=0;G<3;G++){let ee=5.642+G*.148,Se=[.165,.205,.228][G],ye=e-.051+.014*Math.sin(G*3.71);l(ye,ee,.207,.207,.949),r(d,ye,.947+Se/2,ee,.115,Se,.115),r("wood",ye,.957+Se,ee,.118,.02,.118),r("brass",ye,.973+Se,ee,.036,.014,.036),r("brass",ye,.972,ee,.116,.004,.116)}if(t<=3)return;let ne=s-2.452,ve=ne-.032,pe=6.395;l(ne,6.39,.566,.343,.962),l(ve,pe,.193,.196,.988),m(g,ve,.987,pe,.175,.012,.175),m(x,ve,.993,pe,.098,.092,.098),a("handle",d,ve,1.043,pe+.053,.062,.059,.06,_/2),r("#87401d",ve,1.074,pe,.09,.003,.09),r("#ca8752",ve,1.076,pe,.083,.002,.083);for(let G=0;G<5;G++)for(let ee of[-1,1])a("leaf",d,ve+.015-.007*G,1.077,pe+ee*.009,.014+G*.004,7e-4,.008,-ee*.58);r(u,ne+.094,1,6.371,.005,.163,.005,0,0,_/2),o(u,ne+.094,1,6.458,.03,.009,.048);let Be=new Gt(1,1,38,54),Ne=Be.attributes.position,Je=[];for(let G=0;G<Ne.count;G++){let ee=Ne.getX(G),Se=.5-Ne.getY(G),ye=Se*.596,Ie=Math.sin(22*ee+.17*Math.sin(Se*8))*.006+Math.sin(48*ee+1.3)*.002,Pe=Math.max(0,Math.min(_/2,(ye-.266)/.023)),je=.025+Ie,V=.266-Math.min(.266,ye)-Math.sin(Pe)*je,de=Math.cos(Pe)*je-Math.max(0,ye-.266-.023*_/2)*(1-.024*Math.cos(21*ee));Ne.setXYZ(G,V/.33-.36,de/.36+.356,ee);let se=[3,6,32,35].includes(G%39)?[.026,.08,.125]:[.97,.887,.773],ue=Se<.04||Se>.96||Math.abs(ee)>.476?.76:1;Je.push(...se.map(Ae=>Ae*ue))}Be.computeVertexNormals(),Be.setAttribute("color",new ot(Je,3)),c("teaTowel",Be);let ze=new gt({vertexColors:!0,side:Et,shininess:4});ze.userData={fabric:1,customFabric:!0},a("teaTowel",ze,ne-.405+.36*.33,.945-.356*.36,5.66,.33,.36,.226),l(ne-.286,5.66,.38,.312,.962)}var ho=new z;function Nn(s,e,t,n,i,r){let o=2*Math.PI*i/4,a=Math.max(r-2*i,0),c=Math.PI/4;ho.copy(e),ho[n]=0,ho.normalize();let l=.5*o/(o+a),u=1-ho.angleTo(s)/c;return Math.sign(ho[t])===1?u*l:a/(o+a)+l+l*(1-u)}var ar=class s extends pn{constructor(e=1,t=1,n=1,i=2,r=.1){let o=i*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new z,l=new z,u=new z(e,t,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,d=this.attributes.normal.array,m=this.attributes.uv.array,g=f.length/6,x=new z,h=.5/o;for(let p=0,v=0;p<f.length;p+=3,v+=2)switch(c.fromArray(f,p),l.copy(c),l.x-=Math.sign(l.x)*h,l.y-=Math.sign(l.y)*h,l.z-=Math.sign(l.z)*h,l.normalize(),f[p+0]=u.x*Math.sign(c.x)+l.x*r,f[p+1]=u.y*Math.sign(c.y)+l.y*r,f[p+2]=u.z*Math.sign(c.z)+l.z*r,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/g)){case 0:x.set(1,0,0),m[v+0]=Nn(x,l,"z","y",r,n),m[v+1]=1-Nn(x,l,"y","z",r,t);break;case 1:x.set(-1,0,0),m[v+0]=1-Nn(x,l,"z","y",r,n),m[v+1]=1-Nn(x,l,"y","z",r,t);break;case 2:x.set(0,1,0),m[v+0]=1-Nn(x,l,"x","z",r,e),m[v+1]=Nn(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),m[v+0]=1-Nn(x,l,"x","z",r,e),m[v+1]=1-Nn(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),m[v+0]=1-Nn(x,l,"x","y",r,e),m[v+1]=1-Nn(x,l,"y","x",r,t);break;case 5:x.set(0,0,-1),m[v+0]=Nn(x,l,"x","y",r,e),m[v+1]=1-Nn(x,l,"y","x",r,t);break}}static fromJSON(e){return new s(e.width,e.height,e.depth,e.segments,e.radius)}};function Qf(s,e,t,n){let i=[[e>16?4.92:3.51,1.38,7.22],[e-1.4,1.49,5.84],[3.65,1.54,2.35]],r={sittingMap:{value:null},cookingMap:{value:null},suiteMap:{value:null},planWidth:{value:e},captured:{value:!1}},o=[],a=["sittingMap","cookingMap","suiteMap"];function c(){for(let u of a)r[u].value=null;r.captured.value=!1;for(let u of o)u.dispose();o.length=0}function l(u){if(r.captured.value)return;let f=u.getRenderTarget();try{for(let[d,m,g]of i){let[x,h]=t(d,g),p=new Fs(n?128:64,{type:wn,generateMipmaps:!0,minFilter:ln});o.push(p);let v=new Ns(.045,125,p);v.position.set(x,m,h),v.update(u,s)}a.forEach((d,m)=>{r[d].value=o[m].texture}),r.captured.value=!0}catch(d){c(),console.warn("Room reflections unavailable",d)}finally{u.setRenderTarget(f)}}return{uniforms:r,bake:l,reset:c}}var ed=`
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
`,td=`
  if (captured && surface.w>.065 && surface.y<.5) {
    float roughness=clamp(1.-surface.w*1.55,.105,.86);
    float lod=1. + roughness*4.8;
    vec3 radiance=roomSample(localPoint,refl,lod);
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
`;function nd(s,e,t,n,i,r,o){let a=Math.floor(s/2),c=Math.floor(e/2),l=Math.floor(t/2),u=a*c,f=u*l,d=2/n,m=new Uint8ClampedArray(4*f),g=new Float32Array(f),x=new Float32Array(f),h=L=>(L+.5)*d-.5,p=L=>Math.round((L+.5)/d);for(let L=0;L<l;L++)for(let R=0;R<c;R++){let P=2*s*(R+e*L),O=a*R+u*L;for(let W=0;W<a;W++,P+=2,O++){let q=P+s*e,X=(i[P]+i[P+1+s]+i[q+1]+i[q+s])/1020;g[O]=Math.max(.04,1-1.45*X),m[O*4+2]=255*X}}function v(L,R,P,O,W,q){for(let X=1;X<R-1;X++){let ne=Math.exp(-.128*X*d);for(let ve=1;ve<P-1;ve++){let pe=h(ve);if(!(L===0?pe>4&&pe<10:pe>0))continue;let Ne=X*O+ve*W+a;for(let Je=1;Je<c-1;Je++,Ne+=a){let ze=Ne-O,G=X===1?h(Je)>q&&h(Je)<3.1?1:0:.36*x[ze]+.16*(x[ze-a]+x[ze+a]+x[ze-W]+x[ze+W]);m[Ne*4+L]=255*ne*G,x[Ne]=G*g[Ne]}}}x.fill(0)}v(0,a,l,1,u,0),v(1,l,a,u,1,.5);let M=new Float32Array(f),_=o.y/-o.x,y=o.z/o.x;for(let L=1;L<a-1;L++){let R=h(L);if(!(R<0))for(let P=1;P<l-1;P++){let O=h(P);if(O<0)continue;let W=R*y<O;if(W&&O-R*y<4)continue;let q=W?R:O/y;for(let X=1;X<c-1;X++){let ne=h(X);if(ne<-.18)continue;let ve=ne+q*_;if(ve>3.1)break;if(!W&&ve<.5)continue;let pe=L+a*X+u*P,Be=pe-1,Ne=q<d?1:(1-y)*((1-_)*x[Be]+_*x[Be+a])+y*((1-_)*x[Be-u]+_*x[Be-u+a]),Je=Ne*(1-g[pe]);x[pe]=Ne-Je,M[Be+a]+=Je*(ne<.31?1:.56)}}}let S=new Float32Array(f),A=M,U=x;U.fill(0);for(let L=0;L<9;L++){for(let P=1;P<l-1;P++){let O=u*(P+1)-a;for(let W=P*u+a;W<O;W++){let q=A[W-1]+A[W+1]+A[W-a]+A[W+a]+A[W-u]+A[W+u],X=(.16*A[W]+.14*q)*(.46+.54*g[W]);U[W]=X,L>=2&&(S[W]+=X)}}let R=A;A=U,U=R}for(let L=0;L<f;L++)m[L*4+3]=Math.min(51,S[L]*49);let b=new zt,w=new zt(new z(-.5,-.5,-.5),new z(.5,.5,.5));for(let{mat:L,shape:R,matrices:P}of r.values()){let O=L.name==="opal";if(!(!O&&L.name!=="light"))for(let W of P){b.copy(w).applyMatrix4(W);let{min:q,max:X}=b,ne=Math.max(X.x-q.x,X.z-q.z,X.y-q.y)>.43,ve=!O&&R==="cyl"&&q.y>3;if(!ne&&!ve&&!O)continue;let pe=ne?1.52:ve?2.38:1.64,Be=ne?2.23:ve?.58:1.42,Ne=Math.max(0,p(q.x-pe)),Je=Math.min(a,p(X.x+pe)),ze=Math.max(0,p(q.y-pe)),G=Math.min(c,p(X.y+pe)),ee=Math.max(0,p(q.z-pe)),Se=Math.min(l,p(X.z+pe));for(let ye=ee;ye<Se;ye++){let Ie=Math.max(q.z-h(ye),h(ye)-X.z,0);for(let Pe=ze;Pe<G;Pe++){let je=Math.max(q.y-h(Pe),h(Pe)-X.y,0),V=je*je+Ie*Ie;if(V>=pe*pe)continue;let me=(ve||ne&&X.y-q.y<.1&&(q.y>2.7||q.y<1.86))&&h(Pe)>X.y?.06:1;for(let se=Ne;se<Je;se++){let ue=Math.max(q.x-h(se),h(se)-X.x,0),Ae=ue*ue+V,we=Math.max(0,1-Ae/(pe*pe)),be=1+Ae*(ne?16:ve?2.7:6),Ze=ve?Math.min(1,je*je/(Ae+.003)):1;m[(se+a*Pe+u*ye)*4+3]+=81*Be*me*we*we*Ze*Ze/be}}}}}let T=new Di(new Uint8Array(m.buffer),a,c,l);return T.minFilter=T.magFilter=Bt,T.unpackAlignment=1,T.needsUpdate=!0,{texture:T,scale:new z(1/(d*a),1/(d*c),1/(d*l))}}function Px(s,e,t,n,i,r){let o=Math.min(12,176/(Math.max(s,e)+1)),a=Math.ceil((s+1)*o),c=Math.ceil((e+1)*o),l=Math.ceil(5.7*o),u=a*l,f=new Uint8Array(u*c),d=new Uint8Array(f.length),m=new z(o/a,o/l,o/c),g=new zt,x=new zt(new z(-.5,-.5,-.5),new z(.5,.5,.5)),h=_=>Math.round((_+.5)*o);for(let{shape:_,mat:y,matrices:S}of t.values()){if(_==="leaf"||y.transparent||y.isMeshBasicMaterial)continue;let A=y.userData?.customFabric?_.startsWith("quilt")?48:94:_==="cushion"||_==="pot"||_==="drape"||_==="orb"?128:_==="proxy"?182:255;for(let U of S){g.copy(x).applyMatrix4(U);let{min:b,max:w}=g;if((w.x-b.x)*(w.z-b.z)*(w.y-b.y)<.0012)continue;let T=Math.max(0,h(b.x)),L=Math.min(a,h(w.x)),R=Math.max(0,h(b.y)),P=Math.min(l,h(w.y)),O=Math.max(0,h(b.z)),W=Math.min(c,h(w.z));if(!(T>=L))for(let q=O;q<W;q++)for(let X=R;X<P;X++){let ne=X*a+q*u;f.fill(A,ne+T,ne+L)}}}function p(_,y,S){let A=_.length-2*S;for(let U=S*2;U<A;U++)y[U]=_[U-2*S]+4*_[U-S]+6*_[U]+4*_[U+S]+_[U+2*S]+8>>4}p(f,d,1),p(d,f,a),p(f,d,u);let v=d;if(n.length){v=new Uint8ClampedArray(f.length*4),v.fill(128);for(let _=0;_<f.length;_++)v[_*4]=d[_];for(let{x:_,y,z:S,k:A,range:U}of n){let b=Math.min(3.8,U),w=Math.max(0,h(_-b)),T=Math.min(a,h(_+b)),L=Math.max(0,h(S-b)),R=Math.min(c,h(S+b)),P=64*.6*A/Math.PI;for(let O=L;O<R;O++){let W=S+.5-(O+.5)/o;for(let q=0;q<l;q++){let X=y+.5-(q+.5)/o,ne=X*X+W*W+.11;if(ne>=b*b)continue;let ve=(O*u+q*a+w)*4;for(let pe=w;pe<T;pe++,ve+=4){let Be=_+.5-(pe+.5)/o,Ne=Be*Be+ne;if(Ne>=b*b)continue;let Je=1-Ne*Ne/b**4,ze=P*Je*Je/(Ne*Math.sqrt(Ne));v[ve+1]+=Be*ze,v[ve+2]+=X*ze,v[ve+3]+=W*ze}}}}}let M=new Di(new Uint8Array(v.buffer),a,l,c);return M.format=n.length?Qt:er,M.minFilter=M.magFilter=Bt,M.unpackAlignment=1,M.needsUpdate=!0,{texture:M,scale:m,light:i&&nd(a,l,c,o,d,t,r)}}function Dx(s,e,t,n,i=!1){let{fabric:r,panel:o,pitch:a,micro:c}=s.userData,l=s.userData.sheen??(n&&s.shininess>35?.2:0),u=e.probes&&l>.065&&!o;s.onBeforeCompile=f=>{u&&(Object.assign(f.uniforms,e.probes.uniforms),f.uniforms.metal={value:s.userData.metal||0}),f.uniforms.contactMap={value:e.texture},f.uniforms.volumeScale={value:e.scale},f.uniforms.mirror={value:t},f.uniforms.planOrigin={value:e.origin},e.light&&(f.uniforms.apertureMap={value:e.light.texture},f.uniforms.apertureScale={value:e.light.scale}),c&&(f.uniforms.microMap={value:c}),f.uniforms.surface={value:new lt(r||0,o||0,a||1,l||0)};let d=`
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
      ${u?ed:""}
      ${n?"uniform highp sampler3D apertureMap; uniform vec3 apertureScale;":""}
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
      ${u?td:""}
      // Keep linear radiance intact until the display or export transform.
      `:""}
      #include <opaque_fragment>
    `)},s.customProgramCacheKey=()=>(n?"world-interior":"base-interior")+(i?"-uv":"")+(s.userData.slate?"-slate":"")+(u?"-reflection":"")+(c?"-grain":"")+(r?"-soft":"")}function cr(s,e,t,n,i){let r=new Wt;s.add(r);let{u:o,media:a}=n,c=o&&n.estate,l=c&&o.style,u=n.study,f=o?.sides[0]==="east"?-1:1,d=o?.sides[1]==="south"?-1:1;r.scale.set(f,1,d),r.position.set(f<0?e:0,0,d<0?t:0);let m=(C,H)=>[f<0?e-C:C,d<0?t-H:H],g={},x=[],h=new Map,p=new Map,v=new Map,M=new At,_={box:new pn,round:new ar(1,1,1,c?2:3,.18),cushion:new pn(1,1,1,20,20,2),orb:new Ln(.5,32,18),cyl:new Zn(.5,.5,1,c?24:32),pot:new Zn(.5,.36,1,32),leaf:new Ln(.5,8,7)};if(c){let C=_.drape=new pn(1,1,1,1,6,66),H=C.attributes.position;for(let N=0;N<H.count;N++){let[Y,Z,ce]=[H.getX(N),H.getY(N),H.getZ(N)],fe=.5-Z,oe=11*Math.PI*ce+.24*Math.sin(21*ce+fe*2),_e=.33*Math.cos(oe)+.075*Math.cos(2*oe+.7);H.setXYZ(N,Y*.08+_e*(.85+fe*.26),Z+.004*fe*fe*Math.sin(oe),ce*(.86+fe*.14))}C.computeVertexNormals()}let y=_.cushion.attributes.position;for(let C=0;C<y.count;C++){let H=y.getX(C),N=y.getY(C),Y=y.getZ(C),Z=1-4*H*H,ce=1-4*N*N,fe=.07*(1-Z*ce)*(Math.sin(36*H+8*N)*Z+Math.sin(30*N+5*H)*ce),oe=.11+.89*Math.pow(Z*ce,.49);y.setXYZ(C,H*(1-.095*ce),N*(1-.103*Z),Y*oe*(1+fe))}_.cushion.computeVertexNormals();let S=_.leaf.attributes.position;for(let C=0;C<S.count;C++){let H=S.getX(C),N=S.getY(C),Y=S.getZ(C);S.setXYZ(C,H*(.98-.45*N),N,Y+1.3*Math.abs(H)+2.7*N*N-.4)}_.leaf.computeVertexNormals();function A(C,H=a[C]?.file){var N;if(!p.has(C)){let Y=C==="weave"||C==="grain",Z=n.ultra?4096:1536,ce=c&&(C==="stone"||C==="marble");ce&&(H="media/light/"+(C==="stone"?"calacatta":"noir")+"-"+Z+".webp"),(Y||c&&C==="linen")&&(H="media/light/"+C+".webp");let fe=(N=s.userData).mapsPending||(N.mapsPending=[]),oe;fe.push(new Promise(ke=>{oe=ke}));let _e=()=>{oe(),i()},Le=new xi().load(H,_e,void 0,_e);Le.colorSpace=Y?Tn:Tt,Le.anisotropy=Y?2:n.ultra?8:4,["oak","linen","marble","stone"].includes(C)&&(Le.wrapS=Le.wrapT=Pi),["plaster","veneer","planks"].includes(C)&&(Le.wrapS=Le.wrapT=an),(Y||ce||c&&C==="linen")&&(Le.wrapS=Le.wrapT=an),p.set(C,Le)}return p.get(C)}let U=a.veneer?"veneer":"oak",b={wood:[a.veneer?"#e2c5b1":"#f6eee4",U,1.84,.115],darkwood:["#896248",U,1.84,.09],floorboards:["#f5ece5",a.planks?"planks":"oak",2.75,.15],stone:["#f7f6f5","stone",2.35,.16],marble:["#f9f3ee","marble",1.45,.25],cloth:["#fffaf5","linen",.68],sage:["#91a992","linen",.68],rust:["#cd7148","linen",.68],brass:["#b38b57",null,1,.68],white:["#f1eeeb",a.plaster?"plaster":null,2.3],trim:["#2e2928",null,1,.12],glass:["#95bdca",null,1,.68]};if(c){let C={one:["#c5a28d","#724b3c","#fbf6ed","#607676","#c18b4e","#c9a35e","#fff8ed","#efe8e0"],view:["#fff1de","#9e846f","#f7fcff","#668ca6","#465474","#bca47d","#f1f6fa","#e2eef7"],crest:["#d0bfa7","#584841","#fff6e4","#548972","#c97054","#bf8354","#f6efe0","#f3e9da"],sand:["#fae6cd","#805846","#fff6e6","#968775","#c5714b","#c69f6c","#fff8ed","#f7ede0"],jade:["#ba9b86","#694c3c","#fff5e9","#528674","#cd9c5d","#bc9563","#f4f6ef","#f4f4ee"],umber:["#a08377","#513a31","#f2e4d9","#b59879","#b25d3d","#c38f67","#f8efe6","#e6dcd3"]},H=u?.palette||C[l]||C[c.tower]||C.one;["wood","darkwood","cloth","sage","rust","brass","white","stone"].forEach((N,Y)=>{b[N][0]=H[Y]}),b.stone[3]=.26,b.marble[3]=.4,b.marble[2]=2.05,b.stone[2]=2.92,b.velvet=[u?.velvet||{sand:"#fff7e8",jade:"#316456",umber:"#bd7855"}[l]||"#f4ede1","linen",.48]}b.veneer=b.wood;function w(C){if(C.isMaterial)return C;if(!h.has(C)){if(C==="opal"){let fe=new Lt({vertexShader:`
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
            }`,uniforms:{lampRadiance:{value:c?2.78:1}}});return fe.name="opal",h.set(C,fe),fe}let[H,N,Y,Z]=b[C]||[C],ce=C==="light"?new kt({color:16773063}):C==="glass"?new gt({color:H,transparent:!0,opacity:.09,depthWrite:!1,shininess:95}):new gt({color:H,map:N?A(N):null,shininess:C==="brass"?85:N==="marble"?68:N==="stone"?38:12,specular:C==="brass"?12162654:N==="linen"?526086:2432794});C==="light"&&c&&ce.color.setRGB(6.1,4.73,2.99),ce.userData={fabric:N==="linen"?1:N==="plaster"?-1:0,metal:C==="brass"?.82:0,panel:C==="glass"?1:0,pitch:Y,sheen:Z},ce.name=C,c&&(N==="linen"||N==="veneer")&&(ce.userData.micro=A(N==="linen"?"weave":"grain")),h.set(C,ce)}return h.get(C)}function T(C,H,N,Y,Z,ce,fe,oe,_e=0,Le=0,ke=0){if(ce<=0||fe<=0||oe<=0)return;let J=w(H),ge=C+J.uuid;v.has(ge)||v.set(ge,{shape:C,mat:J,matrices:[]}),M.position.set(N,Y,Z),M.rotation.set(ke,_e,Le,"YXZ"),M.scale.set(ce,fe,oe),M.updateMatrix(),v.get(ge).matrices.push(M.matrix.clone())}let L=(...C)=>T("box",...C),R=(...C)=>T("round",...C),P=(...C)=>T("cyl",...C),O=(...C)=>T("orb",...C);function W(C,H){_[C]=H}let q={isMaterial:!0,uuid:"occlusion-only"};function X(C,H,N,Y,Z,ce,fe=0){T("proxy",q,C,H,N,Y,Z,ce,fe)}function ne(C,H,N,Y,Z=.21){let[ce,fe]=m(C,H);x.push([ce-N/2-Z,fe-Y/2-Z,ce+N/2+Z,fe+Y/2+Z])}function ve(C,H,N,Y,Z,ce=-.14){let[fe,oe]=m(H,N),[_e,Le]=m(Y,Z);g[C]={x:fe,z:oe,yaw:Math.atan2(fe-_e,oe-Le),pitch:ce}}let pe=document.createElement("canvas");pe.width=pe.height=128;let Be=pe.getContext("2d"),Ne=Be.createRadialGradient(64,64,0,64,64,64);Ne.addColorStop(0,"rgba(27,18,11,.84)"),Ne.addColorStop(.58,"rgba(30,22,15,.43)"),Ne.addColorStop(1,"rgba(20,10,4,0)"),Be.fillStyle=Ne,Be.fillRect(0,0,128,128);let Je=new kt({map:new Ji(pe),color:c?0:16777215,opacity:c?.72:1,transparent:!0,depthWrite:!1});function ze(C,H,N,Y,Z=.018){L(Je,C,Z,H,N,.002,Y)}function G(C,H,N,Y,Z=2.9,ce="white"){L(ce,C,Z/2,H,N,Z,Y),ne(C,H,N,Y),L("wood",C,.062,H,N+.022,.124,Y+.022),ze(C,H,Math.max(.65,N*1.5),Math.max(.65,Y*1.5))}function ee(C,H,N,Y,Z,ce=-10){let fe=ce<0?[[0,N]]:[[0,ce-1.1],[ce+1.1,N]];for(let[oe,_e]of fe){let Le=(oe+_e)/2;L("glass",C+(Y?Le:0),Z*.5,H+(Y?0:Le),Y?_e-oe:.01,Z-.12,Y?.01:_e-oe)}for(let oe=0;oe<=Math.round(N/1.5);oe++){let _e=oe*N/Math.round(N/1.5);Math.abs(_e-ce)<.75||L("trim",C+(Y?_e:0),Z/2,H+(Y?0:_e),.058,Z,.058)}for(let oe of[.04,Z-.08,Z-.4])L("trim",C+(Y?N/2:0),oe,H+(Y?0:N/2),Y?N:.065,.065,Y?.065:N)}function Se(C,H=0,N=.83){if(c){ye();return}let Y=Object.fromEntries(C.map((ce,fe)=>["face"+fe,{value:A(ce)}]));Y.rise={value:H},Y.vertical={value:N};let Z=new pt(new Ln(58,56,28),new Lt({side:Jt,depthWrite:!1,uniforms:Y,vertexShader:`varying vec3 local;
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
       }`}));Z.position.set(e/2,1.6,t/2),Z.renderOrder=1,r.add(Z)}function ye(){let{tower:C,level:H,count:N}=c,Y=Math.min(1,Math.max(0,(H-1)/Math.max(1,N-1))),Z=o.sides[0]==="west",ce={one:-.035,view:.032,crest:-.065}[C]||0,fe=new pt(new Ln(94,42,26),new Lt({side:Jt,depthWrite:!1,uniforms:{shore:{value:A("shore","estate/images/sea-wide.webp")},urban:{value:A("cityWide","estate/images/mumbai-wide.webp")},altitude:{value:Y},shift:{value:ce},coast:{value:Z},midpoint:{value:new z(e*.5,1.6,t*.5)}},vertexShader:`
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
          }`}));fe.position.set(e*.5,1.6,t*.5),fe.renderOrder=1,r.add(fe)}let Ie=34,Pe=()=>(Ie=Ie*16807%2147483647)/2147483647;function je(C,H,N=1,Y=0){T("pot","stone",C,Y+N*.24,H,.45*N,.48*N,.45*N),P("trim",C,Y+.022*N,H,.34*N,.041*N,.34*N),P("brass",C,Y+.465*N,H,.452*N,.01*N,.452*N),P("#45301d",C,Y+.48*N,H,.43*N,.02,.43*N),ze(C,H,N*.82,N*.82,Y+.013);for(let Z=0;Z<19;Z++){let ce=Z*2.399,fe=(.08+.25*Pe())*N,oe=(.33+Pe()*.49)*N,_e=Math.cos(ce)*fe,Le=Math.sin(ce)*fe,ke=Math.atan2(fe,oe);P("#465234",C+_e*.52,Y+.47*N+oe*.52,H+Le*.52,.008*N,Math.hypot(oe,fe)*1.04,.008*N,-ce,-ke),T("leaf",["#45612e","#667d3e","#364c25","#808f53"][Z%4],C+_e,Y+.47*N+oe,H+Le,(.06+.08*Pe())*N,(.27+.23*Pe())*N,.018*N,-ce,-ke-.56*Pe(),Pe()*.35)}}function V(C,H,N=2.9,Y=2.15,Z=.28){P("brass",C,N-.018,H,.118,.036,.118),P("trim",C,(N+Y)/2,H,.012,N-Y,.012);let ce=l==="umber"?.6:l==="jade"?.275:.41,fe=Y-.08+Z*ce;P("brass",C,fe+.043,H,.048,.108,.048),P("brass",C,fe-.002,H,Z*.35,.018,Z*.35),O("opal",C,Y-.08,H,Z,Z*2*ce,Z),l==="jade"&&P("brass",C,Y-.07,H,Z*1.1,.016,Z*1.1),l==="umber"&&P("brass",C,fe-Z*.12,H,Z*.64,Z*.32,Z*.64),P("brass",C,Y-.08-Z*ce,H,Z*.15,.009,Z*.15)}function de(C,H,N,Y=.42){ze(C,H,N*1.9,N*1.9),P("darkwood",C,Y/2,H,N*.54,Y,N*.54);for(let Z=0;Z<40;Z++){let ce=Z*Math.PI/20;P("wood",C+Math.cos(ce)*N*.271,Y*.51,H+Math.sin(ce)*N*.271,.029,Y*.88,.029)}P("brass",C,.043,H,N*.57,.034,N*.57),P("marble",C,Y,H,N,.07,N),P("brass",C,Y-.035,H,N*.992,.018,N*.992),ne(C,H,N*.77,N*.77,.13),c?ze(C-N*.27,H+.02,.235,.235,Y+.037):(L("#ede1c7",C,Y+.057,H,N*.32,.04,N*.26,.26),L("trim",C,Y+.08,H,N*.325,.006,N*.265,.26),L("#b59266",C,Y+.098,H,N*.23,.03,N*.22,.1),L("trim",C,Y+.115,H,N*.237,.005,N*.224,.1),L("brass",C,Y+.118,H,N*.13,.002,N*.018,.1)),P("brass",C-N*.27,Y+.046,H+.02,N*.17,.012,N*.17),P("stone",C-N*.27,Y+.108,H+.02,N*.127,.115,N*.127),P("darkwood",C-N*.27,Y+.167,H+.02,N*.1,.004,N*.1)}function me(C,H,N=2.6,Y=1){let Z=c?"velvet":"cloth";ne(C,H,N,.94,.13),ze(C,H,N*1.55,1.8),L("darkwood",C,.13,H,N-.12,.24,.82),c&&L("brass",C,.143,H,N-.1,.019,.84),R(Z,C,.32,H,N,.32,.94),R(Z,C,.63,H+Y*.39,N,.7,.23);for(let ce of[-1,1])R(Z,C+ce*(N/2-.1),.49,H,.21,.55,.97),R(Z,C+ce*(N-.42)/4,.5,H-Y*.07,(N-.44)/2,.19,.75),R(Z,C+ce*(N-.42)/4,.78,H+Y*.21,(N-.46)/2,.54,.26,0,0,.14*Y),T("cushion",ce===1?"sage":"rust",C+ce*(N/2-.49),.78,H,.48,.465,.255,-.29*ce*Y,.23*ce,-.2*Y),(ce===1||N>2.5)&&T("cushion",c?"cloth":ce===1?"rust":"sage",C+ce*(N/2-.705),.705,H-Y*.203,.475,.312,.23,-ce*.31*Y,ce*.05,-.23*Y)}function se(C,H,N,Y,Z,ce="west",fe=0){if(L("brass",C,H,N,Y+.07,Z+.07,.052,fe),L("white",C+Math.sin(fe)*.04,H,N+Math.cos(fe)*.04,Y,Z,.036,fe),c)for(let oe of[-1,1])L("darkwood",C+oe*(Y/2+.017)*Math.cos(fe)+Math.sin(fe)*.053,H,N-oe*(Y/2+.017)*Math.sin(fe)+Math.cos(fe)*.053,.032,Z+.069,.057,fe),L("darkwood",C+Math.sin(fe)*.053,H+oe*(Z/2+.017),N+Math.cos(fe)*.053,Y,.032,.057,fe);L(c?new gt({map:A(ce),color:16775922,specular:1644564,shininess:18,name:"print"}):new kt({map:A(ce)}),C+Math.sin(fe)*.065,H,N+Math.cos(fe)*.065,Y*.91,Z*.88,.008,fe)}function ue(C,H,N){for(let Y=1.85;Y<C;Y+=2.15)for(let Z=1.4;Z<H;Z+=2.75)P("trim",Y,N-.01,Z,.13,.025,.13),P("light",Y,N-.024,Z,.095,.01,.095)}let Ae=[];function we(C,H,N,Y=6,Z=6,ce=!1){if(c&&ce){Ae.push({x:C,y:H,z:N,k:Y,range:Z});return}let fe=new ts(c?16769212:16767917,Y*(c?.41:.73),Z,c?2:1.7);fe.position.set(C,H,N),r.add(fe)}let be,Ze=new z(f,1,d),$e=new WeakSet;function F(C,H=!1){!C?.isMeshPhongMaterial||$e.has(C)||(Dx(C,be,Ze,c,H),$e.add(C))}function E(C){!be||!c||C.traverse(H=>{if(H.isMesh)if(Array.isArray(H.material))for(let N of H.material)F(N,!0);else F(H.material,!0)})}function $(){let C=c?.tower==="view"?-8.1:c?.tower==="crest"?-3:-5,H=new z(-13,c?6.4:6,C);be=Px(e,t,v,Ae,c,H),be.origin=r.position,c&&n.reflections&&(be.probes=Qf(s,e,m,n.ultra),s.userData.probes=be.probes);for(let ke of h.values())F(ke);E(r),h.values().next().value?.addEventListener("dispose",()=>{be.texture.dispose(),be.light?.texture.dispose(),p.get("weave")?.dispose(),p.get("grain")?.dispose()});for(let{shape:ke,mat:J,matrices:ge}of v.values()){if(ke==="proxy")continue;c&&F(J,J.name==="print");let k=new fi(_[ke],J,ge.length);ge.forEach((le,re)=>k.setMatrixAt(re,le)),k.castShadow=!J.transparent&&!J.isMeshBasicMaterial,k.receiveShadow=!J.isMeshBasicMaterial,r.add(k)}let N=new jr(15201023,16312022,c?.48:1.73);s.add(N);let Y=new ns(c?.tower==="view"?16774111:16770497,c?9.25:3.15);Y.target.position.set(e/2,c?1.56:0,t/2),Y.position.copy(Y.target.position).add(H.clone().multiply(Ze)),Y.castShadow=!0;let Z=Math.hypot(H.x,H.z),ce=(e*Math.abs(H.z)+t*Math.abs(H.x))/Z,oe=((e*Math.abs(H.x)+t*Math.abs(H.z))/Z*H.y+3.32*Z)/H.length(),_e=c?ce*.52:Math.max(e,t)*.82,Le=c?oe*.52:_e;return Object.assign(Y.shadow.camera,{left:-_e,right:_e,bottom:-Le,top:Le,near:.1,far:42}),Y.shadow.mapSize.setScalar(c&&n.ultra?3072:innerWidth<650?1024:2048),c&&(Y.shadow.radius=n.ultra?3.15:1.9),Y.shadow.bias=c?-75e-6:-18e-5,Y.shadow.normalBias=c?n.ultra?.005:.011:n.ultra?.009:.018,s.add(Y,Y.target),{width:e,depth:t,stops:g,blocks:x}}return{root:r,registerShape:W,texture:A,material:w,occlude:X,adaptModel:E,box:L,round:R,mesh:T,cyl:P,orb:O,light:we,downlights:ue,finish:$,point:m,shade:ze,stop:ve,block:ne,wall:G,windowWall:ee,plant:je,table:de,sofa:me,environment:Se,art:se,fixture:V}}var En=class s extends pt{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Ft;let n=this,i=t.color!==void 0?new Xe(t.color):new Xe(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,c=t.shader||s.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,u=new fn,f=new z,d=new z,m=new z,g=new tt,x=new z(0,0,-1),h=new lt,p=new z,v=new z,M=new lt,_=new tt,y=this.camera,S=new jt(r,o,{samples:l,type:wn}),A=new Lt({name:c.name!==void 0?c.name:"unspecified",uniforms:ac.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});A.uniforms.tDiffuse.value=S.texture,A.uniforms.color.value=i,A.uniforms.textureMatrix.value=_,this.material=A,this.onBeforeRender=function(U,b,w){if(d.setFromMatrixPosition(n.matrixWorld),m.setFromMatrixPosition(w.matrixWorld),g.extractRotation(n.matrixWorld),f.set(0,0,1),f.applyMatrix4(g),p.subVectors(d,m),p.dot(f)>0===!0&&this.forceUpdate===!1)return;p.reflect(f).negate(),p.add(d),g.extractRotation(w.matrixWorld),x.set(0,0,-1),x.applyMatrix4(g),x.add(m),v.subVectors(d,x),v.reflect(f).negate(),v.add(d),y.position.copy(p),y.up.set(0,1,0),y.up.applyMatrix4(g),y.up.reflect(f),y.lookAt(v),y.far=w.far,y.updateMatrixWorld(),y.projectionMatrix.copy(w.projectionMatrix),_.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),_.multiply(y.projectionMatrix),_.multiply(y.matrixWorldInverse),_.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(f,d),u.applyMatrix4(y.matrixWorldInverse),h.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let L=y.projectionMatrix;M.x=(Math.sign(h.x)+L.elements[8])/L.elements[0],M.y=(Math.sign(h.y)+L.elements[9])/L.elements[5],M.z=-1,M.w=(1+L.elements[10])/L.elements[14],h.multiplyScalar(2/h.dot(M)),L.elements[2]=h.x,L.elements[6]=h.y,L.elements[10]=h.z+1-a,L.elements[14]=h.w,n.visible=!1;let R=U.getRenderTarget(),P=U.xr.enabled,O=U.shadowMap.autoUpdate;U.xr.enabled=!1,U.shadowMap.autoUpdate=!1,U.setRenderTarget(S),U.state.buffers.depth.setMask(!0),U.autoClear===!1&&U.clear(),U.render(b,y),U.xr.enabled=P,U.shadowMap.autoUpdate=O,U.setRenderTarget(R);let W=w.viewport;W!==void 0&&U.state.viewport(W),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return S},this.dispose=function(){S.dispose(),n.material.dispose()}}};En.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function id(s,e,t,n){let{root:i,point:r,registerShape:o,mesh:a,box:c,cyl:l,texture:u}=e,f=new Gt(1,1,168,24),d=f.attributes.position;for(let v=0;v<d.count;++v){let M=d.getX(v)+.5,_=.5-d.getY(v),y=(M*16+.18*Math.sin(15*M+_*1.7))*Math.PI+_*_*1.24,S=_**8*(.004*Math.cos(y)+.002*Math.sin(M*37)),A=.35*Math.cos(y)+.06*Math.cos(2*y+.5);d.setXYZ(v,(M-.5)*(.86+.14*_)+.013*Math.sin(_*5),.5-_+S,A)}f.computeVertexNormals(),o("voile",f);let m=new Lt({transparent:!0,depthWrite:!1,side:Et,uniforms:{linen:{value:u("linen")}},vertexShader:`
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
      }`});m.forceSinglePass=!0,a("voile",m,1.61,(t-.1)*.5,4.817,1.184,t-.193,.114,Math.PI/2),a("voile",m,1.61,(t-.1)*.5,8.73,1.83,t-.193,.114,Math.PI/2);for(let[v,M]of[[5.4,-1],[7.4,1]]){c("trim",1.564,t/2,v+.044*M,.015,t,.02),c("brass",1.567,t/2,v-.028*M,.006,t,.008),c("trim",1.562,1.052,v,.026,.425,.046);for(let _ of[.897,1.207])l("brass",1.599,_,v,.02,.085,.02,0,Math.PI/2);l("brass",1.642,1.052,v,.028,.365,.028),l("darkwood",1.642,1.052,v,.029,.233,.029)}for(let v of[4.29,9.71])c("trim",1.72,t-.16,v,.34,.024,.05);if(!n.reflections)return m;let g=n.ultra?640:320,x=new En(new Gt(6,t),{multisample:0,textureWidth:g,textureHeight:g,shader:{name:"Balcony glazing",uniforms:{...En.ReflectorShader.uniforms,opening:{value:new Re(-1.6,.4)}},vertexShader:`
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
        }`}}),[h,p]=r(1.512,7);return x.position.set(h,t/2,p),x.rotation.y=Math.PI/2*i.scale.x,i.scale.x*i.scale.z>0&&x.material.uniforms.opening.value.set(-.4,1.6),x.material.depthWrite=!1,x.material.transparent=!0,x.layers.set(1),x.userData.glazing=!0,x.renderOrder=1,s.add(x),m}function $l(s,e){if(e===wl)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===tr||e===lo){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===tr)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var gc=class extends Qn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new su(t)}),this.register(function(t){return new ru(t)}),this.register(function(t){return new pu(t)}),this.register(function(t){return new mu(t)}),this.register(function(t){return new gu(t)}),this.register(function(t){return new au(t)}),this.register(function(t){return new cu(t)}),this.register(function(t){return new lu(t)}),this.register(function(t){return new uu(t)}),this.register(function(t){return new iu(t)}),this.register(function(t){return new hu(t)}),this.register(function(t){return new ou(t)}),this.register(function(t){return new du(t)}),this.register(function(t){return new fu(t)}),this.register(function(t){return new tu(t)}),this.register(function(t){return new xu(t)}),this.register(function(t){return new _u(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=vi.extractUrlBase(e);o=vi.resolveURL(l,this.path)}else o=vi.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Ks(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===cd){try{o[ut.KHR_BINARY_GLTF]=new vu(e)}catch(f){i&&i(f);return}r=JSON.parse(o[ut.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Eu(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let f=this.pluginCallbacks[u](l);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[f.name]=f,o[f.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let f=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(f){case ut.KHR_MATERIALS_UNLIT:o[f]=new nu;break;case ut.KHR_DRACO_MESH_COMPRESSION:o[f]=new yu(r,this.dracoLoader);break;case ut.KHR_TEXTURE_TRANSFORM:o[f]=new Mu;break;case ut.KHR_MESH_QUANTIZATION:o[f]=new bu;break;default:d.indexOf(f)>=0&&a[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function Lx(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var ut={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},tu=class{constructor(e){this.parser=e,this.name=ut.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new Xe(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],Xt);let f=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new ns(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new ts(u),l.distance=f;break;case"spot":l=new eo(u),l.distance=f,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),ii(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},nu=class{constructor(){this.name=ut.KHR_MATERIALS_UNLIT}getMaterialType(){return kt}extendParams(e,t,n){let i=[];e.color=new Xe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Xt),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Tt))}return Promise.all(i)}},iu=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},su=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Re(a,a)}return Promise.all(r)}},ru=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},ou=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},au=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Xe(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Xt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Tt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},cu=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},lu=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Xe().setRGB(a[0],a[1],a[2],Xt),Promise.all(r)}},uu=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},hu=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Xe().setRGB(a[0],a[1],a[2],Xt),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Tt)),Promise.all(r)}},fu=class{constructor(e){this.parser=e,this.name=ut.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},du=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},pu=class{constructor(e){this.parser=e,this.name=ut.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},mu=class{constructor(e){this.parser=e,this.name=ut.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},gu=class{constructor(e){this.parser=e,this.name=ut.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},xu=class{constructor(e){this.name=ut.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=i.byteOffset||0,l=i.byteLength||0,u=i.count,f=i.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,f,d,i.mode,i.filter).then(function(m){return m.buffer}):o.ready.then(function(){let m=new ArrayBuffer(u*f);return o.decodeGltfBuffer(new Uint8Array(m),u,f,d,i.mode,i.filter),m})})}else return null}},_u=class{constructor(e){this.name=ut.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==Fn.TRIANGLES&&l.mode!==Fn.TRIANGLE_STRIP&&l.mode!==Fn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let u=l.pop(),f=u.isGroup?u.children:[u],d=l[0].count,m=[];for(let g of f){let x=new tt,h=new z,p=new Pn,v=new z(1,1,1),M=new fi(g.geometry,g.material,d);for(let _=0;_<d;_++)c.TRANSLATION&&h.fromBufferAttribute(c.TRANSLATION,_),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,_),c.SCALE&&v.fromBufferAttribute(c.SCALE,_),M.setMatrixAt(_,x.compose(h,p,v));for(let _ in c)if(_==="_COLOR_0"){let y=c[_];M.instanceColor=new Ui(y.array,y.itemSize,y.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&g.geometry.setAttribute(_,c[_]);At.prototype.copy.call(M,g),this.parser.assignFinalMaterial(M),m.push(M)}return u.isGroup?(u.clear(),u.add(...m),u):m[0]}))}},cd="glTF",fo=12,sd={JSON:1313821514,BIN:5130562},vu=class{constructor(e){this.name=ut.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,fo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==cd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-fo,r=new DataView(e,fo),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===sd.JSON){let l=new Uint8Array(e,fo+o,a);this.content=n.decode(l)}else if(c===sd.BIN){let l=fo+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},yu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ut.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let u in o){let f=wu[u]||u.toLowerCase();a[f]=o[u]}for(let u in e.attributes){let f=wu[u]||u.toLowerCase();if(o[u]!==void 0){let d=n.accessors[e.attributes[u]],m=lr[d.componentType];l[f]=m.name,c[f]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(f,d){i.decodeDracoFile(u,function(m){for(let g in m.attributes){let x=m.attributes[g],h=c[g];h!==void 0&&(x.normalized=h)}f(m)},a,l,Xt,d)})})}},Mu=class{constructor(){this.name=ut.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},bu=class{constructor(){this.name=ut.KHR_MESH_QUANTIZATION}},xc=class extends pi{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=i-t,f=(n-t)/u,d=f*f,m=d*f,g=e*l,x=g-l,h=-2*m+3*d,p=m-d,v=1-h,M=p-d+f;for(let _=0;_!==a;_++){let y=o[x+_+a],S=o[x+_+c]*u,A=o[g+_+a],U=o[g+_]*u;r[_]=v*y+M*S+h*A+p*U}return r}},Ux=new Pn,Su=class extends xc{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return Ux.fromArray(r).normalize().toArray(r),r}},Fn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},lr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},rd={9728:$t,9729:Bt,9984:Ta,9985:Js,9986:rs,9987:ln},od={33071:qn,33648:Pi,10497:an},jl={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},wu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ni={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Nx={CUBICSPLINE:void 0,LINEAR:qi,STEP:Xi},Ql={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Fx(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Qi({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Wn})),s.DefaultMaterial}function hs(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ii(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Ox(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let f=e[l];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(i=!0),f.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){let f=e[l];if(n){let d=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):s.attributes.position;o.push(d)}if(i){let d=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):s.attributes.normal;a.push(d)}if(r){let d=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):s.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let u=l[0],f=l[1],d=l[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=f),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function Bx(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function zx(s){let e,t=s.extensions&&s.extensions[ut.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+eu(t.attributes):e=s.indices+":"+eu(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+eu(s.targets[n]);return e}function eu(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Tu(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function kx(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Vx=new tt,Eu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Lx,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new xi(this.options.manager):this.textureLoader=new to(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ks(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return hs(r,a,i),ii(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,u]of o.children.entries())r(u,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ut.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(vi.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=jl[i.type],a=lr[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new Ht(l,o,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=jl[i.type],l=lr[i.componentType],u=l.BYTES_PER_ELEMENT,f=u*c,d=i.byteOffset||0,m=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,x,h;if(m&&m!==f){let p=Math.floor(d/m),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,M=t.cache.get(v);M||(x=new l(a,p*m,i.count*m/u),M=new Bs(x,m/u),t.cache.add(v,M)),h=new zs(M,c,d%m/u,g)}else a===null?x=new l(i.count*c):x=new l(a,d,i.count*c),h=new Ht(x,c,g);if(i.sparse!==void 0){let p=jl.SCALAR,v=lr[i.sparse.indices.componentType],M=i.sparse.indices.byteOffset||0,_=i.sparse.values.byteOffset||0,y=new v(o[1],M,i.sparse.count*p),S=new l(o[2],_,i.sparse.count*c);a!==null&&(h=new Ht(h.array.slice(),h.itemSize,h.normalized)),h.normalized=!1;for(let A=0,U=y.length;A<U;A++){let b=y[A];if(h.setX(b,S[A*c]),c>=2&&h.setY(b,S[A*c+1]),c>=3&&h.setZ(b,S[A*c+2]),c>=4&&h.setW(b,S[A*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}h.normalized=g}return h})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return u.magFilter=rd[d.magFilter]||Bt,u.minFilter=rd[d.minFilter]||ln,u.wrapS=od[d.wrapS]||an,u.wrapT=od[d.wrapT]||an,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==$t&&u.minFilter!==Bt,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let o=i.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(f){l=!0;let d=new Blob([f],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(f){return new Promise(function(d,m){let g=d;t.isImageBitmapLoader===!0&&(g=function(x){let h=new qt(x);h.needsUpdate=!0,d(h)}),t.load(vi.resolveURL(f,r.path),g,void 0,m)})}).then(function(f){return l===!0&&a.revokeObjectURL(c),ii(f,o),f.userData.mimeType=o.mimeType||kx(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),f});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[ut.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[ut.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[ut.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Gs,cn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Hs,cn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Qi}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[ut.KHR_MATERIALS_UNLIT]){let f=i[ut.KHR_MATERIALS_UNLIT];o=f.getMaterialType(),l.push(f.extendParams(a,r,t))}else{let f=r.pbrMetallicRoughness||{};if(a.color=new Xe(1,1,1),a.opacity=1,Array.isArray(f.baseColorFactor)){let d=f.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Xt),a.opacity=d[3]}f.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",f.baseColorTexture,Tt)),a.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,a.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",f.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",f.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Et);let u=r.alphaMode||Ql.OPAQUE;if(u===Ql.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Ql.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==kt&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Re(1,1),r.normalTexture.scale!==void 0)){let f=r.normalTexture.scale;a.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&o!==kt&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==kt){let f=r.emissiveFactor;a.emissive=new Xe().setRGB(f[0],f[1],f[2],Xt)}return r.emissiveTexture!==void 0&&o!==kt&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Tt)),Promise.all(l).then(function(){let f=new o(a);return r.name&&(f.name=r.name),ii(f,r),t.associations.set(f,{materials:e}),r.extensions&&hs(i,f,r),f})}createUniqueName(e){let t=wt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[ut.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return ad(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],u=zx(l),f=i[u];if(f)o.push(f.promise);else{let d;l.extensions&&l.extensions[ut.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=ad(new Ot,l,t),i[u]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let u=o[c].material===void 0?Fx(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],f=[];for(let m=0,g=u.length;m<g;m++){let x=u[m],h=o[m],p,v=l[m];if(h.mode===Fn.TRIANGLES||h.mode===Fn.TRIANGLE_STRIP||h.mode===Fn.TRIANGLE_FAN||h.mode===void 0)p=r.isSkinnedMesh===!0?new Lr(x,v):new pt(x,v),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),h.mode===Fn.TRIANGLE_STRIP?p.geometry=$l(p.geometry,lo):h.mode===Fn.TRIANGLE_FAN&&(p.geometry=$l(p.geometry,tr));else if(h.mode===Fn.LINES)p=new Nr(x,v);else if(h.mode===Fn.LINE_STRIP)p=new Ki(x,v);else if(h.mode===Fn.LINE_LOOP)p=new Fr(x,v);else if(h.mode===Fn.POINTS)p=new Or(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+h.mode);Object.keys(p.geometry.morphAttributes).length>0&&Bx(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),ii(p,r),h.extensions&&hs(i,p,h),t.assignFinalMaterial(p),f.push(p)}for(let m=0,g=f.length;m<g;m++)t.associations.set(f[m],{meshes:e,primitives:m});if(f.length===1)return r.extensions&&hs(i,f[0],r),f[0];let d=new Wt;r.extensions&&hs(i,d,r),t.associations.set(d,{meshes:e});for(let m=0,g=f.length;m<g;m++)d.add(f[m]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Ft(Rl.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new _i(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ii(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],c=[];for(let l=0,u=o.length;l<u;l++){let f=o[l];if(f){a.push(f);let d=new tt;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Ur(a,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let f=0,d=i.channels.length;f<d;f++){let m=i.channels[f],g=i.samplers[m.sampler],x=m.target,h=x.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,v=i.parameters!==void 0?i.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",h)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",v)),l.push(g),u.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(f){let d=f[0],m=f[1],g=f[2],x=f[3],h=f[4],p=[];for(let M=0,_=d.length;M<_;M++){let y=d[M],S=m[M],A=g[M],U=x[M],b=h[M];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();let w=n._createAnimationTracks(y,S,A,U,b);if(w)for(let T=0;T<w.length;T++)p.push(w[T])}let v=new $r(r,void 0,p);return ii(v,i),v})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let u=l[0],f=l[1],d=l[2];d!==null&&u.traverse(function(m){m.isSkinnedMesh&&m.bind(d,Vx)});for(let m=0,g=f.length;m<g;m++)u.add(f[m]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new ks:l.length>1?u=new Wt:l.length===1?u=l[0]:u=new At,u!==l[0])for(let f=0,d=l.length;f<d;f++)u.add(l[f]);if(r.name&&(u.userData.name=r.name,u.name=o),ii(u,r),r.extensions&&hs(n,u,r),r.matrix!==void 0){let f=new tt;f.fromArray(r.matrix),u.applyMatrix4(f)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let f=i.associations.get(u);i.associations.set(u,{...f})}return i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new Wt;n.name&&(r.name=i.createUniqueName(n.name)),ii(r,n),n.extensions&&hs(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,f=c.length;u<f;u++)r.add(c[u]);let l=u=>{let f=new Map;for(let[d,m]of i.associations)(d instanceof cn||d instanceof qt)&&f.set(d,m);return u.traverse(d=>{let m=i.associations.get(d);m!=null&&f.set(d,m)}),f};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,c=[];Ni[r.path]===Ni.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(a);let l;switch(Ni[r.path]){case Ni.weights:l=Jn;break;case Ni.rotation:l=$n;break;case Ni.translation:case Ni.scale:l=jn;break;default:n.itemSize===1?l=Jn:l=jn;break}let u=i.interpolation!==void 0?Nx[i.interpolation]:qi,f=this._getArrayFromAccessor(n);for(let d=0,m=c.length;d<m;d++){let g=new l(c[d]+"."+Ni[r.path],t.array,f,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Tu(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof $n?Su:xc;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Hx(s,e,t){let n=e.attributes,i=new zt;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new z(c[0],c[1],c[2]),new z(l[0],l[1],l[2])),a.normalized){let u=Tu(lr[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new z,c=new z;for(let l=0,u=r.length;l<u;l++){let f=r[l];if(f.POSITION!==void 0){let d=t.json.accessors[f.POSITION],m=d.min,g=d.max;if(m!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(m[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(m[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(m[2]),Math.abs(g[2]))),d.normalized){let x=Tu(lr[d.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new dn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function ad(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(let o in n){let a=wu[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return dt.workingColorSpace!==Xt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${dt.workingColorSpace}" not supported.`),ii(s,e),Hx(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Ox(s,e.targets,t):s})}var _c=new Map,Gx=new gc,Wx=["sand","jade","umber","tree","chair","dining","plant","aloe","apple","lemon"],ld=new Set(["tree","plant","aloe"]),ud=new Set(["sand","jade","umber"]),Xx={sand:[[0,.339],[0,-.364],[.443,.339],[.443,-.367]],jade:[[.437,.466],[.41,-.185]],umber:[[.394,.417],[.394,-.411]],dining:[[.386,.432],[.354,-.281]],chair:[[.456,.481],[.397,-.463]]};function hd(s){if(!_c.has(s)){let e=s==="sand"?"three-seat":s,t=Gx.loadAsync("media/props/"+e+".glb").then(({scene:n})=>{let i=new zt().setFromObject(n,!0),r=i.getSize(new z),o=i.getCenter(new z);return o.y=i.min.y,ld.has(s)&&(o.x=o.z=0),{scene:n,size:r,offset:o}}).catch(n=>(console.warn("Unable to load furniture",s,n),_c.delete(s),null));_c.set(s,t)}return _c.get(s)}function qx(){if(typeof window<"u")return Promise.all(Wx.map(hd))}function Yx(s,e,t){let n=s==="dining"||s==="jade"||s==="chair",i=s==="lemon"||s==="apple",r=s==="sand"||s==="umber",o=i?4537649:n?3553337:r?1446415:1776150;function a(l){if(!l)return null;let u=l.clone();return u.anisotropy=4,u}let c=new gt({map:a(e.map),normalMap:a(e.normalMap),vertexColors:e.vertexColors,color:e.color,side:e.side,alphaTest:e.alphaTest||0,specular:o,shininess:i?44:n?23:15});return c.name=e.name,e.normalScale&&c.normalScale.copy(e.normalScale),s==="sand"&&(t==="titan"?c.color.setRGB(.082,.174,.365):c.color.setRGB(1.14,.938,.752),c.normalScale.multiplyScalar(.75)),s==="jade"&&(t==="rawat"?c.color.setRGB(.51,1.21,1.88):c.color.setRGB(.81,1.86,1.69)),(s==="dining"||s==="chair")&&c.color.multiplyScalar(1.36),s==="dining"&&t==="jade"&&c.color.setRGB(.84,1.68,1.62),s==="dining"&&t==="titan"&&c.color.setRGB(1.36,2.37,3.95),s==="chair"&&t==="umber"&&c.color.setRGB(1.84,1.1,.76),c.userData={fabric:r?1:0,sheen:n?.084:i?.066:.021},c}function Zx(s){let e=new Wt,t=new gt({color:6701865}),n=new gt({color:s==="jade"?3164481:s==="sand"?12958113:7685684});function i(o,a,c,l,u,f,d,m){let g=new pt(o,a);g.position.set(c,l,u),g.scale.set(f,d,m),g.castShadow=g.receiveShadow=!0,e.add(g)}let r=new Ln(.5,12,9);if(ld.has(s)){i(new Zn(.34,.24,1,16),t,0,.22,0,1,.44,1);let o=new gt({color:5794357});for(let a=0;a<9;a++){let c=a*2.4;i(r,o,.26*Math.sin(c),.66+.09*Math.sin(2*c),.26*Math.cos(c),.33,.54,.28)}}else if(s==="apple"||s==="lemon"){let o=new gt({color:s==="apple"?13060127:15320899});i(r,o,0,.5,0,1,1,1)}else{let o=new ar(1,1,1,2,.13);for(let a of[-.4,.4])for(let c of[-.38,.38])i(o,t,a,.2,c,.07,.4,.07);if(i(o,n,0,.406,0,1,.21,1),i(o,n,0,.72,-.38,1,.56,.22),ud.has(s))for(let a of[-.46,.46])i(o,n,a,.53,0,.08,.39,1)}return e}function fd({scene:s,root:e,refresh:t,adaptModel:n,lifetime:i,style:r,shade:o}){let a=new Map,c=!0;i.addEventListener("dispose",()=>{c=!1});function l(m,g,x,h,p,v,M,_=0,y=0){let S=new Wt;S.name="furnishing-"+m,S.position.set(g,x,h),S.rotation.set(0,_,y,"YXZ"),S.scale.set(p,m==="sand"?v*.9:v,M),e.add(S);let A=ud.has(m)?.17:.118;for(let[U,b]of Xx[m]||[])for(let w of U?[1,-1]:[1]){let T=w*U*p,L=b*M,R=g+Math.cos(_)*T+Math.sin(_)*L,P=h-Math.sin(_)*T+Math.cos(_)*L;o(R,P,A,A,x+.004),o(R,P,A*1.91,A*1.91,x+.006)}a.has(m)||a.set(m,[]),a.get(m).push(S)}function u(){s.userData.dirtyShadows=!0,e.updateMatrixWorld(!0),t()}async function f(m,g){let x;function h(){if(!(!c||x)){x=Zx(m);for(let S of g)S.add(x.clone());u()}}let p=setTimeout(h,160),v=await hd(m);if(clearTimeout(p),!c)return;if(!v){h();return}let M=new Wt,_=v.scene.clone();_.position.sub(v.offset),M.scale.set(1/v.size.x,1/v.size.y,1/v.size.z),M.add(_);let y=new Map;if(_.traverse(S=>{if(!S.isMesh)return;let A=S.material;y.has(A)||y.set(A,Yx(m,A,r)),S.material=y.get(A),S.castShadow=S.receiveShadow=!0}),x){let S=new Set;x.traverse(A=>{A.isMesh&&(S.add(A.geometry),S.add(A.material))});for(let A of S)A.dispose()}for(let S of g)S.clear(),S.add(M.clone()),n(S);u()}function d(){s.userData.propsReady=Promise.all([...a].map(([m,g])=>f(m,g)))}return{place:l,fill:d}}var{PI:Rt,sin:st,cos:bt,abs:bi,hypot:dd,exp:Kx,min:fs,max:ur}=Math,Cu=s=>fs(1,ur(0,s)),sn=s=>Kx(-s*s),po=new Xe(16775664);function Jx(){let e=new Uint8Array(262144),t=new Uint8Array(e.length);for(let r=0;r<256;r++)for(let o=0;o<256;o++){let a=(r*256+o)*4,c=Rt*r/2+.46*bt(6*Rt*o/256),l=Rt*o/2+.38*st(8*Rt*r/256),u=st(r*74*Rt/256+st(o*4*Rt/256))+.65*bt(o*92*Rt/256),f=st((bi(o%32-16)+r)*Rt/4+.18*u),d=212+6*(bt(c)+bt(l))+23*f+6*u;e[a]=e[a+1]=e[a+2]=fs(255,d),e[a+3]=255;let m=.35*st(l)+(o%32<16?-.32:.32)*f,g=.35*st(c)+.32*f,x=127/dd(m,g,1);t[a]=128+m*x,t[a+1]=128+g*x,t[a+2]=128+x,t[a+3]=255}function n(r){let o=new Zi(r,256,256);return o.wrapS=o.wrapT=an,o.generateMipmaps=!0,o.minFilter=ln,o.magFilter=Bt,o.anisotropy=4,o.needsUpdate=!0,o}let i=new gt({color:16774632,map:n(e),normalMap:n(t),vertexColors:!0,side:Et,specular:1052172,shininess:7});return i.name="print",i.normalScale.setScalar(.48),i.userData={fabric:1,pitch:.27,sheen:.025,customFabric:!0},i}function mo(s=!1){let e=[],t=[],n=[],i=[];return{grid(r,o,a,c=!1){let l=e.length/3;for(let u=0;u<=o;u++)for(let f=0;f<=r;f++){let[d,m,g,x=po,h=1,p,v]=a(f/r,u/o,f,u);if(e.push(d,m,g),s&&n.push(p,v),t.push(x.r*h,x.g*h,x.b*h),!f||!u)continue;let M=l+u*(r+1)+f,_=M-1,y=_-r,S=y-1;c?i.push(S,y,_,_,y,M):i.push(S,_,y,y,_,M)}},build(){let r=new Ot;return r.setAttribute("position",new ot(e,3)),r.setAttribute("color",new ot(t,3)),s&&r.setAttribute("uv",new ot(n,2)),r.setIndex(i),r.computeVertexNormals(),r}}}function Au(s,e,t,n,i){let r=ur(0,t-2.298),o=ur(0,bi(n)-s*.5+.057),a=dd(r,o),c=a?r/a:0,l=a?o/a:0,u=2*c*l,f=.123,d=fs(Rt*.5,a/f),m=ur(0,a-Rt*.5*f),g=n<0?-1:1,x=e+9*t+st(6*n),p=.008*(st(x+3*n)+.57*st(t*14-8*n+e))+.004*bt(x*2.26+n*8)+.003*st(t*26+n*16+.4*bt(8*n)),v=o>0?g*(bi(n)-o+.146*Math.atan2(o,r)+ur(0,2.298-t)):n,M=st(22*v+e+3*m+.67*st(7*v))+.44*bt(43*v-3*m),_=st(17*Math.atan2(r,o)+e),y=p+m*(.083*M+u*(.078*_+.046)),S=(f+i+y)*st(d)+m*.084,A=.735-f+(f+i+y)*bt(d)-m*(.98+.045*M-.085*u);return[t-r+c*S,A,n+g*(l*S-o)]}function $x(s,e,t,n){let i=mo(!0),r=n?84:52,o=s+.805,a=new Xe(16184043),c=new Xe(16776440),l=new Xe(12826532);i.grid(n?64:40,r,(x,h)=>{let p=(h-.5)*(o+.052*st(6.1*x+t)+.019*bt(21*x)),v=.822+1.928*x+.012*bt(p*6+t)+.017*x*st(12*p+2*t),M=bi(st((v-.9+.009*st(p*8))*8.85)),_=bi(st((p+.008*bt(v*8))*9.1)),y=Math.pow(M*_,.58),S=.35*sn((v-1.29)/.065),A=.32*sn((v-1.917-.05*p)/.367),U=sn(_/.145)+sn(M/.145),b=Au(s,t,v,p,.031*y-.004*U-.028*sn((v-.824)/.08)),w=.14*U+S+A+.16*bi(2*h-1)**7;return[...b,a,.93+.16*y-w,v*7,p*7]});let u=[[.783,-.062],[.772,-.012],[.788,.018],[.82,.036],[.885,.05],[.976,.052],[1.045,.047],[1.134,.048],[1.177,.046],[1.185,.044],[1.194,.046],[1.245,.047],[1.274,.043],[1.29,.032],[1.284,.019],[1.264,.004]];i.grid(u.length-1,r,(x,h,p)=>{let v=(h-.5)*(o+.024),[M,_]=u[p],y=M+.018*bt(6*v+t)+.016*st(3*v)+.003*st(17*v),S=(.007*bt(17*v+4*x)+.003*st(36*v+5*x))*st(Rt*x);return[...Au(s,t,y,v,_+S),p===9?l:c,1-.4*sn((y-.815)/.147)-.32*sn((y-1.27)/.03)*Cu((p-12)/3),x*4.2,v*7]});let f=new Xe(e),d=f.clone().lerp(po,.35),m=n?44:30;function g(x,h,p=0){let v=(h-.5)*(o+.224+.03*bt(11*x+t))+.017*st(8*x),M=1.57+.646*x+.056*v+.04*st(4*v+t)+.019*st(8*v-x*2)+(x<.5?1:-1)*p*.013,_=fs(x,1-x),y=st(27*x+v*3.5+.5*bt(v*8))+.48*bt(45*x-v*3.7),S=.008*y+.006*bt(15*x+v*4),A=.014*sn((_-.042)/.045),U=fs(h,1-h),b=U<.07&&(U<.021||U>.054)||bi(_-.067)<.012,w=.026*sn((x-.38-.09*st(4*v+t))/.065)*sn((v-.45)/.68),T=.053+A+S+w-.026*sn(_/.027)-p*.047;return[...Au(s,t,M,v,T),b?d:f,1.03+.06*y-.25*sn(_/.03)-.13*sn((_-.084)/.028)-p*.44,x*2.49+(x<.5?-1:1)*p*.15,v*3.85]}i.grid(m+2,r,(x,h,p)=>{let v=(p-1)/m;return g(Cu(v),h,v<0||v>1?1:0)});for(let x of[0,1]){let h=n?54:36;for(let p=0;p<h;p++){let v=(p+.5)/h,[M,_,y]=g(v,x),S=t+p*2.378,A=fs(_-.052,.069+.009*bt(S)),U=n?2:1;for(let b=0;b<U;b++){let w=b*Rt+S;i.grid(1,4,(T,L)=>{let R=(n?.005:.008)*(1.16-.54*L);return[M+(T-.5)*R+L*(.007*bt(S)+.005*st(w+L*3)),_-L*A,y+L*(.006*bt(w+L*4)+(x?1:-1)*.011),d,.86+.13*bt(w+L*5),T*.036,L*.51]})}}}return i.build()}function Ru(s,e,t){let n=mo(!0),i=new Xe(s),r=i.clone().lerp(po,.31),o=t?32:22;for(let a of[-1,1])n.grid(o,o,(c,l,u,f)=>{let d=st(Rt*(c-.5)),m=st(Rt*(l-.5)),g=fs(u,f,o-u,o-f),x=1-d*d,h=1-m*m,p=Math.pow(x*h,.34),v=(st(d*17+3*m+e)+.44*st(d*28-m*6))*x*(1-h)**3+(bt(m*16-5*d+e)+.38*st(24*m+3*d))*h*(1-x)**3,M=sn((d-.33*st(e)-.19*h)/.092)*sn((m-.85)/.4),_=(d*m)**6,y=.086*v-.096*M+.024*st(d*4+e)*bt(m*7),A=(g===1?.018:g===2?.031:p*(.49+y-.043*m))*a+.033*m*m+.041*st(4*d+e)*m,U=m*(.5-.029*x-.042*_)+.016*st(d*3+e)+.012*v-.033*M,b=d*(.5-.028*h-.041*_)+.009*v;return[A,U,b,g<2?r:i,(g===2?.57:1)*(1+.131*v-.24*sn(l/.23)-.21*M),1.73*d,1.42*m]},a===-1);return n.build()}function jx(){let s=mo(!0),e=new Xe(9864305);return s.grid(36,32,(t,n)=>{let i=Rt*Cu((n-.38)/.17),r=ur(0,.38-n,n-.55)*1.28,o=st(23*t+st(6*r))+.29*bt(43*t+r),a=bt(i)*(.026+.007*o)-r*(.023*o+.022),c=st(i)*.029-r-.01*o*r,l=(t-.5)*(.411+.086*r)+.006*st(r*9);return[a,c,l,n===.875||n===.9375?e:po,.96+.07*o,t*2,n*5]}),s.build()}function Qx(){let s=mo(),e=new Xe(16772557);return s.grid(104,8,(t,n,i)=>{let r=2*Rt*t,o=.167-.052*n-.008*(i%2);return[o*bt(r),.189*(n-.5),o*st(r),e,.91-.18*(i%2)+.16*st(n*Rt)]}),s.build()}function e_(){let s=mo(),e=[[.002,0],[.52,.001],[.66,.013],[.75,.035],[.84,.12],[.95,.36],[.989,.66],[1,.95],[.994,.993],[.982,1],[.967,.988],[.955,.949],[.949,.725],[.924,.54],[.882,.365],[.773,.26],[.626,.201],[.414,.163],[.091,.124],[.066,.04]];return s.grid(64,e.length-1,(t,n,i,r)=>{let[o,a]=e[r],c=2*Rt*t,l=1/Math.pow(bi(bt(c))**3+bi(st(c))**3,1/3),u=r<=5?.77+.23*a:r>12?1-.32*(1-a):1;return[o*l*bt(c)*.5,a-.5,o*l*st(c)*.5,po,u]}),s.build()}function pd({registerShape:s,mesh:e,cyl:t,box:n,steel:i,ultra:r}){let o=Jx(),a=new kt({vertexColors:!0,side:Et}),c=new gt({color:16776699,vertexColors:!0,side:Et,shininess:92,specular:13093574});c.userData.sheen=.35;let l=new Map;function u(x,h,p,v,M,_,y=1,S=1,A=1,U=0,b=0,w=0){if(!l.has(x)){let R=h();R.computeBoundingBox();let P=R.boundingBox.getSize(new z),O=R.boundingBox.getCenter(new z);R.translate(-O.x,-O.y,-O.z),R.scale(1/P.x,1/P.y,1/P.z),s(x,R),l.set(x,{size:P,centre:O})}let{size:T,centre:L}=l.get(x);e(x,p,v+L.x*y,M+L.y*S,_+L.z*A,T.x*y,T.y*S,T.z*A,U,b,w)}function f(x,h,p,v,M,_,y){u(x,()=>new di(new Kn(h.map(([S,A,U])=>new z(S,A,U))),28,p,10),v,M,_,y)}function d(x,h,p,v){t("brass",x,p-.021,h,.135,.042,.135),t("trim",x,(v+p)*.5,h,.009,p-v,.009),t("brass",x,v+.096,h,.047,.116,.047),t("brass",x,v+.095,h,.231,.007,.231),t("brass",x,v-.095,h,.333,.007,.333),t("light",x,v-.099,h,.319,.003,.319),u("pleats",Qx,a,x,v,h)}function m(x,h,p,v){let M=p===1,_=M?1.24:p===1.93?2.13:4.2+v%13*.22;u("quilt"+p+"-"+v,()=>$x(p,v,_,r),o,x,0,h);let y=M?.72:p*.47;for(let S of M?[0]:[-1,1]){let A=S*p*.243;u("down",()=>Ru(16775925,0,r),o,x+.51,.887+.009*S,h+A,.286,.623,y,.043*S,.226+.017*S,.037*S+.027),u("square"+v,()=>Ru(v,1.1,r),o,x+.752,.868-.011*S,h+A*.86,.242,.502,y*.724,-.088*S,.254-.039*S,-.077*S+.045)}M||u("lumbar",()=>Ru(12756355,2.72,r),o,x+1.01,.88,h-.027,.206,.284,.677,-.09,.195,.054)}function g(x,h,p,v,M,_){u("glazed",e_,c,h,.899,9.565,.524,.144,.351),t(i,h,.85,9.565,.047,.014,.047),t("brass",h,.834,9.795,.065,.012,.065),t("brass",h-.087,.892,9.794,.043,.128,.043),t("brass",h-.087,.963,9.786,.014,.069,.014,0,0,Rt/2),f("tap",[[0,0,0],[0,.25,0],[0,.297,-.015],[0,.33,-.055],[0,.333,-.14],[0,.31,-.184],[0,.256,-.197]],.016,"brass",h,.835,9.795),t("brass",h,1.09,9.598,.037,.03,.037),t(i,h,1.075,9.598,.029,.005,.029);for(let y of[-1,1])t("brass",p+.041,1.365,8.648+y*.25,.024,.106,.024,0,Rt/2),t("brass",p+.071,1.365,8.648+y*.25,.059,.018,.059,0,Rt/2);t("brass",p,1.365,8.648,.022,.565,.022,0,0,Rt/2),u("railTowel",jx,o,p,1.365,8.648),f("handshower",[[.182,.994,.109],[.253,.639,.162],[.276,.473,.07],[.235,.651,-.141],[.205,1.074,-.208],[.226,1.418,-.21]],.009,i,x,0,v),t("brass",x+.223,1.53,v-.21,.032,.242,.032),t("brass",x+.228,1.672,v-.21,.108,.034,.108,0,Rt/2),t(i,x+.247,1.672,v-.21,.097,.008,.097,0,Rt/2),t("brass",x+.139,1.552,v-.21,.038,.175,.038,0,Rt/2);for(let y of[-1,1])t("brass",x+.119,1.039,v+.079*y,.048,.093,.048,0,Rt/2);for(let y=-8;y<=8;y++)n("trim",_+y*.024,.081,M-.174,.014,.003,.014);for(let y=-3;y<=3;y++)for(let S=-3;S<=3;S++)y*y+S*S<=10&&n("brass",_+y*.04,2.179,v+S*.04,.008,.009,.008)}return{bed:m,bath:g,pendant:d}}function md(s,e,t){let{u:n,f:i,estate:r}=e,o=n.width,a=i.ceiling,c=r&&Kf(r.tower,n.plan),l=c?.style==="titan",u=c?.style==="rawat",f=c?.style==="contours",{root:d,material:m,texture:g,point:x,box:h,round:p,mesh:v,registerShape:M,orb:_,cyl:y,art:S,sofa:A,table:U,plant:b,occlude:w,adaptModel:T,fixture:L,stop:R,wall:P,block:O,windowWall:W,shade:q,environment:X,light:ne,downlights:ve,finish:pe}=cr(s,o,10,{...e,study:c},t),Be=B=>{let[D,Q,xe,Fe]=B.rect;return[n.sides[0]==="west"?D:o-D-xe,n.sides[1]==="north"?Q:10-Q-Fe,xe,Fe]},Ne=B=>Be(n.rooms.find(D=>D.id===B)),Je=Ne("dining")[0],ze=Je-1.5,G=r&&ze>5.5,ee=r&&n.style==="jade",Se=r&&n.style==="umber",ye=new gt({color:9670020,specular:16446686,shininess:42}),Ie=r&&typeof window<"u"?fd({scene:s,root:d,refresh:t,adaptModel:T,lifetime:ye,style:c?.style||n.style,shade:q}):null;r&&(M("handle",new Zs(.4,.086,9,28)),M("relief",new Zs(.49,.009,10,64)));function Pe(B,D,Q=1,xe=0){if(!Ie)return b(B,D,Q,xe);let Fe=Q>1.2,Ce=Q<.48,qe=Fe?"tree":Ce?"aloe":"plant",Oe=Q*(Fe?1.22:Ce?1.02:1.08),te=Oe*(Fe?.46:Ce?.61:.78);Ie.place(qe,B,xe,D,te,Oe,te,B*1.3-D*.81);let De=Q*(Fe?.39:Ce?.55:.53),He=Oe*(Ce?.48:.36);w(B,xe+He*.5,D,De*.82,He,De*.82),q(B,D,De*1.83,De*1.83,xe+.006)}let je=new gt({color:16184558,specular:14606297,shininess:96,side:Et}),V=new gt({color:9214364,specular:4870741,shininess:12}),de=new gt({color:2434858,specular:9144442,shininess:42});ye.userData={metal:.89,sheen:.61},V.userData={metal:.94,sheen:.54},de.userData={sheen:.48},je.userData={sheen:.36};let me=new Map;function se(B,D,Q,xe,Fe,Ce,qe){let Oe=me.get(B);Oe||(Oe=new Ys(B.map(([De,He])=>new Re(De,He)),36),me.set(B,Oe));let te=new pt(Oe,je);te.position.set(D,Q,xe),te.scale.set(Fe,Ce,qe),te.castShadow=te.receiveShadow=!0,d.add(te)}let ue=[[0,0],[.32,0],[.38,.06],[.44,.24],[.49,.68],[.5,.96],[.49,1],[.468,1],[.455,.94],[.436,.65],[.4,.37],[.33,.22],[.22,.15],[0,.14]],Ae=[[0,0],[.36,0],[.5,.85],[.495,1],[.36,.35],[0,.35]],we=[];function be(B,D,Q,xe=0,Fe=3){let Ce=r&&typeof window<"u";if(Ce&&!we.length)for(let[qe,Oe,te]of[["Bombay","ARCHITECTURE","#20302f"],["FORM","STUDIES IN STONE","#783d27"],["Garden","BOTANICAL PLATES","#364940"]]){let De=document.createElement("canvas");De.width=384,De.height=512;let He=De.getContext("2d");He.fillStyle=te,He.fillRect(0,0,384,512),He.strokeStyle="#d9be92",He.fillStyle="#efe0c6",He.textAlign="center",He.lineWidth=2,He.strokeRect(28,23,336,466),He.font="60px Georgia, serif",He.fillText(qe,196,132),He.font="14px sans-serif",He.fillText(Oe,196,175);for(let Ut=0;Ut<16;Ut++)He.beginPath(),He.ellipse(196,320,72,93,Ut*Math.PI/16,0,Math.PI*2),He.stroke();let ht=new Ji(De);ht.colorSpace=Tt,ht.anisotropy=4,d.scale.x*d.scale.z<0&&(ht.repeat.x=-1,ht.offset.x=1),we.push(new gt({name:"print",map:ht,shininess:17,specular:1512724}))}q(B,Q,.444,.43,D+.0018);for(let qe=0;qe<Fe;qe++){let Oe=xe+[0,-.092,.083][qe],te=.216-qe*.009,De=.289-qe*.015,He=D+.03*qe,ht=["trim","rust","sage"][qe];h(ht,B,He+.0015,Q,te,.003,De,Oe),h("#e0d4bc",B,He+.015,Q,te-.009,.024,De-.008,Oe),h(ht,B-(te/2-.002)*Math.cos(Oe),He+.015,Q+(te/2-.002)*Math.sin(Oe),.005,.026,De,Oe),h(Ce?we[qe]:ht,B,He+.0285,Q,te,.003,De,Oe)}}function Ze(B,D,Q,xe,Fe=.19){y(xe,B,D+.4*Fe,Q,.07,Fe*.8,.07),y("brass",B,D+Fe*.9,Q,.035,Fe*.2,.035),y("cloth",B,D+Fe*.43,Q,.071,Fe*.33,.071)}function $e(B,D,Q,xe,Fe,Ce=0,qe=!1){for(let[Oe,te,De]of[[0,"brass",0],[.022,"light",.036],[.04,V,.061]]){if(qe){y(te,B+Math.sin(Ce)*Oe,Q,D+Math.cos(Ce)*Oe,xe-De,.036,xe-De,Ce,0,Math.PI/2);continue}h(te,B+Math.sin(Ce)*Oe,Q,D+Math.cos(Ce)*Oe,xe-De,Fe-De,.036,Ce)}if(e.reflections){let Oe=e.ultra?1024:512,te=new En(qe?new zr((xe-.068)/2,80):new Gt(xe-.068,Fe-.068),{clipBias:.002,textureWidth:Oe,textureHeight:Oe,multisample:0,color:7764087}),[De,He]=x(B+Math.sin(Ce)*.061,D+Math.cos(Ce)*.061);te.position.set(De,Q,He),te.rotation.y=Math.atan2(Math.sin(Ce)*d.scale.x,Math.cos(Ce)*d.scale.z),te.layers.set(1),te.visible=!1,s.add(te)}}let F=pd({registerShape:M,mesh:v,cyl:y,box:h,steel:ye,ultra:e.ultra}),E={west:"east",east:"west",north:"south",south:"north"};if(X([n.sides[1],E[n.sides[0]],E[n.sides[1]],n.sides[0]],(i.level-5)*.024),h("stone",o/2,-.09,5,o,.18,10),r&&e.reflections){let B=e.ultra?768:448,D=new En(new Gt(o-1.54,5.94),{textureWidth:B,textureHeight:B,multisample:0,shader:{name:"Honed marble",uniforms:En.ReflectorShader.uniforms,vertexShader:`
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
          }`}}),[Q,xe]=x((o+1.54)/2,7);D.position.set(Q,.001,xe),D.rotation.x=-Math.PI/2,D.layers.set(1),D.material.transparent=!0,D.material.depthWrite=!1,D.userData.marble=!0,D.renderOrder=-1,s.add(D)}if(!r){for(let B=.5;B<o;B+=1.18)h("#b5a18d",B,.001,5,.006,.002,10);for(let B=0;B<10;B+=1.18)h("#b5a18d",o/2,.001,B,o,.002,.006)}h("white",o/2,a+.06,5,o,.12,10),P(o,5,.14,10,a),P(o/2,10,o,.14,a),ve(o,10,a);for(let B=0;B<12;B++)h("wood",.0625+B*.125,.013,7,.12,.024,6);if(r){let B=Q=>-.52*(1-((Q-7)/3)**2);for(let Q=0;Q<24;Q++){let xe=4+Q*6/24,Fe=4+(Q+1)*6/24,Ce=(B(xe)+B(Fe))/2,qe=(xe+Fe)/2,Oe=Math.hypot(B(Fe)-B(xe),Fe-xe),te=Math.atan2(B(Fe)-B(xe),Fe-xe);h("glass",Ce+.045,.585,qe,.017,1.079,Oe,te),h("trim",Ce+.045,1.14,qe,.047,.039,Oe+.002,te),h("trim",Ce+.045,.061,qe,.071,.087,Oe+.003,te),h("stone",Ce-.016,-.081,qe,.079,.177,Oe+.006,te),Q%4===0&&h("trim",B(xe)+.045,.588,xe,.03,1.106,.032)}h("trim",.045,.588,10,.03,1.106,.032);for(let Q=0;Q<96;Q++){let xe=4+(Q+.5)/16,Fe=B(xe);h("wood",Fe/2,.013,xe,-Fe+.006,.024,.0624),h("stone",Fe/2,-.09,xe,-Fe,.18,.0625)}}else{h("glass",.05,.57,7,.025,1.14,6),h("trim",.05,1.14,7,.05,.048,6);for(let B=4;B<=10;B+=1.5)h("trim",.05,.57,B,.035,1.14,.035)}if(Pe(.55,4.56,1.42,.026),Pe(.51,9.44,1.18,.026),O(.55,4.56,.58,.58,.12),O(.51,9.44,.48,.48,.12),Ie)Ie.place("chair",.81,.026,8.4,.71,.885,.796,Math.PI+.096),w(.81,.39,8.4,.54,.142,.65),w(.81,.62,8.69,.53,.39,.125);else{for(let B=0;B<9;B++)h("wood",.81,.31,8.4+(B-4)*.073,.74,.06,.062);for(let B of[-1,1]){for(let D of[-1,1])h("darkwood",.81+B*.325,.31,8.4+D*.27,.045,.57,.045);h("wood",.81+B*.325,.59,8.4,.073,.062,.73)}p("cloth",.81,.414,8.37,.61,.157,.62),p("sage",.81,.66,8.7,.62,.52,.124,0,0,.15)}q(.81,8.4,1.2,1.25,.027),O(.81,8.4,.73,.74,.11),y("brass",.59,.25,7.69,.045,.46,.045),y("brass",.59,.04,7.69,.24,.026,.24),y("stone",.59,.47,7.69,.435,.036,.435),y(je,.59,.545,7.69,.099,.112,.099),y("darkwood",.59,.602,7.69,.084,.005,.084),O(.59,7.69,.4,.4,.08),W(1.5,4,6,!1,a,2.45);let $;if(r){$=id(s,{root:d,point:x,registerShape:M,mesh:v,box:h,cyl:y,texture:g},a,e),O(1.5,4.7,.11,1.4),O(1.5,8.7,.11,2.6);for(let B of[4.13,9.87])h("stone",1.5,a/2,B,.24,a,.26);for(let B of[1.46,1.54])h("brass",B,.028,7,.012,.019,6);h("white",1.72,a-.074,7,.51,.146,6),h("darkwood",1.95,a-.155,7,.04,.025,6);for(let B of[5.57,8.43]){h("trim",1.979,a-.069,B,.016,.068,2.23);for(let D of[.049,.067,.085])h("white",1.989,a-D,B,.016,.006,2.208);for(let D=-2;D<=2;D++)h("trim",1.998,a-.066,B+D*.427,.009,.061,.009)}v("drape","cloth",1.72,(a-.14)/2,4.61,.27,a-.17,1.03),v("drape","cloth",1.72,(a-.14)/2,9.33,.27,a-.17,1.21)}else P(1.5,4.7,.11,1.4,a),P(1.5,8.7,.11,2.6,a);for(let B of[5.4,7.4])h("trim",1.5,a/2,B,.1,a,.076);if(!r)for(let B of[4.12,7.66,9.83])for(let D=0;D<9;D++)y("cloth",1.63+Math.sin(D*1.5)*.054,a/2,B+(B>9?-1:1)*D*.075,.122,a-.06,.135);R("balcony",.86,6.9,-3,5.08,-.12),R("balcony-view",.56,6.35,-6,6.35,-.09),R("living-view",1.94,6.4,-4,6.4,-.08);let C=1.5+ze/2,H=G?ze-.86:ze-.38;if(r&&!ee){let B=G?3.04:2.74;h("cloth",C,.008,8.14,H,.014,B);let D=new Gt(1,1,90,46),Q=D.getAttribute("uv"),xe=D.getAttribute("position");for(let qe=0;qe<Q.count;qe++){let Oe=Q.getX(qe),te=Q.getY(qe);xe.setZ(qe,(91e-5*Math.sin(43*Oe+7*te)+66e-5*Math.cos(57*te-21*Oe))/.012),Q.setXY(qe,.033+.934*te,.014+.972*Oe)}D.computeVertexNormals();let Fe=g("carpet-fiber","media/light/weave.webp");Fe.wrapS=Fe.wrapT=an,Fe.repeat.set(6,11),Fe.colorSpace=Tn;let Ce=new gt({name:"print",map:g("rug","media/light/carpet446999.webp"),color:Se?12043966:15391951,normalMap:Fe,normalScale:new Re(.26,.26),specular:1512465,shininess:9});Ce.userData.fabric=1,Ce.userData.slate=l,M("rug",D),v("rug",Ce,C,.017,8.14,H,B,.012,0,0,-Math.PI/2);for(let qe of[-1,1]){let Oe=C+qe*(H/2+.019);for(let te=0;te<125;te++){let De=8.14+(.5-te/124)*(B-.02);h("cloth",Oe,.011,De,.051+.016*Math.sin(te*3.17),.005,.011,.086*Math.cos(te*.72))}}}else{h("cloth",C,.008,8,ze-.25,.014,3.42);for(let B of[-1,1])for(let D of[.12,.155,.24])h("sage",C+B*((ze-.25)/2-D),.016,8,.016,.001,3.42-2*D),h("sage",C,.016,8+B*(1.71-D),ze-.25-D*2,.001,.016)}let N=r?3.03:C,Y=r?2.84:ze-.38;h("wood",N,.378,4.238,Y,.316,.34),h("marble",N,.55,4.238,Y+.03,.036,.356);for(let B=1;B<4;B++)h("trim",N+(B-2)*Y/4,.378,4.41,.008,.32,.006);h("trim",N,1.267,4.105,1.527,.875,.083),h(de,N,1.267,4.151,1.49,.837,.018),p("trim",N,.603,4.307,.9,.072,.102),be(N-(Y-.57)*.42,.57,4.24,.15),Pe(N+(Y-.57)*.42,4.245,.41,.568),O(N,4.237,Y+.03,.36,.16);let Z=Math.min(ze-.26,2.92);if(Ie){let B=Math.min(Z,Se?2.8:ee?2.64:2.59);O(C,9.23,Z,.94,.13),Ie.place(n.style,C,.015,9.23,B,Se?1.116:ee?.97:1.106,.962,Math.PI),q(C,9.23,B*1.46,1.74);for(let D of[-1,1])q(C+D*B*.344,9.23,B*.79,1.32);if(q(C,9.29,B*1.27,1.17,.021),w(C,.336,9.23,B*.94,.253,.82),w(C,.693,9.588,B*.86,.48,.131),!Se)for(let D of[-1,1])v("cushion",D>0?"sage":"rust",C+D*(B/2-.53),ee?.73:.738,9.255,.46,.442,.214,.39*D,-.092*D,.31),v("cushion","cloth",C+D*(B/2-.655),ee?.67:.68,9.078,.395,.26,.196,.283*D,.061*D,.23)}else A(C,9.23,Z);if(G&&!ee?Jf({mid:C,registerShape:M,mesh:v,block:O,cyl:y,shade:q,ceramic:se,plate:Ae,porcelain:je,steel:ye,titan:l}):U(C,7.96,Math.min(.98,ze*.32)),r&&n.style==="sand"&&$f({mid:C,mesh:v,registerShape:M,texture:g,titan:l,shade:q}),r){be(C,.455,7.96,.53,2);let B=C+.292;q(B,7.95,.255,.25,.457),_("stone",B,.543,7.95,.145,.191,.145),y("brass",B,.639,7.95,.052,.065,.052);for(let D=0;D<11;D++){let Q=D*2.4,xe=.27+.106*Math.sin(D*1.74)+.064*Math.cos(D*.78),Fe=Math.cos(Q)*(.11+.006*D),Ce=Math.sin(Q)*(.11+.006*D),qe=te=>[B+Fe*te*te,.652+xe*te,7.95+Ce*te*te],Oe=qe(0);for(let te=1;te<=6;te++){let De=te/6,He=qe(De),ht=He[0]-Oe[0],Ut=He[2]-Oe[2],xn=He[1]-Oe[1];if(y("#575738",He[0]-ht/2,He[1]-xn/2,He[2]-Ut/2,.0037,Math.hypot(ht,Ut,xn)+.002,.0037,-Q,-Math.atan2(Math.hypot(ht,Ut),xn)),te>1){let _n=Q+(te%2?1.24:-1.24),On=1-.52*De;v("leaf",["#4d6245","#748467","#536d4e"][(D+te)%3],He[0]+Math.cos(_n)*.032*On,He[1]+.012,He[2]+Math.sin(_n)*.032*On,.046*On,.082*On,.013,-_n,-1.18,.17)}Oe=He}if(D%3!==1)for(let te=0;te<9;te++){let De=te*2.4,He=.006+.018*(te/8);_(te%2?"#f1e6ba":"#fff1db",Oe[0]+He*Math.cos(De),Oe[1]+.018*Math.sin(te*3.62),Oe[2]+He*Math.sin(De),.034,.012,.021,-De,.44*Math.sin(te+1),.6*Math.sin(De))}}}if(r){let B=C-.24;y("brass",B,a-.025,7.94,.83,.046,.83),y("darkwood",B,a-.052,7.94,.79,.012,.79);for(let[D,Q,xe,Fe]of[[-.3,-.09,2.38,.235],[.13,.24,2.56,.211],[.21,-.19,2.247,.323]])L(B+D,7.94+Q,a-.055,xe,Fe)}else for(let B=0;B<3;B++)L(C-.18+.29*B,8+Math.sin(B*3.8)*.31,a,2.44-B*.13,.26+B*.055);let ce=ze-.25;if(r){h("darkwood",C,a/2,9.9,ce,a,.06),h("white",C,a-.055,9.647,ce,.11,.575),h("brass",C,a-.114,9.365,ce,.016,.032),h("light",C,a-.115,9.47,ce,.018,.053);let B=Math.min(ce*.73,3.3);h(ee?"marble":Se?"wood":"stone",C,a/2,9.826,B,a,.088);for(let D of[-1,1]){for(let Q=B/2+.055;Q<ce/2-.018;Q+=.063)h("wood",C+D*Q,a/2,9.82,.041,a,.085);if(h("brass",C+D*(B/2+.009),a/2,9.826,.018,a,.105),G&&D<0){let Q=C+D*1.98;h("brass",Q,1.696,9.728,.097,.94,.083),y("opal",Q,1.697,9.666,.076,.671,.076)}}if(l){h("stone",C,2.012,9.657,2.76,.114,.286),h("light",C,1.952,9.705,2.68,.009,.018);let D=2.069;be(C-.49,D,9.64,-.045,3);for(let[xe,Fe]of[-1,-.79,.819,1.013].entries()){let Ce=[.326,.187,.159,.258][xe],qe=C+Fe,Oe=["#326367","stone","#bc9772","marble"][xe];_(Oe,qe,D+Ce*.434,9.633,Ce*.632,Ce*.873,Ce*.577),y(Oe,qe,D+Ce*.864,9.633,Ce*.25,Ce*.27,Ce*.25),y("brass",qe,D+Ce,9.633,Ce*.268,.006,Ce*.268),q(qe,9.633,Ce*.74,Ce*.68,D+.001)}let Q=C+.418;v("handle","brass",Q,D+.187,9.64,.396,.396,.305,.12),h("darkwood",Q,D+.017,9.64,.248,.034,.122),ne(C,1.899,9.54,.49,1.18,!0)}else if(ee)for(let D of[-1,1])S(C+D*.516,1.77,9.745,.827,.921,D<0?"west":"north",Math.PI);else if(Se)S(C,1.76,9.745,Math.min(ze*.53,2.17),1.035,"west",Math.PI);else{let D=g("field","media/light/met436535.webp");D.offset.set(.034,.036),D.repeat.set(.928,.925),d.scale.x<0&&(D.offset.x=.962,D.repeat.x=-.928),S(C,1.77,9.745,1.446,1.188,"field",Math.PI),h("brass",C,2.496,9.592,.845,.032,.066),h("brass",C,2.499,9.706,.024,.026,.228),h("light",C,2.479,9.59,.785,.009,.044),ne(C,2.398,9.47,.71,1.25,!0)}}else{for(let B=0;B<Math.floor(ce/.062);B++)h("wood",1.68+B*.062,a/2,9.9,.043,a,.09);S(C,1.73,9.78,Math.min(ze*.59,1.92),.97,"south",Math.PI)}if(G){Pe(2.41,9.15,1.57,.017),q(2.41,9.15,.79,.79,.023),O(2.41,9.15,.63,.63,.11);let B=C+2.214,D=8.039;O(B,D,.938,.922,.12),Ie&&(Ie.place("chair",B,.015,D,.816,.98,.894,-1.85),w(B,.404,D,.5,.174,.674),w(B+.33,.672,D+.085,.126,.384,.629),q(B,D,1.46,1.37,.024));let Q=C+2.41,xe=9.146;O(Q,xe,.447,.447,.1),q(Q,xe,.938,.938,.026),y("stone",Q,.062,xe,.438,.095,.438),y("brass",Q,.12,xe,.379,.023,.379),y("brass",Q,.861,xe,.037,1.537,.037),y("darkwood",Q,.413,xe,.083,.595,.083);let Fe=new Ys([new Re(.252,-.158),new Re(.195,.158)],144),Ce=Fe.attributes.position;for(let Oe=0;Oe<Ce.count;Oe++){let te=Math.floor(Oe/2)%2===0?1.023:.974;Ce.setXYZ(Oe,Ce.getX(Oe)*te,Ce.getY(Oe),Ce.getZ(Oe)*te)}Fe.scale(1/.516,1/.316,1/.516),Fe.computeVertexNormals(),M("silk",Fe);let qe=new gt({color:14731673,emissive:16759913,emissiveIntensity:.73,side:Et,shininess:4});v("silk",qe,Q,1.49,xe,.516,.316,.516);for(let[Oe,te]of[[1.332,.254],[1.648,.197]])v("handle","brass",Q,Oe,xe,te*2.18,te*2.18,.047,0,0,Math.PI/2);_("opal",Q,1.468,xe,.125,.155,.125),ne(Q,1.331,xe,1.971,2.098,!0)}else ze>3&&!r&&Pe(1.875,9.24,1.03);R("living",Je-.25,5.07,C-.86,8.55,-.18),ne(C,2.27,7.8,5.4);let[fe,,oe]=Ne("dining"),_e=fe+oe*.5,Le=Math.min(1.2,oe*.54);if(r)for(let B of G?[6,10.5,15]:[6,10.5]){let D=B+1.452;h("wood",D,1.64,4.092,1.73,1.291,.053),h("cloth",D,1.64,4.125,1.647,1.207,.021),y(ee?"sage":"rust",D-.28,1.782,4.143,.667,.013,.667,0,0,Math.PI/2);for(let Q=0;Q<7;Q++)v("relief","brass",D+.136,1.603,4.166,.927-Q*.076,.927-Q*.076,.785);h("brass",D,2.392,4.169,.764,.03,.16),h("light",D,2.377,4.221,.741,.009,.038),ne(D,2.266,4.457,1.1,1.44,!0)}y("wood",_e,.38,6,Le*.4,.76,Le*.4),y("brass",_e,.05,6,Le*.48,.027,Le*.48),y("brass",_e,.729,6,Le*.986,.018,Le*.986),y(l||u?"marble":"wood",_e,.773,6,Le,.07,Le),q(_e,6,Le*2.2,Le*2.2),O(_e,6,Le,Le,.16);for(let B=0;B<(oe<2?2:4);B++){let D=B*Math.PI/(oe<2?1:2),Q=_e+Math.sin(D)*(Le*.5+.2),xe=6+Math.cos(D)*(Le*.5+.2);if(Ie)Ie.place("dining",Q,.002,xe,.455,.986,.536,D+Math.PI),w(Q,.427,xe,.4,.083,.443,D),w(Q+Math.sin(D)*.2,.685,xe+Math.cos(D)*.2,.39,.415,.066,D),q(Q,xe,.743,.785);else{p("sage",Q,.47,xe,.44,.1,.46,D),p("sage",Q+Math.sin(D)*.2,.695,xe+Math.cos(D)*.2,.44,.49,.1,D);for(let te of[-1,1])for(let De of[-1,1])y("darkwood",Q+te*.15,.21,xe+De*.15,.04,.46,.04)}let Fe=_e+Math.sin(D)*(Le/2-.169),Ce=6+Math.cos(D)*(Le/2-.169);y("cloth",Fe,.812,Ce,.306,.007,.306),se(Ae,Fe,.816,Ce,.247,.023,.247),p("sage",Fe,.843,Ce,.081,.023,.164,D+.05);for(let te of[-1,1])h(ye,Fe+te*Math.cos(D)*.135,.823,Ce-te*Math.sin(D)*.135,.013,.013,.164,D);let qe=Fe-.16*Math.sin(D)+.125*Math.cos(D),Oe=Ce-.16*Math.cos(D)-.125*Math.sin(D);y("glass",qe,.869,Oe,.076,.12,.076),r?y("glass",qe,.844,Oe,.07,.066,.07):y(ye,qe,.929,Oe,.076,.002,.076),O(Q,xe,.39,.39,.1)}if(L(_e,6,a,2.13,.39),ne(_e,2.08,6,4.5,4),l){y("wood",_e,.84,6,.099,.064,.099),se(ue,_e,.865,6,.263,.068,.263);for(let B=0;B<42;B++){let D=B*2.39996,Q=Math.sqrt(B/42)*.102;_(B%4?"#5b2534":"#803439",_e+Math.sin(D)*Q,.968-.053*(Q/.102)**2+Math.sin(D*2.37)*.011,6+Math.cos(D)*Q,.031,.034,.03)}}else{_("stone",_e,.915,6,.18,.228,.18),y("stone",_e,1.039,6,.081,.093,.081);for(let B=0;B<7;B++){let D=B*2.4,Q=.14+B*.032,xe=.27+.071*Math.sin(D),Fe=Math.sin(Q)*Math.cos(D)*xe,Ce=Math.sin(Q)*Math.sin(D)*xe;y("#465234",_e+Fe/2,1.05+xe/2,6+Ce/2,.004,xe+.02,.004,-D,-Q),v("leaf","#45612e",_e+Fe,1.05+xe*.8,6+Ce,.055,.11,.013,-D,-.89);for(let qe=0;qe<4;qe++)v("leaf",B%3?"white":"rust",_e+Fe+.017*Math.cos(1.57*qe),1.05+xe,6+Ce+.017*Math.sin(1.57*qe),.04,.058,.04,0,.3*Math.cos(qe))}}let ke=G?fe+.27:r?fe+oe-1:oe<2?fe+.56:oe>4?fe+4:fe+.833,J=G?9.71:oe<2?4.25:7.24,ge=oe<2?1:1.32;h("wood",ke,.47,J,ge,.72,.33),h("stone",ke,.84,J,ge+.035,.04,.37);for(let B=0;B<3;B++)h("brass",ke+(B-1)*ge/3,.675,J+(oe<2?.17:-.17),.164,.022,.032);be(ke-ge*.28,.86,J,.02),Pe(ke+ge*.3,J,.585,.86),O(ke,J,ge,.34,.1),R("dining",fe+oe-.155,4.72,_e-.135,6.03,-.29);let[k,,le]=Ne("kitchen"),re=o-.423;O(re,5.969,.72,3.13,.155),h("stone",o-.1,1.32,5.575,.05,.855,2.34),h("trim",o-.352,.064,5.575,.521,.126,2.34),r||h("stone",re,.919,5.575,.699,.056,2.34),h("light",o-.398,1.689,5.575,.067,.023,2.34),r&&(h("wood",o-.27,(a+2.888)/2,5.575,.383,a-2.888,2.34),h("darkwood",o-.37,2.886,5.575,.188,.013,2.34),h("brass",re-.334,.905,5.575,.018,.019,2.34));for(let B=0;B<4;B++){let D=4.7+B*.584;if(h(u?"#eae3d6":l?"#d5d9dc":ee?"sage":"wood",o-.269,2.137,D,.389,.875,.576),h("wood",o-.269,2.736,D,.389,.303,.576),h("brass",o-.479,1.885,D-.181,.029,.263,.016),B===3||r&&B===1)continue;let Q=B===0||B===2?3:1;for(let xe=0;xe<Q;xe++)h(u?"#e8dfd1":l?"#657787":"wood",o-.395,.116+(xe+.5)*.775/Q,D,.628,.775/Q-.008,.576),h("brass",o-.735,.058+(xe+1)*.775/Q,D,.054,.014,.3)}h("wood",re,a/2,7.123,.685,a,.747),h(de,re-.29,1.09,7.123,.147,2.082,.7);for(let[B,D]of[[.404,.641],[1.422,1.371]])p(ye,re-.345,B,7.123,.105,D,.677),h(de,re-.406,B,7.123,.018,D-.03,.648),h(ye,re-.445,B,6.866,.058,D*.62,.023);if(h("brass",re-.369,2.311,7.127,.051,.019,.335),h(ye,re-.423,1.655,7.243,.02,.192,.174),h(de,re-.438,1.656,7.243,.013,.179,.159),!r){for(let D=0;D<3;D++)h("light",re-.449,1.607+.039*D,7.255,.004,.008,.074-D*.016);p(ye,re,.95,5.219,.465,.019,.562),p(de,re,.96,5.219,.412,.008,.511),y("brass",re+.256,1.121,5.219,.039,.35,.039),y("brass",re+.148,1.284,5.219,.032,.218,.032,0,Math.PI/2),y("brass",re+.043,1.256,5.219,.036,.086,.036),Ze(re+.245,.95,4.855,"trim",.168);let B=6.447;h(de,re,.509,B,.636,.776,.576),h(ye,re-.322,.49,B,.028,.62,.555),h(de,re-.341,.472,B,.029,.453,.506),h(ye,re-.383,.672,B,.061,.031,.491),h("trim",re-.347,.826,B,.038,.104,.524);for(let D of[-.173,.173])y(ye,re-.385,.828,B+D,.052,.041,.052,0,Math.PI/2);h("light",re-.371,.83,B,.01,.013,.078),h(de,re,.966,B,.529,.038,.564);for(let D of[-1,1])for(let Q of[-1,1]){let xe=re+D*.116,Fe=B+Q*.131;y(ye,xe,.99,Fe,.148,.018,.148),y("trim",xe,1.005,Fe,.115,.024,.115);for(let Ce=0;Ce<2;Ce++)h(de,xe,1.017,Fe,.201,.029,.013,Ce*Math.PI/2)}if(y(ye,re-.107,1.11,B+.117,.211,.157,.211),y(de,re-.107,1.198,B+.117,.219,.022,.219),y(ye,re-.107,1.226,B+.117,.055,.041,.055),r)for(let D of[-1,1])v("handle",ye,re-.107,1.132,B+.117+D*.108,.072,.089,.075,Math.PI/2);h(ye,o-.371,1.716,B,.565,.101,.588),h(de,o-.655,1.723,B,.009,.067,.556),h("light",o-.514,1.663,B,.063,.014,.465),p("wood",re+.141,1.135,5.8,.041,.428,.339,0,.144);for(let D=0;D<3;D++)y(D%2?"stone":"white",re-.071,1.047,5.665+D*.141,.117,.196,.117),y("wood",re-.071,1.154,5.665+D*.141,.119,.026,.119)}if(le>3){let B=o-2.452;h("wood",B,.451,5.961,.71,.894,1.363),h("stone",B,.927,5.961,.839,.067,1.504);for(let D=0;D<2;D++)h("stone",B,.46,5.24+D*1.436,.838,.916,.068);if(O(B,5.961,.83,1.5,.14),se(ue,B,.963,5.928,.346,.122,.346),r){for(let D=0;D<23;D++)h(Se?"darkwood":"wood",B-.368,.45,5.315+.0585*D,.035,.855,.039);h("brass",B-.368,.054,5.96,.046,.028,1.345),Pe(B+.085,5.439,.314,.961),h("darkwood",B,.974,6.39,.362,.026,.27,.13)}if(Ie){let D=function(Q,xe,Fe,Ce,qe,Oe){let te=Ce?.074:.095;Ie.place(Ce?"lemon":"apple",B+Q,xe,5.928+Fe,te,Ce?.105:.086,te,qe,Oe)};q(B,5.928,.54,.54,.962),D(0,.979,0,!1,.78,-.02);for(let Q=0;Q<6;Q++){let xe=Q*Math.PI/3;D(.096*Math.cos(xe),.993,.096*Math.sin(xe),Q%2===1,-xe,.12*(Q%3-1))}for(let Q=0;Q<3;Q++){let xe=(Q*2+.5)*Math.PI/3;D(.056*Math.cos(xe),1.054,.056*Math.sin(xe),Q===1,-xe,-.22)}}else for(let D=0;D<6;D++)_(r?D%2?"#da7e17":"#86a12f":D%2?"rust":"sage",B+.089*Math.cos(1.26*D),1.083+(D===5?.103:0),5.928+.082*Math.sin(1.26*D),.104,.119,.105);L(B,5.96,a,2.173,.308)}r&&jf({w:o,k:re,kw:le,box:h,round:p,cyl:y,orb:_,mesh:v,registerShape:M,shade:q,steel:ye,enamel:de,porcelain:je,ceramic:se,bowl:ue,plate:Ae,plant:Pe,study:c,mirrorX:d.scale.x,mirrorZ:d.scale.z}),R("kitchen",k+.1,le>3?6.992:6.753,o-.48,5.84,le>3?-.145:-.242),ne(o-1.23,2.12,5.4,4.9);let[Te,,Me]=Ne("entry"),ie=Te+Me*.465;h("darkwood",ie,1.228,9.886,1.196,2.455,.138),h("wood",ie,1.186,9.799,1.031,2.361,.053);for(let B=0;B<6;B++)h("darkwood",ie+.47-B*.044,1.186,9.765,.017,2.36,.026);h("brass",ie-.393,1.085,9.748,.061,.296,.053),h("brass",ie-.303,1.097,9.706,.206,.031,.039),y("brass",ie,1.537,9.766,.038,.021,.038,0,0,Math.PI/2),h("stone",ie,.008,9.69,1.178,.016,.176),h("cloth",ie,.007,8.84,1.022,.014,1.258);for(let B of[-1,1])h("sage",ie,.015,8.84+B*.552,.965,.003,.071);$e(Te+.092,8.597,1.214,1.227,2.201,Math.PI/2),h("wood",o-.28,.51,8.79,.39,.815,1.51),O(o-.28,8.79,.39,1.51),h("darkwood",o-.277,.051,8.79,.32,.102,1.454),h("stone",o-.29,.94,8.79,.42,.055,1.55);for(let B=0;B<3;B++)h("wood",o-.48,.508,8.298+B*.492,.034,.805,.485),h("brass",o-.516,.824,8.298+B*.492,.041,.017,.214);if(be(o-.309,.969,8.411,.13),se(ue,o-.318,.969,8.801,.235,.069,.235),Pe(o-.293,9.273,.539,.969),L(ie,8.649,a,2.414,.311),r){let B=g("flowers","media/light/met436121.webp"),D=g("wave","media/light/met45434.webp");if(d.scale.x*d.scale.z<0)for(let Q of[B,D])Q.repeat.x=-1,Q.offset.x=1;S(o-.095,1.79,8.78,1.04,.875,"flowers",-Math.PI/2)}else S(o-.095,1.79,8.78,1.04,.84,"east",-Math.PI/2);R("entry",Te+Me*.305,7.653,ie+.154,9.691,-.149),ne(Te+Me*.56,2.28,8.51,7,4.3,!0);let Ee=r&&Zf(s,d,m,x);function We(B,D,Q){let xe=B+Q-.84,Fe=xe-.56;P((B+Fe)/2,D,Fe-B,.13,a),P(B+Q-.135,D,.27,.13,a),h("white",xe,(a+2.39)/2,D,1.18,a-2.39,.14);for(let Ce of[-1,1])h("wood",xe+Ce*.55,1.2,D,.065,2.4,.186);if(h("wood",xe,2.36,D,1.18,.11,.184),h("white",xe-.767,1.143,D+(D===4?.073:-.073),.144,.104,.021),h("brass",xe-.767,1.143,D+(D===4?.088:-.088),.057,.058,.016),Ee){Ee(xe,D);for(let Ce of[-1,1]){h("trim",xe,2.303,D+Ce*.04,1.04,.016,.025),h("brass",xe,.026,D+Ce*.049,1.051,.005,.007);for(let qe of[-1,1])h("brass",xe+qe*.524,1.175,D+Ce*.094,.008,2.285,.006)}}return xe}for(let B of n.rooms.filter(D=>D.media==="bath")){let[D,Q,xe]=Be(B),Fe=We(D,Q,xe);P(D,Q+1.25,.12,2.5,a,"stone"),P(D+xe,Q+1.25,.12,2.5,a,"stone"),h("stone",D+xe/2,a/2,9.91,xe,a,.06),h("marble",D+xe/2,.012,8.75,xe-.1,.023,2.4);let Ce=xe<2.5,qe=B.id==="shower",Oe=D+(Ce?1.395:xe/2+.036),te=Ce?1.021:xe-1.936,De=qe?"darkwood":"wood";for(let _t=1;_t<5;_t++)h("#b5a18d",D+xe*.5,_t*.612,9.873,xe-.145,.005,.014);for(let _t of[-1,1]){let un=_t<0?D+.061:D+xe-.061;for(let I=1;I<5;I++)h("#b5a18d",un,I*.612,8.741,.004,.003,2.26);for(let I=1;I<4;I++)h("#b5a18d",un,a*.5,7.5+I*.612,.004,a,.003)}h(De,Oe,.486,9.618,te,.494,.449),h("trim",Oe,.486,9.394,te-.01,.489,.013);for(let _t of[.365,.617]){h(De,Oe,_t,9.376,te,.236,.048);for(let un of[-.124,.124])y("brass",Oe+un,_t+.027,9.335,.016,.042,.016,0,0,Math.PI/2);y("brass",Oe,_t+.027,9.314,.016,.314,.016,0,Math.PI/2)}h(qe?"marble":"stone",Oe,.781,9.616,te+.038,.093,.536),q(Oe,9.591,te*1.8,.998,.026),O(Oe,9.61,te,.536),c&&!qe?$e(Oe,9.853,1.761,.98,.98,Math.PI,!0):$e(Oe,9.853,1.761,te-.047,1.161,Math.PI),Ze(Oe-.346,.83,9.671,"trim"),Ze(Oe-.423,.83,9.553,je,.148);for(let _t=0;_t<3;_t++){let un=Oe+.373+(_t===1?.006:0),I=.861+.056*_t,K=_t===1?"sage":"cloth";p(K,un,I,9.572,.172,.061,.288);for(let ae of[-1,1])p(K,un,I+.013*ae,9.434,.169,.025,.024)}for(let _t of[-1,1]){let un=Oe+_t*.5*te;y("brass",un,1.721,9.756,.044,.781,.044),y("light",un,1.735,9.756,.048,.682,.048);for(let I of[-.301,.301])y("brass",un,1.735+I,9.829,.022,.135,.022,0,0,Math.PI/2);r&&ne(un,1.603,9.634,1.19,1.28,!0)}let He=D+(Ce?.463:xe-.462);h("stone",He,.542,9.786,.684,1.085,.188),h("marble",He,1.104,9.775,.695,.046,.216),h(ye,He,.896,9.677,.247,.154,.03);for(let _t of[-1,1])y("brass",He+.05*_t,.894,9.655,.076+.013*_t,.017,.076+.013*_t,0,0,Math.PI/2);p(je,He,.294,9.567,.335,.255,.292),se(ue,He,.154,9.422,.393,.278,.546),_(je,He,.445,9.422,.392,.05,.539),O(He,9.505,.382,.687,.139),q(He,9.431,.719,.913,.028);let ht=Ce?.793:.904,Ut=Ce?1.331:1.54,xn=Ce?9.022:9.852,_n=D+.079+ht/2,On=xn-Ut/2;h("marble",_n,.051,On,ht,.052,Ut),h(ye,_n,.078,xn-.174,.433,.005,.031),h("glass",D+.08+ht,1.129,On+.207,.019,2.111,Ut-.414);for(let _t of[xn,xn-Ut+.414])h("brass",D+.08+ht,1.129,_t,.023,2.127,.024);h("brass",D+.08+ht,2.188,On+.207,.028,.028,Ut-.407),h("brass",D+.08+ht,1.039,xn-Ut+.485,.046,.275,.026),O(_n,On,ht,Ut,.093);let Bn=xn-.557;y("brass",D+.156,1.632,Bn,.028,1.272,.028),y("brass",D+.336,2.249,Bn,.03,.394,.03,0,Math.PI/2),y("brass",_n,2.216,Bn,.332,.049,.332),y(ye,_n,2.188,Bn,.309,.013,.309),y("brass",D+.17,1.039,Bn,.061,.312,.061,0,0,Math.PI/2),h("marble",D+.168,1.414,Bn-.392,.206,.034,.364);for(let _t=0;_t<3;_t++)Ze(D+.171,1.432,Bn-.5+_t*.101,_t===1?"white":"trim",.177+_t*.032);F.bath(D,Oe,D+xe-.139,Bn,xn,_n),h("cloth",Oe,.031,8.906,te-.038,.012,.593),R(B.id,Fe+(Ce?.209:.135),7.82,qe?_n+.186:Oe-.143,qe?Bn:9.423,-.287),ne(Fe,2.38,8.77,Ce?5.3:6.5,4,!0)}for(let B of n.rooms.filter(D=>["main","second","third","fourth"].includes(D.id))){let[D,,Q]=Be(B),xe=We(D,4,Q);P(D,2,.12,4,a),W(D,0,Q,!0,a),h("wood",D+Q*.5,.28,.05,Q,.56,.12),h("floorboards",D+Q*.5,.007,2,Q-.1,.013,3.95),h("cloth",D+1.98,.016,2,2.5,.005,3.12);for(let te of[-1,1])for(let De of[.043,.098])h("sage",D+1.98+te*(1.25-De),.019,2,.016,.001,3.12-2*De),h("sage",D+1.98,.019,2+te*(1.56-De),2.5-2*De,.001,.016);if(r){h("white",D+Q/2,a-.05,.225,Q,.1,.44),h("trim",D+Q/2,a-.108,.186,Q-.17,.018,.027),h("marble",D+Q/2,.554,.083,Q-.14,.028,.161);for(let te of[-1,1]){let De=te<0?.92:.738,He=te<0?D+.456+De/2:D+Q-.463-De/2;v("voile",$,He,(a+.482)*.5,.134,De,a-.688,.082),h("trim",D+Q*.5+te*(Q*.5-.54),a-.111,.151,.84,.016,.044)}v("drape","cloth",D+Q-.415,(a-.076)/2,.186,.197,a-.164,.68,-Math.PI/2),v("drape","cloth",D+.417,(a-.076)/2,.212,.174,a-.164,.712,-Math.PI/2)}else for(let te=0;te<9;te++)y("cloth",D+Q-.11-te*.071,a/2,.17+.05*Math.sin(te*1.8),.148,a-.05,.115);let Fe=l&&B.id==="fourth";Fe&&($e(D+1.719,3.907,1.625,1.124,1.124,Math.PI,!0),h("wood",D+1.719,.892,3.831,1.578,.121,.206),h("brass",D+1.719,.954,3.831,1.578,.007,.206),Ze(D+1.285,.958,3.816,je,.136),Ze(D+1.413,.958,3.831,"brass",.092),Pe(D+2.299,3.824,.324,.958),O(D+1.719,3.831,1.578,.206,.085));let Ce=D+.15;h(Fe?"#a0c3b4":B.id==="third"?"darkwood":"wood",Ce,1.025,2,.16,2.05,3.3),h("light",Ce+.02,2.07,2,.18,.026,3.28);for(let te of[-1,1])h("brass",Ce+.091,1.03,2+te*1.578,.019,2.037,.021);let qe=Fe?"#bfddca":B.id==="second"?"sage":r&&B.id==="main"?"velvet":"cloth";if(u&&B.id==="main")for(let te=0;te<11;te++)for(let De=0;De<5;De++){let He=.75+te*.25,ht=.519+De*.231;p("velvet",Ce+.105,ht,He,.15,.231,.25),te<10&&De<4&&_("brass",Ce+.153,ht+.115,He+.125,.018,.019,.019)}else for(let te=0;te<10;te++){let De=f?.357*Math.sqrt(1-((te-4.5)/5)**2):0;p(qe,Ce+.1,.945+De/2,.785+.27*te,.13,1.096+De,.264)}for(let te=0;te<40;te++){let De=f?.146:.51;h(Fe?"#accfc0":"wood",Ce+.095,2.025-De/2,.438+te*.08,.042,De,.036)}for(let te of B.id==="third"?[1.28,2.68]:[2]){let De=B.id==="third"?1:B.id==="main"?1.93:1.62;q(D+1.4,te,3.44,De*1.72,.022),h("darkwood",D+1.28,.089,te,1.93,.146,De-.207),h("wood",D+1.28,.273,te,2.15,.326,De);for(let ht of De>1?[-.25,.25]:[0])h("darkwood",D+2.369,.267,te+De*ht,.032,.23,De>1?De/2-.062:De-.069),h("brass",D+2.394,.334,te+De*ht,.028,.018,.233);p("white",D+1.33,.49,te,2.09,.25,De);let He=l?{main:5401482,second:11243906,third:4414843,fourth:6787716}[B.id]:u&&B.id==="fourth"?8825792:B.id==="third"?6716297:B.id==="main"?ee?3039570:Se?9717031:9204317:12089430;F.bed(D,te,De,He),O(D+1.34,te,2.25,De+.14)}if(B.id!=="third"){for(let te of[.72,3.31]){y("darkwood",D+.59,.329,te,.417,.53,.417);for(let De=0;De<42;De++){let He=De*Math.PI/21;h("wood",D+.59+.212*Math.sin(He),.331,te+.212*Math.cos(He),.023,.505,.023,He)}y("brass",D+.59,.068,te,.401,.062,.401),y("brass",D+.59,.593,te,.467,.031,.467),y("marble",D+.59,.624,te,.493,.038,.493),O(D+.59,te,.464,.464,.083),F.pendant(D+.58,te,a,1.525),r&&ne(D+.731,1.31,te,1.69,1.72,!0)}be(D+.59,.644,3.31,.131),Pe(D+.59,.72,.334,.644)}else F.pendant(D+.609,1.98,a,1.626),r&&ne(D+.78,1.397,1.98,2.17,1.76,!0),y("wood",D+.623,.311,1.98,.273,.598,.273),y("brass",D+.623,.62,1.98,.284,.03,.284);h(Fe?"#89aa99":"wood",D+Q-.32,a/2,2,.47,a,1.56),O(D+Q-.32,2,.48,1.57);for(let te=0;te<3;te++){if(h(Fe?"#a9cdbf":l&&B.id==="main"?"wood":"darkwood",D+Q-.568,a*.505,1.485+te*.515,.035,a*.974,.504),Fe){let De=D+Q-.592,He=1.485+te*.515;for(let ht of[-1,1])h("#d7e8dc",De,1.32,He+ht*.19,.018,2.32,.012);h("#d7e8dc",De,.16,He,.018,.012,.39);for(let ht=0;ht<18;ht++){let Ut=(ht+.5)*Math.PI/18;h("#d7e8dc",De,2.48+.19*Math.sin(Ut),He+.19*Math.cos(Ut),.018,.034,.012,0,0,-Ut)}}h("brass",D+Q-.619,1.288,1.613+te*.515,.059,.72,.019)}if(B.id==="second"){let te=D+Q-.353;h("wood",te,.744,.693,.563,.064,.991);for(let De of[.257,1.139])h("wood",te,.378,De,.56,.72,.041);O(te,.693,.55,.991,.105),h(ye,te-.053,.79,.587,.225,.017,.323),h(de,te+.079,.896,.587,.021,.198,.321,0,-.2),be(te,.779,.995),y("darkwood",te-.537,.239,.723,.084,.426,.084),y("brass",te-.537,.034,.723,.34,.04,.34),p("sage",te-.537,.49,.723,.392,.123,.382),O(te-.537,.723,.373,.373,.113),L(te,.863,a,1.54,.19)}if(Q>5){Pe(D+Q-.664,.52,1.21),O(D+Q-.664,.52,.524,.524,.106);let te=D+2.932;for(let De of[-1,1]){for(let He of[-1,1])y("darkwood",te+.182*He,.226,2+.628*De,.048,.327,.048),y("brass",te+.182*He,.054,2+.628*De,.048,.066,.048);y("brass",te,.118,2+.628*De,.016,.361,.016,0,Math.PI/2)}p("darkwood",te,.369,2,.47,.048,1.414),p("brass",te,.392,2,.472,.009,1.416);for(let De=-4;De<=4;De++)p("cloth",te,.458,2+De*.159,.506,.131,.158);O(te,2,.51,1.443,.144),be(te,.524,2.372,.118),S(D+Q*.55,1.58,3.9,1.61,1.12,r?"wave":"south",Math.PI),r&&(h("brass",D+Q*.55,2.319,3.813,.057,.042,.217),h("brass",D+Q*.55,2.319,3.692,.795,.032,.064),h("light",D+Q*.55,2.302,3.692,.751,.007,.039),ne(D+Q*.55,2.228,3.702,.54,1.43,!0))}R(B.id,Math.min(xe-.105,D+5.26),3.42,D+1.37,1.764,Q>5?-.175:-.211);let Oe=D+Q*(B.id==="second"?.625:.68);R(B.id+"-view",Oe,.636,Oe,-5,-.09),ne(D+1.55,2.46,2.43,4,6,!0)}let mt=pe();return Ie?.fill(),mt}function t_(s,e){let t=new Gt(6,13.5),n={name:"PoolWater",uniforms:{...En.ReflectorShader.uniforms,textureMatrix:{value:new tt},time:{value:0}},vertexShader:`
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
      }`},i=e.ultra?1024:512,r=e.reflections?new En(t,{shader:n,textureWidth:i,textureHeight:i,multisample:0,clipBias:.001}):new pt(t,new Lt(n));r.position.set(5.2,-.057,9),r.rotation.x=-Math.PI/2,r.layers.set(1);let o=r.onBeforeRender;r.onBeforeRender=function(...a){e.reduced||(this.material.uniforms.time.value=performance.now()*64e-5),o.apply(this,a)},s.add(r)}function gd(s,e,t){let{root:o,box:a,round:c,cyl:l,orb:u,shade:f,plant:d,windowWall:m,environment:g,wall:x,block:h,stop:p,light:v,downlights:M,fixture:_,finish:y}=cr(s,19,18,{...e,u:null},t),S=new gt({color:11384763,specular:16578798,shininess:76}),A=new gt({color:3422268,specular:6512729,shininess:24}),U=Math.PI/2;g(["north","east","south","west"],.01,.95);let b=(R,P,O,W)=>a("stone",R,-.123,P,O,.246,W);b(6.3,1.125,12.6,2.25),b(6.3,16.875,12.6,2.25),b(1.1,9,2.2,13.5),b(10.4,9,4.4,13.5),a("floorboards",15.8,-.1,9,6.4,.2,18);for(let R of[2.04,8.36]){a("marble",R,.003,9,.32,.038,13.51);for(let P=0;P<=18;P++)a("trim",R,.022,2.25+.75*P,.319,.001,.006)}for(let R of[2.09,15.91]){a("marble",5.2,.003,R,6.64,.038,.32);for(let P=-4;P<=4;P++)a("trim",5.2+.75*P,.022,R,.006,.001,.319)}h(5.2,9,6,13.5,.18),t_(o,e);for(let R of[12.47,13.05]){let P=new Kn([[8.47,0],[8.47,.39],[8.41,.6],[8.24,.69],[8.04,.63],[7.91,.45],[7.86,-.24]].map(([W,q])=>new z(W,q,R))),O=new pt(new di(P,29,.024,10,!1),S);O.castShadow=O.receiveShadow=!0,o.add(O),l(S,8.47,.032,R,.126,.026,.126)}h(8.29,12.76,.45,.61),m(0,0,19,!0,4.4),m(0,0,18,!1,4.4),x(19,9,.16,18,4.4,"white"),x(9.5,18,19,.16,4.4,"stone"),a("white",9.5,4.4+.08,9,19,.16,18);for(let R=0;R<74;R++){let P=.13+R*.243;for(let[O,W]of[[1.26,2.52],[10.16,4.87]])a("wood",O,4.4-.115,P,W,.218,.106)}for(let R of[2.57,7.67])a("darkwood",R,4.4-.147,9,.13,.291,18),a("light",R,4.4-.297,9,.071,.012,17.85);for(let R=0;R<4;R++){let P=2.25+4.5*R;a("white",5.12,4.4-.072,P,4.96,.14,4.4),a("brass",5.12,4.4-.155,P,4.94,.024,.016)}for(let R of[1.9,6.35,10.81,15.26])x(.21,R,.42,.47,4.4,"marble"),a("brass",.43,4.4/2,R,.016,4.4,.049),a("light",.438,2.15,R,.025,1.72,.041);for(let R of[.76,9.4,11.8])for(let P of[.73,17.24])d(R,P,1.79),h(R,P,.78,.78);m(12.6,0,9.6,!1,4.4,4.8),h(12.6,1.85,.1,3.7),h(12.6,7.75,.1,3.7),x(15.8,9.6,6.4,.176,4.4,"white");for(let R of[11.225,16.375])x(12.6,R,.18,3.25,4.4,"wood");a("wood",12.6,3.7,13.8,.18,1.4,2.15);for(let R of[12.84,14.76])a("brass",12.6,1.5,R,.212,3,.042);for(let R of[11.225,16.375]){for(let P=-16;P<=16;P++)a("darkwood",12.481,2.2,R+P*.092,.069,4.4,.041);a("light",12.422,2.22,R,.045,1.53,.046)}M(19,9.45,4.4);for(let R of[2.1,6.65,11.1,15.6])v(10.9,3.05,R,9.1,5),_(11.52,R,4.4-.22,2.74,.39);function w(R,P,O,W=0){l("cloth",R,P,O,.149,.49,.149,W,0,U),l("sage",R,P,O,.15,.09,.15,W,0,U)}function T(R,P,O){l("glass",R,P+.105,O,.071,.21,.071),l("#b6d1cc",R,P+.083,O,.065,.155,.065),l(S,R,P+.224,O,.04,.034,.04)}for(let R of[2.52,5.48,8.44,11.4,15.6]){h(11.06,R,2.14,.843),f(11.06,R,3.11,1.58);for(let O of[-1,1])a("darkwood",11.04,.178,R+O*.342,1.96,.296,.069);c("wood",11.06,.318,R,2.14,.13,.84),c("cloth",10.658,.452,R,1.33,.151,.8),c("cloth",11.674,.637,R,.81,.149,.8,0,.513),c("sage",11.858,.836,R,.219,.122,.64,0,.515),w(10.243,.598,R);let P=R+.763;l("brass",10.69,.04,P,.409,.08,.409),l("brass",10.69,.285,P,.04,.49,.04),l("marble",10.69,.534,P,.485,.061,.485),T(10.68,.565,P),h(10.69,P,.43,.43,.142)}p("pool",5.62,17.17,4.67,4.03,-.18);function L(R){h(R,1.78,.87,2.16),f(R,1.78,1.54,2.86),c(A,R,.13,1.78,.895,.2,2.06),a("#1c2228",R,.233,1.78,.637,.034,1.98),c(A,R,.306,1.78-.868,.86,.18,.41),l(A,R,.175,1.78+.965,.17,.842,.17,0,U);for(let O of[-1,1])a(S,R+O*.377,.24,1.78,.031,.026,1.85),c(A,R+O*.391,.772,1.78-.612,.085,1.26,.128,0,0,.185),c(A,R+O*.391,1.115,1.78-.216,.072,.079,.593,0,0,-.159),l(S,R+O*.391,1.102,1.78-.117,.073,.154,.073,0,0,U-.159),l("#b6b4a8",R+O*.263,1.071,1.78-.457,.096,.106,.096);c(A,R,1.106,1.78-.462,.816,.09,.265),c(A,R,1.349,1.78-.44,.509,.377,.081,0,0,-.24),a("#0c1f28",R,1.349,1.78-.39,.465,.301,.012,0,0,-.24);for(let O=-9;O<=9;O++){let W=.051+.048*Math.sin(O*.57);a("#65adae",R+.021*O,1.306+W/2,1.78-.37-.119*W,.012,W,.005,0,0,-.24)}a("light",R,1.437,1.78-.403,.302,.009,.009,0,0,-.24),l("#ad392c",R,1.174,1.78-.409,.082,.047,.082)}for(let R of[13.93,15.83,17.73])L(R);d(18.29,3.57,1.6),h(18.29,3.57,.742,.742),a("#393d41",16.1,.009,7.05,5.44,.013,4.27);for(let R=0;R<2;R++){let P=6.31+R*1.68;h(15.63,P,1.59,.53);for(let O of[-1,1])c(A,15.63+O*.535,.067,P,.072,.08,.519),a(S,15.63+O*.537,.244,P,.084,.369,.107);a(A,15.61,.352,P,1.39,.074,.089),c("trim",15.157,.462,P,.477,.137,.411),c("trim",15.948,.624,P,1.047,.131,.411,0,.306)}for(let R of[4.88,8.82])h(18.4,R,.79,.15),a(A,18.4,.035,R,.78,.07,.11),c(A,18.445,.655,R,.1,1.35,.12,0,.182);h(18.4,6.85,.79,3.95);for(let R=0;R<3;R++){let P=18.248+R*.115,O=.456+R*.408;for(let W of[-1,1])a(A,P+W*.13,O-.041,6.85,.118,.086,4.05);for(let W=-5;W<=5;W++){let q=6.85+W*.351,X=.165+.055*R+.006*W;l(S,P,O+X/2,q,.041,.42,.041,0,U);for(let ne of[-1,1])l(A,P+ne*.137,O+X/2,q,X,.161,X,0,U),l(S,P+ne*.221,O+X/2,q,X*.39,.011,X*.39,0,U)}}for(let R=0;R<54;R++)a("wood",13.04+R*.107,2.24,9.473,.063,4.31,.093);for(let R of[14.5,17.25])v(R,3.51,6.52,13,6);p("gym",13.41,5.7,16.55,1.46,-.174),a("wood",15.8,3.348,13.8,6.4,.23,8.4),a("darkwood",15.8,3.193,13.8,5.76,.13,7.76);for(let R of[12.945,18.65])a("light",R,3.112,13.8,.035,.032,7.75);for(let R of[9.977,17.623])a("light",15.8,3.112,R,5.73,.032,.035);for(let R=0;R<75;R++)a("wood",18.868,1.625,9.775+R*.109,.11,3.25,.065);for(let[R,P,O]of[["light",18.761,1.86],["brass",18.73,1.792],["marble",18.681,1.731]])l(R,P,1.815,13.8,O,.081,O,0,U);for(let R of[11.65,15.95]){h(16.088,R,2.165,.946),f(16.088,R,3.525,1.893),a("darkwood",16.085,.329,R,1.769,.586,.684),a("brass",16.085,.055,R,1.805,.047,.717),c("cloth",16.088,.699,R,2.149,.244,.939),c("sage",16.531,.821,R,.612,.025,.968),c("cloth",16.85,.899,R,.464,.161,.63),w(15.399,.898,R);for(let P=0;P<3;P++)u("trim",16.32+.077*P,.872,R-.22+.14*P,.11,.071,.137),_(17.96+.188*P,R-.11+P*.19,3.14,2.28+.23*P,.26-.033*P);v(17.642,2.443,R,7.44,4.4),d(13.7,R,1.57),h(13.7,R,.733,.733)}for(let R of[10.414,17.186])d(18.144,R,1.518),h(18.144,R,.686,.686);h(18.22,13.8,.722,5.49),a("darkwood",18.221,.344,13.8,.645,.57,5.49),a("marble",18.221,.644,13.8,.723,.087,5.46),a("light",17.896,.553,13.8,.008,.026,5.325);for(let R of[11.6,16])for(let P=-1;P<=1;P++){let O=.798+P*.021;l("cloth",18.05,O,R+P*.175,.121,.217+.042*P,.121),u("opal",18.05,O+.156+P*.021,R+P*.175,.029,.071,.032)}return l("brass",18.245,.724,13.8,.515,.072,.515),l("stone",18.245,.821,13.8,.474,.18,.474),l("#8fb2a9",18.245,.913,13.8,.432,.008,.432),v(17.601,1.702,13.8,4.95,3.7),v(14.315,2.803,13.8,6.41,5.79),p("spa",13.03,12.77,17.387,15.48,-.154),y()}function xd(s,e,t){if(e.estate&&["pool","gym","spa"].includes(e.a.id))return gd(s,e,t);let n=e.a.id==="roof",{box:i,round:r,mesh:o,orb:a,cyl:c,art:l,sofa:u,table:f,plant:d,fixture:m,stop:g,wall:x,block:h,windowWall:p,shade:v,environment:M,light:_,downlights:y,finish:S}=cr(s,16,17,{...e,u:null},t),A=4.7;M(n?["north","east","south","west"]:["park","east","garden","park"],n?.09:-.055,n?.83:1.04),i("stone",8,-.13,8.5,16,.26,17);for(let b=1;b<17;b++)i("#ae9780",8,.003,b,16,.004,.007),i("#ae9780",b,.003,8.5,.007,.004,17);function U(b,w){for(let T of[-3,3])for(let L of[-2.8,2.8])i("wood",b+T,1.58,w+L,.2,3.16,.2),h(b+T,w+L,.2,.2);for(let T=-10;T<=10;T++)i("wood",b+T*.34,3.25,w,.136,.25,6.6);for(let T of[-2.8,2.8])i("darkwood",b,3.1,w+T,6.96,.23,.22);u(b,w+2.05,3.1),u(b,w-2.05,3.1,-1),f(b,w,1.36)}if(n){for(let b=0;b<2;b++){let w=b?15.95:.05,T=b?16.95:.05;i("trim",w,1.17,8.5,.08,.05,17),i("glass",w,.57,8.5,.035,1.13,17),i("trim",8,1.17,T,16,.05,.08),i("glass",8,.57,T,16,1.13,.035);for(let L=0;L<17;L+=1.5)i("trim",w,.55,L,.055,1.1,.052),i("trim",L,.55,T,.055,1.1,.052)}U(5,7);for(let b=0;b<12;b++)d(14.96,b+2,1.32+b%3*.35),d(1+b,15.92,1.26+b%4*.19);h(14.96,7.4,1.1,13),h(6,15.92,14,1.5);for(let b=0;b<5;b++){let w=3+2*b;i("wood",w,.24,1.53,.9,.29,2),r("cloth",w,.47,1.53,.89,.18,1.98),r("sage",w,.63,2.14,.78,.21,.57),h(w,1.53,.96,2)}g("roof",10.25,10.47,4.2,6.35,-.11),g("skyline",1.11,5.65,-10,5.4,-.1),g("lounge",3.55,7.84,6.2,6.4,-.16)}else{i("white",8,A+.1,5,16,.2,10),y(16,10,A),x(8,0,16,.18,A,"stone"),x(16,5,.19,10,A,"wood"),p(0,0,10,!1,A),p(0,10,16,!0,A,8),h(3.4,10,6.8,.1),h(12.6,10,6.8,.1);for(let b of[1,5,11,15])x(b,9.92,.32,.39,A,"stone");for(let b=0;b<96;b++)i("wood",1+b*.083,A*.5,.22,.047,A,.18);l(4.95,2.5,.36,3.6,1.72,"west"),i("marble",5.5,.64,2.14,5.72,1.19,1.11),i("light",5.5,.14,2.14,5.76,.09,1.15),i("stone",5.5,1.24,2.14,5.81,.12,1.19),h(5.5,2.14,5.8,1.21),d(3.46,2.21,.7,1.3);for(let b=0;b<12;b++)m(5+Math.cos(b*2.4)*2.1,3+Math.sin(b*2.4)*.79,A,2.77+b%5*.3,.29);for(let b of[11.03,14.04]){i("marble",b,1.52,.16,2.5,3.04,.19);for(let w of[-1,1])i("brass",b+.526*w,1.37,.29,1.04,2.74,.1);i("trim",b,3.23,.18,.57,.2,.12),i("light",b,3.25,.27,.23,.049,.06),i("trim",b+1.36,1.27,.18,.16,.64,.111),c("light",b+1.36,1.27,.26,.07,.02,.07,0,0,Math.PI/2),_(b,3.6,1.33,13,6)}for(let b of[1.01,9.1,15.4])d(b,1,2.07);u(3.1,8.44,3.26),f(3.1,7,1.3),u(12.65,8.44,3.4),f(12.65,7,1.3);for(let b of[3,7,12])_(b,3.35,3.5,15,8);for(let b=0;b<15;b++){d(.6+b,16.25,1.05+b%4*.33);for(let w of[1,14.97])d(w,10.9+b*.38,.82+b%4*.36)}h(8,16.25,15,.96);for(let b of[1,15])h(b,13.4,1.1,6);for(let b of[2.2,5.95,10.3,13.68])for(let w of[11.54,15.31])d(b,w,1.62),h(b,w,.77,.77);for(let b of[4.25,11.86]){i("wood",b,.46,15.12,2.44,.14,.61),h(b,15.12,2.53,.76);for(let w of[-1,1])i("stone",b+w*.91,.24,15.12,.19,.48,.58)}g("lobby",7.93,8.48,5.3,1.6,.01),g("lifts",10.25,4.12,12.7,.1,-.03),g("garden",7.96,12.64,3,14.1,-.05),g("bench",3.35,13.61,8,10.3,-.025)}return S()}var ds=(s,e)=>Math.hypot(s.x-e.x,s.z-e.z),xo=(s,e,t)=>Math.max(e,Math.min(s,t)),_d=s=>Math.atan2(Math.sin(s),Math.cos(s)),vc=s=>s*s*(3-2*s),go=(s,e,t)=>s+(e-s)*t;function vd(s){let t=Math.min(s,1-s)/.22;if(t>=1)return(s-.22/2)/(1-.22);let n=.22*t*t*t*(1-t/2)/(1-.22);return s>.5?1-n:n}function yd(s,e,t){let n=[s,...t],i=[0];for(let p=1;p<n.length;p++)i.push(i[p-1]+ds(n[p-1],n[p]));let r=i.at(-1),o=p=>{let v=1;for(;v<i.length-1&&p>i[v];)v++;let M=(p-i[v-1])/(i[v]-i[v-1]||1);return{x:go(n[v-1].x,n[v].x,M),z:go(n[v-1].z,n[v].z,M)}},a=144,c=new Float64Array(a+1),l=s.yaw+_d(e.yaw-s.yaw),u=e.keepHeading?0:vc(xo((r-.65)/1.85,0,1)),f=s.yaw;for(let p=0;p<=a;p++){let v=p/a,M=r*vd(v),_=o(Math.max(0,M-.54)),y=o(Math.min(r,M+1.08));ds(_,y)>.01&&(f+=_d(Math.atan2(_.x-y.x,_.z-y.z)-f));let S=go(s.yaw,l,vc(v)),A=u*vc(Math.min(1,v/.34,(1-v)/.4));c[p]=S+A*xo(f-S,-1.55,1.55)}let d=new Float64Array(a+1);d[0]=s.yaw,d[a]=l;for(let p=1;p<a;p++){let v=Math.min(11,p,a-p);for(let M=-v;M<=v;M++)d[p]+=c[p+M]*(v+1-Math.abs(M));d[p]/=(v+1)**2}let m=new Float64Array(a+1),g=xo(470+r*362,780,6100);for(let p=1;p<=a;p++)m[p]=m[p-1]+Math.max(g/a,Math.abs(d[p]-d[p-1])*390);let x=m[a];function h(p,v){let M=p*x,_=1;for(;_<a&&m[_]<M;)_++;let y=(M-m[_-1])/(m[_]-m[_-1]),S=(_-1+y)/a,A=o(r*vd(S));v.x=A.x,v.z=A.z,v.yaw=go(d[_-1],d[_],y),v.pitch=go(s.pitch,e.pitch,vc(S))}return{duration:x,sample:h}}function Md({width:s,depth:e,blocks:t}){let n=(d,m)=>d>.27&&m>.27&&d<s-.27&&m<e-.27&&!t.some(([g,x,h,p])=>d>=g&&d<=h&&m>=x&&m<=p);function i({x:d,z:m}){if(n(d,m))return{x:d,z:m};let g=[xo(d,.3,s-.3)],x=[xo(m,.3,e-.3)];for(let[v,M,_,y]of t)g.push(v-.03,_+.03),x.push(M-.03,y+.03);let h,p=1/0;for(let v of g)for(let M of x){let _=(d-v)**2+(m-M)**2;_<p&&n(v,M)&&(h={x:v,z:M},p=_)}return h}function r(d,m){let g=m.x-d.x,x=m.z-d.z;for(let[h,p,v,M]of t){if(d.x<h&&m.x<h||d.x>v&&m.x>v||d.z<p&&m.z<p||d.z>M&&m.z>M)continue;if(!g||!x)return!1;let _=((g>0?h:v)-d.x)/g,y=((g>0?v:h)-d.x)/g,S=((x>0?p:M)-d.z)/x,A=((x>0?M:p)-d.z)/x;if(_<=A&&S<=y)return!1}return!0}function o(d){let m=[];for(let[g,x,h,p]of t)for(let v of[g-d,h+d])for(let M of[x-d,p+d])n(v,M)&&m.push({x:v,z:M});return{nodes:m,edges:[]}}function a(d,m,{nodes:g,edges:x}){let h=g.map(_=>r(d,_)?ds(d,_):1/0),p=g.map(_=>ds(_,m)),v=new Int32Array(g.length).fill(-1),M=new Uint8Array(g.length);for(;;){let _=-1,y=1/0;for(let S=0;S<g.length;S++){let A=h[S]+p[S];!M[S]&&A<y&&(_=S,y=A)}if(_<0)return[];if(r(g[_],m)){let S=[m];for(;_>=0;_=v[_])S.push(g[_]);return S.reverse()}M[_]=1,x[_]||(x[_]=[],g.forEach((S,A)=>{_!==A&&r(g[_],S)&&x[_].push([A,ds(g[_],S)])}));for(let[S,A]of x[_])h[_]+A<h[S]&&(h[S]=h[_]+A,v[S]=_)}}function c(d,m){if(m.length<2)return m;let g=[];for(let x=0;x<m.length-1;x++){let h=x?m[x-1]:d,p=m[x],v=m[x+1],M=ds(h,p),_=ds(p,v),y=[p];for(let S=Math.min(.36,M*.45,_*.45);S>.02;S/=2){let A=[0,.25,.5,.75,1].map(U=>{let b=(1-U)**2*S/M,w=U*U*S/_;return{x:p.x+(h.x-p.x)*b+(v.x-p.x)*w,z:p.z+(h.z-p.z)*b+(v.z-p.z)*w}});if(A.every((U,b)=>n(U.x,U.z)&&(!b||r(A[b-1],U)))){y=A;break}}g.push(...y)}return g.push(m.at(-1)),g}let l,u;function f(d,m){let g=i(m);if(!g||!n(d.x,d.z))return[];if(r(d,g))return[g];l||(l=o(.07));let x=a(d,g,l);return x.length?c(d,x):(u||(u=o(.002)),c(d,a(d,g,u)))}return{route:f,valid:n,snap:i,clear:r}}var _o=(s,e,t)=>Math.max(e,Math.min(s,t)),Iu=(s,e)=>Math.hypot(e.x-s.x,e.z-s.z),n_=s=>s*s*(3-2*s);function bd(s){s?.userData.probes?.reset();let e=new Set;s?.traverse(t=>{t.isReflector&&e.add(t.getRenderTarget()),t.isInstancedMesh&&e.add(t),t.shadow&&e.add(t.shadow);for(let n of Object.values(t.material?.uniforms||{}))n.value?.isTexture&&e.add(n.value);for(let n of[t.material,t.material?.map,t.material?.bumpMap,t.material?.normalMap,t.geometry,t.material?.userData?.contactMap])n?.dispose&&e.add(n)});for(let t of e)t.dispose()}function i_(s,e){let t=[];s.traverse(n=>{n.isInstancedMesh&&!n.material.transparent&&(n.geometry.index||n.geometry.attributes.position).count*n.count>=3e4&&t.push(n),e&&n.isReflector&&n.getRenderTarget().setSize(320,320),e&&n.shadow&&n.shadow.mapSize.min(new Re(1024,1024))});for(let n of t){let i=new Map;for(let r=0;r<n.count;r++){let o=new tt;n.getMatrixAt(r,o);let a=Math.floor(o.elements[12]/5)+","+Math.floor(o.elements[14]/5);i.has(a)||i.set(a,[]),i.get(a).push(o)}if(!(i.size<2)){for(let r of i.values()){let o=new fi(n.geometry,n.material,r.length);r.forEach((a,c)=>o.setMatrixAt(c,a)),o.castShadow=n.castShadow,o.receiveShadow=n.receiveShadow,n.parent.add(o)}n.removeFromParent(),n.dispose()}}s.updateMatrixWorld(!0),s.matrixWorldAutoUpdate=!1}function kM(s,{estate:e=!1}={}){let t=document.createElement("canvas"),n=matchMedia("(pointer: coarse)").matches||innerWidth<720,i=n&&(navigator.deviceMemory||4)<6,r=!e&&!(n&&devicePixelRatio>=2),o=t.getContext("webgl2",{antialias:r,alpha:!1,powerPreference:"high-performance"});if(!o)throw Error("WebGL 2 is disabled");let a=new fc({canvas:t,context:o,antialias:r,alpha:!1,powerPreference:"high-performance"});a.shadowMap.enabled=!0,a.shadowMap.type=e?io:pa,a.shadowMap.autoUpdate=!1;let c=Math.min(3840,o.getParameter(o.MAX_RENDERBUFFER_SIZE),o.getParameter(o.MAX_TEXTURE_SIZE)),l=Xf(a),u=3840*2160,f=[34e4,51e4,76e4,108e4,156e4,225e4],d=n?2:3,m=0,g=0,x=!1,h=a.domElement;h.className="viewport",h.setAttribute("aria-label","Drag to look around. Tap the floor to walk or use W A S D."),h.tabIndex=0;let p=new Ft(64,1,.045,125);p.layers.enable(1);let v=!!o.getExtension("EXT_color_buffer_float"),M=new no,_=new fn(new z(0,1,0),0),y,S,A,U,b,w,T,L="",R="",P=null,O=null,W=[],q=0,X=0,ne=!1,ve=!1,pe=new Set,Be=new AbortController,Ne=(J,ge,k)=>J.addEventListener(ge,k,{signal:Be.signal}),Je=document.createElement("div");Je.className="hintWalk";let ze=document.createElement("div");ze.className="walkPad",ze.setAttribute("aria-label","Drag to walk in any direction"),ze.innerHTML="<span></span><b></b>";let G=ze.querySelector("b"),ee=null,Se=null,ye,Ie=!1;s.replaceChildren(h,Je,ze);let Pe=()=>{!ne&&S?.userData.dirtyShadows&&(a.shadowMap.needsUpdate=!0,S.userData.dirtyShadows=!1),!ne&&!q&&(q=requestAnimationFrame(Z))},je=l.floating?qf(s,Pe):null,V=l.floating&&c>=3840&&!!globalThis.CompressionStream,de=0,me,se=null,ue=!1;function Ae(){clearTimeout(me),++de,je?.hide()}function we(){let J=de;me=setTimeout(async()=>{if(!(ue||ne||J!==de||!je.enabled)){if(se){we();return}try{se=l.pixels();let ge=await se;!ne&&J===de&&je.enabled&&je.present(ge)}catch(ge){ne||console.warn("HDR display unavailable",ge)}finally{se=null}}},160)}Ne(h,"webglcontextlost",Ae),Ne(h,"webglcontextrestored",()=>{S?.userData.probes?.reset(),S&&(S.userData.captureRooms=!0),a.shadowMap.needsUpdate=!0,Pe()});function be(){let J=s.clientWidth,ge=s.clientHeight;!J||!ge||(ye=null,p.aspect=J/ge,p.fov=b?y.a.id==="promenade"?68:48:p.aspect<.83?y.estate?75:83:y.estate?57:65,p.updateProjectionMatrix(),Pe())}function Ze(){let J=new xi().load(y.media[y.a.media].file,Pe);J.colorSpace=Tt;let ge=y.a.id==="promenade",k=ge?new Ln(28,80,54):new Zn(28,28,35,72,1,!0,-1.69,3.38);k.scale(-1,1,1);let le=new pt(k,new kt({map:J,side:Et}));le.rotation.y=ge?-Math.PI/2:Math.PI,le.position.y=1.6,S.add(le),T={x:0,z:0,pitch:0,yaw:ge?.56:0},y.reduced||(P={pan:!0,start:performance.now(),from:T.yaw+.28,to:T.yaw,duration:2100})}function $e(J){Ae(),y=J,b=y.s.mode==="neighborhood",w=y.s.mode==="amenities";let ge=b?"street-"+y.a.id:w?["pool","gym","spa"].includes(y.a.id)?"club":y.a.id==="roof"?"roof":"ground":"flat-"+y.u.id,k=ge+(!b&&y.ultra?"-uhd":""),le=w||b?y.a.id:y.r.id+(y.s.mode==="view"?"-view":"");if(L===k&&R===le&&!y.revisit){y.reduced&&P&&C(),Pe();return}let re=L&&L.replace(/-uhd$/,"")===ge&&R===le;if(R=le,Ie=!1,ee=null,G.style.transform="",pe.clear(),L!==k){if(P=O=null,pe.clear(),L=k,bd(S),S=new Dr,S.background=new Xe("#e8dcc6"),b)Ze();else{let Te=y.ultra&&!i,Me=Te?Object.fromEntries(Object.entries(y.media).map(([Ee,We])=>[Ee,We.ultra?{...We,...We.ultra}:We])):y.media;if(A=(w?xd:md)(S,{...y,ultra:Te,media:Me,reflections:v},Pe),y.estate){i_(S,n&&!Te);let Ee=S,We=Ee.userData;We.waiting=!0;let mt=Promise.allSettled([We.propsReady,...We.mapsPending||[]]);We.probes&&mt.then(()=>{ne||Ee!==S||(We.captureRooms=!0,Pe())}),We.appearance=Promise.race([mt,new Promise(B=>setTimeout(B,1600))]).then(()=>{We.waiting=!1,!ne&&S===Ee&&Pe()})}if(S.userData.propsReady){let Ee=S;s.dataset.furniture="loading",S.userData.propsReady.then(()=>{!ne&&S===Ee&&(s.dataset.furniture="ready",Pe())}).catch(We=>console.warn("Some furnishings did not load",We))}else delete s.dataset.furniture;U=Md(A);let ie=A.stops[R]||Object.values(A.stops)[0];if(re||(T={...ie,...U.snap(ie)}),y.arrive&&!y.reduced&&R==="living"&&A.stops.balcony){let Ee=A.stops.balcony;T={...U.snap(Ee),yaw:Math.atan2(Ee.x-ie.x,Ee.z-ie.z),pitch:-.065},$(ie)}a.shadowMap.needsUpdate=!0}!y.reduced&&!y.arrive&&h.animate([{opacity:.24},{opacity:1}],{duration:460})}else b?T.yaw=y.a.id==="promenade"?.56:0:$(A.stops[R]);ze.hidden=b,Je.textContent=b?"Drag to look around":"Drag to look \xB7 Tap the floor to walk",Je.hidden=!1,s.dataset.moving=P?"yes":"no",s.dataset.location=R,be(),F(),Pe()}function F(){if(W.forEach(ge=>ge.btn.remove()),W=[],b)return;let J=w?[...y.p.amenities,{id:"skyline",name:"Skyline"},{id:"lounge",name:"Lounge"},{id:"bench",name:"Garden path"}]:y.u.rooms;for(let ge of J){if(!A.stops[ge.id]||ge.id===R)continue;let k=document.createElement("button");k.className="walkMark",k.textContent=ge.name,k.hidden=!0,["bench","skyline","lounge"].includes(ge.id)?k.onclick=()=>{R=ge.id,$(A.stops[R]),F()}:k.dataset.do=(w?"spot:":"room:")+ge.id,s.append(k),W.push({btn:k,target:A.stops[ge.id]})}}function E(){let J=s.clientWidth,ge=s.clientHeight,k=[];for(let{btn:le,target:re}of W){if(le.hidden||(le.hidden=!0),P||O||k.length>=3)continue;let Te=new z(re.x,.62,re.z).project(p);if(Te.z>1||Te.z<0||Math.abs(Te.x)>1||Math.abs(Te.y)>1)continue;let Me=(Te.x+1)*J*.5,ie=(1-Te.y)*ge*.5;Me<72||Me>J-72||ie<ge*.28||ie>ge*.68||k.some(([Ee,We])=>Math.abs(Me-Ee)<138&&Math.abs(ie-We)<46)||Iu(T,re)<1||!U.clear(T,re)||(le.style.transform=`translate(${Me}px,${ie}px) translate(-50%,-50%)`,le.hidden=!1,k.push([Me,ie]))}}function $(J){if(!J)return;let ge=U.route(T,J);ge.length&&(P={...yd({...T},J,ge),start:performance.now(),elapsed:0},y.reduced&&C(),Pe())}function C(){P&&(P.pan?T.yaw=P.to:P.sample(1,T),P=null)}function H(J,ge){if(!ve){if(P){P.elapsed=(P.elapsed||0)+Math.min(145,Math.max(0,J-P.start)),P.start=J;let k=_o(P.elapsed/P.duration,0,1);if(k===1){C();return}if(P.pan){T.yaw=P.from+(P.to-P.from)*n_(k);return}P.sample(k,T)}else if(pe.size||ee){let k=le=>Number(pe.has(le));if(T.yaw+=ge*1.53*(k("arrowleft")-k("arrowright")),T.pitch+=ge*(k("arrowup")-k("arrowdown")),!b){let le=k("w")-k("s")-(ee?.z||0),re=k("d")-k("a")+(ee?.x||0),Te=ge*1.72/Math.max(1,Math.hypot(le,re)),Me=(Math.cos(T.yaw)*re-Math.sin(T.yaw)*le)*Te,ie=(-Math.sin(T.yaw)*re-Math.cos(T.yaw)*le)*Te;U.clear(T,{x:T.x+Me,z:T.z+ie})&&U.valid(T.x+Me,T.z+ie)?(T.x+=Me,T.z+=ie):U.valid(T.x+Me,T.z)&&U.clear(T,{x:T.x+Me,z:T.z})?T.x+=Me:U.valid(T.x,T.z+ie)&&U.clear(T,{x:T.x,z:T.z+ie})&&(T.z+=ie)}}}}function N(){if(!Ie||w||b)return;let J=y.u.rooms.find(({rect:[ge,k,le,re]})=>T.x>=ge&&T.x<ge+le&&T.z>=k&&T.z<k+re);!J||J.id===R||J.id+"-view"===R||(R=J.id,s.dataset.location=R,y.crossed?.(J),F())}function Y(J,ge){let k=s.clientWidth,le=s.clientHeight;if(!k||!le)return;let re=y.estate&&y.ultra&&!b,Te=J&&!re;x&&Te&&ge>0?(g=ge<20?g+1:0,m=ge>38?m+(ge>85?2:1):Math.max(0,m-1),(m>=5||g>=48)&&(d=_o(d+(g>=48?1:-1),0,f.length-1),m=g=0)):m=g=0,x=Te;let Me=Math.min(c/Math.max(k,le),Math.sqrt(u/(k*le)),y.ultra&&!b?1/0:Math.max(y.estate?1.2:1,devicePixelRatio),Te?Math.sqrt(f[d]/(k*le)):1/0),ie=Math.round(k*Me),Ee=Math.round(le*Me);Te&&Math.abs(h.width-ie)<ie*.15&&Math.abs(h.height-Ee)<Ee*.15&&(ie=h.width,Ee=h.height),(h.width!==ie||h.height!==Ee)&&a.setSize(ie,Ee,!1);let We=o.drawingBufferWidth+"\xD7"+o.drawingBufferHeight;s.dataset.resolution!==We&&(s.dataset.resolution=We);let mt=re?"fixed":"adaptive";if(s.dataset.quality!==mt&&(s.dataset.quality=mt),je?.streaming&&y.estate&&!ue?(clearTimeout(me),++de):Ae(),y.estate){let B=l.draw(S,p,ie,Ee,Te,ue?null:je);!J&&!B&&je?.enabled&&!ue&&we()}else a.render(S,p)}function Z(J){if(q=0,ne||!S||S.userData.waiting)return;let ge=J-X;if(H(J,Math.min(.06,ge/1e3)),X=J,N(),b){let Ee=y.a.id==="promenade",We=(Ee?3.09:1.68)-Math.atan(Math.tan(p.fov*Math.PI/360)*p.aspect);T.yaw=_o(T.yaw,-We,We),T.pitch=_o(T.pitch,Ee?-.45:-.084,Ee?.45:.084)}else T.pitch=_o(T.pitch,-1.23,1.2);p.position.set(T.x,1.6,T.z);let k=y.estate&&!b?T.pitch*.86*Math.exp(-Math.pow(T.pitch/.43,4)):0;p.rotation.set(T.pitch-k,T.yaw,0,"YXZ");let le=p.projectionMatrix,re=Math.tan(k)*le.elements[5];le.elements[9]!==re&&(le.elements[9]=re,p.projectionMatrixInverse.copy(le).invert());let Te=!!(!ve&&(P||O||pe.size||ee)),Me=!Te||y.estate&&y.ultra;for(let Ee of S.children)Ee.isReflector&&(Ee.visible=Ee.userData.marble?Me:Ee.userData.glazing?Me&&Math.abs(T.x-Ee.position.x)<9:Iu(T,Ee.position)<2.85);if(S.userData.captureRooms&&(S.userData.captureRooms=!1,S.userData.probes?.bake(a)),S.userData.moveDoors){let Ee=String(S.userData.moveDoors(T));s.dataset.openDoors!==Ee&&(s.dataset.openDoors=Ee)}else s.dataset.openDoors&&delete s.dataset.openDoors;Y(Te,ge),E(),s.dataset.camera=[T.x,T.z,T.yaw,T.pitch].map(Ee=>Ee.toFixed(3)).join(",");let ie=P?"yes":"no";s.dataset.moving!==ie&&(s.dataset.moving=ie),y.frame&&y.frame(T,R),!ve&&(P||pe.size||ee)?Pe():!P&&!O&&!ee&&!b&&y.rest?.(R)}function ce(J){ve=J,P&&(P.start=performance.now()),Pe()}function fe(){y.interrupt?.(),ve=!1,Ie=!0,P=null,Je.hidden=!0}function oe(J){if(ze.hidden||Se!==J.pointerId)return;let ge=ye||(ye=ze.getBoundingClientRect()),k=J.clientX-ge.x-ge.width*.5,le=J.clientY-ge.y-ge.height*.5,re=ge.width*.32,Te=Math.max(re,Math.hypot(k,le));ee={x:k/Te,z:le/Te},G.style.setProperty("transform","translate("+ee.x*re+"px,"+ee.z*re+"px)"),Pe()}function _e(J){J&&J.pointerId!==Se||(ye=Se=null,ee=null,G.style.transform="",Pe())}Ne(ze,"pointerdown",J=>{Se==null&&(J.preventDefault(),Se=J.pointerId,ze.setPointerCapture(J.pointerId),fe(),oe(J))}),Ne(ze,"pointermove",oe),Ne(ze,"lostpointercapture",_e),Ne(ze,"pointerup",_e),Ne(ze,"pointercancel",_e),Ne(h,"pointerdown",J=>{O||J.pointerType==="mouse"&&J.button!==0||(fe(),O={pointer:J.pointerId,x:J.clientX,y:J.clientY,yaw:T.yaw,pitch:T.pitch},h.setPointerCapture(J.pointerId),Je.hidden=!0)}),Ne(h,"pointermove",J=>{if(O?.pointer!==J.pointerId)return;let ge=J.clientX-O.x,k=J.clientY-O.y;Math.hypot(ge,k)<5||(P=null,T.yaw=O.yaw+ge*.0043,T.pitch=O.pitch+k*.0037,Pe())}),Ne(h,"pointercancel",J=>{O?.pointer===J.pointerId&&(O=null,Pe())}),Ne(h,"pointerup",J=>{if(O?.pointer!==J.pointerId)return;let ge=Math.hypot(J.clientX-O.x,J.clientY-O.y)<6;if(O=null,ge&&!b&&Se==null){let k=h.getBoundingClientRect();M.setFromCamera({x:(J.clientX-k.left)/k.width*2-1,y:1-(J.clientY-k.top)/k.height*2},p);let le=M.ray.intersectPlane(_,new z);if(le){let re=Iu(le,T),Te=Math.min(re,5)/(re||1);$({x:T.x+(le.x-T.x)*Te,z:T.z+(le.z-T.z)*Te,yaw:T.yaw,pitch:T.pitch,keepHeading:!0})}}Pe()}),Ne(window,"keydown",J=>{let ge=J.key.toLowerCase();J.target.closest("input,select,aside,#popover")||y?.blocked?.()||J.ctrlKey||J.metaKey||!["w","a","s","d","arrowup","arrowdown","arrowleft","arrowright"].includes(ge)||(J.preventDefault(),fe(),pe.add(ge),Je.hidden=!0,P=null,Pe())}),Ne(window,"keyup",J=>{pe.delete(J.key.toLowerCase()),Pe()}),Ne(window,"blur",()=>{pe.clear(),O=null,_e()});async function Le(J=!1){if(!S||b||c<3840)throw Error("4K is unavailable on this device");let ge=S;if(await Promise.all([ge.userData.propsReady,...ge.userData.mapsPending||[]]),ne||S!==ge)throw Error("View changed before capture");if(ue)throw Error("An image is already being saved");let k=p.aspect<1,le=k?2160:3840,re=k?3840:2160,Te=p.clone();if(Te.aspect=le/re,Te.updateProjectionMatrix(),Te.projectionMatrix.elements[9]=p.projectionMatrix.elements[9],Te.projectionMatrixInverse.copy(Te.projectionMatrix).invert(),J){if(!y.estate||!V)throw Error("HDR export unavailable");ue=!0,Ae();try{if(se&&await se,ne||ge!==S)throw Error("View changed before capture");return l.draw(ge,Te,le,re),await Yf(await l.pixels())}finally{ue=!1,ne||Pe()}}return new Promise((Me,ie)=>{try{if(a.setSize(le,re,!1),y.estate?l.draw(S,Te,le,re):a.render(S,Te),o.drawingBufferWidth!==le||o.drawingBufferHeight!==re)throw Error("4K is unavailable on this device");h.toBlob(Ee=>Ee?Me(Ee):ie(Error("Cannot save this frame")),"image/jpeg",.97)}finally{Pe()}})}function ke(){ne=!0,Ae(),je?.destroy();for(let J of["furniture","quality","hdr","openDoors"])delete s.dataset[J];Be.abort(),cancelAnimationFrame(q),bd(S),l.dispose(),a.dispose(),a.forceContextLoss(),h.remove(),Je.remove(),ze.remove(),W.forEach(J=>J.btn.remove())}return{visit:$e,destroy:ke,resize:be,pause:ce,snapshot:Le,hdrCapable:V,get movingHdr(){return!!je?.streaming},appearance:()=>S?.userData.appearance}}export{kM as createTour,qx as preloadProps};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
