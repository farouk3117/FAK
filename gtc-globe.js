/*! GTC supply globe. Includes three.js r170 (MIT License, Copyright 2010-2024 three.js authors) */
(()=>{var Ba="170";var Yc=0,nl=1,Xc=2;var dc=1,Zc=2,ln=3,Un=0,ye=1,hn=2,Bn=0,Ei=1,kn=2,il=3,sl=4,$c=5,Gn=100,jc=101,th=102,eh=103,nh=104,ih=200,sh=201,rh=202,oh=203,ho=204,uo=205,ah=206,lh=207,ch=208,hh=209,uh=210,dh=211,Ah=212,fh=213,ph=214,Ao=0,fo=1,po=2,bi=3,mo=4,go=5,So=6,_o=7,Ac=0,mh=1,gh=2,Rn=0,Sh=1,_h=2,xh=3,vh=4,yh=5,Eh=6,Mh=7;var fc=300,Ti=301,wi=302,xo=303,vo=304,xr=306,yo=1e3,Hn=1001,Eo=1002,He=1003,Ch=1004;var us=1005;var Le=1006,Rr=1007;var qn=1008;var pn=1009,pc=1010,mc=1011,es=1012,Ra=1013,Yn=1014,un=1015,ls=1016,Ua=1017,ka=1018,Bi=1020,gc=35902,Sc=1021,_c=1022,We=1023,xc=1024,vc=1025,Mi=1026,Ri=1027,yc=1028,Fa=1029,Ec=1030,Pa=1031;var Na=1033,Js=33776,Vs=33777,Ks=33778,Gs=33779,Mo=35840,Co=35841,Io=35842,bo=35843,To=36196,wo=37492,Bo=37496,Ro=37808,Uo=37809,ko=37810,Fo=37811,Po=37812,No=37813,Lo=37814,Do=37815,Oo=37816,Qo=37817,zo=37818,Jo=37819,Vo=37820,Ko=37821,Ws=36492,Go=36494,Wo=36495,Mc=36283,Ho=36284,qo=36285,Yo=36286;var Hs=2300,Xo=2301,Ur=2302,rl=2400,ol=2401,al=2402;var Ih=3200,bh=3201;var Th=0,wh=1,bn="",xe="srgb",Ni="srgb-linear",vr="linear",Xt="srgb";var si=7680;var ll=519,Bh=512,Rh=513,Uh=514,Cc=515,kh=516,Fh=517,Ph=518,Nh=519,Zo=35044;var cl="300 es",dn=2e3,qs=2001,Fn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Se=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],hl=1234567,$i=Math.PI/180,ns=180/Math.PI;function An(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Se[i&255]+Se[i>>8&255]+Se[i>>16&255]+Se[i>>24&255]+"-"+Se[t&255]+Se[t>>8&255]+"-"+Se[t>>16&15|64]+Se[t>>24&255]+"-"+Se[e&63|128]+Se[e>>8&255]+"-"+Se[e>>16&255]+Se[e>>24&255]+Se[n&255]+Se[n>>8&255]+Se[n>>16&255]+Se[n>>24&255]).toLowerCase()}function ue(i,t,e){return Math.max(t,Math.min(e,i))}function La(i,t){return(i%t+t)%t}function Lh(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Dh(i,t,e){return i!==t?(e-i)/(t-i):0}function ji(i,t,e){return(1-e)*i+e*t}function Oh(i,t,e,n){return ji(i,t,1-Math.exp(-e*n))}function Qh(i,t=1){return t-Math.abs(La(i,t*2)-t)}function zh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Jh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Vh(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Kh(i,t){return i+Math.random()*(t-i)}function Gh(i){return i*(.5-Math.random())}function Wh(i){i!==void 0&&(hl=i);let t=hl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Hh(i){return i*$i}function qh(i){return i*ns}function Yh(i){return(i&i-1)===0&&i!==0}function Xh(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Zh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function $h(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),d=r((t-n)/2),A=a((t-n)/2),f=r((n-t)/2),m=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*d,l*A,o*c);break;case"YZY":i.set(l*A,o*h,l*d,o*c);break;case"ZXZ":i.set(l*d,l*A,o*h,o*c);break;case"XZX":i.set(o*h,l*m,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*m,o*c);break;case"ZYZ":i.set(l*m,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ge(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function qt(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ic={DEG2RAD:$i,RAD2DEG:ns,generateUUID:An,clamp:ue,euclideanModulo:La,mapLinear:Lh,inverseLerp:Dh,lerp:ji,damp:Oh,pingpong:Qh,smoothstep:zh,smootherstep:Jh,randInt:Vh,randFloat:Kh,randFloatSpread:Gh,seededRandom:Wh,degToRad:Hh,radToDeg:qh,isPowerOfTwo:Yh,ceilPowerOfTwo:Xh,floorPowerOfTwo:Zh,setQuaternionFromProperEuler:$h,normalize:qt,denormalize:Ge},Ot=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ut=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],A=n[2],f=n[5],m=n[8],S=s[0],p=s[3],u=s[6],C=s[1],M=s[4],v=s[7],D=s[2],I=s[5],B=s[8];return r[0]=a*S+o*C+l*D,r[3]=a*p+o*M+l*I,r[6]=a*u+o*v+l*B,r[1]=c*S+h*C+d*D,r[4]=c*p+h*M+d*I,r[7]=c*u+h*v+d*B,r[2]=A*S+f*C+m*D,r[5]=A*p+f*M+m*I,r[8]=A*u+f*v+m*B,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,A=o*l-h*r,f=c*r-a*l,m=e*d+n*A+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/m;return t[0]=d*S,t[1]=(s*c-h*n)*S,t[2]=(o*n-s*a)*S,t[3]=A*S,t[4]=(h*e-s*l)*S,t[5]=(s*r-o*e)*S,t[6]=f*S,t[7]=(n*l-c*e)*S,t[8]=(a*e-n*r)*S,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(kr.makeScale(t,e)),this}rotate(t){return this.premultiply(kr.makeRotation(-t)),this}translate(t,e){return this.premultiply(kr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},kr=new Ut;function bc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function is(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function jh(){let i=is("canvas");return i.style.display="block",i}var ul={};function Xi(i){i in ul||(ul[i]=!0,console.warn(i))}function tu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function eu(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function nu(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Vt={enabled:!0,workingColorSpace:Ni,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Xt&&(i.r=fn(i.r),i.g=fn(i.g),i.b=fn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Xt&&(i.r=Ci(i.r),i.g=Ci(i.g),i.b=Ci(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===bn?vr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function fn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ci(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var dl=[.64,.33,.3,.6,.15,.06],Al=[.2126,.7152,.0722],fl=[.3127,.329],pl=new Ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ml=new Ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Vt.define({[Ni]:{primaries:dl,whitePoint:fl,transfer:vr,toXYZ:pl,fromXYZ:ml,luminanceCoefficients:Al,workingColorSpaceConfig:{unpackColorSpace:xe},outputColorSpaceConfig:{drawingBufferColorSpace:xe}},[xe]:{primaries:dl,whitePoint:fl,transfer:Xt,toXYZ:pl,fromXYZ:ml,luminanceCoefficients:Al,outputColorSpaceConfig:{drawingBufferColorSpace:xe}}});var ri,$o=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ri===void 0&&(ri=is("canvas")),ri.width=t.width,ri.height=t.height;let n=ri.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ri}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=is("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=fn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(fn(e[n]/255)*255):e[n]=fn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},iu=0,Ys=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:iu++}),this.uuid=An(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Fr(s[a].image)):r.push(Fr(s[a]))}else r=Fr(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Fr(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?$o.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var su=0,Be=class i extends Fn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Hn,s=Hn,r=Le,a=qn,o=We,l=pn,c=i.DEFAULT_ANISOTROPY,h=bn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:su++}),this.uuid=An(),this.name="",this.source=new Ys(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ot(0,0),this.repeat=new Ot(1,1),this.center=new Ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ut,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==fc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case yo:t.x=t.x-Math.floor(t.x);break;case Hn:t.x=t.x<0?0:1;break;case Eo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case yo:t.y=t.y-Math.floor(t.y);break;case Hn:t.y=t.y<0?0:1;break;case Eo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Be.DEFAULT_IMAGE=null;Be.DEFAULT_MAPPING=fc;Be.DEFAULT_ANISOTROPY=1;var $t=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],A=l[1],f=l[5],m=l[9],S=l[2],p=l[6],u=l[10];if(Math.abs(h-A)<.01&&Math.abs(d-S)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+A)<.1&&Math.abs(d+S)<.1&&Math.abs(m+p)<.1&&Math.abs(c+f+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,v=(f+1)/2,D=(u+1)/2,I=(h+A)/4,B=(d+S)/4,N=(m+p)/4;return M>v&&M>D?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=I/n,r=B/n):v>D?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=I/s,r=N/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=B/r,s=N/r),this.set(n,s,r,e),this}let C=Math.sqrt((p-m)*(p-m)+(d-S)*(d-S)+(A-h)*(A-h));return Math.abs(C)<.001&&(C=1),this.x=(p-m)/C,this.y=(d-S)/C,this.z=(A-h)/C,this.w=Math.acos((c+f+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},jo=class extends Fn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new $t(0,0,t,e),this.scissorTest=!1,this.viewport=new $t(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Le,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Be(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Ys(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},mn=class extends jo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Xs=class extends Be{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=He,this.minFilter=He,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ta=class extends Be{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=He,this.minFilter=He,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Pn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],A=r[a+0],f=r[a+1],m=r[a+2],S=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=A,t[e+1]=f,t[e+2]=m,t[e+3]=S;return}if(d!==S||l!==A||c!==f||h!==m){let p=1-o,u=l*A+c*f+h*m+d*S,C=u>=0?1:-1,M=1-u*u;if(M>Number.EPSILON){let D=Math.sqrt(M),I=Math.atan2(D,u*C);p=Math.sin(p*I)/D,o=Math.sin(o*I)/D}let v=o*C;if(l=l*p+A*v,c=c*p+f*v,h=h*p+m*v,d=d*p+S*v,p===1-o){let D=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=D,c*=D,h*=D,d*=D}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],A=r[a+1],f=r[a+2],m=r[a+3];return t[e]=o*m+h*d+l*f-c*A,t[e+1]=l*m+h*A+c*d-o*f,t[e+2]=c*m+h*f+o*A-l*d,t[e+3]=h*m-o*d-l*A-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),A=l(n/2),f=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=A*h*d+c*f*m,this._y=c*f*d-A*h*m,this._z=c*h*m+A*f*d,this._w=c*h*d-A*f*m;break;case"YXZ":this._x=A*h*d+c*f*m,this._y=c*f*d-A*h*m,this._z=c*h*m-A*f*d,this._w=c*h*d+A*f*m;break;case"ZXY":this._x=A*h*d-c*f*m,this._y=c*f*d+A*h*m,this._z=c*h*m+A*f*d,this._w=c*h*d-A*f*m;break;case"ZYX":this._x=A*h*d-c*f*m,this._y=c*f*d+A*h*m,this._z=c*h*m-A*f*d,this._w=c*h*d+A*f*m;break;case"YZX":this._x=A*h*d+c*f*m,this._y=c*f*d+A*h*m,this._z=c*h*m-A*f*d,this._w=c*h*d-A*f*m;break;case"XZY":this._x=A*h*d-c*f*m,this._y=c*f*d-A*h*m,this._z=c*h*m+A*f*d,this._w=c*h*d+A*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],A=n+o+d;if(A>0){let f=.5/Math.sqrt(A+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ue(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-e)*h)/c,A=Math.sin(e*h)/c;return this._w=a*d+this._w*A,this._x=n*d+this._x*A,this._y=s*d+this._y*A,this._z=r*d+this._z*A,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},w=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(gl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(gl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Pr.copy(this).projectOnVector(t),this.sub(Pr)}reflect(t){return this.sub(Pr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Pr=new w,gl=new Pn,De=class{constructor(t=new w(1/0,1/0,1/0),e=new w(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Je.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Je.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Je.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Je):Je.fromBufferAttribute(r,a),Je.applyMatrix4(t.matrixWorld),this.expandByPoint(Je);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ds.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ds.copy(n.boundingBox)),ds.applyMatrix4(t.matrixWorld),this.union(ds)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Je),Je.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ji),As.subVectors(this.max,Ji),oi.subVectors(t.a,Ji),ai.subVectors(t.b,Ji),li.subVectors(t.c,Ji),vn.subVectors(ai,oi),yn.subVectors(li,ai),Dn.subVectors(oi,li);let e=[0,-vn.z,vn.y,0,-yn.z,yn.y,0,-Dn.z,Dn.y,vn.z,0,-vn.x,yn.z,0,-yn.x,Dn.z,0,-Dn.x,-vn.y,vn.x,0,-yn.y,yn.x,0,-Dn.y,Dn.x,0];return!Nr(e,oi,ai,li,As)||(e=[1,0,0,0,1,0,0,0,1],!Nr(e,oi,ai,li,As))?!1:(fs.crossVectors(vn,yn),e=[fs.x,fs.y,fs.z],Nr(e,oi,ai,li,As))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Je).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Je).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(nn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),nn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),nn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),nn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),nn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),nn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),nn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),nn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(nn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},nn=[new w,new w,new w,new w,new w,new w,new w,new w],Je=new w,ds=new De,oi=new w,ai=new w,li=new w,vn=new w,yn=new w,Dn=new w,Ji=new w,As=new w,fs=new w,On=new w;function Nr(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){On.fromArray(i,r);let o=s.x*Math.abs(On.x)+s.y*Math.abs(On.y)+s.z*Math.abs(On.z),l=t.dot(On),c=e.dot(On),h=n.dot(On);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var ru=new De,Vi=new w,Lr=new w,qe=class{constructor(t=new w,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):ru.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Vi.subVectors(t,this.center);let e=Vi.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Vi,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Lr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Vi.copy(t.center).add(Lr)),this.expandByPoint(Vi.copy(t.center).sub(Lr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},sn=new w,Dr=new w,ps=new w,En=new w,Or=new w,ms=new w,Qr=new w,ss=class{constructor(t=new w,e=new w(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,sn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=sn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(sn.copy(this.origin).addScaledVector(this.direction,e),sn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Dr.copy(t).add(e).multiplyScalar(.5),ps.copy(e).sub(t).normalize(),En.copy(this.origin).sub(Dr);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ps),o=En.dot(this.direction),l=-En.dot(ps),c=En.lengthSq(),h=Math.abs(1-a*a),d,A,f,m;if(h>0)if(d=a*l-o,A=a*o-l,m=r*h,d>=0)if(A>=-m)if(A<=m){let S=1/h;d*=S,A*=S,f=d*(d+a*A+2*o)+A*(a*d+A+2*l)+c}else A=r,d=Math.max(0,-(a*A+o)),f=-d*d+A*(A+2*l)+c;else A=-r,d=Math.max(0,-(a*A+o)),f=-d*d+A*(A+2*l)+c;else A<=-m?(d=Math.max(0,-(-a*r+o)),A=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+A*(A+2*l)+c):A<=m?(d=0,A=Math.min(Math.max(-r,-l),r),f=A*(A+2*l)+c):(d=Math.max(0,-(a*r+o)),A=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+A*(A+2*l)+c);else A=a>0?-r:r,d=Math.max(0,-(a*A+o)),f=-d*d+A*(A+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Dr).addScaledVector(ps,A),f}intersectSphere(t,e){sn.subVectors(t.center,this.origin);let n=sn.dot(this.direction),s=sn.dot(sn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,A=this.origin;return c>=0?(n=(t.min.x-A.x)*c,s=(t.max.x-A.x)*c):(n=(t.max.x-A.x)*c,s=(t.min.x-A.x)*c),h>=0?(r=(t.min.y-A.y)*h,a=(t.max.y-A.y)*h):(r=(t.max.y-A.y)*h,a=(t.min.y-A.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-A.z)*d,l=(t.max.z-A.z)*d):(o=(t.max.z-A.z)*d,l=(t.min.z-A.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,sn)!==null}intersectTriangle(t,e,n,s,r){Or.subVectors(e,t),ms.subVectors(n,t),Qr.crossVectors(Or,ms);let a=this.direction.dot(Qr),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;En.subVectors(this.origin,t);let l=o*this.direction.dot(ms.crossVectors(En,ms));if(l<0)return null;let c=o*this.direction.dot(Or.cross(En));if(c<0||l+c>a)return null;let h=-o*En.dot(Qr);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ne=class i{constructor(t,e,n,s,r,a,o,l,c,h,d,A,f,m,S,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,d,A,f,m,S,p)}set(t,e,n,s,r,a,o,l,c,h,d,A,f,m,S,p){let u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=a,u[9]=o,u[13]=l,u[2]=c,u[6]=h,u[10]=d,u[14]=A,u[3]=f,u[7]=m,u[11]=S,u[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/ci.setFromMatrixColumn(t,0).length(),r=1/ci.setFromMatrixColumn(t,1).length(),a=1/ci.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let A=a*h,f=a*d,m=o*h,S=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+m*c,e[5]=A-S*c,e[9]=-o*l,e[2]=S-A*c,e[6]=m+f*c,e[10]=a*l}else if(t.order==="YXZ"){let A=l*h,f=l*d,m=c*h,S=c*d;e[0]=A+S*o,e[4]=m*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-m,e[6]=S+A*o,e[10]=a*l}else if(t.order==="ZXY"){let A=l*h,f=l*d,m=c*h,S=c*d;e[0]=A-S*o,e[4]=-a*d,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*h,e[9]=S-A*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let A=a*h,f=a*d,m=o*h,S=o*d;e[0]=l*h,e[4]=m*c-f,e[8]=A*c+S,e[1]=l*d,e[5]=S*c+A,e[9]=f*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let A=a*l,f=a*c,m=o*l,S=o*c;e[0]=l*h,e[4]=S-A*d,e[8]=m*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+m,e[10]=A-S*d}else if(t.order==="XZY"){let A=a*l,f=a*c,m=o*l,S=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=A*d+S,e[5]=a*h,e[9]=f*d-m,e[2]=m*d-f,e[6]=o*h,e[10]=S*d+A}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ou,t,au)}lookAt(t,e,n){let s=this.elements;return ke.subVectors(t,e),ke.lengthSq()===0&&(ke.z=1),ke.normalize(),Mn.crossVectors(n,ke),Mn.lengthSq()===0&&(Math.abs(n.z)===1?ke.x+=1e-4:ke.z+=1e-4,ke.normalize(),Mn.crossVectors(n,ke)),Mn.normalize(),gs.crossVectors(ke,Mn),s[0]=Mn.x,s[4]=gs.x,s[8]=ke.x,s[1]=Mn.y,s[5]=gs.y,s[9]=ke.y,s[2]=Mn.z,s[6]=gs.z,s[10]=ke.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],A=n[9],f=n[13],m=n[2],S=n[6],p=n[10],u=n[14],C=n[3],M=n[7],v=n[11],D=n[15],I=s[0],B=s[4],N=s[8],y=s[12],x=s[1],b=s[5],V=s[9],L=s[13],G=s[2],Y=s[6],H=s[10],$=s[14],K=s[3],rt=s[7],ft=s[11],vt=s[15];return r[0]=a*I+o*x+l*G+c*K,r[4]=a*B+o*b+l*Y+c*rt,r[8]=a*N+o*V+l*H+c*ft,r[12]=a*y+o*L+l*$+c*vt,r[1]=h*I+d*x+A*G+f*K,r[5]=h*B+d*b+A*Y+f*rt,r[9]=h*N+d*V+A*H+f*ft,r[13]=h*y+d*L+A*$+f*vt,r[2]=m*I+S*x+p*G+u*K,r[6]=m*B+S*b+p*Y+u*rt,r[10]=m*N+S*V+p*H+u*ft,r[14]=m*y+S*L+p*$+u*vt,r[3]=C*I+M*x+v*G+D*K,r[7]=C*B+M*b+v*Y+D*rt,r[11]=C*N+M*V+v*H+D*ft,r[15]=C*y+M*L+v*$+D*vt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],A=t[10],f=t[14],m=t[3],S=t[7],p=t[11],u=t[15];return m*(+r*l*d-s*c*d-r*o*A+n*c*A+s*o*f-n*l*f)+S*(+e*l*f-e*c*A+r*a*A-s*a*f+s*c*h-r*l*h)+p*(+e*c*d-e*o*f-r*a*d+n*a*f+r*o*h-n*c*h)+u*(-s*o*h-e*l*d+e*o*A+s*a*d-n*a*A+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],A=t[10],f=t[11],m=t[12],S=t[13],p=t[14],u=t[15],C=d*p*c-S*A*c+S*l*f-o*p*f-d*l*u+o*A*u,M=m*A*c-h*p*c-m*l*f+a*p*f+h*l*u-a*A*u,v=h*S*c-m*d*c+m*o*f-a*S*f-h*o*u+a*d*u,D=m*d*l-h*S*l-m*o*A+a*S*A+h*o*p-a*d*p,I=e*C+n*M+s*v+r*D;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/I;return t[0]=C*B,t[1]=(S*A*r-d*p*r-S*s*f+n*p*f+d*s*u-n*A*u)*B,t[2]=(o*p*r-S*l*r+S*s*c-n*p*c-o*s*u+n*l*u)*B,t[3]=(d*l*r-o*A*r-d*s*c+n*A*c+o*s*f-n*l*f)*B,t[4]=M*B,t[5]=(h*p*r-m*A*r+m*s*f-e*p*f-h*s*u+e*A*u)*B,t[6]=(m*l*r-a*p*r-m*s*c+e*p*c+a*s*u-e*l*u)*B,t[7]=(a*A*r-h*l*r+h*s*c-e*A*c-a*s*f+e*l*f)*B,t[8]=v*B,t[9]=(m*d*r-h*S*r-m*n*f+e*S*f+h*n*u-e*d*u)*B,t[10]=(a*S*r-m*o*r+m*n*c-e*S*c-a*n*u+e*o*u)*B,t[11]=(h*o*r-a*d*r-h*n*c+e*d*c+a*n*f-e*o*f)*B,t[12]=D*B,t[13]=(h*S*s-m*d*s+m*n*A-e*S*A-h*n*p+e*d*p)*B,t[14]=(m*o*s-a*S*s-m*n*l+e*S*l+a*n*p-e*o*p)*B,t[15]=(a*d*s-h*o*s+h*n*l-e*d*l-a*n*A+e*o*A)*B,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,A=r*c,f=r*h,m=r*d,S=a*h,p=a*d,u=o*d,C=l*c,M=l*h,v=l*d,D=n.x,I=n.y,B=n.z;return s[0]=(1-(S+u))*D,s[1]=(f+v)*D,s[2]=(m-M)*D,s[3]=0,s[4]=(f-v)*I,s[5]=(1-(A+u))*I,s[6]=(p+C)*I,s[7]=0,s[8]=(m+M)*B,s[9]=(p-C)*B,s[10]=(1-(A+S))*B,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=ci.set(s[0],s[1],s[2]).length(),a=ci.set(s[4],s[5],s[6]).length(),o=ci.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Ve.copy(this);let c=1/r,h=1/a,d=1/o;return Ve.elements[0]*=c,Ve.elements[1]*=c,Ve.elements[2]*=c,Ve.elements[4]*=h,Ve.elements[5]*=h,Ve.elements[6]*=h,Ve.elements[8]*=d,Ve.elements[9]*=d,Ve.elements[10]*=d,e.setFromRotationMatrix(Ve),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=dn){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),A=(n+s)/(n-s),f,m;if(o===dn)f=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===qs)f=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=A,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=dn){let l=this.elements,c=1/(e-t),h=1/(n-s),d=1/(a-r),A=(e+t)*c,f=(n+s)*h,m,S;if(o===dn)m=(a+r)*d,S=-2*d;else if(o===qs)m=r*d,S=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-A,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=S,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ci=new w,Ve=new ne,ou=new w(0,0,0),au=new w(1,1,1),Mn=new w,gs=new w,ke=new w,Sl=new ne,_l=new Pn,gn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],A=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(A,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ue(A,-1,1)),Math.abs(A)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ue(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(A,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ue(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(A,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Sl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Sl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return _l.setFromEuler(this),this.setFromQuaternion(_l,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gn.DEFAULT_ORDER="XYZ";var Zs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},lu=0,xl=new w,hi=new Pn,rn=new ne,Ss=new w,Ki=new w,cu=new w,hu=new Pn,vl=new w(1,0,0),yl=new w(0,1,0),El=new w(0,0,1),Ml={type:"added"},uu={type:"removed"},ui={type:"childadded",child:null},zr={type:"childremoved",child:null},Re=class i extends Fn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lu++}),this.uuid=An(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new w,e=new gn,n=new Pn,s=new w(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ne},normalMatrix:{value:new Ut}}),this.matrix=new ne,this.matrixWorld=new ne,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return hi.setFromAxisAngle(t,e),this.quaternion.multiply(hi),this}rotateOnWorldAxis(t,e){return hi.setFromAxisAngle(t,e),this.quaternion.premultiply(hi),this}rotateX(t){return this.rotateOnAxis(vl,t)}rotateY(t){return this.rotateOnAxis(yl,t)}rotateZ(t){return this.rotateOnAxis(El,t)}translateOnAxis(t,e){return xl.copy(t).applyQuaternion(this.quaternion),this.position.add(xl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(vl,t)}translateY(t){return this.translateOnAxis(yl,t)}translateZ(t){return this.translateOnAxis(El,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(rn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ss.copy(t):Ss.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ki.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rn.lookAt(Ki,Ss,this.up):rn.lookAt(Ss,Ki,this.up),this.quaternion.setFromRotationMatrix(rn),s&&(rn.extractRotation(s.matrixWorld),hi.setFromRotationMatrix(rn),this.quaternion.premultiply(hi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ml),ui.child=t,this.dispatchEvent(ui),ui.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(uu),zr.child=t,this.dispatchEvent(zr),zr.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),rn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),rn.multiply(t.parent.matrixWorld)),t.applyMatrix4(rn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ml),ui.child=t,this.dispatchEvent(ui),ui.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ki,t,cu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ki,hu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),A=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),A.length>0&&(n.skeletons=A),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Re.DEFAULT_UP=new w(0,1,0);Re.DEFAULT_MATRIX_AUTO_UPDATE=!0;Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ke=new w,on=new w,Jr=new w,an=new w,di=new w,Ai=new w,Cl=new w,Vr=new w,Kr=new w,Gr=new w,Wr=new $t,Hr=new $t,qr=new $t,Tn=class i{constructor(t=new w,e=new w,n=new w){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ke.subVectors(t,e),s.cross(Ke);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ke.subVectors(s,e),on.subVectors(n,e),Jr.subVectors(t,e);let a=Ke.dot(Ke),o=Ke.dot(on),l=Ke.dot(Jr),c=on.dot(on),h=on.dot(Jr),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let A=1/d,f=(c*l-o*h)*A,m=(a*h-o*l)*A;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,an)===null?!1:an.x>=0&&an.y>=0&&an.x+an.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,an)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,an.x),l.addScaledVector(a,an.y),l.addScaledVector(o,an.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Wr.setScalar(0),Hr.setScalar(0),qr.setScalar(0),Wr.fromBufferAttribute(t,e),Hr.fromBufferAttribute(t,n),qr.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Wr,r.x),a.addScaledVector(Hr,r.y),a.addScaledVector(qr,r.z),a}static isFrontFacing(t,e,n,s){return Ke.subVectors(n,e),on.subVectors(t,e),Ke.cross(on).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ke.subVectors(this.c,this.b),on.subVectors(this.a,this.b),Ke.cross(on).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;di.subVectors(s,n),Ai.subVectors(r,n),Vr.subVectors(t,n);let l=di.dot(Vr),c=Ai.dot(Vr);if(l<=0&&c<=0)return e.copy(n);Kr.subVectors(t,s);let h=di.dot(Kr),d=Ai.dot(Kr);if(h>=0&&d<=h)return e.copy(s);let A=l*d-h*c;if(A<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(di,a);Gr.subVectors(t,r);let f=di.dot(Gr),m=Ai.dot(Gr);if(m>=0&&f<=m)return e.copy(r);let S=f*c-l*m;if(S<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(Ai,o);let p=h*m-f*d;if(p<=0&&d-h>=0&&f-m>=0)return Cl.subVectors(r,s),o=(d-h)/(d-h+(f-m)),e.copy(s).addScaledVector(Cl,o);let u=1/(p+S+A);return a=S*u,o=A*u,e.copy(n).addScaledVector(di,a).addScaledVector(Ai,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Tc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Cn={h:0,s:0,l:0},_s={h:0,s:0,l:0};function Yr(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Vt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Vt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Vt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Vt.workingColorSpace){if(t=La(t,1),e=ue(e,0,1),n=ue(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Yr(a,r,t+1/3),this.g=Yr(a,r,t),this.b=Yr(a,r,t-1/3)}return Vt.toWorkingColorSpace(this,s),this}setStyle(t,e=xe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=xe){let n=Tc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=fn(t.r),this.g=fn(t.g),this.b=fn(t.b),this}copyLinearToSRGB(t){return this.r=Ci(t.r),this.g=Ci(t.g),this.b=Ci(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=xe){return Vt.fromWorkingColorSpace(_e.copy(this),t),Math.round(ue(_e.r*255,0,255))*65536+Math.round(ue(_e.g*255,0,255))*256+Math.round(ue(_e.b*255,0,255))}getHexString(t=xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Vt.workingColorSpace){Vt.fromWorkingColorSpace(_e.copy(this),e);let n=_e.r,s=_e.g,r=_e.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Vt.workingColorSpace){return Vt.fromWorkingColorSpace(_e.copy(this),e),t.r=_e.r,t.g=_e.g,t.b=_e.b,t}getStyle(t=xe){Vt.fromWorkingColorSpace(_e.copy(this),t);let e=_e.r,n=_e.g,s=_e.b;return t!==xe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Cn),this.setHSL(Cn.h+t,Cn.s+e,Cn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Cn),t.getHSL(_s);let n=ji(Cn.h,_s.h,e),s=ji(Cn.s,_s.s,e),r=ji(Cn.l,_s.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_e=new zt;zt.NAMES=Tc;var du=0,Sn=class extends Fn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:du++}),this.uuid=An(),this.name="",this.blending=Ei,this.side=Un,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ho,this.blendDst=uo,this.blendEquation=Gn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=bi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ll,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=si,this.stencilZFail=si,this.stencilZPass=si,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ei&&(n.blending=this.blending),this.side!==Un&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ho&&(n.blendSrc=this.blendSrc),this.blendDst!==uo&&(n.blendDst=this.blendDst),this.blendEquation!==Gn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==bi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ll&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==si&&(n.stencilFail=this.stencilFail),this.stencilZFail!==si&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==si&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},$s=class extends Sn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=Ac,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var oe=new w,xs=new Ot,Ee=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Zo,this.updateRanges=[],this.gpuType=un,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)xs.fromBufferAttribute(this,e),xs.applyMatrix3(t),this.setXY(e,xs.x,xs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)oe.fromBufferAttribute(this,e),oe.applyMatrix3(t),this.setXYZ(e,oe.x,oe.y,oe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)oe.fromBufferAttribute(this,e),oe.applyMatrix4(t),this.setXYZ(e,oe.x,oe.y,oe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)oe.fromBufferAttribute(this,e),oe.applyNormalMatrix(t),this.setXYZ(e,oe.x,oe.y,oe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)oe.fromBufferAttribute(this,e),oe.transformDirection(t),this.setXYZ(e,oe.x,oe.y,oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ge(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=qt(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ge(e,this.array)),e}setX(t,e){return this.normalized&&(e=qt(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ge(e,this.array)),e}setY(t,e){return this.normalized&&(e=qt(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ge(e,this.array)),e}setZ(t,e){return this.normalized&&(e=qt(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ge(e,this.array)),e}setW(t,e){return this.normalized&&(e=qt(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=qt(e,this.array),n=qt(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=qt(e,this.array),n=qt(n,this.array),s=qt(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=qt(e,this.array),n=qt(n,this.array),s=qt(s,this.array),r=qt(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Zo&&(t.usage=this.usage),t}};var js=class extends Ee{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var tr=class extends Ee{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var de=class extends Ee{constructor(t,e,n){super(new Float32Array(t),e,n)}},Au=0,Ne=new ne,Xr=new Re,fi=new w,Fe=new De,Gi=new De,he=new w,Me=class i extends Fn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Au++}),this.uuid=An(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(bc(t)?tr:js)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ut().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ne.makeRotationFromQuaternion(t),this.applyMatrix4(Ne),this}rotateX(t){return Ne.makeRotationX(t),this.applyMatrix4(Ne),this}rotateY(t){return Ne.makeRotationY(t),this.applyMatrix4(Ne),this}rotateZ(t){return Ne.makeRotationZ(t),this.applyMatrix4(Ne),this}translate(t,e,n){return Ne.makeTranslation(t,e,n),this.applyMatrix4(Ne),this}scale(t,e,n){return Ne.makeScale(t,e,n),this.applyMatrix4(Ne),this}lookAt(t){return Xr.lookAt(t),Xr.updateMatrix(),this.applyMatrix4(Xr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fi).negate(),this.translate(fi.x,fi.y,fi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new de(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new De);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new w(-1/0,-1/0,-1/0),new w(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Fe.setFromBufferAttribute(r),this.morphTargetsRelative?(he.addVectors(this.boundingBox.min,Fe.min),this.boundingBox.expandByPoint(he),he.addVectors(this.boundingBox.max,Fe.max),this.boundingBox.expandByPoint(he)):(this.boundingBox.expandByPoint(Fe.min),this.boundingBox.expandByPoint(Fe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qe);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new w,1/0);return}if(t){let n=this.boundingSphere.center;if(Fe.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Gi.setFromBufferAttribute(o),this.morphTargetsRelative?(he.addVectors(Fe.min,Gi.min),Fe.expandByPoint(he),he.addVectors(Fe.max,Gi.max),Fe.expandByPoint(he)):(Fe.expandByPoint(Gi.min),Fe.expandByPoint(Gi.max))}Fe.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)he.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(he));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)he.fromBufferAttribute(o,c),l&&(fi.fromBufferAttribute(t,c),he.add(fi)),s=Math.max(s,n.distanceToSquared(he))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ee(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let N=0;N<n.count;N++)o[N]=new w,l[N]=new w;let c=new w,h=new w,d=new w,A=new Ot,f=new Ot,m=new Ot,S=new w,p=new w;function u(N,y,x){c.fromBufferAttribute(n,N),h.fromBufferAttribute(n,y),d.fromBufferAttribute(n,x),A.fromBufferAttribute(r,N),f.fromBufferAttribute(r,y),m.fromBufferAttribute(r,x),h.sub(c),d.sub(c),f.sub(A),m.sub(A);let b=1/(f.x*m.y-m.x*f.y);isFinite(b)&&(S.copy(h).multiplyScalar(m.y).addScaledVector(d,-f.y).multiplyScalar(b),p.copy(d).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(b),o[N].add(S),o[y].add(S),o[x].add(S),l[N].add(p),l[y].add(p),l[x].add(p))}let C=this.groups;C.length===0&&(C=[{start:0,count:t.count}]);for(let N=0,y=C.length;N<y;++N){let x=C[N],b=x.start,V=x.count;for(let L=b,G=b+V;L<G;L+=3)u(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let M=new w,v=new w,D=new w,I=new w;function B(N){D.fromBufferAttribute(s,N),I.copy(D);let y=o[N];M.copy(y),M.sub(D.multiplyScalar(D.dot(y))).normalize(),v.crossVectors(I,y);let b=v.dot(l[N])<0?-1:1;a.setXYZW(N,M.x,M.y,M.z,b)}for(let N=0,y=C.length;N<y;++N){let x=C[N],b=x.start,V=x.count;for(let L=b,G=b+V;L<G;L+=3)B(t.getX(L+0)),B(t.getX(L+1)),B(t.getX(L+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ee(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let A=0,f=n.count;A<f;A++)n.setXYZ(A,0,0,0);let s=new w,r=new w,a=new w,o=new w,l=new w,c=new w,h=new w,d=new w;if(t)for(let A=0,f=t.count;A<f;A+=3){let m=t.getX(A+0),S=t.getX(A+1),p=t.getX(A+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,S),a.fromBufferAttribute(e,p),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,S),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let A=0,f=e.count;A<f;A+=3)s.fromBufferAttribute(e,A+0),r.fromBufferAttribute(e,A+1),a.fromBufferAttribute(e,A+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(A+0,h.x,h.y,h.z),n.setXYZ(A+1,h.x,h.y,h.z),n.setXYZ(A+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)he.fromBufferAttribute(t,e),he.normalize(),t.setXYZ(e,he.x,he.y,he.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,A=new c.constructor(l.length*h),f=0,m=0;for(let S=0,p=l.length;S<p;S++){o.isInterleavedBufferAttribute?f=l[S]*o.data.stride+o.offset:f=l[S]*h;for(let u=0;u<h;u++)A[m++]=c[f++]}return new Ee(A,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let A=c[h],f=t(A,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,A=c.length;d<A;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let A=0,f=d.length;A<f;A++)h.push(d[A].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Il=new ne,Qn=new ss,vs=new qe,bl=new w,ys=new w,Es=new w,Ms=new w,Zr=new w,Cs=new w,Tl=new w,Is=new w,ve=class extends Re{constructor(t=new Me,e=new $s){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Cs.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&(Zr.fromBufferAttribute(d,t),a?Cs.addScaledVector(Zr,h):Cs.addScaledVector(Zr.sub(e),h))}e.add(Cs)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),vs.copy(n.boundingSphere),vs.applyMatrix4(r),Qn.copy(t.ray).recast(t.near),!(vs.containsPoint(Qn.origin)===!1&&(Qn.intersectSphere(vs,bl)===null||Qn.origin.distanceToSquared(bl)>(t.far-t.near)**2))&&(Il.copy(r).invert(),Qn.copy(t.ray).applyMatrix4(Il),!(n.boundingBox!==null&&Qn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Qn)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,A=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,S=A.length;m<S;m++){let p=A[m],u=a[p.materialIndex],C=Math.max(p.start,f.start),M=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let v=C,D=M;v<D;v+=3){let I=o.getX(v),B=o.getX(v+1),N=o.getX(v+2);s=bs(this,u,t,n,c,h,d,I,B,N),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),S=Math.min(o.count,f.start+f.count);for(let p=m,u=S;p<u;p+=3){let C=o.getX(p),M=o.getX(p+1),v=o.getX(p+2);s=bs(this,a,t,n,c,h,d,C,M,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,S=A.length;m<S;m++){let p=A[m],u=a[p.materialIndex],C=Math.max(p.start,f.start),M=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let v=C,D=M;v<D;v+=3){let I=v,B=v+1,N=v+2;s=bs(this,u,t,n,c,h,d,I,B,N),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),S=Math.min(l.count,f.start+f.count);for(let p=m,u=S;p<u;p+=3){let C=p,M=p+1,v=p+2;s=bs(this,a,t,n,c,h,d,C,M,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function fu(i,t,e,n,s,r,a,o){let l;if(t.side===ye?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Un,o),l===null)return null;Is.copy(o),Is.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Is);return c<e.near||c>e.far?null:{distance:c,point:Is.clone(),object:i}}function bs(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,ys),i.getVertexPosition(l,Es),i.getVertexPosition(c,Ms);let h=fu(i,t,e,n,ys,Es,Ms,Tl);if(h){let d=new w;Tn.getBarycoord(Tl,ys,Es,Ms,d),s&&(h.uv=Tn.getInterpolatedAttribute(s,o,l,c,d,new Ot)),r&&(h.uv1=Tn.getInterpolatedAttribute(r,o,l,c,d,new Ot)),a&&(h.normal=Tn.getInterpolatedAttribute(a,o,l,c,d,new w),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let A={a:o,b:l,c,normal:new w,materialIndex:0};Tn.getNormal(ys,Es,Ms,A.normal),h.face=A,h.barycoord=d}return h}var rs=class i extends Me{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],A=0,f=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new de(c,3)),this.setAttribute("normal",new de(h,3)),this.setAttribute("uv",new de(d,2));function m(S,p,u,C,M,v,D,I,B,N,y){let x=v/B,b=D/N,V=v/2,L=D/2,G=I/2,Y=B+1,H=N+1,$=0,K=0,rt=new w;for(let ft=0;ft<H;ft++){let vt=ft*b-L;for(let wt=0;wt<Y;wt++){let Jt=wt*x-V;rt[S]=Jt*C,rt[p]=vt*M,rt[u]=G,c.push(rt.x,rt.y,rt.z),rt[S]=0,rt[p]=0,rt[u]=I>0?1:-1,h.push(rt.x,rt.y,rt.z),d.push(wt/B),d.push(1-ft/N),$+=1}}for(let ft=0;ft<N;ft++)for(let vt=0;vt<B;vt++){let wt=A+vt+Y*ft,Jt=A+vt+Y*(ft+1),q=A+(vt+1)+Y*(ft+1),j=A+(vt+1)+Y*ft;l.push(wt,Jt,j),l.push(Jt,q,j),K+=6}o.addGroup(f,K,y),f+=K,A+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ui(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ie(i){let t={};for(let e=0;e<i.length;e++){let n=Ui(i[e]);for(let s in n)t[s]=n[s]}return t}function pu(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function wc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Vt.workingColorSpace}var yr={clone:Ui,merge:Ie},mu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ae=class extends Sn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mu,this.fragmentShader=gu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ui(t.uniforms),this.uniformsGroups=pu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},er=class extends Re{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ne,this.projectionMatrix=new ne,this.projectionMatrixInverse=new ne,this.coordinateSystem=dn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},In=new w,wl=new Ot,Bl=new Ot,be=class extends er{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ns*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan($i*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ns*2*Math.atan(Math.tan($i*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){In.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(In.x,In.y).multiplyScalar(-t/In.z),In.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(In.x,In.y).multiplyScalar(-t/In.z)}getViewSize(t,e){return this.getViewBounds(t,wl,Bl),e.subVectors(Bl,wl)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan($i*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},pi=-90,mi=1,ea=class extends Re{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new be(pi,mi,t,e);s.layers=this.layers,this.add(s);let r=new be(pi,mi,t,e);r.layers=this.layers,this.add(r);let a=new be(pi,mi,t,e);a.layers=this.layers,this.add(a);let o=new be(pi,mi,t,e);o.layers=this.layers,this.add(o);let l=new be(pi,mi,t,e);l.layers=this.layers,this.add(l);let c=new be(pi,mi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===dn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===qs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),A=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let S=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=S,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,A,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},nr=class extends Be{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ti,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},na=class extends mn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new nr(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Le}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new rs(5,5,5),r=new Ae({name:"CubemapFromEquirect",uniforms:Ui(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ye,blending:Bn});r.uniforms.tEquirect.value=e;let a=new ve(s,r),o=e.minFilter;return e.minFilter===qn&&(e.minFilter=Le),new ea(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},$r=new w,Su=new w,_u=new Ut,cn=class{constructor(t=new w(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=$r.subVectors(n,e).cross(Su.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta($r),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||_u.getNormalMatrix(t),s=this.coplanarPoint($r).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},zn=new qe,Ts=new w,ir=class{constructor(t=new cn,e=new cn,n=new cn,s=new cn,r=new cn,a=new cn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=dn){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],d=s[6],A=s[7],f=s[8],m=s[9],S=s[10],p=s[11],u=s[12],C=s[13],M=s[14],v=s[15];if(n[0].setComponents(l-r,A-c,p-f,v-u).normalize(),n[1].setComponents(l+r,A+c,p+f,v+u).normalize(),n[2].setComponents(l+a,A+h,p+m,v+C).normalize(),n[3].setComponents(l-a,A-h,p-m,v-C).normalize(),n[4].setComponents(l-o,A-d,p-S,v-M).normalize(),e===dn)n[5].setComponents(l+o,A+d,p+S,v+M).normalize();else if(e===qs)n[5].setComponents(o,d,S,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),zn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),zn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(zn)}intersectsSprite(t){return zn.center.set(0,0,0),zn.radius=.7071067811865476,zn.applyMatrix4(t.matrixWorld),this.intersectsSphere(zn)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ts.x=s.normal.x>0?t.max.x:t.min.x,Ts.y=s.normal.y>0?t.max.y:t.min.y,Ts.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ts)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Bc(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function xu(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,d=c.byteLength,A=i.createBuffer();i.bindBuffer(l,A),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:A,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,h);else{d.sort((f,m)=>f.start-m.start);let A=0;for(let f=1;f<d.length;f++){let m=d[A],S=d[f];S.start<=m.start+m.count+1?m.count=Math.max(m.count,S.start+S.count-m.start):(++A,d[A]=S)}d.length=A+1;for(let f=0,m=d.length;f<m;f++){let S=d[f];i.bufferSubData(c,S.start*h.BYTES_PER_ELEMENT,h,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var sr=class i extends Me{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=t/o,A=e/l,f=[],m=[],S=[],p=[];for(let u=0;u<h;u++){let C=u*A-a;for(let M=0;M<c;M++){let v=M*d-r;m.push(v,-C,0),S.push(0,0,1),p.push(M/o),p.push(1-u/l)}}for(let u=0;u<l;u++)for(let C=0;C<o;C++){let M=C+c*u,v=C+c*(u+1),D=C+1+c*(u+1),I=C+1+c*u;f.push(M,v,I),f.push(v,D,I)}this.setIndex(f),this.setAttribute("position",new de(m,3)),this.setAttribute("normal",new de(S,3)),this.setAttribute("uv",new de(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},vu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yu=`#ifdef USE_ALPHAHASH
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
#endif`,Eu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Iu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bu=`#ifdef USE_AOMAP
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
#endif`,Tu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wu=`#ifdef USE_BATCHING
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
#endif`,Bu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ru=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Uu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ku=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Fu=`#ifdef USE_IRIDESCENCE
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
#endif`,Pu=`#ifdef USE_BUMPMAP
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
#endif`,Nu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Du=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ou=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,zu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ju=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Vu=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ku=`#define PI 3.141592653589793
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
} // validated`,Gu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Wu=`vec3 transformedNormal = objectNormal;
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
#endif`,Hu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zu="gl_FragColor = linearToOutputTexel( gl_FragColor );",$u=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ju=`#ifdef USE_ENVMAP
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
#endif`,td=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ed=`#ifdef USE_ENVMAP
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
#endif`,nd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,id=`#ifdef USE_ENVMAP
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
#endif`,sd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,od=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ad=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ld=`#ifdef USE_GRADIENTMAP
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
}`,cd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ud=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dd=`uniform bool receiveShadow;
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
#endif`,Ad=`#ifdef USE_ENVMAP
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
#endif`,fd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,md=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sd=`PhysicalMaterial material;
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
#endif`,_d=`struct PhysicalMaterial {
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
}`,xd=`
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
#endif`,vd=`#if defined( RE_IndirectDiffuse )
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
#endif`,yd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ed=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Md=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Id=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Td=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bd=`#if defined( USE_POINTS_UV )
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
#endif`,Rd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ud=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Pd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nd=`#ifdef USE_MORPHTARGETS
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
#endif`,Ld=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Od=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Qd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Vd=`#ifdef USE_NORMALMAP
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
#endif`,Kd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Yd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Xd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$d=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,eA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,iA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rA=`float getShadowMask() {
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
}`,oA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,aA=`#ifdef USE_SKINNING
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
#endif`,lA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cA=`#ifdef USE_SKINNING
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
#endif`,hA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,uA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,AA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fA=`#ifdef USE_TRANSMISSION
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
#endif`,pA=`#ifdef USE_TRANSMISSION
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
#endif`,mA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,SA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_A=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,xA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vA=`uniform sampler2D t2D;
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
}`,yA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,EA=`#ifdef ENVMAP_TYPE_CUBE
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
}`,MA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,CA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,IA=`#include <common>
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
}`,bA=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,TA=`#define DISTANCE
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
}`,wA=`#define DISTANCE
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
}`,BA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,RA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,UA=`uniform float scale;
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
}`,kA=`uniform vec3 diffuse;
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
}`,FA=`#include <common>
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
}`,PA=`uniform vec3 diffuse;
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
}`,NA=`#define LAMBERT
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
}`,LA=`#define LAMBERT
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
}`,DA=`#define MATCAP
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
}`,OA=`#define MATCAP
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
}`,QA=`#define NORMAL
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
}`,zA=`#define NORMAL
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
}`,JA=`#define PHONG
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
}`,VA=`#define PHONG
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
}`,KA=`#define STANDARD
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
}`,GA=`#define STANDARD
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
}`,WA=`#define TOON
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
}`,HA=`#define TOON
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
}`,qA=`uniform float size;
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
}`,YA=`uniform vec3 diffuse;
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
}`,XA=`#include <common>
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
}`,ZA=`uniform vec3 color;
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
}`,$A=`uniform float rotation;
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
}`,jA=`uniform vec3 diffuse;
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
}`,Pt={alphahash_fragment:vu,alphahash_pars_fragment:yu,alphamap_fragment:Eu,alphamap_pars_fragment:Mu,alphatest_fragment:Cu,alphatest_pars_fragment:Iu,aomap_fragment:bu,aomap_pars_fragment:Tu,batching_pars_vertex:wu,batching_vertex:Bu,begin_vertex:Ru,beginnormal_vertex:Uu,bsdfs:ku,iridescence_fragment:Fu,bumpmap_pars_fragment:Pu,clipping_planes_fragment:Nu,clipping_planes_pars_fragment:Lu,clipping_planes_pars_vertex:Du,clipping_planes_vertex:Ou,color_fragment:Qu,color_pars_fragment:zu,color_pars_vertex:Ju,color_vertex:Vu,common:Ku,cube_uv_reflection_fragment:Gu,defaultnormal_vertex:Wu,displacementmap_pars_vertex:Hu,displacementmap_vertex:qu,emissivemap_fragment:Yu,emissivemap_pars_fragment:Xu,colorspace_fragment:Zu,colorspace_pars_fragment:$u,envmap_fragment:ju,envmap_common_pars_fragment:td,envmap_pars_fragment:ed,envmap_pars_vertex:nd,envmap_physical_pars_fragment:Ad,envmap_vertex:id,fog_vertex:sd,fog_pars_vertex:rd,fog_fragment:od,fog_pars_fragment:ad,gradientmap_pars_fragment:ld,lightmap_pars_fragment:cd,lights_lambert_fragment:hd,lights_lambert_pars_fragment:ud,lights_pars_begin:dd,lights_toon_fragment:fd,lights_toon_pars_fragment:pd,lights_phong_fragment:md,lights_phong_pars_fragment:gd,lights_physical_fragment:Sd,lights_physical_pars_fragment:_d,lights_fragment_begin:xd,lights_fragment_maps:vd,lights_fragment_end:yd,logdepthbuf_fragment:Ed,logdepthbuf_pars_fragment:Md,logdepthbuf_pars_vertex:Cd,logdepthbuf_vertex:Id,map_fragment:bd,map_pars_fragment:Td,map_particle_fragment:wd,map_particle_pars_fragment:Bd,metalnessmap_fragment:Rd,metalnessmap_pars_fragment:Ud,morphinstance_vertex:kd,morphcolor_vertex:Fd,morphnormal_vertex:Pd,morphtarget_pars_vertex:Nd,morphtarget_vertex:Ld,normal_fragment_begin:Dd,normal_fragment_maps:Od,normal_pars_fragment:Qd,normal_pars_vertex:zd,normal_vertex:Jd,normalmap_pars_fragment:Vd,clearcoat_normal_fragment_begin:Kd,clearcoat_normal_fragment_maps:Gd,clearcoat_pars_fragment:Wd,iridescence_pars_fragment:Hd,opaque_fragment:qd,packing:Yd,premultiplied_alpha_fragment:Xd,project_vertex:Zd,dithering_fragment:$d,dithering_pars_fragment:jd,roughnessmap_fragment:tA,roughnessmap_pars_fragment:eA,shadowmap_pars_fragment:nA,shadowmap_pars_vertex:iA,shadowmap_vertex:sA,shadowmask_pars_fragment:rA,skinbase_vertex:oA,skinning_pars_vertex:aA,skinning_vertex:lA,skinnormal_vertex:cA,specularmap_fragment:hA,specularmap_pars_fragment:uA,tonemapping_fragment:dA,tonemapping_pars_fragment:AA,transmission_fragment:fA,transmission_pars_fragment:pA,uv_pars_fragment:mA,uv_pars_vertex:gA,uv_vertex:SA,worldpos_vertex:_A,background_vert:xA,background_frag:vA,backgroundCube_vert:yA,backgroundCube_frag:EA,cube_vert:MA,cube_frag:CA,depth_vert:IA,depth_frag:bA,distanceRGBA_vert:TA,distanceRGBA_frag:wA,equirect_vert:BA,equirect_frag:RA,linedashed_vert:UA,linedashed_frag:kA,meshbasic_vert:FA,meshbasic_frag:PA,meshlambert_vert:NA,meshlambert_frag:LA,meshmatcap_vert:DA,meshmatcap_frag:OA,meshnormal_vert:QA,meshnormal_frag:zA,meshphong_vert:JA,meshphong_frag:VA,meshphysical_vert:KA,meshphysical_frag:GA,meshtoon_vert:WA,meshtoon_frag:HA,points_vert:qA,points_frag:YA,shadow_vert:XA,shadow_frag:ZA,sprite_vert:$A,sprite_frag:jA},st={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ut}},envmap:{envMap:{value:null},envMapRotation:{value:new Ut},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ut},normalScale:{value:new Ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0},uvTransform:{value:new Ut}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new Ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}}},Te={basic:{uniforms:Ie([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.fog]),vertexShader:Pt.meshbasic_vert,fragmentShader:Pt.meshbasic_frag},lambert:{uniforms:Ie([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.fog,st.lights,{emissive:{value:new zt(0)}}]),vertexShader:Pt.meshlambert_vert,fragmentShader:Pt.meshlambert_frag},phong:{uniforms:Ie([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.fog,st.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30}}]),vertexShader:Pt.meshphong_vert,fragmentShader:Pt.meshphong_frag},standard:{uniforms:Ie([st.common,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.roughnessmap,st.metalnessmap,st.fog,st.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Pt.meshphysical_vert,fragmentShader:Pt.meshphysical_frag},toon:{uniforms:Ie([st.common,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.gradientmap,st.fog,st.lights,{emissive:{value:new zt(0)}}]),vertexShader:Pt.meshtoon_vert,fragmentShader:Pt.meshtoon_frag},matcap:{uniforms:Ie([st.common,st.bumpmap,st.normalmap,st.displacementmap,st.fog,{matcap:{value:null}}]),vertexShader:Pt.meshmatcap_vert,fragmentShader:Pt.meshmatcap_frag},points:{uniforms:Ie([st.points,st.fog]),vertexShader:Pt.points_vert,fragmentShader:Pt.points_frag},dashed:{uniforms:Ie([st.common,st.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Pt.linedashed_vert,fragmentShader:Pt.linedashed_frag},depth:{uniforms:Ie([st.common,st.displacementmap]),vertexShader:Pt.depth_vert,fragmentShader:Pt.depth_frag},normal:{uniforms:Ie([st.common,st.bumpmap,st.normalmap,st.displacementmap,{opacity:{value:1}}]),vertexShader:Pt.meshnormal_vert,fragmentShader:Pt.meshnormal_frag},sprite:{uniforms:Ie([st.sprite,st.fog]),vertexShader:Pt.sprite_vert,fragmentShader:Pt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Pt.background_vert,fragmentShader:Pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ut}},vertexShader:Pt.backgroundCube_vert,fragmentShader:Pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Pt.cube_vert,fragmentShader:Pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Pt.equirect_vert,fragmentShader:Pt.equirect_frag},distanceRGBA:{uniforms:Ie([st.common,st.displacementmap,{referencePosition:{value:new w},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Pt.distanceRGBA_vert,fragmentShader:Pt.distanceRGBA_frag},shadow:{uniforms:Ie([st.lights,st.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:Pt.shadow_vert,fragmentShader:Pt.shadow_frag}};Te.physical={uniforms:Ie([Te.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ut},clearcoatNormalScale:{value:new Ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ut},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ut},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ut},transmissionSamplerSize:{value:new Ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ut},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ut},anisotropyVector:{value:new Ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ut}}]),vertexShader:Pt.meshphysical_vert,fragmentShader:Pt.meshphysical_frag};var ws={r:0,b:0,g:0},Jn=new gn,tf=new ne;function ef(i,t,e,n,s,r,a){let o=new zt(0),l=r===!0?0:1,c,h,d=null,A=0,f=null;function m(C){let M=C.isScene===!0?C.background:null;return M&&M.isTexture&&(M=(C.backgroundBlurriness>0?e:t).get(M)),M}function S(C){let M=!1,v=m(C);v===null?u(o,l):v&&v.isColor&&(u(v,1),M=!0);let D=i.xr.getEnvironmentBlendMode();D==="additive"?n.buffers.color.setClear(0,0,0,1,a):D==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(C,M){let v=m(M);v&&(v.isCubeTexture||v.mapping===xr)?(h===void 0&&(h=new ve(new rs(1,1,1),new Ae({name:"BackgroundCubeMaterial",uniforms:Ui(Te.backgroundCube.uniforms),vertexShader:Te.backgroundCube.vertexShader,fragmentShader:Te.backgroundCube.fragmentShader,side:ye,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(D,I,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Jn.copy(M.backgroundRotation),Jn.x*=-1,Jn.y*=-1,Jn.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Jn.y*=-1,Jn.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(tf.makeRotationFromEuler(Jn)),h.material.toneMapped=Vt.getTransfer(v.colorSpace)!==Xt,(d!==v||A!==v.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,d=v,A=v.version,f=i.toneMapping),h.layers.enableAll(),C.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new ve(new sr(2,2),new Ae({name:"BackgroundMaterial",uniforms:Ui(Te.background.uniforms),vertexShader:Te.background.vertexShader,fragmentShader:Te.background.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Vt.getTransfer(v.colorSpace)!==Xt,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(d!==v||A!==v.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,d=v,A=v.version,f=i.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null))}function u(C,M){C.getRGB(ws,wc(i)),n.buffers.color.setClear(ws.r,ws.g,ws.b,M,a)}return{getClearColor:function(){return o},setClearColor:function(C,M=1){o.set(C),l=M,u(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(C){l=C,u(o,l)},render:S,addToRenderList:p}}function nf(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=A(null),r=s,a=!1;function o(x,b,V,L,G){let Y=!1,H=d(L,V,b);r!==H&&(r=H,c(r.object)),Y=f(x,L,V,G),Y&&m(x,L,V,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,v(x,b,V,L),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return i.createVertexArray()}function c(x){return i.bindVertexArray(x)}function h(x){return i.deleteVertexArray(x)}function d(x,b,V){let L=V.wireframe===!0,G=n[x.id];G===void 0&&(G={},n[x.id]=G);let Y=G[b.id];Y===void 0&&(Y={},G[b.id]=Y);let H=Y[L];return H===void 0&&(H=A(l()),Y[L]=H),H}function A(x){let b=[],V=[],L=[];for(let G=0;G<e;G++)b[G]=0,V[G]=0,L[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:V,attributeDivisors:L,object:x,attributes:{},index:null}}function f(x,b,V,L){let G=r.attributes,Y=b.attributes,H=0,$=V.getAttributes();for(let K in $)if($[K].location>=0){let ft=G[K],vt=Y[K];if(vt===void 0&&(K==="instanceMatrix"&&x.instanceMatrix&&(vt=x.instanceMatrix),K==="instanceColor"&&x.instanceColor&&(vt=x.instanceColor)),ft===void 0||ft.attribute!==vt||vt&&ft.data!==vt.data)return!0;H++}return r.attributesNum!==H||r.index!==L}function m(x,b,V,L){let G={},Y=b.attributes,H=0,$=V.getAttributes();for(let K in $)if($[K].location>=0){let ft=Y[K];ft===void 0&&(K==="instanceMatrix"&&x.instanceMatrix&&(ft=x.instanceMatrix),K==="instanceColor"&&x.instanceColor&&(ft=x.instanceColor));let vt={};vt.attribute=ft,ft&&ft.data&&(vt.data=ft.data),G[K]=vt,H++}r.attributes=G,r.attributesNum=H,r.index=L}function S(){let x=r.newAttributes;for(let b=0,V=x.length;b<V;b++)x[b]=0}function p(x){u(x,0)}function u(x,b){let V=r.newAttributes,L=r.enabledAttributes,G=r.attributeDivisors;V[x]=1,L[x]===0&&(i.enableVertexAttribArray(x),L[x]=1),G[x]!==b&&(i.vertexAttribDivisor(x,b),G[x]=b)}function C(){let x=r.newAttributes,b=r.enabledAttributes;for(let V=0,L=b.length;V<L;V++)b[V]!==x[V]&&(i.disableVertexAttribArray(V),b[V]=0)}function M(x,b,V,L,G,Y,H){H===!0?i.vertexAttribIPointer(x,b,V,G,Y):i.vertexAttribPointer(x,b,V,L,G,Y)}function v(x,b,V,L){S();let G=L.attributes,Y=V.getAttributes(),H=b.defaultAttributeValues;for(let $ in Y){let K=Y[$];if(K.location>=0){let rt=G[$];if(rt===void 0&&($==="instanceMatrix"&&x.instanceMatrix&&(rt=x.instanceMatrix),$==="instanceColor"&&x.instanceColor&&(rt=x.instanceColor)),rt!==void 0){let ft=rt.normalized,vt=rt.itemSize,wt=t.get(rt);if(wt===void 0)continue;let Jt=wt.buffer,q=wt.type,j=wt.bytesPerElement,mt=q===i.INT||q===i.UNSIGNED_INT||rt.gpuType===Ra;if(rt.isInterleavedBufferAttribute){let at=rt.data,Ct=at.stride,bt=rt.offset;if(at.isInstancedInterleavedBuffer){for(let kt=0;kt<K.locationSize;kt++)u(K.location+kt,at.meshPerAttribute);x.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let kt=0;kt<K.locationSize;kt++)p(K.location+kt);i.bindBuffer(i.ARRAY_BUFFER,Jt);for(let kt=0;kt<K.locationSize;kt++)M(K.location+kt,vt/K.locationSize,q,ft,Ct*j,(bt+vt/K.locationSize*kt)*j,mt)}else{if(rt.isInstancedBufferAttribute){for(let at=0;at<K.locationSize;at++)u(K.location+at,rt.meshPerAttribute);x.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let at=0;at<K.locationSize;at++)p(K.location+at);i.bindBuffer(i.ARRAY_BUFFER,Jt);for(let at=0;at<K.locationSize;at++)M(K.location+at,vt/K.locationSize,q,ft,vt*j,vt/K.locationSize*at*j,mt)}}else if(H!==void 0){let ft=H[$];if(ft!==void 0)switch(ft.length){case 2:i.vertexAttrib2fv(K.location,ft);break;case 3:i.vertexAttrib3fv(K.location,ft);break;case 4:i.vertexAttrib4fv(K.location,ft);break;default:i.vertexAttrib1fv(K.location,ft)}}}}C()}function D(){N();for(let x in n){let b=n[x];for(let V in b){let L=b[V];for(let G in L)h(L[G].object),delete L[G];delete b[V]}delete n[x]}}function I(x){if(n[x.id]===void 0)return;let b=n[x.id];for(let V in b){let L=b[V];for(let G in L)h(L[G].object),delete L[G];delete b[V]}delete n[x.id]}function B(x){for(let b in n){let V=n[b];if(V[x.id]===void 0)continue;let L=V[x.id];for(let G in L)h(L[G].object),delete L[G];delete V[x.id]}}function N(){y(),a=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:y,dispose:D,releaseStatesOfGeometry:I,releaseStatesOfProgram:B,initAttributes:S,enableAttribute:p,disableUnusedAttributes:C}}function sf(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function o(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let f=0;for(let m=0;m<d;m++)f+=h[m];e.update(f,n,1)}function l(c,h,d,A){if(d===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)a(c[m],h[m],A[m]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,A,0,d);let m=0;for(let S=0;S<d;S++)m+=h[S]*A[S];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function rf(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let B=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(B.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(B){return!(B!==We&&n.convert(B)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(B){let N=B===ls&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(B!==pn&&n.convert(B)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&B!==un&&!N)}function l(B){if(B==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";B="mediump"}return B==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.logarithmicDepthBuffer===!0,A=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),C=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=m>0,I=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:A,maxTextures:f,maxVertexTextures:m,maxTextureSize:S,maxCubemapSize:p,maxAttributes:u,maxVertexUniforms:C,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:D,maxSamples:I}}function of(i){let t=this,e=null,n=0,s=!1,r=!1,a=new cn,o=new Ut,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,A){let f=d.length!==0||A||n!==0||s;return s=A,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,A){e=h(d,A,0)},this.setState=function(d,A,f){let m=d.clippingPlanes,S=d.clipIntersection,p=d.clipShadows,u=i.get(d);if(!s||m===null||m.length===0||r&&!p)r?h(null):c();else{let C=r?0:n,M=C*4,v=u.clippingState||null;l.value=v,v=h(m,A,M,f);for(let D=0;D!==M;++D)v[D]=e[D];u.clippingState=v,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=C}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,A,f,m){let S=d!==null?d.length:0,p=null;if(S!==0){if(p=l.value,m!==!0||p===null){let u=f+S*4,C=A.matrixWorldInverse;o.getNormalMatrix(C),(p===null||p.length<u)&&(p=new Float32Array(u));for(let M=0,v=f;M!==S;++M,v+=4)a.copy(d[M]).applyMatrix4(C,o),a.normal.toArray(p,v),p[v+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,p}}function af(i){let t=new WeakMap;function e(a,o){return o===xo?a.mapping=Ti:o===vo&&(a.mapping=wi),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===xo||o===vo)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new na(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var ia=class extends er{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},yi=4,Rl=[.125,.215,.35,.446,.526,.582],Wn=20,jr=new ia,Ul=new zt,to=null,eo=0,no=0,io=!1,Kn=(1+Math.sqrt(5))/2,gi=1/Kn,kl=[new w(-Kn,gi,0),new w(Kn,gi,0),new w(-gi,0,Kn),new w(gi,0,Kn),new w(0,Kn,-gi),new w(0,Kn,gi),new w(-1,1,-1),new w(1,1,-1),new w(-1,1,1),new w(1,1,1)],rr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){to=this._renderer.getRenderTarget(),eo=this._renderer.getActiveCubeFace(),no=this._renderer.getActiveMipmapLevel(),io=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(to,eo,no),this._renderer.xr.enabled=io,t.scissorTest=!1,Bs(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ti||t.mapping===wi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),to=this._renderer.getRenderTarget(),eo=this._renderer.getActiveCubeFace(),no=this._renderer.getActiveMipmapLevel(),io=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Le,minFilter:Le,generateMipmaps:!1,type:ls,format:We,colorSpace:Ni,depthBuffer:!1},s=Fl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Fl(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=lf(r)),this._blurMaterial=cf(r,t,e)}return s}_compileMaterial(t){let e=new ve(this._lodPlanes[0],t);this._renderer.compile(e,jr)}_sceneToCubeUV(t,e,n,s){let o=new be(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,A=h.toneMapping;h.getClearColor(Ul),h.toneMapping=Rn,h.autoClear=!1;let f=new $s({name:"PMREM.Background",side:ye,depthWrite:!1,depthTest:!1}),m=new ve(new rs,f),S=!1,p=t.background;p?p.isColor&&(f.color.copy(p),t.background=null,S=!0):(f.color.copy(Ul),S=!0);for(let u=0;u<6;u++){let C=u%3;C===0?(o.up.set(0,l[u],0),o.lookAt(c[u],0,0)):C===1?(o.up.set(0,0,l[u]),o.lookAt(0,c[u],0)):(o.up.set(0,l[u],0),o.lookAt(0,0,c[u]));let M=this._cubeSize;Bs(s,C*M,u>2?M:0,M,M),h.setRenderTarget(s),S&&h.render(m,o),h.render(t,o)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=A,h.autoClear=d,t.background=p}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ti||t.mapping===wi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Pl());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new ve(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Bs(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,jr)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=kl[(s-r-1)%kl.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new ve(this._lodPlanes[s],c),A=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Wn-1),S=r/m,p=isFinite(r)?1+Math.floor(h*S):Wn;p>Wn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Wn}`);let u=[],C=0;for(let B=0;B<Wn;++B){let N=B/S,y=Math.exp(-N*N/2);u.push(y),B===0?C+=y:B<p&&(C+=2*y)}for(let B=0;B<u.length;B++)u[B]=u[B]/C;A.envMap.value=t.texture,A.samples.value=p,A.weights.value=u,A.latitudinal.value=a==="latitudinal",o&&(A.poleAxis.value=o);let{_lodMax:M}=this;A.dTheta.value=m,A.mipInt.value=M-n;let v=this._sizeLods[s],D=3*v*(s>M-yi?s-M+yi:0),I=4*(this._cubeSize-v);Bs(e,D,I,3*v,2*v),l.setRenderTarget(e),l.render(d,jr)}};function lf(i){let t=[],e=[],n=[],s=i,r=i-yi+1+Rl.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-yi?l=Rl[a-i+yi-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,d=1+c,A=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,m=6,S=3,p=2,u=1,C=new Float32Array(S*m*f),M=new Float32Array(p*m*f),v=new Float32Array(u*m*f);for(let I=0;I<f;I++){let B=I%3*2/3-1,N=I>2?0:-1,y=[B,N,0,B+2/3,N,0,B+2/3,N+1,0,B,N,0,B+2/3,N+1,0,B,N+1,0];C.set(y,S*m*I),M.set(A,p*m*I);let x=[I,I,I,I,I,I];v.set(x,u*m*I)}let D=new Me;D.setAttribute("position",new Ee(C,S)),D.setAttribute("uv",new Ee(M,p)),D.setAttribute("faceIndex",new Ee(v,u)),t.push(D),s>yi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Fl(i,t,e){let n=new mn(i,t,e);return n.texture.mapping=xr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Bs(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function cf(i,t,e){let n=new Float32Array(Wn),s=new w(0,1,0);return new Ae({name:"SphericalGaussianBlur",defines:{n:Wn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Da(),fragmentShader:`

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
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function Pl(){return new Ae({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Da(),fragmentShader:`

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
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function Nl(){return new Ae({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Da(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function Da(){return`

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
	`}function hf(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===xo||l===vo,h=l===Ti||l===wi;if(c||h){let d=t.get(o),A=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==A)return e===null&&(e=new rr(i)),d=c?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{let f=o.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new rr(i)),d=c?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function uf(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Xi("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function df(i,t,e,n){let s={},r=new WeakMap;function a(d){let A=d.target;A.index!==null&&t.remove(A.index);for(let m in A.attributes)t.remove(A.attributes[m]);for(let m in A.morphAttributes){let S=A.morphAttributes[m];for(let p=0,u=S.length;p<u;p++)t.remove(S[p])}A.removeEventListener("dispose",a),delete s[A.id];let f=r.get(A);f&&(t.remove(f),r.delete(A)),n.releaseStatesOfGeometry(A),A.isInstancedBufferGeometry===!0&&delete A._maxInstanceCount,e.memory.geometries--}function o(d,A){return s[A.id]===!0||(A.addEventListener("dispose",a),s[A.id]=!0,e.memory.geometries++),A}function l(d){let A=d.attributes;for(let m in A)t.update(A[m],i.ARRAY_BUFFER);let f=d.morphAttributes;for(let m in f){let S=f[m];for(let p=0,u=S.length;p<u;p++)t.update(S[p],i.ARRAY_BUFFER)}}function c(d){let A=[],f=d.index,m=d.attributes.position,S=0;if(f!==null){let C=f.array;S=f.version;for(let M=0,v=C.length;M<v;M+=3){let D=C[M+0],I=C[M+1],B=C[M+2];A.push(D,I,I,B,B,D)}}else if(m!==void 0){let C=m.array;S=m.version;for(let M=0,v=C.length/3-1;M<v;M+=3){let D=M+0,I=M+1,B=M+2;A.push(D,I,I,B,B,D)}}else return;let p=new(bc(A)?tr:js)(A,1);p.version=S;let u=r.get(d);u&&t.remove(u),r.set(d,p)}function h(d){let A=r.get(d);if(A){let f=d.index;f!==null&&A.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function Af(i,t,e){let n;function s(A){n=A}let r,a;function o(A){r=A.type,a=A.bytesPerElement}function l(A,f){i.drawElements(n,f,r,A*a),e.update(f,n,1)}function c(A,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,A*a,m),e.update(f,n,m))}function h(A,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,A,0,m);let p=0;for(let u=0;u<m;u++)p+=f[u];e.update(p,n,1)}function d(A,f,m,S){if(m===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let u=0;u<A.length;u++)c(A[u]/a,f[u],S[u]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,r,A,0,S,0,m);let u=0;for(let C=0;C<m;C++)u+=f[C]*S[C];e.update(u,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function ff(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function pf(i,t,e){let n=new WeakMap,s=new $t;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,A=n.get(o);if(A===void 0||A.count!==d){let y=function(){B.dispose(),n.delete(o),o.removeEventListener("dispose",y)};A!==void 0&&A.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],u=o.morphAttributes.normal||[],C=o.morphAttributes.color||[],M=0;f===!0&&(M=1),m===!0&&(M=2),S===!0&&(M=3);let v=o.attributes.position.count*M,D=1;v>t.maxTextureSize&&(D=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let I=new Float32Array(v*D*4*d),B=new Xs(I,v,D,d);B.type=un,B.needsUpdate=!0;let N=M*4;for(let x=0;x<d;x++){let b=p[x],V=u[x],L=C[x],G=v*D*4*x;for(let Y=0;Y<b.count;Y++){let H=Y*N;f===!0&&(s.fromBufferAttribute(b,Y),I[G+H+0]=s.x,I[G+H+1]=s.y,I[G+H+2]=s.z,I[G+H+3]=0),m===!0&&(s.fromBufferAttribute(V,Y),I[G+H+4]=s.x,I[G+H+5]=s.y,I[G+H+6]=s.z,I[G+H+7]=0),S===!0&&(s.fromBufferAttribute(L,Y),I[G+H+8]=s.x,I[G+H+9]=s.y,I[G+H+10]=s.z,I[G+H+11]=L.itemSize===4?s.w:1)}}A={count:d,texture:B,size:new Ot(v,D)},n.set(o,A),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let S=0;S<c.length;S++)f+=c[S];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",A.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",A.size)}return{update:r}}function mf(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let A=l.skeleton;s.get(A)!==c&&(A.update(),s.set(A,c))}return d}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var or=class extends Be{constructor(t,e,n,s,r,a,o,l,c,h=Mi){if(h!==Mi&&h!==Ri)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Mi&&(n=Yn),n===void 0&&h===Ri&&(n=Bi),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:He,this.minFilter=l!==void 0?l:He,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Rc=new Be,Ll=new or(1,1),Uc=new Xs,kc=new ta,Fc=new nr,Dl=[],Ol=[],Ql=new Float32Array(16),zl=new Float32Array(9),Jl=new Float32Array(4);function Li(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Dl[s];if(r===void 0&&(r=new Float32Array(s),Dl[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function ae(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function le(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Er(i,t){let e=Ol[t];e===void 0&&(e=new Int32Array(t),Ol[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function gf(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Sf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ae(e,t))return;i.uniform2fv(this.addr,t),le(e,t)}}function _f(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ae(e,t))return;i.uniform3fv(this.addr,t),le(e,t)}}function xf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ae(e,t))return;i.uniform4fv(this.addr,t),le(e,t)}}function vf(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ae(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),le(e,t)}else{if(ae(e,n))return;Jl.set(n),i.uniformMatrix2fv(this.addr,!1,Jl),le(e,n)}}function yf(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ae(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),le(e,t)}else{if(ae(e,n))return;zl.set(n),i.uniformMatrix3fv(this.addr,!1,zl),le(e,n)}}function Ef(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ae(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),le(e,t)}else{if(ae(e,n))return;Ql.set(n),i.uniformMatrix4fv(this.addr,!1,Ql),le(e,n)}}function Mf(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Cf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ae(e,t))return;i.uniform2iv(this.addr,t),le(e,t)}}function If(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ae(e,t))return;i.uniform3iv(this.addr,t),le(e,t)}}function bf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ae(e,t))return;i.uniform4iv(this.addr,t),le(e,t)}}function Tf(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function wf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ae(e,t))return;i.uniform2uiv(this.addr,t),le(e,t)}}function Bf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ae(e,t))return;i.uniform3uiv(this.addr,t),le(e,t)}}function Rf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ae(e,t))return;i.uniform4uiv(this.addr,t),le(e,t)}}function Uf(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ll.compareFunction=Cc,r=Ll):r=Rc,e.setTexture2D(t||r,s)}function kf(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||kc,s)}function Ff(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Fc,s)}function Pf(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Uc,s)}function Nf(i){switch(i){case 5126:return gf;case 35664:return Sf;case 35665:return _f;case 35666:return xf;case 35674:return vf;case 35675:return yf;case 35676:return Ef;case 5124:case 35670:return Mf;case 35667:case 35671:return Cf;case 35668:case 35672:return If;case 35669:case 35673:return bf;case 5125:return Tf;case 36294:return wf;case 36295:return Bf;case 36296:return Rf;case 35678:case 36198:case 36298:case 36306:case 35682:return Uf;case 35679:case 36299:case 36307:return kf;case 35680:case 36300:case 36308:case 36293:return Ff;case 36289:case 36303:case 36311:case 36292:return Pf}}function Lf(i,t){i.uniform1fv(this.addr,t)}function Df(i,t){let e=Li(t,this.size,2);i.uniform2fv(this.addr,e)}function Of(i,t){let e=Li(t,this.size,3);i.uniform3fv(this.addr,e)}function Qf(i,t){let e=Li(t,this.size,4);i.uniform4fv(this.addr,e)}function zf(i,t){let e=Li(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Jf(i,t){let e=Li(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Vf(i,t){let e=Li(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Kf(i,t){i.uniform1iv(this.addr,t)}function Gf(i,t){i.uniform2iv(this.addr,t)}function Wf(i,t){i.uniform3iv(this.addr,t)}function Hf(i,t){i.uniform4iv(this.addr,t)}function qf(i,t){i.uniform1uiv(this.addr,t)}function Yf(i,t){i.uniform2uiv(this.addr,t)}function Xf(i,t){i.uniform3uiv(this.addr,t)}function Zf(i,t){i.uniform4uiv(this.addr,t)}function $f(i,t,e){let n=this.cache,s=t.length,r=Er(e,s);ae(n,r)||(i.uniform1iv(this.addr,r),le(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Rc,r[a])}function jf(i,t,e){let n=this.cache,s=t.length,r=Er(e,s);ae(n,r)||(i.uniform1iv(this.addr,r),le(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||kc,r[a])}function tp(i,t,e){let n=this.cache,s=t.length,r=Er(e,s);ae(n,r)||(i.uniform1iv(this.addr,r),le(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Fc,r[a])}function ep(i,t,e){let n=this.cache,s=t.length,r=Er(e,s);ae(n,r)||(i.uniform1iv(this.addr,r),le(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Uc,r[a])}function np(i){switch(i){case 5126:return Lf;case 35664:return Df;case 35665:return Of;case 35666:return Qf;case 35674:return zf;case 35675:return Jf;case 35676:return Vf;case 5124:case 35670:return Kf;case 35667:case 35671:return Gf;case 35668:case 35672:return Wf;case 35669:case 35673:return Hf;case 5125:return qf;case 36294:return Yf;case 36295:return Xf;case 36296:return Zf;case 35678:case 36198:case 36298:case 36306:case 35682:return $f;case 35679:case 36299:case 36307:return jf;case 35680:case 36300:case 36308:case 36293:return tp;case 36289:case 36303:case 36311:case 36292:return ep}}var sa=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Nf(e.type)}},ra=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=np(e.type)}},oa=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},so=/(\w+)(\])?(\[|\.)?/g;function Vl(i,t){i.seq.push(t),i.map[t.id]=t}function ip(i,t,e){let n=i.name,s=n.length;for(so.lastIndex=0;;){let r=so.exec(n),a=so.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Vl(e,c===void 0?new sa(o,i,t):new ra(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new oa(o),Vl(e,d)),e=d}}}var Ii=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);ip(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Kl(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var sp=37297,rp=0;function op(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Gl=new Ut;function ap(i){Vt._getMatrix(Gl,Vt.workingColorSpace,i);let t=`mat3( ${Gl.elements.map(e=>e.toFixed(4))} )`;switch(Vt.getTransfer(i)){case vr:return[t,"LinearTransferOETF"];case Xt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Wl(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+op(i.getShaderSource(t),a)}else return s}function lp(i,t){let e=ap(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function cp(i,t){let e;switch(t){case Sh:e="Linear";break;case _h:e="Reinhard";break;case xh:e="Cineon";break;case vh:e="ACESFilmic";break;case Eh:e="AgX";break;case Mh:e="Neutral";break;case yh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Rs=new w;function hp(){Vt.getLuminanceCoefficients(Rs);let i=Rs.x.toFixed(4),t=Rs.y.toFixed(4),e=Rs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function up(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zi).join(`
`)}function dp(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ap(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Zi(i){return i!==""}function Hl(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ql(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var fp=/^[ \t]*#include +<([\w\d./]+)>/gm;function aa(i){return i.replace(fp,mp)}var pp=new Map;function mp(i,t){let e=Pt[t];if(e===void 0){let n=pp.get(t);if(n!==void 0)e=Pt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return aa(e)}var gp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yl(i){return i.replace(gp,Sp)}function Sp(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Xl(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function _p(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===dc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Zc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ln&&(t="SHADOWMAP_TYPE_VSM"),t}function xp(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ti:case wi:t="ENVMAP_TYPE_CUBE";break;case xr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function vp(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case wi:t="ENVMAP_MODE_REFRACTION";break}return t}function yp(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ac:t="ENVMAP_BLENDING_MULTIPLY";break;case mh:t="ENVMAP_BLENDING_MIX";break;case gh:t="ENVMAP_BLENDING_ADD";break}return t}function Ep(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Mp(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=_p(e),c=xp(e),h=vp(e),d=yp(e),A=Ep(e),f=up(e),m=dp(r),S=s.createProgram(),p,u,C=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Zi).join(`
`),p.length>0&&(p+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Zi).join(`
`),u.length>0&&(u+=`
`)):(p=[Xl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zi).join(`
`),u=[Xl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",A?"#define CUBEUV_TEXEL_WIDTH "+A.texelWidth:"",A?"#define CUBEUV_TEXEL_HEIGHT "+A.texelHeight:"",A?"#define CUBEUV_MAX_MIP "+A.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Rn?"#define TONE_MAPPING":"",e.toneMapping!==Rn?Pt.tonemapping_pars_fragment:"",e.toneMapping!==Rn?cp("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Pt.colorspace_pars_fragment,lp("linearToOutputTexel",e.outputColorSpace),hp(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Zi).join(`
`)),a=aa(a),a=Hl(a,e),a=ql(a,e),o=aa(o),o=Hl(o,e),o=ql(o,e),a=Yl(a),o=Yl(o),e.isRawShaderMaterial!==!0&&(C=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,u=["#define varying in",e.glslVersion===cl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===cl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let M=C+p+a,v=C+u+o,D=Kl(s,s.VERTEX_SHADER,M),I=Kl(s,s.FRAGMENT_SHADER,v);s.attachShader(S,D),s.attachShader(S,I),e.index0AttributeName!==void 0?s.bindAttribLocation(S,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(S,0,"position"),s.linkProgram(S);function B(b){if(i.debug.checkShaderErrors){let V=s.getProgramInfoLog(S).trim(),L=s.getShaderInfoLog(D).trim(),G=s.getShaderInfoLog(I).trim(),Y=!0,H=!0;if(s.getProgramParameter(S,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,S,D,I);else{let $=Wl(s,D,"vertex"),K=Wl(s,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(S,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+V+`
`+$+`
`+K)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(L===""||G==="")&&(H=!1);H&&(b.diagnostics={runnable:Y,programLog:V,vertexShader:{log:L,prefix:p},fragmentShader:{log:G,prefix:u}})}s.deleteShader(D),s.deleteShader(I),N=new Ii(s,S),y=Ap(s,S)}let N;this.getUniforms=function(){return N===void 0&&B(this),N};let y;this.getAttributes=function(){return y===void 0&&B(this),y};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(S,sp)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(S),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=rp++,this.cacheKey=t,this.usedTimes=1,this.program=S,this.vertexShader=D,this.fragmentShader=I,this}var Cp=0,la=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ca(t),e.set(t,n)),n}},ca=class{constructor(t){this.id=Cp++,this.code=t,this.usedTimes=0}};function Ip(i,t,e,n,s,r,a){let o=new Zs,l=new la,c=new Set,h=[],d=s.logarithmicDepthBuffer,A=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function S(y){return c.add(y),y===0?"uv":`uv${y}`}function p(y,x,b,V,L){let G=V.fog,Y=L.geometry,H=y.isMeshStandardMaterial?V.environment:null,$=(y.isMeshStandardMaterial?e:t).get(y.envMap||H),K=$&&$.mapping===xr?$.image.height:null,rt=m[y.type];y.precision!==null&&(f=s.getMaxPrecision(y.precision),f!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));let ft=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,vt=ft!==void 0?ft.length:0,wt=0;Y.morphAttributes.position!==void 0&&(wt=1),Y.morphAttributes.normal!==void 0&&(wt=2),Y.morphAttributes.color!==void 0&&(wt=3);let Jt,q,j,mt;if(rt){let Ht=Te[rt];Jt=Ht.vertexShader,q=Ht.fragmentShader}else Jt=y.vertexShader,q=y.fragmentShader,l.update(y),j=l.getVertexShaderID(y),mt=l.getFragmentShaderID(y);let at=i.getRenderTarget(),Ct=i.state.buffers.depth.getReversed(),bt=L.isInstancedMesh===!0,kt=L.isBatchedMesh===!0,ie=!!y.map,Nt=!!y.matcap,Zt=!!$,F=!!y.aoMap,ce=!!y.lightMap,Lt=!!y.bumpMap,Dt=!!y.normalMap,yt=!!y.displacementMap,Yt=!!y.emissiveMap,Et=!!y.metalnessMap,E=!!y.roughnessMap,g=y.anisotropy>0,P=y.clearcoat>0,R=y.dispersion>0,O=y.iridescence>0,Q=y.sheen>0,lt=y.transmission>0,it=g&&!!y.anisotropyMap,ct=P&&!!y.clearcoatMap,Ft=P&&!!y.clearcoatNormalMap,Z=P&&!!y.clearcoatRoughnessMap,ht=O&&!!y.iridescenceMap,nt=O&&!!y.iridescenceThicknessMap,ot=Q&&!!y.sheenColorMap,tt=Q&&!!y.sheenRoughnessMap,It=!!y.specularMap,Mt=!!y.specularColorMap,Qt=!!y.specularIntensityMap,T=lt&&!!y.transmissionMap,ut=lt&&!!y.thicknessMap,W=!!y.gradientMap,X=!!y.alphaMap,pt=y.alphaTest>0,dt=!!y.alphaHash,Bt=!!y.extensions,re=Rn;y.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(re=i.toneMapping);let ge={shaderID:rt,shaderType:y.type,shaderName:y.name,vertexShader:Jt,fragmentShader:q,defines:y.defines,customVertexShaderID:j,customFragmentShaderID:mt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:kt,batchingColor:kt&&L._colorsTexture!==null,instancing:bt,instancingColor:bt&&L.instanceColor!==null,instancingMorph:bt&&L.morphTexture!==null,supportsVertexTextures:A,outputColorSpace:at===null?i.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:Ni,alphaToCoverage:!!y.alphaToCoverage,map:ie,matcap:Nt,envMap:Zt,envMapMode:Zt&&$.mapping,envMapCubeUVHeight:K,aoMap:F,lightMap:ce,bumpMap:Lt,normalMap:Dt,displacementMap:A&&yt,emissiveMap:Yt,normalMapObjectSpace:Dt&&y.normalMapType===wh,normalMapTangentSpace:Dt&&y.normalMapType===Th,metalnessMap:Et,roughnessMap:E,anisotropy:g,anisotropyMap:it,clearcoat:P,clearcoatMap:ct,clearcoatNormalMap:Ft,clearcoatRoughnessMap:Z,dispersion:R,iridescence:O,iridescenceMap:ht,iridescenceThicknessMap:nt,sheen:Q,sheenColorMap:ot,sheenRoughnessMap:tt,specularMap:It,specularColorMap:Mt,specularIntensityMap:Qt,transmission:lt,transmissionMap:T,thicknessMap:ut,gradientMap:W,opaque:y.transparent===!1&&y.blending===Ei&&y.alphaToCoverage===!1,alphaMap:X,alphaTest:pt,alphaHash:dt,combine:y.combine,mapUv:ie&&S(y.map.channel),aoMapUv:F&&S(y.aoMap.channel),lightMapUv:ce&&S(y.lightMap.channel),bumpMapUv:Lt&&S(y.bumpMap.channel),normalMapUv:Dt&&S(y.normalMap.channel),displacementMapUv:yt&&S(y.displacementMap.channel),emissiveMapUv:Yt&&S(y.emissiveMap.channel),metalnessMapUv:Et&&S(y.metalnessMap.channel),roughnessMapUv:E&&S(y.roughnessMap.channel),anisotropyMapUv:it&&S(y.anisotropyMap.channel),clearcoatMapUv:ct&&S(y.clearcoatMap.channel),clearcoatNormalMapUv:Ft&&S(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&S(y.clearcoatRoughnessMap.channel),iridescenceMapUv:ht&&S(y.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&S(y.iridescenceThicknessMap.channel),sheenColorMapUv:ot&&S(y.sheenColorMap.channel),sheenRoughnessMapUv:tt&&S(y.sheenRoughnessMap.channel),specularMapUv:It&&S(y.specularMap.channel),specularColorMapUv:Mt&&S(y.specularColorMap.channel),specularIntensityMapUv:Qt&&S(y.specularIntensityMap.channel),transmissionMapUv:T&&S(y.transmissionMap.channel),thicknessMapUv:ut&&S(y.thicknessMap.channel),alphaMapUv:X&&S(y.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(Dt||g),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!Y.attributes.uv&&(ie||X),fog:!!G,useFog:y.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Ct,skinning:L.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:wt,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&b.length>0,shadowMapType:i.shadowMap.type,toneMapping:re,decodeVideoTexture:ie&&y.map.isVideoTexture===!0&&Vt.getTransfer(y.map.colorSpace)===Xt,decodeVideoTextureEmissive:Yt&&y.emissiveMap.isVideoTexture===!0&&Vt.getTransfer(y.emissiveMap.colorSpace)===Xt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===hn,flipSided:y.side===ye,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Bt&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&y.extensions.multiDraw===!0||kt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ge.vertexUv1s=c.has(1),ge.vertexUv2s=c.has(2),ge.vertexUv3s=c.has(3),c.clear(),ge}function u(y){let x=[];if(y.shaderID?x.push(y.shaderID):(x.push(y.customVertexShaderID),x.push(y.customFragmentShaderID)),y.defines!==void 0)for(let b in y.defines)x.push(b),x.push(y.defines[b]);return y.isRawShaderMaterial===!1&&(C(x,y),M(x,y),x.push(i.outputColorSpace)),x.push(y.customProgramCacheKey),x.join()}function C(y,x){y.push(x.precision),y.push(x.outputColorSpace),y.push(x.envMapMode),y.push(x.envMapCubeUVHeight),y.push(x.mapUv),y.push(x.alphaMapUv),y.push(x.lightMapUv),y.push(x.aoMapUv),y.push(x.bumpMapUv),y.push(x.normalMapUv),y.push(x.displacementMapUv),y.push(x.emissiveMapUv),y.push(x.metalnessMapUv),y.push(x.roughnessMapUv),y.push(x.anisotropyMapUv),y.push(x.clearcoatMapUv),y.push(x.clearcoatNormalMapUv),y.push(x.clearcoatRoughnessMapUv),y.push(x.iridescenceMapUv),y.push(x.iridescenceThicknessMapUv),y.push(x.sheenColorMapUv),y.push(x.sheenRoughnessMapUv),y.push(x.specularMapUv),y.push(x.specularColorMapUv),y.push(x.specularIntensityMapUv),y.push(x.transmissionMapUv),y.push(x.thicknessMapUv),y.push(x.combine),y.push(x.fogExp2),y.push(x.sizeAttenuation),y.push(x.morphTargetsCount),y.push(x.morphAttributeCount),y.push(x.numDirLights),y.push(x.numPointLights),y.push(x.numSpotLights),y.push(x.numSpotLightMaps),y.push(x.numHemiLights),y.push(x.numRectAreaLights),y.push(x.numDirLightShadows),y.push(x.numPointLightShadows),y.push(x.numSpotLightShadows),y.push(x.numSpotLightShadowsWithMaps),y.push(x.numLightProbes),y.push(x.shadowMapType),y.push(x.toneMapping),y.push(x.numClippingPlanes),y.push(x.numClipIntersection),y.push(x.depthPacking)}function M(y,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),y.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),y.push(o.mask)}function v(y){let x=m[y.type],b;if(x){let V=Te[x];b=yr.clone(V.uniforms)}else b=y.uniforms;return b}function D(y,x){let b;for(let V=0,L=h.length;V<L;V++){let G=h[V];if(G.cacheKey===x){b=G,++b.usedTimes;break}}return b===void 0&&(b=new Mp(i,x,y,r),h.push(b)),b}function I(y){if(--y.usedTimes===0){let x=h.indexOf(y);h[x]=h[h.length-1],h.pop(),y.destroy()}}function B(y){l.remove(y)}function N(){l.dispose()}return{getParameters:p,getProgramCacheKey:u,getUniforms:v,acquireProgram:D,releaseProgram:I,releaseShaderCache:B,programs:h,dispose:N}}function bp(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Tp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Zl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function $l(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d,A,f,m,S,p){let u=i[t];return u===void 0?(u={id:d.id,object:d,geometry:A,material:f,groupOrder:m,renderOrder:d.renderOrder,z:S,group:p},i[t]=u):(u.id=d.id,u.object=d,u.geometry=A,u.material=f,u.groupOrder=m,u.renderOrder=d.renderOrder,u.z=S,u.group=p),t++,u}function o(d,A,f,m,S,p){let u=a(d,A,f,m,S,p);f.transmission>0?n.push(u):f.transparent===!0?s.push(u):e.push(u)}function l(d,A,f,m,S,p){let u=a(d,A,f,m,S,p);f.transmission>0?n.unshift(u):f.transparent===!0?s.unshift(u):e.unshift(u)}function c(d,A){e.length>1&&e.sort(d||Tp),n.length>1&&n.sort(A||Zl),s.length>1&&s.sort(A||Zl)}function h(){for(let d=t,A=i.length;d<A;d++){let f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function wp(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new $l,i.set(n,[a])):s>=r.length?(a=new $l,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Bp(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new w,color:new zt};break;case"SpotLight":e={position:new w,direction:new w,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new w,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new w,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new w,halfWidth:new w,halfHeight:new w};break}return i[t.id]=e,e}}}function Rp(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Up=0;function kp(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Fp(i){let t=new Bp,e=Rp(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new w);let s=new w,r=new ne,a=new ne;function o(c){let h=0,d=0,A=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let f=0,m=0,S=0,p=0,u=0,C=0,M=0,v=0,D=0,I=0,B=0;c.sort(kp);for(let y=0,x=c.length;y<x;y++){let b=c[y],V=b.color,L=b.intensity,G=b.distance,Y=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)h+=V.r*L,d+=V.g*L,A+=V.b*L;else if(b.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(b.sh.coefficients[H],L);B++}else if(b.isDirectionalLight){let H=t.get(b);if(H.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let $=b.shadow,K=e.get(b);K.shadowIntensity=$.intensity,K.shadowBias=$.bias,K.shadowNormalBias=$.normalBias,K.shadowRadius=$.radius,K.shadowMapSize=$.mapSize,n.directionalShadow[f]=K,n.directionalShadowMap[f]=Y,n.directionalShadowMatrix[f]=b.shadow.matrix,C++}n.directional[f]=H,f++}else if(b.isSpotLight){let H=t.get(b);H.position.setFromMatrixPosition(b.matrixWorld),H.color.copy(V).multiplyScalar(L),H.distance=G,H.coneCos=Math.cos(b.angle),H.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),H.decay=b.decay,n.spot[S]=H;let $=b.shadow;if(b.map&&(n.spotLightMap[D]=b.map,D++,$.updateMatrices(b),b.castShadow&&I++),n.spotLightMatrix[S]=$.matrix,b.castShadow){let K=e.get(b);K.shadowIntensity=$.intensity,K.shadowBias=$.bias,K.shadowNormalBias=$.normalBias,K.shadowRadius=$.radius,K.shadowMapSize=$.mapSize,n.spotShadow[S]=K,n.spotShadowMap[S]=Y,v++}S++}else if(b.isRectAreaLight){let H=t.get(b);H.color.copy(V).multiplyScalar(L),H.halfWidth.set(b.width*.5,0,0),H.halfHeight.set(0,b.height*.5,0),n.rectArea[p]=H,p++}else if(b.isPointLight){let H=t.get(b);if(H.color.copy(b.color).multiplyScalar(b.intensity),H.distance=b.distance,H.decay=b.decay,b.castShadow){let $=b.shadow,K=e.get(b);K.shadowIntensity=$.intensity,K.shadowBias=$.bias,K.shadowNormalBias=$.normalBias,K.shadowRadius=$.radius,K.shadowMapSize=$.mapSize,K.shadowCameraNear=$.camera.near,K.shadowCameraFar=$.camera.far,n.pointShadow[m]=K,n.pointShadowMap[m]=Y,n.pointShadowMatrix[m]=b.shadow.matrix,M++}n.point[m]=H,m++}else if(b.isHemisphereLight){let H=t.get(b);H.skyColor.copy(b.color).multiplyScalar(L),H.groundColor.copy(b.groundColor).multiplyScalar(L),n.hemi[u]=H,u++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=st.LTC_FLOAT_1,n.rectAreaLTC2=st.LTC_FLOAT_2):(n.rectAreaLTC1=st.LTC_HALF_1,n.rectAreaLTC2=st.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=A;let N=n.hash;(N.directionalLength!==f||N.pointLength!==m||N.spotLength!==S||N.rectAreaLength!==p||N.hemiLength!==u||N.numDirectionalShadows!==C||N.numPointShadows!==M||N.numSpotShadows!==v||N.numSpotMaps!==D||N.numLightProbes!==B)&&(n.directional.length=f,n.spot.length=S,n.rectArea.length=p,n.point.length=m,n.hemi.length=u,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=C,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=v+D-I,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=B,N.directionalLength=f,N.pointLength=m,N.spotLength=S,N.rectAreaLength=p,N.hemiLength=u,N.numDirectionalShadows=C,N.numPointShadows=M,N.numSpotShadows=v,N.numSpotMaps=D,N.numLightProbes=B,n.version=Up++)}function l(c,h){let d=0,A=0,f=0,m=0,S=0,p=h.matrixWorldInverse;for(let u=0,C=c.length;u<C;u++){let M=c[u];if(M.isDirectionalLight){let v=n.directional[d];v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),d++}else if(M.isSpotLight){let v=n.spot[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(p),v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),f++}else if(M.isRectAreaLight){let v=n.rectArea[m];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(p),a.identity(),r.copy(M.matrixWorld),r.premultiply(p),a.extractRotation(r),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),m++}else if(M.isPointLight){let v=n.point[A];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(p),A++}else if(M.isHemisphereLight){let v=n.hemi[S];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(p),S++}}}return{setup:o,setupView:l,state:n}}function jl(i){let t=new Fp(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Pp(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new jl(i),t.set(s,[o])):r>=a.length?(o=new jl(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var ha=class extends Sn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Ih,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ua=class extends Sn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Np=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Lp=`uniform sampler2D shadow_pass;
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
}`;function Dp(i,t,e){let n=new ir,s=new Ot,r=new Ot,a=new $t,o=new ha({depthPacking:bh}),l=new ua,c={},h=e.maxTextureSize,d={[Un]:ye,[ye]:Un,[hn]:hn},A=new Ae({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ot},radius:{value:4}},vertexShader:Np,fragmentShader:Lp}),f=A.clone();f.defines.HORIZONTAL_PASS=1;let m=new Me;m.setAttribute("position",new Ee(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new ve(m,A),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=dc;let u=this.type;this.render=function(I,B,N){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||I.length===0)return;let y=i.getRenderTarget(),x=i.getActiveCubeFace(),b=i.getActiveMipmapLevel(),V=i.state;V.setBlending(Bn),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let L=u!==ln&&this.type===ln,G=u===ln&&this.type!==ln;for(let Y=0,H=I.length;Y<H;Y++){let $=I[Y],K=$.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let rt=K.getFrameExtents();if(s.multiply(rt),r.copy(K.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/rt.x),s.x=r.x*rt.x,K.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/rt.y),s.y=r.y*rt.y,K.mapSize.y=r.y)),K.map===null||L===!0||G===!0){let vt=this.type!==ln?{minFilter:He,magFilter:He}:{};K.map!==null&&K.map.dispose(),K.map=new mn(s.x,s.y,vt),K.map.texture.name=$.name+".shadowMap",K.camera.updateProjectionMatrix()}i.setRenderTarget(K.map),i.clear();let ft=K.getViewportCount();for(let vt=0;vt<ft;vt++){let wt=K.getViewport(vt);a.set(r.x*wt.x,r.y*wt.y,r.x*wt.z,r.y*wt.w),V.viewport(a),K.updateMatrices($,vt),n=K.getFrustum(),v(B,N,K.camera,$,this.type)}K.isPointLightShadow!==!0&&this.type===ln&&C(K,N),K.needsUpdate=!1}u=this.type,p.needsUpdate=!1,i.setRenderTarget(y,x,b)};function C(I,B){let N=t.update(S);A.defines.VSM_SAMPLES!==I.blurSamples&&(A.defines.VSM_SAMPLES=I.blurSamples,f.defines.VSM_SAMPLES=I.blurSamples,A.needsUpdate=!0,f.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new mn(s.x,s.y)),A.uniforms.shadow_pass.value=I.map.texture,A.uniforms.resolution.value=I.mapSize,A.uniforms.radius.value=I.radius,i.setRenderTarget(I.mapPass),i.clear(),i.renderBufferDirect(B,null,N,A,S,null),f.uniforms.shadow_pass.value=I.mapPass.texture,f.uniforms.resolution.value=I.mapSize,f.uniforms.radius.value=I.radius,i.setRenderTarget(I.map),i.clear(),i.renderBufferDirect(B,null,N,f,S,null)}function M(I,B,N,y){let x=null,b=N.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(b!==void 0)x=b;else if(x=N.isPointLight===!0?l:o,i.localClippingEnabled&&B.clipShadows===!0&&Array.isArray(B.clippingPlanes)&&B.clippingPlanes.length!==0||B.displacementMap&&B.displacementScale!==0||B.alphaMap&&B.alphaTest>0||B.map&&B.alphaTest>0){let V=x.uuid,L=B.uuid,G=c[V];G===void 0&&(G={},c[V]=G);let Y=G[L];Y===void 0&&(Y=x.clone(),G[L]=Y,B.addEventListener("dispose",D)),x=Y}if(x.visible=B.visible,x.wireframe=B.wireframe,y===ln?x.side=B.shadowSide!==null?B.shadowSide:B.side:x.side=B.shadowSide!==null?B.shadowSide:d[B.side],x.alphaMap=B.alphaMap,x.alphaTest=B.alphaTest,x.map=B.map,x.clipShadows=B.clipShadows,x.clippingPlanes=B.clippingPlanes,x.clipIntersection=B.clipIntersection,x.displacementMap=B.displacementMap,x.displacementScale=B.displacementScale,x.displacementBias=B.displacementBias,x.wireframeLinewidth=B.wireframeLinewidth,x.linewidth=B.linewidth,N.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let V=i.properties.get(x);V.light=N}return x}function v(I,B,N,y,x){if(I.visible===!1)return;if(I.layers.test(B.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&x===ln)&&(!I.frustumCulled||n.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,I.matrixWorld);let L=t.update(I),G=I.material;if(Array.isArray(G)){let Y=L.groups;for(let H=0,$=Y.length;H<$;H++){let K=Y[H],rt=G[K.materialIndex];if(rt&&rt.visible){let ft=M(I,rt,y,x);I.onBeforeShadow(i,I,B,N,L,ft,K),i.renderBufferDirect(N,null,L,ft,I,K),I.onAfterShadow(i,I,B,N,L,ft,K)}}}else if(G.visible){let Y=M(I,G,y,x);I.onBeforeShadow(i,I,B,N,L,Y,null),i.renderBufferDirect(N,null,L,Y,I,null),I.onAfterShadow(i,I,B,N,L,Y,null)}}let V=I.children;for(let L=0,G=V.length;L<G;L++)v(V[L],B,N,y,x)}function D(I){I.target.removeEventListener("dispose",D);for(let N in c){let y=c[N],x=I.target.uuid;x in y&&(y[x].dispose(),delete y[x])}}}var Op={[Ao]:fo,[po]:So,[mo]:_o,[bi]:go,[fo]:Ao,[So]:po,[_o]:mo,[go]:bi};function Qp(i,t){function e(){let T=!1,ut=new $t,W=null,X=new $t(0,0,0,0);return{setMask:function(pt){W!==pt&&!T&&(i.colorMask(pt,pt,pt,pt),W=pt)},setLocked:function(pt){T=pt},setClear:function(pt,dt,Bt,re,ge){ge===!0&&(pt*=re,dt*=re,Bt*=re),ut.set(pt,dt,Bt,re),X.equals(ut)===!1&&(i.clearColor(pt,dt,Bt,re),X.copy(ut))},reset:function(){T=!1,W=null,X.set(-1,0,0,0)}}}function n(){let T=!1,ut=!1,W=null,X=null,pt=null;return{setReversed:function(dt){if(ut!==dt){let Bt=t.get("EXT_clip_control");ut?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT);let re=pt;pt=null,this.setClear(re)}ut=dt},getReversed:function(){return ut},setTest:function(dt){dt?at(i.DEPTH_TEST):Ct(i.DEPTH_TEST)},setMask:function(dt){W!==dt&&!T&&(i.depthMask(dt),W=dt)},setFunc:function(dt){if(ut&&(dt=Op[dt]),X!==dt){switch(dt){case Ao:i.depthFunc(i.NEVER);break;case fo:i.depthFunc(i.ALWAYS);break;case po:i.depthFunc(i.LESS);break;case bi:i.depthFunc(i.LEQUAL);break;case mo:i.depthFunc(i.EQUAL);break;case go:i.depthFunc(i.GEQUAL);break;case So:i.depthFunc(i.GREATER);break;case _o:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}X=dt}},setLocked:function(dt){T=dt},setClear:function(dt){pt!==dt&&(ut&&(dt=1-dt),i.clearDepth(dt),pt=dt)},reset:function(){T=!1,W=null,X=null,pt=null,ut=!1}}}function s(){let T=!1,ut=null,W=null,X=null,pt=null,dt=null,Bt=null,re=null,ge=null;return{setTest:function(Ht){T||(Ht?at(i.STENCIL_TEST):Ct(i.STENCIL_TEST))},setMask:function(Ht){ut!==Ht&&!T&&(i.stencilMask(Ht),ut=Ht)},setFunc:function(Ht,Qe,tn){(W!==Ht||X!==Qe||pt!==tn)&&(i.stencilFunc(Ht,Qe,tn),W=Ht,X=Qe,pt=tn)},setOp:function(Ht,Qe,tn){(dt!==Ht||Bt!==Qe||re!==tn)&&(i.stencilOp(Ht,Qe,tn),dt=Ht,Bt=Qe,re=tn)},setLocked:function(Ht){T=Ht},setClear:function(Ht){ge!==Ht&&(i.clearStencil(Ht),ge=Ht)},reset:function(){T=!1,ut=null,W=null,X=null,pt=null,dt=null,Bt=null,re=null,ge=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},d={},A=new WeakMap,f=[],m=null,S=!1,p=null,u=null,C=null,M=null,v=null,D=null,I=null,B=new zt(0,0,0),N=0,y=!1,x=null,b=null,V=null,L=null,G=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,$=0,K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(K)[1]),H=$>=1):K.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),H=$>=2);let rt=null,ft={},vt=i.getParameter(i.SCISSOR_BOX),wt=i.getParameter(i.VIEWPORT),Jt=new $t().fromArray(vt),q=new $t().fromArray(wt);function j(T,ut,W,X){let pt=new Uint8Array(4),dt=i.createTexture();i.bindTexture(T,dt),i.texParameteri(T,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(T,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Bt=0;Bt<W;Bt++)T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY?i.texImage3D(ut,0,i.RGBA,1,1,X,0,i.RGBA,i.UNSIGNED_BYTE,pt):i.texImage2D(ut+Bt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pt);return dt}let mt={};mt[i.TEXTURE_2D]=j(i.TEXTURE_2D,i.TEXTURE_2D,1),mt[i.TEXTURE_CUBE_MAP]=j(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),mt[i.TEXTURE_2D_ARRAY]=j(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),mt[i.TEXTURE_3D]=j(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),at(i.DEPTH_TEST),a.setFunc(bi),Lt(!1),Dt(nl),at(i.CULL_FACE),F(Bn);function at(T){h[T]!==!0&&(i.enable(T),h[T]=!0)}function Ct(T){h[T]!==!1&&(i.disable(T),h[T]=!1)}function bt(T,ut){return d[T]!==ut?(i.bindFramebuffer(T,ut),d[T]=ut,T===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ut),T===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ut),!0):!1}function kt(T,ut){let W=f,X=!1;if(T){W=A.get(ut),W===void 0&&(W=[],A.set(ut,W));let pt=T.textures;if(W.length!==pt.length||W[0]!==i.COLOR_ATTACHMENT0){for(let dt=0,Bt=pt.length;dt<Bt;dt++)W[dt]=i.COLOR_ATTACHMENT0+dt;W.length=pt.length,X=!0}}else W[0]!==i.BACK&&(W[0]=i.BACK,X=!0);X&&i.drawBuffers(W)}function ie(T){return m!==T?(i.useProgram(T),m=T,!0):!1}let Nt={[Gn]:i.FUNC_ADD,[jc]:i.FUNC_SUBTRACT,[th]:i.FUNC_REVERSE_SUBTRACT};Nt[eh]=i.MIN,Nt[nh]=i.MAX;let Zt={[ih]:i.ZERO,[sh]:i.ONE,[rh]:i.SRC_COLOR,[ho]:i.SRC_ALPHA,[uh]:i.SRC_ALPHA_SATURATE,[ch]:i.DST_COLOR,[ah]:i.DST_ALPHA,[oh]:i.ONE_MINUS_SRC_COLOR,[uo]:i.ONE_MINUS_SRC_ALPHA,[hh]:i.ONE_MINUS_DST_COLOR,[lh]:i.ONE_MINUS_DST_ALPHA,[dh]:i.CONSTANT_COLOR,[Ah]:i.ONE_MINUS_CONSTANT_COLOR,[fh]:i.CONSTANT_ALPHA,[ph]:i.ONE_MINUS_CONSTANT_ALPHA};function F(T,ut,W,X,pt,dt,Bt,re,ge,Ht){if(T===Bn){S===!0&&(Ct(i.BLEND),S=!1);return}if(S===!1&&(at(i.BLEND),S=!0),T!==$c){if(T!==p||Ht!==y){if((u!==Gn||v!==Gn)&&(i.blendEquation(i.FUNC_ADD),u=Gn,v=Gn),Ht)switch(T){case Ei:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case kn:i.blendFunc(i.ONE,i.ONE);break;case il:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case sl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",T);break}else switch(T){case Ei:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case kn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case il:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case sl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",T);break}C=null,M=null,D=null,I=null,B.set(0,0,0),N=0,p=T,y=Ht}return}pt=pt||ut,dt=dt||W,Bt=Bt||X,(ut!==u||pt!==v)&&(i.blendEquationSeparate(Nt[ut],Nt[pt]),u=ut,v=pt),(W!==C||X!==M||dt!==D||Bt!==I)&&(i.blendFuncSeparate(Zt[W],Zt[X],Zt[dt],Zt[Bt]),C=W,M=X,D=dt,I=Bt),(re.equals(B)===!1||ge!==N)&&(i.blendColor(re.r,re.g,re.b,ge),B.copy(re),N=ge),p=T,y=!1}function ce(T,ut){T.side===hn?Ct(i.CULL_FACE):at(i.CULL_FACE);let W=T.side===ye;ut&&(W=!W),Lt(W),T.blending===Ei&&T.transparent===!1?F(Bn):F(T.blending,T.blendEquation,T.blendSrc,T.blendDst,T.blendEquationAlpha,T.blendSrcAlpha,T.blendDstAlpha,T.blendColor,T.blendAlpha,T.premultipliedAlpha),a.setFunc(T.depthFunc),a.setTest(T.depthTest),a.setMask(T.depthWrite),r.setMask(T.colorWrite);let X=T.stencilWrite;o.setTest(X),X&&(o.setMask(T.stencilWriteMask),o.setFunc(T.stencilFunc,T.stencilRef,T.stencilFuncMask),o.setOp(T.stencilFail,T.stencilZFail,T.stencilZPass)),Yt(T.polygonOffset,T.polygonOffsetFactor,T.polygonOffsetUnits),T.alphaToCoverage===!0?at(i.SAMPLE_ALPHA_TO_COVERAGE):Ct(i.SAMPLE_ALPHA_TO_COVERAGE)}function Lt(T){x!==T&&(T?i.frontFace(i.CW):i.frontFace(i.CCW),x=T)}function Dt(T){T!==Yc?(at(i.CULL_FACE),T!==b&&(T===nl?i.cullFace(i.BACK):T===Xc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ct(i.CULL_FACE),b=T}function yt(T){T!==V&&(H&&i.lineWidth(T),V=T)}function Yt(T,ut,W){T?(at(i.POLYGON_OFFSET_FILL),(L!==ut||G!==W)&&(i.polygonOffset(ut,W),L=ut,G=W)):Ct(i.POLYGON_OFFSET_FILL)}function Et(T){T?at(i.SCISSOR_TEST):Ct(i.SCISSOR_TEST)}function E(T){T===void 0&&(T=i.TEXTURE0+Y-1),rt!==T&&(i.activeTexture(T),rt=T)}function g(T,ut,W){W===void 0&&(rt===null?W=i.TEXTURE0+Y-1:W=rt);let X=ft[W];X===void 0&&(X={type:void 0,texture:void 0},ft[W]=X),(X.type!==T||X.texture!==ut)&&(rt!==W&&(i.activeTexture(W),rt=W),i.bindTexture(T,ut||mt[T]),X.type=T,X.texture=ut)}function P(){let T=ft[rt];T!==void 0&&T.type!==void 0&&(i.bindTexture(T.type,null),T.type=void 0,T.texture=void 0)}function R(){try{i.compressedTexImage2D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function O(){try{i.compressedTexImage3D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function Q(){try{i.texSubImage2D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function lt(){try{i.texSubImage3D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function it(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function ct(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function Ft(){try{i.texStorage2D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function Z(){try{i.texStorage3D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function ht(){try{i.texImage2D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function nt(){try{i.texImage3D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function ot(T){Jt.equals(T)===!1&&(i.scissor(T.x,T.y,T.z,T.w),Jt.copy(T))}function tt(T){q.equals(T)===!1&&(i.viewport(T.x,T.y,T.z,T.w),q.copy(T))}function It(T,ut){let W=c.get(ut);W===void 0&&(W=new WeakMap,c.set(ut,W));let X=W.get(T);X===void 0&&(X=i.getUniformBlockIndex(ut,T.name),W.set(T,X))}function Mt(T,ut){let X=c.get(ut).get(T);l.get(ut)!==X&&(i.uniformBlockBinding(ut,X,T.__bindingPointIndex),l.set(ut,X))}function Qt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},rt=null,ft={},d={},A=new WeakMap,f=[],m=null,S=!1,p=null,u=null,C=null,M=null,v=null,D=null,I=null,B=new zt(0,0,0),N=0,y=!1,x=null,b=null,V=null,L=null,G=null,Jt.set(0,0,i.canvas.width,i.canvas.height),q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:at,disable:Ct,bindFramebuffer:bt,drawBuffers:kt,useProgram:ie,setBlending:F,setMaterial:ce,setFlipSided:Lt,setCullFace:Dt,setLineWidth:yt,setPolygonOffset:Yt,setScissorTest:Et,activeTexture:E,bindTexture:g,unbindTexture:P,compressedTexImage2D:R,compressedTexImage3D:O,texImage2D:ht,texImage3D:nt,updateUBOMapping:It,uniformBlockBinding:Mt,texStorage2D:Ft,texStorage3D:Z,texSubImage2D:Q,texSubImage3D:lt,compressedTexSubImage2D:it,compressedTexSubImage3D:ct,scissor:ot,viewport:tt,reset:Qt}}function tc(i,t,e,n){let s=zp(n);switch(e){case Sc:return i*t;case xc:return i*t;case vc:return i*t*2;case yc:return i*t/s.components*s.byteLength;case Fa:return i*t/s.components*s.byteLength;case Ec:return i*t*2/s.components*s.byteLength;case Pa:return i*t*2/s.components*s.byteLength;case _c:return i*t*3/s.components*s.byteLength;case We:return i*t*4/s.components*s.byteLength;case Na:return i*t*4/s.components*s.byteLength;case Js:case Vs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ks:case Gs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Co:case bo:return Math.max(i,16)*Math.max(t,8)/4;case Mo:case Io:return Math.max(i,8)*Math.max(t,8)/2;case To:case wo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Bo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ro:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Uo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ko:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Fo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Po:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case No:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Lo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Do:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Oo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Qo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case zo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Jo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Vo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ko:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ws:case Go:case Wo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Mc:case Ho:return Math.ceil(i/4)*Math.ceil(t/4)*8;case qo:case Yo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function zp(i){switch(i){case pn:case pc:return{byteLength:1,components:1};case es:case mc:case ls:return{byteLength:2,components:1};case Ua:case ka:return{byteLength:2,components:4};case Yn:case Ra:case un:return{byteLength:4,components:1};case gc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Jp(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ot,h=new WeakMap,d,A=new WeakMap,f=!1;try{f=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(E,g){return f?new OffscreenCanvas(E,g):is("canvas")}function S(E,g,P){let R=1,O=Et(E);if((O.width>P||O.height>P)&&(R=P/Math.max(O.width,O.height)),R<1)if(typeof HTMLImageElement!="undefined"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&E instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&E instanceof ImageBitmap||typeof VideoFrame!="undefined"&&E instanceof VideoFrame){let Q=Math.floor(R*O.width),lt=Math.floor(R*O.height);d===void 0&&(d=m(Q,lt));let it=g?m(Q,lt):d;return it.width=Q,it.height=lt,it.getContext("2d").drawImage(E,0,0,Q,lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+O.width+"x"+O.height+") to ("+Q+"x"+lt+")."),it}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+O.width+"x"+O.height+")."),E;return E}function p(E){return E.generateMipmaps}function u(E){i.generateMipmap(E)}function C(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(E,g,P,R,O=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let Q=g;if(g===i.RED&&(P===i.FLOAT&&(Q=i.R32F),P===i.HALF_FLOAT&&(Q=i.R16F),P===i.UNSIGNED_BYTE&&(Q=i.R8)),g===i.RED_INTEGER&&(P===i.UNSIGNED_BYTE&&(Q=i.R8UI),P===i.UNSIGNED_SHORT&&(Q=i.R16UI),P===i.UNSIGNED_INT&&(Q=i.R32UI),P===i.BYTE&&(Q=i.R8I),P===i.SHORT&&(Q=i.R16I),P===i.INT&&(Q=i.R32I)),g===i.RG&&(P===i.FLOAT&&(Q=i.RG32F),P===i.HALF_FLOAT&&(Q=i.RG16F),P===i.UNSIGNED_BYTE&&(Q=i.RG8)),g===i.RG_INTEGER&&(P===i.UNSIGNED_BYTE&&(Q=i.RG8UI),P===i.UNSIGNED_SHORT&&(Q=i.RG16UI),P===i.UNSIGNED_INT&&(Q=i.RG32UI),P===i.BYTE&&(Q=i.RG8I),P===i.SHORT&&(Q=i.RG16I),P===i.INT&&(Q=i.RG32I)),g===i.RGB_INTEGER&&(P===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),P===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),P===i.UNSIGNED_INT&&(Q=i.RGB32UI),P===i.BYTE&&(Q=i.RGB8I),P===i.SHORT&&(Q=i.RGB16I),P===i.INT&&(Q=i.RGB32I)),g===i.RGBA_INTEGER&&(P===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),P===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),P===i.UNSIGNED_INT&&(Q=i.RGBA32UI),P===i.BYTE&&(Q=i.RGBA8I),P===i.SHORT&&(Q=i.RGBA16I),P===i.INT&&(Q=i.RGBA32I)),g===i.RGB&&P===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),g===i.RGBA){let lt=O?vr:Vt.getTransfer(R);P===i.FLOAT&&(Q=i.RGBA32F),P===i.HALF_FLOAT&&(Q=i.RGBA16F),P===i.UNSIGNED_BYTE&&(Q=lt===Xt?i.SRGB8_ALPHA8:i.RGBA8),P===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),P===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function v(E,g){let P;return E?g===null||g===Yn||g===Bi?P=i.DEPTH24_STENCIL8:g===un?P=i.DEPTH32F_STENCIL8:g===es&&(P=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):g===null||g===Yn||g===Bi?P=i.DEPTH_COMPONENT24:g===un?P=i.DEPTH_COMPONENT32F:g===es&&(P=i.DEPTH_COMPONENT16),P}function D(E,g){return p(E)===!0||E.isFramebufferTexture&&E.minFilter!==He&&E.minFilter!==Le?Math.log2(Math.max(g.width,g.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?g.mipmaps.length:1}function I(E){let g=E.target;g.removeEventListener("dispose",I),N(g),g.isVideoTexture&&h.delete(g)}function B(E){let g=E.target;g.removeEventListener("dispose",B),x(g)}function N(E){let g=n.get(E);if(g.__webglInit===void 0)return;let P=E.source,R=A.get(P);if(R){let O=R[g.__cacheKey];O.usedTimes--,O.usedTimes===0&&y(E),Object.keys(R).length===0&&A.delete(P)}n.remove(E)}function y(E){let g=n.get(E);i.deleteTexture(g.__webglTexture);let P=E.source,R=A.get(P);delete R[g.__cacheKey],a.memory.textures--}function x(E){let g=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let R=0;R<6;R++){if(Array.isArray(g.__webglFramebuffer[R]))for(let O=0;O<g.__webglFramebuffer[R].length;O++)i.deleteFramebuffer(g.__webglFramebuffer[R][O]);else i.deleteFramebuffer(g.__webglFramebuffer[R]);g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer[R])}else{if(Array.isArray(g.__webglFramebuffer))for(let R=0;R<g.__webglFramebuffer.length;R++)i.deleteFramebuffer(g.__webglFramebuffer[R]);else i.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer),g.__webglMultisampledFramebuffer&&i.deleteFramebuffer(g.__webglMultisampledFramebuffer),g.__webglColorRenderbuffer)for(let R=0;R<g.__webglColorRenderbuffer.length;R++)g.__webglColorRenderbuffer[R]&&i.deleteRenderbuffer(g.__webglColorRenderbuffer[R]);g.__webglDepthRenderbuffer&&i.deleteRenderbuffer(g.__webglDepthRenderbuffer)}let P=E.textures;for(let R=0,O=P.length;R<O;R++){let Q=n.get(P[R]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),a.memory.textures--),n.remove(P[R])}n.remove(E)}let b=0;function V(){b=0}function L(){let E=b;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),b+=1,E}function G(E){let g=[];return g.push(E.wrapS),g.push(E.wrapT),g.push(E.wrapR||0),g.push(E.magFilter),g.push(E.minFilter),g.push(E.anisotropy),g.push(E.internalFormat),g.push(E.format),g.push(E.type),g.push(E.generateMipmaps),g.push(E.premultiplyAlpha),g.push(E.flipY),g.push(E.unpackAlignment),g.push(E.colorSpace),g.join()}function Y(E,g){let P=n.get(E);if(E.isVideoTexture&&yt(E),E.isRenderTargetTexture===!1&&E.version>0&&P.__version!==E.version){let R=E.image;if(R===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(R.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(P,E,g);return}}e.bindTexture(i.TEXTURE_2D,P.__webglTexture,i.TEXTURE0+g)}function H(E,g){let P=n.get(E);if(E.version>0&&P.__version!==E.version){q(P,E,g);return}e.bindTexture(i.TEXTURE_2D_ARRAY,P.__webglTexture,i.TEXTURE0+g)}function $(E,g){let P=n.get(E);if(E.version>0&&P.__version!==E.version){q(P,E,g);return}e.bindTexture(i.TEXTURE_3D,P.__webglTexture,i.TEXTURE0+g)}function K(E,g){let P=n.get(E);if(E.version>0&&P.__version!==E.version){j(P,E,g);return}e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+g)}let rt={[yo]:i.REPEAT,[Hn]:i.CLAMP_TO_EDGE,[Eo]:i.MIRRORED_REPEAT},ft={[He]:i.NEAREST,[Ch]:i.NEAREST_MIPMAP_NEAREST,[us]:i.NEAREST_MIPMAP_LINEAR,[Le]:i.LINEAR,[Rr]:i.LINEAR_MIPMAP_NEAREST,[qn]:i.LINEAR_MIPMAP_LINEAR},vt={[Bh]:i.NEVER,[Nh]:i.ALWAYS,[Rh]:i.LESS,[Cc]:i.LEQUAL,[Uh]:i.EQUAL,[Ph]:i.GEQUAL,[kh]:i.GREATER,[Fh]:i.NOTEQUAL};function wt(E,g){if(g.type===un&&t.has("OES_texture_float_linear")===!1&&(g.magFilter===Le||g.magFilter===Rr||g.magFilter===us||g.magFilter===qn||g.minFilter===Le||g.minFilter===Rr||g.minFilter===us||g.minFilter===qn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,rt[g.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,rt[g.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,rt[g.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,ft[g.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,ft[g.minFilter]),g.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,vt[g.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===He||g.minFilter!==us&&g.minFilter!==qn||g.type===un&&t.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||n.get(g).__currentAnisotropy){let P=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,P.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,s.getMaxAnisotropy())),n.get(g).__currentAnisotropy=g.anisotropy}}}function Jt(E,g){let P=!1;E.__webglInit===void 0&&(E.__webglInit=!0,g.addEventListener("dispose",I));let R=g.source,O=A.get(R);O===void 0&&(O={},A.set(R,O));let Q=G(g);if(Q!==E.__cacheKey){O[Q]===void 0&&(O[Q]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,P=!0),O[Q].usedTimes++;let lt=O[E.__cacheKey];lt!==void 0&&(O[E.__cacheKey].usedTimes--,lt.usedTimes===0&&y(g)),E.__cacheKey=Q,E.__webglTexture=O[Q].texture}return P}function q(E,g,P){let R=i.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&(R=i.TEXTURE_2D_ARRAY),g.isData3DTexture&&(R=i.TEXTURE_3D);let O=Jt(E,g),Q=g.source;e.bindTexture(R,E.__webglTexture,i.TEXTURE0+P);let lt=n.get(Q);if(Q.version!==lt.__version||O===!0){e.activeTexture(i.TEXTURE0+P);let it=Vt.getPrimaries(Vt.workingColorSpace),ct=g.colorSpace===bn?null:Vt.getPrimaries(g.colorSpace),Ft=g.colorSpace===bn||it===ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft);let Z=S(g.image,!1,s.maxTextureSize);Z=Yt(g,Z);let ht=r.convert(g.format,g.colorSpace),nt=r.convert(g.type),ot=M(g.internalFormat,ht,nt,g.colorSpace,g.isVideoTexture);wt(R,g);let tt,It=g.mipmaps,Mt=g.isVideoTexture!==!0,Qt=lt.__version===void 0||O===!0,T=Q.dataReady,ut=D(g,Z);if(g.isDepthTexture)ot=v(g.format===Ri,g.type),Qt&&(Mt?e.texStorage2D(i.TEXTURE_2D,1,ot,Z.width,Z.height):e.texImage2D(i.TEXTURE_2D,0,ot,Z.width,Z.height,0,ht,nt,null));else if(g.isDataTexture)if(It.length>0){Mt&&Qt&&e.texStorage2D(i.TEXTURE_2D,ut,ot,It[0].width,It[0].height);for(let W=0,X=It.length;W<X;W++)tt=It[W],Mt?T&&e.texSubImage2D(i.TEXTURE_2D,W,0,0,tt.width,tt.height,ht,nt,tt.data):e.texImage2D(i.TEXTURE_2D,W,ot,tt.width,tt.height,0,ht,nt,tt.data);g.generateMipmaps=!1}else Mt?(Qt&&e.texStorage2D(i.TEXTURE_2D,ut,ot,Z.width,Z.height),T&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Z.width,Z.height,ht,nt,Z.data)):e.texImage2D(i.TEXTURE_2D,0,ot,Z.width,Z.height,0,ht,nt,Z.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){Mt&&Qt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ut,ot,It[0].width,It[0].height,Z.depth);for(let W=0,X=It.length;W<X;W++)if(tt=It[W],g.format!==We)if(ht!==null)if(Mt){if(T)if(g.layerUpdates.size>0){let pt=tc(tt.width,tt.height,g.format,g.type);for(let dt of g.layerUpdates){let Bt=tt.data.subarray(dt*pt/tt.data.BYTES_PER_ELEMENT,(dt+1)*pt/tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,dt,tt.width,tt.height,1,ht,Bt)}g.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,0,tt.width,tt.height,Z.depth,ht,tt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,W,ot,tt.width,tt.height,Z.depth,0,tt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Mt?T&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,0,tt.width,tt.height,Z.depth,ht,nt,tt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,W,ot,tt.width,tt.height,Z.depth,0,ht,nt,tt.data)}else{Mt&&Qt&&e.texStorage2D(i.TEXTURE_2D,ut,ot,It[0].width,It[0].height);for(let W=0,X=It.length;W<X;W++)tt=It[W],g.format!==We?ht!==null?Mt?T&&e.compressedTexSubImage2D(i.TEXTURE_2D,W,0,0,tt.width,tt.height,ht,tt.data):e.compressedTexImage2D(i.TEXTURE_2D,W,ot,tt.width,tt.height,0,tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Mt?T&&e.texSubImage2D(i.TEXTURE_2D,W,0,0,tt.width,tt.height,ht,nt,tt.data):e.texImage2D(i.TEXTURE_2D,W,ot,tt.width,tt.height,0,ht,nt,tt.data)}else if(g.isDataArrayTexture)if(Mt){if(Qt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ut,ot,Z.width,Z.height,Z.depth),T)if(g.layerUpdates.size>0){let W=tc(Z.width,Z.height,g.format,g.type);for(let X of g.layerUpdates){let pt=Z.data.subarray(X*W/Z.data.BYTES_PER_ELEMENT,(X+1)*W/Z.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,X,Z.width,Z.height,1,ht,nt,pt)}g.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,ht,nt,Z.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ot,Z.width,Z.height,Z.depth,0,ht,nt,Z.data);else if(g.isData3DTexture)Mt?(Qt&&e.texStorage3D(i.TEXTURE_3D,ut,ot,Z.width,Z.height,Z.depth),T&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,ht,nt,Z.data)):e.texImage3D(i.TEXTURE_3D,0,ot,Z.width,Z.height,Z.depth,0,ht,nt,Z.data);else if(g.isFramebufferTexture){if(Qt)if(Mt)e.texStorage2D(i.TEXTURE_2D,ut,ot,Z.width,Z.height);else{let W=Z.width,X=Z.height;for(let pt=0;pt<ut;pt++)e.texImage2D(i.TEXTURE_2D,pt,ot,W,X,0,ht,nt,null),W>>=1,X>>=1}}else if(It.length>0){if(Mt&&Qt){let W=Et(It[0]);e.texStorage2D(i.TEXTURE_2D,ut,ot,W.width,W.height)}for(let W=0,X=It.length;W<X;W++)tt=It[W],Mt?T&&e.texSubImage2D(i.TEXTURE_2D,W,0,0,ht,nt,tt):e.texImage2D(i.TEXTURE_2D,W,ot,ht,nt,tt);g.generateMipmaps=!1}else if(Mt){if(Qt){let W=Et(Z);e.texStorage2D(i.TEXTURE_2D,ut,ot,W.width,W.height)}T&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ht,nt,Z)}else e.texImage2D(i.TEXTURE_2D,0,ot,ht,nt,Z);p(g)&&u(R),lt.__version=Q.version,g.onUpdate&&g.onUpdate(g)}E.__version=g.version}function j(E,g,P){if(g.image.length!==6)return;let R=Jt(E,g),O=g.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+P);let Q=n.get(O);if(O.version!==Q.__version||R===!0){e.activeTexture(i.TEXTURE0+P);let lt=Vt.getPrimaries(Vt.workingColorSpace),it=g.colorSpace===bn?null:Vt.getPrimaries(g.colorSpace),ct=g.colorSpace===bn||lt===it?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct);let Ft=g.isCompressedTexture||g.image[0].isCompressedTexture,Z=g.image[0]&&g.image[0].isDataTexture,ht=[];for(let X=0;X<6;X++)!Ft&&!Z?ht[X]=S(g.image[X],!0,s.maxCubemapSize):ht[X]=Z?g.image[X].image:g.image[X],ht[X]=Yt(g,ht[X]);let nt=ht[0],ot=r.convert(g.format,g.colorSpace),tt=r.convert(g.type),It=M(g.internalFormat,ot,tt,g.colorSpace),Mt=g.isVideoTexture!==!0,Qt=Q.__version===void 0||R===!0,T=O.dataReady,ut=D(g,nt);wt(i.TEXTURE_CUBE_MAP,g);let W;if(Ft){Mt&&Qt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ut,It,nt.width,nt.height);for(let X=0;X<6;X++){W=ht[X].mipmaps;for(let pt=0;pt<W.length;pt++){let dt=W[pt];g.format!==We?ot!==null?Mt?T&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,pt,0,0,dt.width,dt.height,ot,dt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,pt,It,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Mt?T&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,pt,0,0,dt.width,dt.height,ot,tt,dt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,pt,It,dt.width,dt.height,0,ot,tt,dt.data)}}}else{if(W=g.mipmaps,Mt&&Qt){W.length>0&&ut++;let X=Et(ht[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ut,It,X.width,X.height)}for(let X=0;X<6;X++)if(Z){Mt?T&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,ht[X].width,ht[X].height,ot,tt,ht[X].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,It,ht[X].width,ht[X].height,0,ot,tt,ht[X].data);for(let pt=0;pt<W.length;pt++){let Bt=W[pt].image[X].image;Mt?T&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,pt+1,0,0,Bt.width,Bt.height,ot,tt,Bt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,pt+1,It,Bt.width,Bt.height,0,ot,tt,Bt.data)}}else{Mt?T&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,ot,tt,ht[X]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,It,ot,tt,ht[X]);for(let pt=0;pt<W.length;pt++){let dt=W[pt];Mt?T&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,pt+1,0,0,ot,tt,dt.image[X]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,pt+1,It,ot,tt,dt.image[X])}}}p(g)&&u(i.TEXTURE_CUBE_MAP),Q.__version=O.version,g.onUpdate&&g.onUpdate(g)}E.__version=g.version}function mt(E,g,P,R,O,Q){let lt=r.convert(P.format,P.colorSpace),it=r.convert(P.type),ct=M(P.internalFormat,lt,it,P.colorSpace),Ft=n.get(g),Z=n.get(P);if(Z.__renderTarget=g,!Ft.__hasExternalTextures){let ht=Math.max(1,g.width>>Q),nt=Math.max(1,g.height>>Q);O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?e.texImage3D(O,Q,ct,ht,nt,g.depth,0,lt,it,null):e.texImage2D(O,Q,ct,ht,nt,0,lt,it,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),Dt(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,R,O,Z.__webglTexture,0,Lt(g)):(O===i.TEXTURE_2D||O>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&O<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,R,O,Z.__webglTexture,Q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function at(E,g,P){if(i.bindRenderbuffer(i.RENDERBUFFER,E),g.depthBuffer){let R=g.depthTexture,O=R&&R.isDepthTexture?R.type:null,Q=v(g.stencilBuffer,O),lt=g.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=Lt(g);Dt(g)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,it,Q,g.width,g.height):P?i.renderbufferStorageMultisample(i.RENDERBUFFER,it,Q,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,Q,g.width,g.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,E)}else{let R=g.textures;for(let O=0;O<R.length;O++){let Q=R[O],lt=r.convert(Q.format,Q.colorSpace),it=r.convert(Q.type),ct=M(Q.internalFormat,lt,it,Q.colorSpace),Ft=Lt(g);P&&Dt(g)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft,ct,g.width,g.height):Dt(g)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ft,ct,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,ct,g.width,g.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ct(E,g){if(g&&g.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let R=n.get(g.depthTexture);R.__renderTarget=g,(!R.__webglTexture||g.depthTexture.image.width!==g.width||g.depthTexture.image.height!==g.height)&&(g.depthTexture.image.width=g.width,g.depthTexture.image.height=g.height,g.depthTexture.needsUpdate=!0),Y(g.depthTexture,0);let O=R.__webglTexture,Q=Lt(g);if(g.depthTexture.format===Mi)Dt(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,O,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,O,0);else if(g.depthTexture.format===Ri)Dt(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,O,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,O,0);else throw new Error("Unknown depthTexture format")}function bt(E){let g=n.get(E),P=E.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==E.depthTexture){let R=E.depthTexture;if(g.__depthDisposeCallback&&g.__depthDisposeCallback(),R){let O=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,R.removeEventListener("dispose",O)};R.addEventListener("dispose",O),g.__depthDisposeCallback=O}g.__boundDepthTexture=R}if(E.depthTexture&&!g.__autoAllocateDepthBuffer){if(P)throw new Error("target.depthTexture not supported in Cube render targets");Ct(g.__webglFramebuffer,E)}else if(P){g.__webglDepthbuffer=[];for(let R=0;R<6;R++)if(e.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[R]),g.__webglDepthbuffer[R]===void 0)g.__webglDepthbuffer[R]=i.createRenderbuffer(),at(g.__webglDepthbuffer[R],E,!1);else{let O=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=g.__webglDepthbuffer[R];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,O,i.RENDERBUFFER,Q)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer),g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=i.createRenderbuffer(),at(g.__webglDepthbuffer,E,!1);else{let R=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,O=g.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,O),i.framebufferRenderbuffer(i.FRAMEBUFFER,R,i.RENDERBUFFER,O)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function kt(E,g,P){let R=n.get(E);g!==void 0&&mt(R.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),P!==void 0&&bt(E)}function ie(E){let g=E.texture,P=n.get(E),R=n.get(g);E.addEventListener("dispose",B);let O=E.textures,Q=E.isWebGLCubeRenderTarget===!0,lt=O.length>1;if(lt||(R.__webglTexture===void 0&&(R.__webglTexture=i.createTexture()),R.__version=g.version,a.memory.textures++),Q){P.__webglFramebuffer=[];for(let it=0;it<6;it++)if(g.mipmaps&&g.mipmaps.length>0){P.__webglFramebuffer[it]=[];for(let ct=0;ct<g.mipmaps.length;ct++)P.__webglFramebuffer[it][ct]=i.createFramebuffer()}else P.__webglFramebuffer[it]=i.createFramebuffer()}else{if(g.mipmaps&&g.mipmaps.length>0){P.__webglFramebuffer=[];for(let it=0;it<g.mipmaps.length;it++)P.__webglFramebuffer[it]=i.createFramebuffer()}else P.__webglFramebuffer=i.createFramebuffer();if(lt)for(let it=0,ct=O.length;it<ct;it++){let Ft=n.get(O[it]);Ft.__webglTexture===void 0&&(Ft.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&Dt(E)===!1){P.__webglMultisampledFramebuffer=i.createFramebuffer(),P.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,P.__webglMultisampledFramebuffer);for(let it=0;it<O.length;it++){let ct=O[it];P.__webglColorRenderbuffer[it]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,P.__webglColorRenderbuffer[it]);let Ft=r.convert(ct.format,ct.colorSpace),Z=r.convert(ct.type),ht=M(ct.internalFormat,Ft,Z,ct.colorSpace,E.isXRRenderTarget===!0),nt=Lt(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,nt,ht,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.RENDERBUFFER,P.__webglColorRenderbuffer[it])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(P.__webglDepthRenderbuffer=i.createRenderbuffer(),at(P.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture),wt(i.TEXTURE_CUBE_MAP,g);for(let it=0;it<6;it++)if(g.mipmaps&&g.mipmaps.length>0)for(let ct=0;ct<g.mipmaps.length;ct++)mt(P.__webglFramebuffer[it][ct],E,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,ct);else mt(P.__webglFramebuffer[it],E,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);p(g)&&u(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(lt){for(let it=0,ct=O.length;it<ct;it++){let Ft=O[it],Z=n.get(Ft);e.bindTexture(i.TEXTURE_2D,Z.__webglTexture),wt(i.TEXTURE_2D,Ft),mt(P.__webglFramebuffer,E,Ft,i.COLOR_ATTACHMENT0+it,i.TEXTURE_2D,0),p(Ft)&&u(i.TEXTURE_2D)}e.unbindTexture()}else{let it=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(it=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(it,R.__webglTexture),wt(it,g),g.mipmaps&&g.mipmaps.length>0)for(let ct=0;ct<g.mipmaps.length;ct++)mt(P.__webglFramebuffer[ct],E,g,i.COLOR_ATTACHMENT0,it,ct);else mt(P.__webglFramebuffer,E,g,i.COLOR_ATTACHMENT0,it,0);p(g)&&u(it),e.unbindTexture()}E.depthBuffer&&bt(E)}function Nt(E){let g=E.textures;for(let P=0,R=g.length;P<R;P++){let O=g[P];if(p(O)){let Q=C(E),lt=n.get(O).__webglTexture;e.bindTexture(Q,lt),u(Q),e.unbindTexture()}}}let Zt=[],F=[];function ce(E){if(E.samples>0){if(Dt(E)===!1){let g=E.textures,P=E.width,R=E.height,O=i.COLOR_BUFFER_BIT,Q=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=n.get(E),it=g.length>1;if(it)for(let ct=0;ct<g.length;ct++)e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,lt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let ct=0;ct<g.length;ct++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(O|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(O|=i.STENCIL_BUFFER_BIT)),it){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,lt.__webglColorRenderbuffer[ct]);let Ft=n.get(g[ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ft,0)}i.blitFramebuffer(0,0,P,R,0,0,P,R,O,i.NEAREST),l===!0&&(Zt.length=0,F.length=0,Zt.push(i.COLOR_ATTACHMENT0+ct),E.depthBuffer&&E.resolveDepthBuffer===!1&&(Zt.push(Q),F.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,F)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Zt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),it)for(let ct=0;ct<g.length;ct++){e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,lt.__webglColorRenderbuffer[ct]);let Ft=n.get(g[ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,Ft,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,lt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let g=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[g])}}}function Lt(E){return Math.min(s.maxSamples,E.samples)}function Dt(E){let g=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function yt(E){let g=a.render.frame;h.get(E)!==g&&(h.set(E,g),E.update())}function Yt(E,g){let P=E.colorSpace,R=E.format,O=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||P!==Ni&&P!==bn&&(Vt.getTransfer(P)===Xt?(R!==We||O!==pn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",P)),g}function Et(E){return typeof HTMLImageElement!="undefined"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame!="undefined"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=L,this.resetTextureUnits=V,this.setTexture2D=Y,this.setTexture2DArray=H,this.setTexture3D=$,this.setTextureCube=K,this.rebindTextures=kt,this.setupRenderTarget=ie,this.updateRenderTargetMipmap=Nt,this.updateMultisampleRenderTarget=ce,this.setupDepthRenderbuffer=bt,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=Dt}function Vp(i,t){function e(n,s=bn){let r,a=Vt.getTransfer(s);if(n===pn)return i.UNSIGNED_BYTE;if(n===Ua)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ka)return i.UNSIGNED_SHORT_5_5_5_1;if(n===gc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===pc)return i.BYTE;if(n===mc)return i.SHORT;if(n===es)return i.UNSIGNED_SHORT;if(n===Ra)return i.INT;if(n===Yn)return i.UNSIGNED_INT;if(n===un)return i.FLOAT;if(n===ls)return i.HALF_FLOAT;if(n===Sc)return i.ALPHA;if(n===_c)return i.RGB;if(n===We)return i.RGBA;if(n===xc)return i.LUMINANCE;if(n===vc)return i.LUMINANCE_ALPHA;if(n===Mi)return i.DEPTH_COMPONENT;if(n===Ri)return i.DEPTH_STENCIL;if(n===yc)return i.RED;if(n===Fa)return i.RED_INTEGER;if(n===Ec)return i.RG;if(n===Pa)return i.RG_INTEGER;if(n===Na)return i.RGBA_INTEGER;if(n===Js||n===Vs||n===Ks||n===Gs)if(a===Xt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Js)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Vs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ks)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Gs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Js)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Vs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ks)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Gs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Mo||n===Co||n===Io||n===bo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Mo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Co)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Io)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===bo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===To||n===wo||n===Bo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===To||n===wo)return a===Xt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Bo)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ro||n===Uo||n===ko||n===Fo||n===Po||n===No||n===Lo||n===Do||n===Oo||n===Qo||n===zo||n===Jo||n===Vo||n===Ko)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ro)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Uo)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ko)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fo)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Po)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===No)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Lo)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Do)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Oo)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Qo)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===zo)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Jo)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Vo)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ko)return a===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ws||n===Go||n===Wo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ws)return a===Xt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Go)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Mc||n===Ho||n===qo||n===Yo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ws)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ho)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===qo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Yo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Bi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var da=class extends be{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},wn=class extends Re{constructor(){super(),this.isGroup=!0,this.type="Group"}},Kp={type:"move"},ts=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new w,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new w),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new w,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new w),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let S of t.hand.values()){let p=e.getJointPose(S,n),u=this._getHandJoint(c,S);p!==null&&(u.matrix.fromArray(p.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=p.radius),u.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],A=h.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&A>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&A<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Kp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new wn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Gp=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Wp=`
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

}`,Aa=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Be,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ae({vertexShader:Gp,fragmentShader:Wp,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ve(new sr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fa=class extends Fn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,A=null,f=null,m=null,S=new Aa,p=e.getContextAttributes(),u=null,C=null,M=[],v=[],D=new Ot,I=null,B=new be;B.viewport=new $t;let N=new be;N.viewport=new $t;let y=[B,N],x=new da,b=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let j=M[q];return j===void 0&&(j=new ts,M[q]=j),j.getTargetRaySpace()},this.getControllerGrip=function(q){let j=M[q];return j===void 0&&(j=new ts,M[q]=j),j.getGripSpace()},this.getHand=function(q){let j=M[q];return j===void 0&&(j=new ts,M[q]=j),j.getHandSpace()};function L(q){let j=v.indexOf(q.inputSource);if(j===-1)return;let mt=M[j];mt!==void 0&&(mt.update(q.inputSource,q.frame,c||a),mt.dispatchEvent({type:q.type,data:q.inputSource}))}function G(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",Y);for(let q=0;q<M.length;q++){let j=v[q];j!==null&&(v[q]=null,M[q].disconnect(j))}b=null,V=null,S.reset(),t.setRenderTarget(u),f=null,A=null,d=null,s=null,C=null,Jt.stop(),n.isPresenting=!1,t.setPixelRatio(I),t.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return A!==null?A:f},this.getBinding=function(){return d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(u=t.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",G),s.addEventListener("inputsourceschange",Y),p.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(D),s.renderState.layers===void 0){let j={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,j),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),C=new mn(f.framebufferWidth,f.framebufferHeight,{format:We,type:pn,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let j=null,mt=null,at=null;p.depth&&(at=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,j=p.stencil?Ri:Mi,mt=p.stencil?Bi:Yn);let Ct={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:r};d=new XRWebGLBinding(s,e),A=d.createProjectionLayer(Ct),s.updateRenderState({layers:[A]}),t.setPixelRatio(1),t.setSize(A.textureWidth,A.textureHeight,!1),C=new mn(A.textureWidth,A.textureHeight,{format:We,type:pn,depthTexture:new or(A.textureWidth,A.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:A.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Jt.setContext(s),Jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function Y(q){for(let j=0;j<q.removed.length;j++){let mt=q.removed[j],at=v.indexOf(mt);at>=0&&(v[at]=null,M[at].disconnect(mt))}for(let j=0;j<q.added.length;j++){let mt=q.added[j],at=v.indexOf(mt);if(at===-1){for(let bt=0;bt<M.length;bt++)if(bt>=v.length){v.push(mt),at=bt;break}else if(v[bt]===null){v[bt]=mt,at=bt;break}if(at===-1)break}let Ct=M[at];Ct&&Ct.connect(mt)}}let H=new w,$=new w;function K(q,j,mt){H.setFromMatrixPosition(j.matrixWorld),$.setFromMatrixPosition(mt.matrixWorld);let at=H.distanceTo($),Ct=j.projectionMatrix.elements,bt=mt.projectionMatrix.elements,kt=Ct[14]/(Ct[10]-1),ie=Ct[14]/(Ct[10]+1),Nt=(Ct[9]+1)/Ct[5],Zt=(Ct[9]-1)/Ct[5],F=(Ct[8]-1)/Ct[0],ce=(bt[8]+1)/bt[0],Lt=kt*F,Dt=kt*ce,yt=at/(-F+ce),Yt=yt*-F;if(j.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Yt),q.translateZ(yt),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Ct[10]===-1)q.projectionMatrix.copy(j.projectionMatrix),q.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let Et=kt+yt,E=ie+yt,g=Lt-Yt,P=Dt+(at-Yt),R=Nt*ie/E*Et,O=Zt*ie/E*Et;q.projectionMatrix.makePerspective(g,P,R,O,Et,E),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function rt(q,j){j===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(j.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let j=q.near,mt=q.far;S.texture!==null&&(S.depthNear>0&&(j=S.depthNear),S.depthFar>0&&(mt=S.depthFar)),x.near=N.near=B.near=j,x.far=N.far=B.far=mt,(b!==x.near||V!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),b=x.near,V=x.far),B.layers.mask=q.layers.mask|2,N.layers.mask=q.layers.mask|4,x.layers.mask=B.layers.mask|N.layers.mask;let at=q.parent,Ct=x.cameras;rt(x,at);for(let bt=0;bt<Ct.length;bt++)rt(Ct[bt],at);Ct.length===2?K(x,B,N):x.projectionMatrix.copy(B.projectionMatrix),ft(q,x,at)};function ft(q,j,mt){mt===null?q.matrix.copy(j.matrixWorld):(q.matrix.copy(mt.matrixWorld),q.matrix.invert(),q.matrix.multiply(j.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(j.projectionMatrix),q.projectionMatrixInverse.copy(j.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=ns*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(A===null&&f===null))return l},this.setFoveation=function(q){l=q,A!==null&&(A.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(x)};let vt=null;function wt(q,j){if(h=j.getViewerPose(c||a),m=j,h!==null){let mt=h.views;f!==null&&(t.setRenderTargetFramebuffer(C,f.framebuffer),t.setRenderTarget(C));let at=!1;mt.length!==x.cameras.length&&(x.cameras.length=0,at=!0);for(let bt=0;bt<mt.length;bt++){let kt=mt[bt],ie=null;if(f!==null)ie=f.getViewport(kt);else{let Zt=d.getViewSubImage(A,kt);ie=Zt.viewport,bt===0&&(t.setRenderTargetTextures(C,Zt.colorTexture,A.ignoreDepthValues?void 0:Zt.depthStencilTexture),t.setRenderTarget(C))}let Nt=y[bt];Nt===void 0&&(Nt=new be,Nt.layers.enable(bt),Nt.viewport=new $t,y[bt]=Nt),Nt.matrix.fromArray(kt.transform.matrix),Nt.matrix.decompose(Nt.position,Nt.quaternion,Nt.scale),Nt.projectionMatrix.fromArray(kt.projectionMatrix),Nt.projectionMatrixInverse.copy(Nt.projectionMatrix).invert(),Nt.viewport.set(ie.x,ie.y,ie.width,ie.height),bt===0&&(x.matrix.copy(Nt.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),at===!0&&x.cameras.push(Nt)}let Ct=s.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")){let bt=d.getDepthInformation(mt[0]);bt&&bt.isValid&&bt.texture&&S.init(t,bt,s.renderState)}}for(let mt=0;mt<M.length;mt++){let at=v[mt],Ct=M[mt];at!==null&&Ct!==void 0&&Ct.update(at,j,c||a)}vt&&vt(q,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),m=null}let Jt=new Bc;Jt.setAnimationLoop(wt),this.setAnimationLoop=function(q){vt=q},this.dispose=function(){}}},Vn=new gn,Hp=new ne;function qp(i,t){function e(p,u){p.matrixAutoUpdate===!0&&p.updateMatrix(),u.value.copy(p.matrix)}function n(p,u){u.color.getRGB(p.fogColor.value,wc(i)),u.isFog?(p.fogNear.value=u.near,p.fogFar.value=u.far):u.isFogExp2&&(p.fogDensity.value=u.density)}function s(p,u,C,M,v){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(p,u):u.isMeshToonMaterial?(r(p,u),d(p,u)):u.isMeshPhongMaterial?(r(p,u),h(p,u)):u.isMeshStandardMaterial?(r(p,u),A(p,u),u.isMeshPhysicalMaterial&&f(p,u,v)):u.isMeshMatcapMaterial?(r(p,u),m(p,u)):u.isMeshDepthMaterial?r(p,u):u.isMeshDistanceMaterial?(r(p,u),S(p,u)):u.isMeshNormalMaterial?r(p,u):u.isLineBasicMaterial?(a(p,u),u.isLineDashedMaterial&&o(p,u)):u.isPointsMaterial?l(p,u,C,M):u.isSpriteMaterial?c(p,u):u.isShadowMaterial?(p.color.value.copy(u.color),p.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(p,u){p.opacity.value=u.opacity,u.color&&p.diffuse.value.copy(u.color),u.emissive&&p.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(p.map.value=u.map,e(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,e(u.alphaMap,p.alphaMapTransform)),u.bumpMap&&(p.bumpMap.value=u.bumpMap,e(u.bumpMap,p.bumpMapTransform),p.bumpScale.value=u.bumpScale,u.side===ye&&(p.bumpScale.value*=-1)),u.normalMap&&(p.normalMap.value=u.normalMap,e(u.normalMap,p.normalMapTransform),p.normalScale.value.copy(u.normalScale),u.side===ye&&p.normalScale.value.negate()),u.displacementMap&&(p.displacementMap.value=u.displacementMap,e(u.displacementMap,p.displacementMapTransform),p.displacementScale.value=u.displacementScale,p.displacementBias.value=u.displacementBias),u.emissiveMap&&(p.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,p.emissiveMapTransform)),u.specularMap&&(p.specularMap.value=u.specularMap,e(u.specularMap,p.specularMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest);let C=t.get(u),M=C.envMap,v=C.envMapRotation;M&&(p.envMap.value=M,Vn.copy(v),Vn.x*=-1,Vn.y*=-1,Vn.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Vn.y*=-1,Vn.z*=-1),p.envMapRotation.value.setFromMatrix4(Hp.makeRotationFromEuler(Vn)),p.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=u.reflectivity,p.ior.value=u.ior,p.refractionRatio.value=u.refractionRatio),u.lightMap&&(p.lightMap.value=u.lightMap,p.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,p.lightMapTransform)),u.aoMap&&(p.aoMap.value=u.aoMap,p.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,p.aoMapTransform))}function a(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,u.map&&(p.map.value=u.map,e(u.map,p.mapTransform))}function o(p,u){p.dashSize.value=u.dashSize,p.totalSize.value=u.dashSize+u.gapSize,p.scale.value=u.scale}function l(p,u,C,M){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.size.value=u.size*C,p.scale.value=M*.5,u.map&&(p.map.value=u.map,e(u.map,p.uvTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,e(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function c(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.rotation.value=u.rotation,u.map&&(p.map.value=u.map,e(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,e(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function h(p,u){p.specular.value.copy(u.specular),p.shininess.value=Math.max(u.shininess,1e-4)}function d(p,u){u.gradientMap&&(p.gradientMap.value=u.gradientMap)}function A(p,u){p.metalness.value=u.metalness,u.metalnessMap&&(p.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,p.metalnessMapTransform)),p.roughness.value=u.roughness,u.roughnessMap&&(p.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,p.roughnessMapTransform)),u.envMap&&(p.envMapIntensity.value=u.envMapIntensity)}function f(p,u,C){p.ior.value=u.ior,u.sheen>0&&(p.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),p.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(p.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,p.sheenColorMapTransform)),u.sheenRoughnessMap&&(p.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,p.sheenRoughnessMapTransform))),u.clearcoat>0&&(p.clearcoat.value=u.clearcoat,p.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(p.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,p.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(p.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===ye&&p.clearcoatNormalScale.value.negate())),u.dispersion>0&&(p.dispersion.value=u.dispersion),u.iridescence>0&&(p.iridescence.value=u.iridescence,p.iridescenceIOR.value=u.iridescenceIOR,p.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(p.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,p.iridescenceMapTransform)),u.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),u.transmission>0&&(p.transmission.value=u.transmission,p.transmissionSamplerMap.value=C.texture,p.transmissionSamplerSize.value.set(C.width,C.height),u.transmissionMap&&(p.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,p.transmissionMapTransform)),p.thickness.value=u.thickness,u.thicknessMap&&(p.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=u.attenuationDistance,p.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(p.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(p.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=u.specularIntensity,p.specularColor.value.copy(u.specularColor),u.specularColorMap&&(p.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,p.specularColorMapTransform)),u.specularIntensityMap&&(p.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,u){u.matcap&&(p.matcap.value=u.matcap)}function S(p,u){let C=t.get(u).light;p.referencePosition.value.setFromMatrixPosition(C.matrixWorld),p.nearDistance.value=C.shadow.camera.near,p.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Yp(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(C,M){let v=M.program;n.uniformBlockBinding(C,v)}function c(C,M){let v=s[C.id];v===void 0&&(m(C),v=h(C),s[C.id]=v,C.addEventListener("dispose",p));let D=M.program;n.updateUBOMapping(C,D);let I=t.render.frame;r[C.id]!==I&&(A(C),r[C.id]=I)}function h(C){let M=d();C.__bindingPointIndex=M;let v=i.createBuffer(),D=C.__size,I=C.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,D,I),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,v),v}function d(){for(let C=0;C<o;C++)if(a.indexOf(C)===-1)return a.push(C),C;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function A(C){let M=s[C.id],v=C.uniforms,D=C.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let I=0,B=v.length;I<B;I++){let N=Array.isArray(v[I])?v[I]:[v[I]];for(let y=0,x=N.length;y<x;y++){let b=N[y];if(f(b,I,y,D)===!0){let V=b.__offset,L=Array.isArray(b.value)?b.value:[b.value],G=0;for(let Y=0;Y<L.length;Y++){let H=L[Y],$=S(H);typeof H=="number"||typeof H=="boolean"?(b.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,V+G,b.__data)):H.isMatrix3?(b.__data[0]=H.elements[0],b.__data[1]=H.elements[1],b.__data[2]=H.elements[2],b.__data[3]=0,b.__data[4]=H.elements[3],b.__data[5]=H.elements[4],b.__data[6]=H.elements[5],b.__data[7]=0,b.__data[8]=H.elements[6],b.__data[9]=H.elements[7],b.__data[10]=H.elements[8],b.__data[11]=0):(H.toArray(b.__data,G),G+=$.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,V,b.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(C,M,v,D){let I=C.value,B=M+"_"+v;if(D[B]===void 0)return typeof I=="number"||typeof I=="boolean"?D[B]=I:D[B]=I.clone(),!0;{let N=D[B];if(typeof I=="number"||typeof I=="boolean"){if(N!==I)return D[B]=I,!0}else if(N.equals(I)===!1)return N.copy(I),!0}return!1}function m(C){let M=C.uniforms,v=0,D=16;for(let B=0,N=M.length;B<N;B++){let y=Array.isArray(M[B])?M[B]:[M[B]];for(let x=0,b=y.length;x<b;x++){let V=y[x],L=Array.isArray(V.value)?V.value:[V.value];for(let G=0,Y=L.length;G<Y;G++){let H=L[G],$=S(H),K=v%D,rt=K%$.boundary,ft=K+rt;v+=rt,ft!==0&&D-ft<$.storage&&(v+=D-ft),V.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=v,v+=$.storage}}}let I=v%D;return I>0&&(v+=D-I),C.__size=v,C.__cache={},this}function S(C){let M={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(M.boundary=4,M.storage=4):C.isVector2?(M.boundary=8,M.storage=8):C.isVector3||C.isColor?(M.boundary=16,M.storage=12):C.isVector4?(M.boundary=16,M.storage=16):C.isMatrix3?(M.boundary=48,M.storage=48):C.isMatrix4?(M.boundary=64,M.storage=64):C.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",C),M}function p(C){let M=C.target;M.removeEventListener("dispose",p);let v=a.indexOf(M.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function u(){for(let C in s)i.deleteBuffer(s[C]);a=[],s={},r={}}return{bind:l,update:c,dispose:u}}var ar=class{constructor(t={}){let{canvas:e=jh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:A=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let m=new Uint32Array(4),S=new Int32Array(4),p=null,u=null,C=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=xe,this.toneMapping=Rn,this.toneMappingExposure=1;let v=this,D=!1,I=0,B=0,N=null,y=-1,x=null,b=new $t,V=new $t,L=null,G=new zt(0),Y=0,H=e.width,$=e.height,K=1,rt=null,ft=null,vt=new $t(0,0,H,$),wt=new $t(0,0,H,$),Jt=!1,q=new ir,j=!1,mt=!1,at=new ne,Ct=new ne,bt=new w,kt=new $t,ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Nt=!1;function Zt(){return N===null?K:1}let F=n;function ce(_,U){return e.getContext(_,U)}try{let _={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ba}`),e.addEventListener("webglcontextlost",X,!1),e.addEventListener("webglcontextrestored",pt,!1),e.addEventListener("webglcontextcreationerror",dt,!1),F===null){let U="webgl2";if(F=ce(U,_),F===null)throw ce(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(_){throw console.error("THREE.WebGLRenderer: "+_.message),_}let Lt,Dt,yt,Yt,Et,E,g,P,R,O,Q,lt,it,ct,Ft,Z,ht,nt,ot,tt,It,Mt,Qt,T;function ut(){Lt=new uf(F),Lt.init(),Mt=new Vp(F,Lt),Dt=new rf(F,Lt,t,Mt),yt=new Qp(F,Lt),Dt.reverseDepthBuffer&&A&&yt.buffers.depth.setReversed(!0),Yt=new ff(F),Et=new bp,E=new Jp(F,Lt,yt,Et,Dt,Mt,Yt),g=new af(v),P=new hf(v),R=new xu(F),Qt=new nf(F,R),O=new df(F,R,Yt,Qt),Q=new mf(F,O,R,Yt),ot=new pf(F,Dt,E),Z=new of(Et),lt=new Ip(v,g,P,Lt,Dt,Qt,Z),it=new qp(v,Et),ct=new wp,Ft=new Pp(Lt),nt=new ef(v,g,P,yt,Q,f,l),ht=new Dp(v,Q,Dt),T=new Yp(F,Yt,Dt,yt),tt=new sf(F,Lt,Yt),It=new Af(F,Lt,Yt),Yt.programs=lt.programs,v.capabilities=Dt,v.extensions=Lt,v.properties=Et,v.renderLists=ct,v.shadowMap=ht,v.state=yt,v.info=Yt}ut();let W=new fa(v,F);this.xr=W,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let _=Lt.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=Lt.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(_){_!==void 0&&(K=_,this.setSize(H,$,!1))},this.getSize=function(_){return _.set(H,$)},this.setSize=function(_,U,z=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=_,$=U,e.width=Math.floor(_*K),e.height=Math.floor(U*K),z===!0&&(e.style.width=_+"px",e.style.height=U+"px"),this.setViewport(0,0,_,U)},this.getDrawingBufferSize=function(_){return _.set(H*K,$*K).floor()},this.setDrawingBufferSize=function(_,U,z){H=_,$=U,K=z,e.width=Math.floor(_*z),e.height=Math.floor(U*z),this.setViewport(0,0,_,U)},this.getCurrentViewport=function(_){return _.copy(b)},this.getViewport=function(_){return _.copy(vt)},this.setViewport=function(_,U,z,J){_.isVector4?vt.set(_.x,_.y,_.z,_.w):vt.set(_,U,z,J),yt.viewport(b.copy(vt).multiplyScalar(K).round())},this.getScissor=function(_){return _.copy(wt)},this.setScissor=function(_,U,z,J){_.isVector4?wt.set(_.x,_.y,_.z,_.w):wt.set(_,U,z,J),yt.scissor(V.copy(wt).multiplyScalar(K).round())},this.getScissorTest=function(){return Jt},this.setScissorTest=function(_){yt.setScissorTest(Jt=_)},this.setOpaqueSort=function(_){rt=_},this.setTransparentSort=function(_){ft=_},this.getClearColor=function(_){return _.copy(nt.getClearColor())},this.setClearColor=function(){nt.setClearColor.apply(nt,arguments)},this.getClearAlpha=function(){return nt.getClearAlpha()},this.setClearAlpha=function(){nt.setClearAlpha.apply(nt,arguments)},this.clear=function(_=!0,U=!0,z=!0){let J=0;if(_){let k=!1;if(N!==null){let et=N.texture.format;k=et===Na||et===Pa||et===Fa}if(k){let et=N.texture.type,At=et===pn||et===Yn||et===es||et===Bi||et===Ua||et===ka,gt=nt.getClearColor(),St=nt.getClearAlpha(),Tt=gt.r,Rt=gt.g,_t=gt.b;At?(m[0]=Tt,m[1]=Rt,m[2]=_t,m[3]=St,F.clearBufferuiv(F.COLOR,0,m)):(S[0]=Tt,S[1]=Rt,S[2]=_t,S[3]=St,F.clearBufferiv(F.COLOR,0,S))}else J|=F.COLOR_BUFFER_BIT}U&&(J|=F.DEPTH_BUFFER_BIT),z&&(J|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",X,!1),e.removeEventListener("webglcontextrestored",pt,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),ct.dispose(),Ft.dispose(),Et.dispose(),g.dispose(),P.dispose(),Q.dispose(),Qt.dispose(),T.dispose(),lt.dispose(),W.dispose(),W.removeEventListener("sessionstart",qa),W.removeEventListener("sessionend",Ya),Ln.stop()};function X(_){_.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function pt(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;let _=Yt.autoReset,U=ht.enabled,z=ht.autoUpdate,J=ht.needsUpdate,k=ht.type;ut(),Yt.autoReset=_,ht.enabled=U,ht.autoUpdate=z,ht.needsUpdate=J,ht.type=k}function dt(_){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function Bt(_){let U=_.target;U.removeEventListener("dispose",Bt),re(U)}function re(_){ge(_),Et.remove(_)}function ge(_){let U=Et.get(_).programs;U!==void 0&&(U.forEach(function(z){lt.releaseProgram(z)}),_.isShaderMaterial&&lt.releaseShaderCache(_))}this.renderBufferDirect=function(_,U,z,J,k,et){U===null&&(U=ie);let At=k.isMesh&&k.matrixWorld.determinant()<0,gt=Wc(_,U,z,J,k);yt.setMaterial(J,At);let St=z.index,Tt=1;if(J.wireframe===!0){if(St=O.getWireframeAttribute(z),St===void 0)return;Tt=2}let Rt=z.drawRange,_t=z.attributes.position,Kt=Rt.start*Tt,jt=(Rt.start+Rt.count)*Tt;et!==null&&(Kt=Math.max(Kt,et.start*Tt),jt=Math.min(jt,(et.start+et.count)*Tt)),St!==null?(Kt=Math.max(Kt,0),jt=Math.min(jt,St.count)):_t!=null&&(Kt=Math.max(Kt,0),jt=Math.min(jt,_t.count));let te=jt-Kt;if(te<0||te===1/0)return;Qt.setup(k,J,gt,z,St);let we,Gt=tt;if(St!==null&&(we=R.get(St),Gt=It,Gt.setIndex(we)),k.isMesh)J.wireframe===!0?(yt.setLineWidth(J.wireframeLinewidth*Zt()),Gt.setMode(F.LINES)):Gt.setMode(F.TRIANGLES);else if(k.isLine){let xt=J.linewidth;xt===void 0&&(xt=1),yt.setLineWidth(xt*Zt()),k.isLineSegments?Gt.setMode(F.LINES):k.isLineLoop?Gt.setMode(F.LINE_LOOP):Gt.setMode(F.LINE_STRIP)}else k.isPoints?Gt.setMode(F.POINTS):k.isSprite&&Gt.setMode(F.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)Gt.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(Lt.get("WEBGL_multi_draw"))Gt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let xt=k._multiDrawStarts,en=k._multiDrawCounts,Wt=k._multiDrawCount,ze=St?R.get(St).bytesPerElement:1,ii=Et.get(J).currentProgram.getUniforms();for(let Ue=0;Ue<Wt;Ue++)ii.setValue(F,"_gl_DrawID",Ue),Gt.render(xt[Ue]/ze,en[Ue])}else if(k.isInstancedMesh)Gt.renderInstances(Kt,te,k.count);else if(z.isInstancedBufferGeometry){let xt=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,en=Math.min(z.instanceCount,xt);Gt.renderInstances(Kt,te,en)}else Gt.render(Kt,te)};function Ht(_,U,z){_.transparent===!0&&_.side===hn&&_.forceSinglePass===!1?(_.side=ye,_.needsUpdate=!0,hs(_,U,z),_.side=Un,_.needsUpdate=!0,hs(_,U,z),_.side=hn):hs(_,U,z)}this.compile=function(_,U,z=null){z===null&&(z=_),u=Ft.get(z),u.init(U),M.push(u),z.traverseVisible(function(k){k.isLight&&k.layers.test(U.layers)&&(u.pushLight(k),k.castShadow&&u.pushShadow(k))}),_!==z&&_.traverseVisible(function(k){k.isLight&&k.layers.test(U.layers)&&(u.pushLight(k),k.castShadow&&u.pushShadow(k))}),u.setupLights();let J=new Set;return _.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let et=k.material;if(et)if(Array.isArray(et))for(let At=0;At<et.length;At++){let gt=et[At];Ht(gt,z,k),J.add(gt)}else Ht(et,z,k),J.add(et)}),M.pop(),u=null,J},this.compileAsync=function(_,U,z=null){let J=this.compile(_,U,z);return new Promise(k=>{function et(){if(J.forEach(function(At){Et.get(At).currentProgram.isReady()&&J.delete(At)}),J.size===0){k(_);return}setTimeout(et,10)}Lt.get("KHR_parallel_shader_compile")!==null?et():setTimeout(et,10)})};let Qe=null;function tn(_){Qe&&Qe(_)}function qa(){Ln.stop()}function Ya(){Ln.start()}let Ln=new Bc;Ln.setAnimationLoop(tn),typeof self!="undefined"&&Ln.setContext(self),this.setAnimationLoop=function(_){Qe=_,W.setAnimationLoop(_),_===null?Ln.stop():Ln.start()},W.addEventListener("sessionstart",qa),W.addEventListener("sessionend",Ya),this.render=function(_,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(U),U=W.getCamera()),_.isScene===!0&&_.onBeforeRender(v,_,U,N),u=Ft.get(_,M.length),u.init(U),M.push(u),Ct.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),q.setFromProjectionMatrix(Ct),mt=this.localClippingEnabled,j=Z.init(this.clippingPlanes,mt),p=ct.get(_,C.length),p.init(),C.push(p),W.enabled===!0&&W.isPresenting===!0){let et=v.xr.getDepthSensingMesh();et!==null&&Br(et,U,-1/0,v.sortObjects)}Br(_,U,0,v.sortObjects),p.finish(),v.sortObjects===!0&&p.sort(rt,ft),Nt=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,Nt&&nt.addToRenderList(p,_),this.info.render.frame++,j===!0&&Z.beginShadows();let z=u.state.shadowsArray;ht.render(z,_,U),j===!0&&Z.endShadows(),this.info.autoReset===!0&&this.info.reset();let J=p.opaque,k=p.transmissive;if(u.setupLights(),U.isArrayCamera){let et=U.cameras;if(k.length>0)for(let At=0,gt=et.length;At<gt;At++){let St=et[At];Za(J,k,_,St)}Nt&&nt.render(_);for(let At=0,gt=et.length;At<gt;At++){let St=et[At];Xa(p,_,St,St.viewport)}}else k.length>0&&Za(J,k,_,U),Nt&&nt.render(_),Xa(p,_,U);N!==null&&(E.updateMultisampleRenderTarget(N),E.updateRenderTargetMipmap(N)),_.isScene===!0&&_.onAfterRender(v,_,U),Qt.resetDefaultState(),y=-1,x=null,M.pop(),M.length>0?(u=M[M.length-1],j===!0&&Z.setGlobalState(v.clippingPlanes,u.state.camera)):u=null,C.pop(),C.length>0?p=C[C.length-1]:p=null};function Br(_,U,z,J){if(_.visible===!1)return;if(_.layers.test(U.layers)){if(_.isGroup)z=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(U);else if(_.isLight)u.pushLight(_),_.castShadow&&u.pushShadow(_);else if(_.isSprite){if(!_.frustumCulled||q.intersectsSprite(_)){J&&kt.setFromMatrixPosition(_.matrixWorld).applyMatrix4(Ct);let At=Q.update(_),gt=_.material;gt.visible&&p.push(_,At,gt,z,kt.z,null)}}else if((_.isMesh||_.isLine||_.isPoints)&&(!_.frustumCulled||q.intersectsObject(_))){let At=Q.update(_),gt=_.material;if(J&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),kt.copy(_.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),kt.copy(At.boundingSphere.center)),kt.applyMatrix4(_.matrixWorld).applyMatrix4(Ct)),Array.isArray(gt)){let St=At.groups;for(let Tt=0,Rt=St.length;Tt<Rt;Tt++){let _t=St[Tt],Kt=gt[_t.materialIndex];Kt&&Kt.visible&&p.push(_,At,Kt,z,kt.z,_t)}}else gt.visible&&p.push(_,At,gt,z,kt.z,null)}}let et=_.children;for(let At=0,gt=et.length;At<gt;At++)Br(et[At],U,z,J)}function Xa(_,U,z,J){let k=_.opaque,et=_.transmissive,At=_.transparent;u.setupLightsView(z),j===!0&&Z.setGlobalState(v.clippingPlanes,z),J&&yt.viewport(b.copy(J)),k.length>0&&cs(k,U,z),et.length>0&&cs(et,U,z),At.length>0&&cs(At,U,z),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function Za(_,U,z,J){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[J.id]===void 0&&(u.state.transmissionRenderTarget[J.id]=new mn(1,1,{generateMipmaps:!0,type:Lt.has("EXT_color_buffer_half_float")||Lt.has("EXT_color_buffer_float")?ls:pn,minFilter:qn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Vt.workingColorSpace}));let et=u.state.transmissionRenderTarget[J.id],At=J.viewport||b;et.setSize(At.z,At.w);let gt=v.getRenderTarget();v.setRenderTarget(et),v.getClearColor(G),Y=v.getClearAlpha(),Y<1&&v.setClearColor(16777215,.5),v.clear(),Nt&&nt.render(z);let St=v.toneMapping;v.toneMapping=Rn;let Tt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),u.setupLightsView(J),j===!0&&Z.setGlobalState(v.clippingPlanes,J),cs(_,z,J),E.updateMultisampleRenderTarget(et),E.updateRenderTargetMipmap(et),Lt.has("WEBGL_multisampled_render_to_texture")===!1){let Rt=!1;for(let _t=0,Kt=U.length;_t<Kt;_t++){let jt=U[_t],te=jt.object,we=jt.geometry,Gt=jt.material,xt=jt.group;if(Gt.side===hn&&te.layers.test(J.layers)){let en=Gt.side;Gt.side=ye,Gt.needsUpdate=!0,$a(te,z,J,we,Gt,xt),Gt.side=en,Gt.needsUpdate=!0,Rt=!0}}Rt===!0&&(E.updateMultisampleRenderTarget(et),E.updateRenderTargetMipmap(et))}v.setRenderTarget(gt),v.setClearColor(G,Y),Tt!==void 0&&(J.viewport=Tt),v.toneMapping=St}function cs(_,U,z){let J=U.isScene===!0?U.overrideMaterial:null;for(let k=0,et=_.length;k<et;k++){let At=_[k],gt=At.object,St=At.geometry,Tt=J===null?At.material:J,Rt=At.group;gt.layers.test(z.layers)&&$a(gt,U,z,St,Tt,Rt)}}function $a(_,U,z,J,k,et){_.onBeforeRender(v,U,z,J,k,et),_.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),k.onBeforeRender(v,U,z,J,_,et),k.transparent===!0&&k.side===hn&&k.forceSinglePass===!1?(k.side=ye,k.needsUpdate=!0,v.renderBufferDirect(z,U,J,k,_,et),k.side=Un,k.needsUpdate=!0,v.renderBufferDirect(z,U,J,k,_,et),k.side=hn):v.renderBufferDirect(z,U,J,k,_,et),_.onAfterRender(v,U,z,J,k,et)}function hs(_,U,z){U.isScene!==!0&&(U=ie);let J=Et.get(_),k=u.state.lights,et=u.state.shadowsArray,At=k.state.version,gt=lt.getParameters(_,k.state,et,U,z),St=lt.getProgramCacheKey(gt),Tt=J.programs;J.environment=_.isMeshStandardMaterial?U.environment:null,J.fog=U.fog,J.envMap=(_.isMeshStandardMaterial?P:g).get(_.envMap||J.environment),J.envMapRotation=J.environment!==null&&_.envMap===null?U.environmentRotation:_.envMapRotation,Tt===void 0&&(_.addEventListener("dispose",Bt),Tt=new Map,J.programs=Tt);let Rt=Tt.get(St);if(Rt!==void 0){if(J.currentProgram===Rt&&J.lightsStateVersion===At)return tl(_,gt),Rt}else gt.uniforms=lt.getUniforms(_),_.onBeforeCompile(gt,v),Rt=lt.acquireProgram(gt,St),Tt.set(St,Rt),J.uniforms=gt.uniforms;let _t=J.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(_t.clippingPlanes=Z.uniform),tl(_,gt),J.needsLights=qc(_),J.lightsStateVersion=At,J.needsLights&&(_t.ambientLightColor.value=k.state.ambient,_t.lightProbe.value=k.state.probe,_t.directionalLights.value=k.state.directional,_t.directionalLightShadows.value=k.state.directionalShadow,_t.spotLights.value=k.state.spot,_t.spotLightShadows.value=k.state.spotShadow,_t.rectAreaLights.value=k.state.rectArea,_t.ltc_1.value=k.state.rectAreaLTC1,_t.ltc_2.value=k.state.rectAreaLTC2,_t.pointLights.value=k.state.point,_t.pointLightShadows.value=k.state.pointShadow,_t.hemisphereLights.value=k.state.hemi,_t.directionalShadowMap.value=k.state.directionalShadowMap,_t.directionalShadowMatrix.value=k.state.directionalShadowMatrix,_t.spotShadowMap.value=k.state.spotShadowMap,_t.spotLightMatrix.value=k.state.spotLightMatrix,_t.spotLightMap.value=k.state.spotLightMap,_t.pointShadowMap.value=k.state.pointShadowMap,_t.pointShadowMatrix.value=k.state.pointShadowMatrix),J.currentProgram=Rt,J.uniformsList=null,Rt}function ja(_){if(_.uniformsList===null){let U=_.currentProgram.getUniforms();_.uniformsList=Ii.seqWithValue(U.seq,_.uniforms)}return _.uniformsList}function tl(_,U){let z=Et.get(_);z.outputColorSpace=U.outputColorSpace,z.batching=U.batching,z.batchingColor=U.batchingColor,z.instancing=U.instancing,z.instancingColor=U.instancingColor,z.instancingMorph=U.instancingMorph,z.skinning=U.skinning,z.morphTargets=U.morphTargets,z.morphNormals=U.morphNormals,z.morphColors=U.morphColors,z.morphTargetsCount=U.morphTargetsCount,z.numClippingPlanes=U.numClippingPlanes,z.numIntersection=U.numClipIntersection,z.vertexAlphas=U.vertexAlphas,z.vertexTangents=U.vertexTangents,z.toneMapping=U.toneMapping}function Wc(_,U,z,J,k){U.isScene!==!0&&(U=ie),E.resetTextureUnits();let et=U.fog,At=J.isMeshStandardMaterial?U.environment:null,gt=N===null?v.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Ni,St=(J.isMeshStandardMaterial?P:g).get(J.envMap||At),Tt=J.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Rt=!!z.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),_t=!!z.morphAttributes.position,Kt=!!z.morphAttributes.normal,jt=!!z.morphAttributes.color,te=Rn;J.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(te=v.toneMapping);let we=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Gt=we!==void 0?we.length:0,xt=Et.get(J),en=u.state.lights;if(j===!0&&(mt===!0||_!==x)){let Pe=_===x&&J.id===y;Z.setState(J,_,Pe)}let Wt=!1;J.version===xt.__version?(xt.needsLights&&xt.lightsStateVersion!==en.state.version||xt.outputColorSpace!==gt||k.isBatchedMesh&&xt.batching===!1||!k.isBatchedMesh&&xt.batching===!0||k.isBatchedMesh&&xt.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&xt.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&xt.instancing===!1||!k.isInstancedMesh&&xt.instancing===!0||k.isSkinnedMesh&&xt.skinning===!1||!k.isSkinnedMesh&&xt.skinning===!0||k.isInstancedMesh&&xt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&xt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&xt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&xt.instancingMorph===!1&&k.morphTexture!==null||xt.envMap!==St||J.fog===!0&&xt.fog!==et||xt.numClippingPlanes!==void 0&&(xt.numClippingPlanes!==Z.numPlanes||xt.numIntersection!==Z.numIntersection)||xt.vertexAlphas!==Tt||xt.vertexTangents!==Rt||xt.morphTargets!==_t||xt.morphNormals!==Kt||xt.morphColors!==jt||xt.toneMapping!==te||xt.morphTargetsCount!==Gt)&&(Wt=!0):(Wt=!0,xt.__version=J.version);let ze=xt.currentProgram;Wt===!0&&(ze=hs(J,U,k));let ii=!1,Ue=!1,Qi=!1,ee=ze.getUniforms(),Xe=xt.uniforms;if(yt.useProgram(ze.program)&&(ii=!0,Ue=!0,Qi=!0),J.id!==y&&(y=J.id,Ue=!0),ii||x!==_){yt.buffers.depth.getReversed()?(at.copy(_.projectionMatrix),eu(at),nu(at),ee.setValue(F,"projectionMatrix",at)):ee.setValue(F,"projectionMatrix",_.projectionMatrix),ee.setValue(F,"viewMatrix",_.matrixWorldInverse);let _n=ee.map.cameraPosition;_n!==void 0&&_n.setValue(F,bt.setFromMatrixPosition(_.matrixWorld)),Dt.logarithmicDepthBuffer&&ee.setValue(F,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&ee.setValue(F,"isOrthographic",_.isOrthographicCamera===!0),x!==_&&(x=_,Ue=!0,Qi=!0)}if(k.isSkinnedMesh){ee.setOptional(F,k,"bindMatrix"),ee.setOptional(F,k,"bindMatrixInverse");let Pe=k.skeleton;Pe&&(Pe.boneTexture===null&&Pe.computeBoneTexture(),ee.setValue(F,"boneTexture",Pe.boneTexture,E))}k.isBatchedMesh&&(ee.setOptional(F,k,"batchingTexture"),ee.setValue(F,"batchingTexture",k._matricesTexture,E),ee.setOptional(F,k,"batchingIdTexture"),ee.setValue(F,"batchingIdTexture",k._indirectTexture,E),ee.setOptional(F,k,"batchingColorTexture"),k._colorsTexture!==null&&ee.setValue(F,"batchingColorTexture",k._colorsTexture,E));let zi=z.morphAttributes;if((zi.position!==void 0||zi.normal!==void 0||zi.color!==void 0)&&ot.update(k,z,ze),(Ue||xt.receiveShadow!==k.receiveShadow)&&(xt.receiveShadow=k.receiveShadow,ee.setValue(F,"receiveShadow",k.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(Xe.envMap.value=St,Xe.flipEnvMap.value=St.isCubeTexture&&St.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&U.environment!==null&&(Xe.envMapIntensity.value=U.environmentIntensity),Ue&&(ee.setValue(F,"toneMappingExposure",v.toneMappingExposure),xt.needsLights&&Hc(Xe,Qi),et&&J.fog===!0&&it.refreshFogUniforms(Xe,et),it.refreshMaterialUniforms(Xe,J,K,$,u.state.transmissionRenderTarget[_.id]),Ii.upload(F,ja(xt),Xe,E)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Ii.upload(F,ja(xt),Xe,E),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&ee.setValue(F,"center",k.center),ee.setValue(F,"modelViewMatrix",k.modelViewMatrix),ee.setValue(F,"normalMatrix",k.normalMatrix),ee.setValue(F,"modelMatrix",k.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let Pe=J.uniformsGroups;for(let _n=0,xn=Pe.length;_n<xn;_n++){let el=Pe[_n];T.update(el,ze),T.bind(el,ze)}}return ze}function Hc(_,U){_.ambientLightColor.needsUpdate=U,_.lightProbe.needsUpdate=U,_.directionalLights.needsUpdate=U,_.directionalLightShadows.needsUpdate=U,_.pointLights.needsUpdate=U,_.pointLightShadows.needsUpdate=U,_.spotLights.needsUpdate=U,_.spotLightShadows.needsUpdate=U,_.rectAreaLights.needsUpdate=U,_.hemisphereLights.needsUpdate=U}function qc(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(_,U,z){Et.get(_.texture).__webglTexture=U,Et.get(_.depthTexture).__webglTexture=z;let J=Et.get(_);J.__hasExternalTextures=!0,J.__autoAllocateDepthBuffer=z===void 0,J.__autoAllocateDepthBuffer||Lt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),J.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(_,U){let z=Et.get(_);z.__webglFramebuffer=U,z.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(_,U=0,z=0){N=_,I=U,B=z;let J=!0,k=null,et=!1,At=!1;if(_){let St=Et.get(_);if(St.__useDefaultFramebuffer!==void 0)yt.bindFramebuffer(F.FRAMEBUFFER,null),J=!1;else if(St.__webglFramebuffer===void 0)E.setupRenderTarget(_);else if(St.__hasExternalTextures)E.rebindTextures(_,Et.get(_.texture).__webglTexture,Et.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let _t=_.depthTexture;if(St.__boundDepthTexture!==_t){if(_t!==null&&Et.has(_t)&&(_.width!==_t.image.width||_.height!==_t.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(_)}}let Tt=_.texture;(Tt.isData3DTexture||Tt.isDataArrayTexture||Tt.isCompressedArrayTexture)&&(At=!0);let Rt=Et.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(Rt[U])?k=Rt[U][z]:k=Rt[U],et=!0):_.samples>0&&E.useMultisampledRTT(_)===!1?k=Et.get(_).__webglMultisampledFramebuffer:Array.isArray(Rt)?k=Rt[z]:k=Rt,b.copy(_.viewport),V.copy(_.scissor),L=_.scissorTest}else b.copy(vt).multiplyScalar(K).floor(),V.copy(wt).multiplyScalar(K).floor(),L=Jt;if(yt.bindFramebuffer(F.FRAMEBUFFER,k)&&J&&yt.drawBuffers(_,k),yt.viewport(b),yt.scissor(V),yt.setScissorTest(L),et){let St=Et.get(_.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+U,St.__webglTexture,z)}else if(At){let St=Et.get(_.texture),Tt=U||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,St.__webglTexture,z||0,Tt)}y=-1},this.readRenderTargetPixels=function(_,U,z,J,k,et,At){if(!(_&&_.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let gt=Et.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&At!==void 0&&(gt=gt[At]),gt){yt.bindFramebuffer(F.FRAMEBUFFER,gt);try{let St=_.texture,Tt=St.format,Rt=St.type;if(!Dt.textureFormatReadable(Tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Dt.textureTypeReadable(Rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=_.width-J&&z>=0&&z<=_.height-k&&F.readPixels(U,z,J,k,Mt.convert(Tt),Mt.convert(Rt),et)}finally{let St=N!==null?Et.get(N).__webglFramebuffer:null;yt.bindFramebuffer(F.FRAMEBUFFER,St)}}},this.readRenderTargetPixelsAsync=async function(_,U,z,J,k,et,At){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let gt=Et.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&At!==void 0&&(gt=gt[At]),gt){let St=_.texture,Tt=St.format,Rt=St.type;if(!Dt.textureFormatReadable(Tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Dt.textureTypeReadable(Rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=_.width-J&&z>=0&&z<=_.height-k){yt.bindFramebuffer(F.FRAMEBUFFER,gt);let _t=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,_t),F.bufferData(F.PIXEL_PACK_BUFFER,et.byteLength,F.STREAM_READ),F.readPixels(U,z,J,k,Mt.convert(Tt),Mt.convert(Rt),0);let Kt=N!==null?Et.get(N).__webglFramebuffer:null;yt.bindFramebuffer(F.FRAMEBUFFER,Kt);let jt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await tu(F,jt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,_t),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,et),F.deleteBuffer(_t),F.deleteSync(jt),et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(_,U=null,z=0){_.isTexture!==!0&&(Xi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,_=arguments[1]);let J=Math.pow(2,-z),k=Math.floor(_.image.width*J),et=Math.floor(_.image.height*J),At=U!==null?U.x:0,gt=U!==null?U.y:0;E.setTexture2D(_,0),F.copyTexSubImage2D(F.TEXTURE_2D,z,0,0,At,gt,k,et),yt.unbindTexture()},this.copyTextureToTexture=function(_,U,z=null,J=null,k=0){_.isTexture!==!0&&(Xi("WebGLRenderer: copyTextureToTexture function signature has changed."),J=arguments[0]||null,_=arguments[1],U=arguments[2],k=arguments[3]||0,z=null);let et,At,gt,St,Tt,Rt,_t,Kt,jt,te=_.isCompressedTexture?_.mipmaps[k]:_.image;z!==null?(et=z.max.x-z.min.x,At=z.max.y-z.min.y,gt=z.isBox3?z.max.z-z.min.z:1,St=z.min.x,Tt=z.min.y,Rt=z.isBox3?z.min.z:0):(et=te.width,At=te.height,gt=te.depth||1,St=0,Tt=0,Rt=0),J!==null?(_t=J.x,Kt=J.y,jt=J.z):(_t=0,Kt=0,jt=0);let we=Mt.convert(U.format),Gt=Mt.convert(U.type),xt;U.isData3DTexture?(E.setTexture3D(U,0),xt=F.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(E.setTexture2DArray(U,0),xt=F.TEXTURE_2D_ARRAY):(E.setTexture2D(U,0),xt=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,U.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,U.unpackAlignment);let en=F.getParameter(F.UNPACK_ROW_LENGTH),Wt=F.getParameter(F.UNPACK_IMAGE_HEIGHT),ze=F.getParameter(F.UNPACK_SKIP_PIXELS),ii=F.getParameter(F.UNPACK_SKIP_ROWS),Ue=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,te.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,te.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,St),F.pixelStorei(F.UNPACK_SKIP_ROWS,Tt),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Rt);let Qi=_.isDataArrayTexture||_.isData3DTexture,ee=U.isDataArrayTexture||U.isData3DTexture;if(_.isRenderTargetTexture||_.isDepthTexture){let Xe=Et.get(_),zi=Et.get(U),Pe=Et.get(Xe.__renderTarget),_n=Et.get(zi.__renderTarget);yt.bindFramebuffer(F.READ_FRAMEBUFFER,Pe.__webglFramebuffer),yt.bindFramebuffer(F.DRAW_FRAMEBUFFER,_n.__webglFramebuffer);for(let xn=0;xn<gt;xn++)Qi&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Et.get(_).__webglTexture,k,Rt+xn),_.isDepthTexture?(ee&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Et.get(U).__webglTexture,k,jt+xn),F.blitFramebuffer(St,Tt,et,At,_t,Kt,et,At,F.DEPTH_BUFFER_BIT,F.NEAREST)):ee?F.copyTexSubImage3D(xt,k,_t,Kt,jt+xn,St,Tt,et,At):F.copyTexSubImage2D(xt,k,_t,Kt,jt+xn,St,Tt,et,At);yt.bindFramebuffer(F.READ_FRAMEBUFFER,null),yt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else ee?_.isDataTexture||_.isData3DTexture?F.texSubImage3D(xt,k,_t,Kt,jt,et,At,gt,we,Gt,te.data):U.isCompressedArrayTexture?F.compressedTexSubImage3D(xt,k,_t,Kt,jt,et,At,gt,we,te.data):F.texSubImage3D(xt,k,_t,Kt,jt,et,At,gt,we,Gt,te):_.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,k,_t,Kt,et,At,we,Gt,te.data):_.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,k,_t,Kt,te.width,te.height,we,te.data):F.texSubImage2D(F.TEXTURE_2D,k,_t,Kt,et,At,we,Gt,te);F.pixelStorei(F.UNPACK_ROW_LENGTH,en),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Wt),F.pixelStorei(F.UNPACK_SKIP_PIXELS,ze),F.pixelStorei(F.UNPACK_SKIP_ROWS,ii),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Ue),k===0&&U.generateMipmaps&&F.generateMipmap(xt),yt.unbindTexture()},this.copyTextureToTexture3D=function(_,U,z=null,J=null,k=0){return _.isTexture!==!0&&(Xi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),z=arguments[0]||null,J=arguments[1]||null,_=arguments[2],U=arguments[3],k=arguments[4]||0),Xi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(_,U,z,J,k)},this.initRenderTarget=function(_){Et.get(_).__webglFramebuffer===void 0&&E.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?E.setTextureCube(_,0):_.isData3DTexture?E.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?E.setTexture2DArray(_,0):E.setTexture2D(_,0),yt.unbindTexture()},this.resetState=function(){I=0,B=0,N=null,yt.reset(),Qt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Vt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Vt._getUnpackColorSpace()}};var lr=class extends Re{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gn,this.environmentIntensity=1,this.environmentRotation=new gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},cr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Zo,this.updateRanges=[],this.version=0,this.uuid=An()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=An()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=An()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ce=new w,Oe=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix4(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyNormalMatrix(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.transformDirection(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Ge(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=qt(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=qt(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=qt(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=qt(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=qt(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ge(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ge(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ge(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ge(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=qt(e,this.array),n=qt(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=qt(e,this.array),n=qt(n,this.array),s=qt(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=qt(e,this.array),n=qt(n,this.array),s=qt(s,this.array),r=qt(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ee(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Xn=class extends Sn{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Si,Wi=new w,_i=new w,xi=new w,vi=new Ot,Hi=new Ot,Pc=new ne,Us=new w,qi=new w,ks=new w,ec=new Ot,ro=new Ot,nc=new Ot,ki=class extends Re{constructor(t=new Xn){if(super(),this.isSprite=!0,this.type="Sprite",Si===void 0){Si=new Me;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new cr(e,5);Si.setIndex([0,1,2,0,2,3]),Si.setAttribute("position",new Oe(n,3,0,!1)),Si.setAttribute("uv",new Oe(n,2,3,!1))}this.geometry=Si,this.material=t,this.center=new Ot(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),_i.setFromMatrixScale(this.matrixWorld),Pc.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),xi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&_i.multiplyScalar(-xi.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Fs(Us.set(-.5,-.5,0),xi,a,_i,s,r),Fs(qi.set(.5,-.5,0),xi,a,_i,s,r),Fs(ks.set(.5,.5,0),xi,a,_i,s,r),ec.set(0,0),ro.set(1,0),nc.set(1,1);let o=t.ray.intersectTriangle(Us,qi,ks,!1,Wi);if(o===null&&(Fs(qi.set(-.5,.5,0),xi,a,_i,s,r),ro.set(0,1),o=t.ray.intersectTriangle(Us,ks,qi,!1,Wi),o===null))return;let l=t.ray.origin.distanceTo(Wi);l<t.near||l>t.far||e.push({distance:l,point:Wi.clone(),uv:Tn.getInterpolation(Wi,Us,qi,ks,ec,ro,nc,new Ot),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Fs(i,t,e,n,s,r){vi.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Hi.x=r*vi.x-s*vi.y,Hi.y=s*vi.x+r*vi.y):Hi.copy(vi),i.copy(t),i.x+=Hi.x,i.y+=Hi.y,i.applyMatrix4(Pc)}var pa=class extends Sn{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new zt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},hr=new w,ur=new w,ic=new ne,Yi=new ss,Ps=new qe,oo=new w,sc=new w,ma=class extends Re{constructor(t=new Me,e=new pa){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)hr.fromBufferAttribute(e,s-1),ur.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=hr.distanceTo(ur);t.setAttribute("lineDistance",new de(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ps.copy(n.boundingSphere),Ps.applyMatrix4(s),Ps.radius+=r,t.ray.intersectsSphere(Ps)===!1)return;ic.copy(s).invert(),Yi.copy(t.ray).applyMatrix4(ic);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,A=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let S=f,p=m-1;S<p;S+=c){let u=h.getX(S),C=h.getX(S+1),M=Ns(this,t,Yi,l,u,C);M&&e.push(M)}if(this.isLineLoop){let S=h.getX(m-1),p=h.getX(f),u=Ns(this,t,Yi,l,S,p);u&&e.push(u)}}else{let f=Math.max(0,a.start),m=Math.min(A.count,a.start+a.count);for(let S=f,p=m-1;S<p;S+=c){let u=Ns(this,t,Yi,l,S,S+1);u&&e.push(u)}if(this.isLineLoop){let S=Ns(this,t,Yi,l,m-1,f);S&&e.push(S)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ns(i,t,e,n,s,r){let a=i.geometry.attributes.position;if(hr.fromBufferAttribute(a,s),ur.fromBufferAttribute(a,r),e.distanceSqToSegment(hr,ur,oo,sc)>n)return;oo.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(oo);if(!(l<t.near||l>t.far))return{distance:l,point:sc.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var rc=new w,oc=new w,dr=class extends ma{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)rc.fromBufferAttribute(e,s),oc.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+rc.distanceTo(oc);t.setAttribute("lineDistance",new de(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ga=class extends Sn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ac=new ne,Sa=new ss,Ls=new qe,Ds=new w,Ar=class extends Re{constructor(t=new Me,e=new ga){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ls.copy(n.boundingSphere),Ls.applyMatrix4(s),Ls.radius+=r,t.ray.intersectsSphere(Ls)===!1)return;ac.copy(s).invert(),Sa.copy(t.ray).applyMatrix4(ac);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let A=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=A,S=f;m<S;m++){let p=c.getX(m);Ds.fromBufferAttribute(d,p),lc(Ds,p,l,s,t,e,this)}}else{let A=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let m=A,S=f;m<S;m++)Ds.fromBufferAttribute(d,m),lc(Ds,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function lc(i,t,e,n,s,r,a){let o=Sa.distanceSqToPoint(i);if(o<e){let l=new w;Sa.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Fi=class extends Be{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},_a=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],A=n[s+1]-h,f=(a-h)/A;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Ot:new w);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new w,s=[],r=[],a=[],o=new w,l=new ne;for(let f=0;f<=t;f++){let m=f/t;s[f]=this.getTangentAt(m,new w)}r[0]=new w,a[0]=new w;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),A=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),A<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(ue(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,m))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ue(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}};function Oa(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let A=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;A*=h,f*=h,s(a,o,A,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Os=new w,ao=new Oa,lo=new Oa,co=new Oa,fr=class extends _a{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new w){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Os.subVectors(s[0],s[1]).add(s[0]),c=Os);let d=s[o%r],A=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Os.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Os),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(d),f),S=Math.pow(d.distanceToSquared(A),f),p=Math.pow(A.distanceToSquared(h),f);S<1e-4&&(S=1),m<1e-4&&(m=S),p<1e-4&&(p=S),ao.initNonuniformCatmullRom(c.x,d.x,A.x,h.x,m,S,p),lo.initNonuniformCatmullRom(c.y,d.y,A.y,h.y,m,S,p),co.initNonuniformCatmullRom(c.z,d.z,A.z,h.z,m,S,p)}else this.curveType==="catmullrom"&&(ao.initCatmullRom(c.x,d.x,A.x,h.x,this.tension),lo.initCatmullRom(c.y,d.y,A.y,h.y,this.tension),co.initCatmullRom(c.z,d.z,A.z,h.z,this.tension));return n.set(ao.calc(l),lo.calc(l),co.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new w().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var os=class i extends Me{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new w,A=new w,f=[],m=[],S=[],p=[];for(let u=0;u<=n;u++){let C=[],M=u/n,v=0;u===0&&a===0?v=.5/e:u===n&&l===Math.PI&&(v=-.5/e);for(let D=0;D<=e;D++){let I=D/e;d.x=-t*Math.cos(s+I*r)*Math.sin(a+M*o),d.y=t*Math.cos(a+M*o),d.z=t*Math.sin(s+I*r)*Math.sin(a+M*o),m.push(d.x,d.y,d.z),A.copy(d).normalize(),S.push(A.x,A.y,A.z),p.push(I+v,1-M),C.push(c++)}h.push(C)}for(let u=0;u<n;u++)for(let C=0;C<e;C++){let M=h[u][C+1],v=h[u][C],D=h[u+1][C],I=h[u+1][C+1];(u!==0||a>0)&&f.push(M,v,I),(u!==n-1||l<Math.PI)&&f.push(v,D,I)}this.setIndex(f),this.setAttribute("position",new de(m,3)),this.setAttribute("normal",new de(S,3)),this.setAttribute("uv",new de(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var pr=class extends Me{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,s=new w,r=new w;if(t.index!==null){let a=t.attributes.position,o=t.index,l=t.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let d=l[c],A=d.start,f=d.count;for(let m=A,S=A+f;m<S;m+=3)for(let p=0;p<3;p++){let u=o.getX(m+p),C=o.getX(m+(p+1)%3);s.fromBufferAttribute(a,u),r.fromBufferAttribute(a,C),cc(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}}else{let a=t.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,d=3*o+(c+1)%3;s.fromBufferAttribute(a,h),r.fromBufferAttribute(a,d),cc(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new de(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function cc(i,t,e){let n=`${i.x},${i.y},${i.z}-${t.x},${t.y},${t.z}`,s=`${t.x},${t.y},${t.z}-${i.x},${i.y},${i.z}`;return e.has(n)===!0||e.has(s)===!0?!1:(e.add(n),e.add(s),!0)}function Qs(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Xp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Pi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},xa=class extends Pi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rl,endingEnd:rl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ol:r=t,o=2*e-n;break;case al:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ol:a=t,l=2*n-e;break;case al:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,A=this._weightPrev,f=this._weightNext,m=(n-e)/(s-e),S=m*m,p=S*m,u=-A*p+2*A*S-A*m,C=(1+A)*p+(-1.5-2*A)*S+(-.5+A)*m+1,M=(-1-f)*p+(1.5+f)*S+.5*m,v=f*p-f*S;for(let D=0;D!==o;++D)r[D]=u*a[h+D]+C*a[c+D]+M*a[l+D]+v*a[d+D];return r}},va=class extends Pi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),d=1-h;for(let A=0;A!==o;++A)r[A]=a[c+A]*d+a[l+A]*h;return r}},ya=class extends Pi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ye=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Qs(e,this.TimeBufferType),this.values=Qs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Qs(t.times,Array),values:Qs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ya(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new va(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new xa(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Hs:e=this.InterpolantFactoryMethodDiscrete;break;case Xo:e=this.InterpolantFactoryMethodLinear;break;case Ur:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Hs;case this.InterpolantFactoryMethodLinear:return Xo;case this.InterpolantFactoryMethodSmooth:return Ur}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Xp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ur,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*n,A=d-n,f=d+n;for(let m=0;m!==n;++m){let S=e[d+m];if(S!==e[A+m]||S!==e[f+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,A=a*n;for(let f=0;f!==n;++f)e[A+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Ye.prototype.TimeBufferType=Float32Array;Ye.prototype.ValueBufferType=Float32Array;Ye.prototype.DefaultInterpolation=Xo;var Zn=class extends Ye{constructor(t,e,n){super(t,e,n)}};Zn.prototype.ValueTypeName="bool";Zn.prototype.ValueBufferType=Array;Zn.prototype.DefaultInterpolation=Hs;Zn.prototype.InterpolantFactoryMethodLinear=void 0;Zn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ea=class extends Ye{};Ea.prototype.ValueTypeName="color";var Ma=class extends Ye{};Ma.prototype.ValueTypeName="number";var Ca=class extends Pi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Pn.slerpFlat(r,0,a,c-o,a,c,l);return r}},mr=class extends Ye{InterpolantFactoryMethodLinear(t){return new Ca(this.times,this.values,this.getValueSize(),t)}};mr.prototype.ValueTypeName="quaternion";mr.prototype.InterpolantFactoryMethodSmooth=void 0;var $n=class extends Ye{constructor(t,e,n){super(t,e,n)}};$n.prototype.ValueTypeName="string";$n.prototype.ValueBufferType=Array;$n.prototype.DefaultInterpolation=Hs;$n.prototype.InterpolantFactoryMethodLinear=void 0;$n.prototype.InterpolantFactoryMethodSmooth=void 0;var Ia=class extends Ye{};Ia.prototype.ValueTypeName="vector";var hc={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},ba=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,A=c.length;d<A;d+=2){let f=c[d],m=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null}}},Zp=new ba,as=class{constructor(t){this.manager=t!==void 0?t:Zp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};as.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ta=class extends as{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=hc.get(t);if(a!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a;let o=is("img");function l(){h(),hc.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(d){h(),s&&s(d),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(t),o.src=t,o}};var gr=class extends as{constructor(t){super(t)}load(t,e,n,s){let r=new Be,a=new Ta(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}};var Sr=class extends Me{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Qa="\\[\\]\\.:\\/",$p=new RegExp("["+Qa+"]","g"),za="[^"+Qa+"]",jp="[^"+Qa.replace("\\.","")+"]",t1=/((?:WC+[\/:])*)/.source.replace("WC",za),e1=/(WCOD+)?/.source.replace("WCOD",jp),n1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",za),i1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",za),s1=new RegExp("^"+t1+e1+n1+i1+"$"),r1=["material","materials","bones","map"],wa=class{constructor(t,e,n){let s=n||se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},se=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace($p,"")}static parseTrackName(t){let e=s1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);r1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};se.Composite=wa;se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};se.prototype.GetterByBindingType=[se.prototype._getValue_direct,se.prototype._getValue_array,se.prototype._getValue_arrayElement,se.prototype._getValue_toArray];se.prototype.SetterByBindingTypeAndVersioning=[[se.prototype._setValue_direct,se.prototype._setValue_direct_setNeedsUpdate,se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[se.prototype._setValue_array,se.prototype._setValue_array_setNeedsUpdate,se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[se.prototype._setValue_arrayElement,se.prototype._setValue_arrayElement_setNeedsUpdate,se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[se.prototype._setValue_fromArray,se.prototype._setValue_fromArray_setNeedsUpdate,se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _1=new Float32Array(1);var jn=class extends cr{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var uc=new w,zs=new w,_r=class{constructor(t=new w,e=new w){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){uc.subVectors(t,this.start),zs.subVectors(this.end,this.start);let n=zs.dot(zs),r=zs.dot(uc)/n;return e&&(r=ue(r,0,1)),r}closestPointToPoint(t,e,n){let s=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(s).add(this.start)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ba}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ba);var Nc=new De,Mr=new w,Di=class extends Sr{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],e=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new de(t,3)),this.setAttribute("uv",new de(e,2))}applyMatrix4(t){let e=this.attributes.instanceStart,n=this.attributes.instanceEnd;return e!==void 0&&(e.applyMatrix4(t),n.applyMatrix4(t),e.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=new jn(e,6,1);return this.setAttribute("instanceStart",new Oe(n,3,0)),this.setAttribute("instanceEnd",new Oe(n,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=new jn(e,6,1);return this.setAttribute("instanceColorStart",new Oe(n,3,0)),this.setAttribute("instanceColorEnd",new Oe(n,3,3)),this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new pr(t.geometry)),this}fromLineSegments(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new De);let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;t!==void 0&&e!==void 0&&(this.boundingBox.setFromBufferAttribute(t),Nc.setFromBufferAttribute(e),this.boundingBox.union(Nc))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qe),this.boundingBox===null&&this.computeBoundingBox();let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;if(t!==void 0&&e!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Mr.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Mr)),Mr.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Mr));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(t){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(t)}};st.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new Ot(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};Te.line={uniforms:yr.merge([st.common,st.fog,st.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		void trimSegment( const in vec4 start, inout vec4 end ) {

			// trim end segment so it terminates between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
			float nearEstimate = - 0.5 * b / a;

			float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

			end.xyz = mix( start.xyz, end.xyz, alpha );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
				vUv = uv;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					trimSegment( start, end );

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					trimSegment( end, start );

				}

			}

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = normalize( mix( start.xyz, end.xyz, 0.5 ) );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
				clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			float alpha = opacity;

			#ifdef WORLD_UNITS

				// Find the closest points on the view ray and the line segment
				vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
				vec3 lineDir = worldEnd - worldStart;
				vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

				vec3 p1 = worldStart + lineDir * params.x;
				vec3 p2 = rayEnd * params.y;
				vec3 delta = p1 - p2;
				float len = length( delta );
				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};var Nn=class extends Ae{static get type(){return"LineMaterial"}constructor(t){super({uniforms:yr.clone(Te.line.uniforms),vertexShader:Te.line.vertexShader,fragmentShader:Te.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}};var Ja=new $t,Lc=new w,Dc=new w,fe=new $t,pe=new $t,Ze=new $t,Va=new w,Ka=new ne,me=new _r,Oc=new w,Cr=new De,Ir=new qe,$e=new $t,je,ti;function Qc(i,t,e){return $e.set(0,0,-t,1).applyMatrix4(i.projectionMatrix),$e.multiplyScalar(1/$e.w),$e.x=ti/e.width,$e.y=ti/e.height,$e.applyMatrix4(i.projectionMatrixInverse),$e.multiplyScalar(1/$e.w),Math.abs(Math.max($e.x,$e.y))}function o1(i,t){let e=i.matrixWorld,n=i.geometry,s=n.attributes.instanceStart,r=n.attributes.instanceEnd,a=Math.min(n.instanceCount,s.count);for(let o=0,l=a;o<l;o++){me.start.fromBufferAttribute(s,o),me.end.fromBufferAttribute(r,o),me.applyMatrix4(e);let c=new w,h=new w;je.distanceSqToSegment(me.start,me.end,h,c),h.distanceTo(c)<ti*.5&&t.push({point:h,pointOnLine:c,distance:je.origin.distanceTo(h),object:i,face:null,faceIndex:o,uv:null,uv1:null})}}function a1(i,t,e){let n=t.projectionMatrix,r=i.material.resolution,a=i.matrixWorld,o=i.geometry,l=o.attributes.instanceStart,c=o.attributes.instanceEnd,h=Math.min(o.instanceCount,l.count),d=-t.near;je.at(1,Ze),Ze.w=1,Ze.applyMatrix4(t.matrixWorldInverse),Ze.applyMatrix4(n),Ze.multiplyScalar(1/Ze.w),Ze.x*=r.x/2,Ze.y*=r.y/2,Ze.z=0,Va.copy(Ze),Ka.multiplyMatrices(t.matrixWorldInverse,a);for(let A=0,f=h;A<f;A++){if(fe.fromBufferAttribute(l,A),pe.fromBufferAttribute(c,A),fe.w=1,pe.w=1,fe.applyMatrix4(Ka),pe.applyMatrix4(Ka),fe.z>d&&pe.z>d)continue;if(fe.z>d){let M=fe.z-pe.z,v=(fe.z-d)/M;fe.lerp(pe,v)}else if(pe.z>d){let M=pe.z-fe.z,v=(pe.z-d)/M;pe.lerp(fe,v)}fe.applyMatrix4(n),pe.applyMatrix4(n),fe.multiplyScalar(1/fe.w),pe.multiplyScalar(1/pe.w),fe.x*=r.x/2,fe.y*=r.y/2,pe.x*=r.x/2,pe.y*=r.y/2,me.start.copy(fe),me.start.z=0,me.end.copy(pe),me.end.z=0;let S=me.closestPointToPointParameter(Va,!0);me.at(S,Oc);let p=Ic.lerp(fe.z,pe.z,S),u=p>=-1&&p<=1,C=Va.distanceTo(Oc)<ti*.5;if(u&&C){me.start.fromBufferAttribute(l,A),me.end.fromBufferAttribute(c,A),me.start.applyMatrix4(a),me.end.applyMatrix4(a);let M=new w,v=new w;je.distanceSqToSegment(me.start,me.end,v,M),e.push({point:v,pointOnLine:M,distance:je.origin.distanceTo(v),object:i,face:null,faceIndex:A,uv:null,uv1:null})}}}var br=class extends ve{constructor(t=new Di,e=new Nn({color:Math.random()*16777215})){super(t,e),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let t=this.geometry,e=t.attributes.instanceStart,n=t.attributes.instanceEnd,s=new Float32Array(2*e.count);for(let a=0,o=0,l=e.count;a<l;a++,o+=2)Lc.fromBufferAttribute(e,a),Dc.fromBufferAttribute(n,a),s[o]=o===0?0:s[o-1],s[o+1]=s[o]+Lc.distanceTo(Dc);let r=new jn(s,2,1);return t.setAttribute("instanceDistanceStart",new Oe(r,1,0)),t.setAttribute("instanceDistanceEnd",new Oe(r,1,1)),this}raycast(t,e){let n=this.material.worldUnits,s=t.camera;s===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');let r=t.params.Line2!==void 0&&t.params.Line2.threshold||0;je=t.ray;let a=this.matrixWorld,o=this.geometry,l=this.material;ti=l.linewidth+r,o.boundingSphere===null&&o.computeBoundingSphere(),Ir.copy(o.boundingSphere).applyMatrix4(a);let c;if(n)c=ti*.5;else{let d=Math.max(s.near,Ir.distanceToPoint(je.origin));c=Qc(s,d,l.resolution)}if(Ir.radius+=c,je.intersectsSphere(Ir)===!1)return;o.boundingBox===null&&o.computeBoundingBox(),Cr.copy(o.boundingBox).applyMatrix4(a);let h;if(n)h=ti*.5;else{let d=Math.max(s.near,Cr.distanceToPoint(je.origin));h=Qc(s,d,l.resolution)}Cr.expandByScalar(h),je.intersectsBox(Cr)!==!1&&(n?o1(this,e):a1(this,s,e))}onBeforeRender(t){let e=this.material.uniforms;e&&e.resolution&&(t.getViewport(Ja),this.material.uniforms.resolution.value.set(Ja.z,Ja.w))}};var Oi=class extends Di{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(t){let e=t.length-3,n=new Float32Array(2*e);for(let s=0;s<e;s+=3)n[2*s]=t[s],n[2*s+1]=t[s+1],n[2*s+2]=t[s+2],n[2*s+3]=t[s+3],n[2*s+4]=t[s+4],n[2*s+5]=t[s+5];return super.setPositions(n),this}setColors(t){let e=t.length-3,n=new Float32Array(2*e);for(let s=0;s<e;s+=3)n[2*s]=t[s],n[2*s+1]=t[s+1],n[2*s+2]=t[s+2],n[2*s+3]=t[s+3],n[2*s+4]=t[s+4],n[2*s+5]=t[s+5];return super.setColors(n),this}fromLine(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}};var Tr=class extends br{constructor(t=new Oi,e=new Nn({color:Math.random()*16777215})){super(t,e),this.isLine2=!0,this.type="Line2"}};var zc="AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAIAAAAAAAgBAAAgAAAEAJACEAIAAEBIAQgBIAAgBICEABASEgBAAEBJCQkBIAAgJIQEgJISEhJAQEAJCQkJICAgJIQEgJISEhLEQEhJCQsBICAsJYSFkJIQFgJAQFhKCQshICAsAISlkJISlgJEQFgBCUshICAogISlkJYSkgJAQkgBC0shKCAkAISFkAYSEkIEQsgBCQshCCUgBISEkgYSEkIAQsAJCQkgCCQkBISFkhYSEgAAQMkJCSkgICQkBASFkhYSEgBAQEkJCQkAKCAkBASAgBISUgBQQkkICQkgKCCkBASBkBASEgAQQkgICQsgICAgBASGkBASEgBUQEgICQsgJCAgBYSAkhASEkBMQEgICQMgJCCghQSRkhASAkBESMEKCSMAACAgBJyDkBASFgBESMAIOSMABGAoBAyRkhAyAiAEwdAIGSMwBGCgBB2RqhAyAmAMyVEIGyMgBGQgxB2DohAyAmAEyUUIGyNQAGQgxB2SghAyAsQEwAUIGwFAAGQAjA2QghAyAoQMwAEIGwEAAOAADA2AgBCyAgQFwAAYGwEAIOABDA2AABByAgQBwAKYGyEAIOCADA+QABByAgQBwAKYCyEAJOTADA+AAjAWQgTFyQGYGyIAZOBADQ+AAjAyQATFyZEYEwAEICxADQ+QADAyQATNwYEYMwIEZOzADZ+TIjByAAzF2IAaGyIGZORADZmDIzAyAAzF2IEbOyJGZOAIHYujIjByQAzFzRCbMyJCZOAIHYuxAzByQIzFxBC7M2JGZOQIHYu7IzIyQITNzBAbE2IGYOSJHYubAzBiZITNjBA7E2JGYOSJDYuYIzJixATFjJI7E3JGdOTBDYuYIzIqZAzNzZIbE3NGZMTJXYuZITIu5IzNzZKbF3JOYNTIXYsZJzIu5ITN7YqbEzJOYNDMTZsbJTIuZJTNrZqbFjJOYNzNL5tZBTIuZJzNrZjbF7JOYNxPPZtZMbIurZzFrJa7NrZOYlxPP5tbNbIvrZ3EvJ57NvZvYlhffZtbKfIt7Z3EvJ57NvJvYtpff5tbefIt7b/EvJ77NrZPZtNfe5l/fbJp7bfFtb7/NrZ/blPfe6t5OfJp7ZfFtL73Fr77Zlvfa4ltef5t7bfdpr7XNr77eNvfa4lteapt7ffMtr73Fvb7WdPf67ttea5t7feVtr73dv77Wdv/67tPea5t/faXtr/3dt7/WNvf6Tttee6t/fa3t7/2dp73XNv/6Sttee7t/f+1t7/2dp7z3dv/+yttf+ztff+1t/v2dt732Vv/+ytve+ztPe+/t/v2Vt7/2d/7+2tv++zt/e63t/v2Vt7+3d77+ytv9+ytve+3t/P2Vt7/3d/7y2tv/+itvf+/vfP2Vt//3V/722tv/+mtv/2/v/O21t/v/V9723l/7+itv/2+v/P21t///197+31/52ytv/3+vvN39t/f2197+/1/5++tv73+vvf29v/e21976/1/Z++tv732vvf3/v/L3197a/15bu2tv7W2vvb3/v/L2197e/15bu/9v5+2vvb3/vbL299/K+157O/9/5e/vvb3/vbZ299/O2157e/9/Ze3vvb3/v7Z2/t/O2997e/97Ze3+v5X/vfZ2/v/O2t95e/9/be3+v52/vfd2/vfO2t1/K/9/7e38/523u/N2/vfK2n1/O39/5e38/521u/ZW/vbK2/l/O29/5e38/521+/5W/v7K2/l/O2t35a387Z23+/52/v7K2/n/K2v3/a38/ZW38/92/v7KW/n7O2/37e38/ZW38/9X1u7aW3n7K2/n7e3t/ZW38vdX3u7bW/n7K2/n762t/be38vdX3u7bW9n7K2/n76+83be38vZX3s7bW1n7b2/l76+8nbe38vbX3s7bW1n7b2/l76+8nbe3svbf3srb33m7b2/l76+9nbe3svbf3srfX3k7b29l7b+dlbe383bf3srfX3k7b29l7f69lbe/8nbe3srefzsvb29l7f69lbe/8nb+3sra/Xsrb2/l7f69lbW791be3sra/Xsrb3/l7fy9lbW7dlbe3srZ/Xsrb3ftrfy9lbn791be3srZ+Xsra/ftrfy9lbH791be7spb+Xsra/ftrby9lbP791be7tpZ+XsrY/fvrbydlbfz91bW7ttZ+XsrY/fvrbydlbPy91ZG7tpb+Tsrb+fvrazdt7Py91bG7t9beTsrJ+XvrYydl7fyd1bO7t9beTsrZ+XvrYzdv7fyd1ZOzt9bGTlvb+XvrIzdv7PydtbOyt9ZGTtva+XvrIydv7Pydl5eyt9bmbt/Y+XtrJ2Uv7Nydt7Wyt9ZGbt/a+XtrK2Uv7Mydl5Wyt9ZGTl/Z+XkvKyVv7Myc/5GyttZWSl/Z+XsvIyUv7Mycv5OysnZWSl3Z2Xm/IyUv7MyUvbOysl5OSl3Z2Xm/J2Ul7PyUu7Oysg5OSl/Z2Xk3J2Wl3PyUu7Oysy5OylvZ2WlzJ2UkXNyUv7Oysy5Oy0nZ+Wl3J2VmXNzUu7OysuZOykj5+Sk3J2VmXN3Uu7Oyku5OSkz5+ak3J2VnTNzUkbOyEm5OSsz5+ak3J2VlzNzUmbOyUm5OyszZ+a03JyRl3NzUmbOzUm5OysvZ+akzJ2Rk3J3UmbOzWm5OSMrZ+akzJyRk3J3VnbOzEmZOyMn5eakzJyR03JzVnbOzEmZOSMn5e6k7JyZk3J3QlbOzEmZOSOn5eas7JyZ0zJ3Rl7L3UnZOSOn5e6M7JyZk3JzRk7L3UnZOTOnZe6MrJy7k7JzRk7LzRn5OTenZeaMnJS7k7JzRk7L3QlZOTMnZeaMnJ6bM/Jzbk7LzBl5OXcnZeeMnJabE/JzZk7KzRk5OTcn5OfcnJaZM/Jy5k7Kzhk5PTcn5OfcnJaZM/Jybk7Kzhk5PXdn5OXMnZSdM3J6bk7Iz7k5PTMn5OXMnJSdM3J6bs7Iz7k7KTNn5OXcnJCdc3N6Zk7Iy5k7KTtn5OTcnJCfc3dyZs7IyZk5ITtn5PTMnJCfM3dSds7Iybk5IT/n7vTMnJCXM3NSds7IyZk5IT9n7vTMnJGTc3NCds7d6Zk5IT/n5uTsnJGTc3NCfs7d6Zk5Iydn5oTsnLmTM3NCfs7N6dk5Iyfn5oT8nLvTM3NGfs7Nidk5Iydn5oT8nJnTM3NGbs/Midk5M6dn5oT8nJtTs3NGTs/Mifk5N6dn5oz8npsTs3NmTs/Mifk5M6dm5ozdnpkT83NmTs/MCfk5Nydm58TdnpkT83NuTs/NCbk9Myfm58ycnJkT8nNmTs/Pibk9Nyfm58ycnpsTcntmTs3Ombk5Myfm59ycnpuTcntuTszPmTk5Myfk9sycnp8Tc3tmTs7PuTk9N2fk9tycnp8zc3NuTsztuTk9N2fk9tycmJ8zc3JuTsjtuTk9Pyfm5tycnJ9zc3puzsjpuTkxP2fm5NycsNtzc3p+TsztuTk5P+fm5NyckNtzc3p+zs3NuTk5t+fm9Nycldtzc3J+Ts3NuTkpt+fm9Pycmptzc/J+zs3puTkpt+fm9Pycm5tzc1Juzs3puTknt+fm5Pycm9tzc2Juz83p+Tk1N+fm5Nycm9Nzc1puz83J+Tk1N+fmpdyem9Pzc2puz83puTk3p+fmpNyem9Pzc2puzs3JuT03p+fmtNyem9Pzc25uz81JuT03p+fn1Nycm5Nzc25Oz81puT03p+fn1Nycm5Nze25Oz80puT03p+fm1Nyem5Nye25Oz8+puTk3J+fm3Jyem9Nyc25Oz8+puT03J+f23Jyem1Nzc25Ozs25OT03p+Xm3Jyen1Nze25Ozu25OT03p+Xm3Zycm1Nzem5Ozc25OT0/p+bm3Jycm3Nzem5Oy825OT03p+bm3Jycm3Nzem5Ozc25OTk3p+b23Jyam3Nzen5Ozcm5OTk35+b03Jyem3Nzem5Oze25OTU35+b03Jyak3Nzcm5Ozem5OT035+b03Jyak3Nzem7Ozem5OT035+bk3Jya23Nzam7Ozem5OTUn5+b03Jyb03Nzem7Ozcm5OTW35+bU3Jya03Nzak7Ozem5OTcn5+bU3Jybk3Nzak7Pzem5OTcn5+b0nJybk3Nzak7Pzam5OTcn5+bUnJyb03Nzbk7Ozek5OTcn5+TU3JybU3Nybk7Oyek5OTUn5+TUnJybU3Nybk7Oyam5OTen5+TUnJyb03Nybk7Ozak5OTen5uTcnJyT03Nybk7Pyak5OTen5+TcnJyTU3Nzbk7Pyak5PSen5+TUnJ6TU3Nzbk7Nybk5OSen5ubcnJ6bU3N6bk7Pybk5PSen5ubcnJqTU3N7Tk7Pyak5PSen5ubcnJqTc3N6Tk7Nzbk5PTen5uacnJ6Tc3N6Tk7Nzbk5NSen5vTcnJqbU3N6Tk7NzTk5PSen5vTcnJqbc3NqTk7Nzbk5NSfn5vScnJqb83JqTk7N6bk5NTen5vScnJqbc3N6Ts7N6bk5Nbfn5NScnJrbc3Nqbs7N6Tk5Nbfn5vScnJrTc3Nqbs7NqTk5Nbfn5tScnJrTc3Jqbs/NqTk5Nafn5tTcnJrTc3Jqbs/N6Tk5Nafn5NTcnJNTc3Jqbs/Nqbk5N6fn5NTcnptTc3Jqbs/Jqbk5Nafm5NTcnptTc3JuTs/Jqbk9N6fm5NScnptTc3NuTs3Jqbk9N6fn5NScnptTc3NuTs3JqTk9N6fm5tycnpNTc3JuTs3Jqbk9N6fm5NycmpNTc3NuTs/JqTk9J6fm5NycmpNTc3tuTs3JuTk1J6fm5NycmpNTc3puTs3JuTk1J6fm9NycmpNTc3pOTs3NuTk1J6fmdtycmpNzc2pOTs3NuTk9J6fmdJycmpNzc2pOTs3tuBk1J+fm1JycmpNzc2puTs3suDk1J+fm1JycmpNxM3pOTs3puDk1J+dm1JycmtFxc2pOzs2pOTk1J+Nm9JycmtNxc2pOzs2puTk1J+Pm1JycmlNzcmpOzs2ouTk1o+Pm1Jycm1Nzc2pOxs2oOTk1p+Pm1Jycm1FzcmpGxs2pOTk3p+bk1JyMm1Fzc2pGx82pOTk3o+bk1JyMm1NzcmpGzc2pORk3o+bm1IyOm1Nzcm5Ozc2pORk3o+bk1IyOm1NzMm5Gzc2pGRk3p+bkzJyam1NzMm5GzcmpGR03p+bk3Jyam1MzMm5OzcmJOTU3p+Zk3Iyam9MyMm5Ozcm5OTU3p+Zk3Jyek1Mzak5Ozcm4OTU3p2dk3JyakxMzam5Ozcm4OTUnp2b0nJyak3Nzam5Ozci4OT0nJ2bU3Jyak3Ezak5Ozcg4OTUnZ+bU3Jyak3Ezek5Ozai5OTUn42bUnJyakXFzak5OzKi5OTUn42bUnJyaUXNyak7OzKk5OTUj42b0nJyYUXNzak7Gzag5OTUj5+TUnJyZUXNyekbGzag5OTWj5ubUnIyZUXNyakbGyeg5OTGj5ubUnIybUXNyakbMyag5OTOj5uTEjIyT0XNyakbNzak5GTej5uTUjIyT0XNyYkbNyYk5GSej5uTUjJqb0XNyZkbNyYkZGSej5+TUjJqTE3MyRkbNyakZESej5+TMjJqTEzMyTkbPyakZNTej5+TMjJqTEzMyTkbP6akZNScn5mSMjJqTUzMqTkbP6ZkZNScnZmScjJzTUzNqTkbO6RgZNSenZlScjJ7TczNqTk7M6BgZOaenZtScjJzTMzJqTk7MqDgZOaenZtScjJjRMTJyTk/NqDgZOafnZtScnJhRMTJyTk/NqDkZMadnZNScnJhRcTJyTs/NqDkZMaNjZOScnppRcTJiTs3MqDk5NaNiZOScnppRcTJiRsXI6Dk5MaPiZOScmptRczJqRsXIyDk9NaPiZMScmpFRc3JiRsXIyDk9NaPmZMSMipERc3JiRsXJiDk1N6Pm5NSMipERc3pqRsXJiDk1I6Pn5MSMipGRc2puRs3JiBkVIyPm9MSMipMRc2pORs3JiRkVIyPm9NSMmpMRc2pGRs/JiRkVIyPm1NycipNRMypGRszpiRkVJyPm1JycmpMTMypGRsypqTkVJyNm1JycmJMTMypGRsypuTk1JydmVIyMmFMTcypORsypOTk5JydmVIyMmFNzcypORsyoGRkxpyfmVIyMmFNzcmpOTsyoGBkxpybmVJyMmFNzcmJOTsyoGBkxp+bkVJycmFNxcmJOT8ipOBkxp+bkxJycmFMxMmJOTcipODkxo+bk5JyckFMxcmJOzcmJODk1p+LkxIyamFNxcmJGzcnJOTkxp2LkxJyakRNxcmpGzYmJGT0xp+LkxJyakxNzcmJOxcmJGTUhp+bkxIyaE5NzcmJOxciJGTUjJ+bk1JyaExMzakJOxcmJGTUnJ2fkxJyKkxMzakZOzMmpOTUnJmfUhJyKkRNzakZOzMmJORUjJ2bUhJyKkxNzak5MzsiJORUnJ2bUjJyYk1NzakZMzqgJORUjJ+bUjJyckxNzKkZOzKgJOREnJ+bUnJicUxNyKkZOzKkZOTEnp+ZUjJyYURNyIk5OzKkZMT0jJuZUjJiYURNyYk5Ozak5OTmjJuRUjJiYUzNiYk5OzKkYOTGjJuREnJyYUzNickZNyKkYMTGjZuTEnJyaU3NyckZNyIkYMTGnZsTknJiYUzFiYkZNyIk4OTWn5sTkjJqQUzFiYk7NiIk5OSGnYsTEjJqQEzFiYk7NiMk5NSGnYsTEjJoQE3Fyak7FyckZNSGnYsTEnJoRk3NyQk7FiIkZNSEmYuTEnJoRkzNqQk7FiIkZNSMm5uTEnIoREzNqQk7FiIk5NSMm5+SEnIoREzNqQkzEyQk5NScm59SEnIoRE3NqRkzOyYk5FSMmZtSEmIiRE3NqRkzOyQk5FSMmZtSEmJiTE3MqRkzMqAk5ESMm5tSMmJyRE3IqRkzMqAkxESMn5tScmJhTE3IqRkzMqAkxMScn5lSMmJhRE3IiRkzMqTkxOScn5FSMmJhRU3IiTk7IqRkxMaMm5ESMmJhRU2JyTk7IqRgxMaOm5ESMnJhTM3JyRk7IqRgxMaOm5OScnJhTMWJiRk3IiRgxMafmxOScnJBTMWJiRk3JiRgxMadm5MSMnpATMWJiRk2JyTk5Iadi5MSMmpATMWJiTs3IyTk5ISdixMSMmpKTMWJiTs3IiRk9ISdjxMSMmpKTc3JKTs2IiRkxISdjxMScmpETM3pCTsSIiRk1ISfn5JScmpETc2JCTsSIqRk1ISfn5IScmBETM2JCTsaIqTk1I6dm5IScjBFTM2pKTs7IKTkxIyZmxIScjBFTc2pGRs3ICRkxI6Zm1IScnJFTcmJGTM2ICTkZI6Zm1ISMnpFTcmJGTM2ICTk5I6ZmxIyYmpETMnJGTM2oCRk9I6fkxIyYmhETcnJGTM2ICRk9IydkxIyYmhETcnpGTM2IGTE1Iydk5IyYmhETMnpGTsmIGTE1Iybk9IyYmhETYmpGTsjIGTE1IyZk9IycmhEzYmpGTMjIGTE1IyZk9IyckhEzYmpGTMjoGTE1I2bE1IyckJEzYmpGTcjoGTklI2bE1IyYkNEzYmpGTIjoGTklI2bE1IyYkNEzcmpGzIipGTkho2fE1IyYEFEzckpGzoipGTEho2fE1IycEFNzckJGz4ipGTUho2fklIycEVNzYkJGz4ipGTkhomfklIycEVMzYkJOz4gpGT0hpubkhIyeEVMzakJEzcgpGT0jpubEhJyeEVMzekJEzYgJGT0jpmbUhJyekVMyekZMzYgJGT0jpmb0hIiaEVMyekZMzYgJOT0jpmb0hJiaERMyekZMzagJETUjp2TUjJiaERNyekZMzegJETUjJmT0jJiaURMyakZOyegJMTUjJ2TUjJia0RMiakZMyagZMTUjJmTUjJiS0RNiakZMyOgZMTWjJ2TUjJiSURNiakZMyKgZMSWjJ0TUjJiQ0RNiakZNyKgZMSWjJ8TUjJiQUTNiakZPyKgZMSWjJsTUjJiQUTNiSkZNiKkZMSGjJ8TUjJ6QUTNiSkZPiKkZMSGjZsSUjJ6QUTNiQkZPiKkZPSGjZsSUjJ4QUzNiQkZNiCkZNSGjZsSUjJoQUzNiQkbNiCkZPSGnZsSUjJ4QUzN6QkbNiCkZPSGmZsSEjJoQUzJqQkbNiCkZNSGmZvSEjJoRUzJ6QkzNiCkZNSGmZPSEjJqRUzJqQkzN6AkZNSGmZPSEjJoRUzJqRkzN6AkZNSOmZNSEmJpRUzJqQkzJqAkZNSOmZNSEmJrREzJqRkzJ6Ak5NSOmZNSEmJLREzJqRkzJqAkxNaOmZNSEmJJREzJqRkzJqAkxNaOnZNSMmJJRE2JqRk3JqAkxJaMnZNScmJJRE2JqRk3JqAkxJaMm5NSMmJJRE2JKRk/JqDkxJaMmxNSMmpJRE2JKRk3IqDkxJaMmxJSMmpJRM2JKRk3IqRk1JaMmxJSMnpJRc2JKRk2IqRk1JaMmxJSMmpJTc2JKRk2IKRk9JaPmxJSMmpBTM2pKRk2IKRk1JaPmxJSMmhBTMmpKRk2JKRk1Iabm1JSMmhBTMnpKRs2JKRk1Iafk1JSMmhBTMmpKTs2JKRk1IaZk9JSMmhJTMmpCTM2pKRk1IaZk1JSMmhNTMmpCTMmpKRk1IaZk1JScmlNTMmpCTMnoKRk1J6Zk1ISYklNTMmpCTMmoKTk1J6Zk1ISYklNTMmpKTMmoKTk1pabk1ISYktNTMmpOTMmoCTElp6bk1ISYklNTcmpOTMmpCTElp6dk1JSYklFTcmpKTcmpCTElp6bk1JyYklETYkpOTcmpCTElp6bk1JSaklMTYkpOTcmpOTElo6bklJSaklMTYkpOTcmpOTElp6bElJyaklNTYkpOTcmpKTUlpybElJyaklNzYkpOTYkpOTUlpybElJyaklNzakpOTYkpOTUlp6bElJyaElNSakpOTYgpOTUlp+bElJyaElNyakpOTYkpOTUlp6bUlJyaElNyakpOTYkpORUlpqTUlJyaElNyakpOzYkpOTUlpuT0lJyaElNySkpMTakpOSUlpuTUlJyaE1NyakpMSakpOTUlpuTUlJyaU1NySkpMyakpOTUlpuSUlJySUlNySkpMyakpOTUnpuQUlJiSU1NyakpMyakpOTWlpuSUlJiSU1NyakpMySkoOSWlpuTUlJiSU1Nyak5NySkpMSWnpOSUlJiSU1FyakpJySkpMSWnpuTUlJiSU1BiSkpNySgpMSWnpOTUnJKSU1JiSk5JySkpMSWnoOSUlJKSU1JiSk5NyakpNSWnoMSUnJKSU1JiSk5Fyak5JSWnpMSUnJqSU1JiSk5BiSkpJSWnpMSUnJKSU3NKSk5BiSk5JSWnpMSUnIKSU3NKSk7JiSk5JSWnpNSUnIISU3JKSkZJiSk5JSWn5pSUnJISU3JKSk5JiSk5BSWmpJSUnJISU3JKSk5NKSk5BSWmpJSUjJISU3IKSk7NKSk5JSWm5JSUnJJSUnIKSkxJKSk5JSWm5JSUnJpSUnIKSkzJKSk5JaWk5BSUnJpTUnJKSkzJKSkZJaWk5BSUmJJSUnJKSkzJKSk9NaWk5BSUmJJTUnJKSknJKSgxJaek5JSUmJJTUnJqSknJKSgxJaWkZJSUkpJTUnJqTknJKSkxJaek5JSUkpJTUGJKSknJKSk1Jaek5NSUkpJTUGJKSknJKCklJaegxNSckpJTUmpKTknJqCklJaegxJSUkpJTUkpKTkmJqTklJaegxJSUkpJRUkpKTkGJqTklJaek1JSckpJRc0pKTkGJKSklJaeklJSckhJTc0pKTkGpKTklJaOklJScghJTckpKTkkpKTklJabmlJScghJTUkpKRkkpKTklJabmlJScglJTckpKRk0pKTkFJaaklJScklJSckpKTM0pKTkFJaaklJSMklJScgpKTM0pKTkFpaTklJSImlJScgpKTEkpKTklpaTklJSYilNScgpKTUkpKRklpaTkFJSYklNScgpKSckpKRE1paTkFJSYklJSMkpKSckpKTE1p6TkFJSaklJSIgpKSckpKDElp6TkFJSSklNSYipKSckpKDUlpaRkFJSSklNSYmpOSckpKCU1paREVJSSklNQYkpKSckpKCUlp6TEVJSSklNQakpKSYkoKCUlp6DElJySklNQSkpOSYmoKCUlp6DUlJSSklNQSkpOSYmpKSUlp6DUlJSSElFQSkpOQakpOSUlp6CUlJySElFRSkpOQakpKSUlo6CUlJySElNSSkpOQSkpOSUloqCUlJySUlNySkpOQSkpOSUlpqKUlJyCUlNSSkpEQSkpOQWlpuSUlJyCUlJySkpETSkpOSWlpqSUlJyCUlJySkpMQSkpOQWlpqSUlIiCUlJyCkpNwSkpOQWlpOSUlIiKUlJyCkpNSSkpEQWlpOSUlJqCUlJyCkpJSSkpESWlpOCUlJqCU1JwCkpJySkpEQWlpOAUlJqCUlIiSkpJwSkoNQWnpOAUlJKCUlIyCkpJwSkoNRWlpMQUlJKCU1JiCkpJwSkoJQWlpESUlJKCU1JqCk5JwSkoJQWlpGRUlJKCU1BqCkpJiSkpJQWnpNQUnJKCU1BKCkpJySgpJQWnpNQUnJICU1BKCk5JiSgoJQWnoJQUlJISUVJKCk5JqSk4JQWmoJQUlJKSUVJKCk5BqakoJQWmpJQUnJJSU1BKCkxBKSkoJSWjpJQUnJJSU3BKCkxBKSkoJSWioJQUnIJSUlBKSkxJKSk4JaWmoJQUmIJSUlBKSkZJKSk4JaWm4JQUmJJSUlFKSkVBKSk4JaWkoJSUnJJSUnBKSk1BKSkwJaWkoJSUiJJSUnBKSk3BKSkwJaWkoJSUioJSUmBKSklBKSkZJaWk4JSUmoJSUmBKSklBKSkVJaWk4JSUkoJTUnBKSklBKSkVBaWkwJSUkoJSUjJKSknBKSk1BaWkwJSUkoJSUipKSkmBKSklBaekYJSUkoJTUmpKSkmBKSklBaWkVJSUkgJTUmoKTkmBKSklBaWkVJSUkgJTUkoKSknJKCklBaek1BSUkgJTUkoKSkmpKCklBaaklBSckoJTU0oKSkmpKCklBaaklBSUklJRU0oKTEmpKSglBaamlBSUklJRUkoKTEkpKSglBaOmlBSUklJRUkoKTE0pKSglpaKmlBSYklJSUEoKTE0pKSglpaKklBSYklJSQEoKRU0pKSAlpaaklBSYmlJSUEoKRU0pKTAlpaSglBScklJSQEpKBUkpKTA1paSglBSKmlJSYEpKTUkpKTAlpaSAlJSKmlJSYGpKSUEpKTQ1paSAlJSKklJSYGpKSQEpKRU1paTAlJSSglJSYEpKSQEpKRU1paTA1JSSAlJSaGpKSQEpKTU1paTAlJSSAlJSKmpKSYEpKSUFpKTwlJSSAlJSKmhKSYEpKSUFpKRUlJSSAlNSaApKSYEpKSUFpKRU0JSSAlNSSgpISaEpKSUFpKTU0JSSAlNTSgpISakgKSUFpqSUFJSSQkNSSgpISamgKSUFpqSUFJCSQkNSSopISampICUFpqaUFJCaUkFSSgpMSSkpICWFhoSUFJCSUkFDSgpMSSkpIDWFgoSUFJmSQlNBSgoMCSkpIDWlgoSUFJiSUlJAagoNCSkpICWlhoKUFBiSUlJAagoFSSkpMiWlpILUFBoSUlJASkoFCSkpMCWlpILUFBoSUlJASgpNBakpMCSkpIDUlAqSUlJgSkpJBakpNCSkpIKUlAoCUlJgSkhJAakpFCSlpMCUFJoKUlNgSEhJASkpFSSkpMiUlJIKUlNoSEhJASkpNBSkpsCQkJIKUlMoSEpJgSkpJRWkpsCQkJICUlIoSEhJgSkhJRWkptCQkJICU1JoCEhNgSEhJRWkpFAQkJICU1JKKkhNoSEhJQWkpFAQkJICQ0JKKkhNoSApJQWmpNRUkJoCQ0JKKkhJoSAgJQWmpJRUkJpCQ0JKCkxJoSAgNQWGhJRUkJJCQUBKCkxJqakgNQWGhJQUkJJCQUBKigwJKakgNYWGpJQUmJJCQUFqCgwJKSkgJYWCoJRUmBJSUkBqCg0JKakgJYWCgNQUGRJSUkBKCgVJKakwJKWCgNQUGBJSUkBKCgUBKakwJKSkgNQUGpJSUkFKCgUBqakyJKSkgJQUCoJSUmFISA0BqSk0JKSkgJQUCgJSU2VISEkBqSk0JKWkwpQUCgJSU2BISEkBKSkUBKSkwpCQkgJSU2hISkkBKSkUBKSmwpCQkgJSUihISkmFISkVBKSmwJCQkgJSUigISEmFISElBaSm0JCUkgpCUigISE2FISElBaSkUBCQkgpDQioISE2hISklBaSkUBCQmgpDQkoKSE2hISglFYSkUBCQmgpDQkoKSEmhICA1FYaE1BCQmkJDUkoKCEmhICA1FYaElBSQkkJBQGoqCEmpICA1FYaklBSQkkJBQGoqDAmpKSA1hYag1FQQkkJBQGoqDAkpqSAllYKAlFQQElJBQGoqD0mpqSAklYKC1FQYElJTQEoKDQGpqSAkpYKC1BQcElJSQUoqBQGpqSAkpIaA1BQeglJTQUgKBQWpKTAkpKaAlFQaAlJTQUhKBQWpKTgkpKaAkFQKAlJTQEhITQEpKTQEpKaAkBQKClJTcEhITQEpKTQEpKaCkJQKAlJTeAhITQEhKRQEpKaAkJCaAlJSaAhITQEhKRUEpKbgEJCaAkJSKAhITQEhIRUEpKTwEJCaAkJSKAhITQEhIDUFpKTQEJCaAkJSKghITcEhIDUFhKRQEJCaAkJCagpISaEhIDUFhKRQEJCagkJAagoISaEhIDUFhKRUEJCawkNAagoISaEgIDUFhITUFBCSQkNAagoISakgIDUFhYDUFBCSQkFAagoISakoICWFh4DUFBCSQkFAagoKAakpICSFhoDUFBCSUkFAagoLAakpICSFgoDUFBACUlFASAoNAakpICSFgoDUFBQCUlNASAoNAakpIASlgoCUFBYCUkNASAoFAakpIAS0poCQFBoCUlNACEoFAakpLASkpoCQFAoCUlNACEpNASkpJASkpoCQFAoCUlNQCEhNASEpJASkpoAQlAoCUlNYCEgNASEpFASkpoAQlIoCQlJICEhNASEoFASkprAQkBoCQlJICEhNASEoFQWEpLAQkBoCQlAoCEhNASEoNQWEpJAQkJoCQlAqCAhJYSEgNQSEpBAQkJoCQlAKCghJISEgNQWEoFAQkJqCQkBLCAhJISEgNQWEoFQQEJJCQkBqCAhBISAgNQWFoBQQEJJCQkBqCghBoSAgNIWFgNQQEJpCQkBqCghBKSAgNIWEgNQQEIpCQkBoCgpBKSEgNIWEgNQUEIJSQEBoCgkBqSEgNIWAgNQUEIJSQEBoCgkBqSkgFIWAgNAUFoJaQkBoCgkBqSkgBKWAgNAUEgJSQ0AoCgkBqSkoBKWEgNAUEgJSU0AoCgEBoSksBKSEgFAUEgJSU0AISgEBoSkkBKSGgFAUAgJCU1gISgkBoSkkBKSmgFCUAgJCU0gISAkBoSgkBKSmgBCUAgJCU0gISE0BoSgEBISmsBCUEgJCUUgISE0BISgFBISmkBCQEgJCUUgICE1hISglBISikBCQmgJCUQgICE1hISAlBISikBCQmgJCUAoICEUhISA1BISikBAQmkJCUEoICEUhISA1BYSiEBAQikJCQEoICEUhISA1BYSgFBAQikJCQGoKCEUhISA0hYWglBAQikJCQGoKCEEpICAUhYSAlBAQikJCQGgKCUEpISAUhYSA1BQQikJCQCgKCwEpISAUhYSA1BQQglJAQCgKCwEpISAUhYSA0BQWglJCQCgKCQGpKSAEhYCAUBQSAlJCQCgKCQGhKSAEpYCAUBQSAlJSQCgKCQGhKCwEtYSAUBQWAlJSQAhKAQGhKCQEpISAUBQSAkJRQAhKCQGhKCwEpKSAUBQSAkJRSAhICQGhKCQEpKCAEJQCAkJRWAhICQGhKCQEhKKQEJQSAkJRSAhISQEhKCQEhKKQEJASAkJRSAgIAUEhKAUEhKKwEJCSAkJRSAgIRSEhKCUEhKKQEJCCAkJQCggIRWEhoCUEhKKQEBACwkJQSggIRWEhIAUFhKCQEBCKQkJASggIRSEhIAUEhKAUEBCKQkJACgoIRSEhIASFhaCUEBCKQkJACgoIQSEhIBSFhICUEBCKQlJACAgIQSkgIBSFhIAUFBCKQkJACAoJQSkhIBSFhIAUFBCCUkJAKAoJASkgIBSFhIAQFBaCUkBAKAoLASkoIASFhIAQFBYCUkBAKAoJASEgIASlhIBQFBYCUkBAaAoJASEgJASlgIBQFBYCUlBACAoJASEoLASkgIBQFBICQkBICEoBAaEoJASkoIAQFBICQkBICEgBAaEoLASkgIAQlBICQlBICEgBBaEoJASEgIAQlAICQlFICEhBASEoJASEoJAQkAICQlFYCggBASEoJQSEopAQkAIKQlBICAgBISEoBQSEopAQkIIKQlBICAgBISEgBRSEopAQEAICQlAKCAhFISEgBQWEoJAQEALCQkAKCAhFYSEgBASEoBAQEJJCQkAKKAhFISEgBASEoBQQEIpCQkAKCghBISEgBISFgBRQEIrCQkAICAhBKSAgJIWEgBQUEIJCQkAICAgBKaAgFIWEgBBQEIJCQkBICAsBKSAgFIWEgBBQEIJSQEAICgkBKSggBIWEgJAQFgJSQEEoCgkBIaAgBIWEgJAUEgJSQEAoCgkBIaEgBKSAglAUFgJSQEEICgkBISEsBKSAglAUEgJCQkEISAkFISgkBKSgghAUEgJCQkAISAEFoSgsBISEghAUEgpCQlgISAEFoSgkBISEghDQAgpCUEgISElFISgkFISEoBCQAgpCUUgICAkFISAkFISEsBCQkgpCUUkICAkFISAFFISikBCQEopCUEkoCAlFISAlFISikBAQEgpCQEsoCAllISAlFYWgkhAQEgpCQEooCEVhISAkFISAkFAQEspCQEoICEUlISAkFISAlFAQCkJCQEgoCAEloSAkFISAlFAQikpCQEgoCAEloSAElIWAlFQUikpCQEgoCAEpoSAUlISAkFAQAkJCQUgoCgEpKSAUlYSAkFAQAlJCQQgoCwEhoSAUlISCkFAQAlJCQQgqCQEhoSAElISCkFAUAlJSUCgqCQEhoSAEpISCEFAWAkJCQQgoCQUhoSgEpISCUFQWAkJCQQgoCQUhoCAEhKSCUFASAkJCQQhICQUhqCQEpISCEFASCkJCUShICUGhqCQEhISCENASCkJASQgICQWhoCQUhISCEJASCkJQSQhICQUhoCQUhICCUJCSAkJBSSgICQUhICUUhICyEBASCkJBSSgICQWhICUUhYCyEBASCkJASSgIAQWhICQVhIKSUBASCkJBSigIQSUhICUUhICSUBACCkJASCoIAWWhICQUhICUUBACSkJBSCoIBSWhICQUhIKUUBQCykJASigIBSWhIAQUhIKQVBAKSkJBSCgIBSmhIASUhYKUUBAKSkJBCCgIASGpIASUhYKUUBAKQkJBCCgIBSGpIBSUhIKQUBAKWkJBCCgLASmhIBSUhIIQUBQCQlJBCCgJBSGhIBSUhIIQUBYKQlJBKCgJBSGhIASkhIIQUBYKUkJBKCgJBSGgIASEpIIQUBIKQkJBCCgJRSGgLBSkpIIQUBIKQkBRCAgJBSGgLBSkhIJQUBIKQkBRKAhJBSGgJBSEgKIQUBIKQkBZKEgJBSGgJBSEgKIQEBIKQkBJKAgJBaGgJBSFgLJQkJIKQkBJKAgBRSGgJBSEgLJQkBIKQkFJKAgBRSEgJBWEgJJQEBaKQkFJKAgBZaEgJRWEgJJQEAKKQkBJKAgBZaEgJRSEgpJQEAKKQkFIKggBJaEgBBSEgJJQEALKQkFKKAgBJaEgBBSEgJJQEAJKQkFKKAgFJaEoBBSFgpRUEAJKQkEIKAgBJaEgBJSFgpRQEAJKQkEIKAoBIaEgBJSEghBQEAJKQkEIKAoFKakgBJSEghBQEAJKQsEIKAsFKaEgBJSEghBQFAJCUkEIKAkFIaAgBJSEghBwFApSQkEIKAkFIaAgBISEghBQEgpCQEEIKAkFIaAoFKSkghBQEgpCQEEIKAkFIaAsFKSkghBQEopCQFEIKAkFIaAkFISAghBQEgpCQEEoSEkFIaAkFISAghBQEgpCQEkoCAFFIaAkFIWAohCQEgpCQEkoCAEFIaAkFISAglCQkgpCQEkoCgFFIaAkFISAklAQAgpCQEkoCgFFoSAlFQSAklAQAgpCQEkoCAEFoSAkFQSAklAUAopCQEkoCAAloSAEFISAklAQAopCQUoqCAAloSgEFISAklAQAApCQQgqCAAloSgEFIWAklAQAEpCQQgoCAEloSAEFISCkFQUAEpCUQgoCAEloSAAFISCElQQAkpCUQgoCgUlqSAAlISiElAQAkpCQQAoCAUlqCAAlISiEFAQAkpCQQAoCAUlqCAElISiAFAQCkpSQQAoCUUloCAElISCAFAQCkpQQQAoCUUBoCAUlISCAFCSikpAQQgoCUUBoCAUlKCCAFASikpAQQgoCQUBoCAUlKCCAFASigJAQSgoSQUBoCQVlYCCEFASigJAQSgoQQUBoCQVFYCCEFAQCgJAQSooQQUhoCQUBYCCUFCACgJASSoqAAUhoCAUBICCUFCACgJASSoqAAWhoCAVBICCVFQACkJASSgIAAWhoAAVBICSVFQACkJAQSgIAAWhqAAVBICSUBQACkJBASoIAAWpqAAUhICCUBAACkJRASoIACWpqAAUhICCUBAACkJRASoIAQWhKAAUBIICVBAAClJRASgIAQWhIAAUhKICVBAASlJRASgIBAWoIAAUpKICUBACCkJBACgIRQWoIAAUpKICUBAACkJBACgIRQWoIAAUpIICUBAIClBBAChIRQWgIAAUhIIAUBCKClBBAChIBQWgIBAUgIIAUBCKClBBACgIBQWgIBAVoIIAUJCKCkBBACgIBQGgIBQVoIIAUJAKCkBBIChABQGgIBQVgIIAUBAKAkBRICpABQGgIBUVgIIAUAAKAkBBKCpABQGgIBUUgIJAVIAKAkBBKCoABQGgIBQEgIJQVIAKAkBBKioABYGgABQEgIJQVAAKAkBBKigABYGoABUEgIJQVAAKAkABKAgABaGoABUEgIJUUAAKAlEBKAgABaGoABQEgIJUEAAKAlEBKggABamgABQEggJQEAAKQlEBKggABamgABQEogJUEAAKQlEBKAgABaggABQEogJUEAAKUkEBKAhEBaAgABSEogJQEAAKUkEBKAhEBaggABSEogJQEIgKQEEAKAhFBaggABSkggJQEIgKQEEAKghFBaAgABWgggBQEIgKUEEAKAhFBaAgEBWAggBQkIoKUEEAKEgFBaAgEBWgggBQEIoKQEEgKkAFAaAgFBWgggBQkAoKQEEgKgAFAaAoFRWgggBUgAoKQEEgKkAFAaAgFBWAgkBUgAoCQEEoKkAFAaAgFRSAgkBUAAoCQEEoKgAFgagAFQSAgkBUgAoCQEEoKgAFgagAFASAolBUgAoCUAEqKAAFgagAFASAglBUAAoCUQEqCAAFoagAFQSAAlBQAAoCUQEqCAAFoagAFQSiAlRQAAoCUQEoCAAFoagAFASiAlQwAApCUQEqCAAFoKAAFASiAlQQAApCUQEoCEQFqKAAFISiAlAQAApAUQEoCEQFqCAAFISiAlQQiApQQQEoCEQFoCAAFYSiAlAUiApQQQAoCkUFoCAAFYCCAlAQiApQQQAoCEUFqCAQFaCCAlAQigpQQQAqAEUFoCAQFaCCAVAUigpQQQAqAAUFoCAQFaCCAFQAigpAUSAqQAUFoCgUFYCCAFQAigpAQSAqQEUBoCgUFYCCQFSACgpAQSgqQAUBqAAUFYCCQFSACgJAUSgqAAWBqAAUFYCCQFSAigJQASgqAEWBqAAVFICCUFSAigJQASoqAAWBqAAVBYCCUFQAigJRASgoAAWBqAAVBaACUFQACgJRASoIAEWhqAAUBaICUFAACgJRASoKAAWgqAAUBaICVFAACgJRASoKQAWgqAAUBKICVBQAikJRASgKRAWgoAAUBKICVBSACkBRASgIRAWooAAUhKICVBCICkBBASgIRAWoIAAUgaICUBSICkBBASgIRQWoIAAVgKICUBCIClBBASgKRQWoIBAVgIICUBCIClBBACgARQWgIBAVoIICUBCIClBBICoABQWgIBAVoIIAUACKClBBICoEBQWgIBAVoIIAVACKClBBICpARQGgIBQVoIJAVAQKCkBBICpABQGgABQVgIJAVAgKAkBBKCpABYGoABQVgIJAVIAKCkABKCpABYGoGBUUgIJAVIAKCkABKCoABYGoABQUgKJQVIAKAlEBKCgABYGoABUUgAJQVAAKAlEhKAgABaGoABUEoAJQVAAKAlERKCgABaCoABUFogJQUAAKAlEBKigABaCoABQEogJQUAAKQlEBKihEBaCgABQEoiJUUAAKQFERKghEhaCgABSEoiJUEIAKQFEBKAhERaCoABSAogJUVIgKQEEBKAhERaigABSAogJUEIiKQEEAKAhFBaioEBWAggJQEIiKQFEBKABFBaigEBWBggJQEIiKUFEAKABFBaggEBWBogJQAIoKUFEhKgAFBaAgEBWhggJQAIoKUEEhKkIFBaAgEBWhokJQAA4KQEEgKgJFBaAIFBWgokJUAAoKQEEgKkJFAaAAFBWggkJUBIoKQAEoKkAFhaAAFBSAgkBUBIoKQBEoKkIFhagAFBSAgkBUhIoKQAEoKEBFhagIFBWAAlBUgAoKUREoKEIFgagIFQWAAlBUhAoKUQEoKAAFgKgAFRSCAlBQBIoKUREoKgAFoKgAFRSiAlBQhAoAUREqKgAFoKAAFRSiAlBUAArAUQEqKAQFoKAIFRSiIlAUAApAUQEqKEQFoKAIFACjIlRQCApAQREqKERFoKgAFICiAlRQiApAQREoCEQFqKgAFICiIlRQiApAUREoAEQFqKAQFICCIlRQiApAUREoAEUFqKAQFYCCIlQAiIpQUQEoAAVFqKAQFYCiIlAAigpQQQEqAAdFqAAQFYGiIlAAigpQQSEqAEVFqIAQFaGiAlAACopQQSEqQkVFqAAUFaCCQlQACopAASEqAkVFoAAUFKGCQlQAiopAASEqQgUFoIAUFKECQlQECopQESkqQAWFqAAUFIECQlSEiopAESkoQgWFqAAUFYECQlSACgpBESkoQgWEqAgUFIEiUlCECgpBASgqAkWEqAgVFYEiUlCECgpRASgqAkWEqAgVFIICUlAEighRESgqAgWkoAgVFKICcFQEighRESooBkWkoAgVEIIiUFAECkhRESooBAWgoAgUEYIiUFQECkhBESooBAWgqAgUEKIiVFAMikhBESogBAWgqAgUkIIiVFAICkBBESgiBEWgqBgUkIIiVEAIikBBESggBEWooBgUkIIiUEAICkBRESggBUWooBgUgKIiUECIilBRMSggBUWogBAUgYIiUECIilBBMSggBUWggBAUgKJiUEAKilABISgARUWggBAUoaJiUEAKikABISgABcWggBQUoYJiUEAKikABISgARcWggBQUoQJCUAAOikABIShCBcWggBQUgQJCUACKikEBKShCBcSgABwVgQJCUAQKikEBKShCBYSgABQUgQJCUIQKikEBOSgCBYSgABQUgwJSUIQKiEEBOCoCBYSgABQUgwJSUAQKCEEBKCgGBYSgCBUQgwJyVAQKCEEBKCoGBaSgCBUQgwJQUAQKCEEBKigGBaSgCBQQggJQUAwKSEERKiAGBaSoCBQQggJQVAwKSEERKiAEBaCgCBQQggJUUAwKyEERKCAEBaCgGBSQgyJUQAwKSEERKCAEBaCgGBSQgyJQQAgKSEExKCAEBaiAGBSQoiJQQAgKQFExKCAFRaiAGBSQgiJQQAgKQEExKCAHRaCAEBSQomJQQAoKUAExKCBFRaCAEBSAgmJQQA6KQAEhKCAFRaCAGBSAAmJQQIqKQAEhKAAHxaCAHBSAAmJQRAqKQAExKAAFxaCAHBSBAmJQQAqKQQExKEAFxKCAFBSBAkJQAAqKQQE5KEIFxKCAFBSBAmJQAIqIQQEpKAIFxKCIFBSDAnJQAAqIQQEpKAIFhKAAFBSDAnJQhAqIQQEpKAYFxKAAFBCDAlJQhAqIQQE4KAYF5KAAFBCDAlJQBAoIQQEoKAYFpKAIFRCDIlJQDAqIQQEoIAYFpKAIFRCCAnBQDApIQQEqIAYFpKAIFBCCAlBADApIQREqIAYFpKAYFJCCAlBADApIQREqIAQFoKAYFJCCIlRADApIQREoIAQFoIAYFJCCIlRADApAQTEoIAUFqIAYFJCCIlRACApAQTEqIAVFqIAYFJCCIlBACApAATEoIAVFqIAQFICDYlRACgpQATEqIAVFqIAQFICDYlRACopQASEoIAVFqIAQFIACYlRACopQASEoAAXFqIAUFKECYlBACopQASEoAAXEqIAUFKECQlAACopRASkoAAXEqIAUFKECQlAACopRASkoQgXEoIAUFKECQlAACohRASkoQgWEoAAUFKMCUlAACohBASkoQgWEoAAUEKMCUlCECghBASkoQgWEoAAUEIMCUlCECghBASgoRkWkoAgUEIMCUlCECghBASggRgWkoAgUEIICUFCMCkhBESgiRgWkoAgUEIICcFCICkhBESggBgWkoAgVEIICUECMCkhBESggBAWgoBgVkYIicESMCkhBESggBAXgoBAVkIIiUEAMCkBBESogBEWggBAVkIIiUEAICkBBISogBUXggBgVkIIiUEAICsABISogBUWgiBgUgIIiVEQKikABMSogBUWggBAUgAJCVEAKCsABMSogBUWggBAVgQJCUECKikABISgARYWggBQVgAJiVEAKikABISoABYSggBQVgAJiVACKikABISoARYSggBQVgQJCVAAKCkEBKSoARcSggBQVgQJCVACKCEEBKSoCBcSgABQUgAJSVACKCEEBKSoCBYSoABQQggJSUAAKiFEBKCgCBYSoABQRggJSVAQOCEEBKCgEBaSgABQQgwJSUAQKCFEBKCIEBeSgABQQgwJQUAQKSEEBKCAEBaSgCBQQgwJQUAgKSEEBKCAGBaCgCBQQggJQRAgKSEEBKCAGBaCgABSQggJQQAgKSEEBKCAEBaCIEBSQogJQQAwKQEEBKCAEBaCAEBSQggJwQAwKQFEhKCBFBaCAEBSAggJQQAgKQAEhKCAFBaCAGBSAggJQQAoKQAEhKCAFBaCAGBSAokJQQIoKwAExKAAFBaCAEBSAAkJQQAoKQAExqABFBaCAFBSAAkJQAAoKQAExKAAFhKCAFBWAAmJQAAoKQAEhKAAFhKCAFBSAAmJQAIoKQQEpKAAFhKAAFBSAAkJQAAoIQQEpKgAFxKAAFBSAAnJQAAoIQQEoKAAFxKAAFBSCAlJQAAoIQQEoKAAFxKAAFBCCAlJQAAoIQQEoKgAFpKAAFBCCAlBQAAqIQQEoKAQFpKAAFBCCAlBQAAoIQQEoIAQFoKAAHBCCAlBQAApIQQEoIAQFoKAAFBCDAlBQCApIQQEoIAQFoKAAFJCCAlBACApAQQE4IAQFoKAQFJCCAlBACApAUQEoIAQFoIAQHICCAlBACApAQQEoIAUFoIAQFICCAlBACApAQSEoIAUFoIAQFICCAlBACApAASEoAAUFoIAQFICCAlBACgpAASEoAAVFoIAQFIACQlAACgpAASEoAAUFoIAUFIACQlAACgpAASEoAAWFoIgUFIACQlAACgpAASEoAAWEoAAUFIACQlAECgpAESkoAAWEoAAUFIECQlAACgpBASgoAAWFoAAUFIAiUlAACghBASgoAAWEoAAUFIACUlAADghBASgoAEWEoAAUEIICUFAACghBASgoAAWkoAAUEIICUFAECghBASgoAEWgoAAcEIICUFAAighBASggBAWgoAAUEIICUFAACkhBASggBAWgoAgUEIICUEAIikBBASggBAWgoAAUkIICUEAIikBBESggBAWgoAAUgIICUEAIikBBESggBAWggBAUgYICUEAIikBBASggBQWggBAUgYIiUEAICkBBASgCBQWggBAUgYICUEQKCkABISgKBUWggBAUgYICUAQKCkABISgCBUWggBAUgAJCUAQKCkABISgCBQWgiBQUgAJCUBQKikABISgABQWgCBQUgAJCUAQKikARKSgABYSgCBQUgAJCUAAKCkARKCgABYSgCBQUgYJCUAAKCkARKCgABYSgCBQUgCJQUAAKCEFRKCgCBYSgABQUgCJQUAAKCEERKCgCRaSgABQQgCJQUAAKCEERKCgARaCgABQQgqJQUAQKCEEBKCgARaCgABQQgiJQUASKSEEBKCAERaGgABQQggJQUACKQEEBKCAERaCgCBSRggJQQACKQkEBKCAEBaCgABSBggJQQAiKQkERKCAEBaCgABSBggJQQAiKQEERKCIFBaCAABSFggJQQAgKQEEBKAIFBaCAEBSNgiJQRAoKQEEBKAoFBaCAEBSBggJQBAoKQAEhKAoFRaCAEBSAggJQBAoKQAEhKBIFRaCIFBSAAgJQFAoKQAEhKAAFBaAIFBSAIkJQFAqKQBEhKAAFBaAIFBSAAkJQJAqKQBEpKABFhKAoFBSAAkJQAAoKQBEoKABFhKAoFBSBIlJQAAoKQFEoKAAFhKAAFBSBIlBQAIoIQVEoKAJFhKAAFBSAIlBQAIoIQREoKAJFpKAAFBCAolBQAAoIQQEoKAJFoKAAFBGColBQBIpIQQEoKABFoaAAFBCCAlBQBIpAQQEoIgBFoaAIFBCCAlBQBIpAQQEoIgRFoaAIFJGCAlBUAIpCQQEoIAQFoKAIFIGCAlBECIpCQREoIAUFoKAIFIWCAlBECApAQREoIgUFoIgAFIWCAlBECApAQREoAgUFoIgQFIWCIlBECgpAUQEoCgUFoIgQFICCIlAECgpAEQE4CgVFoIgQFICCIlAUCgpAESEoCgVFoIgUFIAiAlAUCgpAESEoAAVFoAgUFIAiAnAUCopAESkoAEVFoCgUFIAiQnAECopAESkoAEUEoCgUFIEiQlAAiopAUSgoAEUEoCgUFIEiUlAAighAUSgoAEWEoAgUFIGiUFAAigjAUSgoAkWkoAAUFYGiUFAAighAESgoAkWkoAAUEYCiUFAAighBESgoAkWhoAAUEYAiUFAEikhBASgiAkWhoAAUEYAiUFAEikJBASgiAEWhoAgUkYIiUFQEikJBASgiAEWgoAgUlYICUEQAikJBASgiBEWgoAgUhYICUEQAikJBESgqBUWgqAgUhYICUEQAjkBBESgqBQWgiAAUhYIiUEQIikBBESgKBQWgyAAUgYIiUFQKikARASgKBQWgiAAUgaIiUBQKCkCRASgKBUWgqBQUgSIiUBQKCkARASgCRUWgqBQUgCICUBQKikARASgCRUWgKBQUgSIDUBQKikBRCSgCRUSgKBQUgCICcAQKikBRKCgCRQagKBQUgSISUASKiEBRKCgARQagCBQVgaJSUASKiEBRKCgARQSgCBQVgaJQUASKCEBRKCgCRSWgCBQRgaJQUACKCEARKCoCRaGgCBQRgKJQUASKCEARKCICRaGgABQRgCJQVASKSkARKCICRaGgABQRgCJQRASKQkERKCIARaGgCBSVgCJQRASKQkEBKCIARaCICBSVgCJQZASKQkERKCIARaCICBSFgiJQRACKQFERKCoBRaDICBSFggJQRACKQBERKAoBRaCIABSFgiJQVACKQBERKAoFRaCIABSBIiJQVAKKQJERKAoFRaCIABSBIiJQFAKKQBEBKAoFRaCoBBSBIiNQFAqKQBEBKAJFRKAoBBSBIiNQFAqKQBEBKAJFRKAoFBSBIgJQBAqIQFEJKAJFRqAoFBSBIgJQBIqIQFEIKAJFBKAoFBSBogJQBIqIQFEoKAJFBKAIFBGBohBQBYqIQFEoKAJFBKAIFBGBohBQBIoIQBEoIgJFJaAIFBGBolBQBIoIQBEoIgJFIaAIFBGBolBQBIoIQBEoIgJFIaAIFBGAIlBEBIpKQBEoIgJFoaAIFBGAIlBEBIpCQBEoIgBFoYgIFBWAIlBEBIpCQREoIgBFoIgIFIWAIlBkBIpCAREoIgBFoIgIFIWAIlBEAIpAEREoKgBFoogIFIWCIlBEAIpAEREoCgFFoIgIFIUiIlBEAIpAEREoCgFFoIgAFIEiIlAUAopAEREoCgVEoIgAFIEiIlAUAopAEREoAkVEoKgAFIEiIlAUCopAEQEoAkVEoCgEFIEiIlAUiohAEQEoAkVEoCgEFIEiIlAEiohAUQEoAkVEoCgUEIEiAlAEiohAUQgoAkVEoAgUEYEiAlAEiohAUSgoAkVEoAgUEYGiEFAEiohAUSgiAkUEoAgUEYGiEFAEiohAESgiAkUFoAgUEYGiUEQEiohAESgiAkUhoAgUEYEiUEQEighAESgiAkUhqAgUEYEiUEQUigJAESgiAkWhiAgUEYEiUEQEikJQESgiAkWgiAgUFYAiUEQEikIRESgiAkWgiAgUhYAiUEQEikIRESgiAEWgiAgchaAiUEQEikARUSgKAEWgiAgUhSIiUEQEikARESgKQUWgiAgUgSIiUFQAikARETgKQUWgiAgUgSIiUBSAikARESgKRUSgiAgUgSIiUBSCikARESgCRUSgKAAVgSIicBSKiEARESgCRUSgKAAVgSIiUASKiEBRESoCRUSgKAQVgSIicASKiEBRACoCRUSgKBQRhSIiUASKiEBRCCoCRUSgCBQRgaIAVASKiMDRKCoCRUSiCBQRgaIAVASKiEARKCICRUWoCBQRgaIQVASKiEARKCICRQGoCBQRgaNQRASKiFARKCICRQGoCBQRgSJQRASKglARKCICRSGoCBQRgSJQRASKAlARKCICR6GICBQVoSJQRASKQlARKCICRaCICBQFoCJQRASKQlERKCJCRaCICBQFoCJQRASOQBERKCpCRaCICBSFoCJQRISKQBERKApARaCICBSFIiJQRISKQBERKApARaCICB2BIiJQFISKQBERKApFRaCICBWBIiJQFICKQBERKAJFRKAoCBWBIiJQFICKQBEROAJFRKAoABWBIiJQFIqKQBERKgJFRKAoABWBIiJQBIqIQFEQKgJFRKAoBBWBIiJUBIqIQFEQKgJFRKAIFBGBoiBUBIqIQFEAKgJFRKgIFBGBoiBUBIqIQFEoKgJFRKgIFBGBoiBUBIqIQBEoIgJFQagIFBGBogBUBIqIUBEoIgJFQagIFBGBolBUBIqAUBEoIgJFAagIFBGhIlBEBIqCUBEoIgJFoagIFBGhIlBEBIqCUBEoAgJFoIgIFAWhIlBEBIoCUBEoAkJFoIgIFAWhIlBEBIpCUREoAkJFoIgIFAWhIlAEBIpAEREoCkJFoIgIFAWiIlAEhIpAEREoCkJFoAgIFIEiIlAEhIpAEREoCkBFoAgIFYEiIlAUhIpAEREoCkVFoAgIFYEiIlAUhIpAERAoAkVEoCgIFYEiIlAUgIpAERAqAkVEoCgIFYEiIFAEiopAERAqAkVEoCgIFYEiIFQEiohAURAqAkVAoCgUFYEiIFQEiohAURAqAkVAoAgUEYEiIFQEioBAURAqAkVAqAgUEYGiIFQEioBAUSgqAkVAqAgUEYGiIFQEioBQESgiAkVBqAgUAYGiIFQEioBQESgiAkVBqAgUAYEiUEQEioBQESgCAkVBqAgUAaEiUEQEioJQESgCAkWhqAgUAaEiUEQEioJQESgCAkWgiAgUAaEiUAQEioJQESgCQkWgiAgUBaEiUAQEikARESgCQkWgCAgUBaEiUASEikARESgKQkWgCAgUBaMiUASEikARECgKQkWgCAgUgSIiUASEikARECgKQkWgCAgVgSIiUBSEikARECgCR0SgCAgVgSIgUBSEikARECgCRUSgCAgVgSIgUBSEiEARECoCRUCgKAgVgSIgUASKiEARECoCRUCgKAgRgSIgVASKiEARECoCRUCgCBgRgSIgVASKgEBRECoCRUCgCBQRgSIgVASKgEARECICRUCoCBQBgSIgVASKgEAROCICRUCoCBQBgSIgRASKgEARKCICRUCoCBQBgSJgRASKgFARKAICRUCoCBQBgSJQRASKgFARKAICRUCICBQBgSJQBASKgFARKAICRcCICBQBoSJQBASKgBARKAICRaCICBQBoSJQBASKgBARKAJCRaAICBQBoSJQBASKwBERKAJCRaAICBQBISJQBISKQBERKAJCRaAICBQBIyJQBISKQBEQKAJCRaAICBSBIiJQBISKQBEQKAJCRKAICBWBIiBQBISKQBEQKAJGRKAICBWBIiBQBISIQBEQKgJFRKAICBWBIiBQBIyIQBEQKgJFQKAICBWBIiBQBI6IQBEQKgJFQKAICBGBIiBUBIqAQBEQKgJFQKAIGBGBIiBUBIqAQBEQIgJFQKAIFBGBIiBUBIqAQBEQIgJFQKgIFAGBIiBUBIqAQBEwIgJFQKgIFAGBIiBEBIqAQBEoIgJFQKgIFAGBImBEBIqAUBEoAgJFQKgIFAGBInBEBIqAUBEoAgJFQIgIFAGhIlAEBIqAUBEoAgJFwIgIFAGhIlAEBIqAEBEoAgJF4IgIFAGhIlAEBIqAEREoAkJFoAgIFAGhIlAEBIqAEREoAkJFoAgIFAEhIlAEBIpAEREoAkJFoAgIFAEjIlAEhIpAERAoAkJEoAgIFIEjIlAEhIpAERAoAkZEoAgIFYEiIFAEhIpAERAoAkZEoAgIFYEiIFAEhIhAERAoAkVEoAgIFYEiIFAEjIhAERAqAkVAoAgIEYEiIFAEjIhAERAqAkVAoAgIEYEiIFAEioBAERAqAkVAoAgYEYEiIFQEioBAERAiAkVAoAgYEYEiIFQEioBAETAiAkVAoAgUAYEiIFQEioBAETAiAkVAqAgUAYEiIEQEioBAESACAkVAqAgUAYEiYEQEioBQESgCAkVAiAgUAYEiYEQEioBQESgCAkXAiAgUAYEiUAQEioAQESgCAkXAiAgUAaEiUAQEioAQESgCAkWACAgUAaEiUAQEioARESgCAkWgCAgUASEiUAQEioARECgCQkWgCAgUASMiUAQEigARECgCQkSgCAgUASMiUASEikARECgCQkSgCAgUASMgUASEikARECgCRkSgCAgUASIgUASEiEARECgCRkCgCAgVgSIgUASEiEARECgCRECgCAgRgSIgUASMiEARECgCRUCgCAgRgSIgUASMgEARECoCRUCgCBgRgSIgUASIgEARECICRUCgCBgRgSIgVASKgEARECICRUCgCBABgSIgRASKgEARMCICRUCgCBABgSIgRASKgEARMAICRUCoCBQBgSIgRASKgEARIAICRUCICBQBgSJgRASKgEARKAICRUCICBQBgSJABASKgBARKAICRcAICBQBgSJABASKgBARKAICRcAICBQBoSJQBASKgBARKAICRYAICBQBISJQBASKgBERKAICRYAICBQBISJQBASKgBEQKAJCRKAICBQBIyBQBASKABEQKAJCRKAICBQBIyBQBASKQBEQKAJCRKAICBQBIiBQBISIQBEQKAJGRKAICBQBIiBQBISIQBEQKAJGQKAICBGBIiBQBIyAQBEQKAJEQKAICBGBIiBQBIyAQBEQKAJEQKAICBGBIiBQBIiAQBEQIgJFQKAIGBGBIiBQBIiAQBEQIgJFQKAIGAGBIiBABIiAQBEQAgJFQKAIEAGBIiBEBIqAQBEwAgJFQIAIEAGBAiBEBIqAQBEwAgJFQIAIFAGBAmAEBIqAQBEgAgIFQIgIFAGBImAEBIqAABEgAgIFQAgIFAGBIkAEBAqAEBEoAgIFwAgIFAEBIkAEBAqAEBEoAgIFwAgIFAEBIkAEBAqAEBAoAgJFgAgIFAAhIlAEBAqAERAoAgJEgAgIFAAhIlAEBAoAERAoAEJEoAgIFAAjIFAABIgAERAoAEJEoAgIFAAjIFAABIgAERAoAEJAoAAIFAAiIFAAhIhAERAoAEZAoAAIEAEiIFAAhIhAERAoAERAoAAIEAEiIFAAhIBAARAgAERAoAAIEYEiIFAAiIBAARAgAkRAoAAIAYACIFAAiIBAARAiAkVAoAAYAYECIEAEiIBAARAiAgVAoAAQAYECIEAEiIBAARACAgVAgAAQAYECIEQEioBAASACAgVAgAAQAYECIAQACoAAASACAgVAiAgUAYECYAQECoAAASACAgVAiAgUAIECQAQECoAAESACAgVACAgUAAECQAQECoAQESgCAgWACAgUAAECQAQECoAQACgAAgSACAgUACEiQAQECoARECgAAgSACAgUACEgUAAECAARECgAAgSACAgUACEgUAAECAABECgAQkSgAAgQACMgUAAECAABECgAQgCgAAgQAAIgQACECAABECAARkCgAAgQAAIgQACEiEABECAARECgAAgQAAIgQACEgEABECAABECAAAgRAQIgQACIgEABECAABECAAAgBgAIgAAAIgAABECAABECAAAgBgQIgQAAIgAABEAIABECAABAAAQIgQAAIgAABEAIABUAAABAAAQIgQAQIgAABMAIABECAABAAAQIgBAAIgAABIAACBEAAABAAAQIgBAQIgAAAIAACBEAAABAAAQJAAAQIgAAAIAACBEAICBAAAQJAAAQIgAAAIAACBMAAABAAAQBAIAQIgAAAIAACBIAACBAAAQBAAAQIgAAAIAACBIAACBAAAQBAAAQIAAEQIAACAIBACBAAAQBAAAQIAAEQIAACAIAACBAAAwBAAAQAAAEQIAACAIAACBAAAgBAAAQAAIEQIAACQIAACBAAAiBAAAQAAAEQIAAEAIAACAAAAiBAAAQAAAEQIAAEQIAACAAAAiBAAAyAAAEQAAAEQIAACAAAAiBAAAgAAAEQAAAEQoAACAAAAiBAAAiAAAEQAAAEQIAAEAAAAiAAAAiAAAEQAAAEQIAAEAAAAiAAAAiEAAEwAAAEQIAAEAABAiAAAAiAAAEgAAAEQAAAEAABAiAAAAiAAAEgAAAEQAAAEAABAkAAAAiAAAEgAAIEQAAAEAABAkAAAAiAAAAgAAIEwAAAEAABAkAABAiAAAAgAAIEgAAAEAABAEAABAiAAAAgAAIEgAAAEAABAEAgBAiAAQAgAAIEgAAIEAABAEAgBAgAAQAgAAIAgAAIEAABAEAABAgAAQAgAAIAgEAIEAACAEAABAAAARAgAAIAgAAIEAACAEAABAAAARAgAAYAgAAIEAACIEAABAAAgRAgAAQAgAAIAAACIEAADAAAARAgAAQAgAAIAAACIUAACAAAARAAAARAgAAIAAACIUAACAAAARAAAARAgAAYAAACIEAACAAAARAAAARCgAAQAAACIQAACIAAAQAAAARCgAAQAAACIAAACIAAASAAAAQCAAAQAAACAAAACIQAASAAAARAAAAQAAECQAAACIQAASAAAARAAAAQCAECQAAACAQAACAAAAQAAAAQCAECQAAACIAAACAAAASAAAAQCAAAQAAACAAAACAQAgSAAAAQAAEAQAAACAAAACAQAACAAAAQAAAAQCAACAABACAQAACAAAAQAAAAQCAEAAABACAAAACAAAAQAAIAQCAAAAABACAAAACAQAAAAAIAQAAAAAABACAAAACAQAAAAAIAQAAAAACBAAAABACAQAAAAAIAAAAAAACBAAAABACAAAAAAAIAAAAAAACBAAAABACAAAAAAAIBAAAIAAABAAAABAAAAAAAAAIBAAAIAAABAAAABAIAABAAAAIAAAAIAAABAAAABAIAABAAAAIAAAAIAAAAAAAABEIAABAAAAIAAAAIBAAAIAAABAAAABAAAAIgAAAIBAAAIAAABAAAABAAAABAAAAIBAAAIAAABAAAABAIAABAAAAIAAAAIAAAAAAAABAIAABAAAAIAAAAIAAAAIAAABAAAABAAAAIAAAAIBAAAIAAABAAAABAAAAAAAEAIBAAAIAAABAAAABAAAAAAAEAIAAAAIAAAAAAAQBAIAAAAAEAIAAAAIAAAAAAAgBAAAAAAAEAIAAAAIBAAAAAAgBAAAAAAAEAAAAEAIBAAAAAAgBAAAAAAAEAAAAEAIAACAAAAgEAAAQAAIEAAAAEAIAAAAAAAgEAAAgAAAEAAAAEAIAACAAAAgEAAAgAAAAQAAAEAAAACAAAAgEAAAgAAAAQAAAEAgAAEAAAAgAAAAgEAAAQAAAEAgAAEAAAACAAAAgEAAAgAAAEAAAAEAAAACAAAAgAAAAgAAAAQAAAEAgAACAAAAgAAAAgAAAAQAAAEAgAAEAAAAgAAAAgEAAAQAAAEAAAAEAAAACAAAAgEAAAgAAAEAAAAEAAAACAAAAgAAAAAAAAEAAAAEAgAACAAAAgAAAAgAAAAAABAEAgAAAAAQAgAAAAgEAAAAABAEAAAAAAAAAgAAIAgEAAAAAAAEAAAAAAAQAgAAIAgAAAAAAAAEAAAAAAgQAAAAIAgAAAAAACAEAABAAAgQAAAAQAgAAAAAACAQAABAAAAQAAAAQAgAAAAAACAQAAAAAAAQAAAAQAgAAIAAACAAAAAAAAAQAAAAQCAAAIAAACAAAACAAAAQAAAAQCAAAQAAACAAAACAQAABAAAAQAAAAAAAACAAAACAQAABAAAAQAAAAQCAAAIAAACAAAAAAAAAQAAAAQCAAAIAAACAAAACAAAAAAAAAQAAAAAAAACAAAACAQAABAAAAQAAAAAAAACAAAACAQAAAAAAAQAAAAQCAAAAAAACAAAAAAAAAQAAAAQCAAAAAAACAAAACAQAAAAAAAQCAAAAAAACAAAACCQAAAAAAAQAAAAACAACAAAACAQAAAAAAAQAAAAACBAAAAAACAAAAAAAAAQAAAAACBAAAAAACAAAAAAAIBQAAAAAABAAAAAACAAAAAAAIBAAAAAAABAAAABAKAAAAAAAIAAAAAAAABAAAABAIAAAAAAAIAAAAIBAABAAAABAIAAAAAAAIAAAAIBAABAAAABAAAAAAAAAIAAAAIBAAAAAAABAAAABAIAAIAAAAIAAAAAAAABAAAABAIAAAAAAAIAAAAABAABAAAABAIAAAAAAAIAAAAABAAAAAAABAAAAAAIAAIAAAAIBAAAAAAABAAAABAIAAAAAAAIAAAAAAAABAAAABAIAAAAAAAIAAAAABAABAAAABAIAAAAAAAIAAAAIBAAAAAAABAAAAAAIAAIAAAAIBAAAAAAABAAAAAAIEAAAAAAIAAAAAAAABAAAAAAIEAAAAAAIAAAAAAAAFAAAAAAIEAAAAAAIAAAAAAAgEAAAAAAAEAAAAAAIAAAAAAAgEAAAAAAAEAAAAEAgAAAAAAAgAAAAAAAAEAAAAAAgAAAAAAAgAAAAAAAAEAAAAEAAAAAAAAAgAAAAgAAAAAAAAEAAAAAAAAAgAAAAgEAAAAAAAEAAAAAAAAAgAAAAgAAAAAAAAEAAAAEAAAAAAAAAgAAAAAAAAEAAAAEAAAAAAAAAgAAAAAEAAEAAAAEAAAAAAAAAgAAAAgAAAAAAAAEAAAAAAAAAgAAAAgAAAAAAAAEAAAAAAAAAgAAAAgAAAAAAAAEAAAAEAAAAAAAAAgAAAAAAAAEAAAAEAAAAAAAAAgAAAAgAAAEAAAAEAAAAAAAAAgAAAAgAAAAAAAAEAAAAAAAQAgAAAAgAAAAAAAAEAAAAAAAQAAAAAAgAAAAAAAAEAAAAAAAQAAAAAAgAAAAAACAEAAAAAAAQAAAAAAgAAAAAACAAAAAAAAAQAAAAQAgAAAAAACAAAAAAAAAQAAAAQAAAAAAAACAAAACAAAAQAAAAQAAAAAAAACAAAACAAAAQAAAAQAAAAAAAACAAAACAAAAAAAAAQAAAAAAAACAAAACAAAAAAAAAQAAAAQAAAAAAAACAAAAAAAAAQAAAAQAAAAAAAACAAAACAAAAAAAAAQAAAAAAAACAAAACAAAAAAAAAQAAAAAAAACAAAACAAAAAAAAAQAAAAQAAAAAAAACAAAAAAAAAwAAAAQAAAAAAAACAAAACAAAAgAAAAQAAAAAAAACAAAACAAAAAAAAAQAAAAAAAAGAAAACAAAAAAAAAQAAAAAABAAAAAACAAAAAAAAAQAAAAAABAAAAAACAAAAAAAAAAAAAAAABAAAAAACAAAAAAAIAAAAAAAABAAAAAAAAAAAAAAIAAAAAAAABAAAAAAAAAAAAAAIAAAAAAAABAAAABAAAAAAAAAIAAAAAAAAAAAAABAAAAAAAAAIAAAAAAAAAAAAABAAAAAAAAAAAAAAIAAAAAAAABAAAABAAAAAAAAAIAAAAAAAABAAAAAAAAAAAAAAIAAAAAAAAAAAAABAAAAAAAAAIAAAAIAAAAAAAABAAAAAAAAAAAAAAIAAAAAAAABAAAAAAAAAAAAAAIAAAAAAAABAAAAAAAAAAAAABIAAAAAAAAAAAAABAAAAAAAAAIAAAAAAAAAAAAAJAAAAAAAAAAAAAAIAAAAAAAAJAAAAAAAAAAAAABAAAAAAAAABAAAAAAAEAAAAABIAAAAAAAAAAAAAAAAEAAAAAAIAAAAAAAAAAAAAAAAEAAAAAAIAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAgAAAAAAAAEAAAAAAAAAAAAAAgAAAAAAAAAAAAAEAAAAAAAAAgAAAAAAAAAAAAAEAAAAAAAAAgAAAAAAAAAAAAAEAAAAAAAAAAAAAAgAAAAAAAAEAAAAAAAAAAAAAAgAAAAAAAAEAAAAAAAAAAAAAAgAAAAAAAAAAAAAEAAAAAAAAAgAAAAAAAAAAAAAEAAAAAAAAAgAAAAgAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAAEAAAAAAAAAAAAAAgAAAAAAAAEAAAAEAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAAAEAAAAAAAAAgAAAAgAAAAAAAAEAAAAAAAAAAAAAAgAAAAAAAAEAAAAAAAAAAAAAAgAAAAAAAAEAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAQAAAAAAgAAAAAAAAAAAAAAAAQAAAAAAgAAAAAAAAAAAAAAIAQAAAAAAgAAAAAAAAAAAAAAAAQAAAAAAAAAAAAACAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAQAAAAQAAAAAAAACAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAACBAAAAIAAAAAAAAAIBAAIAAACBAAAAIQAABAQAAAIBAAJCAAAAAAAAJAAABAQAABIBAAJCAAAACAAgJSIABIQAABIAAgBKRAgICAEgJSAEBIQIkAAQAgBKRAgICAEgJQAEBISIkBAQAgJKQAgICAEhISAEBJSIkBBQAkBKQAgAKAEhJSAEhJSAEBIQAkJKQAgIKAEhJSAEhJSAEBJQIkJKQAgJKREhJKCEhJSAEBJSAkJKQAkJKQEhJaSEhJSAEBJSIkJKQAkJKQEhJaSEhJSAEhJSIkJKSAkJKQElJKQEhJSAkhJSAkJKSAkJKQElJaREhJSQEhJSAkpKSAkIKQElJaRElJSQkhJSAkpKSIkIKSElp6RElJSQkhJSAkpKSIkIKSElJ6RElJSQkhBSQkpOSckoKSElJaQElJSQkhFSQkpOSckoKSElI6SElJyQklFSQkpOSQkoKSElI6SElJySklNSQkpDSQkpKSElo6SElJySklNyQkpGSQkpKSUlp6SElIySklJSSkpHSQkpLSWlp7SEloaSUlNSSkpGaUkpPSUlp/SUlI7SklJaSkpOaWkpPaWlp7SUlI7S0lJ6SktPaWkpDaWlpfSUlJ7S0lJ6SktvaWkpHaWltfSUlp7S0lo6SktL6WkpPaWltfSUlt7S01oaSktraWktPaWltXSUltbS01p6Tktr6SktvaWltTScltbS0lp6Tktr6SgtvaWltfScltbSU1p6T0traS0traWltfSUltbSclp6S0traSktraWltPSWltbTUlp6S0tr6T0traeltPSWntbSe1p6T0tp6T0traentPSentLTe3paT09p6T0traentPSen9LTe3paT0/p6T09pef39LSen9LTe3pKz0/p+T29paf39LSen9LTe3pKz8/p6T29pef39LyentLze35KT+/paT09pef39JSe3/Lzen5Kz+/5OT0/5ef1/JSe3/Lzen7Kz+/5OT2/5+f1/Jyf3/Nzen7Oz+/5OT2/5+f1/Jyf3/Nzfn7Pz+v5PT+/5+f9/J6f1/N7fn7Pz/v5PT+v5/f8/J6f9/N7fl7P7+v5PT+v5/f8/J6f1/N6fl7P7/l5PT+v5/X8vJ7f9/N6fl7P7/l5P7+v5/X9vJ7f9/N+fl/P7/l5P7/v5/f9vJ/f9/N+ft/P7/l5P7/v5/f8vt/X9/N+ft/P7/t9v7/v5/X8vt/X9/N+f9/P6/l9v7/v5/38vp/X8/t/f8/P6/l9v+/n5/f+vp/X8/N6X8/P6/l5v//n5/X+np/X8/N6f8/P7/15v+/n5/X+3J/X8/N6f87P6/05P6/n5/X+np/X+3N/fs/P6/29P6/39/X8np/f8/t+fs/v6/k9v7/n9/38nt//83t+f8/v//k9v7/n9//8nt//8/t+f8/v+/k9v7/39/3+nt//+3t+f+/v//09v//39/3+3t//+/9+/+/v//39v//3///+/9//+/9///////3/v//////+/9///z+AAAAQAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=";var Jc="AAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAQABIAQgBICAgJACEhJASMhLAAEBZCQkBIChgJIQEgJAUMhIAVEFJCUkBICgkIASkgpAQEkJATEBACgkBICAkIASckYIQMgYgBMHQCBsDMAZggIQNg6IAMgIEBMBACDsBQABkAAQdkYAAcgLECM2BGDszIADgQYwdiZIgcmYkDcWHGjszMETgQc0d2xswMiZkDMGtkLsTMkZkXM0tm1sxMi6knMWsmrs3tk5iWN99m1s1s20tvcetvNsW9tviW19/mXt99ymtt86+vtO21v/v319723t9522tv9++vvP29v/P1V97u31/522tv7+uvvP2/vfL319/e+157+3t/52+vvb3/vbb299/O/157O/9/5+3vvb3/vbZ239/O3195O/9vZ+2uvZW/vfJ23t/O3995K39/5e2+vZW/v/Z23t7K2n97K39/5e28vZW1+/ZW3t7K2/17K2v/7628vZW1+/dW3v7K2/l7K2v37a28vZWz+/dW3u7KWfl7K2P37638nZWT83dWTs7bSvk7K2P3b628nbWV8ndWxs7LSPk7KyPn7qS8nJGXcndWZs7NSbk7Kytl7qTMnJPTcndWds7MSTk5Iyvn5qTMnJHTcnNWds7MaZk5Iy/l7qTsnJHTcndCVs7MSdk5Iyfn5oT8nJvTMnNGXs7MSdk5I6fn5oT8nLmTsnNmTs7NCfk5d6dn5oT8nJsTs3NGTs7MCfk5c6dn5ozcnpmT83NmTs7MCfk5M6dn58TcnpkT83NuTs/NCbk9N6fn58zcnJuTc3tuTs/NWbk9Nyfn59zcnpuTc3tuTs/Pqbk5Nyfn5tycnpvTcntuTs/Pqbk5Nyfn9tycnptTcnNuTs/NqTk9N6fm5tycnp9Tc3NuTs7NuTk9N6fn5tycnptTc3tuTs3NuTk5P6fm5NycnptTc3JuTs/NuTk5J6fm5tycnpNzc3JOTs/JqTk9N6fm5tycmpNzc3JOTs3NuTk9N6fm5pycnpNzc3puTs3NuTk1J6fm9tycmpNzc3pOTs3tuTk1J6fm9tycmptTc2pOTs3tuTk1J+fm9JycmpNzc2pOTs3tuTk1J+fm1Jycmptzc3pOTs3puDk1J+fm1JycmtNxc3pOzs2pOTk1J+dm1NycmtFxc2pOzs2pOTk1I+Nm1JycmlNzc2pOxs2puTktI+Pm1Jycm1Nzc2pOxs3oOTk1o+bm1JyMm1FzcmpGzsnpOTkxo+bk5JyMk1FzcmpGzc3pOTkzo+bkxIyMk9FzempGzcmJORkjo+bk1IyKk9Fzem5GzcmJGR0jI+f01IyKkxFzakZGz8mJGRUjI+f01IyakxEzKkZGzMmJGRUjI+bU3Iyak1MzKkZGzOmpORUnI+bUnJyckxMzKkZGzKk5ORUnJ+bUnJyY0xNyKkZOzKk5OTEnJ+ZUnJyYURNyak5OzKg5MTknJ+ZUjJyYUzNyYk5OzakZOTmjJuRUjJyYUzNiek5MzKkYMTGjJuTEnJyaU3NickZNyKkYMTGjZsTEnJyYUzFiYkZNyKkYMTGnZsTknJyQUzFiYk5NiIkYOSGnYsTEnJqQEzFiYkZNick5OSGnYsTEjJqSEzFiYk7NyMk5OSEnYsTEjJoSk3NySk7NyIkZNSEnYsTUjJqQk3NyQk7MiKkZMSEnZ8TUjJgRUzNyQkbOiKkZNSGjZ+SUjJgRUzNiQkbPiKkZMSGiZ+SUjJgRUzNiQkbPyCkZOSOm5sSEjJ4RUzNqQkTPyCkZPSOmZsSEnJ4RUzN6QkzNiAkZPSOmZvSEjJqRUzJqQkzNiAkZNSOmZNSEjJoREzJ6QkzN6AkZNSOmZPSEmJoREzJqQkzJqAkZNSOmZNSEmJrREzJqRkzJqAk5NSOmZNSEmJLREzJqTkzJqAkxNaOmZNSEmJJRU3JqTkzJqAkxJaOnZNScmJJRE3JqTk3JqAkxJaOmZNScmJJRE2JKTk3JqCkxJaOm5NSUmpJTE2JKTk3JqTkxJaOm5JSUmpJTE2JKTk3JqTkxJaemxJScmpJTU2JKTk2JqSk1JaekxJScmpJTc2JKTkHJKSk1JaemxJScmpJTc2pKTkmJKTklJaekxJScgpJTc0pKTkmJKTklJaek1JScghJTckpKRkmJKTklJafmlJScklJTckpKTkkpKTkFJabmtJSckhJTckpKTk0pKTkFJaaklJScklJSckpKTM0pKTkFJaaklJSMklJScgpKTM0pKTkFpaTklJSMmlJScgpKTEkpKTklpaTklJSYilNScgpKTU0pKRklpaTklJSYklNScgpKSUkpKREVpaTklJSaklNScgpKSckpKTEVpaTkFJSaklJSIgpKSckpKDUFp6TkFJSSmlJSImpKScEpKTUFp6TEFJSSglNSYgpKScEpKC0FpaRElJSSglNSagpOSYEpKCUFpaRklJSSglNQaipOSYkpKSUFpaRUFJSSAlNSSgpKScEoKSUFp6TUFJSSAlNSSgpKSakoKSUFpqSUFJySglNTSgpKSakoKSUFpqSUFJSSQlFTSgpMSakpKSUFpqSUFJCSUlFTSgpMSSkpKCUFp6SUFJCSUkFTSgpMSSkpICWlpqSUFJiSQlNBSgoMSSkpIDWlgqSUFJiSUlJAagoNCSkpICWlgoKUFJiSUlJAagoFSSkpMCWFpoLUFBgSUlJASgoFCSkpMCWlpILUFBoSUlJASgoFAakpMCSkpIKUFAqSUlJgSkpNAakpMCSkpICUFAoCUlJlSEhJAakpNCSlpIKUFAoCUlNhSEhJASkpFASkpMKQkAoCUlNpSEpJASkpFASkpsKQkJoCUlJoCEpNBSGpFBSkpuCQkJICUlIpCEhNBSEhFQSkpvAQkJoCQlIoCEhNASEhNQWkpNAQkJoCQlIqCEhNQSEgNQWEpFAQkJoCQlIqCkhJ4SEgNQWEpFAQkJqCQkBqCghJoSEgNQWEoFQQkJrCQkBqCAhJoSAgNQWEoFQUEJJCQkBqCghBoSAgNQWFoJQQEJJCQkBqCghBKSAgNIWEgNQQEIpCQkBqCgpBKSEgNIWEgNQUEIpCQEBoCgtBKSEgFIWEgNQUEIJSQEAoCgkBKSEgFIWEgNAUFoJSQkAoCgkBqSkgFIWEgFAUFgJSQkAoCgkBqSkgBKWAgFAUFgJSQkAoCgkBoSgkBKWEgFAUEgJSUkAICgkBoSgkBKSEgFAUEgJSQEAISgEBoSgsBKSAgFAUEgJCUFgISgkBoSgkBKSggBAUEgJCUFgISAEBoSgsBISAgBDUEgJCUUgISEEBISgkBISAkBCQAgJCUVgICAEBISgEBISEkBCQAgJCUUgICAEFISgFFISgkBCQgopCUEgICAlBISAFFISikBAQEgpCQEkoCAllISAlFYSikhAQEgpCQEooCAUhISAkFISAklAQEgpCQEooCEUlISAkFISAklAQAgpCQEoqCAUlISAkFISAlFAQgkpCQEgoCAEloSAkFIWClBQQAspCQEgoCAEloSAEFISCkFQQCkpCQUgoCAUpoSAElIWAlFAQCkpCQQgoCgUhqSAElIWCkFAQCkpCUQgoCwUpqSAElISCEFAUAkpCQQgoCwUpoSAElISCEFAQAkJCQQgoCQUhoSgElISCEFAUClJSQQgoCQUhoCAElISCEFAWClJSQQgoCUUhoCgElISCEFASCkJAQQgoCQUhoCgUpKSCAFASCkJAQQgoCQUBoCAUlKCCAFASikJAQQgoCQUBoCAVlKCCEFASigJAQSgoQQUBoCQUlYCCEFASCgJAQSgoQAUBoCQVFYCCUFAQCgJAQSoqQAUhoCAUBICCUFSACgJAQSoqAAUBoCAUBICCUFSACgJAQSooAAWBoAAVBICCUFQACgJAQSgIAAWBqAAVBICCVFAACgJAASgIAAWhqAAVBICCVFAACgJRASoIAAWhqAAUBIACVBAACgJRASoIAAWpqAAUBKICUBAAikJRASoIQAWooAAUBKICUBAACkJRASgIRAWoIAAUhKICVBAACkBBASgIRAWoIAAUhKICVBCIClBBASgIRQWgIAAVoKICUBCIClBBACgKRQWgIBAVgKICUBCIClBRACoARQWgKBAVoIICUBCKClBBICoABQWgIBAVoIIAUACKClBBICoABQGgIBAVoIIAVACKClBBICpABQWgABQVoIJAVAAKCkBBICpABQWgABQVgIJAVAQKCkABKCpARYWoABQUgIJAVISKCkABKCpARYWoCBUUgIJAVISKCkEBKCgARYWoCBQFgCJQVIAKClEBKChCBYGoCBUVgAJQVIAKClEBKCoCBYCoABUUggJQUIQKClEBKCpCBaCoABUUogJwUIQKCFERKCoCRaSgCBUUogJQVAQKCFEBKigGRaSgCBUQgiJQUAQKSFERKigEBaCgCBQRgiJQVAwKSEERKigEBaCoCBQQgiJUVAwKSEERKiAEBaCgGBQQgiJUUAwKyEERKCAEBaCgGBSQgiJUQAwKwEERKCAEBaCgGBSQgiJQQAgKSEExKCAEBaiAGBSQoiJQQAgKQFExKCAHBaiAGBSQgiJQQAwKQEExKCAFRaCAGBSRgmJQQAwKQAExKCAFRaiAEBSAg2JQQAoKUAExKCAFRaCAEBSAAmJQQAqKUAEhKCAFRaiAEBSAAmJUQIqKUAEhKAAFxaiAFBSBAmJQQAqKUAEhKAAFxKiAFBSBAkJQAAqKUAEhKAJFxKiAFBSBAkJQAAoKUQEpKAAHxKCAFBSBAkJUAA4IQQEpKgIFxKAAFBSAAlJUAIoIQQEpKAIFhKAAFBSCAlJQAAqIQQEoKAIFxKAAFBCCAlJQAAqIQQEoKAAFpKAAFBCCAlBQAAqIQQEoIAQFpKgAFBCDAlBQAAoIQQEoIAQFpKAAHBCCAlBQAApIQQEoIAQFoKAAFBCCAlBQCApIQQEoIAQFoKAAFBCCAlBACApAQQEoIAQFoKAAFJGCAlBACApAQREoIgQFoIAQFICCAlBACApAQQEoIAUFoIAQFICCIlBACApAQQEoAgUFoIAQFIGCIlBACApAASEoAgUFoIAQFICCAlAECgpAASEoAgVFoKAQFICCAlAECgpAASEoAgUFoEgUFIACQlAUCopAASEoAAUFoAgUFIACQlAECopAESkoAAUEoCgUFIACQlAECgpAESgoAEWEoCgUFIEiUlAAigpAUSgoAEWEoAAUFIEiUFAAighAUSgoAkWEoAAUFIEiUFAAighBUSgoAkWkoAAUEYCiUFAAighBESgoAkWhoAAUEYCiUFAEikhBASgqAkWhoAAUEYAiUFAEikpBASgiAEWhoAgUEYAiUFQEikJBASgiAEWgoAgUlYIiUEQEikJBASgiAEWgoAgUhYIiUEQAikJBESgqAUWgiAgUhYICUEQAikARESgqAUWgyggUhYIiUEQAikARESgKBUWgiAAUgQIiUFQCikARESgKBUWgiAAUgSIiUBQCikARESgKBUSgiAAcgSIiUBQCikARASgCRUSgqAQUgSIiUBQKiEARASgCRUSgKAQUgSIiUASKiEBRASgCRUSgKBQQgSIiUASKiEBRCCgCRUSgKBQRgSICUASKiMBRCCoCRUSgCBQRgaIAVASKiEBRKCICRUSgCBQRgaIQVASKiEARKCICRQGoCBQRgaIQVASKiEARKCICRQGoCBQRgSNQRASKilARKCICRSGoCBQRgSJQRASKAlARKCICRaGoCBQRoSJQRASKAlARKCJCRaCICBQFoSJQRASKQlARKCJCRaCICBQFoSJQBASKQBERKAJCRaCICBQFoCJQBISKQBERKApCRaCICBSFoiJQBISKQBERKApCRaAICBWBIiJQFISKQBEQKApCRaAICBWBIiJQFISKQBEQKAJFRKAICBWBIiBQFISKQBEQKgJFRKAICBWBIiBQBIyIQBEQKgJFQKAoCBGBIiBQBIqIQBEQKgJFQKAICBGBIiBUBIqAQBEQKgJFQKAIHBGBIiBUBIqAQBEQIgJFQKgIFBGBIiBUBIqAQBEwIgJFQKgIFAGBIiBUBIqAQBE4IgJFQKgIFAGBIiBEBIqAQBEoAgJFQKgIFAGBImBEBIqAUBEoAgJFQIgIFAGBImBEBIqAUBEoAgJFwIgIFAGBIlAEBIqAEBEoAgJFwIgIFAGhIlAEBIqAEBEoAgJFgAgIFAEhIlAEBIqAEREoAgJFoAgIFAEhIlAEBIqAERAoAkJEoAgIFAEjIlAEBIoAERAoAkJEoAgIFAEjIFAEhIpAERAoAkJEoAgIFAEiIFAEhIhAERAoAkZAoAgIFAEiIFAEhIhAERAoAkZAoAgIEYEiIFAAjIBAERAoAkRAoAAIEYEiIFAAjIBAERAgAkRAoAAIAYEiIFAAiIBAARAiAkVAoAAYAYECIEAEiIBAARAiAgVAoAAQAYECIEAEiIBAATACAgVAgAAQAYECIEQECoAAASACAgVAgAAQAYECIAQECoAAASAAAgRAiAgUAAECQAQECIAAASAAAgRACAAUAAEAQAAECIAAACAAAgTAAAAQAAEAQCAECIAAACAAAgSAAAgQAAEAQAAECIAAECAAAgCAAAgQAAEAQAAECAABACAAAgCAQAgQAAEAQAAECAABACAAAgCAAAgQAAIAQAAECAABECAAAgCAAAgQAAIAQAAEAAABECAABgCAAAgQAAIAQAAEAACBECAABACAAAgAAAIgQAAAAACBECAABACAAAgAAAIBQAAIAACBAAAABACAAAAAAAIBAAAIAAABEAAABAIAABAAAAIAAAAIAAABAAAABAIAABAAAAIAAAAIAAAAAAAABEIAABAAAAIAAAAIAAAAIAAABAAAABAIAAAAAAAIBAAAIAAABAAAABAIAABAAAAIAAAAIAAAAEAAABAAAABAAAAAgAAAIBAAAAAAABAAAABAAAAAgAAAIAAAAAAAABAAAABAIAAAgAAAIAAAAIAAABAAAQBAAAAAAAEAIAAAAIBAAAAAAABAAAAAAIEAAAAAAIAAAAAAAABAAAAABIEAAAAAAIAAAAAAAgFAAAAAAAEAAAAAAIAAAAAAAgEAAAAAAAEAAAAEAoAAAAAAAgAAAAAAAAEAAAAEAgAAAAAAAgAAAAgEAAAAAAAEAAAAAAAAAgAAAAgEAAAAAAAEAAAAEAAAAgAAAAgAAAAAAAAEAAAAAAAAAAAAAAgAAAAAAAAEAAAAEAAAAAAAAAgAAAAAAAAEAAAAEAAAAAAAAAgAAAAgAAAAAAAAEAAAAEAAAAgAAAAgAAAAAAAAEAAAAAAAAAAAAAAgAAAAAAAAMAAAAEAAAAAAAAAgAAAAgAAAAAAAAEAAAAAAAAAgAAAAgAAAAAAAAEAAAAAAAAAAAAAAgAAAAAAAAEAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAQAAAAAEgAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAgAAAAAAAAAAAAAAAAQAAAAAAAAAAAAACAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAACAAAAAAAAAAAAAAQAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAABAACAQAAAABAAQABCAECJCAEBISCkBIQAgBIRUgJCQEgJCCkBJSCkBJSQkBIRUkJKSEgJKCkhJSCkBJSUkhJRUkJKSkgJKCkhJSOkhJSckpJTUkJKQmkJKSklJaO0pJSe0tJTWlpKR2lpLT2lpbe0tJaO09JaWlpLz2lpLT2lpbe0tJae09N7WkpL7+lpPT2npff0lJ7e0/N6ekrP7+kpPb/l5/X8nJ/f83N+fs/P6/k9P6/n9/38np/X83p+Xs/v63l9v+/39/28n9f38/p+/+/r+Xk9P+/3//y83p/z83p+Xs/v+f09v+/n9/z+39//+3t//+/v//2/v//3/wAAAAAAAAAAAAAAAAAAAA==";var Vc=[[[-5957,-8004],[-5987,-8055],[-6016,-8100],[-6225,-8086],[-6449,-8092],[-6574,-8059],[-6574,-8055],[-6629,-8026],[-6404,-8029],[-6188,-8039],[-6114,-7998],[-6061,-7963],[-5957,-8004]],[[-15921,-7950],[-16113,-7963],[-16244,-7928],[-16303,-7893],[-16307,-7887],[-16371,-7860],[-16311,-7822],[-16124,-7838],[-16025,-7869],[-15948,-7905],[-15921,-7950]],[[-4515,-7805],[-4392,-7848],[-4349,-7909],[-4337,-7952],[-4333,-8003],[-4488,-8034],[-4651,-8059],[-4839,-8083],[-5048,-8103],[-5285,-8097],[-5416,-8063],[-5399,-8022],[-5185,-7995],[-5099,-7961],[-5037,-7918],[-4991,-7881],[-4931,-7846],[-4866,-7805],[-4815,-7805],[-4666,-7783],[-4515,-7805]],[[-12121,-7350],[-11992,-7366],[-11872,-7348],[-11929,-7383],[-12023,-7409],[-12162,-7401],[-12262,-7366],[-12241,-7332],[-12121,-7350]],[[-12556,-7348],[-12403,-7387],[-12462,-7383],[-12591,-7374],[-12728,-7346],[-12656,-7325],[-12556,-7348]],[[-9898,-7193],[-9788,-7207],[-9679,-7195],[-9620,-7252],[-9698,-7244],[-9820,-7248],[-9943,-7244],[-10078,-7250],[-10180,-7231],[-10233,-7189],[-10170,-7172],[-10043,-7186],[-9898,-7193]],[[-6845,-7096],[-6833,-7141],[-6851,-7180],[-6878,-7217],[-6996,-7231],[-7108,-7250],[-7239,-7248],[-7190,-7209],[-7308,-7223],[-7419,-7237],[-7495,-7207],[-7501,-7166],[-7391,-7127],[-7323,-7115],[-7207,-7119],[-7178,-7068],[-7172,-7031],[-7174,-6951],[-7117,-6904],[-7025,-6888],[-6972,-6925],[-6949,-6962],[-6906,-7007],[-6873,-7050],[-6845,-7096]],[[-18e3,-8471],[-17994,-8472],[-17906,-8414],[-17726,-8445],[-17714,-8442],[-17686,-8433],[-17652,-8423],[-17623,-8414],[-17608,-8410],[-17594,-8410],[-17583,-8412],[-17438,-8453],[-17312,-8412],[-17289,-8406],[-16995,-8388],[-16900,-8412],[-16853,-8424],[-16702,-8457],[-16418,-8483],[-16193,-8514],[-15807,-8537],[-15519,-8510],[-15094,-8530],[-14853,-8561],[-14589,-8531],[-14311,-8504],[-14289,-8457],[-14683,-8453],[-15006,-8430],[-15090,-8390],[-15359,-8369],[-15341,-8324],[-15304,-8283],[-15266,-8245],[-15286,-8204],[-15453,-8177],[-15529,-8141],[-15684,-8110],[-15441,-8116],[-15210,-8100],[-15065,-8134],[-14887,-8104],[-14722,-8067],[-14642,-8034],[-14677,-7993],[-14806,-7965],[-14953,-7936],[-15159,-7930],[-15339,-7916],[-15533,-7906],[-15598,-7869],[-15727,-7838],[-15805,-7803],[-15836,-7689],[-15787,-7699],[-15697,-7730],[-15533,-7720],[-15374,-7707],[-15292,-7750],[-15133,-7740],[-15e3,-7718],[-14875,-7691],[-14761,-7658],[-14611,-7648],[-14615,-7611],[-14649,-7573],[-14620,-7538],[-14491,-7520],[-14432,-7554],[-14279,-7534],[-14164,-7509],[-14021,-7507],[-13886,-7497],[-13751,-7473],[-13643,-7452],[-13522,-7430],[-13443,-7436],[-13375,-7444],[-13226,-7430],[-13092,-7448],[-12955,-7446],[-12824,-7432],[-12689,-7442],[-12540,-7452],[-12401,-7448],[-12256,-7450],[-12107,-7452],[-11970,-7448],[-11868,-7418],[-11747,-7403],[-11621,-7424],[-11502,-7407],[-11394,-7372],[-11330,-7403],[-11295,-7438],[-11230,-7471],[-11126,-7442],[-11007,-7479],[-10872,-7491],[-10756,-7518],[-10615,-7513],[-10487,-7495],[-10337,-7499],[-10202,-7513],[-10064,-7530],[-10012,-7487],[-10076,-7454],[-10125,-7418],[-10255,-7411],[-10311,-7373],[-10333,-7336],[-10368,-7262],[-10292,-7275],[-10161,-7281],[-10031,-7275],[-9914,-7291],[-9812,-7321],[-9769,-7356],[-9634,-7362],[-9504,-7348],[-9367,-7328],[-9244,-7317],[-9142,-7340],[-9009,-7332],[-8923,-7256],[-8842,-7301],[-8727,-7319],[-8601,-7309],[-8519,-7348],[-8388,-7352],[-8267,-7364],[-8147,-7385],[-8069,-7348],[-8030,-7313],[-7930,-7352],[-7792,-7342],[-7691,-7364],[-7622,-7397],[-7489,-7387],[-7385,-7366],[-7283,-7340],[-7162,-7326],[-7021,-7315],[-6894,-7301],[-6796,-7279],[-6737,-7248],[-6714,-7205],[-6725,-7164],[-6756,-7125],[-6792,-7085],[-6823,-7046],[-6849,-7011],[-6854,-6972],[-6845,-6932],[-6798,-6895],[-6759,-6854],[-6743,-6815],[-6762,-6772],[-6774,-6733],[-6725,-6688],[-6670,-6658],[-6606,-6621],[-6537,-6590],[-6457,-6560],[-6418,-6517],[-6363,-6490],[-6300,-6464],[-6204,-6458],[-6141,-6427],[-6071,-6407],[-5989,-6396],[-5916,-6370],[-5860,-6339],[-5781,-6327],[-5722,-6353],[-5760,-6386],[-5861,-6415],[-5905,-6437],[-5979,-6421],[-6061,-6431],[-6130,-6455],[-6202,-6480],[-6251,-6509],[-6265,-6548],[-6259,-6586],[-6212,-6619],[-6280,-6643],[-6374,-6650],[-6429,-6684],[-6488,-6715],[-6551,-6758],[-6567,-6795],[-6531,-6837],[-6478,-6868],[-6396,-6891],[-6320,-6923],[-6279,-6962],[-6257,-6999],[-6228,-7038],[-6181,-7072],[-6151,-7109],[-6138,-7201],[-6108,-7238],[-6100,-7277],[-6069,-7317],[-6083,-7370],[-6138,-7411],[-6196,-7444],[-6329,-7458],[-6374,-7493],[-6435,-7526],[-6586,-7563],[-6719,-7579],[-6845,-7601],[-6980,-7622],[-7060,-7664],[-7221,-7667],[-7397,-7664],[-7556,-7671],[-7724,-7671],[-7693,-7711],[-7540,-7728],[-7428,-7756],[-7365,-7791],[-7477,-7822],[-7650,-7812],[-7792,-7838],[-7799,-7879],[-7803,-7918],[-7685,-7951],[-7663,-7989],[-7536,-8026],[-7324,-8042],[-7144,-8069],[-7001,-8100],[-6819,-8132],[-6571,-8147],[-6325,-8175],[-6155,-8204],[-5969,-8238],[-5871,-8285],[-5822,-8322],[-5701,-8287],[-5536,-8257],[-5362,-8226],[-5154,-8200],[-4976,-8173],[-4727,-8171],[-4483,-8185],[-4281,-8208],[-4216,-8165],[-4077,-8136],[-3824,-8134],[-3626,-8112],[-3439,-8091],[-3231,-8077],[-3010,-8059],[-2855,-8034],[-2926,-7998],[-2968,-7963],[-2968,-7926],[-3162,-7930],[-3368,-7946],[-3564,-7946],[-3592,-7908],[-3578,-7834],[-3533,-7812],[-3390,-7789],[-3221,-7765],[-3100,-7736],[-2978,-7707],[-2888,-7667],[-2751,-7650],[-2616,-7636],[-2548,-7628],[-2393,-7624],[-2246,-7611],[-2122,-7591],[-2001,-7567],[-1891,-7544],[-1752,-7513],[-1664,-7479],[-1570,-7450],[-1541,-7411],[-1646,-7387],[-1611,-7346],[-1545,-7315],[-1441,-7295],[-1331,-7272],[-1229,-7240],[-1151,-7201],[-1102,-7154],[-1029,-7126],[-910,-7132],[-861,-7166],[-742,-7170],[-738,-7132],[-687,-7093],[-579,-7103],[-554,-7140],[-434,-7146],[-305,-7128],[-179,-7117],[-66,-7123],[-23,-7164],[87,-7131],[189,-7113],[302,-7099],[414,-7085],[516,-7062],[627,-7046],[714,-7025],[774,-6989],[849,-7015],[952,-7001],[1025,-7048],[1082,-7083],[1195,-7064],[1240,-7025],[1342,-6997],[1474,-7003],[1513,-7040],[1595,-7003],[1703,-6991],[1820,-6988],[1926,-6989],[2037,-7001],[2145,-7007],[2192,-7040],[2257,-7070],[2366,-7052],[2484,-7048],[2598,-7048],[2709,-7046],[2809,-7033],[2915,-7021],[3003,-6993],[3097,-6976],[3199,-6966],[3275,-6938],[3330,-6884],[3387,-6850],[3491,-6866],[3530,-6901],[3616,-6925],[3720,-6917],[3791,-6952],[3865,-6978],[3967,-6954],[4002,-6911],[4092,-6893],[4196,-6860],[4294,-6846],[4411,-6827],[4490,-6805],[4572,-6782],[4650,-6760],[4744,-6772],[4834,-6737],[4899,-6709],[4993,-6711],[5076,-6688],[5095,-6652],[5179,-6625],[5261,-6605],[5361,-6590],[5454,-6582],[5541,-6588],[5636,-6598],[5716,-6625],[5726,-6668],[5814,-6701],[5874,-6729],[5994,-6741],[6060,-6768],[6143,-6795],[6239,-6801],[6319,-6782],[6405,-6741],[6499,-6762],[6597,-6774],[6691,-6786],[6789,-6793],[6889,-6793],[6971,-6897],[6967,-6923],[6955,-6968],[6860,-6993],[6781,-7030],[6795,-7070],[6906,-7068],[6893,-7107],[6842,-7144],[6795,-7185],[6871,-7217],[6987,-7226],[7102,-7209],[7157,-7170],[7191,-7132],[7246,-7101],[7308,-7072],[7333,-7036],[7386,-6988],[7449,-6978],[7563,-6974],[7662,-6962],[7764,-6946],[7813,-6907],[7843,-6870],[7911,-6833],[8009,-6807],[8093,-6788],[8149,-6754],[8205,-6737],[8278,-6721],[8377,-6731],[8467,-6721],[8565,-6709],[8675,-6715],[8748,-6688],[8799,-6621],[8836,-6648],[8883,-6696],[8967,-6715],[9063,-6723],[9159,-6711],[9261,-6719],[9355,-6721],[9418,-6711],[9502,-6717],[9578,-6739],[9668,-6725],[9776,-6725],[9868,-6711],[9972,-6725],[10039,-6691],[10089,-6658],[10158,-6631],[10283,-6556],[10348,-6570],[10424,-6598],[10491,-6633],[10618,-6694],[10716,-6696],[10808,-6696],[10916,-6684],[11023,-6670],[11106,-6643],[11174,-6613],[11286,-6609],[11360,-6588],[11439,-6607],[11490,-6639],[11560,-6670],[11670,-6666],[11738,-6691],[11858,-6717],[11983,-6727],[12087,-6719],[12165,-6688],[12232,-6656],[12322,-6648],[12412,-6662],[12516,-6672],[12610,-6656],[12700,-6656],[12788,-6666],[12880,-6676],[12970,-6658],[13078,-6643],[13180,-6639],[13294,-6639],[13385,-6629],[13476,-6621],[13503,-6572],[13507,-6531],[13570,-6558],[13587,-6603],[13621,-6645],[13662,-6678],[13746,-6696],[13860,-6690],[13991,-6688],[14081,-6682],[14212,-6682],[14306,-6680],[14437,-6684],[14549,-6691],[14620,-6723],[14600,-6760],[14665,-6789],[14772,-6813],[14884,-6839],[15013,-6856],[15148,-6872],[15250,-6887],[15364,-6890],[15428,-6856],[15517,-6884],[15593,-6915],[15681,-6938],[15803,-6948],[15918,-6960],[15967,-6999],[16081,-7023],[16157,-7058],[16269,-7074],[16384,-7072],[16492,-7078],[16611,-7076],[16731,-7083],[16843,-7097],[16946,-7121],[17050,-7140],[17121,-7170],[17109,-7209],[17056,-7244],[17011,-7289],[16976,-7324],[16929,-7366],[16798,-7381],[16739,-7417],[16609,-7438],[16564,-7477],[16496,-7515],[16424,-7546],[16382,-7587],[16357,-7624],[16347,-7669],[16349,-7707],[16406,-7746],[16428,-7783],[16474,-7818],[16660,-7832],[16700,-7875],[16519,-7891],[16367,-7912],[16177,-7916],[16092,-7973],[16075,-8020],[16032,-8057],[15979,-8095],[16112,-8128],[16163,-8169],[16249,-8206],[16371,-8239],[16510,-8271],[16660,-8302],[16889,-8334],[16941,-8383],[17229,-8404],[17248,-8412],[17322,-8441],[17599,-8416],[17828,-8447],[-18e3,-8471]],[[-6775,-5385],[-6645,-5445],[-6505,-5470],[-6550,-5520],[-6645,-5525],[-6696,-5490],[-6729,-5530],[-6815,-5561],[-6923,-5550],[-6996,-5520],[-7101,-5505],[-7227,-5449],[-7328,-5396],[-7466,-5284],[-7384,-5305],[-7243,-5372],[-7111,-5407],[-7059,-5362],[-7027,-5293],[-6935,-5252],[-6863,-5264],[-6825,-5310],[-6775,-5385]],[[-5855,-5110],[-5775,-5155],[-5805,-5190],[-5940,-5220],[-5985,-5185],[-6070,-5230],[-6120,-5185],[-6e3,-5125],[-5915,-5150],[-5855,-5110]],[[7028,-4971],[6874,-4977],[6872,-4924],[6887,-4883],[6894,-4862],[6958,-4894],[7053,-4907],[7056,-4925],[7028,-4971]],[[14540,-4079],[14636,-4114],[14691,-4100],[14769,-4081],[14829,-4087],[14836,-4206],[14802,-4241],[14791,-4321],[14756,-4294],[14687,-4364],[14666,-4358],[14605,-4355],[14543,-4269],[14530,-4203],[14472,-4116],[14474,-4070],[14540,-4079]],[[17302,-4092],[17325,-4133],[17396,-4093],[17425,-4135],[17425,-4177],[17388,-4223],[17322,-4297],[17271,-4337],[17308,-4385],[17231,-4387],[17145,-4424],[17118,-4490],[17062,-4591],[16983,-4636],[16933,-4664],[16841,-4662],[16776,-4629],[16668,-4622],[16651,-4585],[16705,-4511],[16830,-4412],[16895,-4394],[16967,-4356],[17052,-4303],[17113,-4251],[17157,-4177],[17195,-4151],[17210,-4096],[17280,-4049],[17302,-4092]],[[17461,-3616],[17534,-3721],[17536,-3653],[17581,-3680],[17596,-3756],[17676,-3788],[17744,-3796],[17801,-3758],[17852,-3770],[17828,-3858],[17797,-3917],[17721,-3915],[17694,-3945],[17703,-3988],[17689,-4007],[17651,-4061],[17601,-4129],[17524,-4169],[17507,-4143],[17465,-4128],[17523,-4046],[17490,-3991],[17382,-3951],[17385,-3915],[17457,-3880],[17474,-3803],[17470,-3738],[17429,-3671],[17432,-3653],[17384,-3612],[17306,-3524],[17263,-3453],[17301,-3445],[17355,-3501],[17433,-3527],[17461,-3616]],[[16712,-2216],[16674,-2240],[16619,-2213],[16547,-2168],[16483,-2115],[16417,-2045],[16403,-2011],[16446,-2012],[16502,-2046],[16546,-2080],[16578,-2108],[16660,-2170],[16712,-2216]],[[17837,-1734],[17872,-1763],[17855,-1815],[17793,-1829],[17738,-1816],[17729,-1772],[17767,-1738],[17812,-1751],[17837,-1734]],[[-18e3,-1656],[17936,-1680],[17873,-1701],[17860,-1664],[17910,-1643],[17941,-1638],[-18e3,-1607],[-17979,-1602],[-17992,-1650],[-18e3,-1656]],[[16785,-1647],[16752,-1660],[16718,-1616],[16722,-1589],[16785,-1647]],[[16711,-1493],[16727,-1574],[16700,-1561],[16679,-1567],[16665,-1539],[16663,-1463],[16711,-1493]],[[5006,-1356],[5022,-1476],[5048,-1523],[5038,-1571],[5020,-1600],[4986,-1541],[4967,-1571],[4986,-1645],[4978,-1687],[4950,-1711],[4943,-1795],[4904,-1912],[4855,-2050],[4793,-2239],[4755,-2378],[4710,-2494],[4628,-2518],[4541,-2560],[4483,-2535],[4404,-2499],[4376,-2446],[4370,-2357],[4335,-2278],[4325,-2206],[4343,-2134],[4389,-2116],[4390,-2083],[4438,-2007],[4447,-1944],[4423,-1896],[4404,-1833],[4396,-1741],[4431,-1685],[4445,-1622],[4494,-1618],[4550,-1597],[4587,-1579],[4631,-1578],[4688,-1521],[4771,-1459],[4800,-1409],[4787,-1366],[4829,-1378],[4884,-1309],[4887,-1249],[4920,-1204],[4954,-1247],[4981,-1290],[5006,-1356]],[[14356,-1376],[14392,-1455],[14456,-1417],[14490,-1459],[14537,-1499],[14527,-1543],[14549,-1629],[14564,-1678],[14589,-1691],[14616,-1776],[14606,-1828],[14639,-1896],[14747,-1948],[14818,-1996],[14885,-2039],[14872,-2063],[14929,-2126],[14968,-2234],[15008,-2212],[15048,-2256],[15073,-2240],[15090,-2346],[15161,-2408],[15207,-2446],[15286,-2527],[15314,-2607],[15316,-2664],[15309,-2726],[15357,-2811],[15351,-2899],[15334,-2946],[15307,-3035],[15309,-3092],[15289,-3164],[15245,-3255],[15171,-3304],[15134,-3382],[15101,-3431],[15071,-3517],[15033,-3567],[15008,-3642],[14995,-3711],[15e3,-3743],[14942,-3777],[14831,-3781],[14738,-3822],[14692,-3861],[14632,-3904],[14549,-3859],[14488,-3842],[14503,-3790],[14449,-3809],[14361,-3881],[14275,-3854],[14218,-3838],[14161,-3831],[14064,-3802],[13999,-3740],[13981,-3664],[13958,-3614],[13908,-3573],[13812,-3561],[13845,-3513],[13821,-3439],[13772,-3508],[13683,-3526],[13735,-3471],[13751,-3413],[13789,-3364],[13781,-3290],[13700,-3375],[13637,-3409],[13599,-3489],[13521,-3448],[13524,-3395],[13461,-3322],[13409,-3285],[13427,-3262],[13299,-3201],[13229,-3198],[13133,-3150],[12953,-3159],[12824,-3195],[12710,-3228],[12615,-3222],[12509,-3273],[12422,-3296],[12403,-3348],[12366,-3389],[12281,-3391],[12218,-3400],[12130,-3382],[12058,-3393],[11989,-3398],[11930,-3451],[11901,-3446],[11850,-3475],[11803,-3506],[11729,-3503],[11662,-3503],[11556,-3439],[11503,-3420],[11505,-3362],[11554,-3349],[11571,-3326],[11568,-3290],[11580,-3221],[11569,-3161],[11516,-3060],[11500,-3003],[11504,-2946],[11464,-2881],[11462,-2852],[11417,-2812],[11405,-2733],[11348,-2654],[11334,-2612],[11378,-2655],[11344,-2562],[11394,-2591],[11423,-2630],[11422,-2579],[11372,-2500],[11363,-2468],[11339,-2438],[11350,-2381],[11371,-2356],[11384,-2306],[11374,-2247],[11415,-2176],[11422,-2252],[11465,-2183],[11546,-2149],[11595,-2107],[11671,-2070],[11716,-2062],[11744,-2075],[11823,-2037],[11884,-2026],[11899,-2004],[11925,-1995],[11980,-1998],[12086,-1968],[12140,-1924],[12165,-1871],[12224,-1820],[12229,-1780],[12231,-1726],[12301,-1641],[12343,-1727],[12386,-1707],[12350,-1660],[12382,-1611],[12426,-1633],[12438,-1557],[12493,-1508],[12517,-1468],[12567,-1451],[12569,-1423],[12613,-1435],[12614,-1410],[12658,-1395],[12707,-1382],[12780,-1428],[12836,-1487],[12898,-1488],[12962,-1497],[12941,-1442],[12989,-1362],[13034,-1336],[13018,-1311],[13062,-1254],[13122,-1218],[13173,-1230],[13258,-1211],[13256,-1160],[13182,-1127],[13236,-1113],[13302,-1138],[13355,-1179],[13439,-1204],[13468,-1194],[13530,-1225],[13588,-1196],[13626,-1205],[13649,-1186],[13695,-1235],[13668,-1289],[13631,-1329],[13596,-1332],[13608,-1372],[13578,-1422],[13543,-1472],[13550,-1500],[13630,-1555],[13707,-1587],[13758,-1622],[13830,-1681],[13859,-1681],[13911,-1706],[13926,-1737],[14022,-1771],[14087,-1737],[14107,-1683],[14127,-1639],[14140,-1584],[14170,-1504],[14156,-1456],[14163,-1427],[14152,-1370],[14165,-1294],[14184,-1274],[14169,-1241],[14193,-1188],[14212,-1133],[14214,-1104],[14252,-1067],[14280,-1116],[14287,-1178],[14312,-1190],[14316,-1233],[14352,-1283],[14360,-1340],[14356,-1376]],[[16212,-1048],[16240,-1083],[16170,-1082],[16132,-1021],[16192,-1045],[16212,-1048]],[[12071,-1024],[12029,-1026],[11897,-956],[11990,-936],[12043,-967],[12078,-997],[12071,-1024]],[[16085,-987],[16046,-990],[15985,-979],[15964,-964],[15970,-924],[16036,-940],[16069,-961],[16085,-987]],[[16168,-960],[16153,-978],[16079,-892],[16058,-832],[16092,-832],[16128,-912],[16168,-960]],[[12444,-1014],[12358,-1036],[12346,-1024],[12355,-990],[12398,-929],[12497,-889],[12509,-866],[12595,-843],[12664,-840],[12696,-827],[12734,-840],[12697,-867],[12593,-911],[12509,-939],[12444,-1014]],[[11790,-809],[11826,-836],[11888,-828],[11913,-871],[11797,-891],[11728,-904],[11674,-903],[11708,-846],[11763,-845],[11790,-809]],[[12290,-809],[12276,-865],[12125,-893],[11992,-881],[11992,-845],[12071,-824],[12134,-854],[12201,-846],[12290,-809]],[[15988,-834],[15992,-854],[15913,-811],[15859,-775],[15821,-742],[15836,-732],[15882,-756],[15964,-802],[15988,-834]],[[15754,-735],[15734,-740],[15690,-718],[15649,-677],[15654,-660],[15714,-702],[15754,-735]],[[10862,-678],[11054,-688],[11076,-646],[11261,-695],[11298,-759],[11448,-778],[11571,-837],[11457,-875],[11346,-835],[11256,-838],[11152,-830],[11059,-812],[10943,-774],[10869,-764],[10828,-777],[10645,-736],[10628,-693],[10536,-685],[10605,-590],[10726,-596],[10807,-635],[10849,-642],[10862,-678]],[[13473,-621],[13421,-689],[13411,-614],[13429,-578],[13450,-544],[13473,-574],[13473,-621]],[[15588,-682],[15560,-692],[15517,-654],[15473,-590],[15452,-514],[15465,-504],[15476,-534],[15506,-557],[15555,-620],[15602,-654],[15588,-682]],[[15198,-548],[15146,-556],[15130,-584],[15075,-608],[15024,-632],[14971,-632],[14889,-603],[14832,-575],[14840,-544],[14930,-558],[14985,-551],[15e3,-503],[15014,-500],[15024,-553],[15081,-546],[15109,-511],[15165,-476],[15154,-417],[15214,-415],[15234,-431],[15232,-487],[15198,-548]],[[12725,-346],[12687,-379],[12618,-361],[12599,-318],[12700,-313],[12725,-346]],[[13047,-309],[13083,-386],[12999,-345],[12916,-336],[12859,-343],[12790,-339],[12813,-284],[12937,-280],[13047,-309]],[[15314,-450],[15283,-477],[15264,-418],[15241,-379],[15195,-346],[15138,-304],[15066,-274],[15094,-250],[15148,-278],[15182,-300],[15224,-324],[15264,-366],[15302,-398],[15314,-450]],[[13414,-115],[13442,-277],[13546,-337],[13629,-231],[13744,-170],[13833,-170],[13919,-205],[13993,-241],[14100,-260],[14274,-329],[14458,-386],[14527,-437],[14583,-488],[14598,-547],[14765,-608],[14789,-661],[14697,-672],[14719,-739],[14809,-804],[14873,-911],[14931,-907],[14927,-951],[15004,-968],[14974,-987],[15080,-1029],[15069,-1058],[15003,-1065],[14978,-1039],[14892,-1028],[14791,-1013],[14714,-949],[14657,-894],[14605,-807],[14474,-763],[14390,-792],[14329,-825],[14341,-898],[14263,-933],[14207,-916],[14103,-912],[14014,-830],[13913,-810],[13888,-838],[13761,-841],[13804,-760],[13867,-732],[13841,-623],[13793,-539],[13599,-455],[13517,-446],[13366,-354],[13337,-402],[13298,-411],[13276,-375],[13275,-331],[13199,-282],[13307,-246],[13378,-248],[13370,-221],[13223,-221],[13184,-162],[13094,-143],[13052,-94],[13187,-70],[13238,-37],[13398,-78],[13414,-115]],[[12524,142],[12444,43],[12368,24],[12272,43],[12106,38],[12018,24],[12004,-52],[12093,-141],[12147,-96],[12334,-62],[12326,-108],[12282,-93],[12239,-152],[12151,-191],[12245,-319],[12227,-353],[12317,-468],[12316,-534],[12263,-563],[12224,-528],[12272,-446],[12174,-485],[12149,-457],[12162,-419],[12090,-360],[12097,-263],[12030,-293],[12039,-410],[12043,-553],[11980,-567],[11937,-538],[11965,-446],[11950,-349],[11908,-349],[11877,-280],[11918,-215],[11932,-135],[11983,15],[12003,57],[12089,131],[12167,101],[12293,88],[12408,92],[12507,164],[12524,142]],[[12869,113],[12863,26],[12812,36],[12797,-25],[12838,-78],[12810,-90],[12770,-27],[12740,101],[12760,181],[12793,217],[12800,163],[12860,154],[12869,113]],[[10582,-585],[10471,-587],[10387,-504],[10258,-422],[10216,-361],[10140,-280],[10090,-205],[10014,-65],[9926,18],[9897,104],[9860,182],[9770,245],[9718,331],[9643,387],[9538,497],[9529,548],[9594,544],[9748,525],[9837,427],[9914,359],[9969,317],[10064,210],[10166,208],[10250,140],[10308,56],[10384,10],[10344,-71],[10401,-106],[10437,-108],[10454,-178],[10489,-234],[10562,-243],[10611,-306],[10586,-431],[10582,-585]],[[11787,183],[11900,90],[11781,78],[11748,10],[11752,-80],[11656,-149],[11653,-248],[11615,-401],[11600,-366],[11486,-411],[11447,-350],[11376,-344],[11326,-312],[11207,-348],[11170,-300],[11105,-305],[11022,-293],[11007,-159],[10957,-131],[10909,-46],[10895,42],[10907,134],[10966,201],[11040,166],[11117,185],[11137,270],[11180,289],[11300,310],[11371,389],[11421,453],[11460,490],[11545,545],[11622,614],[11673,692],[11713,693],[11764,642],[11769,599],[11835,571],[11918,541],[11911,502],[11844,497],[11862,448],[11788,414],[11731,324],[11805,229],[11787,183]],[[12638,841],[12648,775],[12654,719],[12620,627],[12583,729],[12536,679],[12568,605],[12540,558],[12422,616],[12394,689],[12424,736],[12361,783],[12330,742],[12282,746],[12209,690],[12192,719],[12231,804],[12294,832],[12349,869],[12384,824],[12460,851],[12476,896],[12547,899],[12541,976],[12622,929],[12631,878],[12638,841]],[[8122,620],[8035,597],[7987,676],[7970,820],[8015,982],[8084,927],[8131,856],[8179,752],[8164,648],[8122,620]],[[-6094,1011],[-6177,1e3],[-6195,1009],[-6166,1037],[-6168,1076],[-6111,1089],[-6090,1085],[-6094,1011]],[[12398,1028],[12362,995],[12331,932],[12300,902],[12238,971],[12259,998],[12284,1026],[12295,1088],[12350,1094],[12334,1027],[12408,1123],[12398,1028]],[[11850,932],[11718,837],[11767,907],[11839,968],[11899,1038],[11951,1137],[11969,1055],[11903,1e3],[11850,932]],[[12188,1189],[12248,1158],[12312,1158],[12310,1117],[12264,1074],[12200,1044],[12197,1091],[12204,1142],[12188,1189]],[[12550,1216],[12578,1105],[12501,1131],[12503,1098],[12528,1036],[12480,1013],[12476,1084],[12446,1089],[12430,1149],[12489,1142],[12488,1179],[12427,1256],[12523,1254],[12550,1216]],[[12153,1307],[12126,1221],[12083,1270],[12032,1347],[12118,1343],[12153,1307]],[[12132,1850],[12194,1822],[12224,1848],[12234,1822],[12217,1781],[12251,1709],[12225,1626],[12166,1593],[12151,1513],[12173,1433],[12226,1422],[12270,1434],[12395,1378],[12385,1324],[12418,1300],[12408,1254],[12330,1303],[12293,1355],[12267,1319],[12204,1378],[12113,1364],[12063,1386],[12068,1427],[12099,1453],[12069,1476],[12056,1440],[12007,1497],[11992,1541],[11988,1636],[12029,1603],[12039,1760],[12071,1851],[12132,1850]],[[-6559,1823],[-6585,1798],[-6660,1798],[-6719,1795],[-6724,1837],[-6710,1852],[-6628,1852],[-6577,1843],[-6559,1823]],[[-7690,1787],[-7720,1770],[-7777,1786],[-7834,1823],[-7822,1845],[-7780,1852],[-7757,1849],[-7689,1840],[-7637,1816],[-7620,1789],[-7690,1787]],[[-7258,1987],[-7171,1971],[-7159,1988],[-7081,1988],[-7021,1962],[-6995,1965],[-6977,1929],[-6922,1931],[-6926,1901],[-6881,1898],[-6832,1861],[-6869,1821],[-6917,1842],[-6962,1838],[-6995,1843],[-7013,1825],[-7052,1818],[-7067,1843],[-7100,1828],[-7140,1760],[-7166,1776],[-7171,1804],[-7237,1821],[-7284,1814],[-7345,1822],[-7392,1803],[-7446,1834],[-7437,1866],[-7345,1853],[-7269,1845],[-7233,1867],[-7279,1910],[-7278,1948],[-7341,1964],[-7319,1992],[-7258,1987]],[[11034,1868],[10948,1820],[10865,1851],[10863,1937],[10912,1982],[11021,2010],[11079,2008],[11101,1970],[11057,1926],[11034,1868]],[[-15554,1908],[-15569,1892],[-15594,1906],[-15591,1934],[-15607,1970],[-15602,1981],[-15585,1998],[-15592,2017],[-15586,2027],[-15579,2025],[-15540,2008],[-15522,1999],[-15506,1986],[-15481,1951],[-15483,1945],[-15522,1924],[-15554,1908]],[[-15608,2064],[-15642,2057],[-15659,2078],[-15670,2086],[-15671,2093],[-15661,2101],[-15626,2092],[-15599,2076],[-15608,2064]],[[-15676,2118],[-15679,2107],[-15733,2110],[-15725,2122],[-15676,2118]],[[-15765,2132],[-15771,2126],[-15778,2128],[-15813,2131],[-15825,2154],[-15829,2158],[-15803,2172],[-15794,2165],[-15765,2132]],[[-15935,2198],[-15947,2188],[-15980,2206],[-15975,2214],[-15959,2224],[-15936,2222],[-15935,2198]],[[-7968,2277],[-7928,2240],[-7835,2251],[-7799,2228],[-7715,2166],[-7652,2121],[-7619,2122],[-7560,2102],[-7567,2073],[-7493,2069],[-7418,2028],[-7430,2005],[-7496,1992],[-7563,1987],[-7632,1995],[-7776,1986],[-7709,2041],[-7749,2067],[-7814,2074],[-7848,2103],[-7872,2160],[-7929,2156],[-8022,2183],[-8052,2204],[-8182,2219],[-8217,2239],[-8179,2264],[-8278,2269],[-8349,2217],[-8391,2215],[-8405,2191],[-8455,2180],[-8497,2190],[-8445,2221],[-8423,2257],[-8378,2279],[-8327,2298],[-8251,2308],[-8227,2319],[-8141,2312],[-8062,2311],[-7968,2277]],[[-7754,2376],[-7778,2371],[-7803,2429],[-7841,2457],[-7819,2521],[-7789,2517],[-7754,2434],[-7754,2376]],[[12118,2279],[12075,2197],[12022,2281],[12011,2356],[12069,2454],[12150,2530],[12195,2500],[12178,2439],[12118,2279]],[[-7782,2658],[-7891,2642],[-7898,2679],[-7851,2687],[-7785,2684],[-7782,2658]],[[-7700,2659],[-7717,2588],[-7736,2601],[-7734,2653],[-7779,2693],[-7779,2704],[-7700,2659]],[[13464,3415],[13477,3381],[13420,3320],[13379,3352],[13328,3329],[13302,3270],[13236,3299],[13237,3346],[13293,3406],[13349,3394],[13391,3436],[13464,3415]],[[3458,3567],[3390,3525],[3398,3506],[3400,3498],[3298,3457],[3249,3470],[3226,3510],[3273,3514],[3280,3514],[3295,3539],[3367,3537],[3458,3567]],[[2370,3571],[2425,3537],[2503,3543],[2577,3535],[2575,3518],[2629,3530],[2616,3500],[2472,3492],[2473,3509],[2351,3528],[2370,3571]],[[1552,3823],[1516,3744],[1531,3713],[1510,3662],[1433,3700],[1383,3710],[1243,3761],[1257,3813],[1374,3804],[1476,3814],[1552,3823]],[[921,4121],[981,4050],[967,3918],[921,3924],[881,3891],[843,3917],[839,4038],[816,4095],[871,4090],[921,4121]],[[14098,3714],[14060,3634],[14077,3584],[14025,3514],[13897,3467],[13722,3461],[13579,3346],[13512,3385],[13508,3460],[13334,3438],[13216,3390],[13099,3389],[13200,3315],[13133,3145],[13069,3103],[13020,3142],[13045,3232],[12982,3261],[12941,3330],[13036,3360],[13088,3423],[13189,3475],[13262,3543],[13461,3573],[13568,3553],[13672,3730],[13739,3683],[13886,3783],[13943,3822],[14005,3944],[13988,4056],[14031,4120],[14137,4138],[14192,3999],[14188,3918],[14096,3817],[14098,3714]],[[956,4215],[923,4138],[878,4158],[854,4226],[875,4263],[939,4301],[956,4215]],[[14391,4417],[14461,4396],[14532,4438],[14554,4326],[14406,4299],[14318,4199],[14161,4268],[14107,4159],[13996,4157],[13982,4256],[14031,4333],[14138,4339],[14167,4477],[14197,4555],[14314,4451],[14391,4417]],[[-6366,4655],[-6294,4642],[-6201,4644],[-6251,4603],[-6287,4597],[-6414,4639],[-6439,4673],[-6401,4704],[-6366,4655]],[[-6181,4911],[-6229,4909],[-6359,4940],[-6452,4987],[-6417,4996],[-6286,4971],[-6184,4929],[-6181,4911]],[[-12351,4851],[-12401,4837],[-12565,4883],[-12596,4918],[-12685,4953],[-12703,4981],[-12806,5e3],[-12844,5054],[-12836,5077],[-12731,5055],[-12669,5040],[-12575,5029],[-12542,4995],[-12492,4948],[-12392,4906],[-12351,4851]],[[-5613,5069],[-5680,4981],[-5614,5015],[-5547,4994],[-5582,4959],[-5493,4931],[-5447,4956],[-5348,4925],[-5379,4852],[-5309,4869],[-5296,4816],[-5265,4754],[-5307,4666],[-5352,4662],[-5418,4681],[-5396,4763],[-5424,4775],[-5540,4688],[-5600,4692],[-5529,4739],[-5625,4763],[-5733,4757],[-5927,4760],[-5942,4790],[-5880,4825],[-5923,4852],[-5839,4913],[-5736,5072],[-5674,5129],[-5587,5163],[-5541,5159],[-5560,5132],[-5613,5069]],[[-13271,5404],[-13175,5412],[-13205,5298],[-13118,5218],[-13158,5218],[-13218,5264],[-13255,5310],[-13306,5341],[-13324,5385],[-13318,5417],[-13271,5404]],[[14365,5075],[14465,4898],[14318,4931],[14256,4786],[14354,4684],[14351,4614],[14275,4674],[14209,4597],[14191,4681],[14202,4778],[14190,4886],[14213,4961],[14218,5095],[14159,5194],[14168,5330],[14261,5376],[14221,5423],[14265,5437],[14292,5370],[14326,5274],[14324,5176],[14365,5075]],[[-679,5226],[-856,5167],[-998,5182],[-917,5286],[-969,5388],[-833,5467],[-757,5513],[-673,5517],[-566,5456],[-620,5387],[-603,5315],[-679,5226]],[[1269,5561],[1209,5480],[1104,5536],[1090,5578],[1237,5611],[1269,5561]],[[-15301,5712],[-15400,5674],[-15452,5699],[-15467,5746],[-15376,5782],[-15323,5797],[-15256,5790],[-15214,5759],[-15301,5712]],[[-300,5863],[-407,5755],[-305,5769],[-196,5768],[-222,5687],[-312,5597],[-209,5591],[-111,5462],[-43,5446],[19,5332],[47,5293],[168,5274],[156,5210],[105,5181],[145,5129],[55,5077],[-79,5078],[-249,5050],[-296,5070],[-362,5023],[-454,5034],[-524,4996],[-578,5016],[-431,5121],[-341,5143],[-498,5159],[-527,5199],[-422,5230],[-477,5284],[-458,5350],[-309,5340],[-295,5398],[-363,5461],[-484,5479],[-508,5506],[-472,5551],[-505,5578],[-559,5531],[-565,5627],[-615,5678],[-579,5782],[-501,5863],[-421,5855],[-300,5863]],[[-16558,5991],[-16619,5975],[-16685,5994],[-16745,6021],[-16647,6038],[-16568,6029],[-16558,5991]],[[-7927,6216],[-7966,6163],[-8010,6172],[-8036,6202],[-8032,6209],[-7993,6238],[-7952,6236],[-7927,6216]],[[-8190,6271],[-8307,6216],[-8377,6218],[-8399,6245],[-8325,6291],[-8188,6290],[-8190,6271]],[[-17173,6378],[-17112,6359],[-17049,6369],[-16968,6343],[-16869,6330],[-16877,6319],[-16953,6298],[-17029,6319],[-17067,6338],[-17155,6332],[-17179,6341],[-17173,6378]],[[-8516,6566],[-8498,6522],[-8446,6537],[-8388,6511],[-8279,6477],[-8164,6445],[-8155,6398],[-8082,6406],[-8010,6373],[-8099,6341],[-8255,6365],[-8311,6410],[-8410,6357],[-8552,6305],[-8587,6364],[-8722,6354],[-8635,6404],[-8623,6482],[-8588,6574],[-8516,6566]],[[-1451,6646],[-1474,6581],[-1361,6513],[-1491,6436],[-1779,6368],[-1866,6350],[-1997,6364],[-2276,6396],[-2178,6440],[-2396,6489],[-2219,6508],[-2223,6538],[-2433,6561],[-2365,6626],[-2213,6641],[-2058,6573],[-1906,6628],[-1780,6599],[-1617,6653],[-1451,6646]],[[-7587,6715],[-7699,6710],[-7724,6759],[-7681,6815],[-7589,6829],[-7511,6801],[-7510,6758],[-7522,6744],[-7587,6715]],[[-9565,6911],[-9627,6876],[-9762,6906],[-9843,6895],[-9980,6940],[-9892,6971],[-9822,7014],[-9716,6986],[-9656,6968],[-9626,6949],[-9565,6911]],[[-18e3,7152],[18e3,7083],[17890,7078],[17873,7110],[-18e3,7152],[-17987,7156],[-17902,7156],[-17758,7127],[-17766,7113],[-17869,7089],[-18e3,7083],[-18e3,7152]],[[-9055,6950],[-9055,6847],[-8921,6926],[-8802,6862],[-8832,6787],[-8735,6720],[-8631,6792],[-8558,6878],[-8552,6988],[-8410,6981],[-8262,6966],[-8128,6916],[-8122,6867],[-8196,6813],[-8126,6760],[-8139,6711],[-8335,6641],[-8474,6626],[-8577,6656],[-8607,6606],[-8703,6521],[-8732,6478],[-8848,6410],[-8991,6403],[-9070,6361],[-9077,6296],[-9193,6284],[-9316,6202],[-9424,6090],[-9463,6011],[-9468,5895],[-9321,5878],[-9276,5785],[-9230,5709],[-9090,5729],[-8904,5685],[-8804,5647],[-8732,5600],[-8607,5572],[-8501,5530],[-8336,5525],[-8227,5515],[-8244,5428],[-8213,5328],[-8140,5216],[-7991,5121],[-7914,5153],[-7860,5256],[-7912,5414],[-7983,5467],[-7823,5514],[-7710,5584],[-7654,5653],[-7662,5720],[-7730,5805],[-7852,5881],[-7734,5985],[-7777,6076],[-7811,6232],[-7741,6255],[-7570,6228],[-7467,6218],[-7384,6244],[-7291,6211],[-7168,6153],[-7137,6114],[-6959,6106],[-6962,6022],[-6929,5896],[-6837,5880],[-6765,5821],[-6620,5877],[-6525,5987],[-6458,6034],[-6381,5944],[-6250,5817],[-6140,5697],[-6180,5634],[-6047,5578],[-5957,5520],[-5798,5495],[-5733,5463],[-5694,5378],[-5616,5365],[-5576,5327],[-5568,5215],[-5641,5177],[-5713,5142],[-5878,5107],[-6003,5024],[-6172,5008],[-6386,5029],[-6536,5030],[-6640,5023],[-6724,4951],[-6851,4907],[-6995,4774],[-7111,4682],[-7026,4699],[-6865,4830],[-6655,4913],[-6505,4923],[-6417,4874],[-6512,4807],[-6480,4699],[-6447,4624],[-6317,4574],[-6152,4588],[-6052,4701],[-6045,4628],[-5980,4592],[-6104,4526],[-6325,4467],[-6425,4427],[-6536,4355],[-6612,4362],[-6616,4447],[-6442,4529],[-6603,4526],[-6714,4514],[-6697,4481],[-6803,4433],[-6906,4398],[-7012,4368],[-7069,4303],[-7081,4286],[-7083,4233],[-7049,4181],[-7008,4178],[-7018,4215],[-6989,4192],[-6996,4164],[-7064,4148],[-7112,4150],[-7186,4132],[-7229,4127],[-7288,4122],[-7371,4093],[-7224,4112],[-7194,4093],[-7335,4063],[-7398,4063],[-7395,4075],[-7426,4047],[-7396,4043],[-7418,3971],[-7491,3894],[-7498,3920],[-7520,3925],[-7553,3950],[-7532,3896],[-7508,3878],[-7506,3840],[-7538,3802],[-7594,3722],[-7603,3726],[-7572,3794],[-7623,3832],[-7635,3915],[-7654,3872],[-7633,3808],[-7696,3823],[-7630,3792],[-7626,3697],[-7597,3690],[-7587,3655],[-7573,3555],[-7636,3481],[-7740,3451],[-7805,3393],[-7855,3386],[-7906,3349],[-7920,3316],[-8030,3251],[-8087,3203],[-8134,3144],[-8149,3073],[-8131,3004],[-8098,2918],[-8053,2847],[-8053,2804],[-8006,2688],[-8009,2621],[-8013,2582],[-8038,2521],[-8068,2508],[-8117,2520],[-8133,2564],[-8171,2587],[-8224,2673],[-8271,2749],[-8286,2789],[-8265,2855],[-8293,2910],[-8371,2994],[-8410,3009],[-8511,2964],[-8529,2969],[-8577,3015],[-8640,3040],[-8753,3027],[-8842,3039],[-8918,3032],[-8961,3018],[-8941,2989],[-8943,2949],[-8922,2929],[-8941,2916],[-8978,2931],[-9015,2912],[-9088,2915],[-9163,2968],[-9250,2955],[-9322,2978],[-9385,2971],[-9469,2948],[-9560,2874],[-9659,2831],[-9714,2783],[-9737,2738],[-9738,2669],[-9733,2621],[-9714,2587],[-9714,2587],[-9714,2587],[-9753,2499],[-9770,2427],[-9778,2293],[-9787,2244],[-9770,2190],[-9739,2141],[-9719,2064],[-9653,1989],[-9629,1932],[-9590,1883],[-9484,1856],[-9443,1814],[-9355,1842],[-9279,1853],[-9204,1871],[-9141,1888],[-9077,1928],[-9053,1987],[-9045,2071],[-9028,2100],[-8960,2126],[-8854,2149],[-8766,2146],[-8705,2154],[-8681,2133],[-8685,2085],[-8738,2026],[-8762,1965],[-8744,1947],[-8759,1904],[-8784,1826],[-8809,1852],[-8830,1850],[-8830,1835],[-8811,1835],[-8812,1808],[-8829,1764],[-8820,1749],[-8830,1713],[-8824,1704],[-8835,1653],[-8855,1627],[-8873,1623],[-8893,1589],[-8861,1571],[-8852,1585],[-8822,1573],[-8812,1569],[-8790,1586],[-8762,1588],[-8752,1580],[-8737,1585],[-8690,1576],[-8644,1578],[-8612,1589],[-8600,1601],[-8568,1595],[-8545,1589],[-8518,1591],[-8498,1600],[-8453,1586],[-8437,1583],[-8406,1565],[-8377,1542],[-8341,1527],[-8315,1500],[-8323,1490],[-8329,1468],[-8318,1431],[-8341,1397],[-8352,1357],[-8355,1313],[-8350,1287],[-8347,1242],[-8363,1232],[-8372,1189],[-8365,1163],[-8385,1137],[-8381,1110],[-8366,1094],[-8340,1040],[-8302,999],[-8255,957],[-8219,921],[-8221,900],[-8181,895],[-8172,903],[-8144,879],[-8095,886],[-8052,911],[-7992,931],[-7957,961],[-7902,955],[-7906,946],[-7850,942],[-7805,925],[-7773,895],[-7735,867],[-7684,864],[-7608,934],[-7567,944],[-7566,977],[-7548,1062],[-7491,1108],[-7428,1110],[-7420,1131],[-7341,1123],[-7263,1173],[-7224,1196],[-7175,1244],[-7140,1238],[-7114,1211],[-7133,1178],[-7136,1154],[-7195,1142],[-7162,1097],[-7163,1045],[-7207,987],[-7170,907],[-7126,914],[-7104,986],[-7135,1021],[-7140,1097],[-7016,1138],[-7029,1185],[-6994,1216],[-6958,1146],[-6888,1144],[-6823,1089],[-6819,1056],[-6730,1055],[-6623,1065],[-6566,1020],[-6489,1008],[-6433,1039],[-6432,1064],[-6308,1070],[-6188,1072],[-6273,1042],[-6239,995],[-6159,987],[-6083,938],[-6067,858],[-6015,860],[-5976,837],[-5910,800],[-5848,735],[-5846,683],[-5808,681],[-5754,632],[-5715,597],[-5595,577],[-5584,595],[-5503,603],[-5396,576],[-5362,565],[-5288,541],[-5182,457],[-5166,416],[-5132,420],[-5107,365],[-5051,190],[-4997,174],[-4995,105],[-5070,22],[-5039,-8],[-4862,-23],[-4858,-124],[-4782,-58],[-4657,-94],[-4491,-155],[-4442,-214],[-4458,-269],[-4342,-238],[-4147,-291],[-3998,-287],[-3850,-370],[-3722,-482],[-3645,-511],[-3560,-515],[-3524,-546],[-3490,-674],[-3473,-734],[-3513,-900],[-3564,-965],[-3705,-1104],[-3768,-1217],[-3842,-1304],[-3867,-1306],[-3895,-1379],[-3888,-1567],[-3916,-1721],[-3927,-1787],[-3958,-1826],[-3976,-1960],[-4078,-2090],[-4095,-2194],[-4176,-2237],[-4199,-2297],[-4308,-2297],[-4465,-2335],[-4535,-2380],[-4647,-2409],[-4765,-2489],[-4849,-2588],[-4864,-2662],[-4848,-2718],[-4866,-2819],[-4889,-2867],[-4959,-2922],[-5070,-3099],[-5158,-3178],[-5226,-3225],[-5271,-3320],[-5337,-3377],[-5381,-3440],[-5493,-3495],[-5567,-3475],[-5622,-3486],[-5714,-3443],[-5782,-3446],[-5843,-3391],[-5850,-3443],[-5722,-3529],[-5736,-3598],[-5674,-3641],[-5679,-3690],[-5775,-3818],[-5923,-3872],[-6124,-3893],[-6234,-3883],[-6212,-3942],[-6233,-4017],[-6215,-4068],[-6275,-4103],[-6377,-4117],[-6473,-4080],[-6512,-4106],[-6498,-4206],[-6430,-4236],[-6375,-4204],[-6346,-4256],[-6438,-4287],[-6518,-4349],[-6533,-4450],[-6557,-4504],[-6651,-4504],[-6729,-4555],[-6758,-4630],[-6660,-4703],[-6564,-4724],[-6599,-4813],[-6717,-4870],[-6782,-4987],[-6873,-5027],[-6914,-5073],[-6882,-5177],[-6815,-5235],[-6857,-5230],[-6946,-5229],[-6994,-5254],[-7084,-5290],[-7101,-5383],[-7143,-5386],[-7256,-5353],[-7370,-5283],[-7495,-5226],[-7526,-5163],[-7498,-5104],[-7548,-5038],[-7561,-4867],[-7518,-4771],[-7413,-4694],[-7565,-4665],[-7469,-4576],[-7435,-4410],[-7324,-4445],[-7272,-4238],[-7339,-4212],[-7370,-4337],[-7433,-4323],[-7402,-4180],[-7368,-3994],[-7322,-3926],[-7350,-3828],[-7359,-3716],[-7317,-3712],[-7255,-3551],[-7186,-3391],[-7144,-3242],[-7167,-3092],[-7137,-3010],[-7149,-2886],[-7090,-2764],[-7072,-2571],[-7040,-2363],[-7009,-2139],[-7016,-1976],[-7037,-1835],[-7138,-1777],[-7146,-1736],[-7345,-1636],[-7524,-1527],[-7601,-1465],[-7642,-1382],[-7626,-1353],[-7711,-1222],[-7809,-1038],[-7904,-839],[-7945,-793],[-7976,-719],[-8054,-654],[-8125,-614],[-8093,-569],[-8141,-474],[-8110,-404],[-8030,-340],[-7977,-266],[-7999,-222],[-8037,-269],[-8097,-225],[-8077,-196],[-8093,-106],[-8059,-91],[-8040,-28],[-8002,36],[-8009,77],[-7954,98],[-7886,138],[-7899,169],[-7862,177],[-7866,227],[-7843,263],[-7793,270],[-7751,332],[-7713,385],[-7750,409],[-7731,467],[-7753,558],[-7732,584],[-7748,669],[-7788,722],[-7822,751],[-7843,805],[-7818,832],[-7844,839],[-7862,872],[-7912,900],[-7956,893],[-7976,859],[-8016,833],[-8038,830],[-8048,809],[-8001,755],[-8028,742],[-8042,727],[-8089,722],[-8106,782],[-8119,765],[-8152,771],[-8172,811],[-8213,818],[-8239,829],[-8282,829],[-8285,807],[-8296,822],[-8351,845],[-8371,866],[-8359,883],[-8363,905],[-8391,929],[-8430,949],[-8465,962],[-8471,991],[-8498,1009],[-8491,980],[-8511,956],[-8534,983],[-8566,993],[-8580,1014],[-8579,1044],[-8566,1076],[-8594,1090],[-8571,1109],[-8606,1140],[-8653,1181],[-8674,1214],[-8717,1246],[-8767,1291],[-8756,1307],[-8739,1291],[-8732,1298],[-8749,1330],[-8779,1339],[-8790,1315],[-8848,1316],[-8884,1326],[-8926,1346],[-8981,1352],[-9010,1374],[-9061,1391],[-9123,1393],[-9169,1413],[-9223,1454],[-9336,1562],[-9388,1594],[-9469,1620],[-9525,1613],[-9605,1575],[-9656,1565],[-9726,1592],[-9801,1611],[-9895,1657],[-9970,1671],[-10083,1717],[-10167,1765],[-10192,1792],[-10248,1798],[-10350,1829],[-10392,1875],[-10499,1932],[-10549,1995],[-10573,2043],[-10540,2053],[-10550,2082],[-10527,2108],[-10527,2142],[-10560,2187],[-10569,2227],[-10603,2277],[-10691,2377],[-10792,2455],[-10840,2517],[-10926,2558],[-10944,2583],[-10929,2644],[-10980,2668],[-11039,2716],[-11064,2786],[-11118,2794],[-11176,2847],[-11223,2896],[-11227,2927],[-11281,3002],[-11317,3079],[-11315,3117],[-11387,3157],[-11421,3152],[-11478,3180],[-11494,3139],[-11477,3091],[-11467,3016],[-11433,2975],[-11359,2906],[-11342,2883],[-11327,2876],[-11314,2841],[-11296,2843],[-11276,2778],[-11246,2753],[-11224,2717],[-11162,2666],[-11129,2573],[-11099,2529],[-11071,2483],[-11066,2430],[-11017,2427],[-10977,2381],[-10941,2336],[-10943,2319],[-10985,2282],[-11003,2282],[-11030,2343],[-11095,2400],[-11167,2449],[-11218,2474],[-11215,2547],[-11230,2601],[-11278,2632],[-11346,2677],[-11360,2664],[-11385,2690],[-11446,2714],[-11506,2772],[-11498,2780],[-11457,2774],[-11420,2812],[-11416,2857],[-11493,2928],[-11552,2956],[-11589,3018],[-11626,3084],[-11672,3164],[-11713,3253],[-11729,3305],[-11794,3362],[-11841,3374],[-11852,3403],[-11908,3408],[-11944,3435],[-12037,3445],[-12062,3461],[-12074,3516],[-12172,3616],[-12255,3755],[-12251,3778],[-12295,3811],[-12373,3895],[-12386,3977],[-12440,4031],[-12418,4114],[-12421,4200],[-12453,4277],[-12414,4371],[-12390,4552],[-12408,4686],[-12440,4772],[-12469,4818],[-12457,4838],[-12312,4804],[-12259,4710],[-12234,4736],[-12250,4818],[-12284,4900],[-12298,4900],[-12491,4999],[-12563,5042],[-12744,5083],[-12799,5172],[-12785,5233],[-12913,5276],[-12930,5356],[-13051,5429],[-13054,5480],[-13109,5518],[-13197,5550],[-13225,5637],[-13354,5718],[-13408,5812],[-13504,5819],[-13663,5821],[-13780,5850],[-13987,5954],[-14082,5973],[-14257,6008],[-14396,6e3],[-14593,6046],[-14711,6089],[-14823,6067],[-14802,5998],[-14857,5991],[-14973,5971],[-15061,5937],[-15171,5916],[-15186,5974],[-15141,6073],[-15035,6103],[-15062,6128],[-15189,6073],[-15258,6006],[-15402,5935],[-15329,5886],[-15423,5815],[-15531,5773],[-15631,5742],[-15656,5698],[-15812,5646],[-15843,5599],[-15960,5557],[-16029,5564],[-16122,5536],[-16224,5502],[-16307,5469],[-16479,5440],[-16494,5457],[-16385,5504],[-16287,5535],[-16181,5590],[-16056,5601],[-16007,5642],[-15868,5702],[-15846,5722],[-15772,5757],[-15755,5833],[-15704,5892],[-15819,5862],[-15852,5879],[-15906,5842],[-15971,5893],[-15998,5857],[-16035,5907],[-16136,5867],[-16197,5867],[-16205,5927],[-16187,5963],[-16252,5999],[-16382,5980],[-16466,6027],[-16535,6051],[-16535,6107],[-16612,6150],[-16573,6208],[-16492,6263],[-16456,6315],[-16375,6322],[-16307,6306],[-16226,6354],[-16154,6346],[-16077,6377],[-16096,6422],[-16152,6440],[-16078,6479],[-16139,6478],[-16245,6456],[-16276,6434],[-16355,6456],[-16496,6445],[-16642,6469],[-16685,6509],[-16811,6567],[-16671,6609],[-16447,6658],[-16365,6658],[-16379,6608],[-16168,6612],[-16249,6673],[-16372,6712],[-16443,6762],[-16539,6804],[-16676,6836],[-16620,6888],[-16443,6891],[-16317,6937],[-16293,6986],[-16191,7033],[-16093,7045],[-15904,7089],[-15812,7082],[-15658,7136],[-15507,7115],[-15434,7070],[-15390,7089],[-15221,7083],[-15227,7060],[-15074,7043],[-14972,7053],[-14761,7021],[-14569,7012],[-14492,6999],[-14359,7015],[-14207,6985],[-14099,6971],[-13912,6947],[-13754,6899],[-13650,6890],[-13563,6932],[-13442,6963],[-13293,6951],[-13143,6994],[-12979,7019],[-12911,6978],[-12836,7001],[-12814,7048],[-12745,7038],[-12575,6948],[-12443,7016],[-12429,6940],[-12306,6956],[-12268,6986],[-12147,6980],[-11994,6938],[-11760,6901],[-11623,6884],[-11525,6891],[-11390,6840],[-11530,6790],[-11350,6769],[-11080,6781],[-10995,6798],[-10888,6738],[-10779,6789],[-10881,6831],[-10817,6865],[-10695,6870],[-10615,6880],[-10534,6856],[-10434,6802],[-10322,6810],[-10145,6765],[-9990,6781],[-9844,6778],[-9856,6840],[-9767,6858],[-9612,6824],[-9613,6729],[-9549,6809],[-9469,6806],[-9423,6907],[-9531,6968],[-9647,7009],[-9639,7119],[-9521,7192],[-9389,7176],[-9288,7132],[-9152,7019],[-9241,6970],[-9055,6950]],[[-11417,7312],[-11467,7265],[-11244,7295],[-11105,7245],[-10992,7296],[-10901,7263],[-10819,7165],[-10769,7206],[-10840,7309],[-10752,7324],[-10652,7308],[-10540,7267],[-10477,7170],[-10446,7099],[-10279,7050],[-10098,7003],[-10109,6959],[-10273,6950],[-10209,6912],[-10243,6875],[-10424,6891],[-10596,6918],[-10712,6912],[-10900,6878],[-11197,6861],[-11331,6854],[-11386,6901],[-11522,6928],[-11611,6917],[-11734,6996],[-11668,7007],[-11513,7024],[-11372,7019],[-11242,7037],[-11435,7060],[-11649,7052],[-11791,7054],[-11843,7091],[-11611,7131],[-11765,7129],[-11940,7156],[-11856,7231],[-11787,7271],[-11519,7331],[-11417,7312]],[[-10450,7342],[-10538,7276],[-10694,7346],[-10660,7360],[-10526,7364],[-10450,7342]],[[-7634,7310],[-7625,7283],[-7732,7286],[-7839,7288],[-7949,7274],[-7977,7280],[-8088,7333],[-8083,7369],[-8035,7376],[-7806,7365],[-7634,7310]],[[-8656,7316],[-8577,7253],[-8485,7334],[-8232,7375],[-8060,7272],[-8075,7206],[-7877,7235],[-7782,7275],[-7561,7224],[-7423,7177],[-7410,7133],[-7224,7156],[-7120,7092],[-6879,7052],[-6792,7012],[-6697,6919],[-6881,6872],[-6645,6807],[-6486,6785],[-6342,6693],[-6185,6686],[-6216,6616],[-6392,6500],[-6515,6543],[-6672,6639],[-6801,6626],[-6814,6569],[-6709,6511],[-6573,6465],[-6532,6438],[-6467,6339],[-6501,6267],[-6627,6295],[-6878,6375],[-6737,6288],[-6633,6228],[-6617,6193],[-6888,6233],[-7102,6291],[-7224,6340],[-7189,6368],[-7338,6419],[-7484,6468],[-7482,6439],[-7771,6423],[-7855,6457],[-7790,6531],[-7602,6533],[-7396,6546],[-7429,6581],[-7395,6631],[-7265,6728],[-7293,6773],[-7331,6807],[-7484,6855],[-7687,6889],[-7623,6915],[-7729,6977],[-7817,6983],[-7896,7017],[-7949,6987],[-8131,6974],[-8494,6997],[-8706,7026],[-8868,7041],[-8951,7076],[-8847,7122],[-8989,7122],[-9020,7224],[-8944,7313],[-8841,7354],[-8583,7380],[-8656,7316]],[[-10036,7384],[-9916,7363],[-9738,7376],[-9712,7347],[-9805,7299],[-9654,7256],[-9672,7166],[-9836,7127],[-9932,7136],[-10001,7174],[-10250,7251],[-10248,7283],[-10044,7271],[-10154,7336],[-10036,7384]],[[14360,7321],[14209,7321],[14004,7332],[13986,7337],[14081,7377],[14206,7386],[14348,7347],[14360,7321]],[[-9320,7277],[-9427,7202],[-9541,7206],[-9603,7294],[-9602,7344],[-9550,7386],[-9450,7413],[-9242,7410],[-9051,7386],[-9200,7297],[-9320,7277]],[[-12046,7140],[-12309,7090],[-12362,7134],[-12593,7187],[-12559,7219],[-12481,7302],[-12394,7368],[-12492,7429],[-12154,7445],[-12011,7424],[-11756,7419],[-11659,7390],[-11551,7347],[-11677,7322],[-11922,7252],[-12046,7182],[-12046,7140]],[[15073,7508],[14958,7469],[14798,7478],[14612,7517],[14636,7550],[14822,7535],[15073,7508]],[[-9361,7498],[-9416,7459],[-9561,7467],[-9682,7493],[-9629,7538],[-9485,7565],[-9398,7530],[-9361,7498]],[[14509,7556],[14430,7482],[14062,7485],[13896,7461],[13698,7526],[13751,7595],[13883,7614],[14147,7609],[14509,7556]],[[-9850,7672],[-9774,7626],[-9770,7574],[-9816,7500],[-9981,7490],[-10088,7506],[-10086,7564],[-10250,7556],[-10257,7634],[-10149,7631],[-9998,7665],[-9858,7659],[-9850,7672]],[[-10821,7620],[-10782,7585],[-10693,7601],[-10588,7597],[-10571,7548],[-10631,7500],[-10970,7485],[-11222,7442],[-11374,7439],[-11387,7472],[-11179,7516],[-11631,7504],[-11771,7522],[-11635,7620],[-11540,7648],[-11259,7614],[-11081,7555],[-10907,7547],[-11050,7643],[-10958,7679],[-10855,7668],[-10821,7620]],[[5753,7072],[5694,7063],[5368,7076],[5341,7121],[5160,7147],[5146,7202],[5248,7223],[5244,7278],[5443,7363],[5351,7375],[5590,7463],[5563,7508],[5787,7561],[6117,7625],[6450,7644],[6621,7681],[6816,7694],[6885,7654],[6818,7623],[6464,7574],[6158,7526],[5848,7431],[5699,7333],[5542,7237],[5562,7154],[5753,7072]],[[-9468,7710],[-9357,7678],[-9160,7678],[-9074,7645],[-9097,7607],[-8982,7585],[-8919,7561],[-8784,7557],[-8638,7548],[-8479,7570],[-8275,7578],[-8113,7571],[-8006,7534],[-7983,7492],[-8046,7466],[-8195,7444],[-8323,7456],[-8610,7441],[-8815,7439],[-8977,7452],[-9242,7484],[-9277,7539],[-9289,7588],[-9389,7632],[-9596,7644],[-9712,7675],[-9675,7716],[-9468,7710]],[[-11620,7765],[-11634,7688],[-11711,7653],[-11804,7648],[-11990,7605],[-12150,7590],[-12286,7612],[-12116,7686],[-11911,7751],[-11757,7750],[-11620,7765]],[[4911,4128],[4962,4057],[5009,4053],[5039,4026],[4957,4018],[4939,3940],[4923,3905],[4886,3882],[4888,3832]],[[5388,3895],[5310,3929],[5336,3998],[5270,4003],[5292,4088],[5386,4063],[5474,4095],[5401,4155],[5372,4212],[5292,4187],[5281,4113],[5250,4178],[5245,4203],[5269,4244],[5250,4279],[5134,4313],[5089,4403],[5034,4428],[5031,4461],[5128,4451],[5132,4525],[5217,4541],[5304,4526],[5322,4623],[5304,4685],[5204,4680],[5119,4705],[5004,4661],[4910,4640],[4865,4581],[4768,4564],[4668,4461],[4759,4366],[4749,4299],[4858,4181],[4911,4128]],[[-18e3,6896],[-17755,6820],[-17493,6721],[-17501,6658],[-17434,6634],[-17457,6706],[-17186,6691],[-16990,6598],[-17089,6554],[-17253,6544],[-17256,6446],[-17295,6425],[-17389,6428],[-17465,6463],[-17598,6492],[-17621,6536],[-17722,6552],[-17836,6539],[-17890,6574],[-17869,6611],[-17988,6587],[-17943,6540],[-18e3,6498],[17999,6497],[17871,6453],[17741,6461],[17831,6408],[17891,6325],[17937,6298],[17949,6257],[17923,6230],[17736,6252],[17457,6177],[17368,6165],[17215,6095],[17070,6034],[17033,5988],[16890,6057],[16629,5979],[16584,6016],[16488,5973],[16354,5987],[16322,5921],[16202,5824],[16205,5784],[16319,5762],[16306,5616],[16213,5612],[16170,5529],[16212,5485],[16037,5435],[16002,5320],[15853,5296],[15823,5194],[15679,5101],[15642,5170],[15599,5316],[15543,5538],[15592,5677],[15676,5736],[15681,5783],[15836,5806],[16015,5931],[16187,6034],[16367,6114],[16447,6255],[16326,6247],[16266,6164],[16012,6055],[15930,6177],[15672,6143],[15422,5976],[15504,5915],[15281,5888],[15126,5878],[15134,5950],[14978,5966],[14855,5916],[14549,5934],[14220,5904],[13896,5709],[13513,5473],[13670,5460],[13719,5398],[13816,5375],[13880,5426],[13990,5419],[14135,5309],[14138,5224],[14060,5124],[14051,5005],[14006,4845],[13856,4700],[13822,4631],[13686,4514],[13551,4399],[13487,4340],[13354,4281],[13291,4280],[13228,4328],[13094,4255],[13078,4222],[13040,4228],[12997,4194],[12967,4160],[12970,4088],[12919,4066],[12901,4048],[12863,4019],[12797,4003],[12753,3976],[12750,3932],[12739,3921],[12779,3905],[12835,3861],[12921,3743],[12946,3678],[12947,3563],[12909,3508],[12818,3489],[12739,3448],[12649,3439],[12637,3493],[12656,3568],[12612,3673],[12686,3689],[12618,3775],[12569,3794],[12557,3775],[12528,3767],[12524,3786],[12498,3795],[12471,3811],[12499,3855],[12522,3867],[12513,3885],[12539,3939],[12532,3955],[12474,3966],[12426,3993],[12287,3964],[12213,3917],[12105,3890],[12159,3936],[12138,3975],[12217,4042],[12164,4095],[12077,4059],[11964,3990],[11902,3925],[11804,3920],[11753,3874],[11806,3806],[11888,3790],[11891,3745],[11970,3716],[12082,3787],[12171,3748],[12236,3746],[12252,3693],[12110,3665],[12064,3611],[11966,3561],[11915,3491],[12023,3436],[12062,3338],[12123,3246],[12191,3169],[12189,3095],[12127,3068],[12150,3014],[12209,2983],[12194,2902],[12168,2823],[12113,2814],[12039,2705],[11958,2574],[11866,2455],[11728,2363],[11589,2278],[11476,2267],[11415,2222],[11381,2255],[11324,2205],[11184,2155],[11079,2140],[11044,2034],[10989,2028],[10963,2101],[10986,2139],[10852,2172],[10805,2155],[10671,2070],[10588,1975],[10566,1906],[10643,1800],[10736,1670],[10827,1608],[10888,1528],[10933,1343],[10920,1167],[10837,1101],[10722,1036],[10640,953],[10516,860],[10480,924],[10508,992],[10433,1049],[10350,1063],[10309,1115],[10258,1219],[10169,1265],[10083,1263],[10098,1341],[10010,1341],[10002,1231],[9948,1085],[9915,996],[9922,924],[9987,921],[10028,830],[10046,743],[10102,686],[10162,674],[10214,622],[10237,613],[10296,553],[10338,485],[10344,418],[10333,373],[10343,338],[10350,279],[10386,252],[10425,163],[10423,129],[10352,123],[10257,197],[10139,276],[10127,327],[10069,394],[10056,477],[10020,531],[10031,604],[10009,646],[9969,685],[9952,734],[9899,791],[9850,838],[9834,779],[9815,835],[9826,897],[9855,993],[9846,1068],[9877,1144],[9843,1203],[9851,1312],[9810,1364],[9778,1484],[9760,1610],[9716,1693],[9650,1643],[9537,1571],[9481,1580],[9419,1604],[9454,1728],[9433,1821],[9354,1937],[9366,1973],[9308,1986],[9237,2067],[9208,2119],[9203,2170],[9184,2218],[9142,2277],[9050,2280],[9059,2239],[9027,2184],[8985,2204],[8970,2186],[8942,2197],[8903,2206],[8889,2169],[8821,2170],[8698,2150],[8703,2074],[8650,2015],[8506,1948],[8394,1830],[8319,1767],[8219,1702],[8219,1656],[8169,1631],[8079,1595],[8033,1590],[8002,1514],[8023,1384],[8029,1301],[7986,1206],[7986,1036],[7934,1031],[7889,955],[7919,922],[7828,893],[7794,825],[7754,797],[7659,890],[7613,1030],[7575,1131],[7540,1178],[7486,1274],[7462,1399],[7444,1462],[7353,1599],[7312,1793],[7282,1921],[7282,2042],[7263,2136],[7117,2076],[7047,2088],[6917,2209],[6964,2245],[6935,2284],[6818,2369],[6744,2395],[6715,2466],[6637,2542]],[[3749,2429],[3715,2486],[3721,2508],[3693,2560],[3664,2583],[3625,2657],[3564,2738],[3513,2806],[3463,2806],[3479,2861],[3483,2896],[3495,2936],[3492,2950],[3464,2910],[3443,2834],[3416,2782],[3392,2765],[3359,2797],[3314,2842],[3242,2985],[3232,2976],[3273,2870],[3335,2770],[3410,2614],[3447,2560],[3480,2503],[3569,2393],[3549,2375],[3553,2310],[3669,2221],[3687,2200],[3719,2102],[3697,2084],[3711,1981],[3748,1861],[3786,1837]],[[4329,1198],[4272,1174],[4314,1146],[4347,1128],[4367,1087],[4412,1045],[4461,1044],[4556,1070],[4664,1082],[4753,1113],[4802,1119],[4838,1138],[4895,1141],[4927,1143],[4973,1158],[5026,1168]],[[5113,1175],[5104,1117],[5105,1064],[5083,1028],[5055,920],[5007,808],[4945,680],[4860,534],[4774,422],[4656,286],[4556,205],[4407,105],[4314,29],[4204,-92],[4181,-145],[4159,-168],[4088,-208],[4064,-250],[4026,-257],[4012,-328],[3980,-368],[3961,-435],[3920,-468],[3874,-591],[3880,-648],[3944,-684],[3947,-710],[3920,-770],[3925,-801],[3919,-849],[3954,-911],[3995,-1010],[4032,-1032],[4048,-1077],[4044,-1176],[4056,-1264],[4060,-1420],[4078,-1469],[4048,-1541],[4009,-1610],[3945,-1672],[3854,-1710],[3741,-1759],[3628,-1866],[3590,-1884],[3520,-1955],[3479,-1978],[3470,-2050],[3518,-2125],[3537,-2184],[3539,-2214],[3556,-2209],[3553,-2307],[3537,-2353],[3561,-2371],[3546,-2412],[3504,-2448],[3422,-2482],[3301,-2536],[3257,-2573],[3266,-2615],[3292,-2622],[3283,-2674],[3258,-2747],[3246,-2830],[3220,-2875],[3152,-2926],[3133,-2940],[3090,-2991],[3062,-3042],[3005,-3114],[2892,-3217],[2822,-3277],[2747,-3323],[2642,-3362],[2591,-3367],[2578,-3395],[2517,-3380],[2468,-3399],[2359,-3379],[2299,-3392],[2257,-3386],[2154,-3426],[2069,-3442],[2007,-3480],[1961,-3482],[1919,-3446],[1886,-3444],[1842,-3400],[1838,-3414],[1824,-3387],[1825,-3328],[1793,-3261],[1825,-3243],[1822,-3166],[1757,-3073],[1707,-2988],[1706,-2988],[1635,-2858],[1560,-2782],[1521,-2709],[1499,-2612],[1474,-2539],[1441,-2385],[1438,-2266],[1426,-2211],[1387,-2170],[1335,-2087],[1283,-1967],[1261,-1905],[1180,-1807],[1173,-1730],[1164,-1667],[1178,-1579],[1212,-1488],[1218,-1445],[1250,-1355],[1274,-1314],[1331,-1248],[1364,-1204],[1374,-1130],[1369,-1073],[1339,-1037],[1312,-977],[1288,-917],[1293,-896],[1324,-856],[1293,-760],[1273,-693],[1223,-629],[1232,-610],[1218,-579],[1191,-504],[1109,-398],[1007,-297],[941,-214],[880,-111],[883,-78],[905,-46],[929,27],[949,101],[930,116],[965,228],[979,307],[941,373],[895,390],[875,435],[849,450],[850,477],[746,441],[708,447],[670,424],[590,426],[536,489],[503,561],[433,627],[357,626],[269,626],[187,614],[106,593],[-51,534],[-106,500],[-196,471],[-286,500],[-331,498],[-401,518],[-465,517],[-583,499],[-653,471],[-752,434],[-771,436],[-798,436],[-901,483],[-991,559],[-1077,614],[-1144,679],[-1171,686],[-1243,726],[-1295,780],[-1312,816],[-1325,890],[-1369,949],[-1407,989],[-1433,1002],[-1458,1022],[-1469,1066],[-1484,1088],[-1513,1104],[-1567,1146],[-1609,1153],[-1631,1181],[-1631,1196],[-1661,1217],[-1668,1239],[-1684,1315],[-1671,1360],[-1713,1437],[-1762,1473],[-1718,1492],[-1670,1562],[-1646,1614],[-1655,1667],[-1627,1717],[-1615,1811],[-1626,1910],[-1638,1959],[-1628,2009],[-1654,2057],[-1706,2100],[-1702,2142],[-1697,2189],[-1659,2216],[-1626,2268],[-1633,2302],[-1598,2372],[-1542,2436],[-1509,2452],[-1482,2510],[-1480,2564],[-1444,2625],[-1378,2662],[-1314,2764],[-1262,2804],[-1169,2815],[-1090,2883],[-1040,2910],[-956,2993],[-982,3118],[-943,3204],[-930,3257],[-866,3324],[-766,3370],[-691,3411],[-624,3515],[-593,3576],[-519,3576],[-459,3533],[-364,3540],[-260,3518],[-217,3517],[-121,3572],[-13,3589],[50,3630],[147,3661],[316,3678],[482,3686],[532,3672],[626,3711],[733,3712],[774,3689],[842,3695],[951,3735],[1021,3723],[1018,3672],[1103,3709],[1110,3690],[1060,3641],[1059,3595],[1094,3570],[1081,3483],[1015,3433],[1034,3379],[1086,3377],[1111,3329],[1149,3314],[1266,3279],[1308,3288],[1392,3271],[1524,3227],[1571,3138],[1661,3118],[1802,3076],[1909,3027],[1958,3053],[2005,3099],[1982,3175],[2013,3224],[2085,3271],[2154,3284],[2289,3264],[2324,3219],[2361,3219],[2393,3202],[2492,3190],[2517,3157],[2649,3159],[2746,3132],[2845,3103],[2891,3087],[2968,3119],[3009,3147],[3098,3156],[3169,3143],[3196,3093],[3219,3126],[3299,3102],[3377,3097],[3427,3122],[3455,3155],[3449,3161],[3475,3207],[3495,3283],[3510,3308],[3513,3309],[3548,3391],[3598,3461],[3600,3465],[3590,3541],[3615,3582],[3578,3628],[3616,3665],[3555,3656],[3471,3680],[3403,3622],[3251,3611],[3170,3664],[3062,3668],[3039,3626],[2970,3614],[2873,3668],[2764,3666],[2705,3765],[2632,3821],[2680,3899],[2617,3946],[2728,4042],[2882,4046],[2924,4122],[3115,4109],[3235,4174],[3351,4202],[3517,4204],[3691,4134],[3835,4095],[3951,4110],[4037,4101],[4155,4154],[4170,4196],[4145,4264],[4088,4301],[4032,4313],[3995,4344],[3868,4428],[3754,4466],[3668,4524],[3740,4541],[3823,4624],[3767,4664],[3915,4705],[3912,4726],[3822,4710],[3742,4702],[3676,4670],[3582,4665],[3496,4627],[3502,4565],[3551,4541],[3653,4547],[3633,4511],[3524,4494],[3388,4436],[3333,4457],[3355,4503],[3245,4533],[3263,4552],[3359,4585],[3330,4608],[3174,4633],[3167,4671],[3075,4658],[3038,4603],[2960,4529],[2963,4504],[2914,4482],[2884,4491],[2856,4371],[2804,4329],[2768,4258],[2800,4201],[2811,4162],[2899,4130],[2881,4106],[2762,4100],[2719,4069],[2636,4015],[2604,4062],[2606,4082],[2545,4085],[2492,4095],[2372,4069],[2441,4012],[2390,3996],[2334,3996],[2282,4048],[2263,4026],[2285,3966],[2335,3919],[2297,3897],[2353,3851],[2402,3822],[2404,3765],[2311,3792],[2341,3741],[2278,3730],[2315,3642],[2249,3641],[2167,3685],[2130,3764],[2112,3831],[2073,3877],[2022,3934],[2015,3963],[1998,3969],[1996,3991],[1941,4025],[1932,4073],[1940,4141],[1954,4172],[1937,4188],[1916,4196],[1888,4228],[1845,4248],[1751,4285],[1693,4321],[1601,4351],[1518,4424],[1538,4432],[1492,4474],[1490,4508],[1426,4523],[1395,4480],[1366,4514],[1368,4548],[1371,4550],[1394,4559],[1314,4574],[1233,4538],[1238,4489],[1226,4460],[1259,4409],[1353,4359],[1403,4276],[1514,4196],[1592,4196],[1617,4174],[1589,4154],[1679,4118],[1752,4088],[1838,4036],[1848,4017],[1829,3981],[1774,4028],[1687,4044],[1645,3980],[1717,3943],[1705,3890],[1663,3884],[1610,3799],[1568,3791],[1569,3822],[1589,3875],[1611,3896],[1572,3954],[1541,4005],[1500,4017],[1470,4061],[1406,4079],[1363,4119],[1289,4125],[1211,4171],[1119,4236],[1051,4293],[1020,4392],[970,4404],[889,4437],[843,4423],[785,4377],[744,4369],[653,4313],[456,4340],[310,4307],[299,4247],[304,4189],[209,4123],[81,4101],[72,4068],[11,4012],[-28,3931],[11,3874],[-47,3829],[-68,3764],[-144,3744],[-215,3667],[-341,3666],[-437,3668],[-500,3632],[-538,3595],[-587,3603],[-624,3637],[-652,3694],[-745,3710],[-786,3684],[-838,3698],[-890,3687],[-875,3765],[-884,3827],[-929,3836],[-953,3874],[-945,3939],[-905,3976],[-898,4016],[-877,4076],[-879,4118],[-899,4154],[-903,4188],[-898,4259],[-939,4303],[-798,4375],[-676,4357],[-541,4357],[-435,4340],[-352,4346],[-190,4342],[-138,4402],[-119,4601],[-223,4706],[-296,4757],[-449,4796],[-459,4868],[-330,4890],[-162,4864],[-194,4978],[-99,4935],[134,5013],[164,5095],[251,5115],[331,5135],[383,5162],[471,5309],[608,5351],[691,5348],[710,5369],[794,5375],[812,5353],[880,5402],[857,5440],[853,5496],[812,5552],[809,5654],[826,5681],[854,5711],[942,5717],[978,5745],[1058,5773],[1055,5722],[1025,5689],[1037,5661],[1091,5646],[1067,5608],[1037,5619],[965,5547],[992,5498],[994,5460],[1095,5436],[1094,5401],[1196,5420],[1252,5447],[1365,5408],[1412,5376],[1480,5405],[1636,5451],[1762,5485],[1862,5468],[1870,5444],[1966,5443],[1989,5487],[2127,5519],[2105,5603],[2109,5678],[2158,5741],[2252,5775],[2332,5701],[2412,5703],[2431,5779],[2443,5838],[2406,5826],[2343,5861],[2334,5919],[2460,5947],[2586,5961],[2695,5945],[2798,5948],[2912,6003],[2807,6050],[2626,6042],[2450,6006],[2287,5985],[2229,6039],[2132,6072],[2154,6170],[2106,6261],[2154,6319],[2244,6382],[2473,6490],[2540,6511],[2530,6553],[2390,6601],[2218,6572],[2121,6503],[2137,6441],[1978,6361],[1785,6275],[1712,6134],[1783,6064],[1879,6008],[1787,5895],[1683,5872],[1645,5704],[1588,5610],[1467,5620],[1410,5541],[1294,5536],[1262,5631],[1179,5744],[1103,5886],[1036,5947],[838,5831],[705,5808],[566,5859],[531,5966],[499,6197],[591,6262],[855,6345],[1053,6449],[1236,6588],[1476,6781],[1644,6856],[1918,6982],[2138,7026],[2302,7020],[2455,7103],[2637,7099],[2816,7119],[3129,7045],[3e3,7019],[3110,6956],[3213,6991],[3377,6930],[3651,6906],[4029,6793],[4106,6746],[4113,6679],[4002,6627],[3838,6600],[3392,6676],[3318,6663],[3481,6590],[3494,6441],[3623,6411],[3701,6385],[3714,6433],[3652,6478],[3718,6514],[3959,6452],[4044,6476],[3976,6550],[4209,6648],[4302,6642],[4395,6607],[4453,6676],[4370,6735],[4419,6795],[4345,6857],[4625,6825],[4682,6769],[4556,6757],[4556,6701],[4635,6667],[4789,6688],[4814,6752],[5023,6800],[5372,6886],[5447,6881],[5349,6820],[5473,6810],[5544,6844],[5732,6847],[5880,6888],[5994,6828],[6108,6894],[6003,6952],[6055,6985],[6350,6955],[6489,6923],[6851,6809],[6918,6862],[6816,6914],[6814,6936],[6693,6945],[6726,6993],[6672,7071],[6670,7103],[6854,7193],[6919,7284],[6994,7304],[7259,7278],[7279,7222],[7185,7141],[7247,7109],[7279,7039],[7256,6902],[7367,6841],[7324,6774],[7128,6632],[7242,6617],[7282,6653],[7392,6679],[7419,6728],[7505,6776],[7447,6833],[7494,6899],[7384,6907],[7360,6963],[7440,7063],[7310,7145],[7489,7212],[7466,7283],[7516,7286],[7568,7230],[7529,7134],[7636,7115],[7590,7187],[7758,7227],[7965,7232],[8150,7175],[8061,7258],[8051,7365],[8225,7385],[8466,7381],[8682,7394],[8601,7446],[8717,7512],[8831,7514],[9026,7564],[9290,7577],[9324,7605],[9586,7614],[9668,7592],[9892,7645],[10076,7643],[10104,7686],[10199,7729],[10435,7770],[10607,7737],[10471,7713],[10697,7697],[10724,7648],[10815,7672],[11108,7671],[11333,7622],[11413,7585],[11389,7533],[11278,7503],[11015,7448],[10940,7418],[11064,7404],[11212,7379],[11302,7398],[11353,7334],[11397,7359],[11557,7375],[11878,7359],[11902,7312],[12320,7297],[12326,7374],[12538,7356],[12698,7357],[12859,7304],[12905,7240],[12846,7198],[12971,7119],[13129,7079],[13225,7184],[13386,7139],[13556,7166],[13750,7135],[13823,7163],[13987,7149],[13915,7242],[14047,7285],[14950,7220],[15035,7161],[15297,7084],[15701,7103],[15900,7087],[15983,7045],[15971,6972],[16094,6944],[16228,6964],[16405,6967],[16594,6947],[16784,6958],[16958,6869],[17082,6901],[17001,6965],[17045,7010],[17364,6982],[17572,6988],[17860,6940],[-18e3,6896]],[[-9384,7752],[-9429,7749],[-9617,7756],[-9644,7783],[-9442,7782],[-9372,7763],[-9384,7752]],[[-11019,7770],[-11205,7741],[-11353,7773],[-11273,7805],[-11126,7815],[-10985,7800],[-11019,7770]],[[2472,7785],[2249,7745],[2073,7768],[2141,7793],[2081,7825],[2288,7846],[2328,7808],[2472,7785]],[[-10966,7860],[-11088,7841],[-11254,7841],[-11252,7855],[-11150,7885],[-11096,7880],[-10966,7860]],[[-9583,7806],[-9731,7785],[-9812,7808],[-9855,7846],[-9863,7887],[-9734,7883],[-9675,7877],[-9556,7842],[-9583,7806]],[[-10006,7833],[-9967,7791],[-10130,7802],[-10295,7834],[-10518,7838],[-10421,7868],[-10542,7892],[-10549,7930],[-10353,7916],[-10082,7880],[-10006,7833]],[[10508,7831],[9944,7792],[10126,7923],[10209,7935],[10284,7928],[10537,7871],[10508,7831]],[[1825,7970],[2154,7896],[1903,7856],[1847,7783],[1760,7764],[1712,7681],[1591,7677],[1376,7738],[1467,7774],[1317,7802],[1122,7887],[1045,7965],[1317,8001],[1372,7966],[1514,7967],[1552,8002],[1699,8005],[1825,7970]],[[2545,8041],[2741,8006],[2593,7952],[2302,7940],[2008,7957],[1990,7984],[1846,7986],[1737,8032],[2046,8060],[2191,8036],[2292,8066],[2545,8041]],[[5114,8055],[4979,8042],[4889,8034],[4875,8018],[4759,8001],[4650,8025],[4707,8056],[4485,8059],[4680,8077],[4832,8078],[4852,8051],[4910,8075],[5004,8092],[5152,8070],[5114,8055]],[[9994,7888],[9776,7876],[9497,7904],[9331,7943],[9254,8014],[9118,8034],[9378,8103],[9594,8125],[9788,8075],[10019,7978],[9994,7888]],[[-8702,7966],[-8582,7934],[-8719,7904],[-8903,7829],[-9081,7822],[-9288,7834],[-9395,7875],[-9394,7911],[-9315,7938],[-9497,7937],[-9608,7970],[-9671,8016],[-9601,8060],[-9532,8091],[-9430,8098],[-9474,8121],[-9241,8126],[-9113,8072],[-8945,8051],[-8781,8032],[-8702,7966]],[[-6850,8311],[-6583,8303],[-6368,8290],[-6185,8263],[-6189,8236],[-6433,8193],[-6675,8173],[-6766,8150],[-6548,8151],[-6784,8090],[-6947,8062],[-7118,7980],[-7324,7963],[-7388,7943],[-7691,7932],[-7553,7920],[-7622,7902],[-7539,7853],[-7634,7818],[-7789,7790],[-7836,7751],[-7976,7721],[-7962,7698],[-7791,7702],[-7789,7678],[-8056,7618],[-8317,7645],[-8611,7630],[-8760,7642],[-8949,7647],[-8962,7695],[-8777,7718],[-8826,7790],[-8765,7797],[-8498,7754],[-8634,7818],[-8796,7837],[-8715,7876],[-8538,7900],[-8510,7935],[-8651,7974],[-8693,8025],[-8420,8021],[-8341,8010],[-8185,8046],[-8410,8058],[-8760,8052],[-8937,8086],[-9020,8126],[-9137,8155],[-9159,8190],[-9010,8208],[-8893,8212],[-8697,8228],[-8550,8265],[-8426,8260],[-8318,8232],[-8242,8286],[-8110,8302],[-7931,8313],[-7625,8317],[-7572,8306],[-7283,8323],[-7067,8317],[-6850,8311]],[[-2710,8352],[-2085,8273],[-2269,8234],[-2652,8230],[-3190,8220],[-3140,8202],[-2786,8213],[-2485,8179],[-2290,8209],[-2207,8173],[-2317,8115],[-2062,8152],[-1577,8191],[-1277,8172],[-1221,8129],[-1628,8058],[-1685,8035],[-2005,8018],[-1773,8013],[-1890,7940],[-1970,7875],[-1967,7764],[-1847,7698],[-2004,7694],[-2168,7663],[-1983,7610],[-1960,7525],[-2067,7516],[-1937,7430],[-2159,7422],[-2044,7382],[-2076,7346],[-2217,7331],[-2357,7331],[-2231,7263],[-2230,7218],[-2428,7260],[-2479,7233],[-2344,7208],[-2213,7147],[-2175,7066],[-2354,7047],[-2431,7086],[-2554,7143],[-2520,7075],[-2636,7023],[-2373,7018],[-2235,7013],[-2503,6926],[-2775,6847],[-3067,6812],[-3178,6812],[-3281,6774],[-3420,6668],[-3635,6598],[-3704,6594],[-3837,6569],[-3981,6546],[-4067,6484],[-4068,6414],[-4119,6348],[-4282,6268],[-4242,6190],[-4287,6107],[-4338,6010],[-4479,6004],[-4626,6085],[-4826,6086],[-4923,6141],[-4990,6238],[-5163,6363],[-5214,6428],[-5228,6518],[-5366,6610],[-5330,6684],[-5397,6719],[-5298,6836],[-5148,6873],[-5108,6915],[-5087,6993],[-5202,6957],[-5256,6943],[-5346,6928],[-5468,6961],[-5475,7029],[-5436,7082],[-5343,7084],[-5139,7057],[-5311,7120],[-5401,7155],[-5500,7141],[-5583,7166],[-5472,7259],[-5533,7296],[-5612,7365],[-5733,7471],[-5860,7510],[-5859,7552],[-6127,7610],[-6339,7618],[-6607,7614],[-6850,7606],[-6967,7638],[-7140,7701],[-6878,7732],[-6676,7738],[-7104,7764],[-7330,7804],[-7316,7843],[-6937,7891],[-6571,7940],[-6532,7976],[-6802,8012],[-6715,8052],[-6369,8121],[-6224,8132],[-6265,8177],[-6028,8203],[-5721,8219],[-5414,8220],[-5304,8189],[-5039,8244],[-4800,8206],[-4660,8199],[-4452,8166],[-4690,8220],[-4676,8263],[-4341,8323],[-3990,8318],[-3862,8355],[-3509,8365],[-2710,8352]],[[4259,1530],[4256,1528],[4255,1532],[4257,1541],[4260,1543],[4263,1537],[4261,1533],[4259,1530]],[[4008,1608],[4011,1599],[4001,1602],[3999,1604],[4004,1608],[4005,1610],[4008,1608]],[[5376,1264],[5383,1262],[5392,1266],[5419,1266],[5451,1255],[5445,1252],[5441,1248],[5427,1245],[5413,1236],[5372,1232],[5360,1234],[5350,1243],[5331,1253],[5339,1260],[5340,1263],[5343,1266],[5353,1272],[5364,1271],[5376,1264]],[[5333,2426],[5326,2425],[5319,2429],[5333,2434],[5337,2436],[5341,2441],[5344,2437],[5341,2431],[5338,2428],[5333,2426]],[[5872,2022],[5866,2020],[5864,2021],[5864,2034],[5879,2050],[5888,2068],[5895,2052],[5883,2042],[5877,2027],[5872,2022]],[[5262,2429],[5260,2428],[5258,2434],[5258,2435],[5263,2438],[5266,2433],[5262,2429]],[[5619,2692],[5609,2680],[5595,2670],[5589,2673],[5585,2673],[5575,2669],[5568,2669],[5554,2662],[5542,2658],[5534,2659],[5531,2659],[5529,2664],[5529,2666],[5535,2665],[5553,2671],[5576,2681],[5578,2686],[5575,2693],[5576,2695],[5591,2691],[5607,2698],[5621,2700],[5628,2695],[5619,2692]],[[5393,2418],[5393,2414],[5383,2415],[5380,2414],[5371,2414],[5364,2417],[5369,2421],[5383,2426],[5389,2421],[5393,2418]],[[4199,1671],[4206,1671],[4203,1674],[4203,1676],[4206,1680],[4217,1671],[4217,1660],[4216,1657],[4213,1660],[4211,1662],[4210,1664],[4207,1667],[4196,1665],[4190,1668],[4180,1678],[4178,1685],[4182,1686],[4186,1689],[4188,1695],[4186,1700],[4192,1699],[4195,1694],[4195,1681],[4196,1678],[4195,1675],[4199,1671]],[[4014,1570],[4018,1564],[4021,1565],[4024,1567],[4025,1570],[4041,1563],[4040,1558],[4030,1558],[4020,1560],[4010,1559],[3998,1561],[3995,1570],[4002,1566],[4006,1567],[4007,1568],[4002,1573],[3994,1574],[3994,1579],[3998,1581],[4e3,1583],[3995,1589],[4004,1587],[4010,1584],[4013,1579],[4014,1570]],[[4276,1370],[4269,1367],[4273,1375],[4278,1377],[4280,1377],[4276,1370]],[[5061,2588],[5058,2581],[5054,2583],[5047,2597],[5049,2606],[5045,2619],[5047,2623],[5056,2625],[5059,2624],[5056,2620],[5061,2612],[5062,2600],[5061,2588]],[[4279,1397],[4277,1395],[4276,1395],[4269,1401],[4276,1407],[4280,1401],[4279,1397]],[[4827,2962],[4822,2960],[4818,2961],[4814,2967],[4808,2980],[4812,2985],[4811,2987],[4812,2989],[4814,2990],[4816,2996],[4818,2998],[4823,2994],[4835,2978],[4835,2972],[4834,2969],[4827,2962]],[[4896,3789],[4902,3778],[4908,3767],[4917,3760],[4937,3752],[4947,3750],[4973,3748],[4998,3744],[5013,3741],[5018,3738],[5022,3734],[5034,3715],[5053,3701],[5093,3681],[5112,3674],[5176,3661],[5219,3662],[5337,3687],[5377,3693],[5392,3693],[5383,3688],[5368,3685],[5377,3682],[5391,3681],[5397,3682],[5402,3685],[5402,3690],[5402,3695],[5395,3718],[5392,3734],[5390,3741],[5385,3767],[5382,3793]],[[6588,2542],[6568,2535],[6541,2537],[6506,2531],[6478,2531],[6466,2518],[6459,2521],[6454,2524],[6415,2533],[6413,2537],[6406,2540],[6399,2535],[6393,2534],[6372,2539],[6356,2535],[6350,2530],[6349,2521],[6329,2523],[6317,2525],[6302,2522],[6266,2526],[6257,2525],[6244,2520],[6239,2515],[6231,2513],[6225,2520],[6220,2522],[6215,2521],[6209,2516],[6191,2513],[6174,2514],[6153,2520],[6149,2515],[6141,2510],[6124,2514],[6111,2518],[6066,2528],[6062,2533],[6059,2541],[6051,2544],[6040,2531],[6003,2538],[5990,2536],[5982,2540],[5961,2540],[5946,2548],[5923,2543],[5905,2542],[5880,2555],[5853,2559],[5832,2558],[5820,2559],[5802,2564],[5794,2569],[5780,2565],[5773,2572],[5734,2579],[5726,2592],[5721,2604],[5720,2616],[5711,2637],[5707,2668],[5704,2680],[5698,2691],[5691,2699],[5681,2709],[5673,2713],[5636,2720],[5628,2719],[5612,2714],[5594,2704],[5565,2698],[5559,2693],[5552,2683],[5542,2677],[5529,2679],[5515,2672],[5490,2656],[5476,2651],[5464,2651],[5452,2659],[5425,2670],[5407,2673],[5382,2671],[5371,2673],[5351,2685],[5346,2694],[5334,2700],[5298,2714],[5269,2732],[5264,2739],[5260,2749],[5248,2762],[5219,2772],[5203,2782],[5184,2785],[5167,2784],[5159,2786],[5152,2791],[5128,2813],[5128,2822],[5113,2843],[5109,2851],[5106,2873],[5102,2878],[5087,2887],[5084,2893],[5088,2900],[5088,2906],[5079,2912],[5068,2915],[5065,2921],[5067,2934],[5065,2942],[5054,2955],[5039,2968],[5023,2987],[5017,2992],[5013,3005],[5007,3020],[4998,3021],[4956,3003],[4943,3013],[4906,3031],[4903,3033],[4900,3037],[4905,3040],[4910,3041],[4919,3038],[4925,3041],[4923,3047],[4913,3051],[4900,3051],[4904,3045],[4892,3040],[4889,3033],[4891,3024],[4892,3012],[4887,3006],[4883,3004],[4867,3003],[4860,2997],[4854,2996],[4845,2994],[4835,2996],[4814,3004],[4807,3004],[4798,3001],[4798,2998],[4797,2995],[4800,2984],[4808,2972],[4814,2962],[4815,2957],[4809,2958],[4805,2960],[4797,2962],[4782,2949],[4772,2942],[4772,2939],[4785,2937],[4794,2937],[4800,2939],[4805,2935],[4809,2927],[4810,2921],[4818,2898],[4825,2890],[4834,2876],[4837,2869],[4839,2863],[4844,2854],[4850,2845],[4852,2835],[4863,2813],[4878,2796],[4881,2790],[4883,2780],[4881,2776],[4880,2772],[4890,2763],[4909,2755],[4916,2753],[4924,2749],[4917,2744],[4928,2731],[4941,2718],[4954,2715],[4972,2696],[4998,2683],[5015,2666],[5014,2666],[5009,2668],[5003,2670],[5001,2668],[5001,2661],[5003,2653],[5011,2646],[5019,2641],[5022,2631],[5015,2610],[5014,2610],[5010,2612],[5005,2612],[5003,2611],[5008,2596],[5013,2585],[5019,2576],[5024,2562],[5028,2557],[5046,2542],[5051,2531],[5056,2509],[5067,2496],[5073,2487],[5081,2479],[5083,2485],[5085,2489],[5078,2518],[5076,2540],[5076,2545],[5080,2550],[5087,2561],[5090,2572],[5100,2598],[5111,2608],[5126,2615],[5139,2601],[5154,2590],[5157,2578],[5153,2568],[5149,2553],[5151,2545],[5152,2539],[5156,2528],[5160,2515],[5161,2505],[5159,2496],[5153,2489],[5143,2467],[5140,2464],[5127,2461],[5134,2457],[5141,2457],[5142,2453],[5137,2448],[5131,2434],[5140,2432],[5148,2431],[5154,2429],[5157,2429],[5160,2434],[5162,2430],[5167,2425],[5173,2426],[5177,2425],[5179,2408],[5184,2401],[5191,2399],[5212,2397],[5225,2400],[5251,2411],[5265,2416],[5303,2415],[5333,2410],[5380,2407],[5389,2408],[5415,2417],[5430,2425],[5440,2428],[5446,2436],[5450,2446],[5454,2453],[5458,2456],[5463,2462],[5466,2472],[5475,2481],[5510,2504],[5530,2524],[5532,2530],[5544,2539],[5552,2550],[5594,2579],[5603,2592],[5608,2605],[5608,2606],[5617,2621],[5620,2623],[5623,2622],[5631,2624],[5635,2631],[5638,2636],[5641,2635],[5643,2633],[5642,2621],[5642,2611],[5637,2580],[5633,2575],[5631,2571],[5630,2565],[5636,2557],[5637,2502],[5639,2498],[5649,2472],[5664,2447],[5677,2433],[5691,2415],[5712,2398],[5722,2392],[5761,2380],[5783,2376],[5812,2372],[5833,2362],[5839,2362],[5850,2364],[5858,2364],[5877,2352],[5883,2340],[5891,2333],[5898,2324],[5903,2313],[5919,2297],[5931,2279],[5943,2266],[5954,2258],[5969,2255],[5982,2251],[5984,2242],[5982,2230],[5980,2222],[5968,2205],[5965,2195],[5952,2178],[5937,2150],[5931,2144],[5907,2129],[5889,2111],[5869,2081],[5853,2050],[5847,2041],[5835,2039],[5826,2040],[5821,2042],[5823,2051],[5825,2060],[5817,2059],[5810,2057],[5795,2034],[5786,2024],[5784,2012],[5780,1995],[5774,1980],[5771,1968],[5771,1961],[5776,1943],[5776,1925],[5779,1915],[5781,1902],[5774,1898],[5767,1896],[5743,1894],[5718,1890],[5696,1883],[5682,1875],[5666,1859],[5655,1817],[5638,1799],[5627,1795],[5600,1794],[5562,1789],[5548,1784],[5526,1759],[5524,1750],[5528,1745],[5529,1738],[5528,1732],[5517,1716],[5506,1704],[5477,1696],[5466,1701],[5457,1703],[5438,1703],[5407,1700],[5396,1692],[5378,1686],[5361,1676],[5330,1672],[5308,1665],[5258,1647],[5245,1639],[5233,1629],[5224,1617],[5217,1596],[5222,1576],[5222,1566],[5209,1559],[5196,1554],[5183,1546],[5175,1544],[5168,1538],[5160,1534],[5132,1523],[5101,1514],[5053,1504],[5034,1493],[5017,1485],[4991,1483],[4955,1472],[4935,1464],[4910,1450],[4905,1446],[4901,1436],[4893,1427],[4878,1412],[4867,1405],[4860,1405],[4845,1401],[4828,1400],[4799,1405],[4791,1401],[4785,1396],[4763,1386],[4741,1366],[4724,1361],[4698,1355],[4679,1347],[4666,1343],[4650,1341],[4620,1342],[4592,1339],[4566,1334],[4554,1323],[4539,1307],[4516,1300],[4511,1294],[4504,1282],[4489,1278],[4475,1276],[4462,1282],[4436,1267],[4426,1264],[4411,1264],[4401,1261],[4393,1262],[4384,1268],[4363,1274],[4349,1270],[4348,1284],[4323,1327],[4328,1364],[4328,1369],[4323,1386],[4309,1401],[4309,1420],[4304,1434],[4301,1448],[4302,1452],[4302,1456],[4295,1477],[4292,1482],[4291,1486],[4294,1490],[4294,1494],[4290,1500],[4286,1513],[4266,1523],[4270,1533],[4274,1529],[4279,1527],[4280,1533],[4280,1537],[4272,1565],[4284,1603],[4280,1637],[4279,1645],[4273,1657],[4273,1665],[4270,1674],[4265,1680],[4255,1687],[4254,1696],[4248,1705],[4239,1712],[4233,1726],[4230,1744],[4205,1767],[4175,1788],[4166,1801],[4151,1826],[4143,1845],[4123,1868],[4122,1877],[4119,1887],[4114,1899],[4112,1908],[4091,1949],[4085,1955],[4079,1965],[4078,1972],[4076,1975],[4062,1982],[4048,1999],[4008,2027],[3988,2029],[3973,2039],[3961,2052],[3949,2074],[3927,2097],[3909,2131],[3915,2143],[3915,2152],[3909,2166],[3903,2178],[3899,2188],[3902,2203],[3903,2220],[3907,2229],[3909,2239],[3906,2259],[3900,2270],[3901,2277],[3894,2280],[3888,2288],[3894,2288],[3884,2299],[3880,2305],[3876,2319],[3871,2330],[3854,2356],[3846,2371],[3829,2391],[3810,2406]],[[3808,1841],[3813,1833],[3820,1825],[3825,1827],[3828,1829],[3833,1822],[3857,1807],[3861,1800],[3891,1743],[3903,1709],[3914,1673],[3922,1619],[3930,1592],[3942,1579],[3950,1553],[3958,1552],[3963,1545],[3972,1521],[3979,1512],[3982,1520],[3981,1524],[3979,1532],[3981,1541],[3986,1547],[3998,1539],[4004,1533],[4006,1522],[4008,1515],[4020,1501],[4030,1497],[4044,1496],[4055,1493],[4064,1488],[4080,1474],[4118,1462],[4148,1424],[4166,1398],[4224,1359],[4235,1340],[4240,1321],[4252,1322],[4273,1302],[4280,1286],[4297,1281],[4300,1290],[4308,1282],[4312,1271],[4313,1266],[4330,1246],[4335,1237],[4341,1219],[4338,1209],[4334,1203]],[[5447,2444],[5446,2442],[5443,2442],[5436,2444],[5433,2447],[5438,2450],[5440,2451],[5443,2447],[5447,2444]]],Ga={fuj:[[25.15,56.42],[25.168,56.428],[25.189,56.437],[25.214,56.449],[25.241,56.462],[25.271,56.476],[25.303,56.491],[25.337,56.507],[25.373,56.523],[25.41,56.538],[25.447,56.553],[25.486,56.567],[25.524,56.58],[25.562,56.591],[25.6,56.6],[25.639,56.608],[25.68,56.615],[25.723,56.622],[25.768,56.628],[25.813,56.634],[25.86,56.638],[25.906,56.642],[25.952,56.646],[25.998,56.649],[26.042,56.65],[26.085,56.652],[26.126,56.652],[26.164,56.651],[26.2,56.65],[26.233,56.648],[26.266,56.644],[26.297,56.639],[26.327,56.634],[26.356,56.627],[26.383,56.62],[26.409,56.612],[26.434,56.604],[26.457,56.596],[26.479,56.587],[26.499,56.577],[26.518,56.568],[26.535,56.559],[26.55,56.55],[26.563,56.541],[26.575,56.533],[26.584,56.524],[26.592,56.515],[26.598,56.506],[26.603,56.497],[26.606,56.487],[26.608,56.477],[26.609,56.467],[26.609,56.455],[26.608,56.443],[26.606,56.43],[26.603,56.415],[26.6,56.4],[26.596,56.384],[26.59,56.368],[26.583,56.351],[26.575,56.334],[26.565,56.316],[26.555,56.298],[26.544,56.278],[26.532,56.257],[26.519,56.235],[26.506,56.212],[26.492,56.187],[26.478,56.16],[26.464,56.131],[26.45,56.1],[26.435,56.066],[26.419,56.029],[26.402,55.989],[26.384,55.948],[26.366,55.904],[26.347,55.859],[26.328,55.812],[26.309,55.766],[26.29,55.719],[26.271,55.673],[26.252,55.627],[26.234,55.583],[26.217,55.54],[26.2,55.5],[26.183,55.462],[26.166,55.428],[26.148,55.395],[26.13,55.364],[26.113,55.335],[26.095,55.305],[26.078,55.275],[26.062,55.244],[26.047,55.211],[26.034,55.176],[26.022,55.138],[26.012,55.097],[26.005,55.051],[26,55],[25.997,54.944],[25.996,54.883],[25.996,54.819],[25.998,54.751],[26.001,54.68],[26.006,54.606],[26.013,54.531],[26.02,54.455],[26.03,54.378],[26.041,54.3],[26.053,54.223],[26.067,54.147],[26.083,54.073],[26.1,54],[26.119,53.929],[26.141,53.857],[26.165,53.786],[26.191,53.714],[26.219,53.643],[26.248,53.571],[26.278,53.5],[26.309,53.429],[26.341,53.357],[26.373,53.286],[26.406,53.214],[26.438,53.143],[26.469,53.071],[26.5,53],[26.53,52.929],[26.56,52.857],[26.59,52.786],[26.619,52.714],[26.649,52.643],[26.679,52.571],[26.709,52.5],[26.741,52.429],[26.772,52.357],[26.805,52.286],[26.839,52.214],[26.875,52.143],[26.912,52.071],[26.95,52],[26.99,51.928],[27.033,51.855],[27.077,51.782],[27.123,51.708],[27.169,51.635],[27.217,51.561],[27.266,51.488],[27.314,51.415],[27.363,51.342],[27.412,51.271],[27.46,51.201],[27.508,51.132],[27.555,51.065],[27.6,51],[27.645,50.937],[27.689,50.876],[27.733,50.817],[27.777,50.76],[27.82,50.704],[27.863,50.648],[27.906,50.594],[27.949,50.539],[27.991,50.485],[28.034,50.43],[28.076,50.374],[28.117,50.318],[28.159,50.26],[28.2,50.2],[28.242,50.138],[28.284,50.075],[28.327,50.01],[28.37,49.944],[28.412,49.878],[28.455,49.811],[28.497,49.744],[28.538,49.677],[28.578,49.611],[28.616,49.545],[28.653,49.481],[28.688,49.419],[28.72,49.358],[28.75,49.3],[28.778,49.243],[28.803,49.187],[28.827,49.131],[28.85,49.077],[28.87,49.023],[28.89,48.97],[28.907,48.919],[28.924,48.869],[28.939,48.82],[28.953,48.772],[28.966,48.727],[28.978,48.683],[28.99,48.64],[29,48.6],[29.009,48.561],[29.016,48.524],[29.022,48.487],[29.025,48.452],[29.028,48.419],[29.03,48.387],[29.031,48.356],[29.031,48.328],[29.031,48.301],[29.03,48.276],[29.03,48.254],[29.029,48.234],[29.029,48.216],[29.03,48.2]],omn:[[24.37,56.8],[24.391,56.803],[24.416,56.807],[24.445,56.813],[24.478,56.819],[24.513,56.826],[24.551,56.834],[24.591,56.841],[24.633,56.847],[24.676,56.852],[24.721,56.856],[24.766,56.858],[24.811,56.858],[24.856,56.856],[24.9,56.85],[24.945,56.841],[24.992,56.827],[25.041,56.811],[25.091,56.792],[25.142,56.771],[25.193,56.748],[25.246,56.725],[25.298,56.702],[25.35,56.679],[25.402,56.658],[25.454,56.639],[25.504,56.623],[25.553,56.609],[25.6,56.6],[25.647,56.595],[25.693,56.593],[25.74,56.594],[25.786,56.597],[25.832,56.602],[25.877,56.608],[25.922,56.616],[25.966,56.623],[26.008,56.631],[26.05,56.638],[26.09,56.644],[26.128,56.648],[26.165,56.65],[26.2,56.65],[26.233,56.648],[26.266,56.644],[26.297,56.639],[26.327,56.634],[26.356,56.627],[26.383,56.62],[26.409,56.612],[26.434,56.604],[26.457,56.596],[26.479,56.587],[26.499,56.577],[26.518,56.568],[26.535,56.559],[26.55,56.55],[26.563,56.541],[26.575,56.533],[26.584,56.524],[26.592,56.515],[26.598,56.506],[26.603,56.497],[26.606,56.487],[26.608,56.477],[26.609,56.467],[26.609,56.455],[26.608,56.443],[26.606,56.43],[26.603,56.415],[26.6,56.4],[26.596,56.384],[26.59,56.368],[26.583,56.351],[26.575,56.334],[26.565,56.316],[26.555,56.298],[26.544,56.278],[26.532,56.257],[26.519,56.235],[26.506,56.212],[26.492,56.187],[26.478,56.16],[26.464,56.131],[26.45,56.1],[26.435,56.066],[26.419,56.029],[26.402,55.989],[26.384,55.948],[26.366,55.904],[26.347,55.859],[26.328,55.812],[26.309,55.766],[26.29,55.719],[26.271,55.673],[26.252,55.627],[26.234,55.583],[26.217,55.54],[26.2,55.5],[26.183,55.462],[26.166,55.428],[26.148,55.395],[26.13,55.364],[26.113,55.335],[26.095,55.305],[26.078,55.275],[26.062,55.244],[26.047,55.211],[26.034,55.176],[26.022,55.138],[26.012,55.097],[26.005,55.051],[26,55],[25.997,54.944],[25.996,54.883],[25.996,54.819],[25.998,54.751],[26.001,54.68],[26.006,54.606],[26.013,54.531],[26.02,54.455],[26.03,54.378],[26.041,54.3],[26.053,54.223],[26.067,54.147],[26.083,54.073],[26.1,54],[26.119,53.929],[26.141,53.857],[26.165,53.786],[26.191,53.714],[26.219,53.643],[26.248,53.571],[26.278,53.5],[26.309,53.429],[26.341,53.357],[26.373,53.286],[26.406,53.214],[26.438,53.143],[26.469,53.071],[26.5,53],[26.53,52.929],[26.56,52.857],[26.59,52.786],[26.619,52.714],[26.649,52.643],[26.679,52.571],[26.709,52.5],[26.741,52.429],[26.772,52.357],[26.805,52.286],[26.839,52.214],[26.875,52.143],[26.912,52.071],[26.95,52],[26.99,51.928],[27.033,51.855],[27.077,51.782],[27.123,51.708],[27.169,51.635],[27.217,51.561],[27.266,51.488],[27.314,51.415],[27.363,51.342],[27.412,51.271],[27.46,51.201],[27.508,51.132],[27.555,51.065],[27.6,51],[27.645,50.937],[27.689,50.876],[27.733,50.817],[27.777,50.76],[27.82,50.704],[27.863,50.648],[27.906,50.594],[27.949,50.539],[27.991,50.485],[28.034,50.43],[28.076,50.374],[28.117,50.318],[28.159,50.26],[28.2,50.2],[28.242,50.138],[28.284,50.075],[28.327,50.01],[28.37,49.944],[28.412,49.878],[28.455,49.811],[28.497,49.744],[28.538,49.677],[28.578,49.611],[28.616,49.545],[28.653,49.481],[28.688,49.419],[28.72,49.358],[28.75,49.3],[28.778,49.243],[28.803,49.187],[28.827,49.131],[28.85,49.077],[28.87,49.023],[28.89,48.97],[28.907,48.919],[28.924,48.869],[28.939,48.82],[28.953,48.772],[28.966,48.727],[28.978,48.683],[28.99,48.64],[29,48.6],[29.009,48.561],[29.016,48.524],[29.022,48.487],[29.025,48.452],[29.028,48.419],[29.03,48.387],[29.031,48.356],[29.031,48.328],[29.031,48.301],[29.03,48.276],[29.03,48.254],[29.029,48.234],[29.029,48.216],[29.03,48.2]],rak:[[25.8,55.93],[25.806,55.924],[25.814,55.917],[25.824,55.91],[25.835,55.902],[25.847,55.894],[25.859,55.885],[25.872,55.874],[25.885,55.862],[25.898,55.849],[25.91,55.834],[25.922,55.816],[25.933,55.797],[25.942,55.775],[25.95,55.75],[25.957,55.721],[25.963,55.688],[25.968,55.65],[25.973,55.61],[25.977,55.567],[25.981,55.522],[25.984,55.476],[25.987,55.431],[25.99,55.386],[25.992,55.342],[25.994,55.301],[25.996,55.263],[25.998,55.229],[26,55.2],[26.001,55.177],[26.002,55.16],[26.002,55.148],[26.001,55.141],[26,55.136],[25.998,55.132],[25.997,55.128],[25.996,55.123],[25.995,55.116],[25.994,55.105],[25.994,55.089],[25.995,55.067],[25.997,55.038],[26,55],[26.003,54.953],[26.006,54.899],[26.009,54.839],[26.013,54.773],[26.016,54.702],[26.02,54.627],[26.025,54.55],[26.031,54.471],[26.038,54.39],[26.047,54.309],[26.057,54.229],[26.069,54.15],[26.083,54.073],[26.1,54],[26.119,53.929],[26.141,53.857],[26.165,53.786],[26.191,53.714],[26.219,53.643],[26.248,53.571],[26.278,53.5],[26.309,53.429],[26.341,53.357],[26.373,53.286],[26.406,53.214],[26.438,53.143],[26.469,53.071],[26.5,53],[26.53,52.929],[26.56,52.857],[26.59,52.786],[26.619,52.714],[26.649,52.643],[26.679,52.571],[26.709,52.5],[26.741,52.429],[26.772,52.357],[26.805,52.286],[26.839,52.214],[26.875,52.143],[26.912,52.071],[26.95,52],[26.99,51.928],[27.033,51.855],[27.077,51.782],[27.123,51.708],[27.169,51.635],[27.217,51.561],[27.266,51.488],[27.314,51.415],[27.363,51.342],[27.412,51.271],[27.46,51.201],[27.508,51.132],[27.555,51.065],[27.6,51],[27.645,50.937],[27.689,50.876],[27.733,50.817],[27.777,50.76],[27.82,50.704],[27.863,50.648],[27.906,50.594],[27.949,50.539],[27.991,50.485],[28.034,50.43],[28.076,50.374],[28.117,50.318],[28.159,50.26],[28.2,50.2],[28.242,50.138],[28.284,50.075],[28.327,50.01],[28.37,49.944],[28.412,49.878],[28.455,49.811],[28.497,49.744],[28.538,49.677],[28.578,49.611],[28.616,49.545],[28.653,49.481],[28.688,49.419],[28.72,49.358],[28.75,49.3],[28.778,49.243],[28.803,49.187],[28.827,49.131],[28.85,49.077],[28.87,49.023],[28.89,48.97],[28.907,48.919],[28.924,48.869],[28.939,48.82],[28.953,48.772],[28.966,48.727],[28.978,48.683],[28.99,48.64],[29,48.6],[29.009,48.561],[29.016,48.524],[29.022,48.487],[29.025,48.452],[29.028,48.419],[29.03,48.387],[29.031,48.356],[29.031,48.328],[29.031,48.301],[29.03,48.276],[29.03,48.254],[29.029,48.234],[29.029,48.216],[29.03,48.2]]};var ni=Math.PI/180;function ei(i,t,e){let n=i*ni,s=t*ni,r=Math.cos(n);return new w(e*r*Math.sin(s),e*Math.sin(n),e*r*Math.cos(s))}var h1=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,u1=i=>1-Math.pow(1-i,3),Wa=[{id:"yard",name:"Mina Abdullah",lat:29,lng:48.17,yard:!0,view:{lat:28.4,lng:49,dist:1.26}},{id:"rak",name:"Ras Al Khaimah",lat:25.8,lng:55.93,view:{lat:26.05,lng:55.55,dist:1.17}},{id:"fuj",name:"Fujairah",lat:25.15,lng:56.36,view:{lat:25.7,lng:56.3,dist:1.16}},{id:"omn",name:"Oman",lat:24.37,lng:56.75,view:{lat:25,lng:56.4,dist:1.18}}],d1={id:"cluster",name:"Fujairah \xB7 Ras Al Khaimah \xB7 Oman",lat:25.25,lng:56.4},Kc={lat:26.6,lng:52.4,dist:1.72},wr={lat:22,lng:50,dist:3.75},Ha={lat:8,lng:-10,dist:5.2},A1=1.4;var z1=new zt("#7CC4EE"),f1="#1E50B5",p1="#4A9CC7";function m1(i,t){let e=document.createElement("canvas");e.width=e.height=64;let n=e.getContext("2d"),s=n.createRadialGradient(32,32,0,32,32,32);s.addColorStop(0,i),s.addColorStop(.25,i),s.addColorStop(1,t),n.fillStyle=s,n.fillRect(0,0,64,64);let r=new Fi(e);return r.colorSpace=xe,r}function Gc(i){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d");e.strokeStyle=i,e.lineWidth=6,e.beginPath(),e.arc(64,64,56,0,Math.PI*2),e.stroke();let n=new Fi(t);return n.colorSpace=xe,n}function g1(i){let t=document.createElement("canvas");t.width=t.height=64;let e=t.getContext("2d"),n=e.createRadialGradient(32,32,6,32,32,32);n.addColorStop(0,i?"rgba(60,120,230,.55)":"rgba(74,156,199,.6)"),n.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=n,e.fillRect(0,0,64,64),e.fillStyle=i?f1:p1,i?(e.beginPath(),e.roundRect(22,22,20,20,4),e.fill(),e.strokeStyle="rgba(255,255,255,.75)",e.lineWidth=2,e.stroke()):(e.beginPath(),e.arc(32,32,10,0,Math.PI*2),e.fill(),e.strokeStyle="rgba(255,255,255,.85)",e.lineWidth=2,e.stroke());let s=new Fi(t);return s.colorSpace=xe,s}function S1(i,t){t=t||{};let e=!!(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches),n=new ar({antialias:!0,alpha:!0,powerPreference:"high-performance"});n.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),n.setClearColor(0,0),n.domElement.style.cssText="position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:pan-y;outline:none",i.appendChild(n.domElement);let s=new lr,r=35,a=new be(r,1,.01,50),o=new wn;s.add(o);let l={uScale:{value:1},uPR:{value:n.getPixelRatio()},uTime:{value:0}},c=new gr().load(t.landTexture||"globe-land.png");c.minFilter=Le,c.generateMipmaps=!1;let h=new ve(new os(1,96,64),new Ae({uniforms:{uLand:{value:c}},vertexShader:`varying vec3 vN; varying vec3 vObj; varying vec3 vView;
      void main(){ vObj = normalize(position); vN = normalize(normalMatrix*normal);
      vec4 mv = modelViewMatrix*vec4(position,1.); vView = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }`,fragmentShader:`uniform sampler2D uLand; varying vec3 vN; varying vec3 vObj; varying vec3 vView;
      void main(){
        float lng = atan(vObj.x, vObj.z); float lat = asin(clamp(vObj.y,-1.,1.));
        float land = texture2D(uLand, vec2((lng+3.14159265)/6.2831853, .5+lat/3.14159265)).r;
        float l = clamp(dot(vN, normalize(vec3(-.45,.55,.7))), 0., 1.);
        vec3 sea = mix(vec3(.027,.071,.125), vec3(.055,.137,.235), l);
        vec3 ground = mix(vec3(.09,.18,.28), vec3(.14,.27,.4), l);
        vec3 c = mix(sea, ground, land*.92);
        float fr = pow(1.-max(dot(vN, vView),0.), 2.6);
        c += vec3(.17,.55,.8)*fr*.55;
        gl_FragColor = vec4(c,1.);
      }`}));o.add(h);let d=new ve(new os(1,64,48),new Ae({side:ye,transparent:!0,blending:kn,depthWrite:!1,vertexShader:"varying vec3 vN; void main(){ vN = normalize(normalMatrix*normal); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec3 vN; void main(){ float i = pow(clamp(.66 - dot(vN, vec3(0.,0.,1.)),0.,1.), 2.6);
      gl_FragColor = vec4(vec3(.2,.56,.86)*i*1.05, i); }`}));d.scale.setScalar(1.075),s.add(d);let A=Math.PI*(3-Math.sqrt(5)),f=ei(26.5,52.5,1).normalize();function m(R,O,Q,lt){let it=Uint8Array.from(atob(R),Z=>Z.charCodeAt(0)),ct=[];for(let Z=0;Z<O;Z++){if(!(it[Z>>3]&1<<(Z&7)))continue;let ht=1-(Z+.5)/O*2,nt=Math.sqrt(1-ht*ht),ot=A*Z,tt=Math.atan2(Math.sin(ot),Math.cos(ot));ct.push(1.0025*nt*Math.sin(tt),1.0025*ht,1.0025*nt*Math.cos(tt))}let Ft=new Me;return Ft.setAttribute("position",new Ee(new Float32Array(ct),3)),new Ar(Ft,new Ae({transparent:!0,depthWrite:!1,uniforms:Object.assign({uFocus:{value:f}},l),vertexShader:`uniform float uScale; uniform float uPR; uniform vec3 uFocus; varying float vA; varying float vF;
        void main(){ vec4 mv = modelViewMatrix*vec4(position,1.); vec3 n = normalize(position);
          float sp = ${Q.toFixed(5)}*uScale/(-mv.z);
          float fineSp = .0079*uScale/(-mv.z);
          float vis = ${lt?"smoothstep(5., 6.5, fineSp)":"smoothstep(2.2, 4.2, sp)*(1.-smoothstep(5., 6.5, fineSp))"};
          vA = smoothstep(0., .3, dot(n, normalize(cameraPosition - position)))*vis;
          vF = smoothstep(.93, .995, dot(n, uFocus));
          gl_PointSize = clamp(.4*sp, 1.3, 3.6)*uPR; gl_Position = projectionMatrix*mv; }`,fragmentShader:`varying float vA; varying float vF; void main(){ vec2 d = gl_PointCoord-.5; float r = length(d);
          if (r > .5) discard; float a = smoothstep(.5, .22, r)*vA*(.5+.4*vF);
          gl_FragColor = vec4(mix(vec3(.64,.79,.93), vec3(.8,.92,1.), vF), a); }`}))}o.add(m(zc,22e4,.0079,!0),m(Jc,5e4,.01585,!1));let S=[];Vc.forEach(R=>{for(let O=1;O<R.length;O++){let Q=ei(R[O-1][1]/100,R[O-1][0]/100,1.0022),lt=ei(R[O][1]/100,R[O][0]/100,1.0022);S.push(Q.x,Q.y,Q.z,lt.x,lt.y,lt.z)}});let p=new Me;p.setAttribute("position",new Ee(new Float32Array(S),3));let u=new dr(p,new Ae({transparent:!0,depthWrite:!1,vertexShader:`varying float vA; void main(){ vec3 n = normalize(position); vA = smoothstep(0., .35, dot(n, normalize(cameraPosition-position)));
      gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:"varying float vA; void main(){ gl_FragColor = vec4(.48,.74,.92, .55*vA); }"}));o.add(u);let C={},M=[],v=m1("rgba(225,244,255,1)","rgba(80,170,230,0)"),D=R=>{let O=new Nn(Object.assign({transparent:!0,depthWrite:!1,worldUnits:!1},R));return M.push(O),O};Object.keys(Ga).forEach(R=>{let O=Ga[R].map(tt=>ei(tt[0],tt[1],1.0045)),Q=new fr(O,!1,"centripetal"),lt=Q.getSpacedPoints(Math.max(160,O.length*2)),it=[];lt.forEach(tt=>it.push(tt.x,tt.y,tt.z));let ct=tt=>{let It=new Oi;It.setPositions(it);let Mt=new Tr(It,tt);return Mt.computeLineDistances(),Mt.renderOrder=3,o.add(Mt),Mt},Ft=ct(D({color:4105960,linewidth:9,opacity:.16,blending:kn})),Z=ct(D({color:7323113,linewidth:2.2,opacity:.55})),ht=ct(D({color:14086399,linewidth:2.4,opacity:.95,dashed:!0,dashSize:.012,gapSize:.02,blending:kn})),nt=it.length/3-1,ot=new ki(new Xn({map:v,transparent:!0,depthWrite:!1,blending:kn}));ot.renderOrder=4,o.add(ot),C[R]={curve:Q,lines:[Ft,Z,ht],ops:[.16,.55,.95],widths:[9,2.2,2.4],flow:ht,segs:nt,ship:ot,on:1,target:1,phase:Math.random()}});let I=Gc("rgba(124,196,238,1)"),B=Gc("rgba(160,215,245,1)"),N=Wa.map(R=>{let O=ei(R.lat,R.lng,1.006),Q=new ki(new Xn({map:g1(!R.yard),transparent:!0,depthWrite:!1})),lt=new ki(new Xn({map:R.yard?B:I,transparent:!0,depthWrite:!1,blending:kn}));return Q.position.copy(O),lt.position.copy(O),o.add(lt,Q),{p:R,at:O,dot:Q,ring:lt,offset:Math.random()}}),y=document.createElement("div");y.style.cssText="position:absolute;inset:0;pointer-events:none;overflow:hidden",i.appendChild(y);function x(R){let O=document.createElement("div");return O.className="gtag"+(R.yard?" yard":""),O.style.cssText="position:absolute;left:0;top:0;pointer-events:auto;will-change:transform;opacity:0",O.innerHTML="<i></i><span></span>",O.querySelector("span").textContent=R.name,O.addEventListener("click",()=>at(R.id==="cluster"?"fuj":R.id)),y.appendChild(O),O}let b=Wa.concat([d1]).map(R=>({d:R,el:x(R),at:ei(R.lat,R.lng,1.006),shown:0})),V={lat:Ha.lat,lng:Ha.lng,dist:Ha.dist},L=null,G=null,Y={lat:0,lng:0},H=!1,$=-1,K=0,rt=0,ft=!0;function vt(){let R=ei(V.lat,V.lng,V.dist);a.position.copy(R),a.up.set(0,1,0),a.lookAt(0,0,0)}function wt(R,O){if(e||O===0){V.lat=R.lat,V.lng=R.lng,V.dist=R.dist,L=null;return}let Q=R.lng-V.lng;for(;Q>180;)Q-=360;for(;Q<-180;)Q+=360;let lt=Math.hypot(R.lat-V.lat,Q);L={from:{lat:V.lat,lng:V.lng,dist:V.dist},dl:Q,to:R,t0:performance.now(),ms:O||1300,bump:Math.min(1.2,lt/40)*(Math.min(V.dist,R.dist)<2?1:0)}}let Jt=n.domElement,q=null;Jt.addEventListener("pointerdown",R=>{H=!0,rt=performance.now(),q={x:R.clientX,y:R.clientY},L=null,Y.lat=Y.lng=0,Jt.setPointerCapture(R.pointerId),i.style.cursor="grabbing"}),Jt.addEventListener("pointermove",R=>{if(!H||!q)return;let O=i.clientHeight||1,Q=2*(V.dist-1)*Math.tan(r/2*ni)/O/ni,lt=R.clientX-q.x,it=R.clientY-q.y;q={x:R.clientX,y:R.clientY},Y.lng=-lt*Q,Y.lat=R.pointerType==="touch"?0:it*Q,rt=performance.now(),V.lng+=Y.lng,V.lat=Math.max(-75,Math.min(75,V.lat+Y.lat))});let j=()=>{H=!1,q=null,i.style.cursor=""};Jt.addEventListener("pointerup",j),Jt.addEventListener("pointercancel",j),Jt.addEventListener("lostpointercapture",j);function mt(){Object.keys(C).forEach(R=>{C[R].target=!G||G==="yard"||G===R?1:.12}),b.forEach(R=>{R.el.classList.toggle("on",G===R.d.id),R.el.classList.toggle("dim",!!G&&G!=="yard"&&R.d.id!==G&&R.d.id!=="yard"&&R.d.id!=="cluster")}),t.onSelect&&t.onSelect(G)}function at(R){G=G===R?null:R;let O=Wa.find(Q=>Q.id===G);ft=!1,rt=performance.now(),wt(O?O.view:Kc,1500),mt()}function Ct(){G=null,ft=!1,rt=performance.now(),wt(Kc,1400),mt()}function bt(){G=null,ft=!0,rt=performance.now(),wt(wr,1500),mt()}function kt(){let R=i.clientWidth||1,O=i.clientHeight||1;n.setSize(R,O,!1),a.aspect=R/O,a.updateProjectionMatrix(),l.uScale.value=O/(2*Math.tan(r/2*ni)),M.forEach(Q=>Q.resolution.set(R,O))}new ResizeObserver(kt).observe(i),kt();let Nt=!1,Zt=0,F=performance.now(),ce=new w,Lt=new w;function Dt(R){Zt=Nt?requestAnimationFrame(Dt):0;let O=(R-F)/1e3;l.uTime.value=O,$<0&&($=R,wt(wr,e?0:2600));let Q=R-$;if(K=e?1:Math.min(1,Math.max(0,(Q-1600)/1600)),!G&&!H&&!L&&R-rt>5e3&&!e&&ft&&(V.lng+=Math.sin((R-rt)/9e3)*.012),L){let nt=Math.min(1,(R-L.t0)/L.ms),ot=h1(nt);V.lat=L.from.lat+(L.to.lat-L.from.lat)*ot,V.lng=L.from.lng+L.dl*ot,V.dist=L.from.dist+(L.to.dist-L.from.dist)*ot+Math.sin(Math.PI*nt)*L.bump*.5,nt>=1&&(L=null)}else!H&&(Math.abs(Y.lng)>1e-4||Math.abs(Y.lat)>1e-4)&&(V.lng+=Y.lng,V.lat=Math.max(-75,Math.min(75,V.lat+Y.lat)),Y.lng*=.92,Y.lat*=.92);vt(),Lt.copy(a.position).normalize();let it=.42+.58*Math.min(1,Math.max(0,(wr.dist-V.dist)/(wr.dist-1.6))),ct=Math.min(1,(i.clientHeight||600)/560);Object.keys(C).forEach(nt=>{let ot=C[nt];ot.on+=(ot.target-ot.on)*.08;let tt=Math.max(0,Math.round(ot.segs*K));ot.lines.forEach((Qt,T)=>{Qt.geometry.instanceCount=tt,Qt.visible=tt>0,Qt.material.opacity=ot.ops[T]*ot.on,Qt.material.linewidth=ot.widths[T]*it}),ot.flow.material.dashOffset=-O*.035;let It=(O/12+ot.phase)%1;ot.curve.getPointAt(It,ot.ship.position);let Mt=12*(a.position.distanceTo(ot.ship.position)*2*Math.tan(r/2*ni))/(i.clientHeight||1);ot.ship.scale.setScalar(Mt),ot.ship.material.opacity=K>=1?ot.on*(.6+.4*Math.sin(Math.PI*It)):0}),N.forEach(nt=>{let ot=a.position.distanceTo(nt.at),tt=ot*2*Math.tan(r/2*ni)/(i.clientHeight||1),It=e?1:Math.min(1,Math.max(0,(Q-1200)/600));nt.dot.scale.setScalar((nt.p.yard?26:24)*tt*u1(It)*(.7+.3*it));let Mt=(O*.55+nt.offset)%1;nt.ring.scale.setScalar(((nt.p.yard?16:12)+Mt*(nt.p.yard?30:22))*tt*(.55+.45*it)*ct),nt.ring.material.opacity=It*(1-Mt)*.8;let Qt=ce.copy(nt.at).normalize().dot(Lt);nt.dot.visible=nt.ring.visible=Qt>.05}),n.render(s,a);let Ft=i.clientWidth,Z=i.clientHeight,ht=V.dist>A1;b.forEach(nt=>{let tt=ce.copy(nt.at).normalize().dot(Lt)>.2&&Q>1700;nt.d.id==="cluster"?tt=tt&&ht:nt.d.yard||(tt=tt&&!ht),nt.shown+=((tt?1:0)-nt.shown)*.2,ce.copy(nt.at).project(a);let It=(ce.x*.5+.5)*Ft,Mt=(-ce.y*.5+.5)*Z,Qt=nt.d.id==="cluster";nt.el.style.transform=`translate(${It.toFixed(1)}px,${Mt.toFixed(1)}px) translate(-50%,${Qt?"0":"-100%"}) translateY(${Qt?12:-12}px)`,nt.el.style.opacity=nt.shown.toFixed(3),nt.el.style.pointerEvents=nt.shown>.5?"auto":"none"})}function yt(){Nt||(Nt=!0,Zt=requestAnimationFrame(Dt))}function Yt(){Nt=!1,Zt&&cancelAnimationFrame(Zt),Zt=0}let Et=!0,E=!1;function g(){E=!1;let R=i.getBoundingClientRect();Et=R.bottom>-150&&R.top<(window.innerHeight||800)+150&&R.width>0,Et&&!document.hidden?yt():Yt()}let P=()=>{E||(E=!0,requestAnimationFrame(g))};return"IntersectionObserver"in window&&new IntersectionObserver(P,{rootMargin:"150px 0px"}).observe(i),window.addEventListener("scroll",P,{passive:!0}),window.addEventListener("resize",P),document.addEventListener("visibilitychange",P),yt(),P(),{pick:at,reset:Ct,overview:bt,start:yt,stop:Yt,get selected(){return G}}}typeof window!="undefined"&&(window.GTCGlobe={mount:S1});})();
