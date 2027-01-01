(()=>{var Vn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Gn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},uu=0,bc=1,du=2;var Sc=1,fu=2,ti=3,_i=0,rn=1,wn=2,yi=0,Ji=1,ea=2,wc=3,Ec=4,pu=5,Li=100,mu=101,gu=102,_u=103,xu=104,yu=200,vu=201,Mu=202,bu=203,Za=204,$a=205,Su=206,wu=207,Eu=208,Tu=209,Au=210,Ru=211,Cu=212,Pu=213,Iu=214,bo=0,So=1,wo=2,Ki=3,Eo=4,To=5,Ao=6,Ro=7,Tc=0,Lu=1,Du=2,vi=0,Uu=1,Nu=2,Fu=3,Ou=4,Co=5,Bu=6,ku=7;var Ac=300,ss=301,rs=302,Po=303,Io=304,na=306,ji=1e3,Ii=1001,Ja=1002,un=1003,zu=1004;var ia=1005;var dn=1006,Lo=1007;var ei=1008;var ni=1009,Rc=1010,Cc=1011,$s=1012,Do=1013,Fi=1014,Wn=1015,Oi=1016,Uo=1017,No=1018,Js=1020,Pc=35902,Ic=35899,Lc=1021,Dc=1022,Ln=1023,Os=1026,Ks=1027,Fo=1028,Oo=1029,Uc=1030,Bo=1031;var ko=1033,sa=33776,ra=33777,aa=33778,oa=33779,zo=35840,Ho=35841,Vo=35842,Go=35843,Wo=36196,Xo=37492,qo=37496,js=37808,Yo=37809,Qs=37810,Zo=37811,tr=37812,$o=37813,Jo=37814,Ko=37815,jo=37816,Qo=37817,tl=37818,el=37819,nl=37820,il=37821,sl=36492,rl=36494,al=36495,ol=36283,ll=36284,cl=36285,hl=36286;var Cr=2300,Ka=2301,qa=2302,mc=2400,gc=2401,_c=2402;var Hu=3200,Vu=3201;var Gu=0,Wu=1,Xn="",Ne="srgb",xi="srgb-linear",Pr="linear",te="srgb";var $i=7680;var xc=519,Xu=512,qu=513,Yu=514,Nc=515,Zu=516,$u=517,Ju=518,Ku=519,yc=35044;var Fc="300 es",Hn=2e3,Ir=2001;var $n=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Hh=1234567,Er=Math.PI/180,Bs=180/Math.PI;function as(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ze[n&255]+Ze[n>>8&255]+Ze[n>>16&255]+Ze[n>>24&255]+"-"+Ze[t&255]+Ze[t>>8&255]+"-"+Ze[t>>16&15|64]+Ze[t>>24&255]+"-"+Ze[e&63|128]+Ze[e>>8&255]+"-"+Ze[e>>16&255]+Ze[e>>24&255]+Ze[i&255]+Ze[i>>8&255]+Ze[i>>16&255]+Ze[i>>24&255]).toLowerCase()}function Gt(n,t,e){return Math.max(t,Math.min(e,n))}function Oc(n,t){return(n%t+t)%t}function jf(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Qf(n,t,e){return n!==t?(e-n)/(t-n):0}function Tr(n,t,e){return(1-e)*n+e*t}function tp(n,t,e,i){return Tr(n,t,1-Math.exp(-e*i))}function ep(n,t=1){return t-Math.abs(Oc(n,t*2)-t)}function np(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function ip(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function sp(n,t){return n+Math.floor(Math.random()*(t-n+1))}function rp(n,t){return n+Math.random()*(t-n)}function ap(n){return n*(.5-Math.random())}function op(n){n!==void 0&&(Hh=n);let t=Hh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function lp(n){return n*Er}function cp(n){return n*Bs}function hp(n){return(n&n-1)===0&&n!==0}function up(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function dp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function fp(n,t,e,i,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),h=r((t+i)/2),c=a((t+i)/2),d=r((t-i)/2),p=a((t-i)/2),f=r((i-t)/2),g=a((i-t)/2);switch(s){case"XYX":n.set(o*c,l*d,l*p,o*h);break;case"YZY":n.set(l*p,o*c,l*d,o*h);break;case"ZXZ":n.set(l*d,l*p,o*c,o*h);break;case"XZX":n.set(o*c,l*g,l*f,o*h);break;case"YXY":n.set(l*f,o*c,l*g,o*h);break;case"ZYZ":n.set(l*g,l*f,o*c,o*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ns(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function sn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Bc={DEG2RAD:Er,RAD2DEG:Bs,generateUUID:as,clamp:Gt,euclideanModulo:Oc,mapLinear:jf,inverseLerp:Qf,lerp:Tr,damp:tp,pingpong:ep,smoothstep:np,smootherstep:ip,randInt:sp,randFloat:rp,randFloatSpread:ap,seededRandom:op,degToRad:lp,radToDeg:cp,isPowerOfTwo:hp,ceilPowerOfTwo:up,floorPowerOfTwo:dp,setQuaternionFromProperEuler:fp,normalize:sn,denormalize:Ns},ut=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Gt(this.x,t.x,e.x),this.y=Gt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Gt(this.x,t,e),this.y=Gt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Gt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Gt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Pn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],h=i[s+1],c=i[s+2],d=i[s+3],p=r[a+0],f=r[a+1],g=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=h,t[e+2]=c,t[e+3]=d;return}if(o===1){t[e+0]=p,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(d!==x||l!==p||h!==f||c!==g){let m=1-o,u=l*p+h*f+c*g+d*x,E=u>=0?1:-1,S=1-u*u;if(S>Number.EPSILON){let w=Math.sqrt(S),T=Math.atan2(w,u*E);m=Math.sin(m*T)/w,o=Math.sin(o*T)/w}let y=o*E;if(l=l*m+p*y,h=h*m+f*y,c=c*m+g*y,d=d*m+x*y,m===1-o){let w=1/Math.sqrt(l*l+h*h+c*c+d*d);l*=w,h*=w,c*=w,d*=w}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],h=i[s+2],c=i[s+3],d=r[a],p=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+c*d+l*f-h*p,t[e+1]=l*g+c*p+h*d-o*f,t[e+2]=h*g+c*f+o*p-l*d,t[e+3]=c*g-o*d-l*p-h*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,h=o(i/2),c=o(s/2),d=o(r/2),p=l(i/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=p*c*d+h*f*g,this._y=h*f*d-p*c*g,this._z=h*c*g+p*f*d,this._w=h*c*d-p*f*g;break;case"YXZ":this._x=p*c*d+h*f*g,this._y=h*f*d-p*c*g,this._z=h*c*g-p*f*d,this._w=h*c*d+p*f*g;break;case"ZXY":this._x=p*c*d-h*f*g,this._y=h*f*d+p*c*g,this._z=h*c*g+p*f*d,this._w=h*c*d-p*f*g;break;case"ZYX":this._x=p*c*d-h*f*g,this._y=h*f*d+p*c*g,this._z=h*c*g-p*f*d,this._w=h*c*d+p*f*g;break;case"YZX":this._x=p*c*d+h*f*g,this._y=h*f*d+p*c*g,this._z=h*c*g-p*f*d,this._w=h*c*d-p*f*g;break;case"XZY":this._x=p*c*d-h*f*g,this._y=h*f*d-p*c*g,this._z=h*c*g+p*f*d,this._w=h*c*d+p*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],h=e[2],c=e[6],d=e[10],p=i+o+d;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(c-l)*f,this._y=(r-h)*f,this._z=(a-s)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(c-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+h)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(r-h)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+c)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-s)/f,this._x=(r+h)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Gt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,h=e._z,c=e._w;return this._x=i*c+a*o+s*h-r*l,this._y=s*c+a*l+r*o-i*h,this._z=r*c+a*h+i*l-s*o,this._w=a*c-i*o-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-e;return this._w=f*a+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let h=Math.sqrt(l),c=Math.atan2(h,o),d=Math.sin((1-e)*c)/h,p=Math.sin(e*c)/h;return this._w=a*d+this._w*p,this._x=i*d+this._x*p,this._y=s*d+this._y*p,this._z=r*d+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Vh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Vh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,h=2*(a*s-o*i),c=2*(o*e-r*s),d=2*(r*i-a*e);return this.x=e+l*h+a*d-o*c,this.y=i+l*c+o*h-r*d,this.z=s+l*d+r*c-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Gt(this.x,t.x,e.x),this.y=Gt(this.y,t.y,e.y),this.z=Gt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Gt(this.x,t,e),this.y=Gt(this.y,t,e),this.z=Gt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Gt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Xl.copy(this).projectOnVector(t),this.sub(Xl)}reflect(t){return this.sub(Xl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Gt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Xl=new D,Vh=new Pn,kt=class n{constructor(t,e,i,s,r,a,o,l,h){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,h)}set(t,e,i,s,r,a,o,l,h){let c=this.elements;return c[0]=t,c[1]=s,c[2]=o,c[3]=e,c[4]=r,c[5]=l,c[6]=i,c[7]=a,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],h=i[1],c=i[4],d=i[7],p=i[2],f=i[5],g=i[8],x=s[0],m=s[3],u=s[6],E=s[1],S=s[4],y=s[7],w=s[2],T=s[5],C=s[8];return r[0]=a*x+o*E+l*w,r[3]=a*m+o*S+l*T,r[6]=a*u+o*y+l*C,r[1]=h*x+c*E+d*w,r[4]=h*m+c*S+d*T,r[7]=h*u+c*y+d*C,r[2]=p*x+f*E+g*w,r[5]=p*m+f*S+g*T,r[8]=p*u+f*y+g*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8];return e*a*c-e*o*h-i*r*c+i*o*l+s*r*h-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],d=c*a-o*h,p=o*l-c*r,f=h*r-a*l,g=e*d+i*p+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=d*x,t[1]=(s*h-c*i)*x,t[2]=(o*i-s*a)*x,t[3]=p*x,t[4]=(c*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=f*x,t[7]=(i*l-h*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),h=Math.sin(r);return this.set(i*l,i*h,-i*(l*a+h*o)+a+t,-s*h,s*l,-s*(-h*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(ql.makeScale(t,e)),this}rotate(t){return this.premultiply(ql.makeRotation(-t)),this}translate(t,e){return this.premultiply(ql.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ql=new kt;function kc(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function ks(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ju(){let n=ks("canvas");return n.style.display="block",n}var Gh={};function zs(n){n in Gh||(Gh[n]=!0,console.warn(n))}function Qu(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Wh=new kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xh=new kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function pp(){let n={enabled:!0,workingColorSpace:xi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===te&&(s.r=gi(s.r),s.g=gi(s.g),s.b=gi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===te&&(s.r=Fs(s.r),s.g=Fs(s.g),s.b=Fs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Xn?Pr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return zs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return zs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[xi]:{primaries:t,whitePoint:i,transfer:Pr,toXYZ:Wh,fromXYZ:Xh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ne},outputColorSpaceConfig:{drawingBufferColorSpace:Ne}},[Ne]:{primaries:t,whitePoint:i,transfer:te,toXYZ:Wh,fromXYZ:Xh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ne}}}),n}var Yt=pp();function gi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Fs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ms,ja=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ms===void 0&&(Ms=ks("canvas")),Ms.width=t.width,Ms.height=t.height;let s=Ms.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Ms}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ks("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=gi(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(gi(e[i]/255)*255):e[i]=gi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},mp=0,Hs=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=as(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Yl(s[a].image)):r.push(Yl(s[a]))}else r=Yl(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Yl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ja.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var gp=0,Zl=new D,De=class n extends $n{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ii,s=Ii,r=dn,a=ei,o=Ln,l=ni,h=n.DEFAULT_ANISOTROPY,c=Xn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=as(),this.name="",this.source=new Hs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Zl).x}get height(){return this.source.getSize(Zl).y}get depth(){return this.source.getSize(Zl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ac)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ji:t.x=t.x-Math.floor(t.x);break;case Ii:t.x=t.x<0?0:1;break;case Ja:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ji:t.y=t.y-Math.floor(t.y);break;case Ii:t.y=t.y<0?0:1;break;case Ja:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};De.DEFAULT_IMAGE=null;De.DEFAULT_MAPPING=Ac;De.DEFAULT_ANISOTROPY=1;var de=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,h=l[0],c=l[4],d=l[8],p=l[1],f=l[5],g=l[9],x=l[2],m=l[6],u=l[10];if(Math.abs(c-p)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(c+p)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(h+f+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(h+1)/2,y=(f+1)/2,w=(u+1)/2,T=(c+p)/4,C=(d+x)/4,P=(g+m)/4;return S>y&&S>w?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=T/i,r=C/i):y>w?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=T/s,r=P/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=C/r,s=P/r),this.set(i,s,r,e),this}let E=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(p-c)*(p-c));return Math.abs(E)<.001&&(E=1),this.x=(m-g)/E,this.y=(d-x)/E,this.z=(p-c)/E,this.w=Math.acos((h+f+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Gt(this.x,t.x,e.x),this.y=Gt(this.y,t.y,e.y),this.z=Gt(this.z,t.z,e.z),this.w=Gt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Gt(this.x,t,e),this.y=Gt(this.y,t,e),this.z=Gt(this.z,t,e),this.w=Gt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Gt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Qa=class extends $n{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new De(s);this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:dn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Hs(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},In=class extends Qa{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Lr=class extends De{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Vs=class extends De{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Jn=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Bn):Bn.fromBufferAttribute(r,a),Bn.applyMatrix4(t.matrixWorld),this.expandByPoint(Bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ta.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ta.copy(i.boundingBox)),Ta.applyMatrix4(t.matrixWorld),this.union(Ta)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Bn),Bn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(yr),Aa.subVectors(this.max,yr),bs.subVectors(t.a,yr),Ss.subVectors(t.b,yr),ws.subVectors(t.c,yr),wi.subVectors(Ss,bs),Ei.subVectors(ws,Ss),Xi.subVectors(bs,ws);let e=[0,-wi.z,wi.y,0,-Ei.z,Ei.y,0,-Xi.z,Xi.y,wi.z,0,-wi.x,Ei.z,0,-Ei.x,Xi.z,0,-Xi.x,-wi.y,wi.x,0,-Ei.y,Ei.x,0,-Xi.y,Xi.x,0];return!$l(e,bs,Ss,ws,Aa)||(e=[1,0,0,0,1,0,0,0,1],!$l(e,bs,Ss,ws,Aa))?!1:(Ra.crossVectors(wi,Ei),e=[Ra.x,Ra.y,Ra.z],$l(e,bs,Ss,ws,Aa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ui),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ui=[new D,new D,new D,new D,new D,new D,new D,new D],Bn=new D,Ta=new Jn,bs=new D,Ss=new D,ws=new D,wi=new D,Ei=new D,Xi=new D,yr=new D,Aa=new D,Ra=new D,qi=new D;function $l(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){qi.fromArray(n,r);let o=s.x*Math.abs(qi.x)+s.y*Math.abs(qi.y)+s.z*Math.abs(qi.z),l=t.dot(qi),h=e.dot(qi),c=i.dot(qi);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}var _p=new Jn,vr=new D,Jl=new D,Di=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):_p.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;vr.subVectors(t,this.center);let e=vr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(vr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Jl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(vr.copy(t.center).add(Jl)),this.expandByPoint(vr.copy(t.center).sub(Jl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},di=new D,Kl=new D,Ca=new D,Ti=new D,jl=new D,Pa=new D,Ql=new D,Qi=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,di)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=di.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(di.copy(this.origin).addScaledVector(this.direction,e),di.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Kl.copy(t).add(e).multiplyScalar(.5),Ca.copy(e).sub(t).normalize(),Ti.copy(this.origin).sub(Kl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ca),o=Ti.dot(this.direction),l=-Ti.dot(Ca),h=Ti.lengthSq(),c=Math.abs(1-a*a),d,p,f,g;if(c>0)if(d=a*l-o,p=a*o-l,g=r*c,d>=0)if(p>=-g)if(p<=g){let x=1/c;d*=x,p*=x,f=d*(d+a*p+2*o)+p*(a*d+p+2*l)+h}else p=r,d=Math.max(0,-(a*p+o)),f=-d*d+p*(p+2*l)+h;else p=-r,d=Math.max(0,-(a*p+o)),f=-d*d+p*(p+2*l)+h;else p<=-g?(d=Math.max(0,-(-a*r+o)),p=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+p*(p+2*l)+h):p<=g?(d=0,p=Math.min(Math.max(-r,-l),r),f=p*(p+2*l)+h):(d=Math.max(0,-(a*r+o)),p=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+p*(p+2*l)+h);else p=a>0?-r:r,d=Math.max(0,-(a*p+o)),f=-d*d+p*(p+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Kl).addScaledVector(Ca,p),f}intersectSphere(t,e){di.subVectors(t.center,this.origin);let i=di.dot(this.direction),s=di.dot(di)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,h=1/this.direction.x,c=1/this.direction.y,d=1/this.direction.z,p=this.origin;return h>=0?(i=(t.min.x-p.x)*h,s=(t.max.x-p.x)*h):(i=(t.max.x-p.x)*h,s=(t.min.x-p.x)*h),c>=0?(r=(t.min.y-p.y)*c,a=(t.max.y-p.y)*c):(r=(t.max.y-p.y)*c,a=(t.min.y-p.y)*c),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-p.z)*d,l=(t.max.z-p.z)*d):(o=(t.max.z-p.z)*d,l=(t.min.z-p.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,di)!==null}intersectTriangle(t,e,i,s,r){jl.subVectors(e,t),Pa.subVectors(i,t),Ql.crossVectors(jl,Pa);let a=this.direction.dot(Ql),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ti.subVectors(this.origin,t);let l=o*this.direction.dot(Pa.crossVectors(Ti,Pa));if(l<0)return null;let h=o*this.direction.dot(jl.cross(Ti));if(h<0||l+h>a)return null;let c=-o*Ti.dot(Ql);return c<0?null:this.at(c/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},se=class n{constructor(t,e,i,s,r,a,o,l,h,c,d,p,f,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,h,c,d,p,f,g,x,m)}set(t,e,i,s,r,a,o,l,h,c,d,p,f,g,x,m){let u=this.elements;return u[0]=t,u[4]=e,u[8]=i,u[12]=s,u[1]=r,u[5]=a,u[9]=o,u[13]=l,u[2]=h,u[6]=c,u[10]=d,u[14]=p,u[3]=f,u[7]=g,u[11]=x,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Es.setFromMatrixColumn(t,0).length(),r=1/Es.setFromMatrixColumn(t,1).length(),a=1/Es.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),h=Math.sin(s),c=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let p=a*c,f=a*d,g=o*c,x=o*d;e[0]=l*c,e[4]=-l*d,e[8]=h,e[1]=f+g*h,e[5]=p-x*h,e[9]=-o*l,e[2]=x-p*h,e[6]=g+f*h,e[10]=a*l}else if(t.order==="YXZ"){let p=l*c,f=l*d,g=h*c,x=h*d;e[0]=p+x*o,e[4]=g*o-f,e[8]=a*h,e[1]=a*d,e[5]=a*c,e[9]=-o,e[2]=f*o-g,e[6]=x+p*o,e[10]=a*l}else if(t.order==="ZXY"){let p=l*c,f=l*d,g=h*c,x=h*d;e[0]=p-x*o,e[4]=-a*d,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*c,e[9]=x-p*o,e[2]=-a*h,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let p=a*c,f=a*d,g=o*c,x=o*d;e[0]=l*c,e[4]=g*h-f,e[8]=p*h+x,e[1]=l*d,e[5]=x*h+p,e[9]=f*h-g,e[2]=-h,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let p=a*l,f=a*h,g=o*l,x=o*h;e[0]=l*c,e[4]=x-p*d,e[8]=g*d+f,e[1]=d,e[5]=a*c,e[9]=-o*c,e[2]=-h*c,e[6]=f*d+g,e[10]=p-x*d}else if(t.order==="XZY"){let p=a*l,f=a*h,g=o*l,x=o*h;e[0]=l*c,e[4]=-d,e[8]=h*c,e[1]=p*d+x,e[5]=a*c,e[9]=f*d-g,e[2]=g*d-f,e[6]=o*c,e[10]=x*d+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(xp,t,yp)}lookAt(t,e,i){let s=this.elements;return yn.subVectors(t,e),yn.lengthSq()===0&&(yn.z=1),yn.normalize(),Ai.crossVectors(i,yn),Ai.lengthSq()===0&&(Math.abs(i.z)===1?yn.x+=1e-4:yn.z+=1e-4,yn.normalize(),Ai.crossVectors(i,yn)),Ai.normalize(),Ia.crossVectors(yn,Ai),s[0]=Ai.x,s[4]=Ia.x,s[8]=yn.x,s[1]=Ai.y,s[5]=Ia.y,s[9]=yn.y,s[2]=Ai.z,s[6]=Ia.z,s[10]=yn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],h=i[12],c=i[1],d=i[5],p=i[9],f=i[13],g=i[2],x=i[6],m=i[10],u=i[14],E=i[3],S=i[7],y=i[11],w=i[15],T=s[0],C=s[4],P=s[8],b=s[12],M=s[1],A=s[5],L=s[9],N=s[13],z=s[2],X=s[6],k=s[10],$=s[14],G=s[3],st=s[7],ot=s[11],ft=s[15];return r[0]=a*T+o*M+l*z+h*G,r[4]=a*C+o*A+l*X+h*st,r[8]=a*P+o*L+l*k+h*ot,r[12]=a*b+o*N+l*$+h*ft,r[1]=c*T+d*M+p*z+f*G,r[5]=c*C+d*A+p*X+f*st,r[9]=c*P+d*L+p*k+f*ot,r[13]=c*b+d*N+p*$+f*ft,r[2]=g*T+x*M+m*z+u*G,r[6]=g*C+x*A+m*X+u*st,r[10]=g*P+x*L+m*k+u*ot,r[14]=g*b+x*N+m*$+u*ft,r[3]=E*T+S*M+y*z+w*G,r[7]=E*C+S*A+y*X+w*st,r[11]=E*P+S*L+y*k+w*ot,r[15]=E*b+S*N+y*$+w*ft,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],h=t[13],c=t[2],d=t[6],p=t[10],f=t[14],g=t[3],x=t[7],m=t[11],u=t[15];return g*(+r*l*d-s*h*d-r*o*p+i*h*p+s*o*f-i*l*f)+x*(+e*l*f-e*h*p+r*a*p-s*a*f+s*h*c-r*l*c)+m*(+e*h*d-e*o*f-r*a*d+i*a*f+r*o*c-i*h*c)+u*(-s*o*c-e*l*d+e*o*p+s*a*d-i*a*p+i*l*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],d=t[9],p=t[10],f=t[11],g=t[12],x=t[13],m=t[14],u=t[15],E=d*m*h-x*p*h+x*l*f-o*m*f-d*l*u+o*p*u,S=g*p*h-c*m*h-g*l*f+a*m*f+c*l*u-a*p*u,y=c*x*h-g*d*h+g*o*f-a*x*f-c*o*u+a*d*u,w=g*d*l-c*x*l-g*o*p+a*x*p+c*o*m-a*d*m,T=e*E+i*S+s*y+r*w;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/T;return t[0]=E*C,t[1]=(x*p*r-d*m*r-x*s*f+i*m*f+d*s*u-i*p*u)*C,t[2]=(o*m*r-x*l*r+x*s*h-i*m*h-o*s*u+i*l*u)*C,t[3]=(d*l*r-o*p*r-d*s*h+i*p*h+o*s*f-i*l*f)*C,t[4]=S*C,t[5]=(c*m*r-g*p*r+g*s*f-e*m*f-c*s*u+e*p*u)*C,t[6]=(g*l*r-a*m*r-g*s*h+e*m*h+a*s*u-e*l*u)*C,t[7]=(a*p*r-c*l*r+c*s*h-e*p*h-a*s*f+e*l*f)*C,t[8]=y*C,t[9]=(g*d*r-c*x*r-g*i*f+e*x*f+c*i*u-e*d*u)*C,t[10]=(a*x*r-g*o*r+g*i*h-e*x*h-a*i*u+e*o*u)*C,t[11]=(c*o*r-a*d*r-c*i*h+e*d*h+a*i*f-e*o*f)*C,t[12]=w*C,t[13]=(c*x*s-g*d*s+g*i*p-e*x*p-c*i*m+e*d*m)*C,t[14]=(g*o*s-a*x*s-g*i*l+e*x*l+a*i*m-e*o*m)*C,t[15]=(a*d*s-c*o*s+c*i*l-e*d*l-a*i*p+e*o*p)*C,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,h=r*a,c=r*o;return this.set(h*a+i,h*o-s*l,h*l+s*o,0,h*o+s*l,c*o+i,c*l-s*a,0,h*l-s*o,c*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,h=r+r,c=a+a,d=o+o,p=r*h,f=r*c,g=r*d,x=a*c,m=a*d,u=o*d,E=l*h,S=l*c,y=l*d,w=i.x,T=i.y,C=i.z;return s[0]=(1-(x+u))*w,s[1]=(f+y)*w,s[2]=(g-S)*w,s[3]=0,s[4]=(f-y)*T,s[5]=(1-(p+u))*T,s[6]=(m+E)*T,s[7]=0,s[8]=(g+S)*C,s[9]=(m-E)*C,s[10]=(1-(p+x))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Es.set(s[0],s[1],s[2]).length(),a=Es.set(s[4],s[5],s[6]).length(),o=Es.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],kn.copy(this);let h=1/r,c=1/a,d=1/o;return kn.elements[0]*=h,kn.elements[1]*=h,kn.elements[2]*=h,kn.elements[4]*=c,kn.elements[5]*=c,kn.elements[6]*=c,kn.elements[8]*=d,kn.elements[9]*=d,kn.elements[10]*=d,e.setFromRotationMatrix(kn),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=Hn,l=!1){let h=this.elements,c=2*r/(e-t),d=2*r/(i-s),p=(e+t)/(e-t),f=(i+s)/(i-s),g,x;if(l)g=r/(a-r),x=a*r/(a-r);else if(o===Hn)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Ir)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=p,h[12]=0,h[1]=0,h[5]=d,h[9]=f,h[13]=0,h[2]=0,h[6]=0,h[10]=g,h[14]=x,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Hn,l=!1){let h=this.elements,c=2/(e-t),d=2/(i-s),p=-(e+t)/(e-t),f=-(i+s)/(i-s),g,x;if(l)g=1/(a-r),x=a/(a-r);else if(o===Hn)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===Ir)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=0,h[12]=p,h[1]=0,h[5]=d,h[9]=0,h[13]=f,h[2]=0,h[6]=0,h[10]=g,h[14]=x,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Es=new D,kn=new se,xp=new D(0,0,0),yp=new D(1,1,1),Ai=new D,Ia=new D,yn=new D,qh=new se,Yh=new Pn,Kn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],h=s[5],c=s[9],d=s[2],p=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Gt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Gt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Gt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Gt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return qh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(qh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Yh.setFromEuler(this),this.setFromQuaternion(Yh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Kn.DEFAULT_ORDER="XYZ";var Gs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},vp=0,Zh=new D,Ts=new Pn,fi=new se,La=new D,Mr=new D,Mp=new D,bp=new Pn,$h=new D(1,0,0),Jh=new D(0,1,0),Kh=new D(0,0,1),jh={type:"added"},Sp={type:"removed"},As={type:"childadded",child:null},tc={type:"childremoved",child:null},fn=class n extends $n{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=as(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new D,e=new Kn,i=new Pn,s=new D(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new se},normalMatrix:{value:new kt}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ts.setFromAxisAngle(t,e),this.quaternion.multiply(Ts),this}rotateOnWorldAxis(t,e){return Ts.setFromAxisAngle(t,e),this.quaternion.premultiply(Ts),this}rotateX(t){return this.rotateOnAxis($h,t)}rotateY(t){return this.rotateOnAxis(Jh,t)}rotateZ(t){return this.rotateOnAxis(Kh,t)}translateOnAxis(t,e){return Zh.copy(t).applyQuaternion(this.quaternion),this.position.add(Zh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis($h,t)}translateY(t){return this.translateOnAxis(Jh,t)}translateZ(t){return this.translateOnAxis(Kh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(fi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?La.copy(t):La.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fi.lookAt(Mr,La,this.up):fi.lookAt(La,Mr,this.up),this.quaternion.setFromRotationMatrix(fi),s&&(fi.extractRotation(s.matrixWorld),Ts.setFromRotationMatrix(fi),this.quaternion.premultiply(Ts.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(jh),As.child=t,this.dispatchEvent(As),As.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Sp),tc.child=t,this.dispatchEvent(tc),tc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),fi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),fi.multiply(t.parent.matrixWorld)),t.applyMatrix4(fi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(jh),As.child=t,this.dispatchEvent(As),As.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,t,Mp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,bp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let d=l[h];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),h=a(t.textures),c=a(t.images),d=a(t.shapes),p=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),c.length>0&&(i.images=c),d.length>0&&(i.shapes=d),p.length>0&&(i.skeletons=p),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let h in o){let c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};fn.DEFAULT_UP=new D(0,1,0);fn.DEFAULT_MATRIX_AUTO_UPDATE=!0;fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var zn=new D,pi=new D,ec=new D,mi=new D,Rs=new D,Cs=new D,Qh=new D,nc=new D,ic=new D,sc=new D,rc=new de,ac=new de,oc=new de,Pi=class n{constructor(t=new D,e=new D,i=new D){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),zn.subVectors(t,e),s.cross(zn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){zn.subVectors(s,e),pi.subVectors(i,e),ec.subVectors(t,e);let a=zn.dot(zn),o=zn.dot(pi),l=zn.dot(ec),h=pi.dot(pi),c=pi.dot(ec),d=a*h-o*o;if(d===0)return r.set(0,0,0),null;let p=1/d,f=(h*l-o*c)*p,g=(a*c-o*l)*p;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,mi.x),l.addScaledVector(a,mi.y),l.addScaledVector(o,mi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return rc.setScalar(0),ac.setScalar(0),oc.setScalar(0),rc.fromBufferAttribute(t,e),ac.fromBufferAttribute(t,i),oc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(rc,r.x),a.addScaledVector(ac,r.y),a.addScaledVector(oc,r.z),a}static isFrontFacing(t,e,i,s){return zn.subVectors(i,e),pi.subVectors(t,e),zn.cross(pi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return zn.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),zn.cross(pi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Rs.subVectors(s,i),Cs.subVectors(r,i),nc.subVectors(t,i);let l=Rs.dot(nc),h=Cs.dot(nc);if(l<=0&&h<=0)return e.copy(i);ic.subVectors(t,s);let c=Rs.dot(ic),d=Cs.dot(ic);if(c>=0&&d<=c)return e.copy(s);let p=l*d-c*h;if(p<=0&&l>=0&&c<=0)return a=l/(l-c),e.copy(i).addScaledVector(Rs,a);sc.subVectors(t,r);let f=Rs.dot(sc),g=Cs.dot(sc);if(g>=0&&f<=g)return e.copy(r);let x=f*h-l*g;if(x<=0&&h>=0&&g<=0)return o=h/(h-g),e.copy(i).addScaledVector(Cs,o);let m=c*g-f*d;if(m<=0&&d-c>=0&&f-g>=0)return Qh.subVectors(r,s),o=(d-c)/(d-c+(f-g)),e.copy(s).addScaledVector(Qh,o);let u=1/(m+x+p);return a=x*u,o=p*u,e.copy(i).addScaledVector(Rs,a).addScaledVector(Cs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},td={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ri={h:0,s:0,l:0},Da={h:0,s:0,l:0};function lc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var zt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ne){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Yt.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Yt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Yt.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Yt.workingColorSpace){if(t=Oc(t,1),e=Gt(e,0,1),i=Gt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=lc(a,r,t+1/3),this.g=lc(a,r,t),this.b=lc(a,r,t-1/3)}return Yt.colorSpaceToWorking(this,s),this}setStyle(t,e=Ne){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ne){let i=td[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=gi(t.r),this.g=gi(t.g),this.b=gi(t.b),this}copyLinearToSRGB(t){return this.r=Fs(t.r),this.g=Fs(t.g),this.b=Fs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ne){return Yt.workingToColorSpace($e.copy(this),t),Math.round(Gt($e.r*255,0,255))*65536+Math.round(Gt($e.g*255,0,255))*256+Math.round(Gt($e.b*255,0,255))}getHexString(t=Ne){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Yt.workingColorSpace){Yt.workingToColorSpace($e.copy(this),e);let i=$e.r,s=$e.g,r=$e.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,h,c=(o+a)/2;if(o===a)l=0,h=0;else{let d=a-o;switch(h=c<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=Yt.workingColorSpace){return Yt.workingToColorSpace($e.copy(this),e),t.r=$e.r,t.g=$e.g,t.b=$e.b,t}getStyle(t=Ne){Yt.workingToColorSpace($e.copy(this),t);let e=$e.r,i=$e.g,s=$e.b;return t!==Ne?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ri),this.setHSL(Ri.h+t,Ri.s+e,Ri.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ri),t.getHSL(Da);let i=Tr(Ri.h,Da.h,e),s=Tr(Ri.s,Da.s,e),r=Tr(Ri.l,Da.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$e=new zt;zt.NAMES=td;var wp=0,ts=class extends $n{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=as(),this.name="",this.type="Material",this.blending=Ji,this.side=_i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Za,this.blendDst=$a,this.blendEquation=Li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=Ki,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$i,this.stencilZFail=$i,this.stencilZPass=$i,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ji&&(i.blending=this.blending),this.side!==_i&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Za&&(i.blendSrc=this.blendSrc),this.blendDst!==$a&&(i.blendDst=this.blendDst),this.blendEquation!==Li&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ki&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==xc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==$i&&(i.stencilFail=this.stencilFail),this.stencilZFail!==$i&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==$i&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ge=class extends ts{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=Tc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ie=new D,Ua=new ut,Ep=0,_e=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ep++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=yc,this.updateRanges=[],this.gpuType=Wn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ua.fromBufferAttribute(this,e),Ua.applyMatrix3(t),this.setXY(e,Ua.x,Ua.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix3(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Ns(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=sn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ns(e,this.array)),e}setX(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ns(e,this.array)),e}setY(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ns(e,this.array)),e}setZ(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ns(e,this.array)),e}setW(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=sn(e,this.array),i=sn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=sn(e,this.array),i=sn(i,this.array),s=sn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=sn(e,this.array),i=sn(i,this.array),s=sn(s,this.array),r=sn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==yc&&(t.usage=this.usage),t}};var Dr=class extends _e{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ur=class extends _e{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Le=class extends _e{constructor(t,e,i){super(new Float32Array(t),e,i)}},Tp=0,Cn=new se,cc=new fn,Ps=new D,vn=new Jn,br=new Jn,ze=new D,je=class n extends $n{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=as(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(kc(t)?Ur:Dr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new kt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Cn.makeRotationFromQuaternion(t),this.applyMatrix4(Cn),this}rotateX(t){return Cn.makeRotationX(t),this.applyMatrix4(Cn),this}rotateY(t){return Cn.makeRotationY(t),this.applyMatrix4(Cn),this}rotateZ(t){return Cn.makeRotationZ(t),this.applyMatrix4(Cn),this}translate(t,e,i){return Cn.makeTranslation(t,e,i),this.applyMatrix4(Cn),this}scale(t,e,i){return Cn.makeScale(t,e,i),this.applyMatrix4(Cn),this}lookAt(t){return cc.lookAt(t),cc.updateMatrix(),this.applyMatrix4(cc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ps).negate(),this.translate(Ps.x,Ps.y,Ps.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Le(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];vn.setFromBufferAttribute(r),this.morphTargetsRelative?(ze.addVectors(this.boundingBox.min,vn.min),this.boundingBox.expandByPoint(ze),ze.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(ze)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Di);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let i=this.boundingSphere.center;if(vn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];br.setFromBufferAttribute(o),this.morphTargetsRelative?(ze.addVectors(vn.min,br.min),vn.expandByPoint(ze),ze.addVectors(vn.max,br.max),vn.expandByPoint(ze)):(vn.expandByPoint(br.min),vn.expandByPoint(br.max))}vn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)ze.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(ze));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)ze.fromBufferAttribute(o,h),l&&(Ps.fromBufferAttribute(t,h),ze.add(Ps)),s=Math.max(s,i.distanceToSquared(ze))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _e(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<i.count;P++)o[P]=new D,l[P]=new D;let h=new D,c=new D,d=new D,p=new ut,f=new ut,g=new ut,x=new D,m=new D;function u(P,b,M){h.fromBufferAttribute(i,P),c.fromBufferAttribute(i,b),d.fromBufferAttribute(i,M),p.fromBufferAttribute(r,P),f.fromBufferAttribute(r,b),g.fromBufferAttribute(r,M),c.sub(h),d.sub(h),f.sub(p),g.sub(p);let A=1/(f.x*g.y-g.x*f.y);isFinite(A)&&(x.copy(c).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(A),m.copy(d).multiplyScalar(f.x).addScaledVector(c,-g.x).multiplyScalar(A),o[P].add(x),o[b].add(x),o[M].add(x),l[P].add(m),l[b].add(m),l[M].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let P=0,b=E.length;P<b;++P){let M=E[P],A=M.start,L=M.count;for(let N=A,z=A+L;N<z;N+=3)u(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let S=new D,y=new D,w=new D,T=new D;function C(P){w.fromBufferAttribute(s,P),T.copy(w);let b=o[P];S.copy(b),S.sub(w.multiplyScalar(w.dot(b))).normalize(),y.crossVectors(T,b);let A=y.dot(l[P])<0?-1:1;a.setXYZW(P,S.x,S.y,S.z,A)}for(let P=0,b=E.length;P<b;++P){let M=E[P],A=M.start,L=M.count;for(let N=A,z=A+L;N<z;N+=3)C(t.getX(N+0)),C(t.getX(N+1)),C(t.getX(N+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new _e(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let p=0,f=i.count;p<f;p++)i.setXYZ(p,0,0,0);let s=new D,r=new D,a=new D,o=new D,l=new D,h=new D,c=new D,d=new D;if(t)for(let p=0,f=t.count;p<f;p+=3){let g=t.getX(p+0),x=t.getX(p+1),m=t.getX(p+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),c.subVectors(a,r),d.subVectors(s,r),c.cross(d),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),h.fromBufferAttribute(i,m),o.add(c),l.add(c),h.add(c),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,h.x,h.y,h.z)}else for(let p=0,f=e.count;p<f;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),c.subVectors(a,r),d.subVectors(s,r),c.cross(d),i.setXYZ(p+0,c.x,c.y,c.z),i.setXYZ(p+1,c.x,c.y,c.z),i.setXYZ(p+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ze.fromBufferAttribute(t,e),ze.normalize(),t.setXYZ(e,ze.x,ze.y,ze.z)}toNonIndexed(){function t(o,l){let h=o.array,c=o.itemSize,d=o.normalized,p=new h.constructor(l.length*c),f=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*c;for(let u=0;u<c;u++)p[g++]=h[f++]}return new _e(p,c,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],h=t(l,i);e.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let l=[],h=r[o];for(let c=0,d=h.length;c<d;c++){let p=h[c],f=t(p,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let h=i[l];t.data.attributes[l]=h.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let d=0,p=h.length;d<p;d++){let f=h[d];c.push(f.toJSON(t.data))}c.length>0&&(s[l]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let h in s){let c=s[h];this.setAttribute(h,c.clone(e))}let r=t.morphAttributes;for(let h in r){let c=[],d=r[h];for(let p=0,f=d.length;p<f;p++)c.push(d[p].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,c=a.length;h<c;h++){let d=a[h];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},tu=new se,Yi=new Qi,Na=new Di,eu=new D,Fa=new D,Oa=new D,Ba=new D,hc=new D,ka=new D,nu=new D,za=new D,fe=class extends fn{constructor(t=new je,e=new Ge){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){ka.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let c=o[l],d=r[l];c!==0&&(hc.fromBufferAttribute(d,t),a?ka.addScaledVector(hc,c):ka.addScaledVector(hc.sub(e),c))}e.add(ka)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Na.copy(i.boundingSphere),Na.applyMatrix4(r),Yi.copy(t.ray).recast(t.near),!(Na.containsPoint(Yi.origin)===!1&&(Yi.intersectSphere(Na,eu)===null||Yi.origin.distanceToSquared(eu)>(t.far-t.near)**2))&&(tu.copy(r).invert(),Yi.copy(t.ray).applyMatrix4(tu),!(i.boundingBox!==null&&Yi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Yi)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,d=r.attributes.normal,p=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=p.length;g<x;g++){let m=p[g],u=a[m.materialIndex],E=Math.max(m.start,f.start),S=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let y=E,w=S;y<w;y+=3){let T=o.getX(y),C=o.getX(y+1),P=o.getX(y+2);s=Ha(this,u,t,i,h,c,d,T,C,P),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=g,u=x;m<u;m+=3){let E=o.getX(m),S=o.getX(m+1),y=o.getX(m+2);s=Ha(this,a,t,i,h,c,d,E,S,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=p.length;g<x;g++){let m=p[g],u=a[m.materialIndex],E=Math.max(m.start,f.start),S=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=E,w=S;y<w;y+=3){let T=y,C=y+1,P=y+2;s=Ha(this,u,t,i,h,c,d,T,C,P),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,u=x;m<u;m+=3){let E=m,S=m+1,y=m+2;s=Ha(this,a,t,i,h,c,d,E,S,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Ap(n,t,e,i,s,r,a,o){let l;if(t.side===rn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===_i,o),l===null)return null;za.copy(o),za.applyMatrix4(n.matrixWorld);let h=e.ray.origin.distanceTo(za);return h<e.near||h>e.far?null:{distance:h,point:za.clone(),object:n}}function Ha(n,t,e,i,s,r,a,o,l,h){n.getVertexPosition(o,Fa),n.getVertexPosition(l,Oa),n.getVertexPosition(h,Ba);let c=Ap(n,t,e,i,Fa,Oa,Ba,nu);if(c){let d=new D;Pi.getBarycoord(nu,Fa,Oa,Ba,d),s&&(c.uv=Pi.getInterpolatedAttribute(s,o,l,h,d,new ut)),r&&(c.uv1=Pi.getInterpolatedAttribute(r,o,l,h,d,new ut)),a&&(c.normal=Pi.getInterpolatedAttribute(a,o,l,h,d,new D),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let p={a:o,b:l,c:h,normal:new D,materialIndex:0};Pi.getNormal(Fa,Oa,Ba,p.normal),c.face=p,c.barycoord=d}return c}var Ws=class n extends je{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],h=[],c=[],d=[],p=0,f=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Le(h,3)),this.setAttribute("normal",new Le(c,3)),this.setAttribute("uv",new Le(d,2));function g(x,m,u,E,S,y,w,T,C,P,b){let M=y/C,A=w/P,L=y/2,N=w/2,z=T/2,X=C+1,k=P+1,$=0,G=0,st=new D;for(let ot=0;ot<k;ot++){let ft=ot*A-N;for(let At=0;At<X;At++){let Xt=At*M-L;st[x]=Xt*E,st[m]=ft*S,st[u]=z,h.push(st.x,st.y,st.z),st[x]=0,st[m]=0,st[u]=T>0?1:-1,c.push(st.x,st.y,st.z),d.push(At/C),d.push(1-ot/P),$+=1}}for(let ot=0;ot<P;ot++)for(let ft=0;ft<C;ft++){let At=p+ft+X*ot,Xt=p+ft+X*(ot+1),oe=p+(ft+1)+X*(ot+1),Jt=p+(ft+1)+X*ot;l.push(At,Xt,Jt),l.push(Xt,oe,Jt),G+=6}o.addGroup(f,G,b),f+=G,p+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function os(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Qe(n){let t={};for(let e=0;e<n.length;e++){let i=os(n[e]);for(let s in i)t[s]=i[s]}return t}function Rp(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function zc(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Yt.workingColorSpace}var ul={clone:os,merge:Qe},Cp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mn=class extends ts{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cp,this.fragmentShader=Pp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=os(t.uniforms),this.uniformsGroups=Rp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Nr=class extends fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se,this.coordinateSystem=Hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ci=new D,iu=new ut,su=new ut,He=class extends Nr{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Bs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Er*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Bs*2*Math.atan(Math.tan(Er*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ci.x,Ci.y).multiplyScalar(-t/Ci.z),Ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ci.x,Ci.y).multiplyScalar(-t/Ci.z)}getViewSize(t,e){return this.getViewBounds(t,iu,su),e.subVectors(su,iu)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Er*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/h,s*=a.width/l,i*=a.height/h}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Is=-90,Ls=1,to=class extends fn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new He(Is,Ls,t,e);s.layers=this.layers,this.add(s);let r=new He(Is,Ls,t,e);r.layers=this.layers,this.add(r);let a=new He(Is,Ls,t,e);a.layers=this.layers,this.add(a);let o=new He(Is,Ls,t,e);o.layers=this.layers,this.add(o);let l=new He(Is,Ls,t,e);l.layers=this.layers,this.add(l);let h=new He(Is,Ls,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let h of e)this.remove(h);if(t===Hn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ir)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,h,c]=this.children,d=t.getRenderTarget(),p=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,h),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,c),t.setRenderTarget(d,p,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Fr=class extends De{constructor(t=[],e=ss,i,s,r,a,o,l,h,c){super(t,e,i,s,r,a,o,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},eo=class extends In{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Fr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ws(5,5,5),r=new Mn({name:"CubemapFromEquirect",uniforms:os(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:rn,blending:yi});r.uniforms.tEquirect.value=e;let a=new fe(s,r),o=e.minFilter;return e.minFilter===ei&&(e.minFilter=dn),new to(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Ke=class extends fn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ip={type:"move"},Xs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ke,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ke,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ke,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),u=this._getHandJoint(h,x);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}let c=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],p=c.position.distanceTo(d.position),f=.02,g=.005;h.inputState.pinching&&p>f+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&p<=f-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ip)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ke;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}};var Or=class extends fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Kn,this.environmentIntensity=1,this.environmentRotation=new Kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var no=class extends De{constructor(t=null,e=1,i=1,s,r,a,o,l,h=un,c=un,d,p){super(null,a,o,l,h,c,s,r,d,p),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Br=class extends _e{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ds=new se,ru=new se,Va=[],au=new Jn,Lp=new se,Sr=new fe,wr=new Di,qs=class extends fe{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Br(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Lp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Jn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ds),au.copy(t.boundingBox).applyMatrix4(Ds),this.boundingBox.union(au)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Di),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ds),wr.copy(t.boundingSphere).applyMatrix4(Ds),this.boundingSphere.union(wr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Sr.geometry=this.geometry,Sr.material=this.material,Sr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wr.copy(this.boundingSphere),wr.applyMatrix4(i),t.ray.intersectsSphere(wr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ds),ru.multiplyMatrices(i,Ds),Sr.matrixWorld=ru,Sr.raycast(t,Va);for(let a=0,o=Va.length;a<o;a++){let l=Va[a];l.instanceId=r,l.object=this,e.push(l)}Va.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Br(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new no(new Float32Array(s*this.count),s,this.count,Fo,Wn));let r=this.morphTexture.source.data.data,a=0;for(let h=0;h<i.length;h++)a+=i[h];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},uc=new D,Dp=new D,Up=new kt,Je=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=uc.subVectors(i,e).cross(Dp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(uc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Up.getNormalMatrix(t),s=this.coplanarPoint(uc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Zi=new Di,Np=new ut(.5,.5),Ga=new D,kr=class{constructor(t=new Je,e=new Je,i=new Je,s=new Je,r=new Je,a=new Je){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Hn,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],h=r[3],c=r[4],d=r[5],p=r[6],f=r[7],g=r[8],x=r[9],m=r[10],u=r[11],E=r[12],S=r[13],y=r[14],w=r[15];if(s[0].setComponents(h-a,f-c,u-g,w-E).normalize(),s[1].setComponents(h+a,f+c,u+g,w+E).normalize(),s[2].setComponents(h+o,f+d,u+x,w+S).normalize(),s[3].setComponents(h-o,f-d,u-x,w-S).normalize(),i)s[4].setComponents(l,p,m,y).normalize(),s[5].setComponents(h-l,f-p,u-m,w-y).normalize();else if(s[4].setComponents(h-l,f-p,u-m,w-y).normalize(),e===Hn)s[5].setComponents(h+l,f+p,u+m,w+y).normalize();else if(e===Ir)s[5].setComponents(l,p,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Zi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Zi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Zi)}intersectsSprite(t){Zi.center.set(0,0,0);let e=Np.distanceTo(t.center);return Zi.radius=.7071067811865476+e,Zi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Zi)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Ga.x=s.normal.x>0?t.max.x:t.min.x,Ga.y=s.normal.y>0?t.max.y:t.min.y,Ga.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ga)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var zr=class extends De{constructor(t,e,i,s,r,a,o,l,h,c,d,p){super(null,a,o,l,h,c,s,r,d,p),this.isCompressedTexture=!0,this.image={width:e,height:i},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}};var es=class extends De{constructor(t,e,i,s,r,a,o,l,h){super(t,e,i,s,r,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},Hr=class extends De{constructor(t,e,i=Fi,s,r,a,o=un,l=un,h,c=Os,d=1){if(c!==Os&&c!==Ks)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:d};super(p,s,r,a,o,l,c,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Hs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Vr=class extends De{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Gr=class n extends je{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],h=new D,c=new ut;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,p=3;d<=e;d++,p+=3){let f=i+d/e*s;h.x=t*Math.cos(f),h.y=t*Math.sin(f),a.push(h.x,h.y,h.z),o.push(0,0,1),c.x=(a[p]/t+1)/2,c.y=(a[p+1]/t+1)/2,l.push(c.x,c.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Le(a,3)),this.setAttribute("normal",new Le(o,3)),this.setAttribute("uv",new Le(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Wr=class n extends je{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let c=[],d=[],p=[],f=[],g=0,x=[],m=i/2,u=0;E(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(c),this.setAttribute("position",new Le(d,3)),this.setAttribute("normal",new Le(p,3)),this.setAttribute("uv",new Le(f,2));function E(){let y=new D,w=new D,T=0,C=(e-t)/i;for(let P=0;P<=r;P++){let b=[],M=P/r,A=M*(e-t)+t;for(let L=0;L<=s;L++){let N=L/s,z=N*l+o,X=Math.sin(z),k=Math.cos(z);w.x=A*X,w.y=-M*i+m,w.z=A*k,d.push(w.x,w.y,w.z),y.set(X,C,k).normalize(),p.push(y.x,y.y,y.z),f.push(N,1-M),b.push(g++)}x.push(b)}for(let P=0;P<s;P++)for(let b=0;b<r;b++){let M=x[b][P],A=x[b+1][P],L=x[b+1][P+1],N=x[b][P+1];(t>0||b!==0)&&(c.push(M,A,N),T+=3),(e>0||b!==r-1)&&(c.push(A,L,N),T+=3)}h.addGroup(u,T,0),u+=T}function S(y){let w=g,T=new ut,C=new D,P=0,b=y===!0?t:e,M=y===!0?1:-1;for(let L=1;L<=s;L++)d.push(0,m*M,0),p.push(0,M,0),f.push(.5,.5),g++;let A=g;for(let L=0;L<=s;L++){let z=L/s*l+o,X=Math.cos(z),k=Math.sin(z);C.x=b*k,C.y=m*M,C.z=b*X,d.push(C.x,C.y,C.z),p.push(0,M,0),T.x=X*.5+.5,T.y=k*.5*M+.5,f.push(T.x,T.y),g++}for(let L=0;L<s;L++){let N=w+L,z=A+L;y===!0?c.push(z,z+1,N):c.push(z+1,z,N),P+=3}h.addGroup(u,P,y===!0?1:2),u+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var bn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,h;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),h=i[s]-a,h<0)o=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let c=i[s],p=i[s+1]-c,f=(a-c)/p;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new ut:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new D,s=[],r=[],a=[],o=new D,l=new se;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new D)}r[0]=new D,a[0]=new D;let h=Number.MAX_VALUE,c=Math.abs(s[0].x),d=Math.abs(s[0].y),p=Math.abs(s[0].z);c<=h&&(h=c,i.set(1,0,0)),d<=h&&(h=d,i.set(0,1,0)),p<=h&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Gt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Gt(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ys=class extends bn{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ut){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),d=Math.sin(this.aRotation),p=l-this.aX,f=h-this.aY;l=p*c-f*d+this.aX,h=p*d+f*c+this.aY}return i.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},io=class extends Ys{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Hc(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,h){s(a,o,h*(o-r),h*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,h,c,d){let p=(a-r)/h-(o-r)/(h+c)+(o-a)/c,f=(o-a)/c-(l-a)/(c+d)+(l-o)/d;p*=c,f*=c,s(a,o,p,f)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var Wa=new D,dc=new Hc,fc=new Hc,pc=new Hc,so=class extends bn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new D){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let h,c;this.closed||o>0?h=s[(o-1)%r]:(Wa.subVectors(s[0],s[1]).add(s[0]),h=Wa);let d=s[o%r],p=s[(o+1)%r];if(this.closed||o+2<r?c=s[(o+2)%r]:(Wa.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=Wa),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(h.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(p),f),m=Math.pow(p.distanceToSquared(c),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),dc.initNonuniformCatmullRom(h.x,d.x,p.x,c.x,g,x,m),fc.initNonuniformCatmullRom(h.y,d.y,p.y,c.y,g,x,m),pc.initNonuniformCatmullRom(h.z,d.z,p.z,c.z,g,x,m)}else this.curveType==="catmullrom"&&(dc.initCatmullRom(h.x,d.x,p.x,c.x,this.tension),fc.initCatmullRom(h.y,d.y,p.y,c.y,this.tension),pc.initCatmullRom(h.z,d.z,p.z,c.z,this.tension));return i.set(dc.calc(l),fc.calc(l),pc.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ou(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function Fp(n,t){let e=1-n;return e*e*t}function Op(n,t){return 2*(1-n)*n*t}function Bp(n,t){return n*n*t}function Ar(n,t,e,i){return Fp(n,t)+Op(n,e)+Bp(n,i)}function kp(n,t){let e=1-n;return e*e*e*t}function zp(n,t){let e=1-n;return 3*e*e*n*t}function Hp(n,t){return 3*(1-n)*n*n*t}function Vp(n,t){return n*n*n*t}function Rr(n,t,e,i,s){return kp(n,t)+zp(n,e)+Hp(n,i)+Vp(n,s)}var Xr=class extends bn{constructor(t=new ut,e=new ut,i=new ut,s=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new ut){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Rr(t,s.x,r.x,a.x,o.x),Rr(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ro=class extends bn{constructor(t=new D,e=new D,i=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new D){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Rr(t,s.x,r.x,a.x,o.x),Rr(t,s.y,r.y,a.y,o.y),Rr(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},qr=class extends bn{constructor(t=new ut,e=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ut){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ao=class extends bn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yr=class extends bn{constructor(t=new ut,e=new ut,i=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ut){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Ar(t,s.x,r.x,a.x),Ar(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oo=class extends bn{constructor(t=new D,e=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new D){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Ar(t,s.x,r.x,a.x),Ar(t,s.y,r.y,a.y),Ar(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Zr=class extends bn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ut){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],h=s[a],c=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return i.set(ou(o,l.x,h.x,c.x,d.x),ou(o,l.y,h.y,c.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new ut().fromArray(s))}return this}},lu=Object.freeze({__proto__:null,ArcCurve:io,CatmullRomCurve3:so,CubicBezierCurve:Xr,CubicBezierCurve3:ro,EllipseCurve:Ys,LineCurve:qr,LineCurve3:ao,QuadraticBezierCurve:Yr,QuadraticBezierCurve3:oo,SplineCurve:Zr}),lo=class extends bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new lu[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),h=l===0?0:1-a/l;return o.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let h=0;h<l.length;h++){let c=l[h];i&&i.equals(c)||(e.push(c),i=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new lu[s.type]().fromJSON(s))}return this}},$r=class extends lo{constructor(t){super(),this.type="Path",this.currentPoint=new ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new qr(this.currentPoint.clone(),new ut(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Yr(this.currentPoint.clone(),new ut(t,e),new ut(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new Xr(this.currentPoint.clone(),new ut(t,e),new ut(i,s),new ut(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Zr(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+h,e+c,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let h=new Ys(t,e,i,s,r,a,o,l);if(this.curves.length>0){let d=h.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(h);let c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Jr=class extends $r{constructor(t){super(t),this.uuid=as(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new $r().fromJSON(s))}return this}};var jn=class n extends je{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),h=o+1,c=l+1,d=t/o,p=e/l,f=[],g=[],x=[],m=[];for(let u=0;u<c;u++){let E=u*p-a;for(let S=0;S<h;S++){let y=S*d-r;g.push(y,-E,0),x.push(0,0,1),m.push(S/o),m.push(1-u/l)}}for(let u=0;u<l;u++)for(let E=0;E<o;E++){let S=E+h*u,y=E+h*(u+1),w=E+1+h*(u+1),T=E+1+h*u;f.push(S,y,T),f.push(y,w,T)}this.setIndex(f),this.setAttribute("position",new Le(g,3)),this.setAttribute("normal",new Le(x,3)),this.setAttribute("uv",new Le(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var co=class extends ts{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ho=class extends ts{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Xa(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Gp(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var ns=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},uo=class extends ns{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mc,endingEnd:mc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case gc:r=t,o=2*e-i;break;case _c:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case gc:a=t,l=2*i-e;break;case _c:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let h=(i-e)*.5,c=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(l-i),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=this._offsetPrev,d=this._offsetNext,p=this._weightPrev,f=this._weightNext,g=(i-e)/(s-e),x=g*g,m=x*g,u=-p*m+2*p*x-p*g,E=(1+p)*m+(-1.5-2*p)*x+(-.5+p)*g+1,S=(-1-f)*m+(1.5+f)*x+.5*g,y=f*m-f*x;for(let w=0;w!==o;++w)r[w]=u*a[c+w]+E*a[h+w]+S*a[l+w]+y*a[d+w];return r}},fo=class extends ns{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=(i-e)/(s-e),d=1-c;for(let p=0;p!==o;++p)r[p]=a[h+p]*d+a[l+p]*c;return r}},po=class extends ns{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Sn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Xa(e,this.TimeBufferType),this.values=Xa(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Xa(t.times,Array),values:Xa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new po(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new fo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new uo(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Cr:e=this.InterpolantFactoryMethodDiscrete;break;case Ka:e=this.InterpolantFactoryMethodLinear;break;case qa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Cr;case this.InterpolantFactoryMethodLinear:return Ka;case this.InterpolantFactoryMethodSmooth:return qa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Gp(s))for(let o=0,l=s.length;o!==l;++o){let h=s[o];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===qa,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,h=t[o],c=t[o+1];if(h!==c&&(o!==1||h!==t[0]))if(s)l=!0;else{let d=o*i,p=d-i,f=d+i;for(let g=0;g!==i;++g){let x=e[d+g];if(x!==e[p+g]||x!==e[f+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,p=a*i;for(let f=0;f!==i;++f)e[p+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,h=0;h!==i;++h)e[l+h]=e[o+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Sn.prototype.ValueTypeName="";Sn.prototype.TimeBufferType=Float32Array;Sn.prototype.ValueBufferType=Float32Array;Sn.prototype.DefaultInterpolation=Ka;var Ui=class extends Sn{constructor(t,e,i){super(t,e,i)}};Ui.prototype.ValueTypeName="bool";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=Cr;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var mo=class extends Sn{constructor(t,e,i,s){super(t,e,i,s)}};mo.prototype.ValueTypeName="color";var go=class extends Sn{constructor(t,e,i,s){super(t,e,i,s)}};go.prototype.ValueTypeName="number";var _o=class extends ns{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),h=t*o;for(let c=h+o;h!==c;h+=4)Pn.slerpFlat(r,0,a,h-o,a,h,l);return r}},Kr=class extends Sn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new _o(this.times,this.values,this.getValueSize(),t)}};Kr.prototype.ValueTypeName="quaternion";Kr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ni=class extends Sn{constructor(t,e,i){super(t,e,i)}};Ni.prototype.ValueTypeName="string";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=Cr;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var xo=class extends Sn{constructor(t,e,i,s){super(t,e,i,s)}};xo.prototype.ValueTypeName="vector";var Ya={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},yo=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(c){o++,r===!1&&s.onStart!==void 0&&s.onStart(c,a,o),r=!0},this.itemEnd=function(c){a++,s.onProgress!==void 0&&s.onProgress(c,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,d){return h.push(c,d),this},this.removeHandler=function(c){let d=h.indexOf(c);return d!==-1&&h.splice(d,2),this},this.getHandler=function(c){for(let d=0,p=h.length;d<p;d+=2){let f=h[d],g=h[d+1];if(f.global&&(f.lastIndex=0),f.test(c))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},ed=new yo,Zs=class{constructor(t){this.manager=t!==void 0?t:ed,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Zs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Us=new WeakMap,vo=class extends Zs{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Ya.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let d=Us.get(a);d===void 0&&(d=[],Us.set(a,d)),d.push({onLoad:e,onError:s})}return a}let o=ks("img");function l(){c(),e&&e(this);let d=Us.get(this)||[];for(let p=0;p<d.length;p++){let f=d[p];f.onLoad&&f.onLoad(this)}Us.delete(this),r.manager.itemEnd(t)}function h(d){c(),s&&s(d),Ya.remove(`image:${t}`);let p=Us.get(this)||[];for(let f=0;f<p.length;f++){let g=p[f];g.onError&&g.onError(d)}Us.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function c(){o.removeEventListener("load",l,!1),o.removeEventListener("error",h,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",h,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ya.add(`image:${t}`,o),r.manager.itemStart(t),o.src=t,o}};var jr=class extends Zs{constructor(t){super(t)}load(t,e,i,s){let r=new De,a=new vo(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}};var is=class extends Nr{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Mo=class extends He{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Vc="\\[\\]\\.:\\/",Wp=new RegExp("["+Vc+"]","g"),Gc="[^"+Vc+"]",Xp="[^"+Vc.replace("\\.","")+"]",qp=/((?:WC+[\/:])*)/.source.replace("WC",Gc),Yp=/(WCOD+)?/.source.replace("WCOD",Xp),Zp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gc),$p=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gc),Jp=new RegExp("^"+qp+Yp+Zp+$p+"$"),Kp=["material","materials","bones","map"],vc=class{constructor(t,e,i){let s=i||ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ue=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Wp,"")}static parseTrackName(t){let e=Jp.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Kp.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[s];if(a===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ue.Composite=vc;ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ue.prototype.GetterByBindingType=[ue.prototype._getValue_direct,ue.prototype._getValue_array,ue.prototype._getValue_arrayElement,ue.prototype._getValue_toArray];ue.prototype.SetterByBindingTypeAndVersioning=[[ue.prototype._setValue_direct,ue.prototype._setValue_direct_setNeedsUpdate,ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_array,ue.prototype._setValue_array_setNeedsUpdate,ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_arrayElement,ue.prototype._setValue_arrayElement_setNeedsUpdate,ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_fromArray,ue.prototype._setValue_fromArray_setNeedsUpdate,ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Dy=new Float32Array(1);var cu=new se,Qr=class{constructor(t,e,i=0,s=1/0){this.ray=new Qi(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Gs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return cu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(cu),this}intersectObject(t,e=!0,i=[]){return Mc(t,this,i,e),i.sort(hu),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Mc(t[s],this,i,e);return i.sort(hu),i}};function hu(n,t){return n.distance-t.distance}function Mc(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Mc(r[a],t,e,!0)}}var Qn=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Gt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(Gt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var ta=class extends $n{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Wc(n,t,e,i){let s=jp(i);switch(e){case Lc:return n*t;case Fo:return n*t/s.components*s.byteLength;case Oo:return n*t/s.components*s.byteLength;case Uc:return n*t*2/s.components*s.byteLength;case Bo:return n*t*2/s.components*s.byteLength;case Dc:return n*t*3/s.components*s.byteLength;case Ln:return n*t*4/s.components*s.byteLength;case ko:return n*t*4/s.components*s.byteLength;case sa:case ra:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case aa:case oa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ho:case Go:return Math.max(n,16)*Math.max(t,8)/4;case zo:case Vo:return Math.max(n,8)*Math.max(t,8)/2;case Wo:case Xo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case qo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case js:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Yo:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Qs:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Zo:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case tr:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case $o:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Jo:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Ko:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case jo:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Qo:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case tl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case el:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case nl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case il:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case sl:case rl:case al:return Math.ceil(n/4)*Math.ceil(t/4)*16;case ol:case ll:return Math.ceil(n/4)*Math.ceil(t/4)*8;case cl:case hl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function jp(n){switch(n){case ni:case Rc:return{byteLength:1,components:1};case $s:case Cc:case Oi:return{byteLength:2,components:1};case Uo:case No:return{byteLength:2,components:4};case Fi:case Do:case Wn:return{byteLength:4,components:1};case Pc:case Ic:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Ed(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function tm(n){let t=new WeakMap;function e(o,l){let h=o.array,c=o.usage,d=h.byteLength,p=n.createBuffer();n.bindBuffer(l,p),n.bufferData(l,h,c),o.onUploadCallback();let f;if(h instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)f=n.HALF_FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=n.SHORT;else if(h instanceof Uint32Array)f=n.UNSIGNED_INT;else if(h instanceof Int32Array)f=n.INT;else if(h instanceof Int8Array)f=n.BYTE;else if(h instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,h){let c=l.array,d=l.updateRanges;if(n.bindBuffer(h,o),d.length===0)n.bufferSubData(h,0,c);else{d.sort((f,g)=>f.start-g.start);let p=0;for(let f=1;f<d.length;f++){let g=d[p],x=d[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++p,d[p]=x)}d.length=p+1;for(let f=0,g=d.length;f<g;f++){let x=d[f];n.bufferSubData(h,x.start*c.BYTES_PER_ELEMENT,c,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=t.get(o);(!c||c.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=t.get(o);if(h===void 0)t.set(o,e(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,o,l),h.version=o.version}}return{get:s,remove:r,update:a}}var em=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,nm=`#ifdef USE_ALPHAHASH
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
#endif`,im=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,am=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,om=`#ifdef USE_AOMAP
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
#endif`,lm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cm=`#ifdef USE_BATCHING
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
#endif`,hm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,um=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,dm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,pm=`#ifdef USE_IRIDESCENCE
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
#endif`,mm=`#ifdef USE_BUMPMAP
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
#endif`,gm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_m=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ym=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Mm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,bm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Sm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,wm=`#define PI 3.141592653589793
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
} // validated`,Em=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Tm=`vec3 transformedNormal = objectNormal;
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
#endif`,Am=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Pm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Im="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Dm=`#ifdef USE_ENVMAP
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
#endif`,Um=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Nm=`#ifdef USE_ENVMAP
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
#endif`,Fm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Om=`#ifdef USE_ENVMAP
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
#endif`,Bm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,km=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vm=`#ifdef USE_GRADIENTMAP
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
}`,Gm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qm=`uniform bool receiveShadow;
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
#endif`,Ym=`#ifdef USE_ENVMAP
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
#endif`,Zm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$m=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jm=`PhysicalMaterial material;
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
#endif`,Qm=`struct PhysicalMaterial {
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
}`,tg=`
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
#endif`,eg=`#if defined( RE_IndirectDiffuse )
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
#endif`,ng=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ig=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ag=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,og=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hg=`#if defined( USE_POINTS_UV )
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
#endif`,ug=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,mg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gg=`#ifdef USE_MORPHTARGETS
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
#endif`,_g=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,yg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,vg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Sg=`#ifdef USE_NORMALMAP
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
#endif`,wg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Eg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Tg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ag=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Rg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Pg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ig=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ug=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ng=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Og=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,kg=`float getShadowMask() {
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
}`,zg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Hg=`#ifdef USE_SKINNING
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
#endif`,Vg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gg=`#ifdef USE_SKINNING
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
#endif`,Wg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zg=`#ifdef USE_TRANSMISSION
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
#endif`,$g=`#ifdef USE_TRANSMISSION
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
#endif`,Jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,t0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,e0=`uniform sampler2D t2D;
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
}`,n0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,s0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,r0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a0=`#include <common>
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
}`,o0=`#if DEPTH_PACKING == 3200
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
}`,l0=`#define DISTANCE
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
}`,c0=`#define DISTANCE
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
}`,h0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,u0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d0=`uniform float scale;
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
}`,f0=`uniform vec3 diffuse;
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
}`,p0=`#include <common>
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
}`,m0=`uniform vec3 diffuse;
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
}`,g0=`#define LAMBERT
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
}`,_0=`#define LAMBERT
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
}`,x0=`#define MATCAP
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
}`,y0=`#define MATCAP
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
}`,v0=`#define NORMAL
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
}`,M0=`#define NORMAL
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
}`,b0=`#define PHONG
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
}`,S0=`#define PHONG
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
}`,w0=`#define STANDARD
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
}`,E0=`#define STANDARD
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
}`,T0=`#define TOON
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
}`,A0=`#define TOON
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
}`,R0=`uniform float size;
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
}`,C0=`uniform vec3 diffuse;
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
}`,P0=`#include <common>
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
}`,I0=`uniform vec3 color;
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
}`,L0=`uniform float rotation;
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
}`,D0=`uniform vec3 diffuse;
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
}`,Ot={alphahash_fragment:em,alphahash_pars_fragment:nm,alphamap_fragment:im,alphamap_pars_fragment:sm,alphatest_fragment:rm,alphatest_pars_fragment:am,aomap_fragment:om,aomap_pars_fragment:lm,batching_pars_vertex:cm,batching_vertex:hm,begin_vertex:um,beginnormal_vertex:dm,bsdfs:fm,iridescence_fragment:pm,bumpmap_pars_fragment:mm,clipping_planes_fragment:gm,clipping_planes_pars_fragment:_m,clipping_planes_pars_vertex:xm,clipping_planes_vertex:ym,color_fragment:vm,color_pars_fragment:Mm,color_pars_vertex:bm,color_vertex:Sm,common:wm,cube_uv_reflection_fragment:Em,defaultnormal_vertex:Tm,displacementmap_pars_vertex:Am,displacementmap_vertex:Rm,emissivemap_fragment:Cm,emissivemap_pars_fragment:Pm,colorspace_fragment:Im,colorspace_pars_fragment:Lm,envmap_fragment:Dm,envmap_common_pars_fragment:Um,envmap_pars_fragment:Nm,envmap_pars_vertex:Fm,envmap_physical_pars_fragment:Ym,envmap_vertex:Om,fog_vertex:Bm,fog_pars_vertex:km,fog_fragment:zm,fog_pars_fragment:Hm,gradientmap_pars_fragment:Vm,lightmap_pars_fragment:Gm,lights_lambert_fragment:Wm,lights_lambert_pars_fragment:Xm,lights_pars_begin:qm,lights_toon_fragment:Zm,lights_toon_pars_fragment:$m,lights_phong_fragment:Jm,lights_phong_pars_fragment:Km,lights_physical_fragment:jm,lights_physical_pars_fragment:Qm,lights_fragment_begin:tg,lights_fragment_maps:eg,lights_fragment_end:ng,logdepthbuf_fragment:ig,logdepthbuf_pars_fragment:sg,logdepthbuf_pars_vertex:rg,logdepthbuf_vertex:ag,map_fragment:og,map_pars_fragment:lg,map_particle_fragment:cg,map_particle_pars_fragment:hg,metalnessmap_fragment:ug,metalnessmap_pars_fragment:dg,morphinstance_vertex:fg,morphcolor_vertex:pg,morphnormal_vertex:mg,morphtarget_pars_vertex:gg,morphtarget_vertex:_g,normal_fragment_begin:xg,normal_fragment_maps:yg,normal_pars_fragment:vg,normal_pars_vertex:Mg,normal_vertex:bg,normalmap_pars_fragment:Sg,clearcoat_normal_fragment_begin:wg,clearcoat_normal_fragment_maps:Eg,clearcoat_pars_fragment:Tg,iridescence_pars_fragment:Ag,opaque_fragment:Rg,packing:Cg,premultiplied_alpha_fragment:Pg,project_vertex:Ig,dithering_fragment:Lg,dithering_pars_fragment:Dg,roughnessmap_fragment:Ug,roughnessmap_pars_fragment:Ng,shadowmap_pars_fragment:Fg,shadowmap_pars_vertex:Og,shadowmap_vertex:Bg,shadowmask_pars_fragment:kg,skinbase_vertex:zg,skinning_pars_vertex:Hg,skinning_vertex:Vg,skinnormal_vertex:Gg,specularmap_fragment:Wg,specularmap_pars_fragment:Xg,tonemapping_fragment:qg,tonemapping_pars_fragment:Yg,transmission_fragment:Zg,transmission_pars_fragment:$g,uv_pars_fragment:Jg,uv_pars_vertex:Kg,uv_vertex:jg,worldpos_vertex:Qg,background_vert:t0,background_frag:e0,backgroundCube_vert:n0,backgroundCube_frag:i0,cube_vert:s0,cube_frag:r0,depth_vert:a0,depth_frag:o0,distanceRGBA_vert:l0,distanceRGBA_frag:c0,equirect_vert:h0,equirect_frag:u0,linedashed_vert:d0,linedashed_frag:f0,meshbasic_vert:p0,meshbasic_frag:m0,meshlambert_vert:g0,meshlambert_frag:_0,meshmatcap_vert:x0,meshmatcap_frag:y0,meshnormal_vert:v0,meshnormal_frag:M0,meshphong_vert:b0,meshphong_frag:S0,meshphysical_vert:w0,meshphysical_frag:E0,meshtoon_vert:T0,meshtoon_frag:A0,points_vert:R0,points_frag:C0,shadow_vert:P0,shadow_frag:I0,sprite_vert:L0,sprite_frag:D0},at={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new kt}},envmap:{envMap:{value:null},envMapRotation:{value:new kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new kt},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0},uvTransform:{value:new kt}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}}},ii={basic:{uniforms:Qe([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.fog]),vertexShader:Ot.meshbasic_vert,fragmentShader:Ot.meshbasic_frag},lambert:{uniforms:Qe([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new zt(0)}}]),vertexShader:Ot.meshlambert_vert,fragmentShader:Ot.meshlambert_frag},phong:{uniforms:Qe([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30}}]),vertexShader:Ot.meshphong_vert,fragmentShader:Ot.meshphong_frag},standard:{uniforms:Qe([at.common,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.roughnessmap,at.metalnessmap,at.fog,at.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag},toon:{uniforms:Qe([at.common,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.gradientmap,at.fog,at.lights,{emissive:{value:new zt(0)}}]),vertexShader:Ot.meshtoon_vert,fragmentShader:Ot.meshtoon_frag},matcap:{uniforms:Qe([at.common,at.bumpmap,at.normalmap,at.displacementmap,at.fog,{matcap:{value:null}}]),vertexShader:Ot.meshmatcap_vert,fragmentShader:Ot.meshmatcap_frag},points:{uniforms:Qe([at.points,at.fog]),vertexShader:Ot.points_vert,fragmentShader:Ot.points_frag},dashed:{uniforms:Qe([at.common,at.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ot.linedashed_vert,fragmentShader:Ot.linedashed_frag},depth:{uniforms:Qe([at.common,at.displacementmap]),vertexShader:Ot.depth_vert,fragmentShader:Ot.depth_frag},normal:{uniforms:Qe([at.common,at.bumpmap,at.normalmap,at.displacementmap,{opacity:{value:1}}]),vertexShader:Ot.meshnormal_vert,fragmentShader:Ot.meshnormal_frag},sprite:{uniforms:Qe([at.sprite,at.fog]),vertexShader:Ot.sprite_vert,fragmentShader:Ot.sprite_frag},background:{uniforms:{uvTransform:{value:new kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ot.background_vert,fragmentShader:Ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new kt}},vertexShader:Ot.backgroundCube_vert,fragmentShader:Ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ot.cube_vert,fragmentShader:Ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ot.equirect_vert,fragmentShader:Ot.equirect_frag},distanceRGBA:{uniforms:Qe([at.common,at.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ot.distanceRGBA_vert,fragmentShader:Ot.distanceRGBA_frag},shadow:{uniforms:Qe([at.lights,at.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:Ot.shadow_vert,fragmentShader:Ot.shadow_frag}};ii.physical={uniforms:Qe([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new kt},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new kt},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new kt},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new kt},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new kt},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new kt}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag};var dl={r:0,b:0,g:0},ls=new Kn,U0=new se;function N0(n,t,e,i,s,r,a){let o=new zt(0),l=r===!0?0:1,h,c,d=null,p=0,f=null;function g(S){let y=S.isScene===!0?S.background:null;return y&&y.isTexture&&(y=(S.backgroundBlurriness>0?e:t).get(y)),y}function x(S){let y=!1,w=g(S);w===null?u(o,l):w&&w.isColor&&(u(w,1),y=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(S,y){let w=g(y);w&&(w.isCubeTexture||w.mapping===na)?(c===void 0&&(c=new fe(new Ws(1,1,1),new Mn({name:"BackgroundCubeMaterial",uniforms:os(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,C,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),ls.copy(y.backgroundRotation),ls.x*=-1,ls.y*=-1,ls.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(ls.y*=-1,ls.z*=-1),c.material.uniforms.envMap.value=w,c.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(U0.makeRotationFromEuler(ls)),c.material.toneMapped=Yt.getTransfer(w.colorSpace)!==te,(d!==w||p!==w.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,d=w,p=w.version,f=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):w&&w.isTexture&&(h===void 0&&(h=new fe(new jn(2,2),new Mn({name:"BackgroundMaterial",uniforms:os(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:_i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=w,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.toneMapped=Yt.getTransfer(w.colorSpace)!==te,w.matrixAutoUpdate===!0&&w.updateMatrix(),h.material.uniforms.uvTransform.value.copy(w.matrix),(d!==w||p!==w.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,d=w,p=w.version,f=n.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null))}function u(S,y){S.getRGB(dl,zc(n)),i.buffers.color.setClear(dl.r,dl.g,dl.b,y,a)}function E(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,y=1){o.set(S),l=y,u(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,u(o,l)},render:x,addToRenderList:m,dispose:E}}function F0(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null),r=s,a=!1;function o(M,A,L,N,z){let X=!1,k=d(N,L,A);r!==k&&(r=k,h(r.object)),X=f(M,N,L,z),X&&g(M,N,L,z),z!==null&&t.update(z,n.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,y(M,A,L,N),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return n.createVertexArray()}function h(M){return n.bindVertexArray(M)}function c(M){return n.deleteVertexArray(M)}function d(M,A,L){let N=L.wireframe===!0,z=i[M.id];z===void 0&&(z={},i[M.id]=z);let X=z[A.id];X===void 0&&(X={},z[A.id]=X);let k=X[N];return k===void 0&&(k=p(l()),X[N]=k),k}function p(M){let A=[],L=[],N=[];for(let z=0;z<e;z++)A[z]=0,L[z]=0,N[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:L,attributeDivisors:N,object:M,attributes:{},index:null}}function f(M,A,L,N){let z=r.attributes,X=A.attributes,k=0,$=L.getAttributes();for(let G in $)if($[G].location>=0){let ot=z[G],ft=X[G];if(ft===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(ft=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(ft=M.instanceColor)),ot===void 0||ot.attribute!==ft||ft&&ot.data!==ft.data)return!0;k++}return r.attributesNum!==k||r.index!==N}function g(M,A,L,N){let z={},X=A.attributes,k=0,$=L.getAttributes();for(let G in $)if($[G].location>=0){let ot=X[G];ot===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(ot=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(ot=M.instanceColor));let ft={};ft.attribute=ot,ot&&ot.data&&(ft.data=ot.data),z[G]=ft,k++}r.attributes=z,r.attributesNum=k,r.index=N}function x(){let M=r.newAttributes;for(let A=0,L=M.length;A<L;A++)M[A]=0}function m(M){u(M,0)}function u(M,A){let L=r.newAttributes,N=r.enabledAttributes,z=r.attributeDivisors;L[M]=1,N[M]===0&&(n.enableVertexAttribArray(M),N[M]=1),z[M]!==A&&(n.vertexAttribDivisor(M,A),z[M]=A)}function E(){let M=r.newAttributes,A=r.enabledAttributes;for(let L=0,N=A.length;L<N;L++)A[L]!==M[L]&&(n.disableVertexAttribArray(L),A[L]=0)}function S(M,A,L,N,z,X,k){k===!0?n.vertexAttribIPointer(M,A,L,z,X):n.vertexAttribPointer(M,A,L,N,z,X)}function y(M,A,L,N){x();let z=N.attributes,X=L.getAttributes(),k=A.defaultAttributeValues;for(let $ in X){let G=X[$];if(G.location>=0){let st=z[$];if(st===void 0&&($==="instanceMatrix"&&M.instanceMatrix&&(st=M.instanceMatrix),$==="instanceColor"&&M.instanceColor&&(st=M.instanceColor)),st!==void 0){let ot=st.normalized,ft=st.itemSize,At=t.get(st);if(At===void 0)continue;let Xt=At.buffer,oe=At.type,Jt=At.bytesPerElement,Y=oe===n.INT||oe===n.UNSIGNED_INT||st.gpuType===Do;if(st.isInterleavedBufferAttribute){let J=st.data,mt=J.stride,Nt=st.offset;if(J.isInstancedInterleavedBuffer){for(let Et=0;Et<G.locationSize;Et++)u(G.location+Et,J.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Et=0;Et<G.locationSize;Et++)m(G.location+Et);n.bindBuffer(n.ARRAY_BUFFER,Xt);for(let Et=0;Et<G.locationSize;Et++)S(G.location+Et,ft/G.locationSize,oe,ot,mt*Jt,(Nt+ft/G.locationSize*Et)*Jt,Y)}else{if(st.isInstancedBufferAttribute){for(let J=0;J<G.locationSize;J++)u(G.location+J,st.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let J=0;J<G.locationSize;J++)m(G.location+J);n.bindBuffer(n.ARRAY_BUFFER,Xt);for(let J=0;J<G.locationSize;J++)S(G.location+J,ft/G.locationSize,oe,ot,ft*Jt,ft/G.locationSize*J*Jt,Y)}}else if(k!==void 0){let ot=k[$];if(ot!==void 0)switch(ot.length){case 2:n.vertexAttrib2fv(G.location,ot);break;case 3:n.vertexAttrib3fv(G.location,ot);break;case 4:n.vertexAttrib4fv(G.location,ot);break;default:n.vertexAttrib1fv(G.location,ot)}}}}E()}function w(){P();for(let M in i){let A=i[M];for(let L in A){let N=A[L];for(let z in N)c(N[z].object),delete N[z];delete A[L]}delete i[M]}}function T(M){if(i[M.id]===void 0)return;let A=i[M.id];for(let L in A){let N=A[L];for(let z in N)c(N[z].object),delete N[z];delete A[L]}delete i[M.id]}function C(M){for(let A in i){let L=i[A];if(L[M.id]===void 0)continue;let N=L[M.id];for(let z in N)c(N[z].object),delete N[z];delete L[M.id]}}function P(){b(),a=!0,r!==s&&(r=s,h(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:b,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:m,disableUnusedAttributes:E}}function O0(n,t,e){let i;function s(h){i=h}function r(h,c){n.drawArrays(i,h,c),e.update(c,i,1)}function a(h,c,d){d!==0&&(n.drawArraysInstanced(i,h,c,d),e.update(c,i,d))}function o(h,c,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,c,0,d);let f=0;for(let g=0;g<d;g++)f+=c[g];e.update(f,i,1)}function l(h,c,d,p){if(d===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<h.length;g++)a(h[g],c[g],p[g]);else{f.multiDrawArraysInstancedWEBGL(i,h,0,c,0,p,0,d);let g=0;for(let x=0;x<d;x++)g+=c[x]*p[x];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function B0(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==Ln&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let P=C===Oi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==ni&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Wn&&!P)}function l(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",c=l(h);c!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let d=e.logarithmicDepthBuffer===!0,p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),u=n.getParameter(n.MAX_VERTEX_ATTRIBS),E=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:d,reversedDepthBuffer:p,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:E,maxVaryings:S,maxFragmentUniforms:y,vertexTextures:w,maxSamples:T}}function k0(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Je,o=new kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){let f=d.length!==0||p||i!==0||s;return s=p,i=d.length,f},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,p){e=c(d,p,0)},this.setState=function(d,p,f){let g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,u=n.get(d);if(!s||g===null||g.length===0||r&&!m)r?c(null):h();else{let E=r?0:i,S=E*4,y=u.clippingState||null;l.value=y,y=c(g,p,S,f);for(let w=0;w!==S;++w)y[w]=e[w];u.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=E}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function c(d,p,f,g){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let u=f+x*4,E=p.matrixWorldInverse;o.getNormalMatrix(E),(m===null||m.length<u)&&(m=new Float32Array(u));for(let S=0,y=f;S!==x;++S,y+=4)a.copy(d[S]).applyMatrix4(E,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function z0(n){let t=new WeakMap;function e(a,o){return o===Po?a.mapping=ss:o===Io&&(a.mapping=rs),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Po||o===Io)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let h=new eo(l.height);return h.fromEquirectangularTexture(n,a),t.set(a,h),a.addEventListener("dispose",s),e(h.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var nr=4,nd=[.125,.215,.35,.446,.526,.582],us=20,Xc=new is,id=new zt,qc=null,Yc=0,Zc=0,$c=!1,hs=(1+Math.sqrt(5))/2,er=1/hs,sd=[new D(-hs,er,0),new D(hs,er,0),new D(-er,0,hs),new D(er,0,hs),new D(0,hs,-er),new D(0,hs,er),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],H0=new D,ml=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=H0}=r;qc=this._renderer.getRenderTarget(),Yc=this._renderer.getActiveCubeFace(),Zc=this._renderer.getActiveMipmapLevel(),$c=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=od(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ad(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(qc,Yc,Zc),this._renderer.xr.enabled=$c,t.scissorTest=!1,fl(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ss||t.mapping===rs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),qc=this._renderer.getRenderTarget(),Yc=this._renderer.getActiveCubeFace(),Zc=this._renderer.getActiveMipmapLevel(),$c=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:dn,minFilter:dn,generateMipmaps:!1,type:Oi,format:Ln,colorSpace:xi,depthBuffer:!1},s=rd(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=rd(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=V0(r)),this._blurMaterial=G0(r,t,e)}return s}_compileMaterial(t){let e=new fe(this._lodPlanes[0],t);this._renderer.compile(e,Xc)}_sceneToCubeUV(t,e,i,s,r){let l=new He(90,1,e,i),h=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],d=this._renderer,p=d.autoClear,f=d.toneMapping;d.getClearColor(id),d.toneMapping=vi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));let x=new Ge({name:"PMREM.Background",side:rn,depthWrite:!1,depthTest:!1}),m=new fe(new Ws,x),u=!1,E=t.background;E?E.isColor&&(x.color.copy(E),t.background=null,u=!0):(x.color.copy(id),u=!0);for(let S=0;S<6;S++){let y=S%3;y===0?(l.up.set(0,h[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+c[S],r.y,r.z)):y===1?(l.up.set(0,0,h[S]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+c[S],r.z)):(l.up.set(0,h[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+c[S]));let w=this._cubeSize;fl(s,y*w,S>2?w:0,w,w),d.setRenderTarget(s),u&&d.render(m,l),d.render(t,l)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=f,d.autoClear=p,t.background=E}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===ss||t.mapping===rs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=od()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ad());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new fe(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;fl(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,Xc)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=sd[(s-r-1)%sd.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){let l=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,d=new fe(this._lodPlanes[s],h),p=h.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*us-1),x=r/g,m=isFinite(r)?1+Math.floor(c*x):us;m>us&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${us}`);let u=[],E=0;for(let C=0;C<us;++C){let P=C/x,b=Math.exp(-P*P/2);u.push(b),C===0?E+=b:C<m&&(E+=2*b)}for(let C=0;C<u.length;C++)u[C]=u[C]/E;p.envMap.value=t.texture,p.samples.value=m,p.weights.value=u,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);let{_lodMax:S}=this;p.dTheta.value=g,p.mipInt.value=S-i;let y=this._sizeLods[s],w=3*y*(s>S-nr?s-S+nr:0),T=4*(this._cubeSize-y);fl(e,w,T,3*y,2*y),l.setRenderTarget(e),l.render(d,Xc)}};function V0(n){let t=[],e=[],i=[],s=n,r=n-nr+1+nd.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>n-nr?l=nd[a-n+nr-1]:a===0&&(l=0),i.push(l);let h=1/(o-2),c=-h,d=1+h,p=[c,c,d,c,d,d,c,c,d,d,c,d],f=6,g=6,x=3,m=2,u=1,E=new Float32Array(x*g*f),S=new Float32Array(m*g*f),y=new Float32Array(u*g*f);for(let T=0;T<f;T++){let C=T%3*2/3-1,P=T>2?0:-1,b=[C,P,0,C+2/3,P,0,C+2/3,P+1,0,C,P,0,C+2/3,P+1,0,C,P+1,0];E.set(b,x*g*T),S.set(p,m*g*T);let M=[T,T,T,T,T,T];y.set(M,u*g*T)}let w=new je;w.setAttribute("position",new _e(E,x)),w.setAttribute("uv",new _e(S,m)),w.setAttribute("faceIndex",new _e(y,u)),t.push(w),s>nr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function rd(n,t,e){let i=new In(n,t,e);return i.texture.mapping=na,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function fl(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function G0(n,t,e){let i=new Float32Array(us),s=new D(0,1,0);return new Mn({name:"SphericalGaussianBlur",defines:{n:us,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:rh(),fragmentShader:`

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
		`,blending:yi,depthTest:!1,depthWrite:!1})}function ad(){return new Mn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:rh(),fragmentShader:`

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
		`,blending:yi,depthTest:!1,depthWrite:!1})}function od(){return new Mn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:rh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:yi,depthTest:!1,depthWrite:!1})}function rh(){return`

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
	`}function W0(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let l=o.mapping,h=l===Po||l===Io,c=l===ss||l===rs;if(h||c){let d=t.get(o),p=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return e===null&&(e=new ml(n)),d=h?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{let f=o.image;return h&&f&&f.height>0||c&&f&&s(f)?(e===null&&(e=new ml(n)),d=h?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let l=0,h=6;for(let c=0;c<h;c++)o[c]!==void 0&&l++;return l===h}function r(o){let l=o.target;l.removeEventListener("dispose",r);let h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function X0(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&zs("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function q0(n,t,e,i){let s={},r=new WeakMap;function a(d){let p=d.target;p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete s[p.id];let f=r.get(p);f&&(t.remove(f),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function o(d,p){return s[p.id]===!0||(p.addEventListener("dispose",a),s[p.id]=!0,e.memory.geometries++),p}function l(d){let p=d.attributes;for(let f in p)t.update(p[f],n.ARRAY_BUFFER)}function h(d){let p=[],f=d.index,g=d.attributes.position,x=0;if(f!==null){let E=f.array;x=f.version;for(let S=0,y=E.length;S<y;S+=3){let w=E[S+0],T=E[S+1],C=E[S+2];p.push(w,T,T,C,C,w)}}else if(g!==void 0){let E=g.array;x=g.version;for(let S=0,y=E.length/3-1;S<y;S+=3){let w=S+0,T=S+1,C=S+2;p.push(w,T,T,C,C,w)}}else return;let m=new(kc(p)?Ur:Dr)(p,1);m.version=x;let u=r.get(d);u&&t.remove(u),r.set(d,m)}function c(d){let p=r.get(d);if(p){let f=d.index;f!==null&&p.version<f.version&&h(d)}else h(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:c}}function Y0(n,t,e){let i;function s(p){i=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,f){n.drawElements(i,f,r,p*a),e.update(f,i,1)}function h(p,f,g){g!==0&&(n.drawElementsInstanced(i,f,r,p*a,g),e.update(f,i,g))}function c(p,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,p,0,g);let m=0;for(let u=0;u<g;u++)m+=f[u];e.update(m,i,1)}function d(p,f,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<p.length;u++)h(p[u]/a,f[u],x[u]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,p,0,x,0,g);let u=0;for(let E=0;E<g;E++)u+=f[E]*x[E];e.update(u,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=d}function Z0(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function $0(n,t,e){let i=new WeakMap,s=new de;function r(a,o,l){let h=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=c!==void 0?c.length:0,p=i.get(o);if(p===void 0||p.count!==d){let b=function(){C.dispose(),i.delete(o),o.removeEventListener("dispose",b)};p!==void 0&&p.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],u=o.morphAttributes.normal||[],E=o.morphAttributes.color||[],S=0;f===!0&&(S=1),g===!0&&(S=2),x===!0&&(S=3);let y=o.attributes.position.count*S,w=1;y>t.maxTextureSize&&(w=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let T=new Float32Array(y*w*4*d),C=new Lr(T,y,w,d);C.type=Wn,C.needsUpdate=!0;let P=S*4;for(let M=0;M<d;M++){let A=m[M],L=u[M],N=E[M],z=y*w*4*M;for(let X=0;X<A.count;X++){let k=X*P;f===!0&&(s.fromBufferAttribute(A,X),T[z+k+0]=s.x,T[z+k+1]=s.y,T[z+k+2]=s.z,T[z+k+3]=0),g===!0&&(s.fromBufferAttribute(L,X),T[z+k+4]=s.x,T[z+k+5]=s.y,T[z+k+6]=s.z,T[z+k+7]=0),x===!0&&(s.fromBufferAttribute(N,X),T[z+k+8]=s.x,T[z+k+9]=s.y,T[z+k+10]=s.z,T[z+k+11]=N.itemSize===4?s.w:1)}}p={count:d,texture:C,size:new ut(y,w)},i.set(o,p),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<h.length;x++)f+=h[x];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",h)}l.getUniforms().setValue(n,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function J0(n,t,e,i){let s=new WeakMap;function r(l){let h=i.render.frame,c=l.geometry,d=t.get(l,c);if(s.get(d)!==h&&(t.update(d),s.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==h&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==h&&(p.update(),s.set(p,h))}return d}function a(){s=new WeakMap}function o(l){let h=l.target;h.removeEventListener("dispose",o),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:a}}var Td=new De,ld=new Hr(1,1),Ad=new Lr,Rd=new Vs,Cd=new Fr,cd=[],hd=[],ud=new Float32Array(16),dd=new Float32Array(9),fd=new Float32Array(4);function sr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=cd[s];if(r===void 0&&(r=new Float32Array(s),cd[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Fe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Oe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function _l(n,t){let e=hd[t];e===void 0&&(e=new Int32Array(t),hd[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function K0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function j0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;n.uniform2fv(this.addr,t),Oe(e,t)}}function Q0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Fe(e,t))return;n.uniform3fv(this.addr,t),Oe(e,t)}}function t_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;n.uniform4fv(this.addr,t),Oe(e,t)}}function e_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Fe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,i))return;fd.set(i),n.uniformMatrix2fv(this.addr,!1,fd),Oe(e,i)}}function n_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Fe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,i))return;dd.set(i),n.uniformMatrix3fv(this.addr,!1,dd),Oe(e,i)}}function i_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Fe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,i))return;ud.set(i),n.uniformMatrix4fv(this.addr,!1,ud),Oe(e,i)}}function s_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function r_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;n.uniform2iv(this.addr,t),Oe(e,t)}}function a_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;n.uniform3iv(this.addr,t),Oe(e,t)}}function o_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;n.uniform4iv(this.addr,t),Oe(e,t)}}function l_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function c_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;n.uniform2uiv(this.addr,t),Oe(e,t)}}function h_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;n.uniform3uiv(this.addr,t),Oe(e,t)}}function u_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;n.uniform4uiv(this.addr,t),Oe(e,t)}}function d_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(ld.compareFunction=Nc,r=ld):r=Td,e.setTexture2D(t||r,s)}function f_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Rd,s)}function p_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Cd,s)}function m_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Ad,s)}function g_(n){switch(n){case 5126:return K0;case 35664:return j0;case 35665:return Q0;case 35666:return t_;case 35674:return e_;case 35675:return n_;case 35676:return i_;case 5124:case 35670:return s_;case 35667:case 35671:return r_;case 35668:case 35672:return a_;case 35669:case 35673:return o_;case 5125:return l_;case 36294:return c_;case 36295:return h_;case 36296:return u_;case 35678:case 36198:case 36298:case 36306:case 35682:return d_;case 35679:case 36299:case 36307:return f_;case 35680:case 36300:case 36308:case 36293:return p_;case 36289:case 36303:case 36311:case 36292:return m_}}function __(n,t){n.uniform1fv(this.addr,t)}function x_(n,t){let e=sr(t,this.size,2);n.uniform2fv(this.addr,e)}function y_(n,t){let e=sr(t,this.size,3);n.uniform3fv(this.addr,e)}function v_(n,t){let e=sr(t,this.size,4);n.uniform4fv(this.addr,e)}function M_(n,t){let e=sr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function b_(n,t){let e=sr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function S_(n,t){let e=sr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function w_(n,t){n.uniform1iv(this.addr,t)}function E_(n,t){n.uniform2iv(this.addr,t)}function T_(n,t){n.uniform3iv(this.addr,t)}function A_(n,t){n.uniform4iv(this.addr,t)}function R_(n,t){n.uniform1uiv(this.addr,t)}function C_(n,t){n.uniform2uiv(this.addr,t)}function P_(n,t){n.uniform3uiv(this.addr,t)}function I_(n,t){n.uniform4uiv(this.addr,t)}function L_(n,t,e){let i=this.cache,s=t.length,r=_l(e,s);Fe(i,r)||(n.uniform1iv(this.addr,r),Oe(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Td,r[a])}function D_(n,t,e){let i=this.cache,s=t.length,r=_l(e,s);Fe(i,r)||(n.uniform1iv(this.addr,r),Oe(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Rd,r[a])}function U_(n,t,e){let i=this.cache,s=t.length,r=_l(e,s);Fe(i,r)||(n.uniform1iv(this.addr,r),Oe(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Cd,r[a])}function N_(n,t,e){let i=this.cache,s=t.length,r=_l(e,s);Fe(i,r)||(n.uniform1iv(this.addr,r),Oe(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Ad,r[a])}function F_(n){switch(n){case 5126:return __;case 35664:return x_;case 35665:return y_;case 35666:return v_;case 35674:return M_;case 35675:return b_;case 35676:return S_;case 5124:case 35670:return w_;case 35667:case 35671:return E_;case 35668:case 35672:return T_;case 35669:case 35673:return A_;case 5125:return R_;case 36294:return C_;case 36295:return P_;case 36296:return I_;case 35678:case 36198:case 36298:case 36306:case 35682:return L_;case 35679:case 36299:case 36307:return D_;case 35680:case 36300:case 36308:case 36293:return U_;case 36289:case 36303:case 36311:case 36292:return N_}}var Kc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=g_(e.type)}},jc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=F_(e.type)}},Qc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Jc=/(\w+)(\])?(\[|\.)?/g;function pd(n,t){n.seq.push(t),n.map[t.id]=t}function O_(n,t,e){let i=n.name,s=i.length;for(Jc.lastIndex=0;;){let r=Jc.exec(i),a=Jc.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===s){pd(e,h===void 0?new Kc(o,n,t):new jc(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new Qc(o),pd(e,d)),e=d}}}var ir=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);O_(r,a,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function md(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var B_=37297,k_=0;function z_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var gd=new kt;function H_(n){Yt._getMatrix(gd,Yt.workingColorSpace,n);let t=`mat3( ${gd.elements.map(e=>e.toFixed(4))} )`;switch(Yt.getTransfer(n)){case Pr:return[t,"LinearTransferOETF"];case te:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function _d(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+z_(n.getShaderSource(t),o)}else return r}function V_(n,t){let e=H_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function G_(n,t){let e;switch(t){case Uu:e="Linear";break;case Nu:e="Reinhard";break;case Fu:e="Cineon";break;case Ou:e="ACESFilmic";break;case Bu:e="AgX";break;case ku:e="Neutral";break;case Co:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var pl=new D;function W_(){Yt.getLuminanceCoefficients(pl);let n=pl.x.toFixed(4),t=pl.y.toFixed(4),e=pl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function X_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(la).join(`
`)}function q_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Y_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function la(n){return n!==""}function xd(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function yd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Z_=/^[ \t]*#include +<([\w\d./]+)>/gm;function th(n){return n.replace(Z_,J_)}var $_=new Map;function J_(n,t){let e=Ot[t];if(e===void 0){let i=$_.get(t);if(i!==void 0)e=Ot[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return th(e)}var K_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vd(n){return n.replace(K_,j_)}function j_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Md(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function Q_(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Sc?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===fu?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ti&&(t="SHADOWMAP_TYPE_VSM"),t}function tx(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ss:case rs:t="ENVMAP_TYPE_CUBE";break;case na:t="ENVMAP_TYPE_CUBE_UV";break}return t}function ex(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===rs&&(t="ENVMAP_MODE_REFRACTION"),t}function nx(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Tc:t="ENVMAP_BLENDING_MULTIPLY";break;case Lu:t="ENVMAP_BLENDING_MIX";break;case Du:t="ENVMAP_BLENDING_ADD";break}return t}function ix(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function sx(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Q_(e),h=tx(e),c=ex(e),d=nx(e),p=ix(e),f=X_(e),g=q_(r),x=s.createProgram(),m,u,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(la).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(la).join(`
`),u.length>0&&(u+=`
`)):(m=[Md(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(la).join(`
`),u=[Md(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==vi?"#define TONE_MAPPING":"",e.toneMapping!==vi?Ot.tonemapping_pars_fragment:"",e.toneMapping!==vi?G_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ot.colorspace_pars_fragment,V_("linearToOutputTexel",e.outputColorSpace),W_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(la).join(`
`)),a=th(a),a=xd(a,e),a=yd(a,e),o=th(o),o=xd(o,e),o=yd(o,e),a=vd(a),o=vd(o),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",e.glslVersion===Fc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Fc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let S=E+m+a,y=E+u+o,w=md(s,s.VERTEX_SHADER,S),T=md(s,s.FRAGMENT_SHADER,y);s.attachShader(x,w),s.attachShader(x,T),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function C(A){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(x)||"",N=s.getShaderInfoLog(w)||"",z=s.getShaderInfoLog(T)||"",X=L.trim(),k=N.trim(),$=z.trim(),G=!0,st=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,w,T);else{let ot=_d(s,w,"vertex"),ft=_d(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+X+`
`+ot+`
`+ft)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(k===""||$==="")&&(st=!1);st&&(A.diagnostics={runnable:G,programLog:X,vertexShader:{log:k,prefix:m},fragmentShader:{log:$,prefix:u}})}s.deleteShader(w),s.deleteShader(T),P=new ir(s,x),b=Y_(s,x)}let P;this.getUniforms=function(){return P===void 0&&C(this),P};let b;this.getAttributes=function(){return b===void 0&&C(this),b};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,B_)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=k_++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=T,this}var rx=0,eh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new nh(t),e.set(t,i)),i}},nh=class{constructor(t){this.id=rx++,this.code=t,this.usedTimes=0}};function ax(n,t,e,i,s,r,a){let o=new Gs,l=new eh,h=new Set,c=[],d=s.logarithmicDepthBuffer,p=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return h.add(b),b===0?"uv":`uv${b}`}function m(b,M,A,L,N){let z=L.fog,X=N.geometry,k=b.isMeshStandardMaterial?L.environment:null,$=(b.isMeshStandardMaterial?e:t).get(b.envMap||k),G=$&&$.mapping===na?$.image.height:null,st=g[b.type];b.precision!==null&&(f=s.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));let ot=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ft=ot!==void 0?ot.length:0,At=0;X.morphAttributes.position!==void 0&&(At=1),X.morphAttributes.normal!==void 0&&(At=2),X.morphAttributes.color!==void 0&&(At=3);let Xt,oe,Jt,Y;if(st){let Qt=ii[st];Xt=Qt.vertexShader,oe=Qt.fragmentShader}else Xt=b.vertexShader,oe=b.fragmentShader,l.update(b),Jt=l.getVertexShaderID(b),Y=l.getFragmentShaderID(b);let J=n.getRenderTarget(),mt=n.state.buffers.depth.getReversed(),Nt=N.isInstancedMesh===!0,Et=N.isBatchedMesh===!0,qt=!!b.map,Ye=!!b.matcap,I=!!$,me=!!b.aoMap,Bt=!!b.lightMap,Dt=!!b.bumpMap,yt=!!b.normalMap,ge=!!b.displacementMap,vt=!!b.emissiveMap,Vt=!!b.metalnessMap,ke=!!b.roughnessMap,Re=b.anisotropy>0,R=b.clearcoat>0,_=b.dispersion>0,B=b.iridescence>0,q=b.sheen>0,K=b.transmission>0,W=Re&&!!b.anisotropyMap,wt=R&&!!b.clearcoatMap,it=R&&!!b.clearcoatNormalMap,Mt=R&&!!b.clearcoatRoughnessMap,bt=B&&!!b.iridescenceMap,et=B&&!!b.iridescenceThicknessMap,ht=q&&!!b.sheenColorMap,Lt=q&&!!b.sheenRoughnessMap,St=!!b.specularMap,lt=!!b.specularColorMap,Ht=!!b.specularIntensityMap,U=K&&!!b.transmissionMap,nt=K&&!!b.thicknessMap,rt=!!b.gradientMap,pt=!!b.alphaMap,j=b.alphaTest>0,Z=!!b.alphaHash,_t=!!b.extensions,Ft=vi;b.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Ft=n.toneMapping);let le={shaderID:st,shaderType:b.type,shaderName:b.name,vertexShader:Xt,fragmentShader:oe,defines:b.defines,customVertexShaderID:Jt,customFragmentShaderID:Y,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:Et,batchingColor:Et&&N._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&N.instanceColor!==null,instancingMorph:Nt&&N.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:J===null?n.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:xi,alphaToCoverage:!!b.alphaToCoverage,map:qt,matcap:Ye,envMap:I,envMapMode:I&&$.mapping,envMapCubeUVHeight:G,aoMap:me,lightMap:Bt,bumpMap:Dt,normalMap:yt,displacementMap:p&&ge,emissiveMap:vt,normalMapObjectSpace:yt&&b.normalMapType===Wu,normalMapTangentSpace:yt&&b.normalMapType===Gu,metalnessMap:Vt,roughnessMap:ke,anisotropy:Re,anisotropyMap:W,clearcoat:R,clearcoatMap:wt,clearcoatNormalMap:it,clearcoatRoughnessMap:Mt,dispersion:_,iridescence:B,iridescenceMap:bt,iridescenceThicknessMap:et,sheen:q,sheenColorMap:ht,sheenRoughnessMap:Lt,specularMap:St,specularColorMap:lt,specularIntensityMap:Ht,transmission:K,transmissionMap:U,thicknessMap:nt,gradientMap:rt,opaque:b.transparent===!1&&b.blending===Ji&&b.alphaToCoverage===!1,alphaMap:pt,alphaTest:j,alphaHash:Z,combine:b.combine,mapUv:qt&&x(b.map.channel),aoMapUv:me&&x(b.aoMap.channel),lightMapUv:Bt&&x(b.lightMap.channel),bumpMapUv:Dt&&x(b.bumpMap.channel),normalMapUv:yt&&x(b.normalMap.channel),displacementMapUv:ge&&x(b.displacementMap.channel),emissiveMapUv:vt&&x(b.emissiveMap.channel),metalnessMapUv:Vt&&x(b.metalnessMap.channel),roughnessMapUv:ke&&x(b.roughnessMap.channel),anisotropyMapUv:W&&x(b.anisotropyMap.channel),clearcoatMapUv:wt&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:it&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Mt&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:bt&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:et&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Lt&&x(b.sheenRoughnessMap.channel),specularMapUv:St&&x(b.specularMap.channel),specularColorMapUv:lt&&x(b.specularColorMap.channel),specularIntensityMapUv:Ht&&x(b.specularIntensityMap.channel),transmissionMapUv:U&&x(b.transmissionMap.channel),thicknessMapUv:nt&&x(b.thicknessMap.channel),alphaMapUv:pt&&x(b.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(yt||Re),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!X.attributes.uv&&(qt||pt),fog:!!z,useFog:b.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:mt,skinning:N.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:ft,morphTextureStride:At,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ft,decodeVideoTexture:qt&&b.map.isVideoTexture===!0&&Yt.getTransfer(b.map.colorSpace)===te,decodeVideoTextureEmissive:vt&&b.emissiveMap.isVideoTexture===!0&&Yt.getTransfer(b.emissiveMap.colorSpace)===te,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===wn,flipSided:b.side===rn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:_t&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_t&&b.extensions.multiDraw===!0||Et)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return le.vertexUv1s=h.has(1),le.vertexUv2s=h.has(2),le.vertexUv3s=h.has(3),h.clear(),le}function u(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let A in b.defines)M.push(A),M.push(b.defines[A]);return b.isRawShaderMaterial===!1&&(E(M,b),S(M,b),M.push(n.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function E(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function S(b,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),M.gradientMap&&o.enable(22),b.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),b.push(o.mask)}function y(b){let M=g[b.type],A;if(M){let L=ii[M];A=ul.clone(L.uniforms)}else A=b.uniforms;return A}function w(b,M){let A;for(let L=0,N=c.length;L<N;L++){let z=c[L];if(z.cacheKey===M){A=z,++A.usedTimes;break}}return A===void 0&&(A=new sx(n,M,b,r),c.push(A)),A}function T(b){if(--b.usedTimes===0){let M=c.indexOf(b);c[M]=c[c.length-1],c.pop(),b.destroy()}}function C(b){l.remove(b)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:y,acquireProgram:w,releaseProgram:T,releaseShaderCache:C,programs:c,dispose:P}}function ox(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function lx(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function bd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Sd(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(d,p,f,g,x,m){let u=n[t];return u===void 0?(u={id:d.id,object:d,geometry:p,material:f,groupOrder:g,renderOrder:d.renderOrder,z:x,group:m},n[t]=u):(u.id=d.id,u.object=d,u.geometry=p,u.material=f,u.groupOrder=g,u.renderOrder=d.renderOrder,u.z=x,u.group=m),t++,u}function o(d,p,f,g,x,m){let u=a(d,p,f,g,x,m);f.transmission>0?i.push(u):f.transparent===!0?s.push(u):e.push(u)}function l(d,p,f,g,x,m){let u=a(d,p,f,g,x,m);f.transmission>0?i.unshift(u):f.transparent===!0?s.unshift(u):e.unshift(u)}function h(d,p){e.length>1&&e.sort(d||lx),i.length>1&&i.sort(p||bd),s.length>1&&s.sort(p||bd)}function c(){for(let d=t,p=n.length;d<p;d++){let f=n[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:c,sort:h}}function cx(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Sd,n.set(i,[a])):s>=r.length?(a=new Sd,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function hx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new zt};break;case"SpotLight":e={position:new D,direction:new D,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new D,halfWidth:new D,halfHeight:new D};break}return n[t.id]=e,e}}}function ux(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var dx=0;function fx(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function px(n){let t=new hx,e=ux(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new D);let s=new D,r=new se,a=new se;function o(h){let c=0,d=0,p=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let f=0,g=0,x=0,m=0,u=0,E=0,S=0,y=0,w=0,T=0,C=0;h.sort(fx);for(let b=0,M=h.length;b<M;b++){let A=h[b],L=A.color,N=A.intensity,z=A.distance,X=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)c+=L.r*N,d+=L.g*N,p+=L.b*N;else if(A.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(A.sh.coefficients[k],N);C++}else if(A.isDirectionalLight){let k=t.get(A);if(k.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let $=A.shadow,G=e.get(A);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,i.directionalShadow[f]=G,i.directionalShadowMap[f]=X,i.directionalShadowMatrix[f]=A.shadow.matrix,E++}i.directional[f]=k,f++}else if(A.isSpotLight){let k=t.get(A);k.position.setFromMatrixPosition(A.matrixWorld),k.color.copy(L).multiplyScalar(N),k.distance=z,k.coneCos=Math.cos(A.angle),k.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),k.decay=A.decay,i.spot[x]=k;let $=A.shadow;if(A.map&&(i.spotLightMap[w]=A.map,w++,$.updateMatrices(A),A.castShadow&&T++),i.spotLightMatrix[x]=$.matrix,A.castShadow){let G=e.get(A);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,i.spotShadow[x]=G,i.spotShadowMap[x]=X,y++}x++}else if(A.isRectAreaLight){let k=t.get(A);k.color.copy(L).multiplyScalar(N),k.halfWidth.set(A.width*.5,0,0),k.halfHeight.set(0,A.height*.5,0),i.rectArea[m]=k,m++}else if(A.isPointLight){let k=t.get(A);if(k.color.copy(A.color).multiplyScalar(A.intensity),k.distance=A.distance,k.decay=A.decay,A.castShadow){let $=A.shadow,G=e.get(A);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,G.shadowCameraNear=$.camera.near,G.shadowCameraFar=$.camera.far,i.pointShadow[g]=G,i.pointShadowMap[g]=X,i.pointShadowMatrix[g]=A.shadow.matrix,S++}i.point[g]=k,g++}else if(A.isHemisphereLight){let k=t.get(A);k.skyColor.copy(A.color).multiplyScalar(N),k.groundColor.copy(A.groundColor).multiplyScalar(N),i.hemi[u]=k,u++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=at.LTC_FLOAT_1,i.rectAreaLTC2=at.LTC_FLOAT_2):(i.rectAreaLTC1=at.LTC_HALF_1,i.rectAreaLTC2=at.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=d,i.ambient[2]=p;let P=i.hash;(P.directionalLength!==f||P.pointLength!==g||P.spotLength!==x||P.rectAreaLength!==m||P.hemiLength!==u||P.numDirectionalShadows!==E||P.numPointShadows!==S||P.numSpotShadows!==y||P.numSpotMaps!==w||P.numLightProbes!==C)&&(i.directional.length=f,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=u,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=E,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=y+w-T,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=C,P.directionalLength=f,P.pointLength=g,P.spotLength=x,P.rectAreaLength=m,P.hemiLength=u,P.numDirectionalShadows=E,P.numPointShadows=S,P.numSpotShadows=y,P.numSpotMaps=w,P.numLightProbes=C,i.version=dx++)}function l(h,c){let d=0,p=0,f=0,g=0,x=0,m=c.matrixWorldInverse;for(let u=0,E=h.length;u<E;u++){let S=h[u];if(S.isDirectionalLight){let y=i.directional[d];y.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(S.isSpotLight){let y=i.spot[f];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),f++}else if(S.isRectAreaLight){let y=i.rectArea[g];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),y.halfWidth.set(S.width*.5,0,0),y.halfHeight.set(0,S.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(S.isPointLight){let y=i.point[p];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),p++}else if(S.isHemisphereLight){let y=i.hemi[x];y.direction.setFromMatrixPosition(S.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:i}}function wd(n){let t=new px(n),e=[],i=[];function s(c){h.camera=c,e.length=0,i.length=0}function r(c){e.push(c)}function a(c){i.push(c)}function o(){t.setup(e)}function l(c){t.setupView(e,c)}let h={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function mx(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new wd(n),t.set(s,[o])):r>=a.length?(o=new wd(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var gx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_x=`uniform sampler2D shadow_pass;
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
}`;function xx(n,t,e){let i=new kr,s=new ut,r=new ut,a=new de,o=new co({depthPacking:Vu}),l=new ho,h={},c=e.maxTextureSize,d={[_i]:rn,[rn]:_i,[wn]:wn},p=new Mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:gx,fragmentShader:_x}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let g=new je;g.setAttribute("position",new _e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new fe(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sc;let u=this.type;this.render=function(T,C,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let b=n.getRenderTarget(),M=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),L=n.state;L.setBlending(yi),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let N=u!==ti&&this.type===ti,z=u===ti&&this.type!==ti;for(let X=0,k=T.length;X<k;X++){let $=T[X],G=$.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let st=G.getFrameExtents();if(s.multiply(st),r.copy(G.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/st.x),s.x=r.x*st.x,G.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/st.y),s.y=r.y*st.y,G.mapSize.y=r.y)),G.map===null||N===!0||z===!0){let ft=this.type!==ti?{minFilter:un,magFilter:un}:{};G.map!==null&&G.map.dispose(),G.map=new In(s.x,s.y,ft),G.map.texture.name=$.name+".shadowMap",G.camera.updateProjectionMatrix()}n.setRenderTarget(G.map),n.clear();let ot=G.getViewportCount();for(let ft=0;ft<ot;ft++){let At=G.getViewport(ft);a.set(r.x*At.x,r.y*At.y,r.x*At.z,r.y*At.w),L.viewport(a),G.updateMatrices($,ft),i=G.getFrustum(),y(C,P,G.camera,$,this.type)}G.isPointLightShadow!==!0&&this.type===ti&&E(G,P),G.needsUpdate=!1}u=this.type,m.needsUpdate=!1,n.setRenderTarget(b,M,A)};function E(T,C){let P=t.update(x);p.defines.VSM_SAMPLES!==T.blurSamples&&(p.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new In(s.x,s.y)),p.uniforms.shadow_pass.value=T.map.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(C,null,P,p,x,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(C,null,P,f,x,null)}function S(T,C,P,b){let M=null,A=P.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(A!==void 0)M=A;else if(M=P.isPointLight===!0?l:o,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let L=M.uuid,N=C.uuid,z=h[L];z===void 0&&(z={},h[L]=z);let X=z[N];X===void 0&&(X=M.clone(),z[N]=X,C.addEventListener("dispose",w)),M=X}if(M.visible=C.visible,M.wireframe=C.wireframe,b===ti?M.side=C.shadowSide!==null?C.shadowSide:C.side:M.side=C.shadowSide!==null?C.shadowSide:d[C.side],M.alphaMap=C.alphaMap,M.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,M.map=C.map,M.clipShadows=C.clipShadows,M.clippingPlanes=C.clippingPlanes,M.clipIntersection=C.clipIntersection,M.displacementMap=C.displacementMap,M.displacementScale=C.displacementScale,M.displacementBias=C.displacementBias,M.wireframeLinewidth=C.wireframeLinewidth,M.linewidth=C.linewidth,P.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let L=n.properties.get(M);L.light=P}return M}function y(T,C,P,b,M){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===ti)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,T.matrixWorld);let N=t.update(T),z=T.material;if(Array.isArray(z)){let X=N.groups;for(let k=0,$=X.length;k<$;k++){let G=X[k],st=z[G.materialIndex];if(st&&st.visible){let ot=S(T,st,b,M);T.onBeforeShadow(n,T,C,P,N,ot,G),n.renderBufferDirect(P,null,N,ot,T,G),T.onAfterShadow(n,T,C,P,N,ot,G)}}}else if(z.visible){let X=S(T,z,b,M);T.onBeforeShadow(n,T,C,P,N,X,null),n.renderBufferDirect(P,null,N,X,T,null),T.onAfterShadow(n,T,C,P,N,X,null)}}let L=T.children;for(let N=0,z=L.length;N<z;N++)y(L[N],C,P,b,M)}function w(T){T.target.removeEventListener("dispose",w);for(let P in h){let b=h[P],M=T.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var yx={[bo]:So,[wo]:Ao,[Eo]:Ro,[Ki]:To,[So]:bo,[Ao]:wo,[Ro]:Eo,[To]:Ki};function vx(n,t){function e(){let U=!1,nt=new de,rt=null,pt=new de(0,0,0,0);return{setMask:function(j){rt!==j&&!U&&(n.colorMask(j,j,j,j),rt=j)},setLocked:function(j){U=j},setClear:function(j,Z,_t,Ft,le){le===!0&&(j*=Ft,Z*=Ft,_t*=Ft),nt.set(j,Z,_t,Ft),pt.equals(nt)===!1&&(n.clearColor(j,Z,_t,Ft),pt.copy(nt))},reset:function(){U=!1,rt=null,pt.set(-1,0,0,0)}}}function i(){let U=!1,nt=!1,rt=null,pt=null,j=null;return{setReversed:function(Z){if(nt!==Z){let _t=t.get("EXT_clip_control");Z?_t.clipControlEXT(_t.LOWER_LEFT_EXT,_t.ZERO_TO_ONE_EXT):_t.clipControlEXT(_t.LOWER_LEFT_EXT,_t.NEGATIVE_ONE_TO_ONE_EXT),nt=Z;let Ft=j;j=null,this.setClear(Ft)}},getReversed:function(){return nt},setTest:function(Z){Z?J(n.DEPTH_TEST):mt(n.DEPTH_TEST)},setMask:function(Z){rt!==Z&&!U&&(n.depthMask(Z),rt=Z)},setFunc:function(Z){if(nt&&(Z=yx[Z]),pt!==Z){switch(Z){case bo:n.depthFunc(n.NEVER);break;case So:n.depthFunc(n.ALWAYS);break;case wo:n.depthFunc(n.LESS);break;case Ki:n.depthFunc(n.LEQUAL);break;case Eo:n.depthFunc(n.EQUAL);break;case To:n.depthFunc(n.GEQUAL);break;case Ao:n.depthFunc(n.GREATER);break;case Ro:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}pt=Z}},setLocked:function(Z){U=Z},setClear:function(Z){j!==Z&&(nt&&(Z=1-Z),n.clearDepth(Z),j=Z)},reset:function(){U=!1,rt=null,pt=null,j=null,nt=!1}}}function s(){let U=!1,nt=null,rt=null,pt=null,j=null,Z=null,_t=null,Ft=null,le=null;return{setTest:function(Qt){U||(Qt?J(n.STENCIL_TEST):mt(n.STENCIL_TEST))},setMask:function(Qt){nt!==Qt&&!U&&(n.stencilMask(Qt),nt=Qt)},setFunc:function(Qt,hi,Zn){(rt!==Qt||pt!==hi||j!==Zn)&&(n.stencilFunc(Qt,hi,Zn),rt=Qt,pt=hi,j=Zn)},setOp:function(Qt,hi,Zn){(Z!==Qt||_t!==hi||Ft!==Zn)&&(n.stencilOp(Qt,hi,Zn),Z=Qt,_t=hi,Ft=Zn)},setLocked:function(Qt){U=Qt},setClear:function(Qt){le!==Qt&&(n.clearStencil(Qt),le=Qt)},reset:function(){U=!1,nt=null,rt=null,pt=null,j=null,Z=null,_t=null,Ft=null,le=null}}}let r=new e,a=new i,o=new s,l=new WeakMap,h=new WeakMap,c={},d={},p=new WeakMap,f=[],g=null,x=!1,m=null,u=null,E=null,S=null,y=null,w=null,T=null,C=new zt(0,0,0),P=0,b=!1,M=null,A=null,L=null,N=null,z=null,X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,$=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(G)[1]),k=$>=1):G.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),k=$>=2);let st=null,ot={},ft=n.getParameter(n.SCISSOR_BOX),At=n.getParameter(n.VIEWPORT),Xt=new de().fromArray(ft),oe=new de().fromArray(At);function Jt(U,nt,rt,pt){let j=new Uint8Array(4),Z=n.createTexture();n.bindTexture(U,Z),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let _t=0;_t<rt;_t++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(nt,0,n.RGBA,1,1,pt,0,n.RGBA,n.UNSIGNED_BYTE,j):n.texImage2D(nt+_t,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,j);return Z}let Y={};Y[n.TEXTURE_2D]=Jt(n.TEXTURE_2D,n.TEXTURE_2D,1),Y[n.TEXTURE_CUBE_MAP]=Jt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[n.TEXTURE_2D_ARRAY]=Jt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Y[n.TEXTURE_3D]=Jt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),J(n.DEPTH_TEST),a.setFunc(Ki),Dt(!1),yt(bc),J(n.CULL_FACE),me(yi);function J(U){c[U]!==!0&&(n.enable(U),c[U]=!0)}function mt(U){c[U]!==!1&&(n.disable(U),c[U]=!1)}function Nt(U,nt){return d[U]!==nt?(n.bindFramebuffer(U,nt),d[U]=nt,U===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=nt),U===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=nt),!0):!1}function Et(U,nt){let rt=f,pt=!1;if(U){rt=p.get(nt),rt===void 0&&(rt=[],p.set(nt,rt));let j=U.textures;if(rt.length!==j.length||rt[0]!==n.COLOR_ATTACHMENT0){for(let Z=0,_t=j.length;Z<_t;Z++)rt[Z]=n.COLOR_ATTACHMENT0+Z;rt.length=j.length,pt=!0}}else rt[0]!==n.BACK&&(rt[0]=n.BACK,pt=!0);pt&&n.drawBuffers(rt)}function qt(U){return g!==U?(n.useProgram(U),g=U,!0):!1}let Ye={[Li]:n.FUNC_ADD,[mu]:n.FUNC_SUBTRACT,[gu]:n.FUNC_REVERSE_SUBTRACT};Ye[_u]=n.MIN,Ye[xu]=n.MAX;let I={[yu]:n.ZERO,[vu]:n.ONE,[Mu]:n.SRC_COLOR,[Za]:n.SRC_ALPHA,[Au]:n.SRC_ALPHA_SATURATE,[Eu]:n.DST_COLOR,[Su]:n.DST_ALPHA,[bu]:n.ONE_MINUS_SRC_COLOR,[$a]:n.ONE_MINUS_SRC_ALPHA,[Tu]:n.ONE_MINUS_DST_COLOR,[wu]:n.ONE_MINUS_DST_ALPHA,[Ru]:n.CONSTANT_COLOR,[Cu]:n.ONE_MINUS_CONSTANT_COLOR,[Pu]:n.CONSTANT_ALPHA,[Iu]:n.ONE_MINUS_CONSTANT_ALPHA};function me(U,nt,rt,pt,j,Z,_t,Ft,le,Qt){if(U===yi){x===!0&&(mt(n.BLEND),x=!1);return}if(x===!1&&(J(n.BLEND),x=!0),U!==pu){if(U!==m||Qt!==b){if((u!==Li||y!==Li)&&(n.blendEquation(n.FUNC_ADD),u=Li,y=Li),Qt)switch(U){case Ji:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ea:n.blendFunc(n.ONE,n.ONE);break;case wc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ec:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Ji:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ea:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case wc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ec:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}E=null,S=null,w=null,T=null,C.set(0,0,0),P=0,m=U,b=Qt}return}j=j||nt,Z=Z||rt,_t=_t||pt,(nt!==u||j!==y)&&(n.blendEquationSeparate(Ye[nt],Ye[j]),u=nt,y=j),(rt!==E||pt!==S||Z!==w||_t!==T)&&(n.blendFuncSeparate(I[rt],I[pt],I[Z],I[_t]),E=rt,S=pt,w=Z,T=_t),(Ft.equals(C)===!1||le!==P)&&(n.blendColor(Ft.r,Ft.g,Ft.b,le),C.copy(Ft),P=le),m=U,b=!1}function Bt(U,nt){U.side===wn?mt(n.CULL_FACE):J(n.CULL_FACE);let rt=U.side===rn;nt&&(rt=!rt),Dt(rt),U.blending===Ji&&U.transparent===!1?me(yi):me(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let pt=U.stencilWrite;o.setTest(pt),pt&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),vt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?J(n.SAMPLE_ALPHA_TO_COVERAGE):mt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Dt(U){M!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),M=U)}function yt(U){U!==uu?(J(n.CULL_FACE),U!==A&&(U===bc?n.cullFace(n.BACK):U===du?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):mt(n.CULL_FACE),A=U}function ge(U){U!==L&&(k&&n.lineWidth(U),L=U)}function vt(U,nt,rt){U?(J(n.POLYGON_OFFSET_FILL),(N!==nt||z!==rt)&&(n.polygonOffset(nt,rt),N=nt,z=rt)):mt(n.POLYGON_OFFSET_FILL)}function Vt(U){U?J(n.SCISSOR_TEST):mt(n.SCISSOR_TEST)}function ke(U){U===void 0&&(U=n.TEXTURE0+X-1),st!==U&&(n.activeTexture(U),st=U)}function Re(U,nt,rt){rt===void 0&&(st===null?rt=n.TEXTURE0+X-1:rt=st);let pt=ot[rt];pt===void 0&&(pt={type:void 0,texture:void 0},ot[rt]=pt),(pt.type!==U||pt.texture!==nt)&&(st!==rt&&(n.activeTexture(rt),st=rt),n.bindTexture(U,nt||Y[U]),pt.type=U,pt.texture=nt)}function R(){let U=ot[st];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function _(){try{n.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function B(){try{n.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function q(){try{n.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function K(){try{n.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function W(){try{n.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function wt(){try{n.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function it(){try{n.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Mt(){try{n.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function bt(){try{n.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function et(){try{n.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ht(U){Xt.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),Xt.copy(U))}function Lt(U){oe.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),oe.copy(U))}function St(U,nt){let rt=h.get(nt);rt===void 0&&(rt=new WeakMap,h.set(nt,rt));let pt=rt.get(U);pt===void 0&&(pt=n.getUniformBlockIndex(nt,U.name),rt.set(U,pt))}function lt(U,nt){let pt=h.get(nt).get(U);l.get(nt)!==pt&&(n.uniformBlockBinding(nt,pt,U.__bindingPointIndex),l.set(nt,pt))}function Ht(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),c={},st=null,ot={},d={},p=new WeakMap,f=[],g=null,x=!1,m=null,u=null,E=null,S=null,y=null,w=null,T=null,C=new zt(0,0,0),P=0,b=!1,M=null,A=null,L=null,N=null,z=null,Xt.set(0,0,n.canvas.width,n.canvas.height),oe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:J,disable:mt,bindFramebuffer:Nt,drawBuffers:Et,useProgram:qt,setBlending:me,setMaterial:Bt,setFlipSided:Dt,setCullFace:yt,setLineWidth:ge,setPolygonOffset:vt,setScissorTest:Vt,activeTexture:ke,bindTexture:Re,unbindTexture:R,compressedTexImage2D:_,compressedTexImage3D:B,texImage2D:bt,texImage3D:et,updateUBOMapping:St,uniformBlockBinding:lt,texStorage2D:it,texStorage3D:Mt,texSubImage2D:q,texSubImage3D:K,compressedTexSubImage2D:W,compressedTexSubImage3D:wt,scissor:ht,viewport:Lt,reset:Ht}}function Mx(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new ut,c=new WeakMap,d,p=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,_){return f?new OffscreenCanvas(R,_):ks("canvas")}function x(R,_,B){let q=1,K=Re(R);if((K.width>B||K.height>B)&&(q=B/Math.max(K.width,K.height)),q<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let W=Math.floor(q*K.width),wt=Math.floor(q*K.height);d===void 0&&(d=g(W,wt));let it=_?g(W,wt):d;return it.width=W,it.height=wt,it.getContext("2d").drawImage(R,0,0,W,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+W+"x"+wt+")."),it}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),R;return R}function m(R){return R.generateMipmaps}function u(R){n.generateMipmap(R)}function E(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(R,_,B,q,K=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let W=_;if(_===n.RED&&(B===n.FLOAT&&(W=n.R32F),B===n.HALF_FLOAT&&(W=n.R16F),B===n.UNSIGNED_BYTE&&(W=n.R8)),_===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&(W=n.R8UI),B===n.UNSIGNED_SHORT&&(W=n.R16UI),B===n.UNSIGNED_INT&&(W=n.R32UI),B===n.BYTE&&(W=n.R8I),B===n.SHORT&&(W=n.R16I),B===n.INT&&(W=n.R32I)),_===n.RG&&(B===n.FLOAT&&(W=n.RG32F),B===n.HALF_FLOAT&&(W=n.RG16F),B===n.UNSIGNED_BYTE&&(W=n.RG8)),_===n.RG_INTEGER&&(B===n.UNSIGNED_BYTE&&(W=n.RG8UI),B===n.UNSIGNED_SHORT&&(W=n.RG16UI),B===n.UNSIGNED_INT&&(W=n.RG32UI),B===n.BYTE&&(W=n.RG8I),B===n.SHORT&&(W=n.RG16I),B===n.INT&&(W=n.RG32I)),_===n.RGB_INTEGER&&(B===n.UNSIGNED_BYTE&&(W=n.RGB8UI),B===n.UNSIGNED_SHORT&&(W=n.RGB16UI),B===n.UNSIGNED_INT&&(W=n.RGB32UI),B===n.BYTE&&(W=n.RGB8I),B===n.SHORT&&(W=n.RGB16I),B===n.INT&&(W=n.RGB32I)),_===n.RGBA_INTEGER&&(B===n.UNSIGNED_BYTE&&(W=n.RGBA8UI),B===n.UNSIGNED_SHORT&&(W=n.RGBA16UI),B===n.UNSIGNED_INT&&(W=n.RGBA32UI),B===n.BYTE&&(W=n.RGBA8I),B===n.SHORT&&(W=n.RGBA16I),B===n.INT&&(W=n.RGBA32I)),_===n.RGB&&(B===n.UNSIGNED_INT_5_9_9_9_REV&&(W=n.RGB9_E5),B===n.UNSIGNED_INT_10F_11F_11F_REV&&(W=n.R11F_G11F_B10F)),_===n.RGBA){let wt=K?Pr:Yt.getTransfer(q);B===n.FLOAT&&(W=n.RGBA32F),B===n.HALF_FLOAT&&(W=n.RGBA16F),B===n.UNSIGNED_BYTE&&(W=wt===te?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT_4_4_4_4&&(W=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&(W=n.RGB5_A1)}return(W===n.R16F||W===n.R32F||W===n.RG16F||W===n.RG32F||W===n.RGBA16F||W===n.RGBA32F)&&t.get("EXT_color_buffer_float"),W}function y(R,_){let B;return R?_===null||_===Fi||_===Js?B=n.DEPTH24_STENCIL8:_===Wn?B=n.DEPTH32F_STENCIL8:_===$s&&(B=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Fi||_===Js?B=n.DEPTH_COMPONENT24:_===Wn?B=n.DEPTH_COMPONENT32F:_===$s&&(B=n.DEPTH_COMPONENT16),B}function w(R,_){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==un&&R.minFilter!==dn?Math.log2(Math.max(_.width,_.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?_.mipmaps.length:1}function T(R){let _=R.target;_.removeEventListener("dispose",T),P(_),_.isVideoTexture&&c.delete(_)}function C(R){let _=R.target;_.removeEventListener("dispose",C),M(_)}function P(R){let _=i.get(R);if(_.__webglInit===void 0)return;let B=R.source,q=p.get(B);if(q){let K=q[_.__cacheKey];K.usedTimes--,K.usedTimes===0&&b(R),Object.keys(q).length===0&&p.delete(B)}i.remove(R)}function b(R){let _=i.get(R);n.deleteTexture(_.__webglTexture);let B=R.source,q=p.get(B);delete q[_.__cacheKey],a.memory.textures--}function M(R){let _=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(_.__webglFramebuffer[q]))for(let K=0;K<_.__webglFramebuffer[q].length;K++)n.deleteFramebuffer(_.__webglFramebuffer[q][K]);else n.deleteFramebuffer(_.__webglFramebuffer[q]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[q])}else{if(Array.isArray(_.__webglFramebuffer))for(let q=0;q<_.__webglFramebuffer.length;q++)n.deleteFramebuffer(_.__webglFramebuffer[q]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let q=0;q<_.__webglColorRenderbuffer.length;q++)_.__webglColorRenderbuffer[q]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[q]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let B=R.textures;for(let q=0,K=B.length;q<K;q++){let W=i.get(B[q]);W.__webglTexture&&(n.deleteTexture(W.__webglTexture),a.memory.textures--),i.remove(B[q])}i.remove(R)}let A=0;function L(){A=0}function N(){let R=A;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),A+=1,R}function z(R){let _=[];return _.push(R.wrapS),_.push(R.wrapT),_.push(R.wrapR||0),_.push(R.magFilter),_.push(R.minFilter),_.push(R.anisotropy),_.push(R.internalFormat),_.push(R.format),_.push(R.type),_.push(R.generateMipmaps),_.push(R.premultiplyAlpha),_.push(R.flipY),_.push(R.unpackAlignment),_.push(R.colorSpace),_.join()}function X(R,_){let B=i.get(R);if(R.isVideoTexture&&Vt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&B.__version!==R.version){let q=R.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(B,R,_);return}}else R.isExternalTexture&&(B.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+_)}function k(R,_){let B=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&B.__version!==R.version){Y(B,R,_);return}e.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+_)}function $(R,_){let B=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&B.__version!==R.version){Y(B,R,_);return}e.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+_)}function G(R,_){let B=i.get(R);if(R.version>0&&B.__version!==R.version){J(B,R,_);return}e.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+_)}let st={[ji]:n.REPEAT,[Ii]:n.CLAMP_TO_EDGE,[Ja]:n.MIRRORED_REPEAT},ot={[un]:n.NEAREST,[zu]:n.NEAREST_MIPMAP_NEAREST,[ia]:n.NEAREST_MIPMAP_LINEAR,[dn]:n.LINEAR,[Lo]:n.LINEAR_MIPMAP_NEAREST,[ei]:n.LINEAR_MIPMAP_LINEAR},ft={[Xu]:n.NEVER,[Ku]:n.ALWAYS,[qu]:n.LESS,[Nc]:n.LEQUAL,[Yu]:n.EQUAL,[Ju]:n.GEQUAL,[Zu]:n.GREATER,[$u]:n.NOTEQUAL};function At(R,_){if(_.type===Wn&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===dn||_.magFilter===Lo||_.magFilter===ia||_.magFilter===ei||_.minFilter===dn||_.minFilter===Lo||_.minFilter===ia||_.minFilter===ei)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,st[_.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,st[_.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,st[_.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,ot[_.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,ot[_.minFilter]),_.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,ft[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===un||_.minFilter!==ia&&_.minFilter!==ei||_.type===Wn&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){let B=t.get("EXT_texture_filter_anisotropic");n.texParameterf(R,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function Xt(R,_){let B=!1;R.__webglInit===void 0&&(R.__webglInit=!0,_.addEventListener("dispose",T));let q=_.source,K=p.get(q);K===void 0&&(K={},p.set(q,K));let W=z(_);if(W!==R.__cacheKey){K[W]===void 0&&(K[W]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,B=!0),K[W].usedTimes++;let wt=K[R.__cacheKey];wt!==void 0&&(K[R.__cacheKey].usedTimes--,wt.usedTimes===0&&b(_)),R.__cacheKey=W,R.__webglTexture=K[W].texture}return B}function oe(R,_,B){return Math.floor(Math.floor(R/B)/_)}function Jt(R,_,B,q){let W=R.updateRanges;if(W.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,_.width,_.height,B,q,_.data);else{W.sort((et,ht)=>et.start-ht.start);let wt=0;for(let et=1;et<W.length;et++){let ht=W[wt],Lt=W[et],St=ht.start+ht.count,lt=oe(Lt.start,_.width,4),Ht=oe(ht.start,_.width,4);Lt.start<=St+1&&lt===Ht&&oe(Lt.start+Lt.count-1,_.width,4)===lt?ht.count=Math.max(ht.count,Lt.start+Lt.count-ht.start):(++wt,W[wt]=Lt)}W.length=wt+1;let it=n.getParameter(n.UNPACK_ROW_LENGTH),Mt=n.getParameter(n.UNPACK_SKIP_PIXELS),bt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,_.width);for(let et=0,ht=W.length;et<ht;et++){let Lt=W[et],St=Math.floor(Lt.start/4),lt=Math.ceil(Lt.count/4),Ht=St%_.width,U=Math.floor(St/_.width),nt=lt,rt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ht),n.pixelStorei(n.UNPACK_SKIP_ROWS,U),e.texSubImage2D(n.TEXTURE_2D,0,Ht,U,nt,rt,B,q,_.data)}R.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,it),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Mt),n.pixelStorei(n.UNPACK_SKIP_ROWS,bt)}}function Y(R,_,B){let q=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(q=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(q=n.TEXTURE_3D);let K=Xt(R,_),W=_.source;e.bindTexture(q,R.__webglTexture,n.TEXTURE0+B);let wt=i.get(W);if(W.version!==wt.__version||K===!0){e.activeTexture(n.TEXTURE0+B);let it=Yt.getPrimaries(Yt.workingColorSpace),Mt=_.colorSpace===Xn?null:Yt.getPrimaries(_.colorSpace),bt=_.colorSpace===Xn||it===Mt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let et=x(_.image,!1,s.maxTextureSize);et=ke(_,et);let ht=r.convert(_.format,_.colorSpace),Lt=r.convert(_.type),St=S(_.internalFormat,ht,Lt,_.colorSpace,_.isVideoTexture);At(q,_);let lt,Ht=_.mipmaps,U=_.isVideoTexture!==!0,nt=wt.__version===void 0||K===!0,rt=W.dataReady,pt=w(_,et);if(_.isDepthTexture)St=y(_.format===Ks,_.type),nt&&(U?e.texStorage2D(n.TEXTURE_2D,1,St,et.width,et.height):e.texImage2D(n.TEXTURE_2D,0,St,et.width,et.height,0,ht,Lt,null));else if(_.isDataTexture)if(Ht.length>0){U&&nt&&e.texStorage2D(n.TEXTURE_2D,pt,St,Ht[0].width,Ht[0].height);for(let j=0,Z=Ht.length;j<Z;j++)lt=Ht[j],U?rt&&e.texSubImage2D(n.TEXTURE_2D,j,0,0,lt.width,lt.height,ht,Lt,lt.data):e.texImage2D(n.TEXTURE_2D,j,St,lt.width,lt.height,0,ht,Lt,lt.data);_.generateMipmaps=!1}else U?(nt&&e.texStorage2D(n.TEXTURE_2D,pt,St,et.width,et.height),rt&&Jt(_,et,ht,Lt)):e.texImage2D(n.TEXTURE_2D,0,St,et.width,et.height,0,ht,Lt,et.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){U&&nt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,pt,St,Ht[0].width,Ht[0].height,et.depth);for(let j=0,Z=Ht.length;j<Z;j++)if(lt=Ht[j],_.format!==Ln)if(ht!==null)if(U){if(rt)if(_.layerUpdates.size>0){let _t=Wc(lt.width,lt.height,_.format,_.type);for(let Ft of _.layerUpdates){let le=lt.data.subarray(Ft*_t/lt.data.BYTES_PER_ELEMENT,(Ft+1)*_t/lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,Ft,lt.width,lt.height,1,ht,le)}_.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,0,lt.width,lt.height,et.depth,ht,lt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,j,St,lt.width,lt.height,et.depth,0,lt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?rt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,0,lt.width,lt.height,et.depth,ht,Lt,lt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,j,St,lt.width,lt.height,et.depth,0,ht,Lt,lt.data)}else{U&&nt&&e.texStorage2D(n.TEXTURE_2D,pt,St,Ht[0].width,Ht[0].height);for(let j=0,Z=Ht.length;j<Z;j++)lt=Ht[j],_.format!==Ln?ht!==null?U?rt&&e.compressedTexSubImage2D(n.TEXTURE_2D,j,0,0,lt.width,lt.height,ht,lt.data):e.compressedTexImage2D(n.TEXTURE_2D,j,St,lt.width,lt.height,0,lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?rt&&e.texSubImage2D(n.TEXTURE_2D,j,0,0,lt.width,lt.height,ht,Lt,lt.data):e.texImage2D(n.TEXTURE_2D,j,St,lt.width,lt.height,0,ht,Lt,lt.data)}else if(_.isDataArrayTexture)if(U){if(nt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,pt,St,et.width,et.height,et.depth),rt)if(_.layerUpdates.size>0){let j=Wc(et.width,et.height,_.format,_.type);for(let Z of _.layerUpdates){let _t=et.data.subarray(Z*j/et.data.BYTES_PER_ELEMENT,(Z+1)*j/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Z,et.width,et.height,1,ht,Lt,_t)}_.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,ht,Lt,et.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,St,et.width,et.height,et.depth,0,ht,Lt,et.data);else if(_.isData3DTexture)U?(nt&&e.texStorage3D(n.TEXTURE_3D,pt,St,et.width,et.height,et.depth),rt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,ht,Lt,et.data)):e.texImage3D(n.TEXTURE_3D,0,St,et.width,et.height,et.depth,0,ht,Lt,et.data);else if(_.isFramebufferTexture){if(nt)if(U)e.texStorage2D(n.TEXTURE_2D,pt,St,et.width,et.height);else{let j=et.width,Z=et.height;for(let _t=0;_t<pt;_t++)e.texImage2D(n.TEXTURE_2D,_t,St,j,Z,0,ht,Lt,null),j>>=1,Z>>=1}}else if(Ht.length>0){if(U&&nt){let j=Re(Ht[0]);e.texStorage2D(n.TEXTURE_2D,pt,St,j.width,j.height)}for(let j=0,Z=Ht.length;j<Z;j++)lt=Ht[j],U?rt&&e.texSubImage2D(n.TEXTURE_2D,j,0,0,ht,Lt,lt):e.texImage2D(n.TEXTURE_2D,j,St,ht,Lt,lt);_.generateMipmaps=!1}else if(U){if(nt){let j=Re(et);e.texStorage2D(n.TEXTURE_2D,pt,St,j.width,j.height)}rt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ht,Lt,et)}else e.texImage2D(n.TEXTURE_2D,0,St,ht,Lt,et);m(_)&&u(q),wt.__version=W.version,_.onUpdate&&_.onUpdate(_)}R.__version=_.version}function J(R,_,B){if(_.image.length!==6)return;let q=Xt(R,_),K=_.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+B);let W=i.get(K);if(K.version!==W.__version||q===!0){e.activeTexture(n.TEXTURE0+B);let wt=Yt.getPrimaries(Yt.workingColorSpace),it=_.colorSpace===Xn?null:Yt.getPrimaries(_.colorSpace),Mt=_.colorSpace===Xn||wt===it?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);let bt=_.isCompressedTexture||_.image[0].isCompressedTexture,et=_.image[0]&&_.image[0].isDataTexture,ht=[];for(let Z=0;Z<6;Z++)!bt&&!et?ht[Z]=x(_.image[Z],!0,s.maxCubemapSize):ht[Z]=et?_.image[Z].image:_.image[Z],ht[Z]=ke(_,ht[Z]);let Lt=ht[0],St=r.convert(_.format,_.colorSpace),lt=r.convert(_.type),Ht=S(_.internalFormat,St,lt,_.colorSpace),U=_.isVideoTexture!==!0,nt=W.__version===void 0||q===!0,rt=K.dataReady,pt=w(_,Lt);At(n.TEXTURE_CUBE_MAP,_);let j;if(bt){U&&nt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,pt,Ht,Lt.width,Lt.height);for(let Z=0;Z<6;Z++){j=ht[Z].mipmaps;for(let _t=0;_t<j.length;_t++){let Ft=j[_t];_.format!==Ln?St!==null?U?rt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_t,0,0,Ft.width,Ft.height,St,Ft.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_t,Ht,Ft.width,Ft.height,0,Ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_t,0,0,Ft.width,Ft.height,St,lt,Ft.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_t,Ht,Ft.width,Ft.height,0,St,lt,Ft.data)}}}else{if(j=_.mipmaps,U&&nt){j.length>0&&pt++;let Z=Re(ht[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,pt,Ht,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(et){U?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,ht[Z].width,ht[Z].height,St,lt,ht[Z].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Ht,ht[Z].width,ht[Z].height,0,St,lt,ht[Z].data);for(let _t=0;_t<j.length;_t++){let le=j[_t].image[Z].image;U?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_t+1,0,0,le.width,le.height,St,lt,le.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_t+1,Ht,le.width,le.height,0,St,lt,le.data)}}else{U?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,St,lt,ht[Z]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Ht,St,lt,ht[Z]);for(let _t=0;_t<j.length;_t++){let Ft=j[_t];U?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_t+1,0,0,St,lt,Ft.image[Z]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_t+1,Ht,St,lt,Ft.image[Z])}}}m(_)&&u(n.TEXTURE_CUBE_MAP),W.__version=K.version,_.onUpdate&&_.onUpdate(_)}R.__version=_.version}function mt(R,_,B,q,K,W){let wt=r.convert(B.format,B.colorSpace),it=r.convert(B.type),Mt=S(B.internalFormat,wt,it,B.colorSpace),bt=i.get(_),et=i.get(B);if(et.__renderTarget=_,!bt.__hasExternalTextures){let ht=Math.max(1,_.width>>W),Lt=Math.max(1,_.height>>W);K===n.TEXTURE_3D||K===n.TEXTURE_2D_ARRAY?e.texImage3D(K,W,Mt,ht,Lt,_.depth,0,wt,it,null):e.texImage2D(K,W,Mt,ht,Lt,0,wt,it,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),vt(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,q,K,et.__webglTexture,0,ge(_)):(K===n.TEXTURE_2D||K>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,q,K,et.__webglTexture,W),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Nt(R,_,B){if(n.bindRenderbuffer(n.RENDERBUFFER,R),_.depthBuffer){let q=_.depthTexture,K=q&&q.isDepthTexture?q.type:null,W=y(_.stencilBuffer,K),wt=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,it=ge(_);vt(_)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,it,W,_.width,_.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,it,W,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,W,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,wt,n.RENDERBUFFER,R)}else{let q=_.textures;for(let K=0;K<q.length;K++){let W=q[K],wt=r.convert(W.format,W.colorSpace),it=r.convert(W.type),Mt=S(W.internalFormat,wt,it,W.colorSpace),bt=ge(_);B&&vt(_)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,bt,Mt,_.width,_.height):vt(_)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,bt,Mt,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,Mt,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Et(R,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let q=i.get(_.depthTexture);q.__renderTarget=_,(!q.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),X(_.depthTexture,0);let K=q.__webglTexture,W=ge(_);if(_.depthTexture.format===Os)vt(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,K,0,W):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,K,0);else if(_.depthTexture.format===Ks)vt(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,K,0,W):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function qt(R){let _=i.get(R),B=R.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==R.depthTexture){let q=R.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),q){let K=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,q.removeEventListener("dispose",K)};q.addEventListener("dispose",K),_.__depthDisposeCallback=K}_.__boundDepthTexture=q}if(R.depthTexture&&!_.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");let q=R.texture.mipmaps;q&&q.length>0?Et(_.__webglFramebuffer[0],R):Et(_.__webglFramebuffer,R)}else if(B){_.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[q]),_.__webglDepthbuffer[q]===void 0)_.__webglDepthbuffer[q]=n.createRenderbuffer(),Nt(_.__webglDepthbuffer[q],R,!1);else{let K=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,W=_.__webglDepthbuffer[q];n.bindRenderbuffer(n.RENDERBUFFER,W),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,W)}}else{let q=R.texture.mipmaps;if(q&&q.length>0?e.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),Nt(_.__webglDepthbuffer,R,!1);else{let K=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,W=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,W),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,W)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ye(R,_,B){let q=i.get(R);_!==void 0&&mt(q.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&qt(R)}function I(R){let _=R.texture,B=i.get(R),q=i.get(_);R.addEventListener("dispose",C);let K=R.textures,W=R.isWebGLCubeRenderTarget===!0,wt=K.length>1;if(wt||(q.__webglTexture===void 0&&(q.__webglTexture=n.createTexture()),q.__version=_.version,a.memory.textures++),W){B.__webglFramebuffer=[];for(let it=0;it<6;it++)if(_.mipmaps&&_.mipmaps.length>0){B.__webglFramebuffer[it]=[];for(let Mt=0;Mt<_.mipmaps.length;Mt++)B.__webglFramebuffer[it][Mt]=n.createFramebuffer()}else B.__webglFramebuffer[it]=n.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){B.__webglFramebuffer=[];for(let it=0;it<_.mipmaps.length;it++)B.__webglFramebuffer[it]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(wt)for(let it=0,Mt=K.length;it<Mt;it++){let bt=i.get(K[it]);bt.__webglTexture===void 0&&(bt.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&vt(R)===!1){B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let it=0;it<K.length;it++){let Mt=K[it];B.__webglColorRenderbuffer[it]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[it]);let bt=r.convert(Mt.format,Mt.colorSpace),et=r.convert(Mt.type),ht=S(Mt.internalFormat,bt,et,Mt.colorSpace,R.isXRRenderTarget===!0),Lt=ge(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Lt,ht,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+it,n.RENDERBUFFER,B.__webglColorRenderbuffer[it])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),Nt(B.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(W){e.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture),At(n.TEXTURE_CUBE_MAP,_);for(let it=0;it<6;it++)if(_.mipmaps&&_.mipmaps.length>0)for(let Mt=0;Mt<_.mipmaps.length;Mt++)mt(B.__webglFramebuffer[it][Mt],R,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+it,Mt);else mt(B.__webglFramebuffer[it],R,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);m(_)&&u(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let it=0,Mt=K.length;it<Mt;it++){let bt=K[it],et=i.get(bt),ht=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ht=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ht,et.__webglTexture),At(ht,bt),mt(B.__webglFramebuffer,R,bt,n.COLOR_ATTACHMENT0+it,ht,0),m(bt)&&u(ht)}e.unbindTexture()}else{let it=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(it=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(it,q.__webglTexture),At(it,_),_.mipmaps&&_.mipmaps.length>0)for(let Mt=0;Mt<_.mipmaps.length;Mt++)mt(B.__webglFramebuffer[Mt],R,_,n.COLOR_ATTACHMENT0,it,Mt);else mt(B.__webglFramebuffer,R,_,n.COLOR_ATTACHMENT0,it,0);m(_)&&u(it),e.unbindTexture()}R.depthBuffer&&qt(R)}function me(R){let _=R.textures;for(let B=0,q=_.length;B<q;B++){let K=_[B];if(m(K)){let W=E(R),wt=i.get(K).__webglTexture;e.bindTexture(W,wt),u(W),e.unbindTexture()}}}let Bt=[],Dt=[];function yt(R){if(R.samples>0){if(vt(R)===!1){let _=R.textures,B=R.width,q=R.height,K=n.COLOR_BUFFER_BIT,W=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,wt=i.get(R),it=_.length>1;if(it)for(let bt=0;bt<_.length;bt++)e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer);let Mt=R.texture.mipmaps;Mt&&Mt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,wt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let bt=0;bt<_.length;bt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(K|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(K|=n.STENCIL_BUFFER_BIT)),it){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,wt.__webglColorRenderbuffer[bt]);let et=i.get(_[bt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,et,0)}n.blitFramebuffer(0,0,B,q,0,0,B,q,K,n.NEAREST),l===!0&&(Bt.length=0,Dt.length=0,Bt.push(n.COLOR_ATTACHMENT0+bt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Bt.push(W),Dt.push(W),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Dt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Bt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),it)for(let bt=0;bt<_.length;bt++){e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.RENDERBUFFER,wt.__webglColorRenderbuffer[bt]);let et=i.get(_[bt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.TEXTURE_2D,et,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let _=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function ge(R){return Math.min(s.maxSamples,R.samples)}function vt(R){let _=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Vt(R){let _=a.render.frame;c.get(R)!==_&&(c.set(R,_),R.update())}function ke(R,_){let B=R.colorSpace,q=R.format,K=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||B!==xi&&B!==Xn&&(Yt.getTransfer(B)===te?(q!==Ln||K!==ni)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),_}function Re(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(h.width=R.naturalWidth||R.width,h.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(h.width=R.displayWidth,h.height=R.displayHeight):(h.width=R.width,h.height=R.height),h}this.allocateTextureUnit=N,this.resetTextureUnits=L,this.setTexture2D=X,this.setTexture2DArray=k,this.setTexture3D=$,this.setTextureCube=G,this.rebindTextures=Ye,this.setupRenderTarget=I,this.updateRenderTargetMipmap=me,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=qt,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=vt}function bx(n,t){function e(i,s=Xn){let r,a=Yt.getTransfer(s);if(i===ni)return n.UNSIGNED_BYTE;if(i===Uo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===No)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Pc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ic)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Rc)return n.BYTE;if(i===Cc)return n.SHORT;if(i===$s)return n.UNSIGNED_SHORT;if(i===Do)return n.INT;if(i===Fi)return n.UNSIGNED_INT;if(i===Wn)return n.FLOAT;if(i===Oi)return n.HALF_FLOAT;if(i===Lc)return n.ALPHA;if(i===Dc)return n.RGB;if(i===Ln)return n.RGBA;if(i===Os)return n.DEPTH_COMPONENT;if(i===Ks)return n.DEPTH_STENCIL;if(i===Fo)return n.RED;if(i===Oo)return n.RED_INTEGER;if(i===Uc)return n.RG;if(i===Bo)return n.RG_INTEGER;if(i===ko)return n.RGBA_INTEGER;if(i===sa||i===ra||i===aa||i===oa)if(a===te)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===sa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===sa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ra)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===aa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===oa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===zo||i===Ho||i===Vo||i===Go)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===zo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ho)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Vo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Go)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Wo||i===Xo||i===qo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Wo||i===Xo)return a===te?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===qo)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===js||i===Yo||i===Qs||i===Zo||i===tr||i===$o||i===Jo||i===Ko||i===jo||i===Qo||i===tl||i===el||i===nl||i===il)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===js)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Yo)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Qs)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Zo)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===tr)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===$o)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Jo)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ko)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===jo)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Qo)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===tl)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===el)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===nl)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===il)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===sl||i===rl||i===al)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===sl)return a===te?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===rl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===al)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ol||i===ll||i===cl||i===hl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===ol)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ll)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===cl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===hl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Js?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Sx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wx=`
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

}`,ih=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Vr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Mn({vertexShader:Sx,fragmentShader:wx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new fe(new jn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},sh=class extends $n{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,h=null,c=null,d=null,p=null,f=null,g=null,x=typeof XRWebGLBinding<"u",m=new ih,u={},E=e.getContextAttributes(),S=null,y=null,w=[],T=[],C=new ut,P=null,b=new He;b.viewport=new de;let M=new He;M.viewport=new de;let A=[b,M],L=new Mo,N=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let J=w[Y];return J===void 0&&(J=new Xs,w[Y]=J),J.getTargetRaySpace()},this.getControllerGrip=function(Y){let J=w[Y];return J===void 0&&(J=new Xs,w[Y]=J),J.getGripSpace()},this.getHand=function(Y){let J=w[Y];return J===void 0&&(J=new Xs,w[Y]=J),J.getHandSpace()};function X(Y){let J=T.indexOf(Y.inputSource);if(J===-1)return;let mt=w[J];mt!==void 0&&(mt.update(Y.inputSource,Y.frame,h||a),mt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function k(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",$);for(let Y=0;Y<w.length;Y++){let J=T[Y];J!==null&&(T[Y]=null,w[Y].disconnect(J))}N=null,z=null,m.reset();for(let Y in u)delete u[Y];t.setRenderTarget(S),f=null,p=null,d=null,s=null,y=null,Jt.stop(),i.isPresenting=!1,t.setPixelRatio(P),t.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(Y){h=Y},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",k),s.addEventListener("inputsourceschange",$),E.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(C),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let mt=null,Nt=null,Et=null;E.depth&&(Et=E.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,mt=E.stencil?Ks:Os,Nt=E.stencil?Js:Fi);let qt={colorFormat:e.RGBA8,depthFormat:Et,scaleFactor:r};d=this.getBinding(),p=d.createProjectionLayer(qt),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),y=new In(p.textureWidth,p.textureHeight,{format:Ln,type:ni,depthTexture:new Hr(p.textureWidth,p.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:E.stencil,colorSpace:t.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let mt={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,mt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new In(f.framebufferWidth,f.framebufferHeight,{format:Ln,type:ni,colorSpace:t.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await s.requestReferenceSpace(o),Jt.setContext(s),Jt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function $(Y){for(let J=0;J<Y.removed.length;J++){let mt=Y.removed[J],Nt=T.indexOf(mt);Nt>=0&&(T[Nt]=null,w[Nt].disconnect(mt))}for(let J=0;J<Y.added.length;J++){let mt=Y.added[J],Nt=T.indexOf(mt);if(Nt===-1){for(let qt=0;qt<w.length;qt++)if(qt>=T.length){T.push(mt),Nt=qt;break}else if(T[qt]===null){T[qt]=mt,Nt=qt;break}if(Nt===-1)break}let Et=w[Nt];Et&&Et.connect(mt)}}let G=new D,st=new D;function ot(Y,J,mt){G.setFromMatrixPosition(J.matrixWorld),st.setFromMatrixPosition(mt.matrixWorld);let Nt=G.distanceTo(st),Et=J.projectionMatrix.elements,qt=mt.projectionMatrix.elements,Ye=Et[14]/(Et[10]-1),I=Et[14]/(Et[10]+1),me=(Et[9]+1)/Et[5],Bt=(Et[9]-1)/Et[5],Dt=(Et[8]-1)/Et[0],yt=(qt[8]+1)/qt[0],ge=Ye*Dt,vt=Ye*yt,Vt=Nt/(-Dt+yt),ke=Vt*-Dt;if(J.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(ke),Y.translateZ(Vt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Et[10]===-1)Y.projectionMatrix.copy(J.projectionMatrix),Y.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{let Re=Ye+Vt,R=I+Vt,_=ge-ke,B=vt+(Nt-ke),q=me*I/R*Re,K=Bt*I/R*Re;Y.projectionMatrix.makePerspective(_,B,q,K,Re,R),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function ft(Y,J){J===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(J.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let J=Y.near,mt=Y.far;m.texture!==null&&(m.depthNear>0&&(J=m.depthNear),m.depthFar>0&&(mt=m.depthFar)),L.near=M.near=b.near=J,L.far=M.far=b.far=mt,(N!==L.near||z!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),N=L.near,z=L.far),L.layers.mask=Y.layers.mask|6,b.layers.mask=L.layers.mask&3,M.layers.mask=L.layers.mask&5;let Nt=Y.parent,Et=L.cameras;ft(L,Nt);for(let qt=0;qt<Et.length;qt++)ft(Et[qt],Nt);Et.length===2?ot(L,b,M):L.projectionMatrix.copy(b.projectionMatrix),At(Y,L,Nt)};function At(Y,J,mt){mt===null?Y.matrix.copy(J.matrixWorld):(Y.matrix.copy(mt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(J.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(J.projectionMatrix),Y.projectionMatrixInverse.copy(J.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Bs*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(p===null&&f===null))return l},this.setFoveation=function(Y){l=Y,p!==null&&(p.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(Y){return u[Y]};let Xt=null;function oe(Y,J){if(c=J.getViewerPose(h||a),g=J,c!==null){let mt=c.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let Nt=!1;mt.length!==L.cameras.length&&(L.cameras.length=0,Nt=!0);for(let I=0;I<mt.length;I++){let me=mt[I],Bt=null;if(f!==null)Bt=f.getViewport(me);else{let yt=d.getViewSubImage(p,me);Bt=yt.viewport,I===0&&(t.setRenderTargetTextures(y,yt.colorTexture,yt.depthStencilTexture),t.setRenderTarget(y))}let Dt=A[I];Dt===void 0&&(Dt=new He,Dt.layers.enable(I),Dt.viewport=new de,A[I]=Dt),Dt.matrix.fromArray(me.transform.matrix),Dt.matrix.decompose(Dt.position,Dt.quaternion,Dt.scale),Dt.projectionMatrix.fromArray(me.projectionMatrix),Dt.projectionMatrixInverse.copy(Dt.projectionMatrix).invert(),Dt.viewport.set(Bt.x,Bt.y,Bt.width,Bt.height),I===0&&(L.matrix.copy(Dt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Nt===!0&&L.cameras.push(Dt)}let Et=s.enabledFeatures;if(Et&&Et.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=i.getBinding();let I=d.getDepthInformation(mt[0]);I&&I.isValid&&I.texture&&m.init(I,s.renderState)}if(Et&&Et.includes("camera-access")&&x){t.state.unbindTexture(),d=i.getBinding();for(let I=0;I<mt.length;I++){let me=mt[I].camera;if(me){let Bt=u[me];Bt||(Bt=new Vr,u[me]=Bt);let Dt=d.getCameraImage(me);Bt.sourceTexture=Dt}}}}for(let mt=0;mt<w.length;mt++){let Nt=T[mt],Et=w[mt];Nt!==null&&Et!==void 0&&Et.update(Nt,J,h||a)}Xt&&Xt(Y,J),J.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:J}),g=null}let Jt=new Ed;Jt.setAnimationLoop(oe),this.setAnimationLoop=function(Y){Xt=Y},this.dispose=function(){}}},cs=new Kn,Ex=new se;function Tx(n,t){function e(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function i(m,u){u.color.getRGB(m.fogColor.value,zc(n)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function s(m,u,E,S,y){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(m,u):u.isMeshToonMaterial?(r(m,u),d(m,u)):u.isMeshPhongMaterial?(r(m,u),c(m,u)):u.isMeshStandardMaterial?(r(m,u),p(m,u),u.isMeshPhysicalMaterial&&f(m,u,y)):u.isMeshMatcapMaterial?(r(m,u),g(m,u)):u.isMeshDepthMaterial?r(m,u):u.isMeshDistanceMaterial?(r(m,u),x(m,u)):u.isMeshNormalMaterial?r(m,u):u.isLineBasicMaterial?(a(m,u),u.isLineDashedMaterial&&o(m,u)):u.isPointsMaterial?l(m,u,E,S):u.isSpriteMaterial?h(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,e(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===rn&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,e(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===rn&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,e(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,e(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);let E=t.get(u),S=E.envMap,y=E.envMapRotation;S&&(m.envMap.value=S,cs.copy(y),cs.x*=-1,cs.y*=-1,cs.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(cs.y*=-1,cs.z*=-1),m.envMapRotation.value.setFromMatrix4(Ex.makeRotationFromEuler(cs)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,m.aoMapTransform))}function a(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform))}function o(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function l(m,u,E,S){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*E,m.scale.value=S*.5,u.map&&(m.map.value=u.map,e(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function h(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function c(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function d(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function p(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function f(m,u,E){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===rn&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,u){u.matcap&&(m.matcap.value=u.matcap)}function x(m,u){let E=t.get(u).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Ax(n,t,e,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,S){let y=S.program;i.uniformBlockBinding(E,y)}function h(E,S){let y=s[E.id];y===void 0&&(g(E),y=c(E),s[E.id]=y,E.addEventListener("dispose",m));let w=S.program;i.updateUBOMapping(E,w);let T=t.render.frame;r[E.id]!==T&&(p(E),r[E.id]=T)}function c(E){let S=d();E.__bindingPointIndex=S;let y=n.createBuffer(),w=E.__size,T=E.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,w,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,y),y}function d(){for(let E=0;E<o;E++)if(a.indexOf(E)===-1)return a.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(E){let S=s[E.id],y=E.uniforms,w=E.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let T=0,C=y.length;T<C;T++){let P=Array.isArray(y[T])?y[T]:[y[T]];for(let b=0,M=P.length;b<M;b++){let A=P[b];if(f(A,T,b,w)===!0){let L=A.__offset,N=Array.isArray(A.value)?A.value:[A.value],z=0;for(let X=0;X<N.length;X++){let k=N[X],$=x(k);typeof k=="number"||typeof k=="boolean"?(A.__data[0]=k,n.bufferSubData(n.UNIFORM_BUFFER,L+z,A.__data)):k.isMatrix3?(A.__data[0]=k.elements[0],A.__data[1]=k.elements[1],A.__data[2]=k.elements[2],A.__data[3]=0,A.__data[4]=k.elements[3],A.__data[5]=k.elements[4],A.__data[6]=k.elements[5],A.__data[7]=0,A.__data[8]=k.elements[6],A.__data[9]=k.elements[7],A.__data[10]=k.elements[8],A.__data[11]=0):(k.toArray(A.__data,z),z+=$.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,L,A.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(E,S,y,w){let T=E.value,C=S+"_"+y;if(w[C]===void 0)return typeof T=="number"||typeof T=="boolean"?w[C]=T:w[C]=T.clone(),!0;{let P=w[C];if(typeof T=="number"||typeof T=="boolean"){if(P!==T)return w[C]=T,!0}else if(P.equals(T)===!1)return P.copy(T),!0}return!1}function g(E){let S=E.uniforms,y=0,w=16;for(let C=0,P=S.length;C<P;C++){let b=Array.isArray(S[C])?S[C]:[S[C]];for(let M=0,A=b.length;M<A;M++){let L=b[M],N=Array.isArray(L.value)?L.value:[L.value];for(let z=0,X=N.length;z<X;z++){let k=N[z],$=x(k),G=y%w,st=G%$.boundary,ot=G+st;y+=st,ot!==0&&w-ot<$.storage&&(y+=w-ot),L.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=y,y+=$.storage}}}let T=y%w;return T>0&&(y+=w-T),E.__size=y,E.__cache={},this}function x(E){let S={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(S.boundary=4,S.storage=4):E.isVector2?(S.boundary=8,S.storage=8):E.isVector3||E.isColor?(S.boundary=16,S.storage=12):E.isVector4?(S.boundary=16,S.storage=16):E.isMatrix3?(S.boundary=48,S.storage=48):E.isMatrix4?(S.boundary=64,S.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),S}function m(E){let S=E.target;S.removeEventListener("dispose",m);let y=a.indexOf(S.__bindingPointIndex);a.splice(y,1),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function u(){for(let E in s)n.deleteBuffer(s[E]);a=[],s={},r={}}return{bind:l,update:h,dispose:u}}var gl=class{constructor(t={}){let{canvas:e=ju(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;let g=new Uint32Array(4),x=new Int32Array(4),m=null,u=null,E=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,w=!1;this._outputColorSpace=Ne;let T=0,C=0,P=null,b=-1,M=null,A=new de,L=new de,N=null,z=new zt(0),X=0,k=e.width,$=e.height,G=1,st=null,ot=null,ft=new de(0,0,k,$),At=new de(0,0,k,$),Xt=!1,oe=new kr,Jt=!1,Y=!1,J=new se,mt=new D,Nt=new de,Et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},qt=!1;function Ye(){return P===null?G:1}let I=i;function me(v,F){return e.getContext(v,F)}try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",rt,!1),e.addEventListener("webglcontextrestored",pt,!1),e.addEventListener("webglcontextcreationerror",j,!1),I===null){let F="webgl2";if(I=me(F,v),I===null)throw me(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(v){throw console.error("THREE.WebGLRenderer: "+v.message),v}let Bt,Dt,yt,ge,vt,Vt,ke,Re,R,_,B,q,K,W,wt,it,Mt,bt,et,ht,Lt,St,lt,Ht;function U(){Bt=new X0(I),Bt.init(),St=new bx(I,Bt),Dt=new B0(I,Bt,t,St),yt=new vx(I,Bt),Dt.reversedDepthBuffer&&p&&yt.buffers.depth.setReversed(!0),ge=new Z0(I),vt=new ox,Vt=new Mx(I,Bt,yt,vt,Dt,St,ge),ke=new z0(y),Re=new W0(y),R=new tm(I),lt=new F0(I,R),_=new q0(I,R,ge,lt),B=new J0(I,_,R,ge),et=new $0(I,Dt,Vt),it=new k0(vt),q=new ax(y,ke,Re,Bt,Dt,lt,it),K=new Tx(y,vt),W=new cx,wt=new mx(Bt),bt=new N0(y,ke,Re,yt,B,f,l),Mt=new xx(y,B,Dt),Ht=new Ax(I,ge,Dt,yt),ht=new O0(I,Bt,ge),Lt=new Y0(I,Bt,ge),ge.programs=q.programs,y.capabilities=Dt,y.extensions=Bt,y.properties=vt,y.renderLists=W,y.shadowMap=Mt,y.state=yt,y.info=ge}U();let nt=new sh(y,I);this.xr=nt,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let v=Bt.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=Bt.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(v){v!==void 0&&(G=v,this.setSize(k,$,!1))},this.getSize=function(v){return v.set(k,$)},this.setSize=function(v,F,H=!0){if(nt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=v,$=F,e.width=Math.floor(v*G),e.height=Math.floor(F*G),H===!0&&(e.style.width=v+"px",e.style.height=F+"px"),this.setViewport(0,0,v,F)},this.getDrawingBufferSize=function(v){return v.set(k*G,$*G).floor()},this.setDrawingBufferSize=function(v,F,H){k=v,$=F,G=H,e.width=Math.floor(v*H),e.height=Math.floor(F*H),this.setViewport(0,0,v,F)},this.getCurrentViewport=function(v){return v.copy(A)},this.getViewport=function(v){return v.copy(ft)},this.setViewport=function(v,F,H,V){v.isVector4?ft.set(v.x,v.y,v.z,v.w):ft.set(v,F,H,V),yt.viewport(A.copy(ft).multiplyScalar(G).round())},this.getScissor=function(v){return v.copy(At)},this.setScissor=function(v,F,H,V){v.isVector4?At.set(v.x,v.y,v.z,v.w):At.set(v,F,H,V),yt.scissor(L.copy(At).multiplyScalar(G).round())},this.getScissorTest=function(){return Xt},this.setScissorTest=function(v){yt.setScissorTest(Xt=v)},this.setOpaqueSort=function(v){st=v},this.setTransparentSort=function(v){ot=v},this.getClearColor=function(v){return v.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor(...arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha(...arguments)},this.clear=function(v=!0,F=!0,H=!0){let V=0;if(v){let O=!1;if(P!==null){let Q=P.texture.format;O=Q===ko||Q===Bo||Q===Oo}if(O){let Q=P.texture.type,ct=Q===ni||Q===Fi||Q===$s||Q===Js||Q===Uo||Q===No,gt=bt.getClearColor(),dt=bt.getClearAlpha(),It=gt.r,Ut=gt.g,Tt=gt.b;ct?(g[0]=It,g[1]=Ut,g[2]=Tt,g[3]=dt,I.clearBufferuiv(I.COLOR,0,g)):(x[0]=It,x[1]=Ut,x[2]=Tt,x[3]=dt,I.clearBufferiv(I.COLOR,0,x))}else V|=I.COLOR_BUFFER_BIT}F&&(V|=I.DEPTH_BUFFER_BIT),H&&(V|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",rt,!1),e.removeEventListener("webglcontextrestored",pt,!1),e.removeEventListener("webglcontextcreationerror",j,!1),bt.dispose(),W.dispose(),wt.dispose(),vt.dispose(),ke.dispose(),Re.dispose(),B.dispose(),lt.dispose(),Ht.dispose(),q.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",Zn),nt.removeEventListener("sessionend",Nh),Gi.stop()};function rt(v){v.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function pt(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let v=ge.autoReset,F=Mt.enabled,H=Mt.autoUpdate,V=Mt.needsUpdate,O=Mt.type;U(),ge.autoReset=v,Mt.enabled=F,Mt.autoUpdate=H,Mt.needsUpdate=V,Mt.type=O}function j(v){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Z(v){let F=v.target;F.removeEventListener("dispose",Z),_t(F)}function _t(v){Ft(v),vt.remove(v)}function Ft(v){let F=vt.get(v).programs;F!==void 0&&(F.forEach(function(H){q.releaseProgram(H)}),v.isShaderMaterial&&q.releaseShaderCache(v))}this.renderBufferDirect=function(v,F,H,V,O,Q){F===null&&(F=Et);let ct=O.isMesh&&O.matrixWorld.determinant()<0,gt=qf(v,F,H,V,O);yt.setMaterial(V,ct);let dt=H.index,It=1;if(V.wireframe===!0){if(dt=_.getWireframeAttribute(H),dt===void 0)return;It=2}let Ut=H.drawRange,Tt=H.attributes.position,Wt=Ut.start*It,ee=(Ut.start+Ut.count)*It;Q!==null&&(Wt=Math.max(Wt,Q.start*It),ee=Math.min(ee,(Q.start+Q.count)*It)),dt!==null?(Wt=Math.max(Wt,0),ee=Math.min(ee,dt.count)):Tt!=null&&(Wt=Math.max(Wt,0),ee=Math.min(ee,Tt.count));let Te=ee-Wt;if(Te<0||Te===1/0)return;lt.setup(O,V,gt,H,dt);let he,ie=ht;if(dt!==null&&(he=R.get(dt),ie=Lt,ie.setIndex(he)),O.isMesh)V.wireframe===!0?(yt.setLineWidth(V.wireframeLinewidth*Ye()),ie.setMode(I.LINES)):ie.setMode(I.TRIANGLES);else if(O.isLine){let Rt=V.linewidth;Rt===void 0&&(Rt=1),yt.setLineWidth(Rt*Ye()),O.isLineSegments?ie.setMode(I.LINES):O.isLineLoop?ie.setMode(I.LINE_LOOP):ie.setMode(I.LINE_STRIP)}else O.isPoints?ie.setMode(I.POINTS):O.isSprite&&ie.setMode(I.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)zs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ie.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Bt.get("WEBGL_multi_draw"))ie.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Rt=O._multiDrawStarts,Se=O._multiDrawCounts,Kt=O._multiDrawCount,_n=dt?R.get(dt).bytesPerElement:1,vs=vt.get(V).currentProgram.getUniforms();for(let xn=0;xn<Kt;xn++)vs.setValue(I,"_gl_DrawID",xn),ie.render(Rt[xn]/_n,Se[xn])}else if(O.isInstancedMesh)ie.renderInstances(Wt,Te,O.count);else if(H.isInstancedBufferGeometry){let Rt=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Se=Math.min(H.instanceCount,Rt);ie.renderInstances(Wt,Te,Se)}else ie.render(Wt,Te)};function le(v,F,H){v.transparent===!0&&v.side===wn&&v.forceSinglePass===!1?(v.side=rn,v.needsUpdate=!0,Ea(v,F,H),v.side=_i,v.needsUpdate=!0,Ea(v,F,H),v.side=wn):Ea(v,F,H)}this.compile=function(v,F,H=null){H===null&&(H=v),u=wt.get(H),u.init(F),S.push(u),H.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(u.pushLight(O),O.castShadow&&u.pushShadow(O))}),v!==H&&v.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(u.pushLight(O),O.castShadow&&u.pushShadow(O))}),u.setupLights();let V=new Set;return v.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let Q=O.material;if(Q)if(Array.isArray(Q))for(let ct=0;ct<Q.length;ct++){let gt=Q[ct];le(gt,H,O),V.add(gt)}else le(Q,H,O),V.add(Q)}),u=S.pop(),V},this.compileAsync=function(v,F,H=null){let V=this.compile(v,F,H);return new Promise(O=>{function Q(){if(V.forEach(function(ct){vt.get(ct).currentProgram.isReady()&&V.delete(ct)}),V.size===0){O(v);return}setTimeout(Q,10)}Bt.get("KHR_parallel_shader_compile")!==null?Q():setTimeout(Q,10)})};let Qt=null;function hi(v){Qt&&Qt(v)}function Zn(){Gi.stop()}function Nh(){Gi.start()}let Gi=new Ed;Gi.setAnimationLoop(hi),typeof self<"u"&&Gi.setContext(self),this.setAnimationLoop=function(v){Qt=v,nt.setAnimationLoop(v),v===null?Gi.stop():Gi.start()},nt.addEventListener("sessionstart",Zn),nt.addEventListener("sessionend",Nh),this.render=function(v,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(F),F=nt.getCamera()),v.isScene===!0&&v.onBeforeRender(y,v,F,P),u=wt.get(v,S.length),u.init(F),S.push(u),J.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),oe.setFromProjectionMatrix(J,Hn,F.reversedDepth),Y=this.localClippingEnabled,Jt=it.init(this.clippingPlanes,Y),m=W.get(v,E.length),m.init(),E.push(m),nt.enabled===!0&&nt.isPresenting===!0){let Q=y.xr.getDepthSensingMesh();Q!==null&&Gl(Q,F,-1/0,y.sortObjects)}Gl(v,F,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(st,ot),qt=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,qt&&bt.addToRenderList(m,v),this.info.render.frame++,Jt===!0&&it.beginShadows();let H=u.state.shadowsArray;Mt.render(H,v,F),Jt===!0&&it.endShadows(),this.info.autoReset===!0&&this.info.reset();let V=m.opaque,O=m.transmissive;if(u.setupLights(),F.isArrayCamera){let Q=F.cameras;if(O.length>0)for(let ct=0,gt=Q.length;ct<gt;ct++){let dt=Q[ct];Oh(V,O,v,dt)}qt&&bt.render(v);for(let ct=0,gt=Q.length;ct<gt;ct++){let dt=Q[ct];Fh(m,v,dt,dt.viewport)}}else O.length>0&&Oh(V,O,v,F),qt&&bt.render(v),Fh(m,v,F);P!==null&&C===0&&(Vt.updateMultisampleRenderTarget(P),Vt.updateRenderTargetMipmap(P)),v.isScene===!0&&v.onAfterRender(y,v,F),lt.resetDefaultState(),b=-1,M=null,S.pop(),S.length>0?(u=S[S.length-1],Jt===!0&&it.setGlobalState(y.clippingPlanes,u.state.camera)):u=null,E.pop(),E.length>0?m=E[E.length-1]:m=null};function Gl(v,F,H,V){if(v.visible===!1)return;if(v.layers.test(F.layers)){if(v.isGroup)H=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(F);else if(v.isLight)u.pushLight(v),v.castShadow&&u.pushShadow(v);else if(v.isSprite){if(!v.frustumCulled||oe.intersectsSprite(v)){V&&Nt.setFromMatrixPosition(v.matrixWorld).applyMatrix4(J);let ct=B.update(v),gt=v.material;gt.visible&&m.push(v,ct,gt,H,Nt.z,null)}}else if((v.isMesh||v.isLine||v.isPoints)&&(!v.frustumCulled||oe.intersectsObject(v))){let ct=B.update(v),gt=v.material;if(V&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Nt.copy(v.boundingSphere.center)):(ct.boundingSphere===null&&ct.computeBoundingSphere(),Nt.copy(ct.boundingSphere.center)),Nt.applyMatrix4(v.matrixWorld).applyMatrix4(J)),Array.isArray(gt)){let dt=ct.groups;for(let It=0,Ut=dt.length;It<Ut;It++){let Tt=dt[It],Wt=gt[Tt.materialIndex];Wt&&Wt.visible&&m.push(v,ct,Wt,H,Nt.z,Tt)}}else gt.visible&&m.push(v,ct,gt,H,Nt.z,null)}}let Q=v.children;for(let ct=0,gt=Q.length;ct<gt;ct++)Gl(Q[ct],F,H,V)}function Fh(v,F,H,V){let O=v.opaque,Q=v.transmissive,ct=v.transparent;u.setupLightsView(H),Jt===!0&&it.setGlobalState(y.clippingPlanes,H),V&&yt.viewport(A.copy(V)),O.length>0&&wa(O,F,H),Q.length>0&&wa(Q,F,H),ct.length>0&&wa(ct,F,H),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function Oh(v,F,H,V){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[V.id]===void 0&&(u.state.transmissionRenderTarget[V.id]=new In(1,1,{generateMipmaps:!0,type:Bt.has("EXT_color_buffer_half_float")||Bt.has("EXT_color_buffer_float")?Oi:ni,minFilter:ei,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Yt.workingColorSpace}));let Q=u.state.transmissionRenderTarget[V.id],ct=V.viewport||A;Q.setSize(ct.z*y.transmissionResolutionScale,ct.w*y.transmissionResolutionScale);let gt=y.getRenderTarget(),dt=y.getActiveCubeFace(),It=y.getActiveMipmapLevel();y.setRenderTarget(Q),y.getClearColor(z),X=y.getClearAlpha(),X<1&&y.setClearColor(16777215,.5),y.clear(),qt&&bt.render(H);let Ut=y.toneMapping;y.toneMapping=vi;let Tt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),u.setupLightsView(V),Jt===!0&&it.setGlobalState(y.clippingPlanes,V),wa(v,H,V),Vt.updateMultisampleRenderTarget(Q),Vt.updateRenderTargetMipmap(Q),Bt.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let ee=0,Te=F.length;ee<Te;ee++){let he=F[ee],ie=he.object,Rt=he.geometry,Se=he.material,Kt=he.group;if(Se.side===wn&&ie.layers.test(V.layers)){let _n=Se.side;Se.side=rn,Se.needsUpdate=!0,Bh(ie,H,V,Rt,Se,Kt),Se.side=_n,Se.needsUpdate=!0,Wt=!0}}Wt===!0&&(Vt.updateMultisampleRenderTarget(Q),Vt.updateRenderTargetMipmap(Q))}y.setRenderTarget(gt,dt,It),y.setClearColor(z,X),Tt!==void 0&&(V.viewport=Tt),y.toneMapping=Ut}function wa(v,F,H){let V=F.isScene===!0?F.overrideMaterial:null;for(let O=0,Q=v.length;O<Q;O++){let ct=v[O],gt=ct.object,dt=ct.geometry,It=ct.group,Ut=ct.material;Ut.allowOverride===!0&&V!==null&&(Ut=V),gt.layers.test(H.layers)&&Bh(gt,F,H,dt,Ut,It)}}function Bh(v,F,H,V,O,Q){v.onBeforeRender(y,F,H,V,O,Q),v.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),O.onBeforeRender(y,F,H,V,v,Q),O.transparent===!0&&O.side===wn&&O.forceSinglePass===!1?(O.side=rn,O.needsUpdate=!0,y.renderBufferDirect(H,F,V,O,v,Q),O.side=_i,O.needsUpdate=!0,y.renderBufferDirect(H,F,V,O,v,Q),O.side=wn):y.renderBufferDirect(H,F,V,O,v,Q),v.onAfterRender(y,F,H,V,O,Q)}function Ea(v,F,H){F.isScene!==!0&&(F=Et);let V=vt.get(v),O=u.state.lights,Q=u.state.shadowsArray,ct=O.state.version,gt=q.getParameters(v,O.state,Q,F,H),dt=q.getProgramCacheKey(gt),It=V.programs;V.environment=v.isMeshStandardMaterial?F.environment:null,V.fog=F.fog,V.envMap=(v.isMeshStandardMaterial?Re:ke).get(v.envMap||V.environment),V.envMapRotation=V.environment!==null&&v.envMap===null?F.environmentRotation:v.envMapRotation,It===void 0&&(v.addEventListener("dispose",Z),It=new Map,V.programs=It);let Ut=It.get(dt);if(Ut!==void 0){if(V.currentProgram===Ut&&V.lightsStateVersion===ct)return zh(v,gt),Ut}else gt.uniforms=q.getUniforms(v),v.onBeforeCompile(gt,y),Ut=q.acquireProgram(gt,dt),It.set(dt,Ut),V.uniforms=gt.uniforms;let Tt=V.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(Tt.clippingPlanes=it.uniform),zh(v,gt),V.needsLights=Zf(v),V.lightsStateVersion=ct,V.needsLights&&(Tt.ambientLightColor.value=O.state.ambient,Tt.lightProbe.value=O.state.probe,Tt.directionalLights.value=O.state.directional,Tt.directionalLightShadows.value=O.state.directionalShadow,Tt.spotLights.value=O.state.spot,Tt.spotLightShadows.value=O.state.spotShadow,Tt.rectAreaLights.value=O.state.rectArea,Tt.ltc_1.value=O.state.rectAreaLTC1,Tt.ltc_2.value=O.state.rectAreaLTC2,Tt.pointLights.value=O.state.point,Tt.pointLightShadows.value=O.state.pointShadow,Tt.hemisphereLights.value=O.state.hemi,Tt.directionalShadowMap.value=O.state.directionalShadowMap,Tt.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Tt.spotShadowMap.value=O.state.spotShadowMap,Tt.spotLightMatrix.value=O.state.spotLightMatrix,Tt.spotLightMap.value=O.state.spotLightMap,Tt.pointShadowMap.value=O.state.pointShadowMap,Tt.pointShadowMatrix.value=O.state.pointShadowMatrix),V.currentProgram=Ut,V.uniformsList=null,Ut}function kh(v){if(v.uniformsList===null){let F=v.currentProgram.getUniforms();v.uniformsList=ir.seqWithValue(F.seq,v.uniforms)}return v.uniformsList}function zh(v,F){let H=vt.get(v);H.outputColorSpace=F.outputColorSpace,H.batching=F.batching,H.batchingColor=F.batchingColor,H.instancing=F.instancing,H.instancingColor=F.instancingColor,H.instancingMorph=F.instancingMorph,H.skinning=F.skinning,H.morphTargets=F.morphTargets,H.morphNormals=F.morphNormals,H.morphColors=F.morphColors,H.morphTargetsCount=F.morphTargetsCount,H.numClippingPlanes=F.numClippingPlanes,H.numIntersection=F.numClipIntersection,H.vertexAlphas=F.vertexAlphas,H.vertexTangents=F.vertexTangents,H.toneMapping=F.toneMapping}function qf(v,F,H,V,O){F.isScene!==!0&&(F=Et),Vt.resetTextureUnits();let Q=F.fog,ct=V.isMeshStandardMaterial?F.environment:null,gt=P===null?y.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:xi,dt=(V.isMeshStandardMaterial?Re:ke).get(V.envMap||ct),It=V.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Ut=!!H.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Tt=!!H.morphAttributes.position,Wt=!!H.morphAttributes.normal,ee=!!H.morphAttributes.color,Te=vi;V.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Te=y.toneMapping);let he=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ie=he!==void 0?he.length:0,Rt=vt.get(V),Se=u.state.lights;if(Jt===!0&&(Y===!0||v!==M)){let nn=v===M&&V.id===b;it.setState(V,v,nn)}let Kt=!1;V.version===Rt.__version?(Rt.needsLights&&Rt.lightsStateVersion!==Se.state.version||Rt.outputColorSpace!==gt||O.isBatchedMesh&&Rt.batching===!1||!O.isBatchedMesh&&Rt.batching===!0||O.isBatchedMesh&&Rt.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Rt.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Rt.instancing===!1||!O.isInstancedMesh&&Rt.instancing===!0||O.isSkinnedMesh&&Rt.skinning===!1||!O.isSkinnedMesh&&Rt.skinning===!0||O.isInstancedMesh&&Rt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Rt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Rt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Rt.instancingMorph===!1&&O.morphTexture!==null||Rt.envMap!==dt||V.fog===!0&&Rt.fog!==Q||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==it.numPlanes||Rt.numIntersection!==it.numIntersection)||Rt.vertexAlphas!==It||Rt.vertexTangents!==Ut||Rt.morphTargets!==Tt||Rt.morphNormals!==Wt||Rt.morphColors!==ee||Rt.toneMapping!==Te||Rt.morphTargetsCount!==ie)&&(Kt=!0):(Kt=!0,Rt.__version=V.version);let _n=Rt.currentProgram;Kt===!0&&(_n=Ea(V,F,O));let vs=!1,xn=!1,xr=!1,we=_n.getUniforms(),An=Rt.uniforms;if(yt.useProgram(_n.program)&&(vs=!0,xn=!0,xr=!0),V.id!==b&&(b=V.id,xn=!0),vs||M!==v){yt.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),we.setValue(I,"projectionMatrix",v.projectionMatrix),we.setValue(I,"viewMatrix",v.matrixWorldInverse);let hn=we.map.cameraPosition;hn!==void 0&&hn.setValue(I,mt.setFromMatrixPosition(v.matrixWorld)),Dt.logarithmicDepthBuffer&&we.setValue(I,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&we.setValue(I,"isOrthographic",v.isOrthographicCamera===!0),M!==v&&(M=v,xn=!0,xr=!0)}if(O.isSkinnedMesh){we.setOptional(I,O,"bindMatrix"),we.setOptional(I,O,"bindMatrixInverse");let nn=O.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),we.setValue(I,"boneTexture",nn.boneTexture,Vt))}O.isBatchedMesh&&(we.setOptional(I,O,"batchingTexture"),we.setValue(I,"batchingTexture",O._matricesTexture,Vt),we.setOptional(I,O,"batchingIdTexture"),we.setValue(I,"batchingIdTexture",O._indirectTexture,Vt),we.setOptional(I,O,"batchingColorTexture"),O._colorsTexture!==null&&we.setValue(I,"batchingColorTexture",O._colorsTexture,Vt));let Rn=H.morphAttributes;if((Rn.position!==void 0||Rn.normal!==void 0||Rn.color!==void 0)&&et.update(O,H,_n),(xn||Rt.receiveShadow!==O.receiveShadow)&&(Rt.receiveShadow=O.receiveShadow,we.setValue(I,"receiveShadow",O.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(An.envMap.value=dt,An.flipEnvMap.value=dt.isCubeTexture&&dt.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&F.environment!==null&&(An.envMapIntensity.value=F.environmentIntensity),xn&&(we.setValue(I,"toneMappingExposure",y.toneMappingExposure),Rt.needsLights&&Yf(An,xr),Q&&V.fog===!0&&K.refreshFogUniforms(An,Q),K.refreshMaterialUniforms(An,V,G,$,u.state.transmissionRenderTarget[v.id]),ir.upload(I,kh(Rt),An,Vt)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(ir.upload(I,kh(Rt),An,Vt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&we.setValue(I,"center",O.center),we.setValue(I,"modelViewMatrix",O.modelViewMatrix),we.setValue(I,"normalMatrix",O.normalMatrix),we.setValue(I,"modelMatrix",O.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let nn=V.uniformsGroups;for(let hn=0,Wl=nn.length;hn<Wl;hn++){let Wi=nn[hn];Ht.update(Wi,_n),Ht.bind(Wi,_n)}}return _n}function Yf(v,F){v.ambientLightColor.needsUpdate=F,v.lightProbe.needsUpdate=F,v.directionalLights.needsUpdate=F,v.directionalLightShadows.needsUpdate=F,v.pointLights.needsUpdate=F,v.pointLightShadows.needsUpdate=F,v.spotLights.needsUpdate=F,v.spotLightShadows.needsUpdate=F,v.rectAreaLights.needsUpdate=F,v.hemisphereLights.needsUpdate=F}function Zf(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(v,F,H){let V=vt.get(v);V.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),vt.get(v.texture).__webglTexture=F,vt.get(v.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:H,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,F){let H=vt.get(v);H.__webglFramebuffer=F,H.__useDefaultFramebuffer=F===void 0};let $f=I.createFramebuffer();this.setRenderTarget=function(v,F=0,H=0){P=v,T=F,C=H;let V=!0,O=null,Q=!1,ct=!1;if(v){let dt=vt.get(v);if(dt.__useDefaultFramebuffer!==void 0)yt.bindFramebuffer(I.FRAMEBUFFER,null),V=!1;else if(dt.__webglFramebuffer===void 0)Vt.setupRenderTarget(v);else if(dt.__hasExternalTextures)Vt.rebindTextures(v,vt.get(v.texture).__webglTexture,vt.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Tt=v.depthTexture;if(dt.__boundDepthTexture!==Tt){if(Tt!==null&&vt.has(Tt)&&(v.width!==Tt.image.width||v.height!==Tt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Vt.setupDepthRenderbuffer(v)}}let It=v.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(ct=!0);let Ut=vt.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Ut[F])?O=Ut[F][H]:O=Ut[F],Q=!0):v.samples>0&&Vt.useMultisampledRTT(v)===!1?O=vt.get(v).__webglMultisampledFramebuffer:Array.isArray(Ut)?O=Ut[H]:O=Ut,A.copy(v.viewport),L.copy(v.scissor),N=v.scissorTest}else A.copy(ft).multiplyScalar(G).floor(),L.copy(At).multiplyScalar(G).floor(),N=Xt;if(H!==0&&(O=$f),yt.bindFramebuffer(I.FRAMEBUFFER,O)&&V&&yt.drawBuffers(v,O),yt.viewport(A),yt.scissor(L),yt.setScissorTest(N),Q){let dt=vt.get(v.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+F,dt.__webglTexture,H)}else if(ct){let dt=F;for(let It=0;It<v.textures.length;It++){let Ut=vt.get(v.textures[It]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+It,Ut.__webglTexture,H,dt)}}else if(v!==null&&H!==0){let dt=vt.get(v.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,dt.__webglTexture,H)}b=-1},this.readRenderTargetPixels=function(v,F,H,V,O,Q,ct,gt=0){if(!(v&&v.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let dt=vt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&ct!==void 0&&(dt=dt[ct]),dt){yt.bindFramebuffer(I.FRAMEBUFFER,dt);try{let It=v.textures[gt],Ut=It.format,Tt=It.type;if(!Dt.textureFormatReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Dt.textureTypeReadable(Tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=v.width-V&&H>=0&&H<=v.height-O&&(v.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+gt),I.readPixels(F,H,V,O,St.convert(Ut),St.convert(Tt),Q))}finally{let It=P!==null?vt.get(P).__webglFramebuffer:null;yt.bindFramebuffer(I.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(v,F,H,V,O,Q,ct,gt=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let dt=vt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&ct!==void 0&&(dt=dt[ct]),dt)if(F>=0&&F<=v.width-V&&H>=0&&H<=v.height-O){yt.bindFramebuffer(I.FRAMEBUFFER,dt);let It=v.textures[gt],Ut=It.format,Tt=It.type;if(!Dt.textureFormatReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Dt.textureTypeReadable(Tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Wt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Wt),I.bufferData(I.PIXEL_PACK_BUFFER,Q.byteLength,I.STREAM_READ),v.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+gt),I.readPixels(F,H,V,O,St.convert(Ut),St.convert(Tt),0);let ee=P!==null?vt.get(P).__webglFramebuffer:null;yt.bindFramebuffer(I.FRAMEBUFFER,ee);let Te=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Qu(I,Te,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Wt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Q),I.deleteBuffer(Wt),I.deleteSync(Te),Q}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,F=null,H=0){let V=Math.pow(2,-H),O=Math.floor(v.image.width*V),Q=Math.floor(v.image.height*V),ct=F!==null?F.x:0,gt=F!==null?F.y:0;Vt.setTexture2D(v,0),I.copyTexSubImage2D(I.TEXTURE_2D,H,0,0,ct,gt,O,Q),yt.unbindTexture()};let Jf=I.createFramebuffer(),Kf=I.createFramebuffer();this.copyTextureToTexture=function(v,F,H=null,V=null,O=0,Q=null){Q===null&&(O!==0?(zs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Q=O,O=0):Q=0);let ct,gt,dt,It,Ut,Tt,Wt,ee,Te,he=v.isCompressedTexture?v.mipmaps[Q]:v.image;if(H!==null)ct=H.max.x-H.min.x,gt=H.max.y-H.min.y,dt=H.isBox3?H.max.z-H.min.z:1,It=H.min.x,Ut=H.min.y,Tt=H.isBox3?H.min.z:0;else{let Rn=Math.pow(2,-O);ct=Math.floor(he.width*Rn),gt=Math.floor(he.height*Rn),v.isDataArrayTexture?dt=he.depth:v.isData3DTexture?dt=Math.floor(he.depth*Rn):dt=1,It=0,Ut=0,Tt=0}V!==null?(Wt=V.x,ee=V.y,Te=V.z):(Wt=0,ee=0,Te=0);let ie=St.convert(F.format),Rt=St.convert(F.type),Se;F.isData3DTexture?(Vt.setTexture3D(F,0),Se=I.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Vt.setTexture2DArray(F,0),Se=I.TEXTURE_2D_ARRAY):(Vt.setTexture2D(F,0),Se=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,F.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,F.unpackAlignment);let Kt=I.getParameter(I.UNPACK_ROW_LENGTH),_n=I.getParameter(I.UNPACK_IMAGE_HEIGHT),vs=I.getParameter(I.UNPACK_SKIP_PIXELS),xn=I.getParameter(I.UNPACK_SKIP_ROWS),xr=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,he.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,he.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,It),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ut),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Tt);let we=v.isDataArrayTexture||v.isData3DTexture,An=F.isDataArrayTexture||F.isData3DTexture;if(v.isDepthTexture){let Rn=vt.get(v),nn=vt.get(F),hn=vt.get(Rn.__renderTarget),Wl=vt.get(nn.__renderTarget);yt.bindFramebuffer(I.READ_FRAMEBUFFER,hn.__webglFramebuffer),yt.bindFramebuffer(I.DRAW_FRAMEBUFFER,Wl.__webglFramebuffer);for(let Wi=0;Wi<dt;Wi++)we&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,vt.get(v).__webglTexture,O,Tt+Wi),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,vt.get(F).__webglTexture,Q,Te+Wi)),I.blitFramebuffer(It,Ut,ct,gt,Wt,ee,ct,gt,I.DEPTH_BUFFER_BIT,I.NEAREST);yt.bindFramebuffer(I.READ_FRAMEBUFFER,null),yt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(O!==0||v.isRenderTargetTexture||vt.has(v)){let Rn=vt.get(v),nn=vt.get(F);yt.bindFramebuffer(I.READ_FRAMEBUFFER,Jf),yt.bindFramebuffer(I.DRAW_FRAMEBUFFER,Kf);for(let hn=0;hn<dt;hn++)we?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Rn.__webglTexture,O,Tt+hn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Rn.__webglTexture,O),An?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,nn.__webglTexture,Q,Te+hn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,nn.__webglTexture,Q),O!==0?I.blitFramebuffer(It,Ut,ct,gt,Wt,ee,ct,gt,I.COLOR_BUFFER_BIT,I.NEAREST):An?I.copyTexSubImage3D(Se,Q,Wt,ee,Te+hn,It,Ut,ct,gt):I.copyTexSubImage2D(Se,Q,Wt,ee,It,Ut,ct,gt);yt.bindFramebuffer(I.READ_FRAMEBUFFER,null),yt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else An?v.isDataTexture||v.isData3DTexture?I.texSubImage3D(Se,Q,Wt,ee,Te,ct,gt,dt,ie,Rt,he.data):F.isCompressedArrayTexture?I.compressedTexSubImage3D(Se,Q,Wt,ee,Te,ct,gt,dt,ie,he.data):I.texSubImage3D(Se,Q,Wt,ee,Te,ct,gt,dt,ie,Rt,he):v.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Q,Wt,ee,ct,gt,ie,Rt,he.data):v.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Q,Wt,ee,he.width,he.height,ie,he.data):I.texSubImage2D(I.TEXTURE_2D,Q,Wt,ee,ct,gt,ie,Rt,he);I.pixelStorei(I.UNPACK_ROW_LENGTH,Kt),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,_n),I.pixelStorei(I.UNPACK_SKIP_PIXELS,vs),I.pixelStorei(I.UNPACK_SKIP_ROWS,xn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,xr),Q===0&&F.generateMipmaps&&I.generateMipmap(Se),yt.unbindTexture()},this.initRenderTarget=function(v){vt.get(v).__webglFramebuffer===void 0&&Vt.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?Vt.setTextureCube(v,0):v.isData3DTexture?Vt.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?Vt.setTexture2DArray(v,0):Vt.setTexture2D(v,0),yt.unbindTexture()},this.resetState=function(){T=0,C=0,P=null,yt.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Yt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Yt._getUnpackColorSpace()}};var Pd={type:"change"},oh={type:"start"},Ld={type:"end"},xl=new Qi,Id=new Je,Cx=Math.cos(70*Bc.DEG2RAD),Be=new D,pn=2*Math.PI,ne={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ah=1e-6,rr=class extends ta{constructor(t,e=null){super(t,e),this.state=ne.NONE,this.target=new D,this.cursor=new D,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Vn.ROTATE,MIDDLE:Vn.DOLLY,RIGHT:Vn.PAN},this.touches={ONE:Gn.ROTATE,TWO:Gn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new D,this._lastQuaternion=new Pn,this._lastTargetPosition=new D,this._quat=new Pn().setFromUnitVectors(t.up,new D(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Qn,this._sphericalDelta=new Qn,this._scale=1,this._panOffset=new D,this._rotateStart=new ut,this._rotateEnd=new ut,this._rotateDelta=new ut,this._panStart=new ut,this._panEnd=new ut,this._panDelta=new ut,this._dollyStart=new ut,this._dollyEnd=new ut,this._dollyDelta=new ut,this._dollyDirection=new D,this._mouse=new ut,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Ix.bind(this),this._onPointerDown=Px.bind(this),this._onPointerUp=Lx.bind(this),this._onContextMenu=kx.bind(this),this._onMouseWheel=Nx.bind(this),this._onKeyDown=Fx.bind(this),this._onTouchStart=Ox.bind(this),this._onTouchMove=Bx.bind(this),this._onMouseDown=Dx.bind(this),this._onMouseMove=Ux.bind(this),this._interceptControlDown=zx.bind(this),this._interceptControlUp=Hx.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Pd),this.update(),this.state=ne.NONE}update(t=null){let e=this.object.position;Be.copy(e).sub(this.target),Be.applyQuaternion(this._quat),this._spherical.setFromVector3(Be),this.autoRotate&&this.state===ne.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=pn:i>Math.PI&&(i-=pn),s<-Math.PI?s+=pn:s>Math.PI&&(s-=pn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Be.setFromSpherical(this._spherical),Be.applyQuaternion(this._quatInverse),e.copy(this.target).add(Be),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Be.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new D(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let h=new D(this._mouse.x,this._mouse.y,0);h.unproject(this.object),this.object.position.sub(h).add(o),this.object.updateMatrixWorld(),a=Be.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(xl.origin.copy(this.object.position),xl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(xl.direction))<Cx?this.object.lookAt(this.target):(Id.setFromNormalAndCoplanarPoint(this.object.up,this.target),xl.intersectPlane(Id,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>ah||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ah||this._lastTargetPosition.distanceToSquared(this.target)>ah?(this.dispatchEvent(Pd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?pn/60*this.autoRotateSpeed*t:pn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Be.setFromMatrixColumn(e,0),Be.multiplyScalar(-t),this._panOffset.add(Be)}_panUp(t,e){this.screenSpacePanning===!0?Be.setFromMatrixColumn(e,1):(Be.setFromMatrixColumn(e,0),Be.crossVectors(this.object.up,Be)),Be.multiplyScalar(t),this._panOffset.add(Be)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Be.copy(s).sub(this.target);let r=Be.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(pn*this._rotateDelta.x/e.clientHeight),this._rotateUp(pn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(pn*this._rotateDelta.x/e.clientHeight),this._rotateUp(pn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new ut,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function Px(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function Ix(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function Lx(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Ld),this.state=ne.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Dx(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Vn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=ne.DOLLY;break;case Vn.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ne.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ne.ROTATE}break;case Vn.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ne.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ne.PAN}break;default:this.state=ne.NONE}this.state!==ne.NONE&&this.dispatchEvent(oh)}function Ux(n){switch(this.state){case ne.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case ne.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case ne.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function Nx(n){this.enabled===!1||this.enableZoom===!1||this.state!==ne.NONE||(n.preventDefault(),this.dispatchEvent(oh),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Ld))}function Fx(n){this.enabled!==!1&&this._handleKeyDown(n)}function Ox(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Gn.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=ne.TOUCH_ROTATE;break;case Gn.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=ne.TOUCH_PAN;break;default:this.state=ne.NONE}break;case 2:switch(this.touches.TWO){case Gn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=ne.TOUCH_DOLLY_PAN;break;case Gn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=ne.TOUCH_DOLLY_ROTATE;break;default:this.state=ne.NONE}break;default:this.state=ne.NONE}this.state!==ne.NONE&&this.dispatchEvent(oh)}function Bx(n){switch(this._trackPointer(n),this.state){case ne.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case ne.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case ne.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case ne.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=ne.NONE}}function kx(n){this.enabled!==!1&&n.preventDefault()}function zx(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Hx(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var ca=class n extends fe{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new He;let i=this,s=e.color!==void 0?new zt(e.color):new zt(8355711),r=e.textureWidth||512,a=e.textureHeight||512,o=e.clipBias||0,l=e.shader||n.ReflectorShader,h=e.multisample!==void 0?e.multisample:4,c=new Je,d=new D,p=new D,f=new D,g=new se,x=new D(0,0,-1),m=new de,u=new D,E=new D,S=new de,y=new se,w=this.camera,T=new In(r,a,{samples:h,type:Oi}),C=new Mn({name:l.name!==void 0?l.name:"unspecified",uniforms:ul.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});C.uniforms.tDiffuse.value=T.texture,C.uniforms.color.value=s,C.uniforms.textureMatrix.value=y,this.material=C,this.onBeforeRender=function(P,b,M){if(p.setFromMatrixPosition(i.matrixWorld),f.setFromMatrixPosition(M.matrixWorld),g.extractRotation(i.matrixWorld),d.set(0,0,1),d.applyMatrix4(g),u.subVectors(p,f),u.dot(d)>0===!0&&this.forceUpdate===!1)return;u.reflect(d).negate(),u.add(p),g.extractRotation(M.matrixWorld),x.set(0,0,-1),x.applyMatrix4(g),x.add(f),E.subVectors(p,x),E.reflect(d).negate(),E.add(p),w.position.copy(u),w.up.set(0,1,0),w.up.applyMatrix4(g),w.up.reflect(d),w.lookAt(E),w.far=M.far,w.updateMatrixWorld(),w.projectionMatrix.copy(M.projectionMatrix),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(w.projectionMatrix),y.multiply(w.matrixWorldInverse),y.multiply(i.matrixWorld),c.setFromNormalAndCoplanarPoint(d,p),c.applyMatrix4(w.matrixWorldInverse),m.set(c.normal.x,c.normal.y,c.normal.z,c.constant);let L=w.projectionMatrix;S.x=(Math.sign(m.x)+L.elements[8])/L.elements[0],S.y=(Math.sign(m.y)+L.elements[9])/L.elements[5],S.z=-1,S.w=(1+L.elements[10])/L.elements[14],m.multiplyScalar(2/m.dot(S)),L.elements[2]=m.x,L.elements[6]=m.y,L.elements[10]=m.z+1-o,L.elements[14]=m.w,i.visible=!1;let N=P.getRenderTarget(),z=P.xr.enabled,X=P.shadowMap.autoUpdate;P.xr.enabled=!1,P.shadowMap.autoUpdate=!1,P.setRenderTarget(T),P.state.buffers.depth.setMask(!0),P.autoClear===!1&&P.clear(),P.render(b,w),P.xr.enabled=z,P.shadowMap.autoUpdate=X,P.setRenderTarget(N);let k=M.viewport;k!==void 0&&P.state.viewport(k),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return T},this.dispose=function(){T.dispose(),i.material.dispose()}}};ca.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var Ae={HEIGHTS:{ceiling:132,doorHead:90,sill:36,windowHead:84,eye:63},WALLS:[[4.5,0,44.5,9],[116,0,165,9],[235,0,284.5,9],[355,0,406.2,9],[477.7,0,644.7,9],[644.7,-1.5,648.7,9],[14,9,27.5,20.5],[133.5,9,147.5,21],[253.5,9,267,20.5],[372.5,9,389.2,20],[644.7,-10.5,660.2,-1.5],[699.7,-10.5,754.7,-1.5],[783.7,-10.5,797.7,-1.5],[734.7,-1.5,745.7,7.5],[4.5,9,14,23],[4.5,71.7,10,386.7],[10,151.2,30.3,180.5],[10,381.2,301.2,386.7],[349.2,381.2,373.2,386.7],[373.2,379.4,382.2,386.7],[496.7,377.4,500.7,386.7],[382.2,379.4,434.2,386.7],[434.2,375.4,450.2,386.7],[500.7,382.5,642.7,386.7],[500.7,377.4,504.7,382.5],[642.7,377.4,652.7,386.7],[699.7,377.4,739.7,386.7],[735.7,229,739.7,377.4],[735.7,183,739.7,190],[739.7,229,797.7,233],[788.7,-1.5,797.7,24.5],[788.7,96,797.7,144.5],[784.7,113,788.7,123.5],[788.7,216,797.7,229],[140.5,21,145.5,62.4],[140.5,110.4,145.5,151.7],[132.8,151.7,149.3,180.5],[374.5,20,382.2,62.4],[374.5,110.4,382.2,152],[382.2,151,392.2,152],[372.2,152,392.2,180],[373.2,180,382.2,379.4],[382.2,274.5,386.7,285.5],[30.3,176.5,132.8,180.5],[149.3,176.5,253.5,180.5],[253.5,151.5,270.5,180.5],[270.5,176.5,372.2,180.5],[496.7,9,500.7,60],[496.7,90,500.7,225.5],[493.7,152.5,496.7,181.5],[496.7,273.5,500.7,377.4],[500.7,273.5,505.7,283.5],[500.7,179,598.7,183],[594.7,155,598.7,179],[598.7,155,648.7,159],[613.2,159,630.2,183],[630.2,179,739.7,183],[644.7,9,648.7,60.5],[644.7,90,648.7,155],[735.2,113,745.7,132.5]],OPENINGS:[{w:"top",kind:"window",covered:1,r:[44.5,0,116,9]},{w:"top",kind:"window",covered:1,r:[165,0,235,9]},{w:"top",kind:"window",covered:1,r:[284.5,0,355,9]},{w:"top",kind:"window",covered:1,r:[406.2,0,477.7,9]},{w:"top-room",kind:"window",covered:1,r:[660.2,-10.5,699.7,-1.5]},{w:"top-room",kind:"window",covered:1,r:[754.7,-10.5,783.7,-1.5]},{w:"room-right",kind:"window",covered:1,r:[788.7,24.5,797.7,96]},{w:"room-right",kind:"window",covered:1,r:[788.7,144.5,797.7,216]},{w:"left",kind:"door",out:1,r:[4.5,23,10,71.7],hinge:[8.5,24],end:[8.5,71],open:[41,58]},{w:"bottom",kind:"door",out:1,r:[301.2,381.2,349.2,386.7],hinge:[348.3,383],end:[302,383],open:[314.5,350.6]},{w:"bottom",kind:"door",out:1,r:[450.2,380,496.7,386.7],hinge:[495.8,383],end:[451,383],open:[463.1,351.7],blocked:1,removed:1},{w:"bottom",kind:"door",out:1,r:[652.7,377.4,699.7,386.7],hinge:[698.8,383],end:[653.5,383],open:[665.7,351.3]},{w:"z4-room",kind:"door",r:[735.7,190,739.7,229],hinge:[738.8,228.2],end:[738.8,191],open:[765,200.8],blocked:1,removed:1},{w:"z1-z2",kind:"open",r:[140.5,62.4,145.5,110.4]},{w:"z2-z3",kind:"open",r:[374.5,62.4,382.2,110.4]},{w:"z3-right",kind:"open",r:[496.7,225.5,500.7,273.5]},{w:"z3-right",kind:"open",r:[496.7,60,500.7,90]},{w:"toilet-room",kind:"open",r:[644.7,60.5,648.7,90]}],PARTITIONS:[{w:"bottom",r:[382.2,371.4,450.2,375.4]},{w:"bottom",r:[450.2,371.4,496.7,375.4],y0:90}],PANELS:[{w:"bottom",out:1,r:[450.2,371.4,496.7,375.4],face:371.4,hinge:[496.1,372.4],end:[450.8,372.4],open:[464,404.5]},{w:"z3-right",r:[496.7,60,500.7,90],face:496.7,hinge:[497.7,60.6],end:[497.7,89.4],open:[518.1,81]},{w:"z4-room",r:[735.7,190,739.7,229],face:735.7,hinge:[736.7,228.4],end:[736.7,190.6],open:[763.4,201.7]}],FLOORS:[{m:"wood",r:[4.5,4,500.7,178.5]},{m:"wood",r:[377.7,178.5,500.7,386.7]},{m:"wood",r:[500.7,181,737.7,386.7]},{m:"wood",r:[596.7,157,615,181]},{m:"plain",r:[500.7,4,646.7,157]},{m:"plain",r:[500.7,157,596.7,181]},{m:"plain",r:[646.7,-6,793.2,157]},{m:"plain",r:[628,157,793.2,181]},{m:"plain",r:[737.7,181,793.2,231]},{m:"plain",r:[7,178.5,377.7,386.7]}],STEPS:[[10,52,24],[52,94,20],[94,136,16],[136,178,12],[178,220,8],[220,262,4]],OUTLINE:[[4.5,0],[644.7,0],[644.7,-10.5],[797.7,-10.5],[797.7,233],[739.7,233],[739.7,386.7],[4.5,386.7]],ZONES:[{n:1,name:"The Movement",years:"1891\u20131931",col:"#b5392b",x0:10,x1:140.5,z0:9,z1:176.5,entry:[23,71.7]},{n:2,name:"Early History",years:"1931\u20131971",col:"#5a2476",x0:145.5,x1:374.5,z0:9,z1:176.5,entry:[62.4,110.4]},{n:3,name:"Expansion",years:"1971\u20132010",col:"#1d278f",x0:382.2,x1:496.7,z0:9,z1:371.4,entry:[62.4,110.4]},{n:4,name:"Outreach",years:"2010\u2013present",col:"#155a50",x0:500.7,x1:735.7,z0:183,z1:382.5,entry:[225.5,273.5]}],ITEMS:[{n:1,z:1,t:"painting",name:"Painting 1",side:"N",a:65,b:119,y:[39.5,77.5],from:"sketch"},{n:2,z:1,t:"text",name:"Concept note",side:"E",a:25,b:59,y:[36,96],from:"sketch"},{n:3,z:1,t:"text",name:"Acknowledgements",side:"E",a:114,b:148,y:[36,96],from:"sketch"},{n:4,z:1,t:"graphic",name:"Infographic",side:"S",a:32,b:131,y:[24,102],from:"sketch"},{n:5,z:1,t:"graphic",name:"Infographic",side:"W",a:75,b:149,y:[24,102],from:"sketch"},{n:6,z:2,t:"line",name:"Single infographic panel",side:"N",a:149,b:371,y:[32,102],from:"agreed"},{n:7,z:2,t:"centre",name:"Centre piece",r:[223,77,293,99],h:36,from:"agreed"},{n:8,z:2,t:"painting",name:"Painting 2",side:"S",a:169,b:233,y:[37,80],from:"sketch"},{n:9,z:2,t:"painting",name:"Painting 3",side:"S",a:289,b:353,y:[37,80],from:"sketch"},{n:10,z:3,t:"painting",name:"Painting 4",side:"N",a:411,b:475,y:[37,80],from:"sketch"},{n:11,z:3,t:"graphic",name:"Infographic",side:"E",a:12,b:223,y:[24,102],from:"sketch",skip:[[58,92],[151,183]]},{n:12,z:3,t:"painting",name:"Painting 5",side:"W",a:195,b:259,y:[37,80],from:"sketch"},{n:13,z:3,t:"graphic",name:"Infographic",side:"E",a:277,b:369,y:[24,102],from:"sketch"},{n:14,z:3,t:"graphic",name:"Infographic",side:"S",a:384,b:448,y:[24,102],from:"sketch"},{n:15,z:3,t:"graphic",name:"Infographic",side:"W",a:288,b:369,y:[24,102],from:"sketch"},{n:16,z:3,t:"model",name:"Temple model",r:[421.5,282,457.5,330],h:66,from:"sketch"},{n:17,z:4,t:"painting",name:"Painting 6",side:"N",a:518,b:582,y:[37,80],from:"sketch"},{n:18,z:4,t:"graphic",name:"Infographic",side:"W",a:286,b:375,y:[24,102],from:"sketch"},{n:19,z:4,t:"graphic",name:"Infographic",side:"S",a:507,b:640,y:[24,102],from:"sketch"},{n:20,z:4,t:"screen",name:"86-inch touchscreen",side:"N",a:636,b:713,y:[34,80],from:"sketch"},{n:21,z:4,t:"screen",name:"Two vertical screens",side:"E",a:255,b:331,y:[34,83],from:"sketch",skip:[[283,303]]},{n:22,z:4,t:"fund",name:"Fundraising with QR",side:"E",a:337,b:373,y:[30,84],from:"agreed"}],CAPTIONS:{"1":122,"8":158,"9":278,"10":479,"12":185.5,"17":585.5},LINING:[147.5,17,372.5,20.5],NICHE:[598.7,179,613.2,183],FRAME:[645,300,649,377],ROUTE:[[-18,47],[28,49],[64,78],[84,108],[112,104],[143,86],[176,64],[225,56],[290,56],[340,66],[378,86],[414,72],[438,52],[452,82],[449,140],[450,200],[462,256],[478,302],[475,342],[452,354],[424,353],[405,338],[401,308],[405,282],[426,261],[460,250],[498,249],[528,238],[549,236],[551,262],[540,306],[552,338],[586,344],[622,318],[646,268],[670,232],[696,242],[703,286],[694,334],[678,372],[676,408]],layout:{"todo-youthA":{w:45,h:32,dy:0,photos:[],plates:[]},"todo-schoolsA":{w:45,h:32,dy:0,photos:[],plates:[]},"todo-kitsA":{w:45,h:32,dy:0,photos:[],plates:[]},"todo-faithsA":{w:45,h:32,dy:0,photos:[],plates:[]},"todo-quietA":{w:45,h:32,dy:0,photos:[],plates:[]},"todo-rathA":{w:45,h:32,dy:0,photos:[],plates:[]},"todo-vanA":{w:45,h:32,dy:0,photos:[],plates:[]},"todo-kalamA":{w:45,h:32,dy:0,photos:[],plates:[]},"todo-jyotA":{w:45,h:32,dy:0,photos:[],plates:[]},"todo-careA":{w:45,h:32,dy:0,photos:[],plates:[]},map1A:{w:60,h:48,dy:0,photos:[],plates:[]},map1litA:{w:60,h:42,dy:0,photos:[],plates:[]},map2A:{w:60,h:48,dy:0,photos:[],plates:[]},map2litA:{w:60,h:44,dy:0,photos:[],plates:[]},"4A":{w:99,h:71,dy:0,photos:[{k:"map1",t:"gold",d:1.1,r:[2.3,21.3,33.4,26.4]},{k:"yashwantsinhji",t:"wal",d:1.1,r:[46,20.79,8.2,9.8]},{k:"khengarji",t:"wal",d:1.1,r:[60.4,20.79,8.2,9.8]},{k:"takhtasinhji",t:"wal",d:1.1,r:[74.8,20.79,8.2,9.8]},{k:"haridas",t:"wal",d:1.1,r:[89.2,20.79,8.2,9.8]},{k:"shankar",t:"wal",d:1.1,r:[46,38.6,8.2,9.8]},{k:"lalshankar",t:"wal",d:1.1,r:[60.4,38.6,8.2,9.8]},{k:"manibhai",t:"wal",d:1.1,r:[74.8,38.6,8.2,9.8]},{k:"lakhajiraj",t:"wal",d:1.1,r:[89.2,38.6,8.2,9.8]}],plates:[{d:.35,c:"p",t:"Sixteen places\u0AB8\u0ACB\u0AB3 \u0AB8\u0ACD\u0AA5\u0AB3\u0ACB",r:[0,50.8,6.45,2.61]},{d:.5,c:"p",t:"The wandering monkSwami Vive",r:[0,54.2,38,8.93]},{d:.35,c:"p",t:"YashvantsinghjiThakore Saheb",r:[44.4,32.89,10.04,2.61]},{d:.35,c:"p",t:"KhengarjiMaharaja of Kutch",r:[58.8,32.89,7.51,2.61]},{d:.35,c:"p",t:"TakhtasinghjiMaharaja of Bha",r:[73.2,32.89,9.16,2.61]},{d:.35,c:"p",t:"Haridas ViharidasDewan of Ju",r:[87.6,32.89,7.87,2.61]},{d:.35,c:"p",t:"Shankar P. PanditAdministrat",r:[44.4,50.8,10.03,2.61]},{d:.35,c:"p",t:"Lalshankar UmiyashankarAhmed",r:[58.8,50.8,11.07,2.61]},{d:.35,c:"p",t:"Manibhai JashbhaiDewan of Ba",r:[73.2,50.8,8.17,2.61]},{d:.35,c:"p",t:"LakhajirajThakore Saheb of R",r:[87.6,50.8,9.66,2.61]},{d:.5,c:"p",t:"The doors that openedRulers,",r:[44.4,54.6,26,13.11]},{d:.5,c:"p",t:"Two brothers followHe sends ",r:[73,54.6,26,14.43]}]},"4L":{w:99,h:74,dy:0,photos:[{k:"map1lit",t:"lit",d:3.4,r:[0,22.8,47,31]},{k:"yashwantsinhji",t:"lit",d:3.6,r:[52,9.8,10.4,12]},{k:"khengarji",t:"box",d:2.4,r:[64.2,9.8,10.4,12]},{k:"takhtasinhji",t:"box",d:3,r:[76.4,9.8,10.4,12]},{k:"haridas",t:"box",d:2.4,r:[88.6,9.8,10.4,12]},{k:"shankar",t:"box",d:2.4,r:[52,25.72,10.4,12]},{k:"lalshankar",t:"box",d:3,r:[64.2,25.72,10.4,12]},{k:"manibhai",t:"box",d:2.4,r:[76.4,25.72,10.4,12]},{k:"lakhajiraj",t:"box",d:3,r:[52,58.8,10.4,12]}],plates:[{d:.7,c:"k",t:"The wandering monkSwami Vive",r:[0,55.3,22.6,7.61]},{d:1.4,c:"c",t:"\u0AAB\u0AB0\u0AA4\u0ABE \u0AB8\u0A82\u0AA8\u0ACD\u0AAF\u0ABE\u0AB8\u0AC0\u0AE7\u0AEE\u0AEF\u0AE7\u0AAE\u0ABE\u0A82 \u0AB8\u0ACD\u0AB5\u0ABE\u0AAE\u0AC0 ",r:[23.9,55.3,22.6,6.33]},{d:.7,c:"k",t:"The doors that openedRulers,",r:[52,41.64,22.6,7.61]},{d:1.4,c:"c",t:"\u0A9C\u0AC7 \u0AA6\u0ACD\u0AB5\u0ABE\u0AB0 \u0A96\u0AC2\u0AB2\u0ACD\u0AAF\u0ABE\u0A82\u0AB0\u0ABE\u0A9C\u0ABE\u0A93, \u0AA6\u0AC0\u0AB5\u0ABE\u0AA8",r:[75.9,41.64,22.6,6.33]},{d:.7,c:"k",t:"Two brothers followHe sends ",r:[64.2,58.8,16.5,11.57]},{d:1.4,c:"c",t:"\u0AAC\u0AC7 \u0A97\u0AC1\u0AB0\u0AC1\u0AAD\u0ABE\u0A88\u0A93 \u0A86\u0AB5\u0ACD\u0AAF\u0ABE\u0AE7\u0AEE\u0AEF\u0AEF\u0AAE\u0ABE\u0A82 \u0AB8\u0ACD\u0AB5",r:[82.5,58.8,16.5,7.67]}]},"4B":{w:99,h:66,dy:0,photos:[{k:"yashwantsinhji",t:"bd",d:.7,r:[50,34.6,6,7.6]},{k:"khengarji",t:"bd",d:.7,r:[57,34.6,6,7.6]},{k:"takhtasinhji",t:"bd",d:.7,r:[64,34.6,6,7.6]},{k:"haridas",t:"bd",d:.7,r:[71,34.6,6,7.6]},{k:"shankar",t:"bd",d:.7,r:[78,34.6,6,7.6]},{k:"lalshankar",t:"bd",d:.7,r:[85,34.6,6,7.6]},{k:"manibhai",t:"bd",d:.7,r:[92,34.6,6,7.6]},{k:"lakhajiraj",t:"bd",d:.7,r:[50,45,9.4,12]}],plates:[]},"5A":{w:74,h:71,dy:0,photos:[{k:"natwarsinhji",t:"wal",d:1.1,r:[1.6,31.6,7.2,10.8]},{k:"nikhilananda",t:"wal",d:1.1,r:[13.2,31.6,7.2,10.8]},{k:"madhavananda",t:"wal",d:1.1,r:[25.3,44.4,7.2,10.8]},{k:"lukhdhirji",t:"gold",d:1.1,r:[42.5,27.3,9.8,14.4]},{k:"vividishananda",t:"wal",d:1.1,r:[60.7,46.4,7.2,10.8]}],plates:[{d:.35,c:"p",t:"Natwarsinghji and Swami Nikh",r:[0,44.8,16.18,1.69]},{d:.5,c:"p",t:"A week in PorbandarA generat",r:[0,48.2,22,14.43]},{d:.5,c:"p",t:"Why RajkotThe monks visit Mo",r:[23.7,25.23,14.8,15.77]},{d:.35,c:"p",t:"Swami Madhavananda",r:[23.7,57.6,9.7,1.69]},{d:.35,c:"p",t:"Lukhdhirji, Maharaja of Morb",r:[40.2,44.8,12.77,1.69]},{d:.5,c:"p",t:"A rest house becomes an Ashr",r:[40.2,48.2,17.2,18.55]},{d:.5,c:"p",t:"Books before buildingsIt has",r:[59.1,24.45,14.8,18.55]},{d:.35,c:"p",t:"Swami Vividishananda",r:[59.1,59.6,9.73,1.69]}]},"5L":{w:74,h:74,dy:0,photos:[{k:"natwarsinhji",t:"lit",d:4,r:[0,20.8,13,17.4]},{k:"madhavananda",t:"box",d:3,r:[0,51.8,13,17.4]},{k:"lukhdhirji",t:"lit",d:4,r:[39.4,20.8,13,17.4]},{k:"vividishananda",t:"box",d:3,r:[39.4,51.8,13,17.4]}],plates:[{d:.7,c:"k",t:"A week in PorbandarA generat",r:[14.8,20.8,19.8,10.25]},{d:1.4,c:"c",t:"\u0AAA\u0ACB\u0AB0\u0AAC\u0A82\u0AA6\u0AB0\u0AAE\u0ABE\u0A82 \u0A8F\u0A95 \u0A85\u0AA0\u0AB5\u0ABE\u0AA1\u0ABF\u0AAF\u0AC1\u0A82\u0A8F\u0A95 \u0AAA\u0AC7",r:[14.8,32.55,19.8,6.33]},{d:.7,c:"k",t:"Why RajkotThe monks visit Mo",r:[14.8,51.8,19.8,7.61]},{d:1.4,c:"c",t:"\u0AB0\u0ABE\u0A9C\u0A95\u0ACB\u0A9F \u0AB6\u0ABE \u0AAE\u0ABE\u0A9F\u0AC7?\u0AAE\u0ACB\u0AB0\u0AAC\u0AC0, \u0AAD\u0ABE\u0AB5\u0AA8\u0A97\u0AB0",r:[14.8,60.91,19.8,6.33]},{d:.7,c:"k",t:"A rest house becomes an Ashr",r:[54.2,20.8,19.8,10.39]},{d:1.4,c:"c",t:"\u0A89\u0AA4\u0ABE\u0AB0\u0ACB \u0AAC\u0AA8\u0ACD\u0AAF\u0ACB \u0A86\u0AB6\u0ACD\u0AB0\u0AAE\u0AAE\u0ACB\u0AB0\u0AAC\u0AC0\u0AA8\u0ABE \u0AAE\u0AB9\u0ABE",r:[54.2,32.69,19.8,7.67]},{d:.7,c:"k",t:"Books before buildingsIt has",r:[54.2,51.8,19.8,8.93]},{d:1.4,c:"c",t:"\u0AAE\u0A95\u0ABE\u0AA8 \u0AAA\u0AB9\u0AC7\u0AB2\u0ABE\u0A82 \u0AAA\u0AC1\u0AB8\u0ACD\u0AA4\u0A95\u0ACB\u0AB9\u0A9C\u0AC0 \u0AAA\u0ACB\u0AA4\u0ABE\u0AA8",r:[54.2,62.23,19.8,7.67]}]},"5B":{w:74,h:66,dy:0,photos:[{k:"nikhilananda",t:"bd",d:.7,r:[0,20,10.5,17]},{k:"natwarsinhji",t:"bd",d:.7,r:[11.5,20,10.5,17]},{k:"madhavananda",t:"bd",d:.7,r:[24.4,20,14,17]},{k:"lukhdhirji",t:"bd",d:.7,r:[40.8,20,16,17]},{k:"vividishananda",t:"bd",d:.7,r:[59.2,20,14.6,17]}],plates:[]},"6A":{w:222,h:62,dy:0,photos:[{k:"dharmendrasinhji",t:"wal",d:1.1,r:[42.6,15.6,9.6,13.8]},{k:"ashrama1935",t:"wal",d:1.1,r:[58,31.4,16.2,13.8]},{k:"dispensary1937",t:"wal",d:1.1,r:[80,17.1,10,13.8]},{k:"gurukul1939",t:"wal",d:1.1,r:[95.8,30.4,16.2,13.8]},{k:"temple1943",t:"gold",d:1.1,r:[118.5,15.8,17.4,16.4]},{k:"swamis1966",t:"wal",d:1.1,r:[142.4,31.9,13.8,13.8]},{k:"radhakrishnan1955",t:"wal",d:1.1,r:[162,16.1,15.2,13.8]},{k:"prasad1960",t:"wal",d:1.1,r:[183,30.9,13.2,13.8]},{k:"granthamala",t:"wal",d:1.1,r:[202,16.6,12.8,13.8]}],plates:[{d:.35,c:"p",t:"DharmendrasinhjiRajkot",r:[41,31.8,8.16,2.61]},{d:.5,c:"p",t:"Ground of its ownThakore Sah",r:[41,35.2,12.8,22.52]},{d:.5,c:"p",t:"Six horses and a pictureOn m",r:[56.4,13.57,19.4,14.43]},{d:.35,c:"p",t:"The first buildings",r:[56.4,47.6,8.03,1.69]},{d:.35,c:"p",t:"The dispensary",r:[78.4,33.3,6.91,1.69]},{d:.5,c:"p",t:"Healing and harmonyA charita",r:[78.4,36.7,13.2,18.55]},{d:.5,c:"p",t:"A school for characterViveka",r:[94.2,12.57,19.4,14.43]},{d:.35,c:"p",t:"Vivekananda Gurukul",r:[94.2,46.6,9.46,1.69]},{d:.35,c:"p",t:"The temple of 1943",r:[116.2,35.3,8.38,1.69]},{d:.5,c:"p",t:"A dome risesMafatlal Gagalbh",r:[116.2,38.7,22,14.43]},{d:.5,c:"p",t:"Twenty years of Swami Bhutes",r:[140.8,11.27,17,17.23]},{d:.35,c:"p",t:"Swamis Atmasthananda and Bhu",r:[140.8,48.1,17,2.67]},{d:.35,c:"p",t:"Dr S. Radhakrishnan",r:[160.4,32.3,8.96,1.69]},{d:.5,c:"p",t:"Fifteen thousand at the libr",r:[160.4,35.7,18.4,15.89]},{d:.5,c:"p",t:"The President at the doorFiv",r:[181.4,12.93,16.4,14.57]},{d:.35,c:"p",t:"Dr Rajendra Prasad",r:[181.4,47.1,8.46,1.69]},{d:.35,c:"p",t:"The twelve volumes",r:[200.4,32.8,8.62,1.69]},{d:.5,c:"p",t:"Twelve volumes for the villa",r:[200.4,36.2,16,18.55]}]},"6L":{w:222,h:70,dy:0,photos:[{k:"dharmendrasinhji",t:"box",d:3,r:[4,45.8,13.4,18]},{k:"ashrama1935",t:"lit",d:4.6,r:[40.6,12.8,22,18]},{k:"dispensary1937",t:"box",d:3,r:[40.6,45.8,22,18]},{k:"gurukul1939",t:"box",d:3,r:[86.2,12.8,22,18]},{k:"temple1943",t:"lit",d:4.6,r:[86.2,45.8,22,18]},{k:"swamis1966",t:"box",d:3,r:[131.8,12.8,22,18]},{k:"radhakrishnan1955",t:"lit",d:4.6,r:[131.8,45.8,22,18]},{k:"prasad1960",t:"box",d:3,r:[177.4,12.8,22,18]},{k:"granthamala",t:"lit",d:4.6,r:[177.4,45.8,22,18]}],plates:[{d:.7,c:"k",t:"Ground of its ownThakore Sah",r:[19.2,45.8,16.8,10.25]},{d:1.4,c:"c",t:"\u0AAA\u0ACB\u0AA4\u0ABE\u0AA8\u0AC0 \u0AA7\u0AB0\u0AA4\u0AC0\u0AB0\u0ABE\u0A9C\u0A95\u0ACB\u0A9F\u0AA8\u0ABE \u0AA0\u0ABE\u0A95\u0ACB\u0AB0 \u0AB8\u0ABE",r:[19.2,57.55,16.8,7.67]},{d:.7,c:"k",t:"Six horses and a pictureOn m",r:[64.4,12.8,17.4,8.93]},{d:1.4,c:"c",t:"\u0A9B \u0A98\u0ACB\u0AA1\u0ABE \u0A85\u0AA8\u0AC7 \u0A8F\u0A95 \u0A9B\u0AAC\u0AC0\u0AE7\u0AEF\u0AE9\u0AEB\u0AAE\u0ABE\u0A82 \u0AB6\u0ACD\u0AB0",r:[64.4,23.23,17.4,7.67]},{d:.7,c:"k",t:"Healing and harmonyA charita",r:[64.4,45.8,17.4,8.93]},{d:1.4,c:"c",t:"\u0AB8\u0AC7\u0AB5\u0ABE \u0A85\u0AA8\u0AC7 \u0AB8\u0AAE\u0AA8\u0ACD\u0AB5\u0AAF\u0AE7\u0AEF\u0AE9\u0AED\u0AAE\u0ABE\u0A82 \u0AA7\u0AB0\u0ACD\u0AAE\u0ABE",r:[64.4,56.23,17.4,6.33]},{d:.7,c:"k",t:"A school for characterViveka",r:[110,12.8,17.4,8.93]},{d:1.4,c:"c",t:"\u0A9A\u0ABE\u0AB0\u0ABF\u0AA4\u0ACD\u0AB0\u0ACD\u0AAF \u0A98\u0AA1\u0AA4\u0AC0 \u0AB6\u0ABE\u0AB3\u0ABE\u0AB5\u0ABF\u0AB5\u0AC7\u0A95\u0ABE\u0AA8\u0A82\u0AA6",r:[110,23.23,17.4,7.67]},{d:.7,c:"k",t:"A dome risesMafatlal Gagalbh",r:[110,45.8,17.4,8.93]},{d:1.4,c:"c",t:"\u0AAE\u0A82\u0AA6\u0ABF\u0AB0\u0AA8\u0ACB \u0A98\u0AC1\u0AAE\u0ACD\u0AAE\u0A9F\u0A85\u0AAE\u0AA6\u0ABE\u0AB5\u0ABE\u0AA6\u0AA8\u0ABE \u0AB6\u0ACD\u0AB0\u0AC0",r:[110,56.23,17.4,7.67]},{d:.7,c:"k",t:"Twenty years of Swami Bhutes",r:[155.6,12.8,17.4,10.39]},{d:1.4,c:"c",t:"\u0AB8\u0ACD\u0AB5\u0ABE\u0AAE\u0AC0 \u0AAD\u0AC2\u0AA4\u0AC7\u0AB6\u0ABE\u0AA8\u0A82\u0AA6\u0AA8\u0ABE\u0A82 \u0AB5\u0AC0\u0AB8 \u0AB5\u0AB0\u0ACD\u0AB7",r:[155.6,24.69,17.4,7.67]},{d:.7,c:"k",t:"Fifteen thousand at the libr",r:[155.6,45.8,17.4,10.39]},{d:1.4,c:"c",t:"\u0AAA\u0AC1\u0AB8\u0ACD\u0AA4\u0A95\u0ABE\u0AB2\u0AAF\u0AA8\u0ACB \u0A89\u0AA4\u0ACD\u0AB8\u0AB5\u0A89\u0AAA\u0AB0\u0ABE\u0AB7\u0ACD\u0A9F\u0ACD\u0AB0\u0AAA\u0AA4",r:[155.6,57.69,17.4,6.33]},{d:.7,c:"k",t:"The President at the doorFiv",r:[201.2,12.8,17.4,9.07]},{d:1.4,c:"c",t:"\u0AB0\u0ABE\u0AB7\u0ACD\u0A9F\u0ACD\u0AB0\u0AAA\u0AA4\u0ABF\u0AA8\u0AC1\u0A82 \u0A86\u0A97\u0AAE\u0AA8\u0AAA\u0ABE\u0A82\u0A9A \u0AB5\u0AB0\u0ACD\u0AB7 ",r:[201.2,23.37,17.4,6.33]},{d:.7,c:"k",t:"Twelve volumes for the villa",r:[201.2,45.8,17.4,10.39]},{d:1.4,c:"c",t:"\u0A97\u0ABE\u0AAE\u0AA1\u0ABE\u0A82\u0A93 \u0AAE\u0ABE\u0A9F\u0AC7 \u0AAC\u0ABE\u0AB0 \u0A97\u0ACD\u0AB0\u0A82\u0AA5\u0AB8\u0ACD\u0AB5\u0ABE\u0AAE\u0AC0",r:[201.2,57.69,17.4,7.67]}]},"6B":{w:222,h:50,dy:0,photos:[{k:"dharmendrasinhji",t:"bd",d:.7,r:[36,4,14.4,16]},{k:"ashrama1935",t:"bd",d:.7,r:[52.8,4,24,16]},{k:"dispensary1937",t:"bd",d:.7,r:[79.2,4,15,16]},{k:"gurukul1939",t:"bd",d:.7,r:[96.6,4,22,16]},{k:"temple1943",t:"bd",d:.7,r:[121,4,22,16]},{k:"radhakrishnan1955",t:"bd",d:.7,r:[145.4,4,15.5,16]},{k:"library1955",t:"bd",d:.7,r:[161.9,4,15.5,16]},{k:"prasad1960",t:"bd",d:.7,r:[179.8,4,17,16]},{k:"granthamala",t:"bd",d:.7,r:[199.2,4,17,16]}],plates:[]},"13A":{w:92,h:66,dy:0,photos:[{k:"todo-jyot",t:"wal",d:1.1,r:[1.6,29,19.8,14.4]},{k:"todo-van",t:"wal",d:1.1,r:[30.6,42.4,19.8,14.4]},{k:"map2",t:"gold",d:1.1,r:[60.3,23.7,29.4,23]}],plates:[{d:.35,c:"p",t:"The first issue",r:[0,45.8,6.32,1.69]},{d:.5,c:"p",t:"A monthly of its ownSri Rama",r:[0,49.2,23,11.79]},{d:.5,c:"p",t:"Doctors on SundaysEvery Sund",r:[29,27.21,23,11.79]},{d:.35,c:"p",t:"The Sunday medical van",r:[29,59.2,10.43,1.69]},{d:.35,c:"p",t:"Rajkot and its first two off",r:[58,49.8,13.07,1.69]},{d:.5,c:"p",t:"Two houses become centresThe",r:[58,53.2,34,10.39]}]},"13L":{w:92,h:74,dy:0,photos:[{k:"todo-jyot",t:"box",d:2.6,r:[0,13.8,23.4,16.6]},{k:"todo-van",t:"box",d:2.6,r:[47.6,13.8,23.4,16.6]},{k:"map2lit",t:"lit",d:3,r:[0,42.8,38.2,28]},{k:"limbdi",t:"box",d:2.6,r:[65.8,42.8,26.2,11.8]},{k:"porbandar",t:"box",d:2.6,r:[65.8,58.29,26.2,11.8]}],plates:[{d:.7,c:"k",t:"A monthly of its ownSri Rama",r:[25.2,13.8,19.2,7.61]},{d:1.4,c:"c",t:"\u0AAA\u0ACB\u0AA4\u0ABE\u0AA8\u0AC1\u0A82 \u0AAE\u0ABE\u0AB8\u0ABF\u0A95\u0A97\u0AC1\u0A9C\u0AB0\u0ABE\u0AA4\u0AC0 \u0AAE\u0ABE\u0AB8\u0ABF\u0A95 \u2018",r:[25.2,22.91,19.2,6.33]},{d:.7,c:"k",t:"Doctors on SundaysEvery Sund",r:[72.8,13.8,19.2,7.61]},{d:1.4,c:"c",t:"\u0AB0\u0AB5\u0ABF\u0AB5\u0ABE\u0AB0\u0AA8\u0ABE \u0AA1\u0AC9\u0A95\u0ACD\u0A9F\u0AB0\u0ACB\u0AA6\u0AB0 \u0AB0\u0AB5\u0ABF\u0AB5\u0ABE\u0AB0\u0AC7 \u0AA1",r:[72.8,22.91,19.2,6.33]},{d:.7,c:"k",t:"Two houses become centresThe",r:[40,42.8,24,7.61]},{d:1.4,c:"c",t:"\u0AAC\u0AC7 \u0A98\u0AB0 \u0AAC\u0AA8\u0ACD\u0AAF\u0ABE\u0A82 \u0AAC\u0AC7 \u0A95\u0AC7\u0AA8\u0ACD\u0AA6\u0ACD\u0AB0\u0AB2\u0AC0\u0A82\u0AAC\u0AA1",r:[40,51.91,24,6.33]}]},"13B":{w:92,h:66,dy:0,photos:[{k:"todo-jyot",t:"bd",d:.7,r:[0,16,21,14]},{k:"todo-van",t:"bd",d:.7,r:[23.6,16,21,14]}],plates:[]},"14A":{w:64,h:66,dy:0,photos:[{k:"drawing1971",t:"gold",d:1.1,r:[2.3,24.9,30.4,20.8]},{k:"procession1979",t:"wal",d:1.1,r:[41.6,33.65,20.8,16.2]}],plates:[{d:.35,c:"p",t:"The architect\u2019s drawing, 197",r:[0,48.8,11.8,1.69]},{d:.5,c:"p",t:"The temple opensIn April 197",r:[0,52.2,35,8.93]},{d:.35,c:"p",t:"The procession, April 1979",r:[40,52.25,11.04,1.69]}]},"14L":{w:64,h:74,dy:0,photos:[{k:"drawing1971",t:"lit",d:4.4,r:[0,20.8,38,25]},{k:"procession1979",t:"box",d:3,r:[0,49.49,38,19]},{k:"relics1979",t:"box",d:2.6,r:[39.8,49.49,24.2,19]}],plates:[{d:.7,c:"k",t:"The temple opensIn April 197",r:[39.8,20.8,24.2,7.61]},{d:1.4,c:"c",t:"\u0AA8\u0AB5\u0AC1\u0A82 \u0AAE\u0A82\u0AA6\u0ABF\u0AB0 \u0A96\u0AC1\u0AB2\u0ACD\u0AAF\u0AC1\u0A82\u0A8F\u0AAA\u0ACD\u0AB0\u0ABF\u0AB2 \u0AE7\u0AEF\u0AED",r:[39.8,29.91,24.2,6.33]}]},"14B":{w:64,h:66,dy:0,photos:[],plates:[]},"15A":{w:81,h:66,dy:0,photos:[{k:"todo-kalam",t:"wal",d:1.1,r:[1.6,43.4,17.8,13.2]},{k:"kheda2005",t:"gold",d:1.1,r:[27.3,25.3,28.4,20.4]}],plates:[{d:.5,c:"p",t:"Dr Kalam looks upBefore a ni",r:[0,25.57,21,14.43]},{d:.35,c:"p",t:"Dr A. P. J. Abdul Kalam",r:[0,59,9.67,1.69]},{d:.35,c:"p",t:"Relief in Kheda, 2005",r:[25,48.8,9.3,1.69]},{d:.5,c:"p",t:"When the water roseIn the fl",r:[25,52.2,33,7.61]},{d:.5,c:"p",t:"Eyes, hands and mindsVIVEC o",r:[62,49.2,19,13.11]}]},"15L":{w:81,h:74,dy:0,photos:[{k:"todo-kalam",t:"box",d:2.6,r:[0,20.8,17,13]},{k:"todo-care",t:"box",d:2.6,r:[0,51.8,17,13]},{k:"kheda2005",t:"lit",d:3,r:[38,20.8,43,25]}],plates:[{d:.7,c:"k",t:"Dr Kalam looks upBefore a ni",r:[18.8,20.8,14.8,10.25]},{d:1.4,c:"c",t:"\u0AA1\u0AC9. \u0A95\u0AB2\u0ABE\u0AAE\u0AA8\u0AC0 \u0AA8\u0A9C\u0AB0\u0AC7\u0AB8\u0ACD\u0AB5\u0ABE\u0AAE\u0AC0 \u0AB5\u0ABF\u0AB5\u0AC7\u0A95\u0ABE",r:[18.8,32.55,14.8,7.67]},{d:.7,c:"k",t:"Eyes, hands and mindsVIVEC o",r:[18.8,51.8,14.8,10.39]},{d:1.4,c:"c",t:"\u0AB6\u0ABF\u0A95\u0ACD\u0AB7\u0AA3 \u0A85\u0AA8\u0AC7 \u0AB8\u0ABE\u0AB0\u0AB5\u0ABE\u0AB0\u0AAE\u0AC2\u0AB2\u0ACD\u0AAF \u0AB6\u0ABF\u0A95\u0ACD\u0AB7",r:[18.8,63.69,14.8,7.67]},{d:.7,c:"k",t:"When the water roseIn the fl",r:[38,49.49,20.6,7.61]},{d:1.4,c:"c",t:"\u0AAA\u0AC2\u0AB0\u0AA8\u0ABE \u0AA6\u0ABF\u0AB5\u0AB8\u0ACB\u0AAE\u0ABE\u0A82\u0AE8\u0AE6\u0AE6\u0AEB\u0AA8\u0ABE \u0AAA\u0AC2\u0AB0\u0AAE\u0ABE\u0A82 ",r:[59.9,49.49,20.6,6.33]},{d:1.4,c:"c",t:"121villages\u0A97\u0ABE\u0AAE\u0AA1\u0ABE\u0A8295,401food ",r:[38,58.6,43,10.25]}]},"15B":{w:81,h:66,dy:0,photos:[{k:"todo-kalam",t:"bd",d:.7,r:[0,20,22,17]},{k:"kheda2005",t:"bd",d:.7,r:[24.6,20,29,17]},{k:"todo-care",t:"bd",d:.7,r:[56.2,20,22,17]}],plates:[]},"18A":{w:89,h:66,dy:0,photos:[{k:"todo-youth",t:"wal",d:1.1,r:[1.6,28.4,20.8,15]},{k:"today",t:"gold",d:1.1,r:[49.5,30.89,23.4,18.8]},{k:"head-nikhileshwarananda",t:"wal",d:1.1,r:[79.4,38.9,7.8,9.8]}],plates:[{d:.35,c:"p",t:"Youth convention",r:[0,45.8,7.82,1.69]},{d:.5,c:"p",t:"Three thousand young voicesY",r:[0,49.2,24,13.11]},{d:.5,c:"p",t:"Into the schoolsIn seventeen",r:[26.6,49.2,18,13.11]},{d:.35,c:"p",t:"The Ashrama today\u0A86\u0A9C\u0AA8\u0ACB \u0A86\u0AB6\u0ACD\u0AB0\u0AAE",r:[47.2,52.79,8.48,2.61]},{d:.35,c:"p",t:"Swami NikhileshwaranandaHead",r:[77.8,51.1,11,3.59]}]},"18L":{w:89,h:74,dy:0,photos:[{k:"todo-youth",t:"box",d:3,r:[0,24.4,24,17]},{k:"today",t:"lit",d:4.6,r:[53.4,20.8,35.6,26]},{k:"head-nikhileshwarananda",t:"box",d:3,r:[53.4,48.3,16.9,18]}],plates:[{d:.7,c:"k",t:"Three thousand young voicesY",r:[25.8,24.4,23.4,7.61]},{d:1.4,c:"c",t:"\u0AA4\u0ACD\u0AB0\u0AA3 \u0AB9\u0A9C\u0ABE\u0AB0 \u0AAF\u0AC1\u0AB5\u0ABE\u0AA8\u0ACB\u0AB8\u0ACD\u0AB5\u0ABE\u0AAE\u0AC0 \u0AB5\u0ABF\u0AB5\u0AC7\u0A95",r:[25.8,33.51,23.4,6.33]},{d:1.4,c:"k",t:"125programmes\u0A95\u0ABE\u0AB0\u0ACD\u0AAF\u0A95\u0ACD\u0AB0\u0AAE23,224",r:[0,52.8,24,19.5]},{d:.7,c:"k",t:"Into the schoolsIn seventeen",r:[25.8,52.8,23.4,7.61]},{d:1.4,c:"c",t:"\u0AB6\u0ABE\u0AB3\u0ABE\u0A93 \u0AB8\u0AC1\u0AA7\u0AC0\u0AB8\u0AA4\u0ACD\u0AA4\u0AB0 \u0AA6\u0ABF\u0AB5\u0AB8\u0AAE\u0ABE\u0A82 \u0AE7\u0AE8\u0AEB ",r:[25.8,61.91,23.4,6.33]},{d:1.4,c:"c",t:"Swami NikhileshwaranandaHead",r:[72.1,48.3,16.9,6.44]}]},"18B":{w:89,h:66,dy:0,photos:[{k:"today",t:"bd",d:.7,r:[53,20,35.4,25]}],plates:[]},"19A":{w:133,h:66,dy:0,photos:[{k:"todo-faiths",t:"wal",d:1.1,r:[26.3,42.4,20.8,14.8]},{k:"todo-quiet",t:"gold",d:1.1,r:[54.7,28.3,23.4,16.4]},{k:"todo-rath",t:"wal",d:1.1,r:[85.7,42.4,20.8,14.8]}],plates:[{d:.5,c:"p",t:"When the doors were shutDuri",r:[0,49.2,21,13.11]},{d:.5,c:"p",t:"Many faiths, one tablePeople",r:[24.7,27.21,24,11.79]},{d:.35,c:"p",t:"Harmony of religions confere",r:[24.7,59.6,13.69,1.69]},{d:.35,c:"p",t:"Swami Bhuteshananda Meditati",r:[52.4,47.8,15.95,1.69]},{d:.5,c:"p",t:"A quiet roomSwami Bhuteshana",r:[52.4,51.2,28,8.93]},{d:.5,c:"p",t:"Books on wheelsVivek Rath, a",r:[84.1,27.21,24,11.79]},{d:.35,c:"p",t:"Vivek Rath",r:[84.1,59.6,5.21,1.69]},{d:.5,c:"p",t:"The next hundredOn 5 March 2",r:[111.8,31.35,21,23.31]}]},"19L":{w:133,h:74,dy:0,photos:[{k:"todo-faiths",t:"box",d:3,r:[0,52.8,22.6,16.4]},{k:"todo-quiet",t:"box",d:3,r:[46.8,20.8,22.6,16.4]},{k:"todo-rath",t:"box",d:3,r:[46.8,52.8,22.6,16.4]},{k:"temple-line",t:"lit",d:4.6,r:[93.4,20.8,39.6,25]}],plates:[{d:1.4,c:"c",t:"1,572ration kits\u0AB0\u0ABE\u0AB6\u0AA8 \u0A95\u0ABF\u0A9F252d",r:[0,20.8,22.6,19.5]},{d:.7,c:"k",t:"When the doors were shutDuri",r:[24.4,20.8,18,9.07]},{d:1.4,c:"c",t:"\u0A9C\u0ACD\u0AAF\u0ABE\u0AB0\u0AC7 \u0AA6\u0AB0\u0AB5\u0ABE\u0A9C\u0ABE \u0AAC\u0A82\u0AA7 \u0AB9\u0AA4\u0ABE\u0A95\u0ACB\u0AB5\u0ABF\u0AA1\u0AA8\u0ABE",r:[24.4,31.37,18,7.67]},{d:.7,c:"k",t:"Many faiths, one tablePeople",r:[24.4,52.8,18,7.61]},{d:1.4,c:"c",t:"\u0A85\u0AA8\u0AC7\u0A95 \u0AA7\u0AB0\u0ACD\u0AAE, \u0A8F\u0A95 \u0AAE\u0A82\u0A9A\u0AB6\u0ABE\u0A82\u0AA4\u0ABF \u0A85\u0AA8\u0AC7 \u0AB8",r:[24.4,61.91,18,6.33]},{d:.7,c:"k",t:"A quiet roomSwami Bhuteshana",r:[71.2,20.8,18,7.61]},{d:1.4,c:"c",t:"\u0AB6\u0ABE\u0A82\u0AA4 \u0A93\u0AB0\u0AA1\u0ACB\u0AB8\u0ACD\u0AB5\u0ABE\u0AAE\u0AC0 \u0AAD\u0AC2\u0AA4\u0AC7\u0AB6\u0ABE\u0AA8\u0A82\u0AA6 \u0AA7\u0ACD",r:[71.2,29.91,18,6.33]},{d:.7,c:"k",t:"Books on wheelsVivek Rath, a",r:[71.2,52.8,18,7.61]},{d:1.4,c:"c",t:"\u0AAA\u0AC8\u0AA1\u0ABE\u0A82 \u0AAA\u0AB0 \u0AAA\u0AC1\u0AB8\u0ACD\u0AA4\u0A95\u0ACB\u0AB9\u0AB0\u0AA4\u0ACB-\u0AAB\u0AB0\u0AA4\u0ACB \u0AAA\u0AC1",r:[71.2,61.91,18,6.33]},{d:.7,c:"k",t:"The next hundredOn 5 March 2",r:[93.4,47.3,39.6,9.31]},{d:1.4,c:"c",t:"\u0AB9\u0AB5\u0AC7 \u0AAA\u0A9B\u0AC0\u0AA8\u0ABE\u0A82 \u0AB8\u0ACB \u0AB5\u0AB0\u0ACD\u0AB7\u0AEB \u0AAE\u0ABE\u0AB0\u0ACD\u0A9A \u0AE8\u0AE6",r:[93.4,57.91,39.6,9.36]}]},"19B":{w:133,h:66,dy:0,photos:[{k:"todo-kits",t:"bd",d:.7,r:[0,20,22,16]},{k:"todo-faiths",t:"bd",d:.7,r:[24.2,20,22,16]},{k:"todo-quiet",t:"bd",d:.7,r:[48.4,20,22,16]},{k:"todo-rath",t:"bd",d:.7,r:[72.6,20,22,16]}],plates:[]},"11aA":{w:46,h:66,dy:0,photos:[{k:"foundation1971",t:"gold",d:1.1,r:[2.3,24.7,33.4,21]}],plates:[{d:.35,c:"p",t:"The foundation stone, August",r:[0,48.8,13.95,1.69]},{d:.5,c:"p",t:"The first stoneThe old templ",r:[0,52.2,38,7.61]}]},"11aL":{w:46,h:74,dy:0,photos:[{k:"foundation1971",t:"lit",d:4.4,r:[0,30.8,28.4,22]}],plates:[{d:.7,c:"k",t:"The first stoneThe old templ",r:[30.2,30.8,15.8,8.93]},{d:1.4,c:"c",t:"\u0AAA\u0AB9\u0AC7\u0AB2\u0AC0 \u0AB6\u0ABF\u0AB2\u0ABE\u0A9C\u0AC2\u0AA8\u0AC1\u0A82 \u0AAE\u0A82\u0AA6\u0ABF\u0AB0 \u0AA8\u0ABE\u0AA8\u0AC1\u0A82 ",r:[30.2,41.23,15.8,7.67]}]},"11aB":{w:46,h:66,dy:0,photos:[{k:"foundation1971",t:"bd",d:.7,r:[0,22,38,21]}],plates:[]},"11bA":{w:59,h:66,dy:0,photos:[{k:"limbdi",t:"gold",d:1.1,r:[2.3,26.3,23.4,16.4]},{k:"porbandar",t:"wal",d:1.1,r:[32.6,40.4,24.8,17.8]}],plates:[{d:.35,c:"p",t:"The Durbar Hall, Limbdi",r:[0,45.8,10.59,1.69]},{d:.5,c:"p",t:"The hall where he stayedThe ",r:[0,49.2,28,13.03]},{d:.5,c:"p",t:"The man who rememberedIn Por",r:[31,23.97,28,13.03]},{d:.35,c:"p",t:"The memorial in Porbandar",r:[31,60.6,11.76,1.69]}]},"11bL":{w:59,h:74,dy:0,photos:[{k:"limbdi",t:"lit",d:4.4,r:[0,20.8,32,18.4]},{k:"porbandar",t:"box",d:3,r:[27,51.8,32,18.4]}],plates:[{d:.7,c:"k",t:"The hall where he stayedThe ",r:[33.8,20.8,25.2,7.61]},{d:1.4,c:"c",t:"\u0A9C\u0ACD\u0AAF\u0ABE\u0A82 \u0AA4\u0AC7\u0A93 \u0AB0\u0ACB\u0A95\u0ABE\u0AAF\u0ABE \u0AB9\u0AA4\u0ABE\u0AB2\u0AC0\u0A82\u0AAC\u0AA1\u0AC0\u0AA8\u0ABE",r:[33.8,29.91,25.2,6.33]},{d:.7,c:"k",t:"The man who rememberedIn Por",r:[0,51.8,25.2,8.93]},{d:1.4,c:"c",t:"\u0A9C\u0AC7\u0AAE\u0AA8\u0AC7 \u0AAF\u0ABE\u0AA6 \u0AB9\u0AA4\u0AC1\u0A82\u0AAA\u0ACB\u0AB0\u0AAC\u0A82\u0AA6\u0AB0\u0AAE\u0ABE\u0A82 \u0AB8\u0A82\u0AA8",r:[0,62.23,25.2,6.33]}]},"11bB":{w:59,h:66,dy:0,photos:[{k:"limbdi",t:"bd",d:.7,r:[0,20,27.6,18]},{k:"porbandar",t:"bd",d:.7,r:[30.2,20,27.6,18]}],plates:[]},"11cA":{w:40,h:66,dy:0,photos:[{k:"morbi1979",t:"wal",d:1.1,r:[1.6,20.91,15.4,10.2]},{k:"junagadh1983",t:"wal",d:1.1,r:[23,20.91,15.4,10.2]},{k:"kutch1986",t:"wal",d:1.1,r:[1.6,38.2,15.4,10.2]},{k:"jamnagar1998",t:"wal",d:1.1,r:[23,38.2,15.4,10.2]}],plates:[{d:.35,c:"p",t:"Morbi, 1979",r:[0,33.41,5.5,1.69]},{d:.35,c:"p",t:"Junagadh, 1983",r:[21.4,33.41,6.77,1.69]},{d:.35,c:"p",t:"Kutch, 1986",r:[0,50.8,5.49,1.69]},{d:.35,c:"p",t:"Jamnagar district, 1998",r:[21.4,50.8,9.68,1.69]},{d:.5,c:"p",t:"Homes after the stormAfter f",r:[0,54.4,40,6.3]}]},"11cL":{w:40,h:74,dy:0,photos:[{k:"morbi1979",t:"lit",d:4,r:[0,20.8,19.1,13]},{k:"junagadh1983",t:"box",d:2.6,r:[20.9,20.8,19.1,13]},{k:"kutch1986",t:"box",d:2.6,r:[0,36.69,19.1,13]},{k:"jamnagar1998",t:"box",d:4,r:[20.9,36.69,19.1,13]}],plates:[{d:.7,c:"k",t:"Homes after the stormAfter f",r:[0,52.57,19.1,7.61]},{d:1.4,c:"c",t:"\u0A86\u0AAB\u0AA4 \u0AAA\u0A9B\u0AC0 \u0A98\u0AB0\u0AAA\u0AC2\u0AB0, \u0AAD\u0AC2\u0A95\u0A82\u0AAA \u0A85\u0AA8\u0AC7 \u0AB5\u0ABE\u0AB5",r:[20.4,52.57,19.1,5]}]},"11cB":{w:40,h:66,dy:0,photos:[{k:"morbi1979",t:"bd",d:.7,r:[0,17,18.6,12.2]},{k:"kutch1986",t:"bd",d:.7,r:[0,31.69,18.6,12.2]},{k:"junagadh1983",t:"bd",d:.7,r:[20.2,17,18.6,12.2]},{k:"jamnagar1998",t:"bd",d:.7,r:[20.2,31.69,18.6,12.2]}],plates:[]},titlesubA:{w:80,h:6,dy:0,photos:[],plates:[]},titlesubL:{w:80,h:6,dy:0,photos:[],plates:[]},titlesubB:{w:80,h:6,dy:0,photos:[],plates:[]},conceptA:{w:34,h:60,dy:0,photos:[],plates:[]},conceptL:{w:34,h:60,dy:0,photos:[],plates:[]},conceptB:{w:34,h:60,dy:0,photos:[],plates:[]},thanksA:{w:34,h:60,dy:0,photos:[],plates:[]},thanksL:{w:34,h:60,dy:0,photos:[],plates:[]},thanksB:{w:34,h:60,dy:0,photos:[],plates:[]},sign2A:{w:48,h:7,dy:0,photos:[],plates:[]},sign2L:{w:48,h:7,dy:0,photos:[],plates:[]},sign2B:{w:48,h:7,dy:0,photos:[],plates:[]},sign3A:{w:90,h:16,dy:0,photos:[],plates:[]},sign3L:{w:90,h:16,dy:0,photos:[],plates:[]},sign3B:{w:90,h:16,dy:0,photos:[],plates:[]},sign4A:{w:90,h:16,dy:0,photos:[],plates:[]},sign4L:{w:90,h:16,dy:0,photos:[],plates:[]},sign4B:{w:90,h:16,dy:0,photos:[],plates:[]},fundA:{w:36,h:54,dy:0,photos:[],plates:[]},screen86A:{w:75,h:42.2,dy:0,photos:[],plates:[]},screenV1A:{w:26,h:46.2,dy:0,photos:[],plates:[]},screenV2A:{w:26,h:46.2,dy:0,photos:[],plates:[]},spinesA:{w:24,h:9,dy:0,photos:[],plates:[]},bookA:{w:16,h:11,dy:0,photos:[],plates:[]},exitA:{w:14,h:6,dy:0,photos:[],plates:[]},cap1A:{w:7,h:10,dy:0,photos:[],plates:[]},cap8A:{w:7,h:10,dy:0,photos:[],plates:[]},cap9A:{w:7,h:10,dy:0,photos:[],plates:[]},cap10A:{w:7,h:10,dy:0,photos:[],plates:[]},cap12A:{w:7,h:10,dy:0,photos:[],plates:[]},cap17A:{w:7,h:10,dy:0,photos:[],plates:[]}}};var Dd=["tex/11aA.webp","tex/11aB.webp","tex/11aL.webp","tex/11bA.webp","tex/11bB.webp","tex/11bL.webp","tex/11cA.webp","tex/11cB.webp","tex/11cL.webp","tex/13A.webp","tex/13B.webp","tex/13L.webp","tex/14A.webp","tex/14B.webp","tex/14L.webp","tex/15A.webp","tex/15B.webp","tex/15L.webp","tex/18A.webp","tex/18B.webp","tex/18L.webp","tex/19A.webp","tex/19B.webp","tex/19L.webp","tex/4A.webp","tex/4B.webp","tex/4L.webp","tex/5A.webp","tex/5B.webp","tex/5L.webp","tex/6A.webp","tex/6B.webp","tex/6L.webp","tex/conceptA.webp","tex/conceptB.webp","tex/conceptL.webp","tex/fundA.webp","tex/sign2A.webp","tex/sign2B.webp","tex/sign2L.webp","tex/sign3A.webp","tex/sign3B.webp","tex/sign3L.webp","tex/sign4A.webp","tex/sign4B.webp","tex/sign4L.webp","tex/thanksA.webp","tex/thanksB.webp","tex/thanksL.webp","tex/titlesubA.webp","tex/titlesubB.webp","tex/titlesubL.webp","tex/g1A.webp","tex/g1B.webp","tex/g2A.webp","tex/g2B.webp","tex/g3A.webp","tex/g3B.webp","tex/g4A.webp","tex/g4B.webp"];var Mi=[{id:"top",n:"z",neg:"",pos:"in",q:[[4.5,0,44.5,9,0],[116,0,165,9,0],[235,0,284.5,9,0],[355,0,406.2,9,0],[477.7,0,644.7,9,0],[644.7,-1.5,648.7,9,0],[14,9,27.5,20.5,0],[133.5,9,147.5,21,0],[253.5,9,267,20.5,0],[372.5,9,389.2,20,0],[44.5,0,116,9,0],[165,0,235,9,0],[284.5,0,355,9,0],[406.2,0,477.7,9,0],[147.5,9,372.5,20.5,0],[372.3,9,374.7,20.4,0]]},{id:"top-room",n:"z",neg:"",pos:"",q:[[644.7,-10.5,660.2,-1.5,0],[699.7,-10.5,754.7,-1.5,0],[783.7,-10.5,797.7,-1.5,0],[734.7,-1.5,745.7,7.5,0],[660.2,-10.5,699.7,-1.5,0],[754.7,-10.5,783.7,-1.5,0]]},{id:"left",n:"x",neg:"",pos:"in",q:[[4.5,9,14,23,0],[4.5,71.7,10,386.7,0],[4.5,23,10,71.7,90]]},{id:"bottom",n:"z",neg:"in",pos:"",q:[[10,381.2,301.2,386.7,0],[349.2,381.2,373.2,386.7,0],[373.2,379.4,382.2,386.7,0],[496.7,377.4,500.7,386.7,0],[382.2,379.4,434.2,386.7,0],[434.2,375.4,450.2,386.7,0],[500.7,382.5,642.7,386.7,0],[500.7,377.4,504.7,382.5,0],[642.7,377.4,652.7,386.7,0],[699.7,377.4,739.7,386.7,0],[382.2,371.4,450.2,375.4,0],[450.2,371.4,496.7,375.4,90],[301.2,381.2,349.2,386.7,90],[450.2,380,496.7,386.7,90],[652.7,377.4,699.7,386.7,90],[450.2,371.4,496.7,375.4,0],[495.7,375.4,496.7,380,0],[450.2,375.4,495.7,380,90]]},{id:"z4-right",n:"x",neg:"in",pos:"",q:[[735.7,229,739.7,377.4,0]]},{id:"z4-room",n:"x",neg:"in",pos:"",q:[[735.7,183,739.7,190,0],[735.7,190,739.7,229,90],[735.7,190,739.7,229,0]]},{id:"room-bottom",n:"z",neg:"",pos:"",q:[[739.7,229,797.7,233,0]]},{id:"room-right",n:"x",neg:"",pos:"",q:[[788.7,-1.5,797.7,24.5,0],[788.7,96,797.7,144.5,0],[784.7,113,788.7,123.5,0],[788.7,216,797.7,229,0],[788.7,24.5,797.7,96,0],[788.7,144.5,797.7,216,0]]},{id:"z1-z2",n:"x",neg:"in",pos:"in",q:[[140.5,21,145.5,62.4,0],[140.5,110.4,145.5,151.7,0],[140.5,62.4,145.5,110.4,90]]},{id:"z2-z3",n:"x",neg:"in",pos:"in",q:[[374.5,20,382.2,62.4,0],[374.5,110.4,382.2,152,0],[382.2,151,392.2,152,0],[374.5,62.4,382.2,110.4,90]]},{id:"hall-z3",n:"x",neg:"",pos:"in",q:[[373.2,180,382.2,379.4,0],[382.2,274.5,386.7,285.5,0]]},{id:"galleries-hall",n:"z",neg:"in",pos:"",q:[[30.3,176.5,132.8,180.5,0],[149.3,176.5,253.5,180.5,0],[253.5,151.5,270.5,180.5,0],[270.5,176.5,373.4,180.5,0]]},{id:"z3-right-a",n:"x",neg:"in",pos:"",q:[[496.7,9,500.7,60,0],[493.7,152.5,496.7,181.5,0],[496.7,60,500.7,90,90],[496.7,60,500.7,90,0],[496.7,90,500.7,181.5,0]]},{id:"z3-right-b",n:"x",neg:"in",pos:"in",q:[[496.7,181.5,500.7,225.5,0],[496.7,273.5,500.7,377.4,0],[500.7,273.5,505.7,283.5,0],[496.7,225.5,500.7,273.5,90]]},{id:"z4-top",n:"z",neg:"",pos:"in",q:[[500.7,179,598.7,183,0],[613.2,159,630.2,183,0],[630.2,179,739.7,183,0],[598.7,179,613.2,183,0]]},{id:"toilet-room",n:"x",neg:"",pos:"",q:[[644.7,9,648.7,60.5,0],[644.7,90,648.7,155,0],[644.7,60.5,648.7,90,90]]},{id:"room-column",n:"x",neg:"",pos:"",q:[[735.2,113,745.7,132.5,0]]},{id:"z4-shaft",n:"z",neg:"",pos:"",q:[[594.7,155,598.7,179,0],[598.7,155,648.7,159,0]]},{id:"column-left",n:"z",neg:"in",pos:"in",q:[[10,151.2,30.3,180.5,0]],join:[2,11]},{id:"column-1-2",n:"z",neg:"in",pos:"in",q:[[132.8,151.7,149.3,180.5,0]],join:[8,11]},{id:"column-2-3",n:"x",neg:"in",pos:"in",q:[[372.2,152,392.2,180,0]],join:[9,11,10]}];var Fd={A:"A-1-The-Movement",L:"L-2-Along-the-panel",B:"B-3-Expansion"},Ud=[,["Zone 1, The Movement, 1891\u20131931","#b5392b"],["Zone 2, Early History, 1931\u20131971","#5a2476"],["Zone 3, Expansion, 1971\u20132010","#1d278f"],["Zone 4, Outreach, 2010\u2013present","#155a50"]],Nd=n=>({3:n,7:n}),We=(n,t,e,i,s,r,a)=>({z:Ud[n][0],c:Ud[n][1],h:t,t:e,cam:i,at:s,art:r,v:a}),Xe=[We(1,"The title wall","The doorway to the next room sits under the title. The concept note is on its left and the thanks on its right.",[20,84,140,87,.13],[140,86],["concept","thanks"],Nd({t:"The title, the years and a short note stand left of the door, at eye level. The acknowledgements are on the right."})),We(1,"The wandering monk","Swami Vivekananda comes to Gujarat in 1891 and visits sixteen places. The map shows where, and the portraits show who received him.",[82,70,82,176],[82,176],["4"]),We(1,"A rest house becomes an Ashrama","Rajkot is the most central town, so Rajkot it is. The Maharaja of Morbi lends his old rest house, and the Ashrama opens in 1927.",[100,112,10,112],[10,112],["5"]),We(1,"Painting 1","A soft spotlight on the painting, with a short description and a QR code beside it. The picture is a stand-in for now.",[90,96,92,9],[92,9]),We(2,"One single panel","Early History sits on one long panel on the left wall: land, a home, healing, learning, worship, guidance and books.",[214,112,214,20],[214,20],["6"],{L:{t:"One long panel in layers. Black plates speak English, purple plates speak Gujarati, and the backlit picture leads each part."},B:{t:"One long panel. Below it runs the brass line that leads visitors through all four rooms."}}),We(2,"The centre of the room","A glass case with the twelve Gujarati volumes of Swami Vivekananda\u2019s works and the Ashrama\u2019s first book, Ramnam Sankirtan. The objects shown are stand-ins.",[318,122,262,90,-.2],[258,88],null,{B:{t:"An oak bench in the middle of the room, facing the long panel and the two paintings."}}),We(2,"Paintings 2 and 3","Two large paintings face the long panel, each with its own spotlight, short description and QR code.",[262,46,262,165],[262,165]),We(3,"A larger temple","The old temple has grown too small. The first stone of a new one is laid in August 1971.",[410,62,497,60],[497,40],["11a","11b"]),We(3,"After the storm","After floods, an earthquake and a cyclone, whole new settlements are built.",[414,198,497,202],[497,202],["11c"],Nd({cam:[458,131,382,131],at:[382,131]})),We(3,"New centres","The house in Limbdi and the house in Porbandar, where Swami Vivekananda had stayed, become centres of the Ramakrishna Mission.",[436,353,497,331],[497,322],["13"]),We(3,"The temple model","A model of the temple in a glass case. The path runs clockwise around it.",[452,222,440,306,-.1],[440,306]),We(3,"The temple opens","More than 150 monks and 3,000 devotees walk through Rajkot in procession in April 1979.",[402,288,417,386],[416,384],["14"]),We(3,"When the water rose","In the floods of 2005, relief reaches 121 villages with 95,401 food packets and 7,462 family kits.",[450,258,383,326],[383,330],["15"]),We(4,"Outreach","Young people, schools, relief in the pandemic, harmony of religions, a quiet room and books on wheels.",[596,262,536,352],[504,340],["18","19"]),We(4,"The touchscreen","An 86-inch touchscreen, left blank for now. What it shows is still to be decided.",[674,268,674,184],[674,184]),We(4,"Two vertical screens","Two tall screens, left blank for now. What they show is still to be decided.",[664,290,736,292],[736,292]),We(4,"Help the cause","The last stop before the exit: a graphic panel with a small QR code for giving. The code is a sample until the Ashrama gives its own link.",[630,338,736,355],[736,355],["fund"],{3:{},B:{cam:[664,350,736,355],t:"The last stop before the exit. On the frame, visitors hang a card with a wish for the next hundred years. The QR code is a sample."}})],lh=[["1-The-Movement","The Movement"],["1-Title-wall","Title wall"],["2-Along-the-panel","Along the panel"],["2-Early-History","Early History"],["2-Paintings","Paintings"],["3-Expansion","Expansion"],["3-Temple-model","Temple model"],["4-Outreach","Outreach"],["4-Screens","Screens"]],Od=7,ds=[["A","","The first one. Four rooms in four deep colours, with every picture in a frame."],["L","","Dark walls with glowing panels at different depths."],["B","iteration-3/","Light rooms with a panelled lower wall. Its brass edge runs as one line from the entrance to the exit, and nothing is framed.",{floor:["#a64b26","#69296d","#24395f","#7d6a45"],ink:["#fff6e4","#fff6e4","#fff6e4","#fff6e4"],ui:["#a64b26","#69296d","#24395f","#7d6a45"],cover:"B-3-Expansion"}],["A","iteration-2/","The framed rooms again. Now one large picture leads each wall and the rest step around it."],["L","iteration-2/","The glowing panels again. Now one large panel leads each wall, with its text in front."],["B","iteration-2/","The light rooms again. Now the pictures grow where the story matters most."],["A","iteration-7/","The framed rooms in four colours with a meaning: ochre for the wandering monk, lotus purple for devotion, indigo for the years of growth, khaki for service. Thin brown frames, and the paintings hang without any.",{floor:["#a64b26","#69296d","#24395f","#a08a62"],ink:["#fff6e4","#fff6e4","#fff6e4","#2a1f0e"],ui:["#a64b26","#69296d","#24395f","#7d6a45"],cover:"A-1-Title-wall"}],["A","iteration-8/","The same rooms, faded like old limewash, so every room is light. The frames are natural wood.",{floor:["#edcdbf","#cabcd6","#aebacd","#ddd1b5"],ink:["#7a2216","#431a5a","#1b2c4d","#4a381a"],ui:["#b5392b","#5a2476","#24395f","#7d6a45"],cover:"A-1-Title-wall",day:1}]].map(([n,t,e,i],s)=>({n:s+1,v:n,base:t,text:e,tone:i})),yl={on:[3,7],at:[[1,"S",97,132,"g1"],[2,"E",21,61,"g2"],[3,"E",183,223,"g3"],[4,"S",701,736,"g4"],[3,"W",111,152,"11c"]],names:{g1:["The Movement","1"],g2:["Early History","2"],g3:["Expansion","3"],g4:["Outreach","4"]}},ch=[[1,"Painting 1"],[2,"Title wall",null,{at:[140.5,86],plan:[0,-1],far:78,m:{at:[140.5,42],far:34}}],[4,"The wandering monk"],[5,"The Ashrama opens"],[6,"One single panel"],[7,"Glass case","Oak bench",{plan:[0,-1],far:4,light:1}],[8,"Painting 2"],[9,"Painting 3"],[10,"Painting 4"],[11,"The first stone",null,{m:{at:[496.7,35]}}],[12,"Painting 5"],[13,"New centres",null,{plan:[-1,.62],far:2}],[14,"The temple opens"],[15,"When the water rose"],[16,"Temple model",null,{plan:[0,-1],far:13,light:1}],[17,"Painting 6"],[18,"The Ashrama today",null,{plan:[1,0],light:1}],[19,"The road ahead"],[20,"Touchscreen"],[21,"Vertical screens"],[22,"Help the cause"]];var Eh=matchMedia("(pointer:coarse)").matches||/[?&]phone\b/.test(location.search),tt=n=>document.querySelector(n),ve=.0254,Ee=n=>(n-400)*ve,ye=n=>(n-190)*ve,sf=1.575,pe=Eh,Fn=(()=>{if(!pe)return 0;try{let n=sessionStorage,t=Math.min(2,(+n.getItem("safe")||0)+(n.getItem("open")==="1"?1:0)),e=i=>n.setItem("open",i?"1":"0");return n.setItem("safe",t),n.getItem("open")==="1"&&n.setItem("died",(+n.getItem("died")||0)+1),e(!0),addEventListener("pagehide",()=>e(!1)),addEventListener("pageshow",()=>e(!0)),document.addEventListener("visibilitychange",()=>e(document.visibilityState!=="hidden")),t}catch{return 0}})();document.body.classList.toggle("lite",pe);Fn&&document.body.classList.add("plain");var Ul=(n,t)=>{try{if(t===void 0)return JSON.parse(sessionStorage.getItem(n));sessionStorage.setItem(n,JSON.stringify(t))}catch{return null}},Un=Fn?Ul("at"):null,en=n=>ds[n-1],Th=()=>en(jt)?.v,gr=n=>n.v?.[jt]||n.v?.[Th()]||n,rf=()=>yl.on.includes(jt),li=n=>window.__FILES&&window.__FILES[n]||n+(/^iteration-[37]\/|v[37]\.webp$/.test(n)?"?r=4":/\.pack$/.test(n)?"?r=3":""),fa=n=>en(jt||gn)?.tone?.ui?.[n-1]||Ae.ZONES[n-1].col,Tl=async n=>await fetch(li(n));Ot.tonemapping_pars_fragment=Ot.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }","uniform highp sampler3D lut; vec3 CustomToneMapping( vec3 color ) { color = clamp((log2(max(color * toneMappingExposure, vec3(1e-6))) + 10.) / 16., 0., 1.); color = texture(lut, color * (32. / 33.) + .5 / 33.).rgb; return mix(color / 12.92, pow((color + .055) / 1.055, vec3(2.4)), step(vec3(.04045), color)); }");var pr=new Vs(new Uint8Array(1089*33*4),33,33,33);pr.minFilter=pr.magFilter=dn;var fs={value:new Float32Array(24).fill(999)},af=39.3701,Xx=n=>(n.onBeforeCompile=t=>{t.uniforms.lut={value:pr}},n.customProgramCacheKey=()=>"walk",n),pa=(n,t)=>(n.onBeforeCompile=e=>{e.uniforms.lut={value:pr},e.uniforms.cut=fs,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute float wid; varying float vWid; varying float vH;`+(t?" attribute float base; attribute float up; uniform float cut[24];":"")).replace("#include <begin_vertex>",`#include <begin_vertex>
vWid = wid; vH = position.y * 39.3701;`+(t?" { float c = cut[int(wid + .5)]; c = c > 998.5 ? 0. : min(c, 132.08); if (c > base) transformed.y = mix(base, c, up) / 39.3701; else transformed = vec3(0.); vWid = 0.; }":"")),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform float cut[24]; varying float vWid; varying float vH;`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
if (vWid > .5 && vH > cut[int(vWid + .5)]) discard;`)},t&&(n.customProgramCacheKey=()=>"cap"),n),Al=Mi.flatMap((n,t)=>n.q.map(e=>[...e,t+1,n.n])),of=(n,t,e,i,s)=>{let r=9,a=0;for(let o of Al){let l=Math.max(o[0]-n,0,n-o[2]),h=Math.max(o[1]-t,0,t-o[3]);if(l>9||h>9)continue;let c=Math.hypot(l,h),d=c+((o[6]==="x"?Math.abs(i):Math.abs(e))>.7?s?.9:c<.05?1.2:2.5:0);d<r&&(r=d,a=o[5])}return a},lf=23,vl=[9.9,180.2,373.4,381.4],qx=Ae.OPENINGS.filter(n=>n.kind==="door"&&!n.removed).map(n=>{let[t,e]=n.hinge,i=Math.hypot(n.end[0]-t,n.end[1]-e),s=Math.abs(n.end[0]-t)<1;return[t,e,s?t+Math.sign(n.open[0]-t)*i:t,s?e:e+Math.sign(n.open[1]-e)*i,Mi.findIndex(r=>r.id===n.w)+1]}),Yx=(n,t,e)=>{if(e<95)for(let[i,s,r,a,o]of qx){let l=(r-i)**2+(a-s)**2,h=Math.max(0,Math.min(1,((n-i)*(r-i)+(t-s)*(a-s))/l));if(Math.hypot(i+h*(r-i)-n,s+h*(a-s)-t)<3)return o}return e>.5&&e<25&&n>vl[0]&&n<vl[2]&&t>vl[1]&&t<vl[3]?lf:0};function Zx(n){let t=n.attributes.position.array,e=n.index.array,i=new Float32Array(t.length/3),s=e.length/3,r=new Uint8Array(s),a=(l,h)=>t[e[l*3+h%3]*3+(h/3|0)],o=(l,h)=>{let c=[1e9,1e9,1e9],d=[-1e9,-1e9,-1e9];for(let w=l;w<l+h;w++)for(let T=0;T<9;T++){let C=a(w,T),P=T/3|0;c[P]=Math.min(c[P],C),d[P]=Math.max(d[P],C)}let p=[0,3,6].map(w=>a(l,w+1)-a(l,w)),f=[0,3,6].map(w=>a(l,w+2)-a(l,w)),g=p[1]*f[2]-p[2]*f[1],x=p[2]*f[0]-p[0]*f[2],m=p[0]*f[1]-p[1]*f[0],u=Math.hypot(g,x,m)||1,E=w=>h>1?(c[w]+d[w])/2:(a(l,w*3)+a(l,w*3+1)+a(l,w*3+2))/3,S=E(0)/ve+400,y=E(2)/ve+190;return Yx(S,y,d[1]*af)||of(S,y,g/u,m/u,Math.max(d[0]-c[0],d[2]-c[2])<6*ve)};for(let l=0;l<s;l++)r[l]=o(l,1);for(let l=0;l+1<s;l++)r[l]!==r[l+1]&&[0,1,2].filter(h=>[0,1,2].some(c=>e[l*3+h]===e[l*3+3+c])).length>1&&(r[l]=r[l+1]=o(l,2));for(let l=0;l<e.length;l++)i[e[l]]=r[l/3|0];n.setAttribute("wid",new _e(i,1))}var cf=new Promise((n,t)=>{let e=new Image;e.onload=()=>{let i=document.createElement("canvas");i.width=1089,i.height=33;let s=i.getContext("2d",{willReadFrequently:!0});s.drawImage(e,0,0);let r=s.getImageData(0,0,1089,33).data,a=pr.image.data;for(let o=0;o<33;o++)for(let l=0;l<33;l++)for(let h=0;h<33;h++){let c=((32-l)*1089+o*33+h)*4,d=(o*1089+l*33+h)*4;a[d]=r[c],a[d+1]=r[c+1],a[d+2]=r[c+2],a[d+3]=255}pr.needsUpdate=!0,n()},e.onerror=t,e.src=li("data/lut.png")}),Ce;try{Ce=new gl({antialias:!0,powerPreference:"high-performance"})}catch(n){throw document.body.classList.add("nogl"),n}Ce.toneMapping=Co;var Me=tt("#view");Me.appendChild(Ce.domElement);var ce=Ce.domElement;ce.tabIndex=0;ce.setAttribute("aria-label","3D model of the exhibition");var ci=new Or,on=new He(62,1,.03,80),Ue=new is(-1,1,1,-1,.1,200),On=new is(-1,1,1,-1,.1,200);On.up.set(0,0,-1);var be=new rr(Ue,ce),Ve=new rr(On,ce);be.maxPolarAngle=1.35;Ve.enableRotate=!1;Ve.screenSpacePanning=!0;Ve.mouseButtons.LEFT=Vn.PAN;Ve.touches.ONE=Gn.PAN;for(let n of[be,Ve])n.enableDamping=!0,n.enabled=!1,n.minZoom=.8,n.maxZoom=9,n.zoomToCursor=!0;be.screenSpacePanning=!1;var QM=new jr,Hi=new Map,Nl=Ce.capabilities.getMaxAnisotropy(),Nn=pe?{good:{dpr:Fn>1?.85:Fn?1:1.25,ani:4,m:1},balanced:{dpr:Fn?1.25:1.75,ani:4,m:1},best:{dpr:Fn?1.5:2.25,ani:4,m:1}}:{good:{dpr:1,ani:2,m:1},balanced:{dpr:1.5,ani:8},best:{dpr:2,ani:16,hi:1,floor:1}},qe="balanced";try{qe=localStorage.getItem("quality")||(matchMedia("(pointer:coarse)").matches?"good":"balanced")}catch{}Nn[qe]||(qe="balanced");var hf=n=>{let t=0,e=[],i=()=>{for(;t<n&&e.length;)t++,e.shift()()};return s=>new Promise((r,a)=>{e.push(()=>Promise.resolve().then(s).then(r,a).finally(()=>{t--,i()})),i()})},uf=hf(pe?8:16),df=hf(pe?2:6),ff=pe?[4096,1e3,560][Fn]:Ce.capabilities.maxTextureSize,$x=n=>n.replace(/^(iteration-\d+\/)?/,"$1m/"),pf=n=>Nn[qe].m?$x(n):Nn[qe].hi&&Dd.includes(n.replace(/^iteration-\d+\//,""))?n.replace("tex/","hi/"):n,mf=async n=>{let t=pf(n),e=await fetch(li(t));if(!e.ok&&t!==n&&(e=await fetch(li(n))),!e.ok)throw new Error(n);return e.blob()},Jx=async(n,t)=>{let e={imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"},i=await createImageBitmap(n,e),s=Math.min(t/i.width,t/i.height);if(s<1){let r=Math.round(i.width*s),a=Math.round(i.height*s);i.close?.(),i=await createImageBitmap(n,{...e,resizeWidth:r,resizeHeight:a,resizeQuality:"high"})}return i},fh=(n,t,e)=>{if(n.userData.gone){t.close?.();return}n.dispose(),n.image=t,n.flipY=e,n.anisotropy=Math.min(Nl,n.userData.ani||Nn[qe].ani),n.needsUpdate=!0,Ce.initTexture(n),n.image={width:t.width,height:t.height},t.close?.();let i=Pe[jt];(!i||i.lm===n||i.maps.has(n.userData.p))&&(Pt=Math.max(Pt,1))},Kx=(n,t)=>uf(()=>mf(t)).then(e=>df(async()=>{if(n.userData.gone)return;let i=new Image,s=URL.createObjectURL(e);try{i.src=s,await i.decode(),fh(n,i,!0)}finally{URL.revokeObjectURL(s),i.removeAttribute("src")}})),Fl=(n,t,e=n.userData.cap||ff)=>pe?Kx(n,t):uf(()=>mf(t)).then(i=>df(async()=>{n.userData.gone||fh(n,await Jx(i,e),!1)})).catch(()=>new Promise((i,s)=>{let r=new Image;r.onload=()=>{fh(n,r,!0),i()},r.onerror=s,r.src=li(pf(t))})),jx=(n,t={})=>{if(Hi.has(n))return Hi.get(n);let e=new De;return e.userData={p:n},e.userData.ready=Fl(e,n).catch(()=>{}),e.colorSpace=t.data?Xn:Ne,t.rep&&(e.wrapS=e.wrapT=ji),Hi.set(n,e),e},ph=()=>{Ul("at",Gf());try{sessionStorage.setItem("safe",Math.min(2,Fn+1))}catch{}location.reload()},Ah=!1;ce.addEventListener("webglcontextlost",n=>{if(n.preventDefault(),Ah=!0,pe){document.visibilityState==="visible"?ph():document.addEventListener("visibilitychange",ph,{once:!0});return}tt("#fade").classList.add("on");for(let t of gf())t.dispose(),t.image=null});ce.addEventListener("webglcontextrestored",async()=>{pe||(await Promise.allSettled(gf().map(n=>Fl(n,n.userData.p))),Ah=!1,Pt=8,tt("#fade").classList.remove("on"))});var gf=()=>[...Hi.values(),...Object.values(Pe).map(n=>n.lm)];document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&setTimeout(()=>{Ce.getContext().isContextLost()&&ph()},2500)});var Qx=n=>new zt().setRGB(n[0],n[1],n[2],xi),Pt=3,jt=null,xt="walk",Pe={},$t=-1,qn=!1,ae=!1,ty=async(n,t)=>{if(window.DecompressionStream)try{let e=await Tl(`${t}data/${n}.bin.gz`);if(e.ok){let i=await e.arrayBuffer(),s=new Uint8Array(i);return s[0]===31&&s[1]===139?await new Response(new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer():i}}catch{}return(await Tl(`${t}data/${n}.bin`)).arrayBuffer()},Dn=null;function _f(){let n=!!Nn[qe].floor&&xt==="walk";if(n&&!Dn){let t=Ae.FLOORS.filter(o=>o.m==="wood").map(o=>o.r),e=new Jr,i=new je,s=[],r=[];for(let o of t){let l=s.length/3;s.push(Ee(o[0]),-ye(o[3]),0,Ee(o[2]),-ye(o[3]),0,Ee(o[2]),-ye(o[1]),0,Ee(o[0]),-ye(o[1]),0),r.push(l,l+1,l+2,l,l+2,l+3)}i.setAttribute("position",new Le(s,3)),i.setIndex(r),i.computeVertexNormals(),i.computeBoundingSphere();let a={name:"floor",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:"uniform mat4 textureMatrix; varying vec4 vUv; varying vec3 vW; void main() { vUv = textureMatrix * vec4(position, 1.); vW = (modelMatrix * vec4(position, 1.)).xyz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"uniform sampler2D tDiffuse; varying vec4 vUv; varying vec3 vW; void main() { vec2 u = vUv.xy / vUv.w; vec3 c = vec3(0.); float d = distance(cameraPosition, vW), w = .0035 + .010 / (1. + d), s = 0.; for (int i = -3; i <= 3; i++) for (int k = -1; k <= 1; k++) { float g = exp(-.16 * float(i * i) - .5 * float(k * k)); c += min(texture2D(tDiffuse, u + vec2(float(k) * w * .45, float(i) * w)).rgb, vec3(1.6)) * g; s += g; } c /= s; vec3 V = normalize(cameraPosition - vW); float f = .035 + .42 * pow(1. - max(V.y, 0.), 4.); gl_FragColor = vec4(pow(c * f * 1.5, vec3(.62)) * .55, 1.); }"};Dn=new ca(i,{textureWidth:1024,textureHeight:576,clipBias:.002,multisample:0,shader:a}),Dn.material.transparent=!0,Dn.material.blending=ea,Dn.material.depthWrite=!1,Dn.material.toneMapped=!1,Dn.rotation.x=-Math.PI/2,Dn.position.y=.004,Dn.renderOrder=1,ci.add(Dn)}Dn&&(Dn.visible=n)}async function xf(n){let t=JSON.stringify([Nn[qe].m,Nn[qe].hi,Nn[qe].ani]);qe=n;try{localStorage.setItem("quality",n)}catch{}yf(),En=0,dr(),_f(),t!==JSON.stringify([Nn[n].m,Nn[n].hi,Nn[n].ani])&&await Promise.allSettled([...Hi].map(([e,i])=>Fl(i,e))),Pt=4}var yf=()=>{document.querySelectorAll("[data-q]").forEach(n=>n.setAttribute("aria-pressed",n.dataset.q===qe)),tt("[data-t=qual] small").textContent={good:"Good",balanced:"Balanced",best:"Best"}[qe]};function vf(n){let t=Pe[n];ci.remove(t.g),t.g.traverse(i=>{i.isInstancedMesh&&i.dispose(),i.geometry&&i.geometry.dispose();for(let s of i.userData.two||[i.material])s?.dispose()});for(let i of t.own||[])i.dispose();t.lm.userData.gone=!0,t.lm.dispose(),delete Pe[n];let e=new Set(Object.values(Pe).flatMap(i=>[...i.maps]));for(let i of t.maps)if(!e.has(i)){let s=Hi.get(i);s&&(s.userData.gone=!0,s.dispose(),Hi.delete(i))}}var ey=()=>{let n=pe?1:qe==="good"?2:3,t=Object.keys(Pe).filter(e=>+e!==jt).sort((e,i)=>Pe[e].t-Pe[i].t);for(;Object.keys(Pe).length>n&&t.length;)vf(t.shift())};function Mf(n,t){let e=new Wr(1.3*ve,1.15*ve,5*ve,14),i=new qs(e,pa(new Ge({color:723723})),n.heads.length),s=new qs(new Gr(1*ve,14),pa(new Ge({color:new zt(9,7.6,6)})),n.heads.length),r=new fn,a=new D(0,1,0),o=new D(0,0,1);n.heads.forEach((l,h)=>{let c=new D(...l.p),d=new D(...l.t).sub(c).normalize();r.position.copy(c),r.quaternion.setFromUnitVectors(a,d.clone().negate()),r.updateMatrix(),i.setMatrixAt(h,r.matrix),r.position.copy(c).addScaledVector(d,2.55*ve),r.quaternion.setFromUnitVectors(o,d),r.updateMatrix(),s.setMatrixAt(h,r.matrix)}),(t.track||=new Ke).add(i,s)}var ny={4:js,5:Qs,6:tr},iy=pe&&!!window.DecompressionStream&&!!window.TransformStream&&!!Ce.extensions.get("WEBGL_compressed_texture_astc");async function sy(n){let{v:t,base:e}=en(n),[i]=await Promise.all([Tl(`${e}m/${t}.pack`),cf]);if(!i.ok)throw new Error("no phone build");let s=+i.headers.get("content-length")||6e6,r=0,a=await new Response(i.body.pipeThrough(new TransformStream({transform(E,S){r+=E.byteLength,ps(.05+.85*Math.min(1,r/s)),S.enqueue(E)}})).pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),o=new DataView(a).getUint32(4,!0),l=JSON.parse(new TextDecoder().decode(new Uint8Array(a,8,o))),h=8+o,c=[],d=new Ke,p={},f=l.top*Math.PI,g=E=>{let S=l.tex[E];if(!S)return null;let y=S.m.slice(Math.min(Fn,S.m.length-2)).map(([T,C,P,b])=>({data:new Uint8Array(a,h+T,C),width:P,height:b})),w=new zr(y,y[0].width,y[0].height,ny[S.b]);return w.colorSpace=Ne,w.magFilter=dn,w.minFilter=ei,w.anisotropy=Math.min(Nl,4),E!=="sheet"&&E!=="light"&&(w.wrapS=w.wrapT=ji),w.needsUpdate=!0,Ce.initTexture(w),w.mipmaps=[],c.push(w),w},x=g("sheet"),m=g("light"),u={oak:g("oak"),plaster:g("plaster"),gold:g("gold")};m.channel=1,m.userData={};for(let E of l.parts){let S=new je,y=(M,A,L,N,z)=>new _e(new M(a,h+A,L*N).slice(),N,z),[w,T]=E.k.split(":");S.setAttribute("position",y(Float32Array,E.p,E.n,3)),S.setAttribute("uv",y(Float32Array,E.u,E.n,2)),S.setAttribute("color",y(Float32Array,E.col,E.n,3)),S.setAttribute("wid",y(Uint8Array,E.w,E.n,1)),S.setIndex(y(E.big?Uint32Array:Uint16Array,E.ix,E.i,1));let C={vertexColors:!0,map:T?u[T]:x};w!=="raw"&&w!=="glass"&&(S.setAttribute("uv1",y(Uint16Array,E.l,E.n,2,!0)),C.lightMap=m,C.lightMapIntensity=f),w==="cut"&&(C.alphaTest=.2),w==="dec"&&Object.assign(C,{transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),w==="glass"&&Object.assign(C,{vertexColors:!1,map:null,transparent:!0,opacity:.07,depthWrite:!1});let P=[Xx(new Ge(C)),pa(new Ge(C))],b=new fe(S,P[0]);b.userData.two=P,w==="dec"&&(b.renderOrder=2),w==="glass"&&(b.renderOrder=5),b.matrixAutoUpdate=!1,(p[E.c]||=new Ke).add(b)}a=null,Mf(l,p);for(let E in p)d.add(p[E]);return d.visible=!1,d.updateMatrixWorld(!0),ci.add(d),Pe[n]={g:d,parts:p,lm:m,own:c,maps:new Set,t:performance.now(),exp:l.exp,ready:Promise.resolve()}}var Rh=!1;async function bf(n){if(Pe[n])return Pe[n];if(iy)try{let f=await sy(n);return Rh=!0,f}catch(f){console.warn(f)}let{v:t,base:e}=en(n),i=new Set,s=(f,g)=>{let x=/^tex\/(oak|plaster|gold)\./.test(f)?f:e+f;return i.add(x),jx(x,g)};await cf,ps(.12);let[r,a]=await Promise.all([Tl(`${e}data/${t}.json`).then(f=>f.json()),ty(t,e)]);ps(.4);let o=new De;o.colorSpace=Ne,o.channel=1,o.userData={p:`${e}data/light-${t}.webp`,ani:4,cap:pe?[2048,1024,1024][Fn]:ff},await Fl(o,o.userData.p),ps(.6);let l=new Ke,h={},c=r.top*Math.PI;for(let f of r.groups){let g=new je,x=r.mats[f.m]||{col:[.5,.5,.5]};g.setAttribute("position",new _e(new Float32Array(a,f.p,f.n*3),3)),g.setAttribute("uv",new _e(new Float32Array(a,f.u,f.n*2),2)),g.setIndex(new _e(new Uint32Array(a,f.ix,f.i),1));let m=f.m.startsWith("art:"),u={color:Qx(x.col)};if(x.map&&(u.map=s(x.map,{rep:x.rep}),x.scale)){let S=x.scale,y=g.attributes.uv.array.slice();for(let w=0;w<y.length;w++)y[w]*=S;g.setAttribute("uv",new _e(y,2))}if(f.k==="light"&&(g.setAttribute("uv1",new _e(new Uint16Array(a,f.l,f.n*2),2,!0)),u.lightMap=o,u.lightMapIntensity=c,f.dec?(u.transparent=!0,u.depthWrite=!1,u.polygonOffset=!0,u.polygonOffsetFactor=-1,u.polygonOffsetUnits=-2):m&&!x.solid&&(u.alphaTest=.02)),f.k==="vc"){let S=new Uint8Array(a,f.col,f.n*3),y=new Float32Array(f.n*3);for(let w=0;w<y.length;w++){let T=S[w]/255;y[w]=T*T*r.top}g.setAttribute("color",new _e(y,3)),u.vertexColors=!0}if(f.k==="flat"&&["ext","out"].includes(f.c)){let S=new Int8Array(a,f.nn,f.n*3),y=new Float32Array(f.n*3);for(let w=0;w<f.n;w++){let T=.62+.38*Math.max(0,(S[w*3]*-.25+S[w*3+1]*.85+S[w*3+2]*.46)/127)-.16*Math.max(0,S[w*3]/127);y.fill(T,w*3,w*3+3)}g.setAttribute("color",new _e(y,3)),u.vertexColors=!0,f.m==="jamb"&&u.color.setRGB(.16,.15,.14)}x.emit&&u.color.multiplyScalar(x.emit),f.m==="glass"&&Object.assign(u,{transparent:!0,opacity:.07,depthWrite:!1,color:new zt(1,1,1)}),f.m!=="oak"&&f.c!=="ceil"&&Zx(g);let E=new fe(g,pa(new Ge(u)));f.dec&&(E.renderOrder=2),f.m==="glass"&&(E.renderOrder=5),E.matrixAutoUpdate=!1,(h[f.c]||=new Ke).add(E)}for(let f in h)l.add(h[f]);Mf(r,h),l.add(h.track),l.visible=!1,l.updateMatrixWorld(!0),ci.add(l);let d=[...i].map(f=>Hi.get(f)?.userData.ready),p=0;for(let f of d)f?.then(()=>{qn&&ps(.6+.4*++p/d.length)});return Pe[n]={g:l,parts:h,lm:o,maps:i,t:performance.now(),exp:r.exp,ready:Promise.allSettled(d)}}var ps=n=>{document.querySelectorAll(".prog b").forEach(t=>{t.style.width=n*100+"%"})},hh=n=>new Promise(t=>setTimeout(t,n)),Sf=n=>{let t=n.tone?.cover||Fd[n.v];return li(pe?`${n.base}m/pics/${t}.webp`:`${n.base}pics/${t}.jpg`)};function ry(n){let t=en(n),e=tt("#loading");e.querySelector("h2").textContent=`Iteration ${n}`,e.querySelector("p").textContent=t.text;let i=e.querySelector("img");e.style.backgroundImage=`url(${li(`pics/s/v${n}.webp`)})`,i.style.opacity=0,i.onload=()=>{i.style.opacity=1},i.src=Sf(t),e.classList.add("on")}var Rl=()=>{let n=Sf(en(gn)),[t,e]=[tt("#i0"),tt("#i1")],i=t.classList.contains("on")?e:t,s=i===t?e:t;s.dataset.s!==n&&(i.onload=()=>{i.classList.add("on"),s.classList.remove("on")},i.dataset.s=n,i.src=n)},gn=Od,wf=()=>{document.querySelectorAll("[data-v]").forEach(t=>t.setAttribute("aria-pressed",+t.dataset.v===gn));let n=`Iteration ${gn}`;tt("[data-t=ver] small").textContent=n,tt("#load span").textContent=`${n}. ${en(gn).text}`,uy()},Ef=()=>{try{history.replaceState(null,"","#"+jt+"-"+xt)}catch{}},Bd=!1;async function Ma(n){if(gn=n=+n,wf(),qn||n===jt)return;qn=!0,document.body.classList.add("busy");let t=!Bd,e=performance.now();if(t)Rl(),tt("#load").hidden=!1,tt(".go").hidden=!0;else if(ry(n),await hh(380),tt("#intro").hidden||Rl(),pe){for(let i in Pe)vf(i);jt=null}try{let i=await bf(n);await Promise.race([i.ready,hh(t?2500:7e3)]),Bd=!0;for(let s in Pe)Pe[s].g.visible=!1;i.g.visible=!0,i.t=performance.now(),jt=n,ey(),Tf(),wy(),ay(),$t>=0&&Hl(),Ef(),ps(1)}catch(i){throw tt("#load span").textContent="The gallery could not be opened. Check your connection and reload the page.",tt("#loading p").textContent="This iteration could not be opened. Check your connection and try again.",qn=!1,document.body.classList.remove("busy"),setTimeout(()=>tt("#loading").classList.remove("on"),2500),i}t||(document.body.classList.contains("in")&&ae&&tn(!1),Pt=6,await hh(Math.max(200,2300-(performance.now()-e))),tt("#loading").classList.remove("on")),qn=!1,document.body.classList.remove("busy"),Pt=6,tt("#load").hidden=!0,tt(".go").hidden=!1,setTimeout(()=>{qn||ps(0)},400),gn!==jt&&Ma(gn)}var ay=()=>{document.querySelectorAll(".rooms button").forEach((n,t)=>{n.style.background=fa(t+1)}),document.querySelectorAll("#stops i").forEach((n,t)=>{n.style.background=fa(+Xe[t].z[5])}),wh=0},Tf=()=>{let n=Pe[jt];if(!n)return;_f();let t=xt==="walk";n.g.traverse(e=>{e.userData.two&&(e.material=e.userData.two[t?0:1])});for(let[e,i]of Object.entries({ceil:t,track:t,caps:xt==="plan",ext:!0}))n.parts[e]&&(n.parts[e].visible=i);mr.visible=zl.visible=!t,My(),mr.children.forEach(e=>{_r.some(i=>i.t===e)||(e.material.opacity=xt==="plan"?.97:.84)}),ya=null,tt("#cap").hidden=!0,tt("#hint").textContent=Eh?xt==="plan"?"Drag to move, tap a dot for its name":"Drag to turn, tap a dot for its name":xt==="plan"?"Drag to move, scroll to zoom. One click takes you there":"Drag to turn, scroll to zoom. One click takes you there",ci.background=new zt(t?en(jt).tone?.day?"#e4ddd0":"#050505":"#dfdcd3"),Ce.toneMappingExposure=n.exp*(t?1.12:1.4)},uh=null,kd=0,oy=()=>uh&&kd===jt?uh:(kd=jt,uh=ly()),ly=()=>[...Ae.WALLS,...Ae.OPENINGS.filter(n=>n.kind==="window"||n.blocked).map(n=>n.r),...Ae.PARTITIONS.filter(n=>!n.y0).map(n=>n.r),...Ae.PANELS.map(n=>n.r),Ae.NICHE,[145.5,9,374.5,24],...Ae.ITEMS.filter(n=>n.r).map(n=>n.r),...Th()==="B"&&jt!==3?[Ae.FRAME]:[],[-60,23,6,72],[650,384,702,440]],zd=11,Ct={x:28,z:49},ma=(n,t)=>oy().some(e=>{let i=Math.max(e[0],Math.min(n,e[2]))-n,s=Math.max(e[1],Math.min(t,e[3]))-t;return i*i+s*s<zd*zd}),Zt=0,ln=0,lr=[0,0],ri=new Set,_s=(n,t,e,i)=>{Ct.x=n,Ct.z=t,Zt=Math.atan2(-(e-n),-(i-t)),ln=0,Pt=3},ys=()=>{let n=Me.clientWidth,t=Me.clientHeight;if($t>=0&&!ae)on.setViewOffset(n,t,0,t*(n>760?.09:.17),n,t);else if(ae&&document.body.classList.contains("in")){let e=tt(".mn").getBoundingClientRect();n>760&&e.width?on.setViewOffset(n,t,Math.min((n-e.left)/2,n*.34),0,n,t):on.setViewOffset(n,t,0,Math.min(e.height/2,t*.33),n,t)}else on.clearViewOffset()},Af=()=>{on.position.set(Ee(Ct.x),sf,ye(Ct.z)),on.rotation.set(ln,Zt,0,"YXZ")},cy=n=>{let t=-lr[1],e=lr[0];ri.has("w")&&t++,ri.has("s")&&t--,ri.has("d")&&e++,ri.has("a")&&e--;let i=Math.hypot(t,e);if(i<.08)return;let s=(ri.has("shift")?110:60)*n*Math.min(1,i)/i,r=(-Math.sin(Zt)*t+Math.cos(Zt)*e)*s,a=(-Math.cos(Zt)*t-Math.sin(Zt)*e)*s;ma(Ct.x+r,Ct.z)||(Ct.x+=r),ma(Ct.x,Ct.z+a)||(Ct.z+=a),Pt=2},mh={ArrowUp:"w",KeyW:"w",ArrowDown:"s",KeyS:"s",ArrowLeft:"a",KeyA:"a",ArrowRight:"d",KeyD:"d",ShiftLeft:"shift",ShiftRight:"shift"},ai=()=>["#intro","#pics"].find(n=>!tt(n).hidden),Yn=()=>document.pointerLockElement===ce,Ol=!1,Rf=0,Cl=0;addEventListener("pointerdown",n=>{Ol=n.pointerType!=="mouse"},!0);addEventListener("click",n=>{n.target!==ce&&(Rf=performance.now()+450)},!0);var Ch=()=>performance.now()<Rf,Si=()=>{let n=performance.now();if(!(Ol||Yn()||n-Cl<900||!matchMedia("(pointer:fine)").matches||!ce.requestPointerLock)){Cl=n;try{let t=ce.requestPointerLock();t&&t.catch&&t.catch(()=>{})}catch{}}},ba=n=>{let t=tt("#how"),e=n??t.hidden;t.hidden=!e,tt("#help").setAttribute("aria-expanded",e)};document.addEventListener("pointerlockerror",()=>{Cl=0});document.addEventListener("pointerlockchange",()=>{Cl=0,document.body.classList.toggle("free",Yn()),Yn()&&ae&&!qn&&document.exitPointerLock(),!Yn()&&xt==="walk"&&$t<0&&!ai()&&!ae&&!qn&&tn()});function tn(n=!0){ae=n,document.body.classList.toggle("paused",n),ba(!1),tt("#menu").textContent=n?"Close":"Menu",n&&(ri.clear(),Yn()&&document.exitPointerLock(),tt("#resume").textContent=xt!=="walk"?"Close menu":$t>=0?"Continue tour":"Continue",Bl(Cf)),ys(),Pt=3}var hy=()=>{let n=Ce.getContext(),t=n.getExtension("WEBGL_debug_renderer_info");tt("#check").textContent=[`Build ${window.BUILD||"test"}`,Rh?"phone build":"pictures one by one",`light level ${Fn}`,`closed by the phone ${Ul("died")||0} times`,`${Me.clientWidth} x ${Me.clientHeight}, sharpness ${Ce.getPixelRatio().toFixed(2)}`,`${Math.round(1e3/si)} pictures a second while moving`,t?n.getParameter(t.UNMASKED_RENDERER_WEBGL):"",(/OS (\d+_\d+)/.exec(navigator.userAgent)||[])[1]?.replace("_",".")||""].filter(Boolean).join(". ")},Cf="ver";var Bl=n=>{Cf=n,document.querySelectorAll("[data-t]").forEach(t=>t.setAttribute("aria-selected",t.dataset.t===n)),document.querySelectorAll("[data-p]").forEach(t=>{t.hidden=t.dataset.p!==n}),tt(".pane").scrollTop=0,n==="keys"&&pe&&hy()},uy=()=>{let n=en(gn),t=lh.filter(([e])=>n.base||!(n.v==="B"&&/History|Paintings/.test(e)));tt(".thumbs").innerHTML=t.map(([e,i],s)=>`<button data-i="${s}"><img loading="lazy" alt="" src="${li(`${n.base}pics/s/${n.v}-${e}.webp`)}"><span>${i}</span></button>`).join(""),tt("[data-t=pics] small").textContent=t.length+" views",tt(".thumbs").querySelectorAll("button").forEach((e,i)=>{e.onclick=()=>Uh(t.map(([s,r])=>[`${n.base}pics/${n.v}-${s}.jpg`,`${r}, iteration ${n.n}`]),i)})};addEventListener("keydown",n=>{let t=ai();if(n.key==="?"&&!t){zi.help();return}if(n.code==="Escape"){t&&t!=="#intro"?zi.close():t||(tt("#how").hidden?tn(!ae):ba(!1));return}if(!t&&!n.ctrlKey&&!n.metaKey&&!n.altKey){let e=/^(Digit|Numpad)([1-9])$/.exec(n.code);if(e&&en(+e[2])){Ma(+e[2]);return}if(n.code==="KeyO"){cn("orbit");return}if(n.code==="KeyP"){cn("plan");return}}if(t==="#pics"){n.code==="ArrowRight"&&zi.pnext(),n.code==="ArrowLeft"&&zi.pback();return}t||ae||($t>=0&&(n.code==="ArrowRight"&&ms($t+1),n.code==="ArrowLeft"&&ms($t-1)),n.code==="KeyE"&&Vl(),xt==="walk"&&$t<0&&mh[n.code]&&(ri.add(mh[n.code]),n.code.startsWith("Arrow")&&n.preventDefault()))});addEventListener("keyup",n=>ri.delete(mh[n.code]));addEventListener("blur",()=>ri.clear());var Pf=()=>tt("#how").hidden?ae?(tn(!1),!0):!1:(ba(!1),!0),Hd=(n,t,e)=>{Zt-=n*e,ln=Math.max(-1.1,Math.min(1.1,ln-t*e)),Pt=2},Tn=null;if(pe)for(let n of[ce,tt("#stick")])n.addEventListener("touchstart",t=>t.preventDefault(),{passive:!1});var dh=0,ar=null,ga=n=>[n.clientX/Me.clientWidth*2-1,1-n.clientY/Me.clientHeight*2],If=(n,t,e)=>{let i=performance.now();return ar&&i-ar.t<340&&Math.hypot(n-ar.x,t-ar.y)<34?(clearTimeout(dh),ar=null,!0):(ar={t:i,x:n,y:t},clearTimeout(dh),e&&(dh=setTimeout(e,300)),!1)};ce.addEventListener("pointerdown",n=>{if(!(xt!=="walk"||ai()||n.button)){if(Yn()){n.pointerType==="mouse"&&!Ch()&&xs(0,0,!0);return}Tn={id:n.pointerId,x:n.clientX,y:n.clientY,x0:n.clientX,y0:n.clientY,t:performance.now()};try{ce.setPointerCapture(n.pointerId)}catch{}ce.focus({preventScroll:!0})}});ce.addEventListener("pointermove",n=>{if(Yn())return Hd(n.movementX,n.movementY,.0021);Tn&&Tn.id===n.pointerId&&(Hd(n.clientX-Tn.x,n.clientY-Tn.y,n.pointerType==="touch"?.005:.0034),Tn.x=n.clientX,Tn.y=n.clientY)});ce.addEventListener("pointerup",n=>{if(!Tn)return;let t=Math.hypot(n.clientX-Tn.x0,n.clientY-Tn.y0)<6&&performance.now()-Tn.t<400;if(Tn=null,!t)return;let e=ga(n);if(n.pointerType==="mouse"){if(Ch())return;Pf()||xs(...e,!0),$t<0&&tt("#pics").hidden&&Si();return}If(n.clientX,n.clientY,null)&&(ae&&tn(!1),xs(...e))});var Pl=null;ce.addEventListener("pointerdown",n=>{xt!=="walk"&&!n.button&&(Pl={x:n.clientX,y:n.clientY,t:performance.now(),id:n.pointerId})});ce.addEventListener("pointerup",n=>{let t=Pl;if(Pl=null,!t||t.id!==n.pointerId||xt==="walk"||ai())return;let e=Math.hypot(n.clientX-t.x,n.clientY-t.y),i=performance.now()-t.t;if(n.pointerType==="mouse"){e<5&&i<400&&!Ch()&&!Pf()&&xs(...ga(n))&&Si();return}pe&&e<9&&i<350&&If(n.clientX,n.clientY,null)&&xs(...ga(n))});ce.addEventListener("dblclick",n=>{Ol&&!pe&&xt!=="walk"&&!ai()&&xs(...ga(n))});var ur=null;ce.addEventListener("pointermove",n=>{let t=n.pointerType==="mouse"&&xt==="walk"&&!Tn&&!ae&&!Yn();(t||ur)&&(Pt=Math.max(Pt,2)),ur=t?ga(n):null});ce.addEventListener("pointerleave",()=>{ur=null,Pt=2});ce.addEventListener("wheel",n=>{if(xt==="walk"&&$t<0&&!ai()&&!ae){let t=-Math.sign(n.deltaY)*7,e=Ct.x-Math.sin(Zt)*t,i=Ct.z-Math.cos(Zt)*t;ma(e,i)||(Ct.x=e,Ct.z=i,Pt=2)}},{passive:!0});{let n=tt("#stick"),t=tt("#stick i"),e=s=>{let r=n.getBoundingClientRect(),a=(s.clientX-r.left-r.width/2)/46,o=(s.clientY-r.top-r.height/2)/46,l=Math.max(1,Math.hypot(a,o));lr=[a/l,o/l],t.style.transform=`translate(${lr[0]*36}px,${lr[1]*36}px)`},i=()=>{lr=[0,0],t.style.transform=""};n.onpointerdown=s=>{n.setPointerCapture(s.pointerId),e(s)},n.onpointermove=s=>{n.hasPointerCapture(s.pointerId)&&e(s)},n.onpointerup=n.onpointercancel=i}{let n=tt("#labels"),t=null;n.addEventListener("wheel",e=>{e.preventDefault(),ce.dispatchEvent(new WheelEvent("wheel",e))},{passive:!1}),n.addEventListener("pointerdown",e=>{t=e.button?null:e}),addEventListener("pointermove",e=>{if(!t||e.pointerId!==t.pointerId||Math.hypot(e.clientX-t.clientX,e.clientY-t.clientY)<5)return;let i=t;t=null,ce.dispatchEvent(new PointerEvent("pointerdown",i)),Pl=null},!0),addEventListener("pointerup",()=>{t=null},!0)}function cn(n){mn=null,n!==xt&&n!=="walk"&&va(),xt=n,(ae||n!=="walk")&&tn(!1),n!=="walk"&&Yn()&&document.exitPointerLock(),be.enabled=n==="orbit",Ve.enabled=n==="plan",document.body.dataset.mode=n;let t=document.body.classList.contains("in");document.querySelectorAll("[data-m]").forEach(e=>e.setAttribute("aria-pressed",t&&e.dataset.m===n)),Tf(),n==="plan"&&Bf(),Pt=5,Ef()}var cr=new Qr,Lf=new Je(new D(0,1,0),0),Il=document.createElement("canvas");Il.width=Il.height=256;{let n=Il.getContext("2d"),t=n.createRadialGradient(128,128,20,128,128,122);t.addColorStop(0,"rgba(255,240,205,.10)"),t.addColorStop(.74,"rgba(255,226,165,.30)"),t.addColorStop(1,"rgba(255,214,140,0)"),n.fillStyle=t,n.fillRect(0,0,256,256),n.lineWidth=11,n.strokeStyle="#ffe3a8",n.beginPath(),n.arc(128,128,94,0,7),n.stroke(),n.lineWidth=4,n.strokeStyle="rgba(255,255,255,.95)",n.beginPath(),n.arc(128,128,26,0,7),n.stroke()}var xe=new fe(new jn(1,1),new Ge({map:new es(Il),transparent:!0,depthWrite:!1,toneMapped:!1,opacity:0}));xe.rotation.x=-Math.PI/2;xe.position.y=.022;xe.renderOrder=3;xe.visible=!1;ci.add(xe);var gh=n=>n/ve+400,_h=n=>n/ve+190,bi=(n,t)=>!ma(n,t)&&Ae.ZONES.some(e=>n>e.x0-8&&n<e.x1+8&&t>e.z0-8&&t<e.z1+8);function Df(n,t){let e=xt==="walk"?on:xt==="orbit"?Ue:On;xt==="walk"&&(Af(),on.updateMatrixWorld()),cr.setFromCamera({x:n,y:t},e);let i=Object.entries(Pe[jt].parts).filter(([l,h])=>h.visible&&!["track","caps","ext","out"].includes(l)).map(l=>l[1]),s=xt==="plan"?[]:cr.intersectObjects(i,!0).filter(l=>l.face&&!(l.object.geometry.attributes.wid&&l.object.geometry.attributes.wid.getX(l.face.a)>.5&&l.point.y*af>fs.value[Math.round(l.object.geometry.attributes.wid.getX(l.face.a))])),r=s[0],a=null,o=null;if(r&&r.face.normal.y>.7&&r.point.y<.1||!r){let l=cr.ray.intersectPlane(Lf,new D);l&&(a=[gh(l.x),_h(l.z)])}else{let l=r.face.normal,h=Math.hypot(l.x,l.z),c=[gh(r.point.x),_h(r.point.z)];if(h>.3)for(let d of[70,58,46,34,24]){let p=[c[0]+l.x/h*d,c[1]+l.z/h*d];if(bi(...p)){a=p,o=c;break}}if(!a&&(l.y<-.7||xt!=="walk"))a=c;else if(!a){let d=Math.hypot(Ct.x-c[0],Ct.z-c[1])||1;o=c,a=[Ct.x,Ct.z];for(let p=40;p<d;p+=5){let f=[c[0]+(Ct.x-c[0])/d*p,c[1]+(Ct.z-c[1])/d*p];if(bi(...f)){a=f;break}}}}if(a&&!bi(...a)){let l=null;for(let h=6;h<=42&&!l;h+=6)for(let c=0;c<16;c++){let d=[a[0]+h*Math.cos(c*Math.PI/8),a[1]+h*Math.sin(c*Math.PI/8)];if(bi(...d)){l=d;break}}a=l}if(!a&&xt==="walk"){let l=cr.ray.direction,h=Math.hypot(l.x,l.z)||1;a=[Ct.x,Ct.z];for(let c=6;c<600;c+=6){let d=[Ct.x+l.x/h*c,Ct.z+l.z/h*c];if(!bi(...d))break;a=d}}return a&&{p:a,look:o}}var oi=null,Sa=matchMedia("(prefers-reduced-motion:reduce)").matches;function xs(n,t,e){if(!Pe[jt]||oi)return!1;let i=Df(n,t);if(!i)return!1;let s=Zt;if(i.look)s=Math.atan2(-(i.look[0]-i.p[0]),-(i.look[1]-i.p[1]));else if(xt!=="walk"){let r=Xe.reduce((a,o)=>{let l=gr(o).at||o.at,h=Math.hypot(l[0]-i.p[0],l[1]-i.p[1]);return h>40&&h<a[0]?[h,l]:a},[1e9,null])[1];r&&(s=Math.atan2(-(r[0]-i.p[0]),-(r[1]-i.p[1])))}for(;s-Zt>Math.PI;)s-=2*Math.PI;for(;s-Zt<-Math.PI;)s+=2*Math.PI;if(e&&xt==="walk"&&i.look&&Math.abs(s-Zt)<.6&&Math.hypot(i.p[0]-Ct.x,i.p[1]-Ct.z)<14){let r=Py(i);if(r)return Vl(...r),!1}return re=null,xe.position.x=Ee(i.p[0]),xe.position.z=ye(i.p[1]),xe.visible=!0,oi={a:0,x0:Ct.x,z0:Ct.z,p:i.p,y0:Zt,y1:s,p0:ln,far:xt!=="walk"},xt!=="walk"&&(be.enabled=Ve.enabled=!1),Pt=5,!0}function dy(n){let t=oi;t.a+=n,Pt=2;let e=xt==="walk"?1.05:1.9,i=Math.min(1,t.a/.32),s=1-(1-i)**3;if(xe.scale.setScalar(e*(.45+.55*s)),xe.material.opacity=s,t.a<.32)return;if(t.far){t.mid||(t.mid=!0,tt("#fade").classList.add("on"),setTimeout(()=>{Ct.x=t.p[0],Ct.z=t.p[1],Zt=t.y1,ln=0,oi=null,xe.visible=!1,cn("walk"),tt("#fade").classList.remove("on")},300));return}let r=Sa?1:Math.min(1,(t.a-.32)/.55),a=r*r*(3-2*r);Ct.x=t.x0+(t.p[0]-t.x0)*a,Ct.z=t.z0+(t.p[1]-t.z0)*a,Zt=t.y0+(t.y1-t.y0)*a,ln=t.p0*(1-a*.8);let o=Math.max(0,1-Math.max(0,t.a-.72)/.3);xe.material.opacity=o,r>=1&&o<=0&&(oi=null,xe.visible=!1)}var ua=new D,Uf=new D,Vd=new D,Gd=new D,Ml=new D,fy=()=>Dh.concat(Vi.flatMap(n=>{let[t,e,i,s]=Ih(n);return[[t,e],[i,e],[i,s],[t,s]].map(([r,a])=>new D(Ee(r),0,ye(a)))}));function py(n,t,[e,i,s,r],a){let o=Me.clientWidth,l=Me.clientHeight,h=1e9,c=-1e9,d=1e9,p=-1e9;n.updateMatrixWorld(),Vd.setFromMatrixColumn(n.matrixWorld,0),Gd.setFromMatrixColumn(n.matrixWorld,1);for(let m of t){Ml.copy(m).sub(n.position),a&&Ml.add(a);let u=Ml.dot(Vd),E=Ml.dot(Gd);h=Math.min(h,u),c=Math.max(c,u),d=Math.min(d,E),p=Math.max(p,E)}let f=Math.max(1,Math.min((o-e-i)/(c-h),(l-s-r)/(p-d))),g=(h+c)/2-(e-i)/2/f,x=(d+p)/2+(s-r)/2/f;n.left=g-o/2/f,n.right=g+o/2/f,n.top=x+l/2/f,n.bottom=x-l/2/f,n.updateProjectionMatrix()}var Nf=()=>Me.clientWidth<820,Ff=()=>py(On,fy().map(n=>n.clone().setY(0)),Nf()?[12,12,74,128]:[26,96,118,70]),Wd=[384,182],Bi=72,Xd=new Float32Array(Bi),bl=new Float32Array(Bi),my=()=>{let n=Me.clientWidth,t=Me.clientHeight,e=Math.max(112,Math.min(190,n*.13)),[i,s,r,a]=Nf()?[12,12,72,130]:[e,e,74,62],o=(n-i-s)/2,l=(t-r-a)/2,h=Dh.concat(Vi.flatMap(T=>{let[C,P,b,M]=Ih(T).map((A,L)=>{let N=L%2?[0,386.7]:[4.5,797];return A+(Math.max(N[0],Math.min(N[1],A))-A)*.3});return[[C,P],[b,P],[b,M],[C,M]].map(([A,L])=>new D(Ee(A),0,ye(L)))}));an.copy(Ue.position).sub(be.target);let c=Math.hypot(an.x,an.z),d=Math.hypot(c,an.y),p=an.y/d,f=c/d,g=Math.atan2(an.z,an.x),x=2*Math.PI/Bi;for(let T=0;T<Bi;T++){let C=Math.sin(T*x),P=Math.cos(T*x),b=.1,M=.1;for(let A of h){let L=A.x-ua.x,N=A.z-ua.z;b=Math.max(b,Math.abs(L*C-N*P)),M=Math.max(M,Math.abs((A.y-ua.y)*f-(L*P+N*C)*p))}Xd[T]=Math.min(o/b,l/M)}let m=n<t?3:5;for(let T=0;T<Bi;T++){bl[T]=1e9;for(let C=-m;C<=m;C++)bl[T]=Math.min(bl[T],Xd[(T+C+Bi)%Bi])}let u=0,E=0;for(let T=0;T<Bi;T++){let C=Math.abs(Math.atan2(Math.sin(T*x-g),Math.cos(T*x-g)))/(m*x);if(C<1){let P=Math.cos(C*Math.PI/2)**2;u+=P*bl[T],E+=P}}let S=u/E,y=(s-i)/2/S/Ue.zoom,w=(r-a)/2/S/Ue.zoom;Ue.left=y-n/2/S,Ue.right=y+n/2/S,Ue.top=w+t/2/S,Ue.bottom=w-t/2/S,Ue.updateProjectionMatrix()},gy=n=>{let t=n.object,e=n.target,i=n===be?ua:Uf,s=Math.max(0,Math.min(1,(t.zoom-1)*.8+.06)),r=i.x+Math.max(-10.4*s,Math.min(10.4*s,e.x-i.x))-e.x,a=i.z+Math.max(-5.8*s,Math.min(5.8*s,e.z-i.z))-e.z,o=n===be?i.y-e.y:0;Math.abs(r)+Math.abs(o)+Math.abs(a)>1e-5&&(e.x+=r,e.y+=o,e.z+=a,t.position.x+=r,t.position.y+=o,t.position.z+=a)},mn=null,_y=()=>{let n=xt==="orbit"?be:Ve,t=n.object,e=t.position.clone(),i=n.target.clone(),s=t.zoom;for(Ph(),mn={c:n,o:t,t:0,z0:s,q0:i,q1:n.target.clone(),s0:new Qn().setFromVector3(e.sub(i)),s1:new Qn().setFromVector3(t.position.clone().sub(n.target))};mn.s1.theta-mn.s0.theta>Math.PI;)mn.s1.theta-=2*Math.PI;for(;mn.s1.theta-mn.s0.theta<-Math.PI;)mn.s1.theta+=2*Math.PI;xt==="plan"&&(mn.s0=mn.s1),n.enabled=!1,Of(0)},Of=n=>{let t=mn,{c:e,o:i,s0:s,s1:r}=t;t.t=Sa?1:Math.min(1,t.t+n/.7);let a=t.t*t.t*(3-2*t.t);e.target.lerpVectors(t.q0,t.q1,a),i.position.setFromSpherical(new Qn(s.radius+(r.radius-s.radius)*a,s.phi+(r.phi-s.phi)*a,s.theta+(r.theta-s.theta)*a)).add(e.target),i.zoom=t.z0+(1-t.z0)*a,i.updateProjectionMatrix(),i.lookAt(e.target),Pt=3,t.t>=1&&(mn=null,e.enabled=xt===(e===be?"orbit":"plan"))},Ph=()=>{let n=Me.clientWidth/Me.clientHeight<.8,t=new D(Ee(n?345:Wd[0]),0,ye(n?190:Wd[1]));be.target.copy(t),be.target.y=.6,ua.copy(be.target),Ue.position.copy(t).add(Me.clientWidth/Me.clientHeight<.8?new D(-38,35,14):new D(-26,36,34)),Ue.zoom=1,be.update(),t.z+=_a?0:.15,_a&&(t.x-=.7),Ve.target.copy(t),Uf.copy(t),On.position.set(t.x,30,t.z),On.zoom=1,Ve.update(),Ff()},En=0,Sl=0,si=16,dr=()=>{let n=Math.min(devicePixelRatio,Nn[qe].dpr)*(pe?[1,1,.8]:[1,.8,.64,.5])[En];Math.abs(Ce.getPixelRatio()-n)>.01&&(Ce.setPixelRatio(n),Pt=Math.max(Pt,2))},qd=0,xy=(n,t)=>{if(pe){t&&(si+=(n*1e3-si)*.06,++qd>60&&si>29&&En<2&&(En++,qd=0,si=18,En===1?document.body.classList.add("plain"):dr()));return}if(t)Sl=0,si+=(n*1e3-si)*.12,si>30&&En<3&&(En++,si=18,dr());else if(En&&++Sl===12){let e=En;En=0,dr(),En=e,Pt=1}else En&&Sl===1&&(si=18)},_a=null;function Bf(){let n=Me.clientWidth/Me.clientHeight<.8;if(n===_a)return;_a=n;let t=Ve.enabled;Ve.dispose(),On.up.set(n?-1:0,0,n?0:-1),Ve=new rr(On,ce),Object.assign(Ve,{enableRotate:!1,screenSpacePanning:!0,enableDamping:!0,minZoom:.8,maxZoom:9,zoomToCursor:!0,enabled:t}),Ve.mouseButtons.LEFT=Vn.PAN,Ve.touches.ONE=Gn.PAN,Ve.addEventListener("change",()=>{Pt=2}),Ph()}var Yd="";function xh(){let n=Me.clientWidth,t=Me.clientHeight,e=n/t;Yd===n+"x"+t||!n||!t||(Yd=n+"x"+t,dr(),Ce.setSize(n,t),on.aspect=e,on.fov=e<1?74:60,on.updateProjectionMatrix(),ys(),Bf(),Ff(),Lh(),Pt=3)}var kl=132,or=Mi.map(()=>kl),da=Mi.map(()=>kl),an=new D,yy=()=>{an.copy(Ue.position).sub(be.target);let n=Math.hypot(an.x,an.z)||1;Mi.forEach((t,e)=>{let i=(t.n==="x"?an.x:an.z)/n;if(Math.abs(i)<.1)return;let s=i>0?t.neg:t.pos,r=i>0?t.pos:t.neg;da[e]=!s&&!r?54:s?r?54:.8:kl}),Mi.forEach((t,e)=>{t.join&&(da[e]=Math.max(...t.join.map(i=>da[i])))})};function vy(n){if(xt!=="orbit"){fs.value[1]!==999&&(fs.value.fill(999),Pt=3);return}yy();let t=fs.value[1]===999;Mi.forEach((e,i)=>{let s=da[i]-or[i];Math.abs(s)>.3?(or[i]+=s*(Sa?1:1-Math.exp(-n*9)),t=!0):s&&(or[i]=da[i],t=!0),fs.value[i+1]=or[i]>kl-.5?998:or[i]}),fs.value[lf]=-1,t&&(Pt=Math.max(Pt,2))}{let n=[],t=[],e=[],i=[],s=[],r=(c,d,p,f)=>{n.push(Ee(c),0,ye(d)),i.push(p),t.push(f[5]),e.push(f[4])},a=()=>{let c=n.length/3-4;s.push(c,c+1,c+2,c,c+2,c+3)},o=(c,d,p,f,g,x,m)=>Al.filter(u=>u!==c&&u[5]===c[5]===m&&(f>0?u[d]<p+1&&u[d+2]>p+.3:u[d+2]>p-1&&u[d]<p-.3)).map(u=>[Math.max(g,u[1-d]),Math.min(x,u[3-d])]).filter(([u,E])=>E-u>.3);for(let c of Al){let[f,g,x,m]=c;r(f-.65,g-.65,1,c),r(f-.65,m+.65,1,c),r(x+.65,m+.65,1,c),r(x+.65,g-.65,1,c),a();for(let[u,E,S,y,w]of[[0,f,-1,g,m],[0,x,1,g,m],[1,g,-1,f,x],[1,m,1,f,x]]){let T=w-y<12||Mi[c[5]-1].join?[[y,w]]:o(c,u,E,S,y,w,!1);for(let[P,b]of o(c,u,E,S,y,w,!0))T=T.flatMap(([M,A])=>b<=M||P>=A?[[M,A]]:[[M,P],[b,A]].filter(([L,N])=>N-L>.3));let C=E-S*.2;for(let[P,b]of T){for(let[M,A]of[[P-.25,0],[b+.25,0],[b+.25,1],[P-.25,1]])u?r(M,C,A,c):r(C,M,A,c);a()}}}let l=new je;for(let[c,d,p]of[["position",n,3],["wid",t,1],["base",e,1],["up",i,1]])l.setAttribute(c,new Le(d,p));l.setIndex(s);let h=new fe(l,pa(new Ge({color:"#0b0a09",side:wn,toneMapped:!1}),!0));h.frustumCulled=!1,ci.add(h)}var mr=new Ke;mr.visible=!1;ci.add(mr);var _r=[],kf={1:[75,96,108,0],2:[268,128,150,0,50],3:[439,160,150,1],4:[618,304,172,0]};for(let n of Ae.ZONES){let t=new fe(new jn((n.x1-n.x0)*ve,(n.z1-n.z0)*ve),new Ge({color:new zt(n.col).lerp(new zt("#fff6e6"),.025),transparent:!0,opacity:.9,depthWrite:!1,toneMapped:!1}));t.rotation.x=-Math.PI/2,t.position.set(Ee((n.x0+n.x1)/2),.012,ye((n.z0+n.z1)/2)),t.renderOrder=1,mr.add(t);let[e,i,s,r]=kf[n.n],a=new fe(new jn(s*ve,s*ve*.3),new Ge({transparent:!0,depthWrite:!1,toneMapped:!1}));a.position.set(Ee(e),.02,ye(i)),a.rotation.set(-Math.PI/2,0,0,"YXZ"),a.renderOrder=2,mr.add(a),_r.push({t:a,z:n,turn:r,m:t})}var My=()=>{let n=en(jt)?.tone;for(let{t,z:e,m:i}of _r)i.material.color.set(n?n.floor[e.n-1]:e.col),n||i.material.color.lerp(new zt("#fff6e6"),.025),t.material.color.set(n?n.ink[e.n-1]:"#fff6e4")};document.fonts.load("600 100px Cinzel").catch(()=>{}).then(()=>document.fonts.load("700 60px LB").catch(()=>{})).then(()=>{for(let{t:n,z:t}of _r){let e=document.createElement("canvas");e.width=1024,e.height=307;let i=e.getContext("2d");i.fillStyle="#ffffff",i.textAlign="center",i.textBaseline="middle",i.strokeStyle=i.fillStyle,i.lineWidth=4,i.lineJoin="round";let s=178;do i.font=`600 ${s-=4}px Cinzel, Georgia, serif`;while(i.measureText(t.name).width>980);i.fillText(t.name,512,112),i.strokeText(t.name,512,112),i.font="700 70px LB, Georgia, serif",i.fillText(t.years,512,244);let r=new es(e);r.colorSpace=Ne,r.anisotropy=Nl,n.material.map=r,n.material.needsUpdate=!0}Pt=3});var Vi=[{word:"Entrance",p:[4.5,47.4],n:[-1,0],into:1,k:1},{word:"Exit",p:[676.2,386.7],n:[0,1],k:1},{word:"Emergency exit",p:[473.5,386.7],n:[0,1],k:.56}],zl=new Ke,yh="#7d1f22";zl.visible=!1;ci.add(zl);for(let n of Vi){let[t,e]=n.n,i=n.k,s=(g,x)=>[Ee(n.p[0]+t*g+e*x),.014,ye(n.p[1]+e*g-t*x)],r=62*i,a=10,o=n.into?a:a+r,l=n.into?a+r:a,h=n.into?-1:1,c=o-h*27*i,d=[s(l,5*i),s(l,-5*i),s(c,-5*i),s(c,5*i),s(c,17*i),s(c,-17*i),s(o,0)],p=new je;p.setAttribute("position",new Le(d.flat(),3)),p.setIndex([0,1,2,0,2,3,4,5,6]);let f=new fe(p,new Ge({color:yh,side:wn,toneMapped:!1}));f.frustumCulled=!1,n.group=new Ke,n.group.add(f),zl.add(n.group),n.h=34*i,n.out=a+r+9*i+n.h/2,n.mid=s(n.out,0)}document.fonts.load("600 100px Cinzel").catch(()=>{}).then(()=>{for(let n of Vi){let t=document.createElement("canvas"),e=t.getContext("2d"),i="600 118px Cinzel, Georgia, serif",s=n.word.toUpperCase();e.font=i,e.letterSpacing="4px";let r=Math.ceil(e.measureText(s).width)+24;t.width=r,t.height=128,e.font=i,e.letterSpacing="4px",e.fillStyle=yh,e.strokeStyle=yh,e.lineWidth=3,e.lineJoin="round",e.textAlign="center",e.textBaseline="middle",e.fillText(s,r/2+2,68),e.strokeText(s,r/2+2,68);let a=new es(t);a.colorSpace=Ne,a.anisotropy=Nl,n.w=n.h*r/128,n.t=new fe(new jn(n.w*ve,n.h*ve),new Ge({map:a,transparent:!0,depthWrite:!1,toneMapped:!1})),n.t.position.set(...n.mid),n.t.rotation.set(-Math.PI/2,0,0,"YXZ"),n.t.renderOrder=2,n.group.add(n.t)}Pt=3});var Ih=n=>{let[t,e]=n.n,i=Math.max(n.w||100,40)/2,s=n.out+n.h/2;return[Math.min(n.p[0]+t*s,n.p[0]-Math.abs(e)*i),Math.min(n.p[1]+e*s,n.p[1]-Math.abs(t)*i),Math.max(n.p[0]+t*s,n.p[0]+Math.abs(e)*i),Math.max(n.p[1]+e*s,n.p[1]+Math.abs(t)*i)]},by=n=>{let[t,e]=n.n,i=(s,r,a)=>{let o=[n.p[0]+t*s-Math.abs(e)*a,n.p[0]+t*r+Math.abs(e)*a,n.p[0]+t*s+Math.abs(e)*a,n.p[0]+t*r-Math.abs(e)*a],l=[n.p[1]+e*s-Math.abs(t)*a,n.p[1]+e*r+Math.abs(t)*a,n.p[1]+e*s+Math.abs(t)*a,n.p[1]+e*r-Math.abs(t)*a];return[Math.min(...o),Math.min(...l),Math.max(...o),Math.max(...l)]};return[i(10,10+62*n.k,18*n.k),i(n.out-n.h/2,n.out+n.h/2,(n.w||100)/2)]},vh=n=>{if(xt==="plan")return!0;let t=Ue.position.x-be.target.x,e=Ue.position.y-be.target.y,i=Ue.position.z-be.target.z,s=Math.hypot(t,i)||1;return(n.n[0]*t+n.n[1]*i)/s>.1||e>s*2.6},Zd=(n,t,e,i)=>{if(n.turned===void 0||xt==="plan"||Sa){n.turned=e,n.t0=0,t.opacity=1,i(e);return}let s=performance.now();if(e!==n.turned&&!n.t0&&(n.t0=s),!n.t0){i(n.turned),t.opacity=1;return}let r=(s-n.t0)/260;r>=.5&&(n.turned=e),r>=1&&(n.t0=0),i(n.turned),t.opacity=r>=1?1:Math.abs(1-2*r),Pt=Math.max(Pt,2)},Sy=()=>{let n=xt==="plan"?_a?Math.PI/2:0:Math.atan2(Ue.position.x-be.target.x,Ue.position.z-be.target.z),t=e=>Math.abs(Math.round((n-e)/Math.PI))%2;for(let e of Vi)if(e.group.visible=vh(e),e.t){let i=e.n[0]?Math.PI/2:0;Zd(e,e.t.material,t(i),s=>{e.t.rotation.y=i+s*Math.PI})}for(let e of _r){let i=e.turn?Math.PI/2:0,s=kf[e.z.n];e.t.material.map&&Zd(e,e.t.material,t(i),r=>{e.t.rotation.y=i+r*Math.PI,e.t.position.z=ye(r&&s[4]&&xt==="orbit"?s[4]:s[1])})}},xa=tt("#labels"),Mh="http://www.w3.org/2000/svg",wl=xa.appendChild(document.createElementNS(Mh,"svg")),ha=new D,El={N:[0,-1],S:[0,1],E:[1,0],W:[-1,0]},zf=n=>{if(n.r)return[(n.r[0]+n.r[2])/2,(n.r[1]+n.r[3])/2];let t=Ae.ZONES[n.z-1],e=(n.a+n.b)/2;return n.side==="N"?[e,t.z0]:n.side==="S"?[e,t.z1]:n.side==="E"?[t.x1,e]:[t.x0,e]},ki=[];function wy(){ki.forEach(i=>{i.d.remove(),i.l.remove(),i.l2.remove(),i.c.remove()}),ki=[];let n=Th()==="B",t=i=>Ae.ITEMS.find(s=>s.n===i),e=(i,s,r,a,o={})=>{let l=document.createElement("button");l.className=o.door?"nm gate":"nm",l.textContent=i,xa.append(l);let h=wl.insertBefore(document.createElementNS(Mh,"line"),wl.firstChild),c=wl.appendChild(document.createElementNS(Mh,"line")),d=document.createElement("i");d.className="pt",xa.append(d),h.classList.add("halo");let p={d:l,l:c,l2:h,c:d,text:i,wallside:a,p:new D(Ee(s[0]),r,ye(s[1])),wall:a?of(s[0],s[1],El[a][0],El[a][1]):0,dir:a&&El[a],...o},f=()=>{Me.clientWidth<820?Ey(p):o.go&&bh(o.go)};l.onclick=f,d.addEventListener("click",f),ki.push(p)};for(let[i,s,r,a]of ch){let o=a?.m&&rf()?{...a,...a.m}:a,l=t(i),h=zf(l);e(n&&r||s,o?.at||h,l.r?l.h*ve*.8:1.35,l.r?null:l.side,{go:l,inside:!!l.r,light:!!o?.light,...o?.plan&&{pdir:o.plan},far:o?.far||0})}for(let i of Vi)e(i.word,[i.p[0]+(i.n[0],0),i.p[1]],.9,i.n[0]?"W":"S",{door:i});e("Auditorium",[190,300],.05,null,{plan:1,still:1}),tt("#names div").innerHTML=Ae.ZONES.map(i=>`<section><b style="color:${fa(i.n)}">${i.name}</b>${ch.filter(s=>t(s[0]).z===i.n).map(([s,r,a])=>`<button data-g="${s}">${n&&a||r}</button>`).join("")}</section>`).join(""),tt("#names").querySelectorAll("[data-g]").forEach(i=>{i.onclick=()=>{tt("#names").open=!1,bh(t(+i.dataset.g))}}),Lh()}var ya=null,Ey=n=>{ya=n,tt("#cap b").textContent=n.text,tt("#cap button").hidden=!n.go,tt("#cap").hidden=!1,Pt=2},Lh=()=>{let n=Me.clientWidth<820;xa.classList.toggle("dots",n),wl.style.display=n?"none":"";for(let t of ki)t.w=t.d.offsetWidth,t.h=t.d.offsetHeight},bh=n=>{let[t,e]=zf(n),i=n.r?[0,-1]:El[n.side].map(r=>-r),s=null;for(let r of n.r?[70,58,48]:[78,64,52,42,32]){let a=[t+i[0]*r,e+i[1]*r];if(bi(...a)){s=a;break}}s&&(Ol||Si(),tt("#fade").classList.add("on"),setTimeout(()=>{_s(s[0],s[1],t,e),cn("walk"),tt("#fade").classList.remove("on")},280))},Dh=[[4.5,0],[644,0],[797,-10],[797,233],[739,386],[4.5,386]].flatMap(([n,t])=>[0,132].map(e=>new D(Ee(n),e*ve,ye(t))));function Ty(n){ki.length&&!ki[0].w&&Lh();let t=Me.clientWidth,e=Me.clientHeight,i=xa.classList.contains("dots"),s=c=>(ha.copy(c).project(n),[(ha.x+1)*t/2,(1-ha.y)*e/2]);Sy(),an.copy(Ue.position).sub(be.target).normalize();let r=[];for(let c of ki){let d=xt==="plan"?!c.door:!c.plan,p=c.p.y;if(xt==="orbit"&&c.wall){let f=or[c.wall-1],g=-(c.dir[0]*an.x+c.dir[1]*an.z);c.door?d=d&&!vh(c.door):d=d&&f>30&&g>.12,p=Math.min(p,Math.max(.05,f*ve*.72))}if(d){ha.set(c.p.x,p,c.p.z);let f=s(ha.clone());c.ax=f[0],c.ay=f[1],d=f[0]>-20&&f[0]<t+20&&f[1]>56&&f[1]<e+20}c.on=d,d&&r.push(c)}let a=(c,d,p)=>{c.x=d,c.y=p};if(!i&&xt==="orbit"){let c=Dh.concat(...Vi.filter(vh).map(m=>{let[u,E,S,y]=Ih(m);return[[u,E],[S,E],[S,y],[u,y]].map(([w,T])=>new D(Ee(w),0,ye(T)))})).map(s),d=c.reduce((m,u)=>m+u[0],0)/c.length,p=(m,u)=>{let E=u<0?1/0:-1/0;for(let S=0;S<c.length;S++)for(let y=S+1;y<c.length;y++){let[w,T]=[c[S],c[y]];if((w[1]-m)*(T[1]-m)>0)continue;let C=Math.abs(w[1]-T[1])<1?w[0]:w[0]+(T[0]-w[0])*(m-w[1])/(T[1]-w[1]);E=u<0?Math.min(E,C):Math.max(E,C)}return isFinite(E)?E:d},f=s(be.target)[0],g=Math.floor((e-188)/31),x=m=>m.ax<f?-1:1;for(let m of r)(!m.side||!m.was||Math.abs(m.ax-f)>40)&&(m.side=x(m));for(let m of[-1,1]){let u=r.filter(E=>E.side===m).sort((E,S)=>Math.abs(E.ax-f)-Math.abs(S.ax-f));for(;u.length>g;)u.shift().side=-m}for(let m of[-1,1]){let u=A=>A.ay+(A.ay-e/2)*.14-8,E=A=>A.was===m?A.y0:u(A),S=r.filter(A=>A.side===m).sort((A,L)=>E(A)-E(L)),y=31,w=(A,L)=>{let N=m<0?Math.min(p(L-10,-1),p(L+10,-1)):Math.max(p(L-10,1),p(L+10,1));return m<0?Math.max(A.w+22,Math.min(N-24,A.ax-22)):Math.min(t-A.w-22,Math.max(N+24,A.ax+22))},T=[];for(let A of S){let L={n:1,y:u(A)};for(let N;(N=T.at(-1))&&N.y+N.n*y>L.y;T.pop())L={n:N.n+L.n,y:(N.y*N.n+(L.y-N.n*y)*L.n)/(N.n+L.n)};T.push(L)}let C=0,P=92;for(let A of T)for(let L=0;L<A.n;L++){let N=S[C++];N.y=Math.max(P,A.y+L*y),P=N.y+y}let b=e-88;for(let A of[...S].reverse())A.y=Math.min(A.y,b),b=A.y-y;let M=(A,L)=>{let[N,z,X,k,$,G,st,ot]=[A.ax,A.ay,w(A,A.y),A.y,L.ax,L.ay,w(L,L.y),L.y],ft=(At,Xt,oe,Jt,Y,J)=>(oe-At)*(J-Xt)-(Jt-Xt)*(Y-At);return ft(N,z,X,k,$,G)*ft(N,z,X,k,st,ot)<0&&ft($,G,st,ot,N,z)*ft($,G,st,ot,X,k)<0};for(let A=!0,L=0;A&&L<8;L++){A=!1;for(let N=0;N<S.length;N++)for(let z=N+1;z<S.length;z++)M(S[N],S[z])&&([S[N].y,S[z].y]=[S[z].y,S[N].y],A=!0)}for(let A of S){A.jumped=A.was===m&&Math.abs(A.y-A.y0)>24,A.y0=A.y;let L=w(A,A.y);a(A,m<0?L-10-A.w:L+10,A.y-A.h/2)}}}else if(!i){let c=[[0,0,t,74]],d=(u,E,S,y)=>c.some(w=>u<w[2]+8&&u+S>w[0]-8&&E<w[3]+4&&E+y>w[1]-4);for(let u of r)c.push([u.ax-5,u.ay-5,u.ax+5,u.ay+5]);for(let u of Al){let E=s(new D(Ee(u[0]),0,ye(u[1]))),S=s(new D(Ee(u[2]),0,ye(u[3])));c.push([Math.min(E[0],S[0])+6,Math.min(E[1],S[1])+3,Math.max(E[0],S[0])-6,Math.max(E[1],S[1])-3])}let p=Ae.ZONES.map(u=>{let E=s(new D(Ee(u.x0),0,ye(u.z0))),S=s(new D(Ee(u.x1),0,ye(u.z1)));return[Math.min(E[0],S[0]),Math.min(E[1],S[1]),Math.max(E[0],S[0]),Math.max(E[1],S[1])]}),f=[],g=[],x=[],m=(u,E,S,y,w)=>{let T=0,C=1;for(let[P,b,M,A]of[[S-u,u,w[0],w[2]],[y-E,E,w[1],w[3]]]){if(Math.abs(P)<1e-6){if(b<M||b>A)return!1;continue}let L=(M-b)/P,N=(A-b)/P;T=Math.max(T,Math.min(L,N)),C=Math.min(C,Math.max(L,N))}return T<=C};for(let u of Vi.flatMap(by)){let E=s(new D(Ee(u[0]),0,ye(u[1]))),S=s(new D(Ee(u[2]),0,ye(u[3])));f.push([Math.min(E[0],S[0])-3,Math.min(E[1],S[1]),Math.max(E[0],S[0])+3,Math.max(E[1],S[1])]),c.push(f.at(-1))}for(let{t:u}of _r){let E=u.geometry.parameters,S=Math.abs(Math.sin(u.rotation.y))>.5,[y,w]=s(u.position),T=t/(On.right-On.left)*On.zoom,C=(S?E.height:E.width)*T/2,P=(S?E.width:E.height)*T/2;c.push([y-C,w-P,y+C,w+P])}for(let u of r.sort((E,S)=>(S.still||0)-(E.still||0)||(S.door||0)-(E.door||0))){if(u.still){a(u,u.ax-u.w/2,u.ay-u.h/2),u.ex=null,c.push([u.x,u.y,u.x+u.w,u.y+u.h]);continue}let E=u.pdir||u.dir||[0,-1],S=s(new D(u.p.x+E[0],u.p.y,u.p.z+E[1])),y=Math.hypot(S[0]-u.ax,S[1]-u.ay)||1,w=(S[0]-u.ax)/y,T=(S[1]-u.ay)/y,C=u.w,P=u.h,b=Math.abs(w)*C/2+Math.abs(T)*P/2,M=22+u.far*ve*y,A=1e9;u.x=null;for(let L=M;L<M+200&&!(L>=A);L+=11)for(let N of[0,1,-1,2,-2,3,-3,4,-4,5,-5]){let z=N*(Math.abs(T)*C*.26+Math.abs(w)*P*.95),X=L+Math.abs(z)*.75;if(X>=A)continue;let k=u.ax+w*(L+b)-T*z-C/2,$=u.ay+T*(L+b)+w*z-P/2;if(!(k<6||k+C>t-6||$+P>e-70||d(k,$,C,P))){{let G=Math.abs(w)>Math.abs(T),st=G?w>0?k-4:k+C+4:Math.max(k+6,Math.min(u.ax,k+C-6)),ot=G?$+P/2:T>0?$-1:$+P+1;if(f.some(At=>m(u.ax,u.ay,st,ot,At)))continue;let ft=X;(g.some(At=>m(u.ax,u.ay,st,ot,At))||x.some(At=>m(...At,[k-2,$,k+C+2,$+P])))&&(ft+=45);{let At=u.light&&p[u.go.z-1];(At?k<At[0]||k+C>At[2]||$<At[1]||$+P>At[3]:p.some(Xt=>k<Xt[2]&&k+C>Xt[0]&&$<Xt[3]&&$+P>Xt[1]))&&(ft+=260)}if(ft>=A)continue;A=ft}a(u,k,$)}}if(u.x===null){u.on=!1;continue}c.push([u.x,u.y,u.x+C,u.y+P]),u.ex=Math.abs(w)>Math.abs(T)?w>0?u.x-4:u.x+C+4:Math.max(u.x+6,Math.min(u.ax,u.x+C-6)),u.ey=Math.abs(w)>Math.abs(T)?u.y+P/2:T>0?u.y-1:u.y+P+1;{let L=u.light&&p[u.go.z-1];u.own=!!L&&u.x>L[0]-4&&u.x+C<L[2]+4}g.push([u.x,u.y,u.x+C,u.y+P]),x.push([u.ax,u.ay,u.ex,u.ey])}}let o=performance.now(),l=1-Math.exp(-Math.min(90,o-$d)/70),h=!i&&xt==="orbit";$d=o;for(let c of ki){let d=c.on&&(!i||c.door?.k===1);d&&i&&(c.x=Math.max(6,Math.min(t-6-c.w,c.ax-c.w/2)),c.y=c.ay-34,c.ex=null),h&&d?(c.was&&(c.was!==c.side||c.jumped)&&(c.was=0,c.wait=o+150),c.wait>o?(d=!1,Pt=Math.max(Pt,2)):(!c.was||Sa?(c.sx=c.x,c.sy=c.y):(c.sx+=(c.x-c.sx)*l,c.sy+=(c.y-c.sy)*l,Math.abs(c.x-c.sx)+Math.abs(c.y-c.sy)>.6?Pt=Math.max(Pt,2):(c.sx=c.x,c.sy=c.y)),c.was=c.side,c.jumped=!1,c.ex=c.side<0?c.sx+c.w+9:c.sx-9,c.ey=c.sy+c.h/2)):(h||(c.sx=c.x,c.sy=c.y),c.was=0),c.d.classList.toggle("off",!d);{let g=xt==="plan"&&!!c.light&&c.own;c.d.classList.toggle("lt",g),c.d.style.color=g&&en(jt)?.tone?.ink[c.go.z-1]||""}d&&(c.d.style.transform=`translate(${c.sx.toFixed(1)}px,${c.sy.toFixed(1)}px)`);let p=d&&c.ex!=null;if(i||(c.l.classList.toggle("off",!p),c.l2.classList.toggle("off",!p||xt==="plan")),p)for(let g of[c.l,c.l2])g.setAttribute("x1",c.ax.toFixed(1)),g.setAttribute("y1",c.ay.toFixed(1)),g.setAttribute("x2",c.ex.toFixed(1)),g.setAttribute("y2",c.ey.toFixed(1));let f=c.on&&!c.still&&(d||i);c.c.classList.toggle("off",!f),c.on&&(c.c.style.transform=`translate(${c.ax.toFixed(1)}px,${c.ay.toFixed(1)}px)`,c.c.classList.toggle("told",i&&c===ya))}}var $d=0,Ll=Xe.length;tt("#range").max=Ll;var Ay=n=>n*n*(3-2*n),re=null;function Hl(){let n=Xe[$t],t=gr(n);tt("#tour h2").textContent=t.h||n.h,tt("#tour p").textContent=t.t||n.t,tt("#num").textContent=`${$t+1} of ${Ll}`,document.body.style.setProperty("--z",fa(+n.z[5])),tt("#range").value=$t+1,tt("#tour [data-a=look]").hidden=!n.art,tt("#tour [data-a=prev]").disabled=$t===0;{let e=tt("#tour [data-a=next]"),i=$t===Ll-1;e.classList.toggle("last",i),e.title=i?"Finish":"Next",e.setAttribute("aria-label",e.title)}}function ms(n){if(n>=Ll){va(),tn();return}n=Math.max(0,n),xt!=="walk"&&cn("walk"),ae&&tn(!1);let t=gr(Xe[n]).cam||Xe[n].cam,e=Math.atan2(-(t[2]-t[0]),-(t[3]-t[1]));for(;e-Zt>Math.PI;)e-=2*Math.PI;for(;e-Zt<-Math.PI;)e+=2*Math.PI;let i=Cy([Ct.x,Ct.z],[t[0],t[1]]),s=i.reduce((r,a,o)=>o?r+Math.hypot(a[0]-i[o-1][0],a[1]-i[o-1][1]):0,0);re={path:i,L:s,y0:Zt,y1:e,p0:ln,p1:t[4]||0,t:0,d:matchMedia("(prefers-reduced-motion:reduce)").matches||s>700?.01:Math.max(1.6,Math.min(7,s/62))},$t=n,document.body.classList.add("tour"),ys(),Hl(),Pt=5}function Ry(n){let t=gr(Xe[n]).cam||Xe[n].cam;tt("#fade").classList.add("on"),setTimeout(()=>{xt!=="walk"&&cn("walk"),ae&&tn(!1),re=null,_s(...t),ln=t[4]||0,$t=n,document.body.classList.add("tour"),ys(),Hl(),Pt=6,tt("#fade").classList.remove("on")},270)}var Jd=n=>{let t=[1e9,0];return Ae.ROUTE.forEach((e,i)=>{let s=Math.hypot(e[0]-n[0],e[1]-n[1]);s<t[0]&&(t=[s,i])}),t[1]},Cy=(n,t)=>{let e=Jd(n),i=Jd(t);if(Math.abs(e-i)<2)return[n,t];let s=Ae.ROUTE.slice(Math.min(e,i),Math.max(e,i)+1);return i<e&&s.reverse(),[n,...s,t]},Kd=(n,t)=>{let e=t*n.L;for(let i=1;i<n.path.length;i++){let s=n.path[i-1],r=n.path[i],a=Math.hypot(r[0]-s[0],r[1]-s[1]);if(e<=a||i===n.path.length-1){let o=a?Math.min(1,e/a):1;return[s[0]+(r[0]-s[0])*o,s[1]+(r[1]-s[1])*o]}e-=a}return n.path.at(-1)};function va(){$t<0||($t=-1,re=null,document.body.classList.remove("tour"),ys(),Pt=3)}function Hf(){if($t>=0)return Xe[$t].art?Xe[$t]:null;let n=null,t=1e9,e=-Math.sin(Zt),i=-Math.cos(Zt);for(let s of Xe){if(!s.art)continue;let r=gr(s).at||s.at,a=r[0]-Ct.x,o=r[1]-Ct.z,l=Math.hypot(a,o),h=(a*e+o*i)/l;l<190&&h>.78&&l*(2-h)<t&&(t=l*(2-h),n=s)}return n}var fr=[],hr=0,Sh=()=>{let[n,t]=fr[hr];tt("#pics").classList.remove("big"),tt("#pics img").src=li(n),tt("#pics img").alt=t,tt("#pics p").textContent=t;for(let i of["pback","pnext"])tt(`[data-a=${i}]`).hidden=fr.length<2},Uh=(n,t=0)=>{fr=n,hr=t,tt("#pics").hidden=!1,ae=!0,Yn()&&document.exitPointerLock(),ri.clear(),Sh(),tt("#pics .solid").focus({preventScroll:!0})};tt("#pics img").onclick=()=>{performance.now()-Vf>450&&tt("#pics").classList.toggle("big")};function Py({p:n,look:t}){let e=n[0]-t[0],i=n[1]-t[1],s=Math.abs(e)>Math.abs(i),r=s?e>0?"W":"E":i>0?"N":"S",a=t[s?1:0],o=Wf();if(!o||Math.abs({N:t[1]-o.z0,S:o.z1-t[1],W:t[0]-o.x0,E:o.x1-t[0]}[r])>26)return null;if(rf()){let d=yl.at.find(p=>p[0]===o.n&&p[1]===r&&a>p[2]&&a<p[3]);if(d){let p=Xe.find(f=>f.art?.includes(d[4]));return p?[p,p.art.indexOf(d[4])]:[{h:yl.names[d[4]][0],art:[d[4]]},0]}}let l=Ae.ITEMS.find(d=>d.side===r&&d.z===o.n&&a>d.a-4&&a<d.b+4);if(!l)return null;let h={2:"concept",3:"thanks",11:a<75?"11a":a<167?"11b":"11c",22:"fund"}[l.n]||`${l.n}`,c=Xe.find(d=>d.art?.includes(h));return c&&[c,c.art.indexOf(h)]}var Vf=0;function Vl(n=Hf(),t=0){let e=en(jt);Vf=performance.now(),n&&Uh(n.art.map(i=>[`${e.base}art/${i}${/^(screen|fund)/.test(i)?"A":e.v}.webp`,gr(n).h||n.h]),t)}tt(".vs").innerHTML=ds.map(n=>`<button data-v="${n.n}" aria-label="Iteration ${n.n}">${n.n}</button>`).join("");tt(".cards").innerHTML=ds.map(n=>`<button data-v="${n.n}" aria-label="Iteration ${n.n}"><img alt="" src="${li(`pics/s/v${n.n}.webp`)}"><i>${n.n}</i></button>`).join("");var Iy=[[26,48,120,84],[156,96,330,86],[434,24,446,260],[522,249,640,300]];tt(".rooms").innerHTML=Ae.ZONES.map((n,t)=>`<button data-r="${t}" style="background:${n.col}">${n.name}<small>${n.years}</small></button>`).join("");document.querySelectorAll("[data-r]").forEach(n=>{n.onclick=()=>{va(),tn(!1),tt("#fade").classList.add("on"),setTimeout(()=>{_s(...Iy[n.dataset.r]),cn("walk"),tt("#fade").classList.remove("on")},260),Si()}});document.querySelectorAll("[data-t]").forEach((n,t,e)=>{n.onclick=()=>Bl(n.dataset.t),n.onkeydown=i=>{let s={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[i.key];if(s){i.preventDefault();let r=e[(t+s+e.length)%e.length];r.focus(),r.click()}}});tt(".keys").innerHTML=tt("#how").innerHTML;document.fullscreenEnabled||document.querySelectorAll("[data-a=full]").forEach(n=>{n.hidden=!0});tt("[data-t=tour] small").textContent=`${Xe.length} stops`;tt("[data-t=keys] small").textContent=matchMedia("(pointer:coarse)").matches?"Touch":"Mouse and keys";document.querySelectorAll("[data-v]").forEach(n=>{n.onclick=()=>{if(+n.dataset.v===jt&&document.body.classList.contains("in")){zi.resume();return}document.body.classList.contains("in")&&xt==="walk"&&$t<0&&Si(),Ma(n.dataset.v)}});document.querySelectorAll("[data-q]").forEach(n=>{n.onclick=()=>xf(n.dataset.q)});yf();Eh&&(tt(".hintline").textContent="Takes you straight there. During the tour, double tap any spot to go to it. The arrows carry on from where you are.");document.querySelectorAll(".nmax").forEach(n=>{n.textContent=ds.length});if(pe)for(let[n,t]of Object.entries({good:"Smoothest. Right for most phones",balanced:"Sharper",best:"Sharpest. For new phones"}))tt(`[data-q=${n}] span`).textContent=t;document.querySelectorAll("[data-m]").forEach(n=>{n.onclick=()=>{let t=n.dataset.m;if(t===xt&&t!=="walk"&&document.body.classList.contains("in")&&!ae){!mn&&!oi&&_y();return}if(!document.body.classList.contains("in")){if(t==="walk"){zi.walk();return}gs()}if(t==="walk"&&xt==="walk"){ae&&zi.resume();return}cn(t),t==="walk"&&Si()}});tt("#stops").innerHTML=Xe.map((n,t)=>`<button data-s="${t}"><i style="background:${n.c}">${t+1}</i><span></span></button>`).join("");tt("#stops").querySelectorAll("button").forEach((n,t)=>{n.lastChild.textContent=Xe[t].h,n.onclick=()=>Ry(t)});var gs=()=>{if(tt("#intro").hidden=!0,pe)for(let n of[tt("#i0"),tt("#i1")])n.removeAttribute("src"),n.dataset.s="",n.classList.remove("on");document.body.classList.add("in"),document.querySelectorAll("[data-m]").forEach(n=>n.setAttribute("aria-pressed",n.dataset.m===xt)),Pt=5},zi={gothere:()=>{ya?.go&&bh(ya.go)},walk:()=>{gs(),va(),cn("walk"),_s(26,48,120,84),Si()},tour:()=>{let n=$t>=0;if(gs(),xt!=="walk"&&cn("walk"),n){tn(!1);return}(ai()||!ae)&&_s(26,48,120,84),ms(0)},pics:()=>{let n=ds.slice(gn-1).concat(ds.slice(0,gn-1));Uh(n.flatMap(t=>lh.filter(([e])=>t.base||!(t.v==="B"&&/History|Paintings/.test(e))).map(([e,i])=>[`${t.base}pics/${t.v}-${e}.jpg`,`${i}, iteration ${t.n}`])))},pause:()=>tn(!ae),resume:()=>{tn(!1),$t<0&&xt==="walk"&&Si()},look:Vl,next:()=>ms($t+1),prev:()=>ms($t-1),help:()=>{ae?Bl("keys"):ba()},full:()=>{let n=document;(n.fullscreenElement?n.exitFullscreen():n.documentElement.requestFullscreen?.())?.catch?.(()=>{})},intro:()=>{va(),xt!=="walk"&&cn("walk"),tn(!1),tt("#intro").hidden=!1,document.body.classList.remove("in"),ys(),Rl()},pnext:()=>{hr=(hr+1)%fr.length,Sh()},pback:()=>{hr=(hr+fr.length-1)%fr.length,Sh()},close:()=>{tt("#pics").hidden=!0,document.body.classList.contains("in")&&(ae=document.body.classList.contains("paused"),!ae&&$t<0&&xt==="walk"&&Si()),ce.focus({preventScroll:!0}),Pt=3}};document.addEventListener("click",n=>{let t=n.target.closest("[data-a]");t&&zi[t.dataset.a](),!t&&!n.target.closest("#how")&&ba(!1)});tt("#range").oninput=n=>ms(+n.target.value-1);var Gf=()=>[jt,xt,+Ct.x.toFixed(1),+Ct.z.toFixed(1),+Zt.toFixed(3),+ln.toFixed(3),$t,document.body.classList.contains("in")?1:0];pe&&setInterval(()=>{jt&&!qn&&Ul("at",Gf())},1500);var Wf=()=>Ae.ZONES.find(n=>Ct.x>n.x0-4&&Ct.x<n.x1+4&&Ct.z>n.z0-4&&Ct.z<n.z1+4),wh=0,jd=performance.now(),Qd=0;function Xf(n){requestAnimationFrame(Xf);let t=Math.min(.05,(n-jd)/1e3);if(jd=n,!(!jt||Ah)){if(vy(t),oi&&dy(t),re&&!ae){re.t=Math.min(1,re.t+t/re.d);let e=Ay(re.t),i=Kd(re,e),s=Kd(re,Math.min(1,e+40/Math.max(40,re.L)));if(Ct.x=i[0],Ct.z=i[1],re.L>120&&e<.8){let r=Math.atan2(-(s[0]-i[0]),-(s[1]-i[1]));for(;r-Zt>Math.PI;)r-=2*Math.PI;for(;r-Zt<-Math.PI;)r+=2*Math.PI;Zt+=(r-Zt)*Math.min(1,t*3),re.y0=Zt,re.s=e}else{let r=re.s||0,a=(e-r)/(1-r||1),o=re.y1;for(;o-re.y0>Math.PI;)o-=2*Math.PI;for(;o-re.y0<-Math.PI;)o+=2*Math.PI;Zt=re.y0+(o-re.y0)*a}ln=re.p0+(re.p1-re.p0)*e,Pt=2,re.t>=1&&(re=null)}if(xt==="walk"){if($t<0&&!ae&&!ai()&&!oi&&cy(t),Af(),!oi)if(Yn()&&!ae&&$t<0&&ln<-.12&&!ai()){let i=sf/Math.tan(-ln),s=Ct.x-Math.sin(Zt)*i/ve,r=Ct.z-Math.cos(Zt)*i/ve;i<7&&bi(s,r)?(xe.position.x=Ee(s),xe.position.z=ye(r),xe.scale.setScalar(.85),xe.material.opacity=.34,xe.visible=!0):xe.visible=!1}else{let i=!1;if(ur&&!re&&!ae&&!ai()){on.updateMatrixWorld(),cr.setFromCamera({x:ur[0],y:ur[1]},on);let s=cr.ray.intersectPlane(Lf,new D);s&&s.distanceTo(on.position)<8&&bi(gh(s.x),_h(s.z))&&(xe.position.x=s.x,xe.position.z=s.z,xe.scale.setScalar(.85),xe.material.opacity=.34,i=!0)}xe.visible=i}if(n-Qd>160&&$t<0){Qd=n,tt("#where button").hidden=!Hf();let e=Wf();e&&e.n!==wh&&(wh=e.n,tt("#where span").textContent=e.name,document.body.style.setProperty("--z",fa(e.n)))}}else if(mn)Of(t);else{let e=xt==="orbit"?be:Ve;e.update()&&(Pt=2),gy(e)}if(xy(t,Pt>1&&document.visibilityState==="visible"),Pt>1&&En&&Sl===0&&dr(),Pt>0){Pt--;let e=xt==="walk"?on:xt==="orbit"?Ue:On;xt==="orbit"&&my(),Ce.render(ci,e),xt!=="walk"&&(e.updateMatrixWorld(),Ty(e))}}}be.addEventListener("change",()=>{Pt=2});var tf=0;addEventListener("resize",pe?()=>{clearTimeout(tf),tf=setTimeout(xh,160)}:xh);xh();Ph();_s(26,48,120,84);var[Ly,ef]=location.hash.slice(1).split("@"),Dl=Ly.split("-"),nf={A:1,L:2,B:3}[Dl[0]]||+Dl[0];en(nf)&&(gn=nf);Un&&en(Un[0])&&(gn=Un[0]);wf();Rl();Ma(gn).then(()=>{if(["orbit","plan"].includes(Dl[1])?(gs(),cn(Dl[1])):cn("walk"),document.body.classList.remove("paused"),Un&&Un[7]&&(gs(),Ct.x=Un[2],Ct.z=Un[3],Zt=Un[4],ln=Un[5],Un[6]>=0&&($t=Un[6],document.body.classList.add("tour"),ys(),Hl()),cn(Un[1]),Pt=6),ef){let n=ef.split(",").map(Number);n.length===4&&n.every(isFinite)&&!ma(n[0],n[1])&&(gs(),Ct.x=n[0],Ct.z=n[1],Zt=n[2],ln=n[3],tn(),Pt=5)}!pe&&qe!=="good"&&setTimeout(async()=>{let n=jt>6?15-jt:jt>3?jt-3:jt+3;en(n)&&!Pe[n]&&!qn&&await bf(n).catch(()=>{})},9e3)});requestAnimationFrame(Xf);window.__app={jump:xs,target:Df,free:bi,get yaw(){return Zt},get glide(){return!!oi},tabTo:Bl,setQuality:xf,get q(){return qe},SAFE:Fn,get worlds(){return Object.keys(Pe).length},get packed(){return Rh},get stats(){return{calls:Ce.info.render.calls,tris:Ce.info.render.triangles,tex:Ce.info.memory.textures,ratio:Ce.getPixelRatio()}},look:_s,setMode:cn,setVersion:Ma,go:ms,pos:Ct,get V(){return jt},get busy(){return qn},enter:gs,detail:Vl,pause:tn,step:()=>{Pt=3}};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
